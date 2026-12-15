// data/parsers.js — upstream payloads in, Records out.
//
// CONTRACT (tests/test_contract.mjs):
//   export function parseCelestrakGP(json, opts): Record[]
//   export function parseLaunches(json): {launches: Record[], pads: Record[], events: EventRow[]}
//   export function parseComets(sbdbData): Record[]
//   export function parseDsn(xmlText): DsnLink[]
//   export function parseSpaceWeather(json): {kp, forecast}
//
// Units: kilometres, seconds, radians. Degrees survive only inside `meta`, where the card reads
// them, and every such field is named `...Deg` so nobody feeds one to a trig function.
//
// Every parser fails soft. A shape it does not recognise yields an empty result, never a throw:
// half of these feeds are unofficial and can change without notice, and an exception here would
// take the whole page down with it.

import * as satellite from '../../vendor/satellite.esm.js';
import { rocketRowFor } from './rocketmatch.js';
import { catalogNumber, isCatalogued } from './catnum.js';

const DEG = Math.PI / 180;
const AU_KM = 149597870.7;
const MU_EARTH = 398600.4418; // km^3/s^2
const MU_SUN = 1.32712440018e11; // km^3/s^2
const R_EARTH = 6378.137; // km, equatorial
const DAY_MS = 86400000;

/**
 * Station modules. MEASURED against the live `stations` group on 2026-09-06, which returns them
 * as separate objects: ISS (ZARYA) 25544, ISS (NAUKA) 49044, POISK 36086, CSS (TIANHE) 48274,
 * CSS (WENTIAN) 53239, CSS (MENGTIAN) 54216. The naming convention `ISS (…)` / `CSS (…)` is what
 * CelesTrak uses for every module of the two stations, so the prefix rule catches new ones too.
 */
