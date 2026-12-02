// DESI DR1's galaxies at the cosmic-web scale (forge internal #21, was #826; spec 0075 task 23, DS-D05): scene/deep/desi.js, its
// survey line (ui/surveyline.js) and its files (scripts/build_deep_desi.py; DESI Collaboration et al. 2026, CC BY 4.0).
// Run: node tests/test_desi.mjs
//
// 1. The files: the tiles as the manifest says (count, bytes, SHA-256), the budgets, the source, the licence and its read date.
// 2. The distances are the map's one cosmology: every galaxy at data/cosmology.js comovingLy of its redshift, the samples in their bands.
// 3. The footprint: the masks' grid and area as the manifest says, about a third of the sky (never all of it); the outline drawn
//    instead of the cells (no mask, no cell edge shipped; one closed outer ring per sample and cap), the galaxies inside it.
// 4. THE ACCEPTANCE ("DR1 sightline doesn't imply all-sky completeness"): with a real three.js, over a flight from the Sun to the
//    map's edge, whenever the points are drawn the footprint and the survey line are too, and the line is never up without them.
//    Nothing is fetched before the cosmic-web rung; two draw calls (the points, the outline).
//    Round 4: the levels of detail (denser near us, a phone's within its budget, the near ones fetched only near them), the fog and the
//    cap (the survey's own light never reaches white), and the arrival (ui/webrung.js) outside the survey's wedge, looking at it.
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
const { eclToEq } = await import(join(JS, 'scene/nebulae.js'));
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

// 1. The files: one tile per level of detail (scripts/build_deep_desi.py LEVELS), a phone's tier the tier-0 ones.
let total = 0, bytes = manText.length, phone = manText.length;
for (const tl of MAN.tiles) {
  const raw = readFileSync(join(DATA, tl.file));
  check(createHash('sha256').update(raw).digest('hex') === tl.sha256 && raw.length === tl.bytes, `${tl.file} is the size and hash the manifest says`);
  const tile = D.parseTile(buf(tl.file));
  check(tile.count === tl.count, `${tl.file} holds ${tl.count} rows`);
  total += tile.count; bytes += raw.length;
  if (D.tilesFor(0, [tl]).length) phone += raw.length;
}
check(total === MAN.count && total >= 300000 && total <= 600000, `the sample is ${total} galaxies (300 000 to 600 000)`);
check(MAN.count === MAN.samples.bgs.drawn + MAN.samples.lrg.drawn, 'the samples add up to the sample');
check(bytes <= BUDGETS.deep_desi_bytes, `all the files are within the budget (${bytes} B of ${BUDGETS.deep_desi_bytes}; registry/budgets.yaml deep_desi_bytes)`);
check(phone <= BUDGETS.deep_desi_phone_bytes, `a phone's tiles and the manifest are within its budget (${phone} B of ${BUDGETS.deep_desi_phone_bytes})`);
// The levels: four, level 0 the coarse survey for every device, the near ones each with the redshift its detail is near.
const lv = MAN.tiles.map((tl) => tl.level);
check(lv.join() === '0,1,2,3' && MAN.tiles[0].tier === 0 && !MAN.tiles[0].nearZ && MAN.tiles.every((tl) => [0, 1, 2].includes(tl.tier)), `four levels of detail, level 0 for every device and always fetched (${lv.join()})`);
check(D.tilesFor(2, MAN.tiles).length === 4 && D.tilesFor(0, MAN.tiles).length >= 2 && D.tilesFor(0, MAN.tiles).length < 4, `a desktop fetches all four, a phone ${D.tilesFor(0, MAN.tiles).length}`);
check(MAN.tiles.filter((tl) => tl.nearZ).length >= 2 && MAN.tiles.filter((tl) => tl.nearZ).every((tl) => tl.nearZ > 0.05 && tl.nearZ < 0.3), 'the near-detail levels say how near their detail is (z 0.05 to 0.3)');
const shareAt = (k, z) => MAN.levels.rows.reduce((a, r) => a + (r[k].near && r[k].z0 ? r[k].flat + r[k].near / (1 + (z / r[k].z0) ** 4) : r[k].flat), 0);
check(shareAt('bgs', 0.05) > 0.3 && shareAt('bgs', 0.05) < 1 && shareAt('bgs', 0.4) < 0.05 && shareAt('bgs', 0.05) > 8 * shareAt('bgs', 0.4), `denser near us: ${(100 * shareAt('bgs', 0.05)).toFixed(0)} % of the bright galaxies at z 0.05, ${(100 * shareAt('bgs', 0.4)).toFixed(1)} % at z 0.4`);
for (const [z, want] of MAN.levels.shareAt.bgs) check(Math.abs(shareAt('bgs', z) - want) < 1e-3, `the manifest's share at z ${z} is its levels' (${want})`);
{
  // The rows agree: near us the drawn bright galaxies against the catalogue's are the levels' share (the catalogue's count from round 3's 4.5 %).
  const near = MAN.tiles.reduce((a, tl) => { const tile = D.parseTile(buf(tl.file)); let n = 0; for (let i = 0; i < tile.count; i += 1) { const r = D.rowOf(tile, i, MAN.zMax); if (!r.red && r.z < 0.1) n += 1; } return a + n; }, 0);
  const far = MAN.tiles.reduce((a, tl) => { const tile = D.parseTile(buf(tl.file)); let n = 0; for (let i = 0; i < tile.count; i += 1) { const r = D.rowOf(tile, i, MAN.zMax); if (!r.red && r.z >= 0.3) n += 1; } return a + n; }, 0);
  check(near > 6 * far, `more drawn near us than far: ${near} bright galaxies within z 0.1, ${far} past z 0.3`);
}
let threw = false; try { D.parseTile(new ArrayBuffer(22)); } catch { threw = true; }
check(threw, 'a file that is not a tile is refused');

