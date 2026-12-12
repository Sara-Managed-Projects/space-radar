// render/stage.js -- A WALLPAPER LOOP'S STAGE, INJECTED (the reels kit's pattern: internal reels/stage.js).
//
// render-loop.mjs pastes `const ROW = ..., REG = ...;` and the whole of plan.mjs in front of this file and hands
// the result to the public repo's tools/cdp.mjs as a probe, so it runs INSIDE the public map, opened at
// `?render=1&clock=1&look=1` (rendermode.js: the film's clock with nothing filmed; look=1 holds the frame latch
// and the pixel-ratio governor off and seeds lookRandom). Nothing of a wallpaper ships to a visitor.
//
//   * TIME: the film's. A frame is finished before it is photographed; two renders are the same frames.
//   * THE SCENE IS HELD STILL: the map's own clock is paused (clock.setPaused), so the planets, the Earth's turn
//     and the satellites stand where they were at the loop's instant. Only the camera moves.
//   * THE MOVE IS A FUNCTION OF THE FRAME NUMBER (plan.mjs poseAt, period N): no flight runs.
//   * NOTHING BUT THE SCENE: every panel, name and reticle is hidden, and no layer's dots are drawn.
//
// The page's address carries the probe's own keys: rfrom, rto, ronly, rbudget (render-loop.mjs).

const FILM_START_MS = 3600000;
const WARM_S = 12;
const SHOT_WAIT_S = 900;
const g = window;
const tick = () => new Promise((r) => { const c = new MessageChannel(); c.port1.onmessage = () => r(); c.port2.postMessage(0); });
const q = new URLSearchParams(location.search);
const from = Number(q.get('rfrom')) || 0;
const to = q.get('rto') ? Number(q.get('rto')) : Infinity;
const only = q.get('ronly') ? new Set(q.get('ronly').split(',').map(Number)) : null;
const budgetS = Number(q.get('rbudget')) || 200;
const wallNow = Date.now.bind(Date);
const t0 = wallNow();
while (!(g.__srRender && g.__srRender.ctx && g.__srRender.film)) {
  await tick();
  if (wallNow() - t0 > 90000) return { error: 'the film clock never installed: the map must be opened with ?render=1&clock=1 (rendermode.js)' };
}
const ctx = g.__srRender.ctx;
const film = g.__srRender.film;
const { fps, stepMs, epochMs, time, realWait, settle, advance } = film;
const realNow = () => time.real.perfNow();
const started = realNow();
const site = (p) => import(new URL(p, location.href).href);
const { litOffset } = await site('js/scene/framing.js');
const { worldRecords, positionOf } = await site('js/scene/worlds.js');
const { propagate } = await site('js/propagate/index.js');
const { TOURS } = await site('js/data/tours.js');
const { PACES } = await site('js/ui/driftplan.js');

const row = ROW;
const src = row.source || {};
const path = { ...(row.path || {}) };
const plan = loopPlan(row, REG);
if (plan.fps !== fps) return { error: `the page films at ${fps} fps and the loop is planned at ${plan.fps}` };
const DEG = Math.PI / 180;
let stage = 'boot';
const fail = (m) => ({ error: m, stage, loop: row.id });

// THE STARS: the map draws them for a laptop's eye at arm's length; a wallpaper is a big screen, so a little larger.
const STAR_POINT_SCALE = Number(path.star_scale) || 1.5;
const MILKY_WAY_EXPOSURE = Number(path.milky_way) || 1.8;
function readStars() {
  const sf = ctx.starfield;
  if (!sf) return;
  if (sf.setPointScale) sf.setPointScale(STAR_POINT_SCALE);
  if (sf.setExposure) sf.setExposure(MILKY_WAY_EXPOSURE);
}
function hideLayers() {
  for (const key of Array.isArray(src.hide) ? src.hide : []) { const o = ctx[key] && ctx[key].group; if (o) o.visible = false; }
}
/** Wait for the GPU: advance() waits for loads, not for drawing, and frames drawn without a picture taken queue up in a
 * software GPU until a screenshot has to wait behind all of them (30 Earth frames at 4K were over the capture's limit). */
const gpuSync = () => { try { const gl = ctx.renderer.getContext(); const px = new Uint8Array(4); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); } catch { /* no context: nothing queued */ } };
const pump = async (n, ms = 60) => { for (let i = 0; i < n; i += 1) { await advance(); gpuSync(); if (ms) await realWait(ms); } };
/** Film time moved on a second at a time, one drawn frame each: timers fire, loads land, few 4K frames are drawn. */
const leap = async (seconds, ms = 300) => { for (let i = 0; i < seconds; i += 1) { time.jumpTo(time.now() + 1000, Date.now()); await advance(); gpuSync(); if (ms) await realWait(ms); } };

