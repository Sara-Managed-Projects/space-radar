// data/layers.js — registry/layers.yaml expressed in JS, with the selection rules as real code.
//
// CONTRACT (tests/test_contract.mjs):
//   export const LAYERS: Array<{id, display, klass, source, propagator, frame,
//                               moments:{wonder,now,next}, select(records), budget,
//                               defaultOn, colour, glyph, nearKm, card}>
//   export async function loadLayer(layer): Promise<Record[]>
//   export function enabledLayers(moment): Layer[]
//
// Additions beyond the contract, documented in the build report:
//   export const NOTABLE, DEBRIS_NOTABLE   the hand-kept lists, one reason per row
//   export function layerById(id)
//   export async function loadLayerDetailed(layer)  records PLUS the source's LoadResult, so the
//                                                   status panel can say why a layer is thin
//
// A selection rule is DATA that happens to be written as a function: each one is three lines and
// says out loud what it selects. Adding a layer is a row here plus, at most, one predicate.

import { load } from './sources.js';
import { parseCelestrakGP, launchesPart, parseComets, parseHorizonsVectors, parseNeoApproaches, parseExoplanets, parseDso, parseGdacsCyclones, isGeostationary, skyToSunInertialKm } from './parsers.js';
// data/sample.js (with data/sites.js and data/oddities.js, about 85 kB minified) holds the rows of seven layers the
// light embed never loads (forge internal #737). It is fetched by those layers' prepare(), here in loadLayer, and
// never by js/embedlite.js, which loads the worlds and the stations only (registry/budgets.yaml
// embed_first_visit_bytes). Nor by the full map's boot (perf review, 11 Dec 2026): the first layer that needs the rows
// fetches them here, after the boot screen has lifted (tests/test_boot_diet.mjs keeps them out). A layer's `sample`/`always` below reads it only after its
// prepare() has run; called before that, it throws, and loadLayer's catch reports the layer as not loaded.
let SAMPLE = null;
/** Load data/sample.js once; what every layer whose rows live there awaits first. Scripts that call a row's `sample()` directly await it too. */
export function prepareSamples() {
  return SAMPLE ? Promise.resolve(SAMPLE) : import('./sample.js').then((m) => (SAMPLE = m));
}
const fromSample = (name) => (...args) => {
  if (!SAMPLE) throw new Error(`data/sample.js is not loaded yet (${name}): await the layer's prepare() first`);
  return SAMPLE[name](...args);
};
const handKeptSites = fromSample('handKeptSites');
const sampleOddities = fromSample('sampleOddities');
const farBodies = fromSample('farBodies');
const namedComets = fromSample('namedComets');
const sampleAsteroids = fromSample('sampleAsteroids');
const namedAsteroids = fromSample('namedAsteroids');
const sampleDeepSpace = fromSample('sampleDeepSpace');
const sampleReentries = fromSample('sampleReentries');
import { worldRecords } from '../scene/worlds.js';
import { EXOTICS } from './exotics.js';
import { COPY, t, fmt } from '../copy/en.js';
import { shownPeriod } from '../scene/pulse.js';
import { SYSTEMS } from './systems.js';
import { LAYER_ROWS } from './layers.registry.js';
import { propagate } from '../propagate/index.js';

const DAY_MS = 86400000;

// Class colours, verbatim from docs/design-language.md. No red. No purple gradients.
const C = {
  exotic: '#FF8FA3',
  dso: '#D8B4FF',
  exoplanet: '#8EE3A8',
  star: '#FFF3C4',
  world: '#E8ECF2',
  station: '#F2F4F7',
  satellite: '#7FD1FF',
  debris: '#7A8494',
  rocket: '#FFD166',
  probe: '#C3A6FF',
  telescope: '#9EF0D8',
  asteroid: '#B8926A',
  comet: '#D9F3FF',
  site: '#F58F7C',
  storm: '#9DB4FF', // scene/glyphatlas.js CLASS_COLOURS.storm says why this one
  // Spec 0053 design section 3: the aurora's green, the 557.7 nm line. Only the layers panel's
  // swatch; the shell's own colours are emission light in scene/aurora.js.
  aurora: '#5CFF8A',
  // Spec 0066: lightning through cloud, the blue-white scene/weather/lightning.js draws a flash in.
  lightning: '#B8CCFF',
};

// =================================================================================================
// The hand-kept lists. Every row carries a reason a reviewer can argue with (spec 0008 req 7).
// =================================================================================================
//
// EVERY id below was checked against the live CelesTrak `active` and `visual` groups on
// 2026-09-06 and the name that came back is in the comment. An id I could not confirm is not
// here: a wrong catalogue number does not fail, it silently draws the wrong object, which is the
// worst failure this app has.

// A CRAFT THAT ENDS LEAVES THIS LIST for data/ended.js NOTABLE_ENDED, which says why: Swift (28485) re-entered on
// 2026-11-04 and was still described here as working twelve days later. scripts/check_notable_decay.py finds the next.
/** @type {Array<{noradId:number, name:string, why:string}>} */
export const NOTABLE = [
  { noradId: 25544, name: 'ISS (Zarya)', why: 'People have lived here without a break since November 2000. At its best it is about as bright as Venus, the brightest artificial object in the sky.' },
  { noradId: 48274, name: 'CSS (Tianhe)', why: "The core of China's space station, first crewed in June 2021 and never empty since June 2022." }, // Shenzhou-13 landed 16 April 2022 (english.www.gov.cn, Xinhua), Shenzhou-14 docked 5 June 2022 (en.cmse.gov.cn/missions/shenzhouXIV/); read 2026-11-16
  { noradId: 20580, name: 'Hubble Space Telescope', why: 'In orbit since April 1990, and the source of the pictures everybody has seen. Still working.' },
  { noradId: 25867, name: 'Chandra X-ray Observatory', why: 'It sees the X-rays from black holes eating. Its orbit reaches a third of the way to the Moon.' },
  { noradId: 25989, name: 'XMM-Newton', why: "Europe's X-ray telescope, the biggest science satellite ever built in Europe." }, // ESA's factsheet, word for word, 3.8 t (esa.int/Science_Exploration/Space_Science/XMM-Newton/XMM-Newton_factsheet); Envisat was 8.2 t; read 2026-11-16
  { noradId: 43435, name: 'TESS', why: 'It found thousands of planets around other stars by watching them dim their own suns.' },
  { noradId: 38358, name: 'NuSTAR', why: 'Its detectors sit ten metres from its mirrors on a mast that unfolded in orbit.' },
  { noradId: 25994, name: 'Terra', why: 'Since 1999 it has taken the picture of the whole planet that most maps of vegetation are built from.' },
  { noradId: 27424, name: 'Aqua', why: 'It measures where the water is — clouds, ice, ocean temperature — twice a day, everywhere.' },
  { noradId: 28376, name: 'Aura', why: 'It watches the ozone layer, which is slowly recovering now that the chemicals that damaged it are being phased out.' },
  { noradId: 37849, name: 'Suomi NPP', why: 'Its night-time camera is where the famous picture of Earth’s city lights comes from.' },
  { noradId: 43013, name: 'NOAA 20 (JPSS-1)', why: 'One of the satellites your weather forecast is actually made of.' },
  { noradId: 54234, name: 'NOAA 21 (JPSS-2)', why: 'Its twin, half an orbit behind, so the planet is measured twice as often.' },
  { noradId: 39084, name: 'Landsat 8', why: 'Landsat has imaged Earth’s land continuously since 1972, and Landsat 8 and 9 together cover it about every eight days.' },
  { noradId: 49260, name: 'Landsat 9', why: 'The newest of them, and the reason that record has no gap in it.' },
  { noradId: 39634, name: 'Sentinel-1A', why: 'Radar, so it sees through cloud and at night. Floods and oil spills are found with this.' },
  { noradId: 40697, name: 'Sentinel-2A', why: 'Free 10-metre pictures of the whole land surface, which is why so many maps look better than they used to.' },
  { noradId: 42063, name: 'Sentinel-2B', why: 'Its twin on the opposite side of the same orbit, halving the wait for a clear day.' },
  { noradId: 46984, name: 'Sentinel-6A', why: 'It measures sea level to within a couple of centimetres from 1 300 km up.' },
  { noradId: 41240, name: 'Jason-3', why: 'The previous link in that same 30-year sea-level record.' },
  { noradId: 43613, name: 'ICESat-2', why: 'It fires 10 000 laser pulses a second at the ice sheets and counts the photons that come back.' },
  { noradId: 43476, name: 'GRACE-FO 1', why: 'Two satellites chasing each other, weighing groundwater by how the gap between them changes.' },
  { noradId: 40376, name: 'SMAP', why: 'It measures how wet the soil is, everywhere, every three days.' },
  { noradId: 41866, name: 'GOES 16', why: 'A weather satellite that sits still over one spot, 35 786 km up. It kept the Atlantic hurricane watch until GOES 19 took over in April 2025. Now a spare.' }, // NOAA NESDIS: GOES-16 and GOES-17 "both serve as on-orbit backups" (nesdis.noaa.gov/our-satellites/currently-flying/geostationary-satellites, read 2026-11-16)
  { noradId: 43226, name: 'GOES 17', why: 'Its Pacific counterpart until GOES 18 took over, and now a spare in orbit too.' },
  { noradId: 51850, name: 'GOES 18', why: 'The one watching the US west coast and the Pacific storms.' },
  { noradId: 60133, name: 'GOES 19', why: 'The newest of them. It took over the Atlantic hurricane watch in April 2025.' },
  { noradId: 38771, name: 'MetOp-B', why: "Europe's polar weather satellite. Its soundings do more for a 3-day forecast than any other instrument." },
  { noradId: 43689, name: 'MetOp-C', why: "The newest of Europe's first three MetOp satellites, working alongside MetOp-B." }, // EUMETSAT: Metop-A retired 30 November 2021, "Metop-B and -C are still operational", Metop-SGA1 launched 13 August 2025 (eumetsat.int/our-satellites/metop-series, read 2026-11-16)
  { noradId: 37846, name: 'GSAT0101 (Galileo-PFM)', why: "The first satellite of Europe's own version of GPS. Your phone probably uses it." },
  { noradId: 32060, name: 'WorldView-1', why: 'A commercial camera sharp enough to count cars, and the reason satellite pictures are in the news.' },
  { noradId: 35946, name: 'WorldView-2', why: 'Its successor, and one of the brighter commercial satellites to spot at dusk.' },
];

