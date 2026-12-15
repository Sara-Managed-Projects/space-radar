// tests/test_moon_shadows.mjs -- a moon's shadow on its planet and the planet's on its moon (scene/worlds.js shadowCasters;
// the Gaia Sky study, REPORT.md item 1).
//
// Until now only the Earth and the Moon had eclipses on the map. scene/eclipse.js's formula is exact for any pair
// (tests/test_eclipse.mjs holds its GLSL twin); this holds which pairs are asked, and when, from the map's own ephemeris
// (worlds.js positionOf: astronomy-engine's JupiterMoons for the Galilean four):
//
//   1. WHO SHADOWS WHOM: a planet its moons, a moon its planet; the Earth and the Moon keep their own eclipses.
//   2. IO'S SHADOW CROSSES JUPITER once an orbit (1.769 days), for about two and a quarter hours, and it is total:
//      at the middle of a transit the point under it sees none of the Sun.
//   3. IO GOES INTO JUPITER'S SHADOW once an orbit too, for about two and a quarter hours.
//   4. PHOBOS'S SHADOW reaches Mars, and the outer Galilean moons' shadows come and go on their own periods.
//   5. AT MOST TWO at once, the most nearly centred first; nothing on a frame with no shadow, so the branch is skipped.
//   6. THE SHADER: both slots declared, read only behind `uOcc0.w > 0.0`, the depth from OCC_DEPTH, no tint.
//
//   node tests/test_moon_shadows.mjs
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const W = await import(join(ROOT, 'site/js/scene/worlds.js'));
const E = await import(join(ROOT, 'site/js/scene/eclipse.js'));
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };
const row = (id) => W.WORLDS.find((w) => w.id === id);
const HOUR = 3600e3;

// 1. Who shadows whom.
const ids = (id) => W.occluderIdsOf(row(id));
check(['io', 'europa', 'ganymede', 'callisto'].every((m) => ids('jupiter').includes(m)), `Jupiter is shadowed by its four (${ids('jupiter')})`);
check(ids('io').join() === 'jupiter', `Io by Jupiter (${ids('io')})`);
check(['phobos', 'deimos'].every((m) => ids('mars').includes(m)), `Mars by Phobos and Deimos (${ids('mars')})`);
check(ids('titan').includes('saturn') && ids('saturn').includes('titan'), 'Saturn and Titan each way');
check(ids('earth').length === 0 && ids('moon').length === 0 && ids('sun').length === 0, 'the Earth and the Moon keep their own eclipses; the Sun has none');

/** Intervals [start, end] (ms) over which `test(t)` holds, sampled every `step`. */
function spans(t0, t1, step, test) {
  const out = [];
  let open = null;
  for (let t = t0; t <= t1; t += step) {
    const on = test(t);
    if (on && open == null) open = t;
    if (!on && open != null) { out.push([open, t]); open = null; }
  }
  if (open != null) out.push([open, t1]);
  return out;
}
const at = (id, t) => W.positionOf(id, t);
const casters = (body, t) => W.shadowCasters(at(body, t), row(body).radiusKm, { x: 0, y: 0, z: 0 },
  W.occluderIdsOf(row(body)).map((id) => ({ id, km: at(id, t), radiusKm: row(id).radiusKm })));
