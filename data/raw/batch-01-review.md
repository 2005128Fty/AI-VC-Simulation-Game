# Batch 01 (pilot): review sheet for Tianyun

**File:** `data/raw/batch-01.json` · 20 records · all `unverified` · no pitch cards yet
**Rules:** v1.3 (batch 01 decisions applied 2026-10-26)
**validate.js:** 0 errors. 1 real warning: Secret's rounds add up to $0.43M more than its total funding, because the seed notes converted into the Series A.
**Next step in the pipeline (CLAUDE.md section 7):** a separate session checks every number against its source and sets the status. That hasn't been done yet.

`*` = estimated (estimate rule, range midpoint, or an outcome fallback). "Failure" = shut down, or exited for less than total funding.

| id | Company | Entry round | Amount | Post-money | Outcome | Value | Total funding | Failure | Est. post-money |
|---|---|---|---|---|---|---|---|---|---|
| c0001 | Snap | 2013-02 Series A | $13.5M | $65.0M* | ipo (cash 2017) | $17.35B | $2.54B |  | 1/8 |
| c0002 | Gusto | 2012-04 Seed | $6.1M | $30.5M* | private (last round 2022) | $9.50B | $746.0M |  | 1/8 |
| c0003 | Homejoy | 2013-03 Seed | $1.7M | $8.5M* | shutdown 2015 | $0 | $40.0M | yes | 2/2 |
| c0004 | Everpix | 2012-07 Seed | $1.0M | $5.0M* | shutdown 2013 | $0 | $2.3M | yes | 1/1 |
| c0005 | Blue Apron | 2013-02 Series A | $3.0M | $13.6M* | ipo (cash 2017) | $771.3M | $193.0M |  | 2/5 |
| c0006 | Yik Yak | 2014-04 Seed | $1.5M | $10.0M | acquired 2017 | $1.0M | $72.4M | yes | 2/3 |
| c0007 | Secret | 2013-11 Seed | $1.4M | $7.2M* | shutdown 2015 | $0 | $36.0M | yes | 1/3 |
| c0008 | Quip | 2013-07 Series A | $15.0M | $68.2M* | acquired 2016 | $582.0M | $45.0M |  | 2/2 |
| c0009 | Casper | 2014-02 Seed | $1.8M | $9.2M* | ipo (cash 2020) | $481.8M* | $340.0M |  | 2/6 |
| c0010 | Cruise | 2014-03 Seed | $4.3M | $21.5M* | acquired 2016 | $581.0M | $18.8M |  | 2/2 |
| c0011 | Shyp | 2013-09 Seed | $2.1M | $10.5M* | shutdown 2018 | $0 | $62.1M | yes | 2/3 |
| c0012 | uBiome | 2014-08 Series A | $4.5M | $20.5M* | shutdown 2019 | $0 | $105.0M | yes | 2/3 |
| c0013 | Lemonade | 2015-12 Seed | $13.0M | $65.0M* | ipo (cash 2021) | $6.42B | $480.8M |  | 3/6 |
| c0014 | Away | 2015-08 Seed | $2.5M | $7.2M | private (last round 2019) | $1.40B | $181.0M |  | 0/5 |
| c0015 | Hyperloop One | 2015-02 Seed | $8.5M | $42.5M* | shutdown 2023 | $0 | $467.0M | yes | 4/5 |
| c0016 | Lily Robotics | 2014-04 Seed | $1.0M | $5.0M* | shutdown 2017 | $0 | $15.0M | yes | 2/2 |
| c0017 | Cheddar | 2016-02 Series A | $3.0M | $13.6M* | acquired 2019 | $200.0M | $54.0M |  | 2/4 |
| c0018 | Zume | 2016-11 Series A | $22.7M | $50.0M | shutdown 2023 | $0 | $445.0M | yes | 1/3 |
| c0019 | Anchor | 2016-02 Seed | $1.6M | $8.0M* | acquired 2019 | $154.0M | $15.0M |  | 3/3 |
| c0020 | Brandless | 2016-03 Seed | $1.5M | $7.5M* | shutdown 2020 | $0 | $290.0M | yes | 3/4 |

