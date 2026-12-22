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

// 2b. The pad's ground turns with the Earth: a clock jumped from T-60 to T0 leaves it at the pad, not where the pad was a minute ago.
{
  const THREE = await import(pathToFileURL(join(ROOT, 'site/vendor/three.module.min.js')).href);
  let turn = 0; // radians the Earth has turned; the pad is earth-fixed on the x axis, 6.371 units out
  const toScene = (p) => new THREE.Vector3(p.x * Math.cos(turn), 0, -p.x * Math.sin(turn));
  const parent = new THREE.Object3D();
  const obj = new THREE.Object3D(); obj.position.set(6.371 + 3e-5, 0, 0); obj.scale.setScalar(7e-5);
  const entry = { obj, onPad: true, padP: { x: 6.371, frame: 'earth-fixed' } };
  const a = H.padHolder(entry, parent, toScene);
  check(a.visible && Math.abs(a.position.x - (6.371 + 3e-5)) < 1e-12, 'on its pad: the holder where the rocket stands');
  entry.onPad = false; turn = 60 * 7.292e-5; obj.position.set(9, 9, 9);
  H.padHolder(entry, parent, toScene);
  const want = toScene(entry.padP).add(new THREE.Vector3(3e-5, 0, 0));
  check(a.position.distanceTo(want) < 1e-9, `a minute on: the holder at the pad as the Earth has turned it (${(a.position.distanceTo(want) * 1000).toFixed(6)} km off)`);
  const late = { obj: new THREE.Object3D(), onPad: false };
  check(!H.padHolder(late, parent, toScene).visible, 'first drawn after its liftoff: no ground (it never stood on its pad here)');
}

// 2c. Off its pad, no taller than CLIMB_BAND_FILL of the free band, so a phone's top bar never covers its nose.
{
  const F = H.CLIMB_BAND_FILL, f = 1 / Math.tan((50 * Math.PI / 180) / 2), h = 844, d = 0.004, reach = 0.5;
  const drawn = (scale) => (2 * reach * scale / d) * (h / 2) * f;
  check(F > 0.4 && F < H.PAD_BAND_FILL, `a share of the band under the pad's own fill (${F})`);
  check(Math.abs(drawn(H.climbCap(330, reach, d, h, f)) - F * 330) < 1e-6, 'at the cap, that share of a 330 px band (390 px phone, look run 50925615396)');
  check(drawn(H.climbCap(330, reach, d, h, f)) < 0.31 * h, "smaller than the rule's 31 % of the whole view there");
  check(H.climbCap(0, reach, d, h, f) === Infinity && H.climbCap(330, reach, 0, h, f) === Infinity, 'no band or no distance known: no cap');
}

// 2d. Its name clears the stack: placed from the drawn middle (heroes.padLift), not from its foot on the place (ui/labels.js).
{
  const L = await import(pathToFileURL(join(ROOT, 'site/js/ui/labels.js')).href);
  const foot = 600, tall = 280, top = foot - tall, bw = 180, bh = 40; // a 280 px stack on a 390 x 844 phone, as at T0 (look run 50927517961)
  const at = (y) => L.placeLabel({ x: 195, y, r: tall / 2 }, bw, bh, 390, 844);
  const boxBottom = (p) => p.y - 1.4 * bh + bh;
  const mid = at(foot - tall / 2), old = at(foot);
  check(mid.side === 'above' && boxBottom(mid) <= top - L.LABEL_MODEL_GAP + 1e-9, `from the middle: above the nose with a margin (box ends ${boxBottom(mid).toFixed(0)} px, nose at ${top})`);
  check(boxBottom(old) > top, 'from the foot, as before: across the stack');
  const lsrc = read('site/js/ui/labels.js');
  check(/const lift = ctx\.heroes && typeof ctx\.heroes\.padLift === 'function' \? ctx\.heroes\.padLift\(record\.id\) : null;\s+if \(lift > 0\) pos\.addScaledVector\(camera\.up, lift\);/.test(lsrc), 'labels.js lifts the anchor by padLift, along the camera up padAim uses');
  check(lsrc.indexOf('pos.addScaledVector(camera.up, lift)') < lsrc.indexOf('pos.project(camera)'), 'before it is projected');
}

