// tests/test_stages_d8.mjs -- the spent stages of collection D8 (tools/stage-builder/stages_d8.py, data/familyroutes.js, registry/models.yaml):
// the liquid upper stages that wore the D7 size-class forms move onto their own files, each number matched to its stage by GCAT and routed
// from data/familyroutes.js `STAGES` (late, off the boot graph). Held here: the eight stages built from published dimensions (Centaur V, Ariane 6
// ULPM, H3, Long March 5, Electron and Firefly Alpha second stages, Nuri third stage, Vega AVUM) each wear their own file at their row's length,
// with OURS, mirror-pass, coplanar and GCAT words in the row; every number on a D8 row wears that row's file; the numbers left on the liquid
// forms are the stages nothing here builds (and their rows count them); LIJIAN-2 R/B 101282, which GCAT types a second stage though its size
// and bus are the first stage's, wears the medium liquid form under a card that says it is the Lijian-2 second stage; and NO CATALOGUE NUMBER
// IS ON TWO LISTS anywhere in data/familyroutes.js (FAMILIES and STAGES).
//
//   node tests/test_stages_d8.mjs
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const { realModelFor, unpackNorads } = await import(pathToFileURL(join(ROOT, 'site/js/scene/realmodels.js')).href);
await (await import(pathToFileURL(join(ROOT, 'site/js/scene/sourcedtables.js')).href)).familyRoutesReady;
const { STAGES, FAMILIES } = await import(pathToFileURL(join(ROOT, 'site/js/data/familyroutes.js')).href);
const D8_AT = STAGES.findIndex(([id]) => id === 'centaur-v');
const D9_AT = STAGES.findIndex(([id]) => id === 'star27');   // collection D9 (tests/test_stages_d9.mjs) follows
const D8_ROWS = D8_AT < 0 ? [] : STAGES.slice(D8_AT, D9_AT < 0 ? undefined : D9_AT);
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };
check(D8_ROWS.length > 0, 'the D8 rows start at centaur-v');
/** The longest side of a .glb in metres: every node's scale times its mesh's position bounds (min/max of the accessor). */
function glbLongest(path) {
  const b = readFileSync(path);
  const len = b.readUInt32LE(12);
  const j = JSON.parse(b.slice(20, 20 + len).toString('utf8'));
  const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
  for (const node of j.nodes || []) {
    if (node.mesh === undefined) continue;
    const sc = node.scale || [1, 1, 1], tr = node.translation || [0, 0, 0];
    for (const prim of j.meshes[node.mesh].primitives) {
      const acc = j.accessors[prim.attributes.POSITION];
      if (!acc.min || !acc.max) continue;
      const norm = acc.normalized ? ({ 5120: 127, 5122: 32767, 5121: 255, 5123: 65535 }[acc.componentType] || 1) : 1;
      for (let k = 0; k < 3; k++) {
        lo[k] = Math.min(lo[k], tr[k] + sc[k] * acc.min[k] / norm);
        hi[k] = Math.max(hi[k], tr[k] + sc[k] * acc.max[k] / norm);
      }
    }
  }
  return Math.max(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]);
}
const rb = (norad, name, klass = 'rocket') => realModelFor({ id: `sat-${norad}`, name, klass, layer: 'debris-field', meta: { noradId: norad } });
const yaml = readFileSync(join(ROOT, 'registry/models.yaml'), 'utf8');
const rowOf = (file) => yaml.split('\n').find((l) => l.includes(`file: site/models/${file},`));
const lists = {};
for (const [id, , , , packed] of D8_ROWS) (lists[id] ||= []).push(...unpackNorads(packed));

