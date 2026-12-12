// scene/late.js -- four things the first screen does not draw, and what stands where they will be (the boot graph's
// room, 2026-12-01; tests/test_late.mjs).
//
// WHY. The boot graph was 10 bytes under its cap (registry/budgets.yaml deployed_boot_js_bytes). What draws the 3D stars,
// the Milky Way's model and the deep-sky glows draws on the ladder's rungs alone, and the composer of today's clouds looks for its first
// picture START_DELAY_MS after sr:layers-ready. So the first three are fetched on the first rung, or at the visitor's first
// move once the catalogues are in (warmOnFirstMove: nobody gets to a rung without one, so no rung waits for them), and
// the fourth after the first visit. A page nobody touches never pays for them.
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
import { createStarNames, measuredPhysical } from './starnames.js';
import { COPY } from '../copy/en.js';

/**
 * Fetch the files, then import the first of them. NOT import() ALONE: Chromium keeps a failed import for the life of the page
 * (measured 2026-12-01, Chromium 131: no later import() of it reached the server), and it would fail for everybody else
 * who imports that file too (scene/deep/deepsky.js, the tiles). So the module map hears of a file once it is in the cache;
 * and the module's own imports are asked for beside it, not a hop behind.
 */
const bring = (files, run) => () => Promise.all(files.map((f) => fetch(new URL(f, import.meta.url)).then((r) => {
  if (!r.ok) throw new Error(`${f}: HTTP ${r.status}`);
  return r.arrayBuffer();
}))).then(run);

export const RETRY_MS = 5000;
export const RETRY_MAX_MS = 60000;
/** How long after sr:layers-ready the clouds' module is fetched: past the first visit, before their first look. */
export const CLOUDS_IMPORT_MS = 3000;

/**
 * @param {() => Promise<Object>} load  fetches the module and makes the real object
 * @param {string[]} keep     members that set something: the last call of each is replayed when it lands
 * @param {Object} before     members that answer something: the function that answers until it lands
 * @returns {{api: Object, want: () => Promise<Object|null>, first: Function}}  want() never rejects: null is "not now"
 */
