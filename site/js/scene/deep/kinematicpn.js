// scene/deep/kinematicpn.js -- the Butterfly, the Saturn Nebula, the Eskimo and Thor's Helmet, each a cloud of soft
// points read off its photograph (scripts/build_deep_photopn.py -> data/deep/pn-<id>.bin). Fetched when one is near.
//   createHero(THREE, env) -> what scene/deep/helix.js says a hero answers
//   readPoints(buffer), setOf(points, distanceLy, detail), lookFor(look) are pure, for tests/test_batch1_deep_solar.mjs
// FROM THE PHOTOGRAPH: every point's place on the sky, colour and light, its stars taken out. MODELLED: every point's
// depth (the build script names each shape), laid along the sight lines
// of the camera the app arrives with, so that arriving view is the photograph and, turned, it is that light
// on the modelled shape. It stands still: no expansion is drawn. One draw call; one file a nebula, 10 bytes a point.
// OFF OUR LINE OF SIGHT the points stand further apart than on it, so their footprints widen and keep their light.
import { stage as appStage } from '../stage.js';
import { drawnUnder } from '../exposure.js';
import { placeSky } from './skyplace.js';
import { pointsMesh, cameraIn } from './softpoints.js';
import '../../copy/en.deepdata.js';

export const UNDER_MEASURED = { shells: 'same', colour: 'hidden' };
export const COPY_KEYS = { butterfly: 'deepButterfly', 'saturn-nebula': 'deepSaturnNebula', eskimo: 'deepEskimo', 'thors-helmet': 'deepThorsHelmet' };
// batch A (scripts/build_deep_photo_a.py): three supernova remnants, the Boomerang and the Bubble, in one words block
for (const id of ['ic443', 'tycho', 'sn1006', 'boomerang', 'bubble']) COPY_KEYS[id] = 'deepPhotoA';
const ARCSEC = Math.PI / 648000;
const SIZE_MAX = 64;
const urlOf = (id) => new URL(`../../../data/deep/pn-${id}.bin`, import.meta.url);
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

/** The build script's file, as it lies: int16 places in `unit` arcseconds, colours of `gain`, squared sizes. Pure. */
export function readPoints(buffer) {
  const v = new DataView(buffer);
  if (buffer.byteLength < 20 || v.getUint32(0, false) !== 0x5352504e) throw new Error('pn: not a point file');
  const count = v.getUint32(8, true);
  if (buffer.byteLength !== 20 + count * 10) throw new Error('pn: unexpected size');
  return { v, count, sizeMax: v.getUint16(6, true) || SIZE_MAX, unit: v.getFloat32(12, true), gain: v.getFloat32(16, true) };
}

/** The points as scene/deep/softpoints.js takes them, light-years about the star. Half detail: every other, wider. Pure. */
export function setOf(P, distanceLy, detail = 1) {
  const n = detail < 0.75 ? P.count >> 1 : P.count, wide = detail < 0.75 ? Math.SQRT2 : 1, k = distanceLy * ARCSEC;
  const pos = new Float32Array(n * 3), vel = new Float32Array(n * 3), size = new Float32Array(n), beta = new Float32Array(n), amp = new Float32Array(n), col = new Float32Array(n * 3);
  for (let i = 0, o = 20; i < n; i++, o += 10) {
    for (let c = 0; c < 3; c++) {
      pos[i * 3 + c] = P.v.getInt16(o + c * 2, true) * P.unit * k;
      col[i * 3 + c] = (P.v.getUint8(o + 6 + c) / 255) * P.gain;
    }
    const q = P.v.getUint8(o + 9) / 255;
    size[i] = q * q * P.sizeMax * k * wide;
    amp[i] = 1;
    vel[i * 3 + 2] = 1;
  }
  return { pos, vel, size, beta, amp, col, count: n };
}

/** Under the Measured look the photograph's false colours go to grey. Pure. */
export const lookFor = (look) => ({ mono: drawnUnder(look || 'film', UNDER_MEASURED.colour) ? 0 : 1 });

/** How far off our line of sight the camera is (0 on it, 1 square to it): the footprint's width and the light. Pure. */
export const turned = (x, y, z) => { const l = Math.hypot(x, y, z) || 1, off = Math.sqrt(Math.max(0, 1 - (z / l) ** 2)); return { fat: 1 + 2.4 * off, light: 1 - 0.58 * off }; };

export function createHero(THREE, env = {}) {
  const profile = env.profile || {}, stage = env.stage || appStage;
  const id = profile.id, record = profile.record;
  const group = new THREE.Group();
  group.name = `deep-hero-${id}`;
  const sky = new THREE.Group();
  sky.name = `${group.name}-sky`;
  sky.matrixAutoUpdate = false;
  group.add(sky);
  if (env.record) (env.record.meta = env.record.meta || {}).heroCopy = COPY_KEYS[id];
  const cam = new THREE.Vector3(), inv = new THREE.Matrix4(), one = new THREE.Matrix4();
  let pts = null, gone = false, level = 0, share = 0, basisFor = null, failed = null;
  // Every point on every machine: half of them, each twice the area, shades as many pixels and leaves gaps between.
  const build = (buffer) => {
    if (gone) return;
    pts = pointsMesh(THREE, setOf(readPoints(buffer), profile.frame.distance_ly), { name: id, minPx: 1.5 });
    sky.add(pts.mesh);
  };
  if (env.points) build(env.points);
  else fetch(urlOf(id)).then((r) => { if (!r.ok) throw new Error(`pn-${id}: ${r.status}`); return r.arrayBuffer(); }).then(build).catch((e) => { failed = e; });
  // The drawn height, which the quality governor lowers: the least footprint is counted in drawn pixels.
  const viewH = (r) => (r && r.domElement && r.domElement.height) || (globalThis.innerHeight || 800) * Math.min(2, globalThis.devicePixelRatio || 1);
  return {
    group, root: group, levels: [2, 3], latchSafe: true,
    card: { copy: COPY_KEYS[id], drawn: { [record]: profile.drawn } },
    setLevel(n, s = 1) { level = n; share = n >= 2 ? clamp(s, 0, 1) : 0; group.visible = share > 0; },
    frame(info = {}) {
      if (basisFor !== stage.worldId && typeof stage.toSceneInto === 'function') { basisFor = stage.worldId; placeSky(THREE, sky, env.record, stage); }
      if (!pts) return;
      const u = pts.material.uniforms;
      if (info.camera) cameraIn(group, sky, info.camera, cam, inv, one);
      const t = info.camera ? turned(cam.x, cam.y, cam.z) : { fat: 1, light: 1 };
      u.uShare.value = share;
      u.uFat.value = t.fat;
      u.uGain.value = clamp(Number.isFinite(info.gain) ? info.gain : 1, 0.6, 1) * t.light;
      u.uViewH.value = viewH(info.renderer);
      u.uMono.value = info.measured ? 1 : lookFor(info.look).mono;
      pts.mesh.visible = share > 0.002;
    },
    ready: () => !!pts || !!failed,
    stats: () => ({ level, share, meshes: pts ? 1 : 0, textures: 0, points: pts ? pts.count : 0, bytes: pts ? pts.bytes : 0 }),
    dispose() { gone = true; if (pts) { pts.geometry.dispose(); pts.material.dispose(); } if (group.parent) group.parent.remove(group); },
  };
}