const STATION_IDS = new Set([25544, 49044, 36086, 48274, 53239, 54216]);
const RX_STATION_NAME = /^(ISS|CSS)\s*\(/;

// =================================================================================================
// CelesTrak GP (OMM JSON)
// =================================================================================================

/**
 * @param {Array|string} json  the OMM JSON array, or the raw text of one
 * @param {Object} [opts]
 * @param {string} [opts.layer='active']
 * @param {string} [opts.source='celestrak-active']
 * @param {string} [opts.klass]        force a visual class instead of deriving it from the name
 * @param {number} [opts.freshDays=7]  epoch younger than this is `measured`, older is `inferred`
 * @param {number} [opts.limit]        stop after this many usable records
 * @returns {Array<Object>} Records with propagator 'sgp4', frame 'earth-inertial'
 */
export function parseCelestrakGP(json, opts = {}) {
  const rows = asArray(json);
  if (!rows) return [];

  const layer = opts.layer || 'active';
  const source = opts.source || 'celestrak-active';
  const freshMs = (opts.freshDays == null ? 7 : opts.freshDays) * DAY_MS;
  const limit = opts.limit == null ? Infinity : opts.limit;

  const out = [];
  const seen = new Set();

  for (const row of rows) {
    if (out.length >= limit) break;
    if (!row || typeof row !== 'object') continue;

    const epoch = parseUtc(row.EPOCH);
    if (epoch == null) continue;

    let satrec = null;
    try {
      satrec = satellite.json2satrec(row);
    } catch {
      satrec = null;
    }
    // satellite.js reports an unusable element set on the satrec itself rather than throwing.
    if (!satrec || satrec.error) continue;

    const norad = catalogNumber(row.NORAD_CAT_ID);
    const intl = typeof row.OBJECT_ID === 'string' ? row.OBJECT_ID.trim() : '';
    const name = (row.OBJECT_NAME || intl || String(norad)).trim();

    // A stand-in number (an analyst object, a launch nominal: data/catnum.js has the ranges and
    // their sources) is not the object's own, so its international designator identifies it.
    // Numbers of 100 000 and up are REAL since the five-digit catalogue ran out on 2026-07-11.
    const numbered = isCatalogued(norad);
    const id = numbered ? `sat-${norad}` : intl ? `int-${intl}` : `${source}-${out.length}`;
    // PROVISIONAL (spec 0026 req 15): an object the public catalogue has not numbered yet, known only
    // from the operator's own elements. Drawn dimmer, classed `inferred` whatever its epoch age, and
    // the card says so -- orbitalradar draws these identical to catalogued satellites, which is the
    // flaw the study named.
    const provisional = !numbered;
    if (seen.has(id)) continue;
    seen.add(id);

    const meanMotion = Number(row.MEAN_MOTION); // revolutions per day
    const ecc = Number(row.ECCENTRICITY);
    const inclDeg = Number(row.INCLINATION);
    const shape = orbitShape(meanMotion, ecc);
    const ageMs = epoch == null ? null : null; // filled by the caller against the app clock

    out.push({
      id,
      name,
      layer,
      klass: opts.klass || classify(name, norad),
      propagator: 'sgp4',
      frame: 'earth-inertial',
      // The class the DATA deserves. The renderer downgrades further as the app clock runs on:
      // spec 0008's ladder is fresh < 7 d, old < 30 d, stale beyond.
      cls: provisional ? 'inferred' : Number.isFinite(epoch) && epoch > 0 ? classForEpoch(epoch, freshMs) : 'inferred',
      epoch,
      source,
      satrec,
      meta: {
        noradId: numbered ? norad : null,
        catalogueNumber: norad,
        provisional,
        intlDesignator: intl || null,
        objectName: name,
        launchYear: launchYearOf(intl),
        launchPiece: launchPieceOf(intl),
        launchNumber: launchNumberOf(intl),
        // The launch a train belongs to: 2026-160A and 2026-160B flew together.
        launchDesignator: intl ? intl.replace(/[A-Z]+$/i, '') : null,
        meanMotion: Number.isFinite(meanMotion) ? meanMotion : null,
        eccentricity: Number.isFinite(ecc) ? ecc : null,
        inclinationDeg: Number.isFinite(inclDeg) ? inclDeg : null,
        raanDeg: numOrNull(row.RA_OF_ASC_NODE),
        argpDeg: numOrNull(row.ARG_OF_PERICENTER),
        meanAnomalyDeg: numOrNull(row.MEAN_ANOMALY),
        bstar: numOrNull(row.BSTAR),
        classification: row.CLASSIFICATION_TYPE || null,
        elementSetNo: numOrNull(row.ELEMENT_SET_NO),
        revAtEpoch: numOrNull(row.REV_AT_EPOCH),
        periodMin: shape.periodMin,
        semiMajorKm: shape.aKm,
        apogeeKm: shape.apogeeKm,
        perigeeKm: shape.perigeeKm,
        // Supplemental files only.
        dataSource: row.DATA_SOURCE || null,
        rms: row.RMS == null ? null : Number(row.RMS),
        ageAtParseMs: ageMs,
      },
    });
  }
  return out;
}

function classForEpoch(epochMs, freshMs) {
  // Wall clock is the honest comparison for "how old is this element set" — the app clock can
  // be scrubbed, and a scrubbed clock must not change what class the DATA is.
  const age = Date.now() - epochMs;
  return age >= 0 && age < freshMs ? 'measured' : 'inferred';
}

/**
 * What KIND of thing a catalogue entry is, from its name.
 *
 * Everything downstream hangs off this answer: it is the class gate on every `named:` row in
 * scene/realmodels.js, it picks the glyph, it picks the colour, and it picks the builder when no
 * model matches. It is four regular expressions, and until 2026-09-12 it had no number behind it.
 *
 * MEASURED AGAINST THE AUTHORITY. CelesTrak publishes satcat.csv with an OBJECT_TYPE column --
 * PAY, R/B, DEB -- for every object it tracks. The app does not read it, and that is a defensible
 * choice: it is a 70 000-row, 12 MB CSV and the gp.php feeds this app fetches do not carry the
 * field. But it means the heuristic can be CHECKED against the authority even though it cannot
 * cheaply be replaced by it. Over the 16 695 objects in the three groups the app fetches:
 *
 *     agreement   16 690 / 16 695   =   99.97 %
 *
 * FIVE DISAGREEMENTS, four of which are not errors. `CELESTIS-02 & TAURUS R/B`, `RS-44 & BREEZE-KM
 * R/B`, `IPM 2 & BREEZE-M R/B` and `IDEFIX & ARIANE 42P R/B` are combined objects: a payload that
 * never separated from its stage. The catalogue files the pair under the payload; this function
 * calls it a rocket, and drawing a payload-still-bolted-to-a-stage as a stage is the more truthful
 * of the two.
 *
 * The fifth is real: `HRC MONOBLOCK CAMERA` (66052) is hardware released from the ISS, satcat calls
 * it DEB, and this function calls it a satellite -- so the app draws a piece of debris as a
 * thirty-metre communications satellite on the stations layer. It is NOT patched, because fixing it
 * by name means teaching the debris regex the word "camera", which would be worse than the defect.
 * scripts/check-object-classes.py prints it by name every time it runs, which is the honest place
 * for a known miss that costs more to fix than to carry.
 */
function classify(name, norad) {
  if (STATION_IDS.has(norad)) return 'station';
  const n = String(name || '').toUpperCase();
  if (RX_STATION_NAME.test(n)) return 'station';
  if (/\bDEB\b|DEBRIS|\bFRAG\b|\bSHRAPNEL\b/.test(n)) return 'debris';
  if (/R\/B|ROCKET BODY|\bAKM\b|\bPKM\b|\bUPPER STAGE\b/.test(n)) return 'rocket';
  return 'satellite';
}

/** OBJECT_ID is `YYYY-NNNP` — 1998-067A, 2026-160A. */
function launchYearOf(intl) {
  if (typeof intl !== 'string') return null;
  const m = /^(\d{4})-/.exec(intl.trim());
  return m ? Number(m[1]) : null;
}
function launchNumberOf(intl) {
  if (typeof intl !== 'string') return null;
  const m = /^\d{4}-(\d{3})/.exec(intl.trim());
  return m ? Number(m[1]) : null;
}
function launchPieceOf(intl) {
  if (typeof intl !== 'string') return null;
  const m = /^\d{4}-\d{3}([A-Z]+)$/i.exec(intl.trim());
  return m ? m[1].toUpperCase() : null;
}

/**
 * The geostationary ring, as a predicate on ONE record.
 *
 * The numbers are registry/layers.yaml's, on the `geo-ring` row:
 *   select: {mean_motion_between: [0.99, 1.01], ecc_below: 0.02, incl_below: 15}
 * The 15 degrees is deliberate -- it catches the drifting derelicts that make the ring look like a
 * ring instead of a line.
 *
 * IT LIVES HERE BECAUSE TWO CALLERS NEED IT, and until now only one had it. data/layers.js used
 * these thresholds to decide which records go on the `geo-ring` LAYER, and scene/realmodels.js
 * keyed the geostationary bus off `record.layer === 'geo-ring'`. Both layers read the same
 * CelesTrak file, so the same satellite was an SSL-1300 bus with the ring turned on and a generic
 * comms drum with only `active` turned on -- 410 objects whose shape depended on a checkbox.
 * A predicate on the orbit answers the same for both.
 *
 * @param {object} record a parsed record; reads meta.meanMotion / eccentricity / inclinationDeg
 */
export const GEO_RING = { meanMotionMin: 0.99, meanMotionMax: 1.01, eccBelow: 0.02, inclBelowDeg: 15 };
export function isGeostationary(record) {
  const m = (record && record.meta) || {};
  return (
    Number.isFinite(m.meanMotion) &&
    m.meanMotion >= GEO_RING.meanMotionMin &&
    m.meanMotion <= GEO_RING.meanMotionMax &&
    Number.isFinite(m.eccentricity) &&
    m.eccentricity < GEO_RING.eccBelow &&
    Number.isFinite(m.inclinationDeg) &&
    m.inclinationDeg < GEO_RING.inclBelowDeg
  );
}

function orbitShape(meanMotionRevPerDay, ecc) {
  if (!Number.isFinite(meanMotionRevPerDay) || meanMotionRevPerDay <= 0) {
    return { aKm: null, apogeeKm: null, perigeeKm: null, periodMin: null };
  }
  const n = (meanMotionRevPerDay * 2 * Math.PI) / 86400; // rad/s
  const aKm = Math.cbrt(MU_EARTH / (n * n));
  const e = Number.isFinite(ecc) ? ecc : 0;
  return {
    aKm,
    apogeeKm: aKm * (1 + e) - R_EARTH,
    perigeeKm: aKm * (1 - e) - R_EARTH,
    periodMin: 1440 / meanMotionRevPerDay,
  };
}

// =================================================================================================
// Launch Library 2
// =================================================================================================

/**
 * Typical altitude and inclination per LL2 orbit class. The real trajectory is NOT published —
 * LL2's `orbit` field is a class, not elements — which is exactly why every launch Record is
 * cls 'illustrative'. Drawing it as if it were measured would be this product's central sin.
 * `inclDeg: null` means "use the pad's latitude", which is the lowest inclination a launch from
 * that pad can reach without a dogleg.
 */
const ASCENT_ORBITS = {
  LEO: { altKm: 400, inclDeg: null },
  ISS: { altKm: 420, inclDeg: 51.6 },
  SSO: { altKm: 600, inclDeg: 97.8 },
  PO: { altKm: 700, inclDeg: 98.0 },
  MEO: { altKm: 20200, inclDeg: 55 },
  GTO: { altKm: 35786, inclDeg: null },
  GEO: { altKm: 35786, inclDeg: 0 },
  HEO: { altKm: 35786, inclDeg: 63.4 },
  TLI: { altKm: 384400, inclDeg: null },
  LO: { altKm: 384400, inclDeg: null },
  HCO: { altKm: 1.0e6, inclDeg: null },
  // Measured on the live feed 2026-09-06: the 30 upcoming launches used SSO, LEO, MEO, PO, SUB,
  // LO, MARS and the literal string "N/A". The last one is not a class and falls to the default.
  MARS: { altKm: 1.0e6, inclDeg: null },
  SUB: { altKm: 100, inclDeg: null },
  SO: { altKm: 100, inclDeg: null },
};
const ASCENT_DEFAULT = { altKm: 400, inclDeg: null };
/** Seconds from lift-off to insertion. A round, honest average; the arc is illustrative anyway. */
const ASCENT_SECONDS = 540;

/**
 * The rocket's family names, ROOT FIRST. LL2 2.3.0 nests them as `configuration.families`, a
 * list whose first entry has `parent: null` and whose last is the most specific -- measured on
 * the live feed: 23 of 23 detailed configurations that carry a family put the root first, depth
 * never exceeds 2, and the list is EMPTY on 19.8% of launches (Rocket Lab, Isar and every other
 * single-vehicle operator, because LL2 only creates a family when a manufacturer has more than
 * one launcher). Returns [] rather than null so callers can just iterate.
 */
function rocketFamilies(r) {
  const list = r && r.rocket && r.rocket.configuration && r.rocket.configuration.families;
  if (!Array.isArray(list)) return [];
  const out = [];
  for (const f of list) {
    const name = f && typeof f.name === 'string' ? f.name.trim() : '';
    if (name) out.push(name);
  }
  return out;
}

// LL2's launch statuses (config/launch_statuses): 1 Go, 2 TBD, 3 Success, 4 Failure, 5 Hold, 6 In Flight,
// 7 Partial Failure, 8 TBC. 3, 4 and 7 are FINAL: the flight is over and the row is no longer upcoming,
// whatever its NET says. The list endpoint keeps such rows for a while after the flight (seen live
// 2026-12-11: Angara 1.2 and NROL-53, "Success", NET hours in the past).
const FINAL_IDS = new Set([3, 4, 7]);
const FINAL_ABBREVS = /^(success|failure|partial failure)$/i;
/** Hold, Go, TBC and TBD rows past their time are kept this long after the later of NET and window end ("awaiting liftoff"). */
export const AWAITING_MS = 2 * 3600e3;
/** An "In Flight" row is kept this long after NET; LL2 flips it to Success within hours. */
export const IN_FLIGHT_MS = 12 * 3600e3;
/** A finished flight stays on the map this long, for the Today card's "just happened" line (ui/today.js, 48 h). */
export const FINISHED_KEEP_MS = 48 * 3600e3;

/** True when LL2's status says the flight is over (Success, Failure, Partial Failure). Pure; unknown status is false. */
export function isFinalLaunchStatus(status) {
  if (!status || typeof status !== 'object') return false;
  const id = status.id == null || status.id === '' ? NaN : Number(status.id);
  if (Number.isFinite(id)) return FINAL_IDS.has(id);
  return FINAL_ABBREVS.test(String(status.abbrev || status.name || ''));
}

/**
 * Where a launch row stands at `nowMs`: 'upcoming' (NET ahead), 'awaiting' (NET passed, not final, still
 * inside its short window), 'flying' (status In Flight), 'finished' (final status, recent) or 'gone' (final
 * and old, final with a NET ahead, or past its window with nothing newer than Go/Hold/TBC/TBD). A row with no
 * status or no time is 'upcoming': nothing is claimed against it.
 */
export function launchStanding(status, netMs, windowEndMs, nowMs) {
  const id = status && status.id != null && status.id !== '' ? Number(status.id) : NaN;
  const inFlight = id === 6 || (!Number.isFinite(id) && /^in flight$/i.test(String((status && (status.abbrev || status.name)) || '')));
  if (isFinalLaunchStatus(status)) {
    if (!Number.isFinite(netMs)) return 'gone'; // a finished flight with no time cannot be placed, aged or drawn
    return netMs > nowMs || nowMs - netMs > FINISHED_KEEP_MS ? 'gone' : 'finished';
  }
  if (!Number.isFinite(netMs) || !status || (status.id == null && !status.abbrev && !status.name) || netMs > nowMs) return 'upcoming';
  if (inFlight) return nowMs - netMs > IN_FLIGHT_MS ? 'gone' : 'flying';
  const until = Math.max(netMs, Number.isFinite(windowEndMs) ? windowEndMs : netMs) + AWAITING_MS;
  return nowMs > until ? 'gone' : 'awaiting';
}

/**
 * @param {Object|string} json  the LL2 /launches/upcoming/ payload
 * @param {{nowMs?: number}} [opts]  the present, for the rows that are over (default Date.now())
 * @returns {{launches: Array<Object>, pads: Array<Object>, events: Array<Object>}}
 */
export function parseLaunches(json, opts) {
  const nowMs = opts && Number.isFinite(opts.nowMs) ? opts.nowMs : Date.now();
  const body = asObject(json);
  const rows = body && Array.isArray(body.results) ? body.results : Array.isArray(body) ? body : null;
  if (!rows) return { launches: [], pads: [], events: [] };

  const launches = [];
  const pads = [];
  const events = [];
  const padSeen = new Set();

  for (const r of rows) {
    if (!r || typeof r !== 'object') continue;

    const netMs = parseUtc(r.net);
    const pad = r.pad || {};
    const lat = numOrNull(pad.latitude);
    const lon = numOrNull(pad.longitude);
    const hasPad = lat != null && lon != null;

    const orbit = (r.mission && r.mission.orbit) || null;
    const orbitAbbrev = orbit && orbit.abbrev ? String(orbit.abbrev).toUpperCase() : null;
    const profile = ASCENT_ORBITS[orbitAbbrev] || ASCENT_DEFAULT;
    const inclDeg =
      profile.inclDeg != null
        ? profile.inclDeg
        : hasPad
          ? Math.abs(lat)
          : null;

    const rocketName =
      (r.rocket && r.rocket.configuration &&
        (r.rocket.configuration.full_name || r.rocket.configuration.name)) || null;
    // LL2 2.3.0 has NO `configuration.family`. It has `families`, a list of 0-2 objects, root
    // first: [{name: "Falcon"}, {name: "Falcon 9"}]. Reading the 2.2.0 spelling made
    // meta.rocketFamily null on 100% of launches -- measured against the live endpoint, and the
    // reason every registry lookup below would have matched nothing. The most specific name is
    // the useful one (it is what separates Falcon 9 from Falcon Heavy); the whole path is kept
    // so the match can walk out to the root.
    const familyPath = rocketFamilies(r);
    const provider = (r.launch_service_provider && r.launch_service_provider.name) || null;
    // Which drawn shape this launch gets, and how sure we are of it. The chain lives in
    // data/rocketmatch.js over rows generated from registry/rockets.yaml; adding a rocket is a
    // row there and nothing here.
    const drawn = rocketRowFor({ rocket: rocketName, rocketFamilyPath: familyPath, provider });
    const webcast = pickWebcast(r.vid_urls);
    const padName = padDisplayName(pad);
    const padId = pad.id != null ? `pad-ll2-${pad.id}` : hasPad ? `pad-${lat.toFixed(4)}-${lon.toFixed(4)}` : null;

    const launchId = `launch-${r.id || `${netMs || 'tba'}-${launches.length}`}`;

    // The list keeps flights for hours after they end. A final status is no longer upcoming; a row long
    // past its time with nothing newer than Go is a stale plan. Neither is drawn or listed. The pad stays
    // (the pads layer is places, not flights).
    const standing = launchStanding(r.status, netMs, parseUtc(r.window_end), nowMs);
    const live = standing !== 'gone';
    const final = isFinalLaunchStatus(r.status);

    if (hasPad && live) {
      launches.push({
        id: launchId,
        name: r.name || rocketName || 'A launch',
        layer: 'launches',
        klass: 'rocket',
        propagator: 'ascent',
        frame: 'earth-fixed',
        // ALWAYS. See ASCENT_ORBITS above.
        cls: 'illustrative',
        epoch: netMs,
        source: 'll2-upcoming',
        ascent: {
          t0Ms: netMs,
          windowStartMs: parseUtc(r.window_start),
          windowEndMs: parseUtc(r.window_end),
          durationS: ASCENT_SECONDS,
          pad: { latRad: lat * DEG, lonRad: lon * DEG, altKm: 0 },
          // the module contract's own spelling of the pad, alongside the radians above.
          padLatDeg: lat,
          padLonDeg: lon,
          targetAltKm: profile.altKm,
          targetInclRad: inclDeg == null ? null : inclDeg * DEG,
          orbitAbbrev,
          // the module contract names this field `orbitClass`; propagate/ascent.js resolves the LL2
          // abbrev through its own alias table.
          orbitClass: orbitAbbrev,
          // Which of the two azimuth solutions the pad flies. sin(az) = cos(i)/cos(lat) has a
          // northerly and a southerly root; a retrograde target (i > 90) is flown on the
          // southerly one everywhere it is flown at all — Vandenberg, Plesetsk, Taiyuan, Kourou.
          // Without this an SSO launch draws north-north-west (measured: 348 deg) instead of
          // south-south-west (192 deg). Range safety belongs in a pad registry; until there is
          // one, this is the rule, and a registry row can still override it.
          azimuthSign: inclDeg != null && inclDeg > 90 ? -1 : 1,
        },
        meta: {
          netMs,
          netIso: r.net || null,
          netPrecision: (r.net_precision && r.net_precision.abbrev) || null,
          windowStartMs: parseUtc(r.window_start),
          windowEndMs: parseUtc(r.window_end),
          statusAbbrev: (r.status && r.status.abbrev) || null,
          statusName: (r.status && r.status.name) || null,
          statusId: r.status && Number.isFinite(Number(r.status.id)) ? Number(r.status.id) : null,
          // true when the flight is over (Success, Failure, Partial Failure): not upcoming, ranked after
          // every upcoming row, and the Today card's "just happened" reads it.
          final,
          standing,
          probability: numOrNull(r.probability),
          weatherConcerns: r.weather_concerns || null,
          provider,
          rocket: rocketName,
          rocketFamily: familyPath.length ? familyPath[familyPath.length - 1] : null,
          rocketFamilyPath: familyPath,
          // What scene/models.js will build, and what the card is allowed to say about it.
          // `drawsAs` is the honesty field: 'variant' means the drawing is this vehicle,
          // 'family' means it is the family's shape, 'generic' means we have no dimensions at
          // all and the card says so rather than letting the picture imply otherwise.
          //
          // It is capped by the MATCH LEVEL and not taken from the row alone. Nine
          // `stands_for: variant` rows also claim a family string, and a launch whose full_name
          // nobody has listed yet lands on one of them: "drawn from published dimensions for
          // Angara 1.2" for an Angara A5 is a claim about a different rocket. A family- or
          // provider-level match can never honestly say "this exact vehicle", whatever the row
          // it landed on says about itself. The feed produces new spellings under existing
          // families routinely -- "Ariane 62 Block 2", "Vega-C Block 2", "Firefly Alpha Block 2"
          // and "Starship V3" are all in the checked-in observed list.
          modelVariant: drawn.row ? drawn.row.id : null,
          drawsAs: drawn.row ? (drawn.via === 'full_name' ? drawn.row.stands_for : 'family') : 'generic',
          drawnName: drawn.row ? drawn.row.display : null,
          drawnVia: drawn.via,
          // The card's size chip, and the only place the app states a rocket's real height.
          //
          // Absent for a generic match, so a missing chip is truthful rather than a wrong number
          // -- and absent for a PROVIDER match for the same reason. The provider row is a class
          // stand-in whose own source reads "NOT this vehicle: no source was read for Prime,
          // Skyrora XL, SL1, Zephyr, RFA One or ZERO"; a row that says it has no dimensions for
          // a vehicle must not hand the card a height for it. A family match keeps its number,
          // because the family's height IS a sourced height -- and COPY.drawing.family says out
          // loud that the height is the family's and not this exact version's.
          sizeM: drawn.row && drawn.via !== 'provider' ? drawn.row.height_m : null,
          disputedHeight: (drawn.row && drawn.row.disputed_height) || null,
          missionName: (r.mission && r.mission.name) || null,
          missionType: (r.mission && r.mission.type) || null,
          missionDescription: (r.mission && r.mission.description) || null,
          orbitAbbrev,
          orbitName: (orbit && orbit.name) || null,
          padId,
          padName,
          padLatDeg: lat,
          padLonDeg: lon,
          padCountry: padCountry(pad),
          webcastUrl: webcast ? webcast.url : null,
          webcastPublisher: webcast ? webcast.publisher : null,
          webcastLive: r.webcast_live === true,
          slug: r.slug || null,
          // The ascent arc is drawn from ASCENT_ORBITS, not from a published trajectory.
          why: 'The real climb is not published. This arc is drawn from the typical altitude ' +
            'and inclination for a ' + (orbitAbbrev || 'low-orbit') + ' launch.',
        },
      });
    }

    if (padId && !padSeen.has(padId) && hasPad) {
      padSeen.add(padId);
      pads.push({
        id: padId,
        name: padName,
        layer: 'ground-sites',
        klass: 'site',
        propagator: 'fixed',
        frame: 'earth-fixed',
        cls: 'measured',
        epoch: null,
        source: 'll2-upcoming',
        fixed: { latRad: lat * DEG, lonRad: lon * DEG, altKm: 0 },
        meta: {
          siteKind: 'pad',
          padName: pad.name || null,
          locationName: (pad.location && pad.location.name) || null,
          latDeg: lat,
          lonDeg: lon,
          country: padCountry(pad),
          countryCode: padCountryCode(pad),
          mapUrl: pad.map_url || null,
          totalLaunchCount: numOrNull(pad.total_launch_count),
          ll2Id: pad.id == null ? null : pad.id,
        },
      });
    }

    if (netMs != null && live && !final) {
      events.push({
        id: `event-${launchId}`,
        kind: 'launch',
        tMs: netMs,
        windowStartMs: parseUtc(r.window_start),
        windowEndMs: parseUtc(r.window_end),
        title: r.name || 'A launch',
        subtitle: [provider, rocketName].filter(Boolean).join(' · ') || null,
        place: padName,
        statusAbbrev: (r.status && r.status.abbrev) || null,
        precision: (r.net_precision && r.net_precision.abbrev) || null,
        url: webcast ? webcast.url : null,
        recordId: hasPad ? launchId : null,
        cls: 'illustrative',
        source: 'll2-upcoming',
      });
    }
  }

  events.sort((a, b) => a.tMs - b.tMs);
  return { launches, pads, events };
}

// ONE PARSE FOR TWO LAYERS (forge #14). The launches layer and the pads layer read the same LL2 answer
// (data/sources.js hands both the one in-flight result), and each parsed all of it for its own half: the
// boot paid parseLaunches twice. The second layer to ask for the same body now gets the other half of the
// first parse. Each half is handed out ONCE (a layer that asks again parses afresh, so no record object is
// ever shared between two loads), and the body is let go when both halves are taken.
let launchesHeld = null; // { json, out, taken: Set }
/** `part` ('launches' | 'pads' | 'events') of parseLaunches(json), parsing at most once for two callers. */
export function launchesPart(json, part) {
  const held = launchesHeld;
  if (held && held.json === json && !held.taken.has(part)) {
    held.taken.add(part);
    if (held.taken.size >= 2) launchesHeld = null;
    return held.out[part];
  }
  const out = parseLaunches(json);
  launchesHeld = { json, out, taken: new Set([part]) };
  return out[part];
}

function padDisplayName(pad) {
  const loc = pad && pad.location && pad.location.name ? String(pad.location.name) : null;
  const name = pad && pad.name ? String(pad.name) : null;
  if (loc && name) return `${name}, ${loc}`;
  return name || loc || 'A launch pad';
}
function padCountry(pad) {
  if (!pad) return null;
  if (pad.country && pad.country.name) return pad.country.name;
  if (typeof pad.country === 'string') return pad.country;
  if (pad.location && pad.location.country && pad.location.country.name) {
    return pad.location.country.name;
  }
  return null;
}
function padCountryCode(pad) {
  if (!pad) return null;
  if (pad.country && pad.country.alpha_2_code) return pad.country.alpha_2_code;
  if (pad.location && pad.location.country_code) return pad.location.country_code;
  return null;
}
function pickWebcast(vidUrls) {
  if (!Array.isArray(vidUrls) || vidUrls.length === 0) return null;
  const withUrl = vidUrls.filter((v) => v && typeof v.url === 'string' && v.url);
  if (withUrl.length === 0) return null;
  withUrl.sort((a, b) => (numOrNull(a.priority) ?? 99) - (numOrNull(b.priority) ?? 99));
  return withUrl[0];
}

// =================================================================================================
// JPL Small-Body Database — comets, `{fields:[...], data:[[...],...]}`
// =================================================================================================
//
// Same query shape as the asteroids above (sb-kind=c, not a; no sb-group), so the same jplTable()
// reader applies. MEASURED against the live API on 2026-10-02: full_name "    1P/Halley", e
// "0.9679", a "17.93", q "0.575", tp (perihelion passage, Julian date) "2446469.97", M1 (a comet's
// total absolute magnitude, not an asteroid's H) "5.5", K1 (magnitude slope) "8.0". Was the Minor
// Planet Center's CometEls.txt (spec issue #245): same six elements, a different publisher, and
// `tp` read directly where CometEls.txt gave a perihelion date to parse by hand.
//
// Verified row: `1P/Halley` reads q = 0.575 au, e = 0.9679, i = 162.19 deg.

/**
 * @param {Object} data  the parsed SBDB query response
 * @returns {Array<Object>} Records with propagator 'kepler', frame 'sun-inertial'
 */
export function parseComets(data) {
  const rows = jplTable(data);
  if (!rows.length) return [];
  const out = [];
  const seen = new Set();

  for (const b of rows) {
    const q = num(b.q);
    const e = num(b.e);
    if (q == null || e == null || !(q > 0) || !(e >= 0)) continue;

    const incl = num(b.i);
    const node = num(b.om);
    const argp = num(b.w);
    if (incl == null || node == null || argp == null) continue;

    const epochJd = num(b.epoch);
    if (epochJd == null) continue;
    const epochMs = jdToMs(epochJd);

    const tpJd = num(b.tp);
    const tpMs = tpJd != null ? jdToMs(tpJd) : null;
    if (tpMs == null) continue;

    const full = String(b.full_name || '').trim();
    const { designation, name } = splitCometName(full, null, null);
    const id = `comet-${(designation || full).replace(/\s+/g, '')}`;
    if (!id || seen.has(id)) continue;
    seen.add(id);

    const qKm = q * AU_KM;
    // a is negative for a hyperbolic orbit and undefined for a parabolic one. Both are real
    // answers, so neither is faked into a number.
    const aKm = Math.abs(1 - e) < 1e-9 ? null : qKm / (1 - e);
    const periodDays =
      aKm != null && aKm > 0 ? (2 * Math.PI * Math.sqrt((aKm * aKm * aKm) / MU_SUN)) / 86400 : null;
    // M1/K1 are a comet's total-magnitude law, null for most of the catalogue (JPL fits it from
    // few enough observations that most comets do not have one) -- num(), not Number(), or a
    // null M1 reads as magnitude 0, the brightest comet in the sky.
    const H = num(b.M1);
    const G = num(b.K1);
    const maDeg = num(b.ma);

    out.push({
      id,
      // The WHOLE SBDB name field — "1P/Halley", "C/1995 O1 (Hale-Bopp)". The parenthetical is
      // the discoverer or the survey, not the comet: using it alone labels three hundred
      // different sungrazers "SOHO", which is what the first version of this did.
      name: full || designation,
      layer: 'comets',
      klass: 'comet',
      propagator: 'kepler',
      frame: 'sun-inertial',
      // The elements are measured; a two-body position computed from them is not.
      cls: 'inferred',
      epoch: epochMs,
      source: 'jpl-sbdb-comets',
      elements: {
        qKm,
        e,
        aKm,
        iRad: incl * DEG,
        omRad: node * DEG, // longitude of the ascending node
        wRad: argp * DEG, // argument of perihelion
        tpMs, // time of perihelion passage — the anomaly reference for an eccentric orbit
        epochMs,
        muKm3S2: MU_SUN,
      },
      meta: {
        designation,
        discoverer: name && name !== designation ? name : null,
        qAu: q,
        eccentricity: e,
        inclinationDeg: incl,
        nodeDeg: node,
        argpDeg: argp,
        meanAnomalyDeg: maDeg,
        perihelionMs: tpMs,
        periodDays,
        absoluteMagnitude: H,
        slopeParameter: G,
        fullName: full,
      },
    });
  }
  return out;
}

export function splitCometName(full, numberField, orbitType) {
  const s = String(full).trim();
  // "C/1942 EA (Vaisala)" -> designation "C/1942 EA", name "Vaisala"
  const paren = /^(.*?)\s*\(([^()]*)\)\s*$/.exec(s);
  if (paren) return { designation: paren[1].trim(), name: paren[2].trim() };
  // "1P/Halley" -> designation "1P", name "Halley"
  const slash = /^([0-9]+[A-Z](?:-[A-Z]+)?)\/(.+)$/.exec(s);
  if (slash) return { designation: slash[1].trim(), name: slash[2].trim() };
  const numbered = numberField ? `${Number(numberField)}${orbitType || ''}` : null;
  return { designation: numbered || s, name: s };
}

// =================================================================================================
// NASA DSN Now
// =================================================================================================
//
// MEASURED shape: <dsn> holds a flat list. A <station> element is a HEADER — the <dish> elements
// that follow it belong to it, they are not its children. Walking children in document order and
// carrying the current station is the whole trick.
//
//   <station name="gdscc" friendlyName="Goldstone" timeUTC="1788721556000" .../>
//   <dish name="DSS25" azimuthAngle="226" elevationAngle="65" windSpeed="12" activity="...">
//     <upSignal   active="true" signalType="data" dataRate="0"     band="X" power="18"
//                 spacecraft="JNO" spacecraftID="-61"/>
//     <downSignal active="true" signalType="data" dataRate="18090" band="X" power="-130"
//                 spacecraft="JNO" spacecraftID="-61"/>
//     <target name="JNO" id="61" uplegRange="919000000" downlegRange="919000000" rtlt="-1"/>
//   </dish>
//
// `spacecraftID` is the JPL Horizons negative id, so the dish-to-craft join needs no name matching.

/**
 * @typedef {Object} DsnLink
 * @property {string}  id
 * @property {string}  station        friendlyName, e.g. "Goldstone"
 * @property {string}  stationId      the short name, e.g. "gdscc"
 * @property {string}  dish           e.g. "DSS25"
 * @property {number|null} azimuthRad
 * @property {number|null} elevationRad
 * @property {string|null} activity
 * @property {'up'|'down'} direction
 * @property {string|null} spacecraft      the DSN's short code, e.g. "JNO"
 * @property {number|null} spacecraftId    the Horizons negative id, e.g. -61
 * @property {number|null} dataRateBps
 * @property {string|null} band
 * @property {number|null} powerDbm        transmit power (up) or received power (down)
 * @property {number|null} rangeKm         one-way range to the target, when the feed gives one
 * @property {number|null} rtltS           round-trip light time, seconds
 * @property {number|null} stationTimeMs
 * @property {string}  cls               always 'measured'
 * @property {string}  source
 */

/**
 * @param {string} xmlText
 * @returns {DsnLink[]}
 */
export function parseDsn(xmlText) {
  if (typeof xmlText !== 'string' || xmlText.length === 0) return [];
  // The browser always takes the DOMParser path. The regex path exists so this file can be
  // tested in node, and so a browser without DOMParser degrades rather than going dark.
  if (typeof DOMParser !== 'undefined') {
    try {
      return dsnViaDom(xmlText);
    } catch {
      /* fall through to the text path rather than losing the panel */
    }
  }
  return dsnViaText(xmlText);
}

function dsnViaDom(xmlText) {
  const doc = new DOMParser().parseFromString(xmlText, 'application/xml');
  if (!doc || doc.getElementsByTagName('parsererror').length > 0) return [];
  const root = doc.documentElement;
  if (!root) return [];

  const links = [];
  let station = { id: null, name: null, timeMs: null };

  for (const el of Array.from(root.children || [])) {
    const tag = el.tagName;
    if (tag === 'station') {
      station = {
        id: el.getAttribute('name'),
        name: el.getAttribute('friendlyName') || el.getAttribute('name'),
        timeMs: numOrNull(el.getAttribute('timeUTC')),
      };
      continue;
    }
    if (tag !== 'dish') continue;

    const dish = {
      name: el.getAttribute('name'),
      azimuthDeg: numOrNull(el.getAttribute('azimuthAngle')),
      elevationDeg: numOrNull(el.getAttribute('elevationAngle')),
      activity: el.getAttribute('activity') || null,
    };

    // A dish carries at most a handful of targets; a map is enough to attach range to a signal.
    const targets = new Map();
    for (const t of Array.from(el.children || [])) {
      if (t.tagName !== 'target') continue;
      targets.set(t.getAttribute('name'), {
        uplegKm: positive(numOrNull(t.getAttribute('uplegRange'))),
        downlegKm: positive(numOrNull(t.getAttribute('downlegRange'))),
        rtltS: positive(numOrNull(t.getAttribute('rtlt'))),
      });
    }

    for (const s of Array.from(el.children || [])) {
      const dir = s.tagName === 'upSignal' ? 'up' : s.tagName === 'downSignal' ? 'down' : null;
      if (!dir) continue;
      if (s.getAttribute('active') === 'false') continue;
      const craft = s.getAttribute('spacecraft');
      const target = targets.get(craft) || {};
      links.push(
        makeLink(station, dish, dir, {
          spacecraft: craft,
          spacecraftId: numOrNull(s.getAttribute('spacecraftID')),
          dataRate: numOrNull(s.getAttribute('dataRate')),
          frequency: numOrNull(s.getAttribute('frequency')),
          band: s.getAttribute('band'),
          power: numOrNull(s.getAttribute('power')),
          signalType: s.getAttribute('signalType'),
          rangeKm: dir === 'up' ? target.uplegKm : target.downlegKm,
          rtltS: target.rtltS,
        }),
      );
    }
  }
  return dedupeLinks(links);
}

const RX_TAG = /<(station|dish|upSignal|downSignal|target)\b([^>]*)\/?>/g;

function dsnViaText(xmlText) {
  const links = [];
  let station = { id: null, name: null, timeMs: null };
  let dish = null;
  let pending = [];
  let targets = new Map();

  const flush = () => {
    if (!dish) return;
    for (const s of pending) {
      const t = targets.get(s.spacecraft) || {};
      links.push(
        makeLink(station, dish, s.direction, {
          ...s,
          rangeKm: s.direction === 'up' ? t.uplegKm : t.downlegKm,
          rtltS: t.rtltS,
        }),
      );
    }
    pending = [];
    targets = new Map();
  };

  RX_TAG.lastIndex = 0;
  let m;
  while ((m = RX_TAG.exec(xmlText)) !== null) {
    const tag = m[1];
    const at = attrs(m[2]);
    if (tag === 'station') {
      flush();
      dish = null;
      station = { id: at.name || null, name: at.friendlyName || at.name || null, timeMs: numOrNull(at.timeUTC) };
    } else if (tag === 'dish') {
      flush();
      dish = {
        name: at.name || null,
        azimuthDeg: numOrNull(at.azimuthAngle),
        elevationDeg: numOrNull(at.elevationAngle),
        activity: at.activity || null,
      };
    } else if (tag === 'target') {
      targets.set(at.name, {
        uplegKm: positive(numOrNull(at.uplegRange)),
        downlegKm: positive(numOrNull(at.downlegRange)),
        rtltS: positive(numOrNull(at.rtlt)),
      });
    } else if (dish && at.active !== 'false') {
      pending.push({
        direction: tag === 'upSignal' ? 'up' : 'down',
        spacecraft: at.spacecraft || null,
        spacecraftId: numOrNull(at.spacecraftID),
        dataRate: numOrNull(at.dataRate),
        frequency: numOrNull(at.frequency),
        band: at.band || null,
        power: numOrNull(at.power),
        signalType: at.signalType || null,
      });
    }
  }
  flush();
  return dedupeLinks(links);
}

const RX_ATTR = /([A-Za-z_:][-A-Za-z0-9_:.]*)\s*=\s*"([^"]*)"/g;
function attrs(s) {
  const out = Object.create(null);
  RX_ATTR.lastIndex = 0;
  let m;
  while ((m = RX_ATTR.exec(s)) !== null) out[m[1]] = m[2];
  return out;
}

