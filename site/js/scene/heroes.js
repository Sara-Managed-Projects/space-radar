// The near half of the two-renderings rule: glyphs when far, a cartoon model when close.
//
// scene/glyphs.js draws every object as a billboarded quad. This draws the handful the camera is
// actually near -- plus whatever is selected -- as real geometry from scene/models.js.
//
// THE SCALE PROBLEM, stated once because it decides the whole design:
// at the Earth stage one scene unit is 1000 km, so the station's real 109 m is 1.09e-7 units.
// Drawn true, every object in this app is invisible; drawn at a fixed unit size, an object near
// the camera swallows the planet. So a model is scaled to a constant ANGULAR size -- it occupies
// about the same number of pixels whatever the distance -- and the card carries the real size as
// a comparison chip instead ("about the size of a football field"). docs/design-language.md calls
// this out under "Distance": never show true size; show a real-size chip.
//
// That is a drawing decision, not a lie about position: the model's CENTRE is the propagated
// position, to the metre. Only its apparent size is chosen.

import * as THREE from '../../vendor/three.module.min.js';
// THE SHAPES ARE NOT IN THE BOOT GRAPH (2026-10-06, internal #405). scene/models.js is 155 kB of
// builders and nothing on the first screen is close enough to be drawn as one: MEASURED that day, a
// first visit fetched it and built no model. It is imported when the first record wants geometry
// (update(), below) or in an idle moment after the layers settle (main.js calls warmModels), and
// until it arrives an object stays the dot it already is -- which is what a model that has not
// faded in yet looks like anyway.
let M = null;
let pickMod = null; // scene/modelpick.js: a drawn model as a pick target, fetched with the shapes it is about
let modelsAsked = null;
let modelsRetryAt = 0;
/**
 * A RECORD ON A `noModel` LAYER THAT IS DRAWN ANYWAY (2026-12-11, the 3D audit). `drawn` must be TRUE -- a small list's own model
 * (Venera 9 and 10, data/smalllists.js) -- or the record's route must name a file (Saturn's small moons in their Cassini shapes).
 * A moon's and a companion's `meta.drawn` is their card's caption, a string (data/moons.js): read as "drawn", it sent all ~385
 * minor moons to modelFor('moon'), which has no builder and drew a comms satellite. Pure; `hasFile` is the route question.
 */
export function noModelLetsThrough(record, hasFile) {
  if (!record) return false;
  if (record.meta && record.meta.drawn === true) return true;
  return !!hasFile(record);
}
// The route question is asked once a record (realModelFor walks a hundred name rows): this runs every frame for every record of
// every small no-model layer. Only a moon is let through by a file (A1: Saturn's small moons and the small-body kinds); an asteroid on
// a no-model layer (the hazardous ones) stays a mark, and data/smallbodies.js gives it no route either.
const _fileRoute = new WeakMap();
function hasFileRoute(record) {
  if (record.klass !== 'moon') return false;
  let v = _fileRoute.get(record);
  if (v === undefined) { const r = realModelFor(record); v = !!(r && r.file); _fileRoute.set(record, v); }
  return v;
}
/** The same rule for scene/heroes.js and for main.js's framing of a selected record. */
export function drawsOnNoModelLayer(record) {
  return noModelLetsThrough(record, hasFileRoute);
}

export function warmModels() {
  if (M) return Promise.resolve(M);
  const now = Date.now();
  if (!modelsAsked && now >= modelsRetryAt) {
    modelsAsked = Promise.all([import('./models.js'), import('./modelpick.js')]).then(([m, p]) => { pickMod = p; M = m; return m; }).catch((e) => {
      // Offline, or a deploy in flight: ask again in a while rather than never.
      console.warn('the model shapes did not load', e && e.message);
      modelsAsked = null;
      modelsRetryAt = Date.now() + 5000;
      return null;
    });
  }
  return modelsAsked || Promise.resolve(null);
}
import { realModelFor, loadRealModel, padVehicleShown, familyRoutesIn, wantFamilyRoutes } from './realmodels.js';
import { propagate } from '../propagate/index.js';
import { stage } from './stage.js';
import { parseFrame } from '../propagate/frames.js';
import { isGeostationary } from '../data/parsers.js';
import { modelOpacity } from './onemark.js';
import { WORLDS, earthshineAdapt } from './worlds.js';

/** How many pixels tall a hero model should read as. Big enough to see it is a thing with parts. */
const TARGET_PX = 84;
// The selected object is the one you flew across the solar system to look at, and now that the
// geometry is real there is something to look AT -- the station's trusses and radiators, Hubble's
// door, Voyager's dish and boom. 130 px showed a shape; 260 shows a machine. Exported 2026-09-23 so
// the station trip's card can say the number it is drawn at (spec 0038) without typing it.
export const SELECTED_PX = 260;

/**
 * SIZE ON SCREEN, for launches only.
 *
 * Every hero is 84 px today whatever it is, which is the deliberate decision the header states.
 * For a rocket that throws away the one comparison a beginner can actually feel: an 18 m Electron
 * and a 121 m Starship are 6.7x apart, and drawing them identically is its own small untruth.
 *
 * Drawn true, one of them is unreadable -- Electron becomes a 12 px smudge, or Starship becomes
 * 560 px and swallows half the viewport and, through the docked-vehicle test below, every
 * neighbour with it. So the ratio is COMPRESSED by a square root and clamped: a true 6.7x range
 * becomes a drawn 2.3x. Starship is visibly the biggest thing in the sky and an Electron is still
 * an object with parts.
 *
 * The square root is a compression, not a measurement, and the precise claim goes where it
 * belongs: the card's size chip carries the true metres. A record with no `meta.sizeM` -- every
 * station, satellite, probe and telescope, and any launch drawn as a generic rocket -- returns
 * exactly the constant it returns today, so nothing but the launches layer changes.
 */
const REF_M = 60; // roughly the Falcon 9 / Ariane 6 median
/** An unselected hero must be nearer the camera than this share of the camera's distance to the stage's world. */
const FOCUS_SHARE = 0.3;
/** A model's bounding circle is drawn this many times its pixel size across (MEASURED 2026-10-02, main.js). */
export const MODEL_SPAN = 1.32;
/** The share of the uncovered band a selected model's circle may fill: a little air above and below. */
const BAND_FILL = 0.9;
/**
 * The pixel size of the SELECTED model in a band `bandPx` tall (the part of the view no chrome
 * covers: scene/viewshift.js bandHeightPx). 260 wherever its 343 px circle fits; smaller in a
 * narrower band, so the phone trip's top bar and the HUD tag no longer lie across an Apollo module
 * (internal #421, #432: at 390 x 844 with the trip's sheet up the band is under 300 px). Never
 * smaller than an unselected model. Pure. No band known (0, NaN): the full size.
 */
export function selectedPixels(bandPx) {
  if (!(bandPx > 0)) return SELECTED_PX;
  return Math.max(TARGET_PX, Math.min(SELECTED_PX, Math.floor((bandPx * BAND_FILL) / MODEL_SPAN)));
}
/**
 * ON THE WAY TO IT, A MODEL IS THE SIZE IT WILL BE ON ARRIVAL (internal #340).
 *
 * The owner, 2026-11-16: "When Play on its own goes from a deep-space object to a rover on the Moon, the
 * rover is zoomed in from the beginning and flies with the camera until the Moon." A selection is drawn
 * at a constant 260 px whatever the distance (the header's rule) and is selected BEFORE the camera moves
 * (main.js select, then flyToRecord), and a thing standing on a world's ground has no altitude cap to
 * shrink it when it is far: so from the first frame of a flight the rover was 260 px tall, at the Moon's
 * place in the sky, and stayed that size all the way in.
 *
 * While the camera is flying, the pixel budget is therefore multiplied by this share: how far the camera
 * will stand from the model when the flight ends (scene/camera.js arrivalPosition), over how far it is
 * now. That is the model at ONE size in the world, the one it has on arrival, seen from the real
 * distance: a speck from the Earth, growing as the camera closes, 260 px as it stops. Never above 1: a
 * flight that backs away leaves the size alone. With no flight the share is 1 and nothing changes, so
 * the arrival look, a trip's stop and a hand on the wheel are as they were. Every flight goes through
 * the one rig, so the drift, the search, a link, the card's button, the HUD chevron, the missions, the
 * lists, the trips and the moments are all covered by this one rule.
 *
 * @param {number} dNow      camera to model now, scene units
 * @param {number} dArrival  camera to model when the flight ends; NaN or absent with no flight
 */
export function flightShare(dNow, dArrival) {
  if (!(dNow > 0) || !Number.isFinite(dArrival) || dArrival < 0) return 1;
  return Math.min(1, dArrival / dNow);
}
/** A change of the pixel budget is eased over about this long, so a model never jumps in size. */
const SIZE_EASE_MS = 140;
/**
 * The pixel size this frame, on the way from last frame's to the one wanted. A model drawn for the first
 * time (`prev` not above zero) takes the wanted size at once: there is nothing to jump from. Pure.
 * BY THE FRAME'S REAL LENGTH, up to a second: counted as 100 ms at most (the fade's cap), a renderer that
 * draws a frame a second took ten frames, ten seconds, to reach the arrival size (MEASURED 2026-11-16 on
 * the look runner: a rover read 408 px five seconds after arriving, 432 before the ease existed).
 */
export function easedPixels(prev, want, frameMs) {
  if (!(prev > 0) || !(want > 0)) return want;
  const ms = frameMs > 0 ? Math.min(frameMs, 1000) : 16;
  const next = prev + (want - prev) * (1 - Math.exp(-ms / SIZE_EASE_MS));
  return Math.abs(next - want) < 0.5 ? want : next;
}
/**
 * A MODEL SMALLER THAN ITS OWN DOT IS CARRIED BY THE DOT. The dot yields to its model (drawnOpacity), so a
 * model a few pixels across, far away on a flight or squeezed by the altitude cap, left nothing to see.
 * Below DOT_CARRIES_PX the dot stays whole; from MODEL_CARRIES_PX the model alone, as before. Pure.
 */
const DOT_CARRIES_PX = 6;
const MODEL_CARRIES_PX = 14;
export function modelShareByPixels(px) {
  if (!(px > DOT_CARRIES_PX)) return 0;
  return Math.min(1, (px - DOT_CARRIES_PX) / (MODEL_CARRIES_PX - DOT_CARRIES_PX));
}
/**
 * A SELECTED THING ON A WORLD'S GROUND, ON A NARROW SCREEN (forge #824): drawn no wider than GROUND_WIDTH_FILL of the screen,
 * so the lander and some ground round it fit between a phone's top bar and its sheet. At 390 px wide a lander was drawn at
 * 260 px, its circle 343 px across: the whole width, under the top bar's label. A screen 600 px wide and up is unchanged.
 * Pure. No width known: the band's own size.
 */
export const GROUND_WIDTH_FILL = 0.55;
export function groundSelectedPixels(bandPx, widthPx) {
  const px = selectedPixels(bandPx);
  if (!(widthPx > 0)) return px;
  return Math.max(TARGET_PX, Math.min(px, Math.floor((widthPx * GROUND_WIDTH_FILL) / MODEL_SPAN)));
}
const onGround = (record) => !!(record && record.meta && record.meta.siteShape);

function heroPixels(record, selected, selectedPx = SELECTED_PX, groundPx = selectedPx) {
  const base = selected ? (onGround(record) ? groundPx : selectedPx) : TARGET_PX;
  const m = record && record.meta && record.meta.sizeM;
  if (!Number.isFinite(m)) return base;
  return base * Math.min(1.45, Math.max(0.62, Math.sqrt(m / REF_M)));
}

