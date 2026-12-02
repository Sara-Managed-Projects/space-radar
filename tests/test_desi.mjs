// DESI DR1's galaxies at the cosmic-web scale (forge internal #21, was #826; spec 0075 task 23, DS-D05): scene/deep/desi.js, its
// survey line (ui/surveyline.js) and its files (scripts/build_deep_desi.py; DESI Collaboration et al. 2026, CC BY 4.0).
// Run: node tests/test_desi.mjs
//
// 1. The files: the tiles as the manifest says (count, bytes, SHA-256), the budgets, the source, the licence and its read date.
// 2. The distances are the map's one cosmology: every galaxy at data/cosmology.js comovingLy of its redshift, the samples in their bands.
// 3. The footprint: the same grid as the bake, its area as the manifest says and about a third of the sky (never all of it), the
//    drawn galaxies inside their own sample's footprint, the edge closed into segments.
// 4. THE ACCEPTANCE ("DR1 sightline doesn't imply all-sky completeness"): with a real three.js, over a flight from the Sun to the
//    map's edge, whenever the points are drawn the footprint and the survey line are too, and the line is never up without them.
//    Nothing is fetched before the cosmic-web rung; a phone's tier fetches half the tiles; two draw calls.
// 5. The words: every language has the four, the eye's three lines are 60 characters or fewer in English, and they say the
//    licence, the share of the sky and that the rest was not observed.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const JS = join(ROOT, 'site/js');
const THREE = await import(join(ROOT, 'site/vendor/three.module.min.js'));
const D = await import(join(JS, 'scene/deep/desi.js'));
const { comovingLy } = await import(join(JS, 'data/cosmology.js'));
const { stage } = await import(join(JS, 'scene/stage.js'));
const { DEEP_LAYERS } = await import(join(JS, 'scene/deep/heroes.js'));
const { BUDGETS } = await import(join(JS, 'data/budgets.js'));
const { COPY } = await import(join(JS, 'copy/en.js'));
await import(join(JS, 'copy/en.later.js'));

const problems = [];
const check = (ok, what) => { if (!ok) problems.push(what); };
const LY_KM = 9460730472580.8;
const DATA = join(ROOT, 'site/data/deep');
const manText = readFileSync(join(DATA, 'desi.json'));
const MAN = JSON.parse(manText.toString('utf8'));
const buf = (name) => { const b = readFileSync(join(DATA, name)); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength); };

