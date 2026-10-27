# Batch 03: review sheet for Tianyun

**File:** `data/raw/batch-03.json` · in progress · rules v1.7 · research agents ran on **Sonnet** (an experiment to save usage; the fresh verifiers use the default model, so the error rates can be compared)

## Parts A (2013) and B (2014): 10 records, validated with 0 errors

| id | Company | Year | Entry round | Outcome | Failure |
|---|---|---|---|---|---|
| c0041 | Airware | 2013 | Seed $3.0M (Mar) | shutdown 2018 | yes |
| c0042 | FlightCar | 2013 | Series A $5.5M (Apr) | coded as shutdown 2016 (platform sold to Mercedes R&D, price undisclosed). **Held: see decision 1 in the batch-02 sheet.** | yes |
| c0043 | Zenefits | 2013 | Seed $2.1M (Jul) | acquired 2022 by TriNet, $209M (10-K) vs. $583.6M raised | yes |
| c0044 | Oculus VR | 2013 | Series A $16M (Jun) | acquired 2014 by Facebook, $1,853M (10-K) | no |
| c0045 | Meldium | 2013 | Seed $1.0M (Jul) | acquired 2014 by LogMeIn, $10.85M (10-Q) | no |
| c0046 | Move Loot | 2014 | Seed $2.8M (Jun) | shutdown 2016 | yes |
| c0047 | Laurel & Wolf | 2014 | Seed $1.1M (Aug) | shutdown 2019 | yes |
| c0048 | Shuddle | 2014 | Seed $2.6M (Oct, press; Form D says Apr) | shutdown 2016 | yes |
| c0049 | Checkr | 2014 | Series A $9M (Oct) | private; $4.6B (Sept 2021 Series E) | no |
| c0050 | Jet.com | 2014 | Series A $55M (Jul) | acquired 2016 by Walmart, $2.4B (10-K, "net of cash acquired") | no |

## Weak spots for the verifiers

- **Acquisition price basis** (rule applied: gross consideration, excluding retention, **not** net of cash acquired):
  - **Jet.com:** the 10-K's $2.4B is "net of cash acquired" and excludes ~$0.8B of compensation. The 10-Q says ~$3.0B cash, and the headline is $3.3B.
  - **Oculus:** $1,853M is net of cash; $1,873M before that deduction.
- **Checkr's last priced round:**
  - SEC Form D (Apr 2022): $120M Series E-1 Preferred.
  - SEC Form D (May 2025): $61M, type unknown.

  If the 2022 round is a priced round, it's the last round, so **no 50% haircut**. Its post-money then comes from a source or the estimate rule (about $4.72B), instead of $4.6B with a haircut.
- **Zenefits:** the $2.1M seed includes $372K of YC money (YC's deal can't be the entry round; is the rest an outside seed of at least $500K? Yes, about $1.73M).
- **FlightCar:** total funding of $20M is as of Sept 2014; check whether more came later.
- **Airware:** the seed date (Mar 2013) comes from retrospective articles. Series A: $10.7M vs. $12.2M.
- **Meldium:** lead investors come only from search snippets.
- **Move Loot:** a $9.44M July 2015 round is known only from a Form D (treated as a Series A extension). The listed rounds add up to slightly more than total funding.
- **Laurel & Wolf:** the Series B post-money ($100M) is a floor; the shutdown date is only "early 2019".
- **Checkr:** the Series B is dated by an Oct 2015 report and valued at a $275M range midpoint. The listed rounds add up to slightly more than total funding.
- **Forge Global** blocked automated access (HTTP 403) again.

**Verification of parts A and B (2026-10-27):** 9 verified and merged; FlightCar is held for decision 1. Corrections:
- **Oculus:** $1,873M, the gross consideration (was $1,853M, net of cash).
- **Jet.com:** ~$2.5B ($3.3B total consideration − $0.8B compensation; was $2.4B net of cash).
- **Checkr:** the Apr 2022 Series E-1 at a $5B reported valuation is its last round, so value $5.0B and **no haircut**; total funding $679M.
- **FlightCar:** a missing Sept 2015 round of $20.7M (Form D), so total funding is ~$40.7M.

## Parts C (2016) and D (2012): 7 records, validated with 0 errors

