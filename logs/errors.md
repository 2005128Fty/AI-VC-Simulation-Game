# Error Log

Error types: invented number · bad source · wrong date · wrong outcome · hindsight leak · code bug

| Date | Type | Record / file | What was wrong | How it was found | Fix |
|---|---|---|---|---|---|
| 2026-10-26 | wrong date | c0012 uBiome | The entry round was recorded as an Aug 2014 $4.5M Series A. It was really a Jan 2014 ~$1.5M AngelList note seed plus a June 2014 $3M a16z Series A. | Verification (accelerator-rule check) | Fixed under rules v1.5: entry is the Jan 2014 note seed; the a16z $3M Series A is a separate round |
| 2026-10-26 | wrong date | c0004 Everpix | About $800K of 2011 money (500 Startups and angels) came before the July 2012 entry round, so the company is outside 2012–2016. | Verification | Dropped under rules v1.5; record kept in logs/dropped/ |
| 2026-10-26 | wrong date | c0005 Blue Apron | The research skipped the 2012 $900K angel seed (the research brief said angel checks don't count). | Verification | Fixed under rules v1.5: entry is the 2012 seed, so Blue Apron moves to the 2012 pool |
| 2026-10-26 | wrong date | c0015 Hyperloop One | The seed was dated by its press announcement (2015-02); the Form D first sale was 2014-12-23. | Verification | No change: rules v1.5 uses press dates |
| 2026-10-26 | wrong date | c0002, c0007, c0017, c0018 | Entry rounds were dated by the Form D first sale or another date, not the first press report (Gusto 2012-04 → 2012-12, Secret 2013-11 → 2013-12, Cheddar 2016-02 → 2016-01, Zume 2016-11 → 2016-12). | Applying rules v1.5 | Re-dated; no pool year changed |
| 2026-10-27 | bad source | c0092 Circa | The derived 2014 round ($4.05M) subtracted only the known rounds ($1.65M) from the $5.7M total, but GeekWire shows $2.4M raised by Oct 2013. | Verification (batch 05) | $3.3M (= $5.7M − $2.4M); post-money $16.5M |
| 2026-10-27 | bad source | c0094 PlanGrid | Missed a Sept 2017 Series B extension ($6.875M, Form D); the value used cash only ($772.4M), not the assumed awards. | Verification (batch 05) | Round added from the Form D; value $777.6M (same reading as Quip and Anchor) |
| 2026-10-27 | wrong date | c0081 Auth0 | The entry round was dated by the press report (2014-09), but the Form D first sale (2014-02-10) was more than 6 months earlier. | Verification (batch 05) | 2014-02 (v1.8 SEC-date exception); removed a pitch fact dated after it |
| 2026-10-27 | wrong date | c0082 Maple | The entry round was dated by the Form D (2014-08), but the press reported it in Nov 2014 (within 6 months). | Verification (batch 05) | 2014-11 (press-date rule) |
| 2026-10-27 | wrong date | c0057 Plastiq | The entry round was dated by its Form D (2012-04), but VC News Daily reported it on 05/14/12. | Verification (batch 03) | Date 2012-05 (press-date rule) |
| 2026-10-27 | wrong outcome | c0044 Oculus VR | Used Facebook's 10-K figure net of $20M cash acquired ($1,853M). | Verification (batch 03) | $1,873M gross consideration (rule clarified: not net of cash acquired) |
| 2026-10-27 | wrong outcome | c0050 Jet.com | Used Walmart's 10-K $2.4B "net of cash acquired". | Verification (batch 03) | ~$2.5B = $3.3B total − $0.8B compensation, from the 10-Q and 10-K |
| 2026-10-27 | wrong outcome | c0049 Checkr | Missed the Apr 2022 Series E-1 ($120M Form D; valued at $5B per TechCrunch), so the last round was wrongly 2021 (50% haircut). | Verification (batch 03) | Round added; value $5.0B, last round 2022-04 (no haircut); total funding $679M |
| 2026-10-27 | bad source | c0042 FlightCar | Total funding ($20M) was as of Sept 2014; a Sept 2015 Form D shows $20.7M more. | Verification (batch 03) | Round added; total funding ~$40.7M |
| 2026-10-27 | bad source | c0029 Hukkster | The entry amount ($1M) came from Wikipedia, which adds a $250K angel seed to the $750K Winklevoss round. | Verification (batch 02) | Entry corrected to the $750K round (the $250K seed is under $500K); NYT DealBook cited |
| 2026-10-26 | code bug (tooling) | data/candidates.csv | `sed -i` emptied the file, and commit d6ff0be stored it as 0 bytes. It happened again during the v1.3 update. | A grep for the Snap row returned nothing | Rebuilt the file from earlier output in the session. Edits now use the Edit/Write tools, and empty files are checked before each commit. |