function makeLink(station, dish, direction, sig) {
  return {
    id: `dsn-${dish.name || '?'}-${direction}-${sig.spacecraft || '?'}`,
    station: station.name,
    stationId: station.id,
    dish: dish.name,
    azimuthRad: dish.azimuthDeg == null ? null : dish.azimuthDeg * DEG,
    elevationRad: dish.elevationDeg == null ? null : dish.elevationDeg * DEG,
    azimuthDeg: dish.azimuthDeg,
    elevationDeg: dish.elevationDeg,
    activity: dish.activity,
    direction,
    spacecraft: sig.spacecraft || null,
    // The JPL Horizons negative id. Join key for the deep-space records; no name matching.
    spacecraftId: sig.spacecraftId == null ? null : sig.spacecraftId,
    dataRateBps: sig.dataRate == null ? null : sig.dataRate,
    frequencyHz: sig.frequency == null ? null : sig.frequency,
    band: sig.band || null,
    powerDbm: sig.power == null ? null : sig.power,
    signalType: sig.signalType || null,
    rangeKm: sig.rangeKm == null ? null : sig.rangeKm,
    rtltS: sig.rtltS == null ? null : sig.rtltS,
    stationTimeMs: station.timeMs,
    cls: 'measured',
    source: 'dsn-now',
  };
}

