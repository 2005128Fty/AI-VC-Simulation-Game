# Pitch card style guide

**Status:** the format changed on 2026-11-22: Tianyun approved short flip cards (a one-line hook plus 2–3 lines, 40–60 words; see CLAUDE.md section 4). The rules below about generalizing still apply; the word counts and field list in the next section describe the earlier long format.

The base rules are in CLAUDE.md section 4. This page adds what the first leak tests taught.

## What a card shows

The game shows these fields, in this order:
- The **codename**, plus chips for stage, broad sector, region and founded year. The export sets these.
- The prose fields: **problem, product, business model, traction, team, risk**.
- The **terms** line ("Raising $X at a $Y post-money valuation"), with an *est.* badge when the post-money is estimated.

The prose fields plus terms must total **80–120 words**. `validate.js` checks the count and the real name.

## Rules

1. **Only facts from on or before the entry round month, each with a source.** Business numbers go in `pitch_facts`. Every claim in traction and team also goes in `pitch_card.sources`. The sources are shown on the 2026 reveal, never on the card, because URLs often contain the company name.
2. **Same tone for every company.** Write a neutral investor memo with short, plain sentences. No hype, no foreshadowing, and one honest risk on every card.
3. **Generalize what makes a company famous.** The first leak test identified all 10 cards. The tells fell into three groups:

   | What gave it away | Instead of | Write |
   |---|---|---|
   | Exact numbers from famous coverage | "$25 per hour", "$6 fee", "$19.99 or $49.99 a month", "60,000 backers, nine times its goal", a founder's quote | "a single flat hourly rate", "a flat delivery fee", "tiered monthly subscription", "a crowdfunding pre-sale far above its goal" |
   | Founders' famous previous companies | "co-founded a live-video site", "a former accelerator partner", "past roles at a payments startup and a large social network" | "a repeat consumer-internet founder", "a former startup investor", "earlier startup and tech-company experience" |
   | A company's signature quirk | "every game must offer free play", "insurers objected and it went offline", "the engineer who started the open-source project" | leave it out, or describe the category ("open-core developer software") |

4. **Keep numbers that help an investor and weren't famous:** growth rates, approximate customer counts, profitability, run-rate bands ("a multi-million-dollar run rate").
5. **No names at all:** no company, product, founder, investor, accelerator, customer, crowdfunding platform, university or city. Region comes from the export; regions with fewer than 3 companies become "Elsewhere in the US".
6. **Never false.** Generalizing is fine ("thousands of projects" for 2,900). Rounding up, or adding claims the sources don't support, is not.

## Leak test

A fresh agent sees only what the player sees, shuffled and relabeled. It must not have seen earlier versions. It guesses each company from its own knowledge, without web search. A **high-confidence correct guess** means rewrite. Some companies are famous for their concept alone (a crowdfunded TV game console, for example). For those, Tianyun decides whether to keep the company and accept that it is recognizable, or swap it out.

## Open questions for Tianyun (from round 3)

1. **Exact round size on the card.** The tester says the exact amount ("Raising $2.4M…") is the strongest remaining fingerprint for famous seeds. Option: show a band on the card ("about $2–3M at about $10–15M post-money") while the math keeps the exact numbers. The ownership preview would then need to show a band too.
2. **Companies whose concept names them** (Ouya, GitLab, PlanGrid): keep them and accept that well-informed players will recognize them, or swap them for less famous companies from the same year.
3. **How strict to be.** The tester is an AI with very broad startup knowledge, so most human players will recognize far fewer. Should the bar be "an AI can't tell" or "a typical player can't tell"?

## What the other 90 cards showed (2026-11-22)

- **Founder pedigree** was the most common tell in the first drafts ("built a server company and sold it to a chipmaker", "early executives at a fast-growing direct-to-consumer brand"). Team lines now describe roles and skills.
- **Even after two rounds of rewriting, the AI tester identified 47 of the 74 shipped cards with high confidence.** For famous companies, the concept plus year, region and the exact round size is enough, even when every phrase is generic. That supports open questions 1–3 above: showing round sizes as bands and swapping the most famous companies would help most. More rewording mostly makes cards vaguer.
- **Stealth companies:** 16 companies had no public product description from before their round. They're held, and the policy question is whether a card may use facts published within a few months after the round when they describe the plan at the time.
