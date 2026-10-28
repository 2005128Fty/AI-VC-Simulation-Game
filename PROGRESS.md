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
- [ ] Balance 2015 (and keep 2012 balanced) with failures in later batches
- [x] Verification of the pilot batch (2 fresh subagents)
- [x] Rules v1.5: angel rounds, notes, and SAFEs count as entry rounds; press announcement dates. Batch 01 is now 19 records, all verified (Everpix dropped, Blue Apron → 2012, uBiome entry = Jan 2014 note seed)
- [ ] Replace Everpix with a 2012 failure in a later batch (2012 has 0 failures out of 2 right now)
- [ ] Batch 02 research brief: use rules v1.6 (angel and note rounds count, press dates, check Forge Global for post-money values before the estimate rule) and the SEC email rule; check whether Yik Yak's Atlanta Ventures money was ≥ $500K
- [x] Tianyun's spot check: Shyp (seed post-money corrected from Forge Global; logged in logs/spotcheck.csv)
- [x] Rules v1.7: actual lock-up dates (Tianyun's Lemonade spot check); 4 IPO records re-done and verified; Blue Apron uses the actual $3.39 Feb 20, 2018 close
- [ ] Casper: look for the actual Aug 4, 2020 close (archive.org was offline on 2026-10-26); if found, it replaces the nearest-date $9.23
- [ ] **(Tianyun)** Fully review the pilot batch of 20 (no more research until this is done)
- [ ] **(Tianyun)** Research 5 companies by hand and time it (baseline; Claude doesn't help)

## Weeks 2–4 — Research at scale
- [ ] Write `scripts/merge.js` and `scripts/export.js`
- [ ] Research batches 02–05 (20 per batch; target 100 total, about 20 per entry year 2012–2016)
  - [x] Research brief v2 (`logs/research-brief.md`) with all rules through v1.7, plus merge.js
  - [x] **Batch 02:** 14 researched; 13 verified and merged (1 correction: Hukkster). ROSS (c0033) waits on Tianyun (US HQ at entry). 6 slots short; they'll be filled in later batches.
  - [x] **Batch 03:** 17 researched (Sonnet research agents); 14 verified and merged. Held: FlightCar (decision 1), 6 River Systems (decision 8), Root (decision 9).
  - [x] **Batch 04:** resumed after the overnight pause and finished (see the next lines).
  - [x] Rules v1.8 (decisions 1–4): undisclosed price at 0.5× funding, the SEC date when the press is more than 6 months later, derived amounts allowed. New direction: include strong performers; collect `pitch_facts`. Applied: Couple, Skurt, FlightCar (merged), Imzy (→ 2015). **47 verified.**
  - [x] Batches 04 and 05 (parts A–C) researched and verified. **70 verified companies** (2012: 16, 2013: 13, 2014: 14, 2015: 14, 2016: 13); the mix rule is ok in every year.
  - [x] Rules v1.9 (decisions 5–14) applied: **73 verified**; ROSS dropped (not US at entry); Sixa skipped; Cerebras allowed (`latest_close`).
  - [~] **Session 2026-10-27 (evening, after the move to ~/Project/AI VC GAME):** `git fsck` clean; Node was missing, so a portable Node v24 LTS runs from the session scratchpad (briefs updated to v3 with the new path and the v1.9 rules).
    - [x] Held records verified: Root, Phhhoto, Doorman, Pebble (2015–16 raise added as a round under decision 10), Coursera merged. Robinhood's 2021 notes round added (the decision 11 re-code had never been applied).
    - [x] Batch 06: 21 researched (default model, at most 2 research agents at once), all 21 verified and merged (1 correction: SpoonRocket → shutdown).
    - **99 verified** (2012: 20, 2013: 19, 2014: 20, 2015: 20, 2016: 20); mix rule ok in every year.
    - [ ] **Decision 15 (Tianyun): Robinhood (c0074).** TechCrunch (2013-04-18) reports an earlier Google Ventures-led seed with no amount. Keep the Dec 2013 $3M seed as the entry round? If yes, it's verified and becomes record 100 (2013 → 20). See `data/raw/batch-06-review.md`.
  - [ ] Batch 05+: fill remaining gaps per year
  - Current verified totals per year: see `node scripts/validate.js data/companies.json`
- [ ] Verification session for each batch
- [ ] Check the mix rule after every batch (≥ 50% per year shut down or exited below total funding), and balance 2012 and 2015 in later batches if Tianyun chooses that
- [~] 100 verified companies (target: end of week 3): 99 verified; the 100th (Robinhood) waits on decision 15
- [ ] Collect 2012-vintage US VC benchmarks → `data/benchmarks.json` (every number sourced)
- [ ] **(Tianyun)** Check the benchmark numbers against their sources
- [ ] **(Tianyun)** Weekly spot check of 10–15% of records → `logs/spotcheck.csv`

## Weeks 3–4 — Engine and first playable version
- [ ] `game/engine.js`: pure functions, seeded RNG
- [ ] `tests/engine.test.js`: pro rata, skip dilution, IRR, IPO lock-up year, net TVPI, cash never negative, estimate flags
- [ ] Simplest playable version: 100 companies, invest and reveal
- [ ] **(Tianyun)** Playtest

## Weeks 4–5 — Pitch cards
- [ ] Write the first 10 pitch cards
- [ ] **(Tianyun)** Approve the card style (no more cards until this is done)
- [ ] Write the remaining cards
- [ ] Leak test for every card (separate session) and rewrite the cards that fail
- [ ] Add the name check for pitch card fields to `validate.js`

## Weeks 5–7 — v1 features
- [ ] Follow-on offers (full / half / skip)
- [ ] IPO lock-ups and cash flow timing
- [ ] TVPI, DPI, IRR, net TVPI
- [ ] Historical benchmark quartile
- [ ] Power-law chart and stats
- [ ] Random-fund benchmark (1,000 funds)
- [ ] Hindsight fund
- [ ] Reveal screen (real names, outcomes, real investors, estimate flags)
- [ ] **(Tianyun)** Playtest

## Weeks 8–9 — Playtest, check, deploy
- [ ] Playtests with at least 2 players and fixes
- [ ] Spreadsheet math check (separate session, built from `docs/rules.md`) → `checks/math-check.xlsx`
- [ ] Deploy to GitHub Pages

## Week 10 — Presentation
- [ ] **(Tianyun)** Prepare the presentation from the logs

## Stretch
- [ ] 300 companies (about 60 per entry year); decide after 100, using the pilot's cost numbers in logs/worklog.md
- [ ] Liquidation preferences
- [ ] Shared leaderboard
- [ ] China mode
- [ ] Market briefing at the start of each year (2012–2016): what investors were excited about at the time, written without hindsight (Tianyun's idea, 2026-10-27; not for now)
