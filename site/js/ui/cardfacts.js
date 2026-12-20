// ui/cardfacts.js -- what the card KNOWS about a record, apart from the card that shows it.
//
// measure() (where the thing is and how fast, against the Earth, the Sun and you), rightNowRows()
// (the card's "right now" rows from that), the honesty line, and tagLines(): the tracked object's
// three lines, which ui/hud.js draws beside the object and the light embed draws on its frame.
//
// WHY A FILE OF ITS OWN (2026-10-08, internal #429). These lived in ui/cards.js, and the light embed
// (js/embedlite.js) fetched the whole card for them: cards.js and the 22 modules only it brings were
// 261 137 B of the embed's 2.3 MB, for three lines of text. Everything here was moved as it stood,
// in the order it stood, comments and all; ui/cards.js imports it and exports it again, so every
// caller and every test of the card still finds each name where it was. ui/cardgate.js fetches this
// file alone for a caller that wants only the tag (wantFacts()).
//
// NOT IN THE BOOT GRAPH. Like the card, this arrives after the first screen: it imports
// copy/en.facts.js (the four sections of the words it reads; not all of en.later.js) and sky/passes.js. tests/test_boot_diet.mjs
// holds it out.

import { COPY, t, fmt, timeText, fistsWords, inWords, ageInWords, UNITS, typeWords } from '../copy/en.js';
import { propagate, EPHEMERIS_OF } from '../propagate/index.js';
import { MAX_AGE_MS } from '../propagate/sgp4.js';
import { hasFittedElements } from '../propagate/moons.js';
import { launchLabel } from './labels.js';
import { realModelFor, routeTitle } from '../scene/realmodels.js';
import { sunlitState } from '../scene/shadow.js';
import { periodMsOf } from '../scene/orbitline.js';
import { moonRows } from './moonfacts.js'; // 0079 a3
import { gmst, eciToEcef, ecefToGeodetic, geodeticToEcef, parseFrame, bodyFixedToSpherical, worldRadiusKm, toStage, spinPeriodHours, moonLapHours, yearDays } from '../propagate/frames.js';
import { predictPasses } from '../sky/passes.js';
import '../copy/en.facts.js';
import { drawnOf, primaryDrawn, distanceEstimate, parentIdOf, DRAWN_CLASSES } from '../data/deepsky.js';
import { lookbackGyr } from '../data/cosmology.js';

// WHAT A GENERATED STAR SYSTEM ADDS TO A CARD (internal #466), handed in by ui/cards.js and not
// imported here: this module also serves the light embed, which has no star systems, and
// ui/systemcard.js reaches scene/systems.js. `{planet(record), star(record)}`, each null for a
// record that is not a member of a generated system whose rows have landed.
let systemRows = null;
export function setSystemRows(source) { systemRows = source; }

/**
 * A number the NASA Exoplanet Archive publishes as a LIMIT, worded as one (review 2026-11-16: 225 of the
 * table's masses are upper limits -- HD 10180 g "3 375 Earths", 51 Eri b "3 464" -- and the card printed
 * them as masses). `limit` is the record's `massLimit` / `radiusLimit`: 'upper', 'lower' or nothing.
 * Returns the words, or null when the limit's words are not loaded: a limit is never printed bare.
 */
export function limitWords(limit, words) {
  if (limit !== 'upper' && limit !== 'lower') return words;
  const C = COPY.deepFacts || {};
  const tpl = limit === 'upper' ? C.lessThan : C.moreThan;
  return tpl ? t(tpl, { v: words }) : null;
}
function pushLimited(rows, label, limit, words) {
  const value = limitWords(limit, words);
  if (value !== null) rows.push([label, value]);
}

export const MAX_NAME = 72; // keeps the first sentence inside its limit whatever a feed sends
export const PASS_WINDOW_HOURS = 24;
export const DEG = 180 / Math.PI;

export function meta(record) {
  return (record && record.meta) || {};
}

/** First defined, non-empty value among the given meta keys. Upstream names vary. */
export function pick(source, ...keys) {
  for (const key of keys) {
    const v = source[key];
    if (v !== undefined && v !== null && v !== '') return v;
  }
  return null;
}

