// Engine tests (CLAUDE.md section 6). Run: node --test tests/
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const E = require('../game/engine.js');

const M = 1e6;
const close = (a, b, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)), `${a} ≠ ${b}`);

// rounds: [date, type, amount, post_money, estimated?]
function co(id, rounds, outcome, entry = 0) {
  return {
    id,
    real_name: id,
    entry_round_index: entry,
    rounds: rounds.map(([date, type, amount, post, est]) => ({
      date, type, amount, post_money: post,
      post_money_estimated: !!est, post_money_basis: est ? 'estimate_rule' : 'reported',
    })),
    outcome: { estimated: false, ...outcome },
  };
}
const acquired = (year, value) => ({ type: 'acquired', year, value, value_basis: 'reported' });
const shutdown = (year) => ({ type: 'shutdown', year, value: 0 });

// Plays a whole game. plan: {year: {offers: {id: choice}, invest: [[id, check], ...]}}
function play(companies, shown, plan = {}, seed = 1) {
  const db = E.buildDb(companies);
  const s = E.newGame(db, seed, { shown });
  const turns = {};
  while (!s.finished) {
    turns[s.year] = E.startTurn(s, db);
    const p = plan[s.year] || {};
    for (const o of E.pendingOffers(s, db)) if (p.offers && p.offers[o.id]) E.followOn(s, db, o.id, p.offers[o.id]);
    for (const [id, check] of p.invest || []) E.invest(s, db, id, check);
    E.endTurn(s, db);
  }
  return { db, s, turns, m: E.metrics(s, db) };
}

// Section 3–4 example: $2M into a seed at $10M post (20%), then an $8M Series A at $40M post.
const exampleCo = co('A', [['2012-03', 'Seed', 4 * M, 10 * M], ['2013-05', 'Series A', 8 * M, 40 * M]], acquired(2015, 100 * M));

test('full pro rata keeps ownership the same', () => {
  const { s } = play([exampleCo], { 2012: ['A'] }, { 2012: { invest: [['A', 2 * M]] }, 2013: { offers: { A: 'full' } } });
  close(s.results[0].ownership, 0.20);
  close(s.results[0].invested, 3.6 * M);
});

test('half pro rata and skip dilute as in the rules example', () => {
  const half = play([exampleCo], { 2012: ['A'] }, { 2012: { invest: [['A', 2 * M]] }, 2013: { offers: { A: 'half' } } });
  close(half.s.results[0].ownership, 0.18);
  const skip = play([exampleCo], { 2012: ['A'] }, { 2012: { invest: [['A', 2 * M]] }, 2013: { offers: { A: 'skip' } } });
  close(skip.s.results[0].ownership, 0.16);
  close(skip.s.results[0].proceeds, 16 * M);
});

test('a round in the entry year is offered the next year; its cash flow lands in the year paid', () => {
  const b = co('B', [['2012-02', 'Seed', 4 * M, 10 * M], ['2012-11', 'Series A', 8 * M, 40 * M]], acquired(2015, 100 * M));
  const db = E.buildDb([b]);
  const s = E.newGame(db, 1, { shown: { 2012: ['B'] } });
  E.startTurn(s, db);
  E.invest(s, db, 'B', 2 * M);
  assert.equal(E.pendingOffers(s, db).length, 0);
  E.endTurn(s, db);
  const turn = E.startTurn(s, db);
  assert.equal(turn.year, 2013);
  assert.equal(turn.offers.length, 1);
  close(turn.offers[0].proRata, 1.6 * M);
  E.followOn(s, db, 'B', 'full');
  close(s.cashflows[2012], -2 * M);
  close(s.cashflows[2013], -1.6 * M);
});

test('an IPO raise before 2021 is never offered and dilutes with $0', () => {
  const c = co('C', [['2012-03', 'Seed', 4 * M, 10 * M], ['2014-06', 'IPO', 50 * M, 500 * M]], {
    type: 'ipo', ipo_date: '2014-06-20', lockup_end: '2014-12-17', value_basis: 'lockup_close', value: 1000 * M,
  });
  const { s, turns } = play([c], { 2012: ['C'] }, { 2012: { invest: [['C', 2 * M]] } });
  assert.equal(turns[2014].offers.length, 0);
  close(s.results[0].ownership, 0.2 * 0.9);
  close(s.results[0].proceeds, 180 * M);
});

