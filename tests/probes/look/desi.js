// desi: DESI DR1's galaxies at the cosmic-web scale, with their footprint and credit line (forge internal #21, DS-D05).
// On the Local Group's stage, the camera round the Sun: nothing at 50 Mly; the bright galaxies' web from 3 billion light-years,
// side-on to the northern cap; the whole survey from 25 billion light-years (both caps, both samples, both footprints); and the
// footprint's edge from close, where the points stop at the outline and the sky past it is left dark (not observed, not empty).
// Each DESI scene is photographed twice, first with the layer held off (`sr.deep.debug({ before: true })`, ?look=1), as main.
// Beside every picture: the layer's stats (points, tiles, footprint, line), the survey line's words as the page shows them and
// whether it is visible, the renderer's counts and 30 frame intervals. Fails when the points are drawn without the footprint or
// the line, or the line is up without the points.
// Run it at `-f width=1600 -f height=900` and again with `-f mobile=true`.
look.probe = 'desi';
const out = { scenes: [], problems: [] };
const LY_KM = 9.4607304725808e12;
const OBL = 23.4392911 * Math.PI / 180;

const frames = (n = 30, capMs = 60000) => new Promise((resolve) => {
  const stamps = []; const began = performance.now();
  const step = (t) => {
    stamps.push(t);
    if (stamps.length <= n && performance.now() - began < capMs) { requestAnimationFrame(step); return; }
    const gaps = []; for (let i = 1; i < stamps.length; i++) gaps.push(stamps[i] - stamps[i - 1]);
    gaps.sort((a, b) => a - b);
    const at = (q) => (gaps.length ? Math.round(gaps[Math.min(gaps.length - 1, Math.floor(q * gaps.length))] * 10) / 10 : null);
    resolve({ frames: gaps.length, p50Ms: at(0.5), p95Ms: at(0.95) });
  };
  requestAnimationFrame(step);
});
const desiStats = () => { const s = sr.deep && sr.deep.stats ? sr.deep.stats() : null; return s ? (s.layers || []).find((l) => l.id === 'desi') || null : null; };
const lineEl = () => document.querySelector('.sr-surveyline');
const fromSunGly = () => Math.round((sr.camera.position.length() * sr.stage.unitKm / LY_KM / 1e9) * 100) / 100;

const snap = async (name, note, settleMs = 3000) => {
  await sleep(settleMs);
  const f = await frames();
  const d = desiStats();
  const el = lineEl();
  const row = { name, note, fromSunGly: fromSunGly(), desi: d, line: el ? { shown: !el.hidden && getComputedStyle(el).display !== 'none', text: el.innerText, said: (el.querySelector('[role=status]') || {}).textContent || '' } : null, cost: frameCost(), ...f };
  out.scenes.push(row);
  const drawn = !!(d && d.on && d.points > 0);
  if (drawn && !(d.footprint && row.line && row.line.shown)) out.problems.push(`${name}: the points are drawn without the footprint or the line`);
  if (row.line && row.line.shown && !drawn) out.problems.push(`${name}: the survey line is up without the points`);
  await shot(name, `${note} | ${row.fromSunGly} Gly from the Sun; DESI ${d ? `${d.on ? 'drawn' : 'off'}, ${d.points} points in ${d.tiles} tiles, footprint ${d.footprint}` : 'not built'}; line ${row.line && row.line.shown ? 'up' : 'down'}; ${row.cost ? row.cost.calls : '?'} calls; p50 ${f.p50Ms} ms`);
  return row;
};
const pair = async (name, note) => {
  sr.deep.debug({ before: true });
  await snap(`${name}-before`, `BEFORE (the layer held off, as on main): ${note}`);
  sr.deep.debug({ before: false });
  return snap(`${name}-after`, `AFTER: ${note}`);
};

try {
  sr.deselect();
  await stage('local-group', 9000);
  // The tier pinned as desi-rung does: High (T2, four tiles) on a desktop-sized window, the phone's own pick otherwise.
  if (innerWidth >= 768 && sr.quality && sr.quality.setChoice && sr.quality.offered().includes('high')) sr.quality.setChoice('high', { keep: false });
  out.tierNow = sr.quality ? sr.quality.describe() : null;
  const glyU = (n) => (n * 1e9 * LY_KM) / sr.stage.unitKm;
  // A sky direction (RA, Dec in degrees) as a unit vector in the scene's axes.
  const dirOf = (ra, dec) => {
    const a = ra * Math.PI / 180, d = dec * Math.PI / 180;
    const q = [Math.cos(d) * Math.cos(a), Math.cos(d) * Math.sin(a), Math.sin(d)];
    const e = [q[0], q[1] * Math.cos(OBL) + q[2] * Math.sin(OBL), -q[1] * Math.sin(OBL) + q[2] * Math.cos(OBL)];
    const k = 1e15;
    const s0 = sr.stage.toScene({ x: 0, y: 0, z: 0 }, 'sun-inertial', sr.stage.tMs);
    const s1 = sr.stage.toScene({ x: e[0] * k, y: e[1] * k, z: e[2] * k }, 'sun-inertial', sr.stage.tMs);
    return unit({ x: s1.x - s0.x, y: s1.y - s0.y, z: s1.z - s0.z });
  };
  const at = (v, gly) => ({ x: v.x * glyU(gly), y: v.y * glyU(gly), z: v.z * glyU(gly) });
  const ngc = dirOf(185, 32);           // the middle of the northern cap
  const pole = dirOf(0, 90);
  const side = unit(cross(ngc, pole));  // side-on to the northern cap
  const put = (target, offset, gly) => rig.flyTo({ targetScene: target, offset, distance: glyU(gly), ms: 0 });

  put({ x: 0, y: 0, z: 0 }, side, 0.05);
  await snap('d01-fifty-mly', '50 million light-years: nothing of DESI is fetched or drawn');
  const s1 = desiStats();
  if (s1 && s1.started) out.problems.push('the tiles were fetched before the cosmic-web rung');

  put(at(ngc, 2.2), side, 3);
  await sleep(4000);
  await until(() => { const d = desiStats(); return d && (d.loaded || d.failed); }, 60000);
  await pair('d02-web-3gly', 'the bright galaxies\' web, side-on to the northern cap, 3 billion light-years from its middle');
  put(at(ngc, 5), unit(mix(side, 0.7, pole, 0.3)), 25);
  await pair('d03-survey-25gly', 'the whole survey from 25 billion light-years: both caps, the bright sample near and the red one far, each footprint at its far end');
  // The edge: the northern cap's southern rim at Dec about +30, RA 120 (the cap's western end), looked at along the rim.
  put(at(dirOf(125, 33), 4), unit(mix(dirOf(125, 33), 0.3, dirOf(95, 33), 0.7)), 4.5);
  await pair('d04-footprint-edge', 'the footprint\'s edge from close: the points stop at the outline, and past it the sky was not observed');
  out.final = desiStats();
} catch (e) { look.errors.push('probe: desi threw: ' + (e && e.stack || e)); }

if (out.problems.length) out.fail = out.problems.join('; ');
return finish(out);
