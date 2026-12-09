#!/usr/bin/env node
// validate.js — checks company records against docs/schema.md and docs/rules.md.
// Usage: node scripts/validate.js [file.json ...]
// With no arguments it checks data/raw/*.json. Check the master file on its own:
//   node scripts/validate.js data/companies.json
// Exits with code 1 if any record has an error. Warnings don't fail the run.

'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');

const OUTCOME_TYPES = ['ipo', 'acquired', 'shutdown', 'private'];
const STATUSES = ['unverified', 'verified', 'mismatch', 'unsupported'];
const IPO_BASES = ['lockup_close', 'nearest_close', 'ipo_price', 'latest_close'];
const ACQ_BASES = ['sec_filing', 'reported', 'reported_range', 'upper_bound', 'funding_0_5x'];
const POST_BASES = ['reported', 'pre_plus_amount', 'range_midpoint', 'valuation_cap', 'estimate_rule'];
const ESTIMATED_POST_BASES = ['range_midpoint', 'valuation_cap', 'estimate_rule'];
const INSTRUMENTS = ['equity', 'convertible_note', 'safe'];
const LOCKUP_BASES = ['filing', 'default_180'];
const US_STATES = new Set(('AL AK AZ AR CA CO CT DE FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM ' +
  'NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY DC').split(' '));
// Paid databases are never accessed directly. News articles that cite them are fine (rules v1.2).
const BANNED_DOMAINS = ['pitchbook.com', 'cbinsights.com'];
// Free Crunchbase profile pages are secondary only. Crunchbase News is a news site, so it's a normal source.
const SECONDARY_ONLY_DOMAINS = ['crunchbase.com'];
const NORMAL_SUBDOMAINS = ['news.crunchbase.com'];
const MIN_CHECK = 250000;
const ENTRY_YEARS = [2012, 2016];
// Pitch card format (approved by Tianyun 2026-11-22): a one-line hook, then 2–3 short lines from
// these fields, plus the terms line. Hook + lines: 40–60 words (terms not counted).
const PITCH_LINES = ['problem', 'product', 'team', 'traction'];
const PITCH_WORDS = [40, 60];

// ---------- helpers ----------

const isNum = (x) => typeof x === 'number' && Number.isFinite(x);
const isYM = (s) => typeof s === 'string' && /^\d{4}-(0[1-9]|1[0-2])$/.test(s);
const isYMD = (s) => typeof s === 'string' && /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(s);
const yearOf = (s) => Number(String(s).slice(0, 4));
const close = (a, b, tol = 0.01) => Math.abs(a - b) <= tol * Math.max(Math.abs(a), Math.abs(b), 1);

function domainOf(url) {
  try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return null; }
}

// Standard dilution for the post-money estimate (CLAUDE.md section 3).
// Labels like "Series B-1" or "Pre-Series C" use the series letter they name.
function standardDilution(type) {
  if (/^seed/i.test(type)) return 0.20;
  const m = /\bseries ([a-z])\b/i.exec(type);
  if (!m) return null;
  const letter = m[1].toUpperCase();
  if (letter === 'A') return 0.22;
  if (letter === 'B') return 0.18;
  return 0.15;
}

// YYYY-MM-DD plus n days.
function addDays(ymd, n) {
  return new Date(Date.parse(ymd) + n * 86400000).toISOString().slice(0, 10);
}

// ---------- record checks ----------

function checkSources(sources, label, err) {
  if (!Array.isArray(sources) || sources.length === 0) {
    err(`${label}: needs at least one source URL`);
    return;
  }
  const domains = [];
  for (const s of sources) {
    if (typeof s !== 'string' || !/^https?:\/\/\S+$/.test(s)) { err(`${label}: bad source URL ${JSON.stringify(s)}`); continue; }
    const d = domainOf(s);
    domains.push(d);
    if (BANNED_DOMAINS.some((b) => d === b || d.endsWith('.' + b))) err(`${label}: paid database source not allowed (${d})`);
  }
  const secondaryOnly = (d) => !NORMAL_SUBDOMAINS.includes(d) && SECONDARY_ONLY_DOMAINS.some((b) => d === b || d.endsWith('.' + b));
  if (domains.length && domains.every(secondaryOnly)) {
    err(`${label}: Crunchbase can only be a secondary source`);
  }
}