export function pickNumber(source, ...keys) {
  const v = pick(source, ...keys);
  // Number(null) is 0, so the null has to be caught before the cast: a missing number
  // must stay missing. Without this the card writes a comparison nobody sourced.
  if (v === null || typeof v === 'boolean') return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

/** A time in ms from whatever an upstream called it: ms number, seconds, or ISO string. */
export function pickTime(source, ...keys) {
  const v = pick(source, ...keys);
  if (v === null) return null;
  if (typeof v === 'number' && Number.isFinite(v)) return v > 1e11 ? v : v * 1000;
  const parsed = Date.parse(String(v));
  return Number.isFinite(parsed) ? parsed : null;
}

export function displayName(record) {
  // A name a person uses before the catalogue's string: "International Space Station" before
  // "ISS (ZARYA)". The real-model table already holds one for every object it draws by id, and a
  // record may carry its own. A class-default model (generic: true) names the class, not the
  // object, so it does not rename anything.
  let name = record && record.meta && record.meta.displayName ? String(record.meta.displayName).trim() : '';
  if (!name) {
    let entry = null;
    try { entry = realModelFor(record); } catch { entry = null; }
    // A route's own `displayName` names this exact object even when its shape is generic
    // (Tiangong); otherwise a generic route's `name` is a class ("a Starlink") and renames nothing,
    // and neither does a family's (scene/realmodels.js routeTitle: six GOES were one title).
    name = routeTitle(entry);
  }
  // Then the hand-kept list's own name (data/layers.js NOTABLE), before the catalogue's string.
  if (!name && record && record.meta && record.meta.listName) name = String(record.meta.listName).trim();
  if (!name) name = record && record.name ? String(record.name).trim() : '';
  // LL2 names a launch "Rocket Variant | Mission (Detail)" (ui/labels.js launchLabel): "Falcon 9
  // Block 5 | Transporter 18" raw-truncated at MAX_NAME cut mid-word and lost the mission
  // entirely. The scene label already shortens to "Falcon 9 · Transporter 18" first; the card
  // gets the same shortened name so it keeps the mission instead of a garbled rocket name.
  name = launchLabel(name);
  if (!name) return COPY.card.unknownName;
  if (name.length <= MAX_NAME) return name;
  // Too long for the first sentence: cut BETWEEN words, never inside one (public #378: a mission
  // that ends "Transpor…" is a name nobody can look up), and never leave a joiner dangling.
  const head = name.slice(0, MAX_NAME - 1);
  const gap = /\s/.test(name[MAX_NAME - 1]) ? head.length : head.lastIndexOf(' ');
  const whole = gap > MAX_NAME / 2 ? head.slice(0, gap) : head;
  return whole.replace(/[\s·,;:&|(/-]+$/, '') + COPY.punctuation.ellipsis;
}

export function klassOf(record) {
  const k = record && record.klass ? String(record.klass) : '';
  return Object.prototype.hasOwnProperty.call(COPY.klass, k) ? k : 'unknown';
}

export function isEarthFrame(frame) {
  return frame === 'earth-inertial' || frame === 'earth-fixed';
}

/**
 * The world a frame belongs to, or null. `ecefToGeodetic` is Earth's ellipsoid and nothing else's,
 * so everything below this line asks WHICH world before it prints a latitude. A lunar site used to
 * arrive here claiming 'earth-fixed' and got an Earth latitude that read as the Central African
 * Republic; the propagator no longer lies about the frame, and the card no longer assumes it.
 */
export function frameWorld(frame) {
  const f = parseFrame(frame);
  return f ? f.world : null;
}

/** 'the Moon', 'Mars'... or null if the app has no name for it. Null is a printable answer. */
export function worldName(worldId) {
  if (!worldId) return null;
  return Object.prototype.hasOwnProperty.call(COPY.worlds, worldId) ? COPY.worlds[worldId] : null;
}

// ---------------------------------------------------------------------------------------
// Measurement: everything the "right now" block shows, worked out from the one clock.
// Every call into another module is wrapped: a propagator that throws produces
// "could not work this out", never a blank card and never a made-up number.
// ---------------------------------------------------------------------------------------

export function positionAt(record, tMs) {
  try {
    const p = propagate(record, tMs);
    if (!p || !Number.isFinite(p.x) || !Number.isFinite(p.y) || !Number.isFinite(p.z)) return null;
    return p;
  } catch {
    return null;
  }
}

export function measure(record, ctx) {
  const out = {
    ok: false,
    tMs: null,
    posKm: null,
    frame: record ? record.frame : null,
    cls: record ? record.cls : null,
    altKm: null,
    speedKmh: null,
    latDeg: null,
    lonDeg: null,
    worldId: null,
    distEarthKm: null,
    distSunKm: null,
    lightMinutes: null,
    // Spec 0047: the straight line from the observer to the object, and whose place that is.
    rangeKm: null,
    observerName: null,
    observerGuess: false,
  };
  let tMs;
  try {
    tMs = ctx.clock.now();
  } catch {
    return out;
  }
  out.tMs = tMs;

  const p = positionAt(record, tMs);
  if (!p) return out;
  // Drawn from the craft's own path file (propagate/ephemeris.js), not from the record's elements.
  out.eph = p.eph === true;
  out.ok = true;
  out.posKm = p;
  out.frame = p.frame || record.frame;
  out.cls = p.cls || record.cls;

  // Speed by central difference over one second of clock time.
  const before = positionAt(record, tMs - 500);
  const after = positionAt(record, tMs + 500);
  if (before && after) {
    const kmPerSecond = Math.hypot(after.x - before.x, after.y - before.y, after.z - before.z);
    if (Number.isFinite(kmPerSecond)) out.speedKmh = kmPerSecond * 3600;
  }

  if (isEarthFrame(out.frame)) {
    try {
      const ecef =
        out.frame === 'earth-fixed' ? p : eciToEcef(p, gmst(new Date(tMs)));
      const gd = ecefToGeodetic(ecef);
      if (gd && Number.isFinite(gd.altKm)) {
        out.altKm = gd.altKm;
        out.latDeg = gd.latRad * DEG;
        out.lonDeg = gd.lonRad * DEG;
      }
      // From the place set, or guessed and said so (sky/guessplace.js `source: 'guess'`), in the
      // same Earth-fixed frame: one subtraction. No observer, no row -- never a distance from nowhere.
      const obs = ctx.observer;
      if (obs && Number.isFinite(obs.latRad) && Number.isFinite(obs.lonRad)) {
        const o = geodeticToEcef(obs.latRad, obs.lonRad, Number.isFinite(obs.altKm) ? obs.altKm : 0);
        const r = Math.hypot(ecef.x - o.x, ecef.y - o.y, ecef.z - o.z);
        if (Number.isFinite(r)) {
          out.rangeKm = r;
          out.observerName = obs.name ? String(obs.name) : null;
          out.observerGuess = obs.source === 'guess';
        }
      }
      // What is under it (spec 0048 req 2), once sky/overplace.js has its raster: never at boot.
      if (placesMod && out.latDeg !== null) {
        const places = placesMod.placesNow();
        if (places) out.place = placesMod.placeAt(places, out.latDeg, out.lonDeg);
      }
    } catch {
      /* altitude stays null and the row says so */
    }
  } else if (out.frame === 'sun-inertial') {
    const r = Math.hypot(p.x, p.y, p.z);
    if (Number.isFinite(r)) out.distSunKm = r;
    // A craft held at a Sun–Earth Lagrange point is DRAWN on Earth's own orbit (data/sample.js,
    // construction A), and that stand-in sits anything up to ~1.1 million km from the real Earth.
    // Its distance from Earth is then the construction's error, not the craft's: the card printed
    // JWST at "0.4x the Moon's distance" and 0.009 radio-minutes, beside a note saying 1.5 million
    // km. The record carries the real range, and it wins.
    const known = pickNumber(meta(record), 'earthRangeKm');
    const earth = known !== null ? null : heliocentricEarth(ctx, tMs);
    if (known !== null && known > 0) {
      out.distEarthKm = known;
      out.lightMinutes = known / UNITS.LIGHT_MINUTE_KM;
    } else if (earth) {
      const d = Math.hypot(p.x - earth.x, p.y - earth.y, p.z - earth.z);
      if (Number.isFinite(d)) {
        out.distEarthKm = d;
        out.lightMinutes = d / UNITS.LIGHT_MINUTE_KM;
      }
    }
  } else {
    // Another world's frame: a landing site, a rover, anything body-fixed off Earth.
    const world = frameWorld(out.frame);
    out.worldId = world;
    if (world) {
      if (out.frame === `${world}-fixed`) {
        // Planetocentric, on that world's sphere -- the datum its published coordinates use and
        // the shape scene/worlds.js actually draws. NOT the WGS84 ellipsoid.
        const sph = bodyFixedToSpherical(p, worldRadiusKm(world));
        if (sph && Number.isFinite(sph.latRad)) {
          out.latDeg = sph.latRad * DEG;
          out.lonDeg = sph.lonRad * DEG;
          out.altKm = sph.altKm;
        }
      } else if (out.frame === `${world}-inertial`) {
        // In orbit round it (data/sample.js construction D): the height above the sphere the
        // world is drawn as, which is the height the card's orbit sentence gives.
        const r = worldRadiusKm(world);
        if (r) out.altKm = Math.hypot(p.x, p.y, p.z) - r;
      }
      try {
        const geo = toStage(record, p, { worldId: 'earth', frame: 'earth-inertial', tMs }, tMs);
        if (geo && Number.isFinite(geo.x)) {
          const d = Math.hypot(geo.x, geo.y, geo.z);
          if (Number.isFinite(d)) {
            out.distEarthKm = d;
            out.lightMinutes = d / UNITS.LIGHT_MINUTE_KM;
          }
        }
      } catch {
        /* the distance row says "could not work this out", which is a real answer */
      }
    }
  }
  return out;
}

/**
 * Earth's heliocentric position, if worlds.js can give one that is plausibly heliocentric.
 * The contract does not fix the frame of positionOf(), so the answer is sanity-checked
 * against the known Earth-Sun distance and dropped if it does not pass.
 */
export function heliocentricEarth(ctx, tMs) {
  try {
    const v = ctx.worlds && ctx.worlds.positionOf ? ctx.worlds.positionOf('earth', tMs) : null;
    if (!v || !Number.isFinite(v.x)) return null;
    const r = Math.hypot(v.x, v.y, v.z);
    if (r < 0.9 * UNITS.AU_KM || r > 1.1 * UNITS.AU_KM) return null;
    return v;
  } catch {
    return null;
  }
}

export const PASS_NO_OBSERVER = 'no-observer';
export const PASS_NOT_APPLICABLE = 'not-applicable';
export const PASS_NONE = 'none';
export const PASS_ERROR = 'error';
export const PASS_OK = 'ok';

/**
 * Standing on the ground right now: a pad, a dish, a landing site, a museum case -- or a rocket
 * that has not lifted off yet.
 *
 * The last one is new. An upcoming launch is drawn at its pad until T-0 (propagate/ascent.js), and
 * its card said "Passing over 19.6 N, 110.9 E", "in sunlight" and "Next pass over you" about a
 * rocket four days from leaving the ground. The rows and the pass predictor both ask this one
 * question, so they cannot disagree about it.
 */
export function standsStill(record, m) {
  if (!record) return false;
  if (record.propagator === 'fixed' || klassOf(record) === 'site') return true;
  const a = record.propagator === 'ascent' ? record.ascent : null;
  return !!a && Number.isFinite(a.t0Ms) && m && Number.isFinite(m.tMs) && m.tMs < a.t0Ms;
}

export function nextPass(record, ctx, m) {
  // Things that do not move -- see standsStill. Asking predictPasses() when the next pass over you
  // is right there is not a bug in the maths, it is a question with no meaning -- and until this
  // line the historic reentries were asking it too.
  const doesNotMove = standsStill(record, m);
  if (!isEarthFrame(m.frame) || doesNotMove || klassOf(record) === 'world') {
    return { state: PASS_NOT_APPLICABLE, pass: null };
  }
  // No position, no promise about the sky.
  if (!m.ok) return { state: PASS_ERROR, pass: null };
  const observer = ctx && ctx.observer;
  if (!observer || !Number.isFinite(observer.latRad) || !Number.isFinite(observer.lonRad)) {
    return { state: PASS_NO_OBSERVER, pass: null };
  }
  try {
    const passes = predictPasses([record], observer, m.tMs, PASS_WINDOW_HOURS);
    if (!Array.isArray(passes)) return { state: PASS_ERROR, pass: null };
    if (passes.length === 0) return { state: PASS_NONE, pass: null };
    const sorted = passes.slice().sort((a, b) => a.startMs - b.startMs);
    return { state: PASS_OK, pass: sorted[0] };
  } catch {
    return { state: PASS_ERROR, pass: null };
  }
}

// ---------------------------------------------------------------------------------------
// Block 2: the one plain sentence, per class template.
// Clauses are added in priority order while the sentence stays under 160 characters.
// A clause with no number behind it is never written.
// ---------------------------------------------------------------------------------------

/**
 * A size worth two figures, not six: "about 131 391 light-years across" came from multiplying an
 * angle by a distance, and neither is known to one part in a hundred thousand.
 */
export function roughly(n) {
  if (!(n >= 100)) return Math.round(n);
  const step = 10 ** (Math.floor(Math.log10(n)) - 1);
  return Math.round(n / step) * step;
}

/** `n` to `figures` significant figures (a number, not words). */
export function toFigures(n, figures) {
  if (!Number.isFinite(n) || n === 0) return n;
  const step = 10 ** (Math.floor(Math.log10(Math.abs(n))) - (figures - 1));
  return step >= 1 ? Math.round(n / step) * step : Number((Math.round(n / step) * step).toFixed(Math.max(0, -Math.floor(Math.log10(step)))));
}

/**
 * A STAR'S DISTANCE TO THE FIGURES ITS PARALLAX SUPPORTS (review 2026-11-16, a regression of internal #290).
 * The catalogue (HYG) carries no error, and the page printed "Alnilam 1 977 light-years", "Deneb 1 412",
 * "Antares 554". Their Hipparcos parallaxes (van Leeuwen 2007, read on SIMBAD 2026-11-16) are 1.65 +/- 0.45,
 * 2.31 +/- 0.32 and 5.89 +/- 1.00 mas: good to 27, 14 and 17 per cent. A parallax good to about half a
 * milliarcsecond is good to one per cent at 65 light-years and ten at 650, so past 100 light-years a
 * distance is said to two figures ("2 000", "1 400", "550"); nearer than that the catalogue's own digits stand.
 */
export function starLy(distLy) {
  return Number.isFinite(distLy) && distLy >= 100 ? toFigures(distLy, 2) : distLy;
}

/** A deep-sky object's one distance: three figures at most ("4 895 light-years" for a cluster was five). */
export function deepSkyLy(distLy) {
  return Number.isFinite(distLy) && distLy >= 1000 ? toFigures(distLy, 3) : distLy;
}

/**
 * The two ends of a distance range, rounded to a tenth of the range's own width: "84 638 to 86 790" says
 * the distance is known to a light-year when its two ends are 2 000 apart ("84 600 to 86 800").
 */
export function rangeLy(lo, hi) {
  const width = Math.abs(hi - lo);
  if (!(width > 0) || !(lo >= 100)) return [lo, hi];
  const step = 10 ** (Math.floor(Math.log10(width)) - 1);
  if (step <= 1) return [Math.round(lo), Math.round(hi)];
  return [Math.round(lo / step) * step, Math.round(hi / step) * step];
}

/**
 * A star's light against the Sun's IN VISIBLE LIGHT, to two figures (one decimal under ten). The number is
 * 10^(0.4 (4.83 - M_V)) from the catalogue's V magnitude and distance: what the eye sees, not the star's
 * whole output (Rigel is about 52 000 here and "around 120 000 times as luminous" over all colours), and it
 * inherits the distance's error twice over, so five figures of it were four too many.
 */
/** A number as the registry wrote it: at most two decimals under a hundred, none above, and never a padded zero. */
export function plainNumber(v) {
  return fmt.tidy(v, Math.abs(v) >= 100 ? 0 : 2);
}

export function visibleSuns(lum) {
  return lum < 10 ? fmt.tidy(lum, 1) : fmt.int(toFigures(lum, 2));
}

/**
 * How long before the moment on screen a storm's advisory was: "3 hours ago", or "in 2 hours" when
 * the clock stands in the six hours before it (data/parsers.js STORM_BEFORE_MS). Exported for the test.
 */
export function stormAdvisoryAgo(advisoryMs, tMs) {
  if (!Number.isFinite(advisoryMs) || !Number.isFinite(tMs)) return '';
  return tMs >= advisoryMs ? ageInWords(tMs - advisoryMs) : inWords(advisoryMs - tMs);
}

/**
 * A storm's advisory as a card says it: "21:00 UTC, an hour ago", and with the advisory's own DATE
 * when the clock stands on another UTC day (public #330): a storm is drawn for twelve hours after
 * its advisory, so a clock just past midnight used to show yesterday's 21:00 as if it were today's.
 */
export function stormAdvisoryText(advisoryMs, tMs, plain = COPY.card.values.stormAdvisory, withDate = COPY.card.values.stormAdvisoryDated) {
  const day = (ms) => Math.floor(ms / 86400000);
  const dated = Number.isFinite(tMs) && day(tMs) !== day(advisoryMs);
  return t(dated && withDate ? withDate : plain, { date: timeText.utcDate(advisoryMs), time: new Date(advisoryMs).toISOString().slice(11, 16), ago: stormAdvisoryAgo(advisoryMs, tMs) });
}

/** A storm's status word: the basin's own name for hurricane strength, else the status itself. */
export function stormStatusKey(md) {
  const status = pick(md, 'status');
  if (status === 'hurricane') return pick(md, 'basinWord') || 'hurricane';
  return status || null;
}

/** A size in km² as the card writes it; under one square kilometre is said, not rounded to 0. */
export function eventSizeText(km2) {
  const E = COPY.earthEvent;
  if (!Number.isFinite(km2) || km2 <= 0) return null;
  return km2 < 1 ? E.sizeSmall : t(E.sizeValue, { n: fmt.int(roughly(km2)) });
}

/**
 * The rows of a wildfire, a volcano or an iceberg (data/eonet.js): what it is, when it was last
 * reported, how big that report said, where, and who reported it. Exported for the test.
 */
export function earthEventRows(record) {
  const E = COPY.earthEvent;
  const md = meta(record);
  const rows = [];
  const kind = pick(md, 'kind');
  if (kind && E.kinds[kind]) rows.push([E.rows.kind, E.kinds[kind]]);
  const reported = pickNumber(md, 'reportedMs');
  if (reported !== null) rows.push([kind === 'volcano' ? E.rows.since : E.rows.reported, timeText.utcLong(reported)]);
  const first = pickNumber(md, 'firstMs');
  if (first !== null && reported !== null && reported - first > 86400e3) rows.push([E.rows.first, timeText.utcLong(first)]);
  const size = eventSizeText(pickNumber(md, 'sizeKm2'));
  if (size) rows.push([E.rows.size, size]);
  const lat = pickNumber(md, 'latDeg');
  const lon = pickNumber(md, 'lonDeg');
  if (lat !== null && lon !== null) rows.push([E.rows.where, t(COPY.card.values.latLon, { lat: latText(lat), lon: lonText(lon) })]);
  const agencies = pick(md, 'agencies');
  if (Array.isArray(agencies) && agencies.length) rows.push([E.rows.by, t(E.by, { agencies: agencies.slice(0, 3).join(COPY.punctuation.listJoin) })]);
  return rows;
}

/** The three worlds a card must not measure against themselves. */
export const isWorld = (record, id) => klassOf(record) === 'world' && String(record && record.id || '').toLowerCase() === id;

// WHICH `meta.why` A CARD PRINTS (2026-09-22). None did. registry/exotics.yaml's mirror says "the
// card prints both" `why` and `source`, and check_registry.py guards dso-hand.yaml's `why` as "what
// the card prints"; the card printed neither line. So the card for Sagittarius A* said "a black hole
// 26 996 light-years away" and never that every star on the map goes round it. The line now goes
// under the first sentence for the classes whose `why` is a hand-kept line with its sources beside
// it: registry/stars-notable.yaml, registry/exotics.yaml and registry/dso-hand.yaml (plus the Milky
// Way's own row in data/layers.js). It is a paragraph of its own, so the first sentence's
// 160-character cap does not cut it.
// NOT the satellites: their `why` is data/layers.js NOTABLE, with no source, and "Seven people live
// here" is a count that changes with every crew. There it ranks labels and search ties, as before.
export const WHY_KLASSES = new Set(['star', 'exotic', 'dso']);
// THE BUNDLED ROWS' `note` (2026-09-22). data/sample.js writes one visitor-facing line for each of
// its asteroids, deep-space craft and historic reentries -- "OSIRIS-REx brought 122 grams of it back
// to the Utah desert", each sourced in a comment beside it, and tests/test_deep_space.mjs holds the
// craft to 160 characters "for the card" -- and nothing printed any of the 23. Their `why` is the
// honesty line (classLine prints it), so the line that says why the thing is known is `note`. A live
// row replacing a bundled one keeps it (data/parsers.js parseHorizonsVectors); no parser writes one.
export const NOTE_KLASSES = new Set(['probe', 'telescope', 'asteroid', 'debris']);

/** The hand-kept line saying why this object is known, or null. Exported for the test. */
export function whyLine(record) {
  if (!record) return null;
  const klass = klassOf(record);
  // The ten bodies with a paragraph of our own (copy/en.cards.js worldAbout, internal #302). The words come with that file, so
  // before it is fetched the card has none and the section that shows them fetches it (ui/cards.js).
  if (klass === 'world') {
    const about = COPY.worldAbout && COPY.worldAbout.about[String(record.id || '').toLowerCase()];
    if (about) return String(about).trim() || null;
  }
  // A line that NAMES WHERE IT WAS READ (`whySource`) is printed whatever the class: the far-bodies
  // rows (data/sample.js farBodies), filed as asteroids and one comet, whose `why` is one sourced
  // sentence each. It is `why` there and not `note` because `why` is also what makes a record worth
  // a label (ui/labels.js isNotable), and those ten are the famous ones.
  const key = WHY_KLASSES.has(klass) || pick(meta(record), 'whySource') ? 'why' : NOTE_KLASSES.has(klass) ? 'note' : null;
  const why = key && pick(meta(record), key);
  return why == null || why === false ? null : String(why).trim() || null;
}

export function latText(latDeg) {
  const v = Math.abs(latDeg);
  return t(latDeg >= 0 ? COPY.card.values.north : COPY.card.values.south, { n: fmt.num(v, 1) });
}

export function lonText(lonDeg) {
  const v = Math.abs(lonDeg);
  return t(lonDeg >= 0 ? COPY.card.values.east : COPY.card.values.west, { n: fmt.num(v, 1) });
}

/**
 * An ended craft at a clock after its end (Cassini today): the day it ended, in words; else null.
 * The row carries `endDate` (data/sample.js PAST_CRAFT, read on NASA's page for each). Inside its
 * years the craft is drawn from its own path and `m.ok` is true, so this answers null there.
 */
export function endedWords(record, m) {
  const end = pick(meta(record), 'endDate');
  if (!end || (m && m.ok)) return null;
  const ms = Date.parse(`${end}T00:00:00Z`);
  if (!Number.isFinite(ms)) return null;
  const tMs = m && Number.isFinite(m.tMs) ? m.tMs : Date.now();
  // A craft with no path at all (data/sample.js UNTRACKED_PAST_CRAFT: Mars Global Surveyor, Magellan) is placed at no date, so the
  // line that names its last day and points to its events stands at every clock, inside its years as after them.
  if (pick(meta(record), 'construction') === 'no-path') return timeText.utcLong(ms);
  return tMs >= ms ? timeText.utcLong(ms) : null;
}

/**
 * A deep-space craft whose mission is over at the card's clock (review of 11 Dec 2026: MAVEN's card read "MAVEN is a spacecraft
 * circling Mars" six months after NASA ended the mission; Cassini, Gaia, Kepler read as working craft too). Answers the pieces of
 * its past-tense first sentence: { date (in words), year (it launched), was (the row's own words, with {date} filled in, or null) }.
 * The day is the row's `endDate` (the craft drawn from its own path) or `endedOn` (a craft that is still drawn, MAVEN, Gaia,
 * Spitzer, Kepler); before it, and for a craft with neither, null. A different question from endedWords: that one is for a craft
 * that cannot be placed, this one for what the first sentence calls it.
 */
export function endedLead(record, m, words) {
  const md = meta(record);
  const end = pick(md, 'endDate', 'endedOn');
  if (!end) return null;
  const ms = Date.parse(`${end}T00:00:00Z`);
  if (!Number.isFinite(ms)) return null;
  const tMs = m && Number.isFinite(m.tMs) ? m.tMs : Date.now();
  if (tMs < ms) return null;
  const date = timeText.utcLong(ms);
  // The craft's own words for what it did, in the page's language, with its days in them: `words` is copy/en.later.js
  // templates.<class>.endedWas, passed by the caller (ui/cards.js reads that section; this module is in the light embed's graph and must not).
  const was = words && words[record.id];
  const launched = Date.parse(`${pick(md, 'launchDate') || ''}T00:00:00Z`);
  const lost = Date.parse(`${pick(md, 'lastContact') || ''}T00:00:00Z`);
  // Words that name the day contact was lost cannot be said without it: the generic sentence is truer than a hole.
  if (was && String(was).includes('{lost}') && !Number.isFinite(lost)) return { date, year: Number.isFinite(launched) ? String(new Date(launched).getUTCFullYear()) : null, was: null };
  return {
    date,
    year: Number.isFinite(launched) ? String(new Date(launched).getUTCFullYear()) : null,
    was: was ? String(was).split('{date}').join(date).split('{lost}').join(Number.isFinite(lost) ? timeText.utcLong(lost) : '') : null,
  };
}

/**
 * A craft whose mission is over but that the map still draws, from its last orbit (MAVEN, Gaia, Spitzer, Kepler): the day it ended, in words, and
 * whether its place on that orbit is unknown (MAVEN) or only approximate; else null. For the card's line under its numbers, which must not read as
 * a live position (review of 11 Dec 2026).
 */
export function lastOrbitWords(record, m) {
  if (!m || !m.ok) return null;
  const over = endedLead(record, m); // the date alone: it needs none of the craft's own words
  const md = meta(record);
  if (!over || pick(md, 'construction') === 'own-path' || pick(md, 'construction') === 'no-path') return null;
  return { date: over.date, unknown: pick(md, 'construction') === 'last-tracked-orbit' };
}

/**
 * A craft whose path file stops BEFORE its mission did (Stardust: JPL's file ends 12 March 2011, the
 * transmitter went off on 25 March), at a clock after the path's end: the day the path ends, in words;
 * else null. Not "ended": the mission had not, and "could not work this out" said the sum failed
 * when the truth is that no path exists (internal #478, #550).
 */
export function pathEndedWords(record, m) {
  const end = pick(meta(record), 'pathEndDate');
  if (!end || (m && m.ok) || endedWords(record, m)) return null;
  const ms = Date.parse(`${end}T00:00:00Z`);
  if (!Number.isFinite(ms)) return null;
  const tMs = m && Number.isFinite(m.tMs) ? m.tMs : Date.now();
  return tMs >= ms ? timeText.utcLong(ms) : null;
}

// 0077 W1-d: begin (public #493)
/**
 * A craft drawn only from its own path file (the ended craft of data/sample.js PAST_CRAFT), at a
 * clock BEFORE the path begins: the day it launched, in words; else null. Before this the card said
 * "could not work this out" for Cassini in 1990, which says the arithmetic failed when the truth
 * is that the craft was not yet flying. Answers null while the craft is placed, after its end
 * (endedWords, pathEndedWords) and for a record with no launch date.
 */
export function pathBeginsWords(record, m) {
  const start = pick(meta(record), 'launchDate');
  if (!start || (m && m.ok) || endedWords(record, m) || pathEndedWords(record, m)) return null;
  // Only the craft whose row says it is drawn from its own path (they carry the day the path ends).
  if (!pick(meta(record), 'endDate')) return null;
  const ms = Date.parse(`${start}T00:00:00Z`);
  if (!Number.isFinite(ms)) return null;
  const tMs = m && Number.isFinite(m.tMs) ? m.tMs : Date.now();
  return tMs < Date.parse(`${pick(meta(record), 'endDate')}T00:00:00Z`) ? timeText.utcLong(ms) : null;
}
// 0077 W1-d: end

/**
 * A satellite drawn from an element set, on a date its elements cannot answer for (review of 16 Nov 2026: the ISS on
 * 1 Jan 1990 read "- km up - km/h - min a lap" with no reason, a badge of "Place: Measured" and today's crew).
 * propagate/sgp4.js draws nothing further than MAX_AGE_MS from the set's epoch, so the dot is honestly gone; this
 * is the sentence for the card. Null while the object is placed and for anything not drawn from elements.
 *   { key: 'notLaunched', year }   the date is before the year its international designator gives for the launch
 *   { key: 'outside', date }       the date is more than about a month from the elements' own date
 */
export function elementsOutWords(record, m) {
  if (!record || !m || m.ok || record.propagator !== 'sgp4' || !Number.isFinite(m.tMs)) return null;
  const epoch = record.epoch;
  if (!Number.isFinite(epoch) || Math.abs(m.tMs - epoch) <= MAX_AGE_MS) return null;
  const launched = /^(\d{4})-\d{3}/.exec(String(pick(meta(record), 'intlDesignator') || ''));
  if (launched && new Date(m.tMs).getUTCFullYear() < Number(launched[1])) return { key: 'notLaunched', year: launched[1] };
  return { key: 'outside', date: timeText.utcLong(epoch) };
}

/** That sentence, whole, for the card: "No position for this date: ...". */
export function elementsOutLine(record, m) {
  const out = elementsOutWords(record, m);
  if (!out) return null;
  return out.key === 'notLaunched' ? t(COPY.card.notLaunchedLine, { year: out.year }) : t(COPY.card.elementsOutLine, { date: out.date });
}

export function rightNowRows(record, m, passInfo) {
  const R = COPY.card.rows;
  const V = COPY.card.values;
  const rows = [];
  // An object nobody can place. NOT "could not work this out": that says the arithmetic failed,
  // and the truth is that the fact has never existed. There is no height row, because there is no
  // height to fail at.
  const md = meta(record);
  if (pick(md, 'unplaceable')) {
    rows.push([R.whereabouts, COPY.card.nobodyKnows]);
    const lastKnown = pick(md, 'lastKnown');
    if (lastKnown) rows.push([R.lastSeen, String(lastKnown)]);
    return rows;
  }
  // 0079 a6: begin -- a landing or impact the app cannot place on a drawn world (a small body, a mission still to land): the body, the day, and a
  // coordinate only where a source published one. Not "could not work this out": there is nothing to work out.
  if (pick(md, 'noPlace') === true) {
    const body = pick(md, 'bodyLabel');
    const lat = pickNumber(md, 'latDeg');
    const lon = pickNumber(md, 'lonDeg');
    if (body) rows.push([R.onBody, String(body)]);
    if (lat !== null && lon !== null) rows.push([R.location, t(V.latLonOn, { lat: latText(lat), lon: lonText(lon), world: String(body || '') })]);
    const when = pick(md, 'eventDate');
    if (when) rows.push([R.whenSite, /^\d{4}-\d{2}-\d{2}$/.test(String(when)) ? timeText.utcLong(Date.parse(`${when}T00:00:00Z`)).replace(/ \d\d:\d\d.*$/, '') : String(when)]);
    return rows;
  }
  // 0079 a6: end
  if (!m.ok) {
    // A craft whose mission is over (internal #424): the day it ended, not a failed sum.
    const ended = endedWords(record, m);
    if (ended) { rows.push([R.ended, ended]); return rows; }
    const pathEnds = pathEndedWords(record, m);
    if (pathEnds) { rows.push([R.pathEnds, pathEnds]); return rows; }
    const pathBegins = pathBeginsWords(record, m); // 0077 W1-d
    if (pathBegins) { rows.push([R.pathBegins, pathBegins]); return rows; } // 0077 W1-d
    rows.push([R.altitude, COPY.card.couldNotLook]);
    return rows;
  }
  // An event on the ground: its report's rows. No height and no speed, as for a storm.
  if (klassOf(record) === 'earthevent') return earthEventRows(record);
  if (isEarthFrame(m.frame) && klassOf(record) === 'storm') {
    // A storm's rows are the advisory's (data/parsers.js parseGdacsCyclones says what each field is):
    // what it was at the latest one, the one wind number GDACS gives and what that number covers,
    // when, where, and who advised it. No height, no speed: the point does not move between advisories.
    const key = stormStatusKey(md);
    if (key && V.stormStatus[key]) rows.push([R.stormNow, V.stormStatus[key]]);
    const wind = pickNumber(md, 'trackMaxWindKmh');
    const cat = pickNumber(md, 'trackMaxCategory');
    if (wind !== null) {
      rows.push([R.stormWind, cat ? t(V.stormWindCategory, { n: fmt.int(roughly(wind)), cat: fmt.int(cat) }) : t(V.stormWind, { n: fmt.int(roughly(wind)) })]);
    }
    const adv = pickNumber(md, 'advisoryMs');
    if (adv !== null) rows.push([R.stormAdvisory, stormAdvisoryText(adv, m.tMs)]);
    if (m.latDeg !== null && m.lonDeg !== null) rows.push([R.stormCentre, t(V.latLon, { lat: latText(m.latDeg), lon: lonText(m.lonDeg) })]);
    const agency = pick(md, 'agency');
    if (agency) rows.push([R.stormAgency, String(agency)]);
    const alert = pick(md, 'alertLevel');
    if (alert && V.stormAlert[alert]) rows.push([R.stormAlert, V.stormAlert[alert]]);
    return rows;
  }
  if (isEarthFrame(m.frame)) {
    // A record whose propagator is `fixed` is standing on the ground, whatever class it is: a
    // dish, a landing site, or a lightsaber in a case in Houston. It does not PASS OVER the place
    // it is at, and "height above the ground" of a museum standing on that ground is 0 km, which
    // is a row that costs a line and says nothing.
    const stands = standsStill(record, m);
    // Not for anything standing: its "altitude" is the ground's own height above the ellipsoid.
    // Goldstone's 70 m dish read "Height above the ground: 1 km" -- the desert is a kilometre up,
    // and the dish is on it. The old test only hid values within 50 m of zero.
    if (!stands) {
      rows.push([
        R.altitude,
        m.altKm !== null ? t(V.km, { n: fmt.int(m.altKm) }) : COPY.card.couldNotLook,
      ]);
    }
    if (m.speedKmh !== null && m.speedKmh > 0.5) {
      rows.push([R.speed, t(V.kmh, { n: fmt.int(m.speedKmh) })]);
    }
    // How long a lap takes, from the same elements as the dot (scene/orbitline.js periodMsOf, the
    // reader the orbit line uses). The card's first sentence said it for a station and nothing said
    // it for anything else; it is the third of an Earth orbiter's three numbers (spec 0061 §4).
    const lapMs = !stands && klassOf(record) !== 'world' ? periodMsOf(record) : null;
    if (lapMs) rows.push([R.period, t(V.minutes, { n: fmt.int(lapMs / 60e3) })]);
    if (!stands) {
      const lit = sunlitState(record, m.tMs);
      if (lit) rows.push([R.sunlight, lit === 'sunlit' ? V.inSunlight : V.inShadow]);
    }
    if (m.latDeg !== null && m.lonDeg !== null) {
      const label = stands ? R.location : R.groundPoint;
      rows.push([label, t(V.latLon, { lat: latText(m.latDeg), lon: lonText(m.lonDeg) })]);
    }
    if (!stands && m.place) rows.push([R.below, belowWords(m.place)]);
    if (!stands && m.rangeKm !== null && m.rangeKm !== undefined) rows.push([rangeLabel(m), t(V.km, { n: fmt.int(m.rangeKm) })]);
  } else if (m.worldId && m.worldId !== 'sun') {
    // On, or around, another world. No Earth latitude, no "height above the ground": the ground
    // in question is not Earth's, and saying so is the whole point of this block.
    const world = worldName(m.worldId);
    if (m.latDeg !== null && m.lonDeg !== null) {
      rows.push([
        R.location,
        world
          ? t(V.latLonOn, { lat: latText(m.latDeg), lon: lonText(m.lonDeg), world })
          : t(V.latLon, { lat: latText(m.latDeg), lon: lonText(m.lonDeg) }),
      ]);
    } else if (world && m.frame === `${m.worldId}-inertial`) {
      // In orbit round it, not on it: MRO's card read "Standing on: Mars" (2026-09-22).
      rows.push([R.orbiting, world]);
      if (m.altKm !== null) rows.push([t(R.heightAbove, { world }), t(V.km, { n: fmt.int(m.altKm) })]);
    } else if (world) {
      rows.push([R.onWorld, world]);
    }
    rows.push([
      R.distanceFromEarth,
      m.distEarthKm !== null ? t(V.km, { n: fmt.int(m.distEarthKm) }) : COPY.card.couldNotLook,
    ]);
    if (m.speedKmh !== null && m.speedKmh > 0.5) {
      rows.push([R.speed, t(V.kmh, { n: fmt.int(m.speedKmh) })]);
    }
  } else if (klassOf(record) === 'exotic') {
    const distLy = pickNumber(md, 'distLy');
    const lo = pickNumber(md, 'distLyLow');
    const hi = pickNumber(md, 'distLyHigh');
    if (lo !== null && hi !== null) { const [a, b] = rangeLy(lo, hi); rows.push([R.distanceRange, t(V.lightYearsRange, { lo: fmt.int(a), hi: fmt.int(b) })]); }
    else if (distLy !== null && distLy >= 1e9 && Number.isFinite(md.redshift)) rows.push([R.distanceFromSun, t(COPY.deepFacts.billionLightYears, { n: fmt.smart(Math.round(distLy / 1e8) / 10) })]);
    else rows.push([R.distanceFromSun, distLy !== null ? t(V.lightYears, { n: distLy < 100 ? fmt.smart(distLy) : fmt.int(distLy) }) : COPY.card.couldNotLook]); // 0079 r15-a45: under a hundred, a decimal
    // Past the Local Group the distance is comoving (how far it is now) and the light-travel time is
    // not the distance read as years: both come from the redshift (data/cosmology.js, spec 0075 task 15).
    const z = pickNumber(md, 'redshift');
    if (z !== null) rows.push([R.lightLeft, t(V.billionYearsAgo, { n: fmt.smart(Math.round(lookbackGyr(z) * 10) / 10) })]);
    else if (distLy !== null) {
      rows.push([R.lightLeft, distLy >= 1e9 ? t(V.billionYearsAgo, { n: fmt.smart(distLy / 1e9) }) : distLy >= 1e6 ? t(V.millionYearsAgo, { n: fmt.smart(distLy / 1e6) }) : t(V.yearsAgo, { n: fmt.int(distLy) })]);
    }
    const note = pick(md, 'distanceNote');
    if (note) rows.push([R.distanceNote, String(note)]);
    // a drawn hero's rows, as a deep-sky object's (the Bullet Cluster)
    const heroRows = md.heroCopy && COPY[md.heroCopy] && COPY[md.heroCopy].rows ? COPY[md.heroCopy].rows[record.id] : null;
    if (Array.isArray(heroRows)) for (const [k, v] of heroRows) rows.push([k, v]);
    const mass = pickNumber(md, 'massMsun');
    const mLo = pickNumber(md, 'massMsunLow');
    const mHi = pickNumber(md, 'massMsunHigh');
    // The registry's digits and no padding ("14.0 Suns", "237.00 milliseconds": a regression of internal #290).
    if (mLo !== null && mHi !== null) rows.push([R.mass, t(V.sunsRange, { lo: plainNumber(mLo), hi: plainNumber(mHi) })]);
    else if (mass !== null) rows.push([R.mass, mass >= 1e9 ? t(V.billionSuns, { n: plainNumber(mass / 1e9) }) : mass >= 1e6 ? t(V.millionSuns, { n: plainNumber(mass / 1e6) }) : t(V.suns, { n: plainNumber(mass) })]);
    const period = pickNumber(md, 'periodS');
    if (period !== null) rows.push([R.spin, period < 1 ? t(V.milliseconds, { n: plainNumber(period * 1000) }) : t(V.seconds, { n: plainNumber(period) })]);
    const src = pick(md, 'source');
    if (src) rows.push([R.source, String(src)]);
  } else if (klassOf(record) === 'dso') {
    const distLy = pickNumber(md, 'distLy');
    const lo = pickNumber(md, 'distLyLow');
    const hi = pickNumber(md, 'distLyHigh');
    if (lo !== null && hi !== null) { const [a, b] = rangeLy(lo, hi); rows.push([R.distanceRange, t(V.lightYearsRange, { lo: fmt.int(a), hi: fmt.int(b) })]); }
    // The Sun is inside the Milky Way: the distance is to its centre, rounded (the sources differ by 400 light-years), and the sky position is the centre's (internal #270).
    else if (md.home === true && distLy !== null) rows.push([R.distanceToCentre, t(V.lightYearsAbout, { n: fmt.int(roughly(distLy)) })]);
    else rows.push([R.distanceFromSun, distLy !== null ? t(V.lightYears, { n: fmt.int(deepSkyLy(distLy)) }) : COPY.card.couldNotLook]);
    if (distLy !== null && md.home !== true) rows.push([R.lightLeft, distLy >= 1e6 ? t(V.millionYearsAgo, { n: fmt.smart(distLy / 1e6) }) : t(V.yearsAgo, { n: fmt.int(deepSkyLy(distLy)) })]);
    // How the distance was found (spec 0075 task 6): where the registry says (registry/dso-hand.yaml).
    const est = distanceEstimate(record);
    if (est.method && COPY.deepFacts.methods[est.method]) rows.push([COPY.deepFacts.methodRow, COPY.deepFacts.methods[est.method]]);
    // (stage c) A drawn hero's caveats about depth, from its words block (copy/en.later.js deepLmc).
    const caveats = md.heroCopy && COPY[md.heroCopy] && COPY[md.heroCopy].rows ? COPY[md.heroCopy].rows[record.id] : null;
    if (Array.isArray(caveats)) for (const [k, v] of caveats) rows.push([k, v]);
    const type = pick(md, 'typeText');
    // b200-s1-fixes: in the visitor's language where the language's table has the phrase (copy/<lang>.js RULES.typeWords);
    // the German card said "Globular cluster" in this row while its lead said "Kugelsternhaufen". English keeps the data's own case.
    const here = type ? typeWords(String(type)) : '';
    const typeShown = here && here.toLowerCase() !== String(type).toLowerCase() ? here.charAt(0).toUpperCase() + here.slice(1) : type;
    if (type) rows.push([R.objectType, String(typeShown) + (pick(md, 'hubble') ? ` (${pick(md, 'hubble')})` : '')]);
    const sizeLy = pickNumber(md, 'sizeLySaid') ?? pickNumber(md, 'sizeLy');
    // (0076 W3-b) under a light-year, one decimal (the Ring at Gaia's distance is 0.95 ly): a real value, never a dash.
    if (sizeLy !== null && sizeLy >= 1) rows.push([R.across, t(V.lightYears, { n: fmt.int(roughly(sizeLy)) })]);
    else if (sizeLy !== null && sizeLy >= 0.05) rows.push([R.across, t(V.lightYears, { n: fmt.num(sizeLy, 1) })]);
    const con = pick(md, 'con');
    if (con) rows.push([md.home === true ? R.constellationCentre : R.constellation, String(con)]);
    const desig = pick(md, 'designation');
    const messier = pickNumber(md, 'messier');
    if (desig || messier !== null) rows.push([R.catalogue, [messier !== null ? `M${fmt.int(messier)}` : null, desig].filter(Boolean).join(COPY.punctuation.separator)]);
    const mag = pickNumber(md, 'mag');
    // An integrated magnitude of a patch of sky is good to a tenth, and one spread over a degree or more looks fainter than its number
    // (the Large Magellanic Cloud's 0.1 is not "brighter than Vega"): say how much sky it is spread over (internal #290).
    const spanDeg = pickNumber(md, 'majAxArcmin') !== null ? pickNumber(md, 'majAxArcmin') / 60 : null;
    if (mag !== null) rows.push([R.brightness, spanDeg !== null && spanDeg >= 1 && md.home !== true
      ? t(V.magnitudeSpread, { n: fmt.tidy(mag, 1), deg: fmt.tidy(spanDeg, spanDeg >= 10 ? 0 : 1) })
      : t(V.magnitude, { n: fmt.tidy(mag, 1) })]);
  } else if (klassOf(record) === 'exoplanet') {
    const distLy = pickNumber(md, 'distLy');
    rows.push([R.distanceFromSun, distLy !== null ? t(V.lightYears, { n: fmt.smart(distLy) }) : COPY.card.couldNotLook]);
    const host = pick(md, 'host');
    if (host) rows.push([R.hostStar, String(host) + (pick(md, 'starSpect') ? ` (${pick(md, 'starSpect')})` : '')]);
    // A planet of a generated system whose rows have landed (internal #466): the row says which of
    // its numbers are the Archive's estimates, and adds what this map computed, labelled as computed.
    const facts = systemRows ? systemRows.planet(record) : null;
    const rade = pickNumber(md, 'radiusEarths');
    if (facts && facts.radius) rows.push([R.planetRadius, facts.radius]);
    else if (rade !== null) pushLimited(rows, R.planetRadius, pick(md, 'radiusLimit'), t(V.earthsWide, { n: fmt.tidy(rade, 2) }));
    const mass = pickNumber(md, 'massEarths');
    if (facts && facts.mass) rows.push([R.planetMass, facts.mass]);
    else if (mass !== null) pushLimited(rows, R.planetMass, pick(md, 'massLimit'), t(V.earths, { n: fmt.smart(mass) }));
    const period = pickNumber(md, 'periodDays');
    if (period !== null) rows.push([R.yearLength, period >= 2 ? t(V.days, { n: fmt.smart(period) }) : t(V.hours, { n: fmt.smart(period * 24) })]);
    const year = pickNumber(md, 'discYear');
    const method = pick(md, 'method');
    if (year !== null) rows.push([R.found, method ? t(V.yearByMethod, { year: String(Math.round(year)), method: String(method) }) : String(Math.round(year))]);
    const asOf = pick(md, 'asOf');
    // b200-s1-fixes (forge #88): which list the planet came from, the packed copy or the harvester's snapshot of the Archive
    const live = pick(md, 'liveAsOf');
    if (asOf || live) rows.push([R.catalogueCopy, t(live ? COPY.truth.exoLive : COPY.truth.exoPacked, { date: String(live || asOf) })]);
    if (facts) rows.push(...facts.rows);
  } else if (klassOf(record) === 'star') {
    // Light-years, not astronomical units: 268 000 au for Proxima is a number nobody can hold.
    const distLy = pickNumber(md, 'distLy');
    // 0079 r15-a45: a star with a direction and a brightness and no distance says so, in place of "could not work this out"
    // A star whose distance is a range (Betelgeuse, registry/exotics.yaml) says the range and why, not one catalogue number (internal #267).
    const starLo = pickNumber(md, 'distLyLow');
    const starHi = pickNumber(md, 'distLyHigh');
    const starRange = starLo !== null && starHi !== null;
    if (starRange) rows.push([R.distanceRange, t(V.lightYearsRange, { lo: fmt.int(starLo), hi: fmt.int(starHi) })]);
    else rows.push([R.distanceFromSun, distLy !== null ? t(V.lightYears, { n: fmt.smart(starLy(distLy)) }) : pick(md, 'noDistance') ? COPY.unplaced.noDistanceRow : COPY.card.couldNotLook]);
    const starNote = pick(md, 'distanceNote');
    if (starNote) rows.push([R.distanceNote, String(starNote)]);
    if (distLy !== null && !starRange) {
      rows.push([R.lightLeft, distLy >= 1.5 ? t(V.yearsAgo, { n: fmt.int(starLy(distLy)) }) : t(V.monthsAgo, { n: fmt.int(distLy * 12) })]);
    }
    const spect = pick(md, 'spect');
    if (spect) rows.push([R.spectralType, starClassLine(spect)]);
    const mag = pickNumber(md, 'mag');
    // A magnitude is read to a hundredth at best (0.03, not 0.030), and a star that varies by a magnitude or more says so (internal #290).
    if (mag !== null) rows.push([R.brightness, t(Array.isArray(md.magVaries) ? V.magnitudeVaries : V.magnitude, { n: fmt.tidy(mag, Array.isArray(md.magVaries) ? 1 : 2) })]);
    const lum = pickNumber(md, 'lum');
    // In visible light, to two figures, and not for a star whose one catalogue magnitude is a moment of a
    // swing of several (Mira: 6.5 in the catalogue, between about 2 and 10 in the sky). visibleSuns() says why.
    if (lum !== null && lum > 0 && !Array.isArray(md.magVaries)) rows.push([R.luminosity, t(V.suns, { n: lum >= 1 ? visibleSuns(lum) : fmt.smart(lum) })]);
    // Worked out from its brightness and colour (scene/stars3d.js starPhysical), and it says so:
    // the same number the disc on the scene is drawn from.
    const width = pickNumber(md, 'widthSuns');
    // A star an interferometer has measured to be flattened by its spin (internal #276; COPY.rotators is a later section, loaded with its numbers by scene/stardisc.js): the width is the equator's, the poles are
    // narrower, and the equator is cooler (gravity darkening). The temperatures are a model fitted to the images, and the row says so.
    const rot = md.widthFrom === 'measured' && md.rotator && Number(md.rotator.polar_radius_suns) > 0 ? md.rotator : null;
    if (width !== null && width > 0) rows.push([rot ? COPY.rotators.widthEq : R.starWidth, t(md.widthFrom === 'measured' ? V.sunsWideMeasured : V.sunsWide, { n: fmt.smart(width) })]);
    if (width !== null && width > 0 && rot) {
      rows.push([COPY.rotators.widthPole, t(V.sunsWideMeasured, { n: fmt.smart(Number(rot.polar_radius_suns)) })]);
      const to100 = (k) => fmt.int(Math.round(Number(k) / 100) * 100);
      rows.push([COPY.rotators.spin, t(COPY.rotators.spinShape, { pole: to100(rot.teff_pole_k), eq: to100(rot.teff_eq_k) })]);
    }
    // The surface the close-up star wears (scene/starsurface.js) is drawn by its kind, not photographed, and the card says so.
    // COPY.starSurface is a later section (copy/en.stars.js), fetched with the disc: until it is here the row is not printed.
    if (width !== null && width > 0 && COPY.starSurface) rows.push([COPY.starSurface.row, COPY.starSurface.value]);
    // A Be star's disc (registry/be-discs.yaml, drawn by scene/stardisc.js): what of it is measured, in words (COPY.beDisc comes with the disc's row).
    if (md.beDisc && COPY.beDisc) rows.push([COPY.beDisc.row, COPY.beDisc.value]);
    // Betelgeuse's Great Dimming: its close-up draws a veil over the southern half in 2019-20 (scene/stardisc.js), and says so.
    if (Number(pick(md, 'hip')) === 27989 && COPY.dimmingVeil) rows.push([COPY.dimmingVeil.row, COPY.dimmingVeil.value]);
    const widthSource = pick(md, 'widthSource');
    if (width !== null && width > 0 && md.widthFrom === 'measured' && widthSource) rows.push([R.widthSource, String(widthSource)]);
    const hip = pick(md, 'hip');
    if (hip) rows.push([R.catalogue, `HIP ${hip}`]);
    const distSource = pick(md, 'distSource');
    if (distSource) rows.push([R.source, String(distSource)]);
    // 0079 r15-a45: the IAU Working Group on Star Names' name for it, with the day it was approved where the list has one
    const iau = md.iau;
    if (iau && iau.name) rows.push([R.iauName, iau.approved ? t(COPY.unplaced.iauApproved, { name: String(iau.name), date: String(iau.approved) }) : String(iau.name)]);
    // The host of a generated system (internal #466): the table's numbers for the star, and the
    // habitable zone this map computed from them, labelled as computed.
    const ofSystem = systemRows ? systemRows.star(record) : null;
    if (ofSystem) rows.push(...ofSystem);
    // The line under the first sentence is registry/stars-notable.yaml's, not HYG's, so it says
    // where it was read -- with its own label, because "Read from" beside the distance would claim
    // the distance came from there too. The footer's source line stays HYG's.
    const whySource = pick(md, 'whySource');
    if (whySource && whyLine(record)) rows.push([R.whySource, String(whySource)]);
  } else {
    // The Sun's card printed "Distance from the Sun: 0.000 astronomical units" and Earth's printed
    // "Distance from Earth: 0.000" and a radio time to itself. Rows that measure a thing against
    // itself say nothing; they are left out for those two.
    const isSun = isWorld(record, 'sun');
    const isEarth = isWorld(record, 'earth');
    if (!isSun) rows.push([
      R.distanceFromSun,
      m.distSunKm !== null
        ? t(V.au, { n: fmt.smart(m.distSunKm / UNITS.AU_KM) })
        : COPY.card.couldNotLook,
    ]);
    if (!isEarth) rows.push([
      R.distanceFromEarth,
      m.distEarthKm !== null
        ? t(V.au, { n: fmt.smart(m.distEarthKm / UNITS.AU_KM) })
        : COPY.card.couldNotLook,
    ]);
    if (m.lightMinutes !== null && !isEarth) {
      rows.push([R.lightTime, m.lightMinutes >= 120
        ? t(V.hours, { n: fmt.smart(m.lightMinutes / 60) })
        : t(V.minutes, { n: fmt.smart(m.lightMinutes) })]);
    }
    if (m.speedKmh !== null && m.speedKmh > 0.5) {
      rows.push([R.speed, t(V.kmh, { n: fmt.int(m.speedKmh) })]);
    }
    // A dwarf planet's size and moons, and where its line was read. Not the size CHIP: the chip's
    // bands stop at "about the size of a city", which is 2 300 km too small for Eris.
    if (pick(md, 'farKind')) {
      const lo = pickNumber(md, 'diameterLowKm');
      const hi = pickNumber(md, 'diameterHighKm');
      const d = pickNumber(md, 'diameterKm');
      if (lo !== null && hi !== null) rows.push([R.across, t(V.kmRange, { lo: fmt.int(lo), hi: fmt.int(hi) })]);
      else if (d !== null) rows.push([R.across, t(V.km, { n: fmt.int(d) })]);
      const moons = md.moons;
      if (Array.isArray(moons)) rows.push([R.moons, moons.length ? moons.join(COPY.punctuation.listJoin) : V.noMoonsKnown]);
      const whySource = pick(md, 'whySource');
      if (whySource && whyLine(record)) rows.push([R.whySource, String(whySource)]);
    }
  }

  // 0079 a3: begin
  // A moon of the moons and companions layers: its lap, its distance, its size, who found it, and how far its place on the orbit can be trusted.
  if (klassOf(record) === 'moon') rows.push(...moonRows(record));
  // 0079 a3: end

  // A world's turn and year (spec 0061 §4: a planet leads with its distance, a turn and a year),
  // from astronomy-engine, the library that places and turns it (propagate/frames.js). A TURN,
  // against the stars, and the label says so: Mercury turns in 59 days and its day is 176.
  if (klassOf(record) === 'world') {
    // A moon that keeps one face to its planet (scene/worlds.js `rotation: 'locked'`, which is how
    // its globe is turned) turns once a lap: the lap, measured from where it is drawn.
    const hours = spinPeriodHours(record.id, m.tMs) || (pick(md, 'locked') === true ? moonLapHours(record.id, m.tMs) : null);
    if (hours) rows.push([R.spin, hours >= 72 ? t(V.days, { n: fmt.smart(hours / 24) }) : t(V.hours, { n: fmt.smart(hours) })]);
    const days = pick(md, 'parent') === 'sun' ? yearDays(record.id) : null;
    if (days) rows.push([R.yearLength, t(V.days, { n: days >= 100 ? fmt.int(days) : fmt.smart(days) })]);
  }
  // A craft beyond Earth: how long it has been out there (data/sample.js `launched`, a UTC day),
  // and what is bolted to it (data/attached.js carries the day over). An Earth orbiter's launch
  // year is the time facts' own line, from its designator.
  if (!isEarthFrame(m.frame)) {
    const launchMs = pickTime(md, 'launchDate', 'launchMs');
    const days = launchMs !== null && Number.isFinite(m.tMs) ? Math.floor((m.tMs - launchMs) / 86400e3) : null;
    if (days !== null && days >= 0) rows.push([R.launched, t(V.launchedAgo, { n: fmt.int(days), date: timeText.utcDate(launchMs) })]);
  }

  if (passInfo.state === PASS_OK) {
    const p = passInfo.pass;
    const fists = fistsWords((p.visible === true && (p.sunlitAtPeak === false || p.observerDarkAtPeak === false) && Number.isFinite(p.visiblePeakEl) ? p.visiblePeakEl : p.peakEl) * DEG); // the highest VISIBLE point when the top is in Earth's shadow
    rows.push([
      R.nextPass,
      timeText.dayAndTime(p.startMs) + (fists ? COPY.punctuation.comma + fists : ''),
    ]);
  } else if (passInfo.state === PASS_NO_OBSERVER) {
    rows.push([R.nextPass, COPY.sky.noObserver]);
  } else if (passInfo.state === PASS_NONE) {
    rows.push([R.nextPass, COPY.sky.noPass]);
  } else if (passInfo.state === PASS_ERROR) {
    rows.push([R.nextPass, COPY.sky.couldNotLook]);
  }
  return rows;
}

// --- what is under it (spec 0048 req 2) --------------------------------------------------------------
//
// sky/overplace.js and its 63 KB raster are loaded on the first card for something the propagator
// flies round the Earth, never at boot (a dynamic import: the module is not in the boot graph either).
// Until then the "Passing over" row's latitude and longitude, which are true without it, stand alone.
export let placesMod = null;
export let placesAsked = null;

/**
 * Load the places once. Exported for the test, which hands in a file reader and node's inflate;
 * the page calls it with nothing.
 */
export function ensurePlaces(opts) {
  if (!placesAsked) {
    placesAsked = import('../sky/overplace.js')
      .then((mod) => { placesMod = mod; return mod.loadPlaces(opts); })
      .catch(() => { placesAsked = null; return null; });
  }
  return placesAsked;
}

/** "Kazakhstan", "the South Pacific Ocean", "the border of France and Spain", "land". */
export function belowWords(place) {
  const V = COPY.card.values;
  if (!place) return null;
  const named = (i) => (place.the && place.the[i] ? COPY.card.articles[1] + ' ' : '') + place.names[i];
  if (place.kind === 'border' && place.names.length === 2) return t(V.belowBorder, { a: named(0), b: named(1) });
  if ((place.kind === 'country' || place.kind === 'sea' || place.kind === 'ocean') && place.names[0]) return named(0);
  if (place.kind === 'land') return V.belowLand;
  return V.belowWater;
}

/** The "from you" row's label: yours, or the guessed place's by name (spec 0047 req 3). */
export function rangeLabel(m) {
  return m.observerGuess && m.observerName ? t(COPY.card.rows.fromGuess, { place: m.observerName }) : COPY.card.rows.fromYou;
}

// ---------------------------------------------------------------------------------------
// The tracked object's tag (spec 0047 req 3, 4): the card's words, shorter, on the object itself.
// ---------------------------------------------------------------------------------------

/** At most this many readouts on the tag's second line. */
export const TAG_READOUTS = 3;
/** The tag's honesty line is cut to this many characters, at a word. */
export const TAG_HONESTY_MAX = 64;

/**
 * The honesty line's first clause, the card's own words cut short: up to the first dash, semicolon
 * or sentence end, then at a word inside TAG_HONESTY_MAX with an ellipsis. Always a prefix of
 * honestyLine() once the ellipsis is taken off, which tests/test_cards_copy.mjs holds for every
 * class; "position propagated from elements 3 hours old" is the ISS's, whole.
 */
export function shortHonesty(record, m) {
  const full = honestyLine(record, m || {});
  let cut = full.length;
  for (const mark of [COPY.punctuation.dash, '; ', COPY.punctuation.sentenceJoin]) {
    const i = full.indexOf(mark);
    if (i > 0 && i < cut) cut = i;
  }
  let out = full.slice(0, cut).trimEnd();
  if (out.length > TAG_HONESTY_MAX) {
    const space = out.lastIndexOf(' ', TAG_HONESTY_MAX - 1);
    out = out.slice(0, space > 0 ? space : TAG_HONESTY_MAX - 1).trimEnd() + COPY.punctuation.ellipsis;
  }
  return out;
}

/**
 * "27 580 km/h" -> {num: '27 580', unit: 'km/h'}: the card's value, split where the number ends so
 * the tag can set the digits in fixed columns and the unit dim. The groups inside a number are
 * narrow no-break spaces (copy/en.js), so the first ordinary space is where the unit starts; the
 * decimal sign is the language's, a point or a comma ("5,32 AE"). A value that does not start with
 * a number ("could not work this out") is not a readout.
 */
export function splitReadout(value) {
  const m = /^([−-]?[\d\u202F]+(?:[.,]\d+)?) (.+)$/.exec(String(value || ''));
  return m ? { num: m[1], unit: m[2] } : null;
}

/**
 * What the tracked object's tag says, as strings and no DOM: the name, the class, up to three
 * readouts and the short honesty line. Every number is a "right now" row the card prints, value for
 * value (rightNowRows, with the pass left out: predicting a day of passes four times a second is the
 * card's job on open, not the tag's), so the tag and the card cannot disagree. `m` is measure()'s,
 * passed in by a caller that already has one.
 *
 * @returns {{name, klass, readouts: {key, num, unit, suffix}[], honesty, tMs}}
 */
/** "from Sun", "from Earth": the card's caption for that number without its unit (COPY.card.hero.captions). */
function fromWords(key) {
  const caption = COPY.card.hero && COPY.card.hero.captions ? COPY.card.hero.captions[key] : '';
  return caption ? t(caption, { u: '' }).replace(/\s+/g, ' ').trim() : '';
}

export function tagLines(record, ctx, m) {
  const mm = m || measure(record, ctx);
  const R = COPY.card.rows;
  const keys = new Map([
    [R.altitude, 'altitude'], [R.speed, 'speed'], [rangeLabel(mm), 'range'],
    [R.distanceFromEarth, 'earth'], [R.distanceFromSun, 'sun'], [R.distanceRange, 'sun'],
  ]);
  const readouts = [];
  for (const [label, value] of rightNowRows(record, mm, { state: PASS_NOT_APPLICABLE, pass: null })) {
    const key = keys.get(label);
    if (!key || readouts.length >= TAG_READOUTS) continue;
    const split = splitReadout(value);
    if (!split) continue;
    const suffix = key === 'range'
      ? (mm.observerGuess && mm.observerName ? t(COPY.hud.fromPlace, { place: mm.observerName }) : COPY.hud.fromYou)
      // A deep-sky object's distance says what is drawn for it (spec 0075 task 6): "· photograph".
      // Since internal spec 0076 W1-c it follows the shares (spec 0075 task 40): "· photograph" on our
      // line, where the photograph is what draws, "· reconstructed" once turned off it (drawnNow).
      : key === 'sun' && klassOf(record) === 'dso' ? COPY.deepFacts.drawnTag[drawnNow(record, ctx)] || ''
        // A distance says what it is from (internal #446): a planet's tag read "5.32 AU · 5.26 AU · 45 970 km/h", two
        // bare distances. The words are the card's own, under the same numbers (COPY.card.hero.captions).
        : key === 'sun' && label !== R.distanceRange ? fromWords('distanceFromSun')
          : key === 'earth' ? fromWords('distanceFromEarth')
            : '';
    readouts.push({ key, num: split.num, unit: split.unit, suffix });
  }
  return { name: displayName(record), klass: klassOf(record), readouts, honesty: shortHonesty(record, mm), tMs: mm.tMs };
}

// ---------------------------------------------------------------------------------------
// WHAT DRAWS NOW, AND THE LEGEND'S ROW (internal spec 0076 W1-c)
// ---------------------------------------------------------------------------------------

const DRAWN_RANK = new Map(DRAWN_CLASSES.map((c, i) => [c, i]));

/**
 * Which of a deep-sky record's drawn classes is drawing most, from the shares the scene reports
 * (spec 0075 task 40): `photo` is how strongly its photograph is drawn at its place (scene/nebulae.js
 * drawn(), 0..1), `hero` its hero's level share (scene/deep/deepsky.js heroShares(), 0..1). The hero
 * gives way to the photograph on our line of sight (scene/deep/helix.js sharesFor: gas = level x
 * (1 - photo)); the record's own glow or mark takes what both leave. `heroClasses` are the hero's
 * (`meta.heroDrawn`). The largest share wins; on a tie, the more three-dimensional class. Pure.
 */
export function drawnByShares(classes, heroClasses, photo = 0, hero = 0) {
  const list = Array.isArray(classes) && classes.length ? classes : ['illustration'];
  const own = new Set(Array.isArray(heroClasses) ? heroClasses : []);
  const p = list.includes('photograph') ? Math.min(1, Math.max(0, Number(photo) || 0)) : 0;
  const h = own.size ? Math.min(1, Math.max(0, Number(hero) || 0)) : 0;
  const heroTop = list.find((c) => own.has(c) && c !== 'photograph') || null;
  const restTop = list.find((c) => !own.has(c) && c !== 'photograph') || 'illustration';
  const shares = [];
  if (p > 0) shares.push(['photograph', p]);
  if (heroTop) shares.push([heroTop, h * (1 - p)]);
  shares.push([restTop, (1 - p) * (1 - (heroTop ? h : 0))]);
  shares.sort((a, b) => (b[1] - a[1]) || ((DRAWN_RANK.get(a[0]) ?? 9) - (DRAWN_RANK.get(b[0]) ?? 9)));
  return shares[0][0];
}

/**
 * What draws now for a deep-sky record, by the shares, where the scene can say them (`ctx.nebulae`,
 * `ctx.deep`); elsewhere (the light embed, a test) the most three-dimensional class, as before. A
 * child drawn by its parent's hero (the Tarantula by the LMC's) takes its parent's share.
 */
export function drawnNow(record, ctx) {
  const classes = drawnOf(record);
  const pics = ctx && ctx.nebulae && typeof ctx.nebulae.drawn === 'function' ? ctx.nebulae : null;
  const deep = ctx && ctx.deep && typeof ctx.deep.heroShares === 'function' ? ctx.deep : null;
  if (!record || (!pics && !deep)) return primaryDrawn(classes);
  let photo = 0;
  let hero = 0;
  try { photo = pics ? Number(pics.drawn(record.id)) || 0 : 0; } catch { photo = 0; }
  try {
    const shares = deep ? deep.heroShares() : null;
    if (shares) hero = shares.get(record.id) ?? shares.get(parentIdOf(record)) ?? 0;
  } catch { hero = 0; }
  // 0078 r14-neb-b: no record is drawn as a photograph any more (scripts/build-dso.py); the card's slider draws one
  // anyway when it is moved, and the tag says so while it is.
  const list = photo > 0 && !classes.includes('photograph') ? ['photograph', ...classes] : classes;
  return drawnByShares(list, meta(record).heroDrawn, photo, hero);
}

/** How a record's position is known, as the honesty line's first half says it: measured, inferred, illustrative, sample, unplaced or unknown. */
export function positionKey(record, m) {
  if (pick(meta(record), 'unplaceable')) return 'unplaced';
  // No dot for this date (elementsOutWords): the badge must not call a position that is not shown "Measured".
  if (elementsOutWords(record, m)) return 'unplaced';
  const cls = (m && m.cls) || (record && record.cls) || '';
  return ['measured', 'inferred', 'illustrative', 'sample'].includes(cls) ? cls : 'unknown';
}

/**
 * A star's spectral type as the code a reader can use and what it says in words (internal #299):
 * "A0Vvar" is the code "A0V", "a white mid-life star"; the catalogue's suffixes (var, m, e) are
 * dropped. The letter is the colour (hot blue to cool red), the numeral the size (V a dwarf like the
 * Sun, III a giant, I a supergiant). Brown dwarfs (L, T, Y) and white dwarfs (D) are named as such.
 * A type this cannot read comes back as it was written, with no words. Pure.
 */
export function starClassParts(raw) {
  const S = COPY.card.hero.starClass;
  const s = String(raw == null ? '' : raw).trim();
  if (!S || !s) return { code: s, words: '' };
  const wd = /^D[A-Z]?\d?/.exec(s);
  if (wd) return { code: wd[0], words: S.whiteDwarf };
  const m = /^([OBAFGKMLTY])\s*(\d(?:\.\d)?)?(?:\s*[-/]\s*\d(?:\.\d)?)?\s*(Ia\+|Iab|Ia|Ib|III|II|IV|VI|V|I)?/.exec(s);
  if (!m) return { code: s, words: '' };
  const code = m[0].replace(/\s+/g, '');
  if ('LTY'.includes(m[1])) return { code, words: S.brownDwarf };
  const lum = m[3] ? (/^I[ab+]*$/.test(m[3]) || m[3] === 'Ia+' ? 'I' : m[3]) : 'none';
  return { code, words: t(S.line, { temp: S.temp[m[1]], size: S.size[lum] || S.size.none }) };
}

/** The row's value: the code, then the words. */
export function starClassLine(raw) {
  const p = starClassParts(raw);
  return p.words ? `${p.code}${COPY.punctuation.separator}${p.words}` : p.code;
}

const STAND_IN_KLASSES = ['satellite', 'station', 'debris', 'rocket', 'probe', 'telescope'];
/**
 * Is the card's PICTURE a stand-in whatever its place is (internal #298, T2/D9)? An exoplanet's surface is
 * an artist's impression; a satellite drawn from a generic shape is a kind of thing, not this one. The
 * place can be measured all the same, so the badge says both and never one verdict for the card.
 */
export function pictureIsIllustrative(record) {
  const k = klassOf(record);
  if (k === 'exoplanet') return true;
  let entry = null;
  try { entry = realModelFor(record); } catch { entry = null; }
  if (entry) return !!entry.generic;
  return STAND_IN_KLASSES.includes(k);
}

/** The disclosure's hint: the deep sky's own drawn word, else "Place: ..." and, for a stand-in picture, "Picture: Illustrative". */
export function truthHint(record, ctx, m) {
  const T = COPY.truth;
  const key = truthKey(record, ctx, m);
  // A position of the measured class says where it comes from, in the tag's words (basisOf): "Place: Published coordinates"
  // under a tag reading "At its published coordinates", never "Place: Measured" (public #1720's follow-up).
  const word = klassOf(record) === 'dso' ? T.hints[key] : T.hints[placeHintKey(record, m)] || T.hints[key];
  if (klassOf(record) === 'dso' || !word || !T.placeWord) return word || null;
  const place = t(T.placeWord, { word });
  return pictureIsIllustrative(record) ? [place, t(T.pictureWord, { word: T.hints.illustrative })].join(COPY.punctuation.separator) : place;
}

/** The legend's key for a card: what draws now (deep sky), else how its position is known. */
export function truthKey(record, ctx, m) {
  return klassOf(record) === 'dso' ? drawnNow(record, ctx) : positionKey(record, m);
}

/**
 * The card's row "How we know" (ui/cards.js adds it last among the rows that open in place, straight
 * above the honesty line): its label, its one-word hint, and an empty panel that `fill()` hands to
 * ui/truthlegend.js, fetched the first time the row opens. Not at boot, and not in the light embed.
 * Each opening fills it again, and the hint with it: what draws changes as the camera turns (the shares).
 */
export function truthRow(record, ctx, m) {
  const T = COPY.truth;
  const panel = document.createElement('div');
  panel.className = 'sr-disc__body';
  const wait = document.createElement('p');
  wait.className = 'sr-card__note';
  wait.textContent = T.loading;
  panel.appendChild(wait);
  const fill = () => import('./truthlegend.js')
    .then((mod) => {
      const head = panel.parentNode && panel.parentNode.querySelector ? panel.parentNode.querySelector('.sr-disc__hint') : null;
      const hint = truthHint(record, ctx, m);
      if (head && hint && head.textContent !== hint) head.textContent = hint;
      return mod.fillLegend(panel, record, ctx, m);
    })
    .catch(() => { if (!panel.querySelector || !panel.querySelector('.sr-rows')) wait.textContent = T.failed; });
  return { label: T.label, hint: truthHint(record, ctx, m), panel, fill };
}

// ---------------------------------------------------------------------------------------
// Block 4a0: the next 90 minutes in time (spec 0048 task 1)
// ---------------------------------------------------------------------------------------

export function ageParts(ageMs) {
  const minutes = ageMs / 60000;
  if (minutes < 90) {
    const n = Math.max(0, Math.round(minutes));
    return { n: fmt.int(n), unit: fmt.plural(n, COPY.cls.minuteWord, COPY.cls.minutesWord) };
  }
  const hours = minutes / 60;
  if (hours < 48) {
    const n = Math.round(hours);
    return { n: fmt.int(n), unit: fmt.plural(n, COPY.cls.hourWord, COPY.cls.hoursWord) };
  }
  const days = Math.round(hours / 24);
  if (days < 730) {
    return { n: fmt.int(days), unit: fmt.plural(days, COPY.cls.dayWord, COPY.cls.daysWord) };
  }
  // Past two years, days stop being a quantity a reader can feel. The Roadster's evidence is
  // 3 094 days old, which is a number; it is 8 years old, which is a sentence.
  const years = Math.round(days / 365.25);
  return { n: fmt.int(years), unit: fmt.plural(years, COPY.cls.yearWord, COPY.cls.yearsWord) };
}

/**
 * WHERE A POSITION OF THE `measured` CLASS COMES FROM (public #1720). The class stays as it is for the confidence filter;
 * the words say how the place was found, since none of these is a live measurement:
 *   elements     an SGP4 element set (a fit to tracking): the same "propagated from elements N old" line at any age
 *   theory       the planets, the Moon, Jupiter's four moons, a companion star: calculated from their orbits
 *   computed     the Sun, which has no orbit of its own here: calculated
 *   fitted       the moons placed from elements fitted to JPL Horizons (propagate/moons.js)
 *   horizons     a craft at one of its JPL Horizons samples
 *   landing      a lander at its published landing site
 *   coordinates  a pad, a dish, an observatory, a rover where it is now or stopped (data/sample.js siteRecord)
 * A storm or an event (wildfire, iceberg) is fixed but no site: it keeps the measured line, since its centre was observed.
 *   catalogue    a star, a galaxy: its catalogued position
 * A record may name its own (`meta.basis`). Null for a record this cannot say of: the plain measured line.
 */
export const POSITION_BASES = ['elements', 'theory', 'computed', 'fitted', 'horizons', 'landing', 'coordinates', 'catalogue'];
/** Each basis's line in COPY.cls (copy/en.facts.js and the ten languages); `elements` uses the element set's own lines. */
/** A record's own tag line (`clsLine`) in the row's short words: the row says what the tag says. */
export const CLSLINE_HINT = { approxPlace: 'placeCoordinates', noPlace: 'unplaced', shower: 'placeDirection' };

/**
 * The key of COPY.truth.hints that says how a record's place is known, for the card's "How we know" row and its legend
 * (ui/truthlegend.js), in the tag's own terms (classLine): a record's own line, else the basis of a measured-class
 * position, else its class. One function for both, so the row, the legend and the tag cannot disagree.
 */
export function placeHintKey(record, m) {
  const key = positionKey(record, m);
  if (key !== 'measured') return key;
  const own = pick(meta(record), 'clsLine');
  if (own) return CLSLINE_HINT[own] || key;
  const basis = measuredBasis(record);
  return basis ? PLACE_HINT[basis] : key;
}

/** Each basis's short word in the card's "How we know" row (COPY.truth.hints), the tag's line in brief. */
export const PLACE_HINT = Object.fromEntries(POSITION_BASES.map((b) => [b, `place${b[0].toUpperCase()}${b.slice(1)}`])); // elements -> placeElements, ...
export const BASIS_KEY = { theory: 'basisTheory', computed: 'basisComputed', fitted: 'basisFitted', horizons: 'basisHorizons', landing: 'basisLanding', coordinates: 'basisCoordinates', catalogue: 'basisCatalogue' };
export function basisOf(record) {
  if (!record) return null;
  const own = pick(meta(record), 'basis');
  if (own && POSITION_BASES.includes(own)) return own;
  switch (record.propagator) {
    case 'sgp4': return 'elements';
    case 'body': {
      const world = record.world || pick(meta(record), 'worldId');
      if (world === 'sun') return 'computed';
      return hasFittedElements(world) ? 'fitted' : 'theory';
    }
    case 'sampled': return 'horizons';
    case 'static': return 'catalogue';
    case 'fixed': {
      if (record.klass !== 'site') return null;
      const kind = pick(meta(record), 'siteKind');
      return kind === 'surface' || kind === 'landing-site' ? 'landing' : 'coordinates';
    }
    default: return null;
  }
}

/**
 * The basis the tag and the card's "How we know" row both speak from, for a record of the measured class: null where the
 * tag keeps another line (a record's own `clsLine`, an element-set source with no elements), so the two cannot disagree.
 */
export function measuredBasis(record) {
  if (pick(meta(record), 'clsLine')) return null;
  const basis = basisOf(record);
  if (basis === 'elements' && !(record && (record.elements || record.satrec || record.omm))) return null;
  return basis;
}

/** "position propagated from elements 3 hours old", or worked back, or of unknown age: an element set's own line. */
function elementsLine(record, m) {
  const epoch = record ? record.epoch : null;
  if (!Number.isFinite(epoch) || !Number.isFinite(m.tMs)) return COPY.cls.inferredUnknownAge;
  // The age is from the SHOWN instant, in either direction: a position worked back 29 days from the set was
  // labelled "elements 0 minutes old" while this was clamped at zero (review of 16 Nov 2026).
  return m.tMs < epoch ? t(COPY.cls.inferredBefore, ageParts(epoch - m.tMs)) : t(COPY.cls.inferred, ageParts(m.tMs - epoch));
}

export function classLine(record, m) {
  // Before the class, the absence. A record with no propagator has no position to have a class
  // ABOUT, and "position propagated from elements of unknown age" would be a sentence about
  // elements that do not exist.
  if (pick(meta(record), 'unplaceable')) return COPY.cls.unplaced;
  // A satellite on a date its elements cannot answer for: there is no position to have a class about.
  if (elementsOutWords(record, m)) return COPY.cls.noPositionForDate;
  // 0079 a6: a record of the small lists names the line that is true of it (a shower is a direction; a small body's landing has no place drawn)
  const own = pick(meta(record), 'clsLine');
  if (own && Object.prototype.hasOwnProperty.call(COPY.cls, own)) return t(COPY.cls[own], { n: pick(meta(record), 'approxDeg') });
  const cls = m.cls || (record && record.cls) || '';
  // 0079 a3: a moon whose place is illustrative has an orbit that is real, and says whose; the debris sentence names a catalogue it does not come from.
  if (klassOf(record) === 'moon' && cls === 'illustrative' && COPY.moonCard) return COPY.moonCard.clsIllustrative; // 0079 a3
  switch (cls) {
    case 'measured': {
      const basis = measuredBasis(record);
      if (basis === 'elements') return elementsLine(record, m);
      const key = basis ? COPY.cls[BASIS_KEY[basis]] : null;
      return key || COPY.cls.measured;
    }
    case 'inferred': {
      // A craft drawn from its path file was not propagated from the row's elements, whatever the
      // row has: "from elements 22 years old" was printed under Webb in 2022 (seen 2026-10-06).
      // The mission box under the card says where the position is from and how good it is.
      if (m.eph) return COPY.cls.inferredNoElements;
      // "Elements" is a claim about HOW the position was worked out, and a fixed record has none.
      // GP records carry `satrec` (an SGP4 element set), not `elements`; both are elements in
      // the sense this sentence means. MEASURED 2026-09-08: every satellite card said
      // "worked out rather than measured" with no age, the ISS included, on 19-hour-old data.
      if (!record || !(record.elements || record.satrec || record.omm)) return COPY.cls.inferredNoElements; // `omm`: an element set read from tiles (data/tracked.js)
      return elementsLine(record, m);
    }
    case 'illustrative':
      // The whole tracked population of debris (data/satcat.js): the orbit is the catalogue's, the
      // place on it is not known to us. "The real track is not public" would be wrong of these.
      return pick(meta(record), 'placeIllustrative') ? COPY.cls.placeIllustrative : COPY.cls.illustrative;
    case 'sample': {
      const why = pick(meta(record), 'why');
      return COPY.cls.sample + (why ? COPY.punctuation.dash + String(why) : '');
    }
    default:
      return COPY.cls.unknown;
  }
}

/**
 * Block 7a: the second half of the honesty line, when there is one.
 *
 * Three cases, and each replaces a sentence the class line alone would get wrong:
 *
 *  * A SURFACE OBJECT NEAR A SURVEYED POINT. Two numbers for two things. `classLine` can only
 *    say "inferred"; this says which part is measured to 0.4 m and which part is not, and when
 *    the object's own precision does not exist it says THAT rather than inventing a metre figure.
 *  * AN ORBIT NOBODY HAS LOOKED AT. `classLine` prints the age of `record.epoch`, which the
 *    emitter sets to the last observation and not to the osculating epoch. This adds the date
 *    and JPL's own caveat, so the card says why the number may be worse than it looks.
 *  * A RECORD WITH NO POSITION. Says why, and what it would take to find out.
 *
 * Returns null when the record has nothing extra to admit, which is most of them. Exported for the
 * test (tests/test_deep_space.mjs reads the craft round other worlds through it).
 */
/** Inside this of the Earth a two-body orbit round the Sun is not to be trusted: 0.05 au, the distance that makes an asteroid "potentially hazardous". */
export const NEAR_EARTH_KM = 0.05 * 149597870.7;

/** Whether this is an asteroid or comet drawn from its ellipse round the Sun while that close to the Earth. Exported for the test. */
export function nearEarthOnEllipse(record, m) {
  if (!record || !m || record.propagator !== 'kepler' || record.frame !== 'sun-inertial') return false;
  const k = klassOf(record);
  if (k !== 'asteroid' && k !== 'comet') return false;
  if (!Number.isFinite(m.distEarthKm) || m.distEarthKm > NEAR_EARTH_KM) return false;
  // Drawn from its own file right now? Then the Earth's pull is in the path.
  const own = EPHEMERIS_OF.get(record.id);
  if (own && Number.isFinite(m.tMs)) { try { if (own(m.tMs)) return false; } catch { /* the ellipse it is */ } }
  return true;
}

export function honestyClause(record, m) {
  const md = meta(record);
  const C = COPY.cls;

  // A deep-sky object: its place is measured (the class line), and what is DRAWN for it is said here,
  // the most three-dimensional thing first (spec 0075 task 6, data/deepsky.js drawnOf).
  if (klassOf(record) === 'dso' || (klassOf(record) === 'exotic' && Array.isArray(md.heroDrawn))) {
    const F = COPY.deepFacts;
    // A record with its own words (the Milky Way, internal #918): what is drawn, then what of it is
    // measured and what inferred (internal spec 0076 W1-c).
    const mine = F.records && record && Object.prototype.hasOwnProperty.call(F.records, record.id) ? F.records[record.id] : null;
    if (mine) return `${t(F.drawnLine, { drawn: mine.drawn })} ${mine.split}`;
    const words = drawnOf(record).slice(0, 2).map((c) => F.drawnWords[c]).filter(Boolean);
    // A shipped hero names its own source: `card[heroId]` in its stage's words block (copy/en.later.js).
    // 0077 W2-e: begin
    // (public #1187) The hero's own block first (md.heroCopy, which the coordinator stamps from the hero's `card`), so a
    // new hero's source sentence shows without a line here; and a record a hero draws as its child (the Tarantula, M43)
    // by its own id, `card[recordId]`; the blocks below as well, so a hero's sentence shows before it first draws (its
    // id is stamped at once). r13Deep holds the sentences of release 1.3.0 for records another block lacks.
    const blocks = [md.heroCopy, 'deepHelix', 'deepLmc', 'deepGalaxy', 'deepOrion', 'deepRing', 'r12Dust', 'deepCarina', 'deepSmc', 'r13Deep', 'deepNebulae', 'deepHomunculus', 'deepCasA', 'deepSn1987a', 'deepVela', 'deepCatsEye', 'deepV838', 'deepButterfly', 'deepSaturnNebula', 'deepEskimo', 'deepThorsHelmet', 'deepPhotoA', 'deepPhotoGalaxies']; // 0078 r14-neb-a: deepNebulae; 2026-11-16: the two objects drawn from published 3D data; 2026-11-30: morpho-kinematic PN and WR bubbles
    const own = (md.heroId || md.heroCopy) && Array.isArray(md.heroDrawn) ? blocks.map((b) => b && COPY[b] && COPY[b].card && ((md.heroId && COPY[b].card[md.heroId]) || COPY[b].card[record.id])).find(Boolean) : null;
    // 0077 W2-e: end
    return words.length ? t(F.drawnLine, { drawn: words.join(F.drawnJoin) }) + (own ? ` ${own}` : '') : null;
  }

  // An event from EONET is one point and one date; say both, when it was read, and the publisher's caveat.
  if (klassOf(record) === 'earthevent') {
    const reported = pickNumber(md, 'reportedMs');
    const read = pickNumber(md, 'readMs');
    return reported !== null && read !== null
      ? t(COPY.earthEvent.honesty, { date: timeText.utcLong(reported), read: timeText.utcLong(read) })
      : null;
  }

  // A storm's centre is measured at one advisory; say which, and how long before the moment shown.
  if (klassOf(record) === 'storm') {
    const adv = pickNumber(md, 'advisoryMs');
    const tMs = m && Number.isFinite(m.tMs) ? m.tMs : null;
    return adv !== null && tMs !== null
      ? stormAdvisoryText(adv, tMs, C.stormAdvisory, C.stormAdvisoryDated)
      : null;
  }

  if (pick(md, 'unplaceable')) {
    const why = pick(md, 'whyUnknown');
    const would = pick(md, 'wouldNeed');
    const parts = [];
    if (why) parts.push(t(COPY.unplaced.why, { whyUnknown: String(why) }));
    if (would) parts.push(t(COPY.card.wouldNeed, { wouldNeed: String(would) }));
    return parts.length ? parts.join(' ') : null;
  }

  // A rock on a two-body orbit, close to the Earth (internal #298, TheSkyLive's own caveat): the
  // ellipse leaves out the Earth's pull, which is what bends a close pass. Not said of a record
  // drawn from its own path file at this moment (Apophis in 2029), where the pull is in the path.
  if (nearEarthOnEllipse(record, m)) return C.nearEarthApprox;

  // Not yet in the public catalogue (spec 0026 req 15): the elements are the operator's own, so
  // the position is inferred whatever their age, and the card says where the number will come from.
  if (pick(md, 'provisional') === true) return C.provisional;

  // Bolted to something else. The class line above printed the CARRIER's class, because the
  // carrier's propagator and elements are what produced the number; this says whose position it
  // was. It comes before the precision cases because an attached row has neither an anchor nor
  // an observation arc of its own -- it has a spacecraft.
  const carrier = pick(md, 'attachedToName');
  if (carrier) return t(C.aboard, { carrier: String(carrier) });

  const objectM = pick(md, 'objectPrecisionM');
  const how = pick(md, 'objectHow');
  const howWords = how && Object.prototype.hasOwnProperty.call(C.how, how) ? C.how[how] : null;
  const anchorName = pick(md, 'anchorName');
  const anchorM = pickNumber(md, 'anchorUncertaintyM');
  if (anchorName && anchorM !== null) {
    // `unknown` is the registry's reserved literal and the only non-numeric value it allows here.
    if (typeof objectM === 'number') {
      return t(C.precisionSplit, {
        anchorName: String(anchorName),
        anchorM: fmt.metres(anchorM),
        how: howWords || '',
        objectM: fmt.metres(objectM),
      });
    }
    // Located, but with no published precision: say who looked and stop. `unsurveyed` means
    // nobody looked at all and keeps the older sentence, which is the stronger admission.
    if (howWords && how !== 'unsurveyed') {
      return t(C.precisionSplitHowOnly, {
        anchorName: String(anchorName),
        anchorM: fmt.metres(anchorM),
        how: howWords,
      });
    }
    return t(C.precisionSplitUnknown, {
      anchorName: String(anchorName),
      anchorM: fmt.metres(anchorM),
    });
  }
  if (typeof objectM === 'number' && howWords) {
    return t(C.precisionOwn, { objectM: fmt.metres(objectM), how: howWords });
  }

  const arcEnd = pick(md, 'arcEnd');
  const caveat = pick(md, 'orbitCaveat');
  if (arcEnd && caveat) {
    return t(C.inferredArc, {
      date: timeText.longDate(Date.parse(String(arcEnd))),
      caveat: String(caveat),
    });
  }
  // A craft round another world, drawn from JPL's states relative to it (data/parsers.js). The
  // class line alone says "worked out rather than measured"; this says what IS known -- how high,
  // how often -- and how closely the dot follows JPL between states. The row wrote it beside the
  // measurement (data/sample.js PLANET_ORBITERS).
  const orbitKnown = pick(md, 'orbitKnown');
  if (orbitKnown) return String(orbitKnown);
  // b200-f10-stars3d: begin -- an AT-HYG star's distance and how good it is, modelled (scene/stars3dtiles.js, forge #140)
  const distNote = pick(md, 'distNote');
  if (distNote) return String(distNote);
  // b200-f10-stars3d: end
  return null;
}

/**
 * Block 7's line and block 8's line, as the card prints them. Exported because other things print
 * them too: the HUD's tag starts with the honesty line, and the object pages
 * (scripts/object_pages.mjs) carry the source line, and neither may drift from the card. One
 * function, several printers.
 */
export function honestyLine(record, m) {
  const honesty = honestyClause(record, m);
  return classLine(record, m) + (honesty ? COPY.punctuation.dash + honesty : '');
}

/** Has sky/overplace.js landed? ui/cards.js asks for it on the first card that could use it. */
export function placesReady() {
  return !!placesMod;
}