/** @type {Array<{noradId:number, name:string, why:string}>} */
export const DEBRIS_NOTABLE = [
  { noradId: 27386, name: 'Envisat', why: 'Eight tonnes, dead since 2012, tumbling in one of the busiest orbits there is. Nobody can reach it to bring it down.' },
  { noradId: 694, name: 'Atlas Centaur 2', why: 'An empty rocket stage from 1963. It is still one of the easiest things to see with the naked eye.' },
  { noradId: 733, name: 'Thor Agena D rocket body', why: 'Launched in 1964 and still up there, still slowly turning end over end.' },
  { noradId: 16182, name: 'SL-16 rocket body', why: 'A nine-tonne Zenit second stage. Dozens of these are the single largest lump of mass left in low orbit.' },
  { noradId: 10967, name: 'Seasat 1', why: 'It worked for 105 days in 1978, invented ocean radar from space, and has been dead ever since.' },
  { noradId: 6153, name: 'OAO 3 (Copernicus)', why: 'An orbiting telescope switched off in 1981. It is still in the same orbit it worked in.' },
  { noradId: 3597, name: 'OAO 2', why: 'The first successful space telescope, 1968. Nothing has touched it since 1973.' },
  { noradId: 12139, name: 'SL-8 rocket body', why: 'One of hundreds of Kosmos-3M stages left in orbit through the 1970s and 80s.' },
  { noradId: 5, name: 'Vanguard 1', why: 'Launched in 1958 and the oldest human object still in orbit. Its orbit should last until about 2198.' },
];

const NOTABLE_IDS = new Set(NOTABLE.map((r) => r.noradId));
const DEBRIS_IDS = new Set(DEBRIS_NOTABLE.map((r) => r.noradId));
const NOTABLE_BY_ID = new Map(NOTABLE.concat(DEBRIS_NOTABLE).map((r) => [r.noradId, r]));

// =================================================================================================
// Selection predicates. Each one is the rule from registry/layers.yaml, in code.
// =================================================================================================

const all = (records) => records;

const inList = (ids) => (records) => records.filter((r) => ids.has(r.meta && r.meta.noradId));

const namePrefix = (prefix) => {
  const p = prefix.toUpperCase();
  return (records) => records.filter((r) => String(r.name || '').toUpperCase().startsWith(p));
};

/**
 * "Launched within N days", twice, because there is no launch date in an OMM and SATCAT is
 * 6.7 MB. Both rules are measurements, and which one is honest depends on the file:
 *
 *  A) REVOLUTION COUNT. revAtEpoch / meanMotion is the number of days the object has been going
 *     round. MEASURED on the live `last-30-days` group, 2026-09-06: it returns 8.0, 10.3 and
 *     12.1 days for objects that group says launched inside 30 days. Correct, and exact.
 *
 *  B) LAUNCH ORDER. MEASURED on the live supplemental Starlink file the same day: rule A returns
 *     0.1 days for a 2019 launch AND for a 2026 one, because SpaceX renumbers REV_AT_EPOCH in
 *     its own file. Rule A is unusable there and using it anyway put six-year-old satellites in
 *     the "fresh train" layer. What IS real in that file is the international designator, which
 *     COSPAR assigns in launch order worldwide: 2026-204 flew after 2026-200. The window is
 *     therefore counted in launches, and the rate is measured from the data itself — the highest
 *     designator number of the current year divided by the day of the year.
 */
function daysSinceLaunch(record) {
  const m = record.meta || {};
  if (!Number.isFinite(m.revAtEpoch) || !Number.isFinite(m.meanMotion) || m.meanMotion <= 0) {
    return null;
  }
  return m.revAtEpoch / m.meanMotion;
}

const launchedWithinDays = (days) => (records) =>
  records.filter((r) => {
    const d = daysSinceLaunch(r);
    return d != null && d >= 0 && d <= days;
  });

/** Fallback rate if the data cannot calibrate one. 2026 reached designator 204 by day 249. */
const LAUNCHES_PER_DAY = 0.82;

const launchedWithinDaysByOrder = (days) => (records, nowMs) => {
  let maxYear = -Infinity;
  let maxNumber = -Infinity;
  for (const r of records) {
    const m = r.meta || {};
    if (!Number.isFinite(m.launchYear) || !Number.isFinite(m.launchNumber)) continue;
    if (m.launchYear > maxYear) {
      maxYear = m.launchYear;
      maxNumber = m.launchNumber;
    } else if (m.launchYear === maxYear && m.launchNumber > maxNumber) {
      maxNumber = m.launchNumber;
    }
  }
  if (!Number.isFinite(maxNumber)) return [];

  const t = Number.isFinite(nowMs) ? nowMs : Date.now();
  const d = new Date(t);
  const dayOfYear = Math.floor((t - Date.UTC(d.getUTCFullYear(), 0, 1)) / DAY_MS) + 1;
  const rate =
    d.getUTCFullYear() === maxYear && dayOfYear > 30 ? maxNumber / dayOfYear : LAUNCHES_PER_DAY;
  const window = Math.max(1, Math.round(days * rate));

  return records.filter((r) => {
    const m = r.meta || {};
    return m.launchYear === maxYear && m.launchNumber >= maxNumber - window;
  });
};

/**
 * The geostationary ring: one revolution a sidereal day, near-circular, near the equator.
 * The thresholds used to be written out here; they are now `isGeostationary` in data/parsers.js,
 * because scene/realmodels.js needs the same question answered about one record and was answering
 * it with `record.layer === 'geo-ring'` instead.
 */
const geoBand = (records) => records.filter(isGeostationary);

/** Comets: perihelion inside a year either way, OR bright enough that somebody might see it. */
const cometsWorthDrawing = (records, nowMs) => {
  const t = Number.isFinite(nowMs) ? nowMs : Date.now();
  const kept = records.filter((r) => {
    const m = r.meta || {};
    const near = Number.isFinite(m.perihelionMs) && Math.abs(m.perihelionMs - t) <= 365 * DAY_MS;
    const bright = Number.isFinite(m.absoluteMagnitude) && m.absoluteMagnitude <= 8;
    return near || bright;
  });
  for (const r of kept) r.meta.magNow = cometMagNow(r, t);
  return kept;
};

/**
 * How bright a comet is in the sky NOW, roughly: the standard total-magnitude law
 * m = H + 5 log10(delta) + 10 log10(r), with its distance from Earth taken as its distance from
 * the Sun (m ~ H + 15 log10 r). That approximation errs toward faint for a comet close to Earth,
 * and it is only ever used to ORDER comets against each other.
 *
 * WHY. The layer draws 60 comets and ranked them by H alone -- how bright each would be one au
 * from the Sun and from us -- so it drew the 60 intrinsically brightest comets in the catalogue,
 * wherever they were. Measured on the live MPC feed, 2026-09-21: 228 comets reach perihelion
 * within a year of today and 223 of them were cut, while Hale-Bopp, 29 years past perihelion and
 * 51 au out, took a slot; so did two SOHO fragments of 2020 whose H values (-1.6 and 0) come from a
 * few coronagraph sightings next to the Sun. By this law Hale-Bopp is about magnitude 24 tonight.
 */
function cometMagNow(record, tMs) {
  const H = record.meta && record.meta.absoluteMagnitude;
  if (!Number.isFinite(H)) return null;
  let p = null;
  try { p = propagate(record, tMs); } catch { p = null; }
  if (!p) return null;
  const rAu = Math.hypot(p.x, p.y, p.z) / AU_KM_RANK;
  if (!(rAu > 0)) return null;
  return H + 15 * Math.log10(Math.max(rAu, 0.05));
}
const AU_KM_RANK = 149597870.7;

// Ranking used only when a layer overflows its budget, so the cut is deterministic and
// defensible rather than "whatever the server listed first".
const byPerigee = (a, b) => (a.meta.perigeeKm ?? 1e9) - (b.meta.perigeeKm ?? 1e9);
// Brightest in the sky now (cometMagNow). A comet that could not be placed sorts after every one
// that could, by H among themselves -- it replaced a ranking by H alone.
const byBrightNow = (a, b) => (a.meta.magNow ?? (a.meta.absoluteMagnitude ?? 99) + 50) - (b.meta.magNow ?? (b.meta.absoluteMagnitude ?? 99) + 50);
// A finished flight (meta.final) ranks after every upcoming one, so a few hours-old "Success" rows cannot
// take the budget's slots from the launches still to come.
const bySoonest = (a, b) => (a.meta.final ? 1 : 0) - (b.meta.final ? 1 : 0) || (a.meta.netMs ?? Infinity) - (b.meta.netMs ?? Infinity);

// =================================================================================================
// The layers
// =================================================================================================

/**
 * `parse` names how loadLayer turns the source payload into Records. `sample` replaces the
 * source entirely for the three things a browser cannot fetch.
 * @type {Array<Object>}
 */
