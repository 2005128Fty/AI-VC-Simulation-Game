# PROGRESS.md — Power Law

Status key: `[x]` done · `[~]` in progress / waiting on Tianyun · `[ ]` not started
Tianyun-only tasks are marked **(Tianyun)**. Claude does not do these.

## Week 1 — Rules, repo, pilot batch
- [x] Set up git repo and folder structure
- [x] Create PROGRESS.md
- [~] Draft `docs/rules.md`: v0.3 has all of Tianyun's answers and no open questions; waiting on her full review
- [ ] **(Tianyun)** Approve `docs/rules.md` (no game code until this is done)
- [ ] After approval: update CLAUDE.md section 3 (add a `value_basis` for IPOs whose lock-up hasn't ended) and section 6 (IPO cash flow timing, $80M floor in metrics, random funds copy the player's check sizes)
- [ ] Define the data schema (company, IPO outcome, benchmark records) and write `scripts/validate.js`
- [ ] Build `data/candidates.csv` (long list, 2012–2016 entry rounds, follows the mix rule)
- [ ] Pilot batch: research 20 companies → `data/raw/batch-01.json`
- [ ] Run `validate.js` on the pilot batch and fix errors
- [ ] Separate verification session for the pilot batch
- [ ] **(Tianyun)** Fully review the pilot batch of 20 (no more research until this is done)
- [ ] **(Tianyun)** Research 5 companies by hand and time it (baseline; Claude doesn't help)

## Weeks 2–4 — Research at scale
- [ ] Write `scripts/merge.js` and `scripts/export.js`
- [ ] Research batches 02+ (20 per batch, target 300, minimum 100)
- [ ] Verification session for each batch
- [ ] Check the mix rule after every batch (≥ 50% per year shut down or exited below total funding)
- [ ] 100 verified companies (target: end of week 3)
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
- [ ] Liquidation preferences
- [ ] Shared leaderboard
- [ ] China mode