/**
 * A HERO IS NEVER DRAWN BIGGER THAN ITS OWN ALTITUDE, so it cannot sink into the world it orbits.
 *
 * The constant-angular-size rule above buys readability with world size: a model's drawn radius is
 * `px * d / (h * f)`, which grows LINEARLY with how far away the camera is. Near the object that is
 * the whole point. Far from it the number runs away, and on 2026-09-17 the maintainer reported what that
 * looks like -- "in the tour with stations, stations inside the earth".
 *
 * He was looking at the opening stop of `people-in-space`, which parks 32 000 km back so that "the
 * planet reads as a planet". The trip SELECTS its subject at every stop (ui/trip.js), and a
 * selection is drawn at 260 px and skips the nearKm gate below, so at h = 800 the ISS was drawn
 * with a radius of 4 308 km. It orbits 6 791 km from the centre of a 6 371 km planet. The model
 * therefore reached 3 888 km BELOW the surface -- more than half way to the core.
 *
 * The honest ceiling is the object's own height above the ground: a spacecraft drawn no larger
 * than its altitude cannot touch the surface, whatever the camera does. CLEARANCE keeps a tenth of
 * that gap so it does not graze either. When the cap bites the model gets smaller with distance
 * again, which is what being far away is supposed to look like. MEASURED in headless Chrome at
 * 1280x800 on 2026-09-17: at that opening stop the ISS now reaches 362 km, its lowest point is
 * 253 km clear of the surface and it reads as 22 px, with the glyph -- fixed size, never wrong
 * about position -- carrying it. At the 3 000 km stop it still reads 233 px, so the close-up the
 * 260 px budget exists for is untouched.
 *
 * Objects at or below the surface -- ground sites, launch pads -- are left alone. A pad marker is
 * MEANT to touch the ground, and capping it at an altitude of zero would delete it.
 *
 * THE MODEL IS MEASURED, NOT ASSUMED. Every shape this app draws is "about one unit across" and
 * `tests/test_station_shapes.mjs` holds the procedural ones to it within 6 %, but the imported
 * .glb files are only normalised approximately -- `iss.glb` reaches 1.15 units. Capping the scale
 * as though every model were exactly one unit left the station 20 km inside the Earth when it was
 * measured in a browser, which is small but is still the bug. So each model reports how far it
 * actually reaches from its own origin, and the cap is computed from that.
 */
const CLEARANCE = 0.9;
const _worldRadius = new Map();
function stageRadiusUnits() {
  const id = stage.worldId;
  if (!_worldRadius.has(id)) {
    const w = WORLDS.find((x) => x.id === id);
    _worldRadius.set(id, w && w.radiusKm > 0 ? w.radiusKm : 0);
  }
  // Not cached in units: unitKm is per stage and a stage change must not be served a stale scale.
  const km = _worldRadius.get(id);
  return km > 0 ? km / stage.unitKm : 0;
}

/**
 * How far an unscaled model reaches from its own origin, in model units -- so a scale can be turned
 * into a real world radius. Invisible parts are skipped for the same reason the one-unit test skips
 * them: a rocket's plume hangs 0.4 units below the nozzle and is only shown during a burn, and
 * counting it would shrink every rocket by a third for a shape nobody is looking at.
 */
const _reachBox = new THREE.Box3();
const _reachV = new THREE.Vector3();
function unitReachOf(obj) {
  obj.updateMatrixWorld(true);
  _reachBox.makeEmpty();
  obj.traverse((n) => {
    if (!n.isMesh || n.userData.noReach) return; // a contact shadow is not part of the model
    // STRICTLY BELOW THE ROOT. A hero is created invisible and faded in, so testing the root's own
    // visibility skipped every mesh, left the box empty and silently returned the 0.5 fallback --
    // which is how the ISS came out 20 km inside the Earth with the cap apparently working.
    for (let p = n; p && p !== obj; p = p.parent) if (!p.visible) return;
    _reachBox.expandByObject(n);
  });
  if (_reachBox.isEmpty()) return 0.5; // the convention: one unit across, so half a unit of reach
  // The farthest corner from the model's ORIGIN, which is where the record's position goes -- not
  // the box's own centre, because a model whose mass sits off to one side still hangs off to one
  // side when it is drawn.
  let reach = 0;
  for (const x of [_reachBox.min.x, _reachBox.max.x]) {
    for (const y of [_reachBox.min.y, _reachBox.max.y]) {
      for (const z of [_reachBox.min.z, _reachBox.max.z]) reach = Math.max(reach, _reachV.set(x, y, z).length());
    }
  }
  return reach > 0 ? reach : 0.5;
}

/**
 * The scale a hero is drawn at -- the one place that decides it, because the docked-vehicle test
 * and the scale below must agree or a model swallows a neighbour it is no longer big enough to hide.
 *
 * @param {number} px    pixels the model should read as, from heroPixels()
 * @param {number} d     distance from the camera, scene units
 * @param {number} h     viewport height in CSS pixels
 * @param {number} f     projectionMatrix[5], i.e. 1 / tan(fovY / 2)
 * @param {THREE.Vector3} pos  the record's position -- the stage world is the origin, at true size
 * @param {number} reach how far this model reaches from its origin at scale 1
 */
/**
 * Does the altitude cap apply to this record at all? Not to a thing fixed to a world's ground: the
 * block above leaves "ground sites, launch pads" alone, and heroScale decided that with a
 * subtraction -- |pos| minus the stage world's radius, not above zero -- which float rounding gets
 * to answer for a site standing exactly on the surface. MEASURED in headless Chrome on 2026-09-22,
 * the Moon trip on the Moon's stage: Chang'e 4 came out a few centimetres "up", was capped to that
 * height, and was drawn zero pixels across under its own label; the other lunar sites came out a
 * hair below and were drawn at full size. A site is on the ground by what it is, not by the sign of
 * a rounding error.
 */
export function altitudeCapApplies(record) {
  return !(record && record.propagator === 'fixed');
}

/**
 * A THING ON THE GROUND NEVER REACHES MORE THAN GROUND_REACH_KM FROM ITS FOOT (public #1689). The pixel budget
 * holds a selected site at about 260 px whatever the distance; up close that is the point, but framed from orbit it
 * drew Goldstone's 70 m dish and SLC-40's pad hundreds of kilometres across over the United States (the album
 * probe's pictures of 12 Dec 2026). With this cap a site seen from orbit is a few pixels, and its dot and label
 * carry it (modelShareByPixels); from a few tens of kilometres in, it grows back to the budget. 5 km of reach (15 km
 * first, which still drew the dish 30 km across from 40 km up: look run of 12 Dec 2026) never touches the ground
 * stage's close view, nor a lander framed from 30 km (its budget asks about 4 km). Pure.
 */
export const GROUND_REACH_KM = 5;

/**
 * A THING ON THE GROUND WITH A KNOWN SIZE IS DRAWN AT THAT SIZE (public #1722). The pixel budget drew Goldstone's 70 m
 * dish at whatever width 260 px came to, so a view a kilometre off showed it several times too large over the desert
 * (the lead's review of #1691). A ground record whose real size is known -- a dish's `diameter_m` from
 * registry/sites.yaml (meta.diameterM), or a file's own `spanM` in scene/realmodels.js (the launch platform) -- is
 * scaled so the model's largest dimension is that many metres, whatever the camera's distance. From orbit that is under
 * a pixel and the dot and label carry it (modelShareByPixels), as the 5 km cap above already arranged. Pure.
 */
export function trueSpanM(record, real) {
  const m = record && record.meta && Number(record.meta.diameterM);
  if (m > 0) return m;
  const s = real && Number(real.spanM);
  return s > 0 ? s : 0;
}
/** The scale that draws a model `spanUnits` across (its largest dimension, unscaled) at `spanM` metres. Pure; 0 when either is unknown. */
export function trueGroundScale(spanM, spanUnits, unitKm) {
  if (!(spanM > 0) || !(spanUnits > 0) || !(unitKm > 0)) return 0;
  return (spanM / 1000 / unitKm) / spanUnits;
}
/** The largest side of a model's box, unscaled, in model units: what `spanM` names. */
const _spanBox = new THREE.Box3();
const _spanSize = new THREE.Vector3();
function unitSpanOf(obj) {
  obj.updateMatrixWorld(true);
  _spanBox.makeEmpty();
  obj.traverse((n) => {
    if (!n.isMesh || n.userData.noReach) return;
    for (let p = n; p && p !== obj; p = p.parent) if (!p.visible) return;
    _spanBox.expandByObject(n);
  });
  if (_spanBox.isEmpty()) return 0;
  _spanBox.getSize(_spanSize);
  return Math.max(_spanSize.x, _spanSize.y, _spanSize.z);
}
/**
 * ONLY FROM FAR AWAY. Zoomed out by hand from a thing on the Moon, the selection keeps its size (internal #340,
 * tests/test_flight_size.mjs: 150 km from Charlie Duke's photograph): the cap is for a camera out in orbit, framing a
 * world, not one a few hundred kilometres up. So it fades in by the camera's distance against the world's radius:
 * nothing nearer than GROUND_NEAR of the radius, the whole cap from GROUND_FAR of it, a smooth blend (in the log of the
 * distance) between. The Earth: 640 km and 2 100 km; the Moon: 170 km and 580 km.
 */
export const GROUND_NEAR = 0.1, GROUND_FAR = 1 / 3;
// On a world smaller than the Earth the band never starts nearer than 2 000 km nor ends nearer than 6 000: a phone frames
// Apollo 11's module about 1 000 km out (public #1696 review), and the cap is for a view of the whole world, not of a site.
export const GROUND_NEAR_MIN_KM = 2000, GROUND_FAR_MIN_KM = 6000, GROUND_SMALL_WORLD_KM = 6000;
export function groundCap(scale, reach, unitKm, ground, d = Infinity, radius = 0) {
  if (!ground || !(unitKm > 0) || !(scale > 0)) return scale;
  const cap = GROUND_REACH_KM / (unitKm * (reach > 0 ? reach : 0.5));
  if (scale <= cap) return scale;
  let k = 1;
  if (radius > 0 && Number.isFinite(d)) {
    const small = radius * unitKm < GROUND_SMALL_WORLD_KM;   // the Moon, Mars, Mercury: the Earth keeps its own band
    const lo = Math.log(small ? Math.max(GROUND_NEAR * radius, GROUND_NEAR_MIN_KM / unitKm) : GROUND_NEAR * radius);
    const hi = Math.log(small ? Math.max(GROUND_FAR * radius, GROUND_FAR_MIN_KM / unitKm) : GROUND_FAR * radius);
    k = Math.min(1, Math.max(0, (Math.log(Math.max(d, 1e-12)) - lo) / (hi - lo)));
  }
  return k <= 0 ? scale : Math.exp(Math.log(scale) * (1 - k) + Math.log(cap) * k);
}

function heroScale(px, d, h, f, pos, reach, nearAltitude = Infinity) {
  const want = (px * 2 * d) / (h * f);
  if (!pos) return want;
  const r = reach > 0 ? reach : 0.5;
  // The same rule against a world that is NOT the stage's (capForNeighbour, below).
  const size = capForNeighbour(want, nearAltitude, r);
  const R = stageRadiusUnits();
  if (!(R > 0)) return size;
  const altitude = pos.length() - R;
  if (!(altitude > 0)) return size;
  return Math.min(size, (altitude * CLEARANCE) / r);
}

/**
 * THE ALTITUDE CAP, AGAINST A WORLD THAT IS NOT THE STAGE'S. The cap above measures from the origin,
 * which is the stage world. REPORTED by the maintainer on 2026-10-03 with a screenshot of the solar system's
 * stage (the Sun at the origin) zoomed on Mars: Mars was 250 px across and the Mars Reconnaissance
 * Orbiter beside it 100 px, a spacecraft a third the size of a planet, with Mars Express the same
 * below. Both are 84 px "whatever it is", and nothing compared them with the world they orbit
 * because that world was not the stage's.
 *
 * So a model is also no bigger than its clearance above the nearest other world AS DRAWN (worlds.js
 * enlarges a planet seen from far away and moves its orbiters out with it, so drawn is the frame
 * both are in). A model this makes a few pixels across is carried by its dot and its label, which
 * were never wrong about where it is.
 *
 * @param {number} want         the scale the pixel budget asks for
 * @param {number} nearAltitude scene units above the nearest other world's drawn surface; Infinity
 *                              when there is none, and not above zero when the point is inside it
 * @param {number} reach        how far the model reaches from its origin at scale 1
 */