{
  const style = document.createElement('style');
  style.textContent = `html.sr-wall, html.sr-wall body { cursor: none; background: var(--sr-space-edge, #05070a); }
html.sr-wall body > *:not(.sr-scene) { visibility: hidden !important; }
html.sr-wall #boot { display: none !important; }`;
  document.head.appendChild(style);
  document.documentElement.classList.add('sr-wall');
}
// THE PICTURE CENTRED: the map moves its view off centre to clear its own panels and pills (scene/viewshift.js), measured
// from the page's chrome even while it is hidden here; a wallpaper has no chrome, so the shift is held at nothing.
function unshift() {
  if (ctx.viewShift) ctx.viewShift.update = () => {};
  if (ctx.camera && ctx.camera.clearViewOffset) ctx.camera.clearViewOffset();
}
unshift();

// --- where the view comes from --------------------------------------------------------------------------------------
// A trip's stop must be one the public map has: the registry row names it, and the render refuses a stop that is gone.
let stop = null;
if (src.trip) {
  const tour = (TOURS || []).find((t) => t.id === src.trip);
  stop = tour && tour.stops.find((s) => s.id === src.stop);
  if (!stop) return fail(`trip ${src.trip} has no stop ${src.stop} on this ref of the map (registry/tours.yaml)`);
  if (!src.world && !src.target && stop.target && stop.target.world) src.world = stop.target.world;
  if (!src.target && stop.target && stop.target.record) src.target = stop.target.record;
}
// Drift's slow turn (ui/driftplan.js PACES): the sway whose fastest moment turns at the pace's own rate.
if (src.kind === 'drift') {
  const pace = PACES && PACES[src.pace || 'calm'];
  if (!pace) return fail(`Drift has no pace ${src.pace}`);
  path.sway_deg = driftSway(pace.turn, plan.seconds);
}

stage = 'layers';
for (let i = 0; !g.__srLayersReady; i += 1) {
  await advance();
  await realWait(100);
  if (i > 600 * fps) return fail('the layers never landed');
}
// The commercial-safe view (public site/js/data/safe.js, opened with ?safe=1 by render-loop.mjs): every wallpaper is
// sold, so none may hold the Gaia, VizieR, SDO or Rosetta parts, live clouds or upcoming launches. A map without the
// view is refused rather than filmed (legal review 11 Dec 2026; wallpapers-check.md).
let safeView = false;
try { safeView = (await import(new URL('js/data/safe.js', location.href).href)).safeOn(); } catch { safeView = false; }
if (!safeView) return fail('the map has no commercial-safe view on (?safe=1, public data/safe.js): a sold wallpaper is filmed only with it');
stage = 'placing';
if (ctx.selected && ctx.selected()) ctx.deselect();
if (ctx.exposure && ctx.exposure.hold) ctx.exposure.hold('deep');
readStars();

// The loop's instant: the row's own, or the minute of the render (the station in daylight).
// `at: "forecast"`: the instant of the aurora forecast the map holds (its saved NOAA OVATION copy). The map draws the
// aurora only near that instant (data/ovation.js auroraMode), so the loop is filmed there; set below, once it has loaded.
let filmEpoch = src.at && src.at !== 'forecast' ? Date.parse(src.at) : epochMs;
if (Math.abs(filmEpoch - epochMs) > 1000) { time.jumpTo(0, filmEpoch); await pump(4, 200); }

const OBLIQUITY = 23.4393 * DEG;
const DAY_COS = 0.64;
/** The first half minute after `fromMs` at which the Sun stands high over the ground under an Earth orbiter (reels/stage.js). */
function daylightAfter(record, fromMs) {
  let best = { t: fromMs, cos: -2 };
  for (let t = fromMs; t <= fromMs + 2 * 3600e3; t += 30e3) {
    const p = propagate(record, t);
    const e = positionOf('earth', t);
    if (!p || !e) continue;
    const sun = { x: -e.x, y: -e.y * Math.cos(OBLIQUITY) + e.z * Math.sin(OBLIQUITY), z: -e.y * Math.sin(OBLIQUITY) - e.z * Math.cos(OBLIQUITY) };
    const cos = (p.x * sun.x + p.y * sun.y + p.z * sun.z) / (Math.hypot(p.x, p.y, p.z) * Math.hypot(sun.x, sun.y, sun.z));
    if (cos >= DAY_COS) return t;
    if (cos > best.cos) best = { t, cos };
  }
  return best.t;
}

