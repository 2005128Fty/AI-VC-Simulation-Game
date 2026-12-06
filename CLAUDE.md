# CLAUDE.md — Power Law (VC Fund Simulation Game)

## 0. Read This First

You are helping Tianyun build **Power Law**, a VC fund simulation game. This is her final project for a course on managing agentic AI. Tianyun is the manager: she sets the rules and makes the decisions. You do the research, writing, and coding.

**At the start of every session:**
1. Read this file and `PROGRESS.md`. If `PROGRESS.md` does not exist, create it as a checklist based on the milestones in section 8.
2. Pick one task from `PROGRESS.md`, or do the task Tianyun gives you.
3. Finish it, run `scripts/validate.js` or the tests, update `PROGRESS.md` and `logs/worklog.md`, and commit.

**Communication:**
- Keep updates short and in plain language.

**Stop and ask Tianyun before you:**
- Change `docs/rules.md` or anything in section 11
- Research more than the first batch of 20 companies (she reviews it first)
- Write more than the first 10 pitch cards (she approves the style first)
- Use a data source that is not listed in section 3
- Act on any rule here that is unclear

## 1. Overview

**What it is:** A browser game where the player runs a $100M venture fund. From 2012 to 2016, the player sees anonymous pitch cards from real US startups and decides whether to invest and how much. From 2017 to 2020, they decide on follow-on investments. Then the game jumps to 2026 and reveals each company's real outcome. The player sees their fund's returns, how they compare to real VC funds from the same vintage, how they rank against 1,000 random funds, and which real investors backed each company.

**Goals:**
1. Playable and fun. A full game should take 15–20 minutes.
2. Accurate. Every number has a source, and every estimate is labeled.
3. Shows real VC mechanics: ownership, dilution, follow-ons, reserves, lock-ups, power law, and TVPI/DPI/IRR.
4. Free to host on GitHub Pages, so there is a link for Tianyun's resume.

**Done means:** 300 verified companies (about 60 per entry year, 2012–2016: the first 100 plus 200 failures, approved by Tianyun 2026-12-01), every game mechanic working, fund math confirmed by an independent spreadsheet check, and at least 2 players have playtested it.

## 2. Game Rules

**Fund setup**
- Fund size: $100M.
- The game shows gross returns, plus a simple net TVPI for the benchmark comparison.
- New investments happen only from 2012 to 2016 (the investment period).
- Follow-on offers happen in any year from 2013 to 2020 when a portfolio company raises. 2017–2020 have only follow-ons.
- No recycling: cash from exits can't be invested again.
- All companies are valued as of 2026.

