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
