'use strict';
// Balance simulation for decision 16 (docs/decision-16-balance.md).
// Every simulated player picks companies at random (no skill), so the results show what luck earns.
// The engine is NOT changed: the extra constraints tested here (new-deal cap, follow-on reserve,
// single-company cap with LPAC approval) are enforced in this script, by the simulated player.
//
// Run: node scripts/balance-sim.js [options|constraints|cash|hindsight|all]   (default: all)
//   options      the first round of options (400 games per style)
//   constraints  realistic constraints on top of C2/C3 (1,000 games per style)
//   cash         when "invest in every deal" runs out of cash under the current rules
//   hindsight    timing of the engine's hindsight fund on real games
const path = require('path');
const E = require(path.join(__dirname, '..', 'game', 'engine.js'));
// POWER_LAW_DATA can point to another companies.json (for before/after comparisons).
const base = require(process.env.POWER_LAW_DATA || path.join(__dirname, '..', 'data', 'companies.json'));

const BIG = 50;  // "big winner": an entry check, no follow-ons, returns ≥ 50x
const multCache = new Map();
const mult = (c) => {
  if (!multCache.has(c.id)) { const s = E.simulateHolding(c, 250e3, {}); multCache.set(c.id, s.proceeds / s.invested); }
  return multCache.get(c.id);
};
const isBig = (c) => mult(c) >= BIG;
const isFail = (c) => c.outcome.type === 'shutdown' || (c.outcome.type !== 'private' && c.outcome.value < c.total_funding);
const clone = (x) => JSON.parse(JSON.stringify(x));
const q = (a, p) => { a = a.slice().sort((x, y) => x - y); return a[Math.floor(p * (a.length - 1))]; };
const f1 = (x) => x.toFixed(1), pc = (x) => (x > 0 && x < 0.005 ? '<1%' : Math.round(100 * x) + '%'), $m = (x) => '$' + (x / 1e6).toFixed(1) + 'M';

function withExtraFailures(src, perYear) {
  const out = clone(src);
  for (let y = 2012; y <= 2016; y++) {
    const fails = src.filter((c) => E.entryYear(c) === y && isFail(c));
    for (let k = 0; k < perYear; k++) { const c = clone(fails[k % fails.length]); c.id = `${c.id}-x${k}`; out.push(c); }
  }
  return out;
}
function withPoolDilution(src, d) {
  return clone(src).map((c) => { c.outcome.value *= Math.pow(1 - d, c.rounds.length - 1 - c.entry_round_index); return c; });
}
function rng(seed) { const s = { rng: E.hashSeed(seed) }; return () => E.nextRandom(s); }

// The 10 deals shown each year, with `perYear` big winners a year and at most `total` per game.
// Which years get a big winner, which big winner, and where it sits in the list are all random.
// (Fixed 2026-11-22: the first version always put the allowed big winner in 2012, near the top of the list.)
function cappedShown(db, seed, perYear, total = 99) {
  const r = rng('cap' + seed);
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const allowed = new Set();
  let n = 0;
  for (const y of shuffle([2012, 2013, 2014, 2015, 2016])) {
    for (const id of shuffle(db.pools[y].filter((x) => isBig(db.byId[x]))).slice(0, perYear)) if (n < total) { allowed.add(id); n++; }
  }
  const shown = {};
  for (let y = 2012; y <= 2016; y++) {
    const keep = db.pools[y].filter((id) => allowed.has(id));
    const rest = shuffle(db.pools[y].filter((id) => !isBig(db.byId[id])));
    shown[y] = shuffle(keep.concat(rest.slice(0, 10 - keep.length)));
  }
  return shown;
}
const SHOWN = { none: null, C1: { perYear: 1 }, C2: { perYear: 1, total: 2 }, C3: { perYear: 1, total: 1 } };
const shownFor = (db, seed, key) => (SHOWN[key] ? cappedShown(db, seed, SHOWN[key].perYear, SHOWN[key].total) : null);

