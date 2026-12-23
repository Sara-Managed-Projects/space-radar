// test_sats_l17: the satellites of models/layers-17 (2026-12-22), the layers lead's leftovers on the stations and visual layers.
//
// AST SpaceMobile's Block 1 and Block 2 BlueBirds, ALOS (DAICHI), Koronas-Foton, DUPLEX and KNACKSAT-2 each wear a file of their own, routed by
// catalogue number from site/js/data/familyroutes.js, as themselves (not generic), each file under its registry row's triangle budget and the
// 14-colour cap; Kosmos 1833 stays on the Tselina-2 file with a card that says GCAT calls it the type's mass mock-up. The craft that must NOT
// take these files keep theirs: BLUEWALKER-3 its procedural BlueBird, SpaceMobile debris its debris shape, ALOS-2 and ALOS-4 their own files.
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const at = (p) => import(pathToFileURL(join(ROOT, p)).href);
const problems = [];
const check = (ok, why) => { if (!ok) problems.push(why); };

const RM = await at('site/js/scene/realmodels.js');
// realmodels.js itself no longer routes ALOS (it moved to the family table, off the boot graph)
check(!Object.prototype.hasOwnProperty.call(RM.REAL_MODELS.norad, 28931), 'scene/realmodels.js still routes ALOS (28931) itself: its route is in data/familyroutes.js now');
await (await at('site/js/scene/sourcedtables.js')).familyRoutesReady;
const sat = (norad, name, klass = 'satellite') => RM.realModelFor({ id: `l17-${norad}`, name, klass, layer: 'visual', meta: { noradId: norad } });

// each number, by its name in CelesTrak's stations and visual files of 2026-12-22 (and GCAT's satcat of 2026-12-20)
const ROUTES = [
  ['bluebird-block1', 'BlueBird Block 1', 'dimensions', [[61045, 'SPACEMOBILE-003'], [61046, 'SPACEMOBILE-005'], [61047, 'SPACEMOBILE-001'], [61048, 'SPACEMOBILE-002'], [61049, 'SPACEMOBILE-004']]],
  ['bluebird-block2', 'BlueBird Block 2', 'renders', [[67232, 'SPACEMOBILE-006'], [69589, 'SPACEMOBILE-008'], [69590, 'SPACEMOBILE-009'], [69591, 'SPACEMOBILE-010'], [100240, 'SPACEMOBILE-013'], [100241, 'SPACEMOBILE-012'], [100242, 'SPACEMOBILE-011']]],
  ['alos', 'ALOS (DAICHI)', 'dimensions', [[28931, 'ALOS (DAICHI)']]],
  ['duplex', 'DUPLEX', 'dimensions', [[66906, 'DUPLEX']]],
  ['knacksat-2', 'KNACKSAT-2', 'dimensions', [[67683, 'KNACKSAT-2']]],
];
const BUDGET = { 'bluebird-block1': 6000, 'bluebird-block2': 16000, alos: 10000, duplex: 1000, 'knacksat-2': 1000 };
const yaml = readFileSync(join(ROOT, 'registry/models.yaml'), 'utf8');

function glbStats(path) {
  const b = readFileSync(path);
  const jsonLen = b.readUInt32LE(12);
  const gltf = JSON.parse(b.subarray(20, 20 + jsonLen).toString('utf8'));
  let tris = 0;
  for (const mesh of gltf.meshes || []) for (const p of mesh.primitives) tris += (p.indices != null ? gltf.accessors[p.indices].count : gltf.accessors[p.attributes.POSITION].count) / 3;
  return { tris, colours: (gltf.materials || []).length };
}

