# Batch 01 (pilot): review sheet for Tianyun

**File:** `data/raw/batch-01.json` · 20 records · **16 verified**, 2 mismatch, 2 waiting on a decision · no pitch cards yet
**Rules:** v1.4 · **validate.js:** 0 errors (1 real warning: Secret's rounds add up to $0.43M more than total funding, because the seed notes converted)
**Verification (2026-10-26):** 2 fresh subagents that didn't do the research checked the entry round, the outcome, the weak spots, and the accelerator rule (CLAUDE.md section 7).

`*` = estimated. "Failure" = shut down, or exited for less than total funding.

| id | Company | Entry round | Amount | Post-money | Outcome | Value | Total funding | Failure | Status |
|---|---|---|---|---|---|---|---|---|---|
| c0001 | Snap | 2013-02 Series A | $13.5M | $65.0M* | ipo (cash 2017) | $17.35B | $2.54B |  | verified |
| c0002 | Gusto | 2012-04 Seed | $6.1M | $30.5M* | private (last round 2022) | $9.50B | $746.0M |  | verified |
| c0003 | Homejoy | 2013-03 Seed | $1.7M | $8.5M* | shutdown 2015 | $0 | $40.0M | yes | verified |
| c0004 | Everpix | 2012-07 Seed | $1.0M | $5.0M* | shutdown 2013 | $0 | $2.3M | yes | **mismatch** (decision A) |
| c0005 | Blue Apron | 2013-02 Series A | $3.0M | $13.6M* | ipo (cash 2017) | $771.3M | $193.0M |  | **waiting** (decision A) |
| c0006 | Yik Yak | 2014-04 Seed | $1.5M | $10.0M | acquired 2017 | $1.0M | $72.4M | yes | verified |
| c0007 | Secret | 2013-11 Seed | $1.4M | $7.2M* | shutdown 2015 | $0 | $36.0M | yes | verified |
| c0008 | Quip | 2013-07 Series A | $15.0M | $68.2M* | acquired 2016 | $412.0M | $45.0M |  | verified |
| c0009 | Casper | 2014-02 Seed | $1.8M | $9.2M* | ipo (cash 2020) | $481.8M* | $340.0M |  | verified |
| c0010 | Cruise | 2014-03 Seed | $4.3M | $21.5M* | acquired 2016 | $581.0M | $18.8M |  | verified |
| c0011 | Shyp | 2013-09 Seed | $2.1M | $10.5M* | shutdown 2018 | $0 | $62.1M | yes | verified |
| c0012 | uBiome | 2014-08 Series A | $4.5M | $20.5M* | shutdown 2019 | $0 | $105.0M | yes | **mismatch** (decision A) |
| c0013 | Lemonade | 2015-12 Seed | $13.0M | $65.0M* | ipo (cash 2021) | $6.42B | $480.8M |  | verified |
| c0014 | Away | 2015-08 Seed | $2.5M | $7.2M | private (last round 2019) | $1.40B | $181.0M |  | verified |
| c0015 | Hyperloop One | 2015-02 Seed | $8.5M | $42.5M* | shutdown 2023 | $0 | $467.0M | yes | **waiting** (decision B) |
| c0016 | Lily Robotics | 2014-04 Seed | $1.0M | $5.0M* | shutdown 2017 | $0 | $15.0M | yes | verified |
| c0017 | Cheddar | 2016-02 Series A | $3.0M | $13.6M* | acquired 2019 | $200.0M | $54.0M |  | verified |
| c0018 | Zume | 2016-11 Series A | $22.7M | $50.0M | shutdown 2023 | $0 | $445.0M | yes | verified |
| c0019 | Anchor | 2016-02 Seed | $1.6M | $8.0M* | acquired 2019 | $154.0M | $15.0M |  | verified |
| c0020 | Brandless | 2016-03 Seed | $1.5M | $7.5M* | shutdown 2020 | $0 | $168.0M | yes | verified |

## Mix by entry year (current entry rounds)

| Year | Companies | Failures | Mix rule |
|---|---|---|---|
| 2012 | 2 | 1 | ok |
| 2013 | 6 | 3 | ok |
| 2014 | 5 | 3 | ok |
| 2015 | 3 | 1 | **fails**: balance in later batches |
| 2016 | 4 | 2 | ok |

## Answers to your extra checks

| Check | Result |
|---|---|
| **Zume: pre- or post-money?** | **Post-money.** CNBC (Oct 6, 2017) says "$23 million at a $50 million post-money valuation … according to Pitchbook". No source calls it pre-money. The ~45% dilution is high but sourced. |
| **Away: pre- or post-money?** | **Probably post-money, but not proven.** The only source (TechCrunch's 2019 table) says "at a $7.2 million valuation" with no label. The same table's other figures check out as post-money (the $1.4B Series D is confirmed post-money), and its implied dilutions (21%, 17%, 12.5%) look like post-money. Kept as post-money. |
| **Gusto: last priced round** | **May 2022** Series E extension (~$55M at a flat $9.5B, TechCrunch). Not before 2022, so **no haircut**. The June 2025 $9.3B event was an employee share sale, not a priced round. |
| **Casper: lock-up price** | **Still not found.** Yahoo has no data for the delisted ticker; another price site blocks bots, and the verifier didn't bypass it; the only other data is the Aug 2020 month-end price ($9.08). **The IPO-price fallback stays:** $12.00 × 40,151,546 shares = $481.8M, flagged as an estimate. |
| **YC companies and uBiome (accelerator rule)** | Gusto (YC W12), Homejoy (YC 2010 as Pathjoy), and Cruise (YC W14): the YC deals were already left out, and the entry rounds are the first outside seeds. **No change.** uBiome (500 Startups 2012, YC S14, StartX): see decision A. |
| **Brandless total funding** | **Fixed:** $290M → **$168M**. Series C amount $240M → **$117.0M**, the amount sold per the Form D. The unsold ~$123M matches the tranche that "never came" (Axios). |

## Other verification results

- **Confirmed from SEC filings:** Quip $412.0M (Salesforce 10-K) and Cheddar $200M (Altice 8-K).
- **Blue Apron's $4.03 lock-up price** is now confirmed by an unadjusted source: the 2018 proxy statement gives the "closing price … of $4.03 per share on December 29, 2017".
- **Snap:** the lock-up price ($14.49 on Sept 5, 2017) and shares are confirmed. Note: the S-1 shows a $519K liquidation preference for the 2012 seed, but the cash invested was $485K, so the move to the Series A stands.
- **Cruise:** the $4.3M seed and the $581M outcome are confirmed. Only the seed's month (March) has no source; the year 2014 does. The game uses only the year, so I marked it verified.
- **Anchor:** the €136M is €125M cash plus €11M of employee awards that Spotify took over. I kept the €136M because Quip's $412M counts assumed employee awards the same way ($22.3M in Salesforce's 10-K).
- **No corrections were needed** in the 16 verified records apart from Brandless (a rule change, not a research error).

## Decisions for Tianyun

**A. Do angel-only rounds and convertible-note seeds count as the entry round?** The v1.4 wording ("first seed or Series A open to outside investors") could include them. Three records depend on the answer:

| Record | What the verifier found | If yes | If no |
|---|---|---|---|
| Everpix | About $800K came in during 2011 from 500 Startups (an accelerator) and angels | Entry is in 2011, outside 2012–2016, so **drop Everpix** | Keep the July 2012 Index seed |
| Blue Apron | A $900K angel seed in 2012 (one source says it was later folded into the Series A) | Entry becomes the 2012 seed; **Blue Apron moves to the 2012 pool** | Keep the Feb 2013 Series A |
| uBiome | A Jan 2014 AngelList convertible-note seed (~$1.5M) before the June 2014 a16z $3M Series A | Entry becomes the Jan 2014 note seed; the pool year stays 2014 | Keep the current entry, but split the $4.5M "Series A" into the two real raises |

Note that Secret's and Cruise's current entry rounds are already convertible-note seeds from outside investors. A "no" might need a closer look at those two.

**B. Which date is a round's date?** The research mixed two conventions: the press announcement date and the Form D "first sale" date (used for Cheddar, Zume, and Brandless). For Hyperloop One, the seed's first sale was 2014-12-23 but it was announced 2015-02. Using the Form D date would move it to the 2014 pool and make 2015's mix-rule gap bigger. Casper is similar (first sale January 2014, announced February 2014), but its year doesn't change.

## Weak spots left (not game-driving, kept as researched)

- **Values that are only floors:** Shyp Series B ("above $300M"; TechCrunch later said $250M) and Secret Series B ("over $100M").
- **uBiome Series C ($600M):** no source ties it to the round. The estimate rule would give about $553M. It doesn't affect the game, because uBiome shut down.
- **Hyperloop's Dec 2017 $50M:** unknown whether it was priced or a note. There's no Form D for 2017.
- **Brandless Series C post-money ($500M):** this was reported against the full $240M, before most of it failed to arrive.
- **Brandless seed:** it may have been larger than $1.5M. Fortune's $16M seed + A total implies about $3.5M, but no filing confirms it.