test('IPO cash lands in the lock-up end year, not the IPO year', () => {
  const c = co('C', [['2012-03', 'Seed', 4 * M, 10 * M], ['2014-10', 'IPO', 50 * M, 500 * M]], {
    type: 'ipo', ipo_date: '2014-10-15', lockup_end: '2015-04-13', value_basis: 'lockup_close', value: 1000 * M,
  });
  const { s, m } = play([c], { 2012: ['C'] }, { 2012: { invest: [['C', 2 * M]] } });
  assert.equal(s.results[0].year, 2015);
  assert.equal(s.cashflows[2014] || 0, 0);
  close(s.cashflows[2015], 180 * M);
  close(m.realized, 180 * M);
});

test('an IPO with latest_close counts as unrealized in 2026', () => {
  const c = co('C', [['2016-03', 'Series A', 20 * M, 100 * M], ['2026-05', 'IPO', 500 * M, 5000 * M]], {
    type: 'ipo', ipo_date: '2026-05-14', lockup_end: '2026-11-10', value_basis: 'latest_close', value: 8000 * M, estimated: true,
  });
  const { s, m } = play([c], { 2016: ['C'] }, { 2016: { invest: [['C', 5 * M]] } });
  assert.equal(s.results[0].realized, false);
  assert.equal(s.results[0].year, 2026);
  close(m.unrealized, 0.05 * 0.9 * 8000 * M);
  assert.equal(m.realized, 0);
  assert.equal(m.dpi, 0);
});

