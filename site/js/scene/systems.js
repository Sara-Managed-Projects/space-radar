// scene/systems.js -- a star and its planets at the system's own scale (spec 0040, 2026-09-23).
//
// Contract: createSystems(scene, ctx) -> { enter(stageId), leave(), update(tMs, camera), active,
//   records(), drawnPositionOf(id, out), pickAll(ndcX, ndcY, camera, viewport, limit),
//   subjectFor(record), stageOfRecord(record), framingDistanceUnits(stageId), lightScene(out),
//   setScaleRing(on), hostRecordFor(record), pending(record), load(), stats(), dispose() }
// and, for the systems nobody typed (internal #466): registerSystems(), loadIndex(), loadTable().
// and the pure parts, exported for tests/test_systems.mjs: planetPosition(), systemBasis(),
// hostPositionKm(), illustrativePhase(), keplerMismatch(), floorRadiusUnits(), systemOfRecordId().
//
// WHY A STAGE OF ITS OWN. The map places six thousand planets around other stars AT their stars (spec 0028
// step 4): 1 au at 10 parsecs is a tenth of an arcsecond, so on the stellar rung a planet and its star
// are one point and the card says so. A tour of a system needs the one thing the ladder cannot give:
// the star and its planets drawn at the system's own scale. One unit is 100 000 km here
// (scene/stage.js), the origin is the host star, and nothing of the Solar System is drawn.
//
// THE PLANETS ARE THE EXOPLANET LAYER'S OWN RECORDS. This file draws the same `exo-...` ids the layer
// already holds, at the place their orbit puts them; main.js hides that layer's glyphs on a system
// stage, and picking, labels, the trip and the card all ask drawnPositionOf() here. One planet, one
// card.
//
// WHAT IS MEASURED AND WHAT IS NOT, which the card prints (COPY.trip.systemLine):
//   - sizes: the star's radius and each planet's, true, with the one-pixel floor #214 set for moons
//     (MOON_VIEW.MIN_ANGULAR_RADIUS_RAD, measured from the camera) so a planet 0.3 px across in the
//     whole-system shot is a dot rather than nothing;
//   - orbits: circles of the Archive's semi-major axis, run at its period (the seven TRAPPIST-1
//     eccentricities are 0.005 to 0.010, a hundredth of a radius, below a pixel in every shot here);
//   - the place on the orbit: REAL when the row has a transit time. A transit is the planet crossing
//     the line from its star to us, so at that instant it is on the star-Earth line on the near side,
//     and it goes round from there at its period. Without one, illustrativePhase() hashes the id so
//     the picture is stable and never claims to be a measurement;
//   - the orbit's orientation: NOT KNOWN beyond this. A transiting planet's orbit is seen edge-on,
//     so the plane is drawn containing our line of sight, as a transit requires; how far it is
//     turned about that line (its position angle on the sky) nobody has measured, and it is drawn
//     level with the ecliptic. The card says the tilt is illustrative;
//   - colours: the star's from its temperature (starfield.js kelvinToRgb, the path the stars use),
//     the planets' one neutral tint. Nothing is known of their surfaces;
//   - A FACE, where the device can draw one (internal #466, 2026-10-08): scene/exoface.js gives
//     each planet a drawn surface worked out from its row -- its class from radius and mass, its
//     climate from its star's light -- with every feature imagined and the planet LABELLED so:
//     an on-canvas tag "Artist's impression" under the disc, and the card's line from
//     faceLineOf(). The module is fetched when a system's stage is entered, never at boot; the
//     neutral ball above is what is drawn until it lands, on a connection that saves data, and
//     for good once the frame latch has tripped.
//
// COST. Nothing at boot but the origin registration below. Geometry is built when a system stage is
// entered and disposed when it is left: one star sphere, one corona sprite, seven planet spheres and
// seven rings, 8 928 triangles for TRAPPIST-1 (stats(), under spec 0040's 10 000).

import * as THREE from '../../vendor/three.module.min.js';
import { stage, STAGES, setSystemOrigin, registerSystemStage, SUN_INERTIAL } from './stage.js';
import { worldMaterial, coronaSprite, MOON_VIEW } from './worlds.js';
import { kelvinToRgb } from './starfield.js';
import { skyToSunInertialKm } from '../data/parsers.js';
import { SYSTEMS } from '../data/systems.js';
import { COPY } from '../copy/en.js';

export const AU_KM = 149597870.7; // IAU 2012 B2, exactly
// The IAU 2015 B3 nominal solar radius, and the Earth's mean radius: the Archive gives radii in
// these units ("Earth radius", "Solar radius") without saying which Earth radius; the mean and the
// equatorial differ by 0.1 %, a thousandth of a planet already drawn one pixel wide.
export const SUN_RADIUS_KM = 695700;
export const EARTH_RADIUS_KM = 6371.0;
const DAY_MS = 86400000;
const JD_UNIX_EPOCH = 2440587.5;
// Mercury's semi-major axis, 57.909 million km (NASA planetary fact sheet,
// https://nssdc.gsfc.nasa.gov/planetary/factsheet/, read 2026-09-23): 0.387 au. The last stop of the
// trip draws a dashed ring this size around the star, labelled as Mercury's orbit, for scale.
export const MERCURY_A_AU = 57.909e6 / AU_KM;

/** The floor, from the camera: a ball is never drawn under one pixel of radius (#214's rule). */
export const SYSTEM_VIEW = { MIN_ANGULAR_RADIUS_RAD: MOON_VIEW.MIN_ANGULAR_RADIUS_RAD };

// Geometry, chosen against the 10 000-triangle budget: 48 x 24 for the star (it can fill the
// screen), 32 x 16 for a planet (it is framed at eight radii at the closest, a quarter of the screen).
const STAR_SEGMENTS = [48, 24];
const PLANET_SEGMENTS = [32, 16];
const RING_SEGMENTS = 256;
const RING_OPACITY = 0.18;
/** The two suns' own orbits: fainter than the planets' rings (binaryOrbitPoints). */
const PAIR_LOOP_OPACITY = 0.12;
const PLANET_TINT = 0xb9b2a6; // a neutral warm grey: nothing is known of these surfaces

/**
 * A PLANET SEEN FROM WHOLE-SYSTEM SCALE IS MARKED, NOT ENLARGED (public #1713). Its disc is drawn at its true size with
 * the one-pixel floor (floorRadiusUnits), and from the distance that shows its orbit that is a dark speck nobody finds:
 * Kepler-16 b could not be seen on its own ring. So a lit dot MARK_PX across (CSS pixels, at any distance) is drawn where
 * the planet is, in one Points draw call for the system, and fades out between MARK_FADE_PX[0] and [1] of the disc's
 * drawn radius, so up close only the disc itself is left. The disc keeps its true size; the card says what the dot is
 * (COPY.starSystem.planetMarkValue).
 */