**Each turn (one year)**
- Show 10 random companies whose entry round happened that year. Each year has a pool of about 60 companies, so every game is different. The player can back at most 5 new companies a year (follow-ons don't count).
- Check sizes are $250K, $500K, $1M, $2M, $3M, or $5M. A check can't be more than 50% of the round or more than the cash left. Small rounds stay in the pools (removing them would break the mix rule).
- The entry round is the company's first institutional round. If no check size fits it (the round is under $500K), use the next round as the entry round, and the company goes in that round's year pool.
- Entry price is the real round's post-money valuation, so ownership = check ÷ post-money.
- At the start of each year, show follow-on offers for any portfolio company raising a new round that year. The options are full pro rata, half pro rata, or skip. A follow-on option needs enough cash for it.
- A round in the same year as the entry round is offered at the start of the next year.
- When a company exits, its follow-on offers stop (real VCs know when their companies exit). Outcomes are still only shown in 2026.
- Always show "Invested so far: $X of $80M" (first checks plus follow-ons). At the start of the 2016 turn, which is the last year for new deals, warn the player if they have invested less than $40M. There is no yearly target, so players can keep money for follow-ons. The warning never blocks a choice.

**Ownership math (one formula for every round)**
```
new_ownership = old_ownership × (1 − round_amount / post_money) + amount_invested / post_money
pro_rata_amount = old_ownership × round_amount   // investing this keeps ownership the same
```
Rounds after 2020, including the IPO raise, are applied automatically with amount_invested = 0.

**Outcomes (revealed in 2026)**
- **IPO:** The fund can't sell until the lock-up ends. The lock-up end date is the actual date from the company's filings (usually 180 days after the IPO): the first day the locked-up pre-IPO shares may be sold. If the lock-up is released in steps, use the date the last shares are released. If the date can't be found, use 180 days after the IPO. Lock-ups on shares bought in the IPO, and company trading-window rules, don't count. Proceeds = final ownership × market cap at the close on the first trading day on or after the lock-up end date (closing price × shares outstanding). Cash comes back in the year the lock-up ends. If that price can't be found, use the IPO price and flag it as an estimate. If the lock-up hasn't ended when the data is collected, use the latest closing price on that date, count it as unrealized value in 2026, and flag it as an estimate.
- **Acquired:** proceeds = final ownership × acquisition price. Cash comes back in that year. If the acquirer filed the price with the SEC, use that filing's price, because press headlines often include retention bonuses.
- **Shut down:** proceeds = 0.
- **Still private:** value = final ownership × last post-money × haircut (see section 3). This counts as unrealized value in 2026.
- No liquidation preferences in v1. They are a stretch feature.

**Scoring**
- TVPI = (realized + unrealized) ÷ max(invested, $80M)
- DPI = realized ÷ max(invested, $80M)
  - The $80M floor stops a player from investing a little in one winner and leaving the rest unused.
- IRR from yearly cash flows, 2012–2026. IRR doesn't use the $80M floor, because unused cash has no cash flow.
- Power-law stats: the share of total value that came from the best deal, and the number of deals that returned the whole fund
- **Historical benchmark:** compare the player's fund to real US VC funds of vintage 2012, and show which quartile the player lands in: top quartile, above median, below median, or bottom quartile.
  - The benchmark cutoffs come from public reports, such as Cambridge Associates, Carta, or free PitchBook summaries, with a source for each number. Never use numbers from memory.
  - Real fund benchmarks are net of fees and carry, so the quartile is based on a simple net TVPI:
  ```
  paid_in  = max(invested, 80M) + 20M             // 2% fee × $100M × 10 years
  carry    = 0.2 × max(0, total_value − paid_in)
  net_TVPI = (total_value − carry) / paid_in
  ```
  - Example end screen: *"Your fund: 3.1x net TVPI → Top quartile vs. 2012 US VC funds (top-quartile cutoff: X.Xx)"*
- **Random benchmark:** the player's percentile rank against 1,000 simulated random funds with the same budget. Each random fund sees the same deals and makes the same number of new investments per year with the same check sizes as the player. Only the companies are random. A random fund never picks the same company twice in a year, and it skips a check that no company left can take under the 50% limit. The historical benchmark answers "Would you be a good VC?" This one answers "Did you beat luck?"
- **Hindsight fund:** the best possible result from the deals the player was shown, shown for comparison.

## 3. Data Plan

**Universe:** US startups whose entry round happened from 2012 to 2016. The entry round is the first seed or Series A in which outside investors put money in, or the next round if that one is under $500K (section 2). Angel rounds, convertible notes, and SAFEs count. Accelerator deals, such as YC's standard investment, never count as the entry round. Debt (venture loans, credit lines) never counts: not for the entry round, the round list, or total funding. A company counts as US if its HQ was in the US on the entry round's date; if sources disagree, it counts as US if it filed a Form D for that round.

**Press vs SEC amount:** if a round's press amount and its Form D amount sold differ, use the SEC amount (Tianyun, 2026-12-05). **Rounds raised in several closings:** the amount is the final total from the SEC filings or IPO prospectus, and the date is the first announcement (subject to the round-date rule). Pre-IPO convertible notes that convert at the IPO count as an equity round at their conversion price, applied automatically like other post-2020 rounds.

**Round dates:** use the date the round was first reported in the press. Use the SEC filing date (Form D first sale) when there was no press report, or when the press date is more than 6 months after the SEC first-sale date. If only the year is known, record month 01 with `date_estimated: true` and a note. If there's no Form D and no contemporary press report, use the earliest date a source supports.

**Total funding** counts only money the company actually received. Announced amounts that were never delivered are left out. (Example: SoftBank announced $240M for Brandless, but only about $100M arrived.) The target is 300 companies, about 60 per entry year: the first 100, plus 200 companies that shut down or exited for less than their total funding (Tianyun, 2026-12-01, so a good player lands near 2–3x net). The added failures should raise entry rounds about as large as the winners' (roughly 40% at $5M or more), so round size doesn't signal the outcome.

**Mix rule:** Each year's pool should look like a real early-stage cohort. At least half the companies must have shut down or exited for less than their total funding. Research failures as carefully as successes. Otherwise the game is too easy and the data has survivorship bias. The only outcome types are IPO, acquired, shut down, and still private.

**Where to find candidates:**
- **Successes:** unicorn lists, IPO lists, large acquisitions
- **Acquisitions:** acquisition news; YC companies marked "Acquired"
- **Failures:** YC directory companies marked "Inactive" (batches 2012–2016), startup post-mortem collections, shutdown news

**Where to find the numbers:** Wikipedia, company press releases, tech news, SEC S-1 filings (these list pre-IPO round history), SEC Form D filings, acquisition announcements, and historical stock prices for lock-up end dates (or the latest closing price, if the lock-up hasn't ended). News articles that cite PitchBook or Crunchbase count as normal public sources: use their numbers directly, with no secondhand flag. Never access paid databases (PitchBook, Crunchbase Pro) directly. Free Crunchbase pages can only be a secondary source. Forge Global's public company pages (for example `forgeglobal.com/shyp_stock/`) are an allowed source for post-money values: check them before using the estimate rule.

**Estimation rules (use only when the real number isn't public; always flag as estimates):**
- **Unknown post-money:** post-money = max(round amount ÷ standard dilution, previous round's post-money + round amount). Standard dilution: seed 20%, Series A 22%, Series B 18%, Series C and later 15%. The second term stops estimates from creating fake down rounds. Use only amount ÷ dilution if a source says it was a down round, and cite it. **Cap:** an estimated post-money can't be higher than the next reported round's pre-money, unless that next round was a reported down round.
- **Debt and equity mixed with no reported split:** treat the whole round as equity and flag it (`total_funding_estimated: true`).
- **Post-money reported only as a range:** use the midpoint and flag it as an estimate (`post_money_basis: "range_midpoint"`).
- **Convertible note or SAFE:** use the valuation cap as the post-money if it's reported (`post_money_basis: "valuation_cap"`); otherwise use the post-money rule above. Flag both as estimates.
- **Product shut down and the team joined another company, with no reported price:** a shutdown ($0). **Buyer took only the assets, technology or platform (with or without staff), no reported price:** also a shutdown ($0) (Tianyun, 2026-12-05). The 0.5× rule below applies only when sources say the company itself was acquired. If an outcome can't be sourced at all, skip the company.
- **Acquisition price:** use the acquirer's SEC filing when there is one (the gross consideration, excluding retention, not net of cash acquired). If the price is undisclosed, use 0.5× total funding (`value_basis: "funding_0_5x"`; a failure), because big exits are usually announced. If sources suggest a good outcome, use the reported range. If sources give only an upper limit ("less than $10M"), use the lower of that limit and 0.5× total funding (`"upper_bound"`).
- **Round amount not reported:** it may be worked out from reported totals when the totals and the other rounds are sourced (`"amount_estimated": true`).
- **Missing round between entry and exit:** use the same post-money rule for that stage.
- **Still-private companies:** use the last post-money valuation. If the last round was before 2022, apply a 50% haircut.
- **Lock-up end date:** from the company's filings (last release if stepped). If it can't be found, use 180 days after the IPO (`lockup_basis: "default_180"`).
- **Lock-up price:** the close on the first trading day on or after the lock-up end date. If it can't be found, use the IPO price.
- **Lock-up not ended when the data is collected:** use the latest closing price on the collection date. This counts as unrealized value in 2026.

**Company record (JSON):**
```json
{
  "id": "c0142",
  "real_name": "…",
  "founded": 2011,
  "hq": "San Francisco, CA",
  "sector": "Consumer / Marketplace",
  "entry_round_index": 0,
  "rounds": [
    {"date": "2013-05", "type": "Series A", "amount": 8000000,
     "post_money": 40000000, "post_money_estimated": false,
     "post_money_basis": "reported",
     "leads": ["…"], "sources": ["https://…"]}
  ],
  "outcome": {"type": "acquired", "year": 2019, "value": 250000000,
              "estimated": false, "sources": ["https://…"]},
  "real_investors": ["…"],
  "pitch_facts": [{"date": "2013-03", "metric": "monthly active users", "value": "250,000",
                   "quote": "…", "sources": ["https://…"]}],   // facts dated before the entry round, for the pitch card
  "pitch_card": { … },
  "verification": {"status": "verified", "notes": ""}
}
```

**IPO outcome record:**
```json
"outcome": {"type": "ipo", "ipo_date": "2019-11", "lockup_end": "2020-05",
            "value": 5200000000, "value_basis": "lockup_close",
            "estimated": false, "sources": ["https://…"]}
```
`value_basis` is one of:
- `lockup_close`: market cap at the close on the first trading day on or after the lock-up end date (record that day as `price_date`). Realized in the lock-up end year.
- `ipo_price`: the fallback when the lock-up close can't be found. Realized in the lock-up end year. `estimated: true`.
- `latest_close`: the lock-up hasn't ended when the data is collected. Market cap at the latest close on the collection date. Unrealized in 2026. `estimated: true`, and add `"price_date": "YYYY-MM-DD"` (the collection date).

**Verification status** is one of: unverified, verified, mismatch, unsupported. Only records that are verified, or verified with labeled estimates, go into the game.

**Benchmark record (`data/benchmarks.json`):**
```json
{"vintage": 2012, "metric": "net_TVPI",
 "bottom_quartile_cutoff": null, "median": null, "top_quartile_cutoff": null,
 "as_of": "…", "source": "https://…"}
```

## 4. Pitch Cards

**Format (approved by Tianyun 2026-11-22): short and flippable.**
```json
"pitch_card": {
  "codename": "Project Falcon",
  "year": 2013, "stage": "Series A", "region": "SF Bay Area", "sector": "…",
  "hook": "…",            // one line (≤ 15 words) that makes an investor want to read on
  "problem": "…",         // then 2–3 short lines chosen from problem, product, team, traction
  "product": "…",
  "traction": "…",        // only facts from on or before the round date
  "terms": "Raising $8M at a $40M post-money valuation",
  "sources": [{"field": "traction", "claim": "…", "date": "YYYY-MM", "url": "https://…"}]
}
```
- Hook + lines: **40–60 words** (terms not counted). `validate.js` checks the fields and the length.
- No risk line and no separate business-model line; fold the business model into `product` when it matters.
- It should read like a pitch someone wants to read: plain, short sentences.

**Flip design (in the game):**
- **Front:** the round size ("Raising $X at a $Y post-money valuation", with *est.* when estimated), the hook, and the check-size buttons.
- A **"See pitch"** button flips the card to the **back:** stage, sector, region and founded year, the hook, and the 2–3 lines, with a **"Back to terms"** button.
- The player can flip back and forth before investing. It works with a tap, a click, or the keyboard (Tab to the button, then Enter or Space); focus moves to the button on the other side, and the hidden side can't be tabbed into. Reduced-motion users get an instant swap.

**No-hindsight rules:**
- No company, product, founder, investor or accelerator names. Describe the team by roles and skills, never by a decodable famous earlier company.
- No facts from after the round date.
- **Companies in stealth or pre-launch at the round** (decided 2026-11-22): write the card as the pitch investors would have heard then. Sources published after the round may describe only the idea and plan; no traction, revenue, launch results or later funding. These cards carry `"pitch_time": true` (and `"later_sources": true` when they use later sources) and are marked in the review file.
- No famous slogans or other unique identifying details. Generalize famous numbers (prices, backer counts, founder quotes).
- Failures get the same template and tone as successes. A card should not make a failure look obviously weak.

**Leak test:** a separate session reads each card (only what the player sees) and tries to guess the company. Rewrite cards it guesses with high confidence through wording that can be generalized. Cards that stay recognizable because of their concept or famous round size are kept (Tianyun's decision, 2026-11-22: human players will recognize far fewer than an AI tester). Style guide and lessons: `docs/pitch-card-style.md`.

## 5. Technical Setup

- Plain HTML, CSS, and JavaScript, with no build step. Chart.js loads from a CDN.
- Game logic goes in `engine.js` as pure functions with no screen code, so it can be tested in Node.
- Game data is exported to `data.js` (`window.COMPANIES = …`, `window.BENCHMARKS = …`). This lets `index.html` open directly from the computer without a server.
- Use a seeded random number generator, so a seed can replay the exact same game.
- Host on GitHub Pages.

**Folder structure:**
```
power-law/
  CLAUDE.md             # this file: always loaded
  PROGRESS.md           # task list and status, updated every session
  docs/rules.md         # game rules (Tianyun owns this file)
  data/candidates.csv   # long list of companies
  data/raw/batch-NN.json
  data/companies.json   # master dataset
  data/benchmarks.json  # historical VC fund benchmarks
  scripts/validate.js   # checks schema, sources, number logic
  scripts/merge.js
  scripts/export.js     # builds game/data.js from verified records only
  game/index.html  engine.js  ui.js  style.css  data.js
  tests/engine.test.js
  checks/math-check.xlsx  # independent spreadsheet recalculation of one game
  logs/worklog.md  logs/spotcheck.csv  logs/errors.md
```

## 6. Engine Pseudocode

```
CHECK_SIZES = [250K, 500K, 1M, 2M, 3M, 5M]
FLOOR = 80M          // scoring floor for TVPI, DPI, net TVPI (not IRR)

newGame(companies, config, seed):
  state = {year: 2012, cash: 100M, invested: 0, holdings: [], shown: {},
           cashflows: {}, realized: {}, unrealized: 0, rng: seeded(seed)}
  pools = group companies by entry-round year     // small rounds stay in

offerYear(h, round):
  // a round in the same year as entry is offered the next year
  return max(round.year, h.entry_year + 1)

startTurn(state):
  offers = for each holding h, each round r after h's entry round
           with offerYear(h, r) == state.year and state.year ≤ 2020
           and r.type != "IPO":            // IPO raises are never offered
             pro_rata = h.own × r.amount
             options  = [full: pro_rata, half: 0.5 × pro_rata, skip: 0],
                        keeping only those ≤ state.cash
           // exited companies have no more rounds, so their offers just stop
  deals  = state.year ≤ 2016 ? sample(pools[state.year], 10, rng) : []
  shown[state.year] = deals                       // for random funds and hindsight
  tracker = "Invested so far: $" + state.invested + " of $80M"
  warning = state.year == 2016 and state.invested < 40M   // never blocks
  return {offers, deals, tracker, warning}

invest(state, company, check):
  require check in CHECK_SIZES, check ≤ state.cash, check ≤ 0.5 × entry.amount,
          fewer than 5 new companies already this year
  holdings.add({id, entry_year, own: check / entry.post_money, invested: check})
  cash −= check; invested += check; cashflows[year] −= check

applyRound(state, h, round, amountIn):
  require amountIn ≤ state.cash
  h.own = h.own × (1 − round.amount / round.post_money) + amountIn / round.post_money
  h.invested += amountIn; cash −= amountIn; invested += amountIn
  cashflows[state.year] −= amountIn    // the year the player pays (offerYear)

endTurn(state):
  any offer the player skipped → applyRound(state, h, r, 0)
  any IPO raise dated this year  → applyRound(state, h, r, 0)
  year += 1
  if year > 2020: fastForward(state)

fastForward(state):
  // no recycling: exit proceeds never add to state.cash
  for each holding h:
    apply all rounds after 2020 (including the IPO raise) with amountIn = 0
    ipo, value_basis lockup_close or ipo_price
             → realized at year(outcome.lockup_end): h.own × outcome.value
    ipo, value_basis latest_close
             → unrealized at 2026: h.own × outcome.value
    acquired → realized at outcome.year: h.own × outcome.value
    shutdown → 0
    private  → unrealized at 2026: h.own × last_post_money × haircut
    realized and unrealized amounts are also added to cashflows[year]

metrics(state):
  scored  = max(invested, FLOOR)
  TVPI    = (Σ realized + unrealized) / scored
  DPI     = Σ realized / scored
  IRR     = bisection: find r where Σ cf[y] / (1+r)^(y−2012) = 0, y = 2012…2026
            (actual cash flows, no floor)
  netTVPI = formula in section 2, with paid_in = max(invested, FLOOR) + 20M
  quartile = lookup netTVPI in benchmarks[2012]
  top-deal share = best deal's value / total value
  fund returners = deals with proceeds ≥ 100M
  every number based on an estimate keeps its flag

randomBenchmark(state, n = 1000):
  for i in 1..n, with its own seeded rng (seed, i):
    same deals as the player (state.shown)
    each year: same number of new investments, same check sizes as the player
      each check → a random shown company that can take it under the 50% limit,
                   never the same company twice in a year; skip if none can
    each follow-on offer → random among the affordable full / half / skip
  → player's percentile by TVPI (with the floor)

hindsight(state):
  best possible TVPI (with the floor) from the deals in state.shown,
  under the same rules (check sizes, 50% limit, 5 new companies a year, cash, follow-ons)
```

**Tests:**
- Pro rata keeps ownership the same
- Skipping a round dilutes correctly
- A round in the same year as entry is offered the next year, and its cash flow lands in the year the player pays
- An IPO raise before 2021 is never offered and dilutes the fund with $0
- Only allowed check sizes are accepted, including $250K and $500K, and the 50% limit holds
- IRR on a known cash flow example
- IRR ignores the $80M floor
- TVPI, DPI, and net TVPI use max(invested, $80M) (example: $50M invested, $120M value → 1.50x TVPI, 1.16x net)
- IPO cash lands in the lock-up end year, not the IPO year
- IPO with `latest_close` counts as unrealized in 2026
- Exit proceeds don't add to cash (no recycling)
- The 2016 warning shows when invested < $40M and never blocks a choice
- Net TVPI formula on a known example
- Cash can never go negative
- Random funds use the player's number of deals and check sizes per year, with no repeated company
- Estimate flags carry through to the results

## 7. Agent Workflow

**Research loop:**
```
for each batch of 20 candidates:
  research rounds + outcome → data/raw/batch-NN.json (every number with a URL)
  run validate.js → fix errors
  FRESH subagent (one that didn't do the research): verify the game-driving numbers → set status
  merge verified records into companies.json
  report counts by year and outcome type, and check the mix rule
```

**Verification scope (to save usage):**
- A fresh subagent that didn't do the research checks only the numbers that drive the game: the entry round's amount and post-money, and the outcome's type, value, and date (for IPOs, the lock-up price, its date, and shares outstanding). It also checks every item listed under "weak spots" in the batch review sheet.
- All other numbers stay as researched. `validate.js` still checks every record in full.
- A record counts as `verified` once those checks pass. Any correction is logged in `logs/errors.md` with its type.

**Rules for you:**
- Never invent a number or a URL. If a number can't be found, write null and add a note.
- Every estimate uses the rules in section 3 and is flagged.
- Don't use paywalled sources, and don't hit websites too fast.
- Keep real names out of pitch card fields. `validate.js` checks for this.
- A task is not done until validation or tests pass.
- If something is unclear, ask instead of guessing.
- Log every error with its type: invented number, bad source, wrong date, wrong outcome, hindsight leak, or code bug.
- **Math check:** A separate session builds a spreadsheet from `docs/rules.md` (not from `engine.js`), recalculates one complete game, and compares TVPI, DPI, IRR, and net TVPI with the game's results. Any difference is logged as a code bug.

**Tianyun's checkpoints (she does these herself; don't do them for her):**
1. Approves `docs/rules.md` before any code is written.
2. Fully reviews the first batch of 20 before scaling up.
3. Spot-checks 10–15% of records each week and logs the results in `logs/spotcheck.csv`.
4. Approves the card style after the first 10 cards.
5. Checks the benchmark numbers against their sources.
6. Playtests every milestone.
7. Researches 5 companies by hand in week 1 and times herself. This is the baseline for showing the project is impossible without AI, so don't help with it.

## 8. Milestones

Track status in `PROGRESS.md`.

| Week | Work | Deliverable |
|---|---|---|
| 1 | Draft `docs/rules.md` from section 2 for Tianyun to approve. Set up the repo and data schema. Run a pilot batch of 20. | Approved rules; pilot data |
| 2–4 | Research 100 companies (about 20 per entry year); verification runs alongside. Collect benchmark data. | 100 verified by week 3 |
| 10+ | Add 200 failures (about 40 per entry year), batches of 20; re-run the balance simulation after each batch | 300 verified |
| 3–4 | Engine with tests, plus the simplest playable version (100 companies, invest and reveal) | Working game |
| 4–5 | Pitch cards and leak tests | All cards approved |
| 5–7 | Follow-ons, lock-ups, IRR/DPI/net TVPI, benchmark quartile, power-law chart, random-fund benchmark, reveal screen | v1 complete |
| 8–9 | Playtests (at least 2 players), fixes, spreadsheet math check, deploy | Live link |
| 10 | Tianyun prepares the presentation from the logs | Slides |

**Stretch features:** liquidation preferences, a shared leaderboard, a China mode, and a short market briefing at the start of each year (2012–2016) about what investors were excited about at the time, written without hindsight.

## 9. Logging

After every task, add an entry to `logs/worklog.md`:
- Date and task
- What you did
- What went wrong
- How it was fixed
- Tianyun's time (leave blank; Tianyun fills this in)

Log every error in `logs/errors.md` with its type (see section 7).
Do not edit `logs/spotcheck.csv`. Tianyun fills it in.

## 10. Known Risks

- Valuations and lock-up prices are often missing. Use the estimation rules in section 3 and flag them.
- Sources may not support the number. Never skip the verification step.
- Failures are easy to under-sample. Check the mix rule after every batch.
- Pitch cards may reveal the company. Run the leak test on every card.
- If time runs short, finish the 100-company version before adding features.

## 11. Fixed Decisions

Do not change these without Tianyun's approval:
- Still-private companies: last post-money valuation, with a 50% haircut if the last round was before 2022
- Acquisition price: the acquirer's SEC filing when there is one; if undisclosed, 0.5× total funding (or a lower reported upper limit; a reported range if sources suggest a good outcome). An asset-only sale with no price is a $0 shutdown (2026-12-05)
- Round dates: the first press report, or the SEC first-sale date if there was no press report or the press date is more than 6 months later
- Entry round: the first institutional round, or the next round if no check size fits the first (round under $500K)
- Estimated post-money: max(amount ÷ dilution, previous post-money + amount), unless a source says it was a down round; capped at the next reported round's pre-money unless that round was a reported down round
- No liquidation preferences in v1
- Company count: target 300 (about 60 per entry year, 2012–2016): the first 100 plus 200 failures (approved 2026-12-01), with the mix rule in every year.
- News articles that cite PitchBook or Crunchbase are normal public sources (no secondhand flag). PitchBook and Crunchbase Pro are never accessed directly.
- Check sizes: $250K, $500K, $1M, $2M, $3M, $5M. Small rounds stay in the deal pools.
- Scoring floor: TVPI, DPI, and net TVPI divide by max(invested, $80M). IRR doesn't use the floor.
- Investment tracker: always show "Invested so far: $X of $80M". Warn at the start of the 2016 turn if less than $40M has been invested. The warning never blocks a choice.
- No recycling of exit proceeds
- IPO with lock-up not ended when the data is collected: latest closing price on that date, unrealized in 2026, flagged as an estimate
- Random funds: same deals, same number of new investments per year, same check sizes as the player; only the companies are random. Never the same company twice in a year. A check that no company left can take is skipped.
- Hindsight fund: best possible result from the deals the player was shown
- New deals: at most 5 new companies a year (decision 16a, 2026-11-22)
