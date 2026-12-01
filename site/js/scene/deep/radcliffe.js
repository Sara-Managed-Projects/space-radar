// scene/deep/radcliffe.js -- the Radcliffe Wave: the long line of star-forming clouds near the Sun that rises and dips through the
// Milky Way's plane. Fetched when its record is chosen (or is a trip stop's own subject) and dropped when it is let go; never at boot.
//   createHero(THREE, env) -> what scene/deep/helix.js says a hero answers
//   wavePoints(data, seed) -> { pos (pc, Galactic), size (pc), col, count }   pure, for tests/test_radcliffe.mjs
// MEASURED (scripts/build_deep_radcliffe.py, CC0): the places of the clouds, the thin connections and the young clusters, from the
// distances of the stars in front of and behind them (Zucker et al. 2020; Alves et al. 2020; Konietzka et al. 2024).
// MODELLED: the curve through them is the paper's own best fit. OURS: the gas between the clouds is laid along that curve in
// strands, as wide as the paper's scatter; every strand's path, the number of points and the colours are illustration.
// CHOSEN, IT IS LEFT ALONE: an inverted sphere of the sky's own colour, drawn after the stars and before the gas, dims all that is drawn so far
// (stars, pulsars, clusters, dust) to a sixth, and the names with it, over FOCUS_MS; let go, all of it comes back. One more draw
// call, only while it is chosen; nothing of the other layers is touched.
// ITS NEIGHBOURS: scene/deep/localdust.js draws the dust within 640 pc from another map, on the same axes and
// through the same rotation (galToEcl), so Orion, Taurus and Perseus fall on the same clouds. One draw call.
import { stage as appStage } from '../stage.js';
import { placeSky, skyFrame } from './skyplace.js';
import { pointsMesh, seeded } from './softpoints.js';
import { galToEcl, lookFor } from './localdust.js';
import '../../copy/en.deepgalaxies.js';

export const UNDER_MEASURED = { gas: 'same' };
export const COPY_KEY = 'deepPhotoGalaxies';
export const PC_LY = 3.261563777;
export const SHAPE = {
  strands: 220, along: 120, width: 32,     // gas strands, points in each, how far (pc, one sigma) they lie off the curve
  cloud: 70, bridge: 30,                   // points a measured cloud and a measured connection
  gas: [0.34, 0.52, 0.74], gasWarm: [0.66, 0.46, 0.50], core: [1.0, 0.66, 0.46], young: [0.80, 0.90, 1.0],
};
export const VEIL_FRAG = /* glsl */ `
uniform float uShare;
uniform float uGain;
varying vec2 vQ;
varying vec3 vCol;
void main() {
  float r2 = dot( vQ, vQ );
  if ( uShare <= 0.0 || r2 > 1.0 ) discard;
  vec3 c = vCol * exp( -4.5 * r2 ) * uShare * uGain;
  gl_FragColor = vec4( c, min( 1.0, 0.7 * max( c.r, c.b ) ) );
}
`;
export const FOCUS_MS = 600, GO_MS = 300, DIM = 0.84;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

