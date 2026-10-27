# Batch 01 (pilot): review sheet for Tianyun

**File:** `data/raw/batch-01.json` · 20 records · all `unverified` · no pitch cards yet
**validate.js:** 0 errors. 2 real warnings: Snap's seed is too small for any check, and Secret's rounds add up to a bit more than its total funding (its seed notes converted into the Series A).
**Next step in the pipeline (CLAUDE.md section 7):** a separate session checks every number against its source and sets the status. That hasn't been done yet.

`*` = estimated (post-money from the dilution rule, or an outcome fallback). "Failure" = shut down, or exited for less than total funding.

| id | Company | Entry round | Amount | Post-money | Outcome | Value | Total funding | Failure | Est. post-money |
|---|---|---|---|---|---|---|---|---|---|
| c0001 | Snap Inc. | 2012-05 Seed | $485K | $4.7M | ipo 2017 | $17.08B | $2.54B |  | 0/8 |
| c0002 | Gusto | 2012-04 Seed | $6.1M | $30.5M* | private (last round 2022) | $9.50B | $746.0M |  | 1/8 |
| c0003 | Homejoy | 2013-03 Seed | $1.7M | $8.5M* | shutdown 2015 | $0 | $40.0M | yes | 2/2 |
| c0004 | Everpix | 2012-07 Seed | $1.0M | $5.0M* | shutdown 2013 | $0 | $2.3M | yes | 1/1 |
| c0005 | Blue Apron | 2013-02 Series A | $3.0M | $13.6M* | ipo 2017 | $771.3M | $193.0M |  | 2/5 |
| c0006 | Yik Yak | 2014-04 Seed | $1.5M | $10.0M | acquired 2017 | $1.0M | $72.4M | yes | 1/3 |
| c0007 | Secret | 2013-11 Seed | $1.4M | $7.2M* | shutdown 2015 | $0 | $36.0M | yes | 1/3 |
| c0008 | Quip | 2013-07 Series A | $15.0M | $68.2M* | acquired 2016 | $582.0M | $45.0M |  | 2/2 |
| c0009 | Casper | 2014-02 Seed | $1.8M | $9.2M* | ipo 2020 | $481.8M* | $340.0M |  | 2/6 |
| c0010 | Cruise | 2014-03 Seed | $4.3M | $21.5M* | acquired 2016 | $581.0M | $18.8M |  | 2/2 |
| c0011 | Shyp | 2013-09 Seed | $2.1M | $10.5M* | shutdown 2018 | $0 | $62.1M | yes | 2/3 |
| c0012 | uBiome | 2014-08 Series A | $4.5M | $20.5M* | shutdown 2019 | $0 | $105.0M | yes | 2/3 |
| c0013 | Lemonade | 2015-12 Seed | $13.0M | $65.0M* | ipo (cash 2021) | $6.93B | $480.8M |  | 3/6 |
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
| 2012 | 3 | 1 | 0 | 1 | 1 | 1 | **fails** |
| 2013 | 5 | 1 | 1 | 3 | 0 | 3 | ok |
| 2014 | 5 | 1 | 2 | 2 | 0 | 3 | ok |
| 2015 | 3 | 1 | 0 | 1 | 1 | 1 | **fails** |
| 2016 | 4 | 0 | 2 | 2 | 0 | 2 | ok |
| **All** | **20** | 4 | 5 | 9 | 2 | **10** | ok overall |

Changes from the candidate list: Homejoy and Blue Apron turned out to be 2013 entries, Yik Yak and Lily Robotics 2014, and Shyp 2013. Bowery Farming was swapped for Anchor because Bowery's first institutional round closed in 2017.

## Decisions for Tianyun

1. **Mix rule in 2012 and 2015.** Each has only 1 failure out of 3. You could swap a success for a failure now, or accept it for the pilot and balance each year's pool in later batches. The rule applies to the full pool of about 60 per year.
2. **Snap's seed round is too small to invest in.** At $485K, the 50% limit allows at most $242.5K, which is below the $250K minimum check. You could drop Snap, add a smaller check size, or keep it as a deal the player can't invest in.
3. **Valuations that free news sites credit to PitchBook.** Away's seed through Series C valuations come from a free TechCrunch table that credits PitchBook. Zume's Series A post-money comes from CNBC citing PitchBook. Should these count as allowed sources? If not, they become estimates.
4. **Which acquisition price to use:**
   - **Quip:** $582M from Salesforce's 8-K was used. The other figures are $412M (accounting value) and $750M (press).
   - **Cruise:** $581M from GM's 10-Q was used. The widely reported "over $1B" includes retention pay.
5. **Midpoints of reported ranges are marked "not estimated."** Snap's Series A ($65M, the midpoint of $60–70M) and Yik Yak's Series B ($350M, the midpoint of $300–400M) are examples. The schema has no label for this case. I suggest a `post_money_basis` field so these can be flagged.
6. **The estimate rule can produce fake down rounds.** Hyperloop's Dec 2017 round is estimated at a $333M post-money right after a reported $700M+ round. Lemonade's estimated Series A comes out below its estimated seed. A follow-on at a too-low price gives the player too much ownership. This is a rule question (CLAUDE.md section 3).
7. **Weekend lock-up dates.** When the lock-up end falls on a weekend or holiday, the agents used the last trading day before it. Please confirm this convention.

## Weak spots for the verification session

- **Snap seed post-money:** seen only in a search snippet; the page now returns 404.
- **Blue Apron lock-up price ($4.03):** worked out from split-adjusted prices, because the stock is delisted.
- **Casper:** the lock-up close couldn't be found, so the IPO-price fallback was used. The real value is likely 20–25% lower; it's still above total funding.
- **Cruise seed:** the amount and month are uncertain, and no lead investor was found.
- **Everpix:** it's not confirmed that the 2012 Index round was the first institutional round.
- **Hyperloop "Pre-Series C" (Dec 2017):** it may not have been a priced round.
- **Valuations that are only floors:** Shyp Series B ("above $300M") and Secret Series B ("over $100M").
- **uBiome Series C ($600M):** this is a peak valuation that sources don't tie to that round.
- **Brandless Series C:** SoftBank delivered only about $100M of the announced $240M.