export const MARK_PX = 6;
export const MARK_FADE_PX = [1.5, 3];
/** The marker's share, 1 to 0, for a disc drawn `radiusPx` in radius. */
export function markShare(radiusPx) {
  if (!(radiusPx > MARK_FADE_PX[0])) return 1;
  if (radiusPx >= MARK_FADE_PX[1]) return 0;
  const x = (radiusPx - MARK_FADE_PX[0]) / (MARK_FADE_PX[1] - MARK_FADE_PX[0]);
  return 1 - x * x * (3 - 2 * x);
}
function markTexture() {
  if (typeof document === 'undefined' || !document.createElement) return null;
  const n = 32;
  const c = document.createElement('canvas');
  c.width = c.height = n;
  const g = c.getContext('2d');
  if (!g) return null;
  const grad = g.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.55, 'rgba(255,255,255,0.9)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, n, n);
  return new THREE.CanvasTexture(c);
}
const PICK_PX = 24;

// --- the pure parts ------------------------------------------------------------------------------

const BY_ID = new Map();
const BY_STAGE = new Map();
const MEMBER = new Map();
const BY_NAME = new Map();
const nameKey = (text) => String(text || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

/**
 * Make these rows the systems the map knows. Called three times at most: with data/systems.js at
 * import (TRAPPIST-1, typed, on the first visit), with data/systems-index.js when the exoplanet table
 * lands (who has a stage, loadIndex below), and with data/systems-table.js the first time one of
 * them is asked for (the rows in full, loadTable). A later row of the same id replaces the earlier.
 * `full: false` is an index row: it has a stage, an origin and members, and nothing to draw yet.
 */
export function registerSystems(rows, full = true) {
  for (const s of rows || []) {
    if (!s || !s.id) continue;
    s.full = full;
    registerSystemStage(s.id);
    BY_ID.set(s.id, s);
    BY_STAGE.set(s.stage, s);
    MEMBER.set(s.hostId, { system: s, planet: null });
    for (const p of s.planets) MEMBER.set(p.id, { system: s, planet: p });
    // A binary's second star (companionRecord): known by id from the index on, so a link or a card can find its stage.
    if (s.binary) MEMBER.set(companionIdOf(s), { system: s, planet: null, companion: true });
    for (const n of [s.host, s.display, ...(s.aliases || [])]) if (n) BY_NAME.set(nameKey(n), s);
    setSystemOrigin(s.stage, hostPositionKm(s));
  }
}

let indexLoad = null;
let tableLoad = null;
/** Who has a stage (data/systems-index.js). Resolves to the index rows; [] when it cannot be had. */
export function loadIndex() {
  if (!indexLoad) {
    indexLoad = import('../data/systems-index.js')
      .then((m) => {
        const rows = m.SYSTEM_INDEX.filter((s) => !BY_ID.has(s.id));
        registerSystems(rows, false);
        return rows;
      })
      .catch((err) => { console.warn('the star systems\' index did not load', err); indexLoad = null; return []; });
  }
  return indexLoad;
}

/** The rows in full, and what is drawn from them beyond a star and its planets (scene/systemextras.js). */
let extras = null;
export function loadTable() {
  if (!tableLoad) {
    tableLoad = Promise.all([import('../data/systems-table.js'), import('./systemextras.js')])
      .then(([m, x]) => { registerSystems(m.SYSTEMS_TABLE, true); extras = x; return true; })
      .catch((err) => { console.warn('the star systems did not load', err); tableLoad = null; return false; });
  }
  return tableLoad;
}

/** Does this record's system still wait for its rows? (main.js select() loads them, then selects.) */
export function systemPending(record) {
  const m = record && systemOfRecordId(record.id);
  return !!(m && !m.system.full);
}

/** The system a plain star record IS the host of, by its name ("Proxima Centauri" in HYG), or null. */
export function systemOfStarName(record) {
  if (!record || record.klass !== 'star' || MEMBER.has(record.id)) return null;
  return BY_NAME.get(nameKey(record.name)) || null;
}

// The card's words for a planet that is drawn with a face RIGHT NOW (scene/exoface.js faceLabel):
// filled when faces go on, emptied when they come off, so the card never calls a neutral ball an
// artist's impression. ui/cards.js systemLine() reads it.
const FACE_LINES = new Map();
/** "Artist's impression. Measured: 1.1 Earth radii, a 6.1-day year. The surface is imagined.", or null. */
export function faceLineOf(id) {
  return FACE_LINES.get(id) || null;
}

/** {system, planet} for a record id that belongs to a system (planet null for the host), else null. */
export function systemOfRecordId(id) {
  return MEMBER.get(id) || null;
}

/**
 * THE SECOND STAR AS A RECORD (public #1713). A circumbinary pair's companion (registry/systems-binaries.yaml) was drawn
 * and never named: no label, no card, nothing to tap. Its record is built from the binary's row when its system's stage
 * is entered: `companion-<system id>`, a star, named for the system with "B" (the host is "A" on that stage, nameOnStage),
 * at the system's place, with its measured mass, radius and temperature and the papers they were read from.
 */
export function companionIdOf(system) {
  return system && system.binary ? `companion-${system.id}` : null;
}
export function companionRecord(system, host) {
  const id = companionIdOf(system);
  if (!id) return null;
  const b = system.binary;
  const c = b.companion;
  const hm = (host && host.meta) || {};
  return {
    id,
    name: `${system.display} B`,
    klass: 'star',
    // The Star systems layer, as its host's: a layer without geometry (noModel), so the selection is not given a stand-in model
    // (scene/heroes.js fell back to a satellite bus for a record with no layer: the first picture drew one at B).
    layer: 'systems',
    propagator: 'static',
    frame: SUN_INERTIAL,
    pos: hostPositionKm(system),
    cls: 'measured',
    meta: {
      named: true,
      // Its place is worked out from the pair's orbit round A, not measured on its own (COPY.cls.companionOrbit).
      clsLine: 'companionOrbit',
      companionOf: system.hostId,
      systemId: system.id,
      distLy: Number.isFinite(hm.distLy) ? hm.distLy : system.hostSky ? system.hostSky.distPc * 3.26156 : null,
      radiusSuns: c.radiusSuns,   // its card's own rows say it (ui/systemcard.js companionRows), not the catalogue star's
      massSuns: c.massSuns,
      teffK: c.teffK,
      teffFrom: c.teffFrom || 'measured',
      binaryOrbit: { ...b.orbit },
      shares: binaryShares(b),
      sources: (b.sources || []).map((x) => ({ what: x.what, url: x.url })),
    },
  };
}

/** Where a second star is met from: eight of its own radii (the planets' rule), in its stage's units. */
export function companionArrivalUnits(system) {
  const c = system && system.binary && system.binary.companion;
  const unit = system && STAGES[system.stage] ? STAGES[system.stage].unitKm : 0;
  return c && unit > 0 ? (c.radiusSuns * SUN_RADIUS_KM * 8) / unit : null;
}

export function systemForStage(stageId) {
  return BY_STAGE.get(stageId) || null;
}

/**
 * THE SECOND STARS, FOR THE SEARCH BOX (ui/search.js; the lead's review of public #1715): "Kepler-16 B" found only the
 * planet Kepler-16 b, because a companion is a record of its stage, not of a layer. One light entry per binary known so
 * far (the index on), named as companionRecord() names it, with its host's place; ui/search.js swaps it for the real
 * record (recordById) when it is chosen. Not a layer's record: nothing draws, counts or picks these.
 */
export function companionSearchRecords() {
  const out = [];
  for (const s of BY_ID.values()) {
    const id = companionIdOf(s);
    if (!id) continue;
    out.push({ id, name: `${s.display || s.host} B`, klass: 'star', layer: 'systems', propagator: 'static', frame: 'sun-inertial', pos: hostPositionKm(s), cls: 'inferred', meta: { system: s.id, stageId: s.stage, companionOf: s.hostId, searchOnly: true } });
  }
  return out;
}

/** The host star's heliocentric position, km, sun-inertial: the planets' own row of the table. */
export function hostPositionKm(system) {
  const h = system.hostSky;
  return skyToSunInertialKm(h.raDeg, h.decDeg, h.distPc);
}

/**
 * The orbit plane, as two unit vectors in sun-inertial: `u` from the star toward us (a transit is the
 * planet on this line), `v` level with the ecliptic and square to it, and `n = u x v` the plane's
 * normal. The Earth's 1 au from the Sun is 4e-7 rad at TRAPPIST-1's 12.4 pc; the Sun stands for it.
 */
export function systemBasis(hostKm) {
  const r = Math.hypot(hostKm.x, hostKm.y, hostKm.z);
  const u = { x: -hostKm.x / r, y: -hostKm.y / r, z: -hostKm.z / r };
  // v = z_ecliptic x u, normalised: horizontal, so the plane is as level as the line of sight lets it be.
  let vx = -u.y, vy = u.x;
  const vl = Math.hypot(vx, vy);
  if (vl < 1e-9) { vx = 1; vy = 0; } else { vx /= vl; vy /= vl; }
  const v = { x: vx, y: vy, z: 0 };
  const n = { x: u.y * v.z - u.z * v.y, y: u.z * v.x - u.x * v.z, z: u.x * v.y - u.y * v.x };
  return { u, v, n };
}

/** A stable angle in [0, 2 pi) from an id: the illustrative phase of a planet with no transit time. */
export function illustrativePhase(id) {
  let h = 2166136261;
  const s = String(id);
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return ((h >>> 0) / 4294967296) * 2 * Math.PI;
}

/** Is this planet's place on its orbit a measurement (a transit time) or an illustration? */
export function phaseIsMeasured(planet) {
  return Number.isFinite(planet && planet.transitMidJd);
}

/**
 * Where a planet is at `tMs`, km from its star, sun-inertial axes, on a circle of `aAu` in the plane
 * systemBasis() gives. At the transit instant it is on +u: between the star and us.
 * @returns {{x:number, y:number, z:number}}
 */
export function planetPosition(planet, tMs, basis, out = { x: 0, y: 0, z: 0 }) {
  const P = planet.periodDays * DAY_MS;
  const measured = phaseIsMeasured(planet);
  const t0 = measured ? (planet.transitMidJd - JD_UNIX_EPOCH) * DAY_MS : 0;
  const phase0 = measured ? 0 : illustrativePhase(planet.id);
  // The fraction of a lap, reduced before it becomes an angle: ten years of TRAPPIST-1 b is 2 400
  // laps, and an angle that large keeps fewer good digits than the fraction does.
  let f = (tMs - t0) / P;
  f -= Math.floor(f);
  const th = phase0 + 2 * Math.PI * f;
  const a = planet.aAu * AU_KM;
  const c = Math.cos(th) * a, s = Math.sin(th) * a;
  const { u, v } = basis;
  out.x = c * u.x + s * v.x;
  out.y = c * u.y + s * v.y;
  out.z = c * u.z + s * v.z;
  return out;
}

/**
 * TWO SUNS (internal #475; registry/systems-binaries.yaml). Where the companion star is, relative to
 * the primary, as the two components of the binary's orbit in the plane systemBasis() gives, au:
 * `along` on +u (toward us) and `across` on +v, plus the separation `r`. Kepler's equation for the
 * relative orbit, at `tMs`; psi = true anomaly + omega, and in the papers' convention the primary is
 * eclipsed (the companion in front, on +u) when sin(psi) = 1, so along = r sin(psi); the orbit turns
 * the way the planets do, so across = -r cos(psi). `omegaRad` or `omegaDeg` as the row has it.
 * @returns {{along:number, across:number, r:number}}
 */
export function binaryRelative(binary, tMs, out = { along: 0, across: 0, r: 0 }) {
  const o = binary.orbit;
  const e = o.eccentricity;
  const w = Number.isFinite(o.omegaRad) ? o.omegaRad : (o.omegaDeg * Math.PI) / 180;
  const jd = tMs / DAY_MS + JD_UNIX_EPOCH;
  // The fraction of a lap since periastron, reduced before it becomes an angle (as planetPosition does).
  let f = (jd - o.periastronJd) / o.periodDays;
  f -= Math.floor(f);
  const M = 2 * Math.PI * f;
  let E = M + e * Math.sin(M);
  for (let i = 0; i < 12; i += 1) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  const nu = 2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(E / 2), Math.sqrt(1 - e) * Math.cos(E / 2));
  const r = o.aAu * (1 - e * Math.cos(E));
  const psi = nu + w;
  out.along = r * Math.sin(psi);
  out.across = -r * Math.cos(psi);
  out.r = r;
  return out;
}

