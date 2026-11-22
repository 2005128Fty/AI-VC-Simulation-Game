// Balance simulation for decision 16 (docs/decision-16-balance.md).
// Plays 400 no-skill games per player style under each option. Run: node scripts/balance-sim.js
const ROOT = require('path').join(__dirname, '..');
const E = require(ROOT + '/game/engine.js');
const base = require(ROOT + '/data/companies.json');
const SEEDS = 400;
const mult = (c) => { const s = E.simulateHolding(c, 250e3, {}); return s.proceeds / s.invested; };
const isFail = (c) => c.outcome.type === 'shutdown' || (c.outcome.type !== 'private' && c.outcome.value < c.total_funding);
const clone = (x) => JSON.parse(JSON.stringify(x));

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
function cappedShown(db, seed, cap, total = 99) {
  const r = rng('cap' + seed); const shown = {}; let all = 0;
  for (let y = 2012; y <= 2016; y++) {
    const pool = db.pools[y].slice();
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    let big = 0; shown[y] = [];
    for (const id of pool) {
      if (shown[y].length === 10) break;
      const b = mult(db.byId[id]) >= 50;
      if (b && (big >= cap || all >= total)) continue;
      big += b; all += b; shown[y].push(id);
    }
  }
  return shown;
}
// style: {p: chance to invest in a shown deal, maxPerYear, fo: 'skip'|'random'|'full'}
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
const q = (a, p) => { a = a.slice().sort((x, y) => x - y); return a[Math.floor(p * (a.length - 1))]; };
const STYLES = { picky: { p: 0.3, fo: 'skip' }, average: { p: 0.6, fo: 'random' }, allin: { p: 1, fo: 'full' } };
function run(key, name, companies, opts = {}) {
  const db = E.buildDb(companies);
  const out = { key, name };
  for (const [k, st] of Object.entries(STYLES)) {
    const style = { ...st, ...(opts.maxPerYear ? { maxPerYear: opts.maxPerYear } : {}) };
    const ms = [];
    for (let seed = 1; seed <= SEEDS; seed++) ms.push(game(db, seed, style, opts.cap != null ? cappedShown(db, seed, opts.cap, opts.total) : null));
    const g = ms.map((m) => m.tvpi), n = ms.map((m) => m.netTvpi);
    out[k] = { g10: q(g, .1), g50: q(g, .5), g90: q(g, .9), n50: q(n, .5), ge2: n.filter((x) => x >= 2).length / SEEDS, ge3: n.filter((x) => x >= 3).length / SEEDS, lt1: n.filter((x) => x < 1).length / SEEDS, inv: q(ms.map((m) => m.invested), .5) };
  }
  return out;
}
const results = [
  run('0', 'Current', base),
  run('B', 'Max 4 new deals per year (largest allowed check)', base, { maxPerYear: 4 }),
  run('C1', 'At most 1 big winner in each year\'s 10 deals', base, { cap: 1 }),
  run('C2', 'At most 2 big winners in the whole game', base, { cap: 1, total: 2 }),
  run('C3', 'At most 1 big winner in the whole game', base, { cap: 1, total: 1 }),
  run('D1', '+10 failures per year (pools of 30)', withExtraFailures(base, 10)),
  run('D2', '+20 failures per year (pools of 40)', withExtraFailures(base, 20)),
  run('D3', '+40 failures per year (pools of 60)', withExtraFailures(base, 40)),
  run('E', 'Option-pool dilution 5% per later round', withPoolDilution(base, 0.05)),
  run('D1+C2', 'Pools of 30 + at most 2 big winners per game', withExtraFailures(base, 10), { cap: 1, total: 2 }),
  run('D2+C1', 'Pools of 40 + at most 1 big winner per year', withExtraFailures(base, 20), { cap: 1 }),
];
const f = (x) => x.toFixed(1), pc = (x) => Math.round(100 * x) + '%';
for (const r of results) {
  console.log('\n' + r.key + '. ' + r.name);
  for (const k of Object.keys(STYLES)) {
    const s = r[k];
    console.log(`  ${k.padEnd(8)} gross p10/med/p90 ${f(s.g10)}/${f(s.g50)}/${f(s.g90)}  net med ${f(s.n50)}  net>=2x ${pc(s.ge2)}  net>=3x ${pc(s.ge3)}  net<1x ${pc(s.lt1)}  inv med $${f(s.inv / 1e6)}M`);
  }
}
