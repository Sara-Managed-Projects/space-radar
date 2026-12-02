// desi-rung (the lead's reviews of PR 1517): DESI DR1 at the cosmic-web scale, round 3. The outline instead of the mask's cells,
// the soft added points, the fade from 150 to 400 million light-years. After desi.js's helpers.
// THE TIER IS PINNED: the runners' software renderer reads as a T1 laptop, so on a desktop-sized window the probe asks for High
// (sr.quality.setChoice, as r12-dust does for Low; not stored) before the tiles are fetched: T2, all four tiles, what a real desktop
// gets. A phone (390 x 844, --mobile) is left to its own pick, T0, two tiles. The tier and the tiles fetched are in out.json, and a
// desktop run that did not fetch four tiles fails.
// Views (the same cameras as the round 1 and 2 probes, so each has a before): the rung's edge at 150, 250 and 400 million light-years
// from the Sun looking back at it; the web from about 1 billion light-years into the northern cap (r-web-1gly) and side-on from
// 3 billion (d02-web-3gly); the whole survey from 25 billion (d03-survey-25gly); the outline's edge from close (d04-footprint-edge).
// Beside every picture: the layer's stats, the survey line's words, the draw calls, the points' light, and 30 frame intervals.
// Fails when the points are drawn without the footprint or the line, or the line is up without the points.
// `-f subject=sweep`: the views at 1 and 3 Gly again under a few settings of desi.js SHAPE, set on the page's own module, to choose
// the defaults from pictures; never part of a review.
// Run it at `-f width=1600 -f height=900` and again with `-f mobile=true -f hold_latch=false`.
look.probe = 'desi-rung';
const out = { scenes: [], problems: [] };
const LY_KM = 9.4607304725808e12;
const OBL = 23.4392911 * Math.PI / 180;
const sweep = new URLSearchParams(location.search).get('lookSubject') === 'sweep';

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
const galaxies = () => { let g = null; sr.scene.traverse((o) => { if (o.name === 'deep-desi-galaxies') g = o; }); return g; };
const light = () => { const g = galaxies(); const u = g && g.material && g.material.uniforms; return u ? { light: Math.round(u.uLight.value * 1000) / 1000, size: u.uSize.value, ref: u.uRef.value, grow: [u.uGrow.value.x, u.uGrow.value.y] } : null; };

const snap = async (name, note, settleMs = 3000) => {
  await sleep(settleMs);
  const f = await frames();
  const d = desiStats();
  const el = lineEl();
  const row = { name, note, fromSunGly: fromSunGly(), desi: d, points: light(), line: el ? { shown: !el.hidden && getComputedStyle(el).display !== 'none', text: el.innerText, said: (el.querySelector('[role=status]') || {}).textContent || '' } : null, cost: frameCost(), ...f };
  out.scenes.push(row);
  const drawn = !!(d && d.on && d.points > 0);
  if (drawn && !(d.footprint && row.line && row.line.shown)) out.problems.push(`${name}: the points are drawn without the footprint or the line`);
  if (row.line && row.line.shown && !drawn) out.problems.push(`${name}: the survey line is up without the points`);
  await shot(name, `${note} | ${row.fromSunGly} Gly from the Sun; DESI ${d ? `${d.on ? 'drawn' : 'off'}, fade ${d.fade}, ${d.points} points in ${d.tiles} tiles, footprint ${d.footprint}` : 'not built'}; line ${row.line && row.line.shown ? 'up' : 'down'}; ${row.cost ? row.cost.calls : '?'} calls; p50 ${f.p50Ms} ms`);
  return row;
};

