// scene/deep/kinematicpn.js -- 3D morpho-kinematic reconstructions of planetary nebulae and
// wind-blown bubbles from published tomographic / expansion-parallax papers:
//   - NGC 6302, the Butterfly Nebula (Szyszka, Zijlstra & Walsh 2011; Meaburn et al. 2005; Peretto et al. 2007)
//   - NGC 7009, the Saturn Nebula (Sabbadin et al. 2004; Steffen et al. 2009)
//   - NGC 2392, the Eskimo Nebula (Garcia-Diaz, Lopez, Steffen & Richer 2012)
//   - NGC 2359, Thor's Helmet (Cappa et al. 1999; Toala et al. 2015)
//
// Drawn with soft additive instanced points (scene/deep/softpoints.js) placed in the object's true
// 3D sky frame (scene/deep/skyplace.js) and growing homologously on the app clock (growthOf).
//
// Contract (matches scene/deep/catseye.js & scene/deep/helix.js):
//   createHero(THREE, env) -> { group, levels, latchSafe, card, setLevel(level, share), frame(info), ready(), stats(), dispose() }
//   Pure helpers for tests: buildModel(profile), setOf(profile, opts), frameOf(profile), growthOf(profile, year), lookFor(chosen), yearOf(tMs)

import { stage as appStage } from '../stage.js';
import { drawnUnder } from '../exposure.js';
import { placeSky, axisOnSky, yearOf as skyYearOf } from './skyplace.js';
import { pointsMesh, packPoints } from './softpoints.js';
import '../../copy/en.deepdata.js';

export const UNDER_MEASURED = { shells: 'same', rings: 'same', jets: 'same', colour: 'hidden' };
export const COPY_KEYS = {
  butterfly: 'deepButterfly',
  'dso-butterfly-nebula': 'deepButterfly',
  'saturn-nebula': 'deepSaturnNebula',
  'dso-saturn-nebula': 'deepSaturnNebula',
  eskimo: 'deepEskimo',
  'dso-eskimo-nebula': 'deepEskimo',
  'thors-helmet': 'deepThorsHelmet',
  'dso-thors-helmet': 'deepThorsHelmet',
};

const DEG = Math.PI / 180;
const ARCSEC = DEG / 3600;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const norm = (v) => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const scale = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const part = (P, k) => ((P && P.layers) || []).find((l) => l && l.part === k) || (P && P.parts && P.parts[k]) || {};
const num = (v, d) => (Number.isFinite(Number(v)) ? Number(v) : d);

/** Decimal Julian year of a timestamp `tMs`; defaults to `fallbackYear` if non-finite. Pure. */
export function yearOf(tMs, fallbackYear = 2010.0) {
  return Number.isFinite(tMs) ? skyYearOf(tMs) : fallbackYear;
}

/**
 * Homologous expansion factor at decimal year `year`: 1 + (year - epoch) / age_yr, clamped so the
 * nebula stays numerical across extreme clock excursions. Pure.
 */
export function growthOf(profile, year) {
  const ax = part(profile, 'axis');
  const c = (profile && profile.center) || {};
  const epoch = num(ax.epoch, num(c.epoch, 2010.0));
  const age = Math.max(100, num(ax.age_yr, num(c.age_yr, 2000)));
  if (!Number.isFinite(year)) return 1;
  const f = 1 + (year - epoch) / age;
  return Math.max(0.05, Math.min(4.0, f));
}

/** Light-years per arcsecond at `distLy`. Pure. */
export const arcsecLy = (distLy) => distLy * ARCSEC;

