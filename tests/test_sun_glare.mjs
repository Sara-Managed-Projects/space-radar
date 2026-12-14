// tests/test_sun_glare.mjs -- the Sun's glare goes as its disc goes (scene/worlds.js sunGlare).
//
// The halo (coronaSprite) was depth-tested pixel by pixel: a world in front hid the part of it that world covered and no
// more, so seen from orbit with the Sun just behind the Earth the halo rose round the limb from a Sun nobody could see.
// Now its opacity is the share of the Sun's drawn disc in sight from the camera, from scene/eclipse.js's formula. Held:
//
//   1. IN FULL VIEW, 1. WHOLLY BEHIND THE EARTH, 0. HALF BEHIND THE LIMB, about a half. The sweep across the limb only
//      ever falls, and is done within the Sun's own angular diameter.
//   2. NOTHING BEHIND THE SUN COVERS IT, nor anything to one side; a small moon across the disc takes its own share.
//   3. THE SEAMS: worlds.js sets the halo's opacity from it each frame, from the drawn positions, and nothing on the GPU.
//
//   node tests/test_sun_glare.mjs
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const W = await import(join(ROOT, 'site/js/scene/worlds.js'));
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };

// The Earth's stage, a thousand km a unit: the Sun 1 au along +x, drawn at its true size; the Earth at the origin.
const AU = 149597.87;
const SUN = { x: AU, y: 0, z: 0 };
const RS = 695.7;
const RE = 6.371;
const earth = (visit) => visit({ x: 0, y: 0, z: 0 }, RE);
// A camera three Earth radii out, on a circle round the Earth, `phiDeg` from the anti-Sun side: the Sun is phiDeg from
// the Earth's centre as the camera sees it, and the Earth's own angular radius is asin(1/3) = 19.47 degrees.
const camAt = (phiDeg) => { const p = (phiDeg * Math.PI) / 180; return { x: -3 * RE * Math.cos(p), y: 3 * RE * Math.sin(p), z: 0 }; };
const glare = (phi, bodies = earth) => W.sunGlare(camAt(phi), SUN, RS, bodies);
const limb = (Math.asin(1 / 3) * 180) / Math.PI;
const sunDeg = (Math.asin(RS / AU) * 180) / Math.PI;

check(glare(60) === 1, `in full view the glare is whole (${glare(60)})`);
check(glare(limb - 2 * sunDeg) === 0, `wholly behind the Earth's limb it is gone (${glare(limb - 2 * sunDeg)})`);
const half = glare(limb);
check(half > 0.35 && half < 0.65, `half behind the limb, about half (${half.toFixed(2)})`);
let prev = -1, ok = true;
for (let k = -1.5; k <= 1.5; k += 0.05) { const g = glare(limb + k * sunDeg); if (g < prev - 1e-9) ok = false; prev = g; }
check(ok, 'rising out from behind the limb it only ever grows');
check(glare(limb - 1.05 * sunDeg) < 0.01 && glare(limb + 1.05 * sunDeg) > 0.99, "and the whole change is within the Sun's own diameter");

// 2. Behind, beside, and a small moon across the disc.
const behind = (visit) => visit({ x: 2 * AU, y: 0, z: 0 }, 70);
check(W.sunGlare({ x: 0, y: 0, z: 0 }, SUN, RS, behind) === 1, 'a planet past the Sun does not cover it');
const beside = (visit) => visit({ x: AU / 2, y: AU / 4, z: 0 }, 70);
check(W.sunGlare({ x: 0, y: 0, z: 0 }, SUN, RS, beside) === 1, 'nor one well to the side');
// A moon at a tenth of the Sun's angular radius, centred on it: it takes a hundredth.
const small = (visit) => visit({ x: AU / 2, y: 0, z: 0 }, (RS / 2) * 0.1);
const s = W.sunGlare({ x: 0, y: 0, z: 0 }, SUN, RS, small);
check(Math.abs(s - 0.99) < 0.002, `a small moon across the disc takes its own share (${s.toFixed(4)})`);
check(W.sunGlare(null, SUN, RS, earth) === 1 && W.sunGlare({ x: 0, y: 0, z: 0 }, SUN, 0, earth) === 1, 'no camera or no Sun: whole, never a crash');

