// desi-rung (the lead's reviews of PR 1517): DESI DR1 at the cosmic-web scale. Round 3: the outline instead of the mask's cells,
// the soft added points, the fade from 150 to 400 million light-years. Round 4: the levels of detail (denser near the camera), the
// fog, the cap on the survey's light, and THE ARRIVAL (a-arrival): the Stars tab's far place "The cosmic web" pressed as a visitor
// would (ui/webrung.js), the camera outside the survey's wedge. Beside each DESI picture, `white`: the share of the canvas's pixels
// at white (all three channels 250 or more) with the survey drawn and without it, read back from the same frame drawn again; the
// probe fails when the survey adds white anywhere (the cap). After desi.js's helpers.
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
const light = () => { const d = desiStats(); return d ? { light: d.light, fogMly: d.fogMly, cap: d.cap, buffer: d.buffer, levels: d.levels } : null; };
// The canvas read back in the task that drew it (the drawing buffer is not kept): pixels at white, and the brightest channel.
// The climb (scene/climb.js) flies first, then the rig turns round the survey (ui/webrung.js onArrive): wait for both.
const arrived = async () => {
  await sleep(800);
  const climb = sr.wantClimb ? await sr.wantClimb() : null;
  await until(() => !(climb && climb.state && climb.state.active), 60000);
  await sleep(500);
  await until(() => !(rig.state && rig.state.flying), 30000);
  await sleep(2500);
};
// The canvas read back in the task that drew it (the drawing buffer is not kept): pixels at white (all three channels 250 or
// more), and the brightest channel. `only`: the survey's group alone (everything else hidden for that one draw, the background
// black), `without`: everything but the survey's group, or the whole view.
const readWhite = (mode = 'all') => {
  const desi = sr.scene.getObjectByName('deep-desi');
  const hidden = [];
  const bg = sr.scene.background;
  try {
    if (mode === 'without' && desi) { hidden.push([desi, desi.visible]); desi.visible = false; }
    if (mode === 'only' && desi) {
      sr.scene.background = null;
      for (let o = desi; o && o.parent; o = o.parent) for (const sib of o.parent.children) if (sib !== o) { hidden.push([sib, sib.visible]); sib.visible = false; }
    }
    sr.renderer.render(sr.scene, sr.camera);
    const gl = sr.renderer.getContext();
    const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight;
    const px = new Uint8Array(w * h * 4);
    gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px);
    let white = 0, max = 0;
    for (let i = 0; i < px.length; i += 4) { const m = Math.min(px[i], px[i + 1], px[i + 2]); if (m >= 250) white += 1; const b = Math.max(px[i], px[i + 1], px[i + 2]); if (b > max) max = b; }
    return { white, share: Math.round((white / (w * h)) * 1e6) / 1e6, max, w, h };
  } catch (e) { return { error: String(e) }; } finally {
    for (const [o, v] of hidden) o.visible = v;
    sr.scene.background = bg;
  }
};
// THE CAP's check: the survey drawn ALONE must have no white pixel; beside it, the whole view and the view without the survey,
// so a white core that is another layer's is named as such.
const whiteCheck = async (name) => {
  const row = { all: readWhite('all'), only: readWhite('only'), without: readWhite('without') };
  // Whose white is it, when not the survey's: the view's white pixels with each other top-level thing hidden in turn.
  if (row.without.white > 0) {
    row.byOwner = {};
    const owners = [];
    // Every child of the scene, and of any group holding the survey's (the deep sky's), named or not.
    const holders = new Set([sr.scene]);
    for (let o = sr.scene.getObjectByName('deep-desi'); o && o.parent; o = o.parent) holders.add(o.parent);
    for (const h of holders) for (const [i, o] of h.children.entries()) if (o.name !== 'deep-desi' && !holders.has(o)) owners.push([o.name || `${h.name || 'scene'}[${i}] ${o.type}`, o]);
    for (const [label, o] of owners.slice(0, 80)) { const v = o.visible; if (!v) continue; o.visible = false; const r = readWhite('all'); o.visible = v; if (r.white < row.all.white) row.byOwner[label] = row.all.white - r.white; }
  }
  if (row.only.white > 0) out.problems.push(`${name}: the survey alone has ${row.only.white} white pixels (the cap)`);
  return row;
};

