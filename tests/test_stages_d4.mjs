// tests/test_stages_d4.mjs -- the spent stages of collection D4 (tools/stage-builder/stages_d4.py, data/familyroutes.js, registry/models.yaml):
// routed by catalogue number from data/familyroutes.js `STAGES` (late, off the boot graph) like D3's: each listed number wears its own stage
// at its row's length, the row is built from dimensions with its OURS numbers and its coplanar check said, the D4 lists hold exactly the
// numbers the registry rows count, the Ariane 5 numbers are split between the ESC-A and the EPS with none on both, the names left out
// (PEGASUS R/B(2), HAPS R/B) keep the generic stage, and the CZ-8 wears the Long March 3 third stage it flies.
//
//   node tests/test_stages_d4.mjs
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';
import { readFileSync as readBin } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const { realModelFor, unpackNorads } = await import(pathToFileURL(join(ROOT, 'site/js/scene/realmodels.js')).href);
await (await import(pathToFileURL(join(ROOT, 'site/js/scene/sourcedtables.js')).href)).familyRoutesReady;
const { STAGES } = await import(pathToFileURL(join(ROOT, 'site/js/data/familyroutes.js')).href);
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
  ['ELECTRON KICK STAGE R/B', 44636, 'electron-kick.glb', 0.405, 40], ['ARIANE 5 R/B', 25990, 'ariane5-eps.glb', 3.35, 22],
  ['ARIANE 5 R/B', 41863, 'ariane5-eps.glb', 3.35, 22], ['PEGASUS R/B', 22491, 'pegasus-stage3.glb', 1.89, 21],
  ['CZ-6A R/B', 52152, 'cz6a-stage2.glb', 6.6, 31], ['CZ-8A R/B', 62980, 'cz8a-stage2.glb', 10.36, 13], ['THOR ABLESTAR R/B', 47, 'thor-ablestar.glb', 4.52, 11],
];
const yaml = readFileSync(join(ROOT, 'registry/models.yaml'), 'utf8');
const lists = {};
// Rows of a later collection that put other names on a D4 file say so in their card name (Minotaur I and Taurus fourth stages that reuse the
// Pegasus third stage, a Pegasus third stage catalogued as APEX R/B: collection D6) and are counted by their own test, tests/test_stages_d6.mjs.
for (const [id, name, made, generic, packed, stage] of BEFORE_D7) if (!/reuses|catalogued as/.test(name)) (lists[id] ||= []).push(...unpackNorads(packed));
for (const [name, norad, file, len, count] of WANT) {
  const id = file.replace('.glb', '');
  const got = rb(norad, name);
  check(got && got.file === file && got.build === 'stage' && got.colour === 'rocket' && got.made === 'dimensions' && got.axes === 'app' && !got.generic, `${name} (${norad}) wears ${file} as a stage built from dimensions: ${JSON.stringify(got)}`);
  const row = yaml.split('\n').find((l) => l.includes(`file: site/models/${file},`));
  const m = row && /length_m: ([0-9.]+),/.exec(row);
  check(!!row && row.includes('kind: built-from-dimensions') && row.includes('class: rocket') && row.includes('budget_tris: 20000') && row.includes('look: pbr') && m && Number(m[1]) === len, `${file}: a built-from-dimensions rocket row, look pbr, cap 20000, length_m ${len}`);
  check(!!row && row.includes('OURS') && row.includes('No mirror pass was run') && row.includes('Clean under tools/stage-builder/coplanar.py') && row.includes(`a NORAD list of the ${count} in orbit`), `${file}: its row says what is OURS, the mirror pass, the coplanar check and its ${count} numbers`);
  check((lists[id] || []).length === count, `${id}: ${count} numbers on its list, found ${(lists[id] || []).length}`);
  const dia = row && /diameter_m: ([0-9.]+),/.exec(row);
  const want = Math.max(len, dia ? Number(dia[1]) : 0);
  const longest = glbLongest(join(ROOT, 'site/models', file));
  check(longest && Math.abs(longest - want) / want < 0.1, `${file}'s longest side is ${longest && longest.toFixed(2)} m in the file against ${want} m in its row`);
}
// THE ARIANE 5 SPLIT: no number on both the ESC-A and the EPS list.
const esca = new Set(lists['ariane5-esca'] || []);
check((lists['ariane5-eps'] || []).every((n) => !esca.has(n)) && esca.size > 0, 'no ARIANE 5 R/B number is on both the ESC-A and the EPS list');
// THE CZ-8 flies the CZ-3 third stage: its numbers wear that file under their own name.
for (const n of [59277, 63177, 68654, 69122, 69419]) {
  const got = rb(n, 'CZ-8 R/B');
  check(got && got.file === 'cz3-stage3.glb' && /Long March 8/.test(got.name || ''), `CZ-8 R/B ${n} wears the Long March 3 third stage under its own name: ${JSON.stringify(got)}`);
}
// The names this collection left out (they kept the generic stage until collection D7).
const OWN = new Set(['electron-kick.glb', 'ariane5-eps.glb', 'pegasus-stage3.glb', 'cz6a-stage2.glb', 'cz8a-stage2.glb', 'thor-ablestar.glb']);
for (const [name, norad] of [['PEGASUS R/B(2)', 25484], ['HAPS R/B', 37229]]) {
  const got = rb(norad, name);
  // since collection D7 (tests/test_stages_d7.mjs) each wears a file or form of its own: here, only that it wears none of this collection's files
  check(got && got.build === 'stage' && !OWN.has(got.file), `${name} (${norad}) wears none of this collection's files: ${JSON.stringify(got)}`);
}
let listed = 0;
for (const id of ['electron-kick', 'ariane5-eps', 'pegasus-stage3', 'cz6a-stage2', 'cz8a-stage2', 'thor-ablestar']) {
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
console.log(`ok: ${listed} catalogue numbers on the six D4 stage lists, each on its own file at its row's length; the Ariane 5 split holds; the CZ-8 wears the Long March 3 third stage; PEGASUS R/B(2) and HAPS wear none of D4's files`);
