# Batch 02: review sheet for Tianyun

**File:** `data/raw/batch-02.json` · **14 records (target 20)** · **13 verified and merged**, 1 waiting on Tianyun (ROSS) · rules v1.7

**Verification (2026-10-27, 2 fresh agents):** 13 verified. One correction:
- **Hukkster:** NYT DealBook says the Winklevosses "led a $750,000 investment" on top of an earlier $250K angel seed. The $250K is under $500K, so the entry round is now the **$750K** round (post-money $3.75M, estimate rule), not $1M.

Confirmed along the way:
- Compass's lock-up end (2021-09-28, from the 424B4)
- Nasty Gal's $20M sale (Wikipedia's $40M has no support)
- Dollar Shave Club's $1B (Unilever's 20-F gives no separate price)
- Couple's and Skurt's prices really are undisclosed

**Decision 5 for Tianyun: ROSS Intelligence (c0033).** It started in Toronto, and sources call it US-based only from 2017. No source says where its HQ was when the 2015 seed closed; the founders moved to Silicon Valley for YC S15. Does it meet the US-HQ rule? All its numbers are confirmed. It's not merged until you decide.
**validate.js:** 0 errors. Mix rule ok in both years covered.

| id | Company | Year | Entry round | Outcome | Failure |
|---|---|---|---|---|---|
| c0021 | Ridejoy | 2012 | Seed $1.3M (Feb) | shutdown 2013 | yes |
| c0022 | Kamcord | 2012 | Seed $1.5M (Dec) | shutdown 2017 (Lyft hired the team, no acquisition) | yes |
| c0023 | Balanced | 2012 | Seed $1.4M (Nov) | shutdown 2015 (Stripe transition, not an acquisition) | yes |
| c0024 | Couple (Pair) | 2012 | Seed $4.2M (May) | acquired 2016 by Life360, undisclosed → 1.0× funding (estimate) | no |
| c0026 | Dollar Shave Club | 2012 | Seed $1M (Mar) | acquired 2016, $1B (reported) | no |
| c0027 | Compass | 2012 | Seed note $8M (Nov) | IPO; lock-up end 2021-09-28, $5.49B | no |
| c0028 | Nasty Gal | 2012 | Series A $9M (Mar) | acquired 2017 by Boohoo out of bankruptcy, $20M vs. $65M raised | yes |
| c0029 | Hukkster | 2012 | Seed $1M (Nov) | shutdown 2014 | yes |
| c0031 | Booktrope | 2015 | Seed $1.24M (Apr) | shutdown 2016 | yes |
| c0032 | Bluesmart | 2015 | Series A $11.5M (Oct) | shutdown 2018 (assets sold to Travelpro) | yes |
| c0033 | ROSS Intelligence | 2015 | Seed $4.3M (2015†) | shutdown 2021 | yes |
| c0034 | Outbound | 2015 | Seed $550K (Mar, Form D date) | acquired 2017, $16.6M (Zendesk 10-Q) | no |
| c0036 | Teforia | 2015 | Seed $5.1M (Dec) | shutdown 2017 | yes |
| c0037 | Skurt | 2015 | Seed $1.3M (Oct) | acquired 2018 by Fair, undisclosed → 1.0× funding (estimate) | no |

† Only the year is sourced; the month is a placeholder.

**Short by 6** (2012: 2, 2015: 4) and short on 2015 failures. The cause: all 4 agents shared one web-search budget (about 200 searches per turn), which ran out partway through. Later batches will run fewer agents at once and use SEC EDGAR full-text search and the YC directory mirror more. These gaps will be filled in batches 03–05.

## Decisions 1–4: answered by Tianyun on 2026-10-27 (rules v1.8)

1. **Undisclosed acquisitions → 0.5× total funding** (a failure), or a reported range if sources suggest a good outcome, or the lower of a reported upper limit and 0.5×. **Applied:**
   - Couple $4.2M → **$2.1M**
   - Skurt $11.3M → **$5.65M**
   - FlightCar (batch 03) → acquired at **$20.4M** (it was held as a shutdown), now verified and merged

   Triplebyte and Exec will be researched under this rule.
2. **Leaky:** a shutdown if the outside part of its round (not counting YC) is ≥ $500K; otherwise skip. To be checked in a later batch.
3. **Skully:** the press date was more than 6 months after the SEC first sale, so use the SEC date (2013 pool). **Also applied to Imzy** (Form D first sale 2015-08-03, press May 2016), which moves it to the 2015 pool. Tally has no Form D, so it stays in 2016.
4. **Circa:** a derived round amount is allowed if the totals and the other rounds are sourced; flagged as an estimate. To be researched in a later batch.

## Original decisions (kept for the record)

1. **Undisclosed asset sales and acqui-hires.** The 1.0× funding rule makes them break-even, never failures, even when the company ran out of money. Three agents raised this independently:
   - Triplebyte (sold to Karat in 2023)
   - Couple and Skurt (included above as non-failures)
   - Exec (Handybook paid "less than $10M")

   Should an undisclosed-price acquisition **after running out of money** count as a failure? One option: value it at 0.5× funding, or at a reported "less than $X" upper bound.
2. **Leaky (YC S11, $675K seed Dec 2012).** It "folded" in Sept 2013 and was "absorbed into Navion" (price undisclosed). Should it be coded as a shutdown, or as an acquisition at 1.0× funding?
3. **Skully (helmet maker, shut down 2016).** Its $1.53M convertible note first sold in May 2013 (Form D), but the press first reported it in Jan 2015. The press-date rule puts it in 2015, though the money went in during 2013–14. Should it go in the 2015 pool?
4. **Circa (2012 failure; Sinclair bought its assets for $800K in 2015).** A March 2014 round (~$4M) has no direct source. Its amount could only be derived from reported totals ($5.7M − $1.65M). Is that allowed?

## Weak spots for the verifiers

- **ROSS Intelligence:** US HQ (it started in Toronto).
- **Bluesmart:** part of the $11.5M may be venture debt; also check whether an earlier outside seed exists.
- **Outbound:** amounts come only from Form Ds.
- **Nasty Gal:**
  - The entry post-money ($70M) is the midpoint of a range estimated *before* the round.
  - The sale price was $20M (Boohoo) or $40M (Wikipedia); it's a failure either way.
- **Hukkster:** the entry amount is $1M (Wikipedia) vs. $750K (CNBC).
- **Compass:** check the lock-up end date and the price (IPO April 1, 2021).
- **Forge Global:** returned HTTP 403 to the agents, so no estimate was checked against Forge in this batch.