const snap = async (name, note, settleMs = 3000) => {
  await sleep(settleMs);
  const f = await frames();
  const d = desiStats();
  const el = lineEl();
  const row = { name, note, fromSunGly: fromSunGly(), desi: d ? { ...d, levels: undefined } : d, points: light(), line: el ? { shown: !el.hidden && getComputedStyle(el).display !== 'none', text: el.innerText, said: (el.querySelector('[role=status]') || {}).textContent || '' } : null, cost: frameCost(), ...f };
  out.scenes.push(row);
  const drawn = !!(d && d.on && d.points > 0);
  if (drawn && !(d.footprint && row.line && row.line.shown)) out.problems.push(`${name}: the points are drawn without the footprint or the line`);
  if (row.line && row.line.shown && !drawn) out.problems.push(`${name}: the survey line is up without the points`);
  if (drawn) row.white = await whiteCheck(name);
  await shot(name, `${note} | ${row.fromSunGly} Gly from the Sun; DESI ${d ? `${d.on ? 'drawn' : 'off'}, fade ${d.fade}, ${d.points} points in ${d.tiles} tiles, footprint ${d.footprint}, fog ${d.fogMly} Mly` : 'not built'}; line ${row.line && row.line.shown ? 'up' : 'down'}; ${row.cost ? row.cost.calls : '?'} calls; survey alone: white ${row.white ? row.white.only.white : '-'}, brightest ${row.white ? row.white.only.max : '-'}; white without it ${row.white ? row.white.without.white : '-'}${row.white && row.white.byOwner ? ` (${Object.entries(row.white.byOwner).map(([k, v]) => `${k} ${v}`).join(', ')})` : ''}; p50 ${f.p50Ms} ms`);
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
  // THE ARRIVAL (round 4): the Stars tab's far place "The cosmic web", pressed as a visitor would; the flight, the turn, the tiles.
  {
    const btn = [...document.querySelectorAll('.sr-far button, button')].find((b) => /^The cosmic web/.test((b.textContent || '').trim()));
    out.arrivalBy = btn ? 'the far-places row' : 'ui/webrung.js (no row found)';
    const up0 = sr.camera.up.clone();
    if (btn) btn.click(); else (await import(new URL('js/ui/webrung.js', location.href).href)).goCosmicWeb(sr);
    await arrived();
    await until(() => { const d = desiStats(); return d && (d.loaded || d.failed); }, 90000);
    out.arrival = { stage: sr.stage.worldId, distanceGly: Math.round(rig.state.distance * sr.stage.unitKm / LY_KM / 1e7) / 100, fromSunGly: fromSunGly() };
    // Round 4b: no catalogue clump at the apex, and at most a few names (ui/labels.js FAR_LABEL_CAP), none of them a star.
    await sleep(1500);
    const layerStats = (id) => { const s = sr.deep && sr.deep.stats ? sr.deep.stats() : null; return s ? (s.layers || []).find((l) => l.id === id) || null : null; };
    const cat = layerStats('catalogue');
    const names = [...document.querySelectorAll('#labels > *')].filter((n) => !n.hidden).map((n) => ({ text: n.textContent.trim(), klass: n.dataset.klass || '', layer: n.dataset.layer || '' }));
    out.arrival.catalogue = cat ? { culled: cat.culled, far: cat.far } : null;
    out.arrival.names = names;
    if (cat && cat.culled !== 'far') out.problems.push(`the arrival: the deep catalogue is drawn (${cat.culled}, far ${cat.far})`);
    if (names.length > 4 || names.some((n) => n.klass === 'star' || n.layer === 'stars')) out.problems.push(`the arrival names ${names.length}: ${names.map((n) => n.text).join(', ')}`);
    await snap('a-arrival', `the arrival: the far place "The cosmic web" (${out.arrivalBy}), the camera ${out.arrival.distanceGly} billion light-years from its look-at point, outside the northern wedge`, 3000);
    sr.camera.up.copy(up0); // the views after it are round 3's cameras, with round 3's up
  }
  const d0 = desiStats();
  out.tiles = d0 ? { want: d0.want, tiles: d0.tiles, points: d0.points, levels: d0.levels } : null;
  if (desktop && !(d0 && d0.tiles === 4)) out.problems.push(`a desktop window fetched ${d0 ? d0.tiles : '?'} tiles at the arrival, not 4: the tier was not pinned`);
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
      ['base', {}], ['halo1', { halo: [1, 0] }], ['halo3', { halo: [3, 0.05] }], ['halo3-s', { halo: [3, 0.12] }],
      ['l20', { light: 2.0 }], ['l45', { light: 4.5 }], ['cap65', { cap: 0.65 }], ['near1', { nearFloor: 1.0 }],
    ];
    const arrive = async () => { (await import(new URL('js/ui/webrung.js', location.href).href)).goCosmicWeb(sr); await arrived(); };
    for (const [view, go] of [['arr', arrive], ['w1', web1]]) {
      await go();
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