// Estimate rule (rules v1.3): max(amount / dilution, previous post-money + amount),
// unless a source says the round was a down round.
// Cap (rules v1.9): no higher than the next reported round's pre-money,
// unless that next round was a reported down round.
const REPORTED_BASES = ['reported', 'pre_plus_amount'];
function estimatedPostMoney(rounds, i) {
  const r = rounds[i], prev = rounds[i - 1];
  const dil = standardDilution(r.type || '');
  if (dil === null) return null;
  let est = r.amount / dil;
  if (r.down_round !== true && prev && isNum(prev.post_money)) est = Math.max(est, prev.post_money + r.amount);
  const next = rounds.slice(i + 1).find((x) => REPORTED_BASES.includes(x.post_money_basis) || x.type === 'IPO');
  if (next && next.down_round !== true && isNum(next.post_money) && isNum(next.amount)) {
    est = Math.min(est, next.post_money - next.amount);
  }
  return est;
}

function checkRound(r, i, rounds, err, warn) {
  const prev = rounds[i - 1];
  const label = `rounds[${i}]`;
  if (!isYM(r.date)) err(`${label}: date must be YYYY-MM (got ${JSON.stringify(r.date)})`);
  if (typeof r.type !== 'string' || !r.type) err(`${label}: missing type`);
  else if (!/^(Seed|Series [A-Z]\d?|IPO)$/.test(r.type) && !r.notes) warn(`${label}: unusual round type "${r.type}" with no notes`);
  if (!isNum(r.amount) || r.amount <= 0) err(`${label}: amount must be a positive number`);
  if (!isNum(r.post_money)) err(`${label}: post_money must be a number (use the estimate rule if unknown)`);
  else if (isNum(r.amount) && r.post_money <= r.amount) err(`${label}: post_money (${r.post_money}) must be greater than amount (${r.amount})`);
  if (typeof r.post_money_estimated !== 'boolean') err(`${label}: post_money_estimated must be true or false`);
  if (!POST_BASES.includes(r.post_money_basis)) err(`${label}: post_money_basis must be one of ${POST_BASES.join(', ')}`);
  else if (r.post_money_estimated !== ESTIMATED_POST_BASES.includes(r.post_money_basis)) {
    err(`${label}: post_money_estimated must be ${ESTIMATED_POST_BASES.includes(r.post_money_basis)} for basis "${r.post_money_basis}"`);
  }
  if (r.post_money_basis === 'estimate_rule' && isNum(r.amount) && isNum(r.post_money)) {
    const expected = estimatedPostMoney(rounds, i);
    if (expected === null) err(`${label}: no standard dilution for type "${r.type}", so post_money can't be estimated`);
    else if (!close(r.post_money, expected)) err(`${label}: estimated post_money should be ${Math.round(expected)} (max of amount ÷ dilution and previous post-money + amount, capped at the next reported pre-money)`);
  }
  if (r.down_round === true && !r.notes) err(`${label}: down_round needs a note citing the source`);
  // Notes and SAFEs have no priced post-money: valuation cap or estimate rule (rules v1.5).
  if (r.instrument !== undefined && !INSTRUMENTS.includes(r.instrument)) err(`${label}: instrument must be one of ${INSTRUMENTS.join(', ')}`);
  if ((r.instrument === 'convertible_note' || r.instrument === 'safe') && !['valuation_cap', 'estimate_rule'].includes(r.post_money_basis)) {
    err(`${label}: a ${r.instrument} needs post_money_basis valuation_cap or estimate_rule`);
  }
  if (r.date_estimated !== undefined && typeof r.date_estimated !== 'boolean') err(`${label}: date_estimated must be true or false`);
  if (r.date_estimated === true && !r.notes) err(`${label}: date_estimated needs a note explaining the date`);
  if (r.amount_estimated !== undefined && typeof r.amount_estimated !== 'boolean') err(`${label}: amount_estimated must be true or false`);
  if (r.amount_estimated === true && !r.notes) err(`${label}: amount_estimated needs a note showing how the amount was worked out`);
  if (!Array.isArray(r.leads)) err(`${label}: leads must be a list (may be empty)`);
  checkSources(r.sources, label, err);
}

