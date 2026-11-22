/* engine.js — Power Law game engine (rules v1.9, docs/rules.md).
 *
 * Game logic only: no DOM, no network, no clock. Every random choice comes from a
 * seeded generator stored in the state, so a seed replays the exact same game.
 * The functions update the plain state object they are given (it stays JSON-safe).
 * Works in the browser (window.PowerLawEngine) and in Node (require).
 * Money is in dollars; years are integers.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PowerLawEngine = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // ---- Constants (docs/rules.md sections 1–7) ----
  const FUND_SIZE = 100e6;
  const FLOOR = 80e6;                       // scoring floor for TVPI, DPI, net TVPI (not IRR)
  const CHECK_SIZES = [250e3, 500e3, 1e6, 2e6, 3e6, 5e6];
  const MAX_CHECK_SHARE = 0.5;              // a check can't be more than 50% of the round
  const FIRST_YEAR = 2012;
  const LAST_NEW_DEAL_YEAR = 2016;
  const LAST_FOLLOW_ON_YEAR = 2020;
  const VALUATION_YEAR = 2026;
  const DEALS_PER_YEAR = 10;
  const DEAL_CAP = 5;                       // at most 5 new companies a year (rules v2.0, decision 16a)
  const WARNING_YEAR = 2016;
  const WARNING_LEVEL = 40e6;
  const FEES = 20e6;                        // 2% × $100M × 10 years
  const CARRY = 0.2;
  const HAIRCUT_CUTOFF_YEAR = 2022;         // still private, last round before 2022 → 50% haircut
  const HAIRCUT = 0.5;
  const FUND_RETURNER = 100e6;
  const CHOICES = ['full', 'half', 'skip'];
  const EPS = 1e-6;                         // tolerance for floating-point cash comparisons

  // ---- Seeded random numbers (mulberry32) ----
  function hashSeed(seed) {
    if (typeof seed === 'number' && Number.isFinite(seed)) return Math.floor(Math.abs(seed)) >>> 0;
    let h = 1779033703 ^ String(seed).length;  // xmur3 string hash
    for (const ch of String(seed)) {
      h = Math.imul(h ^ ch.charCodeAt(0), 3432918353);
      h = (h << 13) | (h >>> 19);
    }
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return (h ^ (h >>> 16)) >>> 0;
  }

  // A different, reproducible seed for random fund number i.
  function deriveSeed(seed, i) {
    let h = (hashSeed(seed) ^ Math.imul(i + 1, 0x9e3779b9)) >>> 0;
    h = Math.imul(h ^ (h >>> 16), 0x85ebca6b);
    h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
    return (h ^ (h >>> 16)) >>> 0;
  }

  // Returns a number in [0, 1) and advances state.rng.
  function nextRandom(state) {
    let t = (state.rng = (state.rng + 0x6d2b79f5) >>> 0);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  function sample(state, items, n) {
    const a = items.slice();
    const k = Math.min(n, a.length);
    for (let i = 0; i < k; i++) {
      const j = i + Math.floor(nextRandom(state) * (a.length - i));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a.slice(0, k);
  }

  // ---- Company helpers ----
  const yearOf = (date) => parseInt(String(date).slice(0, 4), 10);
  const entryRound = (c) => c.rounds[c.entry_round_index];
  const entryYear = (c) => yearOf(entryRound(c).date);
  const maxCheck = (c) => MAX_CHECK_SHARE * entryRound(c).amount;

  // The year a round reaches the fund: a round in the entry year is offered (and paid) the next year.
  function applyYear(c, i) {
    return Math.max(yearOf(c.rounds[i].date), entryYear(c) + 1);
  }

  function exitYear(c) {
    const o = c.outcome;
    if (o.type === 'ipo') return yearOf(o.ipo_date);
    if (o.type === 'acquired' || o.type === 'shutdown') return o.year;
    return Infinity;
  }

  // Follow-on offers: rounds after entry, offered 2013–2020, never the IPO raise, none after an exit.
  function isOffered(c, i) {
    const y = applyYear(c, i);
    return i > c.entry_round_index && c.rounds[i].type !== 'IPO' && y <= LAST_FOLLOW_ON_YEAR && y <= exitYear(c);
  }

  function offeredRounds(c) {
    const out = [];
    for (let i = c.entry_round_index + 1; i < c.rounds.length; i++) if (isOffered(c, i)) out.push(i);
    return out;
  }

  // new_ownership = old × (1 − round_amount / post_money) + amount_invested / post_money
  function dilute(own, round, amountIn) {
    return own * (1 - round.amount / round.post_money) + amountIn / round.post_money;
  }

  function followOnAmount(own, round, choice) {
    if (choice === 'full') return own * round.amount;
    if (choice === 'half') return 0.5 * own * round.amount;
    if (choice === 'skip') return 0;
    throw new Error(`Unknown follow-on choice: ${choice}`);
  }

  // What 100% of the company is worth to the fund, and when the cash comes back.
  function outcomeValue(c) {
    const o = c.outcome;
    switch (o.type) {
      case 'ipo':
        if (o.value_basis === 'latest_close') return { value: o.value, year: VALUATION_YEAR, realized: false };
        return { value: o.value, year: yearOf(o.lockup_end), realized: true };
      case 'acquired':
        return { value: o.value, year: o.year, realized: true };
      case 'shutdown':
        return { value: 0, year: o.year, realized: true };
      case 'private': {
        const haircut = yearOf(o.last_round_date) < HAIRCUT_CUTOFF_YEAR ? HAIRCUT : 1;
        return { value: o.value * haircut, year: VALUATION_YEAR, realized: false, haircut };
      }
      default:
        throw new Error(`${c.id}: unknown outcome type ${o.type}`);
    }
  }

  // Every estimated number that feeds the fund's result for this company.
  function estimateFlags(c) {
    const flags = [];
    for (let i = c.entry_round_index; i < c.rounds.length; i++) {
      const r = c.rounds[i];
      if (r.post_money_estimated) flags.push(`${r.type} ${r.date}: post-money (${r.post_money_basis})`);
      if (r.amount_estimated) flags.push(`${r.type} ${r.date}: amount`);
    }
    if (c.outcome.estimated) flags.push(`outcome: ${c.outcome.value_basis || c.outcome.type}`);
    return flags;
  }

  function addFlow(flows, year, amount) {
    flows[year] = (flows[year] || 0) + amount;
  }

  // One holding from entry to 2026 with a fixed plan; choices maps round index → full/half/skip.
  // Used by the hindsight fund and by tests as an independent check on the turn-by-turn game.
  function simulateHolding(c, check, choices = {}) {
    let own = check / entryRound(c).post_money;
    let invested = check;
    const cashflows = {};
    addFlow(cashflows, entryYear(c), -check);
    for (let i = c.entry_round_index + 1; i < c.rounds.length; i++) {
      const amount = isOffered(c, i) ? followOnAmount(own, c.rounds[i], choices[i] || 'skip') : 0;
      own = dilute(own, c.rounds[i], amount);
      if (amount) {
        invested += amount;
        addFlow(cashflows, applyYear(c, i), -amount);
      }
    }
    const out = outcomeValue(c);
    const proceeds = own * out.value;
    if (proceeds) addFlow(cashflows, out.year, proceeds);
    return { own, invested, proceeds, year: out.year, realized: out.realized, cashflows };
  }

  // ---- Database ----
  function buildDb(companies) {
    const byId = {};
    const pools = {};
    for (const c of companies) {
      byId[c.id] = c;
      const y = entryYear(c);
      (pools[y] = pools[y] || []).push(c.id);
    }
    for (const y of Object.keys(pools)) pools[y].sort();
    return { byId, pools };
  }

  function company(db, id) {
    const c = db.byId[id];
    if (!c) throw new Error(`Unknown company ${id}`);
    return c;
  }

  // ---- Game state ----
  // options.shown: preset deals per year (random funds and replays see the player's deals).
  function newGame(db, seed, options = {}) {
    const s = hashSeed(seed);
    return {
      seed: s,
      rng: s,
      year: FIRST_YEAR,
      cash: FUND_SIZE,
      invested: 0,
      holdings: [],   // {id, entryYear, check, own, invested, next, choices}
      shown: options.shown ? JSON.parse(JSON.stringify(options.shown)) : {},
      checks: {},     // year → the player's check sizes, in order (for random funds)
      cashflows: {},  // year → net cash flow (investments negative, proceeds positive)
      finished: false,
      results: null,
    };
  }

  const holding = (state, id) => state.holdings.find((h) => h.id === id);

  function payOut(state, amount) {
    if (amount > state.cash + EPS) throw new Error('Not enough cash');
    state.cash = Math.max(0, state.cash - amount);
    state.invested += amount;
    addFlow(state.cashflows, state.year, -amount);
  }

  // Apply every round that has reached the fund, stopping at an offer still waiting for a choice.
  function settle(state, db, h, untilYear = state.year) {
    const c = company(db, h.id);
    while (h.next < c.rounds.length && applyYear(c, h.next) <= untilYear) {
      if (isOffered(c, h.next) && applyYear(c, h.next) === state.year && !state.finished) return;
      h.own = dilute(h.own, c.rounds[h.next], 0);
      h.next += 1;
    }
  }

  function settleAll(state, db) {
    for (const h of state.holdings) settle(state, db, h);
  }

  function pendingOffers(state, db) {
    if (state.finished || state.year > LAST_FOLLOW_ON_YEAR) return [];
    const offers = [];
    for (const h of state.holdings) {
      const c = company(db, h.id);
      const i = h.next;
      if (i >= c.rounds.length || !isOffered(c, i) || applyYear(c, i) !== state.year) continue;
      const round = c.rounds[i];
      offers.push({
        id: h.id,
        roundIndex: i,
        round: { date: round.date, type: round.type, amount: round.amount, post_money: round.post_money },
        ownership: h.own,
        proRata: h.own * round.amount,
        options: CHOICES.map((choice) => {
          const amount = followOnAmount(h.own, round, choice);
          return { choice, amount, available: amount <= state.cash + EPS };
        }),
      });
    }
    return offers;
  }

  const newDealsThisYear = (state) => state.holdings.filter((h) => h.entryYear === state.year).length;

  function allowedChecks(state, db, id) {
    const c = company(db, id);
    if (newDealsThisYear(state) >= DEAL_CAP) return [];
    return CHECK_SIZES.filter((x) => x <= maxCheck(c) + EPS && x <= state.cash + EPS);
  }

  // Start of a turn: apply rounds that reached the fund, draw this year's deals (2012–2016).
  function startTurn(state, db) {
    if (state.finished) throw new Error('The game is over');
    settleAll(state, db);
    let deals = [];
    if (state.year <= LAST_NEW_DEAL_YEAR) {
      if (!state.shown[state.year]) state.shown[state.year] = sample(state, db.pools[state.year] || [], DEALS_PER_YEAR);
      deals = state.shown[state.year].slice();
    }
    const offers = pendingOffers(state, db);
    return {
      year: state.year,
      offers,
      deals,
      cash: state.cash,
      tracker: { invested: state.invested, target: FLOOR },  // "Invested so far: $X of $80M"
      warning: state.year === WARNING_YEAR && state.invested < WARNING_LEVEL,  // never blocks
      dealCap: DEAL_CAP,
      dealsLeft: state.year <= LAST_NEW_DEAL_YEAR ? DEAL_CAP - newDealsThisYear(state) : 0,
      hasDecisions: offers.length > 0 || deals.length > 0,
    };
  }

  function followOn(state, db, id, choice) {
    const offer = pendingOffers(state, db).find((o) => o.id === id);
    if (!offer) throw new Error(`No follow-on offer for ${id} this year`);
    const option = offer.options.find((o) => o.choice === choice);
    if (!option) throw new Error(`Unknown follow-on choice: ${choice}`);
    if (!option.available) throw new Error('Not enough cash for this follow-on');
    const h = holding(state, id);
    const c = company(db, id);
    if (option.amount) {
      payOut(state, option.amount);
      h.invested += option.amount;
    }
    h.own = dilute(h.own, c.rounds[offer.roundIndex], option.amount);
    h.choices[offer.roundIndex] = choice;
    h.next += 1;
    settle(state, db, h);  // a second round in the same year becomes the next offer
  }

  // New deals come after the year's follow-on offers (rules section 2).
  function invest(state, db, id, check) {
    if (state.finished || state.year > LAST_NEW_DEAL_YEAR) throw new Error('No new investments after 2016');
    if (!(state.shown[state.year] || []).includes(id)) throw new Error(`${id} isn't one of this year's deals`);
    if (holding(state, id)) throw new Error(`Already invested in ${id}`);
    if (newDealsThisYear(state) >= DEAL_CAP) throw new Error(`At most ${DEAL_CAP} new companies a year`);
    if (pendingOffers(state, db).length) throw new Error("Answer this year's follow-on offers first");
    if (!CHECK_SIZES.includes(check)) throw new Error(`Check size ${check} isn't allowed`);
    const c = company(db, id);
    if (check > maxCheck(c) + EPS) throw new Error('A check can be at most 50% of the round');
    payOut(state, check);
    state.holdings.push({
      id,
      entryYear: state.year,
      check,
      own: check / entryRound(c).post_money,
      invested: check,
      next: c.entry_round_index + 1,
      choices: {},
    });
    (state.checks[state.year] = state.checks[state.year] || []).push(check);
  }

  // End of a turn: unanswered offers are skipped; after 2020 the game jumps to 2026.
  function endTurn(state, db) {
    if (state.finished) throw new Error('The game is over');
    for (let offers = pendingOffers(state, db); offers.length; offers = pendingOffers(state, db)) {
      followOn(state, db, offers[0].id, 'skip');
    }
    state.year += 1;
    if (state.year > LAST_FOLLOW_ON_YEAR) finish(state, db);
    else settleAll(state, db);
  }

  // Rounds after 2020 (including IPO raises) dilute with $0; then the real outcomes.
  // No recycling: proceeds never go back into state.cash.
  function finish(state, db) {
    state.finished = true;
    state.year = VALUATION_YEAR;
    state.results = state.holdings.map((h) => {
      settle(state, db, h, Infinity);
      const c = company(db, h.id);
      const out = outcomeValue(c);
      const proceeds = h.own * out.value;
      if (proceeds) addFlow(state.cashflows, out.year, proceeds);
      const flags = estimateFlags(c);
      return {
        id: h.id,
        entryYear: h.entryYear,
        check: h.check,
        invested: h.invested,
        ownership: h.own,
        outcome: c.outcome.type,
        proceeds,
        year: out.year,
        realized: out.realized,
        haircut: out.haircut || null,
        multiple: h.invested ? proceeds / h.invested : 0,
        estimated: flags.length > 0,
        estimateFlags: flags,
      };
    });
  }

  // ---- Scoring (rules section 6–7) ----
  function irr(cashflows) {
    const flows = [];
    for (let y = FIRST_YEAR; y <= VALUATION_YEAR; y++) flows.push(cashflows[y] || 0);
    if (!flows.some((f) => f < 0)) return null;
    if (!flows.some((f) => f > 0)) return -1;
    const npv = (r) => flows.reduce((sum, f, k) => sum + f / Math.pow(1 + r, k), 0);
    let lo = -0.9999;
    let hi = 1;
    while (npv(hi) > 0 && hi < 1e6) hi *= 2;
    if (npv(lo) < 0 || npv(hi) > 0) return null;
    for (let k = 0; k < 200; k++) {
      const mid = (lo + hi) / 2;
      if (npv(mid) > 0) lo = mid;
      else hi = mid;
    }
    return (lo + hi) / 2;
  }

  function netTvpi(invested, totalValue) {
    const paidIn = Math.max(invested, FLOOR) + FEES;
    const carry = CARRY * Math.max(0, totalValue - paidIn);
    return (totalValue - carry) / paidIn;
  }

  // benchmarks: array of records like data/benchmarks.json; null cutoffs → no quartile yet.
  function quartile(net, benchmarks) {
    const b = (benchmarks || []).find((x) => x.vintage === 2012 && x.metric === 'net_TVPI');
    if (!b || [b.bottom_quartile_cutoff, b.median, b.top_quartile_cutoff].some((v) => v == null)) return null;
    if (net >= b.top_quartile_cutoff) return 'top quartile';
    if (net >= b.median) return 'above median';
    if (net >= b.bottom_quartile_cutoff) return 'below median';
    return 'bottom quartile';
  }

  function metrics(state, db, benchmarks) {
    if (!state.finished) throw new Error('Metrics are available after 2020');
    const results = state.results;
    const realized = results.filter((r) => r.realized).reduce((s, r) => s + r.proceeds, 0);
    const unrealized = results.filter((r) => !r.realized).reduce((s, r) => s + r.proceeds, 0);
    const total = realized + unrealized;
    const scored = Math.max(state.invested, FLOOR);
    const best = results.reduce((m, r) => Math.max(m, r.proceeds), 0);
    const net = netTvpi(state.invested, total);
    const estimatedValue = results.filter((r) => r.estimated).reduce((s, r) => s + r.proceeds, 0);
    return {
      invested: state.invested,
      scoredCapital: scored,
      realized,
      unrealized,
      totalValue: total,
      tvpi: total / scored,
      dpi: realized / scored,
      irr: irr(state.cashflows),
      netTvpi: net,
      quartile: quartile(net, benchmarks),
      topDealShare: total > 0 ? best / total : null,
      fundReturners: results.filter((r) => r.proceeds >= FUND_RETURNER).length,
      deals: results.length,
      estimated: results.some((r) => r.estimated),
      estimatedValueShare: total > 0 ? estimatedValue / total : 0,
    };
  }

  // ---- Random-fund benchmark (rules 7b) ----
  function playRandomFund(state, db, fundSeed) {
    const g = newGame(db, fundSeed, { shown: state.shown });
    while (!g.finished) {
      startTurn(g, db);
      for (let offers = pendingOffers(g, db); offers.length; offers = pendingOffers(g, db)) {
        const options = offers[0].options.filter((o) => o.available);
        followOn(g, db, offers[0].id, options[Math.floor(nextRandom(g) * options.length)].choice);
      }
      const pickedThisYear = new Set();
      for (const check of state.checks[g.year] || []) {
        const eligible = (g.shown[g.year] || []).filter((id) =>
          !pickedThisYear.has(id) && check <= maxCheck(company(db, id)) + EPS && check <= g.cash + EPS);
        if (!eligible.length) continue;  // no company left can take this check
        const id = eligible[Math.floor(nextRandom(g) * eligible.length)];
        invest(g, db, id, check);
        pickedThisYear.add(id);
      }
      endTurn(g, db);
    }
    return g;
  }

  function randomBenchmark(state, db, n = 1000) {
    if (!state.finished) throw new Error('The benchmark runs after 2020');
    const player = metrics(state, db).tvpi;
    const tvpis = [];
    for (let i = 0; i < n; i++) tvpis.push(metrics(playRandomFund(state, db, deriveSeed(state.seed, i)), db).tvpi);
    const below = tvpis.filter((t) => t < player - 1e-12).length;
    const ties = tvpis.filter((t) => Math.abs(t - player) <= 1e-12).length;
    const sorted = tvpis.slice().sort((a, b) => a - b);
    return {
      n,
      playerTvpi: player,
      percentile: (100 * (below + 0.5 * ties)) / n,  // share of random funds the player beat (ties count half)
      median: sorted[Math.floor(n / 2)],
      tvpis: sorted,
    };
  }

  // ---- Hindsight fund (rules 7c) ----
  // Companies are independent and cash only goes down (no recycling), so "cash never negative"
  // is the same as total spending ≤ $100M. For each shown company we list every plan (check size ×
  // full/half/skip on each offer), keep the plans that aren't beaten on both cost and value, and
  // pick at most 5 companies a year (rules v2.0) and one plan for each with a knapsack over cost in
  // $10K steps (plan costs are rounded up, so the result is always affordable). The score is
  // value ÷ max(cost, $80M).
  function companyPlans(c) {
    const plans = [{ check: 0, choices: {}, cost: 0, value: 0 }];
    const offered = offeredRounds(c);
    const combos = Math.pow(3, offered.length);
    for (const check of CHECK_SIZES) {
      if (check > maxCheck(c) + EPS) continue;
      for (let k = 0; k < combos; k++) {
        const choices = {};
        let code = k;
        for (const i of offered) {
          choices[i] = CHOICES[code % 3];
          code = Math.floor(code / 3);
        }
        const sim = simulateHolding(c, check, choices);
        plans.push({ check, choices, cost: sim.invested, value: sim.proceeds });
      }
    }
    plans.sort((a, b) => a.cost - b.cost || b.value - a.value);
    const frontier = [];
    for (const p of plans) if (!frontier.length || p.value > frontier[frontier.length - 1].value + EPS) frontier.push(p);
    return frontier;
  }

  function hindsight(state, db, unit = 10e3) {
    const B = Math.floor(FUND_SIZE / unit + EPS);
    let value = new Float64Array(B + 1);  // best value with rounded cost ≤ b, over the years done so far
    let cost = new Float64Array(B + 1);   // exact cost of that portfolio
    const years = [];                     // per year: companies, picks, and how many companies were used
    for (let y = FIRST_YEAR; y <= LAST_NEW_DEAL_YEAR; y++) {
      const ids = state.shown[y] || [];
      // dp[c]: best portfolio using exactly c of this year's companies (on top of the earlier years)
      const dpV = [value.slice()], dpC = [cost.slice()];
      for (let c = 1; c <= DEAL_CAP; c++) { dpV.push(new Float64Array(B + 1).fill(-Infinity)); dpC.push(new Float64Array(B + 1)); }
      const companies = [];
      ids.forEach((id, j) => {
        const plans = companyPlans(company(db, id)).filter((p) => p.check > 0);
        const weights = plans.map((p) => Math.ceil(p.cost / unit - EPS));
        const pick = [];
        for (let c = Math.min(DEAL_CAP, j + 1); c >= 1; c--) {
          const row = new Uint16Array(B + 1);  // 0 = company not used at this count, p + 1 = plan p
          const fromV = dpV[c - 1], fromC = dpC[c - 1], toV = dpV[c], toC = dpC[c];
          for (let b = 0; b <= B; b++) {
            let bestV = toV[b], bestC = toC[b], bestP = 0;
            for (let p = 0; p < plans.length; p++) {
              if (weights[p] > b) break;  // plans are sorted by cost
              const prevV = fromV[b - weights[p]];
              if (prevV === -Infinity) continue;
              const v = prevV + plans[p].value;
              const cc = fromC[b - weights[p]] + plans[p].cost;
              if (v > bestV + EPS || (Math.abs(v - bestV) <= EPS && cc < bestC)) { bestV = v; bestC = cc; bestP = p + 1; }
            }
            toV[b] = bestV; toC[b] = bestC; row[b] = bestP;
          }
          pick[c] = row;
        }
        companies.push({ id, plans, weights, pick });
      });
      // Best over "used 0…5 companies this year" for each budget.
      const used = new Uint8Array(B + 1);
      const nextV = new Float64Array(B + 1), nextC = new Float64Array(B + 1);
      for (let b = 0; b <= B; b++) {
        let bv = -Infinity, bc = 0, bu = 0;
        for (let c = 0; c <= DEAL_CAP; c++) {
          const v = dpV[c][b];
          if (v > bv + EPS || (Math.abs(v - bv) <= EPS && dpC[c][b] < bc)) { bv = v; bc = dpC[c][b]; bu = c; }
        }
        nextV[b] = bv; nextC[b] = bc; used[b] = bu;
      }
      value = nextV;
      cost = nextC;
      years.push({ companies, used });
    }
    let bestB = 0;
    let bestScore = -1;
    for (let b = 0; b <= B; b++) {
      const score = value[b] / Math.max(cost[b], FLOOR);
      if (score > bestScore + 1e-12) { bestScore = score; bestB = b; }
    }
    // Walk back, year by year and company by company, to recover each plan.
    const plan = [];
    let b = bestB;
    for (let k = years.length - 1; k >= 0; k--) {
      const { companies, used } = years[k];
      let c = used[b];
      for (let j = companies.length - 1; j >= 0 && c > 0; j--) {
        const co = companies[j];
        const p = co.pick[c] ? co.pick[c][b] : 0;
        if (!p) continue;
        const chosen = co.plans[p - 1];
        plan.push({ id: co.id, check: chosen.check, choices: chosen.choices, cost: chosen.cost, value: chosen.value });
        b -= co.weights[p - 1];
        c -= 1;
      }
    }
    plan.reverse();
    const replay = replayPlan(state, db, plan);
    return { plan, state: replay, metrics: metrics(replay, db) };
  }

  // Play a fixed plan through the normal turn-by-turn engine (checks the plan follows every rule).
  function replayPlan(state, db, plan) {
    const byId = {};
    for (const p of plan) byId[p.id] = p;
    const g = newGame(db, state.seed, { shown: state.shown });
    while (!g.finished) {
      startTurn(g, db);
      for (let offers = pendingOffers(g, db); offers.length; offers = pendingOffers(g, db)) {
        const o = offers[0];
        followOn(g, db, o.id, byId[o.id].choices[o.roundIndex] || 'skip');
      }
      for (const id of g.shown[g.year] || []) if (byId[id] && g.year <= LAST_NEW_DEAL_YEAR) invest(g, db, id, byId[id].check);
      endTurn(g, db);
    }
    return g;
  }

  return {
    // constants
    FUND_SIZE, FLOOR, CHECK_SIZES, FIRST_YEAR, LAST_NEW_DEAL_YEAR, LAST_FOLLOW_ON_YEAR, VALUATION_YEAR,
    DEALS_PER_YEAR, DEAL_CAP, WARNING_YEAR, WARNING_LEVEL, FUND_RETURNER,
    // data
    buildDb, entryRound, entryYear, maxCheck, applyYear, isOffered, offeredRounds, outcomeValue, estimateFlags,
    // game
    newGame, startTurn, pendingOffers, allowedChecks, followOn, invest, endTurn,
    // scoring
    metrics, irr, netTvpi, quartile, randomBenchmark, hindsight,
    // building blocks (exported for tests)
    dilute, followOnAmount, simulateHolding, replayPlan, playRandomFund, hashSeed, deriveSeed, nextRandom,
  };
});