let mode = '';
let base = null;   // world mode: {offset, up, distance}; rig mode: {distance, azimuth, polar}
let record = null;
let pictureScale = Number(path.picture_scale) || 1;
const keep = new Set(Array.isArray(src.layers) ? src.layers : []);
for (const id of keep) if (ctx.setLayerOn) ctx.setLayerOn(id, true);
// Layers a loop wants gone for its picture (a probe's long straight path across the Solar System, say).
for (const id of Array.isArray(src.off) ? src.off : []) if (ctx.setLayerOn) ctx.setLayerOn(id, false);

if (src.target) {
  // A RECORD OR A PLACE: the map's own arrival (select for a craft, `#go=` openAt for a place), then our sway round it.
  mode = 'rig';
  if (src.world && ctx.stage.worldId !== src.world) { ctx.setStage(src.world); ctx.worlds.preload(src.world); await leap(2); }
  if (ctx.loadAfterFirstVisit) { ctx.loadAfterFirstVisit(); await leap(6); }
  readStars();
  if (/^(sat|deep)-/.test(src.target)) {
    record = ctx.recordById(src.target);
    if (!record) return fail(`"${src.target}" is not on the map: a checkout has no saved satellites, copy the live /data/v1 into site/data/v1 first`);
    if (record.layer) keep.add(record.layer);
    if (src.daylight) { filmEpoch = daylightAfter(record, filmEpoch); time.jumpTo(0, filmEpoch); await pump(4, 0); }
    ctx.select(record, { fly: true, undo: false });
  } else {
    for (let i = 0; i < 300 && !(ctx.selected && ctx.selected()); i += 1) { if (i % 30 === 0) ctx.openAt(src.target); await pump(1, 100); }
    record = ctx.selected && ctx.selected();
    if (!record) return fail(`"${src.target}" did not open: the map's own link (#go=${src.target}) found nothing by that name`);
  }
  const rig = ctx.cameraRig;
  await leap(3);
  rig.finishFlight();
  await pump(3, 100);
  if (record.klass === 'exotic' || /^exotic-/.test(record.id)) {
    for (let i = 0; i < 200 && !(ctx.portraits && ctx.portraits.state().status === 'shown'); i += 1) await pump(1, 100);
    if (ctx.portraits && ctx.portraits.state().status === 'shown') {
      const draw = ctx.portraits.update;
      ctx.portraits.update = (camera, tMs, frameMs) => {
        draw(camera, tMs, frameMs);
        const sprite = ctx.portraits.root.children[0];
        if (sprite && sprite.visible) sprite.scale.multiplyScalar(pictureScale);
      };
    }
  }
  if (Number.isFinite(path.compare) && ctx.nebulae && ctx.nebulae.setCompare) {
    ctx.nebulae.setCompare(record.id, path.compare);
    for (let i = 0; i < 200 && !ctx.nebulae.drawn(record.id); i += 1) await pump(1, 100);
    if (!ctx.nebulae.drawn(record.id)) return fail('the photograph was not drawn (scene/nebulae.js)');
  }
  const s = rig.state;
  const pol = Math.min(Math.PI - 0.12, Math.max(0.12, s.polar + (path.tilt_deg || 0) * RAD));
  base = { distance: s.distance * (Number(path.distance_x) || 1), azimuth: s.azimuth, polar: pol };
} else if (src.world) {
  // A WORLD ON ITS OWN STAGE: the camera on the side of the light the row asks for, `fill` frame widths wide.
  mode = 'world';
  if (src.at === 'forecast') {
    if (ctx.loadAfterFirstVisit) ctx.loadAfterFirstVisit();
    const fc = () => { const st = ctx.aurora && ctx.aurora.state ? ctx.aurora.state() : null; return st && Number.isFinite(st.forecastMs) ? st.forecastMs : NaN; };
    for (let i = 0; i < 40 && !Number.isFinite(fc()); i += 1) await leap(1, 400);
    if (!Number.isFinite(fc())) return fail('the aurora forecast never loaded (no saved swpc-ovation copy in data/v1?)');
    filmEpoch = Math.round(fc() / 1000) * 1000;
    time.jumpTo(0, filmEpoch);
    await leap(2);
  }
  const want = src.stage || src.world;
  if (ctx.stage.worldId !== want) ctx.setStage(want);
  ctx.worlds.preload(src.world);
  await pump(10);
  const w = worldRecords().find((r) => r.id === src.world);
  if (!w) return fail(`no world ${src.world}`);
  const radius = w.meta.radiusKm / ctx.stage.unitKm;
  const canvasAspect = ctx.camera.aspect;
  const distance = Number.isFinite(src.distance_km) ? src.distance_km / ctx.stage.unitKm : fitDistance(radius, path.fill || 1, ctx.camera.fov, canvasAspect);
  base = { distance, radius };
} else {
  return fail('a loop needs a world or a target');
}

