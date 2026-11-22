# Decision 16: Game balance

**Status:** partly decided. **16a (2026-11-22): at most 5 new companies a year**, now in rules v2.0, the engine, the hindsight fund and the game. Still open: a cap on big winners (C2/C3), and the round-size signal (section 4, point 4).

> **Effect of the 5-deal cap alone** (engine-enforced, 1,000 games per style, net TVPI p10 / median / p90; the 10 deals are drawn the normal way):
> random 3.1 / **7.2** / 14.4 (91% of funds ≥ 3x); spray 3.5 / **7.7** / 15.2 (94%); concentrated (biggest rounds) 5.1 / **9.7** / 14.0 (99%).
> With C3 on top: random 0.5 / **1.7** / 4.1 (21% ≥ 3x, 24% < 1x); spray 0.8 / **1.9** / 4.7; concentrated still 2.9 / **4.8** / 7.3 (89%).
> So the cap alone leaves the game far easier than real funds. The big-winner cap and the round-size signal are what move the numbers. The hindsight fund now respects the cap (at most 5 a year) and takes about 0.3 seconds (max 0.4).
**Rerun the numbers:** `node scripts/balance-sim.js` (about 30 seconds). Full raw output: `logs/balance-sim-output.txt`.
> **Note (later the same day):** `logs/balance-sim-output.txt` now reflects the engine's 5-deal cap and the corrected data (Blue Apron, Cheddar, Tally). The tables below are from the earlier runs. With the cap and the data fixes, part 1's random ("average") player gets 7.0x median net under the current draw, 2.2x under C2 and 1.7x under C3. The data fixes alone changed these by less than 0.2x.
**Nothing has changed** in the engine, `docs/rules.md`, or CLAUDE.md. All constraints below exist only in the simulation script.

> **Correction (follow-up):** the first version of the simulation always put the allowed big winner in **2012**, and usually near the top of that year's list, which made it easier to find and fund. It now goes in a random year, at a random spot in the list. The C rows below are the corrected numbers (C2 for a random player: 3.5x → 2.7x median net; C3: 2.0x → 2.2x). D2 + C1 moved the most, from 2.9x to 4.7x: in the bigger pools, the old draw often left years with no big winner at all. The new draw always shows exactly one per year. Logged in `logs/errors.md`.

---

## 1. The problem

With the 100 real companies, a player who picks **completely at random** almost always ends up with a fund far better than real VC funds.

| | Count | Average multiple on an entry check (no follow-ons) |
|---|---|---|
| Big winners (≥ 50x) | 21 | 181x |
| 10x–50x | 13 | 21x |
| 1x–10x | 10 | |
| Under 1x | 56 | |

Every year's pool has 3–6 big winners (DoorDash ~1,020x, Robinhood ~500x, Upstart ~390x, GitLab ~350x, …). Their returns are real; they are just far too common, because the research started from unicorn and IPO lists. A typical game shows about 10 of them.

## 2. First round of options (no-skill players, 400 games each)

The three player styles here pick companies at random:
- **Picky:** invests in about 30% of deals and never follows on.
- **Average:** invests in about 60% of deals and makes random follow-on choices.
- **All-in:** invests in every deal and takes full pro rata when it can afford it, otherwise skips.

"Net" means net TVPI. The real 2012 quartile cutoffs **are not collected yet**, so 2x and 3x net are only reference lines.

The C options, as simulated, show **exactly** that many big winners: C1 is one in each year, C2 is 2 per game, C3 is 1 per game. Each one is in a random year and at a random spot in the list. An "at most" version, where the big winner might not appear at all, would be harsher.

