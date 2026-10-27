# Error Log

Error types: invented number · bad source · wrong date · wrong outcome · hindsight leak · code bug

| Date | Type | Record / file | What was wrong | How it was found | Fix |
|---|---|---|---|---|---|
| 2026-10-26 | wrong date | c0012 uBiome | The entry round was recorded as an Aug 2014 $4.5M Series A. It was really a Jan 2014 ~$1.5M AngelList note seed plus a June 2014 $3M a16z Series A. | Verification (accelerator-rule check) | Pending Tianyun's decision A |
| 2026-10-26 | wrong date | c0004 Everpix | About $800K of 2011 money (500 Startups and angels) came before the July 2012 entry round, so the company may be outside 2012–2016. | Verification | Pending Tianyun's decision A |
| 2026-10-26 | wrong date | c0015 Hyperloop One | The seed was dated by its press announcement (2015-02); the Form D first sale was 2014-12-23. | Verification | Pending Tianyun's decision B (date convention) |
| 2026-10-26 | code bug (tooling) | data/candidates.csv | `sed -i` emptied the file, and commit d6ff0be stored it as 0 bytes. It happened again during the v1.3 update. | A grep for the Snap row returned nothing | Rebuilt the file from earlier output in the session. Edits now use the Edit/Write tools, and empty files are checked before each commit. |
