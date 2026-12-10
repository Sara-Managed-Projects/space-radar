// tests/test_pulsar_beams.mjs -- a pulsar's lighthouse beams (scene/pulsars.js, the stars-next package): the measured spin axes of
// the Crab and Vela pulsars put on the sky the way the papers measure them, a beam pointing at the camera when the blink peaks,
// still under reduced motion, one quad per pulsar.
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const P = await import(join(ROOT, 'site/js/scene/pulsars.js'));
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };
const DEG = Math.PI / 180, OB = 23.4392911 * DEG;
// an equatorial direction (ra, dec) in the sun-inertial (ecliptic) axes
const ecl = (raDeg, decDeg) => { const ra = raDeg * DEG, dec = decDeg * DEG; const q = [Math.cos(dec) * Math.cos(ra), Math.cos(dec) * Math.sin(ra), Math.sin(dec)]; return { x: q[0], y: q[1] * Math.cos(OB) + q[2] * Math.sin(OB), z: -q[1] * Math.sin(OB) + q[2] * Math.cos(OB) }; };
const dot = (a, b) => a.x * b.x + a.y * b.y + a.z * b.z;
const u = ecl(83.633, 22.0145); // the Crab
const a = P.spinAxis(u, 126.31, 63.03);
check(Math.abs(Math.hypot(a.x, a.y, a.z) - 1) < 1e-9, 'a unit vector');
check(Math.abs(Math.acos(dot(a, u)) / DEG - 63.03) < 1e-6, `the axis is 63.03 degrees from the line of sight (${(Math.acos(dot(a, u)) / DEG).toFixed(3)})`);
// its position angle on the sky: east of north, from the north and east of the pulsar's direction
{
  const north = ecl(83.633, 22.0145 + 0.01), east = ecl(83.633 + 0.01 / Math.cos(22.0145 * DEG), 22.0145);
  const n = { x: north.x - u.x, y: north.y - u.y, z: north.z - u.z }, e = { x: east.x - u.x, y: east.y - u.y, z: east.z - u.z };
  const pa = (Math.atan2(dot(a, e) / Math.hypot(e.x, e.y, e.z), dot(a, n) / Math.hypot(n.x, n.y, n.z)) / DEG + 360) % 360;
  check(Math.abs(pa - 126.31) < 0.05, `the axis lies at position angle 126.31 east of north (${pa.toFixed(2)})`);
}
check(P.MAG_TILT_DEG > 0 && P.MAG_TILT_DEG < 90 && P.BEAM_PX_SELECTED > P.BEAM_PX, 'a tilted magnetic axis; the selected pulsar\'s beams longer');
const src = readFileSync(join(ROOT, 'site/js/scene/pulsars.js'), 'utf8');
check(/steady \? 0\.3 :/.test(src), 'still under reduced motion, turned so that neither beam points at the camera');
check(/uTime\.value \/ b\.row\.shownS/.test(src), 'the beams turn at the blink\'s shown period, in the blink\'s phase');
check(!/spike|bloom|EffectComposer/i.test(src.replace(/\/\/.*$/gm, '')), 'no post-processing');
const ex = readFileSync(join(ROOT, 'registry/exotics.yaml'), 'utf8');
check(/spin_axis: \{pa_deg: 126\.31, incl_deg: 63\.03\}/.test(ex) && /spin_axis: \{pa_deg: 130\.63, incl_deg: 63\.6\}/.test(ex) && /Ng & Romani 2008/.test(ex), 'the Crab\'s and Vela\'s axes in the registry, with the paper');
if (problems.length) { console.error('pulsar beams FAILED:\n  - ' + problems.join('\n  - ')); process.exit(1); }
console.log('pulsar beams ok: the Crab\'s measured axis 63.03 degrees from the line of sight at position angle 126.31, beams on the blink\'s period and phase, still under reduced motion');
