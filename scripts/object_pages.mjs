// scripts/object_pages.mjs -- which objects get a static page, and what each page says, as JSON.
//
//   node scripts/object_pages.mjs            prints {pages: [...]} on stdout
//
// The Node half of scripts/build_seo.py (spec 0059, spec 0061 task 9). The card's words are
// JavaScript: ui/cards.js builds every sentence from the record and copy/en.js, so a page that is to
// say what the card says has to run the card's own functions. This file does that and nothing else;
// the Python half fills templates/object.html at deploy time. Nothing it prints is kept in git.
//
// NO LIVE NUMBER. The card is called with a clock that throws, which is the card's own path for "no
// position" (ui/cards.js measure() returns before propagating), so the first sentence carries no
// clause that depends on the moment: no height, no distance from Earth today, no "rising at 21:14".
// A static page that printed a position would be wrong a second after it was generated.
//
// THE SELECTION IS A RULE, not a hand list (spec 0059 requirement 1). Every record in a hand-kept
// list that the app bundles, plus the worlds and the famous deep-sky objects:
//   - the worlds: the Sun, the planets, Pluto and the moons the app draws;
//   - the famous stars (registry/stars-notable.yaml) and the hosts of the star systems;
//   - the black holes and other extremes (registry/exotics.yaml);
//   - the deep-sky objects a person can find in the sky and searches by name: the Messier objects with
//     a common name down to magnitude 8, the hand-kept rows (registry/dso-hand.yaml) down to
//     magnitude 6, and the Milky Way;
//   - the craft beyond Earth, the dwarf planets and interstellar visitors, the named asteroids;
//   - the oddities, and the landing sites on the Moon and Mars (not the Deep Space Network dishes,
//     whose card line is one clause long: a page with no words of its own is spam, spec 0059);
//   - the stations and the satellites worth knowing (data/layers.js NOTABLE).
//   - every Messier object, named or not (internal #110: people look up "M13", not only "Hercules Cluster");
//   - every moon with a name of its own (site/data/moons.json; the ones that have only a provisional
//     designation such as S/2003 J 2 are left out: a page about a number is the thin page spam is made of).
// About 480 in all: spec 0059's "about 200" plus the landing sites, the Messier objects and the named moons.
// One page per name: when two records share a name, the first group below keeps it.

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const JS = join(ROOT, 'site/js');
const L = await import(join(JS, 'data/layers.js'));
// The hand-kept layers' rows (data/sample.js) load with their layers' prepare() (forge internal #737): load them here as the app does.
await L.prepareSamples();
// The four deep-space craft whose rows load with their layer (data/deepcraft.later.js): the app imports it in
// loadLayer; this script calls the layer's sample() directly, so it imports it here.
await import(join(JS, 'data/deepcraft.later.js'));
const P = await import(join(JS, 'data/parsers.js'));
const C = await import(join(JS, 'ui/cards.js'));
const SRC = await import(join(JS, 'data/sources.js'));
const { recordsFromNames } = await import(join(JS, 'scene/stars3d.js'));
const { COPY, fmt, t } = await import(join(JS, 'copy/en.js'));
// Honest precision, the card's own rules (ui/cardfacts.js says why each): a page's Key facts must not print more figures than its lead.
const { starLy, deepSkyLy, rangeLy, plainNumber, visibleSuns, toFigures } = await import(join(JS, 'ui/cardfacts.js'));
const { lookbackGyr } = await import(join(JS, 'data/cosmology.js'));
await import(join(JS, 'copy/en.cards.js')); // the Sun, Moon and planets' own paragraphs (COPY.worldAbout, internal #302)
const { SYSTEMS } = await import(join(JS, 'data/systems.js'));
const { buildMoons } = await import(join(JS, 'data/moons.js'));
const { WIKI_TITLES } = await import(join(JS, 'data/wikititles.js'));
const { NOTABLE_ENDED } = await import(join(JS, 'data/ended.js'));

