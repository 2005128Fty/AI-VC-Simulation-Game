# Check-in 1: Project stats (as of 2026-10-27)

Sources: `logs/worklog.md`, `logs/errors.md`, `logs/spotcheck.csv`, `PROGRESS.md`, `docs/rules.md` changelog, git history, and (for token counts) the local Claude Code transcripts. No new research. Times are US Eastern (git timestamps).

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

These counts are exact: they come from the local Claude Code transcripts (`~/.claude/projects/`). There are 2 conversations: the earlier one (Oct 26 20:18 to Oct 27 21:01 ET, filed under the old Desktop path) and this one. Each API call records its tokens in 4 parts:
- **input:** new prompt text
- **cache write:** context saved for reuse
- **cache read:** the conversation re-read from cache on every call; billed at about 1/10 of the input price
- **output:** what the model wrote

| Work | Agents | API calls | New tokens (input + cache write) | Output | Cache reads | **Total processed** | Share |
|---|---|---|---|---|---|---|---|
| Research | 24 | 2,138 | 5.13M | 1.70M | 312M | **319M** | 60% |
| Verification | 18 | 813 | 2.30M | 0.59M | 80M | **83M** | 16% |
| Other work (the 2 main sessions: rules, scripts, coordination, merging, logs) | — | 369 | 1.74M | 0.48M | 126M | **128M** | 24% |
| **Total** | **42** | **3,320** | **9.16M** | **2.76M** | **519M** | **531M** | |

- **Two ways to count:**
  - **New tokens plus output: about 11.9M.** This is the closest to "work done".
  - **Total processed: about 531M.** About 98% of this is cache reads, which happen because every call re-reads the whole conversation so far.
- **Checking the earlier estimates:** the "agent tokens" in the worklog (~5.3M research, ~2.2M verification) were the app's per-agent figures. They match the "new tokens" column (5.13M and 2.30M), so the earlier estimates hold up.
- **Split by conversation:**
  - Earlier conversation: 33 agents, 442M processed.
  - This conversation: 9 agents, 89M processed (through the check-in summary).
- **Work not in the worklog:**
  - 1 research agent from the v1.9 session (0.40M new tokens, 13.4M processed). It doesn't appear in the worklog, so its output was probably not used.
  - 1 verification of the held records from the v1.9 session. It was repeated in this session.
- **Per record (new tokens):**
  - Research: about 51K per kept company (5.13M ÷ 100).
  - Verification: about 18K per record checked (2.30M ÷ ~125).
- **5-hour usage windows:** 4.
  1. Oct 26 20:18 to Oct 27 01:10 ET: reached 94%.
  2. Oct 27 01:10 to 06:10 ET: reached about 80% by 03:57.
  3. Oct 27 evening, about 17:40 to 22:40 ET (rules v1.9, the held records, and batch 06): % not logged.
  4. From 22:40 ET (this summary): 3% at the time of writing.
  - Windows 1, 2 and 4 come from the worklog and the app's reset times. Window 3's start time is inferred from the next reset (Oct 28, 03:40 ET).

## 3. Models

- **Main session** (rules, scripts, merging, coordination): default model (Claude Opus 5.5).
- **Research agents:**
  - Default model for the pilot (batch 01) and batch 02.
  - **Sonnet** for batches 03–05, to save usage.
  - Default model again for batch 06 (Tianyun's v1.9 decision).
- **Verifiers:** always a fresh agent on the default model that didn't do the research.
- **Research tokens by model (transcripts):** default model 13 agents, 2.82M new tokens; Sonnet 11 agents, 2.30M new tokens.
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
