// A launch standing on its pad is met low beside it, at its real height, the ground sites' way (public #1722, #1726): the rule
// (scene/realmodels.js PAD_ARRIVE, scene/siteplace.js onPadNow), the framing it gives at 1440 and at 390, the card's lines by day and by
// night (ui/cards.js sitePlaceLine), and the wiring that keeps a launch in flight, or one with no file, as it was.
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
let failed = 0;
const check = (ok, what) => { if (!ok) { failed++; console.log('FAIL ' + what); } };
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
const imp = (p) => import(pathToFileURL(join(ROOT, p)).href);

const RM = await imp('site/js/scene/realmodels.js');
const P = await imp('site/js/scene/siteplace.js'); // the pad's pure rules live with its ground, out of the first visit
const C = await imp('site/js/ui/cards.js');
const { COPY } = await imp('site/js/copy/en.js');
await imp('site/js/copy/en.later.js'); // COPY.padDrawing, out of the first visit

const DEG = Math.PI / 180;
// Cape Canaveral SLC-40; a liftoff at 17:00 UTC on 21 Dec 2026 (noon there).
const T0 = Date.parse('2026-12-21T17:00:00Z');
function launch(variant, rocket, t0 = T0) {
  const lat = 28.5618, lon = -80.577;
  return {
    id: 'pad-test-' + variant, name: rocket, layer: 'launches', klass: 'rocket', propagator: 'ascent', frame: 'earth-fixed', cls: 'illustrative', epoch: t0,
    meta: { modelVariant: variant, rocket },
    ascent: { t0Ms: t0, durationS: 540, pad: { latRad: lat * DEG, lonRad: lon * DEG, altKm: 0 }, padLatDeg: lat, padLonDeg: lon, targetAltKm: 400, targetInclRad: 51.6 * DEG, orbitAbbrev: 'LEO', orbitClass: 'LEO', azimuthSign: 1 },
  };
}

// 1. The route: a launch file of a measured height stands on its pad and is met low; the rest of the launch entry is as it was.
const f9 = launch('falcon-9', 'Falcon 9 Block 5');
const route = RM.launchModelFor(f9);
check(route && route.file === 'falcon9-launch.glb', 'a Falcon 9 Block 5 launch has its file');
check(route && route.standsOnPad === true && route.spanM === 70, `drawn on its pad at the row's 70 m (${route && route.spanM})`);
check(route && route.arrive === RM.PAD_ARRIVE && route.arrive.spans > 0 && route.arrive.aim > 0, 'and met low by its own height');
check(route && route.keepAttitude && route.keepPlume, 'in flight it keeps the stack\'s attitude and plume');
const ship = RM.launchModelFor(launch('starship', 'Starship V3'));
if (ship) check(ship.spanM > 100 && ship.standsOnPad, `Starship on its pad at its own height (${ship.spanM} m)`);
// No file of its own (the procedural stack): no pad rule, the usual arrival and the pixel rule.
check(RM.launchModelFor(launch('falcon-9', 'Falcon 9 v1.1')) === null, 'a Falcon 9 the file is not keeps the procedural stack');
check(P.onPadNow(launch('falcon-9', 'Falcon 9 v1.1'), null, T0 - 60e3) === false, 'and is never on the pad by this rule');

// 2. When: before liftoff only.
check(P.onPadNow(f9, route, T0 - 15 * 60e3) === true, 'fifteen minutes before liftoff it stands on its pad');
check(P.onPadNow(f9, route, T0 - 3 * 86400e3) === true, 'and days before');
check(P.onPadNow(f9, route, T0 + 40e3) === false, '40 s after liftoff it is in flight: the usual arrival and size');
check(P.onPadNow(f9, route, T0 + 3600e3) === false, 'inserted: the same');
check(P.onPadNow(f9, { ...route, standsOnPad: false }, T0 - 60e3) === false, 'a route that does not stand on a pad: never');
check(P.onPadNow({ ...f9, propagator: 'fixed' }, route, T0 - 60e3) === false, 'a record that is not an ascent: never');
check(P.onPadNow(f9, route, NaN) === false, 'no instant: no');