// The card's path for "no position": measure() catches the throw and returns its empty readings.
const CTX = { clock: { now() { throw new Error('a static page has no clock'); } }, layers: L.LAYERS, sources: SRC };
const EMPTY = (r) => ({
  ok: false, tMs: null, posKm: null, frame: r.frame, cls: r.cls, altKm: null, speedKmh: null,
  latDeg: null, lonDeg: null, worldId: null, distEarthKm: null, distSunKm: null, lightMinutes: null,
  rangeKm: null, observerName: null, observerGuess: false,
});

const layer = (id) => L.LAYERS.find((l) => l.id === id);
const sample = (id) => layer(id).sample();
const readJson = (rel) => JSON.parse(readFileSync(join(ROOT, rel), 'utf8'));

// --- the groups, in the order a name is claimed ------------------------------------------------

// Lines from data/layers.js NOTABLE that are true today and will not stay true, or are already
// out of date. The card never prints a satellite's `why` for this reason ("a count that changes
// with every crew", ui/cards.js WHY_KLASSES); a page that does must leave these out until the rows
// are fixed at their source. Each entry says why.
// Empty since 2026-10-07 (internal #198): the three lines it held back -- the ISS's crew count,
// Hubble's age in years, GOES 16 as the Atlantic watch -- were rewritten in data/layers.js to say
// dates instead of counts, which do not go stale. A `why` that does goes here, with the reason.
const DATED_WHY = new Map([]);

function satelliteRecords() {
  const out = [];
  const stations = new Set([25544, 48274]);
  for (const row of L.NOTABLE) {
    const station = stations.has(row.noradId);
    out.push({
      id: `sat-${row.noradId}`, name: row.name, klass: station ? 'station' : 'satellite',
      layer: station ? 'stations' : 'notable', source: station ? 'celestrak-stations' : 'celestrak-notable',
      cls: 'inferred', frame: 'earth-inertial',
      meta: { noradId: row.noradId, why: row.why, listName: row.name },
    });
  }
  // A craft that is no longer in orbit (data/ended.js) keeps its page, which says what it WAS: `meta.ended` is its
  // row, and the page below takes its sentences, its dates and its sources from it and offers no live view.
  for (const row of NOTABLE_ENDED) {
    out.push({
      id: `sat-${row.noradId}`, name: row.name, klass: 'satellite', layer: 'notable', source: 'celestrak-notable',
      cls: 'inferred', frame: 'earth-inertial',
      meta: { noradId: row.noradId, why: row.why, listName: row.name, ended: row },
    });
  }
  return out;
}