// ---------------------------------------------------------------------------------------------
// Part 1: the first round of options (unchanged from the first write-up)
// ---------------------------------------------------------------------------------------------
function partOptions() {
  const SEEDS = 400;
  const STYLES = { picky: { p: 0.3, fo: 'skip' }, average: { p: 0.6, fo: 'random' }, allin: { p: 1, fo: 'full' } };
  function game(db, seed, style, shown) {
    const s = E.newGame(db, seed, shown ? { shown } : {});
    const r = rng('player' + seed); const pick = (a) => a[Math.floor(r() * a.length)];
    while (!s.finished) {
      E.startTurn(s, db);
      for (let o = E.pendingOffers(s, db); o.length; o = E.pendingOffers(s, db)) {
        const av = o[0].options.filter((x) => x.available);
        const ch = style.fo === 'random' ? pick(av).choice : (av.find((x) => x.choice === style.fo) || av[av.length - 1]).choice;
        E.followOn(s, db, o[0].id, ch);
      }
      let n = 0;
      for (const id of s.shown[s.year] || []) {
        if (n >= (style.maxPerYear || 99)) break;
        const a = E.allowedChecks(s, db, id);
        if (a.length && r() < style.p) { E.invest(s, db, id, style.maxPerYear ? a[a.length - 1] : pick(a)); n++; }
      }
      E.endTurn(s, db);
    }
    return E.metrics(s, db);
  }
  function run(key, name, companies, opts = {}) {
    const db = E.buildDb(companies);
    console.log('\n' + key + '. ' + name);
    for (const [k, st] of Object.entries(STYLES)) {
      const style = { ...st, ...(opts.maxPerYear ? { maxPerYear: opts.maxPerYear } : {}) };
      const ms = [];
      for (let seed = 1; seed <= SEEDS; seed++) ms.push(game(db, seed, style, opts.cap != null ? cappedShown(db, seed, opts.cap, opts.total) : null));
      const g = ms.map((m) => m.tvpi), n = ms.map((m) => m.netTvpi);
      console.log(`  ${k.padEnd(8)} gross p10/med/p90 ${f1(q(g, .1))}/${f1(q(g, .5))}/${f1(q(g, .9))}  net med ${f1(q(n, .5))}  net>=2x ${pc(n.filter((x) => x >= 2).length / SEEDS)}  net>=3x ${pc(n.filter((x) => x >= 3).length / SEEDS)}  net<1x ${pc(n.filter((x) => x < 1).length / SEEDS)}  inv med ${$m(q(ms.map((m) => m.invested), .5))}`);
    }
  }
  console.log('=== Part 1: first round of options (400 games per style) ===');
  run('0', 'Current', base);
  run('B', 'Max 4 new deals per year (largest allowed check)', base, { maxPerYear: 4 });
  run('C1', 'At most 1 big winner in each year\'s 10 deals', base, { cap: 1 });
  run('C2', 'At most 2 big winners in the whole game', base, { cap: 1, total: 2 });
  run('C3', 'At most 1 big winner in the whole game', base, { cap: 1, total: 1 });
  run('D1', '+10 failures per year (pools of 30)', withExtraFailures(base, 10));
  run('D2', '+20 failures per year (pools of 40)', withExtraFailures(base, 20));
  run('D3', '+40 failures per year (pools of 60)', withExtraFailures(base, 40));
  run('E', 'Option-pool dilution 5% per later round', withPoolDilution(base, 0.05));
  run('D1+C2', 'Pools of 30 + at most 2 big winners per game', withExtraFailures(base, 10), { cap: 1, total: 2 });
  run('D2+C1', 'Pools of 40 + at most 1 big winner per year', withExtraFailures(base, 20), { cap: 1 });
}

