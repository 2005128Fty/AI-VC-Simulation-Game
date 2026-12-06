# Power Law — Game Rules

> **Status: v2.3 — APPROVED by Tianyun on 2026-12-05** (v2.3: when the press and SEC amounts differ, use the SEC amount; v2.2: an asset-only sale with no price is a $0 shutdown; v2.1 raised the target to 300 companies by adding 200 failures, 2026-12-01; v2.0 added the 5-new-deals-a-year cap, decision 16a, 2026-11-22).
> Every rule here comes from CLAUDE.md or from Tianyun's answers (see section 9). Any change needs her approval and a new version number.
> Tianyun owns this file. Claude may not change it after approval without asking.

---

## 1. The fund

| Item | Rule |
|---|---|
| Fund size | $100M of investable cash. Fees do not come out of this cash. |
| Investment period | 2012–2016. New investments only happen in these years. |
| Follow-ons | Offered in any year from 2013 to 2020 when a portfolio company raises a round. 2017–2020 have only follow-ons. |
| No recycling | Cash from exits goes back to investors. It doesn't add to the cash left and can't be invested again. |
| Scoring floor | TVPI, DPI, and net TVPI are divided by at least $80M, even if less was invested (section 6). |
| Valuation date | All companies are valued as of 2026. |
| Returns shown | Gross returns (TVPI, DPI, IRR). A simple net TVPI is used only for the historical benchmark (section 7). |
| Liquidation preferences | None in v1. Every share is worth the same per share. |

---

## 2. A turn (one year)

Each turn has two steps, in this order:

1. **Follow-on offers** (2013–2020). For every portfolio company that raises a new round this year, the player chooses full pro rata, half pro rata, or skip (section 4).
2. **New deals** (2012–2016 only). The game shows 10 companies picked at random from that year's pool. A company's pool year is the year of its entry round. The target is about 60 companies per pool (300 in total), so every game is different: the first 100 plus 200 companies that shut down or exited for less than their total funding (v2.1). Every pool follows the mix rule: at least half its companies shut down or exited for less than their total funding. The player can invest in **at most 5** of the 10, or none (v2.0, decision 16a). Follow-ons don't count toward the 5.

From 2017 to 2020 there are no new deals. A year with no follow-on offers is skipped automatically.

**Investment tracker and pace warning** (see section 6 for why $80M matters):
- The screen always shows **"Invested so far: $X of $80M."** `X` includes first checks and follow-ons.
- At the start of the 2016 turn, which is the last year for new deals, the game warns the player if they have invested less than **$40M**.
- There is no yearly target, because players should keep money for follow-ons. The warning never blocks a choice.

After 2020, the game jumps to 2026 and reveals every company's real outcome.

The random picks use a seeded random number generator. The same seed always gives the same deals.

---

## 3. New investments

- **Check sizes:** $250K, $500K, $1M, $2M, $3M, or $5M.
- **Limits:** a check can't be more than **50% of the round amount**, and it can't be more than the **cash left**. Check sizes above these limits are greyed out.
- **Small rounds stay in the pools.** Many failed seed companies raised small rounds, so removing them would break the mix rule. The $250K and $500K checks make these rounds investable.
- **Entry round:** the company's first seed or Series A round in which outside investors put money in. Angel rounds, convertible notes, and SAFEs all count. Seed notes were normal in 2012–2016, and many failed startups never raised a priced round. Accelerator deals, such as YC's standard investment, never count as the entry round. **If no check size fits that round** (the 50% limit allows less than $250K, so the round is under $500K), the entry round is the company's next round instead. The company then goes in the pool for that round's year. *Example:* Snap's May 2012 seed was $485K, so its entry round is the February 2013 Series A, and Snap is in the 2013 pool.
- **Price:** the real round's post-money valuation. The player's check is treated as part of the real round, so the post-money doesn't change.

```
ownership = check / post_money
```