/** The nebula's 3D symmetry frame in the sky frame (west, north, toward the Sun). Pure. */
export function frameOf(profile) {
  const ax = part(profile, 'axis');
  const pa = num(ax.pa_deg, num(profile && profile.axis && profile.axis.pa_deg, 0));
  const incl = num(ax.incl_deg, num(profile && profile.axis && profile.axis.incl_deg, 75));
  const far = axisOnSky(incl, pa);
  const up = norm([-far[0], -far[1], -far[2]]);
  const e1 = norm(cross(up, [0, 0, 1]));
  const e2 = cross(up, e1);
  const distanceLy = num(
    profile && profile.frame && profile.frame.distance_ly,
    num(profile && profile.center && profile.center.distance_ly, 3400)
  );
  return { up, e1, e2, distanceLy, pa, incl };
}

/** Under the Measured look, false-colour emission palettes go to grey. Pure. */
export function lookFor(chosen) {
  const look = chosen || 'film';
  return { mono: drawnUnder(look, UNDER_MEASURED.colour) ? 0 : 1 };
}

function rgb(hex, fallback = [0.6, 0.85, 1.0]) {
  if (!hex || typeof hex !== 'string') return fallback;
  const n = parseInt(hex.replace('#', ''), 16);
  if (!Number.isFinite(n)) return fallback;
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

function lerpRgb(a, b, t) {
  const u = Math.max(0, Math.min(1, t));
  return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
}

// Deterministic hash in [-0.5, 0.5] so no Math.random is ever called.
const jitter = (i, k = 1) => {
  const s = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
  return s - Math.floor(s) - 0.5;
};

/**
 * Build the 3D point cloud in the object's symmetry frame (Z along the bipolar/major axis,
 * X and Y in the equatorial plane; 1 unit = 1 arcsecond at the profile's reference epoch).
 * Pure.
 */
export function buildModel(profile) {
  const id = (profile && (profile.record || profile.id)) || '';
  if (id.includes('butterfly')) return buildButterfly(profile);
  if (id.includes('saturn')) return buildSaturnNebula(profile);
  if (id.includes('eskimo')) return buildEskimo(profile);
  if (id.includes('thors-helmet')) return buildThorsHelmet(profile);
  return buildSaturnNebula(profile);
}

// 1. NGC 6302 -- The Butterfly Nebula (Szyszka et al. 2011; Meaburn et al. 2005; Peretto et al. 2007).
function buildButterfly(profile) {
  const W = part(profile, 'wings');
  const IW = part(profile, 'inner_walls');
  const T = part(profile, 'torus');
  const J = part(profile, 'jet_knots');
  const pts = [];
  const counts = { wings: 0, inner_walls: 0, torus: 0, jet_knots: 0 };
  const put = (partName, x, y, z, col, size, weight, lod = 0) => {
    pts.push({ part: partName, x, y, z, rgb: col, size, weight, lod });
    counts[partName] = (counts[partName] || 0) + 1;
  };

  const lenW = num(W.length_arcsec, 90.0);
  const waistW = num(W.waist_arcsec, 4.5);
  const maxW = num(W.max_width_arcsec, 44.0);
  const halfOpen = (num(W.opening_deg, 64.0) * 0.5) * DEG;
  const cIn = rgb(W.color_inner, [1.0, 0.69, 0.4]);
  const cOut = rgb(W.color_outer, [0.85, 0.36, 0.45]);
  let k = 0;
  for (const sign of [-1, 1]) {
    const nU = 34;
    const nV = 28;
    for (let iu = 0; iu < nU; iu++) {
      const u = (iu + 0.5) / nU;
      const zBase = sign * (waistW * 0.4 + u * (lenW - waistW * 0.4));
      const spanX = waistW + Math.pow(u, 0.78) * maxW * (1 + 0.18 * Math.sin(u * Math.PI));
      const spanY = waistW * 0.65 + u * maxW * 0.42;
      for (let iv = 0; iv < nV; iv++) {
        const a = (iv / nV) * Math.PI * 2;
        const streamer = 1 + 0.16 * Math.cos(5 * a + sign * 0.7) + 0.08 * Math.sin(9 * a + iu * 0.4);
        const shell = 0.86 + 0.14 * Math.abs(Math.cos(a));
        const x = spanX * Math.cos(a) * streamer * shell + jitter(k, 1) * 1.4;
        const y = spanY * Math.sin(a) * streamer * 0.72 + jitter(k, 2) * 1.1;
        const z = zBase * (0.9 + 0.18 * Math.abs(Math.cos(a)) * Math.sin(halfOpen)) + jitter(k, 3) * 1.4;
        const col = lerpRgb(cIn, cOut, Math.min(1, u * 1.05));
        const rimBoost = 0.55 + 0.45 * Math.sin(u * Math.PI);
        put('wings', x, y, z, col, 3.8 + 2.6 * u, (0.34 + 0.36 * rimBoost) / (1 + 0.4 * u), (iu + iv) % 2);
        k++;
      }
    }
  }

  const lenIW = num(IW.length_arcsec, 48.0);
  const widIW = num(IW.width_arcsec, 22.0);
  const cWall = rgb(IW.color, [0.55, 0.91, 1.0]);
  for (const sign of [-1, 1]) {
    const nSteps = 22;
    const nAz = 16;
    for (let i = 0; i < nSteps; i++) {
      const u = (i + 0.5) / nSteps;
      const z = sign * u * lenIW;
      const rx = 3.2 + Math.pow(u, 0.72) * widIW;
      const ry = 2.4 + Math.pow(u, 0.72) * widIW * 0.55;
      for (let j = 0; j < nAz; j++) {
        const a = (j / nAz) * Math.PI * 2;
        const ridge = 1 + 0.12 * Math.cos(4 * a);
        put(
          'inner_walls',
          rx * Math.cos(a) * ridge + jitter(k, 4) * 0.7,
          ry * Math.sin(a) * ridge + jitter(k, 5) * 0.6,
          z + jitter(k, 6) * 0.7,
          cWall,
          2.9 + 1.4 * u,
          0.48 * (1 - 0.35 * u),
          (i + j) % 2
        );
        k++;
      }
    }
  }

  const radT = num(T.radius_arcsec, 9.0);
  const tubeT = num(T.tube_arcsec, 2.8);
  const cTor = rgb(T.color, [0.42, 0.24, 0.18]);
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    for (let j = 0; j < 8; j++) {
      const b = (j / 8) * Math.PI * 2;
      const r = radT + tubeT * Math.cos(b);
      const z = tubeT * 0.85 * Math.sin(b);
      put('torus', r * Math.cos(a), r * Math.sin(a), z, cTor, 3.0, 0.52, (i + j) % 2);
    }
  }

  const fromJ = num(J.from_arcsec, 52.0);
  const toJ = num(J.to_arcsec, 96.0);
  const flare = num(J.flare_deg, 26.0) * DEG;
  const cJet = rgb(J.color, [1.0, 0.84, 0.54]);
  for (const sign of [-1, 1]) {
    for (const side of [-1, 1]) {
      for (let i = 0; i < 28; i++) {
        const u = (i + 0.5) / 28;
        const r = fromJ + u * (toJ - fromJ);
        const x = side * r * Math.sin(flare) + jitter(k, 7) * 1.3;
        const y = jitter(k, 8) * 1.5;
        const z = sign * r * Math.cos(flare) + jitter(k, 9) * 1.3;
        put('jet_knots', x, y, z, cJet, 3.2, 0.58 * (1 - 0.3 * u), i % 2);
        k++;
      }
    }
  }

  return { points: pts, counts };
}

