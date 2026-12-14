// tests/test_near_turn.mjs -- a hand's turn slows low over the world it looks at (scene/camera.js nearTurnScale).
//
// A drag turned the camera a fixed angle per pixel at any height, so low over a world the ground raced through the
// picture: a thumb's 100 px over the Moon from 1.1 radii swung 1 400 km of ground past. Here the
// turn is scaled by the height over the world, in its radii, from NEAR_TURN_MIN at the ground to the
// old rate at NEAR_TURN_FULL radii up. Held, on the real rig with a stub canvas:
//
//   1. THE SCALE: NEAR_TURN_FULL x height / pivot, between NEAR_TURN_MIN and 1.
//   2. A DRAG over the stage's world (the home view) turns less the lower the camera, and the ground under it crosses
//      the picture at one speed from 1.15 to 2 radii out; from 2 radii out and beyond as before.
//   3. A CHOSEN WORLD on another stage (setSubjectRadius) slows the same way; the follow ending puts it back.
//   4. A TARGET OFF THE CENTRE: a wheel's pan toward the pointer (review of the first draft) still slows low over the
//      world; a site seen from straight over it turns as before; no world at all, as before.
//   5. A TWIST AND A PAD slow as a drag does; the app's own nudges do not.
//   6. THE SEAMS: main.js names a chosen world's drawn radius every tick of its follow, with a flight or without.
//
//   node tests/test_near_turn.mjs
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const THREE = await import(join(ROOT, 'site/vendor/three.module.min.js'));
const C = await import(join(ROOT, 'site/js/scene/camera.js'));
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };

// 1. The scale.
check(C.nearTurnScale(1, 2) === 1 && C.nearTurnScale(9, 10) === 1 && C.nearTurnScale(1, 1) === 1, 'two radii out round a centre, or straight over a site: the old rate');
check(C.nearTurnScale(0.001, 1) === C.NEAR_TURN_MIN && C.NEAR_TURN_MIN > 0.05 && C.NEAR_TURN_MIN < 0.3, `at the ground, NEAR_TURN_MIN (${C.NEAR_TURN_MIN})`);
check(C.nearTurnScale(0.5, 1.5) > C.nearTurnScale(0.3, 1.3) && C.nearTurnScale(0.3, 1.3) > C.nearTurnScale(0.16, 1.16), 'lower, slower');
check(C.nearTurnScale(NaN, 5) === 1 && C.nearTurnScale(1, 0) === 1, 'no height or no pivot: the old rate');

const stub = () => {
  const on = new Map();
  return { style: {}, clientWidth: 800, clientHeight: 600,
    addEventListener(k, fn) { if (!on.has(k)) on.set(k, []); on.get(k).push(fn); }, removeEventListener() {},
    dispatchEvent() { return true; }, setPointerCapture() {}, releasePointerCapture() {},
    getBoundingClientRect() { return { left: 0, top: 0, width: 800, height: 600 }; },
    fire(k, e) { for (const fn of on.get(k) || []) fn({ preventDefault() {}, ...e }); } };
};
const run = (rig, s) => { for (let t = 0; t < s; t += 1 / 30) rig.update(1 / 30); };
/** The azimuth a 100 px drag turns, with the camera `d` from `target`, the world of radius 1 at the origin. */
function turnOf(d, { target = { x: 0, y: 0, z: 0 }, worldRadius = 1, subject = 0 } = {}) {
  const dom = stub();
  const cam = new THREE.PerspectiveCamera(50, 800 / 600, 1e-4, 1e9);
  const rig = C.createCameraRig(cam, dom, { worldRadius, keyTarget: null, minDistance: 1e-4 });
  rig.flyTo({ targetScene: target, distance: d, polar: Math.PI / 2, azimuth: 0, ms: 0 });
  rig.update(0.1);
  if (subject) rig.setSubjectRadius(subject);
  const az0 = rig.state.azimuth;
  dom.fire('pointerdown', { pointerId: 1, pointerType: 'touch', clientX: 400, clientY: 300 });
  for (let x = 410; x <= 500; x += 10) dom.fire('pointermove', { pointerId: 1, pointerType: 'touch', clientX: x, clientY: 300, buttons: 1 });
  dom.fire('pointerup', { pointerId: 1, pointerType: 'touch', clientX: 500, clientY: 300 });
  run(rig, 2);
  return { turn: Math.abs(rig.state.azimuth - az0), rig };
}

// 2. Over the stage's world.
{
  const far = turnOf(3).turn;
  const old = turnOf(3, { worldRadius: 0 }).turn;
  check(far > 0 && Math.abs(far / old - 1) < 1e-6 && Math.abs(turnOf(2).turn / old - 1) < 1e-3, `from 2 and 3 radii out a drag turns as before (${far.toFixed(4)} rad)`);
  const ds = [1.15, 1.3, 1.6, 2];
  const turns = ds.map((d) => turnOf(d).turn);
  check(turns.every((t, i) => i === 0 || t > turns[i - 1]), `lower, the same drag turns less (${turns.map((t) => t.toFixed(3)).join(', ')} rad)`);
  // The camera moves turn x d; the ground below, seen from the height h = d - 1, sweeps turn x d / h through the picture.
  const crossing = ds.map((d, i) => (turns[i] * d) / (d - 1));
  const spread = Math.max(...crossing) / Math.min(...crossing);
  const before = ds.map((d) => (old * d) / (d - 1));
  const spreadBefore = Math.max(...before) / Math.min(...before);
  check(spread < 1.05, `the ground crosses the picture at nearly one speed from 1.15 to 2 radii (spread ${spread.toFixed(2)}, before ${spreadBefore.toFixed(2)})`);
  check(turns[0] / old < 0.3, `at 1.15 radii a drag turns ${(100 * turns[0] / old).toFixed(0)} % of what it did`);
}