function dedupeLinks(links) {
  // A dish can list the same down-signal twice (measured: DSS24 did on 2026-09-06). One line
  // per dish/direction/craft is what a person means by "who is it talking to".
  const seen = new Set();
  const out = [];
  for (const l of links) {
    if (!l.spacecraft && l.spacecraftId == null) continue;
    if (seen.has(l.id)) continue;
    seen.add(l.id);
    out.push(l);
  }
  return out;
}

function positive(v) {
  return v == null || v < 0 ? null : v;
}

// =================================================================================================
// NOAA SWPC — planetary K index
// =================================================================================================
//
// TWO shapes exist in the wild under `products/`, and both are handled because the app must not
// go dark when NOAA changes one:
//   a) array of arrays, FIRST ROW A HEADER OF STRINGS:
//      [["time_tag","Kp","observed","noaa_scale"], ["2026-09-06 00:00:00","3.67","observed",null]]
//   b) array of objects (what the forecast product returned when measured on 2026-09-06):
//      [{"time_tag":"2026-08-30T00:00:00","kp":3.67,"observed":"observed","noaa_scale":null}]

/**
 * @param {Array|string} json
 * @returns {{kp: number|null, forecast: Array<{tMs:number, kp:number, observed:string|null,
 *          scale:string|null, cls:string}>, observedKp: number|null, maxForecastKp: number|null}}
 */