// 2. The distances.
const table = D.distanceTable(MAN.zMax);
let worst = 0;
for (let z = 0.0137; z < MAN.zMax; z += 0.0731) worst = Math.max(worst, Math.abs(D.mlyAt(table, z) - comovingLy(z) / 1e6));
check(worst < 0.05, `the table is data/cosmology.js to ${worst.toFixed(4)} Mly (under 0.05)`);
const tileA = D.parseTile(buf(MAN.tiles[0].file));
const p0 = D.pointsOf(tileA, MAN.zMax, table);
let off = 0, bands = true, reds = 0;
for (let i = 0; i < p0.count; i += 37) {
  const r = D.rowOf(tileA, i, MAN.zMax);
  const d = Math.hypot(p0.pos[i * 3], p0.pos[i * 3 + 1], p0.pos[i * 3 + 2]);
  off = Math.max(off, Math.abs(d - comovingLy(r.z) / 1e6));
  const band = MAN.samples[r.red ? 'lrg' : 'bgs'].z;
  if (r.z < band[0] - 1e-3 || r.z > band[1] + 1e-3) bands = false;
  if (r.red) reds += 1;
}
check(off < 1, `each galaxy is at the comoving distance of its redshift (worst ${off.toFixed(3)} Mly, float32)`);
check(bands, 'each sample stays in its own band of redshift (bright 0.01 to 0.5, red 0.4 to 1.1)');
check(reds > 0 && reds < p0.count / 37, 'level 0 holds both samples');
{
  const pole = D.outlinePositions([{ pts: [[0, 89.999], [0, 90], [90, 89.999]] }], 1);
  const e = 23.4392911 * Math.PI / 180;
  check(Math.abs(pole[5] - Math.cos(e)) < 1e-4 && Math.abs(pole[4] - Math.sin(e)) < 1e-4, 'Dec +90 is the celestial pole on the ecliptic axes');
  const quarter = D.outlinePositions([{ pts: [[0, 0], [90, 0]] }], 1);
  check(quarter.length / 6 >= 2 * 90 / D.SHAPE.stepDeg && quarter.every(Number.isFinite), 'a long side is cut into pieces that follow the sphere, both ways round the ring');
}