// 2. NGC 7009 -- The Saturn Nebula (Sabbadin et al. 2004; Steffen et al. 2009).
function buildSaturnNebula(profile) {
  const IS = part(profile, 'inner_shell');
  const OS = part(profile, 'outer_shell');
  const ER = part(profile, 'equatorial_ring');
  const J = part(profile, 'jets');
  const A = part(profile, 'ansae');
  const pts = [];
  const counts = { inner_shell: 0, outer_shell: 0, equatorial_ring: 0, jets: 0, ansae: 0 };
  const put = (partName, x, y, z, col, size, weight, lod = 0) => {
    pts.push({ part: partName, x, y, z, rgb: col, size, weight, lod });
    counts[partName] = (counts[partName] || 0) + 1;
  };

  const isAxis = num(IS.semi_axis_arcsec, 13.5);
  const isAcross = num(IS.semi_across_arcsec, 6.0);
  const cIn = rgb(IS.color, [0.43, 0.95, 0.85]);
  let k = 0;
  for (let i = 0; i < 24; i++) {
    const u = -1 + (2 * (i + 0.5)) / 24;
    const s = Math.sqrt(Math.max(0, 1 - u * u));
    const z = isAxis * u;
    const r = isAcross * s * (1 + 0.06 * Math.cos(u * Math.PI));
    const nAz = Math.max(10, Math.round(30 * s));
    for (let j = 0; j < nAz; j++) {
      const a = (j / nAz) * Math.PI * 2 + i * 0.25;
      put(
        'inner_shell',
        r * Math.cos(a) + jitter(k, 1) * 0.22,
        r * Math.sin(a) + jitter(k, 2) * 0.22,
        z + jitter(k, 3) * 0.25,
        cIn,
        1.55,
        0.55 * (0.7 + 0.3 * (u * u)),
        (i + j) % 2
      );
      k++;
    }
  }

  const osAxis = num(OS.semi_axis_arcsec, 16.0);
  const osAcross = num(OS.semi_across_arcsec, 13.0);
  const cOut = rgb(OS.color, [0.3, 0.65, 1.0]);
  for (let i = 0; i < 22; i++) {
    const u = -1 + (2 * (i + 0.5)) / 22;
    const s = Math.sqrt(Math.max(0, 1 - u * u));
    const z = osAxis * u;
    const r = osAcross * Math.pow(s, 0.78);
    const nAz = Math.max(10, Math.round(28 * s));
    for (let j = 0; j < nAz; j++) {
      const a = (j / nAz) * Math.PI * 2 + i * 0.31;
      put(
        'outer_shell',
        r * Math.cos(a) + jitter(k, 4) * 0.3,
        r * Math.sin(a) + jitter(k, 5) * 0.3,
        z + jitter(k, 6) * 0.3,
        cOut,
        2.1,
        0.32 * s,
        (i + j) % 2
      );
      k++;
    }
  }

  const erRad = num(ER.radius_arcsec, 8.5);
  const erTube = num(ER.tube_arcsec, 1.8);
  const cRing = rgb(ER.color, [0.6, 1.0, 0.84]);
  for (let i = 0; i < 42; i++) {
    const a = (i / 42) * Math.PI * 2;
    for (let j = 0; j < 6; j++) {
      const b = (j / 6) * Math.PI * 2;
      const r = erRad + erTube * Math.cos(b);
      const z = erTube * 0.65 * Math.sin(b);
      put('equatorial_ring', r * Math.cos(a), r * Math.sin(a), z, cRing, 1.45, 0.52, (i + j) % 2);
    }
  }

  const jFrom = num(J.from_arcsec, 13.5);
  const jTo = num(J.to_arcsec, 21.5);
  const cJet = rgb(J.color, [1.0, 0.82, 0.5]);
  for (const sign of [-1, 1]) {
    for (let i = 0; i < 36; i++) {
      const u = (i + 0.5) / 36;
      const z = sign * (jFrom + u * (jTo - jFrom));
      const a = i * 2.39996;
      const r = (0.35 + 0.45 * u) * Math.sqrt(((i * 7) % 11) / 11);
      put('jets', r * Math.cos(a), r * Math.sin(a), z, cJet, 1.35, 0.62, i % 2);
    }
  }

  const aAt = num(A.at_arcsec, 23.5);
  const aRad = num(A.radius_arcsec, 1.8);
  const cAnsa = rgb(A.color, [1.0, 0.62, 0.4]);
  for (const sign of [-1, 1]) {
    for (let i = 0; i < 32; i++) {
      const u = -1 + (2 * (i + 0.5)) / 32;
      const s = Math.sqrt(Math.max(0, 1 - u * u));
      const a = i * 2.39996;
      const rad = aRad * Math.cbrt(((i * 5 + 3) % 13) / 13);
      put(
        'ansae',
        rad * s * Math.cos(a),
        rad * s * Math.sin(a),
        sign * aAt + rad * 1.35 * u,
        cAnsa,
        1.5,
        0.88,
        i % 2
      );
    }
  }

  return { points: pts, counts };
}