// The Milky Way's one record (spec 0028 step 6): its centre, 8.15 kpc away (Reid et al. 2019) in the
// direction of Sagittarius A* (RA 266.405, Dec -28.936, J2000). A `static` record like a galaxy in
// the deep-sky layer, with the model's honesty on its face: `drawsAs: 'variant'` + `departure` make
// ui/cards.js print that the arms and bar are a model of measurements, not a photograph.
const KPC_KM_MW = 30856775814913670; // one kiloparsec, not one parsec
const LY_KM_MW = 9460730472580.8;
function milkyWayRecords() {
  const raDeg = 266.405, decDeg = -28.936, distKpc = 8.15;
  const ra = raDeg * (Math.PI / 180), dec = decDeg * (Math.PI / 180);
  const r = distKpc * KPC_KM_MW;
  const ex = Math.cos(dec) * Math.cos(ra), ey = Math.cos(dec) * Math.sin(ra), ez = Math.sin(dec);
  const e = 23.4392911 * (Math.PI / 180);
  const pos = { x: ex * r, y: (ey * Math.cos(e) + ez * Math.sin(e)) * r, z: (-ey * Math.sin(e) + ez * Math.cos(e)) * r };
  return [{
    id: 'dso-milky-way',
    name: 'The Milky Way',
    klass: 'dso',
    layer: 'galaxy',
    propagator: 'static',
    frame: 'sun-inertial',
    pos,
    cls: 'measured',
    meta: {
      home: true,
      cite: 'Centre distance: Reid et al. 2019 (R0 = 8.15 +/- 0.15 kpc, the map\'s one distance), which the GRAVITY Collaboration\'s 8 275 +/- 9 +/- 33 pc (2021) agrees with; the card says "about 27 000". Disc size: 26.8 +/- 1.1 kpc, after Goodwin et al. (Wikipedia, Milky Way)',
      // Opened 2026-11-15 (Wikipedia, Milky Way): the 26.8 +/- 1.1 kpc (87 400 +/- 3 600 light-years) is an isophotal diameter; the disc has no sharp edge, and disc stars have been found 26 to 31.5 kpc from the centre (Lopez 2018, same page).
      kind: 'galaxy',
      typeText: 'Barred spiral galaxy — the one we live in',
      hubble: 'SBbc',
      con: 'Sagittarius',
      distLy: Math.round(distKpc * KPC_KM_MW / LY_KM_MW),
      // One statement of the width, the glossary's (registry/glossary.yaml `galaxy`): NASA Science, "a disk of stars spanning
      // more than 100,000 light-years" (https://science.nasa.gov/universe/galaxies/, read 2026-11-16). 87 400 was one isophotal
      // diameter, printed as "about 87 000" beside the glossary's 100 000 (review 2026-11-16).
      sizeLySaid: 100000, // what the card and the page SAY (ui/cards.js); `sizeLy` below still sizes the haze that is drawn
      sizeLy: 87400,
      aliases: ['Milky Way', 'our galaxy', 'the Galaxy', 'galactic centre', 'galactic center'],
      // No number here: the card's first sentence gives the distance to the centre from distKpc
      // (26 582, printed rounded: "about 27 000"), and since cards print this line under it (public #204) "26 600" beside it read as
      // a second, different figure.
      why: 'Everything else on this map is inside it. The Sun sits a little more than halfway out from its centre.',
      drawsAs: 'variant',
      drawnName: 'a point-cloud model of the Milky Way',
      departure: 'the disc, bar and arms follow published measurements (Reid et al. 2019 for the arms and the distance to the centre); nobody has seen our galaxy from outside, so the picture is an illustration and the stars around you are the measured part; the dark lanes are dust drawn along the arms\u2019 inner edges, where other spirals show it, and are not a map of ours',
      distanceSource: 'Reid et al. 2019, ApJ 885:131 (R0 = 8.15 kpc)',
    },
  }];
}

// Black holes and other extremes (spec 0028 step 7): the mirror of registry/exotics.yaml as static
// records on the sun-inertial axes -- the same sky -> ecliptic rotation the stars and planets use.
/**
 * The Archive files some stars under another name than the one people know (Kepler-90 is KOI-351), so
 * its planets are "KOI-351 b" to "h". Give each the name people type, in its aliases, so that
 * "Kepler-90 h" finds Kepler-90 h (internal #473). Pure on the rows; it adds to `meta.aliases` of the
 * planet records it is handed, once. Returns how many it changed.
 */
export function addPlanetAliases(rows, planets) {
  const byId = new Map();
  for (const r of planets || []) if (r && r.id) byId.set(r.id, r);
  let n = 0;
  for (const s of rows || []) {
    if (!s || !s.host || !s.display || s.display === s.host) continue;
    for (const p of s.planets || []) {
      const rec = byId.get(p.id);
      if (!rec || typeof rec.name !== 'string' || !rec.name.startsWith(s.host + ' ')) continue;
      const alias = s.display + rec.name.slice(s.host.length);
      const meta = rec.meta || (rec.meta = {});
      const have = Array.isArray(meta.aliases) ? meta.aliases : (meta.aliases = []);
      if (!have.includes(alias)) { have.push(alias); n++; }
    }
  }
  return n;
}

/**
 * One record per registry/systems.yaml row: the host star, `star-<id>`, klass `star`, placed on the
 * exoplanet table's own row for it (data/systems.js hostSky, joined by the generator) so it sits
 * exactly on the planets' glyphs. Its facts are the row's, with the page they were read from.
 * Exported for tests/test_systems.mjs.
 */
// The systems that arrive after the first visit (data/systems-index.js, internal #466): main.js
// hands their rows here when the exoplanet table has landed, and loads this layer again.
const MORE_SYSTEMS = [];
export function addSystemRows(rows) {
  for (const row of rows || []) if (row && !MORE_SYSTEMS.some((s) => s.id === row.id)) MORE_SYSTEMS.push(row);
}

export function systemHostRecords(systems = [...SYSTEMS, ...MORE_SYSTEMS]) {
  return systems.map((s) => {
    const h = s.hostSky;
    const distLy = Math.round(h.distPc * 3.2615637771674333 * 100) / 100;
    return {
      id: s.hostId,
      name: s.display || s.host,
      klass: 'star',
      layer: 'systems',
      propagator: 'static',
      frame: 'sun-inertial',
      pos: skyToSunInertialKm(h.raDeg, h.decDeg, h.distPc),
      cls: 'measured',
      meta: {
        distLy,
        spect: h.spect || null,
        teffK: s.star.teffK,
        radiusSuns: s.star.radiusSuns,
        massSuns: s.star.massSuns,
        system: s.id,
        stageId: s.stage,
        planets: s.planets.length,
        aliases: [s.host, ...(s.aliases || [])],
        source: s.star.source,
        cite: `NASA Exoplanet Archive: ${s.star.source}`,
      },
    };
  });
}

function exoticDeparture(x) {
  const T = COPY.drawing.exoticDeparture;
  const shown = x.noBlink ? null : shownPeriod(x.periodS); // 0079 r15-a45: the catalogue's pulsars do not blink (scene/pulsars.js draws the fact sheets' only)
  const parts = [];
  if (shown) parts.push(shown.slower > 1 ? t(T.pulseSlowed, { n: fmt.int(shown.slower) }) : T.pulseTrue);
  if (shown) parts.push(x.spinAxis ? T.beamsAxis : T.beams); // the stars-next package: the beams (scene/pulsars.js)
  if (x.kind === 'blackhole') parts.push(T.portrait); // 0078 r14-mw-bh: every black hole is drawn in 3D (the quasars keep the far layer's words)
  if (x.id === 'sgr-a-star') parts.push(T.sstars); // internal #419: the stars that circle it, on their measured orbits (scene/sstars.js)
  return parts.length ? { departure: parts.join(COPY.punctuation.separator) } : {};
}

/** Exported for tests/test_pulse.mjs. */
export function exoticRecords() {
  return exoticRecordsFrom(EXOTICS);
}

// 0079 r15-a45: begin
/** The same records for any rows in data/exotics.js's shape: the catalogues of stage A4 and A5 (data/a45.js) come through here. */
export function exoticRecordsFrom(rows) {
  const LY = 9460730472580.8;
  const e = 23.4392911 * (Math.PI / 180);
  return rows.map((x) => {
    const ra = x.raDeg * (Math.PI / 180), dec = x.decDeg * (Math.PI / 180), r = x.distLy * LY;
    const ex = Math.cos(dec) * Math.cos(ra), ey = Math.cos(dec) * Math.sin(ra), ez = Math.sin(dec);
    return {
      id: `exotic-${x.id}`,
      name: x.name,
      klass: 'exotic',
      layer: 'exotics',
      propagator: 'static',
      frame: 'sun-inertial',
      pos: { x: ex * r, y: (ey * Math.cos(e) + ez * Math.sin(e)) * r, z: (-ey * Math.sin(e) + ez * Math.cos(e)) * r },
      cls: 'measured',
      meta: {
        kind: x.kind,
        distLy: x.distLy,
        distLyLow: x.distLyLow ?? null,
        distLyHigh: x.distLyHigh ?? null,
        distanceNote: x.distance_note || null,
        redshift: x.redshift ?? null, // a far row's distance is comoving; ui/cardfacts.js reads its light-travel time from this
        mag: x.vmag ?? null, // the card's see-it-from-here line reads `mag`, as it does for a star
        massMsun: x.massMsun ?? null,
        massMsunLow: x.massMsunLow ?? null,
        massMsunHigh: x.massMsunHigh ?? null,
        periodS: x.periodS ?? null,
        spinAxis: x.spinAxis ?? null, // the stars-next package: a pulsar's measured spin axis, for its beams (scene/pulsars.js)
        // 2026-10-08 (public #426): what is drawn there that is not the thing as it would look --
        // a pulsar's blink, slowed by a power of ten (scene/pulse.js), and (release 1.4.0) the black
        // hole's 3D model, far larger than life (scene/portraits.js). The card's "drawn as"
        // line gains the sentence (ui/cards.js appends a row's `departure`).
        ...exoticDeparture(x),
        why: x.why,
        source: x.source,
        cite: x.source,
        aliases: Array.isArray(x.aliases) ? x.aliases.slice() : [],
        // A PHOTOGRAPH, WHERE ONE EXISTS. Two of these objects have been photographed and the
        // pictures are CC BY 4.0 through ESO; the row carries the credit and the licence with the
        // file because that is the licence's bargain, and ui/cards.js prints them under it.
        image: x.image || null,
        ...(x.spect ? { spect: x.spect } : {}),
        front: x.front, // it has a hero read off a photograph: the camera arrives from our side, this many times its usual distance off (main.js)
        ...(x.jmag != null ? { jmag: x.jmag } : {}),
        ...(x.flags ? { flags: x.flags } : {}),
      },
      ...(x.sizePx ? { sizePx: x.sizePx } : {}),
    };
  });
}
// 0079 r15-a45: end