function checkOutcome(rec, err, warn) {
  const o = rec.outcome;
  if (!o || typeof o !== 'object') { err('outcome: missing'); return null; }
  if (!OUTCOME_TYPES.includes(o.type)) { err(`outcome.type must be one of ${OUTCOME_TYPES.join(', ')}`); return null; }
  if (typeof o.estimated !== 'boolean') err('outcome.estimated must be true or false');
  if (!isNum(o.value)) err('outcome.value must be a number (use a fallback rule if unknown)');
  checkSources(o.sources, 'outcome', err);
  const rounds = Array.isArray(rec.rounds) ? rec.rounds : [];
  const last = rounds[rounds.length - 1];
  let outcomeYear = null;

  if (o.type === 'ipo') {
    if (!isYMD(o.ipo_date)) err('outcome.ipo_date must be YYYY-MM-DD');
    if (!isYMD(o.lockup_end)) err('outcome.lockup_end must be YYYY-MM-DD');
    // Lock-up end (rules v1.7): the actual date from filings, or 180 days after the IPO if not found.
    if (!LOCKUP_BASES.includes(o.lockup_basis)) err(`outcome.lockup_basis must be one of ${LOCKUP_BASES.join(', ')}`);
    else if (isYMD(o.ipo_date) && isYMD(o.lockup_end)) {
      const days = (Date.parse(o.lockup_end) - Date.parse(o.ipo_date)) / 86400000;
      if (o.lockup_basis === 'default_180' && days !== 180) err(`outcome.lockup_end should be ipo_date + 180 days = ${addDays(o.ipo_date, 180)}`);
      if (o.lockup_basis === 'filing') {
        if (days < 90 || days > 400) err(`outcome.lockup_end is ${days} days after ipo_date; check the filing`);
        if (!o.notes) err('outcome.lockup_basis "filing" needs notes describing the lock-up terms');
      }
    }
    if (!IPO_BASES.includes(o.value_basis)) err(`outcome.value_basis must be one of ${IPO_BASES.join(', ')}`);
    // nearest_close: the exact close couldn't be found, so the nearest available close is used (Tianyun, 2026-10-26).
    if (o.value_basis === 'nearest_close') {
      if (!isYMD(o.price_date)) err('outcome.price_date (YYYY-MM-DD) is required for nearest_close');
      else if (isYMD(o.lockup_end) && Math.abs(Date.parse(o.price_date) - Date.parse(o.lockup_end)) / 86400000 > 15) {
        err(`outcome.price_date ${o.price_date} is more than 15 days from lockup_end ${o.lockup_end}`);
      }
    }
    if (['ipo_price', 'latest_close', 'nearest_close'].includes(o.value_basis) && o.estimated !== true) {
      err(`outcome.value_basis "${o.value_basis}" needs estimated: true`);
    }
    if (o.value_basis === 'latest_close' && !isYMD(o.price_date)) err('outcome.price_date (YYYY-MM-DD) is required for latest_close');
    if (o.value_basis === 'lockup_close') {
      // First trading day on or after the lock-up end (rules v1.3).
      if (!isYMD(o.price_date)) err('outcome.price_date (YYYY-MM-DD) is required for lockup_close');
      else if (isYMD(o.lockup_end)) {
        const days = (Date.parse(o.price_date) - Date.parse(o.lockup_end)) / 86400000;
        if (days < 0 || days > 7) err(`outcome.price_date ${o.price_date} should be the first trading day on or after lockup_end ${o.lockup_end}`);
      }
    }
    if (isNum(o.price_used) && isNum(o.shares_outstanding) && isNum(o.value) && !close(o.value, o.price_used * o.shares_outstanding)) {
      err(`outcome.value should be price_used × shares_outstanding = ${Math.round(o.price_used * o.shares_outstanding)}`);
    }
    if (!isNum(o.price_used) || !isNum(o.shares_outstanding)) warn('outcome: price_used and shares_outstanding should both be recorded');
    if (!last || last.type !== 'IPO') warn('rounds: the IPO raise should be the last round (type "IPO")');
    outcomeYear = isYMD(o.ipo_date) ? yearOf(o.ipo_date) : null;
  } else if (o.type === 'acquired') {
    if (!isNum(o.year)) err('outcome.year must be a number');
    if (!ACQ_BASES.includes(o.value_basis)) err(`outcome.value_basis must be one of ${ACQ_BASES.join(', ')}`);
    // Undisclosed price (rules v1.8): 0.5x total funding, or a lower reported upper limit.
    if (o.value_basis === 'funding_0_5x' && isNum(o.value) && isNum(rec.total_funding) && !close(o.value, 0.5 * rec.total_funding)) {
      err('outcome.value should be 0.5 × total_funding for funding_0_5x');
    }
    if (o.value_basis === 'upper_bound' && isNum(o.value) && isNum(rec.total_funding) && o.value > 0.5 * rec.total_funding * 1.01) {
      err('outcome.value for upper_bound must not exceed 0.5 × total_funding');
    }
    if (['reported_range', 'funding_0_5x', 'upper_bound'].includes(o.value_basis) && o.estimated !== true) {
      err(`outcome.value_basis "${o.value_basis}" needs estimated: true`);
    }
    outcomeYear = o.year;
  } else if (o.type === 'shutdown') {
    if (!isNum(o.year)) err('outcome.year must be a number');
    if (o.value !== 0) err('outcome.value must be 0 for a shutdown');
    outcomeYear = o.year;
  } else if (o.type === 'private') {
    if (!isYM(o.last_round_date)) err('outcome.last_round_date must be YYYY-MM');
    if (last) {
      if (isNum(o.value) && isNum(last.post_money) && o.value !== last.post_money) err(`outcome.value should equal the last round's post_money (${last.post_money})`);
      if (o.last_round_date !== last.date) err(`outcome.last_round_date should equal the last round's date (${last.date})`);
    }
  }

  // No rounds after an acquisition or shutdown.
  if ((o.type === 'acquired' || o.type === 'shutdown') && isNum(outcomeYear)) {
    rounds.forEach((r, i) => { if (isYM(r.date) && yearOf(r.date) > outcomeYear) err(`rounds[${i}] (${r.date}) is after the outcome year ${outcomeYear}`); });
  }
  return outcomeYear;
}

