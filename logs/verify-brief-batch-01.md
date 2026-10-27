# Verification brief: Power Law, batch 01

You are a fresh verifier for "Power Law", a VC fund simulation game built on real US startup data. A different agent researched these records. Your job is to check specific numbers against sources. Don't redo the research.

## Read first
- Records: /Users/tiana/Desktop/AI VC GAME/data/raw/batch-01.json (read only; DON'T edit it)
- Rules: /Users/tiana/Desktop/AI VC GAME/docs/rules.md (v1.4), especially sections 3 and 5
- Schema: /Users/tiana/Desktop/AI VC GAME/docs/schema.md

## What to check (scope set by Tianyun to save usage)
For each of your records, check ONLY:
1. **Entry round** (`rounds[entry_round_index]`): date (month), amount, post-money. If `post_money_basis` is `estimate_rule`, check only that the amount is right and that no public post-money exists. If you find a real one, report it.
2. **Outcome:** type, value, and date (year or month). For IPOs, also check `price_used`, `price_date` (it must be the first trading day on or after `lockup_end`), and `shares_outstanding`.
3. **Entry round rule (rules v1.4):** accelerator deals like YC's standard investment never count as the entry round. The entry round is the first seed or Series A open to outside investors, dated 2012–2016, and it must fit a $250K check (round ≥ $500K, or else the next round is used). For EVERY record, find out whether the company went through YC or another accelerator, and whether an earlier outside seed or Series A exists than the current entry round.
4. **The extra checks listed in your assignment.**

Don't check other rounds, investors, or sectors unless your assignment says so.

## Method
- Start by opening the URLs already cited in the record. If they support the number, you're done with that check.
- Only search further if a cited source fails (404, paywall, or doesn't say it). Spend at most about 4 page fetches per check, then mark it `unsupported`.
- A number is `confirmed` if a source states it (within 1%, or the same month for dates). Use `corrected` if a source clearly gives a different number; give the new value and the source. Use `unsupported` if you can't find a source either way.
- Allowed sources: Wikipedia, press releases, news (including news that cites PitchBook or Crunchbase), SEC filings, acquisition announcements, and stock price data (for example Yahoo Finance's chart API https://query1.finance.yahoo.com/v8/finance/chart/TICKER?period1=...&period2=...&interval=1d, or price-history sites). Never open pitchbook.com or Crunchbase Pro. A free Crunchbase profile page can only be a second source.
- **Privacy and rate limits:** for sec.gov, efts.sec.gov, and data.sec.gov ONLY, you may use the User-Agent "PowerLaw research <contact email>" (SEC asks for a contact email). Stay under 2 requests per second to SEC. NEVER send that email, or any personal data, to any other site in a header, URL, or form. For all other sites, use a generic User-Agent like "Mozilla/5.0". Space requests to the same site a few seconds apart.
- NEVER invent a number, date, or URL. Every number you report must come from a page you actually opened.

## Output
Write valid JSON (no comments) to the output path in your assignment: an array with one object per record:

```json
{
  "id": "c0001",
  "checks": [
    {"item": "entry.amount", "recorded": 13500000, "found": 13500000, "status": "confirmed",
     "sources": ["https://…"], "note": "short quote or explanation"}
  ],
  "accelerator": {"in_accelerator": true, "name": "Y Combinator W12", "earlier_outside_round": null, "sources": ["https://…"], "note": ""},
  "proposed_changes": [
    {"path": "outcome.value", "old": 1, "new": 2, "reason": "…", "sources": ["https://…"]}
  ],
  "recommendation": "verified | mismatch | unsupported",
  "error_type": null
}
```

- `item` names: `entry.date`, `entry.amount`, `entry.post_money`, `outcome.type`, `outcome.value`, `outcome.date`, `outcome.price_used`, `outcome.price_date`, `outcome.shares_outstanding`, `total_funding`, or `extra:<short name>`.
- Use `proposed_changes` for every correction, with the JSON path in the record (for example `rounds[2].post_money` or `entry_round_index`).
- `recommendation`: `verified` if every check is confirmed, or the only issues are corrections you fully sourced; `mismatch` if something is wrong and you couldn't source the right value; `unsupported` if a key number can't be sourced at all.
- `error_type` (only if you correct something): one of invented number, bad source, wrong date, wrong outcome.

Then reply with a short summary: each record's recommendation, every correction, every unsupported item, and the answers to your extra checks.
