// tests/test_system_binary_orbits.mjs -- the two suns' own orbit drawn (scene/systems.js binaryOrbitPoints; public #1713,
// part 3).
//
// A circumbinary pair's stars moved on their orbit round the barycentre (binaryRelative, from the papers' elements in
// registry/systems-binaries.yaml) with no line showing where. Held here, for Kepler-16 and Kepler-1647:
//   1. THE LOOP is the papers' ellipse: every sampled point at r = a(1 - e^2) / (1 + e cos(psi - omega)), periastron at
//      a(1 - e) and apastron at a(1 + e).
//   2. EACH STAR STAYS ON ITS LOOP: at 400 times over a lap, the relative position the map draws (binaryRelative) is on
//      the ellipse, and within the polygon's own chord error of the drawn loop.
//   3. THE DRAWING: two loops, the companion's scaled by fA and the primary's by -fB, placed at the barycentre each frame
//      as the planets' rings are, fainter than them, and not counted among the planets' rings.
//
//   node tests/test_system_binary_orbits.mjs
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const imp = (p) => import(pathToFileURL(join(ROOT, p)).href);
const S = await imp('site/js/scene/systems.js');
const { SYSTEMS_TABLE } = await imp('site/js/data/systems-table.js');
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };

const onEllipse = (o, q) => {
  const e = o.eccentricity, a = o.aAu;
  const w = Number.isFinite(o.omegaRad) ? o.omegaRad : (o.omegaDeg * Math.PI) / 180;
  const r = Math.hypot(q.along, q.across);
  const psi = Math.atan2(q.along, -q.across);
  const want = (a * (1 - e * e)) / (1 + e * Math.cos(psi - w));
  return Math.abs(r - want) / a;
};
const segDist = (p, a, b) => {
  const dx = b.along - a.along, dy = b.across - a.across;
  const t = Math.max(0, Math.min(1, ((p.along - a.along) * dx + (p.across - a.across) * dy) / (dx * dx + dy * dy || 1)));
  return Math.hypot(p.along - (a.along + t * dx), p.across - (a.across + t * dy));
};

for (const id of ['kepler-16', 'kepler-1647']) {
  const sys = SYSTEMS_TABLE.find((s) => s.id === id);
  const o = sys.binary.orbit;
  const pts = S.binaryOrbitPoints(sys.binary);
  check(pts.length === S.PAIR_LOOP_POINTS, `${id}: ${pts.length} points`);
  // 1. The papers' ellipse.
  const worst = Math.max(...pts.map((q) => onEllipse(o, q)));
  check(worst < 1e-9, `${id}: every point of the loop on the ellipse (worst ${worst.toExponential(1)} of a)`);
  const rs = pts.map((q) => Math.hypot(q.along, q.across));
  check(Math.abs(Math.min(...rs) - o.aAu * (1 - o.eccentricity)) < 1e-9 && Math.abs(Math.max(...rs) - o.aAu * (1 + o.eccentricity)) < 1e-3 * o.aAu,
    `${id}: periastron ${Math.min(...rs).toFixed(4)} AU, apastron ${Math.max(...rs).toFixed(4)} AU (a ${o.aAu}, e ${o.eccentricity})`);
  // 2. The stars on it.
  const P = o.periodDays * 86400e3;
  const t0 = Date.UTC(2027, 0, 1);
  let worstE = 0, worstLoop = 0;
  for (let i = 0; i < 400; i += 1) {
    const q = S.binaryRelative(sys.binary, t0 + (i / 400) * P);
    worstE = Math.max(worstE, onEllipse(o, q));
    let d = Infinity;
    for (let j = 0; j < pts.length; j += 1) d = Math.min(d, segDist(q, pts[j], pts[(j + 1) % pts.length]));
    worstLoop = Math.max(worstLoop, d / o.aAu);
  }
  check(worstE < 1e-9, `${id}: the drawn stars on the ellipse at every time (worst ${worstE.toExponential(1)} of a)`);
  check(worstLoop < 5e-4, `${id}: and within ${(worstLoop * 100).toFixed(3)} % of a of the drawn loop (the polygon's chord error)`);
}