/**
 * THE PAIR'S OWN ORBIT DRAWN (public #1713, part 3). The relative orbit of a binary (registry/systems-binaries.yaml:
 * period, a, e, omega, periastron, as binaryRelative() uses them), one lap, sampled evenly in the eccentric anomaly so
 * periastron is drawn as finely as apastron: `n` points { along, across }, AU, in the plane systemBasis() gives. Each
 * star's path about the barycentre is this ellipse scaled by its share (binaryShares): the companion's by fA, the
 * primary's by -fB. Pure, for tests/test_system_binary_orbits.mjs.
 */
export const PAIR_LOOP_POINTS = 180;
export function binaryOrbitPoints(binary, n = PAIR_LOOP_POINTS) {
  const o = binary.orbit;
  const e = o.eccentricity;
  const w = Number.isFinite(o.omegaRad) ? o.omegaRad : (o.omegaDeg * Math.PI) / 180;
  const out = [];
  for (let i = 0; i < n; i += 1) {
    const E = (i / n) * 2 * Math.PI;
    const nu = 2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(E / 2), Math.sqrt(1 - e) * Math.cos(E / 2));
    const r = o.aAu * (1 - e * Math.cos(E));
    const psi = nu + w;
    out.push({ along: r * Math.sin(psi), across: -r * Math.cos(psi) });
  }
  return out;
}

/**
 * One star's loop as vertices about the barycentre, scene units: the relative orbit (binaryOrbitPoints) in the plane's
 * `u`, `v`, at `k` scene units an AU, scaled by the star's `share` (fA for the companion, -fB for the primary), the same
 * mapping binaryOffsetInto() places the stars by. Pure, for the test.
 */
export function pairLoopVertices(points, basisScene, k, share) {
  const { u, v } = basisScene;
  const arr = new Float32Array(points.length * 3);
  points.forEach((q, i) => {
    arr[i * 3] = (q.along * u.x + q.across * v.x) * k * share;
    arr[i * 3 + 1] = (q.along * u.y + q.across * v.y) * k * share;
    arr[i * 3 + 2] = (q.along * u.z + q.across * v.z) * k * share;
  });
  return arr;
}