const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
/** "2026-11-04" as "4 November 2026". */
const dayWords = (iso) => `${Number(iso.slice(8, 10))} ${MONTH_NAMES[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;
const ENDED_HOW = { 're-entered': 'Re-entered the atmosphere', 'switched-off': 'Switched off', lost: 'Contact lost' };
// What an ended craft's page says where a working one's says "Where it is right now is on the live 3D map."
const LIVE_ENDED = 'It is no longer in orbit, so the live map does not draw it.';
// A deep-space craft whose mission is over (data/sample.js): Cassini is not drawn after its end at all; MAVEN is drawn on its last tracked orbit
// with nothing to say where it is on it (review of 11 Dec 2026: both pages still said "Where it is right now is on the live 3D map").
const LIVE_GONE = 'Its mission is over, so the live map draws nothing for it today.';
const LIVE_LAST_ORBIT = 'Its mission is over: the live map draws its last tracked orbit, and where it is on that orbit is not known.';
// Gaia, Spitzer, Kepler: switched off or retired, still there, drawn on the orbit JPL gave and carried on by the Sun's pull alone: approximate, not live.
const LIVE_LAST_KNOWN = 'Its mission is over: the live map draws it on its last known orbit, so its place is approximate.';
const missionOver = (md) => { const d = Date.parse(`${(md && (md.endDate || md.endedOn)) || ''}T00:00:00Z`); return Number.isFinite(d) && Date.now() >= d; };
function liveLineOf(r, klass) {
  const md = r.meta || {};
  if (missionOver(md) && md.endDate) return LIVE_GONE; // drawn only from its own path, inside its years
  if (missionOver(md) && md.construction === 'last-tracked-orbit') return LIVE_LAST_ORBIT;
  if (missionOver(md) && md.construction === 'osculating') return LIVE_LAST_KNOWN;
  return liveLineFor(klass, r.id);
}

function candidates() {
  const worlds = sample('worlds');
  const stars = recordsFromNames(readJson('site/data/stars3d.names.json').rows).filter((r) => r.meta.why);
  const hosts = sample('systems');
  const dso = P.parseDso(readJson('site/data/dso.json'))
    .filter((r) => (r.meta.messier == null ? r.meta.mag != null && r.meta.mag <= 6 : true));
  // A moon has a name of its own when it is not a provisional designation ("S/2003 J 2") or a number.
  const moons = buildMoons(readJson('site/data/moons.json')).filter((r) => /^[A-Z][A-Za-z' -]+$/.test(r.name));
  const sites = sample('hand-kept-sites').filter((r) => r.meta && (r.meta.world === 'moon' || r.meta.world === 'mars'));
  return [
    ...worlds.map((r) => ['worlds', r]),
    ...sample('deep-space').map((r) => ['craft', r]),
    ...satelliteRecords().map((r) => ['satellites', r]),
    ...sites.map((r) => ['sites', r]),
    ...moons.map((r) => ['moons', r]),
    ...sample('far-bodies').map((r) => ['small', r]),
    ...sample('asteroids').map((r) => ['small', r]),
    ...sample('oddities').map((r) => ['oddities', r]),
    ...stars.map((r) => ['stars', r]),
    ...hosts.map((r) => ['stars', r]),
    ...sample('exotics').map((r) => ['exotics', r]),
    ...sample('galaxy').map((r) => ['deep-sky', r]),
    ...dso.map((r) => ['deep-sky', r]),
  ];
}

// --- words -------------------------------------------------------------------------------------

const SITE = 'Space Radar';
const TITLE_MAX = 60;
const DESC_MIN = 70;
const DESC_MAX = 160;

// A place does not move; everything else does, and its page answers "where is it now" with the link.
const FIXED = new Set(['star', 'dso', 'exotic', 'site']);

function slugOf(name) {
  const s = name.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/[ʻ'’]/g, '').replace(/\*/g, '-star').replace(/\+/g, '-plus-')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').replace(/^the-/, '');
  return s || 'object';
}

function titleFor(name, klass, recordId) {
  const fixed = FIXED.has(klass) || recordId === 'sun';
  const tails = [fixed ? ': see it in 3D' : ': where it is now', ''];
  for (const tail of tails) {
    const t = `${name}${tail} | ${SITE}`;
    if (t.length <= TITLE_MAX) return t;
  }
  return `${name.slice(0, TITLE_MAX - SITE.length - 4).trimEnd()}… | ${SITE}`;
}

/** Cut at the last sentence end inside `max`, else at a word with an ellipsis. */
function cut(text, max) {
  if (text.length <= max) return text;
  const head = text.slice(0, max);
  const end = Math.max(head.lastIndexOf('. '), head.endsWith('.') ? head.length - 1 : -1);
  if (end >= DESC_MIN) return head.slice(0, end + 1);
  const space = head.lastIndexOf(' ', max - 2);
  return head.slice(0, space > 0 ? space : max - 1).replace(/[,;:—–-]+$/, '').trimEnd() + '…';
}

// What the page says beside "See it live": where a moving thing is NOW, or where a fixed one IS.
const LIVE_MOVING = 'Where it is right now is on the live 3D map.';
const LIVE_FIXED = 'It is on the live 3D map, where it really is.';
const liveLineFor = (klass, id) => (FIXED.has(klass) || id === 'sun' ? LIVE_FIXED : LIVE_MOVING);

/**
 * The meta description: the card's first sentence, and when that is too short for a result, the
 * why line, or its first sentence, or failing both the line about the live map. Whole sentences
 * where they fit; a cut with an ellipsis only as the last resort.
 */
function descriptionFor(lead, why, live) {
  if (lead.length >= DESC_MIN) return cut(lead, DESC_MAX);
  const first = why ? (why.match(/^.*?[.!?](?=\s|$)/) || [why])[0] : null;
  for (const tail of [why, first, live]) {
    if (!tail) continue;
    const d = `${lead} ${tail}`;
    if (d.length >= DESC_MIN && d.length <= DESC_MAX) return d;
  }
  return cut(`${lead} ${why || live}`, DESC_MAX);
}

// The ten bodies site/js/objectnow.js can place with the vendored Astronomy Engine, by record id (internal #294).
const NOW_BODIES = { sun: 'Sun', moon: 'Moon', mercury: 'Mercury', venus: 'Venus', mars: 'Mars', jupiter: 'Jupiter', saturn: 'Saturn', uranus: 'Uranus', neptune: 'Neptune', pluto: 'Pluto' };

const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
/** Two significant figures: a size worked out from an angle and a distance is not good to more. */
const sig2 = (v) => { const p = Math.pow(10, Math.max(0, Math.floor(Math.log10(Math.abs(v))) - 1)); return Math.round(v / p) * p; };
const ly = (v) => `${v >= 100 ? fmt.int(v) : fmt.num(v, v >= 10 ? 1 : 2)} light-years`;
/** A size worked out from an angle and a distance: two figures, no padded zero ("7", not "7.00"), and "1 light-year". */
const sizeLy = (v) => { const r = sig2(v); const n = r >= 100 ? fmt.int(r) : fmt.tidy(r, 1); return `${n} ${n === '1' ? 'light-year' : 'light-years'}`; };
/** A small body's lap: days under two years, one decimal of a year under ten (Ceres 4.6, not 5), whole years above. */
const lapWords = (days) => (days > 730 ? `${days / 365.25 < 10 ? fmt.num(days / 365.25, 1) : fmt.int(days / 365.25)} years` : `${fmt.int(days)} days`);

/** Facts that do not go stale, from the record the card reads. [label, value, linkSlugOrNull]. */
function factsFor(r, klass, nameOf) {
  const md = r.meta || {};
  const f = [];
  const add = (label, value, link = null) => { if (value != null && value !== '') f.push([label, String(value), link]); };
  if (klass === 'world') {
    // The MEAN diameter (2 x the volumetric mean radius the map draws with): the Earth is 12 742 km so, and 12 756 at the equator.
    if (md.radiusKm) add('Mean diameter', `${fmt.int(2 * md.radiusKm)} km`);
    if (md.parent && md.parent !== 'sun') add('Goes round', nameOf(md.parent), md.parent);
    else if (r.id !== 'sun') add('Goes round', nameOf('sun'), 'sun');
  } else if (klass === 'star') {
    // A star whose distance is a range says the range, as its lead does (Betelgeuse: its row printed 478 under "between 408 and 548").
    if (md.distLyLow && md.distLyHigh) add('Distance', `${fmt.int(md.distLyLow)} to ${fmt.int(md.distLyHigh)} light-years`);
    else if (md.distLy) add('Distance', ly(starLy(md.distLy)));
    // A star that swings by magnitudes says its range, not one catalogue moment of it (Mira: 6.47 in the catalogue, 2 to 10 in the sky).
    if (Array.isArray(md.magVaries) && md.magVaries.length === 2) add('Brightness from Earth', `magnitude ${fmt.tidy(md.magVaries[0], 1)} to ${fmt.tidy(md.magVaries[1], 1)}: it varies`);
    else if (Number.isFinite(md.mag)) add('Brightness from Earth', `magnitude ${fmt.num(md.mag, 2)}`);
    if (md.spect) add('Spectral type', String(md.spect).replace(/\.+$/, ''));
    if (md.teffK) add('Surface temperature', `${fmt.int(md.teffK)} K`);
    if (md.planets) add('Planets known', md.planets);
    if (md.hip) add('Catalogue', `HIP ${md.hip}`);
  } else if (klass === 'dso') {
    if (md.typeText) add('Type', md.typeText);
    if (md.con) add('Constellation', md.con);
    const [dLo, dHi] = md.distLyLow && md.distLyHigh ? rangeLy(md.distLyLow, md.distLyHigh) : [null, null];
    if (dLo && dHi) add('Distance', `${ly(dLo).replace(' light-years', '')} to ${ly(dHi)}`);
    // The galaxy we are inside: to its centre, and rounded as the lead rounds it (internal #270; "26 582" beside "about 27 000").
    else if (md.home === true && md.distLy) add('Distance to its centre', `about ${ly(toFigures(md.distLy, 2))}`);
    else if (md.distLy) add('Distance', ly(deepSkyLy(md.distLy)));
    if (md.sizeLySaid || md.sizeLy) add('Size', `about ${sizeLy(md.sizeLySaid || md.sizeLy)} across`);
    if (Number.isFinite(md.mag)) add('Brightness from Earth', `magnitude ${fmt.num(md.mag, 1)}`);
    // OpenNGC's row id is not a second name: "M040" beside "M40", "Mel022" for Melotte 22.
    const desig = md.designation && /^M0*\d+$/.test(md.designation) ? null : md.designation && /^Mel0*(\d+)$/.test(md.designation) ? md.designation.replace(/^Mel0*(\d+)$/, 'Melotte $1') : md.designation;
    const cat = [md.messier != null ? `M${md.messier}` : null, desig].filter(Boolean).join(', ');
    add('Catalogue', cat);
  } else if (klass === 'exotic') {
    const kind = md.kind && COPY.templates.exotic.kinds[md.kind];
    if (kind) add('Kind', cap(kind));
    // PLACED BY REDSHIFT: the number is how far the thing is NOW (comoving), which can be more light-years than the
    // universe has years, and the page must say so beside it and give the time the light took (review 2026-11-16).
    if (md.distLy && Number.isFinite(md.redshift)) {
      add('Distance now', `${ly(toFigures(md.distLy, 3))} (space has stretched since the light left)`);
      add('Light left it', `${fmt.tidy(lookbackGyr(md.redshift), 1)} billion years ago`);
    } else if (md.distLyLow && md.distLyHigh) { const [a, b] = rangeLy(md.distLyLow, md.distLyHigh); add('Distance', `${ly(a).replace(' light-years', '')} to ${ly(b)}`); }
    else if (md.distLy) add('Distance', ly(md.distLy));
    // The registry's own digits, never padded: "14.00 Suns", "291.00 Suns", "237.00 milliseconds" (a regression of internal #290).
    if (md.massMsun) add('Mass', md.massMsun >= 1e9 ? `${plainNumber(md.massMsun / 1e9)} billion Suns` : md.massMsun >= 1e6 ? `${plainNumber(md.massMsun / 1e6)} million Suns` : `${plainNumber(md.massMsun)} Suns`);
    if (md.periodS) add('Turns once every', md.periodS >= 1 ? `${plainNumber(md.periodS)} seconds` : `${plainNumber(md.periodS * 1000)} milliseconds`);
  } else if (klass === 'asteroid' || klass === 'comet') {
    if (md.designation) add('Catalogue', md.designation);
    // ONE FIGURE FOR ONE QUANTITY (review of 2026-11-16: Sedna's page said "about 11 400 years" in its text and
    // "12 679 years" here, and 906 km where the card says 648 to 1 220). A size nobody has measured is the card's
    // range (ui/cardfacts.js, the same words); a lap that the heliocentric elements get wrong is the record's
    // `longRun`, rounded as its sentence rounds it. tests/test_seo_pages.py reads the built pages for both.
    if (md.diameterLowKm && md.diameterHighKm) add('Diameter', t(COPY.card.values.kmRange, { lo: fmt.int(md.diameterLowKm), hi: fmt.int(md.diameterHighKm) }));
    else if (md.diameterKm) add('Diameter', md.diameterKm >= 10 ? `${fmt.int(md.diameterKm)} km` : `${fmt.num(md.diameterKm, 2)} km`);
    // Where a published sentence gives the lap (Eris, data/sample.js `lapYears`), the page says that one.
    if (md.longRun) add('One lap of the Sun', `about ${fmt.int(Math.round(md.longRun.periodYears / 100) * 100)} years`);
    else if (md.lapYearsSaid) add('One lap of the Sun', `${fmt.int(md.lapYearsSaid)} years`);
    else if (md.periodDays && md.periodDays < 1e8) add('One lap of the Sun', lapWords(md.periodDays));
    // The same decimals for the near end and the far end (Ceres: 2.55 and 2.99, not 2.55 and 3.0); whole AU past a hundred.
    const auWords = (v) => `${v >= 100 ? fmt.int(v) : fmt.num(v, v >= 10 ? 1 : 2)} AU`;
    if (md.qAu) add('Closest to the Sun', auWords(md.qAu));
    if (md.longRun) add('Farthest from the Sun', `about ${fmt.int(md.longRun.aphelionAu)} AU`);
    else if (md.aphelionAu) add('Farthest from the Sun', auWords(md.aphelionAu));
    if (Array.isArray(md.moons) && md.moons.length) add('Moons', md.moons.join(', '));
  } else if (klass === 'moon') {
    if (md.moonOf) add('Goes round', md.planetName, md.moonOf);
    if (md.periodDays) add('One lap', md.periodDays >= 2 ? `${fmt.num(md.periodDays, md.periodDays >= 100 ? 0 : 1)} days` : `${fmt.num(md.periodDays * 24, 1)} hours`);
    if (md.diameterKm && md.diameterLowKm && md.diameterHighKm) add('Diameter', `${fmt.int(md.diameterLowKm)} to ${fmt.int(md.diameterHighKm)} km`);
    else if (md.diameterKm) add('Diameter', `${fmt.num(md.diameterKm, md.diameterKm >= 100 ? 0 : 1)} km`);
    if (md.discYear) add('Found', md.discoverer ? `${md.discYear}, by ${md.discoverer}` : md.discYear);
    if (md.backwards) add('Direction', 'against its planet’s own path round the Sun (retrograde)');
  } else if (klass === 'site') {
    if (md.world) add('On', nameOf(md.world), md.world);
    if (Number.isFinite(md.latDeg) && Number.isFinite(md.lonDeg)) {
      add('Where', `${fmt.num(Math.abs(md.latDeg), 2)}° ${md.latDeg >= 0 ? 'N' : 'S'}, ${fmt.num(Math.abs(md.lonDeg), 2)}° ${md.lonDeg >= 0 ? 'E' : 'W'}`);
    }
  } else if (['satellite', 'station', 'debris'].includes(klass)) {
    if (md.noradId) add('Catalogue number (NORAD)', md.noradId);
    if (md.ended) {
      add('Launched', dayWords(md.ended.launched));
      if (md.ended.scienceEnded) add('Science ended', dayWords(md.ended.scienceEnded));
      add(ENDED_HOW[md.ended.how] || 'Ended', dayWords(md.ended.ended));
    }
  }
  return f;
}

/**
 * The card's "See it from here" line where it does not depend on the moment: a world, a star, a
 * deep-sky object, a landing site. Not the Earth, and not the Sun, which nobody should be told to
 * look at. A planet's line goes on to say rise times are not in this version yet, which is about
 * the map and not the planet, so the page keeps its first sentence.
 */
function seeLine(r, klass, m) {
  if (!['world', 'star', 'dso', 'exotic', 'site'].includes(klass) || r.id === 'earth' || r.id === 'sun') return null;
  const mm = klass === 'site' ? { ...m, worldId: (r.meta || {}).world || null } : m;
  const line = C.seeItLine(r, CTX, mm, { state: null, pass: null });
  return line === COPY.sky.worldNoRise ? `${line.split('. ')[0]}.` : line;
}

/**
 * JSON-LD sameAs: the Wikipedia article ABOUT the thing. The hand-checked table the share sheet
 * quotes from first (data/wikititles.js), then the URL in the record's own source line, unless
 * that is a list: 40 Messier pages said they were the same thing as `List_of_Messier_objects`,
 * which is where their distance was read and not what they are (internal #202). None is honest.
 */
function sameAsOf(id, text) {
  if (Object.prototype.hasOwnProperty.call(WIKI_TITLES, String(id))) return `https://en.wikipedia.org/wiki/${WIKI_TITLES[String(id)]}`;
  const m = /https:\/\/en\.wikipedia\.org\/wiki\/[^\s,;)]+/.exec(String(text || ''));
  return m && !/\/wiki\/List_of_/i.test(m[0]) ? m[0] : null;
}

