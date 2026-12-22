// scene/siteplace.js -- the place a ground site stands in when it is met low by day: its sky and its ground (public #1726).
//
// Never at boot: scene/heroes.js imports it when a site drawn at its real size (public #1722) has its file.
//
// Contract:
//   dayShare(sunAltDeg), lowShare(heightKm), groundShare(heightKm)   pure: how far this day sky and this ground stand in for the map's own, 0 to 1
//   siteKind(record)                          pure: 'arid' | 'steppe' | 'coast' | 'green', from where the site is
//   daySkyColour(view, sun)                   pure: [r, g, b] linear; the twin of the dome's shader
//   UNDER_MEASURED                            what each does under the Measured look (scene/exposure.js)
//   onPadNow(record, real, tMs), padBandFit(viewH, bandPx), PAD_VIEW_SHARE, PAD_BAND_FILL   pure: a launch on its pad (scene/heroes.js)
//   padFoot(obj, pos, lift), padArrival(ctx, bandPx, arrive, distanceUnits, heightUnits)   its foot on the pad, its arrival
//   liftoffShare(sinceS), blendScale(trueS, ruleS, k), LIFTOFF_BLEND_S   pure: a launch from its real height to the pixel rule
//   padHolder(entry, parent, toScene)         the holder a launch's pad ground stands on, earth-fixed
//   climbCap(bandPx, reach, d, h, f), CLIMB_BAND_FILL   a launch off its pad no taller than the band leaves room for
//   createSitePlace(scene, ctx) -> { frame(site | null), share(), ground(), dispose() }
//     site: { obj, record, spanM, spanUnits, platform, footY?, sun, camera, mPerUnit }   the selected site, drawn this frame
//     shape: what casts the shadow when `obj` is only the ground's holder (a launch's pad, scene/heroes.js padGround); noShadow: none
//     footY: where the ground is in the model's own units when its origin is not at its foot (a launch on its pad, centred on its middle)
//
// WHEN. Only with the camera within lowShare's height of a site AND the Sun up there (dayShare). Nothing else in the app brings
// the camera that near the Earth (its clearance is 127 km, scene/camera.js). At night and from space both shares are 0, nothing
// here is drawn, and the map is what it was, pixel for pixel: tests/test_siteplace.mjs.
//
// WHY THE SKY WAS GREEN. From inside the air the map drew its orbit shell (scene/atmosphere.js EARTH_AIR_FRAG), which is made to
// be seen from space: its air is drawn 2.5 times as tall as it is (heightGain), so that the limb reads. Looked through from the
// ground that is 2.5 times the air: blue is scattered out of the line of sight (and out of the sunlight on its way in) and, with
// one scattering only, never comes back, while red is hardly scattered at all: what is left in the middle is green. At 5 degrees
// up, side-on to a Sun at 31 degrees, the shell sends 0.24, 0.27, 0.15. So from the ground the sky is the sky view's own model
// (sky/skyair.js: the real heights, ozone), and the light scattered a second time, which it leaves out, is added as a fill: the
// sky's mean light, sent on by as much air as the line of sight crosses. That is what makes a real horizon white and not yellow.
// The shell was also ADDED to what is behind it, so stars and comet paths showed through: this sky covers them.
//
// THE GROUND IS DRAWN, NOT SEEN. The day map is kilometres to a pixel: a site at its real 70 m stood on one flat tone. The
// ground here is made of noise in the colours of that kind of country, with low hills where the country has them, and a yard or
// a launch apron with a flame trench under the model. It is nobody's survey of the real place, and the card says so
// (copy/en.js drawing.sitePlace). It melts into the map's own colours a few kilometres out. The model's shadow on it is the
// model's real outline from the Sun's side.
import * as THREE from '../../vendor/three.module.min.js';
import { GLSL_SKY, skyRadiance, slantDepth, exposureFor, AIR } from '../sky/skyair.js';
import { aerialDaylight } from './atmosphere.js';
import { drawnUnder } from './exposure.js';

/** Under the Measured look the sky stays (a published model of clear air) and the ground goes: it is made up, so the map is the ground. */
export const UNDER_MEASURED = { sky: 'same', ground: 'hidden' };

const R_M = AIR.earthKm * 1000;
const DEG = Math.PI / 180;
const clamp01 = (x) => Math.min(1, Math.max(0, x));
const smooth = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };

/** By the Sun's altitude at the site: nothing from 6 degrees down (civil twilight's end), all of it from the Sun's rising. Pure. */
export function dayShare(sunAltDeg) { return Number.isFinite(sunAltDeg) ? smooth(-6, 0, sunAltDeg) : 0; }
/** The sky, by the camera's height over the ground: all of it under 12 km, nothing from 60 km. Pure. */
export function lowShare(heightKm) { return Number.isFinite(heightKm) ? 1 - smooth(12, 60, heightKm) : 0; }
/** The ground, by the same height: all of it under 2 km, nothing from 8 km, where the map itself is the ground again. Pure. */
export function groundShare(heightKm) { return Number.isFinite(heightKm) ? 1 - smooth(2, 8, heightKm) : 0; }

/**
 * LIFTOFF, SEEN FROM BESIDE THE PAD (the lead's review of public #1745): a launch on its pad is drawn at its real height and the
 * same launch in flight by the pixel rule, whose altitude cap draws a rocket a few metres up a few metres tall, so at T0 it
 * vanished. Over its first LIFTOFF_BLEND_S seconds of climb it goes from the one size to the other (liftoffShare, eased; the scale
 * blended in its log by blendScale), its foot lifted off the pad by the same share, and the drawn ground and sky it stood in stay
 * where they were while the camera, following it, climbs away from them. Pure. Here, not in scene/heroes.js: this module comes
 * only with a site met low, and the map's first minute stays as it was (registry/budgets.yaml after_first_visit_bytes).
 */
export const LIFTOFF_BLEND_S = 20;
export function liftoffShare(sinceS) {
  if (!(sinceS > 0)) return 0;
  const t = Math.min(1, sinceS / LIFTOFF_BLEND_S);
  return t * t * (3 - 2 * t);
}
export function blendScale(trueS, ruleS, k) {
  if (!(trueS > 0) || !(k < 1)) return ruleS;
  if (!(ruleS > 0) || !(k > 0)) return trueS;
  return Math.exp(Math.log(trueS) * (1 - k) + Math.log(ruleS) * k);
}
/**
 * IS THIS LAUNCH STANDING ON ITS PAD NOW? (realmodels.js PAD_ARRIVE): its route says it can (`standsOnPad`, a launch file with a
 * measured height) and the ascent has not begun at `tMs` (its t0, where propagate/ascent.js phase 'pre' ends). Then it is a thing on the ground: drawn at
 * its real height, base on the pad, and met low beside it. A launch in flight, inserted, or with no file of its own: false, and it keeps
 * the pixel rule and the usual arrival. Pure.
 */