*Example:* a $2M check into a seed round at a $10M post-money gives 20% ownership. A $250K check into an $800K seed round at a $4M post-money gives 6.25%.

---

## 4. Follow-on rounds

When a portfolio company raises a new round, the game offers:

| Choice | Amount invested |
|---|---|
| Full pro rata | `old_ownership × round_amount`, which keeps ownership the same |
| Half pro rata | `0.5 × old_ownership × round_amount` |
| Skip | $0, so ownership is diluted |

Follow-on amounts are the exact pro rata amounts. They don't have to match the check sizes in section 3.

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

**A later round in the same year as entry** (for example, seed in February and Series A in November of the same year): the follow-on offer appears at the start of the next year's turn, using the same formula. Any money the player puts in counts as a cash flow in **the year the player pays** (the offer year), not the year of the real round.

**IPO raises are never offered as follow-ons.** The money raised in an IPO is always applied automatically with `amount_invested = 0`, even if the IPO happens before 2021.

**After 2020:** every later round is applied automatically with `amount_invested = 0`. The fund's ownership gets diluted and the fund invests no more money.

**Rounds before the player's entry round** don't affect the fund. The player buys in at the entry round's price.

**Exits before 2026:** once a company exits, it stops raising rounds, so its follow-on offers stop. This is realistic because real VCs know when their companies exit. The amount, the outcome, and the cash still aren't shown until the 2026 reveal.

**Cash limit:** a follow-on choice is only available if the fund has enough cash for it. If the fund can't afford full pro rata, that option is greyed out. If it can't afford half, only skip is left. Cash can never go negative.

---

## 5. Outcomes (revealed in 2026)

| Outcome | Fund proceeds | When the cash comes back |
|---|---|---|
| **IPO** | final ownership × market cap at the close on the **first trading day on or after** the lock-up end date (closing price × shares outstanding) | The year the lock-up ends, not the IPO year |
| **IPO, lock-up not ended** when the data is collected | final ownership × market cap at the latest closing price on the date the data is collected | 2026, as **unrealized** value. Flagged as an estimate. |
| **Acquired** | final ownership × acquisition price | The year of the acquisition |
| **Shut down** | $0 | — |
| **Still private** | final ownership × last post-money × haircut | 2026, as **unrealized** value |

**Lock-up end date** (rules v1.7): the actual date from the company's filings, usually 180 days after the IPO. It's the first day the locked-up shares may be sold, which is the day after the restricted period ends.
- If the lock-up is released in steps, use the date **the last shares are released**.
- If the date can't be found, use **180 days after the IPO** (the first trading day).
- Only the lock-up on pre-IPO shares counts, because those are the shares the fund holds. Separate lock-ups on shares bought *in* the IPO don't count, and neither do a company's own trading-window rules for employees.

*Examples:*
- **Lemonade:** 180 days after the July 1, 2020 prospectus. 33% of the shares were released early (Nov 12, 2020), and the rest became sellable Dec 29, 2020. Lock-up end = Dec 29, 2020, so the cash lands in 2020.
- **Blue Apron:** the 180-day date fell in its year-end blackout, so the filing's rule pushed the end to just after Q4 2017 earnings (Feb 2018). The cash lands in 2018.

Acquisition prices are treated as cash, even if the real deal was paid in stock.

**Acquisition price source:** if the acquirer filed the price with the SEC, use the price from that filing. Headline numbers in the press often include retention bonuses for the team, which don't go to investors. *Example:* GM's 10-Q gives $581M for Cruise. The "over $1B" reported in the press includes retention stock.

### Valuation rules when a number isn't public

These come from CLAUDE.md sections 3 and 11. Every estimated number is flagged in the data and shown as an estimate on the reveal screen.

