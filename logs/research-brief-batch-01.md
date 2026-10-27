# Research brief: Power Law pilot batch

You are researching real US startups for "Power Law", a VC fund simulation game. Accuracy matters more than speed. A separate verification session will later check every number you write against its source, so any invented or unsupported number will be caught and logged as an error.

## Read first
- /Users/tiana/Desktop/AI VC GAME/docs/schema.md: the exact record format. Follow it exactly.
- /Users/tiana/Desktop/AI VC GAME/CLAUDE.md sections 3 and 7: the data plan and research rules.
- /Users/tiana/Desktop/AI VC GAME/docs/rules.md section 5: how outcomes are valued.

## Hard rules
1. NEVER invent a number, a date, or a URL. Every URL you cite must be one you actually opened (WebFetch) or saw in search results, and it must support the number it's attached to. If you can't find a number, write null and explain in `notes`/`research_notes`.
2. Allowed sources: Wikipedia, company press releases and blogs, tech news (TechCrunch, Bloomberg/Reuters/WSJ free pages, Fortune, Forbes, Business Insider, Axios, The Information free pages, etc.), SEC filings (S-1, 424B, 10-K, 10-Q, Form D on sec.gov), acquisition announcements, and historical stock price pages (for example stockanalysis.com, macrotrends, Yahoo Finance, companiesmarketcap). NOT allowed: PitchBook, Crunchbase Pro, or any paywalled page. A free Crunchbase page may only be a SECOND source, never the only one.
3. Don't hit sites fast: no more than about one fetch every few seconds to the same site.
4. Estimates (only when the real number isn't public; always set the flag and say so in notes):
   - Unknown post-money: post_money = amount / dilution. Seed 0.20, Series A 0.22, Series B 0.18, Series C and later 0.15. Set post_money_estimated: true.
   - Undisclosed acquisition price: use a reported range if there is one (value_basis "reported_range", use the midpoint, estimated: true, give the range in notes). Otherwise value = total_funding, value_basis "funding_1x", estimated: true.
   - A reported valuation like "valued at about $X" in a reputable news source counts as reported (not estimated), but quote the phrase in notes.
5. IPOs: lockup_end = ipo_date + exactly 6 months (game rule, even if the real lock-up was staggered; mention the real one in notes). value = closing price on lockup_end (or the last trading day before it, if it's a weekend or holiday; say which) × shares outstanding near that date (from the nearest 10-Q/10-K cover page; total of all share classes). Record price_used and shares_outstanding with sources for both. If the lock-up close can't be found, use the IPO price, value_basis "ipo_price", estimated: true. Also add the IPO itself as the last round (type "IPO", amount = primary proceeds to the company, post_money = market cap at the IPO price).
6. Still-private companies: value = post_money of the last priced round (no haircut; the game applies it). last_round_date = that round's date.
7. Shutdowns: find the shutdown year and a source. value = 0.
8. total_funding: total equity raised before exit (or to date), excluding IPO proceeds, with a source.
9. Rounds: include every priced round from the entry round (the company's first institutional seed or Series A) to the exit. Dates as YYYY-MM. Amounts in plain US dollars (8000000, not "8M").
10. The entry round must be dated 2012–2016 and must be the company's FIRST institutional round (seed or Series A from VCs or institutional seed funds; YC's standard deal and small angel checks before it don't count). HQ must be in the US.
11. Leave pitch_card null. Set verification.status to "unverified". Don't write anything inside the project folder.

## If a company doesn't fit
If a company's first institutional round falls outside 2012–2016, isn't US-based, or its key numbers (entry round amount, outcome) can't be found at all, swap it for one of YOUR backups (listed in your assignment) with the same entry year if possible. Keep the same id. Explain the swap in research_notes. Never research more than 5 companies in total (plus a quick fit check on a backup). Don't add companies that aren't on your list.

## Output
Write a JSON array of your records (valid JSON, no comments) to the output path in your assignment. Then reply with a short summary: for each company, the entry round (date, type, amount, post-money, estimated?), the outcome type, year and value, total_funding, any swaps, and every number you couldn't find or had to estimate.