// THE BUILDS: [catalogue name, its numbers by GCAT (CelesTrak 20 Dec 2026, no decay date), file, length_m in the row, diameter_m in the row]
const WANT = [
  ['VULCAN CENTAUR R/B', [58752, 65162, 67762], 'centaur-v.glb', 12.6, 5.4],
  ['ARIANE 6 R/B', [67161, 100531], 'ariane6-ulpm.glb', 12.1, 5.4],
  ['H3 R/B', [62877, 100271, 101110], 'h3-stage2.glb', 12.06, 5.2],
  ['CZ-5 R/B', [45936, 58583, 59021, 67227], 'cz5-stage2.glb', 11.54, 5.0],
  ['ELECTRON R/B', [101258, 101386, 101679], 'electron-stage2.glb', 2.4, 1.2],
  ['FIREFLY ALPHA R/B', [60210, 68128], 'firefly-alpha-stage2.glb', 5.8, 1.8],
  ['KSLV-II R/B', [52896, 56750, 66663, 100969], 'nuri-stage3.glb', 3.5, 2.6],
  ['AVUM R/B', [40698, 49467], 'vega-avum.glb', 1.7, 1.9],
];
for (const [name, norads, file, len, dia] of WANT) {
  const id = file.replace('.glb', '');
  for (const norad of norads) {
    const got = rb(norad, name);
    check(got && got.file === file && got.build === 'stage' && got.colour === 'rocket' && got.made === 'dimensions' && got.axes === 'app' && !got.generic,
      `${name} (${norad}) wears ${file} as a stage built from dimensions: ${JSON.stringify(got)}`);
  }
  check(JSON.stringify((lists[id] || []).slice().sort((a, b) => a - b)) === JSON.stringify(norads.slice().sort((a, b) => a - b)),
    `${id}: its D8 list is ${norads.join(', ')}, found ${(lists[id] || []).join(', ')}`);
  const row = rowOf(file);
  const m = row && /length_m: ([0-9.]+), diameter_m: ([0-9.]+),/.exec(row);
  check(!!row && row.includes('kind: built-from-dimensions') && row.includes('origin: built') && row.includes('class: rocket') && row.includes('budget_tris: 20000') && row.includes('look: pbr') && m && Number(m[1]) === len && Number(m[2]) === dia,
    `${file}: a built-from-dimensions rocket row, look pbr, cap 20000, ${len} m by ${dia} m`);
  check(!!row && row.includes('OURS') && row.includes('No mirror pass was run') && row.includes('Clean under tools/stage-builder/coplanar.py') && row.includes(`a NORAD list of the ${norads.length} in orbit`) && row.includes('GCAT') && row.includes('stages_d8.py') && row.includes('(collection D8)'),
    `${file}: its row says what is OURS, the mirror pass, the coplanar check, GCAT, stages_d8.py and its ${norads.length} numbers`);
  const longest = glbLongest(join(ROOT, 'site/models', file));
  check(longest && Math.abs(longest - Math.max(len, dia)) / Math.max(len, dia) < 0.05, `${file}'s longest side is ${longest && longest.toFixed(2)} m in the file against ${Math.max(len, dia)} m in its row`);
  const credit = readFileSync(join(ROOT, 'CREDITS.md'), 'utf8');
  check(credit.includes(`| \`${file}\``), `${file}: a CREDITS.md row`);
}
for (const [id, name, made, generic] of D8_ROWS) {
  if (id.endsWith('-form')) check(generic === 1 && made === 'form' && /^an? /.test(name) && /form/.test(name), `${id} (${name}): a D8 form row is generic, made 'form', 'a ...' and 'form'`);
  else check(made === 'dimensions' && generic === 0 && /^an? /.test(name), `${id}: a D8 row on a built file is made 'dimensions', not generic, 'a ...': ${name}`);
}

// EVERY NUMBER ON A D8 ROW wears that row's file (none is caught by an earlier route).
let listed = 0;
for (const [id, , , generic, packed] of D8_ROWS) {
  for (const n of unpackNorads(packed)) {
    listed++;
    const got = rb(n, 'ANY NAME');
    check(got && got.file === `${id}.glb` && got.build === 'stage' && !!got.generic === (generic === 1), `${n} wears ${id}.glb by number (generic ${generic}): ${JSON.stringify(got)}`);
  }
}