// Only the loop's subject: no other layer's dots or names. Not for a place the map opened by its own link (a nebula's
// photograph, a galaxy, a black hole's picture): those are drawn by their layer, and the reels kit leaves it on too.
if (mode === 'world' || (record && /^(sat|deep)-/.test(record.id))) {
  const drawable = ctx.isLayerDrawable;
  ctx.isLayerDrawable = (layer) => !!layer && keep.has(layer.id) && (drawable ? drawable(layer) : true);
  ctx.marksStale = true;
}
hideLayers();
// `bare` (a loop of the sky alone): what Drift's "only space" hides each frame (public ui/drift.js bareFrame): every
// layer's dots and icons, the orbit and path lines, the planets' rings of orbits, figures, pulsars and the far shells.
// The Earth's own drapes (the aurora among them) are left as they are.
if (src.bare) {
  ctx.bareFrame = () => {
    const hide = (o) => { if (o && typeof o.visible === 'boolean') o.visible = false; };
    try {
      if (ctx.glyphLayers) for (const gl of ctx.glyphLayers.values()) if (gl && typeof gl.setVisible === 'function') gl.setVisible(false);
      hide(ctx.orbitLine && ctx.orbitLine.line);
      hide(ctx.ephPath && ctx.ephPath.line);
      hide(ctx.groundTrack && ctx.groundTrack.group);
      hide(ctx.orbitRings && ctx.orbitRings.group);
      hide(ctx.figures && ctx.figures.group);
      hide(ctx.pulsars && ctx.pulsars.group);
      for (const o of (ctx.scene && ctx.scene.children) || []) if (o.name === 'shells') hide(o);
      // And every line in the scene: stellar streams (scene/deep/streams.js), the satellite galaxies' paths. A bare loop
      // keeps points, discs and photographs.
      if (ctx.scene && ctx.scene.traverse) ctx.scene.traverse((o) => { if (o.isLine || o.isLineSegments || o.isLineLoop) o.visible = false; });
    } catch { /* a layer not built yet has nothing to hide */ }
  };
}

/** Put the camera where frame k has it. */
function pose(k) {
  const p = poseAt(plan, path, k);
  const rig = ctx.cameraRig;
  unshift();
  if (mode === 'rig') {
    rig.flyTo({ distance: base.distance * p.dist, azimuth: base.azimuth + p.az, polar: Math.min(Math.PI - 0.12, Math.max(0.12, base.polar - p.el)), ms: 0 });
    return;
  }
  const up = ctx.camera.up;
  const sun = ctx.worlds.sunDirOf ? ctx.worlds.sunDirOf(src.world) : null;
  const o0 = litOffset(sun, up, (path.phase_deg || 0) * RAD) || { x: 0, y: 0, z: 1 };
  const off = turnOffset(o0, up, p.az, p.el, Number.isFinite(path.elev_deg) ? path.elev_deg : null);
  rig.flyTo({ targetScene: centreOf(src.world), distance: base.distance * p.dist, offset: off, ms: 0 });
}
/** Where the world's own ball is in the scene (its matrix's translation): not always the stage's origin. */
function centreOf(world) {
  const mesh = ctx.worlds.meshFor ? ctx.worlds.meshFor(world) : null;
  const e = mesh && mesh.matrixWorld && mesh.matrixWorld.elements;
  return e && [e[12], e[13], e[14]].every(Number.isFinite) ? { x: e[12], y: e[13], z: e[14] } : { x: 0, y: 0, z: 0 };
}

