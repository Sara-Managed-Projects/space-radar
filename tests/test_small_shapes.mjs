// tests/test_small_shapes.mjs -- the small bodies routed by name from data/smallshapes.js (models/layers-3, forge #65 and #66).
//
//   node tests/test_small_shapes.mjs
//
// 1. Each entry's file ships, has its registry/models.yaml row (named by the file), and stays inside that row's budget_tris.
// 2. Each body wears its own shape once scene/sourcedtables.js is in, and only a record of its klass does: "Phoebe" the moon, never a craft or a comet.
// 3. Before the table is in (the boot), realmodels.js names none of them: the table adds no route to the first visit.
// 4. The card has a sentence for each `seen` (copy/en.later.js objectSeenLater), and each `spin` is the IAU form scene/moonshape.js reads.
// 5. The card's drawing line names the published model, for a moon too.
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const problems = [];
const check = (ok, what) => { if (!ok) problems.push(what); };

const { REAL_MODELS, realModelFor } = await import(pathToFileURL(join(ROOT, 'site/js/scene/realmodels.js')).href);
const { SMALL_SHAPES } = await import(pathToFileURL(join(ROOT, 'site/js/data/smallshapes.js')).href);
const keys = Object.keys(SMALL_SHAPES);
check(keys.length >= 3, `data/smallshapes.js was read (${keys.length} entries)`);

// 3, before the table is loaded
const BODIES = { phoebe: ['Phoebe', 'moon'], pallas: ['Pallas', 'asteroid'], phaethon: ['Phaethon', 'asteroid'] };
for (const k of keys) check(!Object.prototype.hasOwnProperty.call(REAL_MODELS.named, k), `scene/realmodels.js names ${k} itself: its route belongs in data/smallshapes.js, off the boot graph`);
for (const [k, [name, klass]] of Object.entries(BODIES)) {
  const before = realModelFor({ id: `t-${k}`, name, klass, layer: klass === 'moon' ? 'moons' : 'asteroids', meta: {} });
  check(!before || before.file !== SMALL_SHAPES[k].file, `${name} wears ${SMALL_SHAPES[k].file} before scene/sourcedtables.js is loaded`);
}
check(!/smallshapes/.test(readFileSync(join(ROOT, 'site/js/scene/realmodels.js'), 'utf8').replace(/\/\/.*$/gm, '')), 'scene/realmodels.js imports data/smallshapes.js: it would be in the boot graph');

await import(pathToFileURL(join(ROOT, 'site/js/scene/sourcedtables.js')).href);