## Mix by entry year

| Year | Companies | IPO | Acq. | Shut | Private | Failures | Mix rule (≥ 50%) |
|---|---|---|---|---|---|---|---|
| 2012 | 2 | 0 | 0 | 1 | 1 | 1 | ok |
| 2013 | 6 | 2 | 1 | 3 | 0 | 3 | ok |
| 2014 | 5 | 1 | 2 | 2 | 0 | 3 | ok |
| 2015 | 3 | 1 | 0 | 1 | 1 | 1 | **fails**: balance in later batches |
| 2016 | 4 | 0 | 2 | 2 | 0 | 2 | ok |
| **All** | **20** | 4 | 5 | 9 | 2 | **10** | |

To reach about 20 per year, later batches need about 18 more for 2012, 14 for 2013, 15 for 2014, 17 for 2015, and 16 for 2016.

## Changes from Tianyun's batch 01 decisions (rules v1.3)

| # | Decision | Effect on the data |
|---|---|---|
| 1 | Balance 2012 and 2015 in later batches | No change now. 2012 is fine after Snap moved; 2015 still needs failures. |
| 2 | Next round as entry when no check fits | Snap's entry is now the Feb 2013 Series A ($13.5M at a $65M range midpoint), so Snap moves to the 2013 pool. |
| 3 | News citing PitchBook or Crunchbase is a normal source | Away's and Zume's numbers are used directly (done in v1.2). |
| 4 | Use the acquirer's SEC filing | **Cruise $581M:** confirmed in GM's Q2 2016 10-Q ("deal consideration at closing was $581 million"); the $107M of retention stock is excluded. **Cheddar $200M:** confirmed in Altice USA's 8-K (June 6, 2019). **Yik Yak $1M** (Square proxy) and **Anchor €136M ≈ $154M** (Spotify 20-F) already came from SEC filings. **Quip: see the open question below.** |
| 5 | Range midpoints flagged as estimates | New `post_money_basis` field on every round. Snap's Series A and Yik Yak's Series B are now `range_midpoint` and marked estimated. |
| 6 | No estimated down rounds | Lemonade Series A: $61.8M → **$78.6M**. Hyperloop Dec 2017 round: $333M → **$750M**. No other estimate changed. |
| 7 | First trading day on or after the lock-up end | Snap: Sept 5, 2017 close of $14.49 → **$17.35B** (was $17.08B). Lemonade: Jan 4, 2021 close of $113.36 → **$6.42B** (was $6.93B). Blue Apron's lock-up end (Dec 29, 2017) was already a trading day. Casper uses the IPO-price fallback. |

## Open question

**Which Salesforce filing for Quip?** Both are SEC filings:
- **$582M** (8-K, Aug 2016): the expected value at signing. The filing says part of these shares vest only if employees stay, which works like a retention bonus.
- **$412.0M** (10-K, FY2017): the "acquisition date fair value consideration transferred", which leaves out the retention part.

Your reason for using SEC filings (to leave out retention) points to **$412M**. The record still uses $582M until you decide. Quip is a success either way (total funding $45M).

## Weak spots for the verification session

- **Snap seed post-money:** seen only in a search snippet. It no longer affects the game, because the seed is now before the entry round.
- **Blue Apron lock-up price ($4.03):** worked out from split-adjusted prices, because the stock is delisted.
- **Casper:** the lock-up close couldn't be found, so the IPO-price fallback was used. The real value is likely 20–25% lower; it's still above total funding.
- **Cruise seed:** the amount and month are uncertain, and no lead investor was found.
- **Everpix:** it's not confirmed that the 2012 Index round was the first institutional round.
- **Hyperloop "Pre-Series C" (Dec 2017):** it may not have been a priced round.
- **Valuations that are only floors:** Shyp Series B ("above $300M") and Secret Series B ("over $100M").
- **uBiome Series C ($600M):** this is a peak valuation that sources don't tie to that round.
- **Brandless Series C:** SoftBank delivered only about $100M of the announced $240M.