export const LAYERS = [
  {
    // The worlds as a layer (spec 0028 step 0). Mirrors registry/layers.yaml `worlds`. No glyph
    // layer is created for it (`draw: 'worlds'`): scene/worlds.js already draws the discs, so the
    // meshes are the marks. `sample` is the contract's "records that live in this repository"
    // path; `noModel` keeps heroes.js from drawing a satellite bus over Mars when Mars is selected.
    id: 'worlds',
    display: 'Planets and moons',
    klass: 'world',
    source: 'bundled',
    parse: null,
    propagator: 'body',
    frame: 'sun-inertial',
    moments: { wonder: true, now: true, next: true },
    defaultOn: true,
    draw: 'worlds',
    noModel: true,
    sample: () => worldRecords(),
    select: all,
    // registry/layers.yaml says why 40: 31 worlds since 2026-09-22 (ten more moons the same day
    // the count reached 21), 20 dropped Deimos, and 32 would have left room for one more.
    budget: { maxItems: 40 },
    colour: C.world,
    glyph: 'planet',
    nearKm: 0,
    card: 'world',
    priority: 1,
    sentence: 'The Sun, the Moon and the planets, where they really are in the sky right now.',
  },
  {
    // Stars in three dimensions (spec 0028 step 3). Mirrors registry/layers.yaml `stars`. Drawn by
    // scene/stars3d.js (`draw: 'stars3d'`) as one Points cloud, never as glyphs: 109 389 of them.
    // The RECORDS of this layer are only the ~3 400 named stars -- search, a tap and the card need
    // a name -- so `count` is the layer's own number, not the record count. `noModel`: a star is
    // a point of light, and heroes.js must never hang a satellite bus on Sirius.
    id: 'stars',
    display: 'Stars',
    klass: 'star',
    source: 'bundled',
    parse: null,
    propagator: 'static',
    frame: 'sun-inertial',
    moments: { wonder: true, now: false, next: false },
    defaultOn: true,
    draw: 'stars3d',
    noModel: true,
    sample: () => [],
    select: all,
    budget: { maxItems: 200000 },
    colour: C.star,
    glyph: 'star',
    nearKm: 0,
    card: 'star',
    priority: 60,
    sentence: 'Every star with a measured distance, where it really is. From here they are the sky; from a light-year out they are places.',
  },
  {
    // Planets around other stars (spec 0028 step 4). Mirrors registry/layers.yaml `exoplanets`.
    // Snapshot of the NASA Exoplanet Archive first; the dated copy in site/data/exoplanets.csv
    // when there is none (`bundledText`), and every record then carries `asOf`. Each planet is a
    // `static` record AT ITS STAR: the orbit is sub-pixel at any zoom we draw, and the card says
    // so. Plain glyphs (klass exoplanet, atlas cell 11); from a world stage they are past the far
    // plane and simply not there, which is the truth of it -- select one and you are taken to the
    // stellar rung, where they are.
    id: 'exoplanets',
    ladderOnly: true, // drawn from the ladder's rungs only: from a world stage the true positions are past the far plane
    display: 'Planets around other stars',
    klass: 'exoplanet',
    source: 'nasa-exoplanet-archive',
    parse: 'exoplanets',
    sample: () => [],
    bundledText: 'data/exoplanets.csv',
    bundledAsOf: '2026-10-28', // 0079 a13
    packedUrl: 'data/exoplanets.bin', // 0079 a13: the quantised copy (data/exopack.js); b200-s1-fixes: only while the snapshot is not newer (forge #88)
    propagator: 'static',
    frame: 'sun-inertial',
    moments: { wonder: true, now: false, next: false },
    defaultOn: true,
    noModel: true,
    select: all,
    budget: { maxItems: 8000 },
    colour: C.exoplanet,
    glyph: 'exoplanet',
    nearKm: 0,
    card: 'exoplanet',
    priority: 61,
    sentence: 'Every confirmed planet around another star, drawn at its star.',
  },
  {
    // Star systems at their own scale (spec 0040). Mirrors registry/layers.yaml `systems`. The records
    // are the host stars (systemHostRecords below), one per registry/systems.yaml row; the planets are
    // the `exoplanets` layer's own records, which scene/systems.js draws on the system's stage.
    // `draw: 'systems'`: no glyph layer, because on the stellar rung the exoplanet glyphs already mark
    // the star, and on its own stage scene/systems.js draws it as a star.
    id: 'systems',
    display: 'Star systems',
    klass: 'star',
    source: 'bundled',
    parse: null,
    propagator: 'static',
    frame: 'sun-inertial',
    moments: { wonder: true, now: false, next: false },
    defaultOn: true,
    draw: 'systems',
    noModel: true,
    sample: () => systemHostRecords(),
    select: all,
    budget: { maxItems: 50 },
    colour: C.star,
    glyph: 'star',
    nearKm: 0,
    card: 'star',
    priority: 65,
    sentence: 'Stars whose planets can be visited at their true sizes, on orbits worked out from the NASA Exoplanet Archive.',
  },
  {
    // Deep-sky objects with a sourced distance (spec 0028 step 5). Mirrors registry/layers.yaml
    // `deep-sky`. OpenNGC has positions for 13 372 objects and no distances, so this layer holds
    // only what a source placed: the 110 Messier objects (Wikipedia's distance table) and the hand
    // rows in registry/dso-hand.yaml (the LMC). One class `dso`, the type on the card. Bundled JSON
    // through the same `bundledText` path exoplanets use; nothing to harvest.
    id: 'deep-sky',
    ladderOnly: true, // drawn from the ladder's rungs only: from a world stage the true positions are past the far plane
    display: 'Nebulae, clusters and galaxies',
    klass: 'dso',
    source: 'bundled',
    parse: 'dso',
    sample: () => [],
    bundledText: 'data/dso.json',
    propagator: 'static',
    frame: 'sun-inertial',
    moments: { wonder: true, now: false, next: false },
    defaultOn: true,
    noModel: true,
    select: all,
    budget: { maxItems: 2000 },
    colour: C.dso,
    glyph: 'dso',
    nearKm: 0,
    card: 'dso',
    priority: 62,
    // 178 rows since the hand-kept 68 (dso-hand.yaml) joined the Messier list; the sentence still
    // said "the Messier objects and the Magellanic Clouds" (2026-09-22). And since scene/dsoglow.js
    // each is drawn as wide as it measures. 213 since the Vela pulsar wind nebula joined (212 since SN 1987A, 211 since thirty-one famous non-Messier objects joined
    // the hand rows the same day (the Heart and Soul, the Antennae, Thor's Helmet...)).
    sentence: 'The Messier objects and 112 more, from the Local Group\'s dwarf galaxies to the Carina Nebula, at their measured distances and drawn as wide as they measure. Every other NGC and IC object, Harris\'s globular clusters, Green\'s supernova remnants and the open clusters Gaia found are drawn too, as a mark for their kind at a distance the catalogue gives or that is worked out from it; one with no distance says so.', // 0079 a2: was "has no distances written down, so it is not drawn as places"
  },
  {
    // The Milky Way as a place (spec 0028 step 6). Mirrors registry/layers.yaml `galaxy`. One record --
    // our galaxy, keyed to its centre 26 600 ly away, klass dso -- and one point cloud drawn by
    // scene/galaxy.js (`draw: 'galaxy'`) from published measurements. The cloud is an ILLUSTRATION
    // (registry/models.yaml galaxy-model); the record's drawing line and the card say so in words.
    id: 'galaxy',
    display: 'The Milky Way',
    klass: 'dso',
    source: 'bundled',
    parse: null,
    propagator: 'static',
    frame: 'sun-inertial',
    moments: { wonder: true, now: false, next: false },
    defaultOn: true,
    draw: 'galaxy',
    noModel: true,
    sample: () => milkyWayRecords(),
    select: all,
    budget: { maxItems: 4 },
    colour: C.dso,
    glyph: 'dso',
    nearKm: 0,
    card: 'dso',
    priority: 63,
    sentence: 'Our own galaxy, drawn as a model of its published measurements; Andromeda beside it is a model of her own. The shapes are illustrations; the stars around you are measured.',
  },
  {
    // Black holes and other extremes (spec 0028 step 7). Mirrors registry/layers.yaml `exotics`;
    // the records come from registry/exotics.yaml through its generated mirror. Plain glyphs, one
    // class, the kind on the card. `bundled`: the fact sheets are this repository's.
    id: 'exotics',
    ladderOnly: true, // drawn from the ladder's rungs only: from a world stage the true positions are past the far plane
    display: 'Black holes and other extremes',
    klass: 'exotic',
    source: 'bundled',
    parse: null,
    propagator: 'static',
    frame: 'sun-inertial',
    moments: { wonder: true, now: false, next: false },
    defaultOn: true,
    noModel: true,
    sample: () => exoticRecords(),
    select: all,
    budget: { maxItems: 200 },
    colour: C.exotic,
    glyph: 'exotic',
    nearKm: 0,
    card: 'exotic',
    priority: 64,
    sentence: 'Black holes, pulsars, a magnetar and two doomed stars with a fact sheet each, and the page every number came from.',
  },
  // 0079 r15-a45: begin
  // Stage A4 (stars) and A5 (beyond the Milky Way) of release 1.5.0. Four layers whose rows come from compact files under
  // site/data/a45/ (scripts/gen_a45_data.py), fetched by data/a45.js the first time one is needed -- deferred by main.js (MORE_CATALOGUES): the search
  // box taking focus, a ladder stage, a link or the layer's box ticked (main.js ctx.loadMoreCatalogues) -- and never at boot. Each row
  // is a fact sheet in the shape of registry/exotics.yaml's, so the exotics' card, search row and glyph serve it; the three that are
  // thousands strong are small marks, and the pulsars among them do not blink (scene/pulsars.js keeps to the fact sheets').
  {
    id: 'extremes-more',
    ladderOnly: true,
    display: 'Magnetars and dead stars',
    klass: 'exotic',
    source: 'bundled',
    parse: null,
    propagator: 'static',
    frame: 'sun-inertial',
    moments: { wonder: true, now: false, next: false },
    defaultOn: true,
    noModel: true,
    fetchLazy: () => import('./a45.js').then(async (m) => exoticRecordsFrom(m.extremeRows(await m.loadExtremes()))),
    select: all,
    budget: { maxItems: 400 },
    colour: C.exotic,
    glyph: 'exotic',
    nearKm: 0,
    card: 'exotic',
    priority: 66,
    sentence: 'The magnetars of the McGill catalogue, the black holes that flare in X-rays (BlackCAT) and Gaia BH2, four white dwarfs that hold a record, and the brown dwarfs within 20 light-years, each at its measured distance.',
  },
  {
    id: 'pulsars',
    ladderOnly: true,
    display: 'Pulsars',
    klass: 'exotic',
    source: 'bundled',
    parse: null,
    propagator: 'static',
    frame: 'sun-inertial',
    moments: { wonder: false, now: false, next: false },
    defaultOn: false,
    noModel: true,
    fetchLazy: () => import('./a45.js').then(async (m) => exoticRecordsFrom(m.pulsarRows(await m.loadPulsars()))),
    select: all,
    budget: { maxItems: 6000 },
    colour: C.exotic,
    glyph: 'exotic',
    nearKm: 0,
    card: 'exotic',
    priority: 67,
    sentence: 'Every pulsar in the ATNF catalogue that has a distance, a small mark at its place in the Galaxy. Distances are measured by parallax for a few hundred and modelled from the radio signal for the rest.',
  },
  {
    id: 'beyond-more',
    ladderOnly: true,
    display: 'Local Group and clusters',
    klass: 'dso',
    source: 'bundled',
    parse: null,
    propagator: 'static',
    frame: 'sun-inertial',
    moments: { wonder: true, now: false, next: false },
    defaultOn: true,
    noModel: true,
    // Two kinds of row in one file: dwarf galaxies of the Local Group (dso rows, parsed as data/dso.json's are) and the far things
    // that carry a redshift (clusters, the record-redshift galaxies), which the exotics' card knows how to date.
    fetchLazy: () => import('./a45.js').then(async (m) => {
      const doc = await m.loadBeyond();
      return [...parseDso({ objects: doc.localGroup.objects }), ...exoticRecordsFrom(m.farRows(doc.far))];
    }),
    select: all,
    budget: { maxItems: 400 },
    colour: C.dso,
    glyph: 'dso',
    nearKm: 0,
    card: 'dso',
    priority: 68,
    sentence: 'The rest of the Local Group, named galaxy clusters from Virgo to El Gordo, and the three galaxies with the highest redshifts, MoM-z14, JADES-GS-z14-0 and GN-z11.',
  },
  {
    id: 'quasars',
    ladderOnly: true,
    display: 'Quasars',
    klass: 'exotic',
    source: 'bundled',
    parse: null,
    propagator: 'static',
    frame: 'sun-inertial',
    moments: { wonder: false, now: false, next: false },
    defaultOn: false,
    noModel: true,
    fetchLazy: () => import('./a45.js').then(async (m) => exoticRecordsFrom(m.quasarRows(await m.loadQuasars()))),
    select: all,
    budget: { maxItems: 1200 },
    colour: C.exotic,
    glyph: 'exotic',
    nearKm: 0,
    card: 'exotic',
    priority: 69,
    sentence: 'The brightest thousand quasars of the Million Quasars catalogue and every quasar known beyond redshift 7, each at how far it is now.',
  },
  // 0079 r15-a45: end
  {
    id: 'stations',
    display: 'Crewed stations',
    klass: 'station',
    source: 'celestrak-stations',
    parse: 'gp',
    propagator: 'sgp4',
    frame: 'earth-inertial',
    moments: { wonder: true, now: true, next: false },
    defaultOn: true,
    select: all,
    // registry/layers.yaml says why 40: 31 worlds since 2026-09-22 (ten more moons the same day
    // the count reached 21), 20 dropped Deimos, and 32 would have left room for one more.
    budget: { maxItems: 40 },
    colour: C.station,
    glyph: 'station',
    nearKm: 20000,
    card: 'station',
    sentence: 'People are living in these right now.',
  },
  {
    // NOT in registry/layers.yaml. Added because celestrak-visual is 65 kB for the 157 objects
    // a beginner can actually see with their eyes — the calm default the brief asks for, at a
    // fortieth of the weight of `notable`, which needs the 6.9 MB `active` file.
    id: 'visual',
    display: 'Bright enough to see',
    klass: 'satellite',
    source: 'celestrak-visual',
    parse: 'gp',
    propagator: 'sgp4',
    frame: 'earth-inertial',
    moments: { wonder: true, now: true, next: false },
    defaultOn: true,
    select: all,
    budget: { maxItems: 200, rank: byPerigee },
    colour: C.satellite,
    glyph: 'satellite',
    nearKm: 8000,
    card: 'satellite',
    sentence: 'Every one of these is bright enough to see from a dark enough place.',
  },
  {
    id: 'notable',
    display: 'Satellites worth knowing',
    klass: 'satellite',
    source: 'celestrak-notable', // a cut of the active catalogue when our copy has it (data/sources.js)
    parse: 'gp',
    propagator: 'sgp4',
    frame: 'earth-inertial',
    moments: { wonder: true, now: true, next: false },
    defaultOn: true,
    select: inList(NOTABLE_IDS),
    budget: { maxItems: 80 },
    colour: C.satellite,
    glyph: 'satellite',
    nearKm: 8000,
    card: 'satellite',
    heavy: true, // needs the 6.9 MB active file; the integrator may want it behind a tap
    sentence: 'A hand-picked few, each with a reason it is here.',
  },
  {
    id: 'starlink-trains',
    display: 'Fresh Starlink trains',
    klass: 'satellite',
    source: 'celestrak-starlink-recent', // the latest launches only, when our copy has the cut
    parse: 'gp',
    propagator: 'sgp4',
    frame: 'earth-inertial',
    moments: { wonder: true, now: true, next: true },
    defaultOn: true,
    // A train is one card with N members, not N cards: it is what a beginner sees in the sky.
    groupBy: (r) => (r.meta && r.meta.launchDesignator) || null,
    // Rule B: the supplemental file's revolution counts are renumbered by the operator and
    // cannot say how old an object is. Launch order can. See launchedWithinDaysByOrder above.
    select: (records, nowMs) => launchedWithinDaysByOrder(10)(namePrefix('STARLINK')(records), nowMs),
    budget: { maxItems: 400, rank: byPerigee },
    colour: C.satellite,
    glyph: 'train',
    nearKm: 4000,
    card: 'satellite',
    heavy: true, // 5.1 MB
    sentence: 'A string of them, days old, still flying in the line they were dropped in.',
  },
  {
    id: 'just-launched',
    display: 'Just launched',
    klass: 'satellite',
    // registry/layers.yaml says celestrak-active. `last-30-days` is 112 kB against 6.9 MB and
    // is the same rule expressed by the publisher, so this row uses it instead.
    source: 'celestrak-last30',
    parse: 'gp',
    propagator: 'sgp4',
    frame: 'earth-inertial',
    moments: { wonder: true, now: true, next: false },
    defaultOn: true,
    select: launchedWithinDays(14),
    budget: { maxItems: 200, rank: byPerigee },
    colour: C.rocket,
    glyph: 'just-launched',
    nearKm: 4000,
    card: 'satellite',
    sentence: 'That dot launched this fortnight.',
  },
  {
    id: 'active',
    display: 'Everything active',
    klass: 'satellite',
    source: 'celestrak-active',
    parse: 'gp',
    propagator: 'sgp4',
    frame: 'earth-inertial',
    moments: { wonder: false, now: false, next: false },
    defaultOn: false,
    select: all,
    // registry/layers.yaml says 15 000. MEASURED on 2026-09-06 the group is 16 511, and a
    // 15 000 cap ranked by perigee silently deleted everything above 1 176 km — the whole of
    // MEO and the geostationary ring — from a layer called "everything active". The cap is
    // headroom against a runaway, not a curation, so it sits above the real number and the
    // ranking only decides what goes first if it ever does bite.
    budget: { maxItems: 20000, rank: byPerigee },
    colour: C.satellite,
    glyph: 'satellite',
    nearKm: 0,
    card: 'satellite',
    heavy: true,
    load: 'on-demand', // 7 MB: fetched when the box is ticked, never at boot (main.js)
    sentence: 'Everything in Earth orbit that is still working.',
  },
  {
    id: 'geo-ring',
    display: 'The geostationary ring',
    klass: 'satellite',
    source: 'celestrak-geo', // the active catalogue cut to the ring when our copy has it (data/sources.js)
    parse: 'gp',
    propagator: 'sgp4',
    frame: 'earth-inertial',
    moments: { wonder: false, now: false, next: false },
    defaultOn: false,
    select: geoBand,
    budget: { maxItems: 900 },
    colour: C.satellite,
    opacity: 0.5,
    glyph: 'satellite',
    nearKm: 0,
    card: 'satellite',
    heavy: true,
    sentence: 'A ring of television and weather satellites, 35 786 km up, each one holding still over a spot on the equator.',
  },
  {
    id: 'debris-notable',
    display: 'Famous debris',
    klass: 'debris',
    // registry says celestrak-active; measured, none of these are in it — `active` is working
    // payloads and every one of these is dead. They ARE in `visual`, which is also 65 kB.
    source: 'celestrak-visual',
    parse: 'gp',
    propagator: 'sgp4',
    frame: 'earth-inertial',
    moments: { wonder: false, now: false, next: false },
    defaultOn: false,
    select: inList(DEBRIS_IDS),
    budget: { maxItems: 40 },
    colour: C.debris,
    opacity: 0.5,
    drawUnder: true,
    glyph: 'debris',
    nearKm: 4000,
    card: 'debris',
    sentence: 'Dead things with stories, still going round.',
  },
  {
    // THE WHOLE TRACKED POPULATION OF JUNK (public #449): every piece of debris and spent rocket
    // body in CelesTrak's catalogue, 14 604 of them on 2026-09-28, each on its own orbit's real
    // height and tilt at an ILLUSTRATIVE place along it (data/satcat.js says why: the catalogue
    // gives an orbit's shape, not where on it the thing is, and current elements for debris need
    // an account we do not have). 6.8 MB, so on demand only: ui/debris.js asks for it.
    id: 'debris-field',
    display: 'All tracked debris',
    klass: 'debris',
    source: 'celestrak-satcat',
    // Release 1.7.6 (A9, internal I#1069): data/tracked.js places the pieces CelesTrak publishes element sets for by them.
    parseLazy: (data) => import('./tracked.js').then((m) => m.parseDebris(data)),
    propagator: 'kepler',
    frame: 'earth-inertial',
    moments: { wonder: false, now: false, next: false },
    defaultOn: false,
    select: all,
    budget: { maxItems: 20000 },
    colour: C.debris,
    opacity: 0.7,
    drawUnder: true,
    glyph: 'debris',
    nearKm: 0,
    card: 'debris',
    heavy: true,
    load: 'on-demand',
    sentence: 'Every tracked piece of debris and spent rocket, at its real height and tilt. Where each is along its orbit is illustrative.',
  },
  {
    id: 'launches',
    display: 'Rockets on their way up',
    klass: 'rocket',
    source: 'll2-upcoming',
    parse: 'launches',
    propagator: 'ascent',
    frame: 'earth-fixed',
    moments: { wonder: true, now: true, next: true },
    defaultOn: true,
    select: all,
    budget: { maxItems: 30, rank: bySoonest },
    colour: C.rocket,
    glyph: 'rocket',
    nearKm: 2000,
    card: 'launch',
    dashed: true, // always: the climb is illustrative, never measured
    sentence: 'The next ones off the ground.',
  },
  {
    id: 'ground-sites',
    display: 'Pads, dishes and observatories',
    klass: 'site',
    source: 'll2-upcoming',
    parse: 'pads',
    propagator: 'fixed',
    frame: 'earth-fixed',
    moments: { wonder: true, now: true, next: true },
    defaultOn: true,
    select: all,
    budget: { maxItems: 400 },
    colour: C.site,
    glyph: 'site',
    nearKm: 800,
    card: 'site',
    sentence: 'The places things leave from.',
  },
  {
    id: 'hand-kept-sites',
    display: 'Dishes, landers and rovers',
    klass: 'site',
    // No source: nothing serves these as an API. The Deep Space Network's antennas and the places
    // on the Moon and Mars where something landed are published coordinates that do not change,
    // kept in registry/sites.yaml and mirrored into data/sites.js by scripts/gen_sites_js.py.
    source: null,
    sample: handKeptSites,
    prepare: prepareSamples,
    propagator: 'fixed',
    frame: 'earth-fixed',
    moments: { wonder: true, now: true, next: false },
    defaultOn: true,
    select: all,
    budget: { maxItems: 60 }, // 0077 W3-d: 43 rows since Huygens and the Moon's named places (registry/layers.yaml)
    colour: C.site,
    glyph: 'site',
    nearKm: 900,
    card: 'site',
    priority: 30,
  },
  {
    // registry/layers.yaml carries the reviewable copy of this row. It sits immediately after
    // hand-kept-sites and before comets because these two are siblings -- things people put
    // places -- and a beginner's first scan should find the space station and their second the
    // golf balls.
    id: 'oddities',
    display: 'Odd things we sent',
    klass: 'oddity',
    // No source: these are checked into this repository, which is what `source: bundled` says in
    // the registry copy. Not `sample`: they are not standing in for a feed, they are the thing.
    source: null,
    sample: sampleOddities,
    prepare: prepareSamples,
    // Per RECORD, not per layer: a heliocentric car is `kepler`, a lunar photograph is `fixed` in
    // moon-fixed, a museum case is `fixed` in earth-fixed, and one row has no propagator at all.
    // These two fields are what the app falls back to and neither is ever reached, because every
    // record here declares its own.
    propagator: 'fixed',
    frame: 'earth-fixed',
    moments: { wonder: true, now: false, next: false },
    defaultOn: true,
    select: all,
    budget: { maxItems: 60 },
    colour: C.probe,
    glyph: 'oddity',
    // GEOMETRY. `noModel` and its `nearKm: 0` are gone together: scene/models.js now has an
    // ODDITY_BUILDERS row per `shape.build` value registry/oddities.yaml allows, so modelFor()
    // no longer falls back to a comms satellite and tapping the golf balls no longer puts a
    // satellite bus on the Moon. The record carries the builder's name in `meta.modelVariant`.
    //
    // ONE nearKm across three frames -- a lunar surface, a museum in Texas and a heliocentric
    // orbit -- so it is set for the case a visitor flies to. The Roadster and the museum piece
    // are drawn because they were SELECTED, which heroes.js honours at any distance.
    nearKm: 4000,
    card: 'oddity',
    // Nothing to fetch, so it is nearly free and should be on screen early.
    priority: 25,
    sentence: 'Things people sent off the planet that were never part of the mission.',
  },
  {
    // Mirrors registry/layers.yaml `far-bodies` (2026-09-22). Eight dwarf planets and the two
    // visitors from another star, on JPL's orbits with their real phase (data/sample.js farBodies,
    // which says where every number came from). A layer of its own and not rows in `asteroids`:
    // that layer's hand rows are STAND-INS, shown only when the NEO snapshot is missing and drawn
    // at a placeholder perihelion, so on a normal day Ceres was on nobody's map. These stand in
    // for nothing, so they load always, like the oddities. `source: bundled`: nothing to fetch.
    id: 'far-bodies',
    display: 'Dwarf planets, far travellers',
    klass: 'asteroid',
    source: 'bundled',
    parse: null,
    // Borisov is a comet: its glyph follows its klass already, and its colour does here, because
    // a layer colour outranks the class colour in scene/glyphs.js colourOf.
    sample: () => farBodies().map((r) => (r.klass === 'comet' ? { ...r, colour: C.comet } : r)),
    prepare: prepareSamples,
    propagator: 'kepler',
    frame: 'sun-inertial',
    moments: { wonder: true, now: false, next: false },
    defaultOn: true,
    select: all,
    budget: { maxItems: 20 },
    colour: C.asteroid,
    glyph: 'asteroid',
    // As `asteroids`: where a model starts to exist. The dwarf planets are 900 to 2 300 km across,
    // so the model's own close-up distance (heroes.js) is what actually decides the framing.
    nearKm: 500000,
    card: 'asteroid',
    // Nothing to fetch, so it is nearly free and on screen early, beside the oddities.
    priority: 26,
    sentence: 'Eight dwarf planets, from Ceres in the asteroid belt to Sedna far past Neptune, and the three visitors from another star, each where it is today on its own orbit.',
  },
  // 0079 a3: begin
  {
    // Mirrors registry/layers.yaml `moons` (release 1.5.0, internal i#1061). 439 moons of Jupiter, Saturn, Uranus, Neptune and
    // Pluto that worlds.yaml has no row for; site/data/moons.json, built into records by data/moons.js, which is fetched with
    // the layer (after the first visit: main.js LATER_LAYERS). `noModel`: nobody has a shape for most of them, and a satellite
    // bus drawn on a 3 km rock would be the one lie this layer could tell. A moon whose route names a file is drawn anyway (scene/heroes.js
    // drawsOnNoModelLayer): Saturn's small moons in their Cassini shapes and, since A1, the others as one of six kinds of small body,
    // which their cards call the kind of thing, not that moon (data/smallbodies.js).
    id: 'moons',
    display: 'Moons of the planets',
    klass: 'moon',
    source: 'bundled',
    parse: null,
    fetchLazy: () => import('./moons.js').then((m) => m.fetchMoons()),
    propagator: 'kepler',
    frame: 'sun-inertial',
    moments: { wonder: false, now: false, next: false },
    defaultOn: false,
    select: all,
    budget: { maxItems: 600 },
    colour: C.world,
    glyph: 'moon',
    sizePx: 8,
    noModel: true,
    nearKm: 0,
    card: 'moon',
    priority: 60,
    sentence: 'Every moon of Jupiter, Saturn, Uranus, Neptune and Pluto that the map had no record of, each on its orbit on 1 January 2026.',
  },
  {
    // Mirrors registry/layers.yaml `companions`. The asteroids' and far worlds' moons, the dwarf planets' moons, and five large
    // objects beyond Neptune that may be dwarf planets (a `farKind: 'candidate'` asteroid row each, as the far-bodies are).
    id: 'companions',
    display: 'Asteroid and TNO moons',
    klass: 'moon',
    source: 'bundled',
    parse: null,
    fetchLazy: () => import('./moons.js').then((m) => m.fetchCompanions()),
    propagator: 'kepler',
    frame: 'sun-inertial',
    moments: { wonder: false, now: false, next: false },
    defaultOn: false,
    select: all,
    budget: { maxItems: 800 },
    colour: C.asteroid,
    glyph: 'moon',
    sizePx: 8,
    noModel: true,
    nearKm: 0,
    card: 'moon',
    priority: 61,
    sentence: 'The moons of asteroids and of the far worlds, the dwarf planets’ moons among them, and the large objects beyond Neptune that may be dwarf planets.',
  },
  // 0079 a3: end
  {
    // Mirrors registry/layers.yaml `pha` (release 2.1.0, internal #37). The potentially hazardous asteroids of the JPL Small-Body
    // Database, site/data/pha.json built into records by data/pha.js, which is fetched when the visitor ticks the box
    // (main.js TICKED_LAYERS: the first minute has no bytes to spare). `noModel`: a model of the generic asteroid on 2 500 different rocks would be the one lie this layer
    // could tell; the glyph is the honest drawing and the card says what is known of each.
    id: 'pha',
    display: 'Hazardous asteroids',
    klass: 'asteroid',
    source: 'bundled',
    parse: null,
    fetchLazy: () => import('./pha.js').then((m) => m.fetchPha()),
    propagator: 'kepler',
    frame: 'sun-inertial',
    moments: { wonder: false, now: false, next: false },
    defaultOn: false,
    select: all,
    budget: { maxItems: 2700 },
    colour: C.asteroid,
    glyph: 'asteroid',
    sizePx: 6,
    noModel: true,
    nearKm: 0,
    card: 'asteroid',
    priority: 62,
    sentence: 'The 2 557 asteroids whose orbits come within 0.05 AU of the Earth\u2019s and that are bigger than about 140 metres, each placed where it is today from JPL\u2019s orbit of 9 June 2026. A name for a size and an orbit, not a forecast.',
  },
  {
    id: 'comets',
    display: 'Comets',
    klass: 'comet',
    source: 'jpl-sbdb-comets',
    parse: 'comets',
    propagator: 'kepler',
    frame: 'sun-inertial',
    moments: { wonder: true, now: false, next: true },
    defaultOn: false,
    // Halley, where it is today, whatever the snapshot holds (and when there is none at all).
    always: namedComets,
    prepare: prepareSamples,
    select: cometsWorthDrawing,
    budget: { maxItems: 60, rank: byBrightNow },
    colour: C.comet,
    glyph: 'comet',
    nearKm: 2000000,
    card: 'comet',
    sentence: 'Ice falling towards the Sun, and growing a tail on the way in. Every comet the Small-Body Database has an orbit for is drawn on it (scene/cometfield.js); the brightest sixty are bodies you can fly to.', // 0079 a8
  },
  {
    id: 'asteroids',
    display: 'Asteroids passing by',
    klass: 'asteroid',
    source: 'jpl-sbdb-neo',
    // "Passing by" is JPL's close-approach table; the orbits come from the SBDB. Both snapshots
    // are needed, in this order, and the stand-in appears only if either is missing.
    sources: ['jpl-cad', 'jpl-sbdb-neo'],
    parse: 'neo-approaches',
    sample: sampleAsteroids,
    prepare: prepareSamples,
    // The five a visitor asks for by name (Apophis, Bennu, Didymos, Vesta, Phaethon), each on JPL's
    // orbit with its phase: rows of this layer whatever the week's close-approach table holds.
    always: namedAsteroids,
    propagator: 'kepler',
    frame: 'sun-inertial',
    moments: { wonder: true, now: false, next: true },
    defaultOn: false,
    select: all,
    budget: { maxItems: 300 },
    colour: C.asteroid,
    glyph: 'asteroid',
    nearKm: 500000,
    card: 'asteroid',
    sentence: 'Rocks on their own orbits round the Sun, a few of which come close.',
  },
  {
    id: 'deep-space',
    display: 'Probes and telescopes',
    klass: 'probe',
    source: 'horizons-deep-space',
    parse: 'horizons-vectors',
    sample: sampleDeepSpace,
    // Four craft (TGO, Chandrayaan-2, Danuri, MMX; internal #112) are rows of data/deepcraft.later.js, which adds
    // them to sampleDeepSpace() when imported: here, before the layer builds its records, and never in the light
    // embed, which does not load this layer (registry/budgets.yaml embed_first_visit_bytes).
    // Both after data/sample.js itself (prepareSamples above), which deepcraft.later.js adds its rows to.
    prepare: () => prepareSamples().then(() => import('./deepcraft.later.js')),
    propagator: 'kepler', // records also carry `sampled`; the propagator is per record
    frame: 'sun-inertial',
    moments: { wonder: true, now: false, next: false },
    defaultOn: false,
    select: all,
    // 44 records since 2026-12-02 (internal #112); at 40 the last four of sampleDeepSpace() were cut. 49 since 2026-12-10 (internal #888: five ended missions).
    budget: { maxItems: 56 },
    colour: C.probe,
    glyph: 'probe',
    nearKm: 1000000,
    card: 'probe',
    sentence: 'The handful of things that left Earth orbit and kept going.',
  },
  {
    // Mirrors registry/layers.yaml `storms` (2026-09-28). The parser keeps the storms whose latest
    // advisory is within 12 hours of NOW -- wall time, on purpose, like data/sources.js's cache: the
    // feed only ever knows the present, so a link opened at a scrubbed clock still asks "which storms
    // are there today", and each record's own window (propagate/fixed.js) hides it at a clock far
    // from its advisory.
    id: 'storms',
    display: 'Tropical storms now',
    klass: 'storm',
    source: 'gdacs-tc',
    parse: 'gdacs-tc',
    propagator: 'fixed',
    frame: 'earth-fixed',
    moments: { wonder: true, now: true, next: false },
    defaultOn: true,
    select: all,
    budget: { maxItems: 20 },
    colour: C.storm,
    glyph: 'storm',
    // No model: a storm is drawn by the clouds it is made of, and the glyph marks its eye.
    noModel: true,
    nearKm: 0,
    card: 'storm',
    sentence: 'Hurricanes, typhoons and cyclones turning right now, each at its centre at the latest advisory.',
  },
  {
    // Mirrors registry/layers.yaml `aurora` (2026-09-30, spec 0053 task 3). No glyph layer and no
    // records (`draw: 'aurora'`): scene/aurora.js draws one emissive shell on the Earth's night side
    // from NOAA's OVATION forecast and fetches it itself, off the boot path. main.js skips the row in
    // the loader and hands its box to the shell. The panel's number is the forecast's peak
    // probability (`count` and `counts`, attached by main.js), not a count of things.
    id: 'aurora',
    display: 'Aurora',
    klass: 'aurora',
    source: 'swpc-ovation',
    parse: null,
    propagator: 'static',
    frame: 'earth-fixed',
    moments: { wonder: true, now: true, next: false },
    defaultOn: true,
    draw: 'aurora',
    noModel: true,
    sample: () => [],
    select: all,
    budget: { maxItems: 1 },
    colour: C.aurora,
    glyph: 'storm',
    nearKm: 0,
    card: 'world',
    priority: 90,
    sentence: 'The northern and southern lights where NOAA’s model expects them in the next hour, on the night side. A forecast, not a photograph.',
  },
  {
    // Mirrors registry/layers.yaml `lightning` (2026-10-03, spec 0066 task 1). Like the aurora: no
    // glyph layer and no records (`draw: 'lightning'`). scene/weather/lightning.js draws brief
    // flashes on the Earth's night side where NOAA's strike-density map has lightning, and fetches
    // that map itself, off the boot path and never at tier 0 or on a connection that saves data.
    // The panel's number is strikes a minute in the map held (`count`, attached by main.js).
    id: 'lightning',
    display: 'Lightning',
    klass: 'lightning',
    source: 'weather',
    parse: null,
    propagator: 'static',
    frame: 'earth-fixed',
    moments: { wonder: true, now: true, next: false },
    defaultOn: true,
    draw: 'lightning',
    noModel: true,
    sample: () => [],
    select: all,
    budget: { maxItems: 1 },
    colour: C.lightning,
    glyph: 'storm',
    nearKm: 0,
    card: 'world',
    priority: 90,
    sentence: 'Flashes on the night side where NOAA counted lightning in the last quarter hour: the Americas and the Pacific. Where and how often are measured; each flash’s instant is drawn.',
  },
  {
    // Mirrors registry/layers.yaml `earth-events` (2026-10-07, internal #281): wildfires, erupting
    // volcanoes and the big icebergs from NASA's EONET. `fetchLazy`: the module that asks NASA and
    // reads the answer is fetched with the layer (data/eonet.js), so neither it nor the two
    // requests are a first visit's cost, and `load: 'on-demand'` keeps them until the box is ticked.
    id: 'earth-events',
    display: 'Fires, volcanoes and icebergs',
    klass: 'earthevent',
    source: 'weather',
    parse: null,
    fetchLazy: () => import('./eonet.js').then((m) => m.fetchEarthEvents()),
    propagator: 'fixed',
    frame: 'earth-fixed',
    moments: { wonder: false, now: false, next: false },
    defaultOn: false,
    select: all,
    budget: { maxItems: 200, rank: (a, b) => (b.epoch || 0) - (a.epoch || 0) },
    colour: C.site,
    glyph: 'site',
    noModel: true,
    nearKm: 0,
    card: 'earthevent',
    load: 'on-demand',
    sentence: 'Wildfires, erupting volcanoes and the big icebergs NASA’s EONET lists as open, each at its last reported place. Not every fire: the US ones and the large ones.',
  },
  {
    // NOT in registry/layers.yaml. Added because sampleReentries() exists and a reentry is one
    // of the three things spec 0011 promises. Off by default: these are historic, not news.
    id: 'reentries',
    display: 'Things that came down',
    klass: 'debris',
    source: 'space-track-tip',
    sample: sampleReentries,
    prepare: prepareSamples,
    propagator: 'fixed',
    frame: 'earth-fixed',
    moments: { wonder: false, now: false, next: true },
    defaultOn: false,
    select: all,
    budget: { maxItems: 10 },
    colour: C.debris,
    glyph: 'debris',
    nearKm: 2000,
    card: 'debris',
    sentence: 'Where some big ones ended up.',
  },
  // 0079 a6: begin -- the small complete lists (data/smalllists.js; registry/layers.yaml has the reviewable copy of each row)
  {
    // Every observatory with a place: Wikidata's (CC0), joined to the Minor Planet Center's codes. 3 850 marks on the
    // Earth, so on demand: nothing is fetched until the box is ticked (88 kB gzipped).
    id: 'observatories',
    display: 'All observatories',
    klass: 'site',
    source: 'bundled',
    parse: null,
    fetchLazy: () => import('./smalllists.js').then((m) => m.fetchObservatories()),
    propagator: 'fixed',
    frame: 'earth-fixed',
    moments: { wonder: false, now: false, next: false },
    defaultOn: false,
    select: all,
    budget: { maxItems: 6000 },
    colour: C.site,
    glyph: 'site',
    noModel: true,
    nearKm: 800,
    card: 'site',
    load: 'on-demand',
    sentence: 'Every observatory with a place on a map: about 3 850, 2 700 of them with the code the Minor Planet Center knows them by.',
  },
  {
    id: 'launch-sites',
    display: 'All launch sites',
    klass: 'site',
    source: 'bundled',
    parse: null,
    fetchLazy: () => import('./smalllists.js').then((m) => m.fetchLaunchSites()),
    propagator: 'fixed',
    frame: 'earth-fixed',
    moments: { wonder: false, now: false, next: false },
    defaultOn: false,
    select: all,
    budget: { maxItems: 300 },
    colour: C.site,
    glyph: 'site',
    noModel: true,
    nearKm: 800,
    card: 'site',
    sentence: 'The spaceports and launch sites of the world, the old ones too, and not only where something is about to leave from.',
  },
  {
    // Loaded after the first screen so that search finds a landing site at once; the marks wait for the box.
    id: 'landing-sites',
    display: 'Every landing and impact site',
    klass: 'site',
    source: 'bundled',
    parse: null,
    fetchLazy: () => import('./smalllists.js').then((m) => m.fetchLandingSites()),
    propagator: 'fixed',
    frame: 'earth-fixed', // each record carries its own world's frame
    moments: { wonder: false, now: false, next: false },
    defaultOn: false,
    select: all,
    budget: { maxItems: 400 },
    colour: C.site,
    glyph: 'site',
    noModel: true,
    nearKm: 900,
    card: 'site',
    sentence: 'Where probes came down on the Moon, Venus and Mars, and on the small bodies, the crashes and the wrecks with them.',
  },
  {
    // A radiant is a direction, not a place: these records have no mark. The box switches the radiants of the sky view
    // (sky/skyview.js), and the records are what search and the card read.
    id: 'meteor-showers',
    display: 'Meteor showers',
    klass: 'shower',
    source: 'bundled',
    parse: null,
    fetchLazy: () => import('./smalllists.js').then((m) => m.fetchShowers()),
    propagator: 'per-record',
    frame: 'per-record',
    moments: { wonder: true, now: true, next: false },
    defaultOn: true,
    select: all,
    budget: { maxItems: 300 },
    colour: C.comet,
    glyph: 'comet',
    noModel: true,
    nearKm: 0,
    card: 'shower',
    sentence: 'All 172 showers the IAU has established. From the ground, the radiants of those near their peak are marked in the sky.',
  },
  // 0079 a6: end
];