// ---------------------------------------------------------------------------------------------
// Part 2: realistic constraints on top of C2 / C3
// ---------------------------------------------------------------------------------------------
// rules:
//   dealCap      max new companies per year (null = no cap)
//   reserve      max total of initial checks over the whole game (null = no limit); follow-ons may use any cash
//   companyCap   max total invested in one company, initial + follow-ons (null = no cap), = 10% of the $100M fund
//   lpacAfter2016  true: in 2017–2020 each year still has `dealCap` slots, usable only for LPAC requests
//                  false: no slots after 2016, so no LPAC approvals after 2016
// LPAC approval lifts the company cap for that company for the rest of the game.
// It uses one of that year's new-deal slots; with no deal cap there are no slots to use, so it is always allowed.
//
// styles (all pick companies at random, no skill):
//   random        invests in each shown deal with 60% chance, random allowed check, random allowed follow-on;
//                 when the company cap blocks a follow-on option and a slot is free, asks LPAC with 50% chance
//   spray         invests in every shown deal it is allowed to, random allowed check; full pro rata (else half);
//                 always asks LPAC when the cap blocks full or half pro rata and a slot is free
//   concentrated  2 new deals a year: the shown companies that can take the largest check (ties: random),
//                 largest allowed check; full pro rata (else half); always asks LPAC when blocked and a slot is free
//   concRandom    (diagnostic) same as concentrated, but the 2 companies are random instead of the biggest rounds
const STYLES2 = {
  random: { deals: 'random', p: 0.6, followOn: 'random', lpac: 0.5 },
  spray: { deals: 'all', followOn: 'full', lpac: 1 },
  concentrated: { deals: 'concentrated', perYear: 2, followOn: 'full', lpac: 1, largest: true },
  concRandom: { deals: 'all', perYear: 2, followOn: 'full', lpac: 1, largest: true },
};
const CAP = 0.1 * E.FUND_SIZE;  // 10% of the $100M fund = $10M
const RESERVE = 0.5 * E.FUND_SIZE;  // initial checks ≤ $50M

function playConstrained(db, seed, style, rules, shown) {
  const s = E.newGame(db, seed, shown ? { shown } : {});
  const r = rng('player' + seed); const pick = (a) => a[Math.floor(r() * a.length)];
  const approved = new Set();
  let initialSpent = 0, lpac = 0;
  while (!s.finished) {
    E.startTurn(s, db);
    const y = s.year;
    let slots = rules.dealCap == null ? Infinity : (y <= 2016 || rules.lpacAfter2016 ? rules.dealCap : 0);
    // 1. follow-on offers (they come before new deals)
    for (let o = E.pendingOffers(s, db); o.length; o = E.pendingOffers(s, db)) {
      const off = o[0];
      const h = s.holdings.find((x) => x.id === off.id);
      const capOk = (x) => !rules.companyCap || approved.has(off.id) || h.invested + x.amount <= rules.companyCap + 1e-6;
      let av = off.options.filter((x) => x.available && capOk(x));
      const blocked = off.options.filter((x) => x.available && !capOk(x));
      if (blocked.length && slots > 0 && r() < style.lpac) {
        approved.add(off.id); slots--; lpac++;
        av = off.options.filter((x) => x.available);
      }
      const want = style.followOn === 'random' ? pick(av)
        : av.find((x) => x.choice === 'full') || av.find((x) => x.choice === 'half') || av.find((x) => x.choice === 'skip');
      E.followOn(s, db, off.id, want.choice);
    }
    // 2. new deals
    if (y <= 2016) {
      const checksFor = (id) => E.allowedChecks(s, db, id).filter((c) => rules.reserve == null || initialSpent + c <= rules.reserve + 1e-6);
      let order = s.shown[y].slice();
      if (style.deals === 'concentrated') {
        const best = Object.fromEntries(order.map((id) => [id, Math.max(0, ...checksFor(id))]));
        order = order.map((id, k) => [id, k]).sort((a, b) => best[b[0]] - best[a[0]] || a[1] - b[1]).map((x) => x[0]);
      }
      let made = 0;
      for (const id of order) {
        if (slots <= 0 || made >= (style.perYear || 99)) break;
        const checks = checksFor(id);
        if (!checks.length) continue;
        if (style.deals === 'random' && r() >= style.p) continue;
        const check = style.largest ? checks[checks.length - 1] : pick(checks);
        E.invest(s, db, id, check);
        initialSpent += check; slots--; made++;
      }
    }
    E.endTurn(s, db);
  }
  const m = E.metrics(s, db);
  return { m, heldBig: s.holdings.filter((h) => isBig(db.byId[h.id])).length, shownBig: Object.values(s.shown).flat().filter((id) => isBig(db.byId[id])).length, lpac, initialSpent };
}

