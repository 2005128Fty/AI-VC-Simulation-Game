#!/usr/bin/env node
// merge.js — copies verified records from data/raw/batch-*.json into data/companies.json.
// Usage: node scripts/merge.js
// A record is merged only if verification.status is "verified". A newer batch file
// replaces an older copy of the same id. Records that are no longer verified are removed.

'use strict';
const fs = require('fs');
const path = require('path');
const { checkRecord } = require('./validate');

const ROOT = path.join(__dirname, '..');
const RAW = path.join(ROOT, 'data', 'raw');
const OUT = path.join(ROOT, 'data', 'companies.json');

const files = fs.readdirSync(RAW).filter((f) => /^batch-\d+\.json$/.test(f)).sort();
const byId = new Map();
for (const f of files) {
  for (const rec of JSON.parse(fs.readFileSync(path.join(RAW, f), 'utf8'))) {
    byId.set(rec.id, { rec, file: f });
  }
}

const merged = [];
const skipped = [];
for (const { rec, file } of byId.values()) {
  if (rec.verification && rec.verification.status === 'verified') {
    const { errors } = checkRecord(rec, new Map());
    if (errors.length) skipped.push(`${rec.id} (${file}): ${errors.length} validation errors`);
    else merged.push(rec);
  } else {
    skipped.push(`${rec.id} (${file}): status ${rec.verification && rec.verification.status}`);
  }
}
merged.sort((a, b) => a.id.localeCompare(b.id));

const text = JSON.stringify(merged, null, 2) + '\n';
if (!text.trim() || merged.length === 0) {
  console.error('Nothing to write; data/companies.json left unchanged.');
  process.exit(1);
}
fs.writeFileSync(OUT, text);
console.log(`Merged ${merged.length} verified records from ${files.length} batch files into data/companies.json.`);
if (skipped.length) console.log(`Not merged (${skipped.length}):\n  ` + skipped.join('\n  '));
