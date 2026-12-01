// scene/deep/photogalaxy.js -- the Cartwheel, Hoag's Object, the Needle, the Bullet Cluster, M82 and El Gordo, each a cloud
// of soft points read off its photograph (scripts/build_deep_photogalaxy.py -> data/deep/pn-<id>.bin). Fetched when one is near.
//   createHero(THREE, env) -> what scene/deep/helix.js says a hero answers
//   facing(x, y, z, look) is pure, for tests/test_photogalaxy.mjs; the file is scene/deep/kinematicpn.js's (readPoints, setOf)
// FROM THE PHOTOGRAPH: every point's place on the sky, colour and light, foreground stars taken out. MODELLED: every depth, drawn
// along the arriving camera's sight line from a disc at its published tilt, a round bulge or a ball of gas
// (the build script names each), so that arriving view is the photograph and, turned, it is that light on the modelled shape.
// The Bullet Cluster's dark matter is inferred, not seen: it is not drawn. One draw call; one file an object, 10 bytes a point.
import { stage as appStage } from '../stage.js';
import { placeSky } from './skyplace.js';
import { pointsMesh, cameraIn } from './softpoints.js';
import { readPoints, setOf, lookFor } from './kinematicpn.js';
import '../../copy/en.deepgalaxies.js';
import { createVolume, softOf } from './deepvolume.js';

export const UNDER_MEASURED = { shells: 'same', colour: 'hidden' };
export const COPY_KEY = 'deepPhotoGalaxies';
// How much wider a point's footprint grows square to our line of sight, and the light the object then keeps: a disc we see edge on
// spreads its light over a far larger face, so it is given more; one we see from above piles it up edge on, so it is given less, by
// how far its pole (west, north, toward; the build script's axes) leans from the camera.
export const LOOK = { cartwheel: { fat: 1.2, light: 0.7, pole: [-0.357, 0.55, -0.755] }, hoag: { fat: 1.2, light: 1, pole: [-0.226, -0.211, -0.951] }, ngc4565: { fat: 2.8, light: 2.2 }, 'bullet-cluster': { fat: 1, light: 1 },
  // M82 (scripts/build_deep_photo_c.py): off our line its disc is a volume (deepvolume.js), its wind stays points, no smaller than `soft` arcsec
  m82: { fat: 0, light: 1.5, soft: 11, near: 785, volume: 'disc' },
  // El Gordo: the gas is a volume from every side, the galaxies points
  'el-gordo': { fat: 0, light: 1, soft: 4, near: 385.7, volume: 'gas' } };
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const urlOf = (id) => new URL(`../../../data/deep/pn-${id}.bin`, import.meta.url);

/** The footprint's width and the light for a camera at (x, y, z), z along our line of sight. Pure. */
export function facing(x, y, z, look) {
  const l = Math.hypot(x, y, z) || 1, off = Math.sqrt(Math.max(0, 1 - (z / l) ** 2));
  const p = look.pole, face = p ? Math.abs((x * p[0] + y * p[1] + z * p[2]) / l / p[2]) : 1;
  return { fat: 1 + look.fat * off, light: (1 + (look.light - 1) * off) * clamp(Math.sqrt(face), 0.4, 1) };
}

export function createHero(THREE, env = {}) {
  const profile = env.profile || {}, stage = env.stage || appStage;
  const id = profile.id, record = profile.record, look = LOOK[id];
  const group = new THREE.Group();
  group.name = `deep-hero-${id}`;
  const sky = new THREE.Group();
  sky.name = `${group.name}-sky`;
  sky.matrixAutoUpdate = false;
  group.add(sky);
  if (env.record) (env.record.meta = env.record.meta || {}).heroCopy = COPY_KEY;
  const cam = new THREE.Vector3(), inv = new THREE.Matrix4(), one = new THREE.Matrix4();
  let pts = null, gone = false, level = 0, share = 0, basisFor = null, failed = null;
  // Every point on every machine: half of them, each twice the area, shades as many pixels and leaves gaps between.
  const arcsec = profile.frame ? (profile.frame.distance_ly / profile.frame.units_ly) * Math.PI / 648000 : 1;
  const vol = look && look.volume ? createVolume(THREE, look.volume, id, arcsec) : null;
  const build = (buffer) => {
    if (gone) return;
    const set = setOf(readPoints(buffer), profile.frame.distance_ly / profile.frame.units_ly);
    if (look.soft) set.soft = softOf(set, look.volume);
    pts = pointsMesh(THREE, set, { name: id, minPx: 1.5, tri: !!look.volume });
    sky.add(pts.mesh);
  };
  if (env.points) build(env.points);
  else fetch(urlOf(id)).then((r) => { if (!r.ok) throw new Error(`pn-${id}: ${r.status}`); return r.arrayBuffer(); }).then(build).catch((e) => { failed = e; });
  if (vol) sky.add(vol.mesh);
  // The drawn height, which the quality governor lowers: the least footprint is counted in drawn pixels.
  const viewH = (r) => (r && r.domElement && r.domElement.height) || (globalThis.innerHeight || 800) * Math.min(2, globalThis.devicePixelRatio || 1);
  return {
    group, root: group, levels: [2, 3], latchSafe: true,
    card: { copy: COPY_KEY, drawn: { [record]: profile.drawn } },
    setLevel(n, s = 1) { level = n; share = n >= 2 ? clamp(s, 0, 1) : 0; group.visible = share > 0; },
    frame(info = {}) {
      if (basisFor !== stage.worldId && typeof stage.toSceneInto === 'function') { basisFor = stage.worldId; placeSky(THREE, sky, env.record, stage); }
      if (!pts) return;
      const u = pts.material.uniforms;
      if (info.camera) cameraIn(group, sky, info.camera, cam, inv, one);
      const t = info.camera ? facing(cam.x, cam.y, cam.z, look) : { fat: 1, light: 1 };
      u.uShare.value = share;
      u.uFat.value = t.fat;
      u.uGain.value = clamp(Number.isFinite(info.gain) ? info.gain : 1, 0.6, 1) * t.light;
      u.uViewH.value = viewH(info.renderer);
      u.uMono.value = info.measured ? 1 : lookFor(info.look).mono;
      if (look.soft) {
        const l = cam.length() || 1, side = Math.sqrt(Math.max(0, 1 - (cam.z / l) ** 2));
        // nearer or farther than the arriving camera the sight lines do not meet either: as if it had turned
        const off = side + 0.25 * Math.abs(look.near * arcsec / l - 1), turn = clamp((off - 0.014) / 0.05, 0, 1);
        u.uSoft.value = look.soft * arcsec * Math.min(1, 8 * off);
        u.uTurn.value = look.volume === 'disc' ? turn : 0;
        vol.frame({ cam, share: share * (look.volume === 'disc' ? turn : 1), gain: u.uGain.value, mono: u.uMono.value, tier: info.tier, rPx: info.rPx });
      }
      pts.mesh.visible = share > 0.002;
    },
    ready: () => !!pts || !!failed,
    stats: () => ({ level, share, meshes: (pts ? 1 : 0) + (vol && vol.mesh.visible ? 1 : 0), textures: vol ? 1 : 0, points: pts ? pts.count : 0, bytes: pts ? pts.bytes : 0 }),
    dispose() { gone = true; if (pts) { pts.geometry.dispose(); pts.material.dispose(); } if (vol) vol.dispose(); if (group.parent) group.parent.remove(group); },
  };
}