// 2b. A giant's spheroid: over its pole the outline is lower than over its equator (Saturn, f 0.098).
{
  const f = 0.09796, { eq, pol } = W.oblateRadii(f);
  const R = 58.232; // Saturn on a thousand-km-a-unit stage
  const sat = { x: 0, y: 0, z: 0 };
  // The camera 3 R out along -x looking at Saturn; the Sun far along +x, just off the planet's centre line by `deg`.
  const cam = { x: -3 * R, y: 0, z: 0 };
  const sunOff = (deg, axis) => { const a = (deg * Math.PI) / 180; const D = 1.4e6; return axis === 'y' ? { x: D * Math.cos(a), y: D * Math.sin(a), z: 0 } : { x: D * Math.cos(a), y: 0, z: D * Math.sin(a) }; };
  const limbEq = (Math.asin((eq * R) / (3 * R)) * 180) / Math.PI;
  const limbPol = (Math.asin((pol * R) / (3 * R)) * 180) / Math.PI;
  const shape = (visit) => visit(sat, R, { pole: { x: 0, y: 1, z: 0 }, eq, pol });
  const mid = (limbEq + limbPol) / 2;
  const rs = 0.6;
  // Between the polar and the equatorial limb: over the pole (along y) the Sun is clear, over the equator (along z) hidden.
  check(W.sunGlare(cam, sunOff(mid, 'y'), rs, shape) > 0.99, `over Saturn's pole, past its lower outline, the glare is whole (${W.sunGlare(cam, sunOff(mid, 'y'), rs, shape).toFixed(2)})`);
  check(W.sunGlare(cam, sunOff(mid, 'z'), rs, shape) < 0.01, `beside its equator at the same angle it is gone (${W.sunGlare(cam, sunOff(mid, 'z'), rs, shape).toFixed(2)})`);
}
// 2c. A camera inside a drawn sphere (on the ground under the mean radius): out when the Sun is under its horizon.
{
  const inside = { x: 0, y: -0.99 * RE, z: 0 };
  check(W.sunGlare(inside, { x: 0, y: -AU, z: 0 }, RS, earth) === 1, 'on the ground with the Sun overhead, whole');
  check(W.sunGlare(inside, { x: 0, y: AU, z: 0 }, RS, earth) === 0, 'on the ground with the Sun under the horizon, gone');
}

// 3. The seams.
const src = readFileSync(join(ROOT, 'site/js/scene/worlds.js'), 'utf8');
check(/halo\.material\.opacity = base \* glareState\.lit;/.test(src), "worlds.js sets the halo's opacity from it, times scene/sun.js's own level");
check(/sprite\.userData\.glareBase = detail \? 0 : spriteOpacity;/.test(readFileSync(join(ROOT, 'site/js/scene/sun.js'), 'utf8')), "scene/sun.js's close-up puts it out through glareBase, which the glare does not override (review)");
check(/vs\.angularFactor > 1 \? 1 \/ vs\.angularFactor : 1/.test(src) && /vs\.trueDistanceKm > glareState\.sunTrueKm/.test(src), 'an enlarged world covers only its true size, and one truly past the Sun none (review)');
check(/updateGlare\(\);\s*\n\s*\n\s*\/\/ 6\. Past the count/.test(src), 'every frame, once the worlds are placed');
check(/sunMesh\.getWorldPosition\(_glareSun\)/.test(src) && /visit\(_glareBody, m\.scale\.x \* k,/.test(src), 'from the drawn Sun and the drawn worlds');

if (problems.length) { console.error(problems.map((p) => `FAIL ${p}`).join('\n')); process.exit(1); }
console.log(`sun glare ok: whole in view, gone behind the limb, ${half.toFixed(2)} half behind it, growing as the Sun rises; nothing behind or beside covers it`);