/** The pair's shares of the separation about the barycentre: the primary sits `fB` of it away, the companion `fA`. */
export function binaryShares(binary) {
  const a = binary.primary.massSuns;
  const b = binary.companion.massSuns;
  return { fA: a / (a + b), fB: b / (a + b) };
}

/** The star's radius in km; 0 when the table has none (it is then a point of light, and the card says so). */
export function starRadiusKm(system) {
  const r = system && system.star ? system.star.radiusSuns : null;
  return Number.isFinite(r) && r > 0 ? r * SUN_RADIUS_KM : 0;
}

/** A planet's radius in km, and whether it is a default: the size of the Earth, when none is known. */
export function planetRadiusKm(planet) {
  const r = planet ? planet.radiusEarths : null;
  return Number.isFinite(r) && r > 0 ? r * EARTH_RADIUS_KM : EARTH_RADIUS_KM;
}

/** Kepler's third law: a^3 / P^2 (au, years) against the star's mass, as a signed fraction. */
export function keplerMismatch(planet, massSuns) {
  const pYr = planet.periodDays / 365.25;
  return (planet.aAu ** 3 / (pYr * pYr)) / massSuns - 1;
}

/** A radius in units, never under the one-pixel floor from a camera `viewUnits` away. */
export function floorRadiusUnits(trueUnits, viewUnits) {
  return Math.max(trueUnits, viewUnits * SYSTEM_VIEW.MIN_ANGULAR_RADIUS_RAD);
}

/**
 * THE STAR'S GLOW FLOOR (internal #476). At whole-system scale the star is the one-pixel floor, and a red
 * dwarf's colour cannot be read in a pixel. Its glow (the sprite on the star, in the star's colour) is
 * therefore never narrower than GLOW_FLOOR_X floors across in radius; the card says it is drawn wider.
 * Returns the sprite's scale in the star's own radii (the sprite is the star mesh's child), never under
 * the 4.5 it has always had.
 */
export const GLOW_FLOOR_X = 6;
export const GLOW_BASE_SCALE = 4.5;
export function glowScale(drawnRadiusUnits, viewUnits) {
  if (!(drawnRadiusUnits > 0) || !(viewUnits > 0)) return GLOW_BASE_SCALE;
  const wantRadius = GLOW_FLOOR_X * viewUnits * SYSTEM_VIEW.MIN_ANGULAR_RADIUS_RAD;
  return Math.max(GLOW_BASE_SCALE, (2 * wantRadius) / drawnRadiusUnits);
}

/** How far out a camera must sit, in units, to hold a circle of `radiusUnits` seen at co-latitude `polar`. */
export function fitDistanceUnits(radiusUnits, fovDeg, aspect, polar = 0, fill = 0.85) {
  const halfV = Math.tan((fovDeg * Math.PI) / 360);
  const halfH = halfV * aspect;
  // Seen from `polar` off the orbit's axis, the circle is an ellipse cos(polar) as tall as it is wide,
  // and its near edge is r sin(polar) closer to the camera than the star, so it is drawn larger:
  // measured 2026-09-23 at 1280 x 800, the outer ring ran off the bottom of the frame until the
  // near edge was counted (the far edge only makes it smaller).
  const nearer = radiusUnits * Math.sin(polar);
  const needH = radiusUnits / (fill * halfH) + nearer;
  const needV = (radiusUnits * Math.max(Math.cos(polar), 0.2)) / (fill * halfV) + nearer;
  return Math.max(needH, needV);
}

// Every system's origin, registered once: a star forty light-years away does not move at any clock
// rate this app runs (scene/stage.js setSystemOrigin says why this is not per tick).
registerSystems(SYSTEMS, true);

// --- the drawing ---------------------------------------------------------------------------------

function cssColour(name, fallback) {
  try {
    const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return v || fallback;
  } catch {
    return fallback;
  }
}

function ringGeometry(radiusUnits, basisScene) {
  const pts = new Float32Array(RING_SEGMENTS * 3);
  const { u, v } = basisScene;
  for (let i = 0; i < RING_SEGMENTS; i++) {
    const th = (i / RING_SEGMENTS) * 2 * Math.PI;
    const c = Math.cos(th) * radiusUnits, s = Math.sin(th) * radiusUnits;
    pts[i * 3] = c * u.x + s * v.x;
    pts[i * 3 + 1] = c * u.y + s * v.y;
    pts[i * 3 + 2] = c * u.z + s * v.z;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pts, 3));
  return g;
}

function textSprite(text, colour) {
  if (typeof document === 'undefined' || !document.createElement) return null;
  const canvas = document.createElement('canvas');
  const px = 28;
  const c2 = canvas.getContext('2d');
  if (!c2) return null;
  c2.font = `${px}px system-ui, -apple-system, sans-serif`;
  const w = Math.ceil(c2.measureText(text).width) + 16;
  canvas.width = w; canvas.height = px + 16;
  const c = canvas.getContext('2d');
  c.font = `${px}px system-ui, -apple-system, sans-serif`;
  c.fillStyle = colour;
  c.textBaseline = 'middle';
  c.fillText(text, 8, canvas.height / 2);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, sizeAttenuation: false }));
  // sizeAttenuation off: the scale is a fraction of the view's height, whatever the distance, set
  // per frame (update) so a phone held upright, twice as tall as it is wide, does not print it twice
  // as large. Centred over its point on the ring: measured 2026-09-23 at 390 x 844, a label hung to
  // the right of the ring's far point ran off the screen at "for s".
  sprite.userData.aspect = canvas.width / canvas.height;
  sprite.center.set(0.5, 0);
  return sprite;
}