const BUCKETS = [[-Infinity, 0.5, '<0.5x'], [0.5, 1, '0.5–1x'], [1, 2, '1–2x'], [2, 3, '2–3x'], [3, 5, '3–5x'], [5, 10, '5–10x'], [10, Infinity, '≥10x']];
function summarize(rs) {
  const n = rs.map((x) => x.m.netTvpi), N = rs.length;
  return {
    p: [0.05, 0.1, 0.25, 0.5, 0.75, 0.9, 0.95].map((p) => q(n, p)),
    ge3: n.filter((x) => x >= 3).length / N,
    lt1: n.filter((x) => x < 1).length / N,
    buckets: BUCKETS.map(([lo, hi]) => n.filter((x) => x >= lo && x < hi).length / N),
    heldBig: rs.filter((x) => x.heldBig > 0).length / N,
    shownBig: rs.filter((x) => x.shownBig > 0).length / N,
    lpacGames: rs.filter((x) => x.lpac > 0).length / N,
    lpacMean: rs.reduce((a, x) => a + x.lpac, 0) / N,
    deals: q(rs.map((x) => x.m.deals), 0.5),
    invested: q(rs.map((x) => x.m.invested), 0.5),
  };
}

function partConstraints(GAMES = 1000) {
  const db = E.buildDb(base);
  const all = (dealCap, extra = {}) => ({ dealCap, reserve: RESERVE, companyCap: CAP, lpacAfter2016: true, ...extra });
  const scenarios = [
    ['C2', 'C2, no new constraints', 'C2', {}],
    ['C2-all4', 'C2 + all three (deal cap 4)', 'C2', all(4)],
    ['C2-all6', 'C2 + all three (deal cap 6)', 'C2', all(6)],
    ['C3', 'C3, no new constraints', 'C3', {}],
    ['C3-all4', 'C3 + all three (deal cap 4)', 'C3', all(4)],
    ['C3-all6', 'C3 + all three (deal cap 6)', 'C3', all(6)],
    ['C3-cap4', 'C3 + deal cap 4 only', 'C3', { dealCap: 4 }],
    ['C3-cap6', 'C3 + deal cap 6 only', 'C3', { dealCap: 6 }],
    ['C3-reserve', 'C3 + 50% follow-on reserve only', 'C3', { reserve: RESERVE }],
    ['C3-company', 'C3 + 10% company cap with LPAC only', 'C3', { companyCap: CAP }],
    ['C3-all4-noLpac17', 'C3 + all three (cap 4), no LPAC slots after 2016', 'C3', all(4, { lpacAfter2016: false })],
    ['C3-all6-noLpac17', 'C3 + all three (cap 6), no LPAC slots after 2016', 'C3', all(6, { lpacAfter2016: false })],
  ];
  console.log(`\n=== Part 2: realistic constraints (${GAMES} games per style; net TVPI) ===`);
  console.log('Fund size for the company cap: $100M committed (cap $10M); reserve: initial checks ≤ $50M.');
  const out = {};
  for (const [key, name, shownKey, rules] of scenarios) {
    console.log(`\n${key}: ${name}`);
    out[key] = {};
    for (const [sk, style] of Object.entries(STYLES2)) {
      const rs = [];
      for (let seed = 1; seed <= GAMES; seed++) rs.push(playConstrained(db, seed, style, rules, shownFor(db, seed, shownKey)));
      const S = (out[key][sk] = summarize(rs));
      console.log(`  ${sk.padEnd(12)} p5/10/25/50/75/90/95 ${S.p.map(f1).join('/')}  ≥3x ${pc(S.ge3)}  <1x ${pc(S.lt1)}  held big ${pc(S.heldBig)} (shown ${pc(S.shownBig)})  LPAC used ${pc(S.lpacGames)} of games (avg ${S.lpacMean.toFixed(2)})  deals ${S.deals}  inv ${$m(S.invested)}`);
      console.log(`  ${''.padEnd(12)} buckets ${BUCKETS.map((b, i) => b[2] + ' ' + pc(S.buckets[i])).join(', ')}`);
    }
  }
  return out;
}