/**
 * A LAUNCH ON ITS PAD FITS THE PART OF THE VIEW THAT IS FREE (scene/viewshift.js bandHeightPx). At PAD_ARRIVE's two heights the stack
 * is PAD_VIEW_SHARE of the view's height (tests/test_pad_arrival.mjs works it out); on a phone the card's sheet and the top bar leave a
 * band under half of it, and the stack ran under both (look run 50741058727). So the camera stands this many times farther off, until
 * the stack is PAD_BAND_FILL of the band; never nearer than PAD_ARRIVE says. Pure; 1 with no band known. Both here, with the pad's ground, and not in scene/heroes.js, which the first visit fetches
 * (registry/budgets.yaml first_visit_bytes); heroes.js asks onPadNow's rule inline before this module is fetched (wantsLowArrival).
 */
export const PAD_VIEW_SHARE = 0.62;
export const PAD_BAND_FILL = 0.85;
export function padBandFit(viewH, bandPx) {
  if (!(viewH > 0) || !(bandPx > 0)) return 1;
  return Math.max(1, (PAD_VIEW_SHARE * viewH) / (PAD_BAND_FILL * bandPx));
}
export function onPadNow(record, real, tMs) {
  return !!(real && real.standsOnPad && record && record.propagator === 'ascent' && record.ascent && tMs < record.ascent.t0Ms);
}

/** A launch on its pad stands on its foot, not its middle: `lift` (scene units) along the local vertical (the Earth's centre is the stage's origin). */
const _padUp = new THREE.Vector3();
export function padFoot(obj, pos, lift) {
  if (pos.lengthSq() > 0) obj.position.addScaledVector(_padUp.copy(pos).normalize(), -lift);
}
/**
 * A launch on its pad's arrival (scene/heroes.js arrivalOf): `distanceUnits` times padBandFit on the view's free band (ctx.viewShift, or
 * the last frame's `bandPx`), and `aimUnits`, PAD_ARRIVE's `aim` share of its height (`heightUnits`), where the camera looks.
 */
export function padArrival(ctx, bandPx, a, distanceUnits, heightUnits) {
  const viewH = ctx.renderer && ctx.renderer.domElement ? ctx.renderer.domElement.clientHeight : 0;
  return { distanceUnits: distanceUnits * padBandFit(viewH, ctx.viewShift ? ctx.viewShift.bandHeightPx() : bandPx), aimUnits: Number(a.aim) > 0 ? Number(a.aim) * heightUnits : 0 };
}
/**
 * The pad's ground stands on its own holder, where the rocket stood the last frame it was on the pad (scene/heroes.js entry): the
 * rocket climbs out of it and the ground and sky stay. The place is kept earth-fixed (`entry.padP`, propagate/ascent.js's pad, put in
 * the scene by `toScene` at the frame's instant) and the holder turns with the Earth: a minute of clock is 28 km of the Earth's turn
 * at Cape Canaveral, and a holder left where the pad was in the scene's frame stood the ground 23 km away at T0 (look run 50923056416).
 * A launch first drawn after its liftoff never stood on its pad here: no ground. heroes.js puts the holder away with the model.
 */
/**
 * A launch off its pad is at most CLIMB_BAND_FILL of the free band tall (scene/heroes.js, the pixel rule's size): the camera follows
 * its middle to the band's middle (scene/viewshift.js), and on a phone the rule's 31 % of the whole view was 0.8 of the band, its
 * nose under the Back button and the label at T+10 and T+40 (look run 50925615396). The largest scale, or Infinity with no band
 * known; `reach` the model's half span in its own units, `d` the camera's distance, `h` the view's height, `f` 1 / tan(fovY / 2).
 */
export const CLIMB_BAND_FILL = 0.6;
export function climbCap(bandPx, reach, d, h, f) {
  const per = d > 0 ? (2 * (reach || 0.5) / d) * (h / 2) * f : 0;
  return bandPx > 0 && per > 0 ? (CLIMB_BAND_FILL * bandPx) / per : Infinity;
}
export function padHolder(entry, parent, toScene) {
  let a = entry.padAnchor;
  if (!a) { a = entry.padAnchor = new THREE.Object3D(); a.name = 'pad-ground'; a.visible = false; parent.add(a); }
  const u = a.userData;
  if (entry.onPad) {
    a.position.copy(entry.obj.position); a.quaternion.copy(entry.obj.quaternion); a.scale.copy(entry.obj.scale);
    const at = entry.padP ? toScene(entry.padP) : null;
    u.fixed = at ? entry.padP : null;
    if (at) (u.off || (u.off = new THREE.Vector3())).copy(a.position).sub(at);
    a.visible = true;
  } else if (u.fixed) {
    const at = toScene(u.fixed);
    if (at) a.position.copy(at).add(u.off);
  }
  return a;
}

// --- what kind of country ------------------------------------------------------------------------------------------------------

/** Dry country with sites in it: [south, north, west, east]. Everything else goes by its latitude. */
const ARID = [
  [31, 37.5, -119, -103],  // the Mojave, the Sonoran and west Texas
  [44, 48, 59, 67],        // Baikonur
  [37, 43, 96, 106],       // Jiuquan
  [29, 37, 34, 61],        // the Levant to Iran
  [-34, -26, 129, 141],    // Woomera
  [15, 34, -17, 34],       // the Sahara
];
/** Pure: the country a site is drawn in. `steppe` is dry grass, `coast` scrub on sand, `green` grass and trees. */
export function siteKind(record) {
  const m = (record && record.meta) || {}, at = (record && record.fixed) || m;
  const lat = Number(at.latDeg), lon = ((Number(at.lonDeg) + 540) % 360) - 180;
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return 'steppe';
  if (ARID.some(([s, n, w, e]) => lat >= s && lat <= n && lon >= w && lon <= e)) return 'arid';
  if (m.siteKind !== 'dish' && Math.abs(lat) < 38) return 'coast';
  return Math.abs(lat) < 48 ? 'steppe' : 'green';
}
/** Colours (sRGB), the share of plants, the hills' height in metres, and where the drawn ground has melted into the map, metres. */
const KINDS = {
  arid: { a: 0xb7a07f, b: 0x9d8464, pale: 0xcbb898, plant: 0x6b6747, rock: 0x86705a, far: 0xa08c70, plants: 0.6, bare: 1, hills: 360, edge: [6500, 11500] },
  steppe: { a: 0xa59c70, b: 0x8c8a5a, pale: 0xb9aa84, plant: 0x565d36, rock: 0x857a5e, far: 0x938f68, plants: 0.7, bare: 0.6, hills: 260, edge: [6500, 11500] },
  coast: { a: 0x7f8a57, b: 0x939164, pale: 0xc4b892, plant: 0x47592f, rock: 0x847c5e, far: 0x76836a, plants: 0.9, bare: 0.5, hills: 0, edge: [1800, 5200] },
  green: { a: 0x75874f, b: 0x879259, pale: 0xa49b72, plant: 0x3b4d2b, rock: 0x7c7860, far: 0x6b7a50, plants: 0.95, bare: 0.3, hills: 90, edge: [5000, 10000] },
};
const REACH_M = 130000; // past the horizon of a camera a kilometre up

