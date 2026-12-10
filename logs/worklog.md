# Work Log

## 2026-10-26 — Week 1 setup: git, PROGRESS.md, rules draft
- **What I did:** Started a git repo (branch `main`) and created the folder structure from CLAUDE.md section 5 in the project root. Created `PROGRESS.md` from the section 8 milestones. Drafted `docs/rules.md` v0.1 from section 2 and the valuation rules in sections 3 and 11, with worked examples for ownership, pro rata, the lock-up year, IRR, and net TVPI. Listed 9 open questions where section 2 doesn't say what happens.
- **What went wrong:** Git had no author name or email set on this computer, so commits would have failed.
- **How it was fixed:** Set the author for this repo only (name "Tianyun", Northeastern email). Nothing was changed outside this repo.
- **Notes:** I didn't create `logs/spotcheck.csv`. Tianyun owns it. I didn't write any game code because the rules aren't approved yet.
- **Tianyun's time:** 

## 2026-10-26 — Rules v0.2 and CLAUDE.md sync
- **What I did:** Added Tianyun's answers to the 9 v0.1 questions to `docs/rules.md` (v0.2): $250K and $500K checks, the $80M scoring floor for TVPI, DPI, and net TVPI, a pace warning, follow-ons from 2013 to 2020, no recycling, random funds using the player's deal counts and check sizes, and the rule for IPOs whose lock-up hasn't ended. Updated CLAUDE.md sections 2 and 11 to match. Added worked examples for the $250K check and the $80M floor.
- **What went wrong:** Writing the answers into the rules raised 3 new questions: how to define "on track" for the pace warning, whether the floor applies to IRR, and what a random fund does when a check fits no company. CLAUDE.md sections 3 (`value_basis` values) and 6 (IPO cash flow timing, random benchmark pseudocode) are now out of date.
- **How it was fixed:** The 3 questions are marked [PROPOSED] in the rules for Tianyun to decide. I kept them out of CLAUDE.md. I didn't edit sections 3 and 6 because Tianyun asked only for sections 2 and 11. I'm asking her first.
- **Tianyun's time:** 

## 2026-10-26 — Rules v0.3
- **What I did:** Added Tianyun's answers to the 3 v0.2 questions to `docs/rules.md` (v0.3). The straight-line pace warning is replaced by an always-on "Invested so far: $X of $80M" tracker and a warning at the start of the 2016 turn if less than $40M has been invested. IRR doesn't use the $80M floor. The random-fund edge cases are confirmed. Updated CLAUDE.md sections 2 and 11 to match. Added a PROGRESS.md task to update CLAUDE.md sections 3 and 6 after the rules are approved, as Tianyun asked.
- **What went wrong:** Nothing. My proposed $16M-a-year pace line would have pushed players to spend money they should keep for follow-ons. Tianyun replaced it.
- **How it was fixed:** n/a
- **Tianyun's time:** 

## 2026-10-26 — Rules v1.0 approved; CLAUDE.md sections 3 and 6 synced
- **What I did:** Marked `docs/rules.md` v1.0, approved by Tianyun. Updated CLAUDE.md section 3: added the `latest_close` value basis (with `price_date`) and the estimation rule for IPOs whose lock-up hasn't ended when the data is collected. Rewrote the section 6 pseudocode for the approved rules: check sizes, next-year offers for same-year rounds, cash-limited follow-on options, the investment tracker and 2016 warning, no recycling, realized vs. unrealized values, the $80M floor (not for IRR), random funds copying the player's deal counts and check sizes, and the hindsight fund. Added tests for each new rule.
- **What went wrong:** Writing the pseudocode found 2 cases the approved rules don't cover. (1) A round offered the next year: does its cash flow go in the real round year or the year the player pays? This changes IRR. (2) An IPO before 2021 puts the IPO raise inside the follow-on window: is it offered as a follow-on or applied with $0?
- **How it was fixed:** Not fixed yet. Both are marked OPEN QUESTION in CLAUDE.md section 6 and asked of Tianyun. Answering them will need rules v1.1, so I didn't decide them myself.
- **Tianyun's time:** 

## 2026-10-26 — Rules v1.1; schema, validate.js, and pilot batch of 20
- **What I did:**
  - Added Tianyun's 2 answers to `docs/rules.md` (v1.1) and to CLAUDE.md section 6.
  - Wrote `docs/schema.md` and `scripts/validate.js`. It checks the schema, sources (no paid databases, Crunchbase only as a secondary source), the estimate formula, IPO lock-up dates and value math, outcome rules, US HQ, the 2012–2016 entry year, and pitch-card names. It also prints counts by year and the mix rule.
  - Installed Node.js v24.22.1 LTS in `~/.local/node`, with Tianyun's OK; the checksum was verified against nodejs.org.
  - Ran 4 research agents in parallel (5 companies each) and merged their results into `data/raw/batch-01.json` (20 records, all unverified).
  - Wrote `data/raw/batch-01-review.md` for Tianyun.
- **What went wrong:**
  1. Node wasn't installed, so validate.js couldn't run at first.
  2. **Privacy:** all 4 research agents put Tianyun's email in the User-Agent header of requests to sec.gov. That was about 18 requests in total: about 15 from one agent and 1 from each of the others. SEC EDGAR asks for a contact address in that header, and the agents took her address from the environment. My brief didn't forbid it.
  3. Six of my candidate entry years were wrong guesses (Homejoy, Blue Apron, Yik Yak, Shyp, Lily Robotics, and Bowery Farming, which was dropped). The research caught all of them.
  4. validate.js couldn't estimate the post-money for Hyperloop's "Pre-Series C" round, because the label had no dilution rule.
  5. The mix rule fails in 2012 and 2015 (1 failure out of 3 in each).
- **How it was fixed:**
  1. Installed Node locally, with no admin rights needed.
  2. Told all agents to stop as soon as I saw it, and they switched to a placeholder address. Future research briefs will forbid personal data in any header, URL, or form.
  3. Records use the researched years, and candidates.csv now shows them.
  4. validate.js now reads the series letter inside labels like "Pre-Series C" and "Series B-1". Tianyun is asked to review this choice.
  5. The mix rule is waiting on Tianyun's decision. I didn't research beyond 20.
- **Tianyun's time:** 

## 2026-10-26 — Rules v1.2 (sources, 100-company target); pilot cost numbers
- **What I did:**
  - Rules v1.2: news articles that cite PitchBook or Crunchbase are now normal sources. The target is now 100 companies (about 20 per entry year), and 300 is a stretch goal.
  - Updated CLAUDE.md sections 1, 2, 3, 8, and 11. Section 2 also had "about 60 per pool", so I updated it too.
  - Updated PROGRESS.md and schema.md.
  - validate.js now treats news.crunchbase.com as a normal news source.
  - Removed the "Tianyun should decide" PitchBook flags from the Away and Zume notes.
  - Saved the SEC User-Agent rule to Claude's memory: Tianyun's email is allowed for sec.gov only, within SEC rate limits.