function checkPitchCard(rec, entryYear, err, warn) {
  const c = rec.pitch_card;
  if (c === null || c === undefined) { warn('pitch_card not written yet'); return; }
  for (const f of ['codename', 'year', 'stage', 'region', 'sector', 'hook', 'terms']) {
    if (c[f] === undefined || c[f] === null || c[f] === '') err(`pitch_card.${f} is missing`);
  }
  if (isNum(entryYear) && c.year !== entryYear) err(`pitch_card.year should be the entry year ${entryYear}`);
  const lines = PITCH_LINES.filter((f) => typeof c[f] === 'string' && c[f].trim());
  if (lines.length < 2 || lines.length > 3) err(`pitch_card needs 2–3 lines from ${PITCH_LINES.join(', ')} (has ${lines.length})`);
  for (const f of ['business_model', 'risk']) if (c[f] !== undefined) err(`pitch_card.${f} is not part of the short format`);
  const text = [c.hook || '', ...lines.map((f) => c[f])].join(' ');
  const words = text.split(/\s+/).filter(Boolean).length;
  if (words < PITCH_WORDS[0] || words > PITCH_WORDS[1]) err(`pitch_card has ${words} words in hook + lines (must be ${PITCH_WORDS[0]}–${PITCH_WORDS[1]})`);
  if (c.hook && c.hook.split(/\s+/).filter(Boolean).length > 20) warn('pitch_card.hook is longer than 20 words (aim for one line)');
  // Name check: the full name and each distinctive word of it.
  // stage is a fixed label ("Seed", "Series A"); one company is named Seed, so stage is left out.
  const all = Object.entries(c).filter(([k, v]) => k !== 'stage' && typeof v === 'string').map(([, v]) => v).join(' ').toLowerCase();
  const name = String(rec.real_name || '').toLowerCase();
  const stop = new Set(['inc', 'inc.', 'the', 'co', 'co.', 'corp', 'labs', 'app', 'company', 'technologies', 'media', 'health']);
  const parts = name.replace(/[()]/g, ' ').split(/\s+/).filter((w) => w.length >= 4 && !stop.has(w));
  for (const p of [name, ...parts]) {
    if (p && new RegExp(`\\b${p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).test(all)) err(`pitch_card mentions the real name ("${p}")`);
  }
}

function checkRecord(rec, seenIds) {
  const errors = [], warnings = [];
  const err = (m) => errors.push(m), warn = (m) => warnings.push(m);

  if (typeof rec.id !== 'string' || !/^c\d{4}$/.test(rec.id)) err(`id must look like c0001 (got ${JSON.stringify(rec.id)})`);
  else if (seenIds.has(rec.id)) err(`duplicate id ${rec.id} (also in ${seenIds.get(rec.id)})`);
  if (typeof rec.real_name !== 'string' || !rec.real_name) err('real_name is missing');
  if (!isNum(rec.founded)) err('founded must be a year');
  const hq = /^[^,]+, ([A-Z]{2})$/.exec(rec.hq || '');
  if (!hq || !US_STATES.has(hq[1])) err(`hq must be "City, ST" in the US (got ${JSON.stringify(rec.hq)})`);
  if (typeof rec.sector !== 'string' || !rec.sector) err('sector is missing');
  if (rec.total_funding === null) warn('total_funding is null, so the mix rule can\'t be checked for this company');
  else if (!isNum(rec.total_funding) || rec.total_funding <= 0) err('total_funding must be a positive number or null');
  else checkSources(rec.total_funding_sources, 'total_funding', err);
  if (!Array.isArray(rec.real_investors) || rec.real_investors.length === 0) warn('real_investors is empty');
  if (!rec.verification || !STATUSES.includes(rec.verification.status)) err(`verification.status must be one of ${STATUSES.join(', ')}`);

  const rounds = Array.isArray(rec.rounds) ? rec.rounds : [];
  if (!Array.isArray(rec.rounds) || rounds.length === 0) err('rounds must be a non-empty list');
  rounds.forEach((r, i) => checkRound(r, i, rounds, err, warn));
  if (rec.total_funding_estimated !== undefined && typeof rec.total_funding_estimated !== 'boolean') err('total_funding_estimated must be true or false');
  if (rec.total_funding_estimated === true && !rec.research_notes) err('total_funding_estimated needs research_notes explaining it');
  for (let i = 1; i < rounds.length; i++) {
    if (isYM(rounds[i].date) && isYM(rounds[i - 1].date) && rounds[i].date < rounds[i - 1].date) err(`rounds[${i}] is dated before rounds[${i - 1}]`);
  }
  const preIpo = rounds.filter((r) => r.type !== 'IPO' && isNum(r.amount)).reduce((s, r) => s + r.amount, 0);
  if (isNum(rec.total_funding) && preIpo > rec.total_funding * 1.01) warn(`listed rounds add up to ${preIpo}, more than total_funding ${rec.total_funding}`);

  // Entry round
  let entryYear = null;
  const ei = rec.entry_round_index;
  if (!Number.isInteger(ei) || ei < 0 || ei >= rounds.length) err('entry_round_index must point to a round');
  else {
    const e = rounds[ei];
    entryYear = isYM(e.date) ? yearOf(e.date) : null;
    if (entryYear !== null && (entryYear < ENTRY_YEARS[0] || entryYear > ENTRY_YEARS[1])) err(`entry round year ${entryYear} is outside 2012–2016`);
    // Entry = first institutional round, or the next round if no check fits the first (rules v1.3).
    const fits = (r) => isNum(r.amount) && r.amount * 0.5 >= MIN_CHECK;
    const institutional = (r) => /^(Seed|Series A)$/.test(r.type || '');
    if (!fits(e)) err(`entry round is only ${e.amount}; no check size fits under the 50% limit, so use the next round`);
    const prevRound = rounds[ei - 1];
    const isFallback = prevRound && institutional(prevRound) && !fits(prevRound);
    if (!institutional(e) && !isFallback) err(`entry round must be Seed or Series A, or the round after one too small for any check (got "${e.type}")`);
    rounds.slice(0, ei).forEach((r, i) => {
      if (institutional(r) && fits(r)) err(`rounds[${i}] (${r.type} ${r.date}) fits a check, so it should be the entry round`);
    });
  }

  // Pitch facts must predate the entry round (no hindsight) and have a source.
  if (rec.pitch_facts !== undefined) {
    if (!Array.isArray(rec.pitch_facts)) err('pitch_facts must be a list');
    else {
      const entryDate = Number.isInteger(ei) && rounds[ei] ? rounds[ei].date : null;
      rec.pitch_facts.forEach((f, i) => {
        if (!isYM(f.date)) err(`pitch_facts[${i}]: date must be YYYY-MM`);
        else if (isYM(entryDate) && f.date > entryDate) err(`pitch_facts[${i}]: dated ${f.date}, after the entry round (${entryDate})`);
        if (!f.metric || f.value === undefined || f.value === null || f.value === '') err(`pitch_facts[${i}]: needs metric and value`);
        checkSources(f.sources, `pitch_facts[${i}]`, err);
      });
    }
  }

  const outcomeYear = checkOutcome(rec, err, warn);
  if (isNum(outcomeYear) && isNum(entryYear) && outcomeYear < entryYear) err(`outcome year ${outcomeYear} is before the entry year ${entryYear}`);

  checkPitchCard(rec, entryYear, err, warn);
  return { errors, warnings, entryYear };
}

// ---------- reporting ----------

function isFailure(rec) {
  const o = rec.outcome || {};
  if (o.type === 'shutdown') return true;
  if ((o.type === 'ipo' || o.type === 'acquired') && isNum(o.value) && isNum(rec.total_funding)) return o.value < rec.total_funding;
  return false;
}

function main() {
  let files = process.argv.slice(2);
  if (files.length === 0) {
    const rawDir = path.join(ROOT, 'data', 'raw');
    if (fs.existsSync(rawDir)) files = fs.readdirSync(rawDir).filter((f) => f.endsWith('.json')).sort().map((f) => path.join(rawDir, f));
  }
  if (files.length === 0) { console.log('No data files found.'); return 0; }

  const seenIds = new Map();
  const all = [];
  let errorCount = 0, warnCount = 0;

  for (const file of files) {
    let data;
    try { data = JSON.parse(fs.readFileSync(file, 'utf8')); }
    catch (e) { console.log(`✗ ${file}: not valid JSON (${e.message})`); errorCount++; continue; }
    if (!Array.isArray(data)) { console.log(`✗ ${file}: must be a JSON array of records`); errorCount++; continue; }
    console.log(`\n== ${path.relative(ROOT, file)} (${data.length} records)`);
    for (const rec of data) {
      const { errors, warnings, entryYear } = checkRecord(rec, seenIds);
      if (typeof rec.id === 'string' && !seenIds.has(rec.id)) seenIds.set(rec.id, path.basename(file));
      all.push({ rec, entryYear });
      errorCount += errors.length; warnCount += warnings.length;
      const mark = errors.length ? '✗' : '✓';
      console.log(`${mark} ${rec.id} ${rec.real_name || ''}`);
      errors.forEach((m) => console.log(`    ERROR  ${m}`));
      warnings.forEach((m) => console.log(`    warn   ${m}`));
    }
  }

  // Counts by entry year and outcome, plus the mix rule.
  console.log('\n== Counts by entry year');
  const years = {};
  for (const { rec, entryYear } of all) {
    const y = entryYear ?? 'unknown';
    years[y] = years[y] || { total: 0, ipo: 0, acquired: 0, shutdown: 0, private: 0, failures: 0, estimates: 0 };
    const row = years[y];
    row.total++;
    const t = rec.outcome && rec.outcome.type;
    if (t in row) row[t]++;
    if (isFailure(rec)) row.failures++;
    const est = (rec.rounds || []).some((r) => r.post_money_estimated) || (rec.outcome && rec.outcome.estimated);
    if (est) row.estimates++;
  }
  console.log('year     total  ipo  acq  shut  priv  failures  mix rule  has estimates');
  let mixOk = true;
  for (const y of Object.keys(years).sort()) {
    const r = years[y];
    const ok = r.failures * 2 >= r.total;
    if (!ok) mixOk = false;
    console.log(`${String(y).padEnd(8)} ${String(r.total).padStart(5)} ${String(r.ipo).padStart(4)} ${String(r.acquired).padStart(4)} ${String(r.shutdown).padStart(5)} ${String(r.private).padStart(5)} ${String(r.failures).padStart(9)}  ${(ok ? 'ok' : 'FAILS').padEnd(8)}  ${String(r.estimates).padStart(5)}`);
  }
  console.log('(failure = shut down, or exited for less than total funding; mix rule = at least half failures per year)');

  console.log(`\n${all.length} records, ${errorCount} errors, ${warnCount} warnings. Mix rule: ${mixOk ? 'ok' : 'NOT met in every year'}.`);
  return errorCount > 0 ? 1 : 0;
}

if (require.main === module) process.exit(main());
module.exports = { checkRecord, standardDilution, addDays, isFailure };