export function capForNeighbour(want, nearAltitude, reach) {
  if (!Number.isFinite(nearAltitude) || !(nearAltitude > 0)) return want;
  return Math.min(want, (nearAltitude * CLEARANCE) / (reach > 0 ? reach : 0.5));
}

/**
 * The smallest clearance of `pos` above any drawn world other than the stage's, in scene units.
 * Pure: `others` is [{centre: Vector3, radius}] as createHeroes gathers it once a frame.
 */
export function nearestAltitude(pos, others) {
  let best = Infinity;
  for (const o of others) {
    const a = pos.distanceTo(o.centre) - o.radius;
    if (a < best) best = a;
  }
  return best;
}

/**
 * The largest reach any shipped model has been measured at (iss.glb, 1.15 units). closeUpDistance
 * uses it when the model is not built yet, so an arrival is close enough for ANY model.
 */
export const ARRIVAL_REACH = 1.15;

/**
 * How far away the camera may stand and still see a SELECTED model at its full SELECTED_PX.
 *
 * heroScale caps a model at its own altitude so it can never reach into the planet. That cap binds
 * when the camera is far away -- which is the point -- but the camera's ARRIVAL distance was being
 * chosen without asking it. main.js parked at 35 % of the layer's nearKm, and for the stations
 * layer that is 7 000 km. MEASURED 2026-09-21 at 1100x750 with Tiangong selected: the station was
 * drawn 26 x 72 px while three unselected satellites beside it were 62 x 87, 123 x 127 and
 * 43 x 89. The one object the visitor asked for was the smallest thing on screen, because at
 * 395 km it is the lowest thing up and the cap squeezes it hardest.
 *
 * nearKm is the distance at which a model starts to EXIST, set generously so it is there when you
 * arrive; the 2026-09-17 incident write-up names exactly this -- borrowing nearKm to mean "zoomed
 * in" -- as the mistake to not repeat. So the arrival is solved from the cap itself:
 *
 *   drawn diameter  px * 2 * d / (h * f)   <=   altitude * CLEARANCE / reach   (heroScale)
 *   =>  d  <=  altitude * CLEARANCE * h * f / (2 * px * reach)
 *
 * Infinity when the object is not above the stage world, where the cap does not apply.
 */
export function closeUpDistance(pos, h, f, reach = ARRIVAL_REACH, px = SELECTED_PX) {
  const R = stageRadiusUnits();
  if (!(R > 0) || !pos || !(h > 0) || !(f > 0)) return Infinity;
  const altitude = pos.length() - R;
  if (!(altitude > 0)) return Infinity;
  const r = reach > 0 ? reach : ARRIVAL_REACH;
  return (altitude * CLEARANCE * h * f) / (2 * px * r);
}

/**
 * HOW MANY MODELS MAY EXIST AT ONCE -- a floor, and a ceiling the device earns.
 *
 * The maintainer, 2026-09-20: "if user PC or mobile is fast enough, render more 3d objects, and render more
 * gradually if it not moving, not much to not kill the visibility and show garbage, but more and
 * better to load real models and not cubes, the idea is to show more 3D."
 *
 * Eight was a fixed phone budget: a few draw calls each, and every device paid the same. The rules
 * below spend a fast device's headroom and take it straight back when it is gone.
 *
 *   - GROW ONLY WHEN STILL. A model appearing mid-flight is a thing that pops into an already
 *     moving picture, and building one costs a frame. The camera has to have been still for half a
 *     second, and then models arrive one every 400 ms -- gradually, as asked.
 *   - GROW ONLY WITH ROOM TO SPARE. The median of recent frames must be under 20 ms (50 fps). The
 *     budget is given back in twos the moment the median passes 28 ms, whether the camera is moving
 *     or not, because that is the safety valve.
 *   - NEVER ABOVE THE LATCH. If scene/quality.js has latched the scene to its low setting, the
 *     device has already told us it cannot keep up: the pool stays at the floor.
 *   - NEVER ON A METERED CONNECTION. Every extra model is a file to fetch, so `saveData` and a 2g
 *     or 3g connection keep the floor too.
 *
 * The ceiling is 16 rather than something grander because `docs/toolkit.md` budgets 60 draw calls
 * at 60 fps on a phone and a model is a few each. Frame time is the real arbiter -- the ceiling is
 * there so a machine that is fast for one second cannot commit the next ten to redrawing.
 */
const POOL = 8;
const POOL_MAX = 16;
const GROW_EVERY_MS = 400;
const STILL_BEFORE_GROWING_MS = 500;
const FRAME_FAST_MS = 20;
const FRAME_SLOW_MS = 28;

/**
 * The next pool size, from what the last second looked like. Pure, so the rule can be tested
 * without a GPU -- which matters here, because the machine this was written on renders in software
 * and would never grow the pool at all.
 *
 * @param {Object} at
 * @param {number} at.cap            the cap now
 * @param {number} at.medianFrameMs  median of the recent frames, 0 when not enough are known yet
 * @param {number} at.stillMs        how long the camera has been still
 * @param {number} at.sinceGrowMs    how long since the last model was added
 * @param {boolean} at.latched       quality.js has dropped the scene to its low setting
 * @param {boolean} at.saveData      the connection is metered or slow
 */
export function nextHeroCap(at = {}) {
  const cap = Number.isFinite(at.cap) ? at.cap : POOL;
  const median = Number.isFinite(at.medianFrameMs) ? at.medianFrameMs : 0;
  if (at.latched || at.saveData) return POOL;
  if (median > FRAME_SLOW_MS) return Math.max(POOL, cap - 2);
  if (cap >= POOL_MAX) return POOL_MAX;
  const still = Number.isFinite(at.stillMs) ? at.stillMs : 0;
  const since = Number.isFinite(at.sinceGrowMs) ? at.sinceGrowMs : 0;
  // A median of 0 means fewer frames than the window: not yet evidence of headroom.
  if (median > 0 && median < FRAME_FAST_MS && still >= STILL_BEFORE_GROWING_MS && since >= GROW_EVERY_MS) {
    return cap + 1;
  }
  return cap;
}

/** Fade a model in over this, so it never pops. */
const FADE_MS = 200;

const _v = new THREE.Vector3();
const _camPos = new THREE.Vector3();
const _arrive = new THREE.Vector3();
const _climb = new THREE.Vector3();
const _sunHere = new THREE.Vector3();
const _sunLocal = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _ground = new THREE.Vector3();
// 0077 W3-d: begin -- a small body turning as measured (realmodels.js `spin`; scene/moonshape.js applySpin,
// fetched the first time such a model is drawn, never at boot).
let spinMod = null;
// The sky and the ground of a site met low by day (scene/siteplace.js, public #1726): fetched with the first file of a site drawn at its real size.
let placeMod = null;
let placeAsked = false;
let spinAsked = false;
const _spinBasis = new THREE.Matrix4();
const _qTail = new THREE.Quaternion(); // 0079 B1
const _spinX = new THREE.Vector3();
const _spinY = new THREE.Vector3();
const _spinZ = new THREE.Vector3();
const _spinIn = { x: 0, y: 0, z: 0 };
/** An ecliptic J2000 direction ([x, y, z]) as a scene direction, through scene/stage.js like every other. */
const spinToScene = (tMs) => (v, out) => { _spinIn.x = v[0] * 1e3; _spinIn.y = v[1] * 1e3; _spinIn.z = v[2] * 1e3; return stage.dirToScene(_spinIn, 'sun-inertial', out, tMs); };
// 0077 W3-d: end

/**
 * Which way is DOWN for a model at `pos`: toward the centre of the world it stands on. Pure, and
 * exported so a test can hold it without a scene.
 *
 * For nearly everything that is the stage's own world, at the scene origin. A landing site on
 * ANOTHER world is the exception, and it was not one until 2026-09-22: every model took the stage
 * origin, so from the Earth stage a lander on the Moon was stood up AWAY FROM THE EARTH -- which
 * on the near side is into the Moon. On 2026-09-22 every lunar site was 42 to 164 degrees off its
 * own vertical (Apollo 11's lunar module 153, all but upside down), and headless Chrome showed
 * Surveyor 1, at 139, as two footpads sticking out of the ground with the body buried. main.js
 * teachRigWorld had already fixed the camera for the same reason (PR #210); this is the model.
 * tests/test_landing_sites.mjs holds every lunar and Martian site to its own world's vertical.
 *
 * @param {object} record
 * @param {THREE.Vector3} pos the model's scene position
 * @param {function(string, THREE.Vector3): ?THREE.Vector3} centreOf the drawn centre of a world,
 *   scene/worlds.js drawnPositionOf -- the DISC, which is where a site on a compressed planet is
 *   drawn standing (stage.js viewAdjust)
 * @param {THREE.Vector3} out
 * @returns {THREE.Vector3} out, a unit vector
 */
export function nadirOf(record, pos, centreOf, out, movingFrame) {
  // 2026-11-16: `movingFrame` is the frame a MOVING record was propagated in ('mars-inertial' for Mars Odyssey). A craft that goes
  // round another world than the stage's looks down at THAT world: from the Sun's or the Earth's stage every Mars orbiter was
  // pointed at the middle of the view. The Sun is nobody's ground: a craft on its way keeps the stage's origin, as before.
  const fixed = record && record.propagator === 'fixed';
  const f = fixed ? parseFrame(record.frame) : movingFrame ? parseFrame(movingFrame) : null;
  if (f && (fixed ? f.kind === 'fixed' : f.world !== 'sun') && f.world !== stage.worldId && typeof centreOf === 'function') {
    const c = centreOf(f.world, _ground);
    if (c && c.distanceToSquared(pos) > 0) return out.copy(c).sub(pos).normalize();
  }
  return out.copy(pos).multiplyScalar(-1).normalize();
}

/**
 * Stand a loaded real model on the ground, in place: its lowest point at its own origin, and the
 * `up` attitude (models.js: +Y along the local vertical) that its procedural stand-in had. Pure
 * apart from the model it is given, and exported so a test can hold it without a scene.
 *
 * TWO THINGS WENT WRONG WITH THE SWAP, measured in headless Chrome on 2026-09-22 at the Moon
 * trip's Apollo stops. realmodels.js normalise() CENTRES a file on its bounding box, so an upright
 * lunar module stood with its lower 0.39 units -- the whole descent stage -- under the ground.
 * And the swapped-in wrapper carried no attitude, so models.js gave it the seeded constant it
 * gives an object whose attitude nobody knows: Apollo 11's module lay 90 degrees off its vertical,
 * Apollo 12's 72. glTF is +Y up by specification, which is exactly the axis `up` aims, so every
 * file drawn on the ground -- the lunar module, Perseverance, the Deep Space Network dishes, the
 * launch platform -- stands the way it was built to.
 *
 * @param {THREE.Object3D} obj a realmodels.js wrapper (wrapper > inner > file), not yet scaled
 * @returns {THREE.Object3D} obj
 */
/**
 * A FILE LAID FURTHER OVER THAN IT WAS BUILT (realmodels.js `lie`, forge #126). One Nova-C file is two landers: Odysseus came
 * to rest with its long axis about 30 degrees above the ground, and Athena on its side. `lie` is {hingeDeg, deg}: a turn of
 * `deg` degrees about the horizontal line at `hingeDeg` (from the file's +X toward +Z), given to the file inside the wrapper
 * before standOnGround() puts its lowest point on the ground.
 *
 * @param {THREE.Object3D} obj a realmodels.js wrapper, not yet stood
 * @param {{hingeDeg: number, deg: number}} lie
 * @returns {THREE.Object3D} obj
 */
export function layOver(obj, lie) {
  const inner = obj.children[0];
  if (!inner || !lie) return obj;
  for (const turn of Array.isArray(lie) ? lie : [lie]) {
    if (!turn || !Number.isFinite(turn.hingeDeg) || !Number.isFinite(turn.deg)) continue;
    const a = (turn.hingeDeg * Math.PI) / 180;
    const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(Math.cos(a), 0, Math.sin(a)), (turn.deg * Math.PI) / 180);
    inner.quaternion.premultiply(q);
    inner.position.applyQuaternion(q);
  }
  return obj;
}