// 1. The files.
let total = 0, bytes = manText.length, phone = manText.length;
for (const [i, tl] of MAN.tiles.entries()) {
  const raw = readFileSync(join(DATA, tl.file));
  check(createHash('sha256').update(raw).digest('hex') === tl.sha256 && raw.length === tl.bytes, `${tl.file} is the size and hash the manifest says`);
  const tile = D.parseTile(buf(tl.file));
  check(tile.count === tl.count, `${tl.file} holds ${tl.count} rows`);
  total += tile.count; bytes += raw.length;
  if (i < D.tilesFor(0, MAN.tiles.length)) phone += raw.length;
}
check(total === MAN.count && total >= 100000 && total <= 300000, `the sample is ${total} galaxies (100 000 to 300 000)`);
check(MAN.count === MAN.samples.bgs.drawn + MAN.samples.lrg.drawn, 'the samples add up to the sample');
check(bytes <= BUDGETS.deep_desi_bytes, `all the files are within the budget (${bytes} B of ${BUDGETS.deep_desi_bytes}; registry/budgets.yaml deep_desi_bytes)`);
check(phone <= BUDGETS.deep_desi_phone_bytes, `a phone's tiles and the manifest are within its budget (${phone} B of ${BUDGETS.deep_desi_phone_bytes})`);
check(/DESI Data Release 1/.test(MAN.source.release) && /AJ 171, 285/.test(MAN.source.release) && /read 2026-12-02/.test(MAN.source.release), 'the manifest names the release, its paper and the date it was read');
check(/^CC BY 4\.0/.test(MAN.source.licence) && /changed here/.test(MAN.source.licence), 'the licence, and that the data were changed (CC BY 4.0 asks to say so)');
check(Object.values(MAN.source.files).every((f) => /^https:\/\/data\.desi\.lbl\.gov\/public\/dr1\//.test(f.url) && /^[0-9a-f]{64}$/.test(f.sha256)), 'every input is pinned by URL and SHA-256');
let threw = false; try { D.parseTile(new ArrayBuffer(22)); } catch { threw = true; }
check(threw, 'a file that is not a tile is refused');

// 2. The distances.
const table = D.distanceTable(MAN.zMax);
let worst = 0;
for (let z = 0.0137; z < MAN.zMax; z += 0.0731) worst = Math.max(worst, Math.abs(D.mlyAt(table, z) - comovingLy(z) / 1e6));
check(worst < 0.05, `the table is data/cosmology.js to ${worst.toFixed(4)} Mly (under 0.05)`);
const tile0 = D.parseTile(buf(MAN.tiles[0].file));
const p0 = D.pointsOf(tile0, MAN.zMax, table);
let off = 0, bands = true, reds = 0;
for (let i = 0; i < p0.count; i += 37) {
  const r = D.rowOf(tile0, i, MAN.zMax);
  const d = Math.hypot(p0.pos[i * 3], p0.pos[i * 3 + 1], p0.pos[i * 3 + 2]);
  off = Math.max(off, Math.abs(d - comovingLy(r.z) / 1e6));
  const band = MAN.samples[r.red ? 'lrg' : 'bgs'].z;
  if (r.z < band[0] - 1e-3 || r.z > band[1] + 1e-3) bands = false;
  if (r.red) reds += 1;
}
check(off < 1, `each galaxy is at the comoving distance of its redshift (worst ${off.toFixed(3)} Mly, float32)`);
check(bands, 'each sample stays in its own band of redshift (bright 0.01 to 0.5, red 0.4 to 1.1)');
check(reds > 0 && reds < p0.count / 37, 'a tile holds both samples (each tile is a random quarter)');
{
  const pole = D.footprintPositions([[0, 89.999, 0, 90]], 1);
  const e = 23.4392911 * Math.PI / 180;
  check(Math.abs(pole[5] - Math.cos(e)) < 1e-4 && Math.abs(pole[4] - Math.sin(e)) < 1e-4, 'Dec +90 is the celestial pole on the ecliptic axes');
}

// 3. The footprint.
const B = D.cellsOf(MAN.footprint.deg);
const cells = B.reduce((a, b) => a + b.n, 0);
check(new RegExp(`${cells} cells`).test(MAN.footprint.grid), `the grid is the bake's (${cells} cells)`);
const sq = (180 / Math.PI) ** 2;
const areaOf = (on) => B.reduce((a, b) => { let k = 0; for (let c = 0; c < b.n; c++) if (on(b.start + c)) k += 1; return a + k * 2 * Math.PI * (Math.sin((b.lo + MAN.footprint.deg) * Math.PI / 180) - Math.sin(b.lo * Math.PI / 180)) / b.n * sq; }, 0);
const masks = {};
for (const k of ['bgs', 'lrg']) {
  masks[k] = D.maskOf(MAN.footprint.bySample[k].bits);
  const a = areaOf(masks[k]);
  check(Math.abs(a - MAN.footprint.bySample[k].squareDegrees) < 1, `the ${k} footprint is ${a.toFixed(0)} square degrees, as the manifest says`);
  check(a > 8000 && a < 11000, `and near DESI's own figure for DR1's Main Survey (bright 9 739, dark 9 528 square degrees): ${a.toFixed(0)}`);
}
const union = areaOf((i) => masks.bgs(i) || masks.lrg(i));
check(Math.abs(union - MAN.footprint.squareDegrees) < 1 && MAN.footprint.skyShare < 0.5 && MAN.footprint.skyShare > 0.2, `the union is ${union.toFixed(0)} square degrees, ${(MAN.footprint.skyShare * 100).toFixed(1)} % of the sky: never all of it`);
const cellOf = (ra, dec) => { const b = Math.min(B.length - 1, Math.floor((dec + 90) / MAN.footprint.deg)); return B[b].start + (Math.floor(ra / 360 * B[b].n) % B[b].n); };
let inside = 0, seen = 0;
for (let i = 0; i < tile0.count; i += 11) { const r = D.rowOf(tile0, i, MAN.zMax); seen += 1; if (masks[r.red ? 'lrg' : 'bgs'](cellOf(r.ra, r.dec))) inside += 1; }
check(inside / seen > 0.95, `the drawn galaxies lie inside their own sample's footprint (${(100 * inside / seen).toFixed(1)} %)`);
const edges = D.edgesOf(masks.bgs, MAN.footprint.deg);
check(edges.length > 100 && edges.every((s) => s.length === 4 && s.every(Number.isFinite)), `the bright footprint's edge is ${edges.length} segments`);
check(D.edgesOf(() => true, 2).length === 0 && D.edgesOf(() => false, 2).length === 0, 'a sky all in or all out has no edge');

// 4. The layer, and the acceptance.
const listed = DEEP_LAYERS.find((l) => l.id === 'desi');
check(listed && listed.stages.length === 1 && listed.stages[0] === 'local-group' && typeof listed.ask === 'function', 'a deep layer on the Local Group\'s stage only (heroes.js DEEP_LAYERS), told the tier');
const fetched = [];
const load = async (name) => { fetched.push(name); return name.endsWith('.json') ? JSON.parse(manText.toString('utf8')) : buf(name); };
const lineLog = [];
const fakeLine = () => { const l = { up: false, words: null, show(on, w) { this.up = !!(on && w); lineLog.push(this.up); this.text = w; } }; return l; };
stage.setWorld('local-group');
const run = async (tier) => {
  fetched.length = 0;
  const line = fakeLine();
  const L = D.createLayer(THREE, { load, line, quality: () => ({ tier }) });
  const camera = new THREE.PerspectiveCamera(45, 16 / 9, 1e-6, 1e9);
  const sun = stage.toScene({ x: 0, y: 0, z: 0 }, 'sun-inertial', stage.tMs);
  const at = (mly) => camera.position.set(sun.x + mly * 1e6 * LY_KM / stage.unitKm, sun.y, sun.z + 0.3 * mly * 1e6 * LY_KM / stage.unitKm);
  const pts = () => L.group.children.find((o) => o.isPoints);
  const lines = () => L.group.children.find((o) => o.isLineSegments);
  const invariant = (where) => {
    const drawn = L.group.visible && pts() && pts().geometry.drawRange.count > 0;
    check(!drawn || (lines() && lines().visible !== false && L.stats().footprint && line.up), `${where}: the points are drawn with their footprint and the survey line`);
    check(!line.up || drawn, `${where}: the survey line is up only while the points are drawn`);
  };
  at(50); L.frame({ camera, stage, gain: 1, visible: true }); invariant('50 Mly');
  check(fetched.length === 0 && !L.group.visible, 'nothing is fetched before the cosmic-web rung (50 Mly from the Sun)');
  at(3000); L.frame({ camera, stage, gain: 1, visible: true }); invariant('3 Gly, loading');
  await L.loading;
  for (const mly of [3000, 120, 600, 1000, 8000, 20000, 49000, 300]) { at(mly); L.frame({ camera, stage, gain: 1, visible: true }); invariant(`${mly} Mly`); }
  return { L, line, camera, at };
};
{
  const { L, line, camera, at } = await run(2);
  check(L.stats().tiles === MAN.tiles.length && L.stats().points === MAN.count, `a desktop's tier fetches all ${MAN.tiles.length} tiles (${L.stats().points} points)`);
  at(5000); L.frame({ camera, stage, gain: 1, visible: true });
  check(L.group.visible && L.stats().calls === 2 && L.stats().calls <= BUDGETS.deep_desi_draw_calls, `two draw calls from 5 Gly, the points and the footprint (budget ${BUDGETS.deep_desi_draw_calls})`);
  check(line.up && /CC BY 4\.0/.test(line.text.lines[0]) && line.text.lines.length === 3 && /29/.test(line.text.lines[1]), 'the survey line is up with the credit, the licence and the share of the sky');
  const said = line.text.say.replace(/[\s\u00a0\u202f]/g, ' ');
  check(said.includes(`${Math.round(MAN.footprint.squareDegrees / 50) * 50}`.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')) && said.includes(String(MAN.count).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')) && /not mean empty/.test(said), `the read sentence says the square degrees, the count and that outside is not empty: ${said.slice(0, 80)}…`);
  L.group.traverse((o) => { if (o.material && o.material.fragmentShader) for (const src of [o.material.vertexShader, o.material.fragmentShader]) for (const m of src.matchAll(/^uniform \w+ (\w+);/gm)) if (!(m[1] in o.material.uniforms)) problems.push(`the shader's uniform ${m[1]} is not set`); });
  check(!/uTime/.test(D.SHADERS.vertex + D.SHADERS.fragment), 'nothing moves');
  L.frame({ camera, stage, gain: 1, visible: true, before: true });
  check(!L.group.visible && !line.up, 'off, line and all, for a probe\'s before shot');
  L.frame({ camera, stage, gain: 1, visible: false });
  check(!L.group.visible && !line.up, 'off, line and all, on another stage');
  L.frame({ camera, stage, gain: 1, visible: true }); L.hide();
  check(!L.group.visible && !line.up && !L.stats().on, 'hide() (the coordinator off the rungs) takes the points and the line down together');
  L.dispose();
  check(L.group.children.length === 0 && !line.up, 'dispose gives the buffers back and takes the line down');
}
{
  const { L } = await run(0);
  check(L.stats().tiles === 2 && L.stats().points === MAN.tiles[0].count + MAN.tiles[1].count, 'a phone\'s tier fetches two tiles: the same picture, half as dense');
  L.dispose();
}
const warn = console.warn; console.warn = () => {};
{
  const line = fakeLine();
  const bad = D.createLayer(THREE, { load: async () => { throw new Error('x'); }, line });
  const camera = new THREE.PerspectiveCamera(45, 16 / 9, 1e-6, 1e9);
  camera.position.set(5000 * 1e6 * LY_KM / stage.unitKm, 0, 0);
  bad.frame({ camera, stage, gain: 1, visible: true }); await bad.loading; bad.frame({ camera, stage, gain: 1, visible: true });
  check(bad.stats().failed && !bad.group.visible && !line.up, 'a failed fetch is a stat, not a crash, and no line claims a survey that is not drawn');
}
console.warn = warn;
check(D.fadeFor(100) === 0 && D.fadeFor(1000) > 0.99 && D.fadeFor(45000) > 0.99, 'faded in on the way out to the cosmic web, whole to the map\'s edge');

// 5. The words.
const W = COPY.deepCosmos;
for (const k of ['desiTitle', 'desiSky', 'desiKey']) {
  const filled = W[k].replace('{k}', '22').replace('{p}', '29');
  check(filled.length <= 60, `deepCosmos.${k} is ${filled.length} characters (a line of chrome is 60 or fewer)`);
}
check(/CC BY 4\.0/.test(W.desiTitle) && /not observed/.test(W.desiSky) && /square degrees/.test(W.desiSay) && /colour marks the sample/.test(W.desiSay), 'the English says the licence, that the rest was not observed, the area, and what the colour means');
for (const lang of ['es', 'fr', 'de', 'pt', 'ru', 'uk', 'zh', 'hi', 'he', 'ar']) {
  const src = readFileSync(join(JS, `copy/${lang}.js`), 'utf8');
  for (const k of ['desiTitle', 'desiSky', 'desiKey', 'desiSay']) {
    const m = new RegExp(`"?${k}"?: "([^"]*)"`).exec(src);
    check(m && /\{p\}|\{k\}|\{n\}/.test(m[1]) || (m && k === 'desiKey'), `${lang}.js has deepCosmos.${k} with its placeholders`);
  }
  check(/CC BY 4\.0/.test((/"?desiTitle"?: "([^"]*)"/.exec(src) || [])[1] || ''), `${lang}.js keeps the licence's name as it is`);
}

if (problems.length) { console.error(`desi: ${problems.length} problem(s)\n  - ` + problems.join('\n  - ')); process.exit(1); }
console.log(`desi ok: ${MAN.count} DESI DR1 galaxies (${MAN.samples.bgs.drawn} bright, ${MAN.samples.lrg.drawn} red) in ${MAN.tiles.length} tiles, ${bytes} B (a phone ${phone} B); footprint ${MAN.footprint.squareDegrees} square degrees (${(MAN.footprint.skyShare * 100).toFixed(1)} % of the sky); the footprint and the line are up whenever the points are`);
