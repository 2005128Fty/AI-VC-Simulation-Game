# Data Schema — Power Law

This file describes the format of company records in `data/raw/batch-NN.json` and `data/companies.json`. It builds on CLAUDE.md section 3 and `docs/rules.md` v1.0. `scripts/validate.js` checks every rule marked **(checked)**.

A batch file is a JSON array of company records.

---

## Company record

```json
{
  "id": "c0001",
  "real_name": "Example Inc.",
  "founded": 2011,
  "hq": "San Francisco, CA",
  "sector": "Consumer / Marketplace",
  "entry_round_index": 0,
  "total_funding": 120000000,
  "total_funding_sources": ["https://…"],
  "rounds": [ /* round records, oldest first */ ],
  "outcome": { /* outcome record */ },
  "real_investors": ["Firm A", "Firm B"],
  "pitch_card": null,
  "verification": {"status": "unverified", "notes": ""},
  "research_notes": "Anything a verifier or Tianyun should know."
}
```

| Field | Rule |
|---|---|
| `id` | `c` + 4 digits. Unique across all batches. **(checked)** |
| `real_name` | Company name at the time of the outcome. Never appears in `pitch_card`. **(checked)** |
| `founded` | Year as a number |
| `hq` | US only: `"City, ST"` with a 2-letter state code **(checked)** |
| `sector` | `"Group / Subgroup"`, for example `"Fintech / Insurance"` |
| `entry_round_index` | Index in `rounds` of the round the player can invest in, dated 2012–2016. It's the company's first seed or Series A in which outside investors put money in. Angel rounds, convertible notes, and SAFEs count (rules v1.5); accelerator deals like YC's standard investment never count (rules v1.4). If that round is under $500K, so no check fits, the entry round is the next round (rules v1.3). The entry round must fit at least a $250K check. **(checked)** |
| `total_funding` | All equity actually received before the exit (or to date for private companies), excluding IPO proceeds. Announced money that never arrived is left out (rules v1.4). Used for the mix rule and the 1.0× acquisition fallback. `null` only if no source gives it, with a note. **(checked)** |
| `rounds` | Every priced round from the entry round onward, oldest first. Rounds before the entry round may be included for context, but they don't affect the game. **(checked)** |
| `real_investors` | Notable investors across all rounds, for the reveal screen |
| `pitch_facts` | Optional list of business numbers from **before** the entry round (users, revenue, growth, GMV, customers), for the pitch card: `{"date": "YYYY-MM", "metric", "value", "quote", "sources": [...]}`. **(checked: each date is on or before the entry round's date, and each has a source)** |
| `pitch_card` | The short flip card (CLAUDE.md section 4): `codename`, `year` (= entry year), `stage`, `region`, `sector`, a one-line `hook`, 2–3 lines from `problem`, `product`, `team`, `traction`, `terms`, `sources`; optional `pitch_time` / `later_sources` for companies in stealth at the round. Hook + lines must be 40–60 words; `business_model` and `risk` are no longer allowed. **(checked when present)** |
| `verification.status` | `unverified`, `verified`, `mismatch`, or `unsupported` **(checked)** |

---

## Round record

```json
{"date": "2013-05", "type": "Series A", "amount": 8000000,
 "post_money": 40000000, "post_money_estimated": false,
 "leads": ["Firm A"], "sources": ["https://…"], "notes": ""}
```

| Field | Rule |
|---|---|
| `date` | `YYYY-MM`: the date the round was first reported in the press, or the Form D first-sale date if it was never reported (rules v1.5). Rounds are in date order. **(checked)** |
| `type` | `Seed`, `Series A`, `Series B`, … , `IPO`, or another label with a note **(checked)** |
| `amount` | US dollars, as a number. Must be > 0. **(checked)** |
| `amount_estimated` | Optional. `true` when the amount was worked out from reported totals (rules v1.8); explain in `notes`. **(checked)** |
| `post_money` | US dollars. Must be greater than `amount`. Never `null`: if no source gives it, use the estimate rule below. **(checked)** |
| `post_money_basis` | Where the post-money comes from **(checked)**: `reported` (a source states it), `pre_plus_amount` (a source states the pre-money; post = pre + amount), `range_midpoint` (a source gives only a range; use the midpoint), `valuation_cap` (a note or SAFE with a reported cap), or `estimate_rule` (no source; see below). |
| `post_money_estimated` | `true` exactly when the basis is `range_midpoint`, `valuation_cap`, or `estimate_rule` **(checked)** |
| `instrument` | Optional: `equity`, `convertible_note`, or `safe`. A note or SAFE must use `valuation_cap` or `estimate_rule` (rules v1.5). **(checked)** |
| `date_estimated` | Optional. `true` when only the year is sourced and the month is a placeholder (01 if unknown). Explain in `notes`. **(checked)** |
| `down_round` | Optional. `true` only if a source says the round was a down round; cite it in `notes`. |
| Estimate rule | `post_money = max(amount ÷ dilution, previous round's post_money + amount)`, with seed 20%, Series A 22%, Series B 18%, Series C and later 15%. If `down_round` is true, use only `amount ÷ dilution`. Labels like "Series B-1" or "Pre-Series C" use the series letter they name. **(checked)** |
| `leads` | Lead investors (may be empty) |
| `sources` | At least one URL that supports the amount and, unless estimated, the post-money. News articles that cite PitchBook or Crunchbase are normal sources (rules v1.2). pitchbook.com itself is never used, and free Crunchbase profile pages can't be the only source. **(checked)** |

**IPO raise:** an IPO is a round with `type: "IPO"`. `amount` is the primary money raised by the company. `post_money` is the market cap at the IPO price. Under rules v1.1, the IPO raise is never offered as a follow-on. It always dilutes the fund with no new money, even before 2021.

---

## Outcome record

All outcomes have `type`, `value`, `estimated`, `sources`, and optional `notes`.

| `type` | Extra fields | `value` means | Rules **(checked)** |
|---|---|---|---|
| `ipo` | `ipo_date` (`YYYY-MM-DD`, first trading day), `lockup_end` (`YYYY-MM-DD`), `lockup_basis`, `value_basis`, `price_used`, `shares_outstanding`, `price_date` | Company market cap used for proceeds | `lockup_end` is the first day the last locked-up pre-IPO shares may be sold, per the company's filings (rules v1.7). `lockup_basis` is `filing` (explain the terms in `notes`; checked: 90–400 days after `ipo_date`) or `default_180` (no date found; checked: exactly `ipo_date` + 180 days). `value_basis` is `lockup_close`, `nearest_close` (the exact close can't be found, so the nearest available close within 15 days is used; estimated, needs `price_date`), `ipo_price`, or `latest_close`. For `lockup_close`, `price_date` is the first trading day on or after `lockup_end` (checked: within 7 days). `ipo_price` and `latest_close` need `estimated: true`. `latest_close` needs `price_date`. `value` ≈ `price_used × shares_outstanding` (within 1%). |
| `acquired` | `year`, optional `date`, `value_basis` | Acquisition price | `value_basis` is `sec_filing` (the acquirer's SEC filing; use it whenever one exists), `reported`, `reported_range`, `upper_bound` (only "less than $X" is known: value = min(X, 0.5 × total_funding), estimated), or `funding_0_5x` (undisclosed: value = 0.5 × `total_funding`, estimated). `funding_1x` is no longer allowed (rules v1.8). |
| `shutdown` | `year` | 0 | `value` must be 0 |
| `private` | `last_round_date` (`YYYY-MM`) | Last post-money, **before** the haircut | `value` = `post_money` of the last round, and `last_round_date` = that round's date. The engine applies the 50% haircut if the last round was before 2022. |

The year of the outcome can't be before the entry round's year, and no round can be after an acquisition or shutdown. **(checked)**

---

## Mix rule (reported by validate.js)

For each entry year, a company counts as a **failure** if it shut down, or if it exited (IPO or acquisition) with `outcome.value < total_funding`. At least half of each year's pool must be failures. Still-private companies are not failures.
