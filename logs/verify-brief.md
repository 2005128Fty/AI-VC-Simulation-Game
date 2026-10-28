# Verification brief v3: Power Law (batches 02+, rules v1.9)

You are a fresh verifier for "Power Law", a VC fund simulation game built on real US startup data. A different agent researched these records. Check specific numbers against sources; don't redo the research.

**Read first:**
- The batch file named in your assignment (read only; DON'T edit it).
- `/Users/tiana/Project/AI VC GAME/logs/research-brief.md`: section 2 lists every data rule (v1.9).
- The batch review sheet named in your assignment: its "weak spots" list.

## What to check (scope set by Tianyun; CLAUDE.md section 7)

For each of your records, check ONLY:

1. **Entry round** (`rounds[entry_round_index]`): the date (month of the first press report; Form D date only if never reported), the amount, and the post-money with its `post_money_basis`. If it's `estimate_rule`, confirm the amount and that no public post-money exists (news, or Forge Global if reachable).
2. **Entry-round rule:**
   - It's the first seed or Series A in which outside investors put money in. Angel rounds, notes, and SAFEs count; accelerator deals don't.
   - It's dated in the record's year, and it's ≥ $500K (or else it's the next round after a smaller first one).
   - Look for any EARLIER outside round the researcher missed (Form D filings on EDGAR are a quick check).
3. **Outcome:** type, value, and date. Acquisitions should use the acquirer's SEC filing price when one exists: the gross consideration for the company, excluding retention or employment-contingent awards, and **not** "net of cash acquired". For IPOs, also check `lockup_end` against the 424B4 lock-up terms, `price_date` (first trading day on or after), `price_used`, and `shares_outstanding`.
4. **Total funding**, only where the mix-rule result depends on it (an exit value close to total funding).
   - **Rules v1.8 checks:**
     - Undisclosed acquisition prices must use 0.5× total funding (`funding_0_5x`), or the lower of a reported upper limit and 0.5× (`upper_bound`).
     - If the entry round has a Form D whose first sale is more than 6 months before the first press report, the SEC date must be used. Check EDGAR for the entry round's Form D.
   - **Rules v1.9 checks:** debt is ignored (no debt-only round may be the entry round or count in total funding); a multi-closing round uses the final SEC/prospectus total and the first-announcement date; HQ must be in the US on the entry date; product shut down + team joined elsewhere with no price = shutdown $0; estimated post-money ≤ the next reported round's pre-money.
   - **Pitch facts:** if the record has `pitch_facts`, spot-check one per record: it must be dated before the entry round and supported by its source.
5. **Every weak spot** listed for your records in the review sheet.

Don't check other rounds, investors, or sectors.

## Method

- Start with the URLs already cited. If they support the number, you're done with that check.
- Search further only if a cited source fails. Spend at most about 4 fetches per check, then mark it `unsupported`.
- **Use web search sparingly.** The search budget is shared with other agents. Prefer opening known URLs, EDGAR full-text search (`https://efts.sec.gov/LATEST/search-index?q=...`), and Wikipedia.
- Status values:
  - `confirmed`: a source states the number (within 1%, or the same month for dates).
  - `corrected`: a source clearly gives a different value. Give it, with the source.
  - `unsupported`: no source either way.

## Sources, privacy, and rate limits

- **Allowed:** Wikipedia, press releases, news (including news citing PitchBook or Crunchbase), SEC filings, acquisition announcements, stock price data (Yahoo chart API, archived quote pages), Forge Global public pages, and archive.org copies.
- **Never** open pitchbook.com or Crunchbase Pro. Don't bypass bot checks; if a site blocks you, move on.
- For sec.gov, efts.sec.gov, and data.sec.gov ONLY, use the User-Agent `PowerLaw research <contact email>`, under 2 requests per second.
- **Never** send that email or any personal data to any other site. Use `Mozilla/5.0` elsewhere.
- **Never invent a number, date, or URL.**

## Output

Write valid JSON to your output path: an array with one object per record.

```json
{"id": "c0021",
 "checks": [{"item": "entry.amount", "recorded": 1300000, "found": 1300000, "status": "confirmed", "sources": ["https://…"], "note": "short quote"}],
 "earlier_outside_round": null,
 "proposed_changes": [{"path": "rounds[0].date", "old": "2012-02", "new": "2012-03", "reason": "…", "sources": ["https://…"]}],
 "recommendation": "verified | mismatch | unsupported",
 "error_type": null,
 "decision_for_tianyun": null}
```

- `item` names: `entry.date`, `entry.amount`, `entry.post_money`, `entry.rule`, `outcome.type`, `outcome.value`, `outcome.date`, `outcome.lockup_end`, `outcome.price_used`, `outcome.price_date`, `outcome.shares_outstanding`, `total_funding`, `weak:<name>`.
- `recommendation`:
  - `verified`: every check is confirmed, or the only issues are corrections you fully sourced.
  - `mismatch`: something is wrong and you couldn't source the fix.
  - `unsupported`: a game-driving number can't be sourced.
- `error_type` (only if you corrected something): invented number, bad source, wrong date, or wrong outcome.
- `decision_for_tianyun`: one sentence if a rule question blocks the record; otherwise null.

**Reply in at most 200 words:** each record's recommendation, every correction, and any decision for Tianyun.
