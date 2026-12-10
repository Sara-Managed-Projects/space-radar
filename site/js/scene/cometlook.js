// scene/cometlook.js -- a comet's coma, jets and two tails as light, not ribbons (the owner's comet-quality request, 9 Dec 2026).
//
// LOADED ON DEMAND (models.js buildComet imports it the first time a comet model is built), so it is NOT in the boot graph.
//
// WHAT IS DRAWN, from what a comet is:
//   coma      the haze round the nucleus: a camera-facing sprite, brightest at the centre (about 1/rho), wider the nearer the Sun.
//   jets      a few narrow fans of dust from the SUN-FACING side of the nucleus (a comet's ice only sublimates where it is lit);
//             they turn on with activity, i.e. as the comet nears the Sun.
//   dust tail broad, CURVED, cream: grains of different size (beta) are pushed differently by sunlight and fan out behind the comet.
//   ion tail  thin, STRAIGHT, blue, exactly anti-sunward, in a few streamers (the solar wind combs the gas into rays).
// Every tail is one point cloud in one draw call, moving outward slowly, so it is volumetric from any side (a ribbon is a sheet).
// All of it is in the comet's own frame: the group's +X is away from the Sun (models.js builds the basis), so the sun is at -X.
//
// WHAT IS MEASURED AND WHAT IS NOT. Measured: the direction (away from the Sun) and the distance from the Sun that drives activity.
// Drawn: every length, width, bend, jet position and colour. The card says the tail is illustrative (cometfield.js NOTE_TAIL).
//
// Contract: fillTails(tails, { seed, quality }) puts the pieces into the empty Group `tails` and sets tails.userData.drive(len, gain, au);
// models.js calls drive() each frame in place of scaling ribbons. Pure helpers for the tests: activityAt, comaRadius, jetDirections.

import * as THREE from '../../vendor/three.module.min.js';
import { toonMaterial } from './models.js';

const NUC = 0.12; // the nucleus radius in the comet group's units (models.js buildComet)

/** 0 (dormant) .. 1 (fully active) from the heliocentric distance, au. Water ice turns to gas inside about 3 au; a smooth rise. Pure. */
export function activityAt(au) {
  if (!Number.isFinite(au)) return 0.7;
  return Math.min(1, Math.max(0, (3.2 - au) / (3.2 - 0.6))) ** 1.4;
}
/** The coma's radius in group units at activity `act` (0..1). Pure. */
export function comaRadius(act) {
  return NUC * (4.2 + 11 * act);
}
/** `n` unit vectors on the sun-facing hemisphere (x < 0), from `seed`, at least `minSepDeg` apart where it can. Pure. */
export function jetDirections(seed, n) {
  const rnd = rng(seed);
  const out = [];
  let tries = 0;
  while (out.length < n && tries++ < 200) {
    const z = rnd() * 2 - 1;
    const a = rnd() * Math.PI * 2;
    const s = Math.sqrt(1 - z * z);
    const d = [-(0.25 + 0.75 * rnd()), s * Math.sin(a), z * 1];
    const l = Math.hypot(d[0], d[1], d[2]);
    const v = [d[0] / l, d[1] / l, d[2] / l];
    if (out.every((u) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2] < Math.cos(0.45))) out.push(v);
  }
  return out;
}

