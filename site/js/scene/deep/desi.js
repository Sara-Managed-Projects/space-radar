// scene/deep/desi.js -- DESI DR1's galaxies at the cosmic-web scale, with the survey's footprint and its credit (forge internal #21,
// was internal #826; spec 0075 task 23, DS-D05). A deep layer (scene/deep/heroes.js DEEP_LAYERS) on the Local Group's stage, the
// rung the map's far universe is drawn on. It fetches nothing until the camera is LOAD_MLY from the Sun (the COSMIC-WEB RUNG: the
// scale of the Great Wall and the survey wedges, design table DS-11 to DS-14), and is faded in over SHAPE.in (150 to 400 Mly), out to the map's edge.
//   createLayer(THREE, env) -> { group, loading, frame(info), hide(), ready(), stats(), dispose() }
//     env  = { quality?(): {tier}, load?(name): Promise<ArrayBuffer|object>, line?: {show(on, words)}, base?: URL }   (load, line: tests)
//     info = { camera, renderer, stage, gain, visible, before }
// Pure, for tests/test_desi.mjs: parseTile, rowOf, distanceTable, mlyAt, pointsOf, ringsOf, outlinePositions, fadeFor, tilesFor,
// lineWords.
//
// WHAT IS DRAWN, AND WHAT IS NOT (registry/visual-classes.yaml COSMIC_WEB says the same in its note).
//   - THE GALAXIES (one Points draw call): a seeded random 4.5 % of DESI DR1's two clustering catalogues with good redshifts,
//     scripts/build_deep_desi.py: 178 104 of the Bright Galaxy Survey (z 0.01 to 0.5) and 96 238 luminous red galaxies (z 0.4 to
//     1.1). Each at its MEASURED direction and at the COMOVING distance of its redshift in the map's one cosmology (data/cosmology.js,
//     Planck 2018), read here from the redshift, never baked, so the file and the map cannot disagree. A redshift carries a galaxy's
//     own motion too, so clusters are drawn a little stretched along our line of sight (the "fingers of God"); not corrected.
//     COLOUR SAYS WHICH SAMPLE, not the galaxy's colour: blue-white the bright galaxies, orange the luminous red ones. Each point is a
//     soft sprite ADDED to its neighbours, so where galaxies crowd (a filament, a wall) the light adds up and a void stays dark. A
//     point is larger and brighter the nearer it is to the CAMERA (a depth cue), and dimmer within 1.5 billion light-years of the
//     Sun (down to 30 %, so the dense near survey does not wash out): display choices. This is where galaxies are, not how
//     bright or big. The survey is flux-limited, so it thins with distance;
//     that thinning is the survey's selection, not the universe emptying.
//   - THE FOOTPRINT (one line draw call): each sample's OUTLINE, a thin faint line at that sample's far end (the bright ones' at
//     z 0.5, the red ones' at z 1.1): one smoothed ring per galactic cap and the large holes, traced by scripts/build_deep_desi.py
//     from DESI's own coverage (never the cells of its mask). DESI observed about 12 130 square degrees, 29 % of the sky, inside it.
//     OUTSIDE IT NOTHING WAS OBSERVED, and a gap is not an empty place: nothing here fills it or extrapolates it.
//   - THE CREDIT AND THE SELECTION (ui/surveyline.js, a line at the corner of the view): shown exactly while the points are drawn.
//     The footprint and the line are drawn whenever the points are, never the points alone (tests/test_desi.mjs).
//   - NOTHING SIMULATED: the simulated cosmic web (internal #828) is not drawn; when it is, it gets its own style and the legend line.
// NOTHING MOVES; under the Measured look it is the same (catalogue points).

import { comovingLy } from '../../data/cosmology.js';
import { eqToEcl } from '../nebulae.js';
import { COPY, t, fmt } from '../../copy/en.js';
import '../../copy/en.later.js';

