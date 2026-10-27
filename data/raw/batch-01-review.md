# Batch 01 (pilot): review sheet for Tianyun

**File:** `data/raw/batch-01.json` · **19 records, all verified** · Everpix dropped (record kept in `logs/dropped/`) · no pitch cards yet
**Rules:** v1.5 · **validate.js:** 0 errors (1 real warning: Secret's rounds add up to $0.43M more than total funding, because the seed notes converted)
**Verification (2026-10-26):** 2 fresh subagents that didn't do the research checked the entry round, the outcome, the weak spots, and the accelerator rule (CLAUDE.md section 7).

`*` = estimated. "Failure" = shut down, or exited for less than total funding.

| id | Company | Entry round | Amount | Post-money | Outcome | Value | Total funding | Failure |
|---|---|---|---|---|---|---|---|---|
| c0001 | Snap | 2013-02 Series A | $13.5M | $65.0M* | ipo (cash 2017) | $16.37B | $2.54B |  |
| c0002 | Gusto | 2012-12 Seed | $6.1M | $30.5M* | private (last round 2022) | $9.50B | $746.0M |  |
| c0003 | Homejoy | 2013-03 Seed | $1.7M | $8.5M* | shutdown 2015 | $0 | $40.0M | yes |
| c0005 | Blue Apron | 2012-01† Seed (angels) | $900K | $4.5M* | ipo (cash 2018) | $648.8M | $193.0M |  |
| c0006 | Yik Yak | 2014-04 Seed | $1.5M | $10.0M | acquired 2017 | $1.0M | $72.4M | yes |
| c0007 | Secret | 2013-12 Seed (note) | $1.4M | $7.2M* | shutdown 2015 | $0 | $36.0M | yes |
| c0008 | Quip | 2013-07 Series A | $15.0M | $68.2M* | acquired 2016 | $412.0M | $45.0M |  |
| c0009 | Casper | 2014-02 Seed | $1.8M | $9.2M* | ipo (cash 2020) | $370.6M* | $340.0M |  |
| c0010 | Cruise | 2014-03† Seed | $4.3M | $21.5M* | acquired 2016 | $581.0M | $18.8M |  |
| c0011 | Shyp | 2013-09 Seed | $2.1M | $6.04M | shutdown 2018 | $0 | $62.1M | yes |
| c0012 | uBiome | 2014-01 Seed (note) | $1.5M | $7.5M* | shutdown 2019 | $0 | $105.0M | yes |
| c0013 | Lemonade | 2015-12 Seed | $13.0M | $65.0M* | ipo (cash 2020) | $6.70B | $480.8M |  |
| c0014 | Away | 2015-08 Seed | $2.5M | $7.2M | private (last round 2019) | $1.40B | $181.0M |  |
| c0015 | Hyperloop One | 2015-02 Seed | $8.5M | $42.5M* | shutdown 2023 | $0 | $467.0M | yes |
| c0016 | Lily Robotics | 2014-04 Seed | $1.0M | $5.0M* | shutdown 2017 | $0 | $15.0M | yes |
| c0017 | Cheddar | 2016-01 Series A | $3.0M | $13.6M* | acquired 2019 | $200.0M | $54.0M |  |
| c0018 | Zume | 2016-12 Series A | $22.7M | $50.0M | shutdown 2023 | $0 | $445.0M | yes |
| c0019 | Anchor | 2016-02 Seed | $1.6M | $8.0M* | acquired 2019 | $154.0M | $15.0M |  |
| c0020 | Brandless | 2016-03 Seed | $1.5M | $7.5M* | shutdown 2020 | $0 | $168.0M | yes |

† Only the year is sourced. The month is a placeholder (`date_estimated`). The game uses only the year.

## Mix by entry year

| Year | Companies | Failures | Mix rule | Needed to reach ~20 |
|---|---|---|---|---|
| 2012 | 2 (Gusto, Blue Apron) | 0 | **fails**: replace Everpix with a 2012 failure | 18 more, at least 10 failures |
| 2013 | 5 | 3 | ok | 15 more |
| 2014 | 5 | 3 | ok | 15 more |
| 2015 | 3 | 1 | **fails**: balance in later batches | 17 more, at least 9 failures |
| 2016 | 4 | 2 | ok | 16 more |

## What changed under rules v1.5

**A. Angel rounds, convertible notes, and SAFEs count as the entry round**

| Record | Change |
|---|---|
| Everpix | **Dropped.** About $800K of outside money (500 Startups and angels) came in 2011, so the entry is before 2012. The id c0004 is retired. The record is in `logs/dropped/c0004-everpix.json`. |
| Blue Apron | **Moved to the 2012 pool.** Entry is the $900K angel seed (TechCrunch). No cap was reported, so the post-money is $4.5M by the estimate rule. Vator says this seed was folded into the $3M Series A, so the Series A may double-count it, like Secret's. |
| uBiome | **Entry is the Jan 2014 AngelList note seed:** $1.5M, with a $7.5M post-money by the estimate rule (no cap reported). The old "$4.5M Series A" is now two rounds: the note seed, then the a16z $3M Series A at a reported $10M (dated Aug 2014, when it was first reported). Still in the 2014 pool. |
| Secret | Its seed is now marked as a convertible note (its SEC filings show notes). No number changed. |

**B. Round dates are press announcement dates**

| Record | Entry date | Pool year |
|---|---|---|
| Hyperloop One | Stays 2015-02 (announced); the Form D first sale was 2014-12 | 2015 (no change) |
| Gusto | 2012-04 → **2012-12** (TechCrunch, Dec 11, 2012) | 2012 (no change) |
| Secret | 2013-11 → **2013-12** (TechCrunch, Dec 6, 2013, first report of the seed) | 2013 (no change) |
| Cheddar | 2016-02 → **2016-01** (press dates the round to January) | 2016 (no change) |
| Zume | 2016-11 → **2016-12** (CNBC: "Last December, it raised $23 million") | 2016 (no change) |
| Brandless | Stays 2016-03 (no press announcement found, so the Form D date is used) | 2016 (no change) |

Only entry-round dates were re-checked. Later rounds keep their researched dates, which doesn't affect pools, but a few may be Form D dates.

## Answers to your earlier extra checks

| Check | Result |
|---|---|
| Zume: pre- or post-money? | **Post-money.** CNBC explicitly says "$50 million post-money valuation". |
| Away: pre- or post-money? | **Probably post-money.** The one source has no label; the same table's other figures check out as post-money. |
| Gusto: last priced round | **May 2022**, so no haircut. |
| Casper: lock-up price | **Not found.** The flagged IPO-price fallback ($481.8M) stays. |
| YC companies | Gusto, Homejoy, and Cruise: the YC deals were already left out. No change. |
| Brandless total funding | **Fixed:** $290M → $168M (Series C actually received: $117M). |

## Lock-up re-check under rules v1.7 (from Tianyun's Lemonade spot check)

All 4 lock-up dates come from the 424B4 prospectuses, and a fresh agent verified them.

| Company | Lock-up terms (filing) | Lock-up end | Price | Value | Cash year |
|---|---|---|---|---|---|
| Snap | 150 days after the Mar 1, 2017 prospectus; the trading-window clause didn't apply; the one-year lock-up on ~50M IPO-bought shares is excluded | 2017-07-30 | $13.67 (Jul 31) | $16.37B (was $17.35B) | 2017 |
| Blue Apron | 20% at 120 days, the rest at 180 days; the 180-day date fell in the year-end blackout, so the end moved to after Q4 earnings (Feb 13, 2018) | 2018-02-17 | $3.39 (Feb 20, actual close; archived MarketWatch) | $648.8M (was $771.3M) | **2018** (was 2017) |
| Casper | 180 days after the Feb 5, 2020 prospectus | 2020-08-04 | $9.23 (Jul 31; Tianyun's lookup, nearest available) | $370.6M* (was $481.8M) | 2020 |
| Lemonade | 180 days after the Jul 1, 2020 prospectus; 33% released early on Nov 12, 2020 (confirmed in the Q3 10-Q); the rest on Dec 29 | 2020-12-29 | $118.34 (Dec 29) | $6.70B (was $6.42B) | **2020** (was 2021) |

**Blue Apron's price (decided by Tianyun):** the actual Feb 20, 2018 close of **$3.39**, from an [archived MarketWatch page](https://web.archive.org/web/20180221063819/https://www.marketwatch.com/investing/stock/aprn), so it's not an estimate. An exact-date price beats a nearest-date one. **Casper:** still her $9.23 (Jul 31, nearest available), flagged as an estimate. Same rule: if the Aug 4, 2020 close turns up, it replaces $9.23. The Internet Archive was offline on 2026-10-26, so retry later.

## Tianyun's spot check (2026-10-26)

**Shyp:** the amount, date, outcome, and total funding were correct. The seed post-money estimate ($10.5M) was about 1.7x too high. Forge Global's public page lists **$6.04M** ($0.20 a share), which is now used. Forge Global is now an allowed source for post-money values (rules v1.6). Logged in `logs/spotcheck.csv`.

## Something to know for the next batches

The batch 01 research brief told the agents to skip angel checks before the first institutional round. Under rule A, those can be entry rounds now, so a few other records might have an earlier angel round that wasn't recorded. The verifier found one lead: Yik Yak was "originally funded by Atlanta Ventures" (amount and date unknown; it only matters if it was $500K or more). The research brief for batch 02 will use the v1.5 rule.

## Weak spots left (not game-driving, kept as researched)

- **Values that are only floors:** Shyp Series B ("above $300M"; TechCrunch later said $250M) and Secret Series B ("over $100M").
- **uBiome Series C ($600M):** no source ties it to the round. It doesn't affect the game, because uBiome shut down.
- **Hyperloop's Dec 2017 $50M:** unknown whether it was priced or a note.
- **Brandless Series C post-money ($500M):** this was reported against the full $240M.
- **Brandless seed:** it may have been larger than $1.5M.
- **Blue Apron's seed amount:** $900K (TechCrunch) vs. about $800K (Vator).
