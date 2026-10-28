# Batch 06 review sheet

Research: default model (rules v1.9 decision), brief v3. Verification: fresh agents using `logs/verify-brief.md`.

## Part A (2013)

| id | Company | Entry round | Outcome | Failure |
|---|---|---|---|---|
| c0095 | Flatiron Health | 2013-01 Series A $8M at $42M post (news citing PitchBook) | acquired 2018 by Roche, $2.15B whole-company value | no |
| c0096 | Sunrise (calendar) | 2013-06 seed $2.2M | acquired 2015 by Microsoft, $100M ("at least $100M") | no |
| c0097 | Casetext | 2013-10 seed $1.8M | acquired 2023 by Thomson Reuters, $650M (SEC filing) | no |
| c0098 | SpoonRocket | 2013 seed $2.5M (month unknown → 01, flagged; amount derived $13.5M − $11M) | acquired 2016 by iFood, undisclosed → 0.5× = $6.75M | yes |
| c0099 | Sprig | 2013-11 seed $1.2M | shutdown 2017 | yes |

**Weak spots for the verifier:**
- **Flatiron value:** Roche paid $1.9B for the 87.4% it didn't own; $2.15B is the reported whole-company value. The game's formula is ownership × company value, so the whole-company value is the right reading if a source states it (check $1.9B ÷ 0.874 ≈ $2.17B is consistent).
- **Sunrise:** "at least $100M" used as $100M; check the source wording and whether any filing gives a price.
- **Casetext labels:** the 2019 and 2020 rounds have no series name, so the researcher labeled them "Series B-1"/"B-2". Convention (same as Pebble): an unnamed round takes the next series letter by position, which sets its estimate-rule dilution (Series C and later = 15%). Check the round order and apply that, and check the v1.9 estimate cap.
- **SpoonRocket:** it shut down the day before iFood bought it. Rules v1.9: 0.5× only if sources say the company itself was acquired; if only assets/brand/team, it's a shutdown ($0). Decide from sources. Also check the 2013 seed date (Form D?) and the derived amount.
- **Sprig:** check for an earlier outside round before Nov 2013.

**Skipped:** CoreOS (seed amount never reported), Coin (seed date can't be sourced), Instacart (seed Oct 2012), Meerkat/Life on Air (likely Israel HQ at first raise), Looker (Form D Aug 2012), Tempo AI (Dec 2011), Mattermark, Kitchensurfing (dates unclear).

## Part B (2014)

| id | Company | Entry round | Outcome | Failure |
|---|---|---|---|---|
| c0102 | Gimlet Media | 2014-11 seed convertible note $1.5M, $10M cap | acquired 2019 by Spotify, $195M (EUR 172M, Spotify 6-K; same treatment as Anchor c0019) | no |
| c0103 | Nervana Systems | 2014-04 seed $600K (post-money estimated) | acquired 2016 by Intel, $408M (reported) | no |
| c0104 | Navdy | 2014-10 seed $6.5M (post-money estimated) | shutdown 2017 (assignment for the benefit of creditors) | yes |
| c0105 | Hello Inc. (Sense) | 2014-01 round $10.51M (Form D date; post-money estimated) | shutdown 2017 | yes |
| c0106 | Wit.ai | 2014-10 seed $3M (post-money estimated) | acquired 2015 by Facebook, undisclosed → 0.5× = $1.5M | yes |

**Weak spots for the verifier:**
- **Nervana price:** $408M is Recode's figure via Global Venturing; TechCrunch first said "north of $350M". Check Intel's 10-Q/10-K for a price.
- **Gimlet cap:** the $10M cap is confirmed only for the $200K crowdfunded part; Wikipedia (citing the NYT) says "$1.5M at a $10M valuation" for the whole seed.
- **Navdy Harman round:** $15.2M derived from Fortune's totals ($42M − $26.8M), flagged.
- **Hello 2015 round:** reported $40M used; the Form D showed $21.1M sold at filing. Also check for any earlier outside round before Jan 2014.
- **Nervana entry:** $600K seed — check for an earlier outside round and that the round is ≥ $500K.

**Skipped:** Sprig and SpoonRocket (seeds in 2013), Kimono Labs (round can't be sourced), Luxe (Volvo bought assets, not clearly the company).

## Part D (2015)

| id | Company | Entry round | Outcome | Failure |
|---|---|---|---|---|
| c0116 | Allbirds | 2015-08 seed $2.33M (Form D date; amount from 424B4; post estimated) | IPO Nov 2021; lock-up end 2022-02-25, $7.86 (1-for-20 reverse split undone), $1.158B | no |
| c0117 | Convoy | 2015-10 seed $2.5M (post estimated) | shutdown 2023 ($0; Flexport bought assets, price undisclosed — rules v1.9) | yes |
| c0118 | Cockroach Labs | 2015-06 Series A $6.25M at $25.05M post (Forge) | private, last round 2021-12 at $5B | no |
| c0119 | Samsara | 2015-05 Series A $25M at $115M post (Form D date; Forge) | IPO Dec 2021; lock-up end 2022-06-04, $10.87 on 2022-06-06, $5.535B | no |

**Weak spots for the verifier:**
- **Allbirds:** seed dated by the Form D (earliest press found is 2016); confirm no earlier outside round and that the Form D is the same seed. Check the reverse-split adjustment and shares outstanding. Series D dated by Form D.
- **Samsara:** Series A post-money, the Series B round and the Series F post-money come from Forge archive pages (archive.org). Check for any earlier outside round (seed) before May 2015.
- **Convoy:** a 2018 TechCrunch article dates the Series A to 2015; GeekWire and Forge say March 2016. Check the seed date and that it's the first outside round.
- **Cockroach Labs:** check for an earlier seed before the June 2015 Series A, and the Dec 2021 $5B round (priced round, not a tender).

**Skipped:** Airtable (Aug 2026 Bending Spoons deal not confirmed closed; seed timing unclear). Lacework (Series A May 2015) noted as a backup failure, not researched.

**Note for Tianyun:** Wit.ai is a failure only because of the undisclosed-price rule (rules v1.8); Facebook's purchase may have been a good outcome, but no price exists.