// LIJIAN-2 R/B 101282: GCAT types piece 2026-248B a second stage (R2, 'Lijian-2 Stage 2') in a 529 x 790 km orbit, though its 26 m, 3.4 m, 17 t
// and bus 'LK-2 S1' are the first stage's entry. It wears the medium liquid form (3.35 m across, the Kinetica-2's width), its card naming the stage.
{
  const got = rb(101282, 'LIJIAN-2 R/B');
  check(got && got.file === 'liquid-medium-form.glb' && got.generic && got.made === 'form' && /Lijian-2/.test(got.name || '') && /second stage/.test(got.name || ''),
    `LIJIAN-2 R/B 101282 wears the medium liquid form as the Lijian-2 second stage: ${JSON.stringify(got)}`);
  const rows = STAGES.filter(([, , , , packed]) => unpackNorads(packed).includes(101282));
  check(rows.length === 1 && rows[0][1] === 'a Lijian-2 second stage (form; its size is not published)', `101282 is on one row, the Lijian-2 second stage's: ${JSON.stringify(rows.map((r) => r[1]))}`);
  const row = rowOf('liquid-medium-form.glb');
  check(!!row && row.includes('LIJIAN-2 R/B (its second stage') && row.includes('a NORAD list of the 4 in orbit'), 'liquid-medium-form.glb: its row names the Lijian-2 second stage and counts 4 (D10 moved the H-I and Zhuque-2E second stages off)');
}

// WHAT STAYS ON THE LIQUID FORMS: the stages nothing here builds, generic ('the kind of thing'); the rows count them.
const LEFT = {
  // collection D10 moved the ICPS, the H-I and Zhuque-2E second stages, the Long March 6 third stages and the Volgas onto files of their own
  'liquid-small-form': [[35579, 'FALCON 1 R/B']],
  'liquid-medium-form': [[100472, 'CZ-6C R/B'], [101526, 'CZ-6C R/B'], [69327, 'CZ-12B R/B'], [101282, 'LIJIAN-2 R/B']],
  'liquid-large-form': [[69974, 'CZ-10B R/B']],
};
for (const [id, items] of Object.entries(LEFT)) {
  for (const [n, name] of items) {
    const got = rb(n, name);
    check(got && got.file === `${id}.glb` && got.generic, `${name} ${n} keeps ${id}.glb as the kind of thing: ${JSON.stringify(got)}`);
  }
  const all = STAGES.filter(([f]) => f === id).flatMap(([, , , , packed]) => unpackNorads(packed));
  check(all.length === items.length, `${id}: ${items.length} numbers on its lists, found ${all.length}`);
  const row = rowOf(`${id}.glb`);
  check(!!row && row.includes(`a NORAD list of the ${items.length} in orbit`), `${id}: its row counts ${items.length}`);
}
for (const [, norads, file] of WANT) {
  for (const n of norads) {
    for (const id of Object.keys(LEFT)) {
      check(!STAGES.some(([f, , , , packed]) => f === id && unpackNorads(packed).includes(n)), `${n} (now on ${file}) is off ${id}`);
    }
  }
}

// NO NUMBER ON TWO LISTS, across FAMILIES and STAGES.
const owner = new Map();
for (const [id, , , , packed] of FAMILIES.concat(STAGES)) {
  for (const n of unpackNorads(packed)) {
    check(!owner.has(n), `${n} is on two lists: ${owner.get(n)} and ${id}`);
    if (!owner.has(n)) owner.set(n, id);
  }
}
if (problems.length) {
  console.error(problems.map((p) => `FAIL ${p}`).join('\n'));
  process.exit(1);
}
console.log(`ok: ${listed} catalogue numbers on ${D8_ROWS.length} D8 stage rows, each wearing its row's file; ${WANT.length} builds at their rows' lengths; LIJIAN-2 R/B 101282 on the medium liquid form as its second stage; ${Object.values(LEFT).flat().length} numbers left on the three liquid forms; ${owner.size} numbers in data/familyroutes.js (FAMILIES and STAGES), none on two lists`);