// WARMED AT THE CLOSEST POSE: the sharp maps are fetched when the disc is large, and every shader is compiled.
stage = 'warming';
unshift();
pose(Math.round(plan.frames / 2));
// The map's late layers are timers counted in film time (3 s, 4 s, 8 s after sr:layers-ready): a second of film at a
// time, one drawn frame each, instead of 30 drawn frames a second (a 4K frame in software is seconds; 360 were hours).
for (let i = 0; i < WARM_S; i += 1) { time.jumpTo(time.now() + 1000, filmEpoch); await advance(); gpuSync(); await realWait(250); readStars(); hideLayers(); }
for (let i = 0; i < 4; i += 1) { await advance(); gpuSync(); readStars(); hideLayers(); }
if (document.fonts) await document.fonts.ready;
stage = 'settling';
await realWait(1500);
await settle(5);
time.jumpTo(FILM_START_MS, filmEpoch);
for (let i = 0; i < 10; i += 1) await advance();
time.jumpTo(0, filmEpoch - stepMs);
// THE SCENE HELD STILL from here: the map's own pause (the time pill's), so frame N is frame 0.
if (ctx.clock && ctx.clock.setPaused) { if (ctx.clock.goTo) ctx.clock.goTo(filmEpoch); ctx.clock.setPaused(true); }
pose(0);
// Frame k is drawn at film time P0 + (k + 1) steps whichever browser run draws it (jumpTo never goes back; P0 is the
// same number in every run because the boot is far shorter than FILM_START_MS).
const P0 = time.now();
stage = 'ready';
/** Where things are, for a look to explain a picture that is off centre. */
function geometry() {
  const cam = ctx.camera;
  const cv = ctx.renderer && ctx.renderer.domElement;
  const r = cv ? cv.getBoundingClientRect() : null;
  const out = { canvas: r ? { x: r.left, y: r.top, w: r.width, h: r.height, pxW: cv.width, pxH: cv.height } : null, view: cam.view ? { ...cam.view } : null, aspect: cam.aspect };
  try {
    cam.updateMatrixWorld();
    const proj = (p) => { const v = cam.position.clone().set(p.x, p.y, p.z).project(cam); return { x: +v.x.toFixed(4), y: +v.y.toFixed(4) }; };
    const t = ctx.cameraRig.state && ctx.cameraRig.state.target;
    if (t) out.target = proj(t);
    if (mode === 'world') out.subject = proj(centreOf(src.world));
    else if (record && ctx.cameraRig.state) out.subject = out.target;
  } catch (e) { out.err = String(e && e.message); }
  return out;
}
const geo = geometry();
const warmS = (realNow() - started) / 1000;
const gl = document.createElement('canvas').getContext('webgl2');
const ext = gl && gl.getExtension('WEBGL_debug_renderer_info');
const gpu = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : 'unknown';
const last = Math.min(plan.total, to);
let shot = 0;
let next = last;
const name = (k) => 'f' + String(k).padStart(6, '0');
const f0 = realNow();
let drawn = -1;
for (let k = 0; k < last; k += 1) {
  // Each frame is a function of its number alone (the scene is still), so a look draws only the frames it keeps,
  // and a chunk that starts at `from` puts the film's clock where frame `from` has it (a shader's own time too).
  if (only && !only.has(k)) continue;
  if (k < from) continue;
  if (k !== drawn + 1) {
    // A frame reached by a jump (a look, or a chunk's first frame) is approached through the second of frames before it,
    // drawn and not kept: the camera rig and the scene settle exactly as they do in a run that drew every frame.
    const lead = Math.min(Number(q.get('rlead')) >= 0 && q.get('rlead') !== null ? Number(q.get('rlead')) : 30, k);
    time.jumpTo(P0 + (k - lead) * stepMs, filmEpoch - stepMs + (k - lead) * stepMs);
    for (let j = k - lead; j < k; j += 1) { pose(j); readStars(); hideLayers(); await advance(); gpuSync(); }
  }
  drawn = k;
  pose(k);
  readStars();
  hideLayers();
  await advance();
  const took = await Promise.race([g.cdpShot(name(k)).then(() => true), realWait(SHOT_WAIT_S * 1000).then(() => false)]);
  // A capture nobody answered (cdp.mjs swallows a failed one): the driver relaunches and goes on from the kept frames.
  if (!took) return { ...fail(`frame ${k}: the screenshot was not answered in ${SHOT_WAIT_S} s`), retry: true, next: k };
  shot += 1;
  if ((realNow() - started) / 1000 > budgetS && k + 1 < last) { next = k + 1; break; }
}
return {
  loop: row.id, fps, epochMs: filmEpoch, frames: plan.frames, fade: plan.fade, total: plan.total, mode,
  record: record ? record.id : null, stop: stop ? `${src.trip}/${src.stop}` : null, swayDeg: path.sway_deg || 0,
  gpu, warmS, frameS: (realNow() - f0) / 1000, shot, from, next, width: innerWidth, height: innerHeight, dpr: devicePixelRatio, geo,
  safe: safeView, tier: Number(q.get('tier')) || null, clouds: ctx.liveClouds && ctx.liveClouds.state ? ctx.liveClouds.state().mode || null : null,
  aurora: keep.has('aurora') && ctx.aurora && ctx.aurora.state ? (({ phase, forecastMs, drawing, reason }) => ({ phase, forecastMs, drawing, reason }))(ctx.aurora.state()) : undefined,
};
