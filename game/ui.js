/* ui.js — Power Law screens. All game logic lives in engine.js; this file only draws and
 * passes the player's choices to the engine.
 *
 * Flow: start screen → one screen per year (2012–2020) → 2026 reveal.
 * Within a year: answer the follow-on offers (confirm), then pick new deals, then "End year".
 * Choices can be changed until they are confirmed. Years with nothing to decide are skipped
 * automatically (rules section 2). The game is saved in this browser after every step.
 */
(function () {
  'use strict';
  const E = window.PowerLawEngine;
  const app = document.getElementById('app');
  if (!E || !Array.isArray(window.COMPANIES)) {
    app.innerHTML = '<div class="fatal">Game data is missing. Run <code>node scripts/export.js</code> to build <code>game/data.js</code>.</div>';
    return;
  }
  const BENCHMARKS = window.BENCHMARKS || [];
  const db = E.buildDb(window.COMPANIES);
  const SAVE_KEY = 'powerlaw.save.v1';
  const YEARS = [2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2026];
  let G = null;
  const flipped = new Set();  // deal cards showing their back (this year only; not saved)        // the current game: {seed, state, log, offersDone, pendingOffers, pendingDeals, dealOrder, bench, hind}
  let charts = [];

  // ---------- formatting ----------
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  function money(x) {
    const a = Math.abs(x), sign = x < 0 ? '−' : '';
    if (a >= 1e9) return `${sign}$${(a / 1e9).toFixed(a >= 1e10 ? 1 : 2)}B`;
    if (a >= 1e6) return `${sign}$${(a / 1e6).toFixed(a >= 1e8 ? 0 : 1).replace(/\.0$/, '')}M`;
    if (a >= 1e3) return `${sign}$${Math.round(a / 1e3)}K`;
    return `${sign}$${Math.round(a)}`;
  }
  const pct = (x) => (x * 100 < 1 ? (x * 100).toFixed(2) : (x * 100).toFixed(1)) + '%';
  const times = (x) => (x == null || !isFinite(x) ? 'n/a' : x.toFixed(2) + 'x');
  const multiple = (x) => (x >= 10 ? Math.round(x) + 'x' : x.toFixed(1) + 'x');
  const company = (id) => db.byId[id];
  const card = (id) => company(id).card;

  // ---------- saving (per-browser convenience; the game works without it) ----------
  function save() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(G)); } catch (e) { /* storage unavailable */ }
  }
  function loadSave() {
    try { const g = JSON.parse(localStorage.getItem(SAVE_KEY)); return g && g.state ? g : null; } catch (e) { return null; }
  }

  // ---------- holdings helpers ----------
  // Ownership as the player knows it: IPO raises are applied silently by the engine, but the
  // outcome stays hidden until 2026, so their dilution isn't shown during play.
  function knownOwnership(h) {
    const c = company(h.id);
    let own = h.own;
    for (let i = c.entry_round_index + 1; i < h.next; i++) {
      const r = c.rounds[i];
      if (r.type === 'IPO') own /= 1 - r.amount / r.post_money;
    }
    return own;
  }
  function lastKnownRound(h) {
    const c = company(h.id);
    for (let i = Math.min(h.next, c.rounds.length) - 1; i >= c.entry_round_index; i--) if (c.rounds[i].type !== 'IPO') return c.rounds[i];
    return c.rounds[c.entry_round_index];
  }
  const offerAmount = (o, choice) => (o.options.find((x) => x.choice === choice) || { amount: 0 }).amount;

  function currentOffers() { return G.state.finished ? [] : E.pendingOffers(G.state, db); }
  function pendingOfferTotal(offers, exceptId) {
    return offers.reduce((s, o) => s + (o.id !== exceptId && G.pendingOffers[o.id] ? offerAmount(o, G.pendingOffers[o.id]) : 0), 0);
  }
  function pendingDealTotal(exceptId) {
    return Object.entries(G.pendingDeals).reduce((s, [id, x]) => s + (id !== exceptId ? x : 0), 0);
  }
  function freeCash(offers, exceptId) {
    return G.state.cash - pendingOfferTotal(offers, exceptId) - pendingDealTotal(exceptId);
  }
  const pickedCount = () => Object.keys(G.pendingDeals).length;
  function dealChecks(id, offers) {
    const c = company(id);
    const room = freeCash(offers, id);
    const capFull = pickedCount() >= E.DEAL_CAP && !G.pendingDeals[id];
    return E.CHECK_SIZES.map((x) => ({ check: x, fits: x <= E.maxCheck(c) + 1e-6, affordable: x <= room + 1e-6, capFull }));
  }

  // ---------- game flow ----------
  function newGame(seed) {
    destroyCharts();
    G = { seed: String(seed), state: E.newGame(db, String(seed)), log: [], offersDone: false, pendingOffers: {}, pendingDeals: {}, dealOrder: [], bench: null, hind: null };
    beginYear();
  }

  function addLog(text, kind) { G.log.unshift({ year: G.state.year, text, kind: kind || '' }); G.log = G.log.slice(0, 80); }

  // Start the current year; years with nothing to decide are skipped (rules section 2).
  function beginYear() {
    for (;;) {
      const turn = E.startTurn(G.state, db);
      if (turn.hasDecisions) break;
      addLog('No portfolio company raised a round.', 'quiet');
      E.endTurn(G.state, db);
      if (G.state.finished) { save(); renderReveal(); return; }
    }
    G.pendingOffers = {};
    G.pendingDeals = {};
    G.dealOrder = [];
    flipped.clear();
    G.offersDone = currentOffers().length === 0;
    save();
    renderTurn();
  }

  function confirmOffers() {
    const offers = currentOffers();
    if (!offers.every((o) => G.pendingOffers[o.id])) return;
    for (const o of offers) {
      const choice = G.pendingOffers[o.id];
      const amount = offerAmount(o, choice);
      E.followOn(G.state, db, o.id, choice);
      const label = { full: 'full pro rata', half: 'half pro rata', skip: 'skipped' }[choice];
      addLog(`${card(o.id).codename} ${o.round.type}: ${label}${amount ? ', ' + money(amount) : ''}.`, choice === 'skip' ? 'quiet' : 'follow');
    }
    G.pendingOffers = {};
    const more = currentOffers();
    if (more.length) addLog(`${more.length === 1 ? 'A company raised' : 'Companies raised'} a second round this year.`, 'quiet');
    G.offersDone = more.length === 0;
    save();
    renderTurn();
  }

  function endYear() {
    if (!G.offersDone) return;
    for (const id of G.dealOrder) {
      const check = G.pendingDeals[id];
      if (!check) continue;
      E.invest(G.state, db, id, check);
      const c = company(id);
      addLog(`Invested ${money(check)} in ${c.card.codename} (${c.card.stage}) for ${pct(check / E.entryRound(c).post_money)}.`, 'invest');
    }
    const year = G.state.year;
    if (year <= E.LAST_NEW_DEAL_YEAR && !G.dealOrder.some((id) => G.pendingDeals[id])) addLog('No new investments.', 'quiet');
    G.pendingDeals = {};
    G.dealOrder = [];
    E.endTurn(G.state, db);
    if (G.state.finished) { save(); renderReveal(); return; }
    beginYear();
  }

  // ---------- start screen ----------
  const linkSeed = (() => { try { return (new URLSearchParams(window.location.search).get('seed') || '').slice(0, 40); } catch (e) { return ''; } })();

  function renderStart() {
    destroyCharts();
    const saved = loadSave();
    const resumable = saved && !saved.state.finished;
    app.innerHTML = `
      <main class="start">
        <div class="start-hero">
          <p class="eyebrow">A venture capital simulation with real startup data</p>
          <h1>Power Law</h1>
          <p class="lede">You run a <strong>$100M venture fund</strong>. From 2012 to 2016 you see real US startups at their first
          institutional round, with names hidden. Decide who to back and how much. Until 2020 you decide on follow-on rounds.
          Then the game jumps to <strong>2026</strong> and shows what really happened.</p>
          <form class="start-form" data-form="start">
            <label for="seed">Game seed <span class="muted">(optional; the same seed shows the same deals)</span></label>
            <div class="row">
              <input id="seed" name="seed" type="text" autocomplete="off" placeholder="random" maxlength="40" value="${esc(linkSeed)}">
              <button class="btn primary" type="submit">Start a new fund</button>
            </div>
          </form>
          ${resumable ? `<button class="btn" data-action="resume">Resume your ${saved.state.year} fund (seed ${esc(saved.seed)})</button>` : ''}
          ${saved && saved.state.finished ? `<button class="btn ghost" data-action="resume">See your last fund's results</button>` : ''}
          ${linkSeed ? `<p class="muted small">The seed <strong>${esc(linkSeed)}</strong> came from your link: you'll see the same deals as the person who shared it.</p>` : ''}
          <p class="share-line"><button class="linklike" data-action="share">Share the game (QR code)</button></p>
        </div>
        <section class="rules-grid">
          ${ruleCard('2012–2016', 'Invest', 'Each year, 10 companies raising their first round. Back up to 5 of them with checks of $250K–$5M (at most 50% of the round), at the real post-money valuation.')}
          ${ruleCard('2013–2020', 'Follow on', 'When a portfolio company raises again: full pro rata (keep your %), half, or skip and get diluted. Keep cash in reserve.')}
          ${ruleCard('2026', 'Reveal', 'Real outcomes: IPOs (valued when the lock-up ends), acquisitions, shutdowns, still private. Exit cash is not reinvested.')}
          ${ruleCard('Score', 'TVPI, DPI, IRR', 'TVPI and DPI divide by at least $80M, so unused cash counts against you. Compare yourself with 1,000 random funds and the best fund hindsight allows.')}
        </section>
        <p class="fineprint">${window.DATA_INFO ? `${window.DATA_INFO.companies} verified companies, data exported ${esc(window.DATA_INFO.exported)}.` : ''}
        Every number has a source; estimates are marked in the reveal. Pitch cards are placeholders until the full cards are written.</p>
      </main>`;
  }
  const ruleCard = (when, title, text) => `<div class="rule-card"><span class="when">${when}</span><h3>${title}</h3><p>${text}</p></div>`;

  // ---------- year screen ----------
  function renderTurn() {
    destroyCharts();
    const s = G.state;
    const offers = currentOffers();
    const deals = s.year <= E.LAST_NEW_DEAL_YEAR ? s.shown[s.year] || [] : [];
    const planned = pendingOfferTotal(offers) + pendingDealTotal();
    const investedPlus = s.invested + planned;
    const warning = s.year === E.WARNING_YEAR && s.invested < E.WARNING_LEVEL;
    const paper = s.holdings.reduce((sum, h) => sum + knownOwnership(h) * lastKnownRound(h).post_money, 0);
    const endLabel = s.year === E.LAST_FOLLOW_ON_YEAR ? 'Finish 2020 and jump to 2026'
      : s.year === E.LAST_NEW_DEAL_YEAR ? 'End 2016 (last year for new deals)' : `End ${s.year}`;

    app.innerHTML = `
      ${header()}
      <main class="turn">
        <section class="stats">
          ${stat('Cash left', money(s.cash - planned), planned ? `${money(s.cash)} before this year's choices` : 'No recycling: exit cash is not reinvested')}
          <div class="stat tracker">
            <span class="label">Invested so far</span>
            <span class="value">${money(s.invested)} <span class="of">of $80M</span></span>
            <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="80" aria-valuenow="${(s.invested / 1e6).toFixed(1)}">
              <span class="fill" style="width:${Math.min(100, (s.invested / E.FLOOR) * 100)}%"></span>
              <span class="fill planned" style="left:${Math.min(100, (s.invested / E.FLOOR) * 100)}%;width:${Math.max(0, Math.min(100, (investedPlus / E.FLOOR) * 100) - Math.min(100, (s.invested / E.FLOOR) * 100))}%"></span>
            </div>
            <span class="sub">${planned ? `+${money(planned)} planned this year · ` : ''}scores divide by at least $80M</span>
          </div>
          ${stat('Portfolio', `${s.holdings.length} ${s.holdings.length === 1 ? 'company' : 'companies'}`, s.holdings.length ? `Paper value ${money(paper)} at last round prices` : 'No investments yet')}
        </section>
        ${warning ? `<div class="banner warn" role="status"><strong>Last year for new deals.</strong> You've invested ${money(s.invested)} so far. Your score divides by at least $80M, so cash you never invest counts against you. (This is a warning only.)</div>` : ''}
        <div class="columns">
          <div class="main-col">
            ${offers.length || (s.year > E.FIRST_YEAR && !G.offersDone) ? offersSection(offers) : ''}
            ${deals.length ? dealsSection(deals, offers) : `<section class="panel"><h2>No new deals</h2><p class="muted">The investment period ended in 2016. From now on you only decide on follow-on rounds.</p></section>`}
            <div class="end-row">
              ${!G.offersDone ? '<span class="muted">Confirm the follow-on choices first.</span>' : ''}
              <button class="btn primary big" data-action="end-year" ${G.offersDone ? '' : 'disabled'}>${endLabel} →</button>
            </div>
          </div>
          <aside class="side-col">
            ${portfolioPanel()}
            ${logPanel()}
            ${helpPanel()}
          </aside>
        </div>
      </main>`;
    centerTimeline();
  }

  function header() {
    const y = G.state.year;
    return `<header class="top">
      <button class="brand" data-action="menu" title="Back to the start screen (your game is saved)">Power Law</button>
      <ol class="timeline" aria-label="Game timeline">
        ${YEARS.map((yr) => `<li class="${yr === y ? 'now' : yr < y ? 'past' : ''} ${yr === 2026 ? 'yr-reveal' : ''} ${yr <= 2016 ? 'yr-invest' : ''}"><span>${yr === 2026 ? '→ 2026' : yr}</span></li>`).join('')}
      </ol>
      <span class="seed" title="Share this seed to replay the same deals">seed ${esc(G.seed)}</span>
      <button class="btn small-btn" data-action="share" title="QR code and link to this game">Share</button>
    </header>`;
  }
  // On narrow screens the timeline scrolls sideways; keep the current year in view.
  function centerTimeline() {
    const tl = document.querySelector('.timeline'), now = tl && tl.querySelector('.now');
    if (now) tl.scrollLeft = now.offsetLeft - tl.clientWidth / 2 + now.offsetWidth / 2;
  }
  const stat = (label, value, sub) => `<div class="stat"><span class="label">${label}</span><span class="value">${value}</span><span class="sub">${sub}</span></div>`;

  function offersSection(offers) {
    const allChosen = offers.every((o) => G.pendingOffers[o.id]);
    return `<section class="panel offers">
      <div class="panel-head">
        <h2>Follow-on offers <span class="count">${offers.length}</span></h2>
        <p class="muted">Portfolio companies raising a new round. Full pro rata keeps your ownership; skipping dilutes it.</p>
      </div>
      <div class="offer-list">${offers.map((o) => offerCard(o, offers)).join('')}</div>
      <div class="panel-foot">
        <button class="btn ghost" data-action="skip-all">Skip all</button>
        <button class="btn primary" data-action="confirm-offers" ${allChosen ? '' : 'disabled'}>Confirm follow-on choices</button>
      </div>
    </section>`;
  }

  function offerCard(o, offers) {
    const c = company(o.id);
    const r = c.rounds[o.roundIndex];
    const prev = c.rounds[o.roundIndex - 1];
    const entry = E.entryRound(c);
    const h = G.state.holdings.find((x) => x.id === o.id);
    const room = freeCash(offers, o.id);
    const chosen = G.pendingOffers[o.id];
    const step = r.post_money / prev.post_money;
    return `<article class="offer ${chosen ? 'chosen' : ''}">
      <div class="offer-top">
        <div><h3>${esc(c.card.codename)}</h3><span class="chip">${esc(c.card.sector)}</span> <span class="chip">in portfolio since ${h.entryYear}</span></div>
        <div class="round"><strong>${esc(r.type)}</strong>: raising ${money(r.amount)} at ${money(r.post_money)} post${r.post_money_estimated ? '<span class="est" title="Post-money estimated by the rules in docs/rules.md">est.</span>' : ''}</div>
      </div>
      <dl class="facts">
        <div><dt>Your ownership</dt><dd>${pct(o.ownership)}</dd></div>
        <div><dt>Invested so far</dt><dd>${money(h.invested)}</dd></div>
        <div><dt>Valuation vs. last round</dt><dd>${step.toFixed(1)}× <span class="muted">(${money(prev.post_money)} → ${money(r.post_money)})</span></dd></div>
        <div><dt>Valuation vs. your entry</dt><dd>${(r.post_money / entry.post_money).toFixed(1)}×</dd></div>
      </dl>
      <div class="choices" role="group" aria-label="Follow-on choice for ${esc(c.card.codename)}">
        ${o.options.map((opt) => {
          const ok = opt.amount <= room + 1e-6;
          const after = E.dilute(o.ownership, r, opt.amount);
          const label = { full: 'Full pro rata', half: 'Half pro rata', skip: 'Skip' }[opt.choice];
          return `<button class="choice ${chosen === opt.choice ? 'on' : ''}" data-action="offer" data-id="${o.id}" data-choice="${opt.choice}" ${ok ? '' : 'disabled title="Not enough cash"'}>
            <span class="c-label">${label}</span><span class="c-amt">${opt.amount ? money(opt.amount) : '$0'}</span><span class="c-sub">→ ${pct(after)}</span></button>`;
        }).join('')}
      </div>
    </article>`;
  }

  function dealsSection(deals, offers) {
    const locked = !G.offersDone;
    const placeholder = deals.some((id) => card(id).placeholder && !card(id).hook);
    return `<section class="panel deals ${locked ? 'locked' : ''}">
      <div class="panel-head">
        <h2>New deals for ${G.state.year} <span class="count">${deals.length}</span> <span class="picked ${pickedCount() >= E.DEAL_CAP ? 'full' : ''}">${pickedCount()} of ${E.DEAL_CAP} picked</span></h2>
        <p class="muted">Back up to ${E.DEAL_CAP} companies a year. Pick a check size to invest; click it again to undo. "See pitch" flips a card to the full pitch. Checks can be at most 50% of the round.${placeholder ? ' <em>Placeholder cards: the full pitch (problem, product, traction, team) comes in a later milestone.</em>' : ''}</p>
      </div>
      ${locked ? '<div class="lock-note">Answer this year\'s follow-on offers first.</div>' : ''}
      <div class="deal-grid">${deals.map((id) => dealCard(id, offers, locked)).join('')}</div>
    </section>`;
  }

  // Flip card (approved format, 2026-11-22). Front: round size, one-line hook, check sizes, "See pitch".
  // Back: the full pitch (2–3 lines) and "Back to terms". Cards without a hook use the older layout.
  const PITCH_LINES = [['problem', 'Problem'], ['product', 'Product'], ['traction', 'Traction'], ['team', 'Team']];
  function dealCard(id, offers, locked) {
    const c = company(id);
    const k = c.card;
    if (!k.hook) return legacyDealCard(id, offers, locked);
    const entry = E.entryRound(c);
    const chosen = G.pendingDeals[id];
    const checks = dealChecks(id, offers);
    const isFlipped = flipped.has(id);
    const est = entry.post_money_estimated ? ' <span class="est" title="Post-money estimated by the rules in docs/rules.md (the real number isn\'t public)">est.</span>' : '';
    const lines = PITCH_LINES.filter(([f]) => k[f]);
    return `<article class="flip deal ${isFlipped ? 'is-flipped' : ''} ${chosen ? 'chosen' : ''}">
      <div class="flip-inner">
        <section class="face front" ${isFlipped ? 'inert aria-hidden="true"' : ''} aria-label="${esc(k.codename)}: terms">
          <div class="face-top"><h3>${esc(k.codename)}</h3><span class="chip strong">${esc(k.stage)}</span></div>
          <p class="round-size">Raising ${money(entry.amount)}<span class="post">at a ${money(entry.post_money)} post-money valuation${est}</span></p>
          <p class="hook">${esc(k.hook)}</p>
          <div class="checks" role="group" aria-label="Check size for ${esc(k.codename)}">
            ${checks.map(({ check, fits, affordable, capFull }) => {
              const ok = fits && affordable && !locked && !capFull;
              const why = !fits ? 'More than 50% of the round' : capFull ? `You can back at most ${E.DEAL_CAP} companies a year` : !affordable ? 'Not enough cash' : `${pct(check / entry.post_money)} ownership`;
              return `<button class="check ${chosen === check ? 'on' : ''}" data-action="deal" data-id="${id}" data-check="${check}" ${ok || chosen === check ? '' : 'disabled'} title="${why}">${money(check)}</button>`;
            }).join('')}
          </div>
          <p class="own-preview">${chosen ? `You'd own <strong>${pct(chosen / entry.post_money)}</strong>` : checks[0].capFull && !locked ? '<span class="muted">5 companies picked this year</span>' : '&nbsp;'}</p>
          <button class="flip-btn" data-action="flip" data-dir="open" data-id="${id}" aria-label="See the full pitch for ${esc(k.codename)}">See pitch →</button>
        </section>
        <section class="face back" ${isFlipped ? '' : 'inert aria-hidden="true"'} aria-label="${esc(k.codename)}: full pitch">
          <div class="face-top"><h3>${esc(k.codename)}</h3></div>
          <div class="chips"><span class="chip strong">${esc(k.stage)}</span><span class="chip">${esc(k.sector)}</span><span class="chip">${esc(k.region)}</span>${k.founded ? `<span class="chip">founded ${esc(k.founded)}</span>` : ''}</div>
          <p class="back-hook">${esc(k.hook)}</p>
          <ul class="back-lines">${lines.map(([f, label]) => `<li><span class="k">${label}</span>${esc(k[f])}</li>`).join('')}</ul>
          <button class="flip-btn" data-action="flip" data-dir="close" data-id="${id}" aria-label="Back to the terms for ${esc(k.codename)}">← Back to terms</button>
        </section>
      </div>
    </article>`;
  }

  function legacyDealCard(id, offers, locked) {
    const c = company(id);
    const k = c.card;
    const entry = E.entryRound(c);
    const chosen = G.pendingDeals[id];
    const checks = dealChecks(id, offers);
    const facts = [k.problem && ['Problem', k.problem], k.product && ['Product', k.product], k.business_model && ['Business model', k.business_model],
      k.traction && ['Traction', k.traction], k.team && ['Team', k.team], k.risk && ['Risk', k.risk]].filter(Boolean);
    return `<article class="deal ${chosen ? 'chosen' : ''}">
      <div class="deal-head">
        <h3>${esc(k.codename)}</h3>
        <div class="chips"><span class="chip strong">${esc(k.stage)}</span><span class="chip">${esc(k.sector)}</span><span class="chip">${esc(k.region)}</span>${k.founded ? `<span class="chip">founded ${esc(k.founded)}</span>` : ''}</div>
      </div>
      ${facts.length ? `<dl class="pitch">${facts.map(([t, v]) => `<div><dt>${t}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : ''}
      <p class="terms">${esc(k.terms)}${entry.post_money_estimated ? ' <span class="est" title="Post-money estimated by the rules in docs/rules.md (the real number isn\'t public)">est.</span>' : ''}</p>
      <div class="checks" role="group" aria-label="Check size for ${esc(k.codename)}">
        ${checks.map(({ check, fits, affordable, capFull }) => {
          const ok = fits && affordable && !locked && !capFull;
          const why = !fits ? 'More than 50% of the round' : capFull ? `You can back at most ${E.DEAL_CAP} companies a year` : !affordable ? 'Not enough cash' : `${pct(check / entry.post_money)} ownership`;
          return `<button class="check ${chosen === check ? 'on' : ''}" data-action="deal" data-id="${id}" data-check="${check}" ${ok || chosen === check ? '' : 'disabled'} title="${why}">${money(check)}</button>`;
        }).join('')}
      </div>
      <p class="own-preview">${chosen ? `You'd own <strong>${pct(chosen / entry.post_money)}</strong>` : checks[0].capFull && !locked ? '<span class="muted">5 companies picked this year</span>' : '&nbsp;'}</p>
    </article>`;
  }

  function portfolioPanel() {
    const hs = G.state.holdings;
    return `<section class="panel portfolio">
      <h2>Portfolio</h2>
      ${hs.length ? `<ul class="holdings">${hs.slice().sort((a, b) => a.entryYear - b.entryYear).map((h) => {
        const c = company(h.id);
        const last = lastKnownRound(h);
        return `<li><div class="h-top"><strong>${esc(c.card.codename)}</strong><span class="muted">${h.entryYear} · ${esc(c.card.sector)}</span></div>
          <div class="h-nums"><span>${money(h.invested)} in</span><span>${pct(knownOwnership(h))}</span><span class="muted" title="Last known round">${esc(last.type)} ${last.date.slice(0, 4)} @ ${money(last.post_money)}</span></div></li>`;
      }).join('')}</ul>` : '<p class="muted">No investments yet.</p>'}
    </section>`;
  }

  function logPanel() {
    if (!G.log.length) return '';
    const byYear = [];
    for (const e of G.log) {
      if (!byYear.length || byYear[byYear.length - 1].year !== e.year) byYear.push({ year: e.year, items: [] });
      byYear[byYear.length - 1].items.push(e);
    }
    return `<section class="panel log"><h2>Fund diary</h2>${byYear.slice(0, 6).map((g) => `<h4>${g.year}</h4><ul>${g.items.map((e) => `<li class="${e.kind}">${esc(e.text)}</li>`).join('')}</ul>`).join('')}</section>`;
  }

  function helpPanel() {
    return `<details class="panel help"><summary>How it works</summary>
      <ul>
        <li><strong>Ownership</strong> = check ÷ post-money valuation.</li>
        <li><strong>Dilution:</strong> each new round shrinks your share unless you buy your pro rata (ownership × round size).</li>
        <li><strong>Reserves:</strong> later rounds are big. Full pro rata in every winner needs far more cash than the fund has.</li>
        <li><strong>Exits</strong> stop a company's follow-on offers, but outcomes stay hidden until 2026.</li>
        <li><strong>Score:</strong> TVPI = total value ÷ max(invested, $80M). DPI counts only cash returned. IRR uses the timing of cash flows.</li>
      </ul></details>`;
  }

  // ---------- reveal (2026) ----------
  function outcomeLabel(c) {
    const o = c.outcome;
    switch (o.type) {
      case 'ipo': return o.value_basis === 'latest_close'
        ? `IPO ${o.ipo_date.slice(0, 4)} · lock-up not over yet, valued at the latest close`
        : `IPO ${o.ipo_date.slice(0, 4)} · sold when the lock-up ended (${o.lockup_end.slice(0, 7)})`;
      case 'acquired': return `Acquired ${o.year}${o.value_basis === 'funding_0_5x' ? ' · price undisclosed (0.5× funding)' : o.value_basis === 'upper_bound' ? ' · price below a reported limit' : ''}`;
      case 'shutdown': return `Shut down ${o.year}`;
      case 'private': return `Still private · last round ${o.last_round_date}${parseInt(o.last_round_date, 10) < 2022 ? ' · 50% haircut' : ''}`;
      default: return o.type;
    }
  }
  const OUTCOME_CLASS = { ipo: 'o-ipo', acquired: 'o-acq', shutdown: 'o-dead', private: 'o-priv' };
  const OUTCOME_NAME = { ipo: 'IPO', acquired: 'Acquired', shutdown: 'Shut down', private: 'Private' };

  function renderReveal() {
    destroyCharts();
    const s = G.state;
    const m = E.metrics(s, db, BENCHMARKS);
    const rs = s.results.slice().sort((a, b) => b.proceeds - a.proceeds);
    const bench = BENCHMARKS.find((b) => b.vintage === 2012 && b.metric === 'net_TVPI');
    const quartileLine = m.quartile
      ? `<strong>${esc(m.quartile[0].toUpperCase() + m.quartile.slice(1))}</strong> vs. 2012 US VC funds (top-quartile cutoff ${times(bench.top_quartile_cutoff)}, median ${times(bench.median)}; <a href="${esc(bench.source)}" target="_blank" rel="noopener">source</a>, as of ${esc(bench.as_of)})`
      : 'The 2012 US VC fund benchmark (quartile cutoffs) hasn\'t been collected yet, so there is no quartile comparison in this version.';
    const best = rs[0];
    const missed = missedDeals();

    app.innerHTML = `
      ${header()}
      <main class="reveal">
        <section class="reveal-hero">
          <p class="eyebrow">2026 · the results</p>
          <h1>${money(m.totalValue)} <span class="from">from ${money(m.invested)} invested</span></h1>
          <p class="lede">${rs.length ? `${rs.length} companies. ${best && best.proceeds > 0 ? `Your best deal, <strong>${esc(company(best.id).reveal.name)}</strong>, returned ${money(best.proceeds)}: ${m.topDealShare != null ? pct(m.topDealShare) : ''} of everything the fund made.` : 'None of your companies returned money.'}` : 'You didn\'t invest in any company.'}</p>
        </section>
        <section class="tiles">
          ${tile('TVPI (gross)', times(m.tvpi), `total value ÷ ${money(m.scoredCapital)}${m.invested < E.FLOOR ? ' (the $80M floor)' : ''}`)}
          ${tile('DPI', times(m.dpi), `cash returned ${money(m.realized)}; unrealized ${money(m.unrealized)}`)}
          ${tile('IRR (gross)', m.irr == null ? 'n/a' : (m.irr * 100).toFixed(1) + '%', 'from yearly cash flows, 2012–2026')}
          ${tile('Net TVPI', times(m.netTvpi), 'after 2% fees and 20% carry')}
          ${tile('Fund returners', String(m.fundReturners), 'deals that returned ≥ $100M')}
          ${tile('Top deal share', m.topDealShare == null ? 'n/a' : pct(m.topDealShare), 'of total value from one deal')}
        </section>
        <p class="benchmark-line">${quartileLine}</p>
        ${m.estimated ? `<p class="muted small">${pct(m.estimatedValueShare)} of your total value comes from companies with at least one estimated number (marked <span class="est">est.</span> below).</p>` : ''}

        <div class="reveal-grid">
          <section class="panel" id="luck">
            <h2>Did you beat luck?</h2>
            <p class="muted">1,000 random funds saw your deals and made the same number of investments with the same check sizes each year, picking companies at random.</p>
            <div id="bench-body" class="loading">Running 1,000 random funds…</div>
            <div class="chart-box"><canvas id="chart-random" aria-label="Distribution of random fund TVPI with your fund marked"></canvas></div>
          </section>
          <section class="panel" id="hindsight">
            <h2>The hindsight fund</h2>
            <p class="muted">The best possible fund from the same 50 deals, under the same rules, if you had known the future.</p>
            <div id="hind-body" class="loading">Searching every plan…</div>
          </section>
        </div>

        <section class="panel">
          <h2>The power law</h2>
          <p class="muted">What each of your companies returned, from best to worst.</p>
          <div class="chart-box tall"><canvas id="chart-power" aria-label="Proceeds by company"></canvas></div>
        </section>
        <section class="panel">
          <h2>Cash flows by year</h2>
          <p class="muted">Money you invested (down) and cash that came back (up). 2026 includes unrealized value. IRR is computed from these.</p>
          <div class="chart-box"><canvas id="chart-cash" aria-label="Cash flows by year"></canvas></div>
        </section>

        <section class="panel">
          <h2>Your portfolio, revealed</h2>
          ${rs.length ? portfolioTable(rs) : '<p class="muted">No investments.</p>'}
        </section>

        ${missed.length ? `<section class="panel"><h2>The ones that got away</h2>
          <p class="muted">The best companies you were shown but passed on, with what a $1M check (or the most the round allowed) would have returned with no follow-ons.</p>
          <ul class="missed">${missed.map((x) => `<li><strong>${esc(x.c.reveal.name)}</strong> <span class="muted">(${esc(x.c.card.codename)}, ${x.c.card.year})</span> · ${esc(outcomeLabel(x.c))} · ${money(x.check)} → <strong>${money(x.proceeds)}</strong> (${multiple(x.proceeds / x.check)})</li>`).join('')}</ul></section>` : ''}

        <div class="end-row center">
          <button class="btn primary big" data-action="new">Start a new fund</button>
          <button class="btn" data-action="replay">Replay seed ${esc(G.seed)}</button>
        </div>
      </main>`;

    centerTimeline();
    drawPowerChart(rs);
    drawCashChart();
    setTimeout(runBenchmarks, 40);
  }

  const tile = (label, value, sub) => `<div class="tile"><span class="label">${label}</span><span class="value">${value}</span><span class="sub">${sub}</span></div>`;

  function portfolioTable(rs) {
    return `<div class="table-wrap"><table class="results">
      <thead><tr><th>Company</th><th>Entry</th><th class="num">Invested</th><th class="num">Final stake</th><th>Outcome</th><th class="num">Proceeds</th><th class="num">Multiple</th><th>Real investors</th></tr></thead>
      <tbody>${rs.map((r) => {
        const c = company(r.id);
        const srcs = c.reveal.outcome_sources.map((u, i) => `<a href="${esc(u)}" target="_blank" rel="noopener" title="${esc(u)}">[${i + 1}]</a>`).join(' ')
          + ((c.reveal.pitch_sources || []).length ? ` · card ${c.reveal.pitch_sources.slice(0, 4).map((u, i) => `<a href="${esc(u)}" target="_blank" rel="noopener" title="${esc(u)}">[${i + 1}]</a>`).join(' ')}` : '');
        const est = r.estimated ? ` <span class="est" title="${esc('Based on estimates: ' + r.estimateFlags.join('; '))}">est.</span>` : '';
        return `<tr>
          <td><strong>${esc(c.reveal.name)}</strong><br><span class="muted small">${esc(c.card.codename)} · ${esc(c.reveal.sector)}</span></td>
          <td>${r.entryYear}<br><span class="muted small">${esc(c.card.stage)}</span></td>
          <td class="num">${money(r.invested)}</td>
          <td class="num">${pct(r.ownership)}</td>
          <td><span class="otype ${OUTCOME_CLASS[r.outcome]}">${OUTCOME_NAME[r.outcome]}</span> <span class="small">${esc(outcomeLabel(c))}</span><br><span class="muted small">company value ${money(E.outcomeValue(c).value)} ${srcs}</span></td>
          <td class="num"><strong>${money(r.proceeds)}</strong>${est}<br><span class="muted small">${r.proceeds ? (r.realized ? 'cash in ' + r.year : 'unrealized, 2026') : ''}</span></td>
          <td class="num">${multiple(r.multiple)}</td>
          <td class="small">${esc(c.reveal.investors.slice(0, 4).join(', '))}${c.reveal.investors.length > 4 ? '…' : ''}</td>
        </tr>`;
      }).join('')}</tbody></table></div>
      <p class="muted small"><span class="est">est.</span> = the result uses at least one estimated number (hover to see which). [1] [2] = sources for the outcome.</p>`;
  }

  function missedDeals() {
    const held = new Set(G.state.holdings.map((h) => h.id));
    const out = [];
    for (const y of Object.keys(G.state.shown)) {
      for (const id of G.state.shown[y]) {
        if (held.has(id)) continue;
        const c = company(id);
        const fits = E.CHECK_SIZES.filter((x) => x <= E.maxCheck(c) + 1e-6 && x <= 1e6);
        if (!fits.length) continue;
        const check = fits[fits.length - 1];
        const sim = E.simulateHolding(c, check, {});
        out.push({ c, check, proceeds: sim.proceeds });
      }
    }
    return out.filter((x) => x.proceeds > x.check).sort((a, b) => b.proceeds / b.check - a.proceeds / a.check).slice(0, 5);
  }

  function runBenchmarks() {
    if (!G || !G.state.finished) return;
    if (!G.bench) {
      const b = E.randomBenchmark(G.state, db, 1000);
      const h = E.hindsight(G.state, db);
      G.bench = { percentile: b.percentile, median: b.median, playerTvpi: b.playerTvpi, tvpis: b.tvpis };
      G.hind = { metrics: h.metrics, plan: h.plan };
      save();
    }
    const b = G.bench;
    const benchEl = document.getElementById('bench-body');
    if (benchEl && !G.state.holdings.length) {
      benchEl.classList.remove('loading');
      benchEl.innerHTML = '<p>You made no investments, so the random funds made none either. There is nothing to compare.</p>';
    } else if (benchEl) {
      benchEl.classList.remove('loading');
      benchEl.innerHTML = `<p class="big-number">${Math.round(b.percentile)}<span>th percentile</span></p>
        <p>You beat ${b.percentile.toFixed(1)}% of random funds. Their median TVPI was ${times(b.median)}; yours was ${times(b.playerTvpi)}.</p>`;
    }
    drawRandomChart(b);
    const hEl = document.getElementById('hind-body');
    if (hEl) {
      const hm = G.hind.metrics;
      const plan = G.hind.plan.slice().sort((a, b2) => b2.value - a.value);
      hEl.classList.remove('loading');
      hEl.innerHTML = `<p class="big-number">${times(hm.tvpi)}<span>TVPI</span></p>
        <p>${money(hm.totalValue)} from ${money(hm.invested)} invested in ${plan.length} companies (net TVPI ${times(hm.netTvpi)}). You got ${hm.tvpi > 0 ? pct(Math.min(1, (G.bench.playerTvpi || 0) / hm.tvpi)) : 'n/a'} of the way there.</p>
        <ul class="hind-list">${plan.slice(0, 8).map((p) => {
          const c = company(p.id);
          const fo = Object.values(p.choices);
          const n = { full: fo.filter((x) => x === 'full').length, half: fo.filter((x) => x === 'half').length };
          return `<li><strong>${esc(c.reveal.name)}</strong> <span class="muted">${c.card.year}</span> · ${money(p.check)} check${n.full ? `, full pro rata ×${n.full}` : ''}${n.half ? `, half ×${n.half}` : ''} → ${money(p.value)}</li>`;
        }).join('')}${plan.length > 8 ? `<li class="muted">…and ${plan.length - 8} more</li>` : ''}</ul>`;
    }
  }

  // ---------- charts (Chart.js from the CDN; the page still works without it) ----------
  function destroyCharts() { charts.forEach((c) => c.destroy()); charts = []; }
  function css(name) { return getComputedStyle(document.documentElement).getPropertyValue(name).trim(); }
  function chartReady(id) {
    const el = document.getElementById(id);
    if (!el) return null;
    if (!window.Chart) { el.parentElement.innerHTML = '<p class="muted small">Charts need an internet connection (Chart.js loads from a CDN). The numbers above and the table below don\'t.</p>'; return null; }
    return el;
  }
  function baseOptions(yTitle) {
    const ink = css('--text-secondary'), grid = css('--grid');
    return {
      responsive: true, maintainAspectRatio: false, animation: { duration: 300 },
      plugins: { legend: { labels: { color: ink, boxWidth: 12, boxHeight: 12 } }, tooltip: { backgroundColor: css('--tooltip-bg'), titleColor: css('--tooltip-ink'), bodyColor: css('--tooltip-ink'), padding: 10, cornerRadius: 6 } },
      scales: {
        x: { ticks: { color: ink, maxRotation: 60, autoSkip: true }, grid: { display: false }, border: { color: grid } },
        y: { ticks: { color: ink }, grid: { color: grid }, border: { display: false }, title: { display: !!yTitle, text: yTitle, color: ink } },
      },
    };
  }

  function drawPowerChart(rs) {
    const el = chartReady('chart-power');
    if (!el || !rs.length) return;
    const opts = baseOptions('Proceeds ($M)');
    opts.plugins.legend.display = false;
    opts.plugins.tooltip.callbacks = { label: (ctx) => { const r = rs[ctx.dataIndex]; return `${money(r.proceeds)} from ${money(r.invested)} (${multiple(r.multiple)})`; } };
    charts.push(new window.Chart(el, {
      type: 'bar',
      data: { labels: rs.map((r) => company(r.id).reveal.name.replace(/\s*\(.*?\)/g, '').replace(/,? (Inc\.|Holdings|Corporation|Corp\.|Technologies|Markets).*$/, '')), datasets: [{ label: 'Proceeds', data: rs.map((r) => r.proceeds / 1e6), backgroundColor: css('--series-1'), borderRadius: { topLeft: 4, topRight: 4 }, borderSkipped: 'bottom', maxBarThickness: 28 }] },
      options: opts,
    }));
  }

  function drawCashChart() {
    const el = chartReady('chart-cash');
    if (!el) return;
    const s = G.state;
    const back = {};
    for (const r of s.results) back[r.year] = (back[r.year] || 0) + r.proceeds;
    const years = []; for (let y = E.FIRST_YEAR; y <= E.VALUATION_YEAR; y++) years.push(y);
    const inv = years.map((y) => ((s.cashflows[y] || 0) - (back[y] || 0)) / 1e6);
    const ret = years.map((y) => (back[y] || 0) / 1e6);
    const opts = baseOptions('$M');
    opts.scales.x.stacked = true; opts.scales.y.stacked = true;
    opts.plugins.tooltip.callbacks = { label: (ctx) => `${ctx.dataset.label}: ${money(Math.abs(ctx.raw) * 1e6)}` };
    charts.push(new window.Chart(el, {
      type: 'bar',
      data: { labels: years.map(String), datasets: [
        { label: 'Invested', data: inv, backgroundColor: css('--neg'), borderRadius: 4, maxBarThickness: 34 },
        { label: 'Returned (2026: unrealized value)', data: ret, backgroundColor: css('--series-1'), borderRadius: 4, maxBarThickness: 34 },
      ] },
      options: opts,
    }));
  }

  function drawRandomChart(b) {
    const el = chartReady('chart-random');
    if (!el) return;
    const t = b.tvpis;
    const lo = Math.min(t[0], b.playerTvpi), hi = Math.max(t[t.length - 1], b.playerTvpi);
    const bins = 24, w = (hi - lo) / bins || 1;
    const counts = new Array(bins).fill(0);
    for (const x of t) counts[Math.min(bins - 1, Math.floor((x - lo) / w))]++;
    const mine = Math.min(bins - 1, Math.floor((b.playerTvpi - lo) / w));
    const labels = counts.map((_, i) => `${(lo + (i + 0.5) * w).toFixed(1)}x`);
    const opts = baseOptions('Random funds');
    opts.scales.x.stacked = true; opts.scales.y.stacked = true;
    opts.scales.x.ticks.maxRotation = 0; opts.scales.x.ticks.maxTicksLimit = 8;
    opts.scales.x.title = { display: true, text: 'TVPI', color: css('--text-secondary') };
    opts.plugins.tooltip.callbacks = {
      title: (items) => `TVPI ${(lo + items[0].dataIndex * w).toFixed(2)}x–${(lo + (items[0].dataIndex + 1) * w).toFixed(2)}x`,
      label: (ctx) => (ctx.datasetIndex === 1 ? `Your fund is in this range (${times(b.playerTvpi)}); ${ctx.raw} random funds here` : `${ctx.raw} random funds`),
    };
    charts.push(new window.Chart(el, {
      type: 'bar',
      data: { labels, datasets: [
        { label: 'Random funds', data: counts.map((n, i) => (i === mine ? 0 : n)), backgroundColor: css('--series-1'), borderRadius: 3, categoryPercentage: 0.92, barPercentage: 1 },
        { label: 'Range with your fund', data: counts.map((n, i) => (i === mine ? Math.max(n, 1) : 0)), backgroundColor: css('--series-2'), borderRadius: 3, categoryPercentage: 0.92, barPercentage: 1 },
      ] },
      options: opts,
    }));
  }

  // ---------- share (QR code) ----------
  function openShare(withSeed) {
    closeShare();
    const Q = window.PowerLawQR;
    const seed = withSeed && G ? G.seed : '';
    let qr = '<p class="muted">The QR library didn\'t load (it comes from a CDN). The link below still works.</p>';
    let url = window.location.href.split(/[?#]/)[0];
    if (Q) {
      url = Q.gameUrl(seed);
      try { qr = Q.svg(url, { size: 240, title: 'QR code: scan to play Power Law' }); } catch (e) { /* keep the message */ }
    }
    const local = Q ? Q.isLocal() : true;
    const wrap = document.createElement('div');
    wrap.className = 'modal-backdrop';
    wrap.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="share-title">
      <button class="modal-x" data-action="close-share" aria-label="Close">×</button>
      <h2 id="share-title">Scan to play</h2>
      <p class="muted small">Point a phone camera at the code to open Power Law.</p>
      <div class="qr-box">${qr}</div>
      <p class="share-url"><code>${esc(url)}</code></p>
      ${local ? '<p class="banner warn small">This copy is running on this computer, so the code points to a local address that phones can\'t open. Once the game is published online, the same button shows the public link.</p>' : ''}
      <div class="modal-actions">
        <button class="btn" data-action="copy-link" data-url="${esc(url)}">Copy link</button>
        ${G ? `<button class="btn ghost" data-action="share-seed">${withSeed ? 'Link without seed' : `Same deals (seed ${esc(G.seed)})`}</button>` : ''}
        <a class="btn ghost" href="qr.html${seed ? '?seed=' + encodeURIComponent(seed) : ''}" target="_blank" rel="noopener">Printable poster</a>
      </div>
    </div>`;
    document.body.appendChild(wrap);
    wrap.addEventListener('click', (e) => { if (e.target === wrap) closeShare(); });
    const x = wrap.querySelector('.modal-x');
    if (x) x.focus();
  }
  function closeShare() { document.querySelectorAll('.modal-backdrop').forEach((m) => m.remove()); }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeShare(); });

  // ---------- events ----------
  document.addEventListener('submit', (e) => {
    if (e.target.matches('[data-form="start"]')) {
      e.preventDefault();
      const v = (e.target.seed.value || '').trim();
      newGame(v || String(Math.floor(Math.random() * 1e9)));
    }
  });

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el || el.disabled) return;
    const a = el.dataset.action;
    if (a === 'resume') {
      G = loadSave();
      if (!G) return renderStart();
      if (G.state.finished) renderReveal(); else beginYear();
    } else if (a === 'menu') {
      if (G) save();
      renderStart();
    } else if (a === 'new') {
      newGame(String(Math.floor(Math.random() * 1e9)));
    } else if (a === 'replay') {
      newGame(G.seed);
    } else if (a === 'offer') {
      const id = el.dataset.id, choice = el.dataset.choice;
      G.pendingOffers[id] = G.pendingOffers[id] === choice ? undefined : choice;
      if (!G.pendingOffers[id]) delete G.pendingOffers[id];
      renderTurn();
    } else if (a === 'skip-all') {
      for (const o of currentOffers()) G.pendingOffers[o.id] = 'skip';
      renderTurn();
    } else if (a === 'confirm-offers') {
      confirmOffers();
    } else if (a === 'deal') {
      const id = el.dataset.id, check = Number(el.dataset.check);
      if (G.pendingDeals[id] === check) {
        delete G.pendingDeals[id];
        G.dealOrder = G.dealOrder.filter((x) => x !== id);
      } else {
        G.pendingDeals[id] = check;
        if (!G.dealOrder.includes(id)) G.dealOrder.push(id);
      }
      renderTurn();
    } else if (a === 'flip') {
      const id = el.dataset.id, open = el.dataset.dir === 'open';
      if (open) flipped.add(id); else flipped.delete(id);
      renderTurn();
      const other = document.querySelector(`[data-action="flip"][data-id="${id}"][data-dir="${open ? 'close' : 'open'}"]`);
      if (other) other.focus({ preventScroll: true });
    } else if (a === 'end-year') {
      endYear();
    } else if (a === 'share') {
      openShare(false);
    } else if (a === 'share-seed') {
      openShare(!/without/.test(el.textContent));
    } else if (a === 'close-share') {
      closeShare();
    } else if (a === 'copy-link') {
      const done = () => { el.textContent = 'Copied'; setTimeout(() => { el.textContent = 'Copy link'; }, 1500); };
      try { navigator.clipboard.writeText(el.dataset.url).then(done, () => { el.textContent = 'Copy failed'; }); } catch (err) { el.textContent = 'Copy failed'; }
    }
    if (['offer', 'skip-all', 'deal'].includes(a)) restoreFocus(el);
  });

  // Re-rendering replaces the buttons; put keyboard focus back on the same one.
  function restoreFocus(el) {
    const sel = `[data-action="${el.dataset.action}"]${el.dataset.id ? `[data-id="${el.dataset.id}"]` : ''}${el.dataset.choice ? `[data-choice="${el.dataset.choice}"]` : ''}${el.dataset.check ? `[data-check="${el.dataset.check}"]` : ''}`;
    const again = document.querySelector(sel);
    if (again) again.focus({ preventScroll: true });
  }

  // Re-render charts in the right colors when the system theme changes.
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (G && G.state.finished && document.querySelector('.reveal')) renderReveal(); });
  }

  // Exposed for testing in the browser console.
  window.PowerLawUI = { get game() { return G; }, newGame, renderStart };

  renderStart();
})();