const BY_ID = new Map(LAYERS.map((l) => [l.id, l]));

/** @param {string} id */
// The registry's half of every row (spec 0026 req 8). `enabled`, `display` and `moments` are the
// registry's to decide (and `group`, What to show's heading), so they overwrite what is written above; a row here with no registry row,
// or the other way round, is a drift the test refuses. A layer the registry switches off is marked
// `enabled: false` and `forcedOff`, and main.js neither creates nor loads it.
const REGISTRY_BY_ID = new Map(LAYER_ROWS.map((r) => [r.id, r]));
for (const layer of LAYERS) {
  const row = REGISTRY_BY_ID.get(layer.id);
  if (!row) continue;
  layer.enabled = row.enabled !== false;
  if (!layer.enabled) layer.forcedOff = true;
  if (row.display) layer.display = row.display;
  if (row.group) layer.group = row.group; // What to show's heading (spec 0068 task 3)
  if (row.moments && Object.keys(row.moments).length) layer.moments = { ...layer.moments, ...row.moments };
  if (row.train) layer.train = row.train;
}

/** Layer ids on exactly one side of the registry/browser mirror -- what the test refuses. */
export function registryDrift() {
  const js = new Set(LAYERS.map((l) => l.id));
  const reg = new Set(LAYER_ROWS.map((r) => r.id));
  return { onlyInBrowser: [...js].filter((id) => !reg.has(id)), onlyInRegistry: [...reg].filter((id) => !js.has(id)) };
}

