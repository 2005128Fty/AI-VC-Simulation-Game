// Export tests: game/data.js must match data/companies.json for the engine, and cards must not leak names.
// Run: node --test tests/   (run `node scripts/export.js` first if data.js is out of date)
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const E = require('../game/engine.js');
const X = require('../scripts/export.js');

const ROOT = path.join(__dirname, '..');
const source = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'companies.json'), 'utf8'));

function loadDataJs() {
  const sandbox = { window: {}, atob, TextDecoder, Uint8Array };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'game', 'data.js'), 'utf8'), sandbox);
  return sandbox.window;
}

test('only verified records are exported', () => {
  const extra = JSON.parse(JSON.stringify(source[0]));
  extra.id = 'c9999';
  extra.verification = { status: 'unverified' };
  const { companies } = X.build([...source, extra], []);
  assert.equal(companies.length, source.filter((c) => c.verification.status === 'verified').length);
  assert.ok(!companies.some((c) => c.id === 'c9999'));
});

test('codenames are unique and no codename word appears in any real company name', () => {
  const { companies } = X.build(source, []);
  const names = companies.map((c) => c.card.codename);
  assert.equal(new Set(names).size, names.length);
  const realNames = source.map((c) => c.real_name.toLowerCase()).join(' | ');
  for (const n of names) assert.ok(!new RegExp(`\\b${n.replace('Project ', '').toLowerCase()}\\b`).test(realNames), n);
});

test('cards show no real names, cities or investors; placeholder cards also hide the detailed sector', () => {
  const { companies } = X.build(source, []);
  for (const c of companies) {
    const src = source.find((s) => s.id === c.id);
    // stage is a fixed label ("Seed", "Series A"); one company is named Seed, so stage is left out of the name check
    const text = JSON.stringify({ ...c.card, stage: undefined }).toLowerCase();
    const word = (w) => new RegExp(`\\b${w.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).test(text);
    const core = src.real_name.replace(/\s*\(.*?\)/g, '').replace(/,? (inc\.?|llc|corp\.?|corporation|holdings|co\.)\b.*$/i, '').trim();
    assert.ok(!word(core), `${src.real_name} appears on its card`);
    const city = src.hq.split(',')[0];
    assert.ok(c.card.region.includes(city) || !word(city), `${src.real_name}: city on card`);  // metro regions like "Seattle area" are fine
    for (const inv of src.real_investors || []) assert.ok(!word(inv), `${src.real_name}: investor ${inv} on card`);
    if (c.card.placeholder && src.sector.includes('/')) assert.ok(!word(src.sector.split('/')[1].trim()), `${src.real_name}: detailed sector on card`);
    assert.ok(!/https?:\/\//.test(text), `${src.real_name}: a URL on the card`);
    for (const k of ['codename', 'year', 'stage', 'region', 'sector', 'terms']) assert.ok(c.card[k] != null, `${c.id} card.${k}`);
  }
});

test('region mapping', () => {
  assert.equal(X.region('Palo Alto, CA'), 'SF Bay Area');
  assert.equal(X.region('Brooklyn, NY'), 'New York area');
  assert.equal(X.region('Hoboken, NJ'), 'New York area');
  assert.equal(X.region('Bozeman, MT'), 'Mountain West');
  assert.equal(X.region('Columbus, OH'), 'Midwest');
  assert.equal(X.region('Somewhere, XX'), 'United States');
});

test('game/data.js decodes, has every verified company, and plays exactly like the source data', () => {
  const w = loadDataJs();
  assert.equal(w.COMPANIES.length, source.filter((c) => c.verification.status === 'verified').length);
  assert.ok(Array.isArray(w.BENCHMARKS));
  assert.equal(w.DATA_INFO.companies, w.COMPANIES.length);
  const raw = fs.readFileSync(path.join(ROOT, 'game', 'data.js'), 'utf8');
  for (const c of source.slice(0, 20)) assert.ok(!raw.includes(c.real_name), `${c.real_name} visible in data.js`);

  const dbA = E.buildDb(source);
  const dbB = E.buildDb(w.COMPANIES);
  for (const seed of [1, 2, 'abc', 'night-test']) {
    const play = (db) => {
      const s = E.newGame(db, seed);
      while (!s.finished) {
        E.startTurn(s, db);
        for (let o = E.pendingOffers(s, db); o.length; o = E.pendingOffers(s, db)) {
          const full = o[0].options.find((x) => x.choice === 'full');
          E.followOn(s, db, o[0].id, full.available ? 'full' : 'skip');
        }
        for (const id of s.shown[s.year] || []) { const a = E.allowedChecks(s, db, id); if (a.length) E.invest(s, db, id, a[0]); }
        E.endTurn(s, db);
      }
      return { shown: s.shown, m: E.metrics(s, db), results: s.results.map((r) => [r.id, r.proceeds, r.year, r.estimated]) };
    };
    assert.deepEqual(play(dbB), play(dbA));
  }
});

test('market briefings: one per year 2012–2016, every line sourced before the year, no game company named', () => {
  const file = path.join(ROOT, 'data', 'briefings.json');
  const sample = (year) => ({ year, as_of: `January ${year}`, headline: 'Money keeps flowing', indicators: [],
    bullets: [1, 2, 3].map(() => ({ text: 'Early-stage funds multiplied.', sources: ['https://example.com/a'], source_date: `${year - 1}-12` })) });
  const good = [2012, 2013, 2014, 2015, 2016].map(sample);
  assert.deepEqual(X.checkBriefings(good, source), []);
  const late = JSON.parse(JSON.stringify(good)); late[2].bullets[0].source_date = '2014-07';
  assert.ok(X.checkBriefings(late, source).some((e) => /hindsight/.test(e)));
  const named = JSON.parse(JSON.stringify(good)); named[0].bullets[1].text = 'Investors loved Snapchat.';
  assert.ok(X.checkBriefings(named, source).some((e) => /Snapchat/.test(e)));
  const unsourced = JSON.parse(JSON.stringify(good)); unsourced[4].bullets[0].sources = [];
  assert.ok(X.checkBriefings(unsourced, source).some((e) => /no source/.test(e)));
  if (fs.existsSync(file)) {
    const real = JSON.parse(fs.readFileSync(file, 'utf8'));
    assert.deepEqual(X.checkBriefings(real, source), []);
    assert.equal(loadDataJs().BRIEFINGS.length, real.length);
  }
});
