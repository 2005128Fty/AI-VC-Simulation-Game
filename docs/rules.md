# Power Law — Game Rules

> **Status: DRAFT v0.1 — waiting for Tianyun's approval.**
> Drafted from CLAUDE.md section 2, plus the valuation rules in sections 3 and 11.
> Where section 2 doesn't say what happens, this draft proposes an answer and marks it **[PROPOSED]**. These are also listed under "Open questions" at the end. Nothing marked [PROPOSED] is final until Tianyun approves it.
> Tianyun owns this file. Claude may not change it after approval without asking.

---

## 1. The fund

| Item | Rule |
|---|---|
| Fund size | $100M of investable cash. Fees do not come out of this cash. |
| Investment period | 2012–2016. New investments only happen in these years. |
| Follow-on period | 2017–2020. Only follow-on decisions happen in these years. |
| Valuation date | All companies are valued as of 2026. |
| Returns shown | Gross returns (TVPI, DPI, IRR). A simple net TVPI is used only for the historical benchmark (section 7). |
| Liquidation preferences | None in v1. Every share is worth the same per share. |

---

## 2. A turn (one year)

Each turn has two steps, in this order:

1. **Follow-on offers.** For every portfolio company that raises a new round this year, the player chooses full pro rata, half pro rata, or skip (section 4).
2. **New deals** (2012–2016 only). The game shows 10 companies picked at random from that year's pool. A company's pool year is the year of its entry round. Each pool has about 60 companies, so every game is different. The player can invest in any number of the 10, or none.

From 2017 to 2020 there are no new deals. A year with no follow-on offers is skipped automatically.

After 2020, the game jumps to 2026 and reveals every company's real outcome.

The random picks use a seeded random number generator. The same seed always gives the same deals.

---

## 3. New investments

- **Check sizes:** $1M, $2M, $3M, or $5M.
- **Limits:** a check can't be more than **50% of the round amount**, and it can't be more than the **cash left**.
- **Price:** the real round's post-money valuation. The player's check is treated as part of the real round, so the post-money doesn't change.

```
ownership = check / post_money
```

*Example:* a $2M check into a seed round at a $10M post-money gives 20% ownership.

---

## 4. Follow-on rounds

When a portfolio company raises a new round, the game offers:

| Choice | Amount invested |
|---|---|
| Full pro rata | `old_ownership × round_amount`, which keeps ownership the same |
| Half pro rata | `0.5 × old_ownership × round_amount` |
| Skip | $0, so ownership is diluted |

Follow-on amounts are the exact pro rata amounts. They don't have to be $1M, $2M, $3M, or $5M.

**One formula for every round:**

```
new_ownership   = old_ownership × (1 − round_amount / post_money) + amount_invested / post_money
pro_rata_amount = old_ownership × round_amount
```

*Example (continuing from section 3):* the company raises an $8M Series A at a $40M post-money.

| Choice | Invested | New ownership |
|---|---|---|
| Full pro rata | $1.6M | 20% × (1 − 8/40) + 1.6/40 = **20%** |
| Half pro rata | $0.8M | 16% + 0.8/40 = **18%** |
| Skip | $0 | 20% × (1 − 8/40) = **16%** |

**After 2020:** every later round, including the money raised in the IPO, is applied automatically with `amount_invested = 0`. The fund's ownership gets diluted and the fund invests no more money.

**Rounds before the player's entry round** don't affect the fund. The player buys in at the entry round's price.

**[PROPOSED] Cash limit:** a follow-on choice is only available if the fund has enough cash for it. If the fund can't afford full pro rata, that option is greyed out. If it can't afford half, only skip is left. Cash can never go negative.

---

## 5. Outcomes (revealed in 2026)

| Outcome | Fund proceeds | When the cash comes back |
|---|---|---|
| **IPO** | final ownership × market cap on the lock-up end date (closing price × shares outstanding) | The year the 6-month lock-up ends, not the IPO year |
| **Acquired** | final ownership × acquisition price | The year of the acquisition |
| **Shut down** | $0 | — |
| **Still private** | final ownership × last post-money × haircut | 2026, as **unrealized** value |

*Example:* IPO in November 2019 → lock-up ends May 2020 → the cash lands in 2020.

**[PROPOSED]** Acquisition prices are treated as cash, even if the real deal was paid in stock.

### Valuation rules when a number isn't public

These come from CLAUDE.md sections 3 and 11. Every estimated number is flagged in the data and shown as an estimate on the reveal screen.

| Missing number | Rule |
|---|---|
| Lock-up end price | Use the IPO price instead (`value_basis = ipo_price`) |
| Acquisition price | Use the reported range if there is one. Otherwise use 1.0× total capital raised. |
| Still-private value | Last post-money. Apply a 50% haircut if the last round was before 2022, and no haircut if it was in 2022 or later. |
| Post-money of a round | round amount ÷ standard dilution (seed 20%, Series A 22%, Series B 18%, Series C and later 15%) |
| A round between entry and exit | Apply standard dilution for that stage |

---

## 6. Scoring

All of these use **invested** capital, meaning the money actually put into companies. Unused cash is not counted.

