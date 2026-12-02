// scene/deep/desi.js -- DESI DR1's galaxies at the cosmic-web scale, with the survey's footprint and its credit (forge internal #21,
// was internal #826; spec 0075 task 23, DS-D05). A deep layer (scene/deep/heroes.js DEEP_LAYERS) on the Local Group's stage, the
// rung the map's far universe is drawn on. It fetches nothing until the camera is LOAD_MLY from the Sun (the COSMIC-WEB RUNG: the
// scale of the Great Wall and the survey wedges, design table DS-11 to DS-14), and is faded in over SHAPE.in (150 to 400 Mly), out to the map's edge.
//   createLayer(THREE, env) -> { group, points, loading, frame(info), hide(), ready(), stats(), dispose() }
//     env  = { quality?(): {tier}, load?(name): Promise<ArrayBuffer|object>, line?: {show(on, words)}, base?: URL }   (load, line: tests)
//     info = { camera, renderer, stage, gain, visible, before }
// Pure, for tests/test_desi.mjs: parseTile, rowOf, distanceTable, mlyAt, pointsOf, ringsOf, outlinePositions, fadeFor, tilesFor,
// wantTile, fogMlyFor, fogAt, tone, arrivalPose, lineWords.
//
// WHAT IS DRAWN, AND WHAT IS NOT (registry/visual-classes.yaml COSMIC_WEB says the same in its note).
//   - THE GALAXIES (one Points draw call): a seeded random sample of
//     DESI DR1's two clustering catalogues with good redshifts, DENSER NEAR US, in four levels of detail (scripts/build_deep_desi.py
//     LEVELS; round 4 of the look): up to 43 % of the bright galaxies within 1.4 billion light-years, about 3 % past 4, 2.6 % of the
//     luminous red ones. Level 0 is the coarse survey every device draws; the near levels are fetched while the camera is near them
//     (wantTile) and as the device's tier allows (tilesFor). Each galaxy at its MEASURED direction and at the COMOVING distance of
//     its redshift in the map's one cosmology (data/cosmology.js, Planck 2018), read here from the redshift, never baked, so the file
//     and the map cannot disagree. A redshift carries a galaxy's own motion too, so clusters are drawn a little stretched along our
//     line of sight (the "fingers of God"); not corrected.
//     COLOUR SAYS WHICH SAMPLE, not the galaxy's colour: blue-white the bright galaxies, orange the luminous red ones. Each point is a
//     soft sprite with a faint skirt (SHAPE.halo) laid over its neighbours, so where galaxies crowd (a filament, a wall) the light
//     builds up and glows, and a void stays dark. A point is larger
//     and brighter the nearer it is to the CAMERA, and its light falls with its distance from the camera (the fog, SHAPE.fog*), so the
//     near side of the survey reads in front of the far one; dimmer within 1.5 billion light-years of the Sun (down to 30 %). And THE
//     CAP: each point is laid "over" the ones under it, so a pile of them tends to SHAPE.cap of its colour and never passes it: the
//     dense survey near the Sun never adds up to white, at any distance.
//     Display choices, all of them: this is where galaxies are, not how bright or big. The survey is flux-limited, so it thins with
//     distance; that thinning is the survey's selection (and, here, the levels'), not the universe emptying.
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
const LY_KM = 9460730472580.8;
const MLY_KM = LY_KM * 1e6;
const SUN_INERTIAL = 'sun-inertial';
export const SHAPE = {
  loadMly: 150,           // the camera's distance from the Sun past which the tiles are fetched (the cosmic-web rung)
  in: [150, 400],         // Mly: faded in over these, from the rung's edge (whole by 400, so the web is there at the rung's scale)
  reach: 6,               // a near-detail level (manifest tile nearZ) is fetched while the camera is within this many times its distance of the Sun
  size: 3.0,              // CSS px: a point's soft sprite at refMly from the CAMERA
  phoneSize: 0.8,         // T0 draws its points this much smaller: a phone's fill rate
  refMly: 1500,           // the camera distance at which a point is `size` across
  grow: [0.9, 1.4],       // a point's size against the camera's distance, sqrt(refMly / d), held in this range (a mild depth cue)
  minPx: 1.5,             // never drawn smaller: a smaller one keeps its share of light in a dimmer sprite
  light: 3.0,             // a point's peak light before the crowd and the exposure (round 4: 3.0, from the round 3 sweeps' 2.5 and the round 4 sweep)
  floor: 0.12,            // the crowd never takes a point below this share
  bright: [0.66, 0.8, 1.0],
  red: [1.0, 0.58, 0.3],
  edge: [0.55, 0.63, 0.75],
  edgeLight: 0.22,        // the outline: a thin, faint line
  nearMly: 1500,          // Mly from the Sun inside which points are drawn dimmer (the dense near survey)
  nearFloor: 0.3,         // the dimmest share, at the Sun
  farMly: 5000,           // past this camera distance from the Sun the whole survey is in view: its light falls as (farMly / d)^0.7
  farFloor: 0.3,          // ... to no less than this share
  // ROUND 4. THE DEPTH CUE (fog): a point's light falls with its distance from the CAMERA, exp(-(d / fogMly)^fogPow), to no less
  // than fogFloor, where fogMly is fogK times the camera's distance from the Sun (never under fogMinMly): the near side of the
  // survey reads in front of the far one, at every scale. A display choice, said in registry/visual-classes.yaml COSMIC_WEB.
  fogK: 1.1,
  fogMinMly: 1500,
  fogPow: 2,
  fogFloor: 0.12,
  // THE CAP. Each point is laid "over" what is under it (premultiplied: its colour times cap times its opacity, and what was there
  // times one less its opacity), not added: n points of opacity a on one pixel give cap * (1 - (1 - a)^n) of their colour, a
  // light that grows with the crowd as an added one does and never passes cap of the colour. So however many points pile up (the
  // dense survey near the Sun seen from afar) the survey's own light stays under `cap` of white in its brightest channel. Inside
  // the one Points draw: no pass, no render target (tests/test_contract.mjs CINEMA).
  cap: 0.8,
  // THE HALO: each sprite is `halo[0]` times wider than its core, with a faint skirt of `halo[1]` of the core's light; where points
  // crowd (a wall, a filament) the skirts add into a glow, where they are few it stays a faint haze. A phone's fill rate gets haloT0.
  halo: [3, 0.12],         // round 4's sweep: at 1 Gly the skirts add into clumps and walls where [1, 0] and [2.2, 0.06] were a sprinkle
  haloT0: [1.4, 0.06],
  stepDeg: 2,             // an outline side is cut into pieces this long, so it follows the sphere
};
/**
 * THE ARRIVAL (round 4): the first view of the survey, from OUTSIDE its northern wedge, where its fan and its walls read (the Stars
 * tab's far place "The cosmic web", ui/webrung.js). The camera stands square to the plane the northern cap's bright fan opens in
 * (the cap's middle direction and its east-west line). The fan (`openDeg` either side of the cap's middle, `radiusMly` long, and
 * `back` of that behind the Sun) is framed inside the part of the screen the chrome leaves clear (`safe`, shares of the width and
 * height: round 4b, so the panel, the timeline bar and the survey line's box never cover it), as much of it as `fill` of that part,
 * never nearer than minMly nor farther than maxMly. A wide clear part has the fan opening upwards from the Sun; a tall one (a phone)
 * has it on its side, shorter (radiusTallMly), so it is not a speck.
 * THE SOUTHERN WEDGE (issue #731). The survey's second, smaller wedge (the southern galactic cap, `south`: every eighth corner of
 * the bright galaxies' outer ring there, tests/test_desi.mjs holds them to the manifest's) opens from the Sun on the far side of
 * the north's axis, so it falls DOWN the screen from the Sun, and at 1600 x 900 its near part ran under the timeline bar. Its
 * apex is the Sun, which the fan's framing keeps on screen, so no aim or offset of a square view puts the wedge wholly off
 * screen; and seen square it always crosses the screen's foot. So the camera stays square to the north's fan, the same distance
 * back, and only turns the view round its line of sight: the fan opens DOWN from the Sun when the wedge would cross the chrome
 * at the foot (`foot`), and the wedge goes up and off the top, its outline off screen. Never tilted off the fan's axis (round
 * 731's 35 degree tilt blew the fan into a cloud). A phone's fan is on its side, and its wedge goes off the side, clear of the foot.
 */
