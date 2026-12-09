'use strict';
// Difficulty check on the real dataset (current rules, engine unchanged).
// Plays many games with simple simulated players and reports net TVPI percentiles.
// "Good player" = the 75th percentile of random funds (a player who beats 75% of random funds).
//
// Run: node scripts/difficulty-sim.js [games=1000]
// POWER_LAW_DATA can point to another companies.json; FIRST100=1 keeps only the first 100 companies.
const path = require('path');
const E = require(path.join(__dirname, '..', 'game', 'engine.js'));
let data = require(process.env.POWER_LAW_DATA || path.join(__dirname, '..', 'data', 'companies.json'));
if (process.env.FIRST100) data = data.filter((c) => +c.id.slice(1) <= 100);
const GAMES = +(process.argv[2] || 1000);

const db = E.buildDb(data);
const q = (a, p) => { a = a.slice().sort((x, y) => x - y); return a[Math.floor(p * (a.length - 1))]; };
const f1 = (x) => x.toFixed(1) + 'x';
const pc = (x) => Math.round(100 * x) + '%';
function rng(seed) { const s = { rng: E.hashSeed(seed) }; return () => E.nextRandom(s); }

// Player styles (no skill unless noted):
//   random    each year backs a random number (0–5) of random shown companies, random allowed check,
//             random affordable follow-on choice. This is close to the game's own random funds.
//   spray     backs 5 random shown companies a year, random allowed check, full pro rata when affordable.
//   biggest   backs the 5 shown companies with the largest rounds, the largest allowed check, full pro rata
//             (tests whether round size alone wins).
//   steady    backs 4 random shown companies a year at $2M, full pro rata (a "disciplined" generalist).
const STYLES = {
  random: { n: 'random', check: 'random', fo: 'random' },
  spray: { n: 5, check: 'random', fo: 'full' },
  biggest: { n: 5, check: 'largest', fo: 'full', order: 'biggest' },
  steady: { n: 4, check: 2e6, fo: 'full' },
};

function play(seed, style) {
  const s = E.newGame(db, seed, {});
  const r = rng('p' + seed + style.n + style.check);
  const pick = (a) => a[Math.floor(r() * a.length)];
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  while (!s.finished) {
    E.startTurn(s, db);
    for (let o = E.pendingOffers(s, db); o.length; o = E.pendingOffers(s, db)) {
      const av = o[0].options.filter((x) => x.available);
      const want = style.fo === 'random' ? pick(av)
        : av.find((x) => x.choice === 'full') || av.find((x) => x.choice === 'half') || av.find((x) => x.choice === 'skip');
      E.followOn(s, db, o[0].id, want.choice);
    }
    if (s.year <= E.LAST_NEW_DEAL_YEAR) {
      let order = shuffle(s.shown[s.year].slice());
      if (style.order === 'biggest') order.sort((a, b) => E.entryRound(db.byId[b]).amount - E.entryRound(db.byId[a]).amount);
      const want = style.n === 'random' ? Math.floor(r() * 6) : style.n;
      let made = 0;
      for (const id of order) {
        if (made >= want) break;
        const checks = E.allowedChecks(s, db, id);
        if (!checks.length) continue;
        let check = style.check === 'random' ? pick(checks) : style.check === 'largest' ? checks[checks.length - 1] : style.check;
        if (!checks.includes(check)) check = checks[checks.length - 1];
        E.invest(s, db, id, check);
        made++;
      }
    }
    E.endTurn(s, db);
  }
  return E.metrics(s, db);
}

function report(label, ms) {
  const n = ms.map((m) => m.netTvpi), g = ms.map((m) => m.tvpi);
  const P = [0.1, 0.25, 0.5, 0.75, 0.9].map((p) => f1(q(n, p))).join(' / ');
  console.log(`  ${label.padEnd(8)} net TVPI p10/25/50/75/90 ${P}   gross median ${f1(q(g, 0.5))}   ≥3x net ${pc(n.filter((x) => x >= 3).length / n.length)}   <1x net ${pc(n.filter((x) => x < 1).length / n.length)}   median invested $${(q(ms.map((m) => m.invested), 0.5) / 1e6).toFixed(0)}M`);
  return n;
}

console.log(`Companies: ${data.length} (${[2012, 2013, 2014, 2015, 2016].map((y) => y + ': ' + db.pools[y].length).join(', ')}); ${GAMES} games per style`);
const out = {};
for (const [k, st] of Object.entries(STYLES)) {
  const ms = [];
  for (let seed = 1; seed <= GAMES; seed++) ms.push(play(seed, st));
  out[k] = report(k, ms);
}
console.log(`\nGood player (beats 75% of random funds): ${f1(q(out.random, 0.75))} net   (median random fund ${f1(q(out.random, 0.5))})`);
console.log(`Good player among 5-a-year sprayers: ${f1(q(out.spray, 0.75))} net`);