| Metric | Formula |
|---|---|
| **TVPI** | (realized + unrealized) ÷ invested |
| **DPI** | realized ÷ invested |
| **IRR** | the rate `r` where `Σ cashflow[y] / (1 + r)^(y − 2012) = 0`, for y = 2012…2026 |
| **Top-deal share** | best deal's value ÷ total value |
| **Fund returners** | number of deals whose proceeds are at least $100M (the fund size) |

**IRR cash flows:** investments are negative in the year they're made. Exit proceeds are positive in the year the cash comes back. Unrealized value counts as a positive cash flow in 2026. All cash flows in a year are treated as happening at the same time. IRR is gross, so fees and carry are not included.

*IRR example:* invest $100M in 2012 and get $200M back in 2017 → IRR = 2^(1/5) − 1 ≈ **14.9%**.

---

## 7. Benchmarks

### 7a. Historical benchmark: "Would you be a good VC?"

Real fund benchmarks are net of fees and carry, so the player's fund is converted to a simple net TVPI first:

```
paid_in  = invested + 20M                      // 2% fee × $100M × 10 years
carry    = 0.2 × max(0, total_value − paid_in)
net_TVPI = (total_value − carry) / paid_in
```

*Example:* invested $80M, total value $300M → paid_in = $100M, carry = 0.2 × $200M = $40M, net TVPI = $260M / $100M = **2.60x** (gross TVPI = 3.75x).

The player's net TVPI is compared with US VC funds of **vintage 2012**:

| Net TVPI | Result |
|---|---|
| ≥ top-quartile cutoff | Top quartile |
| ≥ median and < top-quartile cutoff | Above median |
| ≥ bottom-quartile cutoff and < median | Below median |
| < bottom-quartile cutoff | Bottom quartile |

The cutoffs come from public reports (Cambridge Associates, Carta, free PitchBook summaries). Each number has a source and an "as of" date. No numbers from memory.

*Example end screen:* "Your fund: 3.1x net TVPI → Top quartile vs. 2012 US VC funds (top-quartile cutoff: X.Xx)"

### 7b. Random benchmark: "Did you beat luck?"

The game plays 1,000 random funds with the same $100M budget and the same seed, so they see the same deals the player saw. It then shows the player's percentile rank by TVPI.

**[PROPOSED]** How a random fund plays: each year it makes the same number of new investments as the player did, picking at random from the same 10 deals with random check sizes. The same limits apply. For each follow-on offer it picks full, half, or skip at random. This makes the comparison about *which* companies the player picked, not how many.

### 7c. Hindsight fund

**[PROPOSED]** The best possible result from the same deals the player was shown, under the same rules (check sizes, 50% limit, cash, follow-ons). It's shown next to the player's result for comparison.

---

## 8. Reveal screen

For each portfolio company, the reveal shows the real name, the outcome, the fund's final ownership, proceeds, multiple on invested capital, and the real investors who backed it. Any number based on an estimate is marked as an estimate.

---

## 9. Open questions for Tianyun

Section 2 doesn't answer these. Each one has a proposed default. Please approve or change each one.

1. **Follow-ons during 2013–2016.** Section 2 says follow-on decisions happen in 2017–2020, but a company from 2012 may raise its next round in 2014.
   *Proposed:* follow-on offers appear in any year from 2013 to 2020 when a portfolio company raises. 2017–2020 are the years with *only* follow-ons. (The engine pseudocode in section 6 already works this way.)

2. **A second round in the same year as entry** (for example, seed in February and Series A in November of the same year).
   *Proposed:* offer it at the start of the next year's turn, using the same formula.

3. **Exits before 2026 during play.** If a company is acquired in 2015, its follow-on offers stop. That gives away a hint before the reveal.
   *Proposed:* accept the hint. The game doesn't say why a company stopped raising, and outcomes are only shown in 2026.

4. **Tiny rounds.** With the 50% limit, a seed round under $2M can't take even a $1M check.
   *Proposed:* leave these companies out of the deal pools so every card shown can actually be invested in. Or keep them in the pools and let the player pass on them.

5. **Scoring on invested capital.** TVPI ÷ invested means a player could invest $1M in one winner, leave $99M unused, and get a huge TVPI.
   *Options:* (a) keep it as written, (b) compute TVPI and DPI on the full $100M, or (c) require at least a minimum amount (for example $60M) to be invested before the score counts. The net TVPI formula would need to match.

6. **Recycling.** Can cash from early exits be invested again?
   *Proposed:* no. Exit proceeds go back to investors and don't add to the cash left. This is the usual fund rule and keeps the math simple.

7. **Random-fund strategy** (section 7b). Approve the "same number of deals per year" rule, or choose another one, such as investing in each deal with a fixed probability.

8. **Hindsight fund** (section 7c). Approve "the best possible result from the deals you were shown," or choose "the best possible result from the whole pool."

9. **IPOs whose lock-up hasn't ended by 2026.** *Proposed:* use the existing fallback: value them at the IPO price, count the value as unrealized in 2026, and flag it as an estimate.

---

## Changelog
- v0.1 (2026-10-26): first draft from CLAUDE.md section 2. Waiting for approval.