- **What went wrong:** Nothing.
- **How it was fixed:** n/a
- **Pilot cost (batch 01, 20 companies)**, from the app's agent reports and file timestamps:
  - Research wall-clock time: about 17 minutes (4 agents in parallel, 22:12–22:30). The whole pilot task took about 30 minutes (schema, validate.js, research, merge, review sheet).
  - Agent time: 795 + 864 + 869 + 1026 seconds, about 59 agent-minutes in total, or about 3 per company.
  - Agent tokens: 139,311 + 147,023 + 156,107 + 187,682 = 630,123 tokens (about 31,500 per company). Tool calls: 379 (about 19 per company).
  - Not included: my own orchestration tokens, which can't be separated from the rest of this session, and the verification session, which hasn't run yet.
  - Plan usage: the 5-hour window was 30% used after this whole session (rules work plus the pilot), so the pilot's share can't be isolated.
  - Projection at the same rate: 80 more companies ≈ 2.5M agent tokens, about 4 agent-hours, about 70 minutes wall-clock with 4 parallel agents. 280 more (for 300) ≈ 8.8M tokens and about 14 agent-hours. Verification adds to both.
- **Tianyun's time:** 

## 2026-10-26 — Rules v1.3: batch 01 decisions applied
- **What I did:**
  - Rules v1.3 and CLAUDE.md sections 2, 3, and 11 now cover: next-round entry when no check fits; the acquirer's SEC filing price; range midpoints flagged as estimates; estimated post-money = max(amount ÷ dilution, previous post-money + amount) unless a source says down round; lock-up price on the first trading day on or after the lock-up end.
  - Schema and validate.js now check `post_money_basis`, the new estimate formula, the entry fallback, and the lock-up `price_date`.
  - Updated all 20 records:
    - Snap now enters at the 2013 Series A.
    - Lemonade's Series A estimate is $78.6M (was $61.8M), and Hyperloop's Dec 2017 round is $750M (was $333M).
    - New lock-up prices from Yahoo Finance daily data: Snap $14.49 on 2017-09-05 → $17.35B; Lemonade $113.36 on 2021-01-04 → $6.42B.
    - Acquisition basis `sec_filing` for Cruise (GM 10-Q, $581M, checked), Cheddar (Altice 8-K, $200M, checked and source added), Yik Yak (Square proxy), Anchor (Spotify 20-F), and Quip (pending).
  - Rewrote the review sheet.
- **What went wrong:**
  1. Quip has two Salesforce SEC figures: $582M in the 8-K (includes shares that vest with employment) and $412.0M in the 10-K (consideration transferred).
  2. `sed -i` emptied data/candidates.csv. It had already happened once before the pilot commit, so git stored an empty file. Logged in errors.md.
  3. Yahoo's price API returned nothing on the first request (probably rate-limited), then worked when spaced out.
- **How it was fixed:**
  1. Kept $582M and asked Tianyun.
  2. Rebuilt candidates.csv from output earlier in the session. Edits in this folder now use the Edit/Write tools (iCloud syncs it), with a 0-byte file check before every commit.
  3. Waited about 5 seconds between price requests.
- **Tianyun's time:** 

## 2026-10-26 — Rules v1.4 and verification of batch 01
- **What I did:**
  - Quip set to $412.0M (Salesforce 10-K).
  - Rules v1.4: accelerator deals never count as the entry round, and total funding counts only money actually received. Added to rules.md, CLAUDE.md section 3, and schema.md.
  - CLAUDE.md section 7 now has the narrower verification scope.
  - Ran 2 fresh verification subagents (10 records each), using the brief in `logs/verify-brief-batch-01.md`.
  - Applied the Brandless correction (Series C $240M → $117.0M sold per the Form D; total funding $290M → $168M).
  - Set statuses: 16 verified, 2 mismatch (Everpix, uBiome), 2 waiting (Blue Apron, Hyperloop One).
  - Rewrote the review sheet.
- **What went wrong:**
  - The accelerator-rule check found that "first seed open to outside investors" is ambiguous for angel-only and convertible-note seeds (Everpix, Blue Apron, uBiome).
  - The research used two different round-date conventions: press announcement dates and Form D first-sale dates.
  - The Casper lock-up close is still not findable from allowed sources.
- **How it was fixed:** Decisions A and B are asked in the review sheet; the affected records are not marked verified. Casper keeps the flagged IPO-price fallback.
- **Pilot cost, research plus verification (20 companies):**
  - **Research:** 630,123 agent tokens, 379 tool calls, about 59 agent-minutes, about 17 minutes wall-clock (4 agents in parallel).
  - **Verification:** 149,715 + 165,052 = 314,767 agent tokens, 149 tool calls, 747 + 638 seconds (about 23 agent-minutes), about 12.5 minutes wall-clock (2 agents in parallel). That's about one-third of the research cost.
  - **Total:** about 945,000 agent tokens (about 47,000 per company), 528 tool calls, about 82 agent-minutes (about 4 per company), and about 30 minutes of agent wall-clock time.
  - **Not included:** my own coordination work. Plan usage (5-hour window) was 30% after the research and 46% after the v1.3 updates plus verification. The whole session, including all rules work, has used 46% so far.
  - **Projection for 80 more companies at the same rate:** about 3.8M agent tokens (2.5M research + 1.3M verification) and about 2 hours of wall-clock time in 4 batches with the same parallelism.
- **Tianyun's time:** 

## 2026-10-26 — Rules v1.5 applied to batch 01
- **What I did:**
  - Rules v1.5 (decision A: angel rounds, notes, and SAFEs count as entry rounds, with the cap or the estimate rule for the post-money; decision B: press announcement dates). Added to rules.md, CLAUDE.md section 3, and schema.md.
  - validate.js now knows the `valuation_cap` basis, the `instrument` field, and the `date_estimated` flag.
  - Records:
    - Dropped Everpix (kept in logs/dropped/).
    - Blue Apron's entry is now the 2012 $900K angel seed (the month is a placeholder).
    - uBiome's entry is now the Jan 2014 note seed, plus a separate $3M a16z Series A.
    - Re-dated 4 entry rounds to their first press reports (Gusto, Secret, Cheddar, Zume); no pool year changed.
    - Hyperloop One stays 2015.
    - Cruise's seed month is flagged as unsourced.
    - Secret's seed is marked as a convertible note.
  - Batch 01 is now 19 records, all verified. Rewrote the review sheet.
- **What went wrong:**
  - The batch 01 research brief told agents to skip pre-institutional angel checks, which rule A now counts. That's how Blue Apron's seed was missed, and other records may have missed angel rounds too.
  - Blue Apron's seed month can't be sourced.
  - 2012 now has 0 failures out of 2.
- **How it was fixed:**
  - The batch 02 brief will follow v1.5. The known lead (Yik Yak / Atlanta Ventures) is on PROGRESS.md.
  - Month placeholders are flagged with `date_estimated`; the game uses only the year.
  - A 2012 failure will replace Everpix in a later batch.
- **Usage:** 2 quick web searches and 1 page fetch (Secret's and Blue Apron's seed dates). No subagents.
- **Tianyun's time:** 

## 2026-10-26 — Tianyun's Shyp spot check; Forge Global source (rules v1.6)
- **What I did:**
  - Confirmed Forge Global's public Shyp page (Series Seed 09/27/2013, $2.11MM at $0.20, $6.04MM post-money) and set Shyp's seed post-money to $6.04M (was $10.5M by the estimate rule).
  - Added Forge Global's public company pages as an allowed post-money source in rules.md (v1.6) and CLAUDE.md section 3.
  - At Tianyun's request, created `logs/spotcheck.csv` with her result. CLAUDE.md says Claude doesn't edit that file, but she asked for it explicitly.