export function parseSpaceWeather(json) {
  const rows = asArray(json);
  const empty = { kp: null, forecast: [], observedKp: null, maxForecastKp: null };
  if (!rows || rows.length === 0) return empty;

  let records = [];

  if (Array.isArray(rows[0])) {
    // Shape (a). The first row names the columns and is NOT data.
    const header = rows[0].map((h) => String(h).trim().toLowerCase());
    const iTime = header.findIndex((h) => h.includes('time'));
    const iKp = header.findIndex((h) => h === 'kp' || h.includes('kp_index') || h === 'kp_value');
    const iObs = header.findIndex((h) => h.includes('observed'));
    const iScale = header.findIndex((h) => h.includes('scale'));
    if (iTime < 0 || iKp < 0) return empty;
    for (let i = 1; i < rows.length; i++) {
      const r = rows[i];
      if (!Array.isArray(r)) continue;
      records.push({
        tMs: parseUtc(r[iTime]),
        kp: num(r[iKp]),
        observed: iObs >= 0 && r[iObs] != null ? String(r[iObs]) : null,
        scale: iScale >= 0 && r[iScale] != null ? String(r[iScale]) : null,
      });
    }
  } else {
    // Shape (b).
    for (const r of rows) {
      if (!r || typeof r !== 'object') continue;
      records.push({
        tMs: parseUtc(r.time_tag ?? r.timeTag ?? r.time),
        kp: num(r.kp ?? r.kp_index ?? r.Kp ?? r.k_index),
        observed: r.observed == null ? null : String(r.observed),
        scale: r.noaa_scale == null ? null : String(r.noaa_scale),
      });
    }
  }

  const forecast = records
    .filter((r) => r.tMs != null && r.kp != null)
    .sort((a, b) => a.tMs - b.tMs)
    .map((r) => ({
      ...r,
      // NOAA labels each row itself: observed, estimated, or predicted. That label IS the class.
      cls: r.observed === 'observed' ? 'measured' : r.observed === 'estimated' ? 'inferred' : 'inferred',
    }));

  if (forecast.length === 0) return empty;

  const observedRows = forecast.filter((r) => r.observed === 'observed' || r.observed === 'estimated');
  const observedKp = observedRows.length ? observedRows[observedRows.length - 1].kp : null;
  const predicted = forecast.filter((r) => r.observed !== 'observed' && r.observed !== 'estimated');
  const maxForecastKp = predicted.length ? Math.max(...predicted.map((r) => r.kp)) : null;

  return {
    // "kp" means the most recent Kp anybody has measured. If NOAA gave us only a forecast, say
    // so by falling back to the first forecast row rather than pretending it was observed.
    kp: observedKp != null ? observedKp : forecast[0].kp,
    observedKp,
    maxForecastKp,
    forecast,
  };
}

// =================================================================================================
// shared
// =================================================================================================

function asArray(v) {
  if (Array.isArray(v)) return v;
  if (typeof v === 'string') {
    try {
      const p = JSON.parse(v);
      return Array.isArray(p) ? p : null;
    } catch {
      return null;
    }
  }
  if (v && typeof v === 'object' && Array.isArray(v.data)) return v.data;
  return null;
}

function asObject(v) {
  if (v && typeof v === 'object') return v;
  if (typeof v === 'string') {
    try {
      return JSON.parse(v);
    } catch {
      return null;
    }
  }
  return null;
}

/**
 * CelesTrak's EPOCH is UTC but carries no offset — "2026-09-06T11:11:22.279776". A bare
 * date-time string is LOCAL time to Date.parse, so parsing it raw shifts every satellite by the
 * visitor's timezone. That is hours of along-track error and it is silent. Hence this.
 */
//
// NO REGULAR EXPRESSION (forge #14). The two tests below were regexes, and on the boot's CPU profile they
// were most of parseLaunches (172 ms on a loaded laptop: the LL2 rows carry three dates each, and the
// catalogues thousands). The same tests by character code, answer for answer: tests/test_boot_parse.mjs
// holds them to the regexes on every shape the feeds send and on the odd ones.
export function parseUtc(s) {
  if (s == null) return null;
  if (typeof s === 'number') return Number.isFinite(s) ? s : null;
  let t = String(s).trim();
  if (!t) return null;
  const dated = startsWithDateTime(t);
  if (dated && !endsWithOffset(t)) {
    t = t.replace(' ', 'T') + 'Z';
  }
  const ms = Date.parse(t);
  return Number.isFinite(ms) ? ms : null;
}

const isDigit = (c) => c >= 48 && c <= 57; // '0'..'9'

/** `/^\d{4}-\d{2}-\d{2}[T ]/`: YYYY-MM-DD and then a T or a space. */
export function startsWithDateTime(t) {
  if (t.length < 11) return false;
  for (let i = 0; i < 10; i += 1) {
    const c = t.charCodeAt(i);
    if (i === 4 || i === 7 ? c !== 45 : !isDigit(c)) return false; // '-' at 4 and 7, digits elsewhere
  }
  const sep = t.charCodeAt(10);
  return sep === 84 || sep === 32; // 'T' or ' '
}

/** `/(Z|[+-]\d{2}:?\d{2})$/`: a Z, or +hh:mm, +hhmm, -hh:mm, -hhmm, at the very end. */
export function endsWithOffset(t) {
  const n = t.length;
  if (n && t.charCodeAt(n - 1) === 90) return true; // 'Z'
  if (n < 5 || !isDigit(t.charCodeAt(n - 1)) || !isDigit(t.charCodeAt(n - 2))) return false;
  const sign = (c) => c === 43 || c === 45; // '+' or '-'
  // +hhmm
  if (isDigit(t.charCodeAt(n - 3)) && isDigit(t.charCodeAt(n - 4)) && sign(t.charCodeAt(n - 5))) return true;
  // +hh:mm
  return n >= 6 && t.charCodeAt(n - 3) === 58 && isDigit(t.charCodeAt(n - 4)) && isDigit(t.charCodeAt(n - 5)) && sign(t.charCodeAt(n - 6));
}

function num(v) {
  if (v == null) return null;
  const n = Number(String(v).trim());
  return Number.isFinite(n) ? n : null;
}

function numOrNull(v) {
  return num(v);
}

// ---------------------------------------------------------------------------------------------
// The two parsers the harvester made possible (spec 0003 amendment 1 §4 follow-up).
//
// JPL sends no CORS headers, so until the harvester existed the asteroid and deep-space layers
// were hand-made stand-ins classed `sample`, each card saying so. The harvester now writes the
// real bodies to /data/v1/, the reader hands them here verbatim, and these two functions turn them
// into records. When a snapshot is missing the loader falls back to the stand-in, per record and
// per layer, and nothing is invented.
// ---------------------------------------------------------------------------------------------

const JD_UNIX_EPOCH = 2440587.5;
const LUNAR_DISTANCE_KM = 384400;

function jdToMs(jd) {
  return (Number(jd) - JD_UNIX_EPOCH) * 86400000;
}

/**
 * JPL Horizons VECTORS text -> [{tMs, x, y, z, vx, vy, vz}], km and km/s, in the frame the
 * request asked for. The harvester asks for CENTER='500@10' (the Sun) with Horizons' default
 * reference plane, which is the ECLIPTIC of J2000 -- the same frame this app calls
 * `sun-inertial` and the same one the comets' MPC elements are in. MEASURED against the real
 * body for Voyager 1 on 2026-09-07: |r| = 171.7 au (Horizons' own r on that date is 171.68), and
 * z/r = 0.58, i.e. 35 deg above the ecliptic, which is where Voyager 1 is; in the equatorial frame
 * that ratio would read very differently.
 *
 * The rows sit between $$SOE and $$EOE as CSV: JDTDB (or JDUT), calendar date, X, Y, Z, VX, VY, VZ.
 * A text with no $$SOE block (Horizons refusing a window, an unknown id) yields [].
 *
 * THE TIME SCALE (internal #424, #552): a request without TIME_TYPE answers in TDB, 69.184 s ahead of
 * UTC, and `tMs` is that JD read as UTC. A request with TIME_TYPE='UT' (harvest/lists/horizons-ids.yaml,
 * from the harvester redeploy of 2026-10) answers JDUT and `tMs` is true UTC. horizonsTimeScale() reads
 * which from the table's own header, so the snapshots already saved and the new ones both read right.
 */
export function horizonsTimeScale(text) {
  if (typeof text !== 'string') return 'TDB';
  const s = text.indexOf('$$SOE');
  const head = s < 0 ? text : text.slice(0, s);
  // The column-name line only. Horizons pads the names: the real UT header reads "JDUT ," and
  // "Calendar Date (UT )" (fetched 2026-10-09, tests/fixtures/horizons/ut-and-tdb.json); the first
  // version of this line wanted "JDUT," and read every real UT table as TDB, taking 69 s off twice.
  const col = /^\s*JD[A-Za-z]*\s*,\s*Calendar Date[^\n]*$/m.exec(head);
  if (col && /JDUT|\(UT~?\s*\)/.test(col[0]) && !/JDTDB|\(TDB\s*\)/.test(col[0])) return 'UT';
  return 'TDB'; // JDTDB, or an older fixture with no header at all: as it always was
}

export function horizonsSamples(text) {
  if (typeof text !== 'string') return [];
  const s = text.indexOf('$$SOE');
  const e = text.indexOf('$$EOE', s + 5);
  if (s < 0 || e < 0) return [];
  const out = [];
  for (const line of text.slice(s + 5, e).split(/\r?\n/)) {
    const c = line.split(',').map((f) => f.trim());
    if (c.length < 8) continue;
    const jd = Number(c[0]);
    const v = c.slice(2, 8).map(Number);
    if (!Number.isFinite(jd) || v.some((n) => !Number.isFinite(n))) continue;
    out.push({ tMs: jdToMs(jd), x: v[0], y: v[1], z: v[2], vx: v[3], vy: v[4], vz: v[5] });
  }
  return out;
}

/**
 * The deep-space layer from a harvested Horizons snapshot.
 *
 * @param {Object<string,string>} body   the snapshot body: Horizons id -> response text
 * @param {Array<Object>} base           the hand-kept records (data/sample.js sampleDeepSpace)
 *   -- names, classes, ids the trips and the models refer to, and `meta.horizonsId`. Only the
 *   POSITION changes here: a record whose id has data becomes `sampled` and `measured` -- or, for
 *   a craft round another world, `orbiter` and `inferred`, and only from vectors relative to that
 *   world; one whose id has none stays exactly the stand-in it was, card and all. The ids never
 *   change, because
 *   registry/tours.yaml and registry/oddities.yaml name them.
 */
export function parseHorizonsVectors(body, base = []) {
  const list = Array.isArray(base) ? base : [];
  if (!body || typeof body !== 'object') return list;
  const out = [];
  for (const rec of list) {
    const hid = rec && rec.meta ? rec.meta.horizonsId : null;
    const text = hid == null ? null : body[String(hid)];
    const samples = horizonsSamples(text);
    if (samples.length < 2) {
      out.push(rec);
      continue;
    }
    // A craft round another world (data/sample.js construction D) is drawn from that world, so
    // only vectors RELATIVE TO it will do. Heliocentric ones -- every snapshot harvested before
    // 2026-09-22 -- land off the drawn planet by Astronomy Engine's own error in that planet (up
    // to 3 103 km for Mars) and, six hours apart, cannot follow a 112-minute orbit at all
    // (propagate/orbiter.js has the measurements). With those the stand-in stays, card and all.
    const world = rec.meta && rec.meta.orbits;
    const centre = horizonsCentre(text);
    if (world) {
      const step = samples[1].tMs - samples[0].tMs;
      if (centre !== NAIF_CENTRE[world] || !(step <= ORBITER_MAX_STEP_MS)) {
        out.push(rec);
        continue;
      }
      out.push(orbiterFromHorizons(rec, samples, horizonsToUtcMs(text)));
      continue;
    }
    // And the other way round: a table about some other centre is not a heliocentric position.
    // A header with no centre line (older fixtures) is read as the Sun's, as it always was.
    if (centre !== null && centre !== NAIF_CENTRE.sun) {
      out.push(rec);
      continue;
    }
    const first = samples[0].tMs;
    const last = samples[samples.length - 1].tMs;
    out.push({
      ...rec,
      propagator: 'sampled',
      elements: undefined,
      samples,
      // Horizons' state vectors are the mission's own navigation solution, sampled every six
      // hours. For a craft on its own path round the Sun a Hermite curve between two of them is
      // as good as the samples: MEASURED 2026-09-22, against Horizons hourly over 2026-09-23..25,
      // the worst of the fifteen heliocentric craft was BepiColombo (then still on its way; since 12 December 2026 it is drawn round Mercury) at 9 km, SOHO 0.07, JWST 0.01,
      // the rest under 0.01. It was NOT true of the craft round other worlds (17 914 km for MRO),
      // which is why those take the branch above and never reach this line.
      cls: 'measured',
      epoch: last,
      meta: {
        ...rec.meta,
        construction: 'horizons',
        anchor: null,
        anchorDrift: null,
        approx: false,
        approxFields: [],
        sampleCount: samples.length,
        samplesFromMs: first,
        samplesToMs: last,
        why:
          'Position from JPL Horizons: the mission’s own trajectory, sampled ' + stepWords(samples) +
          ' and interpolated between samples, for the months either side of the day it was fetched; ' +
          'outside them the map has no position for it. Fetched by our scheduled job, not by this page.',
      },
    });
  }
  return out;
}

