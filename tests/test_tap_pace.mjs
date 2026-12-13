// tests/test_tap_pace.mjs -- a tap or a search flies a long hop paced by distance (ui/driftplan.js tapPath; the Gaia Sky
// study, REPORT.md item 2).
//
// A selection flew 900 ms whatever the distance: a satellite to its neighbour and the Earth to Mars were the same move,
// and the long ones were a smear. The drift's flights were already paced by what the eye sees (tests/test_drift_pace.mjs);
// a visitor's own choice now flies the same curve, with tighter bounds, because whoever tapped is waiting for an answer.
// Measured here on the real camera rig (tests/helpers/drift_flights.mjs), a sixtieth of a second at a time:
//
//   1. THE CAUSE: at 900 ms a long hop changes the picture's scale many times e a second.
//   2. A SHORT HOP IS AS IT WAS: tapPath gives null, and the selection flies its 900 ms.
//   3. A LONGER HOP TAKES LONGER, never less than TAP_MS[0] nor more than TAP_MS[1], and lands where the 900 ms one did.
//   4. IT IS THE DRIFT'S CURVE IN TAP_SHARE OF ITS TIME: far gentler than it was, the order of the distances kept.
//   5. THE SEAMS: main.js hands tapPath to the rig for a visitor's own choice and nothing else; the planner stays off the
//      first visit; search, the Next list and the card's Fly to it ask for it.
//
//   node tests/test_tap_pace.mjs [--table]
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const P = await import(join(ROOT, 'site/js/ui/driftplan.js'));
const F = await import(join(ROOT, 'tests/helpers/drift_flights.mjs'));
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };
const table = process.argv.includes('--table');

const before = () => ({ ms: 900 });
const after = () => ({ ms: 900, path: (info) => P.tapPath(info) });

check(P.TAP_MS[0] > 900 && P.TAP_MS[1] <= 12000, `the tap's bounds are above the old 900 ms and under 12 s (${P.TAP_MS})`);

const rows = [];
let gentler = 0;
for (const hop of F.HOPS) {
  const a = F.fly(hop, before);
  const b = F.fly(hop, after);
  rows.push({ hop, a, b });
  check(a.landed && b.landed, `${hop.name}: both flights land`);
  const same = a.end.target.every((v, i) => Math.abs(v - b.end.target[i]) <= 1e-6 * Math.max(1, Math.abs(v)))
    && Math.abs(a.end.distance / b.end.distance - 1) < 1e-6;
  check(same, `${hop.name}: the paced flight lands where the 900 ms one did`);
  if (hop.klass === 'short') {
    check(Math.abs(b.seconds - a.seconds) < 1 / 30, `${hop.name}: a short hop flies its 900 ms as before (${b.seconds.toFixed(2)} s)`);
    continue;
  }
  check(a.loomPerS > 2.5, `${hop.name}: the cause, at 900 ms the scale changed ${a.loomPerS.toFixed(1)} times e a second`);
  check(b.seconds >= P.TAP_MS[0] / 1000 - 0.05 && b.seconds <= P.TAP_MS[1] / 1000 + 0.05, `${hop.name}: ${b.seconds.toFixed(2)} s, inside the tap's bounds`);
  check(b.loomPerS < a.loomPerS / 10, `${hop.name}: the scale changes at least ten times slower (${a.loomPerS.toFixed(1)} -> ${b.loomPerS.toFixed(1)} e/s)`);
  check(b.jump < 0.5, `${hop.name}: no frame jumps (largest step ${b.jump.toFixed(2)} of the distance to the nearer body)`);
  if (hop.world > 0) check(b.pushed === 0, `${hop.name}: the curve never goes through the Earth (${b.pushed} frames pushed off it)`);
  if (b.seconds < P.TAP_MS[1] / 1000 - 0.05) gentler += 1;
}
// The length grows with the distance: the Moon, then Mars, then Neptune.
const secs = (name) => rows.find((r) => r.hop.name.startsWith(name)).b.seconds;
check(secs('the station to the Moon') < secs('the station to Mars') + 1e-9 && secs('the station to Mars') <= secs('Mercury to Neptune') + 1e-9,
  'the farther the hop, the longer the flight');
check(gentler >= 2, `the Moon and Saturn's hop come in under the ceiling, so lengths still differ by distance (${gentler})`);
check(P.TAP_MS[1] <= 5000 && secs('the station to the Moon') < 4.5, `about four seconds to the Moon, five at most to anywhere (lead's review, #1698): ${secs('the station to the Moon').toFixed(1)} s`);