for (const [id, name, made, list] of ROUTES) {
  const file = `${id}.glb`;
  const path = join(ROOT, 'site/models', file);
  check(existsSync(path), `${file} is not on disc`);
  const row = (yaml.match(new RegExp(`^ {2}- \\{id: ${id}, file: site/models/${id}\\.glb, kb: \\d+, budget_tris: (\\d+),[^\\n]*`, 'm')) || [])[0];
  check(row, `${id}: no registry/models.yaml real_models row`);
  if (row) {
    check(Number(/budget_tris: (\d+)/.exec(row)[1]) === BUDGET[id], `${id}: the row's budget is not ${BUDGET[id]}`);
    check(/kind: built-from-dimensions/.test(row) && /No mirror pass was run/.test(row) && /Clean under tools\/stage-builder\/coplanar\.py/.test(row), `${id}: the row does not say its kind, that no mirror pass was run and that it is coplanar clean`);
  }
  if (existsSync(path)) {
    const { tris, colours } = glbStats(path);
    check(tris > 0 && tris <= BUDGET[id], `${file}: ${tris} triangles against a budget of ${BUDGET[id]}`);
    check(colours > 0 && colours <= 14, `${file}: ${colours} colours (cap 14)`);
  }
  for (const [norad, cat] of list) {
    const e = sat(norad, cat);
    check(e && e.file === file && e.name === name && e.made === made && !e.generic && e.axes === 'app', `${cat} (${norad}) wears ${file} as itself: ${JSON.stringify(e)}`);
  }
}

// a later SPACEMOBILE- satellite wears Block 2 by its name; Block 1's five keep theirs; BlueWalker 3 and debris keep their shapes
check(sat(999001, 'SPACEMOBILE-021')?.file === 'bluebird-block2.glb', 'a later SPACEMOBILE- satellite does not wear the Block 2 file');
check(sat(61047, 'SPACEMOBILE-001')?.file === 'bluebird-block1.glb', 'SPACEMOBILE-001 lost its Block 1 file to the name prefix');
check(sat(53807, 'BLUEWALKER-3')?.build === 'spacemobile' && !String(sat(53807, 'BLUEWALKER-3')?.file || '').startsWith('bluebird'), 'BLUEWALKER-3 took a BlueBird file');
check(!String(sat(999002, 'SPACEMOBILE-001 DEB', 'debris')?.file || '').startsWith('bluebird'), 'SpaceMobile debris wears a BlueBird file');
// Koronas-Foton: main's big-5 build to the Commons rendering kept the number when this branch's build met it (merge train batch 13: two
// builds from dimensions, main's wins), so the check is that it wears that file as itself
{
  const e = sat(33504, 'KORONAS-FOTON');
  check(e && e.file === 'koronas-foton.glb' && e.name === 'Koronas-Foton' && e.made === 'dimensions' && !e.generic, `KORONAS-FOTON (33504) wears koronas-foton.glb as itself: ${JSON.stringify(e)}`);
}
// ALOS-2 and ALOS-4 keep their own files
check(sat(39766, 'ALOS-2')?.file === 'alos-2.glb' && sat(60182, 'ALOS-4 (DAICHI-4)')?.file === 'alos-4.glb', 'ALOS-2 or ALOS-4 lost its own file');
// Kosmos 1833: GCAT's 'Tselina-2 GVM' (a mass-and-size mock-up); Wikipedia lists it with the Tselina-2s
{
  const e = sat(17589, 'COSMOS 1833');
  check(e && e.file === 'tselina2.glb' && e.generic === true && e.name === 'a Tselina-2 or its mass mock-up', `COSMOS 1833 wears the Tselina-2 file with the honest card: ${JSON.stringify(e)}`);
}
// the two CubeSats left the sourced form table, which keeps every other number
const { CUBESAT_NORADS } = await at('site/js/data/cubesats.js');
const cubes = new Set(Object.values(CUBESAT_NORADS).flat());
check(!cubes.has(66906) && !cubes.has(67683), 'DUPLEX or KNACKSAT-2 is still in data/cubesats.js');

if (problems.length) { console.error('layers-17 satellites FAILED:\n  ' + problems.join('\n  ')); process.exit(1); }
console.log(`layers-17 satellites ok: ${ROUTES.length} files, ${ROUTES.reduce((n, r) => n + r[3].length, 0)} catalogue numbers each wearing its own file as itself, within budget; Kosmos 1833's card names the mock-up; BlueWalker 3, debris, ALOS-2 and ALOS-4 untouched`);
