# Batch 04: review sheet for Tianyun

**File:** `data/raw/batch-04.json` · **in progress (paused)** · rules v1.7 · research on Sonnet

## Part A (2015, failures priority): 2 records, validated with 0 errors, both held

| id | Company | Year | Entry round | Outcome | Status |
|---|---|---|---|---|---|
| c0061 | Phhhoto (New York) | 2015 | Seed $1.5M (Nov; Eniac lead) | coded as shutdown 2017 | held: decision 7 |
| c0062 | Doorman (San Francisco) | 2015 | Seed $1.5M (Jun; Motus lead) | coded as shutdown Oct 2017 | held: decision 7 |

The agent finished only 2 of 5. Most pre-screened 2015 YC candidates turned out to have entry rounds in another year:
- **2014:** MadeSolid
- **2013, under $500K:** Roost
- **2016:** Poppy
- **2017:** AlphaFlow
- **2022:** Fetch

Doblet (a $1.3M seed in May 2015) has no sourced shutdown year.

## Decision 7 for Tianyun: unclear "shutdowns"

- **Phhhoto:** the app shut down in 2017, but the company carried on as HYPNO (photobooths). Is that a shutdown (value 0), or should it be skipped?
- **Doorman:** its 2017 farewell letter said it was "joining forces with a larger team". TechCrunch couldn't tell whether that was an acquisition, and no acquirer or price was ever named. Shutdown, or an undisclosed acqui-hire (decision 1 in the batch-02 sheet)?

## Part B (2016, short run): 3 records, all failures, not yet verified

| id | Company | Year | Entry round | Outcome |
|---|---|---|---|---|
| c0066 | Vreal (Seattle) | 2016 | Seed $3.3M (Apr) | shutdown 2019 |
| c0067 | Naya Health (Redwood City) | 2016 | Seed $3.9M (Apr) | shutdown 2019 |
| c0068 | Atlas Informatics (Seattle) | 2016 | "Series A" $20.7M (Nov; label not public) | shutdown 2017 |

**Weak spots:**
- **Naya Health:** total funding conflicts ($4.6M / $6.5M / ~$5M); check that no earlier angel round of ≥ $500K exists; the shutdown year rests on Crunchbase News plus a CNBC page that wouldn't open.
- **Atlas Informatics:** no round label or lead in the press; its founding year comes from a snippet.

**Candidate for later:** Penny (2016 seed $1.2M; bought by Credit Karma in 2018 at an undisclosed price → a failure at 0.5× funding under v1.8).

## Part C (2013, mixed): 5 records, validated with 0 errors (only ~9 web searches used)

| id | Company | Entry round | Outcome | Failure | Status |
|---|---|---|---|---|---|
| c0070 | Skully | 2013-05 convertible note $1.53M (Form D date; press Jan 2015, so the SEC date applies) | shutdown 2016 (Chapter 7) | yes | to verify |
| c0071 | Pebble | 2013-05 Series A $15M | acquired 2016, $23.4M (Fitbit 10-K, asset sale) | depends | **held: decision 10** |
| c0072 | Ouya | 2013-05 Series A $15M | acquired 2015 by Razer, undisclosed → 0.5 × $25M = $12.5M | yes | to verify |
| c0073 | DoorDash | 2013-09 seed $2.4M | IPO 2020-12-09; lock-up end 2021-05-18 (8-K); $138.56 → $45.15B | no | to verify |
| c0074 | Robinhood | 2013-12 seed $3M | IPO 2021-07-29; lock-up end 2021-12-02 (424B4, 126 days); $24.20 → $20.80B | no | **held: decision 11** |

**Decision 10: Pebble's total funding.** It includes a ~$26M raise in 2015–16 that mixed **debt** and venture money, and the split was never reported (TechCrunch: $28M; Tech Insider: $26M). The rules count equity only.
- With all of it counted, total funding is $41.4M, and the $23.4M sale is a **failure**.
- With only the known equity, it's $15.4M, and the sale is a **1.5× success**.

Which should it be? A third option is to skip Pebble.

**Decision 11: Robinhood's 2021 convertible notes.** About $3.5B of notes converted into shares at the IPO, and they aren't modeled as a round, which overstates the fund's ownership by ~12%. I'd suggest adding them as a 2021 round (applied automatically with $0, like other post-2020 rounds), with the post-money taken from the 424B4 conversion terms. The same approach would apply to any company with big pre-IPO notes. OK?

**Weak spots for the verifier:**
- Many DoorDash and Robinhood press "valuations" don't say pre- or post-money (treated as post).
- Skully's Series A: the Form D shows $9M sold vs. $11M announced (the press figure was used).
- DoorDash: check the lock-up end (8-K) against the last-release rule.
- Ouya: confirm Razer's price was never disclosed.

## Not included

**Phantom Cyber:**
- A Form D shows a $2.35M seed in Aug 2014; the Series A was $6.5M in Sept 2015.
- Its pool year depends on when the seed was first reported in the press, which wasn't found.
- If it counts as 2015, Splunk bought it in 2018 for ~$350M, so it's a non-failure.

## For the next session

- Fill the remaining 2015 slots with failures. The YC Form D screen is mostly used up, so use the TechCrunch API (now in the research brief) to find shutdown stories.