// ---------------------------------------------------------------------------------------------
// Part 3: when "invest in every deal" runs out of cash under the current rules
// ---------------------------------------------------------------------------------------------
// Same "all-in" player as part 1: every shown deal, random allowed check, full pro rata when affordable, else skip.
// "Ran out" = the first year a full pro rata offer could not be paid. Missed = full pro rata it couldn't pay
// from then on. "Worth" = what the missed ownership would have returned (diluted by later rounds at $0).
function partCash(GAMES = 400) {
  const db = E.buildDb(base);
  console.log(`\n=== Part 3: "invest in every deal" under the current rules (${GAMES} games) ===`);
  for (const key of ['none', 'C2', 'C3']) {
    const runOut = {}, missed = [], worth = [], dealYear = {}, lostDeals = [];
    let neverRanOut = 0;
    for (let seed = 1; seed <= GAMES; seed++) {
      const shown = shownFor(db, seed, key);
      const s = E.newGame(db, seed, shown ? { shown } : {});
      const r = rng('player' + seed); const pick = (a) => a[Math.floor(r() * a.length)];
      let first = null, miss = 0, val = 0, firstDealMiss = null, skippedDeals = 0;
      while (!s.finished) {
        E.startTurn(s, db);
        for (let o = E.pendingOffers(s, db); o.length; o = E.pendingOffers(s, db)) {
          const off = o[0];
          const full = off.options.find((x) => x.choice === 'full');
          const ch = full.available ? full : off.options.find((x) => x.choice === 'skip');  // as in part 1: full, else skip
          if (!full.available) {
            if (first == null) first = s.year;
            const c = db.byId[off.id];
            const short = full.amount - ch.amount;
            let own = short / c.rounds[off.roundIndex].post_money;
            for (let i = off.roundIndex + 1; i < c.rounds.length; i++) own = E.dilute(own, c.rounds[i], 0);
            miss += short; val += own * E.outcomeValue(c).value;
          }
          E.followOn(s, db, off.id, ch.choice);
        }
        for (const id of s.shown[s.year] || []) {
          const a = E.allowedChecks(s, db, id);
          if (a.length) { r(); E.invest(s, db, id, pick(a)); }   // r() keeps the same draws as part 1
          else if (s.year <= 2016 && E.maxCheck(db.byId[id]) >= 250e3) { skippedDeals++; if (firstDealMiss == null) firstDealMiss = s.year; }
        }
        E.endTurn(s, db);
      }
      if (first == null) neverRanOut++; else runOut[first] = (runOut[first] || 0) + 1;
      if (firstDealMiss != null) dealYear[firstDealMiss] = (dealYear[firstDealMiss] || 0) + 1;
      missed.push(miss); worth.push(val); lostDeals.push(skippedDeals);
    }
    const yrs = (o) => Object.keys(o).sort().map((y) => `${y}: ${pc(o[y] / GAMES)}`).join(', ');
    console.log(`\n${key === 'none' ? 'Current (random 10 deals)' : key}`);
    console.log(`  first year a full pro rata couldn't be paid: ${yrs(runOut)}${neverRanOut ? `, never: ${pc(neverRanOut / GAMES)}` : ''}`);
    console.log(`  missed follow-on after that: p25/median/p75 ${$m(q(missed, .25))}/${$m(q(missed, .5))}/${$m(q(missed, .75))}; it would have returned p25/median/p75 ${$m(q(worth, .25))}/${$m(q(worth, .5))}/${$m(q(worth, .75))}`);
    console.log(`  first year a new deal couldn't be made for lack of cash: ${yrs(dealYear) || 'never'}; deals missed: median ${q(lostDeals, .5)}`);
  }
}

// ---------------------------------------------------------------------------------------------
// Part 4: engine hindsight fund timing on real games
// ---------------------------------------------------------------------------------------------
function partHindsight(GAMES = 30) {
  const db = E.buildDb(base);
  console.log(`\n=== Part 4: engine hindsight fund (current rules), ${GAMES} games each ===`);
  for (const key of ['none', 'C2', 'C3']) {
    const times = [];
    for (let seed = 1; seed <= GAMES; seed++) {
      const shown = shownFor(db, seed, key);
      const g = E.newGame(db, seed, shown ? { shown } : {});
      while (!g.finished) { E.startTurn(g, db); E.endTurn(g, db); }
      const t = process.hrtime.bigint();
      E.hindsight(g, db);
      times.push(Number(process.hrtime.bigint() - t) / 1e6);
    }
    console.log(`  ${key === 'none' ? 'Current' : key}: median ${q(times, .5).toFixed(0)} ms, max ${Math.max(...times).toFixed(0)} ms`);
  }
}

module.exports = { playConstrained, summarize, shownFor, STYLES2, CAP, RESERVE, mult, isBig };

if (require.main === module) {
  const part = process.argv[2] || 'all';
  if (part === 'options' || part === 'all') partOptions();
  if (part === 'constraints' || part === 'all') partConstraints();
  if (part === 'cash' || part === 'all') partCash();
  if (part === 'hindsight' || part === 'all') partHindsight();
}