| id | Company | Year | Entry round | Outcome | Failure |
|---|---|---|---|---|---|
| c0051 | Tally | 2016 | Seed $2M (May 2016; closed June 2015 but first reported May 2016) | shutdown 2024 | yes |
| c0052 | Call9 | 2016 | Series A $10M (Jan) | shutdown 2019 | yes |
| c0053 | Imzy | 2016 | Seed $3M (May) | shutdown 2017 | yes |
| c0054 | 6 River Systems | 2016 | Seed $6M (Mar) | acquired 2019 by Shopify, $393.7M (Shopify SEC filing; the $450M headline isn't used) | no |
| c0055 | Root | 2016 | Series A $3M (Oct) | IPO 2020-10-28; lock-up end 2021-03-08 (8-K); $12.35 close → ~$3.11B | no |
| c0056 | Upstart | 2012 | Seed $1.75M (Aug) | IPO 2020-12-16; lock-up end 2021-06-14; $124.69 × 76.9M shares → $9.59B | no |
| c0057 | Plastiq | 2012 | Seed $2.35M (Apr 2012, Form D date; no press report) | sold in 2023 Chapter 11 for $27.5M cash (Priority Technology 8-K) vs. >$140M raised | yes |

**Weak spots for the verifier:**
- **Root:**
  - Its first round: $3M (TechCrunch, Oct 2016) vs. $5M (Crunchbase News, Mar 2016).
  - Its lock-up end per the 8-K; check whether that's the last release.
- **Call9:** the 2017 $24M round's only source returns 403.
- **Upstart:** check the lock-up end against the 424B4 (early-release clauses?); the Series B month and amount are weak.
- **Plastiq:** the 2014/2016/2018 round labels come only from Form Ds; check that the founding year and no earlier outside round exist.
- **Tally:** confirm the first press report is May 2016.

**Verification of parts C and D (2026-10-27):** 5 verified and merged: Tally, Call9, Imzy, Upstart, and Plastiq. Plastiq's entry date is corrected to May 2012, its first press report. 2 are held:
- **Decision 8: 6 River Systems (c0054).** A Form D shows a $655K **debt** offering to 10 investors, first sale 2015-09-14, never reported in the press. It probably converted into the 2016 seed. Read literally (notes count; Form D date if no press report), it's the entry round, which moves 6RS to the **2015** pool. Shopify's $393.7M (gross, excluding $64.1M retention) is confirmed. Should it go in the 2015 pool?
- **Decision 9: Root (c0055).** The Series A was first reported as **$3M** (TechCrunch, Oct 2016). The 424B4 shows the whole Series A was **$5.0M**, raised in three tranches. Which is the entry amount? The lock-up (2021-03-08, single release), the $12.35 close, and the 251.7M shares are all confirmed.

Imzy is another case for decision 6: its Form D shows the seed went in on 2015-08-03, but it was first reported May 2016.

**Decision 6 for Tianyun (same question as Skully in the batch-02 sheet): when the money went in a year before the first press report, which year counts?**
- **Coursera:** its 424B4 shows a Series A closing in Dec 2011 and June 2012 ($22.2M total); the $16M press report is April 2012. By the press date it's in the 2012 pool; by the money date it's out of range (2011). It's an IPO (lock-up end likely 2021-08-06), so it's a non-failure. Skipped.
- **Tally** (included above): closed in June 2015, first reported May 2016, so it's in the 2016 pool by the press-date rule.

**Also skipped:** Remitly (its Apr 2012 seed was "another round", so an earlier seed may exist) and Viddy (an $18M recapitalization makes total funding and the exit ambiguous).

## Candidates noted for later batches (skipped here)

- **Coin** (Series A May 2014; Fitbit bought its assets for $7.0M per its SEC filing) → 2014 failure.
- **CoreOS** (Series A June 2014) → 2014.
- **Pebble** (Series A May 2013; Fitbit asset buy for $23.4M per its 10-K; one later raise is unclear).
- **DoorDash** (seed Sept 2013; a clean fit, but about 13 rounds to source).
- **Phhhoto** ($1.75M seed in 2015) → 2015.
- **Phantom Cyber** and **Rubrik** (first rounds reported in 2015) → 2015.