export function layerById(id) {
  return BY_ID.get(id) || null;
}

/**
 * @param {'wonder'|'now'|'next'} moment
 * @returns {Array<Object>} the layers that are on by default in that moment
 */
export function enabledLayers(moment) {
  return LAYERS.filter((l) => l.enabled !== false && l.moments && l.moments[moment] === true);
}

/**
 * Records for one layer: fetch (or reach for the bundled stand-in), parse, select, cap.
 * Never throws and never rejects. A layer whose source is unreachable returns [] and the status
 * panel says why — the map goes thin, it does not go dark.
 * @param {Object} layer
 * @param {number} [nowMs] the app clock, for the rules that ask about time (comets)
 * @returns {Promise<Array<Object>>}
 */
export async function loadLayer(layer, nowMs) {
  const { records } = await loadLayerDetailed(layer, nowMs);
  return records;
}

/**
 * The layer's budget, with the layer's OWN rows (`always:`) kept whatever the select and the rank
 * say. Pure, and exported for tests/test_remaining_trips.mjs.
 *
 * `always` meant "whatever the source said" and stopped short of the two filters after it. Halley
 * is 35 au out: the comets' select keeps it (H 5.5) and the budget's rank, brightest in the sky
 * now first, puts it last, so with more than sixty comets in the snapshot the one comet a trip
 * flies to was cut and both of its stops were dropped (internal #444: every headless boot with a
 * saved copy; the live site showed it only because its comet snapshot was missing).
 */
