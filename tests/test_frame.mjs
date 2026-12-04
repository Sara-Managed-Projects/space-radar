// tests/test_frame.mjs -- the frame kept round a followed world (internal #668; scene/frame.js, scene/camera.js).
//
//   node tests/test_frame.mjs
//
// Inertial, the default, holds the camera still against the stars while the world turns under it; body turns the
// camera with the world, so the ground under it stays. Played with the app's own rig over 300 frames, the world
// turning a little each frame, followed the way main.js follows it (update, the world placed, refollow).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const JS = join(ROOT, 'site/js');
const THREE = await import(join(ROOT, 'site/vendor/three.module.min.js'));
const { readFrame, writeFrame, spinStep, rotate, MAX_STEP, FRAME_KEY } = await import(join(JS, 'scene/frame.js'));
const { createCameraRig } = await import(join(JS, 'scene/camera.js'));
let n = 0;
const ok = (c, m) => { assert.ok(c, m); n++; };
const near = (a, b, e, m) => ok(Math.abs(a - b) <= e, `${m}: ${a} is not ${b} within ${e}`);

// 1. the choice: the address, then this device, then inertial; a bad stored value is inertial; storage may throw
const mem = () => { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)) }; };
const s = mem();
ok(readFrame(s, '') === 'inertial', 'inertial by default');
writeFrame(s, 'body'); ok(s.getItem(FRAME_KEY) === 'body' && readFrame(s, '') === 'body', 'kept on this device');
ok(readFrame(s, '?x=1&frame=inertial') === 'inertial' && readFrame(mem(), '?frame=body') === 'body', 'the address wins');
writeFrame(s, 'nonsense'); ok(readFrame(s, '') === 'inertial', 'only the two frames');
ok(readFrame({ getItem() { throw new Error('private'); } }, '') === 'inertial', 'a storage that throws');
ok(readFrame(null, '?frame=sideways') === 'inertial', 'an unknown frame in the address');

// 2. the step: the offset turned by now * before^-1; nothing for no turn; a jump is not followed
const aboutZ = (a) => ({ x: 0, y: 0, z: Math.sin(a / 2), w: Math.cos(a / 2) });
{ const o = spinStep(aboutZ(0.2), aboutZ(0.3), { x: 1, y: 0, z: 0 }); near(o.x, Math.cos(0.1), 1e-12, 'x after 0.1 rad'); near(o.y, Math.sin(0.1), 1e-12, 'y after 0.1 rad'); near(o.z, 0, 1e-12, 'z stays'); }
{ const v = { x: 0.3, y: -2, z: 5 }; ok(spinStep(aboutZ(1), aboutZ(1), v) === v, 'no turn, the same offset'); }
{ const v = { x: 1, y: 0, z: 0 }; ok(spinStep(aboutZ(0), aboutZ(MAX_STEP * 1.5), v) === v, 'a jump of the clock is not followed'); }
{ const q = { x: 0.2, y: -0.4, z: 0.1, w: Math.sqrt(1 - 0.21) }, v = { x: 1, y: 2, z: 3 }, r = rotate(q, v); near(Math.hypot(r.x, r.y, r.z), Math.hypot(1, 2, 3), 1e-12, 'a rotation keeps length'); }
// the sign of a quaternion does not matter (q and -q are one turn)
{ const neg = (q) => ({ x: -q.x, y: -q.y, z: -q.z, w: -q.w }); const a = spinStep(aboutZ(0.2), aboutZ(0.3), { x: 1, y: 0, z: 0 }), b = spinStep(aboutZ(0.2), neg(aboutZ(0.3)), { x: 1, y: 0, z: 0 }); near(a.x, b.x, 1e-12, 'q and -q'); near(a.y, b.y, 1e-12, 'q and -q'); }