// --- the sky -------------------------------------------------------------------------------------------------------------------

const SAT = 1.3;
// A real sky's colour runs from blue through white to orange, along the colours of a hot body, and is never green. Three lone
// wavelengths (680, 550, 440 nm) taken for a screen's three primaries stray to the green of that line near the horizon and at a
// low Sun, so green is held to it: at most this much of the red and of the blue.
const LOCUS = [0.55, 0.45];
let _gKey = null;
let _g = [0, 0, 0];
/** The whole sky's mean light at this Sun: what is there to be scattered a second time. Linear, before the eye. */
function meanSky(sunY) {
  const key = Math.round(sunY * 500);
  if (key === _gKey) return _g;
  _gKey = key;
  const sun = [Math.sqrt(Math.max(0, 1 - sunY * sunY)), sunY, 0];
  const sum = [0, 0, 0];
  let w = 0;
  for (const el of [3, 12, 25, 45, 70]) {
    for (let az = 0; az < 360; az += 45) {
      const k = Math.cos(el * DEG);
      const r = skyRadiance([k * Math.cos(az * DEG), Math.sin(el * DEG), k * Math.sin(az * DEG)], sun);
      w += k;
      for (let c = 0; c < 3; c++) sum[c] += k * Math.min(2, r[c]);
    }
  }
  _g = sum.map((x) => x / w);
  return _g;
}
/** The day sky's colour toward `view` (unit vectors, +Y up), linear: one scattering (sky/skyair.js) and the second's fill. Pure. */
export function daySkyColour(view, sun) {
  const e = exposureFor(Math.asin(Math.max(-1, Math.min(1, sun[1]))) / DEG);
  const one = skyRadiance(view, sun);
  const tau = slantDepth(AIR.earthKm + AIR.eyeKm, Math.max(0, view[1]));
  const g = meanSky(sun[1]);
  const c = one.map((x, i) => 1 - Math.exp(-(x + g[i] * (1 - Math.exp(-tau[i]))) * e));
  c[1] = Math.min(c[1], LOCUS[0] * c[0] + LOCUS[1] * c[2]);
  const y = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  return c.map((x) => Math.max(0, y + (x - y) * SAT));
}

const SKY_VERT = /* glsl */`
#include <common>
#include <logdepthbuf_pars_vertex>
${GLSL_SKY}
uniform vec3 uSun;
varying vec3 vDir; varying vec3 vR; varying vec3 vM; varying vec3 vTau;
void main() {
  vDir = position;
  vec3 v = normalize( vec3( position.x, max( 0.0, position.y ), position.z ) );
  skyScatter( v, uSun, vR, vM );
  vTau = skySlant( SKY_RE + SKY_EYE, v.y );
  gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
  #include <logdepthbuf_vertex>
}`;
const SKY_FRAG = /* glsl */`
#include <common>
#include <logdepthbuf_pars_fragment>
${GLSL_SKY}
uniform vec3 uSun; uniform vec3 uFill; uniform float uExposure; uniform float uShare;
varying vec3 vDir; varying vec3 vR; varying vec3 vM; varying vec3 vTau;
void main() {
  #include <logdepthbuf_fragment>
  vec3 v = normalize( vDir );
  float mu = dot( v, uSun );
  float pR = 0.0596831 * ( 1.0 + mu * mu );
  float pM = ( 1.0 - SKY_G * SKY_G ) / ( 12.5663706 * pow( 1.0 + SKY_G * SKY_G - 2.0 * SKY_G * mu, 1.5 ) );
  vec3 L = SKY_SUN * ( SKY_BR * pR * vR + SKY_BM * pM * vM ) + uFill * ( 1.0 - exp( -vTau ) );
  L += vec3( 30.0 ) * exp( -vTau ) * smoothstep( 0.999985, 0.999992, mu ) * step( 0.0, v.y ); // the Sun's own disc, half a degree wide
  vec3 c = 1.0 - exp( -L * uExposure );
  c.g = min( c.g, ${LOCUS[0]} * c.r + ${LOCUS[1]} * c.b );
  float y = dot( c, vec3( 0.2126, 0.7152, 0.0722 ) );
  gl_FragColor = vec4( max( vec3( 0.0 ), vec3( y ) + ( c - vec3( y ) ) * ${SAT.toFixed(2)} ), uShare );
  #include <colorspace_fragment>
}`;
/** A dome round the camera, its rings crowded at the horizon, where the colour changes within a degree. */
function skyGeometry() {
  const seg = 72;
  const alts = [-12, -3];
  for (let j = 0; j <= 30; j++) alts.push(90 * Math.pow(j / 30, 2.2));
  const pos = [], idx = [];
  for (const el of alts) for (let i = 0; i <= seg; i++) { const az = (i / seg) * 2 * Math.PI, c = Math.cos(el * DEG); pos.push(c * Math.cos(az), Math.sin(el * DEG), c * Math.sin(az)); }
  for (let j = 0; j + 1 < alts.length; j++) for (let i = 0; i < seg; i++) { const a = j * (seg + 1) + i, b = a + seg + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  return g;
}

// --- the ground ----------------------------------------------------------------------------------------------------------------

/** Repeating value noise on an n x n lattice, smooth, at (x, y) in 0..1. `salt` picks the pattern. */
function lattice(x, y, n, salt) {
  const h = (i, j) => { let a = Math.imul((((i % n) + n) % n) + salt * 131, 374761393) ^ Math.imul((((j % n) + n) % n) + salt * 57, 668265263); a = Math.imul(a ^ (a >>> 13), 1274126177); return ((a ^ (a >>> 16)) >>> 0) / 4294967295; };
  const gx = x * n, gy = y * n, i = Math.floor(gx), j = Math.floor(gy);
  const fx = gx - i, fy = gy - j, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  return (h(i, j) * (1 - u) + h(i + 1, j) * u) * (1 - v) + (h(i, j + 1) * (1 - u) + h(i + 1, j + 1) * u) * v;
}
const fbm = (x, y, n, oct, salt) => { let s = 0, a = 0.5, w = 0; for (let o = 0; o < oct; o++) { s += a * lattice(x, y, n << o, salt + o); w += a; a *= 0.5; } return s / w; };

let _noise = null;
/** One repeating tile: soft noise, plants (a bump each), grain, ridges (dry washes). Mip maps take the detail away with distance. */
function noiseTexture() {
  if (_noise) return _noise;
  const N = 256, cells = 24;
  const px = new Uint8Array(N * N * 4);
  const rnd = (i, j, s) => lattice(((i % cells) + cells) % cells / cells, ((j % cells) + cells) % cells / cells, cells, s);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const u = x / N, v = y / N, o = (y * N + x) * 4;
    let plant = 0;
    const cx = Math.floor(u * cells), cy = Math.floor(v * cells);
    for (let j = cy - 1; j <= cy + 1; j++) for (let i = cx - 1; i <= cx + 1; i++) {
      const d = Math.hypot(u * cells - i - 0.15 - 0.7 * rnd(i, j, 71), v * cells - j - 0.15 - 0.7 * rnd(i, j, 72));
      plant = Math.max(plant, 1 - d / (0.2 + 0.42 * rnd(i, j, 73)));
    }
    const r = fbm(u, v, 4, 4, 31);
    px[o] = 255 * fbm(u, v, 4, 6, 11);
    px[o + 1] = 255 * Math.max(0, plant);
    px[o + 2] = 255 * fbm(u, v, 48, 2, 21);
    px[o + 3] = 255 * (1 - Math.abs(2 * r - 1));
  }
  _noise = new THREE.DataTexture(px, N, N, THREE.RGBAFormat);
  _noise.wrapS = _noise.wrapT = THREE.RepeatWrapping;
  _noise.magFilter = THREE.LinearFilter;
  _noise.minFilter = THREE.LinearMipmapLinearFilter;
  _noise.generateMipmaps = true;
  _noise.anisotropy = 8;
  _noise.needsUpdate = true;
  return _noise;
}