export function withinBudget(selected, own, budget) {
  const mine = Array.isArray(own) ? own : [];
  let out = selected.slice();
  for (const r of mine) if (!out.includes(r)) out.push(r);
  const max = (budget && budget.maxItems) || Infinity;
  if (out.length <= max) return out;
  const rest = out.filter((r) => !mine.includes(r));
  if (budget && typeof budget.rank === 'function') rest.sort(budget.rank);
  return rest.slice(0, Math.max(0, max - mine.length)).concat(mine);
}

/**
 * Not in the module contract. Same work as loadLayer, but hands back the source result too, so the
 * control's count can say "80 of them, from a copy four hours old" instead of just a number.
 * @returns {Promise<{records: Array<Object>, source: Object|null, error: string|null}>}
 */
export async function loadLayerDetailed(layer, nowMs) {
  const empty = { records: [], source: null, error: null };
  if (!layer) return { ...empty, error: 'No layer given.' };

  let parsed = [];
  let result = null;

  try {
    // A layer whose rows come partly from a module of their own loads it first (deep-space: data/deepcraft.later.js).
    if (typeof layer.prepare === 'function') await layer.prepare();
    // `bundled` is the registry's reserved literal for records that live in this repository; it is
    // not a source to fetch, so it is not an id here and the bundledText path below is what runs.
    const ids = (Array.isArray(layer.sources) ? layer.sources : layer.source ? [layer.source] : []).filter((id) => id !== 'bundled');
    if (typeof layer.fetchLazy === 'function') {
      // A layer the page fetches for itself, with a module of its own (`source: 'weather'`,
      // data/eonet.js): the module asks the publisher and hands back records. A failure is the
      // catch below: no records, and the reason.
      parsed = await layer.fetchLazy();
      result = { id: layer.source, data: true, error: null, fetchedAt: Date.now() };
    } else if (typeof layer.sample === 'function') {
      // A source a browser cannot call. The harvester (spec 0003 amendment 1 §4) writes it to
      // /data/v1/ and load() reads that snapshot -- for a `browser: false` row it never goes
      // upstream -- so: the real body first, through the layer's parser, and the bundled
      // stand-in (cls 'sample', every card saying so) ONLY when a snapshot is missing. A layer
      // with no parser yet (reentries: Space-Track needs a login nobody has registered) is the
      // stand-in always, as before.
      let bodies = null;
      // 0079 a13: begin -- a layer's packed file first (the exoplanets: 133 kB gzipped against the snapshot's 879 kB).
      // A failure is silent: the snapshot, then the CSV, then the stand-in, as before.
      if (layer.packedUrl) {
        try {
          // b200-s1-fixes (forge #88): data/exopack.js readPacked() reads the packed copy only while the harvester's
          // snapshot is not newer by a day; else nothing, and the snapshot below is read.
          parsed = await (await import('./exopack.js')).readPacked(layer, ids[0]);
          if (parsed.length) {
            layer.lastBodyWasBundled = true;
            result = { id: 'bundled', data: true, error: null, bundled: true, fetchedAt: layer.bundledAsOf ? Date.parse(layer.bundledAsOf) : null };
          }
        } catch { parsed = []; }
      }
      // 0079 a13: end
      if (!parsed.length && layer.parse && ids.length) {
        const results = await Promise.all(ids.map((id) => load(id)));
        result = results[0];
        if (results.every((r) => r && r.data != null)) bodies = results.map((r) => r.data);
      }
      if (!parsed.length && !bodies && layer.bundledText && (layer.parse)) { // 0079 a13: !parsed.length
        // A dated copy checked into the repository (spec 0028 step 4): the same columns the
        // snapshot carries, so the same parser reads it, and every record says "as of <date>".
        // Same origin, so it is a plain fetch; a failure falls through to the stand-in.
        try {
          // `no-cache` = revalidate: the file keeps its name across PRs, and a browser that cached it
          // under the old month-long header would otherwise show last week's rows (live, 2026-09-09).
          // Unchanged, the answer is a 304 and costs nothing.
          const r = await fetch(layer.bundledText, { cache: 'no-cache' });
          if (r.ok) {
            const text = await r.text();
            layer.lastBodyWasBundled = true;
            parsed = parseFor(layer, text);
            result = { id: 'bundled', data: text, error: null, bundled: true, fetchedAt: layer.bundledAsOf ? Date.parse(layer.bundledAsOf) : null };
          }
        } catch { /* the stand-in below */ }
      }
      if (!parsed.length) {
        layer.lastBodyWasBundled = false;
        parsed = bodies ? parseFor(layer, bodies.length === 1 ? bodies[0] : bodies) : layer.sample();
      }
    } else {
      result = await load(layer.source);
      if (result.data == null) {
        // A layer with rows of its own (`always:`) still has those when its source is missing.
        if (typeof layer.always !== 'function') return { records: [], source: result, error: result.error };
        parsed = [];
      } else {
        // A parser that is a module of its own, fetched with the data it reads (data/satcat.js).
        parsed = typeof layer.parseLazy === 'function' ? await layer.parseLazy(result.data) : parseFor(layer, result.data);
      }
    }
  } catch (e) {
    return { records: [], source: result, error: String((e && e.message) || e) };
  }

  // `always:` rows are the layer's own whatever the source said: they replace a parsed or stand-in
  // row of the same id (the stand-in Apophis sits at a placeholder; this one is where it is).
  let own = [];
  if (typeof layer.always === 'function') {
    try {
      own = layer.always();
      const ids = new Set(own.map((r) => r.id));
      const names = new Set(own.map((r) => r.name));
      parsed = parsed.filter((r) => !ids.has(r.id) && !names.has(r.name)).concat(own);
    } catch { /* the source's rows stand as they are */ }
  }

  let selected;
  try {
    selected = layer.select ? layer.select(parsed, nowMs) : parsed;
  } catch {
    selected = parsed;
  }
  if (!Array.isArray(selected)) selected = [];

  selected = withinBudget(selected, own, layer.budget);

  // Stamp the layer on, and attach the list's reason where there is one -- and its NAME. The rows
  // were written by hand ("Envisat", "Atlas Centaur 2", "Thor Agena D rocket body") and the labels
  // and cards printed the catalogue's instead: ENVISAT, THOR AGENA D R/B, SL-8 R/B, in capitals, on
  // a phone, 2026-09-21. It is `listName` and not `displayName` because it must NOT outrank a
  // real-model route: the list says "ISS (Zarya)" and the route says "International Space Station".
  for (const r of selected) {
    r.layer = layer.id;
    const row = r.meta && NOTABLE_BY_ID.get(r.meta.noradId);
    if (row && r.meta && !r.meta.why) r.meta.why = row.why;
    if (row && r.meta && !r.meta.listName && row.name) r.meta.listName = row.name;
    // The Famous debris rows are dead whatever layer brings them: ENVISAT is filed as a satellite
    // by its name, and arrives on the default-on "Bright enough to see" too. ui/labels.js isDerelict
    // reads this so the first screen does not name a dead thing (spec 0061 req 10).
    if (r.meta && DEBRIS_IDS.has(r.meta.noradId)) r.meta.derelict = true;
  }

  return { records: selected, source: result, error: result ? result.error : null };
}