// 3. the rig, as main.js drives it: a world at the origin turning about its own axis (+Z, the stage's up) 0.004 rad a frame
function play(frame, tilt = 0) {
  const cam = new THREE.PerspectiveCamera(50, 1440 / 900, 1e-4, 1e9);
  cam.up.set(0, 0, 1); cam.position.set(30, 0, 5);
  const rig = createCameraRig(cam, null);
  rig.setWorldCentre({ x: 0, y: 0, z: 0 }); rig.setWorldRadius(6.371);
  rig.setFrame(frame);
  const world = new THREE.Object3D(); world.rotation.x = tilt;
  const spin = new THREE.Object3D(); world.add(spin);
  const centre = new THREE.Vector3(), q = new THREE.Quaternion();
  rig.flyTo({ targetScene: centre, distance: 30, ms: 0 });
  rig.follow(() => centre, () => { world.updateMatrixWorld(true); return spin.getWorldQuaternion(q); });
  const step = 0.004, frames = 300;
  // where on the ground the camera looks down from: the camera's direction, in the world's own (turning) axes
  const ground = () => { world.updateMatrixWorld(true); const d = cam.position.clone().normalize(); return d.applyQuaternion(spin.getWorldQuaternion(new THREE.Quaternion()).invert()); };
  rig.update(1 / 60); spin.rotation.z = 0; rig.refollow();
  const g0 = ground(), p0 = cam.position.clone();
  for (let i = 1; i <= frames; i++) { rig.update(1 / 60); spin.rotation.z = i * step; rig.refollow(); }
  // turns measured as azimuth about the world's axis: in the world's own axes for the ground, in the tilted axis for the camera
  const az = (v) => Math.atan2(v.y, v.x), wrap = (a) => Math.abs(Math.atan2(Math.sin(a), Math.cos(a)));
  const inAxis = (v) => v.clone().applyQuaternion(world.getWorldQuaternion(new THREE.Quaternion()).invert());
  return { rig, turned: wrap(az(ground()) - az(g0)), moved: wrap(az(inAxis(cam.position)) - az(inAxis(p0))), want: step * frames };
}
{ const r = play('inertial'); near(r.moved, 0, 1e-6, 'inertial: the camera holds still against the stars'); near(r.turned, r.want, 0.05 * r.want, 'inertial: the ground turns away under it'); ok(r.rig.state.frame === 'inertial', 'state says inertial'); }
{ const r = play('body'); near(r.turned, 0, 1e-3, 'body: the same ground stays under the camera'); near(r.moved, r.want, 0.05 * r.want, 'body: the camera turns with the world'); ok(r.rig.state.frame === 'body', 'state says body'); }
{ const r = play('body', 0.4); near(r.turned, 0, 2e-3, 'body, on a tilted axis: the same ground stays'); }
// a follow without a spin (a satellite, a star) is not changed by the body frame
{
  const cam = new THREE.PerspectiveCamera(50, 1.6, 1e-4, 1e9); cam.up.set(0, 0, 1); cam.position.set(30, 0, 5);
  const rig = createCameraRig(cam, null); rig.setFrame('body'); const c = new THREE.Vector3();
  rig.flyTo({ targetScene: c, distance: 30, ms: 0 }); rig.follow(() => c); rig.update(1 / 60); const p0 = cam.position.clone();
  for (let i = 0; i < 60; i++) { rig.update(1 / 60); rig.refollow(); }
  near(p0.distanceTo(cam.position), 0, 1e-9, 'no spin given, nothing turns');
}

// 4. the wiring, read: main.js passes the world's spin to both follows; the card has the switch; the words fit
const main = readFileSync(join(JS, 'main.js'), 'utf8'), cards = readFileSync(join(JS, 'ui/cards.js'), 'utf8'), later = readFileSync(join(JS, 'copy/en.later.js'), 'utf8');
ok((main.match(/spinOf\(/g) || []).length === 2, 'main.js gives the spin to its follows');
ok(/cameraRig\.setFrame\(readFrame\(/.test(main) && /setFrame: \(f\) => \{ writeFrame\(/.test(main), 'the choice is read at boot and kept when changed');
ok(/export function frameControl/.test(cards) && /data-action', 'frame'/.test(cards) && /aria-pressed/.test(cards), 'the card has the switch, pressed state as an attribute');
const label = /frame: \{\s*label: '([^']+)'/.exec(later);
ok(label && label[1].length <= 60, 'the switch has a short label');
console.log(`frame: ${n} checks ok`);
