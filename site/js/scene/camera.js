// scene/camera.js — damped orbit controls + eased flights.
//
// Contract (tests/test_contract.mjs):
//   createCameraRig(camera, domElement) -> { update(dt), flyTo({targetScene, distance, ms}),
//                                            follow(getPosFn), stopFollow(), onUserInput(fn), state }
//
// No OrbitControls: three's examples are not vendored and there is no build step. This is a small
// spherical-orbit controller written against pointer events, with exponential damping that gives
// both smoothing while dragging and coasting after release.
//
// Units: scene units throughout (km / stage.unitKm). Angles radians. Time: `dt` is seconds; a
// value that looks like milliseconds is converted, because main.js may hand either.
//
// prefers-reduced-motion: flights become an instant set plus a fade the UI can hook, either via
// the `camera-fade` CustomEvent on domElement or via onFade(fn).
//
// A flight ends EXACTLY ONCE and always says how. `onArrive(reason)` gets 'done' when the flight
// reached its destination and 'skipped' when finishFlight() collapsed it there. A flight that was
// ended without arriving calls `onCancel(reason)` if the caller supplied one and `onArrive(reason)`
// otherwise, with 'cancelled' (user input) or 'replaced' (a second flyTo). Before this, both flyTo
// and a pointer drag dropped a live flight's onArrive silently, which hangs anything driven by
// arrivals the first time somebody touches the canvas.
//
// THE TRAP: under prefers-reduced-motion, and for `ms: 0`, a flight arrives SYNCHRONOUSLY --
// onArrive fires before flyTo returns. `onArrive: () => flyTo(next)` is then a recursive call
// chain: a whole itinerary inside one tick with no frame drawn, and a stack overflow if it loops.
// It fails only for the people the accessibility flag protects, so it survives every manual test.
// The rig makes the overflow impossible -- a completion callback never runs inside another one, so
// such a chain advances one step per update() -- but that is a floor, not a feature: a caller with
// an itinerary still schedules its next stop (requestAnimationFrame or a timeout) with a generation
// guard, because the rig can bound the stack and cannot invent the caller's pacing. orbit()'s
// onDone is always deferred to a later update() and can never be synchronous at all.

import { spinStep } from './frame.js';
import * as THREE from '../../vendor/three.module.min.js';
import { stage as theStage } from './stage.js';
import { dragStarted, wheelLogDelta, keysBelongToMap, zoomPanFraction, twistDelta } from './gestures.js';

/**
 * THE EDGE OF THE MAP (internal spec 0075 task 17, DS-D09): 50 billion light-years. The observable
 * universe ends about 46 billion light-years away (data/cosmology.js horizonLy); the last few are an
 * illustration with nothing measured in them (scene/shells.js says so on the scene), and past 50 the
 * wheel stops. scene/handoff.js EDGE_KM is the same distance; tests/test_handoff.mjs holds the two equal.
 */
export const EDGE_LY = 5e10;
const LY_KM = 9460730472580.8;
/** The farthest a camera may stand from what it looks at, in the scene units of a stage of `unitKm`. */
export function edgeDistance(unitKm) {
  return unitKm > 0 ? (EDGE_LY * LY_KM) / unitKm : Infinity;
}
/**
 * The nearest a camera should stand to a point `d` scene units from its stage's origin to see it
 * steady (DS-D10). The GPU holds positions and the view in float32, 7 digits: a point 18 300 units
 * out (TON 618 on the local-group stage) is placed to 0.002 units, which from 0.4 units is 4 px of
 * wander as the camera turns (tests/test_localvolume.mjs measured it). From a thousandth of its
 * distance it is a tenth of a pixel. Pure.
 */
export function steadyDistance(d) {
  return Number.isFinite(d) && d > 0 ? d * 1e-3 : 0;
}

// docs/design-language.md: camera motion is always eased, cubic-bezier(0.2, 0.8, 0.2, 1),
// 600-900 ms, never a cut.
const EASE = [0.2, 0.8, 0.2, 1];
const DEFAULT_FLIGHT_MS = 750;
const REDUCED_FADE_MS = 220;

// Damping time constant. Smaller is snappier, larger coasts longer.
const TAU_ORBIT = 0.10;
const TAU_DOLLY = 0.12;
const TAU_PAN = 0.09;

// A world is never entered: the closest the camera may come to the stage's world centre is
// radius * 1.02 (spec 0005 design, "Camera").
const WORLD_CLEARANCE = 1.02;
/** Polar angle from the up, at most, while a site's floor is lowered: two degrees above its horizon. */
export const LOW_MAX_POLAR = Math.PI / 2 - (2 * Math.PI) / 180;

/**
 * A TURN SLOWS NEAR THE GROUND. A drag turned the camera a fixed angle per pixel at any distance, so a camera low over a world
 * swung its whole ground past in a flick: over the Moon at 1.1 radii a thumb's 100 px raced 1 400 km of ground through
 * the picture. A turn of a about the target moves the camera a x pivot (its distance from the target), and the ground
 * below, seen from the camera's height h over it, sweeps through the picture at a x pivot / h. So the hand's turn is
 * scaled by NEAR_TURN_FULL x h / pivot, between NEAR_TURN_MIN and 1: turning round a world's centre from two radii out
 * (h = pivot / 2) or round a site from straight over it (h = pivot) is as it was, and lower over a world the ground
 * crosses the picture at one speed. Every turn a hand makes (drag, twist, arrow keys, a pad); flights and the slow turn
 * are the app's.
 */
export const NEAR_TURN_FULL = 2;
export const NEAR_TURN_MIN = 0.15;
/** The share of a hand's turn about a target `pivot` away, the camera `height` over the ground (any one unit). */
export function nearTurnScale(height, pivot) {
  if (!(height > 0) || !(pivot > 0)) return 1;
  return Math.max(NEAR_TURN_MIN, Math.min(1, (NEAR_TURN_FULL * height) / pivot));
}

const EPS_POLAR = 1e-4;
const MIN_MOVE = 1e-7;

// The first two thirds of a flight keep the old target — that is what "keeps Earth in frame until
// the last third" means in practice (docs/design-language.md, Motion).
const TARGET_DELAY = 0.34;

// Angle between the arrival view direction and the world-to-object radial. 0 would put the world
// exactly behind the object and read as a flat nadir shot; ~34 degrees frames it.
const FRAMING_TILT = 0.6;

/** cubic-bezier(x1,y1,x2,y2) as CSS defines it, solved by Newton-Raphson on x. */
function cubicBezier(x1, y1, x2, y2) {
  const ax = 1 - 3 * x2 + 3 * x1;
  const bx = 3 * x2 - 6 * x1;
  const cx = 3 * x1;
  const ay = 1 - 3 * y2 + 3 * y1;
  const by = 3 * y2 - 6 * y1;
  const cy = 3 * y1;
  const calcX = (t) => ((ax * t + bx) * t + cx) * t;
  const calcY = (t) => ((ay * t + by) * t + cy) * t;
  const slopeX = (t) => (3 * ax * t + 2 * bx) * t + cx;
  return (x) => {
    if (!(x > 0)) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i += 1) {
      const err = calcX(t) - x;
      if (Math.abs(err) < 1e-6) break;
      const d = slopeX(t);
      if (Math.abs(d) < 1e-6) break;
      t -= err / d;
      if (t < 0) t = 0;
      else if (t > 1) t = 1;
    }
    return calcY(t);
  };
}

const ease = cubicBezier(EASE[0], EASE[1], EASE[2], EASE[3]);

// Named curves for opts.ease. 'ui' is the shipped one and stays the default, so no existing call
// changes. The other three exist because one curve cannot serve every length of move:
//   inout   cubic-bezier(0.65, 0, 0.35, 1) -- symmetric, rest to rest. A dolly, up to ~3 s.
//   cruise  15% accelerate / 70% constant / 15% decelerate. Above ~3 s a cubic ease is nearly
//           stationary at both ends and blurs through the middle; Celestia's `goto` ships 10/80/10
//           for the same reason.
//   linear  no ease at all. An eased turn around an object reads as a wobble, not as a move.
const CRUISE_ACCEL = 0.15;
const CRUISE_DECEL = 0.15;

