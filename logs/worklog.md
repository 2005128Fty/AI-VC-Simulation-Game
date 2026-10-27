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