/** Whether the shadow of `occ` touches `body` at all, from the exact formula (a few points round the body). */
function touches(body, occ, t) {
  const b = at(body, t), o = at(occ, t);
  const R = row(body).radiusKm;
  // The point of `body` nearest the shadow's axis is the one to test: from the occluder away from the Sun, the axis
  // passes the body's centre at some distance; the surface point toward the axis sees the deepest shadow.
  const s = Math.hypot(o.x, o.y, o.z);
  const ax = { x: o.x / s, y: o.y / s, z: o.z / s };
  const rel = { x: b.x - o.x, y: b.y - o.y, z: b.z - o.z };
  const along = rel.x * ax.x + rel.y * ax.y + rel.z * ax.z;
  if (!(along > 0)) return false;
  const foot = { x: o.x + ax.x * along, y: o.y + ax.y * along, z: o.z + ax.z * along };
  const off = { x: foot.x - b.x, y: foot.y - b.y, z: foot.z - b.z };
  const m = Math.hypot(off.x, off.y, off.z);
  const p = m > 1e-9 ? { x: b.x + (off.x / m) * Math.min(R, m), y: b.y + (off.y / m) * Math.min(R, m), z: b.z + (off.z / m) * Math.min(R, m) } : { x: b.x - ax.x * R, y: b.y - ax.y * R, z: b.z - ax.z * R };
  return E.obscuration(p, { x: 0, y: 0, z: 0 }, o, { moonRadiusKm: row(occ).radiusKm }) > 0;
}

const T0 = Date.UTC(2027, 0, 10);
const T1 = T0 + 4 * 24 * HOUR;
const STEP = 5 * 60e3;

// 2. Io's shadow on Jupiter.
{
  const gate = spans(T0, T1, STEP, (t) => casters('jupiter', t).some((c) => c.id === 'io'));
  const exact = spans(T0, T1, STEP, (t) => touches('jupiter', 'io', t));
  const full = gate.filter(([a, b]) => a > T0 && b < T1);
  check(full.length >= 2, `Io's shadow crosses Jupiter at least twice in four days (${gate.length} spans)`);
  for (const [a, b] of full) {
    const h = (b - a) / HOUR;
    check(h > 1.8 && h < 3.2, `a transit of Io's shadow lasts about two and a quarter hours on the gate (${h.toFixed(2)} h)`);
  }
  if (full.length >= 2) {
    const gap = ((full[1][0] + full[1][1]) / 2 - (full[0][0] + full[0][1]) / 2) / HOUR;
    check(Math.abs(gap - 42.46) < 1.5, `one an orbit: ${gap.toFixed(1)} h apart (Io's synodic period 42.46 h)`);
  }
  // The gate never misses what the exact formula sees.
  const missed = exact.filter(([a, b]) => !gate.some(([c, d]) => c <= a + STEP && d >= b - STEP));
  check(missed.length === 0, `the CPU gate holds every span the exact formula finds (${missed.length} missed)`);
  // Total at the middle of the first transit: the point of Jupiter on the shadow's axis sees no Sun.
  if (full.length) {
    const t = (full[0][0] + full[0][1]) / 2;
    const io = at('io', t), j = at('jupiter', t);
    const s = Math.hypot(io.x, io.y, io.z);
    const ax = { x: io.x / s, y: io.y / s, z: io.z / s };
    // Walk from Io along the axis to Jupiter's surface (the nearest crossing).
    const rel = { x: j.x - io.x, y: j.y - io.y, z: j.z - io.z };
    const along = rel.x * ax.x + rel.y * ax.y + rel.z * ax.z;
    const off2 = (rel.x * rel.x + rel.y * rel.y + rel.z * rel.z) - along * along;
    const R = row('jupiter').radiusKm;
    const k = along - Math.sqrt(Math.max(0, R * R - off2));
    const p = { x: io.x + ax.x * k, y: io.y + ax.y * k, z: io.z + ax.z * k };
    const o = E.obscuration(p, { x: 0, y: 0, z: 0 }, io, { moonRadiusKm: row('io').radiusKm });
    check(off2 < R * R && o > 0.999, `under the middle of Io's shadow the Sun is wholly hidden (${o.toFixed(4)})`);
  }
}

// 3. Io in Jupiter's shadow.
{
  const gate = spans(T0, T1, STEP, (t) => casters('io', t).some((c) => c.id === 'jupiter')).filter(([a, b]) => a > T0 && b < T1);
  check(gate.length >= 2, `Io goes into Jupiter's shadow at least twice in four days (${gate.length})`);
  for (const [a, b] of gate) {
    const h = (b - a) / HOUR;
    check(h > 1.8 && h < 3.2, `an eclipse of Io lasts about two and a quarter hours on the gate (${h.toFixed(2)} h)`);
  }
}

