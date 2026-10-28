# Research brief v3: Power Law, batches 02+ (rules v1.9)

You research real US startups for "Power Law", a VC fund simulation game. Accuracy matters more than speed. A separate fresh agent will check every game-driving number you write against its source. Invented or unsupported numbers will be caught and logged as errors.

**Read first:**
- `/Users/tiana/Project/AI VC GAME/docs/schema.md`: the exact record format. Follow it exactly.
- `/Users/tiana/Project/AI VC GAME/docs/rules.md` (v1.9), sections 3 and 5.
- `/Users/tiana/Project/AI VC GAME/data/raw/batch-01.json`: worked examples of finished records.

Your assignment message gives you: the entry year, how many companies, how many must be failures, your discovery lane, the ids to use, the exclusion list, and the output path.

---

## 1. Finding candidates (you pick the companies)

- Stay in your **discovery lane**, so you don't collide with agents working the same year.
- **Failure sources:**
  - YC directory companies marked Inactive. A public mirror with a status field is `https://yc-oss.github.io/api/batches/<batch>.json` (for example `w12`, `s13`). Use it only to find names.
  - Startup post-mortem collections.
  - Shutdown news ("shuts down", "winds down", "acqui-hired").
- **Success sources:** IPO lists, unicorn lists, and acquisition news.
- Candidate lists (CB Insights articles, Crunchbase lists) may be used to **find names only**, never as a source for a number.
- **Save web searches:** TechCrunch's WordPress API works with a plain fetch and costs no WebSearch calls. For example, `https://techcrunch.com/wp-json/wp/v2/posts?search=shuts+down&after=2016-01-01T00:00:00&before=2017-01-01T00:00:00&per_page=50` finds shutdown stories, and `search=<company>` finds funding stories.
- **Unclear outcomes (rules v1.9):** if the product shut down and the team joined another company with **no reported price**, code it as a **shutdown ($0)**. Use the 0.5× undisclosed-price rule only when sources say **the company itself was acquired**. If the outcome can't be sourced at all, skip the company.
- **Mix of companies (Tianyun, 2026-10-27):** include the **strong performers** of 2012–2016 too (well-known IPOs, big acquisitions, top private companies), not only lesser-known or YC companies. The fun of the game is judging each company like a VC, from its business model and numbers. Each year must still meet the mix rule, so meet your failure quota. Failures should be researched as carefully as successes.
- Don't pick anything on the exclusion list.

**Quick fit check (at most about 4 fetches per candidate; if it fails, move on):**
1. HQ in the US **on the entry round's date** (rules v1.9). If sources disagree, it counts as US if it filed a Form D for that round.
2. Its entry round (rule in section 2) is dated in your assigned year.
3. The entry round is at least $500K. Otherwise the entry is the next round, and that round's year must be your year. If there's no usable round, skip the company.
4. A public source gives the entry round amount and the outcome.

---

## 2. Rules (all decided by Tianyun; don't change them)