| Option | Work | Average player: median net | ≥ 3x net | < 1x net | Picky median | All-in median |
|---|---|---|---|---|---|---|
| **0. Current** | none | **8.0x** | 97% | 0% | 3.1x | 12.0x |
| A. Framing only | UI text | 8.0x | 97% | 0% | 3.1x | 12.0x |
| B. Max 4 new deals a year (largest check) | small code | 10.3x | 97% | <1% | 6.2x | 10.7x |
| C1. 1 big winner per year | small code | 5.1x | 80% | 1% | 1.7x | 7.7x |
| **C2. 2 big winners per game** | small code | **2.7x** | 43% | 4% | 1.0x | 4.3x |
| **C3. 1 big winner per game** | small code | **2.2x** | 30% | 10% | 0.7x | 3.2x |
| D1. +50 researched failures | ~50 companies | 6.0x | 82% | 1% | 2.0x | 8.3x |
| D2. +100 researched failures | ~100 companies | 3.7x | 61% | 7% | 1.3x | 5.7x |
| D3. +200 researched failures | ~200 companies | 2.3x | 39% | 21% | 0.7x | 3.6x |
| E. Option-pool dilution 5% per round | code + a source | 5.8x | 94% | <1% | 2.4x | 8.6x |
| D1 + C2 | both | 2.5x | 41% | 16% | 0.7x | 3.6x |
| D2 + C1 | both | 4.7x | 73% | 3% | 1.4x | 6.7x |

## 3. "Invest in every deal" under the current rules: when it runs out of cash

This is the all-in player from section 2. "Ran out" means the first year it couldn't pay a full pro rata offer. "Missed" means the full pro rata it couldn't pay from then on. "Would have returned" means what that missed ownership would have been worth (diluted by later rounds at $0).

| Deals shown | First year a full pro rata couldn't be paid | Missed follow-on after that (p25 / median / p75) | Would have returned (median) | New deals it couldn't afford |
|---|---|---|---|---|
| Current (random draw) | 2015: 44%, 2016: 39%, 2017: 16%, 2018: 1% | $132M / **$189M** / $242M | **$606M** | Out of cash for new deals from 2015 (44% of games) or 2016 (44%); median **10 deals** missed |
| C2 | 2015: 24%, 2016: 27%, 2017: 40%, 2018: 9% | $63M / $92M / $137M | $146M | median 3 deals |
| C3 | 2015: 22%, 2016: 20%, 2017: 46%, 2018: 11% | $49M / $75M / $110M | $86M | median 0 deals |

With the current draw, taking full pro rata in every round of every company would need roughly 2–3× the whole fund, so no $100M fund could do it. Under the current rules, the all-in player runs dry in 2015–2016 and gets carried by the winners it bought early.

## 4. Follow-up: realistic constraints on top of C2 and C3

### The constraints, as simulated

| Constraint | How it works in the simulation |
|---|---|
| **New-deal cap** | At most 4 (or 6) new companies a year, 2012–2016. |
| **Follow-on reserve** | First checks can total at most **$50M** (50% of the $100M fund). Follow-ons can use any cash left, including unused first-check budget. |
| **Single-company cap** | Total invested in one company (first check plus follow-ons) is at most **$10M**: 10% of the **$100M committed fund**, not of the cash left. A follow-on option that would go over $10M is unavailable; there is no "invest up to the cap" option. |
| **LPAC approval** | The player can ask for approval to go over $10M for one company. If approved, the cap is lifted for that company for the rest of the game. Each request uses one of that year's new-deal slots, and with no slot left the player can't ask. Follow-on offers come before new deals, so a request uses a slot before any new deal that year. |

**Fund size used: $100M**, the game's committed fund. Fees are modeled on top of it in net TVPI (paid-in = invested + $20M). If committed capital were counted as $120M including fees, the cap would be $12M.

**Assumptions you need to confirm**, since the brief didn't settle them:
1. **2017–2020 slots.** No new deals happen in these years. The main runs assume each year **still has 4 (or 6) slots usable only for LPAC requests**. The alternative, with no LPAC after 2016, is shown in the last two rows of the tables below. It barely changes the results.
2. **Company cap tested on its own.** With no deal cap there are no slots to use up, so an LPAC request is always possible.
3. **Approval lasts for the rest of the game.** Once approved, it covers every later round for that company.

### The player styles and their LPAC rules

All styles pick companies with **no skill**.