export function createSystems(scene, ctx = {}) {
  const group = new THREE.Group();
  group.name = 'systems';
  group.visible = false;
  scene.add(group);

  let current = null; // { system, basis, basisScene, starMesh, planets: [{planet, mesh}], rings, mercury }
  let layerOn = true;
  let scaleRingOn = false;
  const _v = new THREE.Vector3();
  const _p = new THREE.Vector3();
  const _q = new THREE.Vector3();
  const _km = { x: 0, y: 0, z: 0 };
  const _off = { x: 0, y: 0, z: 0 };

  function sceneDir(d) {
    // sun-inertial axes -> scene axes, the stage's remap (x, z, -y). A direction has no origin.
    return { x: d.x, y: d.z, z: -d.y };
  }

  function build(system) {
    const hostKm = hostPositionKm(system);
    const basis = systemBasis(hostKm);
    const basisScene = { u: sceneDir(basis.u), v: sceneDir(basis.v) };
    const unit = stage.unitKm;
    // A star with no temperature in the table (a pulsar) is drawn white, and its card says so.
    const rgb = Number.isFinite(system.star.teffK) ? kelvinToRgb(system.star.teffK) : [1, 1, 1];
    const starColour = new THREE.Color().setRGB(rgb[0], rgb[1], rgb[2], THREE.SRGBColorSpace);

    const starMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1, STAR_SEGMENTS[0], STAR_SEGMENTS[1]),
      new THREE.MeshBasicMaterial({ color: starColour, toneMapped: false }),
    );
    starMesh.name = `systems:${system.hostId}`;
    starMesh.userData.recordId = system.hostId;
    starMesh.userData.trueRadiusUnits = starRadiusKm(system) / unit;
    const halo = coronaSprite();
    if (halo) { halo.material.color = starColour.clone(); starMesh.add(halo); starMesh.userData.halo = halo; }
    group.add(starMesh);
    // The second sun of a circumbinary pair: drawn, not picked (it is no record of the catalogue).
    let companionMesh = null;
    if (system.binary) {
      const c = system.binary.companion;
      const crgb = kelvinToRgb(c.teffK);
      const ccol = new THREE.Color().setRGB(crgb[0], crgb[1], crgb[2], THREE.SRGBColorSpace);
      companionMesh = new THREE.Mesh(new THREE.SphereGeometry(1, STAR_SEGMENTS[0], STAR_SEGMENTS[1]), new THREE.MeshBasicMaterial({ color: ccol, toneMapped: false }));
      companionMesh.name = `systems:companion:${system.hostId}`;
      companionMesh.userData.trueRadiusUnits = c.radiusSuns * SUN_RADIUS_KM / unit;
      const chalo = coronaSprite();
      if (chalo) { chalo.material.color = ccol.clone(); companionMesh.add(chalo); companionMesh.userData.halo = chalo; }
      group.add(companionMesh);
    }

    const ringColour = new THREE.Color(cssColour('--sr-text-dim', '#9aa4b2'));
    const rings = [];
    const planets = [];
    for (const planet of system.planets) {
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, PLANET_SEGMENTS[0], PLANET_SEGMENTS[1]), worldMaterial(null, PLANET_TINT));
      mesh.name = `systems:${planet.id}`;
      mesh.userData.recordId = planet.id;
      mesh.userData.trueRadiusUnits = planetRadiusKm(planet) / unit;
      group.add(mesh);
      planets.push({ planet, mesh });
      const ring = new THREE.LineLoop(
        ringGeometry((planet.aAu * AU_KM) / unit, basisScene),
        new THREE.LineBasicMaterial({ color: ringColour, transparent: true, opacity: RING_OPACITY, depthWrite: false }),
      );
      ring.name = `systems:ring:${planet.id}`;
      group.add(ring);
      rings.push(ring);
    }

    // The two suns' own orbits about the barycentre (binaryOrbitPoints): each star moves along its loop. Fainter than the
    // planets' rings, which are the paths a visitor follows; placed at the barycentre each frame, as the rings are.
    const pairLoops = [];
    if (system.binary) {
      const pts = binaryOrbitPoints(system.binary);
      const { fA, fB } = binaryShares(system.binary);
      const k = AU_KM / unit;
      for (const [share, name] of [[fA, 'companion'], [-fB, 'primary']]) {
        const arr = pairLoopVertices(pts, basisScene, k, share);
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.BufferAttribute(arr, 3));
        const loop = new THREE.LineLoop(g, new THREE.LineBasicMaterial({ color: ringColour, transparent: true, opacity: PAIR_LOOP_OPACITY, depthWrite: false }));
        loop.name = `systems:pair:${name}`;
        group.add(loop);
        pairLoops.push(loop);
      }
    }

    // Mercury's orbit, for scale: dashed, so it reads as a different kind of line from the real ones.
    const mercuryGeom = ringGeometry((MERCURY_A_AU * AU_KM) / unit, basisScene);
    const mercury = new THREE.LineLoop(
      mercuryGeom,
      new THREE.LineDashedMaterial({ color: ringColour, transparent: true, opacity: 0.55, dashSize: 6, gapSize: 5, depthWrite: false }),
    );
    mercury.computeLineDistances();
    mercury.name = 'systems:mercury-ring';
    mercury.visible = false;
    const label = textSprite(COPY.systems.mercuryRing, cssColour('--sr-text-dim', '#9aa4b2'));
    if (label) {
      label.name = 'systems:mercury-label';
      const r = (MERCURY_A_AU * AU_KM) / unit;
      // On the ring, on the side away from us, so it does not sit on the planets.
      label.position.set(-basisScene.u.x * r, -basisScene.u.y * r, -basisScene.u.z * r);
      mercury.add(label);
    }
    group.add(mercury);

    // The planets' marks (MARK_PX): one point each, coloured per frame by how far each disc is under the fade.
    const markGeo = new THREE.BufferGeometry();
    markGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(planets.length * 3), 3));
    markGeo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(planets.length * 3), 3));
    const marks = new THREE.Points(markGeo, new THREE.PointsMaterial({
      size: MARK_PX, sizeAttenuation: false, vertexColors: true, map: markTexture(), transparent: true,
      depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
    }));
    marks.name = 'systems:marks';
    marks.frustumCulled = false;
    marks.userData.colour = new THREE.Color(cssColour('--sr-text', '#e8ecf2'));
    group.add(marks);
    const hostRec = typeof ctx.recordById === 'function' ? ctx.recordById(system.hostId) : null;
    const built = { system, hostKm, basis, basisScene, starMesh, companionMesh, companionRecord: companionRecord(system, hostRec), pairLoops, planets, rings, mercury, marks, extra: null };
    // The star's surface by its kind (scene/starsphere.js, the stars-next package): fetched on the first system entered, never at
    // boot; until then, and for a star with no temperature, the plain ball. Under the frame latch it draws its tier-0 path.
    if (Number.isFinite(system.star.teffK) && !(ctx.latch && ctx.latch.latched)) {
      import('./starsphere.js').then((m) => {
        if (built.starLook || !built.starMesh.parent) return;
        const sl = m.createStarSphereMaterial(THREE, { ...system.star, spect: system.hostSky && system.hostSky.spect, id: system.hostId }, { rgb, tier: () => (ctx.latch && ctx.latch.latched ? 0 : ctx.quality ? ctx.quality.tier : 1) });
        built.starMesh.material.dispose();
        built.starMesh.material = sl.material;
        built.starLook = sl;
      }).catch((e) => console.warn('the star\'s surface did not load', e));
    }
    // The habitable-zone band and our own planets' orbits for scale (scene/systemextras.js): only
    // for a generated row, which is the only kind that carries a computed zone.
    if (extras && system.zone !== undefined) built.extra = extras.decorate(built, group, { unit, textSprite, cssColour, ringGeometry });
    return built;
  }

  // --- faces (scene/exoface.js) -------------------------------------------------------------------
  // Fetched when a system is built; each planet's mesh is dressed in place, so its position, its
  // scale, the picking and the one-pixel floor are all untouched. `toon` keeps what it wore.
  let facesAsked = null;
  const facesWanted = () => typeof document !== 'undefined' && !!ctx.renderer
    && !(ctx.latch && ctx.latch.latched)
    && !(typeof navigator !== 'undefined' && navigator.connection && navigator.connection.saveData === true);
  function wantFaces(built) {
    if (!facesWanted() || built.faced) return;
    (facesAsked || (facesAsked = import('./exoface.js'))).then((m) => {
      if (current !== built || built.faced || !facesWanted()) return;
      const tier = ctx.quality && Number.isFinite(ctx.quality.tier) ? ctx.quality.tier : 1;
      const n = built.basisScene;
      built.north = new THREE.Vector3().crossVectors(new THREE.Vector3(n.u.x, n.u.y, n.u.z), new THREE.Vector3(n.v.x, n.v.y, n.v.z)).normalize();
      for (const entry of built.planets) {
        // A generated row knows how the planet was found (internal #466): the face then tells a
        // radius forecast from a mass apart from a mass forecast from a radius.
        const row = m.rowOf(entry.planet, built.system.star);
        if (entry.planet.method) row.method = entry.planet.method;
        const face = m.faceFor(row);
        entry.toon = { geometry: entry.mesh.geometry, material: entry.mesh.material };
        entry.face = m.applyFace(entry.mesh, face, { tier });
        FACE_LINES.set(entry.planet.id, entry.face.label.line);
      }
      built.faced = true;
      window.dispatchEvent(new CustomEvent('sr:faces', { detail: { system: built.system.id, tier } }));
    }).catch((e) => { facesAsked = null; console.warn('the planets keep their neutral look', e); });
  }
  function dropFaces(built, restore) {
    if (!built || !built.faced) return;
    for (const entry of built.planets) {
      if (!entry.face) continue;
      entry.face.dispose();
      entry.face = null;
      if (restore) { entry.mesh.geometry = entry.toon.geometry; entry.mesh.material = entry.toon.material; } else { entry.toon.geometry.dispose(); entry.toon.material.dispose(); }
      entry.toon = null;
      FACE_LINES.delete(entry.planet.id);
    }
    built.faced = false;
  }

  function disposeCurrent() {
    if (!current) return;
    dropFaces(current, false);
    group.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) {
        if (o.material.map) o.material.map.dispose();
        o.material.dispose();
      }
    });
    group.clear();
    current = null;
  }

  function enter(stageId) {
    const system = systemForStage(stageId);
    if (!system) { leave(); return false; }
    if (current && current.system === system) return true;
    disposeCurrent();
    // An index row has nothing to draw yet: its rows are fetched, and it is built when they land
    // if this is still its stage (a link straight to the stage, or a Back, gets here before select()).
    if (!system.full) {
      loadTable().then((ok) => { if (ok && stage.worldId === stageId) enter(stageId); });
      return false;
    }
    current = build(system);
    wantFaces(current);
    applyVisibility();
    return true;
  }

  function leave() {
    disposeCurrent();
    group.visible = false;
  }

  function isActive() {
    return !!current && stage.worldId === current.system.stage;
  }

  function applyVisibility() {
    group.visible = isActive() && layerOn;
    if (current) current.mercury.visible = scaleRingOn;
  }

  function setVisible(on) { layerOn = on !== false; applyVisibility(); }
  function setScaleRing(on) { scaleRingOn = !!on; applyVisibility(); }

  /** Scene position of a member of the active system, or null. */
  /** The system's barycentre in the scene: where the rings, the band and the light are centred. */
  function barycentreInto(out) {
    return stage.toSceneInto(current.hostKm, SUN_INERTIAL, out);
  }

  /** The second sun's offset from the first, scene units, now (the binary's orbit in basisScene). */
  const _relNow = { along: 0, across: 0, r: 0 };
  function binaryOffsetInto(out) {
    binaryRelative(current.system.binary, stage.tMs, _relNow);
    const k = AU_KM / stage.unitKm;
    const { u, v } = current.basisScene;
    return out.set((_relNow.along * u.x + _relNow.across * v.x) * k, (_relNow.along * u.y + _relNow.across * v.y) * k, (_relNow.along * u.z + _relNow.across * v.z) * k);
  }

  const _off2 = new THREE.Vector3();
  function drawnPositionOf(id, out = new THREE.Vector3()) {
    if (!isActive()) return null;
    if (id === current.system.hostId) {
      barycentreInto(out);
      // A CIRCUMBINARY HOST IS DRAWN OFF THE BARYCENTRE, on the far side of it from its companion
      // (update() below). Asked for "where is the host", the answer was the barycentre: the camera
      // that followed it, the brackets and the label stood on empty space while the star went
      // round them once a binary period (Kepler-16: 41 days, a few seconds at a trip's rate).
      if (current.companionMesh) out.addScaledVector(binaryOffsetInto(_off2), -binaryShares(current.system.binary).fB);
      return out;
    }
    if (current.companionRecord && id === current.companionRecord.id && current.companionMesh) {
      barycentreInto(out);
      return out.addScaledVector(binaryOffsetInto(_off2), binaryShares(current.system.binary).fA);
    }
    const hit = current.planets.find((x) => x.planet.id === id);
    if (!hit) return null;
    planetPosition(hit.planet, stage.tMs, current.basis, _off);
    _km.x = current.hostKm.x + _off.x; _km.y = current.hostKm.y + _off.y; _km.z = current.hostKm.z + _off.z;
    return stage.toSceneInto(_km, SUN_INERTIAL, out);
  }

  // MERCURY'S RING IS A STOP'S, NOT THE STAGE'S (spec 0040 req 7, stop 11). A trip stop may say
  // `mercury_ring: true` (registry/tours.yaml; check_registry.py allows it only on a system stage),
  // and the ring is drawn while that stop is up and never otherwise. Read from the trip's own state,
  // by stop id, so ui/trip.js carries no knowledge of it.
  let tripWatched = false;
  function watchTrip() {
    if (tripWatched || !ctx.trip || typeof ctx.trip.onChange !== 'function') return;
    tripWatched = true;
    const phases = new Set(['veil', 'flight', 'settle', 'dwell', 'held', 'paused']);
    ctx.trip.onChange((st) => {
      let on = false;
      if (st && st.tourId && st.stopId && phases.has(st.phase)) {
        const tours = typeof ctx.trip.tours === 'function' ? ctx.trip.tours() : [];
        const tour = tours.find((x) => x.id === st.tourId);
        const stop = tour && tour.stops.find((x) => x.id === st.stopId);
        on = !!(stop && stop.mercury_ring);
      }
      setScaleRing(on);
    });
  }

  function update(tMs, camera) {
    watchTrip();
    applyVisibility();
    if (!group.visible || !current) return;
    const cam = camera || ctx.camera;
    // The frame latch is the one way down (scene/quality.js): the neutral balls come back, for good.
    if (current.faced && ctx.latch && ctx.latch.latched) dropFaces(current, true);
    const faceTime = current.faced ? performance.now() / 1000 : 0;
    const viewportH = current.faced && ctx.renderer ? ctx.renderer.domElement.clientHeight || 800 : 800;
    const star = current.starMesh;
    barycentreInto(_p);
    // The origin is the barycentre. With two suns each sits on the far side of it from the other, in
    // inverse proportion to its mass; the planets' light and the rings are about the barycentre.
    let camStar;
    if (current.companionMesh) {
      const bin = current.system.binary;
      const { fA, fB } = binaryShares(bin);
      binaryOffsetInto(_q);
      const comp = current.companionMesh;
      comp.position.copy(_p).addScaledVector(_q, fA);
      comp.scale.setScalar(floorRadiusUnits(comp.userData.trueRadiusUnits, cam ? cam.position.distanceTo(comp.position) : 0));
      if (comp.userData.halo) comp.userData.halo.scale.setScalar(glowScale(comp.scale.x, cam ? cam.position.distanceTo(comp.position) : 0));
      star.position.copy(_p).addScaledVector(_q, -fB);
      camStar = cam ? cam.position.distanceTo(star.position) : 0;
    } else {
      star.position.copy(_p);
      camStar = cam ? cam.position.distanceTo(_p) : 0;
    }
    star.scale.setScalar(floorRadiusUnits(star.userData.trueRadiusUnits, camStar));
    if (star.userData.halo) star.userData.halo.scale.setScalar(glowScale(star.scale.x, camStar));
    if (current.starLook) current.starLook.update(star, cam, ctx.renderer);
    for (const ring of current.rings) ring.position.copy(_p);
    for (const loop of current.pairLoops || []) loop.position.copy(_p);
    current.mercury.position.copy(_p);
    const label = current.mercury.getObjectByName('systems:mercury-label');
    if (label && cam && current.mercury.visible) {
      const h = 0.03 * Math.min(1, (cam.aspect || 1) * 1.5);
      label.scale.set(h * label.userData.aspect, h, 1);
      // On the far side of the ring from the camera, which is its top edge on the screen: a fixed
      // point on the ring sat under the desktop card or off a phone's edge as the camera turned.
      const { u, v } = current.basisScene;
      _v.copy(cam.position).sub(_p);
      const a = _v.x * u.x + _v.y * u.y + _v.z * u.z;
      const b = _v.x * v.x + _v.y * v.y + _v.z * v.z;
      const l = Math.hypot(a, b) || 1;
      const r = (MERCURY_A_AU * AU_KM) / stage.unitKm;
      label.position.set(-(a * u.x + b * v.x) / l * r, -(a * u.y + b * v.y) / l * r, -(a * u.z + b * v.z) / l * r);
    }
    if (current.extra) extras.update(current, cam, _p, overlay);
    const marks = current.marks;
    const mPos = marks ? marks.geometry.getAttribute('position') : null;
    const mCol = marks ? marks.geometry.getAttribute('color') : null;
    const pxPerRad = cam && ctx.renderer ? (ctx.renderer.domElement.clientHeight || 800) / (((cam.fov || 45) * Math.PI) / 180) : 0;
    current.planets.forEach(({ planet, mesh }, i) => {
      if (!drawnPositionOf(planet.id, _v)) { mesh.visible = false; if (mCol) mCol.setXYZ(i, 0, 0, 0); return; }
      mesh.visible = true;
      mesh.position.copy(_v);
      const view = cam ? cam.position.distanceTo(_v) : 0;
      mesh.scale.setScalar(floorRadiusUnits(mesh.userData.trueRadiusUnits, view));
      if (mPos) {
        // From the TRUE radius: the floor is a pixel only on an 800 px screen, and on a tall one the floored disc
        // measured over MARK_FADE_PX[0] and put its own dot out at whole-system scale (review).
        const k = pxPerRad > 0 && view > 0 ? markShare((mesh.userData.trueRadiusUnits / view) * pxPerRad) : 1;
        const c = marks.userData.colour;
        // Just in front of the disc, toward the camera: at the disc's centre its depth hid the dot's middle.
        const lift = view > 0 ? Math.min(1, (mesh.scale.x * 1.05) / view) : 0;
        if (cam && lift > 0) mPos.setXYZ(i, _v.x + (cam.position.x - _v.x) * lift, _v.y + (cam.position.y - _v.y) * lift, _v.z + (cam.position.z - _v.z) * lift);
        else mPos.setXYZ(i, _v.x, _v.y, _v.z);
        mCol.setXYZ(i, c.r * k, c.g * k, c.b * k);
      }
      // Lit by its own star: the direction from the planet to the star, in scene axes.
      const u = mesh.material.uniforms && mesh.material.uniforms.uSunDir;
      if (u) u.value.copy(_p).sub(_v).normalize();
    });
    if (mPos) { mPos.needsUpdate = true; mCol.needsUpdate = true; }
    if (current.faced) {
      const still = !!(typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      for (const entry of current.planets) {
        if (entry.face && entry.mesh.visible) entry.face.update({ camera: cam, north: current.north, timeS: faceTime, viewportH, still });
      }
    }
  }

  function memberRecords() {
    if (!current) return [];
    const byId = typeof ctx.recordById === 'function' ? ctx.recordById : () => null;
    const out = [];
    const host = byId(current.system.hostId);
    if (host) out.push(host);
    if (current.companionRecord) out.push(current.companionRecord);
    for (const { planet } of current.planets) {
      const r = byId(planet.id);
      if (r) out.push(r);
    }
    return out;
  }

  /** The members drawn right now, as records: the host and its planets, when the stage is theirs. */
  function records() {
    return isActive() && group.visible ? memberRecords() : [];
  }

  const _m = new THREE.Matrix4();
  function pickAll(ndcX, ndcY, camera, viewport, limit = 6, reachPx = PICK_PX) {
    if (!isActive() || !group.visible || !camera || !viewport) return [];
    camera.updateMatrixWorld();
    _m.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    const out = [];
    const halfW = viewport.w * 0.5, halfH = viewport.h * 0.5;
    const pxPerRad = viewport.h / ((camera.fov * Math.PI) / 180);
    for (const rec of memberRecords()) {
      const p = drawnPositionOf(rec.id, _v);
      if (!p) continue;
      const dist = camera.position.distanceTo(p);
      const mesh = rec.id === current.system.hostId ? current.starMesh
        : current.companionRecord && rec.id === current.companionRecord.id ? current.companionMesh
          : (current.planets.find((x) => x.planet.id === rec.id) || {}).mesh;
      const radiusPx = mesh ? (mesh.scale.x / Math.max(dist, 1e-9)) * pxPerRad : 0;
      p.applyMatrix4(_m);
      if (p.z > 1 || p.z < -1) continue;
      const px = Math.hypot((p.x - ndcX) * halfW, (p.y - ndcY) * halfH);
      if (px > Math.max(reachPx, radiusPx + 8)) continue;
      out.push({ record: rec, px: Math.max(0, px - radiusPx), score: Math.max(0, px - radiusPx), sx: (p.x + 1) * halfW, sy: (1 - p.y) * halfH, depth: dist });
    }
    out.sort((a, b) => a.px - b.px);
    return out.slice(0, Math.max(1, limit));
  }

  /** The system stage a record is drawn on, or null: a planet with a system row, or its host. */
  /** The second star's record while its system is the stage (main.js recordById asks), else null. */
  function recordById(id) {
    if (current && current.companionRecord && current.companionRecord.id === id) return current.companionRecord;
    // Off its stage (a link, a bookmark, a card left open after the stage was left): built from the table, or the
    // table asked for and null until it lands (main.js openAt waits for load()).
    const m = MEMBER.get(id);
    if (!m || !m.companion) return null;
    if (!m.system.full) { loadTable(); return null; }
    if (!companionCache.has(id)) {
      const byId = typeof ctx.recordById === 'function' ? ctx.recordById : () => null;
      companionCache.set(id, companionRecord(m.system, byId(m.system.hostId)));
    }
    return companionCache.get(id);
  }
  const companionCache = new Map();
  /** The drawn radius of a member (host, second star or planet) on its stage, scene units; 0 when it is not drawn. */
  function drawnRadiusUnits(id) {
    if (!isActive()) return 0;
    if (id === current.system.hostId) return current.starMesh.scale.x;
    if (current.companionRecord && id === current.companionRecord.id && current.companionMesh) return current.companionMesh.scale.x;
    const hit = current.planets.find((x) => x.planet.id === id);
    return hit ? hit.mesh.scale.x : 0;
  }
  /** A star's name on its system's stage: "Kepler-16 A" for a circumbinary host, the companion's own; else null. */
  function nameOnStage(id) {
    if (!isActive() || !current.companionRecord) return null;
    if (id === current.system.hostId) return `${current.system.display} A`;
    return id === current.companionRecord.id ? current.companionRecord.name : null;
  }

  function stageOfRecord(record) {
    // A system whose rows have not landed has no stage to go to yet (main.js select() fetches them).
    const m = record && systemOfRecordId(record.id);
    return m && m.system.full ? m.system.stage : null;
  }

  /**
   * The record to select in place of this one, or null. A star of the catalogue that IS a system's
   * host ("Proxima Centauri" from HYG) stands for that system's own star record, so choosing the
   * star anywhere flies into its system (spec 0040 req 6, one step further).
   */
  function hostRecordFor(record) {
    const s = systemOfStarName(record);
    const byId = typeof ctx.recordById === 'function' ? ctx.recordById : () => null;
    return s ? byId(s.hostId) : null;
  }

  /** How far out a camera sits to hold every orbit of the system, on this screen. */
  function framingDistanceUnits(stageId, opts = {}) {
    const system = systemForStage(stageId);
    if (!system || !system.full) return 5;
    const unitKm = STAGES[stageId].unitKm;
    // A generated system's shot also holds its habitable zone and the ring of ours that holds the
    // system, when either is near (scene/systemextras.js frameAu).
    const outer = (extras && system.zone !== undefined ? extras.frameAu(system) : Math.max(...system.planets.map((p) => p.aAu))) * AU_KM;
    const radiusKm = opts.mercury ? Math.max(outer, MERCURY_A_AU * AU_KM) : outer;
    const cam = ctx.camera;
    const fov = cam && cam.fov ? cam.fov : 45;
    const aspect = cam && cam.aspect ? cam.aspect : 1.6;
    return fitDistanceUnits(radiusKm / unitKm, fov, aspect, opts.polar ?? OVERVIEW_POLAR);
  }

  /**
   * A trip's subject for a member (ui/trip.js). Its position is the drawn one; its radius is true
   * (frame_radii frames the planet itself); its `ground` is the star, which the camera may not enter;
   * `fitKm(stop)` is the least distance at which the whole system, or Mercury's ring on the stop
   * that draws it, fits this screen; `polar` looks down on the orbits for the star's own stops.
   */
  function subjectFor(record) {
    const m = record && systemOfRecordId(record.id);
    if (!m) return null;
    const { system, planet } = m;
    const starKm = starRadiusKm(system);
    return {
      kind: 'record',
      id: record.id,
      name: record.name || record.id,
      record,
      layerId: record.layer,
      worldId: null,
      systemStage: system.stage,
      radiusKm: planet ? planetRadiusKm(planet) : starKm,
      position(tMs) {
        if (stage.worldId !== system.stage) return null;
        const out = drawnPositionOf(record.id, new THREE.Vector3());
        return out || null;
      },
      ground: {
        radiusKm: starKm,
        centre: () => (stage.worldId === system.stage ? stage.toScene(hostPositionKm(system), SUN_INERTIAL) : null),
      },
      // The host's stops are overviews: from 40 degrees off the orbits' axis the rings read as rings.
      polar: planet ? null : OVERVIEW_POLAR,
      fitKm(stop) {
        if (planet) return 0;
        return framingDistanceUnits(system.stage, { mercury: !!(stop && stop.mercury_ring) }) * STAGES[system.stage].unitKm;
      },
    };
  }

  /** The active system's star radius in units (the ground the camera rig keeps out of), or 0. */
  function starRadiusUnits() {
    return current ? current.starMesh.userData.trueRadiusUnits : 0;
  }

  /**
   * Where a plain selection parks the camera (main.js arrivalDistance): eight radii from a planet,
   * the trip's own framing, and far enough from the host to hold every orbit.
   */
  function arrivalDistanceUnits(record) {
    const m = record && systemOfRecordId(record.id);
    if (!m) return 5;
    // A second star: from eight of its own radii; the default parked the camera inside Kepler-1647 B (review).
    if (m.companion && m.system.full) return companionArrivalUnits(m.system) || framingDistanceUnits(m.system.stage);
    if (!m.planet || !m.system.full) return framingDistanceUnits(m.system.stage);
    return (planetRadiusKm(m.planet) / STAGES[m.system.stage].unitKm) * 8;
  }

  /** The light on a system stage: the host star's scene position. Null elsewhere. */
  function lightScene(out = new THREE.Vector3()) {
    if (!isActive()) return null;
    return barycentreInto(out);
  }

  /**
   * What is laid over a generated system's view on demand (internal #280): `zone`, the computed
   * habitable-zone band, and `orbits`, our own planets' orbits for scale. Both off until asked for,
   * and kept for the session, so a visitor comparing systems does not press twice. `available`
   * says which of the two a system (the one on screen, or the one named) can show.
   */
  const overlay = { zone: false, orbits: false };
  function setOverlay(part, on) {
    if (part !== 'zone' && part !== 'orbits') return false;
    overlay[part] = !!on;
    if (ctx.requestRender) ctx.requestRender();
    return overlay[part];
  }
  function overlayState(system = current ? current.system : null) {
    // From the row, not from what happens to be built: a card is painted while its system loads.
    const generated = !!(extras && system && system.zone !== undefined);
    return {
      zone: overlay.zone,
      orbits: overlay.orbits,
      available: { zone: generated && !!system.zone, orbits: generated && extras.scaleOrbits(system).length > 0 },
    };
  }

  function stats() {
    let triangles = 0;
    let meshes = 0;
    group.traverse((o) => {
      if (o.isMesh && o.geometry) {
        meshes += 1;
        const g = o.geometry;
        triangles += (g.index ? g.index.count : g.getAttribute('position').count) / 3;
      }
    });
    return { active: isActive(), system: current ? current.system.id : null, meshes, triangles, rings: current ? current.rings.length : 0, scaleRing: scaleRingOn, faced: !!(current && current.faced) };
  }

  function dispose() {
    leave();
    scene.remove(group);
  }

  return {
    enter,
    leave,
    update,
    get active() { return isActive(); },
    setVisible,
    setScaleRing,
    setOverlay,
    overlay: overlayState,
    records,
    drawnPositionOf,
    recordById,
    searchRecords: companionSearchRecords,
    nameOnStage,
    drawnRadiusUnits,
    pickAll,
    subjectFor,
    stageOfRecord,
    hostRecordFor,
    pending: systemPending,
    load: loadTable,
    framingDistanceUnits,
    arrivalDistanceUnits,
    starRadiusUnits,
    lightScene,
    stats,
    dispose,
    group,
  };
}

// The camera's co-latitude over the orbits for the whole-system shots: the same 40 degrees
// ui/trip.js looks down on the Sun's planets from (SUN_OVERVIEW_POLAR).
export const OVERVIEW_POLAR = (40 * Math.PI) / 180;