function parseFor(layer, data) {
  switch (layer.parse) {
    case 'gp':
      return parseCelestrakGP(data, {
        layer: layer.id,
        source: layer.source,
        klass: layer.forceKlass,
      });
    case 'launches':
      return launchesPart(data, 'launches');
    case 'pads':
      return launchesPart(data, 'pads');
    case 'comets':
      return parseComets(data);
    case 'horizons-vectors':
      // The stand-in records are the metadata base: names, ids the trips and models refer to,
      // and the Horizons id each one carries. Only positions change.
      return parseHorizonsVectors(data, typeof layer.sample === 'function' ? layer.sample() : []);
    case 'dso':
      return parseDso(typeof data === 'string' ? JSON.parse(data) : data);
    case 'exoplanets':
      return parseExoplanets(data, { asOf: layer.bundledAsOf && layer.lastBodyWasBundled ? layer.bundledAsOf : undefined, live: !layer.lastBodyWasBundled && layer.snapshotAsOf });
    case 'gdacs-tc':
      return parseGdacsCyclones(data, { nowMs: Date.now() });
    case 'neo-approaches':
      // Two snapshots: the close-approach table says WHICH bodies, the SBDB says their orbits.
      return Array.isArray(data) ? parseNeoApproaches(data[0], data[1]) : [];
    default:
      return [];
  }
}