try {
  sr.deselect();
  await stage('local-group', 9000);
  // The tier: High on a desktop-sized window (T2, four tiles), the phone's own pick otherwise. Before the camera reaches 150 Mly.
  const desktop = innerWidth >= 768;
  if (desktop && sr.quality && sr.quality.setChoice && sr.quality.offered().includes('high')) sr.quality.setChoice('high', { keep: false });
  await sleep(2000);
  out.tierAsked = desktop ? 'high (T2)' : 'the phone\'s own';
  out.tierNow = sr.quality ? sr.quality.describe() : null;
  const glyU = (n) => (n * 1e9 * LY_KM) / sr.stage.unitKm;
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
  const ngc = dirOf(185, 32);
  const pole = dirOf(0, 90);
  const side = unit(cross(ngc, pole));
  const sun = { x: 0, y: 0, z: 0 };
  const out1 = unit(mix(side, 0.8, pole, 0.35));
  const put = (target, offset, gly) => rig.flyTo({ targetScene: target, offset, distance: glyU(gly), ms: 0 });
  // The rung's edge: from the Sun's side, looking back at it, the camera walked out through the fade (fetched from 150).
  for (const mly of [150, 200, 250, 400]) {
    rig.flyTo({ targetScene: sun, offset: out1, distance: glyU(mly / 1000), ms: 0 });
    if (mly === 200) { await sleep(3000); await until(() => { const d = desiStats(); return d && (d.loaded || d.failed); }, 90000); }
    if (mly === 200) continue; // only to wait for the tiles: the pictures are at 150, 250 and 400
    const d = desiStats();
    await snap(`r-edge-${String(mly).padStart(4, '0')}mly`, `${mly} million light-years from the Sun, looking back at it: fade ${d ? d.fade : '?'} (in from 150, whole at 400; fetched from 150)`, mly === 150 ? 2500 : 4000);
  }
  const d0 = desiStats();
  out.tiles = d0 ? { want: d0.want, tiles: d0.tiles, points: d0.points } : null;
  if (desktop && !(d0 && d0.tiles === 4)) out.problems.push(`a desktop window fetched ${d0 ? d0.tiles : '?'} tiles, not 4: the tier was not pinned`);
  // The web from about a billion light-years, into the northern cap.
  const cam = { x: out1.x * glyU(1), y: out1.y * glyU(1), z: out1.z * glyU(1) };
  const tgt = at(ngc, 2);
  const off = { x: cam.x - tgt.x, y: cam.y - tgt.y, z: cam.z - tgt.z };
  const web1 = () => rig.flyTo({ targetScene: tgt, offset: unit(off), distance: Math.hypot(off.x, off.y, off.z), ms: 0 });
  const web3 = () => put(at(ngc, 2.2), side, 3);
  web1();
  await snap('r-web-1gly', 'the cosmic web from about 1 billion light-years from the Sun, looking into the northern cap: points, outline and survey line', 4000);
  web3();
  await snap('d02-web-3gly', 'the bright galaxies\' web, side-on to the northern cap, 3 billion light-years from its middle', 4000);
  put(at(ngc, 5), unit(mix(side, 0.7, pole, 0.3)), 25);
  await snap('d03-survey-25gly', 'the whole survey from 25 billion light-years: both caps, both samples, each outline at its sample\'s far end', 4000);
  put(at(dirOf(125, 33), 4), unit(mix(dirOf(125, 33), 0.3, dirOf(95, 33), 0.7)), 4.5);
  await snap('d04-footprint-edge', 'the outline\'s edge from close: the points stop at the line, and past it the sky was not observed', 4000);
  if (sweep) {
    const D = await import(new URL('js/scene/deep/desi.js', location.href).href);
    const base = JSON.parse(JSON.stringify(D.SHAPE));
    const variants = [
      ['flat-l20-n50', { grow: [1, 1], light: 2.0, nearFloor: 0.5 }], ['flat-l30-s20', { grow: [1, 1], light: 3.0, size: 2.0, nearFloor: 0.5 }],
      ['g816-l20-n40', { grow: [0.8, 1.6], light: 2.0, nearFloor: 0.4 }], ['s40-l12-n50', { size: 4.0, light: 1.2, grow: [0.8, 1.5], nearFloor: 0.5, floor: 0.06 }],
      ['s60-l08-n50', { size: 6.0, light: 0.8, grow: [0.8, 1.4], nearFloor: 0.5, floor: 0.04 }], ['s60-l05-flat', { size: 6.0, light: 0.5, grow: [1, 1], nearFloor: 0.5, floor: 0.04 }],
      ['flat-l40-n100', { grow: [1, 1], light: 4.0, nearFloor: 1.0 }], ['s30-l25-n30', { size: 3.0, light: 2.5, grow: [0.9, 1.4], nearFloor: 0.3 }],
    ];
    for (const [view, go] of [['w1', web1], ['w3', web3]]) {
      go();
      for (const [name, v] of variants) {
        Object.assign(D.SHAPE, JSON.parse(JSON.stringify(base)), v);
        await snap(`sweep-${view}-${name}`, `SWEEP ${view} ${name}: ${JSON.stringify(v)}`, 2500);
      }
    }
    Object.assign(D.SHAPE, base);
  }
  out.final = desiStats();
} catch (e) { look.errors.push('probe: desi-rung threw: ' + (e && e.stack || e)); }

if (out.problems.length) out.fail = out.problems.join('; ');
return finish(out);
