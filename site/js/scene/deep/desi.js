// scene/deep/desi.js -- DESI DR1's galaxies at the cosmic-web scale, with the survey's footprint and its credit (forge internal #21,
// was internal #826; spec 0075 task 23, DS-D05). A deep layer (scene/deep/heroes.js DEEP_LAYERS) on the Local Group's stage, the
// rung the map's far universe is drawn on. It fetches nothing until the camera is LOAD_MLY from the Sun (the COSMIC-WEB RUNG: the
// scale of the Great Wall and the survey wedges, design table DS-11 to DS-14), and is drawn from SHAPE.in on, out to the map's edge.
//   createLayer(THREE, env) -> { group, loading, frame(info), hide(), ready(), stats(), dispose() }
//     env  = { quality?(): {tier}, load?(name): Promise<ArrayBuffer|object>, line?: {show(on, words)}, base?: URL }   (load, line: tests)
//     info = { camera, renderer, stage, gain, visible, before }
// Pure, for tests/test_desi.mjs: parseTile, rowOf, distanceTable, mlyAt, pointsOf, maskOf, cellsOf, edgesOf, footprintPositions,
// fadeFor, tilesFor, lineWords.
//
// WHAT IS DRAWN, AND WHAT IS NOT (registry/visual-classes.yaml COSMIC_WEB says the same in its note).
//   - THE GALAXIES (one Points draw call): a seeded random 4.5 % of DESI DR1's two clustering catalogues with good redshifts,
//     scripts/build_deep_desi.py: 178 104 of the Bright Galaxy Survey (z 0.01 to 0.5) and 96 238 luminous red galaxies (z 0.4 to
//     1.1). Each at its MEASURED direction and at the COMOVING distance of its redshift in the map's one cosmology (data/cosmology.js,
//     Planck 2018), read here from the redshift, never baked, so the file and the map cannot disagree. A redshift carries a galaxy's
//     own motion too, so clusters are drawn a little stretched along our line of sight (the "fingers of God"); not corrected.
//     COLOUR SAYS WHICH SAMPLE, not the galaxy's colour: blue-white the bright galaxies, orange the luminous red ones. All points are one
//     size, and one brightness past 1.5 billion light-years (nearer, dimmer, down to a quarter, so the dense near survey does not
//     wash out: a display choice): this is where galaxies are, not how bright or big. The survey is flux-limited, so it thins with distance;
//     that thinning is the survey's selection, not the universe emptying.
//   - THE FOOTPRINT (one line draw call): the edge of the sky each sample covers, drawn at that sample's far end (the bright ones' at
//     z 0.5, the red ones' at z 1.1), from DESI's own catalogues on a 0.5 degree grid. About 12 130 square degrees, 29 % of the sky.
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
  in: [250, 1000],        // Mly: faded in over these
  px: 1.6,                // CSS px: every galaxy one small point
  light: 0.55,            // a point's light before the crowd and the exposure
  floor: 0.16,            // the crowd never takes a point below this share
  bright: [0.66, 0.8, 1.0],
  red: [1.0, 0.58, 0.3],
  edge: [0.6, 0.68, 0.78],
  edgeLight: 0.4,
  nearMly: 1500,          // Mly from the Sun inside which points are drawn dimmer (the dense near survey)
  nearFloor: 0.25,        // the dimmest share, at the Sun
  stepDeg: 2,             // a footprint edge along a parallel is cut into pieces this long, so it follows the sphere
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
/** The grid's bands: [{lo, n, start}] from the south, as scripts/build_deep_desi.py bands() makes them. Pure. */
export function cellsOf(deg) {
  const out = [];
  let start = 0;
  for (let b = 0; b < Math.round(180 / deg); b++) {
    const lo = -90 + b * deg;
    const n = Math.max(1, Math.round(360 * Math.cos((lo + deg / 2) * Math.PI / 180) / deg));
    out.push({ lo, n, start });
    start += n;
  }
  return out;
}
/** A base64 mask (one bit a cell, little-endian bit order) as a test: cell index -> in or not. Pure. */
export function maskOf(b64) {
  const s = typeof atob === 'function' ? atob(b64) : Buffer.from(b64, 'base64').toString('binary');
  const bytes = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) bytes[i] = s.charCodeAt(i);
  return (k) => ((bytes[k >> 3] >> (k & 7)) & 1) === 1;
}
/** The footprint's edge as segments [ra0, dec0, ra1, dec1] in degrees: between unlike neighbours in a band, and between bands. Pure. */
export function edgesOf(on, deg) {
  const B = cellsOf(deg);
  const cell = (b, x) => B[b].start + (Math.floor((((x % 360) + 360) % 360) / 360 * B[b].n) % B[b].n);
  const segs = [];
  for (const { lo, n, start } of B) {
    for (let c = 0; c < n; c++) if (on(start + c) !== on(start + ((c + 1) % n))) segs.push([(c + 1) * 360 / n, lo, (c + 1) * 360 / n, lo + deg]);
  }
  for (let b = 0; b < B.length - 1; b++) {
    const lat = B[b].lo + deg;
    const cuts = new Set();
    for (let i = 0; i <= B[b].n; i++) cuts.add(i * 360 / B[b].n);
    for (let i = 0; i <= B[b + 1].n; i++) cuts.add(i * 360 / B[b + 1].n);
    const xs = [...cuts].sort((p, q) => p - q);
    let run = null;
    for (let i = 0; i < xs.length - 1; i++) {
      const m = (xs[i] + xs[i + 1]) / 2;
      const edge = on(cell(b, m)) !== on(cell(b + 1, m));
      if (edge && run === null) run = xs[i];
      if (!edge && run !== null) { segs.push([run, lat, xs[i], lat]); run = null; }
    }
    if (run !== null) segs.push([run, lat, 360, lat]);
  }
  return segs;
}
/** The edge segments at `mly` from the Sun, as LineSegments positions (a parallel cut into SHAPE.stepDeg pieces). Pure. */
export function footprintPositions(segs, mly) {
  const out = [];
  for (const [ra0, d0, ra1, d1] of segs) {
    const pieces = d0 === d1 ? Math.max(1, Math.ceil(Math.abs(ra1 - ra0) / SHAPE.stepDeg)) : 1;
    for (let k = 0; k < pieces; k++) {
      const a = unitOf(ra0 + (ra1 - ra0) * k / pieces, d0 + (d1 - d0) * k / pieces);
      const b = unitOf(ra0 + (ra1 - ra0) * (k + 1) / pieces, d0 + (d1 - d0) * (k + 1) / pieces);
      out.push(a[0] * mly, a[1] * mly, a[2] * mly, b[0] * mly, b[1] * mly, b[2] * mly);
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
varying float vA;
varying float vRed;
void main() {
  vec4 mv = modelViewMatrix * vec4( position, 1.0 );
  gl_Position = projectionMatrix * mv;
  gl_PointSize = ${SHAPE.px.toFixed(2)} * uPixelRatio;
  // The survey is densest near us (flux-limited): points within NEAR_MLY of the Sun are drawn dimmer, down to a quarter, so the
  // near core does not add up to a white blob. A display choice, said in registry/visual-classes.yaml COSMIC_WEB.
  vA = uLight * mix( ${SHAPE.nearFloor.toFixed(2)}, 1.0, smoothstep( 0.0, ${SHAPE.nearMly.toFixed(1)}, length( position ) ) );
  vRed = aRed;
}
`;
const FRAG = /* glsl */ `
uniform vec3 uBright;
uniform vec3 uRed;
varying float vA;
varying float vRed;
void main() {
  float d = length( gl_PointCoord - vec2( 0.5 ) ) * 2.0;
  float f = 1.0 - smoothstep( 0.6, 1.0, d );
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
  const uniforms = { uPixelRatio: { value: 1 }, uLight: { value: SHAPE.light }, uBright: { value: new THREE.Vector3(...SHAPE.bright) }, uRed: { value: new THREE.Vector3(...SHAPE.red) } };
  const mat = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms, transparent: false, depthTest: false, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending });
  mat.name = 'deep-desi';
  const edgeMat = new THREE.LineBasicMaterial({ color: new THREE.Color(...SHAPE.edge), transparent: true, opacity: SHAPE.edgeLight, depthTest: false, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending });
  edgeMat.name = 'deep-desi-footprint';
  let points = null, edges = null, manifest = null, words = null, outerMly = 1;
  let line = env.line || null;
  const sunAt = new THREE.Vector3();
  const _m = new THREE.Matrix4();
  let loading = Promise.resolve();

  function start(tier) {
    state.started = true; state.loading = true;
    loading = Promise.resolve()
      .then(() => load(FILES.json))
      .then(async (man) => {
        manifest = man;
        state.fileBytes += JSON.stringify(man).length;
        const table = distanceTable(man.zMax);
        // The footprint first: no galaxy is ever drawn without it.
        const pos = [];
        for (const k of ['bgs', 'lrg']) {
          const s = man.footprint.bySample[k];
          const far = mlyAt(table, man.samples[k].z[1]);
          outerMly = Math.max(outerMly, far);
          pos.push(footprintPositions(edgesOf(maskOf(s.bits), man.footprint.deg), far));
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
        if (!state.started && mly >= SHAPE.loadMly) start(env.quality ? (env.quality().tier | 0) : 1);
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
      const crowd = clamp(Math.sqrt((Math.PI * rPx * rPx * 0.3) / Math.max(1, state.points * SHAPE.px * SHAPE.px)), SHAPE.floor, 1);
      const gain = Number.isFinite(info.gain) ? info.gain : 1;
      uniforms.uLight.value = SHAPE.light * crowd * state.fade * gain;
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
