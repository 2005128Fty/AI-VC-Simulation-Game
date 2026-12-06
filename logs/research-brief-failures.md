# Research brief v5: failure batches 08+ (rules v2.3)

This adds to `logs/research-brief.md` (v3). Read v3 first and follow everything in it, except where this file says otherwise.

## New in v5 (batches 08–16)
- **One entry year per agent.** Your assignment gives you the year, the number of records (usually 6), your ids, and your discovery lane. All your records must have their entry round in that year.
- **At least 2 of your records need an entry round of $5M or more (aim for 3)**, measured by the SEC amount when there is a Form D (rule (b) below).
- **Claims list (prevents duplicates).** Before you screen any candidate, search the shared file `claims.txt` (path in your assignment) for its name. If it's there, skip it. If not, **append** a line `Name | <your lane>` before you spend more than one fetch on it, whether or not it ends up a record. Append only; never rewrite the file.
- **Rules added since v4 (docs/rules.md v2.2–v2.3):**
  - (a) **Asset-only sale with no price** (the buyer took the assets, technology or platform, with or without some staff) = **shutdown ($0)**. 0.5× total funding only when sources say the company itself was acquired.
  - (b) **Press amount vs SEC amount:** if a round's press amount and its Form D amount sold differ, use the **SEC amount** (the latest Form D or amendment for that round), and note the press figure.
  - (c) If sources mention an **earlier outside or angel round of unknown size** before your entry round, skip the company (Tianyun dropped Raden for this).
- **SEC access:** a privacy hook blocks the custom SEC User-Agent. Read EDGAR pages (full-text search, company browse, Form D `primary_doc.xml`) with WebFetch instead. Don't send any personal data anywhere.
- **Weak spots:** start each record's `research_notes` with `WEAK SPOTS:` and list what a verifier should check (judgment calls, thin sources, conflicts). Write "none" if there are none.
- Disk space is fine now. Keep working files in your own scratchpad folder.

## What changed
- **Rules v2.1 (Tianyun, 2026-12-01):** the target is 300 companies. The new 200 are all **failures**: companies that shut down, or were acquired for less than their total funding. Every record you write must be a failure under the mix rule.
- **Round size matters.** Today, failures in the game raised smaller entry rounds than the winners, so "back the biggest rounds" wins without skill. **At least 2 of your 5 records must have an entry round of $5M or more.** The rest can be any size from $500K up.
- **Skip companies that went public** (IPO, SPAC merger, direct listing, Reg A+ listing). The game values an IPO at the lock-up close, so a company that listed and later went bankrupt is not a failure in the game.
- **Skip companies acquired at a good price**, and any company where the acquisition price can't be judged against total funding.
- ~~Spread across years~~ (batch 07 only; from batch 08 each agent covers one year, see v5 above). Likewise "2 of your 5" becomes "2 of your 6, aim for 3".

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