// 2b. THE DRAWN LOOPS AGAINST THE DRAWN STARS (review: the source-text checks below would not see swapped axes or a
// sign): built with an awkward basis, the companion's loop passes through where binaryOffsetInto's mapping puts it times
// fA, and the primary's through -fB of the same, at many times.
{
  const sys = SYSTEMS_TABLE.find((x) => x.id === 'kepler-16');
  const n = (x) => { const l = Math.hypot(x.x, x.y, x.z); return { x: x.x / l, y: x.y / l, z: x.z / l }; };
  const u = n({ x: 0.3, y: -0.8, z: 0.52 });
  const w0 = { x: 0.9, y: 0.1, z: -0.4 };
  const d = w0.x * u.x + w0.y * u.y + w0.z * u.z;
  const v = n({ x: w0.x - d * u.x, y: w0.y - d * u.y, z: w0.z - d * u.z });
  const basis = { u, v };
  const k = 1234.5;
  const { fA, fB } = S.binaryShares(sys.binary);
  const pts = S.binaryOrbitPoints(sys.binary, 720);
  const comp = S.pairLoopVertices(pts, basis, k, fA);
  const prim = S.pairLoopVertices(pts, basis, k, -fB);
  const near = (arr, p) => { let m = Infinity; for (let i = 0; i < arr.length; i += 3) m = Math.min(m, Math.hypot(arr[i] - p.x, arr[i + 1] - p.y, arr[i + 2] - p.z)); return m; };
  const place = (q, s) => ({ x: (q.along * u.x + q.across * v.x) * k * s, y: (q.along * u.y + q.across * v.y) * k * s, z: (q.along * u.z + q.across * v.z) * k * s });
  let worst = 0;
  const P = sys.binary.orbit.periodDays * 86400e3;
  for (let i = 0; i < 60; i += 1) {
    const q = S.binaryRelative(sys.binary, Date.UTC(2027, 0, 1) + (i / 60) * P);
    worst = Math.max(worst, near(comp, place(q, fA)) / (sys.binary.orbit.aAu * k * fA), near(prim, place(q, -fB)) / (sys.binary.orbit.aAu * k * fB));
  }
  check(worst < 5e-3, `each drawn star within ${(worst * 100).toFixed(2)} % of its loop's size of its loop's vertices, in an arbitrary basis`);
  const src0 = readFileSync(join(ROOT, 'site/js/scene/systems.js'), 'utf8');
  check(/const arr = pairLoopVertices\(pts, basisScene, k, share\);/.test(src0) && /_relNow\.along \* u\.x \+ _relNow\.across \* v\.x/.test(src0), 'the loops and binaryOffsetInto use the same mapping');
}

// 3. The drawing.
const src = readFileSync(join(ROOT, 'site/js/scene/systems.js'), 'utf8');
check(/for \(const \[share, name\] of \[\[fA, 'companion'\], \[-fB, 'primary'\]\]\)/.test(src), "the companion's loop scaled by fA, the primary's by -fB");
check(/for \(const loop of current\.pairLoops \|\| \[\]\) loop\.position\.copy\(_p\);/.test(src), 'placed at the barycentre each frame');
check(/const PAIR_LOOP_OPACITY = 0\.1\d*;/.test(src) && /const RING_OPACITY = 0\.18;/.test(src), "fainter than the planets' rings");
check(/rings: current \? current\.rings\.length : 0/.test(src) && !/rings\.push\(loop\)/.test(src), "not counted among the planets' rings");
check(/if \(system\.binary\) \{\s*\n\s*const pts = binaryOrbitPoints\(system\.binary\);/.test(src), 'only for a system with two suns');

if (problems.length) { console.error(problems.map((p) => `FAIL ${p}`).join('\n')); process.exit(1); }
console.log(`system binary orbits ok: Kepler-16's and Kepler-1647's pairs drawn on the papers' ellipses, each star on its loop at every time`);
