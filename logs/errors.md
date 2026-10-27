# Error Log

Error types: invented number · bad source · wrong date · wrong outcome · hindsight leak · code bug

| Date | Type | Record / file | What was wrong | How it was found | Fix |
|---|---|---|---|---|---|
| 2026-10-26 | code bug (tooling) | data/candidates.csv | `sed -i` emptied the file, and commit d6ff0be stored it as 0 bytes. It happened again during the v1.3 update. | A grep for the Snap row returned nothing | Rebuilt the file from earlier output in the session. Edits now use the Edit/Write tools, and empty files are checked before each commit. |