/** "every six hours", "every day": the step of a table, in words, from its first two rows. */
function stepWords(samples) {
  const h = Math.round((samples[1].tMs - samples[0].tMs) / 3600000);
  if (h === 24) return 'every day';
  if (h > 0 && h < 24) return h === 1 ? 'every hour' : `every ${['', '', 'two', 'three', 'four', 'five', 'six'][h] || h} hours`;
  return 'at a fixed step';
}

/** NAIF ids Horizons names in "Center body name: Mars (499)", for the centres this app asks for. */
const NAIF_CENTRE = { sun: 10, earth: 399, moon: 301, mars: 499, jupiter: 599, mercury: 199, didymos: 20065803 };

/**
 * TDB minus UTC in 2026: 32.184 s (TT - TAI, by definition) + 37 s (TAI - UTC since 2017-01-01,
 * IERS Bulletin C; no leap second since). TDB - TT is under 2 ms. The heliocentric rows above read
 * Horizons' JD TDB as UTC, and at their scale 69 s is nothing; round a world it is not -- MRO moves
 * 3.4 km/s, 235 km in 69 s, and Juno at perijove 55.5 km/s, 3 840 km.
 */
export const TDB_MINUS_UTC_MS = 69184;
/** What to take off a Horizons table's times to have UTC: 69.184 s for a TDB table, nothing for a UT one. */
export function horizonsToUtcMs(text) {
  return horizonsTimeScale(text) === 'UT' ? 0 : TDB_MINUS_UTC_MS;
}

/**
 * The step the `arc` sentences in data/sample.js were measured at. A snapshot with a coarser step
 * would make them false, so it is refused rather than drawn.
 */
const ORBITER_MAX_STEP_MS = 6 * 3600 * 1000 + 1000;

/** The centre a Horizons vector table is relative to, as a NAIF id, or null if it does not say. The first "(digits)" of the line: "Didymos (system barycenter) (20065803)" has a bracket before its id (2026-12-12). */
export function horizonsCentre(text) {
  if (typeof text !== 'string') return null;
  const m = /Center body name:[^\n]*?\((-?\d+)\)/.exec(text);
  return m ? Number(m[1]) : null;
}

/**
 * A craft round another world, from Horizons vectors relative to that world: JPL's states, on
 * the UTC clock, joined by two-body arcs round the world (propagate/orbiter.js). `inferred`, not
 * `measured`: between the six-hourly states nobody measured it, and the card says how close the
 * arcs stay (`orbitKnown`, from the row's own measured sentence).
 */
const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function utcDayWords(ms) {
  const d = new Date(ms);
  return d.getUTCDate() + ' ' + MONTHS_EN[d.getUTCMonth()] + ' ' + d.getUTCFullYear();
}

function orbiterFromHorizons(rec, samples, shiftMs = TDB_MINUS_UTC_MS) {
  const utc = samples.map((s) => ({ ...s, tMs: s.tMs - shiftMs }));
  const first = utc[0].tMs;
  const last = utc[utc.length - 1].tMs;
  const { extrapolateMs, ...rest } = rec;
  return {
    ...rest,
    propagator: 'orbiter',
    elements: undefined,
    samples: utc,
    // A row that is held after its last state (Hera) keeps how long; every other one takes the default seven days.
    ...(rec.holdAfter === true ? { extrapolateMs } : {}),
    cls: 'inferred',
    epoch: last,
    meta: {
      ...rec.meta,
      construction: 'horizons-round-a-world',
      approx: false,
      approxFields: [],
      sampleCount: utc.length,
      samplesFromMs: first,
      samplesToMs: last,
      orbitKnown: rec.meta.snapshotKnown || null,
      sourceNote: rec.meta.snapshotSourceNote || null,
      why:
        'Position from JPL Horizons relative to the world it circles, every six hours, and ' +
        'carried round that world between them by its pull alone. Fetched by our scheduled job, ' +
        'not by this page.' +
        // A held row (Hera) says where its states end: after that the dot stays put for a few days, then is not drawn.
        (rec.holdAfter === true ? ' JPL’s states for it run from ' + utcDayWords(first) + ' to ' + utcDayWords(last) +
          '; after that it is held for ' + Math.round(extrapolateMs / 86400000) + ' days, then hidden.' : ''),
    },
  };
}

/** A JPL table `{fields:[...], data:[[...]]}` -> array of plain objects. Anything else -> []. */
function jplTable(t) {
  if (!t || !Array.isArray(t.fields) || !Array.isArray(t.data)) return [];
  return t.data.map((row) => {
    const o = {};
    t.fields.forEach((f, i) => { o[f] = row[i]; });
    return o;
  });
}

/**
 * The join key for a small body. SBDB writes "   433 Eros (A898 PA)" and "       (2026 RR1)";
 * CAD writes des "433" and "2026 RR1". Numbered bodies match on the number, unnumbered ones on
 * the provisional designation in the parentheses.
 */
function sbdbKeys(fullName) {
  const fn = String(fullName || '').trim();
  const keys = [];
  const m = /^(\d+)\s/.exec(fn);
  if (m) keys.push(m[1]);
  const p = fn.lastIndexOf('(');
  const q = fn.lastIndexOf(')');
  if (p >= 0 && q > p) keys.push(fn.slice(p + 1, q).trim());
  if (!keys.length) keys.push(fn);
  return keys;
}

/**
 * "Asteroids passing by": the bodies JPL's close-approach table lists for the coming weeks, each
 * with its orbit from the SBDB. Two snapshots, one layer. A CAD row with no SBDB match is
 * skipped -- there is nothing honest to draw it with.
 *
 * The elements are measured (JPL's fit). The POSITION is computed here from them by two-body
 * motion, so the record is `inferred`, exactly as the comets are.
 */
export function parseNeoApproaches(cad, sbdb) {
  const approaches = jplTable(cad);
  const bodies = jplTable(sbdb);
  if (!approaches.length || !bodies.length) return [];
  const byKey = new Map();
  for (const b of bodies) for (const k of sbdbKeys(b.full_name)) if (!byKey.has(k)) byKey.set(k, b);

  const out = [];
  const seen = new Set();
  for (const a of approaches) {
    const des = String(a.des || '').trim();
    const b = byKey.get(des);
    if (!b) continue;
    const aAu = Number(b.a);
    const e = Number(b.e);
    const epochJd = Number(b.epoch);
    if (!(aAu > 0) || !(e >= 0) || !Number.isFinite(epochJd)) continue;
    const id = `neo-${des.replace(/\s+/g, '-').toLowerCase()}`;
    if (seen.has(id)) continue;
    seen.add(id);
    const aKm = aAu * AU_KM;
    const qKm = aKm * (1 - e);
    const epochMs = jdToMs(epochJd);
    const fullName = String(b.full_name || a.fullname || des).trim();
    // "433 Eros (A898 PA)" keeps its name; "(2026 RR1)" is a designation and loses the brackets.
    const name = /^\(.*\)$/.test(fullName) ? fullName.slice(1, -1) : fullName;
    const distAu = Number(a.dist);
    const distKm = Number.isFinite(distAu) ? distAu * AU_KM : null;
    const caMs = Number.isFinite(Number(a.jd)) ? jdToMs(a.jd) : null;
    const H = Number(b.H);
    const diameter = Number(b.diameter);
    out.push({
      id,
      name,
      layer: 'asteroids',
      klass: 'asteroid',
      propagator: 'kepler',
      frame: 'sun-inertial',
      cls: 'inferred',
      epoch: epochMs,
      source: 'jpl-sbdb-neo',
      elements: {
        qKm,
        e,
        aKm,
        iRad: Number(b.i) * DEG,
        omRad: Number(b.om) * DEG,
        wRad: Number(b.w) * DEG,
        maRad: Number(b.ma) * DEG,
        epochMs,
        muKm3S2: MU_SUN,
      },
      meta: {
        designation: des,
        fullName,
        aAu,
        qAu: qKm / AU_KM,
        eccentricity: e,
        inclinationDeg: Number(b.i),
        nodeDeg: Number(b.om),
        argpDeg: Number(b.w),
        meanAnomalyDeg: Number(b.ma),
        periodDays: (2 * Math.PI * Math.sqrt((aKm * aKm * aKm) / MU_SUN)) / 86400,
        absoluteMagnitude: Number.isFinite(H) ? H : null,
        diameterKm: Number.isFinite(diameter) ? diameter : null,
        orbitClass: b.class || null,
        neo: true,
        closeApproachMs: caMs,
        closeApproachDistanceKm: distKm,
        closeApproachLunarDistances: distKm != null ? distKm / LUNAR_DISTANCE_KM : null,
        relativeSpeedKmS: Number.isFinite(Number(a.v_rel)) ? Number(a.v_rel) : null,
        approx: false,
        approxFields: [],
        why:
          'The orbit is JPL’s fit to real observations. Where it is along that orbit is ' +
          'computed here from those elements, so the position is inferred, not measured. ' +
          'It is in this layer because JPL’s close-approach table lists it passing within ' +
          'ten lunar distances.',
      },
    });
  }
  return out;
}


// =================================================================================================
// Exoplanets (spec 0028 step 4): the NASA Exoplanet Archive's pscomppars table, as CSV
// =================================================================================================

const LY_PER_PC = 3.2615637771674333;
const LY_KM_EXO = 9460730472580.8;
const OBLIQUITY_RAD = 23.4392911 * (Math.PI / 180);

/** Split one CSV line honouring double quotes ("Radial Velocity", "K2-18 b"). */
export function splitCsvLine(line) {
  const out = [];
  let cur = '';
  let q = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (q) {
      if (ch === '"') {
        if (line[i + 1] === '"') { cur += '"'; i++; } else q = false;
      } else cur += ch;
    } else if (ch === '"') q = true;
    else if (ch === ',') { out.push(cur); cur = ''; }
    else cur += ch;
  }
  out.push(cur);
  return out;
}

/**
 * RA/Dec (degrees) and a distance (parsecs) -> a heliocentric position in km on the ecliptic J2000
 * axes of `sun-inertial` -- the same rotation scripts/build-stars3d.py applies, so a planet lands
 * on its star.
 */