/** Our lamp on the ground round a lander that asks for it (realmodels.js `flood`): the patch and crater, lit as the model is. */
function spillLamp(obj, on) {
  obj.traverse((n) => {
    if (!n.material || !(n.parent && (n.parent.name === 'ground' || n.parent.name === 'ground-patch'))) return;
    const m = n.material;
    if (m.emissive) m.emissive.setRGB(on ? 0.2 : 0, on ? 0.2 : 0, on ? 0.19 : 0);
  });
}

export function standOnGround(obj) {
  obj.userData.attitude = 'up';
  const inner = obj.children[0];
  if (!inner) return obj;
  obj.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(obj, true);
  if (!box.isEmpty() && Number.isFinite(box.min.y)) inner.position.y -= box.min.y;
  return obj;
}

/**
 * A CONTACT SHADOW UNDER A THING THAT STANDS ON THE GROUND (issue #268, spec 0057 task 5).
 *
 * WHY. A lander had nothing under it, so it read as pasted onto the picture of the ground rather
 * than as standing on it, and a model whose feet were a pixel off looked like it was hovering.
 * The eye settles "is it touching?" from the dark patch where the feet meet the ground, not
 * from the feet.
 *
 * WHAT IT IS. One soft disc, a child of the model so it is sized, faded and thrown away with it,
 * lying on the model's own ground plane (y = 0: standOnGround puts the lowest point there and the
 * procedural landers are built that way). It is the cheap half of that issue: a blob, not the
 * projected silhouette, and no shadow map -- the scene has none. It leans away from the Sun and
 * goes faint when the Sun is below the local horizon (groundShadowPose), because a hard black
 * patch under a lander in the lunar night would be a shadow nothing is casting. Illustrative.
 *
 * LIFTED 1.2 % OF THE MODEL'S SIZE, AND THAT NUMBER IS ARITHMETIC. A hero is drawn far larger than
 * life, so the ground under it is a visibly curved sphere: across a disc of radius r the surface
 * falls away by r^2 / 2R. heroScale's caps keep a model's reach under about a fifth of its world's
 * radius, where that sag is 1 % of the model. Lower than that and the middle of the disc is under
 * the ground.
 */
const SHADOW_NAME = 'contact-shadow';
const SHADOW_LIFT = 0.012;
const SHADOW_OPACITY = 0.5;
let _shadowGeometry = null;
function shadowGeometry() {
  if (_shadowGeometry) return _shadowGeometry;
  const g = new THREE.CircleGeometry(1, 32);
  g.rotateX(-Math.PI / 2);
  // One shared geometry, never disposed with a model: models.js disposeModels frees every
  // geometry under a released model, and three.js uploads it again on the next draw.
  _shadowGeometry = g;
  return g;
}
// The falloff, as an alpha map: dark in the middle, gone by the rim. A texture on a BUILT-IN
// material and not a few lines of ShaderMaterial, because the renderer uses a logarithmic depth
// buffer (scene/renderer.js) and a custom shader without the logdepthbuf chunks z-fights every
// built-in material around it -- the ground it lies on first of all.
let _shadowAlpha = null;
function shadowAlpha() {
  if (_shadowAlpha) return _shadowAlpha;
  const N = 64;
  const px = new Uint8Array(N * N * 4);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const r = Math.hypot((x + 0.5) / N - 0.5, (y + 0.5) / N - 0.5) * 2;
    const t = Math.min(1, Math.max(0, (r - 0.25) / 0.75));
    const a = 1 - t * t * (3 - 2 * t);
    const v = Math.round(a * a * 255);
    px.set([v, v, v, 255], (y * N + x) * 4);
  }
  _shadowAlpha = new THREE.DataTexture(px, N, N, THREE.RGBAFormat);
  _shadowAlpha.magFilter = THREE.LinearFilter;
  _shadowAlpha.minFilter = THREE.LinearFilter;
  _shadowAlpha.needsUpdate = true;
  return _shadowAlpha;
}
export function addContactShadow(obj, reach = 0.5) {
  if (!obj || obj.getObjectByName(SHADOW_NAME)) return null;
  // One material per model, like every other material on a hero: the fade-in in update() writes
  // material.opacity, up to `baseOpacity`.
  const material = new THREE.MeshBasicMaterial({
    color: 0x000000, alphaMap: shadowAlpha(), transparent: true, depthWrite: false, opacity: SHADOW_OPACITY,
  });
  material.userData.baseOpacity = SHADOW_OPACITY;
  material.userData.perModel = true;
  const disc = new THREE.Mesh(shadowGeometry(), material);
  disc.name = SHADOW_NAME;
  disc.userData.reach = reach;
  disc.userData.noReach = true; // unitReachOf: a shadow is not part of how far the model reaches
  // AFTER THE MAP'S TILES (forge #823): a close world's tiles are drawn in the transparent pass at 0.5 and up, writing no depth
  // (scene/tiles.js DEPTH), so a shadow drawn before them was painted over. Over its patch (0.8), under the air (1) and the
  // marks (5+); its model, opaque, still hides it where it should.
  disc.renderOrder = 0.85;
  disc.scale.setScalar(Math.max(0.3, reach) * 1.15);
  disc.position.y = SHADOW_LIFT;
  obj.add(disc);
  return disc;
}

/**
 * Where the contact shadow lies and how dark it is, from the Sun's direction in the MODEL's frame
 * (+Y is the local vertical). Pure, and exported for tests/test_landing_sites.mjs.
 * @returns {{x:number, z:number, opacity:number}} offset in units of the model's reach
 */
export function groundShadowPose(sunLocal) {
  const up = Math.max(-1, Math.min(1, sunLocal.y));
  const flat = Math.hypot(sunLocal.x, sunLocal.z) || 1;
  // A low Sun throws it further: 0 overhead, 0.35 of the reach at the horizon.
  const lean = 0.35 * (1 - Math.max(0, up));
  // Night: the patch under the feet stays as a faint occlusion, a third as dark.
  const day = Math.min(1, Math.max(0, (up + 0.1) / 0.3));
  return { x: (-sunLocal.x / flat) * lean, z: (-sunLocal.z / flat) * lean, opacity: SHADOW_OPACITY * (1 / 3 + (2 / 3) * day) };
}

/**
 * The ground under a lander on the Moon (public #386: the module "hovers ... on a textureless
 * mare"). The map of the Moon is 2 km a pixel there; a model drawn 260 px tall stands on one flat
 * tone. So the vehicle brings its own few metres: scene/models.js buildGroundPatch, a ragged
 * patch of regolith, darker where the engine and the boots disturbed it, under the contact shadow.
 * Illustrative, like the shadow. The Moon only: its regolith is one grey, and Mars's ground is not.
 */
const GROUND_NAME = 'ground-patch';

export function addGroundPatch(obj, record, reach = 0.5) {
  if (!obj || !record || !record.meta || record.meta.world !== 'moon' || obj.getObjectByName(GROUND_NAME)) return null;
  const patch = M.modelFor('site', 'ground-moon');
  patch.name = GROUND_NAME;
  // After the map's tiles and before the shadow (see addContactShadow, forge #823): at -3 the tiles painted over it.
  patch.traverse((n) => { n.userData.noReach = true; n.renderOrder = 0.8 + 0.01 * (n.userData.layer || 0); });
  patch.scale.setScalar(Math.max(0.3, reach) * 1.9); // just past the footpads
  patch.position.y = SHADOW_LIFT * 0.3;
  obj.userData.groundPatch = patch; // fadeGroundPatch (models.js) fades it with the camera's distance
  obj.add(patch);
  return patch;
}

/** How far our lamp lights the ground round a lander, in its drawn reaches: about three lander widths across as drawn (3 reaches lit the whole frame round Athena, look run 47522419638). */
export const LAMP_GROUND_REACHES = 1.2;
/** And how bright, as a share of the lamp on the model: lamp light on grey regolith, not a white floor (at 1 it read white). */
export const LAMP_GROUND_LEVEL = 0.45;

/** Is the world's map drawn from tiles here now (scene/tiles.js, through ctx.quality.tiles)? Then the tiles are the ground. */
export function tilesShowing(ctx, worldId) {
  try {
    const st = ctx && ctx.quality && typeof ctx.quality.tiles === 'function' ? ctx.quality.tiles() : null;
    const sets = st && st.sets ? st.sets : null; // scene/tiles.js state(): the layers are under `sets`
    return !!sets && Object.values(sets).some((l) => l && l.world === worldId && l.showing && l.drawn > 0);
  } catch { return false; }
}

/** A landing site's vehicle, standing on a world: the things that get a contact shadow. */
function standsOnBareGround(record, obj) {
  return !!(record && record.meta && record.meta.siteShape && obj && obj.userData.attitude === 'up');
}

/** The north of a frame, for stage.dirToScene: the Earth's axis in Earth orbit, the ecliptic's pole beyond. */
const NORTH = { x: 0, y: 0, z: 1 };
const _earthAt = new THREE.Vector3();