- **What went wrong:** The estimate rule overstated Shyp's seed valuation by about 1.7x. Forge also lists Shyp's Series A at $37.29M (our estimate is $45.45M) and Series B at $280.1M (our reported floor is "above $300M"). Batch 01's other estimated post-moneys may also be listed on Forge.
- **How it was fixed:** Only Shyp's seed was changed, as asked. Forge is now checked before the estimate rule in all remaining batches. Re-checking batch 01's estimates against Forge is offered to Tianyun.
- **Tianyun's time:** 

## 2026-10-26/27 — Rules v1.7 lock-ups; batch 01 finished; batch 02 research (overnight run)
- **What I did:**
  - Rules v1.7 (actual lock-up dates from filings). Re-did the 4 IPO records; a fresh agent verified them.
  - Blue Apron uses the actual $3.39 Feb 20, 2018 close; Casper uses Tianyun's $9.23 (nearest available).
  - Batch 01: 19/19 verified and merged into `data/companies.json` (new `scripts/merge.js`).
  - Wrote research brief v2 (`logs/research-brief.md`).
  - Started `caffeinate` for 3 hours at Tianyun's request.
  - Batch 02: 4 research agents (2012 ×2 lanes, 2015 ×2 lanes) → 14 records, validated with 0 errors.
- **What went wrong:**
  1. All 4 agents shared one web-search budget (about 200 per turn) and ran out, so batch 02 has 14 records instead of 20 and fewer failures than the quotas.
  2. Forge Global returned HTTP 403 to automated fetches.
  3. Batch 02 was expensive: 243K + 268K + 306K + 208K = about 1.02M agent tokens for 14 records (about 73K per record, vs. about 31K per record in the pilot), mostly spent on discovering lesser-known companies with usable sources.
  4. Plan usage reached 94% of the 5-hour window.
- **How it was fixed:**
  1. Later batches will run at most 2 research agents at once and rely more on EDGAR full-text search and the YC mirror.
  2. Forge stays in the brief, but agents shouldn't retry when blocked.
  3. Cost noted for Tianyun's 100-vs-300 decision.
  4. Paused at a clean point (batch 02 merged, validated, committed, not yet verified). Resume after the window resets (05:10 UTC).
- **Decisions for Tianyun:** 4, listed in `data/raw/batch-02-review.md` (undisclosed asset sales as failures; Leaky; Skully's date; Circa's derived round).
- **Tianyun's time:** 

## 2026-10-27 (05:10–06:40 UTC) — Batch 02 verified; batch 03 done; batch 04 started (overnight run, part 2)
- **What I did:**
  - Resumed after the usage window reset.
  - **Batch 02:** verified 13/14 (Hukkster corrected; ROSS held).
  - Pre-screened YC Inactive companies for SEC Form Ds (EDGAR full-text search) to give agents named candidates.
  - **Batch 03:** 4 research agents on **Sonnet**, at most 2 at once → 17 records; 2 fresh verifiers on the default model → 14 verified and merged, 3 held.
  - **Batch 04:** part A gave 2 records (both held).
  - Wrote verify brief v2 (`logs/verify-brief.md`) and clarified in both briefs that acquisition prices are gross, not net of cash acquired.
  - **Totals:** 46 verified in `data/companies.json`, mix rule ok in every year; 8 held for decisions.
- **What went wrong:**
  1. Yields fell as the easy candidates ran out: 2012 gave 2/5, 2015 gave 2/5. Many pre-screened companies turned out to have entry rounds in other years.
  2. Forge Global blocks automated access (HTTP 403), so it was never used.
  3. More rule questions came up (decisions 5–9).
- **How it was fixed:**
  1. Added the TechCrunch WordPress API to the brief (it finds shutdown stories without using web searches).
  2. Forge noted as unusable for agents.
  3. Each question is written up in a review sheet and the company held, as Tianyun asked.
- **Cost:**
  - **Research:**
    - Sonnet agents: 208K, 219K, 224K, 301K, and 218K tokens → 5, 5, 5, 2, and 2 records (about 61K per record on average).
    - Batch 02's default-model agents averaged about 73K per record.
  - **Verification:** 133K + 132K (batch 02), 160K + 188K (batch 03); about 20K per record.
  - **Plan usage:** the 5-hour window went from 0% to about 40% between 05:10 and 06:40 UTC.
- **Sonnet vs. default-model research quality (for Tianyun's presentation, first data point):**
  - Batch 02 (default model): 1 correction in 14 records.
  - Batch 03 (Sonnet): 5 corrections in 17 records.
  - 2 of Sonnet's 5 came from a rule detail I only clarified mid-batch (use the gross acquisition price, not the price net of cash acquired). The other 3 (Checkr's missed 2022 round, FlightCar's missed 2015 round, and Plastiq's date) are real research misses.
- **Tianyun's time:** 

## 2026-10-27 (06:30–07:50 UTC) — Rules v1.8; batches 04 and 05 (parts A–C)
- **What I did:**
  - Applied Tianyun's batch-02 decisions as rules v1.8:
    - undisclosed price at 0.5× funding (or a lower reported upper limit)
    - the SEC date when the press date is more than 6 months later
    - derived round amounts allowed (flagged)
  - Added the `pitch_facts` field (validate.js checks each fact predates the entry round) and the strong-performer direction.
  - Re-coded Couple, Skurt, FlightCar, and Imzy under the new rules.
  - Batch 04 (parts B–D) and batch 05 (parts A–C): 6 Sonnet research runs, at most 2 agents at once, and 5 fresh verifiers. All merged records are verified.
  - **70 verified in `data/companies.json`;** the mix rule is ok in every year.
- **What went wrong:**
  - Verifiers found 6 more research errors (Auth0 and Maple dates; Circa's derived round; PlanGrid's missed round and cash-only value; plus the ones logged earlier).
  - New rule questions came up (decisions 10–14). Following Tianyun's instruction, those records are held and not merged.