**Entry round**
- The first seed or Series A **in which outside investors put money in**. Angel rounds, convertible notes, and SAFEs count. Accelerator deals (YC's standard deal, 500 Startups, Techstars, etc.) **never** count.
- If that round is under $500K (no $250K check fits under the 50% limit), the entry round is the next round, and the company's pool year is that round's year.
- The entry round must be dated 2012–2016. Rounds before it may be listed for context.

**Round dates**
- Use the date the round was **first reported in the press**.
- Use the SEC Form D "date of first sale" if there was no press report, **or if the press date is more than 6 months after the Form D first sale** (rules v1.8). Check EDGAR for a Form D for the entry round.
- If only the year is known, record month 01, set `"date_estimated": true`, and explain in `notes`.
- If there's no Form D and no contemporary press report, use the **earliest date a source supports** (for example a later article saying "spring 2014"), with `date_estimated` if the month is approximate (rules v1.9).

**Which rounds count (rules v1.9)**
- Only equity rounds, convertible notes, and SAFEs. **Debt** (venture loans, credit lines, debt-only Form Ds) is ignored for the entry round, the round list, and total funding.
- A round mixing debt and equity with no reported split: treat it all as equity and set `"total_funding_estimated": true`.
- A round raised in **several closings**: amount = the **final total from the SEC filings or IPO prospectus**; date = the **first announcement** (subject to the date rules above).
- **Pre-IPO convertible notes** that convert at the IPO: list them as an equity round at their conversion price.

**Post-money**, in this order:
1. **A source states it** → `post_money_basis: "reported"`. News citing PitchBook or Crunchbase counts as a normal source.
2. **A source states the pre-money** → post = pre + amount, `"pre_plus_amount"`.
3. **Forge Global's public company page** (`https://forgeglobal.com/<company>_stock/`) lists the round's post-money → use it, `"reported"`, and cite the Forge URL. **Check Forge before using any estimate.**
4. **Only a range is reported** → use the midpoint, `"range_midpoint"`, `post_money_estimated: true`.
5. **A note or SAFE with a reported valuation cap** → post = cap, `"valuation_cap"`, estimated true. Set `"instrument": "convertible_note"` or `"safe"`.
6. **Nothing public** → the estimate rule, `"estimate_rule"`, estimated true: `post = max(amount ÷ dilution, previous round's post_money + amount)`. Dilution: seed 0.20, Series A 0.22, Series B 0.18, Series C and later 0.15. Use only `amount ÷ dilution` if a source says it was a down round; then set `"down_round": true` and cite it.
   - **Cap (rules v1.9):** an estimated post-money can't be higher than the **next reported round's pre-money** (its reported post-money minus its amount), unless that next round was a reported down round. So the estimate = `min(max(...), next reported pre-money)`. Show the arithmetic in `notes`.

**Round amounts**
- If a round's amount was never reported, it may be worked out from reported totals, **if the totals and all the other rounds are sourced**. Set `"amount_estimated": true` and show the arithmetic in `notes`.

**Pitch facts** (for the pitch cards)
- When a source reports business numbers from **before the entry round's date** (users, revenue, growth, GMV, customers, downloads), save them in `"pitch_facts"`: `[{"date": "YYYY-MM", "metric": "...", "value": "...", "quote": "short quote", "sources": ["https://..."]}]`.
- Spend **at most one or two extra searches per company** on this. The funding-round article itself is often the best source. Never include facts from after the entry round; validate.js checks the dates.

**Total funding**
- Only money the company **actually received**. Leave out announced money that never arrived.
- IPO proceeds are not included. Cite a source.

**Outcomes**
- **Shutdown:** the year with a source; `value` 0.
- **Acquired:** use the price from the **acquirer's SEC filing** if there is one (8-K, 10-Q, 10-K, 20-F, proxy): the consideration for the company, excluding retention or employee-vesting awards. Use the gross consideration, **not** a figure "net of cash acquired" (the target's own cash still belongs to its shareholders). `value_basis: "sec_filing"`. Otherwise:
  - the reported price → `"reported"`
  - a reported range → midpoint, `"reported_range"`, estimated
  - **undisclosed price** → **0.5× total funding**, `"funding_0_5x"`, estimated (rules v1.8: an undisclosed price usually means a small exit, so it counts as a failure). If sources suggest a good outcome, use the reported range instead.
  - **only an upper limit is reported** ("less than $10M") → the lower of that limit and 0.5× total funding, `"upper_bound"`, estimated

  An acqui-hire or asset sale **below** total funding is a failure under the mix rule. That's fine and welcome.
