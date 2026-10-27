# Batch 05: review sheet for Tianyun

**File:** `data/raw/batch-05.json` · in progress · rules v1.8 · research on Sonnet; fresh verifiers on the default model

## Part A (2014, mixed): 5 records, validated with 0 errors

| id | Company | Entry round | Outcome | Failure |
|---|---|---|---|---|
| c0080 | Phantom Cyber | 2014-08 seed $2.7M (Form D first sale; press 8 months later, so the SEC date applies) | acquired 2018 by Splunk, $303.8M (Splunk 10-K/10-Q) | no |
| c0081 | Auth0 | 2014-09 seed $2.4M (convertible) | acquired 2021 by Okta, $5.671B (Okta 10-K Note 3) | no |
| c0082 | Maple | 2014-08 seed $4M (Form D, legal name Omakase, Inc.) | acquired 2017 by Deliveroo, undisclosed → 0.5× = $13M | yes |
| c0083 | Zesty | 2014-04 seed $3.7M (month estimated) | acquired 2018 by Square (asset sale), undisclosed → 0.5× = $10.35M | yes |
| c0084 | Vessel | 2014-06 first round $77M | acquired 2016 by Verizon, undisclosed → 0.5× = $67.25M | yes |

**Weak spots for the verifier:**
- **Maple:** PYMNTS says Deliveroo acquired it for an undisclosed sum; TechCrunch says it ceased operations and teamed up with Deliveroo. It was recorded as acquired at 0.5×. It's a failure either way; the value is $13M vs. $0.
- **Zesty:** the only seed source is a 2015 retrospective ("spring 2014"). Check for an earlier press report or a Form D; if 2015 is the first report and there's no Form D, the pool year could change.
- **Vessel:** the round labels aren't public (Series A/B assumed for the estimate rule), and the founding year is uncertain.
- **Auth0:** the Series E and F valuations are single reported figures, treated as post-money.

**Verification of part A (2026-10-27):** 4 verified and merged: Phantom Cyber, Auth0, Maple, and Vessel. Corrections:
- **Auth0:** its Form D first sale was 2014-02-10, more than 6 months before the press report, so it's dated **2014-02**. A pitch fact dated after that was removed.
- **Maple:** first reported in **Nov 2014**, within 6 months of the Form D, so the press date applies.

Confirmed: Phantom Cyber $303.8M (Splunk; founder retention excluded) and Auth0 $5.671B (Okta 10-K, gross).

**Decision 14: Zesty (c0083).** There's no seed Form D, and no press report before 2015-07-14; only a 2015 retrospective says the seed was in "spring 2014". Keep it as a **2014** entry with an estimated month, or apply the strict first-press-report rule (**2015-07**) and move it to the 2015 pool? The amount and the outcome are confirmed (Square bought its assets; Square's 10-K lumps it into "$9.9M other immaterial acquisitions", so 0.5× applies).

## Part B (2016, mostly winners): 5 records, validated with 0 errors

| id | Company | Entry round | Outcome | Failure |
|---|---|---|---|---|
| c0085 | Penny (SF) | 2016-05 seed $1.2M | acquired 2018-03 by Credit Karma, undisclosed → 0.5× = $600K | yes |
| c0086 | Drive.ai (Mountain View) | 2016-08 Series A $12M | acquired 2019-06 by Apple, undisclosed → 0.5× $77M = $38.5M | yes |
| c0087 | Heptio (Seattle) | 2016-11 Series A $8.5M | acquired 2018-12 by VMware, $435M (VMware 10-K: $420M net + $15M cash; $117M retention excluded) | no |
| c0088 | Blackmore Sensors (Bozeman, MT) | 2016-12 Series A $3.5M | acquired 2019-08 by Aurora, $74.7M (Aurora S-4) vs. $21.5M raised | no |
| c0089 | Productboard (SF) | 2016-10 seed $1.3M | private; Series D Feb 2022 at $1.725B (no haircut) | no |

**Weak spots for the verifier:**
- **Drive.ai:**
  - Its entry date: the press first reported it in Aug 2016, but The Verge later said "last year". No Form D was found.
  - A valuation ordering problem: a "$200M valued in 2017" figure was put on the Sept 2017 round, which makes the June 2017 Series B estimate ($278M) higher than the later round.
- **Productboard:** the Series B ($350M, unnamed sources) and Series D are taken as post-money; the other rounds are estimates.
- **Penny:** total funding $1.2M (trackers say $1.32M, but no allowed source).
- **Estimates:** Penny, Heptio, and Blackmore post-moneys.