/** The points, in pc on the Galactic axes about the Sun: the measured places, and the gas between them. Pure. */
export function wavePoints(data, seed = 2020) {
  const rnd = seeded(seed), S = SHAPE, C = data.curve, n = C.length - 1;
  const g = () => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(6.283185307 * rnd());
  const count = S.strands * S.along + data.clouds.length * S.cloud + data.bridges.length * S.bridge + data.clusters.length;
  const pos = new Float32Array(count * 3), size = new Float32Array(count), col = new Float32Array(count * 3);
  let k = 0;
  const put = (x, y, z, r, c, a) => { pos.set([x, y, z], k * 3); size[k] = r; col.set([c[0] * a, c[1] * a, c[2] * a], k * 3); k += 1; };
  const at = (u) => { const i = Math.min(n - 1, Math.floor(u)), f = u - i; return [0, 1, 2].map((j) => C[i][j] * (1 - f) + C[i + 1][j] * f); };
  // how much is measured near each step of the curve: the gas is denser there
  const dense = C.map((c) => data.clouds.reduce((s, p) => s + Math.exp(-(((c[0] - p[0]) ** 2 + (c[1] - p[1]) ** 2 + (c[2] - p[2]) ** 2) / 8000)), 0));
  const top = Math.max(...dense);
  for (let s = 0; s < S.strands; s++) {
    let u = rnd() * n;
    for (let t = 0; t < 4 && rnd() > 0.35 + 0.65 * Math.sqrt(dense[Math.round(u)] / top); t++) u = rnd() * n;
    const span = (4 + 11 * rnd()) * (rnd() < 0.5 ? -1 : 1), o = [g() * S.width, g() * S.width, g() * S.width * 0.8], v = [g(), g(), g()];
    const w = 4 + 9 * rnd() ** 2, light = 0.35 + 0.65 * rnd(), warm = clamp(dense[Math.round(u)] / top * 1.4 + 0.15 * g(), 0, 1), c = S.gas.map((q, j) => q * (1 - warm) + S.gasWarm[j] * warm);
    for (let i = 0; i < S.along; i++) {
      const f = i / S.along, on = u + span * f, out = Math.max(0, -on, on - n), p = at(clamp(on, 0, n - 1e-6));
      for (let j = 0; j < 3; j++) { v[j] = v[j] * 0.97 + g() * 0.24; o[j] = o[j] * 0.995 + v[j] * 1.1; }
      const r = w * (1 + 1.6 * rnd() ** 3), end = Math.sin(Math.PI * clamp(f * 0.92 + 0.04, 0, 1));
      put(p[0] + o[0] + g() * w, p[1] + o[1] + g() * w, p[2] + o[2] + g() * w * 0.8, r * 2.6, c, 0.135 * light * end * (out > 0 ? 0 : 1) * (40 / (r * 2.6 + 18)));
    }
  }
  const knot = (P, m, w, c, a) => {
    for (const p of P) {
      // a cloud is drawn out, not round: three short strands through its measured place
      const d = [0, 1, 2].map(() => { const v = [g(), g(), g()], l = Math.hypot(...v) || 1; return v.map((q) => q / l); });
      for (let i = 0; i < m; i++) {
        const e = d[i % 3], s = g() * w * 1.1, b = [0, 1, 2].map((j) => e[j] * s + Math.sin(s / (w * 0.5) + i % 3) * w * 0.22 + g() * w * 0.26);
        put(p[0] + b[0], p[1] + b[1], p[2] + b[2], w * (0.35 + 0.8 * rnd()), c, a * Math.exp(-((s / w) ** 2) / 3));
      }
    }
  };
  knot(data.clouds, S.cloud, 15, S.core, 0.062);
  knot(data.bridges, S.bridge, 15, S.gasWarm, 0.11);
  for (const p of data.clusters) put(p[0], p[1], p[2], 9, S.young, 0.7);
  return { pos, size, col, count: k };
}

