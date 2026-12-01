// scene/late.js -- three things the first screen does not draw, and what stands where they will be (the boot graph's
// room, 2026-12-01; tests/test_late.mjs).
//
// WHY. The boot graph was 10 bytes under its cap (registry/budgets.yaml deployed_boot_js_bytes), and 65 kB of it was
// the 3D stars with their famous-star table, the deep-sky glows and the composer of today's clouds. The first two draw
// on the ladder's rungs and from far out, from data that is off the first visit already (main.js OFF THE FIRST VISIT);
// the clouds look for their first picture START_DELAY_MS after sr:layers-ready. So each module comes with its data.
//
// WHAT A CALLER HOLDS. The same object for as long as the page lives, with the members it always had: what is SET on it
// before the module is here (a magnitude limit, the records, the frame latch's plain marks) is kept, the last of each,
// and handed over when it lands; what is ASKED of it answers as the module answers before its data. It is never
// replaced, so scene/stars3dtiles.js and scene/stardeep.js, which wrap members of ctx.stars3d, wrap the same object.
//
// A FETCH THAT FAILS (offline, a deploy in flight) is asked for again after RETRY_MS, then twice as long each time up
// to RETRY_MAX_MS, for as long as the page is open. Until then nothing is drawn there, and nothing else changes.

import * as THREE from '../../vendor/three.module.min.js';
import { stage, isLadderStage } from './stage.js';
import { COPY } from '../copy/en.js';

// What main.js reads of the stars before scene/stars3d.js is here; that module exports them as its own.
/**
 * How many named stars data/stars3d.names.json holds (scripts/build-stars3d.py), shipped here so the
 * Stars layer can state its number before the file has loaded (main.js OFF THE FIRST VISIT).
 * tests/test_stars3d.mjs holds it to the file: rebuild one, update the other.
 */
export const NAMED_STARS = 3390;
/** The Sun's nominal radius and effective temperature (IAU 2015 B3). */
export const SUN_RADIUS_KM = 695700;
export const SUN_TEFF_K = 5772;

export const RETRY_MS = 5000;
export const RETRY_MAX_MS = 60000;
/** How long after sr:layers-ready the clouds' module is fetched: past the first visit, before their first look. */
export const CLOUDS_IMPORT_MS = 3000;

/**
 * @param {() => Promise<Object>} load  fetches the module and makes the real object
 * @param {string[]} keep     members that set something: the last call of each is replayed when it lands
 * @param {Object} before     members that answer something: the function that answers until it lands
 * @returns {{api: Object, want: () => Promise<Object|null>}}  want() never rejects: null is "not now"
 */
export function createLate(load, keep, before, later = setTimeout) {
  const kept = new Map();
  let real = null;
  let asked = null;
  let wait = RETRY_MS;
  function want() {
    if (!asked) {
      asked = Promise.resolve().then(load).then((made) => {
        for (const [name, args] of kept) made[name](...args);
        kept.clear();
        real = made;
        return made;
      }).catch((e) => {
        console.warn('a module of the scene did not load', e && e.message);
        later(() => { asked = null; want(); }, wait);
        wait = Math.min(RETRY_MAX_MS, wait * 2);
        return null;
      });
    }
    return asked;
  }
  const api = {};
  for (const name of keep) api[name] = (...args) => { if (real) return real[name](...args); kept.delete(name); kept.set(name, args); if (before[name]) before[name](...args); return undefined; };
  for (const name of Object.keys(before)) if (!api[name]) api[name] = (...args) => (real ? real[name](...args) : before[name](...args));
  return { api, want };
}

/**
 * The stars as places (scene/stars3d.js): fetched with the Stars layer's names, or the first time they fade in.
 * `again()` is called when the module lands after the layer was told it could not be had: main.js loads the layer anew.
 */
export function createLateStars3d(scene, { again = () => {}, load = () => import('./stars3d.js'), later } = {}) {
  const group = new THREE.Group();
  group.name = 'stars3d';
  group.renderOrder = -1; // after the sky sphere (-2), before every world
  if (scene) scene.add(group);
  let on = true;
  let opacity = 0;
  let owed = false;
  const seen = () => { if (on && opacity > 0) late.want(); };
  const nothing = () => null;
  const late = createLate(() => load().then((m) => {
    const real = m.createStars3d(scene, { group });
    if (owed) { owed = false; Promise.resolve().then(again); }
    return real;
  }), ['setVisible', 'setOpacity', 'setPointScale', 'setHoles', 'setMagLimit', 'setStretch'], {
    setVisible: (v) => { on = v !== false; seen(); },
    setOpacity: (k) => { opacity = Math.max(0, Number(k) || 0); seen(); },
    load: () => late.want().then((real) => { if (real) return real.load(); owed = true; throw new Error('the 3D stars did not load'); }),
    ensureGeometry: () => late.want().then((real) => (real ? real.ensureGeometry() : null)),
    pickAll: () => [],
    records: () => [],
    count: nothing,
    unplaced: nothing,
    physicalOf: nothing,
    recordAt: nothing,
    mode: nothing,
    pointScale: () => 1,
    holeCount: () => 0,
    stretch: () => 0,
    hidePoint: nothing,
    rebuild: nothing,
    update: nothing,
    dispose: nothing,
  }, later);
  late.api.group = group;
  return late.api;
}

/** The deep-sky glows (scene/dsoglow.js): fetched with the deep-sky records, or on a rung of the ladder. */
export function createLateDsoGlow(scene, { load = () => import('./dsoglow.js'), later } = {}) {
  const late = createLate(() => load().then((m) => m.createDsoGlow(scene)),
    ['setExposure', 'setMarks', 'setShapedShare', 'setPictured', 'setRecords'], {
      setRecords: () => { late.want(); },
      rebuild: () => { if (isLadderStage(stage.worldId)) late.want(); },
      update: () => {},
      dotYield: () => 0,
      widthPx: () => undefined,
      count: () => 0,
      kinds: () => [],
      shaped: () => [],
      dispose: () => {},
    }, later);
  return late.api;
}

/**
 * Today's clouds (scene/liveclouds.js), `opts` its own. start() has the module fetched by `soon(ms, run)` (main.js
 * afterFirstVisit) and the first look where it always was, START_DELAY_MS after start(). On a connection that saves
 * data, and in an embed, nothing is fetched: what is said here is all the module would say.
 */
export function createLateClouds(opts, soon, { load = () => import('./liveclouds.js'), later, clock = () => performance.now() } = {}) {
  let started = null;
  const late = createLate(() => load().then((m) => {
    const real = m.createLiveClouds(opts);
    if (started !== null) real.start({ elapsedMs: clock() - started });
    return real;
  }), [], {
    start: () => { if (started !== null || opts.saveData) return; started = clock(); soon(CLOUDS_IMPORT_MS, () => late.want()); },
    lookNow: () => late.want().then((real) => (real ? real.lookNow() : undefined)),
    tick: () => {},
    state: () => ({
      phase: opts.saveData ? 'off' : 'waiting', reason: opts.saveData ? 'saveData' : null, mode: 'illustrative', capturedMs: null, newestMs: null,
      satellites: [], bytes: 0, requests: 0, lastLookMs: null, composeMs: null, composer: null, skipped: null, scheduledAt: null,
    }),
    line: () => (opts.saveData ? COPY.clouds.illustrativeSaveData : COPY.clouds.illustrative),
    credit: () => [COPY.clouds.gibsAcknowledgement, COPY.clouds.satelliteCredit],
  }, later);
  return late.api;
}
