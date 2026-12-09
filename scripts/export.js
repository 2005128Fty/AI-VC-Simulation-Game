#!/usr/bin/env node
/* export.js — builds game/data.js from data/companies.json (verified records only).
 *
 *   node scripts/export.js
 *
 * game/data.js sets window.COMPANIES, window.BENCHMARKS and window.DATA_INFO, so index.html works
 * when opened straight from the computer (no server).
 *
 * The company data is base64-encoded so real names and outcomes don't show up in the page
 * source during play. This is a spoiler guard, not security: anyone with dev tools can decode it.
 *
 * Each company gets:
 *   - the fields the engine needs (rounds, entry_round_index, outcome, total_funding)
 *   - card: what the player sees during play. Until the real pitch cards are written (milestone
 *     4–5, Tianyun approves the style), this is a placeholder built from generic fields only:
 *     codename, year, stage, broad sector (the part before " / "), region, founded year, terms.
 *     The detailed sector, city, investors and pitch facts are left out because they can name
 *     the company (for example "Transportation / Hyperloop").
 *   - reveal: what the 2026 reveal shows (real name, real investors, sources).
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const COMPANIES = path.join(ROOT, 'data', 'companies.json');
const BENCHMARKS = path.join(ROOT, 'data', 'benchmarks.json');
const BRIEFINGS = path.join(ROOT, 'data', 'briefings.json');
const OUT = path.join(ROOT, 'game', 'data.js');

// Neutral codenames (trees, plants, birds, minerals, stars, weather, landforms; list extended 2026-12-09 for 266 companies). Any word that appears in a real
// company name is dropped automatically, so no codename hints at its company.
const CODENAMES = `Alder Birch Cedar Cypress Elm Hazel Hemlock Juniper Larch Linden Rowan Spruce Sycamore Willow Yew
Aspen Hawthorn Hickory Laurel Magnolia Olive Poplar Sequoia Tamarack Acacia Baobab Banyan Catalpa Ginkgo Mesquite
Heron Kestrel Osprey Wren Finch Lark Plover Egret Ibis Tern Falcon Harrier Merlin Curlew Dunlin Avocet Bittern
Condor Crane Gannet Grebe Kingfisher Lapwing Magpie Nightjar Oriole Petrel Puffin Sandpiper Starling Swallow Thrush
Warbler Agate Basalt Beryl Garnet Jasper Onyx Opal Quartz Topaz Zircon Feldspar Granite Obsidian Pyrite Mica
Jade Amber Coral Flint Gypsum Marble Shale Talc Cinnabar Malachite Azurite Sirius Vega Rigel Altair Deneb Antares
Polaris Capella Arcturus Spica Mira Castor Pollux Lyra Orion Cygnus Draco Hydra Pavo Tucana Monsoon Zephyr Mistral
Sirocco Squall Drizzle Tundra Delta Fjord Mesa Butte Canyon Glacier Lagoon Atoll Steppe Savanna
Beech Hornbeam Buckeye Butternut Chestnut Dogwood Ironwood Locust Mulberry Persimmon Redbud Sassafras Sweetgum Tupelo
Wingnut Boxelder Basswood Cottonwood Ocotillo Saguaro Manzanita Madrone Tanoak Bayberry Buttonbush Elderberry Hackberry
Juneberry Serviceberry Sumac Viburnum Witchhazel Yucca Agave Bluestem Sedge Thistle Yarrow Sorrel Tansy Vetch Clover
Heather Bracken Fescue Bulrush Cattail Milkweed Goldenrod Aster Lupine Primrose Trillium Bloodroot Columbine Foxglove
Larkspur Snowdrop Crocus Anemone Albatross Bobolink Bunting Bushtit Chickadee Cowbird Dipper Flicker Gadwall Godwit
Goshawk Grackle Grosbeak Junco Killdeer Kinglet Loon Mallard Meadowlark Merganser Murrelet Nuthatch Phoebe Pintail
Pipit Sanderling Scaup Shrike Siskin Skylark Snipe Sora Stilt Tanager Towhee Turnstone Veery Vireo Whimbrel Wigeon
Willet Woodcock Yellowlegs Alabaster Andesite Apatite Aragonite Barite Bauxite Calcite Chalcedony Chert Corundum Diorite
Dolomite Epidote Fluorite Gabbro Galena Gneiss Graphite Hematite Ilmenite Kyanite Limonite Magnetite Olivine Peridot
Pumice Rhyolite Rutile Schist Serpentine Slate Spinel Tourmaline Travertine Tuff Turquoise Wollastonite Achernar
Albireo Aldebaran Alnilam Alphard Bellatrix Betelgeuse Canopus Elnath Fomalhaut Hadar Izar Kochab Markab Megrez Menkar
Mintaka Mirach Nunki Procyon Regulus Sabik Saiph Scheat Shaula Thuban Wezen Zaniah Andromeda Aquila Auriga Bootes
Carina Cepheus Columba Corvus Dorado Fornax Grus Lacerta Lepus Lupus Mensa Musca Norma Octans Pictor Puppis Pyxis
Sagitta Scutum Sextans Vela Volans Chinook Haboob Khamsin Bora Foehn Levanter Graupel Hailstone Rime Sleet Nimbus
Cirrus Stratus Cumulus Gale Archipelago Bayou Bluff Caldera Cove Dune Estuary Geyser Gorge Inlet Isthmus Knoll Marsh
Moraine Oasis Peninsula Plateau Prairie Ravine Reef Shoal Tarn Wetland`.split(/\s+/);

// Region from HQ city, kept broad so it can't name a company.
const REGIONS = [
  [/San Francisco|Mountain View|Palo Alto|San Mateo|Redwood City|Menlo Park|Woodside|Berkeley|Sunnyvale|San Jose|Oakland|Santa Clara|Cupertino|Burlingame|South San Francisco/, 'SF Bay Area'],
  [/New York|Brooklyn|, NJ/, 'New York area'],
  [/Los Angeles|Marina del Rey|West Hollywood|Santa Monica|Irvine|San Diego|Venice|Culver City|Pasadena/, 'Southern California'],
  [/Seattle|Bellevue|Redmond|Kirkland/, 'Seattle area'],
  [/Boston|Cambridge, MA|Waltham|Somerville/, 'Boston area'],
  [/, (UT|MT|CO|ID|NV|AZ|NM|WY)$/, 'Mountain West'],
  [/, (OH|IL|MI|MN|WI|IN|MO|IA)$/, 'Midwest'],
  [/, (GA|FL|NC|SC|TN|AL)$/, 'Southeast'],
  [/, (TX|OK)$/, 'Texas'],
  [/Washington, DC|, (VA|MD|PA|DE)$/, 'Mid-Atlantic'],
];
const MIN_REGION = 3;
function region(hq) {
  for (const [re, name] of REGIONS) if (re.test(hq || '')) return name;
  return 'United States';
}

const SECTOR_GROUPS = {
  Enterprise: 'Enterprise Software', Software: 'Enterprise Software', 'Developer Tools': 'Enterprise Software',
  'Business Services': 'Enterprise Software', 'Consumer Hardware': 'Hardware', Robotics: 'Hardware',
  'Deep Tech': 'Hardware', Mobility: 'Transportation', 'Consumer Health': 'Healthcare',
};
function broadSector(s) {
  const top = String(s || 'Other').split('/')[0].trim();
  return SECTOR_GROUPS[top] || top;
}

function money(x) {
  if (x >= 1e9) return `$${+(x / 1e9).toFixed(2)}B`;
  if (x >= 1e6) return `$${+(x / 1e6).toFixed(x >= 1e8 ? 0 : 1)}M`;
  return `$${Math.round(x / 1e3)}K`;
}

// Fixed shuffle so codenames stay the same between exports.
function shuffled(list, seed) {
  const a = list.slice();
  let s = seed >>> 0;
  const rnd = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), s | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function build(companies, benchmarks) {
  const verified = companies.filter((c) => c.verification && c.verification.status === 'verified');
  const nameText = verified.map((c) => `${c.real_name} ${(c.real_investors || []).join(' ')}`).join(' ').toLowerCase();
  // Words already used by written pitch cards are kept out of the placeholder pool, so no two cards share one.
  const onCards = new Set(verified.map((c) => c.pitch_card && c.pitch_card.codename).filter(Boolean).map((n) => n.replace(/^Project /, '')));
  const names = shuffled([...new Set(CODENAMES)].filter((w) => !onCards.has(w) && !new RegExp(`\\b${w.toLowerCase()}\\b`).test(nameText)), 20121226);
  const ids = verified.filter((c) => !(c.pitch_card && c.pitch_card.codename)).map((c) => c.id).sort();
  if (names.length < ids.length) throw new Error(`Only ${names.length} codenames for ${ids.length} companies without a card codename`);
  const codename = Object.fromEntries(ids.map((id, i) => [id, `Project ${names[i]}`]));

  // A region with only one or two companies would point to them, so small regions are merged.
  const regionCount = {};
  for (const c of verified) regionCount[region(c.hq)] = (regionCount[region(c.hq)] || 0) + 1;
  const regionFor = (c) => (regionCount[region(c.hq)] >= MIN_REGION ? region(c.hq) : 'Elsewhere in the US');

  const out = verified.map((c) => {
    const entry = c.rounds[c.entry_round_index];
    const pc = c.pitch_card || null;
    // A card's source URLs often contain the company name, so they go to the reveal, not the card.
    const { sources: pitchSources, ...pcText } = pc || {};
    const card = pc ? { ...pcText, codename: pcText.codename || codename[c.id], region: regionFor(c), founded: c.founded || null } : {
      codename: codename[c.id],
      year: parseInt(entry.date.slice(0, 4), 10),
      stage: /seed/i.test(entry.type) ? 'Seed' : entry.type,
      region: regionFor(c),
      sector: broadSector(c.sector),
      founded: c.founded || null,
      terms: `Raising ${money(entry.amount)} at a ${money(entry.post_money)} post-money valuation`,
      placeholder: true,
    };
    const o = c.outcome;
    return {
      id: c.id,
      entry_round_index: c.entry_round_index,
      total_funding: c.total_funding,
      rounds: c.rounds.map((r) => ({
        date: r.date,
        type: r.type,
        amount: r.amount,
        post_money: r.post_money,
        post_money_estimated: !!r.post_money_estimated,
        post_money_basis: r.post_money_basis || null,
        amount_estimated: !!r.amount_estimated,
      })),
      outcome: Object.fromEntries(Object.entries({
        type: o.type, value: o.value, estimated: !!o.estimated, value_basis: o.value_basis,
        ipo_date: o.ipo_date, lockup_end: o.lockup_end, price_date: o.price_date,
        year: o.year, date: o.date, last_round_date: o.last_round_date,
      }).filter(([, v]) => v !== undefined)),
      card,
      reveal: {
        name: c.real_name,
        sector: c.sector,
        hq: c.hq,
        investors: c.real_investors || [],
        outcome_sources: (o.sources || []).slice(0, 3),
        entry_sources: (entry.sources || []).slice(0, 2),
        pitch_sources: (pitchSources || []).map((s) => s.url).filter((u, i, a) => u && a.indexOf(u) === i),
      },
    };
  });
  return { companies: out, benchmarks };
}

// Market briefings (data/briefings.json): one per new-deal year, shown at the start of that year.
// No-hindsight and no-names checks; any problem stops the export.
const BRIEF_YEARS = [2012, 2013, 2014, 2015, 2016];
const EXTRA_NAMES = ['Snapchat', 'Oculus', 'Jet', 'Rift'];  // short forms that the name list below misses
function nameWords(companies) {
  const words = new Set(EXTRA_NAMES);
  for (const c of companies) {
    const base = String(c.real_name).replace(/\(.*?\)/g, ' ').replace(/,?\s+(Inc\.?|Holdings|Corporation|Corp\.?|Co\.|LLC|Technologies|Markets|Systems|Media|Health|Industries)\b.*$/i, '').trim();
    if (base) words.add(base);
    const alt = /\((?:formerly\s+)?([^)]+)\)/i.exec(c.real_name);
    if (alt) words.add(alt[1].replace(/,?\s+Inc\.?$/i, '').trim());
  }
  return [...words].filter((w) => w.length >= 3);
}
function checkBriefings(briefings, companies) {
  const errors = [];
  const names = nameWords(companies);
  const yearsSeen = briefings.map((b) => b.year);
  for (const y of BRIEF_YEARS) if (yearsSeen.filter((x) => x === y).length !== 1) errors.push(`${y}: expected exactly one briefing`);
  for (const b of briefings) {
    const tag = `briefing ${b.year}`;
    if (!BRIEF_YEARS.includes(b.year)) errors.push(`${tag}: year outside 2012–2016`);
    if (!b.headline) errors.push(`${tag}: no headline`);
    if (!Array.isArray(b.bullets) || b.bullets.length < 3) errors.push(`${tag}: needs at least 3 bullets`);
    const latest = `${b.year}-03`;  // sources published by the end of March of that year
    const items = [...(b.bullets || []).map((x) => ({ urls: x.sources, date: x.source_date, what: 'bullet' })),
      // an indicator shown as "n/a" (no approved source found) has no number, so it needs no source
      ...(b.indicators || []).filter((x) => x.value !== 'n/a').map((x) => ({ urls: [x.source], date: x.source_date, what: `indicator "${x.label}"` }))];
    for (const it of items) {
      if (!(it.urls || []).length || !it.urls.every((u) => /^https?:\/\//.test(u || ''))) errors.push(`${tag}: ${it.what} has no source URL`);
      if (!/^\d{4}-\d{2}/.test(it.date || '')) errors.push(`${tag}: ${it.what} has no source_date`);
      else if (it.date.slice(0, 7) > latest) errors.push(`${tag}: ${it.what} source dated ${it.date}, after ${latest} (hindsight)`);
    }
    const text = [b.headline, b.summary, ...(b.bullets || []).map((x) => x.text), ...(b.indicators || []).flatMap((x) => [x.label, x.value, x.note])].filter(Boolean).join(' \n ');
    for (const n of names) {
      const re = new RegExp(`(^|[^A-Za-z0-9])${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^A-Za-z0-9]|$)`);  // case-sensitive: several names are common words (Secret, Couple, Root)
      if (re.test(text)) errors.push(`${tag}: mentions "${n}" (a game company)`);
    }
  }
  return errors;
}
// What the game needs from a briefing (source URLs stay; they're news links from before that year).
const briefingForGame = (b) => ({
  year: b.year, as_of: b.as_of, headline: b.headline, summary: b.summary || '',
  // pending = an indicator whose source waits for Tianyun's OK; it stays out of the game
  indicators: (b.indicators || []).filter((x) => !x.pending).map((x) => ({ label: x.label, value: x.value, note: x.note || '', source: x.source, chart_label: x.chart_label })),
  bullets: (b.bullets || []).map((x) => ({ text: x.text, sources: x.sources })),
});

function main() {
  const companies = JSON.parse(fs.readFileSync(COMPANIES, 'utf8'));
  const benchmarks = fs.existsSync(BENCHMARKS) ? JSON.parse(fs.readFileSync(BENCHMARKS, 'utf8')) : [];
  const briefings = fs.existsSync(BRIEFINGS) ? JSON.parse(fs.readFileSync(BRIEFINGS, 'utf8')) : [];
  if (briefings.length) {
    const errs = checkBriefings(briefings, companies);
    if (errs.length) { console.error('Briefing problems (export stopped):\n  ' + errs.join('\n  ')); process.exit(1); }
  }
  const { companies: out, benchmarks: bm } = build(companies, benchmarks);
  const b64 = Buffer.from(JSON.stringify(out), 'utf8').toString('base64');
  const info = { exported: new Date().toISOString().slice(0, 10), companies: out.length, benchmarks: bm.length, briefings: briefings.length };
  const js = `// Generated by scripts/export.js from data/companies.json (verified records only). Do not edit by hand.
// Company data is base64-encoded so names and outcomes don't show in the page source (a spoiler guard, not security).
(function () {
  var bin = atob(${JSON.stringify(b64)});
  var bytes = new Uint8Array(bin.length);
  for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  window.COMPANIES = JSON.parse(new TextDecoder().decode(bytes));
})();
window.BENCHMARKS = ${JSON.stringify(bm)};
window.BRIEFINGS = ${JSON.stringify(briefings.map(briefingForGame))};
window.DATA_INFO = ${JSON.stringify(info)};
`;
  fs.writeFileSync(OUT, js);
  const skipped = companies.length - out.length;
  console.log(`Wrote ${path.relative(ROOT, OUT)}: ${out.length} companies${skipped ? ` (${skipped} unverified skipped)` : ''}, ${bm.length} benchmark records, ${briefings.length} briefings, ${(js.length / 1024).toFixed(0)} KB`);
}

module.exports = { build, region, broadSector, money, checkBriefings, nameWords };
if (require.main === module) main();
