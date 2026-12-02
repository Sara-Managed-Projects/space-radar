// ui/webrung.js -- the distance ladder's cosmic-web place (forge internal #21, round 4 of the DESI DR1 look): one flight out to the
// Local Group's stage, then one turn, so the camera arrives OUTSIDE DESI DR1's northern wedge and sees its fan whole.
//
// Contract: goCosmicWeb(ctx) -> Promise<boolean>   whether the flight was started
// Pure, for tests/test_desi.mjs: webPose(aspect, fovDeg) (scene/deep/desi.js arrivalPose, in kilometres)
//
// Never at boot: the Stars tab's far-places row (ui/explore.js) and the pad's and the headset's ladder step (ui/gamepad.js goRung)
// import this on the press. scene/deep/desi.js (and its data) are fetched by the deep-sky coordinator once the camera is past
// 150 million light-years on the Local Group's stage, as for any visitor who flies out there.
//
// WHY FROM OUTSIDE. Round 3's first look at the survey was from about a billion light-years INSIDE it: every direction was full of
// points, a dot screen with no shape. The survey's shape is a fan (the bright galaxies' northern cap opens 160 degrees in right
// ascension) and the walls and voids are in it; the fan reads when the camera stands square to it, a few billion light-years
// out. So the camera stands square to the plane the cap's fan opens in, about 4.7 billion light-years from a point 1.2 billion
// out along the cap's middle on a wide screen: the fan opens upwards from the Sun at the foot of the view. A tall screen has the
// fan on its side and stands farther back (at most 9 billion) so the fan's width fits (desi.js ARRIVAL, arrivalPose).
//
// LESS MOTION. scene/climb.js makes its flight one cut under one fade, and the rig's flyTo makes the turn a cut
// (scene/camera.js, prefers-reduced-motion): the visitor arrives without a sweep.
//
// HONESTY. Nothing new is drawn here; the layer's own survey line says whose galaxies they are and that the rest was not observed.

import { stage, SUN_INERTIAL, isLadderStage } from '../scene/stage.js';
import { arrivalPose } from '../scene/deep/desi.js';

const MLY_KM = 9460730472580.8 * 1e6;
export const WEB_RUNG = {
  /** The stage the survey is drawn on. */
  stage: 'local-group',
  /** The turn round the survey after the flight, ms (none under reduced motion). */
  turnMs: 2400,
  /** The layer the survey is drawn with. */
  layer: 'deep-sky',
};

/** The arrival in kilometres, for a screen `aspect` wide to tall: desi.js arrivalPose with its distance in km. Pure. */
export function webPose(aspect, fovDeg) {
  const p = arrivalPose(aspect, fovDeg);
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
  const pose = webPose(cam && cam.aspect, cam && cam.fov);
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