/** The hills' height, metres: none within 1.3 km of the site (nor over its neighbours' yards), none at the drawn ground's edge. */
function hillHeight(x, z, kind, seed) {
  const r = Math.hypot(x, z);
  if (!(kind.hills > 0) || r < 1300 || r > kind.edge[0]) return 0;
  const n = 1 - Math.abs(2 * fbm(x / 22000 + 0.37 + seed, z / 22000 + 0.61, 6, 5, 41) - 1);
  return kind.hills * smooth(1300, 4200, r) * (1 - smooth(kind.edge[0] * 0.72, kind.edge[0], r)) * n * n;
}
/** The ground as a round sheet in metres, origin at the site's foot, +Y up, bent as the Earth is. */
function groundGeometry(kind, seed) {
  const seg = 144;
  const radii = [0];
  for (let r = 60; r < REACH_M; r *= r < 1300 ? 1.5 : r < 12000 ? 1.075 : 1.3) radii.push(r);
  radii.push(REACH_M);
  const pos = [], nor = [], idx = [];
  const at = (x, z) => hillHeight(x, z, kind, seed) - (x * x + z * z) / (2 * R_M);
  for (const r of radii) for (let i = 0; i <= seg; i++) {
    const a = (i / seg) * 2 * Math.PI, x = r * Math.cos(a), z = r * Math.sin(a), e = 60;
    pos.push(x, at(x, z), z);
    const nx = at(x - e, z) - at(x + e, z), nz = at(x, z - e) - at(x, z + e), l = Math.hypot(nx, 2 * e, nz);
    nor.push(nx / l, (2 * e) / l, nz / l);
  }
  for (let j = 0; j + 1 < radii.length; j++) for (let i = 0; i < seg; i++) { const a = j * (seg + 1) + i, b = a + seg + 1; if (j) idx.push(a, a + 1, b); idx.push(a + 1, b + 1, b); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setIndex(idx);
  return g;
}

const GROUND_VERT = /* glsl */`
#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 vP; varying vec3 vN;
void main() {
  vP = position; vN = normal;
  gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
  #include <logdepthbuf_vertex>
}`;
/** A launch pad's measures here, metres: the apron's half sides, the trench's half width, half length and depth. Drawn, typical of a large pad. */
export const APRON = { half: [92, 62], trench: [8.5, 74], depthM: 12 };
const GROUND_FRAG = /* glsl */`
#include <common>
#include <logdepthbuf_pars_fragment>
uniform sampler2D uNoise; uniform sampler2D uShadow;
uniform vec3 uSun; uniform vec3 uCam; uniform vec3 uSunLight; uniform vec3 uSkyLight; uniform vec3 uHazeSun; uniform vec3 uHazeAway;
uniform vec3 uA; uniform vec3 uB; uniform vec3 uPale; uniform vec3 uPlant; uniform vec3 uRock;
uniform vec3 uSx; uniform vec3 uSy; uniform vec4 uSc;   // the shadow picture's axes, and its centre and half width
uniform vec3 uFar; uniform vec2 uSeed; uniform float uBare; uniform vec2 uEdge; uniform float uPlants; uniform float uShare; uniform float uAir; uniform float uPad; uniform float uYard;
varying vec3 vP; varying vec3 vN;

float sat( float x ) { return clamp( x, 0.0, 1.0 ); }
float box( vec2 p, vec2 h, float r ) { vec2 q = abs( p ) - h + r; return length( max( q, 0.0 ) ) + min( max( q.x, q.y ), 0.0 ) - r; }
float inside( float d, float w ) { return 1.0 - smoothstep( -w, w, d ); }
/** The share of sunlight the model lets through to a point, from its outline as the Sun sees it. */
float lit( vec3 p ) {
  vec3 q = p - uSc.xyz;
  vec2 uv = vec2( dot( q, uSx ), dot( q, uSy ) ) / uSc.w * 0.5 + 0.5;
  if ( uv.x <= 0.0 || uv.y <= 0.0 || uv.x >= 1.0 || uv.y >= 1.0 ) return 1.0;
  // the farther the edge that casts it, the softer the shadow: the Sun is half a degree wide
  float away = max( 0.0, -dot( q, uSun ) ) * 0.0046 / uSc.w;
  vec2 r = vec2( max( away, 0.0009 ) );
  float s = texture2D( uShadow, uv ).a * 0.28;
  s += 0.18 * ( texture2D( uShadow, uv + r * vec2( 0.9, 0.4 ) ).a + texture2D( uShadow, uv + r * vec2( -0.4, 0.9 ) ).a + texture2D( uShadow, uv + r * vec2( -0.9, -0.4 ) ).a + texture2D( uShadow, uv + r * vec2( 0.4, -0.9 ) ).a );
  return 1.0 - sat( s );
}
vec3 concrete( vec2 p, float px, float far ) {
  float n = texture2D( uNoise, p / 61.0 ).r, g = texture2D( uNoise, p / 9.0 ).b;
  vec3 c = vec3( 0.47, 0.455, 0.42 ) * ( 0.8 + 0.34 * n + 0.1 * ( g - 0.5 ) );
  vec2 slab = floor( p / 7.6 );
  c *= 0.95 + 0.1 * fract( sin( dot( slab, vec2( 12.99, 78.23 ) ) ) * 4375.5 );
  vec2 j = abs( fract( p / 7.6 ) - 0.5 ) * 7.6;             // the joints between the slabs, gone where they are thinner than a pixel
  float w = 0.09 + px * 0.5;
  c *= 1.0 - 0.3 * sat( 0.18 / w ) * ( 1.0 - smoothstep( 0.0, w * 1.6, 3.8 - max( j.x, j.y ) ) );
  return c;
}
void main() {
  vec2 p = vP.xz;
  vec3 ray = vP - uCam;
  float far = length( ray );
  ray /= far;
  float r = length( p );
  float px = length( fwidth( p ) ) * 0.5;                    // metres to a pixel here

  // ---- the country
  vec2 q = mat2( 0.8, 0.6, -0.6, 0.8 ) * p;
  vec4 wide = texture2D( uNoise, p / 5300.0 + uSeed );
  vec4 mid = texture2D( uNoise, ( q + ( wide.ra - 0.5 ) * 900.0 ) / 870.0 + uSeed.yx );   // bent by the wider pattern, so its repeats do not line up
  vec4 near = texture2D( uNoise, p / 118.0 );
  vec4 fine = texture2D( uNoise, q / 17.0 );
  float close = 1.0 - smoothstep( 400.0, 2000.0, far );
  float m = sat( ( wide.r * 0.6 + mid.r * 0.55 + near.r * 0.25 - 0.45 ) * 2.4 );
  vec3 c = mix( uA, uB, m );
  float wash = smoothstep( 0.84, 0.94, texture2D( uNoise, ( q + ( wide.ar - 0.5 ) * 1400.0 ) / 1900.0 + uSeed ).a + ( mid.r - 0.5 ) * 0.22 + ( ( near.r - 0.5 ) * 0.16 + ( fine.r - 0.5 ) * 0.12 ) * close );
  float bare = smoothstep( 0.63, 0.70, mid.r * 0.66 + 0.17 + ( ( near.r - 0.5 ) * 0.34 + ( fine.r - 0.5 ) * 0.12 ) * close );
  c = mix( c, uPale, max( wash * 0.75, bare * 0.6 ) * uBare );
  c = mix( c, uRock, sat( ( 1.0 - normalize( vN ).y ) * 26.0 ) * 0.65 );
  vec4 grit = texture2D( uNoise, p / 5.3 );
  c *= 0.74 + 0.26 * near.r + 0.16 * fine.r + 0.2 * fine.b + 0.12 * ( grit.r - 0.5 );
  // plants: near by one at a time with their own shadows, farther off as a darker tone (the mip maps). Two patterns that do not
  // line up, each let through in drifts, so that they stand in clumps and gaps and not in rows.
  float yard = uPad > 0.5 ? box( p, vec2( ${APRON.half[0].toFixed(1)}, ${APRON.half[1].toFixed(1)} ), 10.0 ) : r - uYard;
  float thick = uPlants * sat( 1.2 - 1.35 * max( wash, bare ) ) * smoothstep( 0.25, 0.65, mid.r * 0.6 + wide.r * 0.6 ) * smoothstep( 8.0, 34.0, yard );
  vec2 low = uSun.xz / max( length( uSun.xz ), 1e-3 );
  float d1 = texture2D( uNoise, q / 143.0 + 0.3 ).r, d2 = texture2D( uNoise, p / 391.0 + 0.7 ).r;
  float g1 = smoothstep( 0.62, 0.36, d1 ), g2 = smoothstep( 0.60, 0.42, d2 );
  vec2 w = ( vec2( fine.r, grit.r ) + vec2( fine.a, grit.a ) - 1.0 ) * 2.6;   // no plant is round
  vec2 lq = mat2( 0.8, 0.6, -0.6, 0.8 ) * low;
  float k1 = 0.45 + 0.75 * g1, k2 = 0.2 + 0.95 * g2;
  float small = texture2D( uNoise, ( p + w * 0.6 ) / 61.0 ).g * k1;
  float large = texture2D( uNoise, ( q + w * 1.7 ) / 187.0 + 0.11 ).g * k2;
  float smallSun = texture2D( uNoise, ( p + w * 0.6 + low * 0.8 ) / 61.0 ).g * k1;
  float largeSun = texture2D( uNoise, ( q + w * 1.7 + lq * 2.4 ) / 187.0 + 0.11 ).g * k2;
  float dusk = max( smallSun, largeSun );
  float ragged = 0.35 * ( grit.r - 0.5 ) + 0.25 * ( fine.r - 0.5 );
  float isSmall = smoothstep( 0.24, 0.46, small + ragged * 0.5 ), isLarge = smoothstep( 0.2, 0.4, large + ragged ) * ( uPlants > 0.8 ? 1.0 : 0.35 );
  float there = max( isSmall, isLarge );
  // a crown is lit on the Sun's side and dark on the other
  float crown = sat( 0.5 + 1.6 * ( isLarge > isSmall ? large - largeSun : small - smallSun ) );
  float gone = smoothstep( 500.0, 1500.0, far );              // one by one no more: only how thick they stand
  there = mix( there, 0.30 * ( g1 + g2 ) * 0.8, gone );
  c *= 1.0 - 0.42 * thick * ( 1.0 - gone ) * smoothstep( 0.2, 0.5, dusk ) * ( 1.0 - there );
  c = mix( c, uPlant * mix( 0.55 + 0.9 * crown, 1.0, gone ) * ( 0.7 + 0.5 * grit.r + 0.2 * fine.r ), thick * there );

  // ---- the road in, and the ground that was graded round the yard
  vec2 rd = vec2( p.x, p.y + 60.0 * sin( p.x / 900.0 ) * smoothstep( 120.0, 900.0, abs( p.x ) ) );
  float lane = abs( rd.y - 26.0 );
  float lp = fwidth( rd.y ) * 0.7;
  float road = inside( lane - 4.2, 0.3 + lp ) * sat( 8.4 / ( 8.4 + lp ) ) * step( 0.0, p.x ) * ( 1.0 - smoothstep( 2600.0, 3600.0, r ) );
  float verge = inside( lane - 8.5 - 3.0 * near.r, 2.0 + lp ) * step( 0.0, p.x ) * ( 1.0 - smoothstep( 2600.0, 3600.0, r ) );
  float graded = inside( yard - 16.0 - 14.0 * near.r, 7.0 );
  vec3 gravel = mix( uPale, vec3( 0.36, 0.34, 0.30 ), 0.35 ) * ( 0.82 + 0.22 * near.r + 0.22 * fine.b );
  c = mix( c, gravel, max( graded, verge * 0.7 ) * 0.9 );
  c = mix( c, vec3( 0.17, 0.165, 0.16 ) * ( 0.9 + 0.35 * near.r ), road );

  // ---- the yard, or the launch apron and its flame trench
  float shadow = mix( 1.0, lit( vP ), smoothstep( 0.0, 0.03, uSun.y ) );
  vec3 n = normalize( vN + vec3( 0.5 - fine.r, 0.0, 0.5 - near.r ) * vec3( 0.22 ) * ( 1.0 - inside( yard, 2.0 ) ) );
  float sun = max( 0.0, dot( n, uSun ) );
  vec3 sky = uSkyLight * ( 0.72 + 0.28 * shadow );           // what stands overhead takes some of the sky's light too
  if ( uPad < 0.5 ) {
    vec3 k = concrete( p, px, far );
    float ring = inside( abs( r - uYard * 0.70 ) - 0.5, 0.2 + px );
    k = mix( k, k * 0.72, ring );
    c = mix( c, k, inside( yard, 0.4 + px ) );
  } else {
    vec3 k = concrete( p, px, far );
    vec2 t = vec2( ${APRON.trench[1].toFixed(1)}, ${APRON.trench[0].toFixed(1)} );
    float hole = box( p, t, 0.6 );
    float ends = exp( -pow( ( abs( p.x ) - t.x - 6.0 ) / 17.0, 2.0 ) ) * exp( -pow( p.y / 15.0, 2.0 ) );
    float soot = sat( ends + 0.5 * exp( -max( hole, 0.0 ) / 7.0 ) ) * ( 0.55 + 0.6 * near.r );
    k *= 1.0 - 0.55 * soot;
    k = mix( k, k * 1.28, inside( abs( hole - 1.1 ) - 0.75, 0.15 + px ) );              // the kerb
    float deck = uPad > 1.5 ? box( p, vec2( 23.0, 17.0 ), 1.5 ) : 1e3;                  // a rocket with no platform of its own stands on a mount
    k = mix( k, vec3( 0.30, 0.30, 0.305 ) * ( 0.85 + 0.3 * near.r ), inside( deck, 0.3 + px ) );
    c = mix( c, k, inside( yard, 0.4 + px ) );
    float open = inside( hole, 0.1 + px * 0.6 ) * ( 1.0 - inside( deck, 0.3 + px ) );
    if ( open > 0.0 ) {
      // Looked into: the line of sight is followed down to the trench's wall or floor, so it has its real depth from anywhere.
      vec3 o = vec3( clamp( p.x, -t.x, t.x ), 0.0, clamp( p.y, -t.y, t.y ) );
      float D = ${APRON.depthM.toFixed(1)};
      float down = D / max( -ray.y, 1e-3 );
      float sx = ( sign( ray.x ) * t.x - o.x ) / ( abs( ray.x ) < 1e-4 ? 1e-4 : ray.x );
      float sz = ( sign( ray.z ) * t.y - o.z ) / ( abs( ray.z ) < 1e-4 ? 1e-4 : ray.z );
      float s = min( down, min( sx, sz ) );
      vec3 h = o + ray * s;
      vec3 wn = s == down ? vec3( 0.0, 1.0, 0.0 ) : s == sx ? vec3( -sign( ray.x ), 0.0, 0.0 ) : vec3( 0.0, 0.0, -sign( ray.z ) );
      vec2 wuv = s == down ? h.xz : s == sx ? h.zy : h.xy;
      vec4 wt = texture2D( uNoise, wuv / 23.0 );
      vec3 wc = mix( vec3( 0.34, 0.30, 0.25 ), vec3( 0.15, 0.135, 0.12 ), sat( 0.25 + 0.8 * wt.r - 0.02 * abs( h.x ) ) );
      wc *= 1.0 - 0.25 * smoothstep( 0.42, 0.5, abs( fract( wuv.x / 5.0 ) - 0.5 ) );
      vec3 top = h + uSun * ( -h.y / max( uSun.y, 1e-3 ) );   // where the sunlight that reaches it came in
      float in2 = inside( box( top.xz, t, 0.3 ), 0.5 );
      if ( uPad > 1.5 ) in2 *= 1.0 - inside( box( top.xz, vec2( 23.0, 17.0 ), 1.5 ), 0.5 );
      float deep = sat( -h.y / D );
      vec3 tc = wc * ( uSunLight * max( 0.0, dot( wn, uSun ) ) * in2 * lit( vec3( top.x, 0.0, top.z ) ) + uSkyLight * mix( 0.8, 0.28, deep ) );
      c = mix( c * ( uSunLight * sun * shadow + sky ), tc, open );
      sun = -1.0;
    }
  }
  if ( sun >= 0.0 ) c *= uSunLight * sun * shadow + sky;

  // ---- the air between, and the map beyond
  float land = 1.0 - smoothstep( uEdge.x, uEdge.y, r * ( 0.78 + 0.2 * mid.r ) );
  float flatward = ray.x * uSun.x + ray.z * uSun.z;
  vec3 haze = mix( uHazeAway, uHazeSun, pow( sat( 0.5 + 0.5 * flatward / max( length( uSun.xz ) * length( ray.xz ), 1e-3 ) ), 3.0 ) );
  float thickAir = 1.0 - exp( -far / 21000.0 );
  thickAir = mix( thickAir, 1.0, smoothstep( 22000.0, 44000.0, far ) );
  // Low down, all that is seen is drawn here: past the drawn country one plain tone in the air, out to a true horizon (the globe's
  // own facets lie up to two kilometres under it). From higher up that tone is gone and the map itself is seen.
  vec3 tone = uFar * ( 0.86 + 0.28 * mid.r ) * ( uSunLight * max( 0.0, uSun.y ) + uSkyLight );
  float h1 = thickAir * uAir;
  float cover = max( land, uAir );
  float alpha = 1.0 - ( 1.0 - cover ) * ( 1.0 - h1 );
  vec3 col = ( mix( tone, c, land / max( cover, 1e-4 ) ) * cover * ( 1.0 - h1 ) + haze * h1 ) / max( alpha, 1e-4 );
  if ( alpha * uShare < 0.004 ) discard;
  gl_FragColor = vec4( col, alpha * uShare );
  #include <logdepthbuf_fragment>
  #ifdef USE_LOGARITHMIC_DEPTH_BUFFER
    gl_FragDepth += 1.2e-7;   // two metres behind itself at this range: a foot that stands on it is never cut by rounding
  #endif
  #include <colorspace_fragment>
}`;

const colour = (hex) => new THREE.Color(hex);

export function createSitePlace(scene, ctx) {
  let share = 0;
  let onGround = 0;
  let sky = null;
  let target = null;       // the model's outline from the Sun's side, one for the page
  let drawnFor = null;     // whose outline it holds
  let dim = null;          // the orbit shell turned down, and what it was
  const _q = new THREE.Quaternion(), _cam = new THREE.Vector3(), _sun = new THREE.Vector3(), _up = new THREE.Vector3();
  const _box = new THREE.Box3();
  const Y = new THREE.Vector3(0, 1, 0);

  function makeSky() {
    sky = new THREE.Mesh(skyGeometry(), new THREE.ShaderMaterial({
      name: 'site-sky', vertexShader: SKY_VERT, fragmentShader: SKY_FRAG,
      uniforms: { uSun: { value: new THREE.Vector3(0, 1, 0) }, uFill: { value: new THREE.Vector3() }, uExposure: { value: 1 }, uShare: { value: 0 } },
      side: THREE.DoubleSide, transparent: true, depthWrite: false, toneMapped: false,
    }));
    sky.name = 'site-sky';
    sky.frustumCulled = false;
    sky.renderOrder = 0.75;   // over the stars, the Milky Way and the comets' paths; under the ground, the marks and a craft's own line
    sky.visible = false;
    scene.add(sky);
  }

  /** The site's ground, made once for a model and its child (so it goes with it, models.js disposeModels). */
  function groundOf(site) {
    const was = site.obj.userData.siteGround;
    if (was) return was;
    const kind = KINDS[siteKind(site.record)];
    const where = site.record.fixed || site.record.meta;
    const seed = Math.abs(Math.sin((Number(where.latDeg) || 0) * 12.9898 + (Number(where.lonDeg) || 0) * 78.233));
    const u = {
      uNoise: { value: noiseTexture() }, uShadow: { value: null },
      uSun: { value: new THREE.Vector3(0, 1, 0) }, uCam: { value: new THREE.Vector3() },
      uSunLight: { value: new THREE.Vector3(1, 1, 1) }, uSkyLight: { value: new THREE.Vector3() },
      uHazeSun: { value: new THREE.Vector3() }, uHazeAway: { value: new THREE.Vector3() },
      uA: { value: colour(kind.a) }, uB: { value: colour(kind.b) }, uPale: { value: colour(kind.pale) }, uPlant: { value: colour(kind.plant) }, uRock: { value: colour(kind.rock) },
      uSx: { value: new THREE.Vector3(1, 0, 0) }, uSy: { value: new THREE.Vector3(0, 0, 1) }, uSc: { value: new THREE.Vector4(0, 0, 0, 1) },
      uFar: { value: colour(kind.far) }, uSeed: { value: new THREE.Vector2((seed * 7.31) % 1, (seed * 3.17) % 1) }, uBare: { value: kind.bare }, uEdge: { value: new THREE.Vector2(...kind.edge) }, uPlants: { value: kind.plants }, uShare: { value: 0 }, uAir: { value: 1 },
      uPad: { value: site.record.meta.siteKind === 'dish' ? 0 : site.platform ? 1 : 2 }, uYard: { value: site.spanM * 0.62 },
    };
    const mat = new THREE.ShaderMaterial({
      name: 'site-ground', vertexShader: GROUND_VERT, fragmentShader: GROUND_FRAG, uniforms: u, side: THREE.DoubleSide, toneMapped: false, transparent: true, depthWrite: true });
    mat.userData.perModel = true;
    const mesh = new THREE.Mesh(groundGeometry(kind, seed), mat);
    mesh.name = 'site-ground';
    mesh.userData.noReach = true;
    mesh.raycast = () => {};
    mesh.frustumCulled = false;
    mesh.renderOrder = 0.8;   // over the globe, its tiles (0.5 and up) and the day sky, with its own depth: the hills hide one another
    mesh.visible = false;
    mesh.scale.setScalar(site.spanUnits / site.spanM);
    mesh.position.y = site.footY || 0;   // the ground at the model's foot
    // The model's outline, for its shadow: a copy that shares its shapes, all in one flat material.
    const cast = new THREE.Scene();
    const flat = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, toneMapped: false });
    const copy = (site.shape || site.obj).clone(true);
    copy.position.set(0, 0, 0); copy.quaternion.identity(); copy.scale.setScalar(1); copy.visible = true;
    const drop = [];
    copy.traverse((n) => { if (n.userData.noReach || n.isLine || n.isPoints || n.isSprite) drop.push(n); else if (n.isMesh) n.material = flat; });
    for (const n of drop) if (n.parent) n.parent.remove(n);
    cast.add(copy);
    copy.updateMatrixWorld(true);
    _box.setFromObject(copy);
    const mid = _box.getCenter(new THREE.Vector3()), half = _box.getSize(new THREE.Vector3()).length() / 2 * 1.02;
    const eye = new THREE.OrthographicCamera(-half, half, half, -half, 0, half * 4);
    site.obj.add(mesh);
    const g = { mesh, u, cast, flat, eye, mid, half, at: null, perUnit: site.spanM / site.spanUnits, footY: site.footY || 0 };
    site.obj.userData.siteGround = g;
    return g;
  }

  const _clear = new THREE.Color();
  /** Draw the outline again when the Sun has moved a tenth of a degree over the site. */
  function castShadow(g, sun) {
    const r = ctx.renderer;
    if (!r || typeof r.setRenderTarget !== 'function') return;
    if (!target) {
      target = new THREE.WebGLRenderTarget(1024, 1024, { depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter });
      target.texture.name = 'site-shadow';
    }
    g.u.uShadow.value = target.texture;
    if (drawnFor === g && g.at.dot(sun) > 0.9999985) return;
    drawnFor = g;
    g.at = (g.at || new THREE.Vector3()).copy(sun);
    g.eye.up.set(0, 1, 0);
    if (Math.abs(sun.y) > 0.999) g.eye.up.set(1, 0, 0);
    g.eye.position.copy(g.mid).addScaledVector(sun, g.half * 2);
    g.eye.lookAt(g.mid);
    g.eye.updateMatrixWorld(true);
    const e = g.eye.matrixWorld.elements, k = g.perUnit;
    g.u.uSx.value.set(e[0], e[1], e[2]);
    g.u.uSy.value.set(e[4], e[5], e[6]);
    g.u.uSc.value.set(g.mid.x * k, (g.mid.y - g.footY) * k, g.mid.z * k, g.half * k);   // in the ground's own metres
    const back = r.getRenderTarget(), a = r.getClearAlpha(), auto = r.autoClear;
    r.getClearColor(_clear);
    r.setRenderTarget(target);
    r.setClearColor(0x000000, 0);
    r.autoClear = true;
    r.render(g.cast, g.eye);
    r.setRenderTarget(back);
    r.setClearColor(_clear, a);
    r.autoClear = auto;
  }

  function shellDown(k) {
    const earth = ctx.worlds && ctx.worlds.meshFor ? ctx.worlds.meshFor('earth') : null;
    const shell = earth && earth.userData ? earth.userData.atmosphere : null;
    const u = shell && shell.material && shell.material.uniforms ? shell.material.uniforms.uIntensity : null;
    if (!u) return;
    if (k > 0) {
      if (!dim) { if (!shell.userData.settled) return; dim = { u, was: u.value }; }
      dim.u.value = dim.was * (1 - k);
    } else if (dim) { dim.u.value = dim.was; dim = null; }
  }

  let last = null;
  function off() {
    if (share === 0) return;
    share = 0;
    onGround = 0;
    if (sky) sky.visible = false;
    if (last) { last.mesh.visible = false; last = null; }
    shellDown(0);
  }

  function frame(site) {
    if (!site || !site.obj.visible || !(site.spanM > 0) || !(site.spanUnits > 0) || !site.sun) { off(); return 0; }
    _q.copy(site.obj.quaternion).invert();
    _cam.copy(site.camera.position).sub(site.obj.position).applyQuaternion(_q).multiplyScalar(site.mPerUnit);
    if (site.footY) _cam.y -= site.footY * site.spanM / site.spanUnits;   // from the ground, not from the model's middle
    _sun.copy(site.sun).normalize().applyQuaternion(_q);
    // The height over the ground under the camera: over the site's level and the Earth's fall away from it.
    const heightKm = (Math.hypot(_cam.x, _cam.y + R_M, _cam.z) - R_M) / 1000;
    const alt = Math.asin(Math.max(-1, Math.min(1, _sun.y))) / DEG;
    const k = dayShare(alt) * lowShare(heightKm);
    if (!(k > 0)) { off(); return 0; }
    share = k;

    if (!sky) makeSky();
    const s = [_sun.x, _sun.y, _sun.z], fill = meanSky(_sun.y), su = sky.material.uniforms;
    _up.copy(Y).applyQuaternion(site.obj.quaternion);
    sky.visible = true;
    sky.position.copy(site.camera.position);
    sky.quaternion.copy(site.obj.quaternion);
    sky.scale.setScalar(1.2e6 / site.mPerUnit);   // past any ground the camera can see from here
    su.uSun.value.copy(_sun);
    su.uFill.value.set(fill[0], fill[1], fill[2]);
    su.uExposure.value = exposureFor(alt);
    su.uShare.value = k;
    shellDown(k);

    // The ground comes ahead of the sky at dawn: a hill half there would show the sky through it.
    const look = ctx.look ? ctx.look() : 'film';
    onGround = drawnUnder(look, UNDER_MEASURED.ground) ? smooth(-6, -3.5, alt) * groundShare(heightKm) : 0;
    const g = onGround > 0 ? groundOf(site) : null;
    if (last && last !== g) last.mesh.visible = false;
    last = g;
    if (!g) return k;
    if (site.noShadow) { g.u.uSc.value.set(1e9, 1e9, 1e9, 1); drawnFor = null; }   // it has left the pad: its outline is not on it
    else castShadow(g, _sun);
    const u = g.u, flat = Math.max(1e-3, Math.hypot(_sun.x, _sun.z)), day = aerialDaylight(Math.max(0, _sun.y));
    // The eye is open for the day as it is: a low Sun's ground is darker than noon's, by less than the light is.
    const open = 1 / (0.42 + 0.58 * Math.max(0, _sun.y));
    u.uSun.value.copy(_sun);
    u.uCam.value.copy(_cam);
    u.uSunLight.value.set(day[0] * 1.04, day[1], day[2] * 0.9).multiplyScalar(1.2 * open * smooth(-1, 4, alt));
    const zen = daySkyColour([0, 1, 0], s), wide = daySkyColour([-_sun.z / flat * 0.8, 0.6, _sun.x / flat * 0.8], s);
    // The whole sky's light on a flat ground, half of its blue given up to what the bright horizon sends in.
    const grey = (zen[1] + wide[1]);
    u.uSkyLight.value.set(0.5 * (zen[0] + wide[0] + grey), grey, 0.5 * (zen[2] + wide[2] + grey)).multiplyScalar(0.3 * open).addScalar(0.02 * open);
    const el = 0.02, hs = daySkyColour([_sun.x / flat, el, _sun.z / flat], s), ha = daySkyColour([-_sun.z / flat, el, _sun.x / flat], s);
    u.uHazeSun.value.set(hs[0], hs[1], hs[2]);
    u.uHazeAway.value.set(ha[0], ha[1], ha[2]);
    u.uAir.value = 1 - smooth(1.5, 5, heightKm);
    u.uShare.value = onGround;
    g.mesh.visible = true;
    return k;
  }

  return {
    frame,
    /** How far the day sky covers what is behind it, 0 to 1: the names of the stars step back by it (ui/labels.js). */
    share: () => share,
    /** How far the drawn ground is there, 0 to 1: the model's soft disc gives way to its real shadow by it (scene/heroes.js). */
    ground: () => onGround,
    dispose() {
      off();
      if (sky) { scene.remove(sky); sky.geometry.dispose(); sky.material.dispose(); sky = null; }
      if (target) { target.dispose(); target = null; }
    },
  };
}