// 1
const yaml = readFileSync(join(ROOT, 'registry/models.yaml'), 'utf8');
function trianglesOf(path) {
  const b = readFileSync(path);
  const doc = JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12)).toString('utf8'));
  let n = 0;
  for (const m of doc.meshes || []) for (const p of m.primitives || []) n += (p.indices != null ? doc.accessors[p.indices].count : doc.accessors[p.attributes.POSITION].count) / 3;
  return n;
}
for (const [k, e] of Object.entries(SMALL_SHAPES)) {
  const path = join(ROOT, 'site/models', e.file);
  const id = e.file.replace(/\.glb$/, '');
  const row = yaml.split('\n').find((l) => l.startsWith(`  - {id: ${id}, file: site/models/${e.file},`));
  check(existsSync(path), `${k}: site/models/${e.file} does not ship`);
  check(!!row, `${k}: registry/models.yaml has no real_models row for ${e.file}`);
  if (!row || !existsSync(path)) continue;
  check(/data\/smallshapes\.js/.test(row), `${id}: its used_for does not say it is routed from data/smallshapes.js`);
  const budget = Number((row.match(/budget_tris: (\d+)/) || [])[1] || 0);
  const tris = trianglesOf(path);
  check(budget > 0 && tris <= budget, `${id}: ${tris} triangles against budget_tris ${budget}`);
  check(/^#[0-9A-F]{6}$/.test(e.tint) && row.includes(e.tint), `${id}: tint ${e.tint} is not the one its row explains`);
}

// 2
for (const [k, [name, klass]] of Object.entries(BODIES)) {
  const layer = klass === 'moon' ? 'moons' : 'asteroids';
  const r = realModelFor({ id: `t-${k}`, name, klass, layer, meta: {} });
  check(r && r.file === SMALL_SHAPES[k].file, `${name} (${klass}) wears ${r && r.file}, not ${SMALL_SHAPES[k].file}`);
  for (const other of ['satellite', 'comet', 'probe', klass === 'moon' ? 'asteroid' : 'moon']) {
    const o = realModelFor({ id: `t-${k}-${other}`, name, klass: other, layer: 'active', meta: {} });
    check(!o || o.file !== SMALL_SHAPES[k].file, `a ${other} named ${name} wears ${SMALL_SHAPES[k].file}`);
  }
}
check(realModelFor({ id: 't-3200', name: '3200 Phaethon', klass: 'asteroid', layer: 'asteroids', meta: {} }).file === 'asteroid-phaethon.glb', 'the designation form "3200 Phaethon" matches too');
check(realModelFor({ id: 't-janus', name: 'Janus', klass: 'moon', layer: 'moons', meta: {} }).file === 'moon-janus.glb', 'the routes realmodels.js names keep theirs');

// 4
const later = readFileSync(join(ROOT, 'site/js/copy/en.later.js'), 'utf8');
const section = later.slice(later.indexOf('objectSeenLater: {'));
for (const [k, e] of Object.entries(SMALL_SHAPES)) {
  check(new RegExp(`\\n\\s+${e.seen}: '`).test(section.slice(0, section.indexOf('\n  },'))), `${k}: seen '${e.seen}' has no sentence in copy/en.later.js objectSeenLater`);
  const s = e.spin;
  check(s && [s.poleRaDeg, s.poleDecDeg, s.w0Deg, s.wDegPerDay].every(Number.isFinite) && Math.abs(s.poleDecDeg) <= 90 && s.poleRaDeg >= 0 && s.poleRaDeg < 360,
    `${k}: spin is not a pole (RA 0-360, Dec -90-90), a W0 and a rate`);
  check(e.spinWords === 'spin' && e.world === true && Array.isArray(e.klass), `${k}: spinWords 'spin', world and a klass gate, like the other measured small bodies`);
}

// 5. The card's drawing line names the model and its sentence. A moon drawn from its own shape (Phoebe, and Saturn's small moons since
// 1.9.0) used to say "drawn as a point on its orbit" (ui/cards.js returned the moons layer's own line before it looked at the route).
{
  const { drawingLine } = await import(pathToFileURL(join(ROOT, 'site/js/ui/cards.js')).href);
  const POINT = 'drawn as a point on its orbit';
  for (const [id, name, klass] of [['phoebe', 'Phoebe', 'moon'], ['janus', 'Janus', 'moon'], ['asteroid-3200', 'Phaethon', 'asteroid'], ['asteroid-2', 'Pallas', 'asteroid']]) {
    const line = String(drawingLine({ id, name, klass, layer: klass === 'moon' ? 'moons' : 'asteroids', meta: { drawn: POINT, diameterKm: 100 } }, Date.UTC(2026, 9, 15)) || '');
    check(line.startsWith('drawn from a published model of') && !line.includes(POINT), `${name}: the card says ${JSON.stringify(line.slice(0, 120))}`);
  }
  const convex = String(drawingLine({ id: 'asteroid-3200', name: 'Phaethon', klass: 'asteroid', layer: 'asteroids', meta: {} }, Date.UTC(2026, 9, 15)));
  check(/convex fit/.test(convex), 'Phaethon\'s card says its shape is a convex fit');
  const himalia = String(drawingLine({ id: 'himalia', name: 'Himalia', klass: 'moon', layer: 'moons', meta: { drawn: POINT, diameterKm: 140 } }, Date.UTC(2026, 9, 15)));
  check(/the kind of thing/.test(himalia), `a minor moon with no shape of its own still says it is the kind of thing (${himalia.slice(0, 80)})`);
}

if (problems.length) {
  console.error(`small shapes: ${problems.length} problem(s)\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log(`small shapes ok: ${keys.length} bodies routed by name from data/smallshapes.js, each with its file, row, budget, card sentence and spin`);
