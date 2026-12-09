# Pitch card brief (short flip format, batches 07–20)

You write pitch cards for "Power Law", a VC fund simulation game. Players see an anonymous card for a real 2012–2016 US startup and decide whether to invest. A card must read like the pitch an investor heard **at the entry round**, with no hindsight and no names.

## Read first
- `CLAUDE.md` section 4 (format, flip design, no-hindsight rules, pitch-time cards).
- `docs/pitch-card-style.md` (how to generalize what makes a company famous; the leak test).
- `data/raw/pitch-cards-03-review.md`: the first ~150 lines show approved cards for successes and failures. Match their tone and length.
- Your records in `data/companies.json` (read only; your assignment file lists the ids): use `rounds[entry_round_index]`, `pitch_facts`, the notes and the sources as starting points. The entry round's own press announcement is usually the best pitch-time source.

## Format (validate.js checks it)
```json
"pitch_card": {
  "codename": "Project Lyra",
  "year": 2014, "stage": "Seed", "region": "SF Bay Area", "sector": "Consumer",
  "hook": "One line, at most 15 words, that makes an investor want to read on.",
  "problem": "…", "product": "…", "team": "…", "traction": "…",   // pick 2–3 of these 4
  "terms": "Raising $5.5M at a $27.5M post-money valuation",
  "sources": [{"field": "traction", "claim": "…", "date": "YYYY-MM", "url": "https://…"}]
}
```
- **Hook + the 2–3 lines: 40–60 words.** Terms don't count.
- `year` = the entry round's year; `stage` = its type. `sector` = the record's broad sector (the part before " / "). `region`: "SF Bay Area", "New York area", "Los Angeles area", "Seattle area", "Boston area", or "Elsewhere in the US" (the export recomputes it).
- `terms`: the entry round's amount and post-money from the record, rounded like the examples ("$800K", "$1.2M", "$17M", "$250M").
- `codename`: "Project <Word>", using only the words in your assignment file (each once). Skip a word that hints at the product or sector.
- No `risk` or `business_model` field; fold the business model into `product` when it matters.
- Every claim in problem, product, team and traction has an entry in `sources` with a date on or before the entry round month. Put business numbers from before the round in the record's `pitch_facts` too (return them in your output; see below).

## No-hindsight rules
- No company, product, founder, investor, accelerator, customer, platform, university or city names. Team by roles and skills, never by a famous earlier company.
- No facts from after the entry round month.
- **Stealth or pre-launch at the round** (for example a Form D long before any press): write the pitch as heard then. Later sources may describe only the idea and plan, never traction, launch results or later funding. Mark the card `"pitch_time": true`, and `"later_sources": true` if it uses sources published after the round.
- Generalize famous numbers, slogans and quirks (style guide table).
- **Failures get the same tone as successes.** Every company in these batches failed; the card must not look weak or hint at that. Write the honest bull case an investor heard.
- Never false: generalizing is fine, inventing or rounding up is not.

## Output
- Write a JSON object to your output path: `{"c0120": {"pitch_card": {…}, "pitch_facts": [ … ] }, …}`. Include `pitch_facts` only if you add facts (full list for that record, existing ones kept).
- Check your work: copy `data/companies.json` to your scratchpad, insert your cards and facts, and run `~/.local/node/bin/node "/Users/tiana/Project/AI VC GAME/scripts/validate.js" <that copy>`. Fix every error for your records (warnings about other records' missing cards are expected).
- Don't write inside the project folder. Never invent a URL; cite pages you opened. Never open pitchbook.com.
- Reply in at most 200 words: one line per card (id, codename, word count, pitch-time yes/no), and anything doubtful (thin sources, a fact you couldn't date).