| Style | New deals | Check size | Follow-ons | LPAC rule |
|---|---|---|---|---|
| **Random** | Each shown deal with a 60% chance, up to the deal cap | random allowed size | random among the allowed options | When the $10M cap blocks an option and a slot is free, asks with a **50%** chance |
| **Spray** ("as many as allowed, full pro rata") | Every shown deal it is allowed to, up to the deal cap | random allowed size | full pro rata, else half, else skip | **Always** asks when the cap blocks full or half pro rata and a slot is free |
| **Concentrated** | 2 a year: the shown companies that can take the **largest check** (ties at random) | the largest allowed size (usually $5M) | full, else half, else skip | **Always** asks when blocked and a slot is free |
| *Concentrated-random* (diagnostic) | 2 random shown companies a year | the largest allowed size | full, else half, else skip | Always asks |

The diagnostic style separates two effects: concentrating the money, and choosing the biggest rounds.

### Results: median net, share of funds at ≥ 3x net, share under 1x, how often the player held the big winner, and LPAC use (1,000 games per style)

Each cell shows: **median** · ≥ 3x · < 1x · held a big winner · LPAC used (share of games, average approvals per game).

| Scenario | Random | Spray | Concentrated | Concentrated-random |
|---|---|---|---|---|
| C2, no constraints | **2.7x** · 43% · 5% · 83% · – | **4.2x** · 74% · 1% · 98% · – | **5.2x** · 91% · 1% · 33% · – | 2.0x · 36% · 31% · 36% · – |
| **C2 + all three, cap 4** | **1.7x** · 26% · 26% · 63% · 61% (0.9) | **2.0x** · 32% · 21% · 62% · 90% (1.8) | **5.2x** · 91% · 1% · 33% · 100% (3.3) | 2.0x · 36% · 31% · 36% · 91% (1.9) |
| **C2 + all three, cap 6** | **2.4x** · 39% · 11% · 76% · 71% (1.2) | **2.9x** · 48% · 5% · 82% · 97% (2.1) | **5.2x** · 91% · 1% · 33% · 100% (3.3) | 2.0x · 36% · 31% · 36% · 91% (1.9) |
| C3, no constraints | **2.2x** · 30% · 12% · 59% · – | **3.1x** · 51% · 1% · 90% · – | **4.8x** · 89% · 1% · 18% · – | 1.7x · 27% · 36% · 19% · – |
| **C3 + all three, cap 4** | **1.4x** · 17% · 35% · 39% · 54% (0.7) | **1.6x** · 19% · 30% · 38% · 88% (1.7) | **4.8x** · 89% · 1% · 18% · 100% (3.4) | 1.7x · 27% · 36% · 19% · 89% (1.8) |
| **C3 + all three, cap 6** | **1.9x** · 25% · 18% · 51% · 70% (1.0) | **2.2x** · 30% · 10% · 58% · 97% (2.0) | **4.8x** · 89% · 1% · 18% · 100% (3.4) | 1.7x · 27% · 36% · 19% · 89% (1.8) |
| C3 + deal cap 4 only | 1.4x · 16% · 35% · 39% | 1.6x · 20% · 29% · 40% | 4.8x · 89% · 1% · 18% | 1.7x · 27% · 36% · 19% |
| C3 + deal cap 6 only | 1.9x · 26% · 18% · 51% | 2.3x · 33% · 9% · 59% | 4.8x · 89% · 1% · 18% | 1.7x · 27% · 36% · 19% |
| C3 + reserve only | 2.2x · 30% · 12% · 59% | 3.1x · 51% · 1% · 90% | 4.8x · 89% · 1% · 18% | 1.7x · 27% · 36% · 19% |
| C3 + company cap with LPAC only | 2.2x · 31% · 11% · 60% · 74% (1.2) | 3.2x · 54% · 1% · 90% · 95% (1.6) | 4.8x · 89% · 1% · 18% · 100% (3.4) | 1.7x · 27% · 36% · 19% · 89% (1.8) |
| C3 + all three, cap 4, no LPAC after 2016 | 1.4x · 15% · 35% · 39% · 22% (0.2) | 1.6x · 17% · 30% · 38% · 46% (0.5) | 4.7x · 91% · 1% · 18% · 94% (1.8) | 1.7x · 22% · 36% · 19% · 58% (0.8) |
| C3 + all three, cap 6, no LPAC after 2016 | 1.9x · 23% · 18% · 51% · 29% (0.3) | 2.3x · 32% · 9% · 58% · 61% (0.8) | 4.7x · 91% · 1% · 18% · 94% (1.8) | 1.7x · 22% · 36% · 19% · 58% (0.8) |