function rng(seed) {
  let a = (seed | 0) || 1;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// The renderer's depth is logarithmic (scene/renderer.js): shaders that test depth take three.js's chunks for it.
const PARTICLE_VERT = /* glsl */ `
#include <common>
#include <logdepthbuf_pars_vertex>
attribute vec4 aR;            // four random numbers per particle
uniform float uTime, uHalfH, uAct, uLen, uSize;
uniform int uKind;            // 0 dust, 1 ion, 2 jets
uniform vec3 uJet[6];
uniform float uJets;
varying float vA;
varying float vS;
varying vec3 vC;
void main() {
  float t = fract(aR.x + uTime * (0.018 + 0.03 * aR.y));
  vec3 p; float size; float a; float vSoft = 3.2;
  if (uKind == 0) {                       // dust: starts narrow at the coma, widens slowly, curves gently back, fades over a long length
    float beta = aR.z;                     // grain size: the small ones blow straight back, the larger lag and curve
    p.x = uLen * t;
    float curve = uLen * 0.16 * (0.35 + 0.65 * beta) * t * t;
    float tri = (aR.y + aR.w) - 1.0;       // triangular spread: dense on the axis, thin at the edge (no clumps)
    float w = uLen * (0.014 + 0.15 * t * (0.6 + 0.4 * beta));
    p.y = -curve + w * tri;
    p.z = w * ((aR.x * 7.31 + aR.z * 3.1) - floor(aR.x * 7.31 + aR.z * 3.1) - 0.5) * 2.0;
    size = 0.085 * (0.6 + 1.5 * t);
    a = pow(1.0 - t, 1.25) * smoothstep(0.0, 0.05, t) * 0.085 * (0.55 + 0.9 * beta);   // brightest along the curved, lagging edge
    vSoft = 1.6;
    vC = mix(vec3(1.0, 0.90, 0.68), vec3(0.95, 0.82, 0.62), t);
  } else if (uKind == 1) {                // ion: dead straight, starts inside the coma, fine streamers that fade out
    float ray = floor(aR.w * 7.0);
    float ang = ray * 0.8976 + 0.3 + (aR.y - 0.5) * 0.12;
    float rad = uLen * 0.011 * (0.35 + 1.5 * t) * (0.4 + aR.z * 0.6);
    p.x = uLen * t;
    p.y = rad * cos(ang);
    p.z = rad * sin(ang);
    size = 0.02 * (0.7 + 0.9 * t);
    vSoft = 3.2;
    a = pow(1.0 - t, 0.7) * (1.0 + 1.6 * exp(-t * 9.0)) * smoothstep(0.0, 0.015, t) * 0.17 * (0.5 + 0.5 * step(0.4, fract(ray * 0.37)));
    vC = vec3(0.34, 0.58, 1.0);
  } else {                                // jets: narrow fans leaving the lit side, only while active
    float j = floor(aR.w * uJets);
    vec3 d = uJet[int(j)];
    float s = t;
    float spread = 0.03 + 0.22 * s;
    vec3 side = normalize(cross(d, vec3(0.3, 0.9, 0.2)));
    vec3 up = cross(d, side);
    vec3 dir = normalize(d + spread * ((aR.y * 2.0 - 1.0) * side + (aR.z * 2.0 - 1.0) * up));
    p = d * ${NUC.toFixed(3)} + dir * (s * uLen);
    size = 0.0045 * (0.8 + 1.2 * s);
    a = (1.0 - s) * (1.0 - s) * uAct * 0.32;
    vC = vec3(1.0, 0.95, 0.85);
  }
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float scale = length(modelViewMatrix[0].xyz);
  gl_PointSize = clamp(size * scale * projectionMatrix[1][1] * uHalfH / max(gl_Position.w, 1e-6) * uSize, 1.5, 120.0);
  // fade points out near the camera, so being inside a tail's start never washes the picture
  a *= smoothstep(0.12, 0.9, -mv.z / max(scale, 1e-6));
  vA = a;
  vS = vSoft;
  #include <logdepthbuf_vertex>
}`;
const PARTICLE_FRAG = /* glsl */ `
#include <common>
#include <logdepthbuf_pars_fragment>
uniform float uGain;
varying float vA;
varying float vS;
varying vec3 vC;
void main() {
  #include <logdepthbuf_fragment>
  float r = length(gl_PointCoord - vec2(0.5)) * 2.0;
  if (r >= 1.0) discard;
  float k = exp(-vS * r * r) * (1.0 - r * r);   // gaussian, taken to nothing at the sprite's edge
  gl_FragColor = vec4(vC * (k * vA * uGain), 1.0);
}`;
const COMA_VERT = /* glsl */ `
#include <common>
#include <logdepthbuf_pars_vertex>
uniform float uRadius;
varying vec2 vUv;
varying float vNear;
void main() {
  vUv = position.xy;
  vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  float scale = length(modelViewMatrix[0].xyz);
  vNear = smoothstep(0.15 * uRadius, 1.1 * uRadius, -mv.z / max(scale, 1e-6));   // the camera inside the coma sees a thin haze, not a wall
  mv.xy += position.xy * uRadius * scale;
  gl_Position = projectionMatrix * mv;
  #include <logdepthbuf_vertex>
}`;
const COMA_FRAG = /* glsl */ `
#include <common>
#include <logdepthbuf_pars_fragment>
uniform float uGain, uAct;
varying vec2 vUv;
varying float vNear;
void main() {
  #include <logdepthbuf_fragment>
  float r = length(vUv);
  if (r >= 1.0) discard;
  float edge = (1.0 - r) * (1.0 - r);                       // reaches nothing at the quad's edge: never a visible disc
  float halo = 0.42 * exp(-3.0 * r) * edge;                // neutral outer halo
  float inner = 0.5 * exp(-7.0 * r);                    // inner coma
  float hot = 1.2 * exp(-r * r * 2500.0);                   // the compact pseudo-nucleus: always there, so a quiet comet is still findable
  vec3 cGreen = vec3(0.30, 0.95, 0.72), cHalo = vec3(0.72, 0.80, 0.86);
  float act = 0.35 + 0.65 * uAct;
  vec3 c = cHalo * halo * act + cGreen * inner * act * edge + vec3(1.0, 0.97, 0.9) * hot * (0.55 + 0.45 * uAct);
  gl_FragColor = vec4(c * uGain * (0.25 + 0.75 * vNear), 1.0);
}`;

function additive(uniforms, vertexShader, fragmentShader) {
  const m = new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
  return m;
}

function cloud(n, seed, kind, shared, extra = {}) {
  const rnd = rng(seed);
  const aR = new Float32Array(n * 4);
  for (let i = 0; i < n * 4; i++) aR[i] = rnd();
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
  g.setAttribute('aR', new THREE.BufferAttribute(aR, 4));
  const u = { ...shared, uKind: { value: kind }, uLen: { value: 1 }, ...extra };
  const pts = new THREE.Points(g, additive(u, PARTICLE_VERT, PARTICLE_FRAG));
  pts.frustumCulled = false;
  return pts;
}

// ------------------------------------------------------------------------------------------ the nucleus
// Six illustrative nuclei in ONE lazy file (site/models/comet-nuclei.glb, tools/blender/comet_nuclei.py, 300 kB), each a coal-black
// lump with a baked cavity darkening in its vertex colours. A comet takes one by its seed, so sixty comets are sixty different rocks.
export const NUCLEI = ['bilobate', 'peanut', 'elongated', 'oblate', 'lumpy-a', 'lumpy-b'];
let nucleiAsked = null;
function loadNuclei() {
  if (!nucleiAsked) {
    nucleiAsked = Promise.all([import('../../vendor/GLTFLoader.js'), import('../../vendor/meshopt_decoder.module.js')]).then(([g, m]) => {
      const loader = new g.GLTFLoader();
      loader.setMeshoptDecoder(m.MeshoptDecoder);
      return new Promise((ok, no) => loader.load(new URL('../../models/comet-nuclei.glb', import.meta.url).href, ok, undefined, no));
    });
  }
  return nucleiAsked;
}
/** Replace the stand-in lump `nucleus` (a Mesh) with nucleus number `seed % 6`, sized like the lump it replaces. Quietly keeps the lump on failure. */
export async function dressNucleus(nucleus, seed, shape = null) {
  try {
    const gltf = await loadNuclei();
    const name = 'nucleus-' + (shape ? shape.index : Math.abs(seed) % NUCLEI.length) + '-';
    let src = null;
    gltf.scene.traverse((o) => { if (!src && o.isMesh && o.parent && (o.name.startsWith(name) || o.parent.name.startsWith(name))) src = o; });
    if (!src) return;
    const geo = src.geometry.clone();
    geo.computeBoundingBox();
    const c = geo.boundingBox.getCenter(new THREE.Vector3());
    geo.translate(-c.x, -c.y, -c.z);
    const r = rng(seed * 31 + 5);
    const k = 0.28 * (0.85 + 0.3 * r());                      // a unit-long lump becomes about 0.28 long (the stand-in was 0.24 to 0.3 across)
    if (shape) {
      // a named nucleus keeps its published axis ratios: the file's lump is about 1 : 0.53 : 0.50, so it is stretched to the asked ratio and not turned at random
      geo.scale(k, k * shape.axes[1] / 0.53, k * shape.axes[2] / 0.50);
    } else {
      geo.scale(k, k, k);
      geo.rotateY(r() * 6.283); geo.rotateX((r() - 0.5) * 1.2);
    }
    const mat = toonMaterial('#26231F', 'body');               // its own pooled material (a different key), so vertex colours do not reach other bodies
    mat.vertexColors = true; mat.needsUpdate = true;
    nucleus.geometry = geo;
    nucleus.material = mat;
  } catch (e) { /* the stand-in stays */ }
}

/** Fill the empty Group `tails` with the coma, jets and both tails. `quality` 1 on a desktop, about 0.4 on a phone or at tier 0. */
export function fillTails(tails, { seed = 1, quality = 1, nucleus = null, shape = null } = {}) {
  if (nucleus) dressNucleus(nucleus, seed, shape);
  const q = Math.min(1, Math.max(0.2, quality));
  const rnd = rng(seed * 7919);
  const shared = { uTime: { value: 0 }, uHalfH: { value: 450 }, uAct: { value: 0.6 }, uGain: { value: 1 }, uSize: { value: 1 } };
  const nJets = 3 + Math.floor(rnd() * 4);
  const dirs = jetDirections(seed, nJets);
  const jetU = [];
  for (let i = 0; i < 6; i++) jetU.push(new THREE.Vector3(...(dirs[i % Math.max(1, dirs.length)] || [-1, 0, 0])));

  const dust = cloud(Math.round(1800 * q), seed + 1, 0, shared);
  const ion = cloud(Math.round(7000 * q), seed + 2, 1, shared);
  const jets = cloud(Math.round(700 * q * nJets / 4) + 80, seed + 3, 2, shared, { uJet: { value: jetU }, uJets: { value: dirs.length || 1 } });
  const comaGeo = new THREE.PlaneGeometry(2, 2);
  const coma = new THREE.Mesh(comaGeo, additive({ uRadius: { value: 0.5 }, uGain: shared.uGain, uAct: shared.uAct }, COMA_VERT, COMA_FRAG));
  coma.frustumCulled = false;
  dust.name = 'dust'; ion.name = 'ion'; jets.name = 'jets'; coma.name = 'coma';
  tails.add(coma, jets, dust, ion);

  // Each particle size needs the viewport height: read it from the renderer on the way to drawing, so no one has to hand it over.
  const size = new THREE.Vector2();
  const feed = (renderer) => {
    renderer.getDrawingBufferSize(size);
    shared.uHalfH.value = size.y * 0.5;
  };
  for (const o of [dust, ion, jets]) o.onBeforeRender = feed;

  const t0 = performance.now();
  tails.userData.look = true;
  /** Called each frame by models.js: `len` the tail length factor, `gain` brightness against distance (comettail.js), `au` the Sun distance. */
  tails.userData.drive = (len, gain, au) => {
    const act = activityAt(au);
    shared.uTime.value = (performance.now() - t0) * 0.001;
    shared.uAct.value = act;
    shared.uGain.value = gain;
    const L = Math.max(0.35, len);
    dust.material.uniforms.uLen.value = 2.6 * L * (0.3 + 0.7 * act);
    ion.material.uniforms.uLen.value = 4.4 * L * (0.3 + 0.7 * act);
    jets.material.uniforms.uLen.value = 0.2 * (0.4 + 0.6 * act);
    jets.visible = act > 0.05;
    coma.material.uniforms.uRadius.value = comaRadius(act);
  };
  tails.userData.drive(1, 1, 1);
  return tails;
}