// 3. A chosen world on another stage.
{
  const at = { x: 50, y: 0, z: 0 };
  const plain = turnOf(1.2, { target: at, worldRadius: 0.5 }).turn;
  const { turn: chosen, rig } = turnOf(1.2, { target: at, worldRadius: 0.5, subject: 1 });
  check(Math.abs(plain - turnOf(1.2, { target: at, worldRadius: 0 }).turn) < 1e-9, 'a target far from the stage world turns as before');
  check(chosen < plain * 0.4, `a chosen world (setSubjectRadius) slows it (${chosen.toFixed(4)} against ${plain.toFixed(4)} rad)`);
  rig.stopFollow();
  check(rig.state.subjectRadius === 0, 'the follow ending puts the subject down');
  rig.setSubjectRadius(2); rig.follow(() => at);
  check(rig.state.subjectRadius === 0, 'and a new follow starts without one');
}

// 4. Off the centre: a wheel's pan toward the pointer moves the target off the world's centre.
{
  const old = turnOf(3, { worldRadius: 0 }).turn;
  // The target 0.02 radii off the centre, the camera 1.12 from it: still 0.1 radii over the ground.
  const panned = turnOf(1.12, { target: { x: 0, y: 0.02, z: 0 } }).turn;
  check(panned < old * 0.3, `a wheel's pan off the centre still slows low over the world (${(100 * panned / old).toFixed(0)} %, review)`);
  // A site on the ground at (0, 1, 0), the camera 0.05 radii straight over it: the ground does not race, as before.
  const dom = stub();
  const cam = new THREE.PerspectiveCamera(50, 800 / 600, 1e-4, 1e9);
  const rig = C.createCameraRig(cam, dom, { worldRadius: 1, keyTarget: null, minDistance: 1e-4 });
  rig.flyTo({ targetScene: { x: 0, y: 1, z: 0 }, distance: 0.05, polar: 0.01, azimuth: 0, ms: 0 });
  rig.update(0.1);
  const az0 = rig.state.azimuth;
  dom.fire('pointerdown', { pointerId: 1, pointerType: 'touch', clientX: 400, clientY: 300 });
  for (let x = 410; x <= 500; x += 10) dom.fire('pointermove', { pointerId: 1, pointerType: 'touch', clientX: x, clientY: 300, buttons: 1 });
  dom.fire('pointerup', { pointerId: 1, pointerType: 'touch', clientX: 500, clientY: 300 });
  run(rig, 2);
  const site = Math.abs(rig.state.azimuth - az0);
  check(Math.abs(site / old - 1) < 0.02, `a site seen from straight over it turns as before (${(100 * site / old).toFixed(0)} %)`);
}

// 5. A twist and a pad.
{
  const make = () => {
    const dom = stub();
    const cam = new THREE.PerspectiveCamera(50, 800 / 600, 1e-4, 1e9);
    const rig = C.createCameraRig(cam, dom, { worldRadius: 1, keyTarget: null, minDistance: 1e-4 });
    rig.flyTo({ targetScene: { x: 0, y: 0, z: 0 }, distance: 1.1, polar: Math.PI / 2, azimuth: 0, ms: 0 });
    rig.update(0.1);
    return rig;
  };
  let rig = make(); let az0 = rig.state.azimuth;
  rig.nudge(0.1, 0, 0, 0, 'pad'); run(rig, 2);
  const pad = Math.abs(rig.state.azimuth - az0);
  rig = make(); az0 = rig.state.azimuth;
  rig.nudge(0.1, 0, 0, 0); run(rig, 2);
  const app = Math.abs(rig.state.azimuth - az0);
  check(pad < app * 0.3 && Math.abs(app - 0.1) < 0.01, `a pad's turn slows low over the world (${pad.toFixed(3)} rad), the app's own nudge does not (${app.toFixed(3)})`);
  const cam = readFileSync(join(ROOT, 'site/js/scene/camera.js'), 'utf8');
  check(/dAz -= twist \* handTurn\(\);/.test(cam), 'a two-finger twist slows as a drag does');
}

// 6. The seams.
const main = readFileSync(join(ROOT, 'site/js/main.js'), 'utf8');
check(/\? \(\) => \{ cameraRig\.setSubjectRadius\(worlds\.drawnRadiusUnits\(record\.id\)\); return positionOfRecord\(record\); \}/.test(main),
  "main.js names a chosen world's drawn radius every tick of its follow");
check((main.match(/cameraRig\.setSubjectRadius\(worlds\.drawnRadiusUnits\(record\.id\)\)/g) || []).length === 2, 'with a flight, and without one (Undo, an event step: review)');
const cam = readFileSync(join(ROOT, 'site/js/scene/camera.js'), 'utf8');
check(/dAz \+= az \* KEY_ORBIT_RAD_PER_S \* dts \* k;/.test(cam), 'the arrow keys slow the same way');

if (problems.length) { console.error(problems.map((p) => `FAIL ${p}`).join('\n')); process.exit(1); }
console.log('near turn ok: a drag low over a world turns less, so its ground crosses the picture at one speed; from two radii out, or straight over a site, as before');
