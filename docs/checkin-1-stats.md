# Check-in 1: Project stats (as of 2026-10-27)

Sources: `logs/worklog.md`, `logs/errors.md`, `logs/spotcheck.csv`, `PROGRESS.md`, `docs/rules.md` changelog, and git history. No new research. Times are US Eastern (git timestamps).

## 1. Timeline

- **Oct 26, 20:24:** repo, `PROGRESS.md`, and rules draft v0.1
- **Oct 26, 20:46:** rules v1.0 approved by Tianyun (after v0.2 and v0.3)
- **Oct 26, 22:31:** data schema, `validate.js`, and pilot batch of 20 researched
- **Oct 26, 23:58:** pilot verified and merged: 19/19 (Everpix dropped)
- **Oct 27, 01:21:** batch 02 verified: 32 companies
- **Oct 27, 02:19:** batch 03 verified: 46 companies
- **Oct 27, 03:57:** batches 04–05 verified: 70 companies
- **Oct 27, 18:17:** rules v1.9 (decisions 5–14): 73 companies
- **Oct 27, 22:21:** **100 verified companies** (20 per entry year, mix rule met in every year)
- About 26 hours from first commit to 100 verified. Not started: benchmarks, engine, pitch cards.

## 2. Usage

All agent figures come from the worklog. ~ means an estimate.

| Work | Agent tokens | Records | Basis |
|---|---|---|---|
| Research | **~5.3M** | 100 kept, ~120 researched | Pilot 630K; batch 02 1.02M; batch 03–04A 1.17M; batch 04B–05C ~1.5M (6 runs of "216K–297K" each, midpoint used); batch 06 1.0M |
| Verification | **~2.2M** | ~125 checks | Pilot 315K; batch 02 265K; batch 03 348K; batches 04–05 ~640K (5 runs of "114K–142K" each, midpoint used); this session 646K |
| Other work (main sessions: rules, scripts, coordination, logs) | **not measured** | — | The main session's own tokens can't be separated out. At the end, this session's context held ~190K tokens, but that isn't the same as tokens billed. |
| **Total agent tokens** | **~7.5M** | | Excludes main sessions and the v1.7 lock-up re-check agent (not logged) |

- **Per record:** about 47–73K for research (it was cheapest when strong performers were allowed), and about 20–25K for verification.
- **5-hour usage windows:** about 4 (estimate).
  1. Oct 26 evening: reached 94%.
  2. Oct 27, 01:10–03:57: reached about 80%.
  3. Oct 27 evening (rules v1.9 plus this session's held records and batch 06): % not logged.
  4. The current window, used by this summary: 3%.

## 3. Models

- **Main session** (rules, scripts, merging, coordination): default model (Claude Opus 5.5).
- **Research agents:**
  - Default model for the pilot (batch 01) and batch 02.
  - **Sonnet** for batches 03–05, to save usage.
  - Default model again for batch 06 (Tianyun's v1.9 decision).
- **Verifiers:** always a fresh agent on the default model that didn't do the research.
- **Sonnet vs. default model**, counting research errors caught by the verifiers:
  - **Sonnet:** 11 of 52 records needed corrections (**~21%**), at ~50–61K tokens per record. Most were dates and missed later rounds.
  - **Default model:** 2 of 35 records (batch 02: 1/14; batch 06: 1/21), about **6%**, at 47K (batch 06) to 73K (batch 02) tokens per record.
  - **Takeaway:** Sonnet saved little or no cost per kept record and made about 3–4× more errors. The verifiers caught every error before merging, but each one costs a fix cycle.

## 4. Errors

- **Caught by verifiers:** 17 entries in `errors.md`.
  - **Wrong date:** 7. uBiome, Everpix (dropped), Blue Apron, Hyperloop One (no change needed), Auth0, Maple, Plastiq.
  - **Bad source:** 5. Hukkster, FlightCar, Circa, PlanGrid, Pebble.
  - **Wrong outcome:** 4. Oculus and Jet (net of cash, not gross), Checkr (missed 2022 round), SpoonRocket (technology-only sale coded as an acquisition).
  - **Code bug (data update):** 1. Robinhood's decision 11 round was never applied.
  - **Invented number:** 0. **Hindsight leak:** 0 (no pitch cards yet).
- **Not caught by verifiers:**
  - 1 tooling bug: `sed` emptied `candidates.csv`, found by a grep.
  - 4 records re-dated when rules v1.5 changed the date rule.
- **Count mismatch:** the worklog counts 11 Sonnet corrections, but `errors.md` has 9 rows for batches 03–05. A few corrections were recorded only in the review sheets.
- **Tianyun's spot checks:** 2, and both found a real issue.
  1. **Shyp:** the seed post-money estimate was ~1.7× too high. Fixed with Forge Global's $6.04M, and Forge became an allowed source (v1.6).
  2. **Lemonade:** the lock-up date was wrong. This led to rules v1.7 (actual lock-up dates) and 4 IPO records being re-done. It's noted in `PROGRESS.md` and the rules, not in `spotcheck.csv`.
  - Only Shyp is logged in `spotcheck.csv`.

## 5. Five specific problems and fixes

1. **Agents ran out of shared web searches** (batch 02: 14 records instead of 20).
   - Fix: at most 2 research agents at once.
   - The briefs now send agents to EDGAR full-text search and the free TechCrunch WordPress API instead of web search.
2. **Acquisition prices "net of cash acquired"** (Oculus $1,853M, Jet $2.4B).
   - Fix: the rule now says to use gross consideration, excluding retention: Oculus became $1,873M and Jet ~$2.5B.
   - Both briefs were updated.
3. **Lock-up dates assumed at 180 days** (found in Tianyun's Lemonade check).
   - Fix: rules v1.7 uses the actual date from the 424B4 (the last release if stepped).
   - 4 IPO records were re-done. Blue Apron now uses the actual Feb 20, 2018 close ($3.39).
4. **`sed -i` emptied `data/candidates.csv`,** and it was committed as 0 bytes, twice.
   - Fix: rebuilt from session output. Edits now use the Edit/Write tools, and empty files are checked before each commit.
5. **A rule decision recorded as applied but not in the data** (Robinhood's 2021 notes round, decision 11).
   - Fix: the fresh verifier caught it, and the round was added from the 424B4.
   - Lesson: re-codes after a rule change need their own verification pass. That's why the 6 held records were verified again after v1.9.

## 6. Rule changes

- **13 versions:** 3 drafts (v0.1–v0.3) and 10 approved versions (v1.0–v1.9).
- **15 numbered data decisions** from Tianyun, plus 2 pseudocode questions answered in v1.1.
- **Three most important:**
  1. **v1.2: target 100 companies instead of 300** (300 became a stretch goal). Based on the pilot's cost (~47K tokens per verified company), 300 would have needed several more usage windows.
  2. **v1.5: angel rounds, notes, and SAFEs count as entry rounds, and rounds are dated by first press report.** This moved several companies between year pools (Blue Apron to 2012, uBiome to Jan 2014) and dropped Everpix (2011 money).
  3. **v1.8: an undisclosed acquisition price = 0.5× total funding** (it was 1.0×). Big exits are usually announced, so an undisclosed price counts as a failure. This protects the mix rule against survivorship bias.
