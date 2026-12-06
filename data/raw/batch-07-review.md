# Batch 07 review sheet (first 20 of the 200 added failures)

Research: 4 agents (brief v3 + `logs/research-brief-failures.md` v4, rules v2.1). Candidates: Tianyun's PitchBook names (names only) plus free sources. Verification: fresh agents using `logs/verify-brief.md`.

Every record is a failure. 4 per entry year. 8 of 20 have an entry round of $5M or more (marked ★; Rubica dropped below after decision 2).

| id | Company | Entry round | Outcome | Found via |
|---|---|---|---|---|
| c0120 | Pertino | 2012-04 Series A $8.85M ★ | acquired 2015 by Cradlepoint, undisclosed → 0.5× = $14.43M | news |
| c0121 | Zinc (Cotap) | 2013-05 Series A $5.5M ★ | acquired 2019 by ServiceMax, undisclosed → 0.5× = $15.75M | news |
| c0122 | Revolv (Mobiplug) | 2012-09 Seed $2.7M | acquired 2014 by Nest, undisclosed → 0.5× = $3.35M | news |
| c0123 | Dinner Lab | 2014-06 Seed $2.1M | shutdown 2016 | PitchBook list |
| c0124 | Prayas Analytics | 2015-09 Seed $1.0M (month estimated) | shutdown 2016 | news |
| c0125 | Anki | 2012-03 Series A $12.79M ★ (Form D date) | shutdown 2019 | free sources |
| c0126 | Beepi | 2013-11 Seed $1.2M | shutdown 2017 | PitchBook list |
| c0127 | Juicero | 2013-09 Seed $4.0M (Form D date) | shutdown 2017 | free sources |
| c0128 | Luxe | 2014-10 Seed $5.5M ★ | shutdown 2017 (Volvo bought assets only) | free sources |
| c0129 | RealtyShares | 2014-04 Seed $1.9M | shutdown 2018 (assets sold 2019) | PitchBook list |
| c0130 | Rubica | 2016-08 Seed $1.6M (Form D date and amount) | shutdown 2020 | free sources |
| c0131 | Jaunt | 2014-04 Series A $6.8M ★ | shutdown 2019 (Verizon bought assets only; rules v2.2) | free sources |
| c0132 | Closetbox | 2015-08 Seed $1.82M (Form D date) | shutdown 2022 (Chapter 7) | PitchBook list |
| c0133 | Bak USA | 2015-05 Seed $4.0M | shutdown 2018 | PitchBook list |
| c0134 | Goldfinch Bio | 2016-12 Series A $55M ★ | shutdown 2023 | free sources |
| c0135 | Clinkle | 2012-06 Seed notes $7.9M ★ (Form D date) | shutdown 2016 | free sources |
| ~~c0136~~ | ~~MegaBots (replaces Raden)~~ dropped 2026-12-06 | 2016-05 Seed notes $3.85M (Form D/A amount; press said $2.4M mid-raise) | shutdown 2019 (bankruptcy, assets sold) | free sources |
| c0137 | Zirtual | 2013-01 Series A $2.0M | acquired 2015 by Startups.co, undisclosed → 0.5× = $2.28M | free sources |
| c0138 | Homepolish | 2016-01 Series A $16.97M at $100M post ★ (Form D amount) | shutdown 2019 | PitchBook list |
| c0139 | Leap Transit | 2015-03 Seed $2.5M | shutdown 2015 (Chapter 7) | free sources |

## Weak spots for the verifiers