export function createHeroes(scene, ctx) {
  /** The law a drawn craft flies: what its shape or its file's row says, and what the record changes (scene/attitude.js lawFor, through models.js). */
  const lawOf = (base, record) => {
    const f = parseFrame(record && record.frame);
    return M && M.lawFor ? M.lawFor(base, { geostationary: isGeostationary(record), orbitsWorld: !!f && f.world !== 'sun' }) : base;
  };
  let selectedPx = SELECTED_PX; // per frame: selectedPixels(the uncovered band), update() below
  let groundPx = SELECTED_PX;   // and a selected thing on a world's ground: no wider than a share of the screen (forge #824)
  const drawnCentre = (id, out) => (ctx.worlds && ctx.worlds.drawnPositionOf ? ctx.worlds.drawnPositionOf(id, out) : null);
  // The other worlds on this stage, as drawn, gathered once a frame for capForNeighbour.
  const _others = [];
  const _otherPool = [];
  function gatherOthers() {
    _others.length = 0;
    const w = ctx.worlds;
    if (!w || !w.drawnPositionOf || !w.drawnRadiusUnits) return _others;
    let n = 0;
    for (const world of WORLDS) {
      if (world.id === stage.worldId) continue;
      const slot = _otherPool[n] || (_otherPool[n] = { centre: new THREE.Vector3(), radius: 0 });
      if (!w.drawnPositionOf(world.id, slot.centre)) continue;
      slot.radius = w.drawnRadiusUnits(world.id);
      slot.id = world.id;
      if (!(slot.radius > 0)) continue;
      _others.push(slot); n++;
    }
    return _others;
  }
  const nearAlt = (c) => (altitudeCapApplies(c.record) ? nearestAltitude(c.pos, _others) : Infinity);
  // The stage's own world and the others, by clearance above the drawn surface. The Sun is never
  // the answer: it is the key light, and PLANET_SHINE has no row for it.
  const _stageWorld = { id: '', centre: new THREE.Vector3(), radius: 0 };
  function nearestWorldToCamera(camera) {
    let near = null, best = Infinity;
    if (stage.worldId !== 'sun' && stageRadiusUnits() > 0) {
      _stageWorld.id = stage.worldId; _stageWorld.radius = stageRadiusUnits();
      near = _stageWorld; best = camera.position.length() - _stageWorld.radius;
    }
    for (const o of _others) {
      if (o.id === 'sun') continue;
      const a = camera.position.distanceTo(o.centre) - o.radius;
      if (a < best) { best = a; near = o; }
    }
    return near;
  }
  const root = new THREE.Group();
  root.name = 'heroes';
  // Heroes draw after the glyph layers so a model sits over its own dot rather than behind it.
  root.renderOrder = 10;
  scene.add(root);

  /** The last update()'s clock, so drawnOpacity() reads the same fade the frame drew. */
  let lastTMs = 0;
  let bandNow = 0; // the free band's height in CSS pixels, the last frame (siteplace.js padBandFit)
  let simTMs = NaN; // the clock's instant of the last frame drawn, for siteplace.js onPadNow's rule outside it (wantsLowArrival)
  let fadeNow = 0; // milliseconds of frames drawn: what the fade-in counts (see update)
  let frameMsNow = 16; // this frame's real length, up to a second: what a change of size is eased by (easedPixels)
  /** id -> {obj, record, fadeStart} */
  const live = new Map();
  // The adaptive pool (nextHeroCap above): the cap the device has earned, how long the camera has
  // been still, and a window of recent frame times to take the median of.
  let cap = POOL;
  let stillSince = null;
  let lastGrowAt = 0;
  const frameWindow = [];
  const _camWas = { pos: new THREE.Vector3(), quat: new THREE.Quaternion(), had: false };
  const medianFrame = () => {
    if (frameWindow.length < 20) return 0;
    const a2 = frameWindow.slice().sort((x, y) => x - y);
    const h2 = a2.length >> 1;
    return a2.length % 2 ? a2[h2] : (a2[h2 - 1] + a2[h2]) / 2;
  };

  /** Records not drawn this frame because they sit inside another model (docked vehicles). */
  let lastHidden = [];

  function acquire(record) {
    const existing = live.get(record.id);
    if (existing) return existing;
    // A real-model entry may name a procedural shape (`build:`) instead of a file: that variant
    // is drawn now and there is nothing to upgrade to. Otherwise the record's own variant, if any.
    const early = realModelFor(record);
    const variant = early && early.build ? early.build : record.meta && record.meta.modelVariant;
    // A routed build is drawn from the row that holds it (models.js builderKlass): a Progress the
    // catalogue files as a satellite is still a Progress.
    const klass = early && early.build ? M.builderKlass(record.klass, variant) : record.klass;
    const obj = M.modelFor(klass, variant, { record });
    obj.userData.recordId = record.id;
    obj.userData.attitude = lawOf(obj.userData.attitude, record); // a geostationary craft's wings lie north and south; a far probe's dish looks at the Earth (scene/attitude.js)
    if (early && early.roll) obj.userData.sarRoll = early.roll; // a radar that looks to one side (realmodels.js `roll`, internal #78)
    obj.visible = false;
    // Whatever rides on this thing, as children of it. Two records in the app carry anything at
    // all, so this is a no-op for the rest -- but it is here rather than in the upgrade branch
    // below because a visitor on a slow connection should see the Golden Record on the
    // procedural Voyager too, not only on the one that finished downloading.
    M.attachOddityModels(obj, record.id);
    root.add(obj);
    const entry = { obj, record, fadeStart: null, upgraded: false, reach: unitReachOf(obj) };
    if (standsOnBareGround(record, obj)) { addContactShadow(obj, entry.reach); addGroundPatch(obj, record, entry.reach); }
    live.set(record.id, entry);

    // If NASA publishes this exact object, fetch it and swap it in when it arrives. The procedural
    // model is on screen in the meantime, so nothing waits and nothing pops into an empty orbit.
    const upgradeTo = (real) => {
      entry.upgrading = true;
      loadRealModel(real).then((loaded) => {
        entry.upgrading = false;
        // The camera may have moved on while the file was in flight; if this entry was released,
        // throw the clone away rather than adding an orphan to the scene.
        if (!loaded || live.get(record.id) !== entry) return;
        const clone = loaded.clone(true);
        clone.userData.recordId = record.id;
        clone.userData.realModel = true;
        if (real.roll) clone.userData.sarRoll = real.roll;
        // A thing on the ground stays on it through the swap (standOnGround). Anything else keeps
        // the seeded constant attitude it has always had: a file's axes say nothing about which way
        // a spacecraft points.
        if (entry.obj.userData.attitude === 'up') { if (real.lie) layOver(clone, real.lie); standOnGround(clone); }
        // 2026-10-13: A FILE BUILT TO THE APP'S AXES KEEPS THE ATTITUDE ITS BUILD HAD. A route that
        // says `axes: 'app'` (realmodels.js) is a mesh made here with +Z as the Earth face, +X the
        // panel axis and the cells toward +Y, the convention scene/models.js builds to. Its axes DO
        // say which way it points, so it flies as the procedural shape did (NOAA-21's instruments
        // look down, a wing's cells face the Sun) and not at the seeded constant angle.
        if ((real.axes === 'app' || real.keepAttitude) && entry.obj.userData.attitude) { // `keepAttitude`: a launch's file (realmodels.js launchModelFor) flies the ascent attitude of the stack it replaces
          clone.userData.attitude = entry.obj.userData.attitude;
          clone.userData.klass = entry.obj.userData.klass;
          if (entry.obj.userData.tumbleKind) clone.userData.tumbleKind = entry.obj.userData.tumbleKind; // D1: a fragment tumbles as one
          if (real.axes === 'app') clone.userData.cellsOnY = true; // the app's axes: cells toward +Y, and a file's wings do not turn (scene/attitude.js `geo`)
        }
        // 2026-11-16: AND SO IS A FILE FROM OTHER HANDS WHOSE ROW SAYS WHICH OF ITS AXES IS WHICH (registry/models.yaml `attitude:`;
        // realmodels.js puts it on the loaded model as `fileFrame`). It is flown by the law its row names (scene/attitude.js): the ISS
        // with the same face down and the same end forward, Terra's instruments at the ground, Webb's shield at the Sun, Voyager's dish
        // at the Earth. 99 routed files kept the seeded angle until then; one with no `attitude:` still does, and the card says nothing.
        const ff = clone.userData.fileFrame;
        if (ff && entry.obj.userData.attitude !== 'up') {
          clone.userData.attitude = lawOf(ff.law, record);
          clone.userData.frame = ff.q;
          if (ff.spinS > 0) clone.userData.spinS = ff.spinS;
          if (ff.cells) clone.userData.cellsOnY = true;
          clone.userData.klass = entry.obj.userData.klass;
        }
        // 0077 W3-d: a shape in its body's own axes turns about its measured pole (scene/moonshape.js applySpin).
        if (real.spin) {
          clone.userData.spin = real.spin;
          if (!spinAsked) { spinAsked = true; import('./moonshape.js').then((m) => { spinMod = m; }, () => { spinAsked = false; }); }
        }
        // A ground site of known size (trueSpanM): measured here, unscaled and before any shadow is added, as the reach is.
        entry.spanM = altitudeCapApplies(record) && !real.standsOnPad ? 0 : trueSpanM(record, real);
        entry.spanUnits = entry.spanM > 0 ? unitSpanOf(clone) : 0;
        // A launch's file (realmodels.js `standsOnPad`) is centred on its middle: on the pad its foot is this far down, model units.
        entry.pad = !!real.standsOnPad && entry.spanUnits > 0;
        entry.footY = entry.pad ? _spanBox.min.y : 0;
        entry.midY = entry.pad ? (_spanBox.min.y + _spanBox.max.y) / 2 : 0;
        entry.halfW = entry.pad ? Math.max(-_spanBox.min.x, _spanBox.max.x, -_spanBox.min.z, _spanBox.max.z) : 0; // ui/labels.js, beside it
        entry.halfH = entry.pad ? (_spanBox.max.y - _spanBox.min.y) / 2 : 0;
        // MEASURED BEFORE THE SCALE IS COPIED ON. unitReachOf() walks world matrices, so asking it
        // after the line below would return a reach already multiplied by the drawn scale -- and
        // the clearance cap would then be computed from a number in the wrong units entirely.
        entry.reach = unitReachOf(clone);
        if (standsOnBareGround(record, clone)) addContactShadow(clone, entry.reach);
        // A site at its real size stands on the Earth's ground too: its shadow under it, or it hangs in the map's haze (#1722).
        // A launch on its pad too, with no soft disc: it would hang under the rocket once it flies. By day the drawn ground casts its shadow.
        else if (entry.spanM > 0 && (entry.obj.userData.attitude === 'up' || entry.pad)) {
          if (!entry.pad) addContactShadow(clone, entry.reach);
          entry.platform = real.file === 'pad.glb'; // a launch platform stands over its trench; a rocket with none of its own, on a mount (siteplace.js)
          entry.placed = true;
          if (!placeAsked) { placeAsked = true; import('./siteplace.js').then((m) => { placeMod = m; }, () => { placeAsked = false; }); }
        }
        if (standsOnBareGround(record, clone)) {
          const patch = addGroundPatch(clone, record, entry.reach);
          if (patch && real.flood) entry.lampSpill = true;
        }
        clone.position.copy(entry.obj.position);
        clone.scale.copy(entry.obj.scale);
        clone.quaternion.copy(entry.obj.quaternion);
        clone.visible = entry.obj.visible;
        // A launch's file (realmodels.js launchModelFor) keeps the procedural stack's exhaust: the plume hangs under the nozzle, in the same unit-height
        // frame as the file, so it is moved over as it is (attach keeps the world transform) and models.js still switches it with the burn.
        if (real.keepPlume && entry.obj.userData.plume) {
          entry.obj.updateMatrixWorld(true); clone.updateMatrixWorld(true);
          const plume = entry.obj.userData.plume;
          clone.attach(plume);
          clone.userData.plume = plume;
        }
        // 0079 B1: begin -- a comet that is drawn from its nucleus's own shape (67P, realmodels.js `keepTails`) keeps the tails the
        // procedural comet carried, moved out to the edge of the larger nucleus, before the old object is put away with its other parts.
        if (real.keepTails && entry.obj.userData.tails) {
          const holder = new THREE.Group();
          holder.position.x = real.keepTails.x;
          holder.scale.setScalar(real.keepTails.scale);
          holder.add(entry.obj.userData.tails);
          clone.add(holder);
          clone.userData.tails = holder.children[0];
          clone.userData.tailHolder = holder;
          clone.userData.tailX = real.keepTails.x;
          clone.userData.klass = entry.obj.userData.klass; // the anti-sunward attitude (models.js DEFAULT_ATTITUDE) that points the tails
        }
        // 0079 B1: end
        setLift(entry, false);   // as release() does; the next frame lifts the new object if it is still selected
        root.remove(entry.obj);
        M.disposeModels(entry.obj);
        root.add(clone);
        entry.obj = clone;
        entry.upgraded = true;
        if (real.arrive) entry.arrive = real.arrive; // a site met from its own side, low (realmodels.js `arrive`, forge #126)
        // Again, on the new object. The children went with the old one -- root.remove and
        // disposeModels take the whole subtree -- and `loaded` is the CACHED parse that every
        // Voyager clone comes from, so attaching to it instead would put the Golden Record on
        // Voyager 2 as a side effect of Voyager 1 being drawn.
        M.attachOddityModels(clone, record.id);
        window.dispatchEvent(new CustomEvent('sr:model-upgraded', {
          detail: { id: record.id, name: real.name },
        }));
      });
    };
    // layers-12: a Launch Library pad waits for that table too (data/familyroutes.js PADS): its own file or, if it has none, the class's.
    const padWait = !familyRoutesIn() && record.meta && record.meta.ll2Id != null;
    if (early && early.file && !padWait) upgradeTo(early);
    // models/cn-gov: a satellite routed by its family's number (data/familyroutes.js) is not routed until that table is here, and it is
    // fetched by the first close-up that might need it, never at boot: the shape above shows until then, and the file swaps in as any does.
    else if (!familyRoutesIn() && record.meta && (record.meta.noradId || padWait)) wantFamilyRoutes().then(() => { const r = live.get(record.id) === entry && !entry.upgrading && realModelFor(record); if (r && r.file) upgradeTo(r); });
    return entry;
  }

  // THE SELECTED HERO'S RIM FLOOR (models.js HERO_LIFT). The selected record's 'world' materials (a small body, a mapped world)
  // are swapped for copies that carry a faint neutral rim, and swapped back when it is no longer selected: the materials of a
  // file are shared by every hero cloned from it, so the lift cannot go on them. The copies are the hero's own (perModel) and
  // go with it if it is released while selected; the shared ones are never disposed here.
  const liftBack = new WeakMap();   // copy -> the shared material it stands in for
  function setLift(entry, on) {
    const obj = entry.obj;
    const want = on && M && M.liftedCopy ? obj : null;
    if (entry.liftedObj === want) return;
    if (entry.liftedObj && entry.liftedObj === obj) {
      obj.traverse((n) => {
        const back = n.material && liftBack.get(n.material);
        // The fade (update below) wrote only to the copy while it was worn: the shared one takes its state back, or a body selected
        // mid-fade (and every hero sharing its file) would stay translucent after it is let go.
        if (back) { back.opacity = n.material.opacity; back.transparent = n.material.transparent; n.material.dispose(); n.material = back; }
      });
    }
    entry.liftedObj = null;
    if (!want) return;
    obj.traverse((n) => {
      const m = n.material;
      if (m && !Array.isArray(m) && m.isMeshToonMaterial && m.userData && m.userData.kind === 'world' && m.userData.lift && !liftBack.has(m)) {
        const c = M.liftedCopy(m);
        liftBack.set(c, m);
        n.material = c;
      }
    });
    entry.liftedObj = obj;
  }

  function release(id) {
    const entry = live.get(id);
    if (!entry) return;
    setLift(entry, false);   // the shared materials back first, so disposeModels frees a procedural body's own and never a copy's orphan
    root.remove(entry.obj);
    M.disposeModels(entry.obj);
    if (entry.padAnchor) { root.remove(entry.padAnchor); M.disposeModels(entry.padAnchor); }
    live.delete(id);
  }

  /**
   * Which records deserve geometry this frame: the selection always, then the nearest few inside
   * their layer's nearKm. Cheap because it only ever considers records already on screen.
   */
  function candidates(tMs) {
    const camera = ctx.camera;
    camera.getWorldPosition(_camPos);
    const selected = ctx.selected();
    const out = [];
    const seen = new Set();

    // `layer`: the record's own layer, passed in by the loop that walks it (forge #14: it was looked up
    // twice per record with ctx.layers.find, every frame, over every record of every small layer).
    const consider = (record, forced, layer) => {
      if (!record || seen.has(record.id)) return;
      // A LAYER MAY DECLINE TO HAVE GEOMETRY, and this is the only honest way to say so.
      // modelFor() falls back to a comms satellite for a class it has never heard of and sets
      // userData.generic, which nothing reads -- so a record whose class has no builder would be
      // drawn as a satellite with the card saying nothing about it. Checked before the distance
      // test AND before `forced`, because the selection is exactly when it would be seen.
      //
      // NO LAYER SETS IT TODAY: `oddities`, which it was written for, now has a builder per row.
      // It stays because the next layer to arrive without geometry needs it on the day it lands,
      // and the alternative -- a satellite bus drawn on the Moon -- is what it prevented once.
      const own = layer;
      // 1.9.0: but a record that carries a model of its own (data/smalllists.js `drawn`: the Venera 9 and 10 landers) is drawn.
      if (own && own.noModel && !drawsOnNoModelLayer(record)) return; // 2026-12-11 (3D audit): see drawsOnNoModelLayer
      // 0077 W3-d: and a named place on a world's ground (registry/sites.yaml `class: feature`) has nothing standing on it.
      if (record.meta && record.meta.siteKind === 'feature') return;
      const p = propagate(record, tMs);
      if (!p) return;
      const pos = stage.toScene(p, p.frame, tMs);
      if (!pos) return; // stage.js could not express this frame: no model, no glyph, no guess
      const d = pos.distanceTo(_camPos);
      const nearUnits = ((layer && layer.nearKm) || 2000) / stage.unitKm;
      if (!forced && d > nearUnits) return;
      // nearKm alone let the home view, parked 22 000 km out, draw whatever MEO/GEO satellite or
      // rock was passing as an unlabelled 84 px model in front of the Earth (#269, measured
      // 2026-09-28: three satellite buses 15-18 units from a camera 22 from the Earth). Unasked,
      // a model is only drawn when the camera is near IT, not near the world it is framing.
      if (!forced && d > FOCUS_SHARE * _camPos.length()) return;
      seen.add(record.id);
      out.push({ record, pos, d, forced, p });
    };

    if (selected) consider(selected, true, ctx.layers.find((l) => l.id === selected.layer));
    for (const layer of ctx.layers) {
      if (!ctx.isLayerOn(layer.id)) continue;
      // A layer with thousands of members is not worth scanning for proximity every frame; the
      // glyph is the right drawing at that density anyway.
      const recs = ctx.recordsFor(layer.id);
      if (recs.length > 600) continue;
      for (const r of recs) consider(r, false, r.layer === layer.id ? layer : ctx.layers.find((l) => l.id === r.layer));
      if (out.length > POOL * 3) break;
    }

    out.sort((a, b) => (b.forced ? 1 : 0) - (a.forced ? 1 : 0) || a.d - b.d);

    // THE EXTRA SLOTS PREFER A REAL MODEL. The first POOL are the nearest, which is the honest
    // ordering and the one a person expects: what you have flown to is what gets geometry. Above
    // that the pool is a bonus the device has earned, and the maintainer asked for it to be spent well --
    // "more and better to load real models and not cubes". So among the candidates beyond the
    // floor, the ones with a file of their own come first, and distance breaks the tie.
    if (out.length > POOL) {
      const head = out.slice(0, POOL);
      const tail = out.slice(POOL);
      const real = (c) => { const e = realModelFor(c.record); return e && e.file ? 0 : 1; };
      tail.sort((a, b) => real(a) - real(b) || a.d - b.d);
      out.length = 0;
      out.push(...head, ...tail);
    }

    // DOCKED VEHICLES. A Dragon, two Progresses and a Cygnus berthed to the station really are at
    // the station's position -- the catalogue is right and so is the propagation. Drawing each of
    // them as its own model puts five overlapping spacecraft at one point, which reads as a
    // rendering bug and was reported as one.
    //
    // So a candidate inside an already-accepted model's drawn radius is skipped. At this scale it
    // would be *inside* that model, and a shape you cannot see is not worth a draw call. The
    // selection is never skipped: if you asked for the Dragon, you get the Dragon.
    const f = camera.projectionMatrix.elements[5];
    const h = (ctx.renderer && ctx.renderer.domElement && ctx.renderer.domElement.clientHeight) || 800;
    // Where the camera will stand when the flight it is on ends: null with none (flightShare, above).
    const arrive = ctx.cameraRig && ctx.cameraRig.arrivalPosition ? ctx.cameraRig.arrivalPosition(_arrive) : null;
    gatherOthers();
    const kept = [];
    const hidden = [];
    for (const c of out) {
      // The SAME pixels as the scale below (update() reads c.px), or a big Starship is drawn large and
      // still swallows its neighbours as though it were small. One number, two readers.
      const was = live.get(c.record.id);
      const px = easedPixels(was ? was.pxBudget : 0, heroPixels(c.record, c.forced, selectedPx, groundPx) * flightShare(c.d, arrive ? c.pos.distanceTo(arrive) : NaN), frameMsNow);
      c.px = px;
      // The model may not exist yet on the frame it is first considered; half a unit is the
      // convention every shape is built to, and this only decides which neighbour is hidden.
      const reach = (live.get(c.record.id) || {}).reach || 0.5;
      const was2 = live.get(c.record.id);
      const trueS = was2 ? trueGroundScale(was2.spanM, was2.spanUnits, stage.unitKm) : 0;
      c.drawnRadius = trueS > 0 ? trueS * reach : groundCap(heroScale(px, c.d, h, f, altitudeCapApplies(c.record) ? c.pos : null, reach, nearAlt(c)), reach, stage.unitKm, !altitudeCapApplies(c.record), c.d, stageRadiusUnits()) * reach; // how far it reaches, in world units
      const swallowedBy = c.forced ? null : kept.find((k) => k.pos.distanceTo(c.pos) < k.drawnRadius);
      if (swallowedBy) {
        hidden.push({ record: c.record, insideOf: swallowedBy.record });
        continue;
      }
      kept.push(c);
      if (kept.length >= cap) break;
    }
    // What was hidden is worth knowing rather than silently dropping: the card layer can say
    // "4 vehicles are docked here" from this, and today it at least makes the behaviour findable.
    lastHidden = hidden;
    return kept;
  }

  function update(tMs, at = {}) {
    // THE FADE RUNS ON FRAMES, NOT ON THE CLOCK. It was `tMs`, which is the app's clock: with time
    // paused that never advances, so a model acquired while paused stayed at opacity 0 for good --
    // pause, fly to a lander, and there is a dot where the lander should be. MEASURED in headless
    // Chrome on 2026-10-05 (clock.setPaused(true), then select: six models, six at opacity 0). At
    // 1000x it was the other failure, a fade over in one frame. `frameMs` is the real frame
    // length main.js already passes (and the film's virtual one, so a rendered trip is unchanged).
    selectedPx = selectedPixels(at.bandPx);
    groundPx = groundSelectedPixels(at.bandPx, ctx.renderer && ctx.renderer.domElement ? ctx.renderer.domElement.clientWidth : 0);
    frameMsNow = Number.isFinite(at.frameMs) && at.frameMs > 0 ? Math.min(at.frameMs, 1000) : 16;
    fadeNow += Math.min(frameMsNow, 100);
    lastTMs = fadeNow;
    simTMs = tMs;
    bandNow = Number(at.bandPx) || 0;
    const camera = ctx.camera;
    if (!camera) return;

    // How much room is there, and is the picture holding still? The frame duration comes from the
    // loop that called us; stillness is measured here, from the camera itself, because that is the
    // thing that would make a new model pop into a moving picture.
    const nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (Number.isFinite(at.frameMs) && at.frameMs > 0) {
      frameWindow.push(Math.min(at.frameMs, 1000));
      if (frameWindow.length > 30) frameWindow.shift();
    }
    camera.getWorldPosition(_camPos);
    const moved = !_camWas.had
      || _camPos.distanceToSquared(_camWas.pos) > 1e-12
      || Math.abs(camera.quaternion.dot(_camWas.quat)) < 0.9999999;
    _camWas.pos.copy(_camPos);
    _camWas.quat.copy(camera.quaternion);
    _camWas.had = true;
    if (moved) stillSince = null;
    else if (stillSince === null) stillSince = nowMs;
    const next = nextHeroCap({
      cap,
      medianFrameMs: medianFrame(),
      stillMs: stillSince === null ? 0 : nowMs - stillSince,
      sinceGrowMs: nowMs - lastGrowAt,
      latched: at.latched === true,
      saveData: at.saveData === true,
    });
    if (next > cap) lastGrowAt = nowMs;
    cap = next;

    // Not in the sky view. From the ground a satellite IS a moving point of light -- drawing a
    // metre-accurate model of one hanging over the horizon would be a picture of something nobody
    // has ever seen, which is the failure this whole product is organised against. The glyph is
    // the honest drawing there.
    if (ctx.skyView && ctx.skyView.active) {
      for (const id of [...live.keys()]) release(id);
      return;
    }

    let sun = ctx.worlds && ctx.worlds.sunDirScene ? ctx.worlds.sunDirScene() : null;

    const want = candidates(tMs);
    // Nothing is drawn until the shapes are here (warmModels, above); `live` is empty until then.
    if (!M) { if (want.length) warmModels(); return; }
    const wanted = new Set(want.map((c) => c.record.id));
    // A MODEL NOBODY WANTS ANY MORE IS PUT AWAY. This line was lost on 2026-10-05 (public #466,
    // which moved the lighting below it), and from then on a model, once drawn, stayed drawn where
    // it had last been placed: Sedna, Eris and Voyager 1 from the trip past Jupiter hung in Orion
    // on the next trip, and a trip's `hides:` could not remove them because nothing could
    // (internal #400). tests/test_remaining_trips.mjs holds the line.
    for (const id of [...live.keys()]) if (!wanted.has(id)) release(id);

    // WHICH WORLD LIGHTS THE MODELS: the one whose drawn surface is nearest the camera. After
    // candidates(), because that is what gathers the other worlds.
    //
    // It decides two things, and the second was simply wrong before 2026-10-05. (1) Planet-shine
    // (models.js setPlanetShine: one world a frame, because the uniforms are shared). (2) WHERE
    // THE SUN IS. The models were lit from the direction of the Sun as seen from the STAGE's
    // origin. Every landing site is reached on the Earth's stage, and from Mars the Sun is tens of
    // degrees from where the Earth sees it -- MEASURED in headless Chrome that day: InSight and
    // Curiosity stood in full sunlight, lit from overhead, on a Mars that was black with night all
    // the way to the horizon. worlds.js already works out the Sun's direction at each world for
    // that world's own shader, so the models beside a world now use the same vector, and the one
    // directional light that built-in materials read is turned to match (worlds.update points it
    // from the stage origin again at the top of every frame, so this never sticks).
    const lit = nearestWorldToCamera(camera);
    if (lit && lit.id !== stage.worldId && ctx.worlds.meshFor) {
      const mesh = ctx.worlds.meshFor(lit.id);
      const u = mesh && mesh.material && mesh.material.uniforms && mesh.material.uniforms.uSunDir;
      if (u && u.value && u.value.lengthSq() > 0) sun = _sunHere.copy(u.value).normalize();
    }
    if (sun) {
      M.setSunDirection(sun);
      if (ctx.worlds && ctx.worlds.light) ctx.worlds.light.position.copy(sun).multiplyScalar(1e5);
    }
    M.setPlanetShine(lit ? lit.id : null, lit ? lit.centre : null, lit ? lit.radius : 0);
    // EARTHSHINE AT THE MOON'S GROUND (public #1694): how near the camera is sets the next frame's drawing gain (worlds.js
    // earthshineAdapt), and the models beside the Moon take the Earth's light on their night side (models.js setEarthLight).
    {
      const onMoon = !!(lit && lit.id === 'moon' && lit.radius > 0);
      if (ctx.worlds && ctx.worlds.setEarthshineAdapt) ctx.worlds.setEarthshineAdapt(onMoon ? earthshineAdapt(camera.position.distanceTo(lit.centre) / lit.radius - 1) : 0);
      const es = onMoon && ctx.worlds && ctx.worlds.earthshine ? ctx.worlds.earthshine() : null;
      if (M.setEarthLight) M.setEarthLight(es && es.dir ? es.dir : null, es ? es.drawn : 0);
    }
    // The Sun's rim and the panels' glint by device tier (models.js setLightTier, public #266):
    // read each frame, so a promotion or the frame-rate latch is followed without an event.
    if (M.setLightTier) M.setLightTier(ctx.latch && ctx.latch.latched ? 0 : ctx.quality && Number.isFinite(ctx.quality.tier) ? ctx.quality.tier : 0);
    // The panels' anisotropic glint and the foil's sheen (models.js surfaceTermsGLSL, internal
    // #161): on a device of tier 1 and up that has not latched to the plain look.
    const q = ctx.quality;
    M.setSurfaceTerms(!!q && q.tier >= 1 && !(ctx.latch && ctx.latch.latched));

    // pixels = (size / distance) * (viewportHeight / 2) * f, with f = 1 / tan(fovY / 2).
    const f = camera.projectionMatrix.elements[5];
    const h = (ctx.renderer && ctx.renderer.domElement && ctx.renderer.domElement.clientHeight) || 800;
    const selectedId = ctx.selected() ? ctx.selected().id : null;
    let placeAt = null; // the selected site at its real size, for its sky and ground (siteplace.js)
    let lampAt = null; // the selected lander on a world's ground, for our lamp on that ground (groundLamp below)

    for (const c of want) {
      const entry = acquire(c.record);
      setLift(entry, c.record.id === selectedId);
      const obj = entry.obj;
      obj.position.copy(c.pos);

      // The pixel budget candidates() worked out: the selected size or the plain one, by the flight's share, eased.
      const px = c.px > 0 ? c.px : heroPixels(c.record, c.record.id === selectedId, selectedPx, groundPx);
      entry.pxBudget = px;
      // A launch is at its real height only while it stands on its pad (siteplace.js onPadNow); from liftoff on, the pixel rule as before.
      entry.onPad = entry.pad && stage.worldId === 'earth' && !!(c.p && c.p.phase === 'pre');
      if (entry.onPad) entry.padP = c.p; // its pad, earth-fixed, for the ground it leaves behind (siteplace.js padHolder)
      // A launch just lifted off: the share of the way from its real height to the pixel rule (siteplace.js liftoffShare), 1 once
      // there; 0 on the pad and for anything that never stood on one.
      entry.climbK = !entry.pad || entry.onPad ? 0 : c.p && c.p.phase === 'ascent' && placeMod ? placeMod.liftoffShare((tMs - c.record.ascent.t0Ms) / 1000) : 1;
      const trueS = entry.climbK >= 1 ? 0 : trueGroundScale(entry.spanM, entry.spanUnits, stage.unitKm);
      const ruled = () => groundCap(heroScale(px, c.d, h, f, altitudeCapApplies(c.record) ? c.pos : null, entry.reach, nearAlt(c)), entry.reach, stage.unitKm, !altitudeCapApplies(c.record), c.d, stageRadiusUnits());
      // Off its pad, no taller than the free band above a phone's card leaves room for (siteplace.js climbCap).
      const rule = () => entry.pad && placeMod ? Math.min(ruled(), placeMod.climbCap(bandNow, entry.reach, c.d, h, f)) : ruled();
      const size = !(trueS > 0) ? rule() : entry.climbK > 0 ? placeMod.blendScale(trueS, rule(), entry.climbK) : trueS;
      obj.scale.setScalar(size);
      // Its foot on the pad, not its middle (siteplace.js padFoot), less as it climbs.
      entry.lift = entry.footY && entry.climbK < 1 ? -entry.footY * size * (1 - entry.climbK) : 0;
      if (entry.lift && placeMod) placeMod.padFoot(obj, c.pos, -entry.lift);
      entry.mid = entry.pad && entry.climbK < 1 ? entry.lift + entry.midY * size : 0; // its drawn middle over its place (main.js padAim)
      entry.px = c.d > 0 ? (2 * (entry.reach || 0.5) * size / c.d) * (h / 2) * f : 0;

      // The burn signal. propagate() already returned `phase` and `f` for this record a few
      // lines ago in candidates(); ascent() has computed both since it was written and nothing
      // has ever read them, so a rocket's plume has never once been visible. This is that wire.
      // It is per-frame state, which is why it goes on the object and not into parse-time meta.
      if (c.p && c.p.phase) obj.userData.burn = { on: c.p.phase === 'ascent', f: c.p.f };

      // WHERE IT IS GOING. propagate/ascent.js returns the unit tangent of the arc it draws, in
      // the arc's own frame; stage.dirToScene() turns that into a scene direction, because a frame
      // change is a rotation and a translation and only the rotation applies to a direction.
      // models.js aims the vehicle's +Y along it. Per-frame state on the object, exactly as `burn`
      // is, and absent for every record whose propagator returns no tangent -- which is all of
      // them except a launch, and which the attitude code falls back for.
      if (c.p && c.p.tangent) {
        const dir = stage.dirToScene(c.p.tangent, c.p.frame, _climb, tMs);
        obj.userData.climb = dir ? { x: dir.x, y: dir.y, z: dir.z } : null;
      } else if (obj.userData.climb) {
        obj.userData.climb = null;
      }

      // Attitude wants the nadir direction: from the object toward the centre of its world --
      // the origin for anything on or around the stage's own, the drawn disc for a site on
      // another (nadirOf).
      nadirOf(c.record, c.pos, drawnCentre, _v, c.p && c.p.frame);
      // What a craft's law points at besides the Sun and its world (scene/attitude.js), as per-frame state on the object: the north
      // of the sky it is drawn in for wings that lie north and south and for a telescope's fixed gaze, the Earth for a far dish.
      const law = obj.userData.attitude;
      if (law === 'geo' || law === 'sun') {
        const n = stage.dirToScene(NORTH, c.p && c.p.frame, _climb, tMs);
        obj.userData.north = n ? { x: n.x, y: n.y, z: n.z } : null;
      } else if (law === 'earth' || law === 'spin') {
        const e = drawnCentre('earth', _earthAt);
        obj.userData.earthDir = e && e.distanceToSquared(c.pos) > 0 ? { x: e.x - c.pos.x, y: e.y - c.pos.y, z: e.z - c.pos.z } : null;
      }
      // The direction of travel, for a radar that rolls to look to one side and for a station that flies one end forward: the next two seconds of its own orbit (internal #78).
      if ((obj.userData.sarRoll || law === 'lvlh') && c.p) {
        const p2 = propagate(c.record, tMs + 2000);
        const d = p2 && p2.frame === c.p.frame ? stage.dirToScene({ x: p2.x - c.p.x, y: p2.y - c.p.y, z: p2.z - c.p.z }, c.p.frame, _climb, tMs) : null;
        obj.userData.heading = d ? { x: d.x, y: d.y, z: d.z } : null;
      }
      // A comet's tail goes by its distance from the Sun and by whether it is the selected one
      // (models.js cometTailVisible): per-frame state on the object, as `burn` is.
      if (obj.userData.tails) { obj.userData.sunAu = M.sunAuOf(c.p); obj.userData.selected = c.record.id === selectedId; }
      M.updateModelAttitude(obj, c.record, sun, _v, tMs);
      const tailHolder = obj.userData.tailHolder; // 0079 B1: begin -- the nucleus turns, the tails keep pointing away from the Sun
      if (tailHolder) _qTail.copy(obj.quaternion);
      // 0079 B1: end
      if (obj.userData.spin && spinMod) spinMod.applySpin(obj, obj.userData.spin, tMs, spinToScene(tMs), _spinBasis, _spinX, _spinY, _spinZ); // 0077 W3-d
      // 0079 B1: begin
      if (tailHolder && obj.userData.spin && spinMod) {
        tailHolder.quaternion.copy(obj.quaternion).invert().multiply(_qTail);
        tailHolder.position.set(obj.userData.tailX, 0, 0).applyQuaternion(tailHolder.quaternion);
      }
      // 0079 B1: end

      // The contact shadow leans away from the Sun, in the model's own frame (groundShadowPose).
      const shadow = sun && obj.userData.attitude === 'up' ? obj.getObjectByName(SHADOW_NAME) : null;
      if (shadow) {
        _sunLocal.set(sun.x, sun.y, sun.z).applyQuaternion(_q.copy(obj.quaternion).invert());
        const pose = groundShadowPose(_sunLocal);
        const r = shadow.userData.reach || 0.5;
        shadow.position.set(pose.x * r, SHADOW_LIFT, pose.z * r);
        shadow.material.userData.baseOpacity = pose.opacity;
        if (entry.fadeStart == null) shadow.material.opacity = pose.opacity;
      }

      // The patch under a lander fades out as the camera pulls away (models.js groundPatchFade).
      const groundPatch = obj.userData.groundPatch;
      if (groundPatch && c.record.id === selectedId && c.record.meta && c.record.meta.world) lampAt = { world: c.record.meta.world, obj, reach: entry.reach, entry };
      if (groundPatch) {
        M.fadeGroundPatch(groundPatch, c.d, (ctx.layers.find((l) => l.id === c.record.layer) || {}).nearKm / stage.unitKm, entry.fadeStart == null);
        // WHERE THE MAP'S TILES ARE THE GROUND, THEY ARE (forge #823 review): the patch is for a ground the map cannot show
        // up close (Low, tier 0, draws no tiles); over the tiles it read as a pale plate on real craters. Asked twice a second.
        const nowT = lastTMs || 0;
        if (!(entry.tilesAskedAt > nowT - 500 && entry.tilesAskedAt <= nowT)) { entry.tilesAskedAt = nowT; entry.overTiles = tilesShowing(ctx, c.record.meta && c.record.meta.world); }
        if (entry.overTiles) groundPatch.visible = false;
      }
      // Each frame while the lamp is on, and once as it goes out: the look of a tier can swap the patch's materials (scene/pbr.js).
      if (entry.lampSpill) { const lit = M.floodLightOn(); if (lit || entry.spilt) { spillLamp(entry.obj, lit); entry.spilt = lit; } }

      // A rocket on a hand-kept pad is drawn only around its listed liftoffs (realmodels.js padVehicleShown).
      // entry.padHidden: arrivalOf reads it (nothing drawn, nothing to be met low by); true until the gate below lets it through.
      entry.padHidden = true;
      if (!padVehicleShown(c.record, tMs)) { obj.visible = false; continue; }
      entry.padHidden = false;
      if (!obj.visible) {
        obj.visible = true;
        entry.fadeStart = fadeNow;
      }
      if (entry.placed && c.record.id === selectedId && (!entry.pad || entry.climbK < 1)) placeAt = entry;
      // Fade by opacity where the material allows it; a model that pops is the tell that this is
      // a swap rather than an approach.
      if (entry.fadeStart != null) {
        const k = Math.min(1, Math.abs(fadeNow - entry.fadeStart) / FADE_MS);
        obj.traverse((n) => {
          if (n.material && n.material.transparent !== undefined) {
            // A material that was DESIGNED translucent -- the additive plume at 0.55 -- keeps
            // its own opacity as the ceiling. Writing k straight in stamped that 0.55 to a hard
            // 1 the moment the fade finished, and turned its transparency off with it.
            const ceiling = n.material.userData && n.material.userData.baseOpacity;
            const top = Number.isFinite(ceiling) ? ceiling : 1;
            // A material that is transparent by design (the patch's soft edge is an alpha on its vertices) stays so.
            n.material.transparent = k < 1 || top < 1 || !!(n.material.userData && n.material.userData.alwaysTransparent);
            n.material.opacity = k * top;
          }
        });
        if (k >= 1) entry.fadeStart = null;
      }
    }
    groundLamp(lampAt);
    sitePlace(placeAt, sun);
  }

  // A SITE MET LOW BY DAY HAS A SKY AND A GROUND (public #1726, scene/siteplace.js): the selected one, after its model is placed. The
  // soft disc under it gives way to the shadow the ground draws. Nothing at night and from space: the shares are 0 there.
  let place = null;
  const toPad = (p) => stage.toScene(p, p.frame, simTMs);
  function sitePlace(entry, sun) {
    if (!place && entry && placeMod) place = placeMod.createSitePlace(scene, ctx);
    if (!place) return;
    const on = entry && sun && root.visible && !(ctx.skyView && ctx.skyView.active);
    const k = place.frame(on ? { obj: entry.pad ? placeMod.padHolder(entry, root, toPad) : entry.obj, shape: entry.obj, noShadow: entry.pad && !entry.onPad, record: entry.record, spanM: entry.spanM, spanUnits: entry.spanUnits, platform: entry.platform, footY: entry.footY || 0, sun, camera: ctx.camera, mPerUnit: stage.unitKm * 1000 } : null);
    ctx.daySky = k;
    const g = place.ground();
    if (g > 0) { const disc = entry.obj.getObjectByName(SHADOW_NAME); if (disc) disc.material.opacity *= 1 - g; }
  }

  // OUR LAMP ON THE GROUND (forge #823): with the card's lamp on, the selected lander's world lights the ground round it
  // (scene/worlds.js WORLD_FRAG `uLamp`, shared by its tiles). The spot is the lander's place on the body, in the world mesh's own
  // frame; its radius LAMP_GROUND_REACHES of the lander's drawn reach. Put out on the world that had it when nothing asks.
  let lampWorld = null;
  const _lampAt = new THREE.Vector3();
  function groundLamp(at) {
    const on = !!at && M.floodLightOn();
    const mesh = on && ctx.worlds && ctx.worlds.meshFor ? ctx.worlds.meshFor(at.world) : null;
    const u = mesh && mesh.material && mesh.material.uniforms && mesh.material.uniforms.uLamp ? mesh.material.uniforms : null;
    if (lampWorld && lampWorld !== u) { lampWorld.uLamp.value.w = 0; lampWorld = null; }
    if (!u) return;
    // Centred on the lander itself, not on its wrapper's origin: a file laid over (Athena) lies beside its origin, and the
    // pool sat off to one side (review of 2026-12-05). The centre of what is drawn, kept in the wrapper's frame once.
    if (!at.entry.lampCentre || at.entry.lampCentreOf !== at.obj) {
      const box = new THREE.Box3();
      at.obj.updateMatrixWorld(true);
      at.obj.traverse((n) => { if (n.isMesh && !n.userData.noReach && !(n.parent && n.parent.userData && n.parent.userData.noReach)) box.expandByObject(n); });
      at.entry.lampCentre = box.isEmpty() ? new THREE.Vector3() : at.obj.worldToLocal(box.getCenter(new THREE.Vector3()));
      at.entry.lampCentreOf = at.obj;
    }
    at.obj.localToWorld(_lampAt.copy(at.entry.lampCentre));
    mesh.worldToLocal(_lampAt);
    const r = _lampAt.length();
    const drawnReach = (at.reach || 0.5) * at.obj.scale.x;
    const worldR = ctx.worlds.drawnRadiusUnits ? ctx.worlds.drawnRadiusUnits(at.world) : 0;
    if (!(r > 0) || !(worldR > 0)) return;
    _lampAt.divideScalar(r);
    u.uLamp.value.set(_lampAt.x, _lampAt.y, _lampAt.z, M.FLOOD_LEVEL * LAMP_GROUND_LEVEL);
    u.uLampCos.value = Math.cos(Math.min(0.5, (drawnReach * LAMP_GROUND_REACHES) / worldR));
    lampWorld = u;
  }

  return {
    update,
    count: () => live.size,
    /** The cap the device has earned, for the status panel and for a browser check. */
    poolCap: () => cap,
    /** [{record, insideOf}] -- vehicles docked to something that is drawn. */
    hidden: () => lastHidden,
    /**
     * How much of this record's MODEL is on screen right now, 0..1. The dot layer multiplies its
     * own opacity by (1 - this), so an object is drawn once: as its model while the model is
     * there, as its dot otherwise. 0 when there is no model, when it is docked inside a neighbour
     * and hidden, when the whole hero layer is off, and rising with the fade-in rather than
     * snapping -- a dot that vanishes before the model has arrived is an object that blinks.
     * The maintainer, 2026-09-20: "we shouldn't repeat the dot with 3d object if 3d object rendered on
     * screen, if not - dot".
     */
    /**
     * WHERE TO MEET A SITE WHOSE ROUTE SAYS HOW (realmodels.js `arrive`, forge #126), from its drawn file's own frame:
     * `offset`, the direction from the model to the camera, and `up`, its ground's up, both in scene axes; `distanceK`, the
     * share of the arrival distance to stand at. Null until the file is drawn, and for every route without `arrive`.
     * @param {string} id
     * @returns {{offset: {x:number,y:number,z:number}, up: {x:number,y:number,z:number}, distanceK: number}|null}
     */
    /** How far over its record's place the drawn middle of a launch on or just off its pad is (main.js padAim); 0 once it has climbed to the pixel rule; null: not drawn. */
    padLift(id) { const e = live.get(id); return e && e.pad && e.obj ? e.mid || 0 : null; },
    /** A launch met low's drawn half width and half height, scene units, while padLift is above 0 (ui/labels.js names it beside the stack); null otherwise. */
    padBox(id) { const e = live.get(id); return e && e.pad && e.obj && e.mid > 0 ? { halfW: e.halfW * e.obj.scale.x, halfH: e.halfH * e.obj.scale.x } : null; },
    /** Does this record's route ask to be met low (realmodels.js `arrive`)? Asked before the flight, so nothing else waits. */
    wantsLowArrival(record) {
      // A launch only while still on its pad: siteplace.js onPadNow's rule, inline, as this is asked before that module is fetched.
      try { const r = realModelFor(record); return !!(r && r.arrive) && (!r.standsOnPad || simTMs < (record.ascent || {}).t0Ms); } catch { return false; }
    },
    arrivalOf(id) {
      const entry = live.get(id);
      if (!entry || !entry.upgraded || !entry.arrive || !entry.obj) return null;
      // A pad whose rocket is not drawn now (padVehicleShown: only around its listed liftoffs) has nothing to be met low by:
      // the usual arrival and its mark stand (#1722: LC-39A was flown to 555 m over an empty spot).
      if (entry.padHidden) return null;
      // A launch that has lifted off since the flight began is no longer on the ground: the usual arrival stands.
      if (entry.pad && !entry.onPad) return null;
      // Its band fit and aim come with siteplace.js (asked for when the file was drawn): until it is here, not yet (main.js asks again).
      if (entry.pad && !placeMod) return null;
      const a = entry.arrive;
      const el = (Number(a.elevationDeg) || 12) * Math.PI / 180;
      const az = (Number(a.fromDeg) || 0) * Math.PI / 180;
      entry.obj.updateMatrixWorld(true);
      const q = entry.obj.getWorldQuaternion(new THREE.Quaternion());
      const up = new THREE.Vector3(0, 1, 0).applyQuaternion(q).normalize();
      const offset = new THREE.Vector3(Math.cos(az) * Math.cos(el), Math.sin(el), Math.sin(az) * Math.cos(el)).applyQuaternion(q).normalize();
      // `spans` (public #1722): a site drawn at its real size is met from that many of its own widths, whatever the
      // flight's distance was (the Earth's ground is flown to from 3 000 km, scene/framing.js groundDistanceKm).
      const distanceUnits = Number(a.spans) > 0 && entry.spanM > 0 ? (Number(a.spans) * entry.spanM) / 1000 / stage.unitKm : 0;
      // `aim` (realmodels.js PAD_ARRIVE): the camera looks that share of the height up the stack, not at its foot.
      // A launch on its pad (siteplace.js padArrival): farther off on a phone, to fit the free band, and aimed up the stack.
      return { offset: { x: offset.x, y: offset.y, z: offset.z }, up: { x: up.x, y: up.y, z: up.z }, distanceK: Number(a.distanceK) || 0.6, distanceUnits, ...(entry.pad && placeMod && placeMod.padArrival(ctx, bandNow, a, distanceUnits, entry.spanM / 1000 / stage.unitKm)) };
    },
    drawnOpacity(id) {
      const entry = live.get(id);
      const shown = modelOpacity(entry, root.visible, lastTMs, FADE_MS);
      // A model smaller than its own dot does not take the dot away (modelShareByPixels).
      return shown > 0 ? shown * modelShareByPixels(entry.px) : 0;
    },
    /**
     * How far this record's model reaches from its centre, in scene units, as drawn this frame; 0
     * when no model is drawn. The tracked object's reticle (ui/hud.js, spec 0047 req 1) is sized
     * from it, so the brackets sit round the station's trusses and not round a dot it replaced.
     */
    drawnReach(id) {
      const entry = live.get(id);
      if (!entry || !entry.obj || !entry.obj.visible || !root.visible) return 0;
      return (entry.reach || 0.5) * entry.obj.scale.x;
    },
    /**
     * How many CSS pixels across this record's model is on screen this frame (its longest reach,
     * both ways); 0 when no model is drawn for it, which is also the answer while its shape is
     * still on the way. The drift asks a few seconds into a stay (ui/drift.js aDot) and does not
     * dwell on a dot.
     */
    drawnPx(id) {
      const entry = live.get(id);
      if (!entry || !entry.obj || !entry.obj.visible || !root.visible) return 0;
      return entry.px || 0;
    },
    /**
     * Every drawn model near the pointer, for scene/pickrank.js (internal #341): a model is one target as
     * big as it looks. The work is scene/modelpick.js, fetched with the shapes (warmModels): no model is
     * drawn before they are here. Not a model still fading in, nor one smaller than a dot, which the dot carries.
     */
    pickAll(ndcX, ndcY, camera, vp, reachPx = 24) {
      if (!pickMod || !root.visible) return [];
      return pickMod.pickModels(live.values(), (e) => e.px >= MODEL_CARRIES_PX && modelOpacity(e, true, lastTMs, FADE_MS) >= 0.5, ndcX, ndcY, camera, vp, reachPx);
    },
    setVisible(b) { root.visible = !!b; },
    dispose() {
      for (const id of [...live.keys()]) release(id);
      if (place) { place.dispose(); place = null; ctx.daySky = 0; }
      scene.remove(root);
    },
  };
}