// 2e. The tag (ui/hud.js) goes beside the drawn stack, wrapped to the free side when it would not fit whole, not across it.
{
  const U = await import(pathToFileURL(join(ROOT, 'site/js/ui/hud.js')).href);
  const vw = 390, vh = 844, area = { left: 0, top: 110, right: 390, bottom: 440 }; // a phone: the top bar above, the card's sheet below
  const px = { x: 195, y: 275 }, stack = { w: 14, h: 245 }, tag = { w: 205, h: 66 }; // T+10 at 390 (look run 50927517961)
  const wrap = U.besideWidth(px, stack.w / 2, vw, U.LEADER_PX, U.EDGE_PX, area);
  check(wrap >= U.TAG_BESIDE_MIN_PX && wrap < tag.w, `the three lines wrap to the free side, ${wrap} px`);
  const wrapped = { w: wrap, h: 2 * tag.h };
  const p = U.tagPlacement(px, stack, wrapped, vw, vh, U.LEADER_PX, U.EDGE_PX, area);
  const nudged = U.tagPlacement({ x: px.x + 0.5, y: px.y }, { w: stack.w + 0.6, h: stack.h }, wrapped, vw, vh, U.LEADER_PX, U.EDGE_PX, area);
  check(nudged.side === p.side, 'still beside it when the stack has moved half a pixel since the width was measured');
  const clearX = p.side === 'right' ? p.x >= px.x + stack.w / 2 : p.x + wrapped.w <= px.x - stack.w / 2;
  check((p.side === 'right' || p.side === 'left') && clearX, `beside the stack (${p.side}, x ${p.x.toFixed(0)}), not across it`);
  check(p.vert === 'mid' && Math.abs(p.y + wrapped.h / 2 - px.y) < 1e-9, 'level with the stack\'s middle');
  check(/\.sr-tag\[data-wrap\] \{\s+box-sizing: border-box;/.test(read('site/css/ui.css')), 'its padding inside the wrapped width, or it overruns the side by it');
  const square = U.tagPlacement(px, stack.h, tag, vw, vh, U.LEADER_PX, U.EDGE_PX, area);
  check(square.side === 'centre', 'as before, round a square as tall as the stack: no side fits, so centred over it');
  check(U.besideWidth({ x: 195 }, 150, vw) === 0, 'no side worth wrapping to: 0, placed as before');
  check(U.tagPlacement(px, 40, tag, 1440, 900).x === U.tagPlacement(px, { w: 40, h: 40 }, tag, 1440, 900).x, 'a square box as a number or as { w, h }: the same');
  // On a phone openArea reads the Back button (left) and the top bar's icons (right) as rails: beside the middle the whole width counts.
  const railed = { left: 94, top: 110, right: 280, bottom: 440 };
  check(U.besideWidth(px, stack.w / 2, vw, U.LEADER_PX, U.EDGE_PX, railed) === 0, 'within the railed area no side is free (look run 50935864029)');
  const wide = { left: 0, right: vw, top: railed.top, bottom: railed.bottom };
  check(U.besideWidth(px, stack.w / 2, vw, U.LEADER_PX, U.EDGE_PX, wide) === wrap, 'the whole width beside the middle: the same wrap');
  const panelsHere = [{ left: 14, top: 116, right: 94, bottom: 160 }, { left: 0, top: 440, right: 390, bottom: 844 }];
  check(!U.underPanel(p, wrapped, panelsHere), 'and that place is under no panel');
  check(U.underPanel({ x: 20, y: 120 }, wrapped, panelsHere), 'a place under the Back button is seen as under it');
  const hsrc = read('site/js/ui/hud.js');
  check(/panels = rects\.filter\(\(k\) => k\.right - k\.left < 0\.9 \* vw\);/.test(hsrc), 'checked against the narrow panels only: a phone\'s sheet spans the view and is in the area already (look run 50984738182)');
  check(/if \(!place \|\| place\.side === 'centre' \|\| underPanel\(place, tagSize, panels\)\) place = tagPlacement\(px, stack \|\| \(framing \? side : 0\)/.test(hsrc), 'not beside it: placed as before');
  check(/if \(pad\) _p\.addScaledVector\(cam\.up, lift\);/.test(hsrc) && hsrc.indexOf('if (pad) _p.addScaledVector') < hsrc.indexOf('_view.copy(_p)'), 'the box and the tag from the stack middle, before the projection');
  check(/place = stack \? tagPlacement\(px, stack, tagSize, vw, vh, LEADER_PX, EDGE_PX, wide\) : null;/.test(hsrc), 'the tag placed round the drawn stack');
  check(/\.sr-tag\[data-wrap\] \{[^}]*white-space: normal;/.test(read('site/css/ui.css')), 'the stylesheet lets a wrapped tag wrap');
}

// 3. Wired.
const src = read('site/js/scene/heroes.js');
check(/entry\.climbK = !entry\.pad \|\| entry\.onPad \? 0 : c\.p && c\.p\.phase === 'ascent' && placeMod \? placeMod\.liftoffShare\(\(tMs - c\.record\.ascent\.t0Ms\) \/ 1000\) : 1;/.test(src), 'the share from the launch\'s own t0, only for a launch that stood on its pad');
check(/const rule = \(\) => entry\.pad && placeMod \? Math\.min\(ruled\(\), placeMod\.climbCap\(bandNow, entry\.reach, c\.d, h, f\)\) : ruled\(\);/.test(src), 'the rule capped by the band for a launch off its pad, through the blend and after it');
check(/entry\.climbK > 0 \? placeMod\.blendScale\(trueS, rule\(\), entry\.climbK\) : trueS/.test(src), 'the size blended between the two rules');
check(/entry\.lift = entry\.footY && entry\.climbK < 1 \? -entry\.footY \* size \* \(1 - entry\.climbK\) : 0;/.test(src), 'its foot leaves the pad by the same share');
check(/entry\.mid = entry\.pad && entry\.climbK < 1 \? entry\.lift \+ entry\.midY \* size : 0;/.test(src) && /entry\.midY = entry\.pad \? \(_spanBox\.min\.y \+ _spanBox\.max\.y\) \/ 2 : 0;/.test(src), 'its drawn middle, whatever the file\'s own origin');
check((read('site/js/main.js').match(/padAim\(record, positionOfRecord\(record\)\)/g) || []).length >= 2, 'followed by its middle whether or not it stands on a world the rig re-teaches (look run 50775804941: at T0 the camera fell to the foot)');
check(/const lift = heroes\.padLift\(record\.id\), k = lift != null \? lift : lowFloor\.aim;/.test(read('site/js/main.js')), 'the camera aims at the drawn stack’s middle as it climbs and shrinks, so it stays in the free band (look run 50753005975 at 390: its base ran under the card)');
check(/\(!entry\.pad \|\| entry\.climbK < 1\)\) placeAt = entry;/.test(src), 'the ground and sky stay through the blend');
check(/obj: entry\.pad \? placeMod\.padHolder\(entry, root, toPad\) : entry\.obj, shape: entry\.obj, noShadow: entry\.pad && !entry\.onPad/.test(src), 'held at the pad, the rocket\'s shadow gone with it');
const place0 = read('site/js/scene/siteplace.js');
check(/if \(entry\.onPad\) \{\s+a\.position\.copy\(entry\.obj\.position\);/.test(place0), 'the holder moves with the rocket only while it is on the pad');
check(/if \(entry\.onPad\) entry\.padP = c\.p;/.test(src) && /const toPad = \(p\) => stage\.toScene\(p, p\.frame, simTMs\);/.test(src), "the pad kept earth-fixed and put in the scene at the frame's instant");
check(!/liftoffShare|blendScale|padHolder/.test(src.replace(/placeMod\.(liftoffShare|blendScale|padHolder)/g, '').replace(/\/\/[^\n]*/g, '')), 'none of it in heroes.js, which the first minute fetches (budgets.yaml after_first_visit_bytes)');
check(/if \(entry\.padAnchor\) \{ root\.remove\(entry\.padAnchor\); M\.disposeModels\(entry\.padAnchor\); \}/.test(src), 'and is put away with the model');
const place = read('site/js/scene/siteplace.js');
check(/const copy = \(site\.shape \|\| site\.obj\)\.clone\(true\);/.test(place) && /if \(site\.noShadow\) \{ g\.u\.uSc\.value\.set\(1e9, 1e9, 1e9, 1\); drawnFor = null; \}/.test(place), 'siteplace.js casts from the rocket and drops the shadow once it has left');
const main = read('site/js/main.js');
check(/: \(\) => padAim\(record, positionOfRecord\(record\)\), spinOf\(/.test(main), 'the camera keeps following it up');

if (failed) { console.log(`liftoff blend: ${failed} failed`); process.exit(1); }
console.log(`liftoff blend ok: real height to the pixel rule over ${B} s of climb, no frame over 3 %, the pad's ground and sky left behind`);
