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

**Note for Tianyun:** Wit.ai is a failure only because of the undisclosed-price rule (rules v1.8); Facebook's purchase may have been a good outcome, but no price exists.