/** Trapezoidal velocity: constant acceleration, cruise, constant deceleration. Area normalised. */
function cruise(x) {
  if (!(x > 0)) return 0;
  if (x >= 1) return 1;
  const a = CRUISE_ACCEL;
  const d = CRUISE_DECEL;
  const c = 1 - a - d;
  const v = 1 / (a / 2 + c + d / 2); // peak velocity that makes the whole area 1
  if (x < a) return (v * x * x) / (2 * a);
  if (x < a + c) return v * (a / 2 + (x - a));
  const u = x - a - c;
  return v * (a / 2 + c + u - (u * u) / (2 * d));
}

const EASES = {
  ui: ease,
  inout: cubicBezier(0.65, 0, 0.35, 1),
  cruise,
  linear: (x) => (x > 0 ? (x < 1 ? x : 1) : 0),
};

function easeFor(name) {
  if (typeof name === 'function') return name;
  return EASES[name] || ease;
}

// A drift around a stop: slow enough to read, fast enough not to look broken. 4-8 deg/s is the
// usable band; a product turntable is 18-30 deg/s, which is 3-5x too fast for someone reading.
const DEFAULT_ORBIT_DEG_S = 6;

function prefersReducedMotion() {
  try {
    // 0076 W4-c: the Motion row's Off (ui/whattoshow.js) is the same answer as the device's.
    if (typeof document !== 'undefined' && document.documentElement && document.documentElement.dataset.srMotion === 'off') return true;
    return (
      typeof globalThis.matchMedia === 'function' &&
      globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  } catch {
    return false;
  }
}

function shortestAngle(from, to) {
  let d = (to - from) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}

function toVector3(v, out) {
  if (!v) return null;
  if (v.isVector3) return out.copy(v);
  if (typeof v.x === 'number') return out.set(v.x, v.y, v.z);
  if (Array.isArray(v) && v.length >= 3) return out.set(v[0], v[1], v[2]);
  return null;
}

/**
 * @param {THREE.PerspectiveCamera} camera
 * @param {HTMLElement} domElement
 * @param {object} [options]
 *   worldRadius      {number}   scene units; distance is clamped to worldRadius * 1.02
 *   worldCentre      {Vector3}  scene position of the world being orbited (default 0,0,0)
 *   minDistance/maxDistance {number}
 *   rotateSpeed/dollySpeed/panSpeed {number}
 *   onFade           {function(ms)} called instead of a flight under prefers-reduced-motion
 */
/**
 * How far to stand from a world to see all of it: 3.5 radii, as it always was, unless the screen is
 * too narrow for that -- then far enough that the globe fills `fill` of the width. Pure.
 *
 * A portrait phone has a narrow horizontal field of view, and 3.5 radii drew Earth about 630 px
 * across on a 390 px screen: the planet's sides were cut off and it never read as a ball (measured
 * 2026-09-22). Landscape screens are height-bound and unchanged.
 */
export function worldFramingDistance(radius, fovDeg, aspect, radii = 3.5, fill = 0.9) {
  const base = radius * radii;
  if (!(radius > 0) || !(fovDeg > 0) || !(aspect > 0)) return base;
  const halfWidthTan = Math.tan((fovDeg * Math.PI / 180) / 2) * aspect;
  const k = fill * halfWidthTan;
  // the silhouette's half-width is tan(asin(R/d)) = R / sqrt(d^2 - R^2); set it to k and solve for d
  return Math.max(base, radius * Math.sqrt(1 + 1 / (k * k)));
}

/**
 * The keys the camera answers (the keyboard section inside createCameraRig says how), exported so
 * the controls hint (ui/keyhint.js, spec 0068) can be held to them: a keycap on screen that the
 * camera ignores is a promise the page breaks (tests/test_keyhint.mjs).
 */
export const CAMERA_KEYS = new Set([
  'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown',
  'PageUp', 'PageDown', 'w', 'W', 's', 'S', '+', '=', '-', '_',
]);

// The most of one frame a flight will take as its own time (see update()).
export const FLIGHT_STEP_CAP_MS = 1000;

export function createCameraRig(camera, domElement, options = {}) {
  const target = new THREE.Vector3();
  const pendingPan = new THREE.Vector3();
  const worldCentre = new THREE.Vector3();
  toVector3(options.worldCentre, worldCentre);

  let azimuth = 0;
  let polar = Math.PI / 2;
  let distance = 1;

  let dAz = 0;
  let dPolar = 0;
  let dLogDist = 0;

  // Basis that maps camera.up onto +Y, so the rig works in a Z-up frame (earth-inertial) as well
  // as three's default Y-up.
  const upQuat = new THREE.Quaternion();
  const upQuatInv = new THREE.Quaternion();
  const lastUp = new THREE.Vector3(0, 0, 0);
  const Y_UP = new THREE.Vector3(0, 1, 0);

  const state = {
    target,
    azimuth,
    polar,
    distance,
    worldRadius: Number(options.worldRadius) || 0,
    subjectRadius: 0, // the chosen world's radius, scene units (setSubjectRadius); 0 is none
    worldCentre,
    minDistance: Number(options.minDistance) || 1e-4,
    maxDistance: Number(options.maxDistance) || Infinity,
    rotateSpeed: options.rotateSpeed ?? 1,
    dollySpeed: options.dollySpeed ?? 1,
    panSpeed: options.panSpeed ?? 1,
    following: false,
    frame: 'inertial',
    riding: false,
    flying: false,
    orbiting: false,
    reducedMotion: prefersReducedMotion(),
    userInteracting: false,
  };
  let clearance = WORLD_CLEARANCE; // setWorldClearance below (public #1722)
  state.clearance = clearance;

  const inputListeners = new Set();
  const fadeListeners = new Set();

  let followFn = null;
  const followPos = new THREE.Vector3();
  // The frame kept round a followed world (scene/frame.js, internal #668): 'inertial' holds still against the stars;
  // 'body' turns the offset with the world, read from spinFn (its orientation, a quaternion) once a frame.
  let spinFn = null;
  let spinBefore = null;
  let frame = 'inertial';
  let flight = null;
  let orbitRun = null;
  // orbit()'s completions are drained here by update(), never called from orbit() itself: a
  // callback that fires before its own starter returns is how an itinerary eats its own stack.
  const pendingDone = [];

  function queueDone(fn, reason) {
    if (typeof fn === 'function') pendingDone.push({ fn, reason });
  }

  // Depth guard: a completion callback never runs inside another completion callback. Under
  // reduced motion (and for ms: 0) a flight arrives synchronously, so `onArrive: () => flyTo(next)`
  // is a recursive call chain -- ten stops in one tick with no frame drawn, and a looping
  // itinerary is a stack overflow that only ever happens to the people the accessibility flag
  // protects. Here the second callback is queued instead of called, so a chain advances one step
  // per update() and the stack cannot grow past two. It still does not give a caller its pacing:
  // schedule the next stop rather than chaining, and keep a generation guard.
  let firingDone = 0;

  function fireDone(fn, reason) {
    if (typeof fn !== 'function') return;
    if (firingDone > 0) {
      pendingDone.push({ fn, reason });
      return;
    }
    firingDone += 1;
    try {
      fn(reason);
    } catch {
      /* a callback must never break the frame */
    } finally {
      firingDone -= 1;
    }
  }

  function drainDone() {
    if (!pendingDone.length) return;
    // A snapshot: anything queued by these callbacks waits for the next frame.
    const batch = pendingDone.splice(0, pendingDone.length);
    for (const { fn, reason } of batch) fireDone(fn, reason);
  }

  /**
   * End a flight, once, telling whoever asked. `arrived` picks the callback: an arrival is always
   * onArrive; a cancellation prefers onCancel and falls back to onArrive so that a caller who
   * passed only onArrive still hears about it instead of waiting forever.
   */
  function endFlight(f, reason, arrived) {
    if (!f || f.ended) return;
    f.ended = true;
    fireDone(arrived ? f.onArrive : f.onCancel || f.onArrive, reason);
  }

  function syncUpBasis() {
    if (lastUp.equals(camera.up)) return;
    lastUp.copy(camera.up);
    upQuat.setFromUnitVectors(camera.up.clone().normalize(), Y_UP);
    upQuatInv.copy(upQuat).invert();
  }

  const _off = new THREE.Vector3();

  /** Read azimuth/polar/distance out of wherever the camera currently is. */
  function readFromCamera() {
    syncUpBasis();
    _off.copy(camera.position).sub(target).applyQuaternion(upQuat);
    distance = _off.length();
    if (distance < 1e-9) {
      distance = Math.max(state.minDistance, 1e-6);
      azimuth = 0;
      polar = Math.PI / 2;
      return;
    }
    azimuth = Math.atan2(_off.x, _off.z);
    polar = Math.acos(THREE.MathUtils.clamp(_off.y / distance, -1, 1));
  }

  function clampDistance(d) {
    // The edge holds on every stage, in that stage's units: a hand on the wheel stops there.
    return THREE.MathUtils.clamp(d, state.minDistance, Math.min(state.maxDistance, edgeDistance(theStage.unitKm)));
  }

  const _unit = new THREE.Vector3();
  const _toTarget = new THREE.Vector3();

  /** Unit offset direction for the current azimuth/polar, in world (scene) axes. */
  function offsetDirection(out) {
    syncUpBasis();
    const sinPhi = Math.sin(polar);
    return out
      .set(sinPhi * Math.sin(azimuth), Math.cos(polar), sinPhi * Math.cos(azimuth))
      .applyQuaternion(upQuatInv);
  }

  /**
   * The camera never enters a world (spec 0005 design). The rule is about the camera's ABSOLUTE
   * position, not its distance to the target -- clamping the latter would shove the camera away
   * from every object that happens to be near the surface. So: walk the ray target + d*u and, if
   * the requested d puts the camera inside the sphere of radius R*1.02 around the world centre,
   * push d out to the far intersection.
   */
  function clearWorld(d, u) {
    const R = state.worldRadius > 0 ? state.worldRadius * clearance : 0;
    if (R <= 0) return d;
    _toTarget.copy(target).sub(worldCentre);
    const b = u.dot(_toTarget);
    const c = _toTarget.lengthSq() - R * R;
    const disc = b * b - c;
    if (disc < 0) return d; // the ray never crosses the sphere
    const root = Math.sqrt(disc);
    const dNear = -b - root;
    const dFar = -b + root;
    // A target outside the sphere (only while a site's floor is lowered, setWorldClearance): the far exit is the other side
    // of the planet, so the camera is held where its ray meets the sphere first (#1722 review).
    if (d > dNear && d < dFar) return dNear > 0 && clearance < WORLD_CLEARANCE ? dNear : dFar; // as before at the usual clearance (spec 0071)
    return d;
  }

  function applyToCamera() {
    // While a site's floor is lowered (setWorldClearance) the screen's up is that site's (main.js lowArrival): the camera keeps
    // two degrees above its horizon, so a drag cannot carry it under the ground it stands on (#1722 review).
    polar = THREE.MathUtils.clamp(polar, EPS_POLAR, clearance < WORLD_CLEARANCE ? LOW_MAX_POLAR : Math.PI - EPS_POLAR);
    distance = clampDistance(distance);
    offsetDirection(_unit);
    const d = clearWorld(distance, _unit);
    camera.position.copy(target).addScaledVector(_unit, d);
    camera.lookAt(target);
    state.azimuth = azimuth;
    state.polar = polar;
    state.distance = distance;
    state.cameraDistance = d;
  }

  function emitUserInput(kind) {
    state.userInteracting = true;
    // Any hand on the camera ends a ride along and gives the ordinary follow back (spec 0048 req 8).
    if (ride) stopRide('input');
    for (const fn of inputListeners) {
      try {
        fn(kind);
      } catch {
        /* a listener must never break the frame */
      }
    }
  }

  function emitFade(ms) {
    for (const fn of fadeListeners) {
      try {
        fn(ms);
      } catch {
        /* ignore */
      }
    }
    if (domElement && typeof domElement.dispatchEvent === 'function') {
      try {
        domElement.dispatchEvent(
          new CustomEvent('camera-fade', { detail: { ms }, bubbles: true }),
        );
      } catch {
        /* CustomEvent is not available outside a browser */
      }
    }
  }

  // ---------------------------------------------------------------- pointer input

  const pointers = new Map(); // pointerId -> {x, y}
  let pinchDistance = 0;
  let pinchAngle = NaN;
  const pinchMid = { x: 0, y: 0 };

  function elementSize() {
    const w = domElement?.clientWidth || domElement?.width || 1;
    const h = domElement?.clientHeight || domElement?.height || 1;
    return { w: w || 1, h: h || 1 };
  }

  /**
   * The share of a hand's turn (nearTurnScale): the camera's height over the ground under it -- the chosen world's
   * (setSubjectRadius: the target is its centre) or else the world the rig keeps out of -- against its distance from the
   * target. 1 with no world.
   */
  function handTurn() {
    let h = NaN;
    if (state.subjectRadius > 0) h = distance - state.subjectRadius;
    else if (state.worldRadius > 0) h = camera.position.distanceTo(worldCentre) - state.worldRadius;
    return nearTurnScale(h, distance);
  }

  function orbitBy(dxPx, dyPx) {
    const { h } = elementSize();
    // A full drag across the height is half a turn: the same feel as OrbitControls. Slower low over a world (handTurn).
    const k = handTurn();
    dAz -= (Math.PI * dxPx * state.rotateSpeed * k) / h;
    dPolar -= (Math.PI * dyPx * state.rotateSpeed * k) / h;
  }

  const _panX = new THREE.Vector3();
  const _panY = new THREE.Vector3();

  function panBy(dxPx, dyPx) {
    const { h } = elementSize();
    const fov = (camera.fov ?? 50) * THREE.MathUtils.DEG2RAD;
    // World units per pixel at the target plane.
    const scale = (2 * distance * Math.tan(fov / 2)) / h;
    camera.matrixWorld.extractBasis(_panX, _panY, _off);
    pendingPan.addScaledVector(_panX, -dxPx * scale * state.panSpeed);
    pendingPan.addScaledVector(_panY, dyPx * scale * state.panSpeed);
  }

  function dollyBy(logDelta) {
    dLogDist += logDelta * state.dollySpeed;
  }

  /** The user grabbed the camera: a live flight and a live drift both end where they are. */
  function interrupt() {
    const was = flight;
    flight = null;
    state.flying = false;
    stopOrbit('cancelled');
    // A flight asked to finish on input (`finishOnInput`: a visitor's paced selection, main.js) lands at once where it was
    // going, and the hand carries on from there; any other ends where it is.
    if (was && was.finishOnInput && !was.ended) { poseAt(was, 1); applyToCamera(); endFlight(was, 'done', true); return; }
    endFlight(was, 'cancelled', false);
  }


  function onPointerDown(e) {
    if (!domElement) return;
    // `down` is where the press began and `dragging` whether it has gone past the dead zone (gestures.js dragStarted).
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, down: { x: e.clientX, y: e.clientY }, type: e.pointerType, dragging: false });
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinchDistance = Math.hypot(a.x - b.x, a.y - b.y);
      pinchAngle = Math.atan2(b.y - a.y, b.x - a.x);
      pinchMid.x = (a.x + b.x) / 2;
      pinchMid.y = (a.y + b.y) / 2;
    }
    try {
      domElement.setPointerCapture?.(e.pointerId);
    } catch {
      /* ignore */
    }
  }

  function onPointerMove(e) {
    const prev = pointers.get(e.pointerId);
    if (!prev) return;
    const dx = e.clientX - prev.x;
    const dy = e.clientY - prev.y;
    prev.x = e.clientX;
    prev.y = e.clientY;

    if (pointers.size === 1) {
      // A press that has not travelled a tap's slop is still a tap: it turns nothing and ends no flight.
      if (!prev.dragging) {
        if (!dragStarted(prev.type, Math.hypot(e.clientX - prev.down.x, e.clientY - prev.down.y))) return;
        prev.dragging = true;
        // The turn starts from here, not from the press (no jump as the zone is crossed), and the hand is on the camera.
        interrupt();
        emitUserInput(e.shiftKey || e.buttons === 2 || e.buttons === 4 ? 'pan' : 'orbit');
        return;
      }
      const panning = e.shiftKey || e.buttons === 2 || e.buttons === 4;
      if (panning) panBy(dx, dy);
      else orbitBy(dx, dy);
      if (dx || dy) {
        interrupt();
        emitUserInput(panning ? 'pan' : 'orbit');
      }
      return;
    }

    if (pointers.size >= 2) {
      const [a, b] = [...pointers.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;
      if (pinchDistance > 0 && d > 0) dollyBy(Math.log(pinchDistance / d));
      panBy(mx - pinchMid.x, my - pinchMid.y);
      // A twist turns the view about the target, as a drag across does (internal #439): clockwise fingers, clockwise scene.
      const angle = Math.atan2(b.y - a.y, b.x - a.x);
      const twist = twistDelta(pinchAngle, angle);
      if (twist) {
        dAz -= twist * handTurn();
        pinchAngle = angle;
      }
      pinchDistance = d;
      pinchMid.x = mx;
      pinchMid.y = my;
      interrupt();
      emitUserInput('pinch');
    }
  }

  function onPointerUp(e) {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) {
      pinchDistance = 0;
      pinchAngle = NaN;
    }
    state.userInteracting = pointers.size > 0;
    try {
      domElement?.releasePointerCapture?.(e.pointerId);
    } catch {
      /* ignore */
    }
  }

  function onWheel(e) {
    e.preventDefault?.();
    // A trackpad pinch is a wheel with ctrlKey and small deltas: wheelLogDelta scales it (internal #435).
    zoomToward(e.clientX, e.clientY, wheelLogDelta(e));
    interrupt();
    emitUserInput('dolly');
  }

  /**
   * Zoom by `logDelta` (positive is out) keeping the point under the pointer under it (internal #439). Only on
   * the free camera: a followed object holds the middle of the view, so there the zoom is about the middle.
   */
  function zoomToward(clientX, clientY, logDelta) {
    dollyBy(logDelta);
    if (followFn || flight || !domElement || !(clientX === clientX) || typeof domElement.getBoundingClientRect !== 'function') return;
    const rect = domElement.getBoundingClientRect();
    if (!(rect.width > 0) || !(rect.height > 0)) return;
    const k = zoomPanFraction(logDelta * state.dollySpeed) / (state.panSpeed || 1);
    panBy(-(clientX - (rect.left + rect.width / 2)) * k, -(clientY - (rect.top + rect.height / 2)) * k);
  }

  function onContextMenu(e) {
    e.preventDefault?.();
  }

  // ---------------------------------------------------------------- the keyboard
  //
  // The maintainer: "add controle with arrows (like in space video games so user will be able to travel with
  // arrows)". The keys feed the SAME dAz / dPolar / dLogDist the pointer feeds, so they inherit the
  // damping and the coast, and a flight is interrupted by a key exactly as it is by a drag.
  //
  // THE DIRECTIONS MATCH THE DRAG, not a flight simulator: ArrowRight does what dragging right
  // does. Two inputs to one camera that disagree about which way is right is a camera nobody
  // trusts, and dragging is the one everybody meets first.
  //
  // Held, not tapped: a keydown starts the motion and the keyup ends it, so the camera moves for as
  // long as the key is down and at a rate per SECOND rather than per keypress.

  /** Radians a second, held. A drag across the viewport height is pi, so this is about a third of that. */
  const KEY_ORBIT_RAD_PER_S = 1.1;
  /** Fractions of the viewport height a second, held. */
  const KEY_PAN_PER_S = 0.7;
  /** In log distance: e^0.9 is about 2.5x a second, which is a second and a half from Earth to the ring. */
  const KEY_DOLLY_LOG_PER_S = 0.9;

  const held = new Set();

  /** Typing is typing. A key that lands in a field, or that the app already handled, is not ours. */
  function keyIsOurs(e) {
    if (!e || e.defaultPrevented) return false;
    if (e.ctrlKey || e.metaKey || e.altKey) return false; // browser and OS shortcuts
    if (!CAMERA_KEYS.has(e.key)) return false;
    if (typeof keysEnabled === 'function' && !keysEnabled()) return false;
    const el = e.target;
    // Inside a panel, a dialog or a list the arrows and Page keys are that panel's (internal #436).
    if (!keysBelongToMap(el, domElement)) return false;
    const tag = el && el.tagName ? String(el.tagName).toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return false;
    if (el && el.isContentEditable) return false;
    return true;
  }

  function onKeyDown(e) {
    if (!keyIsOurs(e)) return;
    e.preventDefault?.();      // arrows scroll a page and PageUp/PageDown jump it
    if (!held.has(e.key)) {
      held.add(e.key);
      // The same courtesy the pointer gets: a hand on the controls ends a flight where it is.
      interrupt();
      emitUserInput('keys');
    }
    held.add(e.key);
    keyShift = !!e.shiftKey;
  }

  function onKeyUp(e) {
    held.delete(e.key);
    if (held.size === 0) keyShift = false;
  }

  /** A window that loses focus never sends the keyup, and the camera would drift for ever. */
  function onBlur() {
    held.clear();
    keyShift = false;
  }

  let keyShift = false;

  /** Per frame: turn whatever is held into the same deltas a drag would have made. */
  function applyHeldKeys(dts) {
    if (!held.size) return;
    const { h } = elementSize();
    let az = 0;
    let polar = 0;
    let dolly = 0;
    if (held.has('ArrowLeft')) az += 1;
    if (held.has('ArrowRight')) az -= 1;
    if (held.has('ArrowUp')) polar += 1;
    if (held.has('ArrowDown')) polar -= 1;
    if (held.has('PageUp') || held.has('w') || held.has('W') || held.has('+') || held.has('=')) dolly -= 1;
    if (held.has('PageDown') || held.has('s') || held.has('S') || held.has('-') || held.has('_')) dolly += 1;

    if (keyShift && (az || polar)) {
      // Shift is pan, as it is for a drag. panBy takes pixels, so the rate is a share of the view.
      panBy(-az * KEY_PAN_PER_S * h * dts, polar * KEY_PAN_PER_S * h * dts);
    } else {
      const k = handTurn();
      if (az) dAz += az * KEY_ORBIT_RAD_PER_S * dts * k;
      if (polar) dPolar += polar * KEY_ORBIT_RAD_PER_S * dts * k;
    }
    if (dolly) dollyBy(dolly * KEY_DOLLY_LOG_PER_S * dts);
  }

  // The keys live on the WINDOW, not the canvas: a canvas is not focusable without a tabindex, and
  // an app that fills the screen should answer an arrow key without being clicked first. `keyTarget`
  // is how a test hands it something else, and `keysEnabled` is how main.js says "not during a
  // trip" without this file having to know what a trip is.
  const keyTarget = options.keyTarget !== undefined
    ? options.keyTarget
    : (typeof window !== 'undefined' ? window : null);
  const keysEnabled = options.keysEnabled;
  if (keyTarget && typeof keyTarget.addEventListener === 'function') {
    keyTarget.addEventListener('keydown', onKeyDown);
    keyTarget.addEventListener('keyup', onKeyUp);
    keyTarget.addEventListener('blur', onBlur);
  }

  if (domElement && typeof domElement.addEventListener === 'function') {
    if (domElement.style) domElement.style.touchAction = 'none';
    domElement.addEventListener('pointerdown', onPointerDown);
    domElement.addEventListener('pointermove', onPointerMove);
    domElement.addEventListener('pointerup', onPointerUp);
    domElement.addEventListener('pointercancel', onPointerUp);
    domElement.addEventListener('wheel', onWheel, { passive: false });
    domElement.addEventListener('contextmenu', onContextMenu);
  }

  // ---------------------------------------------------------------- flights

  const _framing = new THREE.Vector3();
  const _perp = new THREE.Vector3();
  const _tmp = new THREE.Vector3();

  /**
   * Azimuth/polar that put the object's world behind it: the camera sits on the far side of the
   * object from the world centre, tilted off the radial so it does not read as a flat nadir shot.
   * `tilt` is that angle off the radial, toward the camera's up; scene/framing.js limbFraming solves
   * it per arrival so the world's limb is in the picture (spec 0061 req 9).
   */
  function framingAngles(targetVec, tilt = FRAMING_TILT) {
    syncUpBasis();
    _framing.copy(targetVec).sub(worldCentre);
    if (_framing.lengthSq() < 1e-12) _framing.copy(camera.position).sub(targetVec);
    if (_framing.lengthSq() < 1e-12) return { azimuth, polar };
    _framing.normalize();
    // Any perpendicular will do; prefer one that leans toward the current up.
    _perp.copy(camera.up).normalize();
    if (Math.abs(_perp.dot(_framing)) > 0.95) _perp.set(_framing.z, _framing.x, _framing.y);
    _perp.projectOnPlane(_framing).normalize();
    _tmp
      .copy(_framing)
      .multiplyScalar(Math.cos(tilt))
      .addScaledVector(_perp, Math.sin(tilt))
      .applyQuaternion(upQuat);
    const r = _tmp.length();
    return {
      azimuth: Math.atan2(_tmp.x, _tmp.z),
      polar: Math.acos(THREE.MathUtils.clamp(_tmp.y / r, -1, 1)),
    };
  }

  /**
   * @param {object} opts
   *   targetScene  Vector3-like, scene units. Omit to keep the current target.
   *   distance     scene units. Omit to keep the current distance.
   *   ms           600-900 is the design range; default 750. **0 means instant** -- the pose is
   *                set, onArrive('done') fires synchronously, and no flight starts.
   *   azimuth/polar radians; either one missing is supplied by framingAngles().
   *   offset       Vector3-like, scene axes: the direction from the target to the camera. Used when
   *                neither azimuth nor polar is given; framingAngles() is then not asked.
   *   tilt         radians off the world-to-object radial for framingAngles() (default FRAMING_TILT);
   *                ignored when both azimuth and polar are given.
   *   ease         'ui' (default) | 'inout' | 'cruise' | 'linear', or a function k => k'.
   *   targetDelay  0..0.95, default 0.34. The fraction of the flight for which the look-at point
   *                stays put. It is what keeps the world you are leaving in shot, and it is wrong
   *                at close framing: at 50 km the subject walks off screen and back. Pass ~0.10
   *                for a short move, 0 for a move that must never let go of its subject.
   *   apex         {distance, at} -- pull back through `distance` at `at` (0..1, default 0.45) and
   *                come back down, instead of interpolating log-distance straight through. Two
   *                stops far apart laterally otherwise sweep across at close range: a smear, not
   *                a shot.
   *   path(info)   a caller's own curve for a move too long for one ease (ui/driftplan.js
   *                planFlight). Asked once, when the destination is known, with `info` = {sep,
   *                from, to, fromDir, toDir, along, up}: how far the look-at point travels, the two
   *                camera distances (scene units), and four unit vectors on the scene's axes:
   *                from the look-at point to the camera now, the same on arrival, the line of
   *                travel and the camera's up; and `body`, the world it keeps out of ({at, radius}:
   *                its centre from the look-at point now, and the keep-out radius) or null. It returns {ms, at(raw)} where at(raw) -> {pan, distance, dir}: the
   *                share of the way the look-at point has gone, the camera's distance, and the
   *                side the camera is on (a vector as above; null keeps the side it has), each
   *                on its own clock. `ms`, `ease`, `targetDelay` and `apex` are then not used.
   *                Null from it means "no curve for this one": the flight is flown as without it.
   *   finishOnInput  true: a hand on the controls (a drag, a wheel, a key, a pad) lands the flight at once at its
   *                destination, and the hand carries on from there, instead of ending it where it is.
   *   onArrive(reason)  'done' | 'skipped', and 'cancelled'/'replaced' when no onCancel was given.
   *   onCancel(reason)  'cancelled' | 'replaced'. Optional; see the header.
   */
  function flyTo(opts = {}) {
    const to = new THREE.Vector3();
    const haveTarget = toVector3(opts.targetScene, to) !== null;
    if (!haveTarget) to.copy(target);
    const toDistance = clampDistance(
      Number.isFinite(opts.distance) ? Number(opts.distance) : distance,
    );

    let toAz = opts.azimuth;
    let toPolar = opts.polar;
    // `offset`: stand on this side of the target (a world's lit face, scene/framing.js litOffset).
    if (opts.offset && toVector3(opts.offset, _tmp) !== null && _tmp.lengthSq() > 1e-12
      && !Number.isFinite(toAz) && !Number.isFinite(toPolar)) {
      syncUpBasis();
      _tmp.normalize().applyQuaternion(upQuat);
      toAz = Math.atan2(_tmp.x, _tmp.z);
      toPolar = Math.acos(THREE.MathUtils.clamp(_tmp.y, -1, 1));
    }
    if (!Number.isFinite(toAz) || !Number.isFinite(toPolar)) {
      const f = framingAngles(to, Number.isFinite(opts.tilt) ? Number(opts.tilt) : FRAMING_TILT);
      if (!Number.isFinite(toAz)) toAz = f.azimuth;
      if (!Number.isFinite(toPolar)) toPolar = f.polar;
    }
    toPolar = THREE.MathUtils.clamp(toPolar, EPS_POLAR, Math.PI - EPS_POLAR);

    dAz = 0;
    dPolar = 0;
    dLogDist = 0;
    pendingPan.set(0, 0, 0);

    // A flight ends a ride along: the caller wants the camera somewhere else now.
    if (ride) stopRide('flight');
    // A second flight replaces the first, and the first is told so rather than dropped.
    const superseded = flight;
    flight = null;
    state.flying = false;
    stopOrbit('replaced');
    endFlight(superseded, 'replaced', false);

    const wantMs = Number.isFinite(opts.ms) && opts.ms >= 0 ? Number(opts.ms) : DEFAULT_FLIGHT_MS;

    // Re-read the media query: a visitor can turn reduced motion on mid-session.
    state.reducedMotion = prefersReducedMotion();
    const cut = state.reducedMotion || wantMs === 0;
    if (cut) {
      // No flight: set the destination. Under reduced motion the UI cross-fades the frame; an
      // explicit ms: 0 is a caller asking for a cut and gets no fade it did not ask for.
      target.copy(to);
      azimuth = toAz;
      polar = toPolar;
      distance = toDistance;
      applyToCamera();
      if (state.reducedMotion) {
        emitFade(Number.isFinite(opts.ms) ? Math.min(opts.ms, REDUCED_FADE_MS) : REDUCED_FADE_MS);
      }
      // Synchronous. See THE TRAP in the header.
      endFlight({ onArrive: opts.onArrive, onCancel: opts.onCancel }, 'done', true);
      return;
    }

    let apex = null;
    if (opts.apex && Number.isFinite(opts.apex.distance)) {
      const at = THREE.MathUtils.clamp(
        Number.isFinite(opts.apex.at) ? Number(opts.apex.at) : 0.45,
        0.05,
        0.95,
      );
      apex = { logDist: Math.log(Math.max(clampDistance(Number(opts.apex.distance)), 1e-9)), at };
    }

    let path = null;
    if (typeof opts.path === 'function') {
      const side = (az, pol) => new THREE.Vector3(Math.sin(pol) * Math.sin(az), Math.cos(pol), Math.sin(pol) * Math.cos(az)).applyQuaternion(upQuatInv);
      syncUpBasis();
      const sep = target.distanceTo(to);
      const along = sep > 0 ? to.clone().sub(target).divideScalar(sep) : null;
      // The world the rig keeps out of, from the look-at point the flight leaves: the curve bends round it.
      const body = state.worldRadius > 0 ? { at: worldCentre.clone().sub(target), radius: state.worldRadius * clearance } : null;
      path = opts.path({ sep, from: distance, to: toDistance, fromDir: side(azimuth, polar), toDir: side(toAz, toPolar), along, up: camera.up.clone().normalize(), body });
      if (!path || typeof path.at !== 'function' || !(path.ms > 0)) path = null;
    }

    flight = {
      elapsed: 0,
      ms: path ? path.ms : wantMs,
      path,
      ease: easeFor(opts.ease),
      targetDelay: THREE.MathUtils.clamp(
        Number.isFinite(opts.targetDelay) ? Number(opts.targetDelay) : TARGET_DELAY,
        0,
        0.95,
      ),
      apex,
      fromTarget: target.clone(),
      toTarget: to.clone(),
      fromAz: azimuth,
      dAz: shortestAngle(azimuth, toAz),
      fromPolar: polar,
      dPolar: toPolar - polar,
      fromLogDist: Math.log(Math.max(distance, 1e-9)),
      toLogDist: Math.log(Math.max(toDistance, 1e-9)),
      onArrive: opts.onArrive,
      onCancel: opts.onCancel,
      finishOnInput: opts.finishOnInput === true,
      ended: false,
    };
    state.flying = true;
  }

  /**
   * Log-distance through an apex: a quadratic Bezier in log space whose curve passes exactly
   * through `apex.logDist` at k = apex.at. Straight interpolation between two stops that are far
   * apart sideways keeps the camera down at close range for the whole move.
   */
  function logDistanceAt(f, k) {
    const p0 = f.fromLogDist;
    const p2 = f.toLogDist;
    if (!f.apex) return p0 + (p2 - p0) * k;
    const a = f.apex.at;
    const p1 = (f.apex.logDist - (1 - a) * (1 - a) * p0 - a * a * p2) / (2 * (1 - a) * a);
    const u = 1 - k;
    return u * u * p0 + 2 * u * k * p1 + k * k * p2;
  }

  /** Put the flight's pose at parameter `raw` (0..1 of its wall clock). */
  function poseAt(f, raw) {
    if (f.path) {
      // The caller's curve: the side, the distance and the look-at point each on its own clock.
      const p = f.path.at(raw);
      if (raw >= 1 || !p.dir) {
        if (raw >= 1) { azimuth = f.fromAz + f.dAz; polar = f.fromPolar + f.dPolar; }
      } else {
        syncUpBasis();
        _tmp.set(p.dir.x, p.dir.y, p.dir.z).applyQuaternion(upQuat).normalize();
        azimuth = Math.atan2(_tmp.x, _tmp.z);
        polar = Math.acos(THREE.MathUtils.clamp(_tmp.y, -1, 1));
      }
      distance = p.distance;
      target.lerpVectors(f.fromTarget, f.toTarget, p.pan);
      return;
    }
    const k = f.ease(raw);
    azimuth = f.fromAz + f.dAz * k;
    polar = f.fromPolar + f.dPolar * k;
    distance = Math.exp(logDistanceAt(f, k));
    // The target lags: the world it was framing stays in shot for the first third.
    const delay = f.targetDelay;
    const tk = f.ease(THREE.MathUtils.clamp((raw - delay) / (1 - delay), 0, 1));
    target.lerpVectors(f.fromTarget, f.toTarget, tk);
  }

  function advanceFlight(dt) {
    flight.elapsed += dt * 1000;
    const raw = Math.min(1, flight.elapsed / flight.ms);
    poseAt(flight, raw);
    if (raw >= 1) {
      const done = flight;
      flight = null;
      state.flying = false;
      endFlight(done, 'done', true);
    }
  }

  /**
   * Collapse a running flight onto its end state now and report it as an arrival, reason
   * 'skipped'. This is a video player's seek: pressing Next during a 4 s move must not start a
   * fifth half-finished sweep from wherever the camera happens to be.
   * @returns {boolean} whether there was a flight to finish.
   */
  function finishFlight() {
    if (!flight) return false;
    const done = flight;
    poseAt(done, 1);
    applyToCamera();
    flight = null;
    state.flying = false;
    endFlight(done, 'skipped', true);
    return true;
  }

  // ---------------------------------------------------------------- orbit

  /**
   * A slow constant turn around the target: the shot flyTo cannot do. flyTo runs its azimuth delta
   * through shortestAngle, so one flight can never turn more than half a circle, and its ease makes
   * any turn accelerate and decelerate rather than read as constant.
   *
   * @param {object} opts
   *   deg        SIGNED total travel in degrees, unwrapped -- 540 is a turn and a half, -34 goes
   *              the other way. Required.
   *   degPerSec  magnitude, default 6.
   *   onDone(reason)  'done' | 'cancelled' | 'replaced' | 'refused' | 'reduced-motion'.
   *              **Always deferred to a later update()**, never called from inside orbit().
   * @returns {boolean} whether the drift started.
   */
  function orbit(opts = {}) {
    const deg = Number(opts.deg);
    const onDone = opts.onDone;
    // A drift while a flight is running would fight it: both write azimuth.
    if (flight || !Number.isFinite(deg)) {
      queueDone(onDone, 'refused');
      return false;
    }
    stopOrbit('replaced');
    state.reducedMotion = prefersReducedMotion();
    if (state.reducedMotion) {
      // Cut, do not shorten: a faster version of the move is a worse version of it. The camera
      // simply does not drift, and the caller is told which of the two happened.
      queueDone(onDone, 'reduced-motion');
      return false;
    }
    if (deg === 0) {
      queueDone(onDone, 'done');
      return false;
    }
    const degPerSec = Number.isFinite(opts.degPerSec)
      ? Math.abs(Number(opts.degPerSec))
      : DEFAULT_ORBIT_DEG_S;
    if (!(degPerSec > 0)) {
      queueDone(onDone, 'refused');
      return false;
    }
    orbitRun = {
      remaining: deg * THREE.MathUtils.DEG2RAD,
      radPerSec: degPerSec * THREE.MathUtils.DEG2RAD,
      onDone,
    };
    state.orbiting = true;
    return true;
  }

  function stopOrbit(reason = 'cancelled') {
    if (!orbitRun) return;
    const was = orbitRun;
    orbitRun = null;
    state.orbiting = false;
    queueDone(was.onDone, reason);
  }

  function advanceOrbit(dts) {
    const step =
      Math.min(Math.abs(orbitRun.remaining), orbitRun.radPerSec * dts) *
      Math.sign(orbitRun.remaining);
    azimuth += step;
    orbitRun.remaining -= step;
    if (Math.abs(orbitRun.remaining) < 1e-9) {
      const was = orbitRun;
      orbitRun = null;
      state.orbiting = false;
      queueDone(was.onDone, 'done');
    }
  }

  // ---------------------------------------------------------------- follow

  function follow(getPosFn, getSpinFn) {
    state.subjectRadius = 0; // a new follow names its own subject, if it has one
    followFn = typeof getPosFn === 'function' ? getPosFn : null;
    spinFn = followFn && typeof getSpinFn === 'function' ? getSpinFn : null;
    spinBefore = null;
    state.following = followFn !== null;
  }

  function stopFollow() {
    if (ride) { ride.resume = null; stopRide('stopped'); }
    state.subjectRadius = 0; // the subject goes with the follow (setSubjectRadius)
    followFn = null;
    spinFn = null;
    spinBefore = null;
    state.following = false;
  }

  /** 'inertial' (the default) or 'body': see scene/frame.js. */
  function setFrame(f) {
    frame = f === 'body' ? 'body' : 'inertial';
    spinBefore = null;
    state.frame = frame;
  }

  const _spinOff = new THREE.Vector3();
  /** Turn the camera's offset with the followed world since the last frame, in the body frame only. */
  function applySpin() {
    if (frame !== 'body' || !spinFn || flight || ride) { spinBefore = null; return; }
    let q;
    try { q = spinFn(); } catch { q = null; }
    if (!q || !Number.isFinite(q.w)) { spinBefore = null; return; }
    const now = { x: q.x, y: q.y, z: q.z, w: q.w };
    if (spinBefore) {
      offsetDirection(_spinOff);
      const o = spinStep(spinBefore, now, { x: _spinOff.x, y: _spinOff.y, z: _spinOff.z });
      _spinOff.set(o.x, o.y, o.z).applyQuaternion(upQuat);
      const len = _spinOff.length();
      if (len > 1e-12) {
        azimuth = Math.atan2(_spinOff.x, _spinOff.z);
        polar = Math.acos(THREE.MathUtils.clamp(_spinOff.y / len, -1, 1));
      }
    }
    spinBefore = now;
  }

  function applyFollow() {
    let p;
    try {
      p = followFn();
    } catch {
      return;
    }
    if (!toVector3(p, followPos)) return;
    if (flight) {
      // A flight to a moving object: keep re-aiming its destination.
      flight.toTarget.copy(followPos);
      spinBefore = null;
      return;
    }
    target.copy(followPos);
    applySpin();
  }

  /**
   * The followed thing AGAIN, after the scene has moved this frame (the maintainer, 2026-10-14: a selected
   * object shook). update() runs first in a frame, so a follow that reads something the frame
   * moves later -- a world's drawn disc, placed by worlds.update() -- aimed at where it was a
   * frame ago: the Moon followed at an hour a second stood 60 km, eleven pixels, off the middle,
   * and by as much more or less as each frame was long or short. main.js calls this once the
   * worlds are placed; for anything worked out from the clock alone it changes nothing.
   */
  function refollow() {
    if (!followFn || ride) return false;
    applyFollow();
    if (!flight) applyToCamera();
    return true;
  }

  // ---------------------------------------------------------------- ride along
  //
  // Spec 0048 req 8, orbitalradar's shot: the camera behind the object and a little above it,
  // looking forward along its track with the Earth's limb in frame, and moving with it. It is not a
  // flight to a fixed pose -- the object covers 7 km while a flight runs -- so it is its own mode:
  // every frame the pose is worked out again from the object's position and velocity, and for the
  // first `ms` the camera is eased from where it was onto that moving pose. `up` turns to the local
  // vertical so the horizon is level; it is given back, with the ordinary follow, on the first input.

  let ride = null;
  const _rp = new THREE.Vector3();
  const _rv = new THREE.Vector3();
  const _rr = new THREE.Vector3();
  const _rCam = new THREE.Vector3();
  const _rTarget = new THREE.Vector3();

  /**
   * @param {Function} getPos  () -> the object's scene position now
   * @param {Function} getVel  () -> its scene velocity (any length: only the direction is used)
   * @param {{back?: number, up?: number, lookAhead?: number, ms?: number}} [opts]  scene units and ms;
   *   main.js passes 60 km, 20 km and 400 km through stage.unitKm
   * @returns {boolean} whether it started
   */
  function rideAlong(getPos, getVel, opts = {}) {
    if (typeof getPos !== 'function' || typeof getVel !== 'function') return false;
    const superseded = flight;
    flight = null;
    state.flying = false;
    stopOrbit('replaced');
    endFlight(superseded, 'replaced', false);
    state.reducedMotion = prefersReducedMotion();
    ride = {
      getPos,
      getVel,
      back: Number(opts.back) || 0.06,
      up: Number(opts.up) || 0.02,
      ahead: Number(opts.lookAhead) || 0.4,
      ms: state.reducedMotion ? 0 : Number.isFinite(opts.ms) ? Number(opts.ms) : 800,
      elapsed: 0,
      ease: easeFor(opts.ease),
      fromCam: camera.position.clone(),
      fromTarget: target.clone(),
      fromUp: camera.up.clone(),
      resume: followFn,
    };
    state.riding = true;
    if (state.reducedMotion) emitFade(REDUCED_FADE_MS);
    return true;
  }

  /** Back to the ordinary follow, the camera left where the ride put it. */
  function stopRide(reason = 'stopped') {
    if (!ride) return false;
    const r = ride;
    ride = null;
    state.riding = false;
    let p = null;
    try { p = r.getPos(); } catch { p = null; }
    camera.up.copy(r.fromUp);
    if (toVector3(p, _rp)) target.copy(_rp);
    readFromCamera();
    applyToCamera();
    if (r.resume) follow(r.resume);
    state.lastRideEnd = reason;
    return true;
  }

  /** The ride's pose for this frame; false if the object cannot be placed (the ride then ends). */
  function applyRide(dts) {
    let p = null;
    let v = null;
    try { p = ride.getPos(); v = ride.getVel(); } catch { p = null; }
    if (!toVector3(p, _rp) || !toVector3(v, _rv) || !(_rv.lengthSq() > 0)) return false;
    _rv.normalize();
    _rr.copy(_rp).sub(worldCentre);
    if (!(_rr.lengthSq() > 0)) return false;
    _rr.normalize();
    _rCam.copy(_rp).addScaledVector(_rv, -ride.back).addScaledVector(_rr, ride.up);
    _rTarget.copy(_rp).addScaledVector(_rv, ride.ahead);
    ride.elapsed += dts * 1000;
    const k = ride.ms > 0 ? ride.ease(Math.min(1, ride.elapsed / ride.ms)) : 1;
    camera.position.lerpVectors(ride.fromCam, _rCam, k);
    target.lerpVectors(ride.fromTarget, _rTarget, k);
    camera.up.copy(ride.fromUp).lerp(_rr, k).normalize();
    camera.lookAt(target);
    state.distance = camera.position.distanceTo(target);
    return true;
  }

  // ---------------------------------------------------------------- frame

  function update(dt, frameMs) {
    // main.js may hand seconds or milliseconds; a 0.5 s frame is already pathological, so a value
    // above that is milliseconds.
    let dts = Number(dt);
    if (!Number.isFinite(dts) || dts <= 0) dts = 1 / 60;
    if (dts > 0.5) dts /= 1000;
    if (dts > 0.25) dts = 0.25; // a tab that was backgrounded must not fling the camera
    // A FLIGHT'S `ms` IS WALL TIME (internal #322). The step above is clamped for the damping, which
    // a long frame would fling; a flight is a path with a parameter and cannot be flung, only be
    // further along. Fed the clamped step it ran in slow motion on any device under ten frames a
    // second (main.js caps a step at 100 ms): a 6 s flight is sixty frames whatever they cost, so at
    // SwiftShader's 3 fps it took 20 s, and through 5 s stalls five minutes, while the trip's title,
    // its dwell and the reel's watchdog all counted wall time. So a flight is given the frame's real
    // length when main.js passes it, up to FLIGHT_STEP_CAP_MS (a tab that comes back from the
    // background goes on from a second further along, not from the end).
    const real = Number(frameMs);
    const flightDts = Number.isFinite(real) && real > 0 ? Math.min(FLIGHT_STEP_CAP_MS, real) / 1000 : dts;

    // A ride along owns the camera outright: no follow, no damping, no drift under it.
    if (ride) {
      if (!applyRide(dts)) stopRide('lost');
      else {
        trackVelocity();
        drainDone();
        return;
      }
    }

    if (followFn) applyFollow();

    // Held keys are read before the damping, so they feed the same smoothing a drag does.
    applyHeldKeys(dts);

    if (flight) {
      advanceFlight(flightDts);
    } else {
      const kOrbit = 1 - Math.exp(-dts / TAU_ORBIT);
      const kDolly = 1 - Math.exp(-dts / TAU_DOLLY);
      const kPan = 1 - Math.exp(-dts / TAU_PAN);

      azimuth += dAz * kOrbit;
      dAz *= 1 - kOrbit;
      polar += dPolar * kOrbit;
      dPolar *= 1 - kOrbit;
      distance *= Math.exp(dLogDist * kDolly);
      dLogDist *= 1 - kDolly;
      target.addScaledVector(pendingPan, kPan);
      pendingPan.multiplyScalar(1 - kPan);

      if (Math.abs(dAz) < MIN_MOVE) dAz = 0;
      if (Math.abs(dPolar) < MIN_MOVE) dPolar = 0;
      if (Math.abs(dLogDist) < MIN_MOVE) dLogDist = 0;
      if (pendingPan.lengthSq() < MIN_MOVE * MIN_MOVE) pendingPan.set(0, 0, 0);

      // Dollying into the world stops dead rather than bouncing off the clearance sphere.
      if (dLogDist < 0) {
        offsetDirection(_unit);
        if (clearWorld(distance, _unit) > distance) dLogDist = 0;
      }

      // The drift runs after the damping and only when no flight owns the azimuth. It composes
      // with follow() because applyFollow() has already moved the target this frame.
      if (orbitRun) advanceOrbit(dts);
    }

    applyToCamera();
    trackVelocity();
    // Completions last, with the camera already where the callback will find it.
    drainDone();
  }

  // THE CAMERA'S DIRECTION OF TRAVEL (spec 0034, 2026-09-23), for the star-stretch: the normalised
  // difference of the camera's position between the last two frames that moved it. Kept rather
  // than recomputed from the flight's maths, because the apex, the target delay and `follow` all
  // bend the path and the stars must streak along the path actually flown. A frame that did not
  // move the camera leaves the last direction as it was.
  const lastCamPos = new THREE.Vector3();
  const travelDir = new THREE.Vector3(0, 0, -1);
  let hasLastCamPos = false;
  function trackVelocity() {
    if (hasLastCamPos) {
      const dx = camera.position.x - lastCamPos.x;
      const dy = camera.position.y - lastCamPos.y;
      const dz = camera.position.z - lastCamPos.z;
      const n = Math.hypot(dx, dy, dz);
      if (n > 1e-9 * Math.max(1, camera.position.length())) travelDir.set(dx / n, dy / n, dz / n);
    }
    lastCamPos.copy(camera.position);
    hasLastCamPos = true;
  }

  /** The camera's last direction of travel, unit length, scene axes. */
  function velocityDir(out) {
    return (out || new THREE.Vector3()).copy(travelDir);
  }

  /**
   * Where the camera will stand when the running flight ends, scene units; null with none flying. A
   * followed subject re-aims the flight every frame, and this moves with it. scene/heroes.js asks: a
   * model is drawn on the way at the size it will have on arrival (internal #340).
   */
  function arrivalPosition(out = new THREE.Vector3()) {
    if (!flight) return null;
    const az = flight.fromAz + flight.dAz;
    const pol = flight.fromPolar + flight.dPolar;
    syncUpBasis();
    return out.set(Math.sin(pol) * Math.sin(az), Math.cos(pol), Math.sin(pol) * Math.cos(az))
      .applyQuaternion(upQuatInv).multiplyScalar(Math.exp(flight.toLogDist)).add(flight.toTarget);
  }

  /** How far through the running flight, 0..1 by the rig's own clock, or null with none flying. */
  function flightProgress() {
    if (!flight || !(flight.ms > 0)) return null;
    return Math.min(1, Math.max(0, flight.elapsed / flight.ms));
  }

  // ---------------------------------------------------------------- misc api

  function onUserInput(fn) {
    if (typeof fn === 'function') inputListeners.add(fn);
    return () => inputListeners.delete(fn);
  }

  function onFade(fn) {
    if (typeof fn === 'function') fadeListeners.add(fn);
    return () => fadeListeners.delete(fn);
  }

  function setWorldRadius(r) {
    state.worldRadius = Number(r) || 0;
  }

  // THE CLEARANCE, LOWERED FOR ONE SITE (public #1722). 2 % of the Earth's radius is 127 km: a dish drawn at its real 70 m
  // could not be met nearer than that. main.js lowArrival lowers it for a site met at its real size, to a sphere just under
  // that site's ground, and puts it back (null) when the selection ends. Never above the usual.
  function setWorldClearance(k) {
    clearance = Number(k) > 0 ? Math.min(WORLD_CLEARANCE, Number(k)) : WORLD_CLEARANCE;
    state.clearance = clearance; // read by tests and probes
  }

  function setWorldCentre(v) {
    toVector3(v, worldCentre);
  }

  /** The radius of the world the camera is turning round (main.js: a chosen world), scene units; 0 or nothing clears it. */
  function setSubjectRadius(r) {
    state.subjectRadius = Number(r) > 0 ? Number(r) : 0;
  }

  /**
   * Adopt the camera's current position as the rig's state. Call after main.js (or the sky view)
   * has moved the camera by hand, so the rig does not snap it back.
   */
  function sync() {
    readFromCamera();
    applyToCamera();
  }

  /**
   * Put the camera on a given side of its target, at once, keeping the target and the distance.
   * For a caller that re-aims every frame (ui/trip.js `seen_from:`, which keeps the camera between
   * the Moon and the Earth while a month runs): a flyTo per frame would end a flight per frame.
   * Refused while a flight is running, which owns both angles. Returns whether it was applied.
   */
  function setAngles(az, pol) {
    if (flight) return false;
    if (Number.isFinite(az)) azimuth = az;
    if (Number.isFinite(pol)) polar = Math.min(Math.PI - EPS_POLAR, Math.max(EPS_POLAR, pol));
    return true;
  }

  // b200-f8-xr: begin -- a gamepad's sticks (ui/gamepad.js, forge #164), fed as the held keys are: radians of turn, log
  // distance and pixels of slide for this frame, into the same damping a drag feeds. `kind`, on the first frame of a push,
  // is the hand on the controls: a flight ends where it is and the listeners hear it, once, as they hear a key.
  function nudge(az, pol, logDist, panX, kind) {
    if (kind) { interrupt(); emitUserInput(kind); }
    const k = kind ? handTurn() : 1; // a hand's (a pad, a headset) slows low over the ground; the app's does not
    dAz += (az || 0) * k;
    dPolar += (pol || 0) * k;
    if (logDist) dollyBy(logDist);
    if (panX) panBy(panX, 0);
  }
  // b200-f8-xr: end

  /** Point the rig at a new target, keeping the camera where it is. */
  function setTarget(v) {
    if (!toVector3(v, target)) return;
    sync();
  }

  function saveState() {
    return {
      target: target.clone(),
      azimuth,
      polar,
      distance,
      fov: camera.fov,
      up: camera.up.clone(),
    };
  }

  function restoreState(s, ms) {
    if (!s) return;
    camera.up.copy(s.up);
    if (Number.isFinite(s.fov)) {
      camera.fov = s.fov;
      camera.updateProjectionMatrix?.();
    }
    flyTo({ targetScene: s.target, distance: s.distance, azimuth: s.azimuth, polar: s.polar, ms });
  }

  function dispose() {
    if (domElement && typeof domElement.removeEventListener === 'function') {
      domElement.removeEventListener('pointerdown', onPointerDown);
      domElement.removeEventListener('pointermove', onPointerMove);
      domElement.removeEventListener('pointerup', onPointerUp);
      domElement.removeEventListener('pointercancel', onPointerUp);
      domElement.removeEventListener('wheel', onWheel);
      domElement.removeEventListener('contextmenu', onContextMenu);
    }
    if (keyTarget && typeof keyTarget.removeEventListener === 'function') {
      keyTarget.removeEventListener('keydown', onKeyDown);
      keyTarget.removeEventListener('keyup', onKeyUp);
      keyTarget.removeEventListener('blur', onBlur);
    }
    held.clear();
    // Nothing is left waiting on a rig that no longer exists.
    const was = flight;
    flight = null;
    state.flying = false;
    stopOrbit('cancelled');
    endFlight(was, 'cancelled', false);
    drainDone();
    inputListeners.clear();
    fadeListeners.clear();
    pointers.clear();
  }

  readFromCamera();
  applyToCamera();

  return {
    update,
    flyTo,
    follow,
    refollow,
    zoomToward,
    stopFollow,
    onUserInput,
    state,
    // beyond the contract, and additive: the integrator needs these to wire the rig up.
    setFrame,
    rideAlong,
    stopRide,
    finishFlight,
    orbit,
    stopOrbit,
    onFade,
    velocityDir,
    flightProgress,
    arrivalPosition,
    setWorldRadius,
    setWorldClearance,
    setWorldCentre,
    setSubjectRadius,
    setTarget,
    setAngles,
    sync,
    saveState,
    restoreState,
    dispose,
    nudge, // b200-f8-xr
  };
}

export { cubicBezier, EASE as CAMERA_EASE, EASES as CAMERA_EASES };