export function createLate(load, keep, before, later = setTimeout) {
  const kept = new Map();
  let real = null;
  let asked = null;
  let wait = RETRY_MS;
  let landed;
  const here = new Promise((r) => { landed = r; });
  function want() {
    if (!asked) {
      asked = Promise.resolve().then(load).then((made) => {
        for (const [name, args] of kept) made[name](...args);
        kept.clear();
        real = made;
        landed(made);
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
  // For whoever imports the same file (scene/deep/deepsky.js, the extra stars): never before it is here, or a miss would be theirs for good.
  // first(run, again): `run` once it is here. A miss rejects, and calls `again` when it has landed.
  const first = (run, again) => want().then((made) => {
    if (made) return run();
    here.then(again);
    throw new Error('what it draws with did not load');
  });
  return { api, want, first };
}

/**
 * The stars as places (scene/stars3d.js): the named ones are scene/starnames.js's, here from the start; what draws is
 * fetched the first time they fade in.
 */
export function createLateStars3d(scene, { load = bring(['stars3d.js', 'pickindex.js', 'clusters.js'], () => import('./stars3d.js')), later, store = createStarNames() } = {}) {
  const group = new THREE.Group();
  group.name = 'stars3d';
  group.renderOrder = -1; // after the sky sphere (-2), before every world
  if (scene) scene.add(group);
  let on = true;
  let opacity = 0;
  // The catalogue is asked for beside the module and not a hop behind it; scene/stars3d.js takes the answer, and asks again on a miss.
  const early = new Map();
  const bin = new URL('../../data/stars3d.bin', import.meta.url).href;
  const geometry = () => {
    if (!early.has(bin)) { const answer = fetch(bin, { cache: 'no-cache' }); answer.catch(() => {}); early.set(bin, answer); }
    return late.want();
  };
  const seen = () => { if (on && opacity > 0) geometry(); };
  const nothing = () => null;
  const late = createLate(() => load().then((m) => m.createStars3d(scene, { group, early, store })),
    ['setVisible', 'setOpacity', 'setPointScale', 'setHoles', 'setMagLimit', 'setStretch'], {
      setVisible: (v) => { on = v !== false; seen(); },
      setOpacity: (k) => { opacity = Math.max(0, Number(k) || 0); seen(); },
      load: () => store.load(),
      records: () => store.records(),
      ensureGeometry: () => geometry().then((real) => (real ? real.ensureGeometry() : null)),
      pickAll: () => [],
      count: nothing,
      unplaced: nothing,
      // A width read off an interferometer is the record's own; the rest are worked out from the catalogue.
      physicalOf: measuredPhysical,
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
  late.api.warm = late.want;
  late.api.first = late.first;
  return late.api;
}

/** The Milky Way's model (scene/galaxy.js), which is drawn on a rung of the ladder and fetched for one. */
export function createLateGalaxy(scene, { load = bring(['galaxy.js', 'spread.js', 'clusters.js'], () => import('./galaxy.js')), later } = {}) {
  const nothing = () => null;
  const late = createLate(() => load().then((m) => m.createGalaxy(scene)),
    ['setExposure', 'setVisible', 'setOpacity', 'setAndromedaShare'], {
      rebuild: () => { if (isLadderStage(stage.worldId)) late.want(); },
      prewarm: (...args) => late.want().then((real) => (real ? real.prewarm(...args) : null)),
      ensureGeometry: () => late.want().then((real) => (real ? real.ensureGeometry() : null)),
      update: () => {},
      dispose: () => {},
      count: nothing,
      dustCount: nothing,
      andromeda: nothing,
      andromedaReady: () => Promise.resolve(),
      exposureGain: () => 1,
      mode: () => 'hidden',
      outside: () => 1,   // #1629: the share the model would draw at; before it loads, nothing is drawn anyway
    }, later);
  late.api.warm = late.want;
  late.api.first = late.first;
  return late.api;
}

/** The deep-sky glows (scene/dsoglow.js), which draw on a rung of the ladder and are fetched for one. */
export function createLateDsoGlow(scene, { load = bring(['dsoglow.js', 'clusters.js'], () => import('./dsoglow.js')), later } = {}) {
  const onRung = () => { if (isLadderStage(stage.worldId)) late.want(); };
  const late = createLate(() => load().then((m) => m.createDsoGlow(scene)),
    ['setExposure', 'setMarks', 'setShapedShare', 'setPictured', 'setRecords'], {
      setRecords: () => onRung(),
      rebuild: () => onRung(),
      update: () => {},
      dotYield: () => 0,
      widthPx: () => undefined,
      count: () => 0,
      kinds: () => [],
      shaped: () => [],
      dispose: () => {},
    }, later);
  late.api.warm = late.want;
  late.api.first = late.first;
  return late.api;
}

/**
 * Today's clouds (scene/liveclouds.js), `opts` its own. start() has the module fetched by `soon(ms, run)` (main.js
 * afterFirstVisit) and the first look where it always was, START_DELAY_MS after start(). On a connection that saves
 * data, and in an embed, nothing is fetched: what is said here is all the module would say.
 */
export function createLateClouds(opts, soon, { load = bring(['liveclouds.js', '../data/gibs.js'], () => import('./liveclouds.js')), later, clock = () => performance.now() } = {}) {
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

/** Run `run` in an idle moment after the first move of a pointer, a wheel or a key, once. */
export function warmOnFirstMove(run, win = window) {
  const kinds = ['pointermove', 'pointerdown', 'wheel', 'keydown'];
  const go = () => {
    for (const k of kinds) win.removeEventListener(k, go, true);
    if (typeof win.requestIdleCallback === 'function') win.requestIdleCallback(() => run(), { timeout: 1000 });
    else win.setTimeout(run, 0);
  };
  for (const k of kinds) win.addEventListener(k, go, { capture: true, passive: true });
}