export function skyToSunInertialKm(raDeg, decDeg, distPc) {
  const ra = raDeg * (Math.PI / 180);
  const dec = decDeg * (Math.PI / 180);
  const r = distPc * LY_PER_PC * LY_KM_EXO;
  const x = Math.cos(dec) * Math.cos(ra);
  const y = Math.cos(dec) * Math.sin(ra);
  const z = Math.sin(dec);
  const ce = Math.cos(OBLIQUITY_RAD), se = Math.sin(OBLIQUITY_RAD);
  return { x: x * r, y: (y * ce + z * se) * r, z: (-y * se + z * ce) * r };
}

/**
 * The archive's CSV -> one `static` record per planet, placed AT ITS STAR. A planet's orbit is
 * a few au across; at the nearest exoplanet that is 0.7 arcseconds and at every zoom this app
 * draws it is far below one pixel, so the star's position is the planet's to well under a pixel
 * and the position is `measured`. The card says the planet is drawn at its star.
 *
 * Both the harvester's snapshot (13 columns) and the bundled copy (same columns, rounded, with a
 * leading `#` line saying its date) parse here; columns are read by header name.
 *
 * @param {string} text
 * @param {{asOf?: string, live?: string}} [opts]  the bundled copy's date, stamped on every record; or the snapshot's day
 */
