// tests/test_ground_cap.mjs -- a thing on the ground never reaches more than GROUND_REACH_KM from its foot (public #1689).
//
// The pixel budget holds a selected site at about 260 px whatever the distance. Framed from orbit that drew Goldstone's
// 70 m dish and SLC-40's pad hundreds of kilometres across over the United States. Held here: groundCap leaves anything
// not on the ground alone; a ground model seen from orbit is capped to GROUND_REACH_KM and comes out a few pixels, so
// its dot carries it (modelShareByPixels); a lander framed from a few tens of kilometres keeps its full budget; and
// both of heroes.js's scale sites (the neighbour test and the drawn scale) go through the cap.
//
//   node tests/test_ground_cap.mjs
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const H = await import(pathToFileURL(join(ROOT, 'site/js/scene/heroes.js')).href);
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };

// The same numbers heroes.js uses: a scale is (px * 2 * d) / (h * f) per unit of reach, and the pixels a model of reach r
// at that scale reads as are 2 * r * scale / d * (h / 2) * f.
const h = 900, f = 1 / Math.tan((45 / 2) * Math.PI / 180);
const want = (px, d) => (px * 2 * d) / (h * f);
const pixelsOf = (scale, reach, d) => (2 * reach * scale / d) * (h / 2) * f;
const unitKm = 1000;   // a world stage with one scene unit a thousand kilometres (the Earth's is of that order)
const reach = 0.6;     // a model's reach from its foot, in model units

check(H.GROUND_REACH_KM === 5, `GROUND_REACH_KM is 5 km (it is ${H.GROUND_REACH_KM})`);
check(H.groundCap(5, reach, unitKm, false) === 5, 'anything not on the ground is left alone');
check(H.groundCap(5, reach, 0, true) === 5 && H.groundCap(0, reach, unitKm, true) === 0, 'no stage scale, or no scale: left alone, never a crash');

// From orbit: the camera 3 000 km from the site, the 260 px budget.
{
  const d = 3000 / unitKm;
  const s = H.groundCap(want(260, d), reach, unitKm, true, d, 6371 / unitKm);   // the Earth's radius
  const km = s * reach * unitKm;
  const px = pixelsOf(s, reach, d);
  check(km <= H.GROUND_REACH_KM + 1e-9, `from orbit the model reaches ${km.toFixed(1)} km from its foot, not more than ${H.GROUND_REACH_KM}`);
  check(px < 14, `from orbit it reads as ${px.toFixed(1)} px, so its dot carries it`);
  check(H.modelShareByPixels(px) < 1, 'and the dot keeps part of the share');
  const uncapped = want(260, d) * reach * unitKm;
  check(uncapped > 200, `(without the cap it reached ${uncapped.toFixed(0)} km: the bug)`);
}
// Close: a lander framed from 30 km keeps its whole budget.
{
  const d = 30 / unitKm;
  const s = H.groundCap(want(260, d), reach, unitKm, true, d, 1737.4 / unitKm);
  check(Math.abs(s - want(260, d)) < 1e-12, 'framed from 30 km, the full 260 px budget');
}
// On the Moon the band never starts nearer than 2 000 km: a phone frames Apollo 11's module about 1 000 km out.
{
  const d = 1000 / unitKm;
  const s = H.groundCap(want(260, d), reach, unitKm, true, d, 1737.4 / unitKm);
  check(Math.abs(s - want(260, d)) < 1e-12, 'a lander framed on a phone, 1 000 km over the Moon, keeps its size');
}
// Zoomed out by hand on the Moon to 150 km (tests/test_flight_size.mjs): nearer than a tenth of its radius, no cap at all.
{
  const d = 150 / unitKm;
  const s = H.groundCap(want(260, d), reach, unitKm, true, d, 1737.4 / unitKm);
  check(Math.abs(s - want(260, d)) < 1e-12, 'zoomed out by hand to 150 km over the Moon, the selection keeps its size');
}
// Between a tenth and a third of the radius the cap fades in, never larger than the budget nor smaller than the cap.
{
  const R = 6371 / unitKm; let prev = Infinity, ok = true;
  for (const km of [700, 1000, 1400, 1800, 2100]) {
    const d = km / unitKm; const s = H.groundCap(want(260, d), reach, unitKm, true, d, R);
    const cap = H.GROUND_REACH_KM / (unitKm * reach);
    if (!(s <= want(260, d) + 1e-12 && s >= cap - 1e-12)) ok = false;
    const pxNow = pixelsOf(s, reach, d); if (pxNow > prev + 1e-9) ok = false; prev = pxNow;
  }
  check(ok, 'between 640 and 2 100 km over the Earth the cap fades in, and the model reads smaller as the camera leaves');
}

const src = readFileSync(join(ROOT, 'site/js/scene/heroes.js'), 'utf8');
check((src.match(/groundCap\(heroScale\(/g) || []).length === 2, "both of heroes.js's scale sites go through groundCap");
check((src.match(/c\.d, stageRadiusUnits\(\)\)/g) || []).length === 2, 'both pass the camera distance and the world radius');
check(/!altitudeCapApplies\(c\.record\), c\.d/.test(src), 'the cap is for what is on the ground: the records the altitude cap leaves alone');

if (problems.length) { console.error(problems.map((p) => `FAIL ${p}`).join('\n')); process.exit(1); }
console.log(`ground cap ok: a site seen from orbit reaches at most ${H.GROUND_REACH_KM} km from its foot and carried by its dot; up close it keeps its budget`);
