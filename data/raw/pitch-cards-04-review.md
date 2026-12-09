# Pitch cards 04: review sheet (the 166 failure cards)

Written 2026-12-09. All 166 failure records added in batches 07–20 now have pitch cards in the game.

Process: 8 writer agents (card brief `logs/card-brief.md`) → automatic checks (`validate.js`: fields, 40–60 words, terms, names, source dates) → leak test by 4 fresh agents that saw only the player-visible card → the 79 cards named with high confidence went to 4 rewriter agents → `validate.js` again (0 errors).

**First leak test (166 cards):**

| Tester confidence | Guessed right | Guessed wrong |
|---|---|---|
| High | 79 | 0 |
| Medium | 45 | 2 |
| Low | 11 | 18 |
| No guess | 0 | 11 |

**Rewrites of the 79 high-confidence cards:**

- **Rewritten (32):** the tell was in wording that could be generalized (founder backstories, exact famous numbers, signature mechanics). These were rewritten and should now be much harder to name.
- **Concept (47):** extra tells were removed, but the idea itself (plus year and round size) still points to the company. Kept, per Tianyun's 2026-11-22 decision (human players recognize far fewer than an AI tester).

The rewritten cards have not been re-tested yet.

## The 79 rewritten cards

| Id | Company | Codename | Year | Status | What changed |
|---|---|---|---|---|---|
| c0122 | Revolv (formerly Mobiplug Networks Inc.) | Project Tourmaline | 2012 | rewritten | Dropped the CEO's home-energy-startup background; reworded hook. |
| c0123 | Dinner Lab, Inc. | Project Gale | 2014 | concept | Members-only pop-up dining club is the concept. Removed chef scoring dashboard, unusual-venue detail kept generic, exact 800 dinners / 10 cities / 50 staff generalized. |
| c0125 | Anki, Inc. | Project Caldera | 2012 | concept | AI consumer robotics in 2012 is the concept. Cars/track generalized to small robotic toys; dropped founder count and space/farm/industrial research. |
| c0126 | Beepi | Project Tansy | 2013 | concept | Full-service peer-to-peer used-car marketplace is the concept. Dropped 'certified' and the photos/paperwork/delivery list. |
| c0127 | Juicero, Inc. | Project Killdeer | 2013 | concept | Connected juicer plus produce-pack subscription is the concept. Removed the single-serve-coffee comparison (famous slogan), cold-press wording, and juice-retail founder bio. |
| c0128 | Luxe (founded as Luxe Valet) | Project Alphard | 2014 | concept | On-demand parking-attendant app is the concept. Removed the street-parking-prices slogan, the daily cap, and washing/fueling. |
| c0131 | Jaunt, Inc. | Project Bunting | 2014 | concept | Live-action VR film is the concept. Removed 360 3D rig and surround-sound specifics and the 'film' framing. |
| c0134 | Goldfinch Bio, Inc. | Project Milkweed | 2016 | concept | Genetics-led kidney drug company is the concept (organ kept: it is what the company does). Removed 'precision medicine' tagline and the exact patient count. |
| c0135 | Clinkle Corp | Project Buttonbush | 2012 | concept | Removed student founders, campus launch and nearby-device transfer. Still recognizable mainly by the very large 2012 seed (terms) plus phone-payments concept. |
| c0137 | Zirtual Inc. | Project Vetch | 2013 | rewritten | Dropped 'US-based, college-educated' assistants and tiered plans. |
| c0138 | Homepolish, Inc. | Project Mistral | 2016 | concept | Affordable in-person design service is the concept. Removed no-markup/hourly framing, self-funded detail and '10 markets'. |
| c0139 | Leap Transit | Project Elnath | 2015 | concept | Premium private commuter bus is the concept. Removed app-ordered food and drinks, laptop counters, exact headway and four-bus fleet. |
| c0140 | 42Floors Inc. | Project Hornbeam | 2012 | rewritten | Dropped the founder's broker's license; interior photos generalized to 'photographs spaces itself'. |
| c0144 | Ubooly, Inc. (renamed Smart Toy) | Project Wezen | 2012 | concept | Plush toy powered by a phone is the concept. Removed husband-and-wife design-agency founders and the old-phone-in-a-drawer framing; crowdfunding kept generic. |
| c0146 | Oyster (Oyster Books) | Project Madrone | 2012 | concept | Unlimited ebook subscription is the concept. Removed 'music and video went subscription' framing, phone-first and paid-by-reading details. |
| c0147 | Electric Imp, Inc. | Project Moraine | 2012 | rewritten | Dropped memory-card form factor, exact $25 / under-$1 prices, and smartphone engineering-manager bio. |
| c0149 | Silvercar, Inc. | Project Ocotillo | 2012 | concept | Counterless app-based premium airport rental is the concept. Removed 'identical premium sedans' and the car-sharing CEO bio. |
| c0152 | Meta Company (Meta Co) | Project Goshawk | 2013 | concept | Hand-tracked AR glasses is the concept. Removed CS + neuroscience student bio. |
| c0158 | Bitglass, Inc. | Project Loon | 2013 | rewritten | Dropped 'two security and networking exits'; team generalized to repeat founder plus security engineering lead. |
| c0160 | Mic Network Inc. (Mic, formerly PolicyMic) | Project Sweetgum | 2013 | rewritten | Dropped the investment-bank co-founder and the points/level-up mechanic. |
| c0162 | Nomi (retail analytics; acquired by Brickstream) | Project Tarn | 2013 | rewritten | Dropped phone-location detail and the chief-architect title; team and product generalized. |
| c0163 | Floored, Inc. | Project Bauxite | 2013 | concept | Concept (3D models of real properties) names it. Removed 3D-camera hardware, furniture test-fit and the "floor plans unchanged for decades" quote. |
| c0164 | Fixed | Project Magnolia | 2014 | concept | Concept (app that contests parking tickets) names it. Removed the photo-snap mechanic, the one-city share of weekly tickets and the exact sign-up count. |
| c0167 | Spring (Jello Labs, Inc.) | Project Heather | 2014 | rewritten | Removed the "buy from the brand's lifestyle post" mechanic and the investor co-founder; team line is now headcount only. |
| c0170 | Nextbit Systems Inc. | Project Bluff | 2014 | concept | Removed "builders of a major mobile platform" and the carrier/handset-deal and power-management bios. Stealth phone software plus the large A round still points to it. |
| c0171 | Light Labs Inc. (Light; formerly Tinz Optics, Inc.) | Project Pumice | 2014 | concept | Removed the speech-recognition CEO and "sold to a chipmaker" bios and "reinvent photography" phrasing. The multi-image phone-camera concept remains. |
| c0173 | x.ai, inc. | Project Chert | 2014 | concept | Concept (AI assistant you copy on email to schedule) names it. Removed "three earlier exits"; reworded the copy-on-email hook. |
| c0177 | Gigster, Inc. | Project Bellatrix | 2015 | rewritten | Removed "guaranteed quote in minutes" and the under-10% acceptance rate; now an upfront quote and a selective network. |
| c0182 | Hollar Inc. | Project Gneiss | 2015 | rewritten | Removed the "couple of dollars" price point, the young-women-and-moms target and the serial-founder chairman. |
| c0194 | Osterhout Group, Inc. (Osterhout Design Group, ODG) | Project Bayou | 2016 | concept | Removed military origins and "wearables veteran". The founded-year chip (1999), smart glasses and the $57.5M first round still point to it. |
| c0197 | Attic Labs, Inc. | Project Regulus | 2016 | rewritten | Removed "syncs like code" (version-control analogy) and the web-browser engineering pedigree. |
| c0198 | Abundant Robotics, Inc. | Project Pintail | 2016 | concept | Concept (apple-picking robot, 2016) names it. Removed the vacuum mechanism, the research-institute spin-out and the "two centuries" line. |
| c0201 | FiftyThree, Inc. | Project Finch | 2013 | concept | Famous tablet sketching app. Removed exact download/creation counts, the named design awards, the stylus plan and the big-tech tablet-prototype team. |
| c0206 | Common Living Inc. (Common; formerly Porchlight Community, Inc.) | Project Kingfisher | 2015 | concept | Co-living by the room in 2015 is the concept. Removed the vocational-education founder bio (now "repeat startup founder"). |
| c0207 | Katerra Inc. | Project Vireo | 2015 | concept | Vertically integrated design-make-build construction is the concept. Removed the manufacturing-CEO and real-estate-investor bios. |
| c0208 | Fasten Inc | Project Sedge | 2015 | concept | Driver-friendly flat-fee ride-hailing is the concept. Removed "keep the whole fare", the small flat per-ride fee and "no surge". |
| c0210 | Tentrr, Inc. | Project Auriga | 2015 | concept | Private-land campsite booking is the concept. Removed the platform-and-canvas-tent kit and the investment-banker founder. |
| c0224 | D2iQ, Inc. (formerly Mesosphere, Inc.) | Project Rime | 2013 | rewritten | Removed "run the data center as one computer" slogan and the two-consumer-web-companies bio. |
| c0226 | Players Tribune, Inc. (The Players' Tribune) | Project Fomalhaut | 2014 | concept | Athletes writing first-person stories is the concept. Reworded the "directly to fans, no filter" hook. |
| c0230 | AltspaceVR, Inc. | Project Buckeye | 2014 | concept | Social VR in 2014 is near-unique. Removed "bring the web along" and the mechanical-engineer founder bio. |
| c0240 | DataGravity, Inc. | Project Graupel | 2012 | concept | Data-aware storage for the mid-market is the core concept; removed the founders-sold-a-storage-company exit. |
| c0241 | PernixData, Inc. | Project Wigeon | 2012 | concept | Server-side flash acceleration for virtualized data centers is the core concept; softened the flash-pooling and no-proprietary-hardware phrasing and the team line. |
| c0242 | Coho Data, Inc. (formerly Convergent.io Technologies Inc.) | Project Crocus | 2012 | rewritten | Removed the co-creators-of-an-open-source-hypervisor team tell; team now described by skills only. |
| c0246 | Kidaptive, Inc. | Project Kinglet | 2012 | rewritten | Removed the animation-studio founder, chief-learning-officer and children's-TV-writer bios, the branded parent dashboard and episode format. |
| c0247 | CloudPhysics, Inc. | Project Megrez | 2012 | rewritten | Removed the results-as-cards display, the flash-storage example and the ex-virtualization-executive bios. |
| c0251 | Mitú (MiTu Network) | Project Vela | 2012 | concept | An online video network for young US Latinos is the core concept; removed the exact channel and subscriber counts and the beauty/fashion/food list, and generalized the TV-founder line. |
| c0253 | URX | Project Grosbeak | 2013 | concept | Mobile ads that deep-link into a shopping app are the core concept; reworded the hook and problem and dropped the media-cost-plus-fee detail. |
| c0258 | Pymetrics, Inc. | Project Lapwing | 2013 | concept | Game-based hiring assessment is the core concept; removed the neuroscientist founders and the finance/consulting client list. |
| c0259 | AgriSight Inc. (FarmLogs) | Project Corundum | 2013 | rewritten | Removed the grew-up-on-a-family-farm team line and the corn mention; replaced with a sourced problem line. |
| c0260 | Freight Farms, Inc. | Project Magnetite | 2013 | concept | A farm inside a shipping container is the core concept; removed the rooftop-farm designer team line. |
| c0264 | fitmob, inc. | Project Knoll | 2014 | rewritten | Removed the price-falls-the-more-you-attend quirk; now a plain local group-fitness marketplace. |
| c0266 | Kurbo Health, Inc. | Project Aster | 2014 | concept | A mobile weight-coaching app for kids is the core concept; removed the licensed university-clinic program and paid-tier prices. |
| c0267 | Kuvee, Inc. | Project Ilmenite | 2014 | concept | A connected wine dispenser with refills is the core concept; removed the touchscreen and the fresh-for-weeks figure. |
| c0270 | PicoBrew, Inc. | Project Kochab | 2014 | concept | An automated home-brewing appliance is the core concept; removed the crowdfunding pre-sale, the all-grain term and the mobile/wearable-device founder bios. |
| c0272 | Mighty AI (formerly Spare5, Inc.) | Project Tuff | 2014 | rewritten | Removed the venture-studio origin and the spare-time phrasing that echoed the company name. |
| c0273 | Ello, PBC (formerly Ello, Inc.) | Project Khamsin | 2014 | concept | An ad-free social network is the core concept; removed the legal bar on ads and the invite-requests-per-hour surge. |
| c0274 | Lumiata, Inc. (formerly MEDgle, Inc.) | Project Haboob | 2014 | rewritten | Removed the knowledge-graph wording; now generic predictive analytics for clinicians, delivered into hospital and insurer software. |
| c0283 | Vinli, Inc. | Project Junco | 2015 | rewritten | Removed the price, the LTE/Wi-Fi/GPS spec list and the exact app counts. |
| c0294 | Embodied, Inc. (formerly CareBots, Inc.) | Project Yarrow | 2016 | rewritten | Removed the former-CTO-of-a-consumer-robotics-company and robotics/neuroscience-professor bios; source claim no longer names the founders. |
| c0296 | Vector Launch Inc. (formerly Vector Space Systems) | Project Bushtit | 2016 | rewritten | Removed the 20-40 kg payload figure, reusable first stage and dozens of suborbital tests. |
| c0297 | READY Robotics Corp | Project Snipe | 2016 | rewritten | Team generalized (no university spinout, no tech-transfer official); research origin dropped from product. |
| c0299 | Rec Room Inc. (formerly Against Gravity Corp.) | Project Musca | 2016 | concept | Big-tech headset-team pedigree and "sports games" removed; social VR hangout in Seattle, 2016 remains recognizable by concept. |
| c0301 | Natron Energy, Inc. (formerly Alveo Energy, Inc.) | Project Chickadee | 2013 | rewritten | Pigment (Prussian blue) electrode and the "tens of thousands of cycles" figure generalized. |
| c0303 | Pixate, Inc. | Project Tupelo | 2013 | concept | "CSS", "vector graphics engine" and the January 1.0 launch generalized; "web-style styling for native apps" is the concept itself. |
| c0304 | Ringly Inc. | Project Anemone | 2013 | concept | "Ring" generalized to jewelry and CEO's e-commerce employer generalized; notification jewelry in New York, 2013 stays recognizable by concept. |
| c0305 | Refresh Inc. (Refresh.io) | Project Lupine | 2013 | concept | "Reads your calendar" and "instant profile/dossier" mechanics generalized; pre-meeting briefing app plus the $10M terms remain the tell. |
| c0312 | Teal Drones, Inc. (formerly iDrone, Inc.) | Project Pictor | 2015 | rewritten | Teen part-time test-pilot bio and the gaming app removed. |
| c0319 | AirMap, Inc. (formerly NoFlyZone, Inc.) | Project Shaula | 2015 | rewritten | Aircraft-brokerage + law-professor team and property owners' no-fly requests generalized. |
| c0324 | Ando (Ando Food, Inc.) | Project Ravine | 2016 | rewritten | "Well-known restaurant group" and the dishes-in-development program removed. |
| c0325 | Dispatch Inc. | Project Bulrush | 2016 | rewritten | Four compartments, 100-pound load and school-campus pilots generalized. |
| c0330 | Remote Year, Inc. | Project Bracken | 2016 | concept | Famous "25,000 applicants for 75 spots" stat generalized; a year of remote work in a new city each month is the concept itself. |
| c0337 | Green Throttle Games | Project Cowbird | 2012 | rewritten | "Co-founded and sold a video-game company" generalized; Android/iOS named platforms removed. |
| c0344 | Apptimize, Inc. | Project Sagitta | 2014 | rewritten | CEO's algorithmic-trading background and "visual editor" term removed; team line replaced by launch date. |
| c0347 | SOLS Systems Inc. | Project Scaup | 2014 | concept | "Built a 3D-printing factory" bio generalized and the 15-doctor figure dropped; phone-scanned 3D-printed insoles is the concept. |
| c0350 | CreativeLive, Inc. | Project Mica | 2012 | concept | "About one million students, 200+ countries, 60 instructors" and HD wording generalized; free-live, pay-to-keep classes is the concept. |
| c0353 | Cask Data, Inc. (formerly Continuuity, Inc.) | Project Markab | 2012 | rewritten | "Former chief cloud architect" title generalized. |
| c0358 | Zagster, Inc. | Project Estuary | 2012 | concept | "Text for an unlock code" and "since 2007" generalized; private-property bike share is the concept. |
| c0359 | Desti | Project Galena | 2012 | rewritten | "Just sold a travel app" and "tablet" removed. |
| c0368 | b8ta, inc. (formerly Beta Retail, Inc.) | Project Sabik | 2015 | concept | "Monthly subscription" and "real-time conversion data" generalized, survey stat softened; a software-run gadget store where makers pay to be on the shelf is the concept. |