| Missing number | Rule |
|---|---|
| Lock-up end price (lock-up has ended) | Use the IPO price instead (`value_basis = ipo_price`) |
| Acquisition price (undisclosed) | Only when sources say **the company itself** was acquired (v2.2; an asset-only sale is a $0 shutdown, see Unclear outcomes). Big exits are usually announced, so an undisclosed price usually means a small one. Use **0.5× total funding**, which counts as a failure. If sources suggest a good outcome, use the reported range instead. If sources give only an upper limit (for example "less than $10M"), use the **lower** of that limit and 0.5× total funding. (Rules v1.8; was 1.0× total funding.) |
| Round amount (not reported) | It may be worked out from reported totals, if the totals and the other rounds are all sourced. Flag it as an estimate. |
| Still-private value | Last post-money. Apply a 50% haircut if the last round was before 2022, and no haircut if it was in 2022 or later. |
| Post-money of a round | `max(amount ÷ standard dilution, previous round's post-money + amount)`, with standard dilution of seed 20%, Series A 22%, Series B 18%, Series C and later 15%. The second term means an estimated round is never a down round (its pre-money can't be below the previous post-money) unless a source says it was a down round. Then only `amount ÷ standard dilution` is used, and the source is cited. **Cap (v1.9):** an estimated post-money can't be higher than the **next reported round's pre-money** (its reported post-money minus its amount), unless that next round was a reported down round. So the estimate = `min(max(...), next reported pre-money)`. *Example:* Drive.ai's June 2017 Series B is capped at $185M because the Sept 2017 round was reported at $200M post ($15M raised). |
| A round between entry and exit | Apply the same rule for that stage |
| Post-money reported only as a range | Use the midpoint, and flag it as an estimate |
| Post-money of a convertible note or SAFE | Use the valuation cap if a source reports it. Otherwise use the estimate rule above. Flag both as estimates. |
| Pre-IPO convertible notes | Notes that convert into shares at the IPO count as an **equity round at their conversion price**, applied automatically with $0 like other post-2020 rounds (so the dilution is modeled). *Example:* Robinhood's 2021 notes. |

### Which rounds count (v1.9)

- **Only equity rounds, convertible notes, and SAFEs count.** Debt (venture loans, credit lines) is ignored for the entry round, the round list, and total funding.
- If a round mixed debt and equity and the split isn't reported, treat the whole round as equity and flag it as an estimate (`total_funding_estimated: true`). *Example:* Pebble's 2015–16 raise.
- **(v2.3) Press amount vs SEC amount:** if a round's press amount and the amount sold in its SEC Form D (the latest filing or amendment for that round) differ, use the **SEC amount**, and note the press figure. *Examples:* Rubica $1.6M (press $5.6M), Homepolish $16.97M (press $20M).
- **A round raised in several closings:** the amount is the **final total from the SEC filings or IPO prospectus**; the date is the **first announcement** (subject to the round-date rule below). *Examples:* Root's Series A = $5.0M (424B4), dated by its first announcement; Coursera's Series A = $22.2M, dated April 2012.

### US companies (v1.9)

A company counts as US if its HQ was in the US **on the entry round's date**. If sources disagree, count it as US if it filed a Form D for that round.

### Unclear outcomes (v1.9)

- If the product shut down and the team joined another company with **no reported price**, code it as a **shutdown ($0)**. *Examples:* Phhhoto, Doorman.
- **(v2.2)** If the buyer bought only the company's **assets, technology or platform** (with or without some staff) and no price was reported, code it as a **shutdown ($0)**. The company wasn't bought, and creditors are paid first from an asset sale. *Examples:* FlightCar, Ouya, Maple, Zesty, Jaunt, Luxe, RealtyShares, SpoonRocket.
- Use the 0.5× undisclosed-price rule only when sources say **the company itself was acquired**. *Examples:* Couple, Skurt, Triplebyte, Vessel, Drive.ai.
- If a company's outcome can't be sourced at all, skip it. *Example:* Sixa.

### Round dates

A round's date is the date it was first reported in the press. If the round was never reported, use the date in its SEC filing (the Form D's date of first sale). **Exception (v1.8):** if the press date is more than 6 months after the SEC first-sale date, use the SEC date. *Example:* Skully's note first sold in May 2013 (Form D) but was first reported in Jan 2015, so it's dated May 2013 and goes in the 2013 pool. If only the year is known, record month 01, set `date_estimated`, and explain in the notes. The game uses only the year. **(v1.9)** If there's no Form D and no contemporary press report, use the **earliest date a source supports** (for example a later article saying "spring 2014"), with `date_estimated` if the month is approximate.