// 3. NGC 2392 -- The Eskimo Nebula (Garcia-Diaz et al. 2012).
function buildEskimo(profile) {
  const IB = part(profile, 'inner_bubble');
  const HR = part(profile, 'hood_ring');
  const OE = part(profile, 'outer_envelope');
  const J = part(profile, 'jets');
  const pts = [];
  const counts = { inner_bubble: 0, hood_ring: 0, outer_envelope: 0, jets: 0 };
  const put = (partName, x, y, z, col, size, weight, lod = 0) => {
    pts.push({ part: partName, x, y, z, rgb: col, size, weight, lod });
    counts[partName] = (counts[partName] || 0) + 1;
  };

  const ibAxis = num(IB.semi_axis_arcsec, 12.5);
  const ibAcross = num(IB.semi_across_arcsec, 5.5);
  const cBub = rgb(IB.color, [0.43, 0.91, 1.0]);
  let k = 0;
  for (let i = 0; i < 24; i++) {
    const u = -1 + (2 * (i + 0.5)) / 24;
    const s = Math.sqrt(Math.max(0, 1 - u * u));
    const z = ibAxis * u;
    const r = ibAcross * s;
    const nAz = Math.max(10, Math.round(28 * s));
    for (let j = 0; j < nAz; j++) {
      const a = (j / nAz) * Math.PI * 2 + i * 0.27;
      const loop = 1 + 0.08 * Math.sin(3 * a + u * 4);
      put(
        'inner_bubble',
        r * loop * Math.cos(a) + jitter(k, 1) * 0.18,
        r * loop * Math.sin(a) + jitter(k, 2) * 0.18,
        z + jitter(k, 3) * 0.22,
        cBub,
        1.5,
        0.54,
        (i + j) % 2
      );
      k++;
    }
  }

  const hrIn = num(HR.inner_arcsec, 10.5);
  const hrOut = num(HR.outer_arcsec, 24.0);
  const hrThick = num(HR.thickness_arcsec, 4.5);
  const nRays = num(HR.rays, 36);
  const cHead = rgb(HR.color_head, [1.0, 0.82, 0.49]);
  const cTail = rgb(HR.color_tail, [0.88, 0.48, 0.31]);
  const nAlong = 14;
  for (let ir = 0; ir < nRays; ir++) {
    const baseA = (ir / nRays) * Math.PI * 2 + jitter(ir, 10) * 0.04;
    const zOff = jitter(ir, 11) * hrThick * 0.5;
    for (let ia = 0; ia < nAlong; ia++) {
      const u = ia / (nAlong - 1);
      const r = hrIn + u * (hrOut - hrIn);
      const col = lerpRgb(cHead, cTail, u);
      const spread = 0.18 + 0.35 * u;
      put(
        'hood_ring',
        r * Math.cos(baseA) + jitter(k, 4) * spread,
        r * Math.sin(baseA) + jitter(k, 5) * spread,
        zOff * (0.7 + 0.6 * u) + jitter(k, 6) * 0.35,
        col,
        ia === 0 ? 1.9 : 1.45 + 0.5 * u,
        ia === 0 ? 0.85 : 0.52 * (1 - 0.35 * u),
        (ir + ia) % 2
      );
      k++;
    }
  }

  const oeAxis = num(OE.semi_axis_arcsec, 20.0);
  const oeAcross = num(OE.semi_across_arcsec, 23.0);
  const cEnv = rgb(OE.color, [0.3, 0.64, 0.85]);
  for (let i = 0; i < 18; i++) {
    const u = -1 + (2 * (i + 0.5)) / 18;
    const s = Math.sqrt(Math.max(0, 1 - u * u));
    const z = oeAxis * u;
    const r = oeAcross * s;
    const nAz = Math.max(8, Math.round(22 * s));
    for (let j = 0; j < nAz; j++) {
      const a = (j / nAz) * Math.PI * 2 + i * 0.4;
      put('outer_envelope', r * Math.cos(a), r * Math.sin(a), z, cEnv, 2.3, 0.25, (i + j) % 2);
    }
  }

  const tilt = num(J.tilt_deg, 4.0) * DEG;
  const jFrom = num(J.from_arcsec, 6.0);
  const jTo = num(J.to_arcsec, 18.0);
  const cJet = rgb(J.color, [0.66, 0.96, 1.0]);
  const st = Math.sin(tilt);
  const ct = Math.cos(tilt);
  for (const sign of [-1, 1]) {
    for (let i = 0; i < 36; i++) {
      const u = (i + 0.5) / 36;
      const d = sign * (jFrom + u * (jTo - jFrom));
      const a = i * 2.39996;
      const r = 0.5 * Math.sqrt(((i * 7) % 11) / 11);
      put('jets', d * st + r * Math.cos(a), r * Math.sin(a), d * ct, cJet, 1.45, 0.66, i % 2);
    }
  }

  return { points: pts, counts };
}

