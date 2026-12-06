# Research brief v4: failure batches 07+ (rules v2.1)

This adds to `logs/research-brief.md` (v3). Read v3 first and follow everything in it, except where this file says otherwise.

## What changed
- **Rules v2.1 (Tianyun, 2026-12-01):** the target is 300 companies. The new 200 are all **failures**: companies that shut down, or were acquired for less than their total funding. Every record you write must be a failure under the mix rule.
- **Round size matters.** Today, failures in the game raised smaller entry rounds than the winners, so "back the biggest rounds" wins without skill. **At least 2 of your 5 records must have an entry round of $5M or more.** The rest can be any size from $500K up.
- **Skip companies that went public** (IPO, SPAC merger, direct listing, Reg A+ listing). The game values an IPO at the lock-up close, so a company that listed and later went bankrupt is not a failure in the game.
- **Skip companies acquired at a good price**, and any company where the acquisition price can't be judged against total funding.
- **Spread across years:** your 5 records should cover at least 3 different entry years (2012–2016).

## Candidate names from PitchBook (discovery only)
Tianyun looked up US companies marked out of business in her PitchBook account. Your assignment message gives you a slice of those names. Rules:
- Use the names **only to decide which companies to research**. PitchBook's list does not filter on the entry year, so screen every name (quick fit check in v3, section 1, at most about 4 fetches each).
- **Never open pitchbook.com, and never cite PitchBook** as a source. Every number needs a public URL, exactly as in v3 (news articles that cite PitchBook data are fine).
- If your slice runs out before you have 5 records, use the free failure sources in v3 (YC "Inactive" companies via the yc-oss mirror, post-mortem lists, TechCrunch shutdown searches). Stay out of the other agents' slices.

## Tools
- Node: `~/.local/node/bin/node` (the v3 path no longer exists). Validate with:
  `~/.local/node/bin/node "/Users/tiana/Project/AI VC GAME/scripts/validate.js" <your output file>`
- Rules file: `docs/rules.md` is now v2.1. Valuation and outcome rules are unchanged since v1.9.

## Reply (at most 250 words)
- one line per record: id, name, entry date/type/amount (mark ≥ $5M), outcome type/year/value
- skipped candidates with a one-line reason (so later batches don't re-check them)
- any decisions for Tianyun