// Any input on the way lands a paced flight at once (lead's review, #1698): flyTo's finishOnInput, on the real rig.
{
  const THREE = await import(join(ROOT, 'site/vendor/three.module.min.js'));
  const { createCameraRig } = await import(join(ROOT, 'site/js/scene/camera.js'));
  const stub = () => {
    const on = new Map();
    return { style: {}, clientWidth: 800, clientHeight: 600,
      addEventListener(k, fn) { if (!on.has(k)) on.set(k, []); on.get(k).push(fn); }, removeEventListener() {},
      dispatchEvent() { return true; }, setPointerCapture() {}, releasePointerCapture() {},
      getBoundingClientRect() { return { left: 0, top: 0, width: 800, height: 600 }; },
      fire(k, e) { for (const fn of on.get(k) || []) fn({ preventDefault() {}, ...e }); } };
  };
  const flyHalf = (finishOnInput) => {
    const dom = stub();
    const cam = new THREE.PerspectiveCamera(50, 800 / 600, 1e-4, 1e12);
    const rig = createCameraRig(cam, dom, { worldRadius: 0, keyTarget: null, minDistance: 1e-6 });
    rig.flyTo({ targetScene: { x: 0, y: 0, z: 0 }, distance: 10, ms: 0 });
    rig.update(0.1);
    let how = null;
    const to = { x: 1e6, y: 0, z: 0 };
    rig.flyTo({ targetScene: to, distance: 5, ms: 900, path: (info) => P.tapPath(info), finishOnInput, onArrive: (r) => { how = r; }, onCancel: (r) => { how = r; } });
    for (let i = 0; i < 60; i++) rig.update(1 / 60); // a second of a several-second flight
    const midway = rig.state.flying;
    dom.fire('pointerdown', { pointerId: 1, pointerType: 'touch', clientX: 400, clientY: 300 });
    dom.fire('pointermove', { pointerId: 1, pointerType: 'touch', clientX: 440, clientY: 300, buttons: 1 });
    dom.fire('pointerup', { pointerId: 1, pointerType: 'touch', clientX: 440, clientY: 300 });
    const s = rig.saveState();
    return { midway, how, flying: rig.state.flying, target: s.target, distance: s.distance, rig };
  };
  const a = flyHalf(true);
  check(a.midway, 'the paced flight was still on its way when the hand came');
  check(!a.flying && a.how === 'done' && Math.abs(a.target.x - 1e6) < 1 && Math.abs(a.distance - 5) < 1e-3,
    `a drag on the way lands it at once at its destination, as arrived (${a.how}, target x ${a.target.x.toFixed(0)}, distance ${a.distance.toFixed(3)})`);
  const b = flyHalf(false);
  check(!b.flying && b.how === 'cancelled' && b.target.x < 1e6 - 1, 'without finishOnInput a flight ends where it is, as before');
  const c = flyHalf(true);
  c.rig.flyTo({ targetScene: { x: 0, y: 0, z: 0 }, distance: 10, ms: 0 });
  check(c.rig.finishFlight() === false, 'finishFlight with nothing flying does nothing');
}


// The seams.
const main = readFileSync(join(ROOT, 'site/js/main.js'), 'utf8');
check(/const paced = opts\.paced === true \|\| opts\.from === 'pick';/.test(main), "main.js: a tap (from: 'pick') or a caller's paced: true is a paced selection");
check(/const tapPath = paced && !flight \? wantFlightPlan\(\) : null;/.test(main), 'main.js: only a paced selection without a shot of its own asks for the curve');
check(/hopTo\(hit, undefined, undefined, true\)/.test(main), 'main.js: a double tap keeps the paced flight (review of the first draft)');
check(/!\(paced && cameraRig\.state\.flying\)\) flyToRecord/.test(main), "main.js: a star's late width does not restart a paced flight mid-way");
check(/tapPath \? \{ path: tapPath, finishOnInput: true \}/.test(main), "main.js: a paced selection's flight finishes on any input");
check(/if \(paced && record && record === selected && cameraRig\.state\.flying && cameraRig\.finishFlight\(\)\) return;/.test(main), 'main.js: chosen again on the way (a second tap), there at once');
check(/via \? \{ path: via \} : tapPath \? \{ path: tapPath, finishOnInput: true \} : \{\}/.test(main), "main.js: the deep sky's own route through a parent comes first");
check(!/^import[^;]*driftplan/m.test(main) && /import\('\.\/ui\/driftplan\.js'\)/.test(main), 'main.js: the planner is imported lazily, off the first visit');
check(/afterFirstVisit\(FLIGHTPLAN_IMPORT_MS, \(\) => wantFlightPlan\(\)\)/.test(main) && Number((main.match(/const FLIGHTPLAN_IMPORT_MS = (\d+)/) || [])[1]) > 60000,
  "main.js: without a gesture, fetched only after the first minute the byte budget counts");
check(/for \(const kind of \['pointerdown', 'keydown', 'focusin'\]\) window\.addEventListener\(kind, \(\) => wantFlightPlan\(\), \{ once: true/.test(main),
  "main.js: and at the visitor's first touch, key or focus, before a tap's click or a search's result");
for (const [file, re] of [
  ['site/js/ui/search.js', /ctx\.select\(record, \{ paced: true \}\)/],
  ['site/js/ui/searchrows.js', /ctx\.select\(have, \{ paced: true \}\)/],
  ['site/js/ui/next.js', /ctx\.select\(item\.record, \{ paced: true \}\)/],
  ['site/js/ui/cards.js', /ctx\.flyToRecord\(record, 800, null, true\)/],
]) check(re.test(readFileSync(join(ROOT, file), 'utf8')), `${file} asks for a paced flight`);

if (table) {
  console.log('| hop | before: s, scale e/s, sweep deg/s | after: s, scale e/s, sweep deg/s |\n|---|---|---|');
  for (const { hop, a, b } of rows) {
    console.log(`| ${hop.name} | ${a.seconds.toFixed(1)}, ${a.loomPerS.toFixed(1)}, ${a.sweepDegS.toFixed(0)} | ${b.seconds.toFixed(1)}, ${b.loomPerS.toFixed(1)}, ${b.sweepDegS.toFixed(0)} |`);
  }
}
if (problems.length) { console.error(problems.map((p) => `FAIL ${p}`).join('\n')); process.exit(1); }
console.log(`tap pace ok: short hops fly 900 ms as before; longer ones ${P.TAP_MS[0] / 1000} to ${P.TAP_MS[1] / 1000} s, paced by distance, landing where they did`);