test('only allowed check sizes are accepted, including $250K and $500K, and the 50% limit holds', () => {
  const big = co('Big', [['2012-03', 'Seed', 10 * M, 40 * M]], shutdown(2014));
  const small = co('Small', [['2012-04', 'Seed', 0.6 * M, 3 * M]], shutdown(2014));
  const db = E.buildDb([big, small]);
  const s = E.newGame(db, 1, { shown: { 2012: ['Big', 'Small'] } });
  E.startTurn(s, db);
  assert.deepEqual(E.allowedChecks(s, db, 'Small'), [250e3]);
  assert.deepEqual(E.allowedChecks(s, db, 'Big'), E.CHECK_SIZES);
  assert.throws(() => E.invest(s, db, 'Big', 750e3), /isn't allowed/);
  assert.throws(() => E.invest(s, db, 'Small', 500e3), /50%/);
  E.invest(s, db, 'Small', 250e3);
  E.invest(s, db, 'Big', 500e3);
  assert.throws(() => E.invest(s, db, 'Big', 1 * M), /Already invested/);
  close(s.invested, 750e3);
});

test('IRR on a known cash flow example (rules section 6)', () => {
  close(E.irr({ 2012: -100 * M, 2017: 200 * M }), Math.pow(2, 1 / 5) - 1, 1e-9);
  assert.equal(E.irr({}), null);
  assert.equal(E.irr({ 2012: -5 * M }), -1);
});

test('IRR ignores the $80M floor; TVPI uses it', () => {
  const cos = ['P', 'Q'].map((id) => co(id, [['2012-03', 'Seed', 10 * M, 50 * M]], acquired(2017, 100 * M)));
  const { m } = play(cos, { 2012: ['P', 'Q'] }, { 2012: { invest: [['P', 5 * M], ['Q', 5 * M]] } });
  close(m.irr, Math.pow(2, 1 / 5) - 1, 1e-9);
  close(m.tvpi, 20 / 80);
});

test('TVPI, DPI and net TVPI use max(invested, $80M): $50M invested, $120M value → 1.50x, 1.16x net', () => {
  const ids = Array.from({ length: 10 }, (_, k) => `F${k}`);  // 5 a year (deal cap)
  const cos = ids.map((id, k) => co(id, [[k < 5 ? '2012-03' : '2013-03', 'Seed', 10 * M, 50 * M]], acquired(2015, 120 * M)));
  const { m } = play(cos, { 2012: ids.slice(0, 5), 2013: ids.slice(5) },
    { 2012: { invest: ids.slice(0, 5).map((id) => [id, 5 * M]) }, 2013: { invest: ids.slice(5).map((id) => [id, 5 * M]) } });
  close(m.invested, 50 * M);
  close(m.totalValue, 120 * M);
  close(m.tvpi, 1.5);
  close(m.dpi, 1.5);
  close(m.netTvpi, 1.16);
});

test('net TVPI formula on the rules examples', () => {
  close(E.netTvpi(80 * M, 300 * M), 2.6);
  close(E.netTvpi(50 * M, 120 * M), 1.16);
  close(E.netTvpi(80 * M, 50 * M), 0.5);  // no carry below paid-in
});

test('exit proceeds do not add to cash (no recycling)', () => {
  const quick = co('Q', [['2012-03', 'Seed', 10 * M, 20 * M]], acquired(2013, 200 * M));
  const later = co('L', [['2014-03', 'Seed', 10 * M, 50 * M]], shutdown(2016));
  const db = E.buildDb([quick, later]);
  const s = E.newGame(db, 1, { shown: { 2012: ['Q'], 2014: ['L'] } });
  E.startTurn(s, db);
  E.invest(s, db, 'Q', 5 * M);
  E.endTurn(s, db);
  E.startTurn(s, db);
  E.endTurn(s, db);
  E.startTurn(s, db);
  assert.equal(s.year, 2014);
  close(s.cash, 95 * M);
});

test('the 2016 warning shows when invested < $40M and never blocks a choice', () => {
  const ids = Array.from({ length: 10 }, (_, k) => `W${k}`);
  const cos = ids.map((id, k) => co(id, [[k < 4 ? '2012-03' : k < 8 ? '2013-03' : '2016-03', 'Seed', 10 * M, 50 * M]], shutdown(2018)));
  const shown = { 2012: ids.slice(0, 4), 2013: ids.slice(4, 8), 2016: ids.slice(8) };
  const low = play(cos, shown, { 2016: { invest: [['W8', 1 * M]] } });
  assert.equal(low.turns[2016].warning, true);
  assert.equal(low.turns[2015].warning, false);
  close(low.s.invested, 1 * M);  // investing after the warning still works
  const high = play(cos, shown, { 2012: { invest: ids.slice(0, 4).map((id) => [id, 5 * M]) }, 2013: { invest: ids.slice(4, 8).map((id) => [id, 5 * M]) } });
  assert.equal(high.turns[2016].warning, false);
  assert.deepEqual(high.turns[2014].tracker, { invested: 40 * M, target: 80 * M });
});

test('follow-on options need enough cash, and cash never goes negative', () => {
  const ids = Array.from({ length: 5 }, (_, k) => `R${k}`);
  // 2012: five $5M checks use $25M; in 2013 each full pro rata is $25M, so only three fit in the $75M left
  const cos = ids.map((id) => co(id, [['2012-03', 'Seed', 10 * M, 20 * M], ['2013-06', 'Series A', 100 * M, 200 * M]], shutdown(2015)));
  const db = E.buildDb(cos);
  const s = E.newGame(db, 1, { shown: { 2012: ids } });
  E.startTurn(s, db);
  for (const id of ids) E.invest(s, db, id, 5 * M);
  E.endTurn(s, db);
  E.startTurn(s, db);
  // each full pro rata = 25% × $100M = $25M; half = $12.5M; cash = $75M
  let fulls = 0;
  for (let offers = E.pendingOffers(s, db); offers.length; offers = E.pendingOffers(s, db)) {
    const full = offers[0].options.find((o) => o.choice === 'full');
    if (full.available) { E.followOn(s, db, offers[0].id, 'full'); fulls++; }
    else {
      assert.throws(() => E.followOn(s, db, offers[0].id, 'full'), /Not enough cash/);
      E.followOn(s, db, offers[0].id, 'skip');
    }
    assert.ok(s.cash >= 0);
  }
  assert.equal(fulls, 3);
  close(s.cash, 0);
});

test('at most 5 new companies a year; follow-ons do not count toward the 5', () => {
  const ids = Array.from({ length: 7 }, (_, k) => `K${k}`);
  const cos = ids.map((id, k) => co(id, [[k < 6 ? '2012-03' : '2013-03', 'Seed', 10 * M, 40 * M], ['2013-06', 'Series A', 20 * M, 100 * M]], shutdown(2016)));
  const db = E.buildDb(cos);
  const s = E.newGame(db, 1, { shown: { 2012: ids.slice(0, 6), 2013: ['K6'] } });
  const t = E.startTurn(s, db);
  assert.equal(t.dealCap, 5);
  assert.equal(t.dealsLeft, 5);
  for (const id of ids.slice(0, 5)) E.invest(s, db, id, 1 * M);
  assert.deepEqual(E.allowedChecks(s, db, 'K5'), []);
  assert.throws(() => E.invest(s, db, 'K5', 1 * M), /At most 5 new companies a year/);
  E.endTurn(s, db);
  const t2 = E.startTurn(s, db);
  assert.equal(t2.dealsLeft, 5);
  for (const o of E.pendingOffers(s, db)) E.followOn(s, db, o.id, 'full');  // five follow-ons
  assert.equal(E.allowedChecks(s, db, 'K6').length > 0, true);
  E.invest(s, db, 'K6', 1 * M);
  assert.equal(s.holdings.length, 6);
});

test('the hindsight fund matches brute force when the 5-deal cap binds', () => {
  // 7 good companies in one year: the best fund can only back 5 of them
  const cos = [
    co('B1', [['2012-02', 'Seed', 10 * M, 40 * M], ['2013-05', 'Series A', 20 * M, 100 * M]], acquired(2016, 900 * M)),
    co('B2', [['2012-03', 'Seed', 10 * M, 50 * M]], acquired(2015, 400 * M)),
    co('B3', [['2012-04', 'Seed', 2 * M, 10 * M]], acquired(2015, 60 * M)),
    co('B4', [['2012-05', 'Seed', 10 * M, 60 * M]], acquired(2016, 300 * M)),
    co('B5', [['2012-06', 'Seed', 6 * M, 30 * M]], acquired(2016, 150 * M)),
    co('B6', [['2012-07', 'Seed', 10 * M, 80 * M]], acquired(2017, 320 * M)),
    co('B7', [['2012-08', 'Seed', 1 * M, 5 * M]], acquired(2014, 40 * M)),
  ];
  const { db, s } = play(cos, { 2012: cos.map((c) => c.id) });
  const h = E.hindsight(s, db);
  assert.ok(h.plan.length <= 5);
  // brute force over every check (or none) per company, every choice on B1's Series A, ≤ 5 companies
  const options = cos.map((c) => {
    const opts = [{ n: 0, cost: 0, value: 0 }];
    for (const x of E.CHECK_SIZES.filter((v) => v <= E.maxCheck(c))) {
      for (const ch of E.offeredRounds(c).length ? ['full', 'half', 'skip'] : ['skip']) {
        const sim = E.simulateHolding(c, x, E.offeredRounds(c).length ? { [E.offeredRounds(c)[0]]: ch } : {});
        opts.push({ n: 1, cost: sim.invested, value: sim.proceeds });
      }
    }
    return opts;
  });
  let best = 0;
  (function walk(k, n, cost, value) {
    if (n > 5 || cost > E.FUND_SIZE + 1e-6) return;
    if (k === options.length) { best = Math.max(best, value / Math.max(cost, E.FLOOR)); return; }
    for (const o of options[k]) walk(k + 1, n + o.n, cost + o.cost, value + o.value);
  })(0, 0, 0, 0);
  close(h.metrics.tvpi, best, 1e-9);
});

test('two rounds in the same year are offered one after the other', () => {
  const c = co('T', [['2012-03', 'Seed', 4 * M, 10 * M], ['2014-02', 'Series B', 10 * M, 50 * M], ['2014-09', 'Series B-1', 20 * M, 100 * M]], acquired(2016, 300 * M));
  const db = E.buildDb([c]);
  const s = E.newGame(db, 1, { shown: { 2012: ['T'] } });
  E.startTurn(s, db);
  E.invest(s, db, 'T', 2 * M);
  E.endTurn(s, db);
  E.startTurn(s, db);
  E.endTurn(s, db);
  E.startTurn(s, db);
  assert.equal(E.pendingOffers(s, db)[0].round.type, 'Series B');
  E.followOn(s, db, 'T', 'full');
  const second = E.pendingOffers(s, db);
  assert.equal(second[0].round.type, 'Series B-1');
  close(second[0].proRata, 0.2 * 20 * M);
  E.followOn(s, db, 'T', 'full');
  close(s.holdings[0].own, 0.2);
});

test('new deals wait until the follow-on offers are answered', () => {
  const a = co('A', [['2012-03', 'Seed', 4 * M, 10 * M], ['2013-05', 'Series A', 8 * M, 40 * M]], acquired(2015, 100 * M));
  const b = co('B', [['2013-02', 'Seed', 4 * M, 10 * M]], shutdown(2015));
  const db = E.buildDb([a, b]);
  const s = E.newGame(db, 1, { shown: { 2012: ['A'], 2013: ['B'] } });
  E.startTurn(s, db);
  E.invest(s, db, 'A', 2 * M);
  E.endTurn(s, db);
  E.startTurn(s, db);
  assert.throws(() => E.invest(s, db, 'B', 1 * M), /follow-on offers first/);
  E.followOn(s, db, 'A', 'skip');
  E.invest(s, db, 'B', 1 * M);
});

test('an exit stops follow-on offers, but the round still dilutes', () => {
  // Series A in the entry year would be offered in 2014, but the company was acquired in 2013
  const c = co('X', [['2013-02', 'Seed', 4 * M, 10 * M], ['2013-09', 'Series A', 10 * M, 50 * M]], acquired(2013, 80 * M));
  const { s, turns } = play([c], { 2013: ['X'] }, { 2013: { invest: [['X', 2 * M]] } });
  assert.equal(turns[2014].offers.length, 0);
  close(s.results[0].ownership, 0.2 * 0.8);
  assert.equal(s.results[0].year, 2013);
});

test('still-private companies get the 50% haircut only if the last round was before 2022', () => {
  const old = co('O', [['2012-03', 'Seed', 4 * M, 10 * M]], { type: 'private', last_round_date: '2021-11', value: 1000 * M });
  const recent = co('N', [['2012-03', 'Seed', 4 * M, 10 * M]], { type: 'private', last_round_date: '2022-01', value: 1000 * M });
  assert.equal(E.outcomeValue(old).value, 500 * M);
  assert.equal(E.outcomeValue(recent).value, 1000 * M);
  const { m } = play([old, recent], { 2012: ['O', 'N'] }, { 2012: { invest: [['O', 1 * M], ['N', 1 * M]] } });
  close(m.unrealized, 0.1 * 500 * M + 0.1 * 1000 * M);
});

test('estimate flags carry through to the results', () => {
  const est = co('E1', [['2012-03', 'Seed', 4 * M, 20 * M, true]], { ...acquired(2015, 10 * M), value_basis: 'funding_0_5x', estimated: true });
  const clean = co('C1', [['2012-03', 'Seed', 4 * M, 20 * M]], acquired(2015, 50 * M));
  const { s, m } = play([est, clean], { 2012: ['E1', 'C1'] }, { 2012: { invest: [['E1', 1 * M], ['C1', 1 * M]] } });
  const r = Object.fromEntries(s.results.map((x) => [x.id, x]));
  assert.equal(r.E1.estimated, true);
  assert.equal(r.E1.estimateFlags.length, 2);
  assert.equal(r.C1.estimated, false);
  assert.equal(m.estimated, true);
  close(m.estimatedValueShare, 0.5 / 3);
});

test('quartile lookup uses the 2012 benchmark and is empty until it has numbers', () => {
  const b = [{ vintage: 2012, metric: 'net_TVPI', bottom_quartile_cutoff: 1.2, median: 1.8, top_quartile_cutoff: 2.8 }];
  assert.equal(E.quartile(3.1, b), 'top quartile');
  assert.equal(E.quartile(2.0, b), 'above median');
  assert.equal(E.quartile(1.5, b), 'below median');
  assert.equal(E.quartile(1.0, b), 'bottom quartile');
  assert.equal(E.quartile(3.1, [{ vintage: 2012, metric: 'net_TVPI', bottom_quartile_cutoff: null, median: null, top_quartile_cutoff: null }]), null);
  assert.equal(E.quartile(3.1, undefined), null);
});

test('random funds use the player\'s checks per year, never repeat a company, and skip checks nobody can take', () => {
  const big = co('Big', [['2012-03', 'Seed', 10 * M, 40 * M]], acquired(2015, 100 * M));
  const s1 = co('S1', [['2012-04', 'Seed', 0.6 * M, 3 * M]], shutdown(2014));
  const s2 = co('S2', [['2012-05', 'Seed', 0.6 * M, 3 * M]], shutdown(2014));
  const { db, s } = play([big, s1, s2], { 2012: ['Big', 'S1', 'S2'] }, { 2012: { invest: [['S1', 250e3], ['Big', 5 * M]] } });
  let skipped = 0;
  for (let i = 0; i < 200; i++) {
    const g = E.playRandomFund(s, db, E.deriveSeed(s.seed, i));
    const ids = g.holdings.map((h) => h.id);
    assert.equal(new Set(ids).size, ids.length);
    for (const h of g.holdings) assert.ok(h.check <= E.maxCheck(db.byId[h.id]));
    if (g.holdings.length < 2) {
      skipped++;
      assert.deepEqual(g.checks[2012], [250e3]);  // the $250K went to Big, so no one could take $5M
    } else {
      assert.deepEqual(g.checks[2012], [250e3, 5 * M]);
    }
  }
  assert.ok(skipped > 0 && skipped < 200);
});

test('the hindsight fund matches a brute-force search on a small example', () => {
  const cos = [
    co('H1', [['2012-03', 'Seed', 10 * M, 40 * M], ['2013-06', 'Series A', 20 * M, 100 * M]], acquired(2016, 1000 * M)),
    co('H2', [['2012-04', 'Seed', 2 * M, 10 * M]], acquired(2015, 30 * M)),
    co('H3', [['2013-04', 'Seed', 1 * M, 5 * M]], shutdown(2015)),
  ];
  const { db, s } = play(cos, { 2012: ['H1', 'H2'], 2013: ['H3'] }, { 2012: { invest: [['H2', 1 * M]] } });
  const h = E.hindsight(s, db);
  // brute force: every check (or none) for each company, every choice on H1's Series A
  let best = 0;
  const checks = (c) => [0, ...E.CHECK_SIZES.filter((x) => x <= E.maxCheck(c))];
  for (const c1 of checks(cos[0])) for (const ch of ['full', 'half', 'skip']) for (const c2 of checks(cos[1])) for (const c3 of checks(cos[2])) {
    const sims = [[cos[0], c1, { 1: ch }], [cos[1], c2, {}], [cos[2], c3, {}]].filter(([, x]) => x).map(([c, x, o]) => E.simulateHolding(c, x, o));
    const cost = sims.reduce((a, r) => a + r.invested, 0);
    const value = sims.reduce((a, r) => a + r.proceeds, 0);
    if (cost <= E.FUND_SIZE) best = Math.max(best, value / Math.max(cost, E.FLOOR));
  }
  close(h.metrics.tvpi, best, 1e-9);
});

// ---- The real dataset ----
const companies = require(path.join(__dirname, '..', 'data', 'companies.json'));
const realDb = E.buildDb(companies);

function playRandomly(seed) {
  const s = E.newGame(realDb, seed);
  const pick = (arr) => arr[Math.floor(E.nextRandom(s) * arr.length)];
  while (!s.finished) {
    E.startTurn(s, realDb);
    for (let offers = E.pendingOffers(s, realDb); offers.length; offers = E.pendingOffers(s, realDb)) {
      E.followOn(s, realDb, offers[0].id, pick(offers[0].options.filter((o) => o.available)).choice);
      assert.ok(s.cash >= 0);
    }
    for (const id of s.shown[s.year] || []) {
      const allowed = E.allowedChecks(s, realDb, id);
      if (allowed.length && E.nextRandom(s) < 0.6) E.invest(s, realDb, id, pick(allowed));
      assert.ok(s.cash >= 0);
    }
    E.endTurn(s, realDb);
  }
  return s;
}

test('real data: pools, seeds, and deals', () => {
  // about 60 per year at 300 companies (CLAUDE.md); research stopped at 266 (Tianyun, 2026-12-09): 51–60 per year
  let total = 0;
  for (let y = 2012; y <= 2016; y++) {
    total += realDb.pools[y].length;
    assert.ok(realDb.pools[y].length >= 50 && realDb.pools[y].length <= 62, `${y}: ${realDb.pools[y].length}`);
  }
  assert.equal(total, companies.length);
  const a = E.newGame(realDb, 42);
  const b = E.newGame(realDb, 42);
  const c = E.newGame(realDb, 43);
  for (const g of [a, b, c]) {
    while (g.year <= 2016) { E.startTurn(g, realDb); E.endTurn(g, realDb); }
  }
  assert.deepEqual(a.shown, b.shown);
  assert.notDeepEqual(a.shown, c.shown);
  for (let y = 2012; y <= 2016; y++) {
    assert.equal(a.shown[y].length, 10);
    assert.equal(new Set(a.shown[y]).size, 10);
    for (const id of a.shown[y]) assert.equal(E.entryYear(realDb.byId[id]), y);
  }
});

test('real data: random play never breaks the cash rules, and every holding matches an independent recalculation', () => {
  for (let seed = 1; seed <= 200; seed++) {
    const s = playRandomly(seed);
    close(s.cash + s.invested, E.FUND_SIZE, 1e-9);
    const m = E.metrics(s, realDb);
    assert.ok(Number.isFinite(m.tvpi) && m.tvpi >= 0);
    let flows = 0;
    for (const r of s.results) {
      const h = s.holdings.find((x) => x.id === r.id);
      const sim = E.simulateHolding(realDb.byId[r.id], h.check, h.choices);
      close(r.invested, sim.invested, 1e-9);
      close(r.proceeds, sim.proceeds, 1e-9);
      assert.equal(r.year, sim.year);
      flows += Object.values(sim.cashflows).reduce((a, x) => a + x, 0);
    }
    close(Object.values(s.cashflows).reduce((a, x) => a + x, 0), flows, 1e-9);
  }
});

test('real data: hindsight beats the player and every random fund; the benchmark is reproducible', () => {
  const s = playRandomly(7);
  const h = E.hindsight(s, realDb);
  const bench = E.randomBenchmark(s, realDb, 200);
  assert.ok(h.metrics.tvpi >= E.metrics(s, realDb).tvpi - 1e-12);
  assert.ok(h.metrics.tvpi >= bench.tvpis[bench.tvpis.length - 1] - 1e-12);
  assert.ok(h.metrics.invested <= E.FUND_SIZE + 1e-6);
  assert.ok(bench.percentile >= 0 && bench.percentile <= 100);
  assert.deepEqual(E.randomBenchmark(s, realDb, 50).tvpis, E.randomBenchmark(s, realDb, 50).tvpis);
  for (let y = 2012; y <= 2016; y++) {
    const g = E.playRandomFund(s, realDb, E.deriveSeed(s.seed, y));
    const mine = (s.checks[y] || []).slice().sort();
    const theirs = (g.checks[y] || []).slice().sort();
    assert.ok(theirs.length <= mine.length);
    for (const x of theirs) assert.ok(mine.includes(x));
  }
});
