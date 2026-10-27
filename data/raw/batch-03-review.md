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

## Candidates noted for later batches (skipped here)

- **Coin** (Series A May 2014; Fitbit bought its assets for $7.0M per its SEC filing) → 2014 failure.
- **CoreOS** (Series A June 2014) → 2014.
- **Pebble** (Series A May 2013; Fitbit asset buy for $23.4M per its 10-K; one later raise is unclear).
- **DoorDash** (seed Sept 2013; a clean fit, but about 13 rounds to source).
- **Phhhoto** ($1.75M seed in 2015) → 2015.
- **Phantom Cyber** and **Rubrik** (first rounds reported in 2015) → 2015.
