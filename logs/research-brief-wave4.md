# Research brief, wave 4+ (failures, batches 16+)

Read and follow `logs/research-brief-failures.md` (v5) and the v3 brief it points to. Your assignment message gives your **entry year**, **lane**, **lane label**, **ids** (6 records, in order) and **output path**.

## Priority
- Every record is a failure (shut down, or sold for less than total funding) with its entry round in your year.
- Entry rounds of any size are fine (Tianyun, 2026-12-09: accept smaller rounds; don't spend extra effort hunting $5M+ rounds). Most well-known failures are already taken; dig into less famous ones.

## Lanes (start from the failure or the filing, not from accelerator lists)
- **`sec`:** EDGAR full-text search via WebFetch with a date range in your entry year, e.g. `https://efts.sec.gov/LATEST/search-index?q=%22Series%20A%20Preferred%22&forms=D&dateRange=custom&startdt=2013-01-01&enddt=2013-12-31` (also try sector words). Pick startups with sizable equity sold, then look for a later shutdown, bankruptcy, asset sale or small sale.
- **`sector`:** shutdown and bankruptcy news by sector: biotech and medtech (Fierce Biotech, Endpoints, MedCity News), hardware and robotics, fintech and lending, consumer and e-commerce, enterprise software. Then check the entry round is in your year.
- **`funding`** (best for $5M+ rounds): start from the entry round. TechCrunch's WordPress API for your entry year (`https://techcrunch.com/wp-json/wp/v2/posts?search=series+a&after=2015-01-01T00:00:00&before=2016-01-01T00:00:00&per_page=50&page=N&_fields=date,link,title`; also "raises", "seed round", "$10 million", "Series B"). Pick US startups raising their first outside round of $5M or more that year, then check each for a later shutdown, asset sale or small sale (TechCrunch search on the company name, Wikipedia, the acquirer's filings).
- **`news`:** TechCrunch's WordPress API with date ranges (`https://techcrunch.com/wp-json/wp/v2/posts?search=shuts+down&after=2019-01-01T00:00:00&before=2020-01-01T00:00:00&per_page=50`; also "shutting down", "winding down", "acqui-hire", "assets", "Chapter 7", "assignment for the benefit of creditors"), Wikipedia defunct-company categories, Failory and post-mortem lists (names only).

## Rules decided by Tianyun (in addition to the v5 brief)
- Asset-only sale with no price = shutdown $0; 0.5× total funding only when sources say the company itself was acquired. A sale of assets **with a price in an SEC filing** uses that price (Kurbo).
- Press vs Form D amount: use the SEC amount (latest Form D or amendment).
- Earlier outside or angel round of unknown size before the entry round: skip the company. Earlier rounds listed only on non-allowed sites (Crunchbase, CB Insights, Seedtable, Wellfound, Dealroom) that would change the entry year: skip (Sano).
- Entry Form D with **only** "Debt" ticked and no source saying "convertible" or "SAFE": skip (Chute, MegaBots, Halo). "Debt" plus "Security to be Acquired" counts as a convertible-note round (Rec Room). A debt-only Form D that isn't the entry round is ignored (Optimus Ride).
- Mixed debt/equity round: all counted as equity unless lender filings document the loans, which are then subtracted (Finrise).
- Analyst estimates and unnamed-source deal values are not prices; undisclosed price → 0.5×. If sources suggest investors did well, skip the company (Natero).
- A post-money implied from an investor's stake is not reported; use the estimate rule (Kidaptive, Bak USA).
- Insiders funding the round are fine if they are not founders (Fasten); note it.

## Shared files (scratchpad)
- Claims list: `/private/tmp/claude-501/s/616235666834/scratchpad/claims.txt`. Search it before screening a name; if absent, **append** `Name | <lane label>` before spending more than one fetch. Append only.
- Exclusions: every name in `/private/tmp/claude-501/s/616235666834/scratchpad/existing-all.txt`, everything in claims.txt, and the "Skipped" lists in `data/raw/batch-07-review.md`, `batch-08-10-review.md`, `batch-11-12-review.md`, `batch-13-15-review.md` and `batch-16-18-review.md`.
- Decisions from batches 16–18 (Tianyun, 2026-12-08): a venture fund that incubated the company counts as an outside investor (Cure Forward); converted notes inside a Series A Form D from an incubator or studio are part of that round (Ando); a note from a single unnamed investor that isn't shown to be outside money is not the entry round (Nebbiolo); a spin-out whose same-team predecessor had outside money is skipped (Phosphorus); earlier money of unknown date is rule (c), skip (Civil Maps); an acquisition price reduced by assumed debts uses the amount paid (Teal); an SEC price given only "net of cash acquired" is used and flagged estimated (BloomThat).

## Budget and saving
- Web search is capped (about 200 per turn, shared). Use the TechCrunch API, EDGAR via WebFetch, and Wikipedia first. SEC: a privacy hook blocks the custom User-Agent; use WebFetch. Send no personal data anywhere. Never open pitchbook.com.
- **Save your output file (JSON array) after each finished record.** Keep working files in `/private/tmp/claude-501/s/616235666834/scratchpad/<lane label>/`. Never write inside the project folder.
- Validate: `~/.local/node/bin/node "/Users/tiana/Project/AI VC GAME/scripts/validate.js" <your output file>`.

## Reply (at most 250 words)
One line per record (id, name, entry date/type/amount with ★ for ≥ $5M, outcome type/year/value); skipped candidates with one-line reasons; decisions for Tianyun.