// 3. The framing at 1440 x 900 and 390 x 844: the camera stands `spans` heights off, looking `aim` of the way up, the 45-degree view
// of scene/renderer.js. The whole stack is in the view, foot to nose, and fills a good part of its height; the camera is above the pad.
{
  const A = RM.PAD_ARRIVE, h = 1, d = A.spans * h, el = A.elevationDeg * DEG;
  const cam = { x: d * Math.cos(el), y: A.aim * h + d * Math.sin(el) };
  // The angle of a point on the stack's axis above the line of sight, which runs `el` down from the camera to the aimed point.
  const angleTo = (px, py) => Math.atan2(py - cam.y, cam.x - px) + el;
  const nose = angleTo(0, h), foot = angleTo(0, 0);
  const halfV = 22.5 * DEG;
  check(cam.y > 0, `the camera is above the pad (${(cam.y * 70).toFixed(0)} m for a Falcon 9)`);
  check(nose < halfV && -foot < halfV, `foot and nose in the view (${(foot / DEG).toFixed(1)} to ${(nose / DEG).toFixed(1)} degrees of 22.5)`);
  const share = (nose - foot) / (2 * halfV);
  check(share >= 0.45 && share <= 0.85, `the stack fills ${Math.round(share * 100)} % of the view's height`);
  check(Math.abs(share - P.PAD_VIEW_SHARE) < 0.03, `siteplace.js PAD_VIEW_SHARE (${P.PAD_VIEW_SHARE}) is that share (${share.toFixed(3)})`);
  // The free band (scene/viewshift.js): a desktop's is most of the view, and the arrival is as PAD_ARRIVE says; a phone's, under the
  // top bar and over the card's sheet, is under half of it, and the camera stands back until the stack fits it.
  check(P.padBandFit(900, 760) === 1, 'at 1440 x 900 the band leaves the distance alone');
  const k390 = P.padBandFit(844, 300);
  check(k390 > 1.5 && Math.abs((P.PAD_VIEW_SHARE / k390) * 844 / 300 - P.PAD_BAND_FILL) < 1e-9, `at 390 x 844 with a 300 px band: ${k390.toFixed(2)} times farther, the stack ${Math.round(P.PAD_BAND_FILL * 100)} % of the band`);
  check(P.padBandFit(844, 0) === 1 && P.padBandFit(0, 300) === 1, 'no band known: as PAD_ARRIVE says');
  // At 390 x 844 the view is narrower, not shorter: the vertical angle is the same, and a stack 3.7 m across at 140 m is well inside it.
  const halfH390 = Math.atan(Math.tan(halfV) * 390 / 844);
  check(Math.atan(3.66 / 2 / (d * 70)) < halfH390 / 4, 'at 390 the stack sits well inside the width');
}

// 4. The card: by day the drawn-ground line, at night that and the dark, honestly; in flight, nothing of this.
{
  const day = C.sitePlaceLine(f9, T0 - 30 * 60e3);
  check(typeof day === 'string' && /illustrative/.test(day) && !/night/.test(day), `by day the ground is said to be illustrative (${day})`);
  const nightT = Date.parse('2026-12-21T05:00:00Z'); // midnight at the Cape
  const night = C.sitePlaceLine(f9, nightT);
  check(typeof night === 'string' && night.includes(COPY.padDrawing.padNight), 'at night the card says it is drawn dark, and names our lamp');
  check(COPY.padDrawing.padNight.includes(COPY.flood ? COPY.flood.on : 'Light it'), 'by the lamp switch\'s own name');
  check(C.sitePlaceLine(f9, T0 + 40e3) === null, 'a launch in flight: no pad line');
  check(C.sitePlaceLine(launch('falcon-9', 'Falcon 9 v1.1'), T0 - 60e3) === null, 'a launch with no file: no pad line');
  check(typeof C.sitePlaceLine(f9, T0 - 1) === 'string' && C.sitePlaceLine(f9, T0) === null, 'the card and the scene agree on the instant');
  check(P.onPadNow(f9, route, T0 - 1) === true && P.onPadNow(f9, route, T0) === false, 'liftoff is the ascent\'s own t0');
  const F = await imp('site/js/scene/framing.js');
  check(Math.abs(C.PAD_NIGHT_SUN_DEG - (90 - Math.acos(F.NIGHT_COS) / DEG)) < 1e-9, 'the card\'s night is the flight\'s (framing.js nightGroundPose: the wide view) and where the drawn day sky ends');
  check(/Fly to it/.test(COPY.padDrawing.padNight) && /whole Earth/.test(COPY.padDrawing.padNight), 'and it says what Fly to it shows then');
  for (const f of readdirSync(join(ROOT, 'site/js/copy')).filter((n) => /^[a-z]{2}\.js$/.test(n))) check(/["']?padNight["']?: ["']/.test(read(`site/js/copy/${f === 'en.js' ? 'en.later.js' : f}`)), `copy/${f} says a pad at night is drawn dark`);
}

