# PROGRESS.md — Power Law

Status key: `[x]` done · `[~]` in progress / waiting on Tianyun · `[ ]` not started
Tianyun-only tasks are marked **(Tianyun)**. Claude does not do these.

## Week 1 — Rules, repo, pilot batch
- [x] Set up git repo and folder structure
- [x] Create PROGRESS.md
- [x] Draft `docs/rules.md` (v0.1 → v0.3)
- [x] **(Tianyun)** Approve `docs/rules.md`: v1.0 approved 2026-10-26
- [x] Update CLAUDE.md sections 3 and 6 to match rules v1.0
- [x] Rules v1.1: Tianyun answered the 2 pseudocode questions; CLAUDE.md section 6 updated
- [x] Define the data schema (`docs/schema.md`) and write `scripts/validate.js`
- [~] Build `data/candidates.csv` (pilot 20 plus backups so far; long list still to do)
- [x] Pilot batch: research 20 companies → `data/raw/batch-01.json`
- [x] Run `validate.js` on the pilot batch and fix errors (0 errors)
- [x] Rules v1.2: news citing PitchBook or Crunchbase are normal sources; target changed to 100 companies
- [x] Rules v1.3: Tianyun's batch 01 decisions applied to the data (Snap entry, SEC acquisition prices, post_money_basis, no estimated down rounds, first trading day on or after lock-up)
- [x] Quip price: $412M (Salesforce 10-K)
- [x] Rules v1.4: accelerator deals aren't entry rounds; total funding = money received; narrower verification scope (CLAUDE.md section 7)
- [x] Balance 2015 (and keep 2012 balanced) with failures in later batches (mix rule ok in every year at 100)
- [x] Verification of the pilot batch (2 fresh subagents)
- [x] Rules v1.5: angel rounds, notes, and SAFEs count as entry rounds; press announcement dates. Batch 01 is now 19 records, all verified (Everpix dropped, Blue Apron → 2012, uBiome entry = Jan 2014 note seed)
- [x] Replace Everpix with a 2012 failure in a later batch (2012 now has 11 failures out of 20)
- [x] Batch 02 research brief: use rules v1.6 (angel and note rounds count, press dates, check Forge Global for post-money values before the estimate rule) and the SEC email rule; check whether Yik Yak's Atlanta Ventures money was ≥ $500K
- [x] Tianyun's spot check: Shyp (seed post-money corrected from Forge Global; logged in logs/spotcheck.csv)
- [x] Rules v1.7: actual lock-up dates (Tianyun's Lemonade spot check); 4 IPO records re-done and verified; Blue Apron uses the actual $3.39 Feb 20, 2018 close
- [ ] Casper: look for the actual Aug 4, 2020 close (archive.org was offline on 2026-10-26); if found, it replaces the nearest-date $9.23
- [ ] **(Tianyun)** Fully review the pilot batch of 20 (no more research until this is done)
- [ ] **(Tianyun)** Research 5 companies by hand and time it (baseline; Claude doesn't help)

## Weeks 2–4 — Research at scale
- [x] Write `scripts/merge.js`
- [x] Write `scripts/export.js` (builds `game/data.js`, verified records only, base64-encoded as a spoiler guard; placeholder cards from generic fields) (2026-11-22)
- [x] Research batches 02–06 (target 100 total, about 20 per entry year 2012–2016)
  - [x] Research brief v2 (`logs/research-brief.md`) with all rules through v1.7, plus merge.js
  - [x] **Batch 02:** 14 researched; 13 verified and merged (1 correction: Hukkster). ROSS (c0033) waits on Tianyun (US HQ at entry). 6 slots short; they'll be filled in later batches.
  - [x] **Batch 03:** 17 researched (Sonnet research agents); 14 verified and merged. Held: FlightCar (decision 1), 6 River Systems (decision 8), Root (decision 9).
  - [x] **Batch 04:** resumed after the overnight pause and finished (see the next lines).
  - [x] Rules v1.8 (decisions 1–4): undisclosed price at 0.5× funding, the SEC date when the press is more than 6 months later, derived amounts allowed. New direction: include strong performers; collect `pitch_facts`. Applied: Couple, Skurt, FlightCar (merged), Imzy (→ 2015). **47 verified.**
  - [x] Batches 04 and 05 (parts A–C) researched and verified. **70 verified companies** (2012: 16, 2013: 13, 2014: 14, 2015: 14, 2016: 13); the mix rule is ok in every year.
  - [x] Rules v1.9 (decisions 5–14) applied: **73 verified**; ROSS dropped (not US at entry); Sixa skipped; Cerebras allowed (`latest_close`).
  - [x] **Session 2026-10-27 (evening, after the move to ~/Project/AI VC GAME):** `git fsck` clean; Node was missing, so a portable Node v24 LTS runs from the session scratchpad (briefs updated to v3 with the new path and the v1.9 rules).
    - [x] Held records verified: Root, Phhhoto, Doorman, Pebble (2015–16 raise added as a round under decision 10), Coursera merged. Robinhood's 2021 notes round added (the decision 11 re-code had never been applied).
    - [x] Batch 06: 21 researched (default model, at most 2 research agents at once), all 21 verified and merged (1 correction: SpoonRocket → shutdown).
    - [x] **Decision 15 (Tianyun, 2026-10-27): Robinhood (c0074)** keeps the Dec 2013 $3M seed as its entry round (the earlier Google Ventures seed has no reported amount). Verified and merged.
    - **100 verified** (20 per entry year, 2012–2016); mix rule ok in every year.
  - [x] Batch 05+: fill remaining gaps per year
  - Current verified totals per year: see `node scripts/validate.js data/companies.json`
- [x] Verification session for each batch
- [x] Check the mix rule after every batch (≥ 50% per year shut down or exited below total funding)
- [x] 100 verified companies (2026-10-27; 20 per entry year)
- [ ] Collect 2012-vintage US VC benchmarks → `data/benchmarks.json` (every number sourced)
- [ ] **(Tianyun)** Check the benchmark numbers against their sources
- [ ] **(Tianyun)** Weekly spot check of 10–15% of records → `logs/spotcheck.csv`

## Weeks 3–4 — Engine and first playable version
- [x] `game/engine.js`: pure functions, seeded RNG; follow-ons, lock-up timing, TVPI/DPI/IRR/net TVPI, quartile lookup, random-fund benchmark, and an exact hindsight fund (2026-11-22)
- [x] `tests/engine.test.js`: all CLAUDE.md section 6 tests plus real-data checks (25 tests pass; run `node --test tests/`)
- [ ] **Decision 16 (Tianyun): game balance.** On the real data, a diversified player almost always lands far above real VC returns (median gross TVPI 4.6x–18.2x depending on style; 96–100% of active funds reach ≥ 3x net). 21 of 100 companies return ≥ 50x on an entry check. Options and simulated effects: `docs/decision-16-balance.md` Follow-up (realistic constraints) done 2026-11-22: only the deal cap matters; the reserve and LPAC rule don't change balance; new problem found: "back the biggest rounds" wins without skill (4.8–5.2x median). **16a decided 2026-11-22: at most 5 new companies a year** (rules v2.0; engine, hindsight, tests and UI updated). The cap alone still leaves a random player at 7.2x median net; the rest of decision 16 (big-winner cap, round-size signal) is still open.
- [x] Playable version (2026-11-22): `game/index.html` + `ui.js` + `style.css`, current rules v1.9 (no decision-16 changes yet). Open `game/index.html` directly.
- [ ] **(Tianyun)** Playtest the first playable version
- [ ] **(Tianyun)** Playtest

## Weeks 4–5 — Pitch cards
- [x] Write the first 10 pitch cards (2026-11-22): 5 failures, 5 successes, all five years; researched by two agents, rewritten after the first leak test; review sheet `data/raw/pitch-cards-01-review.md`, style guide `docs/pitch-card-style.md`
- [x] **(Tianyun)** Approve the card style (2026-11-22: "do pitch card for every company")
- [x] Write the remaining cards (2026-11-22): 74 of 90 in the game; **16 held** (product only described after the round, or the record's date looks wrong). Review sheet `data/raw/pitch-cards-02-review.md`
- [x] Leak test for every card (fresh agents) and rewrite the cards that fail: 2 rounds. Still identified by the AI tester: 47 high / 23 medium of the 74. **Decision for Tianyun:** round sizes as bands, swap famous companies, or accept (see `docs/pitch-card-style.md`)
- [x] **Data fixes (Tianyun's decision 2026-11-22: check with sources and fix).** Researched, then verified by a fresh agent that opened the sources itself:
  - **c0005 Blue Apron:** seed stays the entry round (same legal entity: incorporated Dec 5, 2011 as Petridish Media, renamed Aug 29, 2012, per the 2017 424B4 https://www.sec.gov/Archives/edgar/data/1701114/000104746917004316/a2232581z424b4.htm). The seed was raised for a crowdfunding site for scientists; the rules count it anyway. Date 2012-01 (estimated) → **2012-09**, the first press report (https://techcrunch.com/2012/09/18/blue-apron-delivers-all-the-ingredients-you-need-to-cook-fresh-meals-every-week/). Amount $900K → **$800K** (that article, and The Next Web quoting the CEO: https://thenextweb.com/news/food-subscription-service-blue-apron-raises-3m-to-expand-us-service-as-it-delivers-6k-mealsweek; only TechCrunch Feb 2013 says $900K). Post-money $4.5M → **$4.0M** (estimate rule). Open side note: the CEO said the $3M Series A "includes the $800,000", so the record may slightly overstate Series A dilution.
  - **c0017 Cheddar:** 2016-01 → **2016-02**. Form D first sale 2016-02-04 (https://www.sec.gov/Archives/edgar/data/1667357/000166735716000001/primary_doc.xml); first press report Business Insider, Feb 19, 2016 (also https://newrepublic.com/article/130229/comes-cheddar-a-cnbc-millennials-proof-run-names-startups).
  - **c0051 Tally:** 2016-05 → **2015-06**, moving it to the **2015 pool** (2015: 21 companies, 2016: 19; mix rule ok). Mashable (May 29, 2016) says the $2M came "in June 2015"; Wikipedia cites it (https://en.wikipedia.org/wiki/Tally_Technologies). No Form D. Decision 14 applies (no contemporary press). The May 2016 Series A is now a 2016 follow-on.
  - **c0098 SpoonRocket:** date stays 2013-01 (estimated, year only: no Form D, and no allowed source gives the month). Amount $2.5M now sourced directly, no longer estimated (https://techcrunch.com/2014/04/09/spoonrocket-10m/).
  - **c0027 Compass:** no change. Form D first sale 2012-11-28 and first press report The Verge, Nov 27, 2012 confirm 2012-11. No openable source gives a seed valuation; the $40M estimate stays. (A Bloomberg article that implies about $30M is paywalled.)
  - Validation: 0 errors, mix rule ok. Tests: 32 pass (the "20 per year" test now checks about 20, and a total of 100). Balance rerun: effect is small (current rules, random player median net 7.2x → 7.0x; C3 1.7x → 1.7x). Full output `logs/balance-sim-output.txt`.
- [x] **Held cards (Tianyun's decision 1):** all 16 written as the pitch investors heard at the round (`pitch_time: true`), marked in `data/raw/pitch-cards-03-review.md`. Blue Apron pitches the science-crowdfunding idea its seed was raised for.
- [x] **Short flip cards (Tianyun's decisions 4–5, format approved 2026-11-22):** all 100 cards cut to a hook plus 2–3 lines (40–60 words); `validate.js` enforces it; the game shows flip cards (front: round size, hook, check sizes; back: full pitch); CLAUDE.md section 4 updated. Recognizable cards kept (decision 3).
- [x] Add the name check for pitch card fields to `validate.js` (already there; export test also checks names, cities, investors and URLs)

## Weeks 5–7 — v1 features
- [x] Follow-on offers (full / half / skip) (in the playable version)
- [x] IPO lock-ups and cash flow timing (engine; cash-flow chart on the reveal)
- [x] TVPI, DPI, IRR, net TVPI
- [ ] Historical benchmark quartile (code ready; needs `data/benchmarks.json` with sourced 2012 cutoffs)
- [x] Power-law chart and stats
- [x] Random-fund benchmark (1,000 funds)
- [x] Hindsight fund
- [x] Reveal screen (real names, outcomes, real investors, estimate flags, sources, missed deals)
- [ ] **(Tianyun)** Playtest

## Weeks 8–9 — Playtest, check, deploy
- [ ] Playtests with at least 2 players and fixes
- [ ] Spreadsheet math check (separate session, built from `docs/rules.md`) → `checks/math-check.xlsx`
- [x] Deploy to GitHub Pages (2026-12-09): repo https://github.com/2005128Fty/AI-VC-Simulation-Game (public), live at https://2005128fty.github.io/AI-VC-Simulation-Game/ (root page opens `game/`). Commit emails replaced with the GitHub no-reply address before the first push.
- [x] **UI redesign (2026-11-30):** new look (type, colors, a colored band per year), year screen with steps (follow-ons, new deals, end year), market briefing screen for 2012–2016, "See pitch" on every follow-on offer and portfolio company (the original pitch plus your position and the rounds since), compact stats on phones. Artifact republished (version 6).
- [x] QR code: in-game Share button (QR + link, optional seed) and printable poster `game/qr.html` with SVG/PNG download (2026-11-22)

## Week 10+ — 200 more failures (Tianyun approved 2026-12-01, rules v2.1)
Goal: a good player (beats 75% of random funds) lands near 2–3x net. Simulation (400 games per size, current rules): 300 companies → good player 3.2x, median random fund 1.5x; 400 → 2.7x / 1.2x. Added failures need entry rounds about as large as the winners' (about 40% at $5M or more); with small-round failures, "back the biggest rounds" still earns 5.8x at 300.
- [ ] Batch 07 (20 failures, 4 per entry year) researched and verified 2026-12-05: 19 verified, 1 mismatch (Raden); 9 of 20 entry rounds ≥ $5M; one correction (Zinc, acquirer SEC price). `data/raw/batch-07.json`, review sheet `data/raw/batch-07-review.md` with 6 decisions. Decision 1 done 2026-12-05 (asset-only sale with no price = $0 shutdown, rules v2.2; Jaunt, FlightCar, Ouya, Maple, Zesty recoded; game re-exported). Decision 2 done 2026-12-05 (press vs SEC amount: use SEC, rules v2.3; Rubica, Homepolish, Goldfinch updated). Decisions 3–6 done 2026-12-05 (Bak USA keeps the $20M estimate; Raden dropped, replacement in research; Leap stays in 2015; Clinkle keeps two rounds). Decision 7 done 2026-12-06 (MegaBots, the Raden replacement, dropped as possible plain debt; batch 07 now 19 records, 2016 slot refilled later). Merged into the game 2026-12-09. Open question: audit the first 100 for press-vs-SEC differences (e.g. Hello's 2015 round: $40M press vs $21.1M Form D).
Order (Tianyun, 2026-12-05): research and verify all 200 first, then pitch cards for all of them, then import into the game and test the difficulty with many simulated games.
- [x] **Research stopped at 266 companies (Tianyun, 2026-12-09: "keep the existing companies … do no research more companies").** 166 verified failures in batches 07–20; pools 2012: 60, 2013: 52, 2014: 52, 2015: 51, 2016: 51; mix rule met in every year.
- [ ] Batches 08–10 (wave 1: 41 failures, 10 lanes; 17 of 41 entry rounds ≥ $5M) researched 2026-12-06; verified 2026-12-06: 40 verified, 1 dropped (Chute); 3 corrections (42Floors and Floored dates, Origami Logic missed round). Tianyun's decisions recorded in the review sheet. Merged into the game 2026-12-09. `data/raw/batch-08.json`, `batch-09.json`, `batch-10.json`, review sheet `data/raw/batch-08-10-review.md`. Web-search limits left 19 ids empty (refill in wave 2).
- [ ] Batches 11–12 (wave 2: 22 failures, 6 lanes; 7 of 22 entry rounds ≥ $5M) researched and verified 2026-12-06: 19 verified, 3 dropped (Halo, Sano, Electric Objects); 1 date correction (Bitium). Review sheet `data/raw/batch-11-12-review.md`. Merged into the game 2026-12-09. 15 ids empty (refill in wave 3).
- [ ] Batches 13–15 (wave 3: 41 failures, 10 outcome-first lanes; 13 of 41 entry rounds ≥ $5M) researched and verified 2026-12-07: 40 verified, 1 dropped (Natero); 6 corrections. Review sheet `data/raw/batch-13-15-review.md`. Merged into the game 2026-12-09.
- [ ] Batches 16–18 (wave 4: 35 failures, SEC full-text and sector-news lanes) researched and verified 2026-12-08: 33 verified (9 with entry rounds ≥ $5M), 2 dropped (Civil Maps, Phosphorus); 7 corrections. Review sheet `data/raw/batch-16-18-review.md`. Merged into the game 2026-12-09.
- [ ] Batches 19–20 (wave 5: 17 failures, funding-first and news lanes) researched and verified 2026-12-09: 15 verified (3 with entry rounds ≥ $5M), 2 dropped (Green Chef, New Matter); 2 corrections. Review sheet `data/raw/batch-19-20-review.md`. Merged into the game 2026-12-09.
- [x] Pitch cards + leak tests for all 166 failures (2026-12-09): 8 writers, leak test by 4 fresh agents (79 high-confidence correct guesses), 79 cards rewritten (32 rewritten, 47 kept as concept). Review sheet `data/raw/pitch-cards-04-review.md`. Re-test of the rewrites not done yet.
- [x] Import into the game, then simulate many games to check the difficulty (2026-12-09, `scripts/difficulty-sim.js`, output `logs/difficulty-sim-output.txt`): good player (beats 75% of random funds) **2.4x net**, median random fund 0.8x: on target. **Open issue for Tianyun:** "back the 5 biggest rounds with the biggest check" still earns a 6.0x median, because 42% of non-failures have $5M+ entry rounds vs 31% of failures.
- [x] PitchBook (2026-12-05): Tianyun shares names from her searches (screenshots; the export quota is 10 a day); names only, never cited. Saved in `data/pitchbook/` (not committed).

## Week 10 — Presentation
- [ ] **(Tianyun)** Prepare the presentation from the logs

## Stretch
- [x] 300 companies: no longer a stretch goal (Tianyun approved 2026-12-01; see Week 10+ below)
- [ ] Liquidation preferences
- [ ] Shared leaderboard
- [ ] China mode
- [x] Market briefing at the start of each year (2012–2016), written without hindsight (Tianyun asked for it 2026-11-30). `data/briefings.json`: per year a headline, 3 indicators (US venture investment, VC-backed IPOs, Nasdaq), 4 bullets; every line sourced, all sources published by March of that year; no game company named (`export.js` checks this and stops on a problem; test added). Sources show only in the 2026 reveal, because some source pages mention later events.
  - [x] **IPO counts (Tianyun's decision 2026-12-01: no blogs):** both now cite the original Thomson Reuters/NVCA Exit Poll releases, the same series as the other years: 2011 = 52 (Thomson Reuters release, Jan 4, 2012, archived copy: https://web.archive.org/web/20120316195531/http://thomsonreuters.com/content/press_room/financial/2012_01_04_venture_backed_IPO_momentum_Q4_not_enough_for_2011_recovery) and 2015 = 77 (NVCA release, Jan 7, 2016, archived copy: https://web.archive.org/web/20170302194452/http://nvca.org/pressreleases/seventy-seven-venture-backed-companies-went-public-in-2015/). The export now also accepts an indicator shown as "n/a" with no source.
  - [x] **Kickstarter line (2013 briefing):** kept (Tianyun, 2026-12-01). It gives only Kickstarter's overall 2012 totals and names no campaign.