The big winner was shown in 100% of games in every scenario: under C2 and C3 it is always in the deal list.

### Full distribution of net TVPI

Percentiles p5 · p10 · p25 · **p50** · p75 · p90 · p95:

| Scenario | Random | Spray |
|---|---|---|
| C2, no constraints | 1.0 · 1.2 · 1.8 · **2.7** · 4.4 · 6.9 · 8.9 | 1.7 · 2.1 · 3.0 · **4.2** · 6.3 · 8.7 · 10.9 |
| C2 + all three, cap 4 | 0.3 · 0.5 · 1.0 · **1.7** · 3.1 · 5.0 · 7.3 | 0.4 · 0.6 · 1.1 · **2.0** · 3.6 · 6.0 · 7.8 |
| C2 + all three, cap 6 | 0.7 · 1.0 · 1.5 · **2.4** · 3.9 · 5.9 · 8.0 | 1.0 · 1.2 · 1.8 · **2.9** · 4.7 · 7.3 · 9.4 |
| C3, no constraints | 0.7 · 0.9 · 1.4 · **2.2** · 3.3 · 4.8 · 6.8 | 1.4 · 1.6 · 2.3 · **3.1** · 4.3 · 6.3 · 8.1 |
| C3 + all three, cap 4 | 0.3 · 0.4 · 0.7 · **1.4** · 2.3 · 3.6 · 5.4 | 0.4 · 0.5 · 0.9 · **1.6** · 2.6 · 4.0 · 6.2 |
| C3 + all three, cap 6 | 0.5 · 0.7 · 1.2 · **1.9** · 3.0 · 4.4 · 5.9 | 0.8 · 1.0 · 1.4 · **2.2** · 3.3 · 5.0 · 7.0 |
| C3 + deal cap 4 only | 0.3 · 0.4 · 0.7 · **1.4** · 2.3 · 3.6 · 5.2 | 0.4 · 0.5 · 0.9 · **1.6** · 2.6 · 4.0 · 6.1 |
| C3 + deal cap 6 only | 0.5 · 0.7 · 1.2 · **1.9** · 3.0 · 4.4 · 6.2 | 0.8 · 1.0 · 1.5 · **2.3** · 3.4 · 5.2 · 7.0 |
| C3 + reserve only | same as C3 with no constraints | same as C3 with no constraints |
| C3 + company cap with LPAC only | 0.7 · 1.0 · 1.4 · **2.2** · 3.3 · 4.9 · 6.7 | 1.3 · 1.6 · 2.3 · **3.2** · 4.3 · 6.4 · 7.9 |

Concentrated, which is the same in every C2 row and every C3 row: C2 2.5 · 3.1 · 4.0 · **5.2** · 6.6 · 9.0 · 10.0; C3 2.3 · 2.9 · 3.8 · **4.8** · 5.8 · 7.3 · 8.9.
Concentrated-random: C2 0.1 · 0.3 · 0.7 · **2.0** · 3.8 · 6.8 · 8.6; C3 0.1 · 0.2 · 0.6 · **1.7** · 3.1 · 4.6 · 6.8.

**Distribution as shares of funds**, for the two "all three, cap 6" scenarios (the other scenarios are in `logs/balance-sim-output.txt`):

| | < 0.5x | 0.5–1x | 1–2x | 2–3x | 3–5x | 5–10x | ≥ 10x |
|---|---|---|---|---|---|---|---|
| C2 + all, cap 6: random | 2% | 8% | 28% | 23% | 23% | 14% | 2% |
| C2 + all, cap 6: spray | <1% | 5% | 24% | 23% | 26% | 18% | 5% |
| C2 + all, cap 6: concentrated | <1% | <1% | 2% | 7% | 39% | 48% | 5% |
| C3 + all, cap 6: random | 5% | 13% | 34% | 23% | 17% | 7% | 1% |
| C3 + all, cap 6: spray | 1% | 9% | 34% | 26% | 20% | 8% | 2% |
| C3 + all, cap 6: concentrated | <1% | <1% | 2% | 8% | 45% | 42% | 2% |

