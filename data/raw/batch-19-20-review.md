# Batches 19–20 review sheet (wave 5 of the remaining failures)

Research: 6 agents (brief `logs/research-brief-wave4.md`, with the new `funding` lane that starts from entry-year funding announcements). Lanes: 2012 funding and news, 2013 funding, 2015 funding and news, 2016 funding. The usage limit stopped all six twice; they were resumed. Verification: fresh agents using `logs/verify-brief.md`.

**17 records, all failures.** Empty ids: c0363–c0367, c0370–c0373, c0375–c0379, c0381–c0385. The funding lanes for 2013, 2015 and 2016 found almost no unclaimed failures with $5M+ first rounds: most are already in the dataset.

| Year | Records | Entry ≥ $5M |
|---|---|---|
| 2012 | 12 | 2 |
| 2013 | 1 | 1 |
| 2015 | 3 | 1 |
| 2016 | 1 | 0 |
| **All** | **17** | **4** |

| id | Company | Entry round | Outcome | Total funding |
|---|---|---|---|---|
| c0350 | CreativeLive | 2012-10 Series A $3.75M (Form D) | acquired 2021, $9.33M (Fiverr 20-F) | $58.80M |
| c0351 | Twist | 2012-07 Series A $6.00M ★ (press) | shutdown 2014, $0 | $6.00M |
| c0352 | Stackdriver | 2012-09 Series A $5.00M ★ (press) | acquired 2014, $7.50M (0.5×) | $15.00M |
| c0353 | Cask Data | 2012-01 Seed $2.50M (Form D) | acquired 2018, $20.00M (0.5×) | $40.00M |
| c0354 | DataHero | 2012-05 Seed $0.86M (Form D) | acquired 2016, $5.06M (0.5×) | $10.12M |
| c0355 | Switchcam | 2012-06 Seed $1.20M (press) | shutdown 2014, $0 | $1.20M |
| c0356 | Paxata | 2012-10 Series A $1.49M (Form D) | acquired 2019, $45.00M (0.5×) | $90.00M |
| c0357 | Waywire | 2012-06 Seed $1.75M (press) | acquired 2013, $0.88M (0.5×) | $1.75M |
| c0358 | Zagster | 2012-10 Seed $1.12M (Form D) | shutdown 2020, $0 | $26.29M |
| c0359 | Desti | 2012-11 Seed $1.00M (press) | acquired 2014, $1.00M (0.5×) | $2.00M |
| c0360 | Flashnotes | 2012-10 Seed $1.80M (press) | shutdown 2016, $0 | $12.42M |
| c0361 | Kapow Events | 2012-06 Series A $1.25M (Form D) | acquired 2018, $3.92M (0.5×) | $7.84M |
| c0362 | Green Chef | 2015-04 Series A $15.50M ★ (Form D) | acquired 2018, $15.30M (HelloFresh annual report) | $67.00M |
| c0368 | b8ta | 2015-07 Seed (SAFE) $2.75M (Form D) | shutdown 2022, $0 | $87.34M |
| c0369 | New Matter | 2015-02 Series A $3.84M (Form D) | shutdown 2018, $0 | $3.84M |
| c0374 | Numerify | 2013-10 Series A $8.25M ★ (press) | acquired 2020, $44.13M (0.5×) | $88.25M |
| c0380 | Fleetsmith | 2016-03 Seed $3.10M (Form D date) | acquired 2020, $19.55M (0.5×) | $39.10M |

## Weak spots for the verifiers

**Verifier 1 (batch 19: c0350–c0361, entry year 2012)**
- **CreativeLive:** SEC $3.75M vs press $7.5–8M over several closings; check for amended or later Form Ds for the same round (multi-closing rule: final SEC total). Fiverr's 20-F price: confirm gross consideration.
- **Twist:** entry amount press only; shutdown sourced only to Wikipedia; find a second source.
- **Stackdriver:** entry press only; Google price undisclosed (0.5×); confirm the company itself was acquired.
- **Cask Data:** total funding $40M (TechCrunch citing PitchBook) vs $21.5M from Form Ds; Series A $5M (SEC) vs $10M (press). Total funding sets the 0.5× value.
- **DataHero:** total $10.12M (round sum) vs press $10.25M.
- **Switchcam:** the $1.2M includes accelerator money (500 Startups, Turner Media Camp); check the outside part is still ≥ $500K, and that the shutdown with founders hired by Facebook has no price (shutdown $0).
- **Paxata:** about $24–28M of later funding isn't itemized; the 0.5× value rests on the reported $90M total. Paxata was on an earlier skip list only for "entry round not in the lane's year".
- **Waywire, Desti:** entry amounts press only; Desti seed $1M vs $1.5M in another report.
- **Zagster:** 2013 and 2015 notes folded into the 2015 Series A; total funding estimated (about $26.3M, could be $32.1M). Outcome $0 either way.
- **Flashnotes:** press amounts don't match SEC (Feb 2014 round $1.8M SEC vs $3.6M press).
- **Kapow Events:** entry combines June 2012 notes ($350K) and Nov 2012 equity ($900K) as one Series A, as the press release does. Under the entry-round rule a first round under $500K is skipped and the next round used; check whether these are one round (one Form D?) or two, and the right date.

