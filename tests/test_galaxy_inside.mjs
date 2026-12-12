// tests/test_galaxy_inside.mjs -- the Milky Way's outside model is never drawn from inside the disc (public #1629).
//
// At the Eagle Nebula (5 540 ly from the Sun, 20 ly from the plane) the model of the galaxy seen from outside drew its whole disc
// edge-on as a grey band with a dust lane across the nebula. scene/galaxy.js now multiplies the model's own light by outsideShare of
// the camera's height above the plane and distance from the centre. Held here: the share is 0 at the Sun, at M16, M42, the Carina
// Nebula and the galactic centre (each placed from its catalogue row: RA, Dec, distance, the IAU galactic frame and the build's R0),
// 1 from well above the disc and from past its edge, smooth and monotonic between; and galaxy.js applies it to the points and the dust
// but not to Andromeda's copy.
//
//   node tests/test_galaxy_inside.mjs
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const G = await import(pathToFileURL(join(ROOT, 'site/js/scene/galaxy.js')).href);
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };

// Equatorial (J2000) -> galactic: the IAU pole RA 192.85948, Dec 27.12825, and l of the celestial pole 122.93192.
const D = Math.PI / 180;
function galactic(raDeg, decDeg) {
  const a = raDeg * D, d = decDeg * D, ap = 192.85948 * D, dp = 27.12825 * D, lcp = 122.93192 * D;
  const sb = Math.sin(dp) * Math.sin(d) + Math.cos(dp) * Math.cos(d) * Math.cos(a - ap);
  const b = Math.asin(sb);
  const y = Math.cos(d) * Math.sin(a - ap), x = Math.cos(dp) * Math.sin(d) - Math.sin(dp) * Math.cos(d) * Math.cos(a - ap);
  return { l: lcp - Math.atan2(y, x), b };
}
const R0 = 8.15;                 // kpc, Reid et al. 2019 (scripts/build-galaxy.py R0_KPC)
const LY_PER_KPC = 3261.56;
function place(raDeg, decDeg, distLy) {
  const { l, b } = galactic(raDeg, decDeg);
  const dk = distLy / LY_PER_KPC;
  const x = -R0 + dk * Math.cos(b) * Math.cos(l), y = dk * Math.cos(b) * Math.sin(l), z = dk * Math.sin(b);
  return { h: z, r: Math.hypot(x, y) };
}
const rows = JSON.parse(readFileSync(join(ROOT, 'site/data/dso.json'), 'utf8')).objects;
const row = (id) => rows.find((r) => r.id === id);
const inside = [
  ['the Sun', { h: 0.02, r: R0 }],
  ['the galactic centre', { h: 0.0, r: 0.0 }],
];
for (const [id, label] of [['m16', 'the Eagle Nebula (M16)'], ['m42', 'the Orion Nebula (M42)'], ['carina-nebula', 'the Carina Nebula']]) {
  const r = row(id);
  check(!!r, `dso.json has no row ${id}`);
  if (r) inside.push([label, place(r.raDeg, r.decDeg, r.distLy)]);
}
for (const [label, p] of inside) {
  const k = G.outsideShare(p.h, p.r);
  check(k === 0, `${label} (height ${p.h.toFixed(3)} kpc, radius ${p.r.toFixed(2)} kpc) is inside the disc: the outside model must not draw (share ${k})`);
}
for (const [label, h, r] of [['30 kpc above the disc', 30, 8], ['15 kpc below it', -15, 3], ['past the disc\'s edge, in the plane', 0, 40], ['1 kpc above the Sun', 1, 8.15]]) {
  check(G.outsideShare(h, r) === 1, `${label}: the outside model draws in full (share ${G.outsideShare(h, r)})`);
}
let prev = -1, mono = true;
for (let h = 0; h <= 3; h += 0.05) { const k = G.outsideShare(h, 8); if (k < prev - 1e-12) mono = false; prev = k; }
check(mono, 'the share grows steadily with height above the plane');
check(/const next = stage\.worldId === 'stellar' \? outsideShare\(hKpc, rKpc\) : 1;/.test(readFileSync(join(ROOT, 'site/js/scene/galaxy.js'), 'utf8')), 'the rule holds on the stellar rung only: the galaxy rung draws the shape wherever the camera stands');
check(/next === 0 \|\| next === 1/.test(readFileSync(join(ROOT, 'site/js/scene/galaxy.js'), 'utf8')), 'the share lands exactly on 0 and 1 (a share of 0.0005 must not keep the cloud drawn)');
check(G.outsideShare(NaN, 8) === 1, 'no camera position: the old behaviour (drawn), never a crash');

const src = readFileSync(join(ROOT, 'site/js/scene/galaxy.js'), 'utf8');
check(/const mw = opacity \* outside;/.test(src) && /uniforms\.uGain\.value = mw \* exposure \* norm;/.test(src) && /uDust\.value = DUST_DIM \* mw;/.test(src),
  "galaxy.js: the Milky Way's points and dust take the share");
check(/far\.setShare\(on \? opacity \*/.test(src), "galaxy.js: Andromeda's copy keeps the model's own opacity (she is not the disc we are in)");

if (problems.length) { console.error(problems.map((p) => `FAIL ${p}`).join('\n')); process.exit(1); }
console.log(`ok: the Milky Way's outside model is not drawn from inside the disc (${inside.map(([l]) => l).join(', ')}); it is from above and beyond`);
