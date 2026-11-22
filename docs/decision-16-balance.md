# Decision 16: Game balance

**Status:** waiting for Tianyun's choice (2026-11-22)
**Rerun the numbers:** `node scripts/balance-sim.js`

## The problem

With the 100 real companies, a player who picks **completely at random** almost always ends up with a fund far better than real VC funds.

| | Count | Average multiple on an entry check (no follow-ons) |
|---|---|---|
| Big winners (≥ 50x) | 21 | 181x |
| 10x–50x | 13 | 21x |
| 1x–10x | 10 | under 10x |
| Under 1x | 56 | under 1x |

Every year's pool has 3–6 big winners: DoorDash (~1,020x), Robinhood (~500x), Upstart (~390x), GitLab (~350x), and so on. Their returns are real, but they are far too common. The research started from unicorn and IPO lists, so famous winners are over-represented. The mix rule guarantees that at least half the companies fail, but it doesn't limit how many big winners there are.

A single big winner with a $1M check is worth about $181M, which is 1.8x the whole fund on its own. A typical game shows about 10 of them, because each year shows 10 of its 20 companies.

**What we're not changing:** the data itself. The numbers are sourced and verified. Also, 92 of 100 entry prices use the estimate rule (amount ÷ 20% for seed). That's an approved rule and probably reasonable, so it isn't treated as the cause here.

## How the options were tested

Each option was played 400 times with three **no-skill** player styles. All three pick companies at random, so they show what pure luck earns:

- **Picky:** invests in about 30% of deals with random check sizes and never follows on. It deploys only about $13M, so the $80M floor pulls its score down, which is the floor doing its job.
- **Average:** invests in about 60% of deals with random check sizes and makes random follow-on choices.
- **All-in:** invests in every deal and takes full pro rata whenever it can afford it.

"Net" is the net TVPI from the rules (fees and carry taken out). The real 2012 quartile cutoffs **haven't been collected yet**, so 2x and 3x net are only reference lines, not the real benchmarks.

## Results

**Average player** (the main measure; a no-skill player should *not* beat real funds every time):

| Option | What changes | Work | Median net | Funds ≥ 3x net | Funds < 1x net |
|---|---|---|---|---|---|
| **0. Current** | nothing | none | **8.0x** | 97% | 0% |
| **A. Change the framing only** | Make "Did you beat luck?" the headline. Show the historical quartile with a note that this dataset has more famous winners than a real cohort. | UI text | 8.0x | 97% | 0% |
| **B. Max 4 new deals a year** | rules: a deal limit | small code | 10.3x | 97% | 0% |
| **C1. At most 1 big winner in each year's 10 deals** | rules: deal draw | small code | 4.8x | 76% | 1% |
| **C2. At most 2 big winners per game** | rules: deal draw | small code | 3.5x | 58% | 6% |
| **C3. At most 1 big winner per game** | rules: deal draw | small code | **2.0x** | 26% | 13% |
| **D1. +50 researched failures** (pools of 30) | data | ~50 companies of research | 6.0x | 82% | 1% |
| **D2. +100 researched failures** (pools of 40) | data | ~100 companies | 3.7x | 61% | 7% |
| **D3. +200 researched failures** (pools of 60) | data | ~200 companies (stretch-goal size) | 2.3x | 39% | 21% |
| **E. Option-pool dilution, 5% per later round** | rules: new dilution step | small code, plus a source for the 5% | 5.8x | 94% | 0% |
| D1 + C2 | both | ~50 companies + code | 2.7x | 45% | 18% |
| D2 + C1 | both | ~100 companies + code | 2.9x | 49% | 13% |

**The other two styles** (median net):

| Option | Picky | All-in |
|---|---|---|
| 0. Current | 3.1x | 12.0x |
| B. Max 4 deals a year | 6.2x | 10.7x |
| C1. 1 big winner per year | 1.7x | 7.3x |
| C2. 2 big winners per game | 1.2x | 5.9x |
| C3. 1 big winner per game | 0.8x | 3.0x |
| D1. +50 failures | 2.0x | 8.3x |
| D2. +100 failures | 1.3x | 5.7x |
| D3. +200 failures | 0.7x | 3.6x |
| E. 5% pool dilution | 2.4x | 8.6x |

In D1–D3, the extra failures were simulated by copying each year's real failures. Newly researched failures would differ in detail, but the effect on returns should be similar.

## What each option means

- **A. Framing only.** Zero risk and keeps every number true. But the historical quartile would still say "top quartile" to nearly everyone, which teaches the wrong lesson about how hard VC is. Worth doing with any option, not as the only fix.
- **B. Deal limit.** Makes the game *easier*: players put bigger checks into fewer deals and still catch the winners. Not recommended.
- **C. Cap how many big winners are shown.** The data stays exactly as verified; only how often big winners show up changes. A real fund sees maybe one company like this, which is the power-law lesson, so C3 matches the game's story best.
  - **Fairness:** the random funds and the hindsight fund use the same shown deals, so they stay fair.
  - **Cost:** the 10 deals are no longer a plain random draw. That changes "show 10 random companies" in CLAUDE.md section 2, and it needs Tianyun's approval.
  - **Choosing a level:** C1 is mild, C2 is middle, and C3 is strict. After C3, an all-in strategy still reaches about 3x, because investing in everything guarantees catching the one winner. That is a real diversification lesson.
- **D. Research more failures.** The most "honest" fix: the pools would look more like real cohorts. It's also the most expensive and the weakest per hour of work. Even 200 more failures (3× the current dataset) leaves a random player at 2.3x median net. It also pushes the project past the 100-company target, which is a fixed decision.
- **E. Option-pool dilution.** Real founders and VCs also lose ownership when the employee option pool grows, and the rules ignore that. Adding it is more accurate, but the effect is modest. It would need a sourced rate (5% here is only a placeholder) and a rule change.

## Recommendation

**C (a cap on big winners) plus A (framing).** It needs no new research, keeps every verified number unchanged, and is the only cheap option that brings a random player near real-fund levels.

1. **Choose C2 or C3 now.** C3 fits the power-law story best. C2 is gentler if C3 feels too punishing in playtests.
2. **Set the final cap after the 2012 benchmark cutoffs are collected** (already a week 2–4 task). The goal is for the *average* no-skill player to land around the real median. `scripts/balance-sim.js` reruns these numbers in a minute or two.
3. **Add D1 (+50 failures) only if playtesters say the deals still feel too rosy.**

**Definition used for "big winner":** a company whose entry check, without follow-ons, returns 50x or more under the game's rules. The 50x line is a choice and can be changed.