// 5. Wired: one path, the ground sites' (no second arrival), and nothing for a launch in flight.
{
  const src = read('site/js/scene/heroes.js');
  check(/entry\.onPad = entry\.pad && stage\.worldId === 'earth' && !!\(c\.p && c\.p\.phase === 'pre'\);/.test(src), 'on the pad by the propagator\'s own phase, each frame');
  check(/const trueS = entry\.climbK >= 1 \? 0 : trueGroundScale\(/.test(src), 'a launch in flight keeps the pixel rule (after the liftoff blend: tests/test_liftoff_blend.mjs)');
  check(/entry\.lift = entry\.footY && entry\.climbK < 1 \? -entry\.footY \* size \* \(1 - entry\.climbK\) : 0;/.test(src) && /if \(entry\.lift && placeMod\) placeMod\.padFoot\(obj, c\.pos, -entry\.lift\);/.test(src), 'its foot on the pad, not its middle, less as it climbs');
  check(/placeAt = entry;/.test(src) && /\(!entry\.pad \|\| entry\.climbK < 1\)\) placeAt = entry;/.test(src), 'the day sky and ground only while it stands there, and through the liftoff blend');
  check(/if \(entry\.pad && !entry\.onPad\) return null;/.test(src), 'lifted off during the flight: the usual arrival stands');
  check(/if \(entry\.pad && !placeMod\) return null;/.test(src), 'no pad arrival before siteplace.js is here: without it the camera looked at the foot (look run 50769139432)');
  check(/\.\.\.\(entry\.pad && placeMod && placeMod\.padArrival\(ctx, bandNow, a, distanceUnits, entry\.spanM \/ 1000 \/ stage\.unitKm\)\)/.test(src), 'the pad\'s arrival fits the free band and aims up the stack; a site\'s is as it was');
  const fake = { renderer: { domElement: { clientHeight: 844 } }, viewShift: { bandHeightPx: () => 300 } };
  const pa = P.padArrival(fake, 0, { aim: 0.5 }, 10, 4);
  check(Math.abs(pa.distanceUnits - 10 * P.padBandFit(844, 300)) < 1e-12 && pa.aimUnits === 2, 'siteplace.js padArrival: the band fit and the aim');
  check(/!r\.standsOnPad \|\| simTMs < \(record\.ascent \|\| \{\}\)\.t0Ms\)/.test(src), 'asked before the flight: only a launch still on its pad wants the low arrival');
  check(/if \(!entry\.pad\) addContactShadow\(clone, entry\.reach\);/.test(src), 'no soft disc under a rocket that will fly');
  const main = read('site/js/main.js');
  check((main.match(/function lowArrival\(/g) || []).length === 1, 'one low arrival, the sites\' own');
  check(/if \(a\.aimUnits > 0 && \+\+steady < 20 && \+\+tries < 600\) \{ requestAnimationFrame\(step\); return; \}/.test(main), 'the pad\'s low move waits for the card\'s sheet to settle (look run 50742542495: the first card on a phone)');
  check(/if \(lowFloor && lowFloor\.aim > 0\) at = padAim\(record, at\);/.test(main), 'the flight in looks halfway up the stack');
  check(/: \(\) => padAim\(record, positionOfRecord\(record\)\), spinOf\(/.test(main), 'and the follow keeps looking there');
  check(/if \(!p \|\| !lowFloor \|\| lowFloor\.record !== record \|\| !\(lowFloor\.aim > 0\)\) return p;/.test(main), 'anything not met low on its pad: its own position, as before');
  const place = read('site/js/scene/siteplace.js');
  check(/mesh\.position\.y = site\.footY \|\| 0;/.test(place) && /\(g\.mid\.y - g\.footY\) \* k/.test(place) && /_cam\.y -= site\.footY \* site\.spanM \/ site\.spanUnits;/.test(place), 'the drawn ground at the rocket\'s foot, its shadow and the camera\'s height measured from there');
  const budgets = read('registry/budgets.yaml');
  check(!/pad-arrival/.test(budgets), 'no budget raised for it');
}

if (failed) { console.log(`pad arrival: ${failed} failed`); process.exit(1); }
console.log('pad arrival ok: a launch on its pad at its real height, met low beside it, lit by day, dark and said so at night; in flight as before');