// 4. NGC 2359 -- Thor's Helmet Wolf-Rayet Wind-Blown Bubble (Cappa et al. 1999; Toala et al. 2015).
function buildThorsHelmet(profile) {
  const MB = part(profile, 'main_bubble');
  const SR = part(profile, 'shock_rim');
  const H = part(profile, 'horns');
  const OV = part(profile, 'outer_veil');
  const pts = [];
  const counts = { main_bubble: 0, shock_rim: 0, horns: 0, outer_veil: 0 };
  const put = (partName, x, y, z, col, size, weight, lod = 0) => {
    pts.push({ part: partName, x, y, z, rgb: col, size, weight, lod });
    counts[partName] = (counts[partName] || 0) + 1;
  };

  const mbRad = num(MB.radius_arcsec, 132.0);
  const cBub = rgb(MB.color, [0.29, 0.85, 0.91]);
  let k = 0;
  for (let i = 0; i < 24; i++) {
    const u = -1 + (2 * (i + 0.5)) / 24;
    const s = Math.sqrt(Math.max(0, 1 - u * u));
    const z = mbRad * u;
    const r = mbRad * s;
    const nAz = Math.max(10, Math.round(30 * s));
    for (let j = 0; j < nAz; j++) {
      const a = (j / nAz) * Math.PI * 2 + i * 0.29;
      const ripple = 1 + 0.05 * Math.sin(5 * a + i * 0.6);
      put(
        'main_bubble',
        r * ripple * Math.cos(a) + jitter(k, 1) * 3.5,
        r * ripple * Math.sin(a) + jitter(k, 2) * 3.5,
        z * ripple + jitter(k, 3) * 3.5,
        cBub,
        24.0,
        0.38 * (0.65 + 0.35 * s),
        (i + j) % 2
      );
      k++;
    }
  }

  const srRad = num(SR.radius_arcsec, 128.0);
  const spanRad = num(SR.span_deg, 130.0) * DEG;
  const cRim = rgb(SR.color, [0.62, 0.97, 1.0]);
  for (let i = 0; i < 16; i++) {
    const u = -0.55 + (1.1 * (i + 0.5)) / 16;
    const s = Math.sqrt(Math.max(0, 1 - u * u));
    for (let j = 0; j < 22; j++) {
      const v = -0.5 + (j + 0.5) / 22;
      const a = -Math.PI * 0.5 + v * spanRad;
      const r = srRad * s * (0.96 + 0.04 * Math.cos(v * Math.PI));
      const taper = Math.cos(v * Math.PI * 0.9);
      put(
        'shock_rim',
        r * Math.cos(a) + jitter(k, 4) * 2.5,
        srRad * u + jitter(k, 5) * 2.5,
        r * Math.sin(a) + jitter(k, 6) * 2.5,
        cRim,
        21.0,
        0.62 * Math.max(0.25, taper),
        (i + j) % 2
      );
      k++;
    }
  }

  const hFrom = num(H.from_arcsec, 115.0);
  const hTo = num(H.to_arcsec, 270.0);
  const hWidth = num(H.width_arcsec, 48.0);
  const curve = num(H.curve_deg, 34.0) * DEG;
  const cHorn = rgb(H.color, [0.23, 0.65, 1.0]);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 24; i++) {
      const u = i / 23;
      const dist = hFrom + u * (hTo - hFrom);
      const angle = side * (0.48 + u * curve);
      const cx = dist * Math.sin(angle);
      const cz = dist * Math.cos(angle);
      const cy = side * 14.0 * Math.sin(u * Math.PI);
      const tubeR = hWidth * (1 - 0.58 * u);
      for (let j = 0; j < 12; j++) {
        const b = (j / 12) * Math.PI * 2;
        put(
          'horns',
          cx + tubeR * Math.cos(b) + jitter(k, 7) * 3.0,
          cy + tubeR * 0.75 * Math.sin(b) + jitter(k, 8) * 3.0,
          cz + jitter(k, 9) * 3.0,
          cHorn,
          22.0 * (1 - 0.25 * u),
          0.54 * (1 - 0.35 * u),
          (i + j) % 2
        );
        k++;
      }
    }
  }

  const ovRad = num(OV.radius_arcsec, 240.0);
  const cVeil = rgb(OV.color, [0.42, 0.49, 1.0]);
  for (let i = 0; i < 14; i++) {
    const u = -1 + (2 * (i + 0.5)) / 14;
    const s = Math.sqrt(Math.max(0, 1 - u * u));
    const nAz = Math.max(8, Math.round(18 * s));
    for (let j = 0; j < nAz; j++) {
      const a = (j / nAz) * Math.PI * 2 + i * 0.37;
      const rad = ovRad * (0.78 + 0.22 * ((i + j) % 3) / 2);
      put(
        'outer_veil',
        rad * s * Math.cos(a) + jitter(k, 10) * 5.0,
        rad * s * Math.sin(a) + jitter(k, 11) * 5.0,
        rad * u + jitter(k, 12) * 5.0,
        cVeil,
        30.0,
        0.22,
        (i + j) % 2
      );
      k++;
    }
  }

  return { points: pts, counts };
}