**c0120–c0129 (verifier 1)**
- **Pertino:** check for an earlier outside round (founded 2011) and the "about $28M" total.
- **Zinc:** total funding $31.5M is the sum of four rounds; one article reportedly says $16M. The value (0.5×) depends on it.
- **Revolv:** one source says Nest bought the engineering team. Rules v1.9: 0.5× only if sources say the company itself was acquired; team only with no price → shutdown $0. Decide from sources. Also: is the entry round the $2.7M (Techstars deal doesn't count)?
- **Prayas:** the seed date comes from a 2016 article ("fall of 2015"); check for a Form D or earlier report. YC's deal doesn't count.
- **Anki:** Form D first sale 2012-03 vs first press June 2013 → SEC date used. Check for an earlier outside round (incorporated 2010) and that this Form D is equity, not debt.
- **Beepi:** seed date from a later article ("back in November"); check.
- **Juicero:** stealth Form D date; check it's the first outside round. The researcher merged a $70M Series B and an undated $28M into one $98M 2016 round (not game-driving, but check the date if easy).
- **Luxe:** Volvo bought "platform, technology, key staff and other assets", terms undisclosed → coded shutdown $0. Confirm it was an asset deal.
- **RealtyShares:** iintoo bought assets in 2019 → shutdown $0 in 2018 (when it stopped). Confirm; check the 500 Startups deal isn't the entry round.

**c0130–c0139 (verifier 2)**
- **Rubica:** the shutdown (Oct 2020) and $15M total come only from search-result excerpts of GeekWire (403). **Open a real source for the outcome or mark it unsupported.** Form D shows $1.6M sold of a $5.6M offering; the press says $5.6M invested.
- **Jaunt:** Verizon bought the technology assets, not the company. Rules v1.9: an asset sale with no price is a **shutdown ($0)**, not 0.5×. Also, one source says the $6.8M was "seed and Series A": check for an earlier separate seed.
- **Closetbox:** built from Form Ds; check the entry round is the first outside one.
- **Bak USA:** the $4M "reportedly" bought 50% (implied ~$8M post). The rules have no basis for a stake-implied value, so the estimate rule gave $20M. Confirm the amount and date.
- **Goldfinch Bio:** confirm the $55M Series A date and the 2023 shutdown (assignment for the benefit of creditors, not an acquisition).
- **Clinkle:** Form D notes, first sale 2012-06, $7.9M; the press reported a "$25M seed" in June 2013. Check whether these are separate rounds (separate Form Ds) or one round in several closings.
- **Raden:** one report says the seed closed in June 2015. If the round was announced or first sold in 2015, the entry year changes. Check EDGAR.
- **Zirtual:** the 2014–15 $2.56M is coded as a convertible note (Wikipedia); TechCrunch calls it debt. If debt, total funding is $2M and the value $1M (still a failure).
- **Homepolish:** the only Form D shows $16.97M sold vs $20M in the press; check the $100M post-money source.
- **Leap Transit:** round date and type unknown; first press report (Mar 2015) used.

## Verification (fresh agents, 2026-12-05)
- **19 verified, 1 mismatch (Raden).** All 20 are still failures.
- **Correction, c0121 Zinc (bad source):** the acquirer filed the price. ServiceMax's financial statements in the Pathfinder Acquisition 424B3 (2021): "On February 21, 2019, we acquired 100% of Zinc ... We paid purchase consideration of $9.4 million in cash for all the stock of Zinc." No retention awards mentioned (paragraph read by the main session). Value $15.75M (0.5×) → **$9.4M**, `sec_filing`.
- **Revolv:** two Form Ds found (CIK 1558275); the 2012 one confirms the $2.7M equity round (first sale Sep 2012). The Next Web says Nest "acquired Revolv", so 0.5× fits the rules.
- **Luxe, RealtyShares:** asset sales with no price → shutdown $0 confirmed. **Jaunt:** also an asset-only sale (no company, no staff), but coded at 0.5× (see decision 1).
- **Rubica:** shutdown and $15M total confirmed from a republished copy of the GeekWire article (GeekWire itself returns 403).
- **Clinkle:** the SEC lists the 2012 and 2013 notes as two separate offerings, so the 2012 $7.9M notes are the entry round.
- **Raden (mismatch):** Fortune (Mar 2016) mentions an earlier angel round from the founder's New York circle, size unknown. If it was $500K or more, it would be the entry round.
- Balance re-run (400 games, current rules): with these 20 added, a good player (beats 75% of random funds) goes from 9.8x to **8.9x** net, the median random fund from 7.1x to 5.8x, and "back the biggest rounds" from 15.4x to 12.9x. On track for the 300-company projection (about 3x).

## Decisions for Tianyun
1. ~~Asset sales with no price~~ **Decided 2026-12-05: $0 shutdown** (rules v2.2). Recoded Jaunt here, and FlightCar, Ouya, Maple, Zesty in the game. Couple, Skurt, Triplebyte, Vessel, Drive.ai and Revolv stay at 0.5×: their sources say the company itself was acquired.
2. ~~Press amount vs SEC amount~~ **Decided 2026-12-05: use the SEC amount** (rules v2.3). Rubica $5.6M → $1.6M (post-money est. $28M → $8M); Homepolish $20M → $16,973,311 (post-money stays the reported $100M; total funding $16.97M); Goldfinch Series B $100M → $69,708,309 (total $129.7M). Rubica and Homepolish amounts read from the Form Ds by the main session.
3. ~~Bak USA post-money~~ **Decided 2026-12-05: keep the estimate rule ($20M)**. No change.
4. ~~Raden~~ **Decided 2026-12-05: drop and replace.** Moved to `logs/dropped/c0136-raden.json`; a replacement 2016 failure takes id c0136.
5. ~~Leap Transit~~ **Decided 2026-12-05: keep in the 2015 pool** (first press report, Mar 2015; no Form D).
6. ~~Clinkle~~ **Decided 2026-12-05: two rounds**, as the SEC lists them; the entry round is the 2012 $7.9M notes.

7. ~~MegaBots~~ **Decided 2026-12-06: drop.** Moved to `logs/dropped/c0136-megabots.json`; id c0136 is left empty (batch 07 now has 19 records, 3 in 2016). The 2016 slot will be refilled in a later batch. Original question: both Form Ds tick only "Debt" and no source says "convertible"; the press calls it a VC seed round from 21 investors. Form D has no separate box for convertible notes, so startups' note rounds are usually filed as "Debt" (Compass and Maple were coded the same way). Keep it as a convertible-note seed, or drop it as possible plain debt?

## Skipped (so later batches don't re-check)
- Entry round before 2012: HealthSpot, Tout, PanOptica, Breaktime Studios, AUM Cardiovascular, AnyPresence, Aereo, Sidecar, Kitchit, Munchery, Ark.com, Aviacomm, Active Storage, Everyme, Everpix, Wheelz, Boundless, SideTour
- Outcome not sourced: Neighborly, Filament, Athos, Ascend, ezhome, Synergis, Geofeedia, Adcade, AgriMetis, Aldea, Atentiv, appOrbit, Splacer, After School, Airphrame, Maiyet, 2nd Address, AssetAvenue, Educents, Trustify, I.Am+, Kumu Networks, Open Garden, AlephCloud, Rohinni, AZTherapies, Annai, Instamotor, Fitmoo, Motionloft, Geostellar, Armada Water, Tastemaker
- Rounds missing or conflicting: Forward, Jibo, Arivale, Green Zebra, Olive/CrossChx, HomeHero, Breathometer, Artillery Games, Wyre, DAQRI, Tophatter, Bkstg, Washio, Doppler Labs, Quartet, Raze, Wantful, Grouper, GetGoing, Pixelapse, LayerVault
- Murky outcome: Zealot Networks, Lola, AltSchool, Paddle8, CaaStle (fraud)
- Not failures: Citrus Lane (good exit); Springbot (no failure found)
- Listed on a stock exchange: OneRoof Energy (TSX Venture)