### Total funding

Total funding counts only money the company actually received. Announced amounts that never arrived are left out. *Example:* SoftBank announced $240M for Brandless, but only about $100M arrived. Total funding is used for the mix rule and for the 0.5× acquisition fallback. Debt doesn't count (v1.9).

### Data sources

- Allowed sources are listed in CLAUDE.md section 3: Wikipedia, press releases, tech and business news, SEC filings, acquisition announcements, and historical stock prices.
- **News articles that cite PitchBook or Crunchbase count as normal public sources.** Their numbers are used directly and aren't flagged as secondhand.
- PitchBook and Crunchbase Pro are never accessed directly. Free Crunchbase pages can only be a secondary source.
- **Forge Global's public company pages** (for example `forgeglobal.com/shyp_stock/`) are an allowed source for **post-money values**. Their round tables give the date, amount, price per share, and post-money. Use a Forge post-money instead of the estimate rule whenever one is listed. Forge says its post-money figures are based on company Certificates of Incorporation.

---

## 6. Scoring

TVPI, DPI, and net TVPI divide by **at least $80M**. Without this floor, a player could put $1M into one winner, leave $99M unused, and get a huge score. Unused cash below the floor counts against the player, the way it would for a real fund that didn't invest its capital.

```
scored_capital = max(invested, $80M)
```

| Metric | Formula |
|---|---|
| **TVPI** | (realized + unrealized) ÷ scored_capital |
| **DPI** | realized ÷ scored_capital |
| **IRR** | the rate `r` where `Σ cashflow[y] / (1 + r)^(y − 2012) = 0`, for y = 2012…2026 |
| **Top-deal share** | best deal's value ÷ total value |
| **Fund returners** | number of deals whose proceeds are at least $100M (the fund size) |

`invested` is all money put into companies: first checks plus follow-ons.

*Example:* invested $50M, total value $120M → scored_capital = $80M → TVPI = 120 / 80 = **1.50x** (not 2.40x).