/** Pack a profile's 3D points in light-years in the sky frame (west, north, toward the Sun). Pure. */
export function setOf(profile, { detail = 1 } = {}) {
  const F = frameOf(profile);
  const k = arcsecLy(F.distanceLy);
  const { points, counts } = buildModel(profile);
  const use = detail < 0.75 ? points.filter((p) => p.lod === 0) : points;
  const list = use.map((p) => ({
    p: add(add(scale(F.e1, p.x * k), F.e2, p.y * k), F.up, p.z * k),
    v: [0, 0, 1],
    size: p.size * k,
    beta: 0,
    amp: p.weight,
    col: p.rgb,
    kind: p.part,
  }));
  list.push({ p: [0, 0, 0], v: [0, 0, 1], size: 0.4 * k, beta: 0, amp: 2.6, col: [1, 1, 1], kind: 'star' });
  return { ...packPoints(list), kinds: list.map((q) => q.kind), counts, frame: F };
}

/** Build the scene hero for any of the 4 morpho-kinematic profiles. */
export function createHero(THREE, env = {}) {
  const profile = env.profile || {};
  const stage = env.stage || appStage;
  const heroId = (profile && profile.id) || 'kinematicpn';
  const recordId = (profile && profile.record) || (env.record && env.record.id) || `dso-${heroId}`;
  const copyBlock = COPY_KEYS[heroId] || COPY_KEYS[recordId] || 'deepSaturnNebula';
  const drawnMap = { [recordId]: (profile && profile.drawn) || ['reconstruction', 'model'] };

  const group = new THREE.Group();
  group.name = `deep-hero-${heroId}`;
  const sky = new THREE.Group();
  sky.name = `${group.name}-sky`;
  sky.matrixAutoUpdate = false;
  group.add(sky);

  const q0 = typeof env.quality === 'function' ? env.quality() || {} : {};
  const detail = q0.tier >= 1 && !q0.latched ? 1 : 0.5;
  const set = setOf(profile, { detail });
  const pts = pointsMesh(THREE, set, { name: heroId, minPx: 1.5 });
  sky.add(pts.mesh);

  if (env.record) {
    env.record.meta = env.record.meta || {};
    env.record.meta.heroCopy = copyBlock;
  }

  let basisFor = null;
  let level = 0;
  let levelShare = 0;
  let heldGrowth = 1;
  const ax = part(profile, 'axis');
  const epoch = num(ax.epoch, 2010.0);

  const viewH = () =>
    ((typeof globalThis.innerHeight === 'number' && globalThis.innerHeight) || 800) *
    Math.min(2, (typeof globalThis.devicePixelRatio === 'number' && globalThis.devicePixelRatio) || 1);

  function updateGrowth(info = {}) {
    const reduced = !!(info && info.reduced);
    if (!reduced || !Number.isFinite(group.userData.growth)) {
      heldGrowth = growthOf(profile, yearOf(stage && stage.tMs, epoch));
    }
    pts.mesh.scale.setScalar(heldGrowth);
    group.userData.growth = heldGrowth;
  }

  group.userData.counts = set.counts;
  group.userData.totalPoints = set.count;

  return {
    group,
    root: group,
    levels: [2, 3],
    latchSafe: true,
    card: { copy: copyBlock, drawn: drawnMap },
    setLevel(n, share = 1) {
      if (typeof n === 'string') {
        // Also support direct ('near' | 'full', info) test invocations.
        const info = typeof share === 'object' && share !== null ? share : {};
        const active = n === 'near' || n === 'full';
        level = n === 'full' ? 3 : n === 'near' ? 2 : 0;
        levelShare = active ? 1 : 0;
        group.visible = active;
        if (active) this.frame({ ...info, look: info.measured ? 'measured' : info.look });
        return;
      }
      level = n;
      levelShare = n >= 2 ? clamp(share, 0, 1) : 0;
      group.visible = levelShare > 0;
    },
    frame(info = {}) {
      if (stage && typeof stage.toSceneInto === 'function' && basisFor !== stage.worldId) {
        basisFor = stage.worldId;
        placeSky(THREE, sky, env.record, stage);
      }
      updateGrowth(info);
      const u = pts.material.uniforms;
      u.uShare.value = levelShare;
      u.uGain.value = clamp(Number.isFinite(info.gain) ? info.gain : 1, 0.6, 1.6);
      u.uViewH.value = viewH();
      u.uMono.value = info.measured ? 1 : lookFor(info.look).mono;
      pts.mesh.visible = levelShare > 0.002;
    },
    ready: () => true,
    stats: () => ({
      level,
      share: Math.round(levelShare * 100) / 100,
      meshes: 1,
      textures: 0,
      points: set.count,
      growth: Math.round(heldGrowth * 10000) / 10000,
      bytes: pts.bytes,
    }),
    dispose() {
      pts.geometry.dispose();
      pts.material.dispose();
      if (group.parent) group.parent.remove(group);
    },
  };
}