// 4. Phobos on Mars, and the other three on Jupiter over a fortnight.
{
  const ph = spans(T0, T0 + 2 * 24 * HOUR, 2 * 60e3, (t) => casters('mars', t).some((c) => c.id === 'phobos'));
  check(ph.length >= 3, `Phobos's shadow reaches Mars several times in two days (${ph.length})`);
  for (const m of ['europa', 'ganymede']) {
    const n = spans(T0, T0 + 16 * 24 * HOUR, 20 * 60e3, (t) => casters('jupiter', t).some((c) => c.id === m)).length;
    check(n >= 1, `${m}'s shadow crosses Jupiter in a fortnight (${n})`);
  }
}

// 5. At most two, most centred first; and none on a quiet frame.
{
  let most = 0, ordered = true, quiet = 0;
  for (let t = T0; t < T0 + 16 * 24 * HOUR; t += 30 * 60e3) {
    const c = casters('jupiter', t);
    most = Math.max(most, c.length);
    if (c.length === 2 && !(c[0].score <= c[1].score)) ordered = false;
    if (!c.length) quiet += 1;
  }
  check(most <= W.MAX_OCCLUDERS && W.MAX_OCCLUDERS === 2, `never more than two at once (${most})`);
  check(ordered, 'the most nearly centred first');
  check(quiet > 0, 'and frames with no shadow at all, where the branch is skipped');
  check(W.shadowCasters(null, 1, { x: 0, y: 0, z: 0 }, []).length === 0 && W.shadowCasters({ x: 1e8, y: 0, z: 0 }, 1, { x: 0, y: 0, z: 0 }, [{ id: 'x', km: { x: 2e8, y: 0, z: 0 }, radiusKm: 10 }]).length === 0,
    'nothing behind the body, and no crash on nothing');
}

// 6. The shader.
{
  const frag = W.WORLD_FRAG || '';
  const src = (await import('node:fs')).readFileSync(join(ROOT, 'site/js/scene/worlds.js'), 'utf8');
  check(/uniform vec4  uOcc0;/.test(src) && /uniform vec4  uOcc1;/.test(src), 'both occluder slots declared');
  check(/if \( uOcc0\.w > 0\.0 && d > 0\.0 \)/.test(src), "the shadow is read only when a slot is filled and only on the day side");
  check(/const float OCC_DEPTH = \$\{OCC_DEPTH\.toFixed\(3\)\};/.test(src) && W.OCC_DEPTH > 0.9 && W.OCC_DEPTH <= 1, 'the depth comes from OCC_DEPTH');
  check(/uOcc0: \{ value: new THREE\.Vector4\(0, 0, 0, 0\) \}/.test(src) && /uOcc1: \{ value: new THREE\.Vector4\(0, 0, 0, 0\) \}/.test(src), 'both slots start empty');
  check(/occIds\.length && eclipseAllowed && sunKm/.test(src), 'off under the frame latch, as the other eclipses are');
  check(/vec3 occP = vPosL \* uBodyRadiusKm;/.test(src) && /vec3 occS = normalize\( vSunL \) \* uSunDistKm;/.test(src),
    "the point is the body's own (vPosL), not the shading normal a spheroid and the relief tilt (review of the first draft)");
  check(/applyQuaternion\(_occQ\)/.test(src) && /writeShadows\(\);/.test(src), "the occluders turned into the body's axes after the loop, with this frame's orientation");
  void frag;
}

if (problems.length) { console.error(problems.map((p) => `FAIL ${p}`).join('\n')); process.exit(1); }
console.log("moon shadows ok: Io's shadow crosses Jupiter once an orbit, total, and Io goes into Jupiter's; Phobos's reaches Mars; two at most, none on a quiet frame");