// 3. The footprint. What is OBSERVED is the masks' (registry/desi/footprint-masks.json, built from the catalogues, not served): its
// area and its share of the sky are the manifest's. What is DRAWN is the outline (scripts/build_deep_desi.py outline_of): no mask
// and no cell edge is shipped, and each sample has one closed outer ring per galactic cap, with only its large holes.
const MASKS = JSON.parse(readFileSync(join(ROOT, MAN.footprint.outline.masks.file), 'utf8'));
check(createHash('sha256').update(readFileSync(join(ROOT, MAN.footprint.outline.masks.file))).digest('hex') === MAN.footprint.outline.masks.sha256, 'the masks are the ones the outline was built from');
check(!/"bits"/.test(manText.toString('utf8')) && Object.values(MAN.footprint.bySample).every((v) => !('bits' in v)), 'the manifest ships no mask: the page gets the outline');
const B = (() => { const out = []; let start = 0; for (let b = 0; b < Math.round(180 / MASKS.deg); b++) { const lo = -90 + b * MASKS.deg; const n = Math.max(1, Math.round(360 * Math.cos((lo + MASKS.deg / 2) * Math.PI / 180) / MASKS.deg)); out.push({ lo, n, start }); start += n; } return out; })();
const cells = B.reduce((a, b) => a + b.n, 0);
check(new RegExp(`${cells} cells`).test(MAN.footprint.grid), `the grid is the bake's (${cells} cells)`);
const maskOf = (b64) => { const raw = Buffer.from(b64, 'base64'); return (k) => ((raw[k >> 3] >> (k & 7)) & 1) === 1; };
const sq = (180 / Math.PI) ** 2;
const areaOf = (on) => B.reduce((a, b) => { let k = 0; for (let c = 0; c < b.n; c++) if (on(b.start + c)) k += 1; return a + k * 2 * Math.PI * (Math.sin((b.lo + MASKS.deg) * Math.PI / 180) - Math.sin(b.lo * Math.PI / 180)) / b.n * sq; }, 0);
const masks = {};
for (const k of ['bgs', 'lrg']) {
  masks[k] = maskOf(MASKS.bySample[k].bits);
  const a = areaOf(masks[k]);
  check(Math.abs(a - MAN.footprint.bySample[k].squareDegrees) < 1, `the ${k} footprint is ${a.toFixed(0)} square degrees observed, as the manifest says`);
  check(a > 8000 && a < 11000, `and near DESI's own figure for DR1's Main Survey (bright 9 739, dark 9 528 square degrees): ${a.toFixed(0)}`);
}
const union = areaOf((i) => masks.bgs(i) || masks.lrg(i));
check(Math.abs(union - MAN.footprint.squareDegrees) < 1 && MAN.footprint.skyShare < 0.5 && MAN.footprint.skyShare > 0.2, `the union is ${union.toFixed(0)} square degrees, ${(MAN.footprint.skyShare * 100).toFixed(1)} % of the sky: never all of it`);
// The outline.
const rings = D.ringsOf(MAN.footprint.outline);
const CAPS = ['ngc', 'sgc'];
// RA unwrapped about a ring's own first point (a southern ring crosses RA 0), then the even-odd rule.
const unwrap = (ra, ref) => ra - 360 * Math.round((ra - ref) / 360);
const inside = (ring, ra, dec) => { const ref = ring.pts[0][0]; const x = unwrap(ra, ref); let c = false; for (let i = 0, j = ring.pts.length - 1; i < ring.pts.length; j = i++) { const [xi, yi] = [unwrap(ring.pts[i][0], ref), ring.pts[i][1]]; const [xj, yj] = [unwrap(ring.pts[j][0], ref), ring.pts[j][1]]; if ((yi > dec) !== (yj > dec) && x < (xj - xi) * (dec - yi) / (yj - yi) + xi) c = !c; } return c; };
const inOutline = (k, ra, dec) => { const mine = rings.filter((r) => r.sample === k); return mine.some((r) => !r.hole && inside(r, ra, dec)) && !mine.some((r) => r.hole && inside(r, ra, dec)); };
for (const k of ['bgs', 'lrg']) {
  const mine = rings.filter((r) => r.sample === k);
  for (const cap of CAPS) check(mine.filter((r) => r.cap === cap && !r.hole).length === 1, `the ${k} outline has ONE closed outer ring in the ${cap} cap (${mine.filter((r) => r.cap === cap && !r.hole).length})`);
  check(mine.length <= 6 && mine.every((r) => r.pts.length >= 12 && r.pts.every((p) => Number.isFinite(p[0]) && Number.isFinite(p[1]))), `the ${k} outline is ${mine.length} rings (its outer two and at most four large holes), each a closed line of points`);
  const holes = MAN.footprint.outline.bySample[k].filter((r) => r.hole);
  check(holes.every((r) => r.squareDegrees >= 150), `the ${k} holes kept are each 150 square degrees or more (smaller ones are filled): ${holes.map((r) => r.squareDegrees).join(', ') || 'none'}`);
  for (const h of mine.filter((r) => r.hole)) check(mine.some((r) => !r.hole && r.cap === h.cap && inside(r, h.pts[0][0], h.pts[0][1])), `a ${k} hole in the ${h.cap} cap lies inside that cap's outer ring`);
  // No cell edge: a mask's edge runs along parallels and meridians, a step of 0.5 degree at a time; the outline's sides do not.
  let sides = 0, square = 0;
  for (const r of mine) for (let i = 0; i < r.pts.length; i++) { const [a, b] = [r.pts[i], r.pts[(i + 1) % r.pts.length]]; sides += 1; if (Math.abs(a[0] - b[0]) < 1e-9 || Math.abs(a[1] - b[1]) < 1e-9) square += 1; }
  check(square / sides < 0.05, `the ${k} outline is not a cell edge: ${(100 * square / sides).toFixed(1)} % of its ${sides} sides run along a parallel or a meridian`);
  check(sides < 2000, `the ${k} outline is ${sides} sides, simplified (the mask's cell edges were tens of thousands of segments)`);
  const enclosed = MAN.footprint.outline.enclosedSquareDegrees[k];
  check(enclosed >= MAN.footprint.bySample[k].squareDegrees && enclosed < 1.5 * MAN.footprint.bySample[k].squareDegrees, `the ${k} outline encloses ${enclosed} square degrees: the observed ${MAN.footprint.bySample[k].squareDegrees} and the gaps between tiles, not more than half again`);
}
const tile0 = D.parseTile(buf(MAN.tiles[0].file));
let inn = 0, seen = 0;
for (let i = 0; i < tile0.count; i += 11) { const r = D.rowOf(tile0, i, MAN.zMax); seen += 1; if (inOutline(r.red ? 'lrg' : 'bgs', r.ra, r.dec)) inn += 1; }
check(inn / seen > 0.97, `the drawn galaxies lie inside their own sample's outline (${(100 * inn / seen).toFixed(1)} %)`);
{
  const pos = D.outlinePositions(rings.filter((r) => r.sample === 'bgs'), 1);
  check(pos.length > 0 && pos.length / 6 < 6000 && pos.every(Number.isFinite), `the bright outline is ${pos.length / 6} line pieces on the sphere`);
}