**Verifier 2 (batches 19–20: c0362, c0368, c0369, c0374, c0380)**
- **Green Chef:** price from HelloFresh's audited 2018 annual report (€12.3M cash, converted at the Fed H.10 rate for 2018-03-26); not an SEC filing. Check the figure and whether it is the gross consideration. Series B ($51.5M, 2017-06) amount and date are estimated.
- **b8ta:** SEC $2.75M SAFE vs press $4.5M; confirm no earlier outside money.
- **New Matter:** the only Form D is an interim filing ($3.84M sold of $7.6M offered); press says $6.5M closed. Look for an amendment. Idealab incubated it: check for earlier outside money.
- **Numerify:** no Form D; TechCrunch (2013-10) says the money closed in late 2012. Look for an earlier press report (it would move the entry to 2012).
- **Fleetsmith:** dated by the Form D (no press at the time); Apple price undisclosed (0.5×); confirm total funding $39.1M.

## Verification (fresh agents, 2026-12-09)
- **2 verifiers, 17 records:** **15 verified, 2 dropped** (Green Chef under the Sano rule; New Matter under rule c). All 15 are failures; 3 have entry rounds of $5M or more.
- **Corrections (logged in `logs/errors.md`):** b8ta entry 2015-07 → 2015-12 (first press report, TechCrunch); Flashnotes gets a working shutdown source.
- **Weak spots resolved:** CreativeLive has no later equity Form D (SEC $3.75M stands; Fiverr's $9.33M excludes a $1.5M retention bonus); Switchcam's accelerator money was about $20K; Stackdriver, Cask Data and Desti were acquisitions of the company itself; Paxata's "Debt" box is notes converted inside the same Series A filing; Kapow's June and December 2012 money is one Series A by the company's own releases (multi-closing rule); Numerify stays 2013 (first press report Oct 2013, no Form D); Fleetsmith keeps its Form D date. Twist still has only Wikipedia (citing the company's own post) for its shutdown.

## Skipped (so later batches don't re-check)
- Entry round not in the lane's year: Piston Cloud, Yesware, Citymaps, Cleave, ALDEA, Luvocracy (2013), Kenandy, Grovo, Romotive, Gyft, Amiato (2012 entry; a draft is in the w5-2013-funding working folder), Nextbit (2014 entry), Troops (2015), GrokStyle (2017), ATTN: (2014), Open Listings, Bowery Farming, Essential, Chowbotics, Eyefluence, Fieldlens
- Earlier round or money of unknown size/date: Curalate, Quarterly, 500friends, Vicarious, Ambri, AgilOne, SumAll, MobileSpan, Proximal Data, Upthere, VoloAgri, Prevoty, UNIFi Software, Colabo, Semantic Machines, Heal, Knod, Stringify, WiseBanyan, Mezi, Predata, Geenee, Arterys
- Not a failure: ThisLife, Poppin, AdStack, Meteor, Space Monkey, Ataata, JASK, Sense360, Bread, Tivli/Philo, InstaEDU, Keywee, M.Gemi, Ankasa, InfoWorks, Perch Interactive, Projector.is, LifeDojo
- Outcome or details not sourced: Trumaker, Incredible Labs, Moveline, Highlight, Solavei, Wildcard, Pixie Technology, Mark One/Vessyl, Fantex, ZeroStack, Mighty, Waterline Data, Moxxly, Tembo Systems, Brava, Homee, Edgewise, Griddable, Aporeto, ShieldX, Joymode, Coinalytics/Skry, Whipclip, ZappRx, Bucketfeet, Vulcun, Cuff, Arcadia, XTuit, Mirador, WayBlazer, Bonsai
- Other: Recce, ClusterHQ, Service Partner One (not US); Trusted Key (debt-only Form D); Habit (corporate-owned, not a venture round)
- Could be worked further: MakeTime (2015 Series A with converted notes, like Ando; Xometry price not found), Gfycat (2015 seed with converted debt; total funding unknown), Bigfoot Biomedical (2015 notes possibly founder-funded), Quartet Medicine (possibly fixable from its Form D)
