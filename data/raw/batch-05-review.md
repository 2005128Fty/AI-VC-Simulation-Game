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

**Reassigned or skipped:**
- **CoreOS:** its first outside round was a 2013-10 seed, so it's a **2013** entry. Red Hat bought it for $250M; check Red Hat's SEC filing.
- **Coin:** undated seed, probably 2013 (YC W13).
- **Beepi:** date conflict and no Form D.
- **Rocketrip, Washio, Evident.io:** earlier rounds make the 2014 date wrong.
- **Togethera:** based in London.
- **Doppler Labs:** seed amount only "seven figures".