### What the follow-up shows

1. **The deal cap is the only constraint that matters.** Under C3, a cap of 4 moves the random player's median from 2.2x to 1.4x and the spray player's from 3.1x to 1.6x. A cap of 6 moves them to 1.9x and 2.3x. With a cap of 4, about a third of no-skill funds lose money.
2. **The 50% reserve changes nothing.** The 50% round limit already keeps checks small: the average allowed check across the 100 companies is $0.87M. Even the spray player spends a median of only $36.5M on first checks (maximum $56M), so the $50M limit almost never binds. A spray player using the largest allowed check every time spends a median of $52M; the reserve trims that to $50M, and its results don't change (median 4.3x either way).
3. **The $10M company cap with LPAC changes almost nothing.** LPAC approval is almost always available. The spray player used it in 88–97% of games, and the concentrated player in every game, about 3.4 times each. Approval only costs a slot, and players have spare slots, especially in 2017–2020. Even with no LPAC after 2016, results barely move. If you want the cap to bite, approvals would need to be scarcer (for example, at most 1–2 per game). That variant hasn't been simulated.
4. **A new problem: "back the biggest rounds" beats everything, without skill.** The concentrated player gets 4.8–5.2x median and 89–91% of funds at ≥ 3x. No constraint touches it. It holds the big winner in only 18–33% of games. Given the same budget, a player picking companies at random gets 1.7–2.0x. The difference comes from round size, which is printed on the pitch card ("Raising $X at $Y post-money").

   | Entry round size | Companies | Median multiple | Under 1x | ≥ 10x |
   |---|---|---|---|---|
   | Under $2M | 33 | 0.1x | 61% | 33% |
   | $2–5M | 34 | 0.5x | 62% | 29% |
   | $5–10M | 14 | 8.4x | 43% | 43% |
   | $10M and up | 19 | 5.0x | 47% | 37% |

   In this dataset, small rounds fail more often: 61–62% under 1x, compared with 43–47% for rounds of $5M or more. The big-round companies that succeed usually return 10x or more, and C2 and C3 don't cap those 10x–50x winners. The concentrated player puts $5M plus full pro rata into exactly these companies. Real large rounds may well fail less often, but here one visible number is enough to win the game.

## 5. Hindsight fund

- **Brute-force check:** still passes (25 of 25 engine tests pass; nothing in the engine changed).
- **Time on real games** (30 games each, current rules): current random draw median 147 ms, max 280 ms; C2 median 47 ms, max 161 ms; C3 median 39 ms, max 157 ms.
- **The hindsight fund doesn't know the new constraints yet.** If any are adopted, it must be rebuilt, and its brute-force test extended, before the hindsight comparison is fair:
  - the deal cap adds a per-year count limit
  - the reserve adds a second budget
  - the company cap and LPAC limit which follow-on plans are allowed, and use slots in later years
  - Expect it to be slower. It has to be re-timed then.

## 6. Recommendation (updated)

1. **Keep C2 or C3.** Under C2 a random player gets 2.7x; under C3, 2.2x.
2. **If you want one realistic constraint, use the deal cap. 6 a year is the gentler choice.** C3 + cap 6 puts a random player at 1.9x median (25% at ≥ 3x, 18% under 1x). Cap 4 is harsher: about a third of no-skill funds lose money.
3. **The reserve and the LPAC rule are for teaching only. They don't change balance.** Add them only if the lesson is worth the extra screens. The LPAC rule would need scarcer approvals to matter.
4. **Fix the round-size signal before choosing the final cap.** Otherwise, "back the biggest rounds" is a winning strategy that needs no skill. Options to simulate next:
   - (a) also cap the 10x–50x winners shown
   - (b) research well-funded failures, meaning companies with entry rounds of $5M or more that shut down or sold below their funding, so that big rounds fail about as often as small ones
   - (c) both
5. **Set the final cap level after the 2012 benchmark cutoffs are collected.**
