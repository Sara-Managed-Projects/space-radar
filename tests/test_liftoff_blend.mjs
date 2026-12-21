// Liftoff seen from beside the pad (the lead's review of public #1745): the launch goes from its real height on the pad to the
// pixel rule of a launch in flight over its first seconds of climb, not in one frame, its foot leaving the pad by the same share,
// while the drawn ground and sky it stood in stay at the pad (scene/siteplace.js liftoffShare, blendScale, padHolder; scene/heroes.js).
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
let failed = 0;
const check = (ok, what) => { if (!ok) { failed++; console.log('FAIL ' + what); } };
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
const H = await import(pathToFileURL(join(ROOT, 'site/js/scene/siteplace.js')).href); // the pure rule lives with the pad's ground

// 1. The share: 0 at liftoff and before, 1 from LIFTOFF_BLEND_S on, eased and never going back.
const B = H.LIFTOFF_BLEND_S;
check(B >= 5 && B <= 40, `a few seconds of climb (${B} s)`);
check(H.liftoffShare(-5) === 0 && H.liftoffShare(0) === 0 && H.liftoffShare(NaN) === 0, 'on the pad and at T0: none of the pixel rule');
check(H.liftoffShare(B) === 1 && H.liftoffShare(B * 3) === 1, `from T+${B} s: all of it`);
let prev = 0, mono = true;
for (let s = 0.25; s <= B; s += 0.25) { const k = H.liftoffShare(s); if (k < prev) mono = false; prev = k; }
check(mono, 'it only grows');
check(H.liftoffShare(1) < 0.02, `a second up it has hardly changed (${H.liftoffShare(1).toFixed(4)})`);
check(Math.abs(H.liftoffShare(B / 2) - 0.5) < 1e-9, 'halfway through, half');

// 2. The size: blended in its log, so no frame jumps, whatever the two sizes are.
const trueS = 7e-5, early = 2e-6; // a 70 m rocket on the Earth's stage, and the pixel rule's altitude cap a few metres up
check(H.blendScale(trueS, early, 0) === trueS && H.blendScale(trueS, early, 1) === early, 'the ends are the two rules');
check(Math.abs(H.blendScale(trueS, early, 0.5) - Math.sqrt(trueS * early)) < 1e-15, 'halfway, the geometric mean');
let worst = 0;
for (let t = 0; t < B + 2; t += 1 / 30) { // a frame at 30 fps
  const a = H.blendScale(trueS, early, H.liftoffShare(t)), b = H.blendScale(trueS, early, H.liftoffShare(t + 1 / 30));
  worst = Math.max(worst, Math.abs(Math.log(b / a)));
}
check(worst < 0.03, `no frame changes the size by more than 3 % (worst ${(100 * (Math.exp(worst) - 1)).toFixed(2)} %); the old jump was ${(trueS / early).toFixed(0)} times`);
check(H.blendScale(0, early, 0.3) === early && H.blendScale(trueS, 0, 0.3) === trueS, 'a size not known: the other');

// 3. Wired.
const src = read('site/js/scene/heroes.js');
check(/entry\.climbK = !entry\.pad \|\| entry\.onPad \? 0 : c\.p && c\.p\.phase === 'ascent' && placeMod \? placeMod\.liftoffShare\(\(tMs - c\.record\.ascent\.t0Ms\) \/ 1000\) : 1;/.test(src), 'the share from the launch\'s own t0, only for a launch that stood on its pad');
check(/entry\.climbK > 0 \? placeMod\.blendScale\(trueS, rule\(\), entry\.climbK\) : trueS/.test(src), 'the size blended between the two rules');
check(/entry\.lift = entry\.footY && entry\.climbK < 1 \? -entry\.footY \* size \* \(1 - entry\.climbK\) : 0;/.test(src), 'its foot leaves the pad by the same share');
check(/entry\.mid = entry\.pad && entry\.climbK < 1 \? entry\.lift \+ entry\.midY \* size : 0;/.test(src) && /entry\.midY = entry\.pad \? \(_spanBox\.min\.y \+ _spanBox\.max\.y\) \/ 2 : 0;/.test(src), 'its drawn middle, whatever the file\'s own origin');
check((read('site/js/main.js').match(/padAim\(record, positionOfRecord\(record\)\)/g) || []).length >= 2, 'followed by its middle whether or not it stands on a world the rig re-teaches (look run 50775804941: at T0 the camera fell to the foot)');
check(/const lift = heroes\.padLift\(record\.id\), k = lift != null \? lift : lowFloor\.aim;/.test(read('site/js/main.js')), 'the camera aims at the drawn stack’s middle as it climbs and shrinks, so it stays in the free band (look run 50753005975 at 390: its base ran under the card)');
check(/\(!entry\.pad \|\| entry\.climbK < 1\)\) placeAt = entry;/.test(src), 'the ground and sky stay through the blend');
check(/obj: entry\.pad \? placeMod\.padHolder\(entry, root\) : entry\.obj, shape: entry\.obj, noShadow: entry\.pad && !entry\.onPad/.test(src), 'held at the pad, the rocket\'s shadow gone with it');
const place0 = read('site/js/scene/siteplace.js');
check(/if \(entry\.onPad\) \{ a\.position\.copy\(entry\.obj\.position\);/.test(place0), 'the holder moves with the rocket only while it is on the pad');
check(!/liftoffShare|blendScale|padHolder/.test(src.replace(/placeMod\.(liftoffShare|blendScale|padHolder)/g, '').replace(/\/\/[^\n]*/g, '')), 'none of it in heroes.js, which the first minute fetches (budgets.yaml after_first_visit_bytes)');
check(/if \(entry\.padAnchor\) \{ root\.remove\(entry\.padAnchor\); M\.disposeModels\(entry\.padAnchor\); \}/.test(src), 'and is put away with the model');
const place = read('site/js/scene/siteplace.js');
check(/const copy = \(site\.shape \|\| site\.obj\)\.clone\(true\);/.test(place) && /if \(site\.noShadow\) \{ g\.u\.uSc\.value\.set\(1e9, 1e9, 1e9, 1\); drawnFor = null; \}/.test(place), 'siteplace.js casts from the rocket and drops the shadow once it has left');
const main = read('site/js/main.js');
check(/: \(\) => padAim\(record, positionOfRecord\(record\)\), spinOf\(/.test(main), 'the camera keeps following it up');

if (failed) { console.log(`liftoff blend: ${failed} failed`); process.exit(1); }
console.log(`liftoff blend ok: real height to the pixel rule over ${B} s of climb, no frame over 3 %, the pad's ground and sky left behind`);