export function parseExoplanets(text, opts = {}) {
  if (typeof text !== 'string') return [];
  const lines = text.split(/\r?\n/).filter((l) => l.trim() && !l.startsWith('#'));
  if (!lines.length) return [];
  let asOf = opts.asOf || null;
  const dated = text.match(/^#.*as of (\d{4}-\d{2}-\d{2})/m);
  if (!asOf && dated) asOf = dated[1];
  const header = splitCsvLine(lines[0]).map((h) => h.trim());
  const col = (name) => header.indexOf(name);
  const iName = col('pl_name'), iHost = col('hostname'), iRa = col('ra'), iDec = col('dec'), iDist = col('sy_dist');
  if (iName < 0 || iHost < 0 || iRa < 0 || iDec < 0 || iDist < 0) return [];
  const iRade = col('pl_rade'), iMass = col('pl_bmasse'), iPer = col('pl_orbper'), iYear = col('disc_year');
  const iMethod = col('discoverymethod'), iTeff = col('st_teff'), iSrad = col('st_rad'), iSpect = col('st_spectype');
  // The Archive's limit flags (review 2026-11-16): 1 = the number is an UPPER LIMIT, -1 = a lower limit, 0 or
  // blank = a value. 225 of the table's masses are upper limits (HD 10180 g "3 375 Earths"), and a card that
  // prints one as a mass is wrong by two orders of magnitude. A copy written before the columns were asked
  // for has none, and its numbers stay unlabelled until the next weekly read.
  const iMassLim = col('pl_bmasselim'), iRadLim = col('pl_radelim');
  const limit = (f, i) => { const v = i < 0 ? NaN : parseFloat(f[i]); return v === 1 ? 'upper' : v === -1 ? 'lower' : null; };
  const num = (f, i) => { if (i < 0) return null; const v = parseFloat(f[i]); return Number.isFinite(v) ? v : null; };
  const out = [];
  for (let k = 1; k < lines.length; k++) {
    const f = splitCsvLine(lines[k]);
    const name = (f[iName] || '').trim();
    const host = (f[iHost] || '').trim();
    const ra = num(f, iRa), dec = num(f, iDec), distPc = num(f, iDist);
    if (!name || ra === null || dec === null || distPc === null || distPc <= 0) continue;
    const pos = skyToSunInertialKm(ra, dec, distPc);
    const year = num(f, iYear);
    out.push({
      id: 'exo-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
      name,
      klass: 'exoplanet',
      layer: 'exoplanets',
      propagator: 'static',
      frame: 'sun-inertial',
      pos,
      cls: 'measured',
      meta: {
        host,
        distLy: Math.round(distPc * LY_PER_PC * 100) / 100,
        radiusEarths: num(f, iRade),
        massEarths: num(f, iMass),
        massLimit: limit(f, iMassLim),
        radiusLimit: limit(f, iRadLim),
        periodDays: num(f, iPer),
        discYear: year === null ? null : Math.round(year),
        method: (iMethod >= 0 ? f[iMethod] : '').trim() || null,
        starTeffK: num(f, iTeff),
        starRadiusSuns: num(f, iSrad),
        starSpect: (iSpect >= 0 ? f[iSpect] : '').trim() || null,
        aliases: host ? [host] : [],
        asOf,
        drawnAtStar: true,
        liveAsOf: opts.live, // b200-s1-fixes (forge #88): the harvester's snapshot of that day, not the packed copy
        cite: asOf ? `NASA Exoplanet Archive (pscomppars), copy as of ${asOf}` : 'NASA Exoplanet Archive (pscomppars)',
      },
    });
  }
  return out;
}


// =================================================================================================
// Deep-sky objects (spec 0028 step 5): site/data/dso.json from scripts/build-dso.py
// =================================================================================================

/**
 * One `static` record per object that has a SOURCED distance. The file already holds positions in
 * light-years on the sun-inertial axes; this only turns them into km and hangs the card's facts
 * on `meta`. A size in light-years is derived from the apparent major axis and the distance --
 * small-angle, which for a 3 degree galaxy is good to a part in a thousand.
 */
// A deep-sky object drawn as a SHAPE rather than a mark must say what the shape is, in the same
// words the Milky Way's record uses (data/layers.js). scene/galaxy.js ANDROMEDA holds the numbers.
const GATHERED = 'its catalogued stars are each drawn in their measured direction but gathered at ' +
  'this one distance, because the catalogue\u2019s distances to single stars scatter by more ' +
  'than the cluster is deep; their depth inside it is not measured, and a few may be stars in ' +
  'front or behind';
const DSO_DRAWN = {
  m31: {
    drawsAs: 'variant',
    // Her own model since spec 0075 stage d (scene/deep/spiral.js, registry/deepsky-heroes/m31.yaml).
    drawnName: 'Andromeda, as a model of her own measured shape',
    departure: 'tilted as measured, 77\u00b0 with the north-west edge nearest; her bulge, disc, ' +
      'ring and dust rings follow published measurements, her arms\u2019 exact shape and her stars ' +
      'are ours: points standing for light, not a map of her stars. Not yet reviewed by an astronomer',
  },
  // The Triangulum Galaxy, a model of its own shape since spec 0075 stage d (registry/deepsky-heroes/m33.yaml).
  m33: {
    drawsAs: 'variant',
    drawnName: 'the Triangulum Galaxy, as a model of its measured shape',
    departure: 'tilted 56\u00b0 as measured, with NGC 604 where it is; its arms and stars are ours. ' +
      'Not yet reviewed by an astronomer',
  },
  // ANDROMEDA'S TWO BRIGHT COMPANIONS (public #385). They were two unnamed dots beside her: the
  // Messier table calls them "Andromeda Satellite #1" and "#2", which is nobody's name for them,
  // and a Messier row carries no `why`, so nothing named them on the map. They go by their
  // Messier numbers, they say why they are worth naming, and scene/dsoglow.js SHAPED draws each as
  // an ellipse of OpenNGC's own axes (read 2026-10-08), which their cards say in these words.
  m32: {
    name: 'M32',
    why: 'One of the Andromeda Galaxy\u2019s two bright satellite galaxies, an elliptical.',
    drawsAs: 'variant',
    drawnName: 'M32, as an ellipse',
    departure: 'a soft glow 7.74\u2032 by 4.86\u2032 turned 170\u00b0 east of north, as OpenNGC lists it, ' +
      'seen flat from our side; not a picture of it',
  },
  m110: {
    name: 'M110',
    why: 'One of the Andromeda Galaxy\u2019s two bright satellite galaxies, an elliptical.',
    drawsAs: 'variant',
    drawnName: 'M110, as an ellipse',
    departure: 'a soft glow 16.22\u2032 by 9.59\u2032 turned 170\u00b0 east of north, as OpenNGC lists it, ' +
      'seen flat from our side; not a picture of it',
  },
  // The Pleiades' catalogued stars are gathered at the cluster's distance (scene/clusters.js): the
  // card's "drawn as" line gains this sentence (ui/cards.js appends a row's own `departure`).
  m45: { departure: GATHERED },
  // The Beehive and the Southern Pleiades, the same way (public #424).
  m44: { departure: GATHERED },
  'ic-2602': { departure: GATHERED },
  // end to end: we stand beside it, so its angle says little; met broadside from beyond it, just above its plane (scene axes)
  'radcliffe-wave': { sizeLy: 8900, from: { x: 0.16, y: 0.567, z: -0.808 } },
};

/** Minor over major, for a galaxy the catalogue measures as clearly longer than wide (under 0.8) with its angle; else null. */
export function ellipseRatio(o) {
  if (!o || o.typeCode !== 'G' || !(o.majAxArcmin > 0) || !(o.minAxArcmin > 0) || !Number.isFinite(o.posAngDeg)) return null;
  const r = o.minAxArcmin / o.majAxArcmin;
  return r >= 0.05 && r < 0.8 ? r : null;
}

export function parseDso(doc) {
  const list = doc && Array.isArray(doc.objects) ? doc.objects : [];
  const out = [];
  for (const o of list) {
    if (!o || !Array.isArray(o.posLy) || !Number.isFinite(o.posLy[0]) || !(o.distLy > 0)) continue;
    const sizeLy = Number.isFinite(o.majAxArcmin) ? Math.round(o.distLy * (o.majAxArcmin / 60) * (Math.PI / 180) * 10) / 10 : null;
    const aliases = [];
    if (o.messier != null) aliases.push(`M${o.messier}`, `Messier ${o.messier}`);
    if (o.designation) aliases.push(o.designation, o.designation.replace(/\s+/g, ''));
    if (o.common && o.name !== o.common) aliases.push(o.common);
    // A row drawn as a shape may also say what it is called (DSO_DRAWN): the table's name stays an alias.
    const { name: ownName, ...drawn } = DSO_DRAWN[o.id] || {};
    // A galaxy whose catalogue gives a minor axis and a position angle and is visibly not round is drawn as the
    // ellipse it measures (scene/dsoglow.js glowFor, internal #166); the card says so in the words M32's does.
    const shapeRatio = ellipseRatio(o);
    if (shapeRatio && !DSO_DRAWN[o.id]) {
      drawn.drawsAs = 'variant';
      drawn.drawnName = `${o.common || o.name}, as an ellipse`;
      drawn.departure = `a soft glow ${o.majAxArcmin}\u2032 by ${o.minAxArcmin}\u2032 turned ${o.posAngDeg}\u00b0 east of north, as OpenNGC lists it, seen flat from our side; not a picture of it`;
    }
    out.push({
      id: `dso-${o.id}`,
      name: ownName || o.common || o.name,
      klass: 'dso',
      layer: 'deep-sky',
      propagator: 'static',
      frame: 'sun-inertial',
      pos: { x: o.posLy[0] * LY_KM_EXO, y: o.posLy[1] * LY_KM_EXO, z: o.posLy[2] * LY_KM_EXO },
      cls: 'measured',
      meta: {
        messier: o.messier ?? null,
        designation: o.designation || null,
        kind: o.kind || 'other',
        typeCode: o.typeCode || null,
        typeText: o.typeText || null,
        hubble: o.hubble || null,
        con: o.con || null,
        distLy: o.distLy,
        distLyLow: o.distLyLow ?? null,
        distLyHigh: o.distLyHigh ?? null,
        sizeLy,
        majAxArcmin: o.majAxArcmin ?? null,
        minAxArcmin: o.minAxArcmin ?? null,
        posAngDeg: Number.isFinite(o.posAngDeg) ? o.posAngDeg : null,
        mag: o.vmag ?? null,
        why: o.why || null,
        distanceSource: o.distanceSource || null,
        // A Messier row's position is OpenNGC's and its distance the table's; a hand row took both from
        // the one page it names, and must not credit OpenNGC for a position it did not use.
        cite: o.positionSource && o.positionSource !== 'OpenNGC'
          ? (o.distanceSource && o.distanceSource !== o.positionSource ? `Position: ${o.positionSource}; distance: ${o.distanceSource}` : `Position and distance: ${o.positionSource}`)
          : `Position: OpenNGC (CC BY-SA 4.0); distance: ${o.distanceSource || 'as the row says'}`,
        // The object model (internal spec 0075 task 2; scripts/build-dso.py): what it is inside, how its
        // distance was found, how it is turned, its shape, and what is drawn for it. `cls` above stays
        // the class of its POSITION; `drawn` is the class of its PICTURE.
        parent: o.parent ? `dso-${o.parent}` : null,
        distance: o.distance && o.distance.method ? { method: o.distance.method, source: o.distance.source || null, read: o.distance.read || null } : null,
        orientation: o.orientation || null,
        morphology: o.morphology || null,
        drawnClasses: Array.isArray(o.drawn) ? o.drawn.slice() : ['illustration'],
        aliases,
        ...drawn,
      },
    });
  }
  return out;
}

// =================================================================================================
// GDACS tropical cyclones (2026-09-28)
// =================================================================================================
//
// MEASURED 2026-09-28 against registry/sources.yaml gdacs-tc (tests/fixtures/harvest/gdacs_tc.json
// is that answer, verbatim). One GeoJSON Point per storm, and three things about it that decide
// this parser:
//
//  * The point is the centre at the storm's LATEST advisory, `todate` (UTC, written without a Z).
//    Checked against GDACS's own track for NOLO-26: its `current: true` row is 17.7 N 163.1 W at
//    28 Sep 21:00, the point and `todate` here.
//  * `severitydata` is two different things in one field. Its TEXT's first words are the status at
//    the latest advisory ("Tropical Storm", "Hurricane/Typhoon > 74 mph", "Tropical Depression").
//    Its NUMBER is the highest wind anywhere on the track, observed OR FORECAST: RACHEL-26 read
//    "Tropical Storm (maximum wind speed of 157 km/h)" while every advisory it had had was 56-83 km/h
//    and 157 km/h was the forecast for 3 Oct (GDACS timeline, read 2026-09-28). The wind now is only
//    in that per-storm timeline, 167-520 kB each, which a page will not fetch for every storm. So the
//    card prints the status as the status and the number as "the strongest on its track, including
//    the forecast", which is what it is.
//  * `iscurrent` stays "true" for storms that ended days ago (GONZALO-26: last advisory 26 Sep 21:00,
//    still "true" on the 28th). What is happening now is decided by the advisory's age instead.

/** A storm whose last advisory is older than this has stopped being advised on: over, or nearly. */
export const STORM_CURRENT_MS = 12 * 3600 * 1000;
/**
 * The window of APP time a storm's marker is drawn in, around its advisory. The position is where
 * the centre was at that moment; storms move 10-40 km/h, so six hours before it the centre was a
 * glyph's width away, and twelve after it the next advisory is overdue. Outside it the marker is
 * not drawn at all (propagate/fixed.js validFromMs/validToMs), rather than drawn where it was not.
 */
export const STORM_BEFORE_MS = 6 * 3600 * 1000;
export const STORM_AFTER_MS = 12 * 3600 * 1000;

/**
 * NHC's Saffir-Simpson wind scale, 1-minute sustained wind, in km/h (nhc.noaa.gov/aboutsshws.php,
 * the km/h column). GDACS's winds are the advising agency's 1-minute winds for NOAA and JTWC.
 */
const SAFFIR_SIMPSON_KMH = [[252, 5], [209, 4], [178, 3], [154, 2], [119, 1]];

/**
 * Saffir-Simpson category 0 to 5 from a sustained wind in km/h (category 1 starts at 119 km/h,
 * category 5 at 252); 0 below that, `null` when the wind is not a finite number.
 * `saffirSimpson(118)` is 0, `saffirSimpson(119)` is 1, `saffirSimpson(NaN)` is `null`.
 */
export function saffirSimpson(windKmh) {
  if (!Number.isFinite(windKmh)) return null;
  for (const [min, cat] of SAFFIR_SIMPSON_KMH) if (windKmh >= min) return cat;
  return 0;
}

/**
 * What a storm of hurricane strength is called where it is. The WMO's regional names: typhoon in
 * the north-west Pacific (100 E to 180), hurricane in the North Atlantic and the north-east and
 * central Pacific, cyclone everywhere else (the North Indian Ocean and the whole southern
 * hemisphere).
 */
export function basinWord(latDeg, lonDeg) {
  if (!(latDeg >= 0)) return 'cyclone';
  if (lonDeg >= 100 && lonDeg <= 180) return 'typhoon';
  if (lonDeg >= 30 && lonDeg < 100) return 'cyclone';
  return 'hurricane';
}

/** The status words that open GDACS's severity text, as a key: see the header of this section. */
export function stormStatus(text) {
  const s = String(text || '');
  if (/hurricane|typhoon/i.test(s)) return 'hurricane';
  if (/tropical storm/i.test(s)) return 'storm';
  if (/depression/i.test(s)) return 'depression';
  return null;
}

/**
 * "NOLO-26" -> "Nolo", "BANG-LANG-26" -> "Bang-Lang", "TWO-C-26" -> "Two-C". A system not yet named is GDACS's number in its
 * season, "02-20262027" (the 2026-27 south-west Indian Ocean season's second): "Tropical Cyclone 02", as the advisories
 * write it, never the raw id on the globe (2.0.0 look finding 15).
 */
export function stormName(eventname) {
  const base = String(eventname || '').trim().replace(/-\d{2}$/, '').replace(/^(\d\d?)-\d{8}$/, 'Tropical Cyclone $1');
  if (!base) return null;
  return base.toLowerCase().replace(/(^|[-\s])([a-z])/g, (_, sep, c) => sep + c.toUpperCase());
}

/** GDACS dates carry no zone; they are UTC (NOLO-26's 21:00 is NHC's 2100 UTC advisory). */
function gdacsUtcMs(s) {
  if (!s) return NaN;
  const text = String(s);
  return Date.parse(/[zZ]|[+-]\d\d:?\d\d$/.test(text) ? text : text + 'Z');
}

/**
 * @param {Object|string} json  the GDACS FeatureCollection, or its text
 * @param {{nowMs?: number}} [opts]  WALL time: which storms are advised on NOW. Omit it to keep all.
 * @returns {Array<Object>} Records: klass 'storm', propagator 'fixed', frame 'earth-fixed'
 */
export function parseGdacsCyclones(json, opts = {}) {
  let doc = json;
  if (typeof doc === 'string') {
    try { doc = JSON.parse(doc); } catch { return []; }
  }
  const features = doc && Array.isArray(doc.features) ? doc.features : [];
  const out = [];
  const seen = new Set();
  for (const f of features) {
    const p = (f && f.properties) || {};
    if (p.eventtype && p.eventtype !== 'TC') continue;
    const g = f.geometry || {};
    const c = g.type === 'Point' && Array.isArray(g.coordinates) ? g.coordinates : null;
    if (!c) continue;
    const lonDeg = Number(c[0]);
    const latDeg = Number(c[1]);
    if (!Number.isFinite(latDeg) || !Number.isFinite(lonDeg) || Math.abs(latDeg) > 90) continue;
    const advisoryMs = gdacsUtcMs(p.todate);
    if (!Number.isFinite(advisoryMs)) continue;
    if (Number.isFinite(opts.nowMs) && Math.abs(opts.nowMs - advisoryMs) > STORM_CURRENT_MS) continue;
    const id = `storm-gdacs-${p.eventid}`;
    if (seen.has(id)) continue;
    seen.add(id);
    const sev = p.severitydata || {};
    const top = Number(sev.severity);
    const unit = String(sev.severityunit || '').toLowerCase();
    const trackMaxKmh = Number.isFinite(top) && (unit === 'km/h' || unit === '') ? top : null;
    const text = String(sev.severitytext || '');
    const status = stormStatus(text);
    out.push({
      id,
      name: stormName(p.eventname) || String(p.name || 'Tropical cyclone'),
      layer: 'storms',
      klass: 'storm',
      propagator: 'fixed',
      frame: 'earth-fixed',
      cls: 'measured',
      epoch: advisoryMs,
      source: 'gdacs-tc',
      fixed: { latRad: latDeg * DEG, lonRad: lonDeg * DEG, altKm: 0 },
      validFromMs: advisoryMs - STORM_BEFORE_MS,
      validToMs: advisoryMs + STORM_AFTER_MS,
      meta: {
        latDeg,
        lonDeg,
        advisoryMs,
        firstAdvisoryMs: gdacsUtcMs(p.fromdate),
        gdacsName: String(p.eventname || ''),
        eventId: p.eventid,
        episodeId: p.episodeid,
        // At the latest advisory: 'hurricane' (hurricane or typhoon strength), 'storm', 'depression'.
        status,
        trackMaxWindKmh: trackMaxKmh,
        trackMaxCategory: trackMaxKmh !== null ? saffirSimpson(trackMaxKmh) : null,
        basinWord: basinWord(latDeg, lonDeg),
        alertLevel: p.alertlevel ? String(p.alertlevel).toLowerCase() : null,
        agency: p.source ? String(p.source) : null,
        country: p.country ? String(p.country) : null,
        reportUrl: p.url && p.url.report ? String(p.url.report) : null,
      },
    });
  }
  return out;
}

// =================================================================================================
// Launch Library 2 — how many people are aboard each station (2026-11-16)
// =================================================================================================
//
// The "People in space" Right now line (ui/explore.js) and the sentence's crew clause read the
// publisher's own headcount, `onboard_crew`, from the stations answer the station card already
// reads (registry/sources.yaml ll2-stations; tests/fixtures/harvest/ll2_stations.json is that
// answer). Until 2026-11-16 this was Open Notify's astros.json, whose body had not changed since
// mid-2024 (nine names on the ISS that had long since landed) while answering 200 every hour:
// the source is retired. Not a layer -- there is nothing here to draw -- so this returns a plain
// station id -> count map, not records. data/crew.js parseStations reads the same field for the
// card; this one is here because the Explore panel is on the boot path and crew.js is not.

/**
 * @param {*} body
 * @returns {Record<string, number>|null} a count per Launch Library station id ("4" the ISS,
 *   "18" Tiangong); null for anything that is not the shape the API documents, or with no count.
 */
export function parseStationHeadcount(body) {
  let doc = body;
  if (typeof doc === 'string') {
    try { doc = JSON.parse(doc); } catch { return null; }
  }
  if (!doc || typeof doc !== 'object' || !Array.isArray(doc.results)) return null;
  const byStation = {};
  for (const s of doc.results) {
    if (!s || !Number.isFinite(s.id) || !Number.isFinite(s.onboard_crew) || s.onboard_crew < 0) continue;
    byStation[String(s.id)] = s.onboard_crew;
  }
  return Object.keys(byStation).length ? byStation : null;
}