**IRR cash flows:** investments are negative in the year the player pays (for a round offered the next year, that's the offer year). Exit proceeds are positive in the year the cash comes back. Unrealized value counts as a positive cash flow in 2026. All cash flows in a year are treated as happening at the same time. IRR is gross, so fees and carry are not included. The $80M floor doesn't apply to IRR, because IRR is based on actual cash flows and unused cash has no cash flow.

*IRR example:* invest $100M in 2012 and get $200M back in 2017 → IRR = 2^(1/5) − 1 ≈ **14.9%**.

---

## 7. Benchmarks

### 7a. Historical benchmark: "Would you be a good VC?"

Real fund benchmarks are net of fees and carry, so the player's fund is converted to a simple net TVPI first. It uses the same $80M floor:

```
paid_in  = max(invested, 80M) + 20M            // 2% fee × $100M × 10 years
carry    = 0.2 × max(0, total_value − paid_in)
net_TVPI = (total_value − carry) / paid_in
```

*Example 1:* invested $80M, total value $300M → paid_in = $100M, carry = 0.2 × $200M = $40M, net TVPI = $260M / $100M = **2.60x** (gross TVPI = 3.75x).

*Example 2:* invested $50M, total value $120M → paid_in = $80M + $20M = $100M, carry = 0.2 × $20M = $4M, net TVPI = $116M / $100M = **1.16x**.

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

The game plays 1,000 random funds with the same $100M budget and the same seed, so they see the same deals the player saw. It then shows the player's percentile rank by TVPI (with the $80M floor).

How a random fund plays:
- Each year it makes the **same number of new investments** as the player, using the **same check sizes** the player used that year. Only the companies are random, picked from the same 10 deals. This means the comparison only tests which companies the player picked.
- For each follow-on offer it picks full, half, or skip at random. The same cash limit applies.
- A random fund never picks the same company twice in a year. Each check goes to a random company that can take that check under the 50% limit. If no company left can take it, that check is skipped.

### 7c. Hindsight fund

The best possible result from the same deals the player was shown, under the same rules (check sizes, 50% limit, at most 5 new companies a year, cash, follow-ons, $80M floor). It's shown next to the player's result for comparison.

---

## 8. Reveal screen

For each portfolio company, the reveal shows the real name, the outcome, the fund's final ownership, proceeds, multiple on invested capital, and the real investors who backed it. Any number based on an estimate is marked as an estimate.

---

## 9. Decisions log

Tianyun's answers are listed below. Open: the rest of decision 16 (game balance, see `docs/decision-16-balance.md`).

### Changed in v2.2 → v2.3

| # | Topic | Decision |
|---|---|---|
| 1 | Press amount vs SEC amount sold | Use the SEC Form D amount sold (latest filing or amendment for the round), Tianyun 2026-12-05. Applied in batch 07: Rubica, Homepolish, Goldfinch's Series B. |

### Changed in v2.1 → v2.2

| # | Topic | Decision |
|---|---|---|
| 1 | Asset-only sale, no price | A **shutdown ($0)**, not 0.5× total funding (Tianyun, 2026-12-05). Replaces the "asset sales" part of v1.8 decision 1. 0.5× stays for undisclosed acquisitions of the company itself. Recoded: FlightCar, Ouya, Maple, Zesty (in the game) and Jaunt (batch 07). |

### Changed in v2.0 → v2.1

| # | Topic | Decision |
|---|---|---|
| 1 | Company target | 300 companies, about 60 per entry year: the first 100 plus 200 failures from free sources (YC "Inactive" companies, post-mortem lists, shutdown news, SEC Form D filings, news articles that cite PitchBook). Goal: a good player (beats 75% of random funds) lands near 2–3x net. The mix rule stays. |

### Changed in v1.9 → v2.0

| # | Topic | Decision |
|---|---|---|
| 16a | New deals per year | At most **5** new companies a year (2012–2016). Follow-ons don't count. Random funds follow it automatically (they copy the player's number of deals); the hindsight fund follows it too. Decided 2026-11-22. The other balance options (big-winner cap, reserve, single-company cap with LPAC) are not adopted. |

### Changed in v1.8 → v1.9 (decisions 5–14)

