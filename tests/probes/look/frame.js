// frame: "Turn with it" (internal #668, scene/frame.js). The Earth selected, then an hour of clock a second for eight
// seconds, twice: first as the map has always been (still against the stars: the ground turns away under the camera),
// then with the card's switch pressed (the camera turns with the Earth: the same ground stays under it). The ground
// under the camera is measured as the longitude, in the Earth's own axes, of the line from its centre to the camera.
look.probe = 'frame';
const out = {};
if (!(await go('earth', '1-earth', 9000, 'the Earth selected, still against the stars'))) return finish({ fail: 'no Earth record' });
const mesh = sr.worlds.meshFor('earth');
/** The east longitude under the camera, degrees, in the Earth's own (turning) axes. */
const under = () => {
  mesh.updateMatrixWorld(true);
  const inv = mesh.matrixWorld.clone().invert();
  const p = sr.camera.position.clone().applyMatrix4(inv);
  return (Math.atan2(-p.z, p.x) * 180) / Math.PI;
};
const turn = (a, b) => Math.abs((((b - a) % 360) + 540) % 360 - 180);
const run = async (ms) => { sr.clock.setRate(3600); await sleep(ms); sr.clock.setRate(1); await sleep(1500); };
// 1. still against the stars (the default)
out.frameBefore = sr.frame();
// what the Earth turned meanwhile, from the clock: 15.041 degrees an hour (a sidereal day is 23.934 h)
const EARTH_DEG_H = 360 / 23.9345;
let t0 = sr.clock.now(), g0 = under(); await run(8000); let g1 = under();
out.inertialTurnDeg = Math.round(turn(g0, g1) * 10) / 10;
out.inertialClockH = Math.round((sr.clock.now() - t0) / 36e3) / 100;
out.inertialWantDeg = Math.round(turn(0, out.inertialClockH * EARTH_DEG_H) * 10) / 10;
await shot('2-inertial', `still against the stars: the ground under the camera moved ${out.inertialTurnDeg} degrees`);
// 2. the card's switch, pressed as a visitor presses it
const btn = document.querySelector('[data-action="frame"]');
out.switchOnCard = !!btn;
if (btn) btn.click(); else sr.setFrame('body');
await sleep(500);
out.pressed = btn ? btn.getAttribute('aria-pressed') : null;
out.frameAfter = sr.frame();
await shot('3-switch', 'the card with Turn with it pressed');
t0 = sr.clock.now(); g0 = under(); await run(8000); g1 = under();
out.bodyTurnDeg = Math.round(turn(g0, g1) * 10) / 10;
out.bodyClockH = Math.round((sr.clock.now() - t0) / 36e3) / 100;
out.bodyEarthDeg = Math.round(turn(0, out.bodyClockH * EARTH_DEG_H) * 10) / 10;
await shot('4-body', `turning with the Earth: the ground under the camera moved ${out.bodyTurnDeg} degrees`);
// back, so a later look starts from the default
if (btn) btn.click(); else sr.setFrame('inertial');
out.frameEnd = sr.frame();
const bad = [];
if (out.frameBefore !== 'inertial') bad.push('not inertial by default');
if (!out.switchOnCard) bad.push('no switch on the Earth card');
if (out.pressed !== 'true' || out.frameAfter !== 'body') bad.push('the switch did not set the body frame');
// still against the stars, the ground moves as the Earth turns; turning with it, it hardly moves while the Earth turns as much
if (!(out.inertialWantDeg > 5) || Math.abs(out.inertialTurnDeg - out.inertialWantDeg) > 0.15 * out.inertialWantDeg + 1) bad.push(`still against the stars, the ground moved ${out.inertialTurnDeg} degrees while the Earth turned ${out.inertialWantDeg}`);
if (!(out.bodyEarthDeg > 5) || out.bodyTurnDeg > 0.1 * out.bodyEarthDeg + 0.5) bad.push(`turning with the Earth, the ground moved ${out.bodyTurnDeg} degrees while the Earth turned ${out.bodyEarthDeg}`);
if (out.frameEnd !== 'inertial') bad.push('pressing again did not give the default back');
if (bad.length) out.fail = bad.join('; ');
return finish(out);
