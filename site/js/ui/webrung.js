// ui/webrung.js -- the distance ladder's cosmic-web place (forge internal #21, round 4 of the DESI DR1 look): one flight out to the
// Local Group's stage, then one turn, so the camera arrives OUTSIDE DESI DR1's northern wedge and sees its fan whole.
//
// Contract: goCosmicWeb(ctx) -> Promise<boolean>   whether the flight was started
// Pure, for tests/test_desi.mjs: webPose(aspect, fovDeg, safe) (scene/deep/desi.js arrivalPose, in kilometres),
//   safeFromRects(rects, w, h, surveyLinePx) (the part of the screen the chrome leaves clear)
//
// Never at boot: the Stars tab's far-places row (ui/explore.js) and the pad's and the headset's ladder step (ui/gamepad.js goRung)
// import this on the press. scene/deep/desi.js (and its data) are fetched by the deep-sky coordinator once the camera is past
// 150 million light-years on the Local Group's stage, as for any visitor who flies out there.
//
// WHY FROM OUTSIDE. Round 3's first look at the survey was from about a billion light-years INSIDE it: every direction was full of
// points, a dot screen with no shape. The survey's shape is a fan (the bright galaxies' northern cap opens 160 degrees in right
// ascension) and the walls and voids are in it; the fan reads when the camera stands square to it, a few billion light-years
// out. So the camera stands square to the plane the cap's fan opens in, about 5 billion light-years back on a 1600 x 900 screen:
// the fan opens upwards from the Sun, inside the part of the screen the chrome leaves clear. A phone has the fan on its side,
// shorter, and stands farther back (at most 10 billion) so it fits between the survey line and the sheet (desi.js ARRIVAL, arrivalPose).
//
// THE SOUTHERN WEDGE (issue #731). The survey's second wedge opens from the Sun on the far side of the north's axis, so seen square
// it falls down the screen from the Sun, and at 1600 x 900 its near part ran under the timeline bar. Its apex is the Sun, so no aim
// keeps it off screen; the view stays square and as far back, and a wide screen turns it half round its line of sight: the fan
// opens DOWN from the Sun and the wedge goes up and off the top, clear of the bar. The camera's up comes from the pose, so the
// rig's flyTo below needs nothing new. A phone keeps round 4b's way, its wedge off the side.
//
// THE CLEAR PART (round 4b). The fan is framed inside what the page's chrome leaves clear, measured on the press: the side panel
// and the rail, the top bar, the timeline bar and a phone's sheet, and the room the survey line will take once the points are
// drawn (it is not up yet when the flight starts). At 1600 x 900 round 4's arrival had the fan's lower half under the timeline
// bar; on a phone its top under the survey line's box.
//
// LESS MOTION. scene/climb.js makes its flight one cut under one fade, and the rig's flyTo makes the turn a cut
// (scene/camera.js, prefers-reduced-motion): the visitor arrives without a sweep.
//
// HONESTY. Nothing new is drawn here; the layer's own survey line says whose galaxies they are and that the rest was not observed.

import { stage, SUN_INERTIAL, isLadderStage } from '../scene/stage.js';
import { arrivalPose } from '../scene/deep/desi.js';

const MLY_KM = 9460730472580.8 * 1e6;
/** The page's chrome that covers the scene (ui/labels.js keeps names clear of the same). */
const CHROME = '#sr-side, #sr-rail, #sr-time, #sr-top, .sr-surveyline';
/** The survey line's height when it is not up yet, CSS px: three short lines in glass (a phone's wrap to four). */
const SURVEY_LINE_PX = { wide: 96, tall: 110 };

/**
 * The clear part of a `w` x `h` view, as shares {left, right, top, bottom}, from the chrome's rects ({left, right, top, bottom} px).
 * A rect taller than half the view is a side panel (left or right by its middle); otherwise it covers the top or the foot by its
 * middle. `surveyLinePx`: room kept under the top for the survey line when it is not among the rects. Pure.
 */
export function safeFromRects(rects, w, h, surveyLinePx = 0) {
  let left = 0, right = 0, top = 0, bottom = 0;
  for (const r of rects || []) {
    if (!r || !(r.right > r.left && r.bottom > r.top)) continue;
    if (r.right <= 0 || r.left >= w || r.bottom <= 0 || r.top >= h) continue;
    if (r.bottom - r.top > h / 2 && r.right - r.left < w / 2) {
      if ((r.left + r.right) / 2 < w / 2) left = Math.max(left, r.right); else right = Math.max(right, w - r.left);
    } else if ((r.top + r.bottom) / 2 > h / 2) bottom = Math.max(bottom, h - r.top);
    else top = Math.max(top, r.bottom);
  }
  if (surveyLinePx > 0) top += surveyLinePx;
  const pad = 8;
  const cl = (x, n) => Math.min(0.45, Math.max(0, (x + pad) / n));
  return { left: cl(left, w), right: cl(right, w), top: cl(top, h), bottom: cl(bottom, h) };
}