**Verification of part B (2026-10-27):** all 5 verified and merged, with no corrections.
- **Heptio:** VMware's $420M net + $15M cash = $435M gross; $117M retention and $47M unvested awards excluded.
- **Blackmore:** $74.7M (includes $2M of assumed liabilities; a success either way).
- **Productboard:** a 2015 $400K note is under $500K, so the 2016 seed stands as the entry round.

**Decision 13 (a general rule question, not blocking): should estimates be capped at the next reported pre-money?** Drive.ai's June 2017 Series B has no reported valuation, so the estimate rule gives $277.8M. But the Sept 2017 round was reported at a **$200M** post-money ($185M pre). That makes the estimate imply a down round no source reports. Proposed rule: an estimated post-money may not exceed the next reported round's pre-money (here **$185M**). It would also catch similar cases in other records. The record is merged under the current rules for now.

**Questions for Tianyun (candidates, not records):**
- **Cerebras:** IPO'd 2026-05-14, lock-up not yet ended. Include later as a `latest_close` outcome? Its early rounds are ambiguous.
- **Sixa:** went silent in 2020 amid fraud allegations. Does that count as a shutdown?

## Part C (2012, mixed): 5 records, validated with 0 errors

| id | Company | Entry round | Outcome | Failure | Status |
|---|---|---|---|---|---|
| c0090 | Exec | 2012-05 seed $3.30M | acquired 2014 by Handybook; "less than $10M" → min($10M, 0.5× funding) = $1.65M (`upper_bound`) | yes | to verify |
| c0091 | Leaky | 2012-12 seed $675K | shutdown 2013 (absorbed into Navion; YC lists it as "Acquired") | yes | to verify |
| c0092 | Circa | 2012-04 seed $750K | acquired 2015 by Sinclair, $800K (reported); the 2014-03 round of $4.05M is derived ($5.7M − $1.65M) | yes | to verify |
| c0093 | Coursera | 2012-04 Series A $22.167M (424B4 total; press said $16M) | IPO 2021-03-31; lock-up end 2021-08-06; $40.05 → $5.517B | no | **held: decision 9** |
| c0094 | PlanGrid | 2012-05 seed $1.1M | acquired 2018 by Autodesk, $772.4M cash (10-K) | no | to verify |

**Verification of part C (2026-10-27):** 4 verified and merged: Exec, Leaky, Circa, and PlanGrid.
- **Circa:** the derived 2014 round is corrected to **$3.3M** ($5.7M − $2.4M raised by Oct 2013 per GeekWire).
- **PlanGrid:** the value is **$777.6M** (cash + assumed awards, like Quip and Anchor), and a **Sept 2017 Series B extension** ($6.875M, Form D) is added.
- **Exec:** "less than $10M" and "$3.3M to date" are confirmed (TechCrunch).
- **Leaky:** $675K, with outside money ≥ $500K however the YC-linked note is counted.

**Notes:**
- **Leaky (decision 2 applied):** outside money ≈ $675K − $150K Start Fund note − ~$20K YC = **~$505K**. Using TechCrunch's $670K headline it's exactly $500K. Either way it's ≥ $500K, so it's included as a shutdown. YC's directory says "Acquired 2013" (absorbed into broker Navion; no price).
- **Coursera:** held with Root, because it's the same question as decision 9 (the first press amount vs. the SEC total for a round raised in several closings). No Form D before 2015, so the April 2012 press date stands.
- **PlanGrid:** the 10-K gives $772.4M cash + $5.2M of assumed equity awards = $777.6M. Quip's and Anchor's values included assumed awards, so the verifier checks which is consistent. About $10M of its $69M total funding has no sourced round.
- **Skipped:** Instacart (its 2012 seed was never reported; Form Ds start in 2013, so it's likely a 2013 entry), Flatiron Health (Jan 2013), and Duolingo (2011).

**Reassigned or skipped:**
- **CoreOS:** its first outside round was a 2013-10 seed, so it's a **2013** entry. Red Hat bought it for $250M; check Red Hat's SEC filing.
- **Coin:** undated seed, probably 2013 (YC W13).
- **Beepi:** date conflict and no Form D.
- **Rocketrip, Washio, Evident.io:** earlier rounds make the 2014 date wrong.
- **Togethera:** based in London.
- **Doppler Labs:** seed amount only "seven figures".