- **How it was fixed:** Each correction is logged in `errors.md` and each question is written up in the review sheets.
- **Cost:**
  - **Research:** Sonnet runs used 216K–297K tokens each and returned 3–5 records (about 50K per record, better than the night's ~61K now that strong performers are allowed).
  - **Verification:** 114K–142K per run (about 25K per record).
  - **Plan usage:** the 5-hour window went from ~40% to ~80%.
- **Research quality (cumulative):** the Sonnet researchers needed corrections in 11 of 52 records (about 21%). Most were dates and missed later rounds, and the fresh verifiers caught all of them before merging. The default-model researchers needed corrections in 1 of 14 (batch 02).
- **Tianyun's time:** 

## 2026-10-27 (evening, ET) — Held records verified; batch 06 (21 companies); 99 verified
- **What I did:**
  - Ran `git fsck --full` after the move to `~/Project/AI VC GAME`: clean.
  - Node was missing from this Mac, so with Tianyun's OK I downloaded the official Node v24.22.1 LTS tarball from nodejs.org (SHA-256 checked) into the session scratchpad. Nothing was installed system-wide.
  - Updated both briefs to v3: the new project path, the Node path, and the rules v1.9 changes (debt ignored, multi-closing amounts, US HQ at entry, product-shutdown coding, earliest supported date, estimate cap).
  - Verified the 6 held records with a fresh verifier: 5 merged; Robinhood held for decision 15.
  - Batch 06: 4 research agents on the default model (at most 2 research agents at once), then 4 fresh verifiers. 21 records, all verified and merged.
  - **99 verified** (2012: 20, 2013: 19, 2014: 20, 2015: 20, 2016: 20); the mix rule is ok in every year.
- **What went wrong:**
  1. Node wasn't on the Mac after the move, so validate.js couldn't run.
  2. The decision 11 re-code for Robinhood (the 2021 notes round) had been noted as applied, but the round was missing from batch-04.json.
  3. Pebble's 2015–16 raise wasn't in its rounds, despite decision 10, and the $26M source couldn't be opened.
  4. SpoonRocket was coded as acquired at 0.5×, but iFood bought only its technology.
  5. validate.js rejects a `convertible_note` with a reported post-money, which doesn't fit decision 11's conversion-price notes.
- **How it was fixed:**
  1. Portable Node in the scratchpad (see above).
  2. Robinhood's round added from the 424B4; logged in errors.md.
  3. Pebble's round added ($28M per TechCrunch; estimated post-money); logged in errors.md.
  4. SpoonRocket corrected to a $0 shutdown; logged in errors.md.
  5. Robinhood's notes round is recorded as `instrument: "equity"` (decision 11 treats it as an equity round at the conversion price).
- **Cost:**
  - **Research (default model):** 233K, 198K, 337K, and 229K tokens → 5, 5, 7, and 4 records (about 47K per record; the Sonnet runs averaged about 50–61K).
  - **Verification:** 157K (6 held), 125K, 90K, 119K, 155K → about 24K per record.
- **Research quality:** the default-model researchers needed 1 correction in 21 records (SpoonRocket, about 5%), against about 21% for the Sonnet researchers. This supports Tianyun's v1.9 switch to the default model.
- **Tianyun's time:** 

## 2026-10-27 (evening, ET) — Decision 15; 100 verified
- **What I did:** Applied Tianyun's decision 15 (Robinhood keeps the Dec 2013 $3M seed as its entry round), marked c0074 verified, and merged. **100 verified companies, 20 per entry year**; the mix rule is ok in every year (failures: 11, 11, 12, 12, 11).
- **What went wrong:** nothing.
- **How it was fixed:** n/a
- **Tianyun's time:** 

## 2026-10-27 (late evening, ET) — Check-in 1 stats
- **What I did:** Wrote `docs/checkin-1-stats.md` from the logs, errors.md, spotcheck.csv, PROGRESS.md, the rules changelog, and git history (no new research).
- **What went wrong:** Main-session tokens were never logged, the batch 04–05 costs were logged only as ranges, and the window % for the v1.9 session wasn't recorded. errors.md has 9 rows for batches 03–05, but the worklog counts 11 Sonnet corrections.
- **How it was fixed:** Estimates are labeled in the stats file, and the gaps are stated there.
- **Tianyun's time:** 

## 2026-10-27 (late evening, ET) — Exact token counts for check-in 1
- **What I did:** Summed per-call token usage from the local Claude Code transcripts (2 conversations, 42 subagents, 3,320 API calls) with a script in the session scratchpad, deduplicating by message id. Section 2 of `docs/checkin-1-stats.md` now has exact research, verification, and main-session figures: 531M tokens processed, 11.9M new tokens plus output.
- **What went wrong:** The transcripts show 2 agents with no worklog entry: a v1.9-session research agent (0.40M new tokens) and a first verification of the held records, which was repeated in this session.
- **How it was fixed:** Both are noted in the stats file.
- **Tianyun's time:** 

## 2026-11-22 — Game engine and tests
- **What I did:**
  - Wrote `game/engine.js` from `docs/rules.md` v1.9 and CLAUDE.md section 6. It covers:
    - seeded deals (10 of each year's 20)
    - checks with the 50% limit
    - follow-on offers (full/half/skip, including same-year rounds offered the next year and two rounds in one year, offered one after the other)
    - IPO raises and post-2020 rounds applied with $0
    - exits stopping offers
    - lock-up and acquisition cash timing, the private haircut, no recycling
    - TVPI/DPI with the $80M floor, IRR without it, net TVPI, the quartile lookup (empty until `data/benchmarks.json` exists), top-deal share, fund returners, estimate flags
    - the 1,000-fund random benchmark
    - an exact hindsight fund
  - **How the hindsight fund works:** cash only goes down, so the cash rule is just total spending ≤ $100M. Each company's plans (check × full/half/skip per offer) are enumerated and pruned, then a knapsack in $10K steps picks one plan per company. The result is replayed through the normal engine to confirm it follows every rule.
  - Wrote `tests/engine.test.js`: 25 tests, all passing.
    - All the tests listed in CLAUDE.md section 6.
    - The hindsight fund checked against brute force on a small example.
    - On the real data: 200 random games (cash never negative; every holding matches an independent recalculation), and hindsight ≥ the player and ≥ every random fund.
  - **Speed on the real data:** 1,000 random funds take about 1.1 s; the hindsight fund about 0.1 s.
  - Cleaned up outdated unchecked items in PROGRESS.md.
- **What went wrong:**
  1. The Mac's disk was full, so no command could run. Tianyun freed space.
  2. The portable Node from October had been deleted along with the old temp folder, so it was downloaded again (Node v26.13.1 LTS, checksum verified, session scratchpad only).
  3. **Balance finding (not an engine bug):** the real data makes the game very easy. Over 300 seeds:
     - Investing in 30% of deals and skipping follow-ons: median gross TVPI 4.6x (52% of funds at ≥ 3x net).
     - 60% of deals with random follow-ons: 12.0x (96% at ≥ 3x net).
     - Every deal with full pro rata: 18.2x (100%).
     - The cause: 21 of the 100 companies return ≥ 50x on an entry check with no follow-ons (DoorDash ~1,020x, Robinhood ~500x, Upstart ~390x, GitLab ~350x), and 56 return < 1x. Seed-stage post-money estimates (amount ÷ 20%) also make entries cheap.
- **How it was fixed:**
  1–2. Fixed as above.
  3. Not changed, because it's a data/rules decision. Logged as decision 16 for Tianyun. The random-fund percentile still measures skill against luck, but the historical quartile would put almost everyone in the top quartile.
- **Tianyun's time:** 

## 2026-11-22 — Decision 16 options (game balance)
- **What I did:** Simulated 11 balance options, each with 400 games for each of three no-skill player styles. Wrote up the results in `docs/decision-16-balance.md` and saved the simulation as `scripts/balance-sim.js` so it can be rerun.
  - **Finding:** 21 big winners (≥ 50x) average 181x each. Adding failures alone barely helps: even 200 more failures leaves a random player at 2.3x median net.
  - **Options compared:** a cap on how many big winners are shown, research into more failures, a deal limit, option-pool dilution, and framing only.
  - **Recommendation:** cap big winners per game (C2 or C3) plus framing; set the final cap level once the 2012 benchmark cutoffs are collected.
- **What went wrong:** (1) A shell heredoc that wrote the script was blocked by a safety check, even though it deleted nothing. (2) The first draft of the write-up said a game shows about 21 big winners; it's about 10 (21 is the dataset total).
- **How it was fixed:** (1) Wrote the script with the file tool instead. (2) Corrected before committing.
- **Tianyun's time:** 

## 2026-11-22 — Decision 16 follow-up: realistic constraints
- **What I did:** Added three constraints to `scripts/balance-sim.js`, enforced by the simulated player only (the engine, rules, and CLAUDE.md are unchanged):
  - a new-deal cap of 4 or 6 a year
  - a 50% follow-on reserve
  - a $10M single-company cap with LPAC approval that uses up a new-deal slot

  Ran 1,000 games per style for C2 and C3 with all three constraints, and C3 with each constraint on its own. Styles: random, spray, concentrated, and a concentrated-random diagnostic. Also measured when "invest in every deal" runs out of cash under the current rules, and timed the hindsight fund. Updated `docs/decision-16-balance.md` and saved the raw output to `logs/balance-sim-output.txt`.
- **Findings:**
  - Only the deal cap matters (C3 random: 2.2x → 1.4x with cap 4, 1.9x with cap 6).
  - The reserve never binds, because the 50% round limit keeps checks small (average allowed check $0.87M).
  - LPAC is almost always available, so the company cap barely bites.
  - New problem: a no-skill "back the biggest rounds" player gets 4.8–5.2x median under every constraint. Big entry rounds fail less in this data, and their successes are often 10x+.
- **What went wrong:** (1) A simulation bug: the C1–C3 deal draw always put the allowed big winner in 2012, near the top of the list (logged in errors.md). (2) Shell heredocs were blocked by a safety check twice.
- **How it was fixed:** (1) The draw is now random in year, company, and position; all C numbers rerun and corrected in the doc. (2) Wrote the files with the file tool instead.
- **Tianyun's time:** 

## 2026-11-22 — First playable version
- **What I did:**
  - `scripts/export.js` builds `game/data.js` from verified records only.
    - The data is base64-encoded, so names and outcomes aren't readable in the page source (a spoiler guard, not security).
    - Until the real pitch cards exist, each company gets a **placeholder card** made only from generic fields: a neutral codename ("Project Heron"), year, stage, broad sector, region, founded year, and the round terms.
    - The detailed sector, city, investors, and pitch facts are left out because they can name the company (for example "Transportation / Hyperloop"). Codenames that match any real company or investor name are dropped automatically.
  - `game/index.html`, `game/ui.js`, `game/style.css`: start screen (seed); one screen per year; the 2026 reveal.
    - **Each year:** confirm follow-on offers (full/half/skip, with ownership after each choice and valuation step-ups), then pick new deals by check size (changeable until "End year").
    - **Always shown:** the "Invested so far: $X of $80M" tracker. The 2016 warning appears when invested < $40M. Years with no decisions are skipped.
    - **Side panels:** portfolio with ownership and last round price, and a fund diary.
    - **Reveal:** TVPI/DPI/IRR/net TVPI, top-deal share, fund returners, the quartile line (says the benchmark isn't collected yet), random-fund percentile with a histogram, the hindsight fund's plan, a power-law chart, cash flows by year, the portfolio table (real names, outcomes, stake, proceeds, multiple, estimate flags with reasons, sources, real investors), and "the ones that got away".
    - Saved in the browser after every step (resume works). Light and dark mode. Works at phone width. Chart.js 4.4.1 from cdnjs; without internet the game still works, just without charts.
  - `tests/export.test.js` (5 tests): only verified records; unique, non-hinting codenames; no names, cities, investors, or detailed sectors on cards; `data.js` decodes and plays exactly like `companies.json`. All 30 tests pass.
  - Played full games in the in-app browser through the real UI: several seeds, an all-follow-on fund, an empty fund, the 2016 warning, undo, resume after reload, phone width. No console errors. The displayed TVPI matches the engine, and hindsight ≥ player.
- **What went wrong:**
  1. The 2026 timeline pill used the class `reveal`, which clashed with the reveal page's layout class.
  2. A test false positive: the investor "DeNA" matched as a substring of another word.
  3. The in-app browser can't load local scripts from a `file://` page.
- **How it was fixed:**
  1. Renamed the class.
  2. Whole-word matching.
  3. Added `.claude/launch.json` with a local Python server for testing. Opening `game/index.html` directly still works in a normal browser.
- **Not done / for Tianyun:**
  - Decision 16 (balance) isn't applied, so the game is still too easy.
  - Real pitch cards (milestone 4–5) and the benchmark data are still to do.
- **Tianyun's time:** 

## 2026-11-22 — Deal cap 5, first 10 pitch cards, QR code
- **What I did:**
  - **Deal cap (Tianyun's decision 16a):** at most 5 new companies a year, so the player can back up to 5 of the 10 deals shown. Follow-ons don't count toward the 5.
    - **Docs:** rules v2.0 and CLAUDE.md sections 2, 6 and 11 updated.
    - **Engine:** a 6th new company is refused, and `startTurn` reports how many deals are left.
    - **Hindsight fund:** rebuilt as a search that runs year by year and counts new companies within each year. It checks out against a new brute-force test where the cap binds, and takes about 0.3 s (max 0.4 s).
    - **Tests:** three engine tests were rewritten to spread investments over two years, and two new tests were added. All 32 pass.
    - **UI:** shows "X of 5 picked" and locks the other deals at 5.
    - **Effect:** the cap alone leaves a random player at 7.2x median net; with C3 as well, 1.7x (`docs/decision-16-balance.md`).
  - **First 10 pitch cards:**
    - **Companies:** Exec, Leaky, PlanGrid, SmartThings, Ouya, DoorDash, Zesty, Triplebyte, GitLab, Lattice. That is 5 failures and 5 successes, covering all five years.
    - **Research:** two agents researched pre-round facts and drafted the cards, with sources in `pitch_card.sources`. New business numbers went into `pitch_facts` (the validator checks that their dates predate the round).
    - **Leak tests:** three rounds, each with a new agent that saw only what the player sees.
      - Round 1 identified 10 of 10.
      - Round 2 identified 7 at high confidence.
      - Round 3 identified 7 at high confidence, but without the round-size line Exec and DoorDash drop to medium. Leaky has never been identified.
      - What's left is structural: the exact round amount fingerprints famous seeds, and some concepts name their company (PlanGrid, Ouya, GitLab). That's Tianyun's call.
    - **Rewrites:** the cards were rewritten with general wording (style guide `docs/pitch-card-style.md`).
    - **Export:** regions with fewer than 3 companies merged into "Elsewhere in the US", because "Mid-Atlantic" was SmartThings alone. Card source URLs moved to the reveal.
    - **Review sheet:** `data/raw/pitch-cards-01-review.md`.
  - **QR code:**
    - A Share button in the game shows a QR code and link, optionally with `?seed=` so the scanner gets the same deals. A link with a seed fills in the start screen.
    - Printable poster `game/qr.html`, with SVG/PNG download.
    - The QR is computed in the browser with qrcode-generator (cdnjs), so no QR web service sees the link. The styling (rounded corner markers, logo, error correction level H) is in `game/qr.js`.
    - Tested with two decoders (Chrome's BarcodeDetector and jsQR): square modules decoded in 110 of 120 renders, and every miss was tiny (150 px) or blurred. A dotted style failed more often, so it's off by default.
- **What went wrong:**
  1. The first card drafts leaked their companies (logged in errors.md).
  2. The browser served a cached `data.js` during testing.
  3. A review note I drafted contained an unsourced price for Lattice. I caught it before it went into any file.
- **How it was fixed:**
  1. Rewrites and a style guide.
  2. A forced reload.
  3. Deleted the price.
- **Not done / for Tianyun:**
  - Approve the card style before the other 90 are written.
  - Decide whether to keep Ouya or swap it out (its concept alone gives it away).
  - Deploying the game needs a GitHub repo, so the QR code can point to a public link.
- **Tianyun's time:** 

## 2026-11-22 — Game published as a Claude artifact
- **What I did:** Published `game/` as a private Claude artifact at https://claude.ai/artifact/SvjXBcYG2HpufafJfJSoA8 (8 files). Added `game/config.js` (`POWER_LAW_PUBLIC_URL`), so the Share QR code and the poster point to that link. Inside an artifact, the page's own address isn't the shareable one.
- **What went wrong:** I couldn't open the published page to check it, because the in-app browser isn't signed in to Claude. The same files were tested locally earlier in the session.
- **How it was fixed:** Not fixed. Tianyun should open the link and play a turn to confirm it works.
- **Open:**
  - The artifact is private. Others can open it only after Tianyun shares it from the page's Share menu.
  - For the resume link (GitHub Pages), clear `POWER_LAW_PUBLIC_URL` in `game/config.js` and deploy `game/`.
- **Tianyun's time:** 

## 2026-11-22 — Pitch cards for the other 90 companies
- **What I did:**
  - Treated Tianyun's "do pitch card for every company" as approval of the card style.
  - **Drafting:** nine research agents (10 companies each) researched pre-round facts and drafted cards from the style guide and the first 10 cards.
  - **Automatic checks** (`check.py`): words, exact terms, no names, cities, investors or URLs, and source dates on or before the entry month.
  - **Leak tests:** fresh agents tested every batch. Each researcher then rewrote its identified cards (71 rewritten), and two new agents re-tested all the rewrites.
  - **Into the game:** 74 cards written into the batch files; merge, validate (0 errors), export, 32 tests pass. Republished the artifact (version 3).
  - **Review sheet:** `data/raw/pitch-cards-02-review.md` (every card, its final leak result, researcher notes, held list).
- **Results:**
  - 84 of 100 companies now have real cards.
  - 16 are held: these companies were in stealth or pre-launch, so the only product descriptions come from after the round. Some held cards also point to data issues: Blue Apron's entry round, the dates for SpoonRocket, Tally, Cheddar and Compass, and Compass's post-money.
  - Final leak test on the 74 shipped cards: 47 high, 23 medium, 1 low, and 3 never identified. One tester's summary miscounted its own table; the table counts are used.
- **What went wrong:**
  1. Most first drafts leaked.
  2. The Move Loot card used "move", which the real-name check flags.
  3. `merge_fixes.py` crashed once while Move Loot was briefly missing from `companies.json`. It had already saved its output, so nothing was lost.
  4. Agents dated some sources by when the fact was true rather than when the article was published, which the date check can't catch. Skully was caught by reading the notes.
- **How it was fixed:**
  1. Rewrites and a second leak test.
  2. Reworded to "transport".
  3. Re-ran the apply and merge steps.
  4. Logged in the review sheet. Tianyun may want to spot-check the source dates.
- **Tianyun's time:** 

## 2026-11-22 — Data fixes, held-card research, short-card samples
- **What I did:**
  - **Data fixes** (Tianyun's decision 2): one agent researched the five questions and a fresh agent verified them by opening the sources.
    - Applied: Blue Apron (2012-09, $800K), Cheddar (2016-02), Tally (2015-06, new pool), SpoonRocket (amount now sourced).
    - No change for Compass.
    - Logged with sources in PROGRESS.md and errors.md. Validation shows 0 errors; tests pass (one test updated for 21/19 pools).
    - Balance simulation rerun: the data effect is under 0.2x. A before/after run on the old data isolated it from the cap's effect.
  - **Held cards** (decision 1): two agents drafted pitch-time cards for 15 held companies. Blue Apron waits on its pitch, a crowdfunding site for scientists at the 2012 seed. They're drafts in the new short format, not applied (waiting for format approval).
  - **Short cards and flip** (decisions 4–5):
    - 3 sample cards (Leaky, PlanGrid, Lattice; 46–57 words), from their existing sourced text.
    - Flip CSS added to `game/style.css`; standalone sample page `game/card-samples.html`, published as a private artifact for phone testing.
    - Tested in light and dark mode, at phone width, with keyboard focus moving between faces and the hidden face inert.
  - Saved a memory: Tianyun's replies count as approval only when she says so.
- **What went wrong:**
  1. A researcher's claim that Compass's press date was Dec 2012 was wrong (The Verge reported it Nov 27).
  2. The flip card first showed a doubled border, inherited from the old deal-card style.
- **How it was fixed:**
  1. The data check caught it; no change was made.
  2. Overrode the border on flip cards.
- **Waiting on Tianyun:** explicit approval of the short flip format before cutting all cards and changing validate.js and CLAUDE.md.
- **Tianyun's time:** 

## 2026-11-22 — Short flip cards for all 100 companies
- **What I did** (Tianyun approved the format explicitly):
  - **Condensed cards:** four agents condensed the 84 existing cards to a hook plus 2–3 lines, 44–60 words, using only their existing text. The three approved samples were copied exactly. One card had 4 lines (Drive.ai) and was trimmed.
  - **Pitch-time cards:** all 16 written as the pitch at the round. One agent wrote Blue Apron's card as the science-crowdfunding pitch the seed was raised for. Review edits:
    - Imzy: post-round revenue model removed.
    - Secret: team pedigree generalized.
    - Skully: cut to 3 lines.
    - SpoonRocket: unsure traction dropped.
    - After a leak test of the 16 (14 high, 2 medium), 11 team lines with decodable backstories became roles and skills.
  - **Validation:** `validate.js` now enforces the short format: hook and terms, 2–3 lines from problem/product/team/traction, 40–60 words, no business_model or risk.
  - **Game:** flip cards in the UI.
    - Front: round size, hook, check sizes, "See pitch".
    - Back: chips, hook, lines, "Back to terms".
    - Keyboard focus moves between sides, the hidden side is inert, flip state survives re-renders, and reduced motion gets an instant swap.
  - **Docs:** CLAUDE.md section 4, `docs/schema.md` and the style guide updated.
  - **Checks:** validation 0 errors; 32 tests pass; full game played in the browser with flips, no errors.
  - **Review sheet:** `data/raw/pitch-cards-03-review.md` lists all 100 cards, with the pitch-time ones marked.
- **What went wrong:**
  1. Lily's card used "robotics", part of its real name.
  2. The preview server had stopped.
- **How it was fixed:**
  1. Reworded (caught by validate.js).
  2. Restarted.
- **Tianyun's time:** 

## 2026-11-30 — UI redesign, yearly market briefings, pitch viewer for follow-ons
- **What I did:**
  - Redesigned the game's look (`game/style.css` rewritten, `index.html` loads three Google fonts): green accent, new display type, a colored band per year with the year, the phase ("investment period, year 2 of 5") and the year's steps.
  - Market briefings: a research agent wrote `data/briefings.json` (5 years, 3 indicators and 4 bullets each, every line sourced, sources published by March of that year, no game company named). `export.js` checks sources, dates and names and stops on a problem; it exports `window.BRIEFINGS`. The game opens each year from 2012 to 2016 with the briefing (once; "Read the market briefing" reopens it), including a small chart of US venture investment by year so far.
  - Follow-ons: every offer and every portfolio company has "See pitch". It opens the original pitch card plus the player's position (first check, invested, ownership, rounds since entry, the round raising now). Dialogs close with Esc, ×, or a click outside, and focus returns to the button.
  - Start screen: "Game seed" is now "Game code" with a plainer explanation; the outdated "placeholder cards" note is gone.
  - Tests: 33 pass (new briefing check test). Validation: 0 errors. Checked in the browser (desktop dark, phone light): no sideways scroll, no console errors, a full game plays to the reveal. Artifact republished (version 6).
- **What went wrong:** the portable Node in the old scratchpad was gone (used `~/.local/node`). A scripted edit broke a line in `export.js` (fixed). The research used two blog sources and some source pages mention later events.
- **How it was fixed:** blog-sourced numbers held out (`pending`) for Tianyun; briefing sources moved to the 2026 reveal.
- **Tianyun's time:**

## 2026-12-01 — Briefing IPO counts: original sources instead of blogs
- **What I did:** Following Tianyun's decision, replaced the two blog sources with the original Thomson Reuters/NVCA Exit Poll releases, found as Web Archive copies: 2011 = 52 (Thomson Reuters, Jan 4, 2012) and 2015 = 77 (NVCA, Jan 7, 2016). Both numbers are unchanged, and both come from the same series as the other years. Confirmed the Kickstarter line names no campaign (kept). Export allows "n/a" indicators without a source. 33 tests pass. Artifact republished.
- **What went wrong:** A search agent found no acceptable copy. The Jan 2012 release on PR Newswire turned out to be Dow Jones VentureSource (45 IPOs, a different definition). Thomson Reuters' investor site carries Exit Poll releases only up to 2010.
- **How it was fixed:** Searched the Web Archive's capture index for Thomson Reuters' 2012 press-room pages and for NVCA's Feb 2016 press-release list in the built-in browser, then read both releases there.
- **Tianyun's time:**


## 2026-12-01 — Target raised to 300 companies (200 failures)
- **Task:** Tianyun wants fewer big winners (25 of 100 companies exit at 50x+ of the entry valuation) so a good player lands near 2–3x net.
- **What I did:** simulated added failures under the current rules (400 games per size). A good player (beats 75% of random funds) gets 3.2x net at 300 companies and 2.7x at 400; the added failures need entry rounds about as large as the winners' (today 26% of failures vs 42% of the others raised $5M+), or "back the biggest rounds" still earns 5.8x at 300. Tianyun approved 300 (200 failures from free sources). Updated CLAUDE.md (sections 1, 2, 3, 8, 11), rules v2.1, PROGRESS.md. Added `data/pitchbook/` to .gitignore for her PitchBook exports.
- **What went wrong:** nothing yet.
- **Open:** how to use Tianyun's PitchBook account (she asked 2026-12-01; recommended: she exports a candidate list, every game number still comes from public sources).
- **Tianyun's time:**

## 2026-12-05 — Batch 07: first 20 of the 200 added failures
- **What I did:** saved Tianyun's PitchBook names (rows 1–200 of 849, from screenshots; the export quota is 10 a day) as a candidate list in `data/pitchbook/` (not committed) and screened out about 55 (already in the game, old non-startups, companies that went public, good exits). Wrote research brief v4 (`logs/research-brief-failures.md`: failures only, at least 2 of 5 with a $5M+ entry round, skip companies that went public, PitchBook for names only). Four research agents, then two fresh verifiers. Result: 20 failures, 4 per entry year, 9 with $5M+ entry rounds; 19 verified, 1 mismatch (Raden). Balance re-run with them added: good player 9.8x → 8.9x net.
- **What went wrong:** (1) the PitchBook slices ran dry (most names lacked public sources or had pre-2012 rounds), so agents fell back on the same famous shutdowns: Luxe researched 3 times, Juicero and Zirtual twice. (2) The Mac's disk filled up mid-run; one agent lost an unsaved draft. (3) I copied old scratchpad files over the project copy the agents had just edited, losing two replacement records. (4) Zinc used 0.5× funding although the acquirer filed the price ($9.4M). (5) The SEC User-Agent with Tianyun's email was blocked by a privacy hook; agents used WebFetch, and I read one filing in the built-in browser.
- **How it was fixed:** duplicates replaced by agents with exclusive source lanes; the two lost records re-written to an exact path and the batch rebuilt; Zinc corrected from the 424B3 paragraph. All logged in `logs/errors.md`.
- **Open:** 6 decisions for Tianyun in the review sheet (asset-sale rule conflict, press vs SEC amounts, Bak USA, Raden, Leap, Clinkle). Not merged into the game until she reviews.
- **Tianyun's time:**

## 2026-12-05 — Asset-only sales are $0 shutdowns (rules v2.2)
- **Task:** Tianyun's decision on the conflict between rules v1.8 (undisclosed asset sales at 0.5×) and v1.9 (0.5× only when the company itself was acquired): an asset-only sale with no price is a $0 shutdown.
- **What I did:** rules v2.2 (Unclear outcomes, valuation table, changelog) and CLAUDE.md sections 3 and 11. Checked all 19 undisclosed-price acquisitions: 5 were asset-only by their sources and were recoded to shutdown $0 (FlightCar $20.36M, Ouya $12.5M, Maple $13.0M, Zesty $10.35M in the game; Jaunt $50.82M in batch 07), in companies.json and the raw batch files. Couple, Skurt, Triplebyte, Vessel, Drive.ai, Revolv stay at 0.5× (sources say the company was acquired). Re-exported game/data.js; validation 0 errors (same 5 warnings as before); 33 tests pass.
- **What went wrong:** nothing. Note: Ouya's buyer said its investors "cashed out" (no amounts); under the rule it is still $0.
- **Tianyun's time:**

## 2026-12-05 — Press vs SEC amounts: use the SEC amount (rules v2.3)
- **Task:** Tianyun's decision 2 for batch 07.
- **What I did:** rules v2.3 and CLAUDE.md section 3. Read the Form Ds myself in the built-in browser: Rubica's D/A ($1,600,000 sold of $5.6M offered; no later amendment) and Homepolish's Form D ($16,973,311 sold of $21.5M). Updated Rubica (entry $1.6M, estimated post-money $8M), Homepolish (entry $16,973,311, post-money stays the reported $100M, total funding $16.97M) and Goldfinch's Series B ($69,708,309 from the researcher's Form D reading; not game-driving). Validation 0 errors.
- **What went wrong:** SEC started returning 502 errors to my requests while I checked Goldfinch's 2020 Form D, so I stopped (no bypassing); that figure stays as read by the researcher and verifier.
- **Open:** the first 100 companies were researched under the old practice; some may use a press amount above the Form D amount (e.g. Hello's 2015 round). Asked Tianyun whether to audit them.
- **Tianyun's time:**

## 2026-12-06 — Batch 07 decision 7: MegaBots dropped
- **What I did:** Tianyun decided to drop MegaBots (c0136), because both Form Ds tick only "Debt" and no source says the notes were convertible. Moved the record to `logs/dropped/c0136-megabots.json`. Batch 07 now has 19 records (3 in 2016); the missing 2016 failure will come from a later batch. Validation: 0 errors, mix rule ok.
- **What went wrong:** nothing.
- **Tianyun's time:**

## 2026-12-06 — Batches 08–10 (wave 1 of the remaining failures)
- **What I did:** 10 research agents (one entry year and one lane each) wrote 41 failure records; combined into batches 08–10 (no duplicates, 0 validation errors). 4 fresh verifiers checked the game-driving numbers and every weak spot. Applied 3 corrections and Tianyun's decisions: Chute dropped (debt-only Form D, like MegaBots); Oyster, Origami Logic and Bitglass kept at failure values; Optimus Ride keeps its 2016 entry; Gigster, Fixed and Zirx kept. Result: 40 verified failures, 16 of them with entry rounds ≥ $5M.
- **What went wrong:** the web-search cap (about 200 per agent turn) stopped several lanes early, leaving 19 ids empty; then the 5-hour usage limit stopped five agents, and the computer sleeping stopped one verifier. Verifiers found 2 wrong dates and 1 missed round.
- **How it was fixed:** resumed each stopped agent with SendMessage (fresh budget); kept the computer awake while agents run; corrections logged in `logs/errors.md`. Empty ids are refilled in wave 2.
- **Tianyun's time:**

## 2026-12-06 — Batches 11–12 (wave 2 of the remaining failures)
- **What I did:** 6 research agents (2013 and 2015 well-funded failures, 2015 and 2016 non-YC accelerators, two slices of Tianyun's unscreened PitchBook names) wrote 22 failure records; combined into batches 11–12 (no duplicates, 0 validation errors). 2 fresh verifiers checked them. Applied Tianyun's decisions (Halo and Sano dropped; Bitium, Fasten, Notion kept), dropped Electric Objects under rule (c), corrected Bitium's date, and added second outcome sources for four records. Result: 19 verified failures, 6 with entry rounds ≥ $5M.
- **What went wrong:** the 2016 accelerator lane found nothing (portfolio pages don't mark closed companies; GeekWire blocks automated access); most PitchBook names were old companies or had no public data. The web-search cap again left ids empty.
- **How it was fixed:** wave 3 will use outcome-first sources (shutdown news checked against Form Ds) instead of accelerator lists.
- **Tianyun's time:**

## 2026-12-07 — Batches 13–15 (wave 3 of the remaining failures)
- **What I did:** 10 research agents in outcome-first lanes (two per entry year: failures reported 2014–2018 and 2019–2025) wrote 41 failure records; combined into batches 13–15 (no duplicates, 0 validation errors). 4 fresh verifiers checked them. Applied 6 corrections, dropped Natero, and Tianyun's decisions (Rec Room kept; Finrise's documented loans subtracted). Result: 40 verified failures.
- **What went wrong:** the 5-hour usage limit stopped four agents mid-run; the web-search cap again stopped most lanes after 1–3 records; well-known failures with large rounds are getting scarce. I over-counted wave 3 in two progress messages (said 46; it was 41).
- **How it was fixed:** resumed stopped agents after the reset; counted records from the files instead of adding up reports.
- **Tianyun's time:**

## 2026-12-08 — Batches 16–18 (wave 4 of the remaining failures)
- **What I did:** moved the research brief into the project (`logs/research-brief-wave4.md`) after the scratchpad was cleared, then ran 8 research agents (SEC full-text search for 2013, 2015, 2016; sector shutdown news for every year). They wrote 35 failure records; combined into batches 16–18 (no duplicates, 0 validation errors). 3 fresh verifiers checked them. Applied 7 corrections and Tianyun's 7 decisions (Phosphorus dropped; Ando and Cure Forward kept; Nebbiolo's entry moved to its Series A-1; Scaled Inference kept as one round; Teal at $10.87M; BloomThat at $2.5M flagged). Civil Maps dropped under rule (c). Result: 33 verified failures, 9 with entry rounds ≥ $5M.
- **What went wrong:** the scratchpad was cleared during the usage-limit break, losing the claims list and briefs (no records were lost); the 5-hour limit stopped six agents; the web-search cap stopped four lanes early (13 ids empty); I again added up agent reports wrong in two progress messages (said 25 and 30; the files had 28 and 33). Large 2015 entry rounds are now scarce (none in this wave).
- **How it was fixed:** brief kept in the project; resumed stopped agents after the reset; counted from the files before reporting totals.
- **Tianyun's time:**

## 2026-12-09 — Batches 19–20 (wave 5 of the remaining failures)
- **What I did:** added a `funding` lane (start from entry-year funding announcements, then look for later failures) and ran 6 lanes (2012 funding and news, 2013 funding, 2015 funding and news, 2016 funding). They wrote 17 failure records; combined into batches 19–20 (no duplicates, 0 validation errors). 2 fresh verifiers checked them: 15 verified, Green Chef dropped (Sano rule) and New Matter dropped (rule c), b8ta's date corrected. Tianyun decided the next waves should accept smaller entry rounds instead of pushing for $5M+ rounds.
- **What went wrong:** the 5-hour usage limit stopped all six lanes twice; the funding lanes for 2013, 2015 and 2016 found 0–1 records each (failures with $5M+ first rounds are nearly all in the dataset already). I again misreported a running total (said 18 when the files held 14).
- **How it was fixed:** resumed lanes after each reset; the next waves use sector and SEC lanes for the remaining years.
- **Tianyun's time:**

## 2026-12-09 — Merge, difficulty test, and pitch cards for the 166 failures
- **What I did:** Tianyun stopped research at 266 companies. Merged all verified failures into `data/companies.json` (266 records, mix rule met in every year) and re-exported the game. Wrote `scripts/difficulty-sim.js` (1,000 games each for random, spray, biggest-rounds and steady players): a good player (beats 75% of random funds) now lands at 2.4x net, down from 6.4x with the first 100. Then 8 writer agents wrote cards for the 166 failures; 4 fresh agents leak-tested them (79 named correctly with high confidence); 4 rewriters fixed those 79 (32 rewritten, 47 kept as concept-only). Sectors folded into 9 broad groups. Review sheet `data/raw/pitch-cards-04-review.md`.
- **What went wrong:** tests assumed 100 companies and 20 per year; export ran out of placeholder codenames and reused card codenames; a company named "Seed" tripped the name check on the stage label; writers used about 30 sector labels; one writer guessed a source's publish date. The "back the biggest rounds" strategy still earns 6.0x median, so round size still signals the outcome.
- **How it was fixed:** tests updated for the larger dataset; codename list extended and card codenames excluded from placeholders; name checks skip the stage field; sectors mapped to 9 groups; the guessed date replaced with "no date shown". The round-size signal is reported to Tianyun as an open decision (no rule changed).
- **Tianyun's time:**

## 2026-12-09 — Deploy to GitHub Pages
- **What I did:** added a root `index.html` that opens `game/`, removed a stray SEC search page (`im.html`), replaced the school email in all 81 commits (author, committer, and three research-brief files) with Tianyun's GitHub no-reply address, kept the old history in a local backup branch, pushed `main` to https://github.com/2005128Fty/AI-VC-Simulation-Game and turned on Pages (branch `main`, root). Live at https://2005128fty.github.io/AI-VC-Simulation-Game/; every game file served matches the local copy.
- **What went wrong:** no GitHub login was saved on this computer, and the token was shared in the chat.
- **How it was fixed:** the token was used once for the push and the Pages setup and not saved; Tianyun should delete it on GitHub.
- **Tianyun's time:**

## 2026-12-09 — Fix the Share QR code after the deploy
- **What I did:** pointed `game/config.js` at the GitHub Pages address, so the Share QR code and the poster open the live game.
- **What went wrong:** the QR code still opened the old Claude artifact. I had said it would follow the served address without checking `config.js`; Tianyun found it by scanning.
- **How it was fixed:** set the address, checked `gameUrl()` in the browser (plain and with a seed), tests pass; logged as a code bug.
- **Tianyun's time:**