/** The clear part of the live page, or null (no DOM: the arrival's defaults). */
function measureSafe() {
  if (typeof document === 'undefined' || typeof window === 'undefined' || !document.querySelectorAll) return null;
  const w = window.innerWidth, h = window.innerHeight;
  if (!(w > 0 && h > 0)) return null;
  const rects = [];
  let line = false;
  for (const node of document.querySelectorAll(CHROME)) {
    if (node.hidden || typeof node.getBoundingClientRect !== 'function') continue;
    const r = node.getBoundingClientRect();
    if (!(r.width > 0 && r.height > 0)) continue;
    if (node.classList && node.classList.contains('sr-surveyline')) line = true;
    rects.push({ left: r.left, right: r.right, top: r.top, bottom: r.bottom });
  }
  return safeFromRects(rects, w, h, line ? 0 : SURVEY_LINE_PX[w >= h ? 'wide' : 'tall']);
}

export const WEB_RUNG = {
  /** The stage the survey is drawn on. */
  stage: 'local-group',
  /** The turn round the survey after the flight, ms (none under reduced motion). */
  turnMs: 2400,
  /** The layer the survey is drawn with. */
  layer: 'deep-sky',
};

/** The arrival in kilometres, for a screen `aspect` wide to tall: desi.js arrivalPose with its distance in km. Pure. */
export function webPose(aspect, fovDeg, safe = null) {
  const p = arrivalPose(aspect, fovDeg, safe);
  return { ...p, distanceKm: p.distanceMly * MLY_KM, targetKm: p.target.map((v) => v * MLY_KM) };
}

const onChain = (id) => id === 'earth' || id === 'sun' || isLadderStage(id);

/** Fly to the cosmic-web place. Resolves true once the flight is under way, false when it could not start. */
export async function goCosmicWeb(ctx) {
  if (!ctx || typeof ctx.wantClimb !== 'function') return false;
  if (typeof ctx.selected === 'function' && ctx.selected() && typeof ctx.deselect === 'function') ctx.deselect();
  // From the ground there is no flight (main.js select): the place is a journey, so it leaves the ground first.
  if (ctx.skyView && ctx.skyView.active && typeof ctx.skyView.exit === 'function') ctx.skyView.exit();
  if (typeof ctx.isLayerOn === 'function' && !ctx.isLayerOn(WEB_RUNG.layer) && typeof ctx.setLayerOn === 'function') ctx.setLayerOn(WEB_RUNG.layer, true);
  // A planet's own stage or a star system's is off the chain the climb runs along: the Sun's is one rung, a cut.
  if (!onChain(stage.worldId) && typeof ctx.setStage === 'function') ctx.setStage('sun');
  const climb = await ctx.wantClimb();
  if (!climb) return false;
  const rig = ctx.cameraRig;
  const cam = ctx.camera || null;
  const pose = webPose(cam && cam.aspect, cam && cam.fov, measureSafe());
  const now = () => (ctx.clock && typeof ctx.clock.now === 'function' ? ctx.clock.now() : Date.now());
  const sceneOf = (km) => stage.toScene({ x: km[0], y: km[1], z: km[2] }, SUN_INERTIAL, now());
  const dirOf = (v) => {
    const k = 1e20; // km: a direction, far enough to be one on the Local Group's stage (one unit is a million light-years)
    const a = sceneOf([0, 0, 0]), b = sceneOf([v[0] * k, v[1] * k, v[2] * k]);
    if (!a || !b) return null;
    const d = { x: b.x - a.x, y: b.y - a.y, z: b.z - a.z };
    const n = Math.hypot(d.x, d.y, d.z) || 1;
    return { x: d.x / n, y: d.y / n, z: d.z / n };
  };
  return climb.to({
    distanceKm: pose.distanceKm,
    stage: WEB_RUNG.stage,
    toPos: () => sceneOf(pose.targetKm),
    onArrive: (reason) => {
      if (reason !== 'done' || !rig || stage.worldId !== WEB_RUNG.stage) return;
      const at = sceneOf(pose.targetKm), side = dirOf(pose.side), up = dirOf(pose.up);
      if (!at || !side || !up) return;
      // The fan's axis (or, on a tall screen, its width) up the screen; the rig keeps the camera's up while it orbits.
      if (cam && cam.up) cam.up.set(up.x, up.y, up.z);
      rig.flyTo({ targetScene: at, distance: pose.distanceKm / stage.unitKm, offset: side, ms: WEB_RUNG.turnMs, ease: 'inout', targetDelay: 0 });
    },
  });
}