export const UNDER_MEASURED = { galaxies: 'same', footprint: 'same' };
export const MAGIC = 'SRDS';
export const STRIDE = 6;
export const FILES = { json: 'desi.json' };
/** Tiles fetched by the device's tier (T0, T1, T2): each tile is a random quarter of the sample, so fewer is the same picture, sparser. */
export const TILES_BY_TIER = [2, 2, 4];
const LY_KM = 9460730472580.8;
const MLY_KM = LY_KM * 1e6;
const SUN_INERTIAL = 'sun-inertial';
export const SHAPE = {
  loadMly: 150,           // the camera's distance from the Sun past which the tiles are fetched (the cosmic-web rung)
  in: [150, 400],         // Mly: faded in over these, from the rung's edge (whole by 400, so the web is there at the rung's scale)
  size: 3.0,              // CSS px: a point's soft sprite at refMly from the CAMERA (chosen from two look sweeps on 2026-12-02)
  phoneSize: 0.8,         // T0 draws its points this much smaller: a phone's fill rate (two tiles, so the crowd raises their light)
  refMly: 1500,           // the camera distance at which a point is `size` across
  grow: [0.9, 1.4],       // a point's size against the camera's distance, sqrt(refMly / d), held in this range (a mild depth cue)
  minPx: 1.5,             // never drawn smaller: a smaller one keeps its share of light in a dimmer sprite
  light: 2.5,             // a point's peak light before the crowd and the exposure
  floor: 0.12,            // the crowd never takes a point below this share
  bright: [0.66, 0.8, 1.0],
  red: [1.0, 0.58, 0.3],
  edge: [0.55, 0.63, 0.75],
  edgeLight: 0.22,        // the outline: a thin, faint line
  nearMly: 1500,          // Mly from the Sun inside which points are drawn dimmer (the dense near survey)
  nearFloor: 0.3,         // the dimmest share, at the Sun
  farMly: 5000,           // past this camera distance from the Sun the whole survey is in view: its light falls as (farMly / d)^0.7
  farFloor: 0.3,          // ... to no less than this share (25 Gly: the near bright cone stays a cone, not a white wedge)
  stepDeg: 2,             // an outline side is cut into pieces this long, so it follows the sphere
};
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const smooth = (x, a, b) => { const k = clamp((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };

/** A tile's head and rows, checked. Pure. */
export function parseTile(buffer) {
  const dv = new DataView(buffer);
  const magic = String.fromCharCode(dv.getUint8(0), dv.getUint8(1), dv.getUint8(2), dv.getUint8(3));
  if (magic !== MAGIC) throw new Error(`desi: not a DESI tile (${magic})`);
  const version = dv.getUint32(4, true), count = dv.getUint32(8, true), stride = dv.getUint32(12, true);
  if (stride !== STRIDE || buffer.byteLength !== 16 + count * stride) throw new Error(`desi: ${buffer.byteLength} bytes for ${count} rows of ${stride}`);
  return { version, count, stride, view: dv };
}
/** One row: RA and Dec in degrees, z, and whether it is a luminous red galaxy. Pure. */
export function rowOf(tile, i, zMax) {
  const at = 16 + i * STRIDE, v = tile.view;
  const q = v.getUint16(at + 4, true);
  return { ra: v.getUint16(at, true) * 360 / 65536, dec: v.getInt16(at + 2, true) * 90 / 32767, z: (q & 0x7fff) * zMax / 32767, red: (q & 0x8000) !== 0 };
}
/** Comoving million light-years at every `step` of z from 0 to zMax: data/cosmology.js, once. Pure. */
export function distanceTable(zMax, step = 0.001) {
  const n = Math.ceil(zMax / step) + 1;
  const mly = new Float64Array(n);
  for (let i = 0; i < n; i++) mly[i] = comovingLy(i * step) / 1e6;
  return { step, mly };
}
/** The table read at z, linearly. Pure. */
export function mlyAt(table, z) {
  const x = z / table.step, i = Math.min(table.mly.length - 2, Math.max(0, Math.floor(x))), f = x - i;
  return table.mly[i] * (1 - f) + table.mly[i + 1] * f;
}
const unitOf = (raDeg, decDeg) => {
  const a = raDeg * Math.PI / 180, d = decDeg * Math.PI / 180;
  return eqToEcl([Math.cos(d) * Math.cos(a), Math.cos(d) * Math.sin(a), Math.sin(d)]);
};
/** A tile's points: Mly about the Sun on the sun-inertial (ecliptic J2000) axes, and 0 or 1 for the sample. Pure. */
export function pointsOf(tile, zMax, table) {
  const n = tile.count, pos = new Float32Array(n * 3), red = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    const r = rowOf(tile, i, zMax);
    const u = unitOf(r.ra, r.dec), d = mlyAt(table, r.z);
    pos[i * 3] = u[0] * d; pos[i * 3 + 1] = u[1] * d; pos[i * 3 + 2] = u[2] * d;
    red[i] = r.red ? 1 : 0;
  }
  return { count: n, pos, red };
}

// ------------------------------------------------------------------------------------------------- the footprint
/**
 * The manifest's outline as rings: [{sample, cap, hole, pts: [[ra, dec], ...]}] in degrees, each closed from its last point to
 * its first. scripts/build_deep_desi.py outline_of makes them from the masks (one outer ring per galactic cap and the large
 * holes; never a cell edge). Pure.
 */
export function ringsOf(outline) {
  const out = [];
  for (const sample of ['bgs', 'lrg']) {
    for (const r of (outline && outline.bySample && outline.bySample[sample]) || []) {
      const pts = [];
      for (let i = 0; i + 1 < r.radec.length; i += 2) pts.push([r.radec[i] / 100, r.radec[i + 1] / 100]);
      out.push({ sample, cap: r.cap, hole: !!r.hole, pts });
    }
  }
  return out;
}
/** Rings at `mly` from the Sun as LineSegments positions, each side cut into pieces of at most SHAPE.stepDeg on the sphere. Pure. */
export function outlinePositions(rings, mly) {
  const out = [];
  for (const { pts } of rings) {
    for (let i = 0; i < pts.length; i++) {
      const a = unitOf(pts[i][0], pts[i][1]);
      const b = unitOf(pts[(i + 1) % pts.length][0], pts[(i + 1) % pts.length][1]);
      const ang = Math.acos(clamp(a[0] * b[0] + a[1] * b[1] + a[2] * b[2], -1, 1)) * 180 / Math.PI;
      const pieces = Math.max(1, Math.ceil(ang / SHAPE.stepDeg));
      let p = a;
      for (let k = 1; k <= pieces; k++) {
        const f = k / pieces;
        const q = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
        const n = Math.hypot(q[0], q[1], q[2]) || 1;
        q[0] /= n; q[1] /= n; q[2] /= n;
        out.push(p[0] * mly, p[1] * mly, p[2] * mly, q[0] * mly, q[1] * mly, q[2] * mly);
        p = q;
      }
    }
  }
  return new Float32Array(out);
}

/** How much of the layer shows with the camera `mly` from the Sun. Pure. */
export function fadeFor(mly) { return smooth(mly, SHAPE.in[0], SHAPE.in[1]); }
/** How many tiles a tier fetches. Pure. */
export function tilesFor(tier, available) { return Math.min(available, TILES_BY_TIER[clamp(tier | 0, 0, TILES_BY_TIER.length - 1)]); }

/** The survey line's words from the manifest: the credit and licence, what is drawn, the sky covered and that the rest is unobserved. Pure. */
export function lineWords(manifest, drawn) {
  const W = COPY.deepCosmos;
  const f = manifest.footprint;
  const share = Math.round(f.skyShare * 100);
  const sq = fmt.int(Math.round(f.squareDegrees / 50) * 50);
  const one = Math.round(1 / ((manifest.samples.bgs.share + manifest.samples.lrg.share) / 2));
  const lines = [
    t(W.desiTitle, { k: fmt.int(one) }),
    t(W.desiSky, { p: share }),
    W.desiKey,
  ];
  const say = t(W.desiSay, { n: fmt.int(drawn), k: fmt.int(one), sq, p: share });
  return { lines, say };
}

const VERT = /* glsl */ `
attribute float aRed;
uniform float uPixelRatio;
uniform float uLight;
uniform float uSize;
uniform float uRef;
uniform vec2 uGrow;
uniform float uMinPx;
uniform vec3 uCam;
uniform vec2 uNear;
varying float vA;
varying float vRed;
void main() {
  vec4 mv = modelViewMatrix * vec4( position, 1.0 );
  gl_Position = projectionMatrix * mv;
  // A depth cue, not a galaxy's size: nearer the CAMERA a point is larger, and its light grows with its area, so the
  // filaments in front read over the ones behind. A point held at uMinPx keeps its own share of light, dimmer.
  float px = uSize * clamp( sqrt( uRef / max( length( position - uCam ), 1.0 ) ), uGrow.x, uGrow.y );
  float drawn = max( px, uMinPx );
  gl_PointSize = drawn * uPixelRatio;
  // The survey is densest near us (flux-limited): points within NEAR_MLY of the Sun are drawn dimmer, down to 30 %, so the
  // near core does not add up to a white blob (uNear: SHAPE.nearFloor, SHAPE.nearMly). A display choice, said in registry/visual-classes.yaml COSMIC_WEB.
  float near = mix( uNear.x, 1.0, smoothstep( 0.0, uNear.y, length( position ) ) );
  vA = uLight * near * ( px * px ) / ( drawn * drawn );
  vRed = aRed;
}
`;
const FRAG = /* glsl */ `
uniform vec3 uBright;
uniform vec3 uRed;
varying float vA;
varying float vRed;
void main() {
  // A soft sprite, added: where galaxies crowd (a filament, a wall) the light adds up; where they are few (a void) it stays dark.
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot( q, q );
  if ( r2 >= 1.0 ) discard;
  float f = exp( -3.5 * r2 ) * ( 1.0 - r2 );
  gl_FragColor = vec4( mix( uBright, uRed, vRed ) * f * vA, 1.0 );
}
`;
export const SHADERS = { vertex: VERT, fragment: FRAG };

async function fetchFile(base, name) {
  const r = await fetch(String(new URL(`data/deep/${name}`, base)));
  if (!r.ok) throw new Error(`desi: HTTP ${r.status} for ${name}`);
  return /\.json$/.test(name) ? r.json() : r.arrayBuffer();
}

export function createLayer(THREE, env = {}) {
  const group = new THREE.Group();
  group.name = 'deep-desi';
  group.renderOrder = -1;
  group.matrixAutoUpdate = false;
  group.visible = false;
  const base = env.base || (typeof import.meta !== 'undefined' ? new URL('../../../', import.meta.url) : null);
  const load = env.load || ((name) => fetchFile(base, name));
  const state = { started: false, loaded: false, failed: null, loading: false, calls: 0, on: false, fade: 0, placedFor: null, points: 0, tiles: 0, want: 0, bytes: 0, fileBytes: 0, footprint: false, line: false, sunAt: null };
  const uniforms = {
    uPixelRatio: { value: 1 }, uLight: { value: SHAPE.light }, uSize: { value: SHAPE.size }, uRef: { value: SHAPE.refMly },
    uGrow: { value: new THREE.Vector2(...SHAPE.grow) }, uMinPx: { value: SHAPE.minPx }, uCam: { value: new THREE.Vector3() }, uNear: { value: new THREE.Vector2(SHAPE.nearFloor, SHAPE.nearMly) },
    uBright: { value: new THREE.Vector3(...SHAPE.bright) }, uRed: { value: new THREE.Vector3(...SHAPE.red) },
  };
  const mat = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms, transparent: false, depthTest: false, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending });
  mat.name = 'deep-desi';
  const edgeMat = new THREE.LineBasicMaterial({ color: new THREE.Color(...SHAPE.edge), transparent: true, opacity: SHAPE.edgeLight, depthTest: false, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending });
  edgeMat.name = 'deep-desi-footprint';
  let points = null, edges = null, manifest = null, words = null, outerMly = 1, tierNow = 1;
  let line = env.line || null;
  const sunAt = new THREE.Vector3();
  const _m = new THREE.Matrix4();
  const _inv = new THREE.Matrix4();
  let loading = Promise.resolve();

  function start(tier) {
    state.started = true; state.loading = true;
    loading = Promise.resolve()
      .then(() => load(FILES.json))
      .then(async (man) => {
        manifest = man;
        state.fileBytes += JSON.stringify(man).length;
        const table = distanceTable(man.zMax);
        // The footprint first: no galaxy is ever drawn without it. Each sample's outline at its far end.
        const pos = [];
        const rings = ringsOf(man.footprint.outline);
        for (const k of ['bgs', 'lrg']) {
          const far = mlyAt(table, man.samples[k].z[1]);
          outerMly = Math.max(outerMly, far);
          pos.push(outlinePositions(rings.filter((r) => r.sample === k), far));
        }
        const all = new Float32Array(pos.reduce((a, p) => a + p.length, 0));
        let at = 0;
        for (const p of pos) { all.set(p, at); at += p.length; }
        const eg = new THREE.BufferGeometry();
        eg.setAttribute('position', new THREE.BufferAttribute(all, 3));
        edges = new THREE.LineSegments(eg, edgeMat);
        edges.name = 'deep-desi-footprint';
        edges.frustumCulled = false;
        edges.renderOrder = -1;
        group.add(edges);
        // The galaxies, tile by tile into one buffer: one draw call however many have arrived.
        state.want = tilesFor(tier, man.tiles.length);
        const cap = man.tiles.slice(0, state.want).reduce((a, tl) => a + tl.count, 0);
        const gp = new THREE.BufferAttribute(new Float32Array(cap * 3), 3);
        const gr = new THREE.BufferAttribute(new Float32Array(cap), 1);
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', gp);
        geo.setAttribute('aRed', gr);
        geo.setDrawRange(0, 0);
        points = new THREE.Points(geo, mat);
        points.name = 'deep-desi-galaxies';
        points.frustumCulled = false;
        points.renderOrder = -1;
        group.add(points);
        state.bytes = gp.array.byteLength + gr.array.byteLength + all.byteLength;
        words = lineWords(man, 0);
        for (let i = 0; i < state.want; i++) {
          const buffer = await load(man.tiles[i].file);
          const tile = parseTile(buffer);
          const p = pointsOf(tile, man.zMax, table);
          gp.array.set(p.pos, state.points * 3);
          for (let j = 0; j < p.count; j++) gr.array[state.points + j] = p.red[j];
          state.points += p.count;
          state.tiles += 1;
          state.fileBytes += buffer.byteLength;
          gp.needsUpdate = true; gr.needsUpdate = true;
          geo.setDrawRange(0, state.points);
          words = lineWords(man, state.points);
        }
        state.loaded = true;
      })
      .catch((e) => { state.failed = String(e && e.message || e); console.warn('deep: DESI DR1 did not load', e); })
      .finally(() => { state.loading = false; });
    return loading;
  }

  /** The group's matrix: Mly on the sun-inertial axes about the Sun, into the stage's units. */
  function place(stage) {
    const key = `${stage.worldId}:${stage.unitKm}`;
    if (state.placedFor === key) return true;
    const A = stage.affineFrom ? stage.affineFrom(SUN_INERTIAL, stage.tMs) : null;
    if (!A) return false;
    const k = MLY_KM;
    _m.set(
      A.x[0] * k, A.y[0] * k, A.z[0] * k, A.o[0],
      A.x[1] * k, A.y[1] * k, A.z[1] * k, A.o[1],
      A.x[2] * k, A.y[2] * k, A.z[2] * k, A.o[2],
      0, 0, 0, 1,
    );
    const sun = stage.toScene({ x: 0, y: 0, z: 0 }, SUN_INERTIAL, stage.tMs);
    if (sun) { _m.setPosition(sun); sunAt.set(sun.x, sun.y, sun.z); }
    group.matrix.copy(_m);
    group.matrixWorldNeedsUpdate = true;
    state.placedFor = key;
    return true;
  }

  function showLine(on) {
    if (on && !line && typeof document !== 'undefined') {
      line = { show() {} }; // until the module is here
      import('../../ui/surveyline.js').then((m) => { line = m.createSurveyLine(); if (state.line) line.show(true, words); }).catch((e) => console.warn('deep: the survey line did not load', e));
    }
    if (line && (on !== state.line || (on && words && line.words !== words))) { line.show(on, words); line.words = words; }
    state.line = on;
  }

  return {
    group,
    get loading() { return loading; },
    frame(info = {}) {
      state.calls = 0;
      let on = !!(info.camera && info.visible !== false && !info.before && info.stage && place(info.stage));
      let mly = 0;
      if (on) {
        mly = info.camera.position.distanceTo(sunAt) * info.stage.unitKm / MLY_KM;
        if (!state.started && mly >= SHAPE.loadMly) { tierNow = env.quality ? (env.quality().tier | 0) : 1; start(tierNow); }
        state.fade = fadeFor(mly);
        on = state.fade > 0.005 && !!edges && state.points > 0;
      }
      state.on = on;
      group.visible = on;
      state.footprint = on && !!edges;
      showLine(on);
      if (!on) return;
      const r = info.renderer;
      uniforms.uPixelRatio.value = r && r.getPixelRatio ? r.getPixelRatio() : 1;
      // A crowd of points seen from afar must not add up to a white blob: the survey's disc on the screen against its points.
      const fov = (info.camera.fov || 45) * Math.PI / 180;
      const viewH = r && r.domElement ? (r.domElement.clientHeight || r.domElement.height || 900) : 900;
      const rPx = mly > outerMly ? Math.asin(outerMly / mly) / (fov / 2) * (viewH / 2) : viewH;
      const size = SHAPE.size * (tierNow === 0 ? SHAPE.phoneSize : 1);
      const crowd = clamp(Math.sqrt((Math.PI * rPx * rPx * 0.3) / Math.max(1, state.points * size * size)), SHAPE.floor, 1);
      const gain = Number.isFinite(info.gain) ? info.gain : 1;
      // SHAPE is read every frame (a look probe may set it to compare looks on one page).
      const far = mly > SHAPE.farMly ? Math.max(SHAPE.farFloor, Math.pow(SHAPE.farMly / mly, 0.7)) : 1;
      uniforms.uLight.value = SHAPE.light * crowd * far * state.fade * gain;
      uniforms.uSize.value = size; uniforms.uRef.value = SHAPE.refMly; uniforms.uMinPx.value = SHAPE.minPx;
      uniforms.uGrow.value.set(SHAPE.grow[0], SHAPE.grow[1]);
      uniforms.uNear.value.set(SHAPE.nearFloor, SHAPE.nearMly);
      uniforms.uCam.value.copy(info.camera.position).applyMatrix4(_inv.copy(group.matrix).invert());
      edgeMat.opacity = SHAPE.edgeLight * state.fade;
      state.calls = 2;
    },
    /** Off the rungs the coordinator frames no layer: the points go with its group, and this takes the line down with them. */
    hide() { group.visible = false; state.on = false; state.footprint = false; state.calls = 0; showLine(false); },
    ready: () => !state.loading,
    stats: () => ({ id: 'desi', loaded: state.loaded, started: state.started, failed: state.failed, on: state.on, fade: Math.round(state.fade * 100) / 100, calls: state.calls, points: state.points, tiles: state.tiles, want: state.want, footprint: state.footprint, line: state.line, bytes: state.bytes, fileBytes: state.fileBytes }),
    dispose() {
      showLine(false);
      if (line && line.dispose) line.dispose();
      for (const o of [points, edges]) if (o) { o.geometry.dispose(); group.remove(o); }
      mat.dispose(); edgeMat.dispose();
      if (group.parent) group.parent.remove(group);
    },
  };
}