// --- build --------------------------------------------------------------------------------------

// The name the card prints, with two exceptions. A landing site's card is named after the model
// drawn there ("Apollo 11 lunar module"), and the place is what a person searches for, so a site
// keeps the registry's name ("Apollo 11 landing site"). And four GOES satellites share one model
// and so one card name; a name shared inside the satellites gives way to the list's own.
const all = candidates().map(([group, r]) => ({ group, r, m: EMPTY(r) }));
for (const c of all) c.name = c.r.klass === 'site' ? String(c.r.name) : C.tagLines(c.r, CTX, c.m).name;
const shared = new Map();
for (const c of all) if (c.group === 'satellites') shared.set(c.name, (shared.get(c.name) || 0) + 1);
for (const c of all) if (c.group === 'satellites' && shared.get(c.name) > 1) c.name = c.r.meta.listName;

const picked = [];
const byName = new Set();
const slugs = new Set();
const droppedDeepSky = [];
for (const { group, r, m, name } of all) {
  if (byName.has(name.toLowerCase())) {
    // TWO RECORDS, ONE NAME, ONE PAGE: M65 and M66 were both "Leo Triplet" (OpenNGC's group name on both rows) and M66
    // had no page for it (review 2026-11-16). A deep-sky record that would vanish this way stops the build instead.
    if (group === 'deep-sky' && r.meta && r.meta.messier != null) droppedDeepSky.push(`${r.id} ("${name}")`);
    continue;
  }
  byName.add(name.toLowerCase());
  let slug = slugOf(name);
  if (slugs.has(slug)) slug = `${slug}-${r.klass}`;
  slugs.add(slug);
  picked.push({ group, r, m, name, slug });
}