| # | Topic | Decision |
|---|---|---|
| 5 | US HQ | US if the HQ was in the US on the entry round's date; if sources disagree, US if it filed a Form D for that round (ROSS) |
| 7 | Product shut down, team joined another company, no price | Shutdown ($0). 0.5× only when sources say the company itself was acquired (Phhhoto, Doorman) |
| 8, 10 | Debt | Ignored. Only equity, notes, and SAFEs count. An unreported debt/equity split → treat it all as equity, flagged (Pebble) |
| 9 | Rounds with several closings | Amount = the final SEC/prospectus total; date = the first announcement (Root, Coursera) |
| 11 | Pre-IPO convertible notes | An equity round at the conversion price, applied automatically (Robinhood) |
| 12 | Vreal's earlier offering | The usual entry rule: it's the entry round only if ≥ $500K from outside investors in 2012–2016 |
| 13 | Estimate cap | An estimated post-money ≤ the next reported round's pre-money, unless that round was a reported down round |
| 14 | No Form D, no contemporary press | The earliest date a source supports (Zesty: spring 2014) |
| — | Cerebras | Include under the existing rule (latest close, unrealized, flagged) |
| — | Sixa | Skip (outcome can't be sourced) |
| — | Research model | The default model from now on (Sonnet's correction rate was too high) |

### Changed in v1.7 → v1.8 (batch-02 decisions)

| # | Topic | Decision |
|---|---|---|
| 1 | Undisclosed acquisitions and asset sales | 0.5× total funding (a failure). Use the reported range if sources suggest a good outcome. With only an upper limit, use the lower of the limit and 0.5× funding. Applied to Couple and Skurt; also applies to Triplebyte, Exec, and FlightCar. |
| 2 | Leaky | A shutdown ($0), but only if the outside-investor part of its round, not counting YC, is at least $500K. Otherwise skip it. |
| 3 | Press date vs. SEC date | If the press date is more than 6 months after the SEC first-sale date, use the SEC date (Skully → 2013; Imzy → 2015). |
| 4 | Derived round amounts | Allowed from reported totals when the totals and the other rounds are sourced; flagged as an estimate (Circa). |

### Changed in v1.6 → v1.7

| # | Topic | Decision |
|---|---|---|
| 1 | Lock-up end date | The actual date from the company's filings (usually 180 days after the IPO). If released in steps, use the date the last shares are released. If not found, use 180 days after the IPO. Replaces the "IPO date + 6 months" rule. From Tianyun's Lemonade spot check. |

### Changed in v1.5 → v1.6

| # | Topic | Decision |
|---|---|---|
| 1 | Forge Global public company pages | Allowed source for post-money values; use them in the remaining batches. Applied to Shyp's seed: $6.04M (was a $10.5M estimate), from Tianyun's spot check. |

### Changed in v1.4 → v1.5

| # | Topic | Decision |
|---|---|---|
| A | Angel rounds, convertible notes, SAFEs | Count as the entry round if outside investors put money in. Accelerator deals still don't. For a note or SAFE, the post-money is the valuation cap if reported, otherwise the estimate rule; both flagged as estimates. Applied: Everpix dropped (first outside money in 2011), Blue Apron moved to 2012, uBiome entry = Jan 2014 note seed. Everpix will be replaced with another 2012 failure in a later batch. |
| B | Round dates | Press announcement date. SEC filing date only when there's no announcement. Hyperloop One stays in 2015. |

### Changed in v1.3 → v1.4

| # | Topic | Decision |
|---|---|---|
| 1 | Quip acquisition price | $412.0M from Salesforce's 10-K, which leaves out the retention part, like Cruise's $581M |
| 2 | Accelerator deals | YC's standard investment and similar accelerator deals never count as the entry round. The entry round is the first seed or Series A open to outside investors. |
| 3 | Total funding | Only money actually received counts |
| 4 | 2015 mix rule | Balance in later batches |

### Changed in v1.2 → v1.3 (from the batch 01 review)

| # | Topic | Decision |
|---|---|---|
| 1 | Mix rule in 2012 and 2015 | Balance these years in later batches |
| 2 | First round too small for any check | Use the next round as the entry round (Snap: the 2013 Series A) |
| 3 | Acquisition price | Use the acquirer's SEC filing when there is one |
| 4 | Range midpoints | Flagged as estimates, with a new `post_money_basis` field |
| 5 | Estimated post-money | `max(amount ÷ dilution, previous post-money + amount)`, unless a source says it was a down round |
| 6 | Lock-up price date | First trading day on or after the lock-up end date |

### Changed in v1.1 → v1.2

| # | Topic | Decision |
|---|---|---|
| 1 | News articles that cite PitchBook or Crunchbase | Normal public sources. Their numbers are used directly, with no secondhand flag. PitchBook and Crunchbase Pro are still never accessed directly. |
| 2 | Company target | 100 companies, about 20 per entry year. 300 is a stretch goal only. The mix rule stays. |

### Answered in v1.0 → v1.1

| # | Question | Decision |
|---|---|---|
| 1 | Cash flow year for a round offered the next year | The year the player pays (the offer year) |
| 2 | IPO raises before 2021 | Always applied automatically with $0, never offered as follow-ons |

### Answered in v0.2 → v0.3

| # | Question | Decision |
|---|---|---|
| 1 | Pace warning | No yearly target, so players can keep money for follow-ons. Always show "Invested so far: $X of $80M." Warn at the start of the 2016 turn if less than $40M has been invested. The warning never blocks a choice. |
| 2 | IRR and the $80M floor | IRR doesn't use the floor |
| 3 | Random-fund edge cases | Never the same company twice in a year. Skip a check that no company left can take. |

### Answered in v0.1 → v0.2

| # | Question | Decision |
|---|---|---|
| 1 | Follow-ons during 2013–2016 | Yes, any year from 2013 to 2020 |
| 2 | Second round in the entry year | Offer it at the start of the next year |
| 3 | Exits before 2026 stop follow-on offers | Accepted. Real VCs know when their companies exit. |
| 4 | Tiny rounds | Keep them. Add $250K and $500K check sizes. |
| 5 | Scoring on invested capital | Divide by max(invested, $80M). Net TVPI uses the same floor. Warn the player about low investment (the exact rule was set in v0.3). |
| 6 | Recycling | No |
| 7 | Random-fund strategy | Same number of deals per year and same check sizes; only the companies are random |
| 8 | Hindsight fund | Best possible result from the deals the player was shown |
| 9 | IPO lock-up not ended | Latest closing price on the date the data is collected, unrealized in 2026, flagged as an estimate |

---

## Changelog
- v2.3 (2026-12-05): when a round's press amount and its SEC Form D amount sold differ, use the SEC amount (approved by Tianyun).
- v2.2 (2026-12-05): an asset-only sale with no reported price is a $0 shutdown (approved by Tianyun).
- v2.1 (2026-12-01): target raised to 300 companies (the first 100 plus 200 failures), approved by Tianyun.
- v1.9 (2026-10-27): US HQ at entry; product-shutdown coding; debt ignored; multi-closing round amounts; pre-IPO notes as a round; estimate cap at the next reported pre-money; earliest supported date.
- v1.8 (2026-10-27): undisclosed acquisitions at 0.5× total funding (or a lower upper limit); the SEC date is used when the press date is more than 6 months later; derived round amounts allowed (flagged).
- v1.7 (2026-10-26): lock-up end = the actual date from filings (last release if stepped; 180 days after the IPO if not found).
- v1.6 (2026-10-26): Forge Global's public company pages allowed for post-money values.
- v1.5 (2026-10-26): angel rounds, notes, and SAFEs count as entry rounds (cap or estimate rule for the post-money); press announcement dates for rounds.
- v1.4 (2026-10-26): accelerator deals don't count as the entry round; total funding counts only money received; Quip at $412M.
- v1.3 (2026-10-26): batch 01 decisions (next-round entry when no check fits, acquirer's SEC price, range midpoints flagged as estimates, no estimated down rounds, first trading day on or after the lock-up end).
- v1.2 (2026-10-26): news articles that cite PitchBook or Crunchbase count as normal sources. The target is now 100 companies (about 20 per pool); 300 is a stretch goal.
- v1.1 (2026-10-26): Tianyun answered the 2 questions from the engine pseudocode. Same-year rounds are paid in the offer year, and IPO raises are never offered.
- v1.0 (2026-10-26): Tianyun approved v0.3 with no changes.
- v0.3 (2026-10-26): added Tianyun's answers to the 3 v0.2 questions (investment tracker and $40M warning before 2016, no floor for IRR, random-fund edge cases). No open questions. Waiting for approval.
- v0.2 (2026-10-26): added Tianyun's answers to the 9 v0.1 questions. Added 3 new [PROPOSED] details. Waiting for approval.
- v0.1 (2026-10-26): first draft from CLAUDE.md section 2.
