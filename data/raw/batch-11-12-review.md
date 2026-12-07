# Batches 11–12 review sheet (wave 2 of the remaining failures)

Research: 6 agents (brief `logs/research-brief-failures.md` v5, rules v2.3). Lanes: well-funded 2013 failures, well-funded 2015 failures, non-YC accelerator alumni 2015 and 2016, and two slices of Tianyun's unscreened PitchBook names (names only; never cited). Verification: fresh agents using `logs/verify-brief.md`.

**22 records, all failures.** The 2016 accelerator lane found none (accelerator portfolio pages don't mark closed companies; GeekWire blocks automated access). Empty ids: c0203–c0205, c0211, c0216–c0223, c0229, c0235.

| Year | Records | Entry ≥ $5M |
|---|---|---|
| 2013 | 5 | 2 |
| 2014 | 4 | 1 |
| 2015 | 11 | 4 |
| 2016 | 2 | 0 |
| **All** | **22** | **7** |

| id | Company | Entry round | Outcome | Total funding |
|---|---|---|---|---|
| c0200 | Infer | 2013-04 Series A $9.69M ★ (Form D) | acquired 2017 (ESW/Ignite), 0.5× = $16.44M | $32.9M |
| c0201 | FiftyThree | 2013-06 Series A $13.88M ★ (Form D) | shutdown 2018 (WeTransfer bought apps, IP, team) | $43.9M |
| c0202 | Bitium | 2013-04 Seed $2.37M (Form D only) | acquired 2017 (Google), 0.5× = $7.40M | $14.8M |
| c0206 | Common Living | 2015-07 Series A $7.35M ★ | acquired 2023 (Habyt), 0.5× = $62.48M | $125.0M |
| c0207 | Katerra | 2015-02 Seed $0.996M (Form D only) | shutdown 2021 | $1.24B |
| c0208 | Fasten | 2015-02 Seed $9.15M ★ (Form D) | acquired 2018 (Vezet), 0.5× = $9.85M | $19.7M |
| c0209 | Neumob | 2015-05 Seed $2.3M | acquired 2017 (Cloudflare), 0.5× = $7.51M | $15.0M |
| c0210 | Tentrr | 2015-03 Seed $0.65M (Form D) | shutdown 2023 (Chapter 7) | $26.9M |
| c0212 | Revolar | 2015-11 Seed $3.0M (Form D only) | shutdown 2017 (asset sale) | $3.2M |
| c0213 | Notion (Loop Labs) | 2015-05 Seed notes $1.50M (Form D) | acquired 2020 (Comcast), 0.5× = $8.88M | $17.8M |
| ~~c0214~~ | ~~Sano Intelligence~~ dropped | 2015-06 Seed $10.25M ★ | shutdown 2020 (asset sale to One Drop) | $24.1M |
| c0215 | Pillow (Airenvy) | 2015-01 Seed $2.65M | acquired 2018 (Expedia), 0.5× = $8.25M | $16.5M |
| c0224 | D2iQ (Mesosphere) | 2013-06 Seed $2.25M (month estimated) | shutdown 2023 (Nutanix bought platform) | $247.3M |
| c0225 | Engagio | 2015-04 Series A $10.0M ★ | acquired 2020 (Demandbase), 0.5× = $16.0M | $32.0M |
| c0226 | Players' Tribune | 2014-07 Series A $3.0M (Form D date) | acquired 2019 (Minute Media), 0.5× = $29.0M | $58.0M |
| c0227 | Luma Home | 2015-11 Seed $2.5M | acquired 2018 (First Alert), 0.5× = $10.98M | $22.0M |
| ~~c0228~~ | ~~Electric Objects~~ dropped | 2014-04 Seed $1.70M (Form D) | acquired 2017 (Giphy), 0.5× = $4.06M | $8.1M |
| c0230 | AltspaceVR | 2014-07 Seed $5.2M ★ | acquired 2017 (Microsoft), 0.5× = $7.85M | $15.7M |
| c0231 | Bond Street | 2014-02 Seed $1.5M (Form D) | shutdown 2017 (team to Goldman) | $10.75M |
| c0232 | GawkBox | 2016-12 Seed $0.685M (Form D only) | shutdown 2019 | $4.4M |
| ~~c0233~~ | ~~Halo Neuroscience~~ dropped | 2013-07 Seed $0.767M (Form D, "debt" box) | shutdown 2021 (Flow bought assets) | $27.9M |
| c0234 | Lexumo | 2016-02 Seed $4.89M | shutdown 2017 | $4.9M |

## Weak spots for the verifiers

**Verifier 1 (batch 11: c0200–c0215)**
- **Infer:** outcome from a consulting blog and a company release seen only in search results; confirm the company itself was acquired. Total funding (Form D sum $32.9M) vs press $35M.
- **FiftyThree:** headlines say "WeTransfer acquires FiftyThree", but the buyer's release describes the apps, IP and team → coded asset sale $0 (rule a). Decide from sources (0.5× would be $21.9M, still a failure).
- **Bitium:** no press for any round; all Form D. Check for an earlier round (a 2012 note converting into the seed?).
- **Common Living:** announced as a "merger"; TechCrunch and Habyt describe Habyt acquiring Common. Entry $7.35M is press only (no Form D); check.
- **Katerra:** entry round is a Form D only ($995,500, Cayman registered office, Menlo Park operations). Confirm it's the first outside round and US (Form D rule). SoftBank's 2020 $400M left out (equity vs debt unknown; outcome $0 either way).
- **Fasten:** the $9.15M came from the chairman and majority shareholder (not a founder). **Check that this counts as an outside round**, and press amounts ($9M+, $9.2M, $5M).
- **Neumob:** the Series A Form D ($12.7M) may include the converted $2.3M seed (press $8.5M); seed has no Form D.
- **Tentrr:** outcome (Chapter 7, 2023) from Wikipedia only; find a second source. Total funding mixes the press $13M with later Form Ds.
- **Revolar:** entry from the Form D only; two later debt-plus-option Form Ds left out (outcome $0 either way).
- **Notion:** June 2016 round uses press $3.2M of new money instead of the Form D's $5.6M (which seems to include converted notes). Affects the 0.5× value only.
- **Sano Intelligence:** some seed investors could have put money in before 2015; look for an earlier round. Asset sale to One Drop → $0.
- **Pillow:** total "since 2013" implies about $350K raised before 2015 (amount and date unknown). **Check whether an earlier outside round exists (rule c).**

**Verifier 2 (batch 12: c0224–c0234)**
- **D2iQ:** seed date estimated (TechCrunch 2014 "a year ago"); shutdown sourced via a summary of The Information (paywalled); find an open source for the shutdown and the Nutanix platform-only deal.
- **Engagio:** $32.0M sourced vs TechCrunch $32.5M; no Form D.
- **Players' Tribune:** entry dated by Form D; total funding uses the press $58M (rounds sum to $52.5M).
- **Luma Home:** seed $2.5M vs $3.5M in different articles; no Form D.
- **Electric Objects:** Adafruit says Giphy "acquired the rest of the company"; the Verge headline says it "sold its app". Decide asset sale ($0) vs acquisition (0.5×); both failures.
- **AltspaceVR:** seed $5.2M vs $5.4M implied; a venture-debt lender was in the seed (no split).
- **Bond Street:** outcome from one write-up of WSJ/deBanked reports; find a second source.
- **GawkBox:** shutdown sourced only to a Failory founder interview; entry $685K Form D only.
- **Halo Neuroscience:** the entry Form D ticks **only "Debt"**; TechCrunch reports a $1.5M round led by a VC firm. Tianyun dropped Chute and MegaBots for this pattern (debt-only seed filing, no source saying "convertible"). **Look for any source saying the 2013 money was convertible notes or equity.** If none, the record needs Tianyun's decision (drop, or move the entry to the 2016 Series A, $9.16M).
- **Lexumo:** outcome from one look-back article ("late 2017").

## Verification (fresh agents, 2026-12-06)
- **2 verifiers, 22 records:** after Tianyun's decisions, **19 verified, 3 dropped** (Halo, Sano, Electric Objects). All 19 are failures; 6 have entry rounds of $5M or more.
- **Corrections (logged in `logs/errors.md`):** c0202 Bitium entry 2013-03 → **2013-04** (The Next Web, within 6 months of the Form D); c0228 Electric Objects dropped (only the app was sold, and TechCrunch names investors who were in before the seed, amount unknown: rule (c)).
- **Second sources added:** Tentrr (Delaware bankruptcy docket, newsletter), D2iQ (TechCrunch layoffs archive, SoftIron), Bond Street (deBanked), GawkBox (company's own shutdown post). Lexumo's suggested second source (a CB Insights blog) is not an allowed source, so it was not added.
- **Weak spots resolved:** FiftyThree is an asset sale ($0); Infer, Common Living and Pillow were acquisitions of the company itself; Pillow's possible earlier money is at most about $350K (under $500K); Luma Home keeps the $2.5M seed (TechCrunch's later correction).

## Decisions for Tianyun (decided 2026-12-06)
1. ~~Halo Neuroscience~~ **Drop** (debt-only Form D seed, same as Chute and MegaBots).
2. ~~Sano Intelligence~~ **Drop** (two non-allowed sites list a $3.75M round in July 2012 that no allowed source rules out; it would change the entry year).
3. ~~Bitium~~ **Keep** (CB Insights' Aug 2012 note of unknown size matches the accelerator note's timing; no allowed source mentions an earlier round).
4. ~~Fasten, Notion~~ **Keep as coded** (Fasten keeps the estimate-rule post-money; Notion's June 2016 money stays its own round).

## Skipped (so later batches don't re-check)
- Entry round not in the lane's year: Paxata, NatureBox, Maxta, Exablox, Biba, LinkSmart, SwiftStack, Quad Learning, Crushpath, Viableware, Chirpify, Honest Buildings, Mustbin, MediaSpike, BackOps, Zoomdata, Shopular, Quri, Linkwell, Glowforge, Cazena, ClearSky Data, Blispay, Vicis, Orbital Insight, Essential, HQ Trivia, ScaleFactor, Spinn, Plethora, Jukely, Kurbo, Placemeter, Lenda, Clef, Kinnek, Amino, Hullabalu, Shippable, Nom (2015 Form D; could suit a 2015 lane), TradeIt, Thread Genius, Bowery Farming, Pilotworks, Bee Cave Games
- Earlier round of unknown size: Smart Vision Labs, Ozy, Cymmetria, Prynt, Tamara Mellon, aioTV, Alkanza, Altheos, Back9Network, GEOcommand, Alice, Flipagram, Level Money, Upworthy, DriveScale, IfOnly
- Outcome not sourced: Twice, Jelly, Datera, Coho Data, Orchestrate, Boss Fight, Kahuna, Gone, TinyRx, Sundar, Nucleus, Ellevest, Baobab, Boon + Gable, Airbanq, Augmate, BeautyKind, Deep Fiber, Sea Street, Canndescent, ControlRad, Accelerated Vision, Aqueduct Critical Care, Arcanum Alloys, Ampersand Health, Apervita
- Rounds or dates not sourced: Hometeam, Ozlo, Relcy, Penrose, Paysa, Mobcrush, Synapse, REX, Oak Labs, Even, Zeus Living, Sun Basket, ScaleFactor, Orchard Platform, Kifi, Iodine, Design Inc., Ansaro, Stratos, Tsu, Descartes Labs
- Possibly a good exit: Swell, June, Keybase, Spoon University, Mapsense, Azuqua, WearLIVELY, .CLUB, Arimo
- Other: GoldenKey/SoloPro (debt-only entry Form D; IP sold), Revolar duplicate screen, Pilotly (still operating), Barnacle (operating), Plenty (emerged from Chapter 11), Brigade (founder the only investor), Timeful, Nitrous.io (not clearly US), Utrip, Plastc, Atheer, Lyndra Therapeutics (too messy), CommonBond (equity mixed with lending capital), Health IQ, Canary, Ossic, Vium (unclear), AlphaDraft, Lumity, Keen Home, SimplyInsured (not in lane), Defy Media, Growstone, ReliantHeart, Pop Gourmet (not startups / too old), and the PitchBook names with no usable trace (listed in claims.txt)