if (droppedDeepSky.length) throw new Error(`object_pages: ${droppedDeepSky.join(', ')} share a name with another record and would have no page; give each its own name (scripts/data/messier-overlay.yaml \`common:\`)`);
const slugById = new Map(picked.map((p) => [p.r.id, p.slug]));
const nameById = new Map(picked.map((p) => [p.r.id, p.name]));
const nameOf = (id) => nameById.get(id) || cap(id);

const pages = picked.map(({ group, r, m, name, slug }) => {
  const klass = r.klass;
  const ended = (r.meta && r.meta.ended) || null;
  // An ended craft's first sentence is its row's, in the past tense: the card's ("X is a space telescope going round
  // the Earth") is the sentence of a thing that is there.
  let lead = ended ? ended.lead : C.firstSentence(r, CTX, m, null);
  // Four GOES satellites share one model and so one card name, and all four pages opened "GOES weather satellite is a
  // satellite going round the Earth" (review 2026-11-16). A page named from the list says that name in its lead too.
  const cardName = C.tagLines(r, CTX, m).name;
  if (!ended && group === 'satellites' && cardName !== name && lead.startsWith(cardName)) lead = name + lead.slice(cardName.length);
  let why = C.whyLine(r);
  // A satellite's line is data/layers.js NOTABLE's: printed here, except where it will not stay true.
  if (!why && ['satellite', 'station', 'debris'].includes(klass) && r.meta.why && !DATED_WHY.has(r.meta.noradId)) why = r.meta.why;
  // A landing site's sentence IS its `doing`; an oddity's IS its `fact`. Do not print it twice.
  if (why && why === lead) why = null;
  const drawing = ended ? null : C.drawingLine(r); // it is not drawn
  let sources = ended ? ended.sources : C.sourceLine(r, CTX);
  // The lap and the far point printed above are not the source line's orbit: say where they were read.
  if (r.meta && r.meta.longRun && sources !== COPY.source.unknown) sources = `${sources} · Lap and far point: ${r.meta.longRun.cite}`;
  const facts = factsFor(r, klass, nameOf).map(([label, value, link]) => ({ label, value, href: link && slugById.has(link) ? `${slugById.get(link)}.html` : null }));
  const myths = Array.isArray(r.meta && r.meta.myths) ? r.meta.myths.map((x) => ({ claim: cap(String(x.claim)), correction: String(x.correction), source: x.source || null })) : [];
  // Related pages: a world's moons and landing sites, a site's world, a deep-sky object's
  // neighbours in its constellation. Links a crawler can follow and a reader might.
  const related = [];
  const md = r.meta || {};
  if (klass === 'world') {
    for (const p of picked) {
      const pm = p.r.meta || {};
      if ((p.r.klass === 'world' && pm.parent === r.id) || (p.r.klass === 'site' && pm.world === r.id) || (p.r.klass === 'moon' && pm.moonOf === r.id)) related.push(p);
    }
  } else if (klass === 'dso' && md.con) {
    for (const p of picked) if (p !== undefined && p.r.klass === 'dso' && p.r.id !== r.id && (p.r.meta || {}).con === md.con) related.push(p);
  }
  const image = md.image && md.image.file ? {
    file: String(md.image.file).replace(/^site\//, ''), credit: md.image.credit || null,
    licence: md.image.licence || null, alt: md.image.alt || '',
  } : null;
  return {
    id: r.id,
    slug,
    group,
    klass,
    klassLabel: C.klassLabel(r),
    colour: (layer(r.layer) || {}).colour || null,
    name,
    title: ended ? `${name} | ${SITE}` : titleFor(name, klass, r.id), // not "where it is now"
    description: descriptionFor(lead, why, ended ? LIVE_ENDED : liveLineOf(r, klass)),
    liveLine: ended ? LIVE_ENDED : liveLineOf(r, klass),
    ended: ended ? { on: ended.ended, how: ended.how } : null,
    nowBody: klass === 'world' && Object.prototype.hasOwnProperty.call(NOW_BODIES, r.id) ? NOW_BODIES[r.id] : null,
    lead,
    why,
    see: seeLine(r, klass, m),
    seeLabel: COPY.card.seeItLabel,
    drawing: drawing ? cap(drawing) + (drawing.endsWith('.') ? '' : '.') : null,
    sources: sources === COPY.source.unknown ? null : sources,
    facts,
    myths,
    related: related.slice(0, 12).map((p) => ({ slug: p.slug, name: p.name })),
    image,
    og: (r.klass === 'site' && md.world === 'moon') || (klass === 'oddity' && md.whereKind !== 'in_orbit' && /moon|lunar/i.test(`${md.cite} ${md.fact} ${r.name}`)) ? 'moon-landings'
      : klass === 'station' ? 'people-in-space' : 'default',
    sameAs: sameAsOf(r.id, md.source || md.cite || md.whySource),
    place: klass === 'site',
  };
});

process.stdout.write(JSON.stringify({
  systems: SYSTEMS.length,
  pages,
}, null, 1));