export function createHero(THREE, env = {}) {
  const profile = env.profile || {}, stage = env.stage || appStage, record = env.record;
  const group = new THREE.Group(); group.name = 'deep-hero-radcliffe-wave';
  const sky = new THREE.Group(); sky.name = `${group.name}-sky`; sky.matrixAutoUpdate = false; group.add(sky);
  if (record) (record.meta = record.meta || {}).heroCopy = COPY_KEY;
  let pts = null, gone = false, level = 0, share = 0, basisFor = null, failed = null;
  const veil = new THREE.Mesh(new THREE.SphereGeometry(90000, 8, 6), new THREE.MeshBasicMaterial({ color: 0x0b0e14, side: THREE.BackSide, transparent: true, opacity: 0, depthTest: false, depthWrite: false, toneMapped: false, fog: false }));
  veil.name = 'deep-hero-radcliffe-wave-veil-shells'; veil.frustumCulled = false; veil.renderOrder = 98; veil.visible = false;
  let focus = 0;
  const names = () => (typeof document !== 'undefined' && document.getElementById ? document.getElementById('labels') : null);
  const setFocus = (k) => {
    if (k === focus) return;
    focus = k;
    veil.visible = k > 0.004;
    veil.material.opacity = DIM * k;
    const n = names();
    if (n) n.style.opacity = k > 0.004 ? String(1 - DIM * k) : '';
  };
  const letGo = () => setFocus(0);      // another stage: no frame comes here to ease it back
  if (typeof window !== 'undefined' && window.addEventListener) window.addEventListener('sr:stage', letGo);
  const build = (data) => {
    if (gone) return;
    const W = wavePoints(data), f = skyFrame(record.pos), axes = [f.west, f.north, f.toward], R = [record.pos.x, record.pos.y, record.pos.z].map((v) => v / 9460730472580.8);
    const set = { pos: W.pos, vel: new Float32Array(W.count * 3), size: W.size, beta: new Float32Array(W.count), amp: new Float32Array(W.count).fill(1), col: W.col, count: W.count };
    for (let i = 0; i < W.count; i++) {
      const e = galToEcl([W.pos[i * 3], W.pos[i * 3 + 1], W.pos[i * 3 + 2]]).map((v, j) => v * PC_LY - R[j]);
      for (let j = 0; j < 3; j++) set.pos[i * 3 + j] = e[0] * axes[j][0] + e[1] * axes[j][1] + e[2] * axes[j][2];
      set.size[i] *= PC_LY;
    }
    pts = pointsMesh(THREE, set, { name: 'radcliffe-wave', minPx: 1.5, tri: true });
    // Drawn after the stars, and taking a little of their light where the gas is thick (as its dust does), or a hundred
    // thousand points of light stand over it: our choice, as much for the stars in front as for those behind.
    const m = pts.material;
    Object.assign(m, { transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor, fragmentShader: VEIL_FRAG });
    pts.mesh.renderOrder = 99;
    sky.add(pts.mesh);
    group.add(veil);
  };
  if (env.data) build(env.data);
  else fetch(new URL('../../../data/deep/radcliffe.json', import.meta.url)).then((r) => { if (!r.ok) throw new Error(`radcliffe: ${r.status}`); return r.json(); }).then(build).catch((e) => { failed = e; });
  return {
    group, root: group, levels: [2, 3], latchSafe: true,
    card: { copy: COPY_KEY, drawn: { [profile.record]: profile.drawn } },
    setLevel(n, s = 1) { level = n; share = n >= 2 ? clamp(s, 0, 1) : 0; group.visible = share > 0; if (!group.visible) letGo(); },
    frame(info = {}) {
      if (basisFor !== stage.worldId && typeof stage.toSceneInto === 'function') { basisFor = stage.worldId; placeSky(THREE, sky, record, stage); }
      if (!pts) return;
      const u = pts.material.uniforms, look = lookFor(Number.isFinite(info.gain) ? info.gain : 1), r = info.renderer;
      // As the local dust: the eye would see none of it. It is here only while it is the one chosen (heroes.js `span`).
      const chosen = !env.selectedId || env.selectedId() === profile.record || (!!env.subjectId && env.subjectId() === profile.record);
      const to = chosen && look.on ? 1 : 0, step = clamp(info.dtMs || 16, 1, 60);
      // in over FOCUS_MS from the moment it is here, out within the coordinator's own fade (scene/deep/lodsize.js FADE_MS)
      setFocus(info.reduced || info.frozen ? to : clamp(to, focus - step / GO_MS, focus + step / FOCUS_MS));
      u.uShare.value = look.on ? share * focus : 0;
      u.uGain.value = look.gain;
      u.uViewH.value = (r && r.domElement && r.domElement.height) || (globalThis.innerHeight || 800);
      u.uMono.value = info.measured || info.look === 'measured' ? 1 : 0;
      pts.mesh.visible = u.uShare.value > 0.002;
    },
    ready: () => !!pts || !!failed,
    stats: () => ({ level, share, meshes: pts ? 1 : 0, textures: 0, points: pts ? pts.count : 0, bytes: pts ? pts.bytes : 0 }),
    dispose() { gone = true; letGo(); if (typeof window !== 'undefined' && window.removeEventListener) window.removeEventListener('sr:stage', letGo); veil.geometry.dispose(); veil.material.dispose(); if (pts) { pts.geometry.dispose(); pts.material.dispose(); } if (group.parent) group.parent.remove(group); },
  };
}
