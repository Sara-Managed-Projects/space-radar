// tests/test_stages_d5.mjs -- the spent stages of collection D5 (tools/stage-builder/stages_d5.py, data/familyroutes.js, registry/models.yaml):
// routed by catalogue number from data/familyroutes.js `STAGES` (late, off the boot graph) like D3's and D4's. One catalogue name covers
// several stages (DELTA 1 R/B: Altair, FW-4D, Star 37 motors, the Delta-P, the Delta K; DELTA 2 R/B(2): Star 48B or Star 37FM), so each
// number was matched to its stage by GCAT. Held here: each listed number wears its own stage at its row's length, each row is built from
// dimensions with its OURS numbers, mirror pass and coplanar check said, the D5 lists hold exactly the numbers the rows count, the Delta K
// numbers wear the Delta II second stage under their own name, the stages left out keep the generic stage, and NO CATALOGUE NUMBER IS ON
// TWO LISTS anywhere in data/familyroutes.js (FAMILIES and STAGES).
//
//   node tests/test_stages_d5.mjs
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';
import { readFileSync as readBin } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const { realModelFor, unpackNorads } = await import(pathToFileURL(join(ROOT, 'site/js/scene/realmodels.js')).href);
await (await import(pathToFileURL(join(ROOT, 'site/js/scene/sourcedtables.js')).href)).familyRoutesReady;
const { STAGES, FAMILIES } = await import(pathToFileURL(join(ROOT, 'site/js/data/familyroutes.js')).href);
// Collection D7's rows (models/layers-10, from the row of ariane1-h8 on) are held by tests/test_stages_d7.mjs; this test counts the rows before them.
const D7_AT = STAGES.findIndex(([id]) => id === 'ariane1-h8');
const BEFORE_D7 = D7_AT < 0 ? STAGES : STAGES.slice(0, D7_AT);
const problems = [];
/** The longest side of a .glb in metres: every node's scale times its mesh's position bounds (min/max of the accessor). */
function glbLongest(path) {
  const b = readBin(path);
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
const check = (ok, msg) => { if (!ok) problems.push(msg); };
const rb = (norad, name, klass = 'rocket') => realModelFor({ id: `sat-${norad}`, name, klass, layer: 'active', meta: { noradId: norad } });

const WANT = [
  // [catalogue name, NORAD (in orbit, CelesTrak 20 Dec 2026), file, length_m in the row, numbers on the list]
  ['DELTA 2 R/B(2)', 21966, 'star48b-pamd.glb', 2.13, 27], ['DELTA 2 R/B(2) [PAM-D]', 28876, 'star48b-pamd.glb', 2.13, 27],
  ['DELTA 1 R/B(1)', 9786, 'delta-p-stage.glb', 5.94, 20], ['THOR DELTA 1 R/B', 12889, 'delta-p-stage.glb', 5.94, 20],
  ['DELTA 1 R/B', 50, 'altair-x258.glb', 1.505, 15], ['DELTA 1 R/B(2)', 1318, 'altair-x258.glb', 1.505, 15],
  ['DELTA 1 R/B(2)', 2643, 'fw4d.glb', 1.483, 8], ['THOR DELTA 1 R/B', 5106, 'fw4d.glb', 1.483, 8],
  ['DELTA 1 R/B(2)', 15206, 'star37e.glb', 1.47, 5], ['DELTA 1 R/B(3)', 13413, 'star37e.glb', 1.47, 5],
  ['CZ-12 R/B', 62187, 'cz12-stage2.glb', 10.0, 11],
];
const D5 = ['star48b-pamd', 'delta-p-stage', 'altair-x258', 'fw4d', 'star37e', 'cz12-stage2'];
const yaml = readFileSync(join(ROOT, 'registry/models.yaml'), 'utf8');
const lists = {};
for (const [id, , made, generic, packed, stage] of BEFORE_D7) (lists[id] ||= []).push(...unpackNorads(packed));
for (const [name, norad, file, len, count] of WANT) {
  const id = file.replace('.glb', '');
  const got = rb(norad, name);
  check(got && got.file === file && got.build === 'stage' && got.colour === 'rocket' && got.made === 'dimensions' && got.axes === 'app' && !got.generic, `${name} (${norad}) wears ${file} as a stage built from dimensions: ${JSON.stringify(got)}`);
  const row = yaml.split('\n').find((l) => l.includes(`file: site/models/${file},`));
  const m = row && /length_m: ([0-9.]+),/.exec(row);
  check(!!row && row.includes('kind: built-from-dimensions') && row.includes('class: rocket') && row.includes('budget_tris: 20000') && row.includes('look: pbr') && m && Number(m[1]) === len, `${file}: a built-from-dimensions rocket row, look pbr, cap 20000, length_m ${len}`);
  check(!!row && row.includes('OURS') && row.includes('No mirror pass was run') && row.includes('Clean under tools/stage-builder/coplanar.py') && row.includes(`a NORAD list of the ${count} in orbit`) && row.includes('GCAT'), `${file}: its row says what is OURS, the mirror pass, the coplanar check, GCAT and its ${count} numbers`);
  check((lists[id] || []).length === count, `${id}: ${count} numbers on its list, found ${(lists[id] || []).length}`);
  const dia = row && /diameter_m: ([0-9.]+),/.exec(row);
  const want = Math.max(len, dia ? Number(dia[1]) : 0);
  const longest = glbLongest(join(ROOT, 'site/models', file));
  check(longest && Math.abs(longest - want) / want < 0.1, `${file}'s longest side is ${longest && longest.toFixed(2)} m in the file against ${want} m in its row`);
}
// THE DELTA K of the Delta 3920 and 5920 wears the Delta II second stage, the same stage, under its own name.
for (const n of [15202, 20323]) {
  const got = rb(n, 'DELTA 1 R/B');
  check(got && got.file === 'delta2-stage.glb' && /Delta K/.test(got.name || ''), `DELTA 1 R/B ${n} (Delta K) wears the Delta II second stage under its own name: ${JSON.stringify(got)}`);
}
const OWN = new Set(['star48b-pamd.glb', 'delta-p-stage.glb', 'altair-x258.glb', 'fw4d.glb', 'star37e.glb', 'cz12-stage2.glb']);
// THE STAGES LEFT OUT (they kept the generic stage until collection D7): the Star 37FM third stages of DELTA 2 R/B(2), the Star 37C/37D/37N, Improved Delta and Delta-F
// stages and GCAT's unidentified objects among DELTA 1 R/B, and CZ-12B R/B.
for (const [name, norad] of [['DELTA 2 R/B(2)', 25511], ['DELTA 2 R/B(2)', 26115], ['DELTA 1 R/B', 3315], ['DELTA 1 R/B(2)', 6896], ['DELTA 1 R/B(2)', 12679],
  ['DELTA 1 R/B', 3346], ['DELTA 1 R/B', 6127], ['DELTA 1 R/B(2)', 2971], ['DELTA 1 R/B(2)', 11792], ['CZ-12B R/B', 69327]]) {
  const got = rb(norad, name);
  // since collection D7 (tests/test_stages_d7.mjs) each wears a file or form of its own: here, only that it wears none of this collection's files
  check(got && got.build === 'stage' && !OWN.has(got.file), `${name} (${norad}) wears none of this collection's files: ${JSON.stringify(got)}`);
}
// NO NUMBER ON TWO LISTS: across every family and stage row of data/familyroutes.js (a second row would never be reached: the first wins).
const owner = new Map();
for (const [id, , , , packed] of FAMILIES.concat(STAGES)) {
  for (const n of unpackNorads(packed)) {
    check(!owner.has(n) || owner.get(n) === id, `${n} is on two lists: ${owner.get(n)} and ${id}`);
    if (!owner.has(n)) owner.set(n, id);
  }
}
// Within one row too: no number twice.
for (const [id, , , , packed] of STAGES) {
  const a = unpackNorads(packed);
  check(new Set(a).size === a.length && a.every((n, k) => k === 0 || n > a[k - 1]), `${id}: its numbers ascend, none twice`);
}
let listed = 0;
for (const id of D5) {
  for (const n of lists[id] || []) {
    listed++;
    const got = rb(n, 'ANY NAME');
    check(got && got.file === `${id}.glb` && got.build === 'stage', `${n} wears ${id}.glb by number: ${JSON.stringify(got)}`);
  }
}
if (problems.length) {
  console.error(problems.map((p) => `FAIL ${p}`).join('\n'));
  process.exit(1);
}
console.log(`ok: ${listed} catalogue numbers on the six D5 stage lists, each on its own file at its row's length; the Delta K wears the Delta II second stage; the stages left out wear none of D5's files; ${owner.size} numbers in data/familyroutes.js, none on two lists`);