// 4. The layer, and the acceptance.
const listed = DEEP_LAYERS.find((l) => l.id === 'desi');
check(listed && listed.stages.length === 1 && listed.stages[0] === 'local-group' && typeof listed.ask === 'function', 'a deep layer on the Local Group\'s stage only (heroes.js DEEP_LAYERS), told the tier');
const fetched = [];
const load = async (name) => { fetched.push(name); return name.endsWith('.json') ? JSON.parse(manText.toString('utf8')) : buf(name); };
const lineLog = [];
const fakeLine = () => { const l = { up: false, words: null, show(on, w) { this.up = !!(on && w); lineLog.push(this.up); this.text = w; } }; return l; };
stage.setWorld('local-group');
const sunS = stage.toScene({ x: 0, y: 0, z: 0 }, 'sun-inertial', stage.tMs);
const U = (mly) => mly * 1e6 * LY_KM / stage.unitKm;
const make = (tier) => {
  const line = fakeLine();
  const L = D.createLayer(THREE, { load, line, quality: () => ({ tier }) });
  const camera = new THREE.PerspectiveCamera(45, 16 / 9, 1e-6, 1e9);
  const at = (mly) => camera.position.set(sunS.x + U(mly), sunS.y, sunS.z + 0.3 * U(mly));
  // A few frames with the fetches between them: each frame asks for the next tile the camera's place wants.
  const settle = async () => { for (let i = 0; i < 12; i++) { L.frame({ camera, stage, gain: 1, visible: true }); await L.loading; } };
  return { L, line, camera, at, settle };
};
const run = async (tier) => {
  fetched.length = 0;
  const { L, line, camera, at, settle } = make(tier);
  const drawn = () => L.group.visible && L.points && L.points.visible !== false && L.points.geometry.drawRange.count > 0;
  const lines = () => L.group.children.find((o) => o.isLineSegments);
  const invariant = (where) => {
    check(!drawn() || (lines() && lines().visible !== false && L.stats().footprint && line.up), `${where}: the points are drawn with their footprint and the survey line`);
    check(!line.up || drawn(), `${where}: the survey line is up only while the points are drawn`);
  };
  at(50); L.frame({ camera, stage, gain: 1, visible: true }); invariant('50 Mly');
  check(fetched.length === 0 && !L.group.visible, 'nothing is fetched before the cosmic-web rung (50 Mly from the Sun)');
  at(3000); L.frame({ camera, stage, gain: 1, visible: true }); invariant('3 Gly, loading');
  await settle();
  for (const mly of [3000, 120, 600, 1000, 8000, 20000, 49000, 300]) { at(mly); L.frame({ camera, stage, gain: 1, visible: true }); invariant(`${mly} Mly`); await L.loading; L.frame({ camera, stage, gain: 1, visible: true }); invariant(`${mly} Mly, a tile later`); }
  return { L, line, camera, at, settle };
};
{
  const { L, line, camera, at } = await run(2);
  check(L.stats().tiles === MAN.tiles.length && L.stats().points === MAN.count, `a desktop's tier near the survey fetches all ${MAN.tiles.length} levels (${L.stats().points} points)`);
  at(5000); L.frame({ camera, stage, gain: 1, visible: true });
  check(L.group.visible && L.stats().calls === 2 && L.stats().calls <= BUDGETS.deep_desi_draw_calls, `two draw calls from 5 Gly, the points and the footprint (budget ${BUDGETS.deep_desi_draw_calls})`);
  check(L.points && L.group.children.filter((o) => o.isPoints).length === 1 && L.group.children.includes(L.points) && L.group.children.filter((o) => o.isMesh).length === 0, 'the galaxies are ONE Points in the layer (no pass, no full-screen mesh)');
  check(line.up && /CC BY 4\.0/.test(line.text.lines[0]) && line.text.lines.length === 3 && /29/.test(line.text.lines[1]), 'the survey line is up with the credit, the licence and the share of the sky');
  const one = Math.round((MAN.samples.bgs.inCatalogue + MAN.samples.lrg.inCatalogue) / MAN.count);
  check(line.text.lines[0].includes(`1 in ${one} `), `the line says the share drawn of the two catalogues (1 in ${one}): ${line.text.lines[0]}`);
  const said = line.text.say.replace(/[\s  ]/g, ' ');
  check(said.includes(`${Math.round(MAN.footprint.squareDegrees / 50) * 50}`.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')) && said.includes(String(MAN.count).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')) && /not mean empty/.test(said), `the read sentence says the square degrees, the count and that outside is not empty: ${said.slice(0, 80)}…`);
  const mats = [L.points.material];
  L.group.traverse((o) => { if (o.material) mats.push(o.material); });
  for (const m of mats) if (m.fragmentShader) for (const src of [m.vertexShader, m.fragmentShader]) for (const u of src.matchAll(/^uniform \w+ (\w+);/gm)) if (!(u[1] in m.uniforms)) problems.push(`the shader's uniform ${u[1]} is not set (${m.name})`);
  check(!/uTime/.test(D.SHADERS.vertex + D.SHADERS.fragment), 'nothing moves');
  // The fog (round 4): the points' light falls with the distance from the CAMERA, in the shader and in the pure mirror of it.
  check(/uniform vec3 uFog;/.test(D.SHADERS.vertex) && /exp\( -pow\( d \/ uFog\.x, uFog\.y \) \)/.test(D.SHADERS.vertex) && /\* fog \*/.test(D.SHADERS.vertex), 'the vertex shader fades a point with its distance from the camera (uFog)');
  const fm = D.fogMlyFor(1000);
  check(D.fogAt(100, fm) > 0.9 && D.fogAt(3000, fm) < 0.3 && D.fogAt(3000, fm) >= D.SHAPE.fogFloor && D.fogAt(1e6, fm) >= D.SHAPE.fogFloor - 1e-9, `from 1 Gly a point 100 Mly from the camera keeps ${D.fogAt(100, fm).toFixed(2)} of its light, one 3 Gly away ${D.fogAt(3000, fm).toFixed(2)} (never under ${D.SHAPE.fogFloor})`);
  check(D.fogMlyFor(25000) > D.fogMlyFor(4000) && D.fogMlyFor(4000) > D.fogMlyFor(200) && D.fogMlyFor(200) === D.SHAPE.fogMinMly, 'the fog scales with the camera\'s distance from the Sun, never under its floor');
  check(L.stats().fogMly === Math.round(D.fogMlyFor(Math.hypot(5000, 1500))) && L.points.material.uniforms.uFog.value.x === L.stats().fogMly, `the layer sets the fog for the camera's place (${L.stats().fogMly} Mly)`);
  // The cap (round 4): each point is laid OVER the ones under it (premultiplied), so a pile tends to SHAPE.cap of its colour and
  // never passes it: the survey's own light never reaches white.
  check(D.SHAPE.cap > 0.5 && D.SHAPE.cap <= 0.85 && Math.max(...D.SHAPE.bright, ...D.SHAPE.red) <= 1, `the cap is ${D.SHAPE.cap} of white, and no colour channel is over 1`);
  const m = L.points.material;
  check(m.blending === THREE.CustomBlending && m.blendEquation === THREE.AddEquation && m.blendSrc === THREE.OneFactor && m.blendDst === THREE.OneMinusSrcAlphaFactor, 'the points are laid over what is under them (One, OneMinusSrcAlpha), not added');
  check(/uniform float uCap;/.test(D.SHADERS.fragment) && /float a = clamp\( f \* vA \/ uCap, 0\.0, 1\.0 \);/.test(D.SHADERS.fragment) && /\* uCap \* a, a \)/.test(D.SHADERS.fragment) && m.uniforms.uCap.value === D.SHAPE.cap, 'the fragment shader writes its colour times the cap times its opacity, and that opacity');
  for (const [n, a] of [[1, 0.05], [10, 0.05], [100, 0.05], [1e4, 0.3], [1e6, 1]]) check(D.overCap(n, a) <= D.SHAPE.cap, `${n} points of opacity ${a} on one pixel: ${D.overCap(n, a).toFixed(4)} of white at most (the cap ${D.SHAPE.cap})`);
  check(Math.abs(D.overCap(1, 0.01) - 0.01 * D.SHAPE.cap) < 1e-9 && D.overCap(3, 0.01) > 2.9 * D.overCap(1, 0.01), 'a few points add up as plain light would');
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
  const want = D.tilesFor(0, MAN.tiles);
  check(L.stats().tiles === want.length && L.stats().points === want.reduce((a, tl) => a + tl.count, 0), `a phone's tier fetches its ${want.length} levels (${L.stats().points} points)`);
  L.dispose();
}
{
  // Fewer far away: a desktop whose camera first meets the survey from 25 billion light-years fetches the coarse levels only.
  fetched.length = 0;
  const { L, at, settle } = make(2);
  at(25000 / Math.hypot(1, 0.3)); await settle();
  const near = MAN.tiles.filter((tl) => tl.nearZ).map((tl) => tl.file);
  check(L.stats().loaded && near.every((f) => !fetched.includes(f)) && L.stats().tiles === MAN.tiles.length - near.length, `from 25 Gly only the coarse levels are fetched (${fetched.filter((f) => f.endsWith('.bin')).join(', ')})`);
  at(3000); await settle();
  check(near.every((f) => fetched.includes(f)) && L.stats().points === MAN.count, 'and the near levels as the camera comes within a few billion light-years');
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
// The arrival (round 4, ui/webrung.js): outside the survey's northern wedge, square to its fan, a few billion light-years out.
{
  const { webPose } = await import(join(JS, 'ui/webrung.js'));
  for (const [aspect, name] of [[1600 / 900, 'a wide screen'], [390 / 844, 'a phone held upright']]) {
    const p = D.arrivalPose(aspect, 45);
    const cam = p.target.map((v, i) => v + p.side[i] * p.distanceMly);
    const camMly = Math.hypot(...cam);
    const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    check(Math.abs(dot(p.side, p.up)) < 1e-9 && Math.abs(Math.hypot(...p.up) - 1) < 1e-9, `${name}: the camera's up is square to its line of sight`);
    // Outside: the camera's direction from the Sun is in neither sample's outline, so no drawn galaxy is round it.
    const q = eclToEq(cam.map((v) => v / camMly));
    const ra = (Math.atan2(q[1], q[0]) * 180 / Math.PI + 360) % 360, dec = Math.asin(q[2]) * 180 / Math.PI;
    check(!inOutline('bgs', ra, dec) && !inOutline('lrg', ra, dec), `${name}: the camera stands outside the survey (RA ${ra.toFixed(0)}, Dec ${dec.toFixed(0)} from the Sun is in neither outline)`);
    let nearest = Infinity, ahead = 0, seen = 0;
    const tile = D.parseTile(buf(MAN.tiles[0].file));
    const pts = D.pointsOf(tile, MAN.zMax, table);
    for (let i = 0; i < pts.count; i += 7) {
      const d = [pts.pos[i * 3] - cam[0], pts.pos[i * 3 + 1] - cam[1], pts.pos[i * 3 + 2] - cam[2]];
      const r = Math.hypot(...d);
      nearest = Math.min(nearest, r);
      seen += 1; if (-dot(d, p.side) / r > Math.cos(40 * Math.PI / 180)) ahead += 1;
    }
    check(nearest > 1000, `${name}: the nearest drawn galaxy is ${(nearest / 1000).toFixed(1)} billion light-years from the camera (over 1)`);
    check(ahead / seen > 0.5, `${name}: the survey is in front of the camera (${(100 * ahead / seen).toFixed(0)} % of level 0 within 40 degrees of the line of sight)`);
    // Round 4b: the fan inside the part of the screen the chrome leaves clear (the panel, the timeline bar, the survey line's box).
    check(p.box.x0 >= p.safe.x0 - 1e-9 && p.box.x1 <= p.safe.x1 + 1e-9 && p.box.y0 >= p.safe.y0 - 1e-9 && p.box.y1 <= p.safe.y1 + 1e-9, `${name}: the fan falls inside the clear part of the screen (fan x ${p.box.x0.toFixed(2)}..${p.box.x1.toFixed(2)}, y ${p.box.y0.toFixed(2)}..${p.box.y1.toFixed(2)}; clear x ${p.safe.x0.toFixed(2)}..${p.safe.x1.toFixed(2)}, y ${p.safe.y0.toFixed(2)}..${p.safe.y1.toFixed(2)})`);
    if (aspect > 1) check(p.distanceMly >= 3000 && p.distanceMly <= 5500 && !p.tall, `${name}: ${(p.distanceMly / 1000).toFixed(1)} billion light-years from the fan's middle (3 to 5.5)`);
    else check(p.distanceMly > 3000 && p.distanceMly <= D.ARRIVAL.maxMly && p.tall, `${name}: farther, so the fan's width fits (${(p.distanceMly / 1000).toFixed(1)} billion light-years)`);
    const w = webPose(aspect, 45, null);
    check(Math.abs(w.distanceKm / (p.distanceMly * 1e6 * LY_KM) - 1) < 1e-9 && w.targetKm.every((v, i) => Math.abs(v - p.target[i] * 1e6 * LY_KM) <= 1e-9 * p.distanceMly * 1e6 * LY_KM), `${name}: ui/webrung.js flies to that pose`);
  }
  // The clear part from the page's chrome (ui/webrung.js measures it on the press): a desktop's side panel, rail and timeline bar,
  // and room for the survey line under the top; a phone's top chips, its survey line and its sheet.
  const { safeFromRects } = await import(join(JS, 'ui/webrung.js'));
  const desk = safeFromRects([{ left: 20, right: 380, top: 20, bottom: 880 }, { left: 1530, right: 1580, top: 20, bottom: 500 }, { left: 710, right: 1270, top: 778, bottom: 876 }], 1600, 900, 96);
  check(Math.abs(desk.left - 388 / 1600) < 1e-9 && Math.abs(desk.right - 78 / 1600) < 1e-9 && Math.abs(desk.bottom - 130 / 900) < 1e-9 && Math.abs(desk.top - 104 / 900) < 1e-9, `a desktop's clear part: ${JSON.stringify(desk)}`);
  const phone = safeFromRects([{ left: 16, right: 374, top: 8, bottom: 104 }, { left: 0, right: 390, top: 700, bottom: 844 }, { left: 16, right: 374, top: 592, bottom: 690 }], 390, 844, 110);
  check(phone.top > 0.25 && phone.bottom > 0.3 && phone.left < 0.05, `a phone's clear part: ${JSON.stringify(phone)}`);
  const pp = D.arrivalPose(390 / 844, 45, phone);
  check(pp.tall && pp.box.y1 <= pp.safe.y1 + 1e-9 && pp.box.y0 >= pp.safe.y0 - 1e-9 && pp.distanceMly <= D.ARRIVAL.maxMly, `a phone's fan clears its top and its foot (${(pp.distanceMly / 1000).toFixed(1)} billion light-years)`);
  // Issue #731: the southern wedge. Round 4b's framing stays (square to the north's fan, about 5 billion light-years back on a
  // desktop); a wide screen turns the view half round its line of sight so the fan opens DOWN from the Sun and the southern wedge
  // goes up and off the top, never under the timeline bar. The camera is never tilted off the north fan's axis.
  {
    const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const d2r = Math.PI / 180;
    const OBL = 23.4392911 * d2r;
    const unitOf = (ra, dec) => {
      const c = Math.cos(dec * d2r), q = [c * Math.cos(ra * d2r), c * Math.sin(ra * d2r), Math.sin(dec * d2r)];
      return [q[0], q[1] * Math.cos(OBL) + q[2] * Math.sin(OBL), -q[1] * Math.sin(OBL) + q[2] * Math.cos(OBL)];
    };
    const axis = unitOf(D.ARRIVAL.ra, D.ARRIVAL.dec);
    const ew = [-Math.sin(D.ARRIVAL.ra * d2r), Math.cos(D.ARRIVAL.ra * d2r), 0];
    const ewEcl = [ew[0], ew[1] * Math.cos(OBL) + ew[2] * Math.sin(OBL), -ew[1] * Math.sin(OBL) + ew[2] * Math.cos(OBL)];
    // The arrival's coarse southern ring is the manifest's own corners.
    const sgcPts = rings.filter((r) => r.sample === 'bgs' && r.cap === 'sgc' && !r.hole).flatMap((r) => r.pts);
    const stray = D.ARRIVAL.south.filter(([ra, dec]) => !sgcPts.some(([fr, fd]) => Math.abs(((fr - ra + 540) % 360) - 180) <= 0.5 && Math.abs(fd - dec) <= 0.5));
    check(D.ARRIVAL.south.length >= 16 && stray.length === 0, `the arrival's southern ring is the manifest's corners (${stray.length} of ${D.ARRIVAL.south.length} not)`);
    // The south's galaxies drawn (level 0, every one in the southern cap's bright or red outline).
    const sgcRings = rings.filter((r) => r.cap === 'sgc');
    const inSouth = (ra, dec) => sgcRings.some((r) => !r.hole && inside(r, ra, dec)) && !sgcRings.some((r) => r.hole && inside(r, ra, dec));
    const pts0 = D.pointsOf(D.parseTile(buf(MAN.tiles[0].file)), MAN.zMax, table);
    const south = [];
    for (let i = 0; i < pts0.count; i++) {
      const v = [pts0.pos[i * 3], pts0.pos[i * 3 + 1], pts0.pos[i * 3 + 2]];
      const r = Math.hypot(...v);
      if (r < D.SHAPE.in[0]) continue;
      const q = eclToEq(v.map((x) => x / r));
      const ra = (Math.atan2(q[1], q[0]) * 180 / Math.PI + 360) % 360, dec = Math.asin(q[2]) * 180 / Math.PI;
      if (inSouth(ra, dec)) south.push(v);
    }
    check(south.length > 1000, `the southern cap's drawn galaxies at level 0: ${south.length}`);
    // Each sample's outline as drawn, at its far end.
    const farOf = { bgs: comovingLy(MAN.samples.bgs.z[1]) / 1e6, lrg: comovingLy(MAN.samples.lrg.z[1]) / 1e6 };
    const onScreen = (q) => q && q[0] >= -1 && q[0] <= 1 && q[1] >= -1 && q[1] <= 1;
    for (const [name, aspect, safe] of [['a desktop, measured', 1600 / 900, desk], ['a wide screen', 1600 / 900, null], ['a 4:3 screen', 4 / 3, null], ['a phone, measured', 390 / 844, phone], ['a phone', 390 / 844, null]]) {
      const p = D.arrivalPose(aspect, 45, safe);
      check(Math.abs(dot(p.side, axis)) < 1e-9 && Math.abs(dot(p.side, ewEcl)) < 1e-9, `${name}: the camera is square to the north's fan, on its axis (never tilted)`);
      check(p.box.x0 >= p.safe.x0 - 1e-9 && p.box.x1 <= p.safe.x1 + 1e-9 && p.box.y0 >= p.safe.y0 - 1e-9 && p.box.y1 <= p.safe.y1 + 1e-9, `${name}: the north fan's outline is inside the clear part`);
      let shown = 0, n = 0;
      for (const r of sgcRings.filter((r) => !r.hole)) for (const [ra, dec] of r.pts) { n += 1; if (onScreen(p.project(unitOf(ra, dec).map((v) => v * farOf[r.sample])))) shown += 1; }
      check(n > 100 && shown === 0, `${name}: the southern cap's outline as drawn is wholly off screen (${shown} of ${n} corners on it)`);
      let foot = 0;
      for (const v of south) { const q = p.project(v); if (onScreen(q) && q[1] < p.safe.y0) foot += 1; }
      const sun = p.project([0, 0, 0]);
      if (!p.tall) {
        check(p.turned && !p.foot && foot === 0, `${name}: the fan opens down from the Sun and no southern galaxy shows under the foot's chrome (${foot} of ${south.length}), ${(p.distanceMly / 1000).toFixed(1)} billion light-years back`);
      } else {
        // A phone keeps round 4b's way: the fan on its side, the southern wedge off the screen's side.
        const mid = south.reduce((acc, v) => acc.map((x, i) => x + v[i] / south.length), [0, 0, 0]);
        const m = p.project(mid);
        check(!p.turned && m && Math.abs(m[0] - sun[0]) > 2 * Math.abs(m[1] - sun[1]), `${name}: the southern wedge runs off the side of the screen, as round 4b (${foot} of ${south.length} under the foot, at the far corner)`);
      }
    }
  }

}
check(D.SHAPE.in[0] === D.SHAPE.loadMly && D.SHAPE.in[0] === 150 && D.SHAPE.in[1] === 400, `the fade starts at the rung's 150 million light-years, where the tiles are fetched, and is whole by 400 (${D.SHAPE.in.join(' to ')})`);
check(D.fadeFor(100) === 0 && D.fadeFor(150) === 0 && D.fadeFor(250) > 0.2 && D.fadeFor(250) < 0.8 && D.fadeFor(400) > 0.99 && D.fadeFor(45000) > 0.99, 'nothing at 150 Mly, part way at 250, whole from 400 to the map\'s edge');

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