- **IPO:**
  - `ipo_date` = first trading day.
  - `lockup_end` = the first day the locked-up **pre-IPO** shares may be sold, per the 424B4 prospectus: the day after the restricted period ends. Read the lock-up section carefully, including blackout or earnings clauses.
  - If shares are released in steps, use the **last** release date. Lock-ups on shares bought *in* the IPO, and employee trading windows, don't count.
  - `lockup_basis: "filing"` (describe the terms in `notes`). If no date is found: `"default_180"` = `ipo_date` + 180 days.
  - Price = the close on the **first trading day on or after** `lockup_end` (`price_date`). Yahoo's chart API works for listed tickers:
    `https://query1.finance.yahoo.com/v8/finance/chart/TICKER?period1=<unix>&period2=<unix>&interval=1d&events=split`
    It's split-adjusted, so undo any splits.
  - `shares_outstanding` from the nearest 10-Q or 10-K cover page; value = price × shares.
  - Add the IPO as the last round (`type: "IPO"`, amount = primary proceeds, post_money = shares × IPO price).
  - If that exact close can't be found, use the nearest available close within 15 days: `value_basis: "nearest_close"`, estimated, with `price_date`. Archived quote pages on archive.org (for example MarketWatch) are good sources for delisted tickers. An exact-date close always beats a nearest-date one.
  - Only if no nearby close can be found: `value_basis: "ipo_price"`, estimated.
  - If the lock-up hasn't ended by now: `"latest_close"` with `price_date`, estimated.
- **Still private:** value = post-money of the **last priced round**. Tender offers and secondary sales don't count. `last_round_date` = that round's date. (The game applies the haircut itself.)
- Outcome types are only `ipo`, `acquired`, `shutdown`, `private`.

**Mix rule (why your failure quota matters):** in every entry year, at least half the companies must have shut down, or exited for less than their total funding.

---

## 3. Sources, privacy, and rate limits

- **Allowed:** Wikipedia, press releases, tech and business news, SEC filings (S-1, 424B4, 10-K, 10-Q, 8-K, Form D, proxy), acquisition announcements, stock price data, Forge Global public pages (post-money only), and archive.org copies of these.
- **Never** open pitchbook.com or Crunchbase Pro. A free Crunchbase profile page may only be a second source.
- **SEC:** for sec.gov, efts.sec.gov, and data.sec.gov ONLY, use the User-Agent `PowerLaw research <contact email>`. Stay under 2 requests per second. EDGAR full-text search: `https://efts.sec.gov/LATEST/search-index?q=...&forms=D`.
- **Never** send that email, or any personal data, to any other site, in any header, URL, or form. Use `Mozilla/5.0` elsewhere.
- Space requests to the same site a few seconds apart. Don't bypass bot checks.
- **NEVER invent a number, date, or URL.** Cite only pages you actually opened (a search-result snippet alone isn't enough for a game-driving number). If a number can't be found, use the fallback rules above. If no fallback applies, skip the company.

---

## 4. Check your work with validate.js

Node is at `/private/tmp/claude-501/-Users-tiana--claude-spares-spare-dBCydv/f74f50ec-2796-43b9-aa42-5d415d7a8d9a/scratchpad/nodedl/node-v24.22.1-darwin-arm64/bin/node`. Before you reply, run:

```
"/private/tmp/claude-501/-Users-tiana--claude-spares-spare-dBCydv/f74f50ec-2796-43b9-aa42-5d415d7a8d9a/scratchpad/nodedl/node-v24.22.1-darwin-arm64/bin/node" "/Users/tiana/Project/AI VC GAME/scripts/validate.js" <your output file>
```

Fix every ERROR. Warnings about `pitch_card` are expected.

## 5. Output

- Write a JSON array of finished records (valid JSON, no comments) to your output path. Use your assigned ids in order, and leave `pitch_card: null` and `verification: {"status": "unverified", "notes": ""}`.
- Put useful context in `research_notes` and the `notes` fields (quotes, conflicts, judgment calls).
- **Don't write anything inside the project folder.**
- **If a company needs a decision from Tianyun** (an unclear rule, or conflicting sources you can't resolve), don't include it. List it in your reply, then pick another candidate.
- **Reply in at most 250 words:**
  - one line per record: id, name, entry date/type/amount, outcome type/year/value, failure yes/no
  - skipped candidates with a one-line reason
  - any decisions for Tianyun