export const ARRIVAL = {
  ra: 185, dec: 32,       // the northern cap's middle (degrees)
  openDeg: 80,            // the fan opens this far either side of it (the bright galaxies' cap, about 160 degrees of right ascension)
  radiusMly: 2500,        // a wide screen frames the fan this far out: the bright galaxies' dense part, to about z 0.19
  radiusTallMly: 1600,    // a tall one this far (a phone's clear part is about 370 x 360 px between its survey line and its sheet)
  back: 0.05,             // and this share of it behind the Sun
  fill: 0.95,             // of the clear part the fan takes
  minMly: 3000,
  maxMly: 10000,
  // The clear part by default (shares of the width and height), when the caller does not measure the page: a desktop's panel on the
  // left, the rail on the right, the survey line at the top, the timeline bar at the foot; a phone's top chips and survey line, and its
  // timeline and sheet at the foot. ui/webrung.js measures the live page instead.
  safeWide: { left: 0.25, right: 0.05, top: 0.12, bottom: 0.16 },
  safeTall: { left: 0.03, right: 0.03, top: 0.27, bottom: 0.27 },
  // The southern wedge (RA, Dec in degrees): every eighth corner of the bright galaxies' outer ring in the southern cap, to half a
  // degree (scripts/build_deep_desi.py outline_of), and the distances it is checked at, Mly: from the survey's fade to well past
  // where it leaves the screen.
  south: [[63, -19.5], [70, -11], [71.5, 1], [57.5, -1], [37.5, 9], [39, 25.5], [28.5, 33], [5, 32], [336, 32], [317, 16], [307, -5], [316.5, -12.5], [327, -14], [338.5, -9.5], [347, -11], [0, -9.5], [11.5, -3.5], [19.5, -12.5], [24, -17.5], [23.5, -7.5], [28.5, -11.5], [33, -10.5], [43, -12], [52, -18]],
  southMly: [150, 12000],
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

// ------------------------------------------------------------------------------------------------- the levels of detail
/** The tiles a tier may fetch at all (the manifest's `tier` on each: 0 every device, 1 a laptop and up, 2 a desktop). Pure. */
export function tilesFor(tier, tiles) { const t = clamp(tier | 0, 0, 2); return (tiles || []).filter((tl) => (tl.tier | 0) <= t); }
/**
 * Whether a tile is wanted with the camera `camMly` from the Sun: a level of near detail (nearZ) only while the camera is within
 * SHAPE.reach times that detail's distance from the Sun; the others always (the coarse survey). Pure.
 */
export function wantTile(tile, camMly, table) {
  if (!tile.nearZ) return true;
  return camMly <= SHAPE.reach * mlyAt(table, tile.nearZ);
}
/** The fog's scale, Mly, with the camera `camMly` from the Sun. Pure. */
export function fogMlyFor(camMly) { return Math.max(SHAPE.fogMinMly, SHAPE.fogK * camMly); }
/** The fog's share of a point's light `dMly` from the camera. Pure (the vertex shader's own formula). */
export function fogAt(dMly, fogMly) { const x = dMly / fogMly; return SHAPE.fogFloor + (1 - SHAPE.fogFloor) * Math.exp(-Math.pow(x, SHAPE.fogPow)); }
/** The light of the brightest channel after `n` points of opacity `a` on one pixel (the "over" blend below). Pure. At most `cap`. */
export function overCap(n, a, cap = SHAPE.cap) { const k = clamp(a, 0, 1); return cap * (1 - Math.pow(1 - k, Math.max(0, n))); }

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

/** The survey line's words from the manifest: the credit and licence, what is drawn, the sky covered and that the rest is unobserved. Pure. */
export function lineWords(manifest, drawn) {
  const W = COPY.deepCosmos;
  const f = manifest.footprint;
  const share = Math.round(f.skyShare * 100);
  const sq = fmt.int(Math.round(f.squareDegrees / 50) * 50);
  // 1 in k of the two catalogues: of what is drawn now (round 4: the levels of detail make the sample denser near us, so this is
  // the whole survey's share, as many as are drawn against as many as DESI's two catalogues hold).
  const all = manifest.samples.bgs.inCatalogue + manifest.samples.lrg.inCatalogue;
  const one = Math.max(1, Math.round(all / Math.max(1, drawn || manifest.count)));
  const lines = [
    t(W.desiTitle, { k: fmt.int(one) }),
    t(W.desiSky, { p: share }),
    W.desiKey,
  ];
  const say = t(W.desiSay, { n: fmt.int(drawn), k: fmt.int(one), sq, p: share });
  return { lines, say };
}

/**
 * The arrival's pose (ARRIVAL above) for a screen `aspect` wide to tall, a vertical field of view `fovDeg`, and the clear part of the
 * screen `safe` ({left, right, top, bottom}, shares; ARRIVAL.safeWide or safeTall by default): on the sun-inertial (ecliptic) axes,
 * `target` the look-at point in Mly from the Sun, `side` the unit vector from it to the camera, `up` the camera's up, and
 * `distanceMly` how far back it stands; `box` is where the fan falls on the screen, in NDC (x right, y up), `project(p)` puts any
 * point (Mly about the Sun) there, in perspective, `turned` whether the fan opens down, and `foot` whether the southern wedge still
 * shows under the clear part's foot. Pure.
 */
export function arrivalPose(aspect = 16 / 9, fovDeg = 45, safe = null) {
  const A = ARRIVAL;
  const a = unitOf(A.ra, A.dec);
  const r = A.ra * Math.PI / 180;
  const w = eqToEcl([-Math.sin(r), Math.cos(r), 0]); // the cap's east-west line at its middle
  const cross = (p, q) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]];
  const dot = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2];
  const norm = (p) => { const l = Math.hypot(p[0], p[1], p[2]) || 1; return [p[0] / l, p[1] / l, p[2] / l]; };
  const side = norm(cross(a, w));
  const asp = aspect > 0 ? aspect : 16 / 9;
  const tv = Math.tan((fovDeg * Math.PI) / 360);
  const th = tv * asp;
  const S0 = safe || (asp >= 1 ? A.safeWide : A.safeTall);
  // The clear part in NDC.
  const x0 = -1 + 2 * S0.left, x1 = 1 - 2 * S0.right, y0 = -1 + 2 * S0.bottom, y1 = 1 - 2 * S0.top;
  const open = (A.openDeg * Math.PI) / 180;
  // Both ways round (the fan's axis up, or on its side, shorter), and either way up (`sg`: -1 turns the view half round its line
  // of sight). The fan's outline: the Sun, a little behind it, and its rim, in the screen's own axes (u right, v up).
  const frame = (tall, sg) => {
    const R = tall ? A.radiusTallMly : A.radiusMly;
    const up = (tall ? w : a).map((v) => v * sg);
    const right = norm(cross([-side[0], -side[1], -side[2]], up));
    const pts = [[0, 0, 0], a.map((v) => -v * A.back * R)];
    for (let k = 0; k <= 16; k++) { const t = -open + (2 * open * k) / 16; pts.push([0, 1, 2].map((i) => R * (a[i] * Math.cos(t) + w[i] * Math.sin(t)))); }
    const us = pts.map((p) => dot(p, right)), vs = pts.map((p) => dot(p, up));
    const u0 = Math.min(...us), u1 = Math.max(...us), v0 = Math.min(...vs), v1 = Math.max(...vs);
    // Far enough back that the fan fits the clear part (the fan is in one plane square to the line of sight, all at that depth).
    const need = Math.max((u1 - u0) / (th * (x1 - x0)), (v1 - v0) / (tv * (y1 - y0))) / A.fill;
    const distanceMly = clamp(need, A.minMly, A.maxMly);
    // And the look-at point moved so the fan's middle falls on the clear part's middle.
    const cu = (u0 + u1) / 2 - ((x0 + x1) / 2) * distanceMly * th;
    const cv = (v0 + v1) / 2 - ((y0 + y1) / 2) * distanceMly * tv;
    const ndc = (u, v) => [(u - cu) / (distanceMly * th), (v - cv) / (distanceMly * tv)];
    const project = (p) => {
      const dep = distanceMly - dot(p, side);
      return dep > 0 ? [(dot(p, right) - cu) / (dep * th), (dot(p, up) - cv) / (dep * tv)] : null;
    };
    // Whether the southern wedge shows in the chrome at the screen's foot (on screen and under the clear part).
    let foot = false;
    for (let r = A.southMly[0]; r <= A.southMly[1] && !foot; r *= 1.15) {
      for (const [ra, dec] of A.south) {
        const q = project(unitOf(ra, dec).map((v) => v * r));
        if (q && q[1] < y0 && q[1] >= -1 && q[0] >= -1 && q[0] <= 1) { foot = true; break; }
      }
    }
    return { tall, up, right, need, distanceMly, cu, cv, lo: ndc(u0, v0), hi: ndc(u1, v1), project, foot };
  };
  // The fan's axis up (the longer fan) when it fits within maxMly; else whichever stands nearer. A fan with its axis up is turned
  // to open downwards when that keeps the southern wedge out of the foot's chrome (round 4b's look otherwise). A fan on its side
  // (a phone) keeps round 4b's way: its wedge runs off the side of the screen.
  const pick = (sg) => { const wd = frame(false, sg), os = frame(true, sg); return wd.need <= A.maxMly ? wd : (os.need < wd.need ? os : wd); };
  const first = pick(1);
  const turned = first.tall || !first.foot ? null : pick(-1);
  const f = turned && !turned.tall && !turned.foot ? turned : first;
  const { tall, up, right, distanceMly, cu, cv, lo, hi, project, foot } = f;
  const target = [0, 1, 2].map((i) => right[i] * cu + up[i] * cv);
  return { target, side, up, right, distanceMly, tall, turned: f === turned, foot, project, box: { x0: lo[0], x1: hi[0], y0: lo[1], y1: hi[1] }, safe: { x0, x1, y0, y1 } };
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
uniform vec3 uFog;
uniform vec2 uHalo;
varying float vA;
varying float vRed;
void main() {
  vec4 mv = modelViewMatrix * vec4( position, 1.0 );
  gl_Position = projectionMatrix * mv;
  float d = max( length( position - uCam ), 1.0 );
  // A depth cue, not a galaxy's size: nearer the CAMERA a point is larger, and its light grows with its area, so the
  // filaments in front read over the ones behind. A point held at uMinPx keeps its own share of light, dimmer.
  float px = uSize * clamp( sqrt( uRef / d ), uGrow.x, uGrow.y );
  float drawn = max( px, uMinPx );
  gl_PointSize = drawn * uHalo.x * uPixelRatio;
  // The survey is densest near us (flux-limited): points within NEAR_MLY of the Sun are drawn dimmer (uNear: SHAPE.nearFloor,
  // SHAPE.nearMly). A display choice, said in registry/visual-classes.yaml COSMIC_WEB.
  float near = mix( uNear.x, 1.0, smoothstep( 0.0, uNear.y, length( position ) ) );
  // Round 4, the fog: light falls with the distance from the camera, exp(-(d / uFog.x)^uFog.y), to no less than uFog.z.
  float fog = mix( uFog.z, 1.0, exp( -pow( d / uFog.x, uFog.y ) ) );
  vA = uLight * near * fog * ( px * px ) / ( drawn * drawn );
  vRed = aRed;
}
`;
const FRAG = /* glsl */ `
uniform vec3 uBright;
uniform vec3 uRed;
uniform float uCap;
uniform vec2 uHalo;
varying float vA;
varying float vRed;
void main() {
  // A soft sprite with a faint skirt: where galaxies crowd (a filament, a wall) the light builds up; where they are few (a void) it stays dark.
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot( q, q );
  if ( r2 >= 1.0 ) discard;
  float c2 = r2 * uHalo.x * uHalo.x;
  float core = c2 < 1.0 ? exp( -3.5 * c2 ) * ( 1.0 - c2 ) : 0.0;
  float f = core + uHalo.y * exp( -4.0 * r2 ) * ( 1.0 - r2 );
  // The cap: laid OVER what is there (premultiplied; the material's blend is One, OneMinusSrcAlpha), so a pile of points tends
  // to uCap of its colour and never passes it, while a few add up as plain light would (uLight * f for a thin scatter).
  float a = clamp( f * vA / uCap, 0.0, 1.0 );
  gl_FragColor = vec4( mix( uBright, uRed, vRed ) * uCap * a, a );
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
  const state = { started: false, loaded: false, failed: null, loading: false, calls: 0, on: false, fade: 0, placedFor: null, points: 0, tiles: 0, want: 0, bytes: 0, fileBytes: 0, footprint: false, line: false, levels: [], light: 0, fogMly: 0 };
  const uniforms = {
    uPixelRatio: { value: 1 }, uLight: { value: SHAPE.light }, uSize: { value: SHAPE.size }, uRef: { value: SHAPE.refMly },
    uGrow: { value: new THREE.Vector2(...SHAPE.grow) }, uMinPx: { value: SHAPE.minPx }, uCam: { value: new THREE.Vector3() }, uNear: { value: new THREE.Vector2(SHAPE.nearFloor, SHAPE.nearMly) },
    uFog: { value: new THREE.Vector3(SHAPE.fogMinMly, SHAPE.fogPow, SHAPE.fogFloor) }, uHalo: { value: new THREE.Vector2(...SHAPE.halo) }, uCap: { value: SHAPE.cap },
    uBright: { value: new THREE.Vector3(...SHAPE.bright) }, uRed: { value: new THREE.Vector3(...SHAPE.red) },
  };
  // THE CAP's blend: premultiplied "over" (One, OneMinusSrcAlpha), the colour's own; the alpha channel of the view is left as it is.
  const mat = new THREE.ShaderMaterial({
    vertexShader: VERT, fragmentShader: FRAG, uniforms, transparent: true, depthTest: false, depthWrite: false, toneMapped: false,
    blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
  });
  mat.name = 'deep-desi';
  const edgeMat = new THREE.LineBasicMaterial({ color: new THREE.Color(...SHAPE.edge), transparent: true, opacity: SHAPE.edgeLight, depthTest: false, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending });
  edgeMat.name = 'deep-desi-footprint';
  let points = null, edges = null, manifest = null, words = null, outerMly = 1, tierNow = 1, table = null;
  let gp = null, gr = null, geo = null;
  let line = env.line || null;
  const sunAt = new THREE.Vector3();
  const _m = new THREE.Matrix4();
  const _inv = new THREE.Matrix4();
  let loading = Promise.resolve();
  const queue = [];   // tiles wanted and not yet fetched, in level order
  let fetching = false;

  function start(tier) {
    state.started = true; state.loading = true;
    loading = Promise.resolve()
      .then(() => load(FILES.json))
      .then((man) => {
        manifest = man;
        state.fileBytes += JSON.stringify(man).length;
        table = distanceTable(man.zMax);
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
        // The galaxies: every tile the tier may fetch, into one buffer as they come (one draw call however many have arrived).
        const mine = tilesFor(tier, man.tiles);
        state.want = mine.length;
        const cap = mine.reduce((a, tl) => a + tl.count, 0);
        gp = new THREE.BufferAttribute(new Float32Array(cap * 3), 3);
        gr = new THREE.BufferAttribute(new Float32Array(cap), 1);
        geo = new THREE.BufferGeometry();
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
        for (const tl of mine) queue.push(tl);
        state.levels = mine.map((tl) => ({ level: tl.level, tier: tl.tier, nearZ: tl.nearZ || null, count: tl.count, loaded: false }));
      })
      .catch((e) => { state.failed = String(e && e.message || e); console.warn('deep: DESI DR1 did not load', e); })
      .finally(() => { state.loading = false; });
    return loading;
  }

  /** Fetch the next tile the camera's place wants (one at a time), into the one buffer. */
  function pump(camMly) {
    if (fetching || !manifest || state.failed) return;
    const i = queue.findIndex((tl) => wantTile(tl, camMly, table));
    if (i < 0) { state.loaded = true; return; } // every tile this place wants is here (a near level comes when the camera nears it)
    const tl = queue.splice(i, 1)[0];
    fetching = true; state.loading = true; state.loaded = false;
    loading = Promise.resolve()
      .then(() => load(tl.file))
      .then((buffer) => {
        const tile = parseTile(buffer);
        const p = pointsOf(tile, manifest.zMax, table);
        gp.array.set(p.pos, state.points * 3);
        for (let j = 0; j < p.count; j++) gr.array[state.points + j] = p.red[j];
        state.points += p.count;
        state.tiles += 1;
        state.fileBytes += buffer.byteLength;
        gp.needsUpdate = true; gr.needsUpdate = true;
        geo.setDrawRange(0, state.points);
        words = lineWords(manifest, state.points);
        const row = state.levels.find((l) => l.level === tl.level); if (row) row.loaded = true;
        state.loaded = !queue.some((q) => wantTile(q, camMly, table));
      })
      .catch((e) => { state.failed = String(e && e.message || e); console.warn('deep: DESI DR1 did not load', e); })
      .finally(() => { fetching = false; state.loading = false; });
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
    /** The galaxies' one Points: for tests and probes. */
    get points() { return points; },
    frame(info = {}) {
      state.calls = 0;
      let on = !!(info.camera && info.visible !== false && !info.before && info.stage && place(info.stage));
      let mly = 0;
      if (on) {
        mly = info.camera.position.distanceTo(sunAt) * info.stage.unitKm / MLY_KM;
        if (!state.started && mly >= SHAPE.loadMly) { tierNow = env.quality ? (env.quality().tier | 0) : 1; start(tierNow); }
        if (state.started && !state.loading) pump(mly);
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
      // A crowd of points seen from afar: the survey's disc on the screen against its points sets the exposure (the cap does the rest).
      const fov = (info.camera.fov || 45) * Math.PI / 180;
      const viewH = r && r.domElement ? (r.domElement.clientHeight || r.domElement.height || 900) : 900;
      const rPx = mly > outerMly ? Math.asin(outerMly / mly) / (fov / 2) * (viewH / 2) : viewH;
      const size = SHAPE.size * (tierNow === 0 ? SHAPE.phoneSize : 1);
      const crowd = clamp(Math.sqrt((Math.PI * rPx * rPx * 0.3) / Math.max(1, state.points * size * size)), SHAPE.floor, 1);
      const gain = Number.isFinite(info.gain) ? info.gain : 1;
      // SHAPE is read every frame (a look probe may set it to compare looks on one page).
      const far = mly > SHAPE.farMly ? Math.max(SHAPE.farFloor, Math.pow(SHAPE.farMly / mly, 0.7)) : 1;
      uniforms.uLight.value = SHAPE.light * crowd * far * state.fade * gain;
      state.light = Math.round(uniforms.uLight.value * 1000) / 1000;
      uniforms.uSize.value = size; uniforms.uRef.value = SHAPE.refMly; uniforms.uMinPx.value = SHAPE.minPx;
      uniforms.uGrow.value.set(SHAPE.grow[0], SHAPE.grow[1]);
      uniforms.uNear.value.set(SHAPE.nearFloor, SHAPE.nearMly);
      state.fogMly = Math.round(fogMlyFor(mly));
      uniforms.uFog.value.set(state.fogMly, SHAPE.fogPow, SHAPE.fogFloor);
      uniforms.uCam.value.copy(info.camera.position).applyMatrix4(_inv.copy(group.matrix).invert());
      uniforms.uCap.value = SHAPE.cap;
      const halo = tierNow === 0 ? SHAPE.haloT0 : SHAPE.halo;
      uniforms.uHalo.value.set(halo[0], halo[1]);
      edgeMat.opacity = SHAPE.edgeLight * state.fade;
      state.calls = 2; // the points, the outline
    },
    /** Off the rungs the coordinator frames no layer: the points go with its group, and this takes the line down with them. */
    hide() { group.visible = false; state.on = false; state.footprint = false; state.calls = 0; showLine(false); },
    ready: () => !state.loading,
    stats: () => ({ id: 'desi', loaded: state.loaded, started: state.started, failed: state.failed, on: state.on, fade: Math.round(state.fade * 100) / 100, calls: state.calls, points: state.points, tiles: state.tiles, want: state.want, levels: state.levels.map((l) => ({ ...l })), footprint: state.footprint, line: state.line, bytes: state.bytes, fileBytes: state.fileBytes, light: state.light, fogMly: state.fogMly, cap: SHAPE.cap }),
    dispose() {
      showLine(false);
      if (line && line.dispose) line.dispose();
      for (const o of [points, edges]) if (o) { o.geometry.dispose(); group.remove(o); }
      mat.dispose(); edgeMat.dispose();
      if (group.parent) group.parent.remove(group);
    },
  };
}
