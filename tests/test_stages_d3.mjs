// tests/test_stages_d3.mjs -- the spent stages of collection D3 (tools/stage-builder/stages_d3.py, scene/realmodels.js, registry/models.yaml):
// the stages are routed by catalogue number from data/familyroutes.js `STAGES` (late, off the boot graph): each listed number wears its own
// stage at its row's length, every number on a list has the name its stage is for in the catalogue copy, the two names that cover two
// different stages (ARIANE 5 R/B, DELTA 4 R/B) keep the generic stage for any number not listed, and nothing else wears them.
//
//   node tests/test_stages_d3.mjs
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
  // [catalogue name, NORAD (in orbit, CelesTrak 20 Dec 2026), file, length_m in the row]
  ['SL-6 R/B(2)', 1736, 'molniya-blok-l.glb', 2.8], ['IUS R/B(1)', 13971, 'ius-stage1.glb', 3.49], ['IUS R/B(2)', 13643, 'ius-stage2.glb', 3.74],
  ['TITAN 3C TRANSTAGE R/B', 1001, 'titan-transtage.glb', 4.62], ['CZ-3A R/B', 26383, 'cz3-stage3.glb', 10.36], ['CZ-3B R/B', 25405, 'cz3-stage3.glb', 10.36],
  ['CZ-3C R/B', 34780, 'cz3-stage3.glb', 10.36], ['ARIANE 5 R/B', 39510, 'ariane5-esca.glb', 7.0], ['ARIANE 5 R/B', 57216, 'ariane5-esca.glb', 7.0],
  ['DELTA 4 R/B', 40535, 'dcss-4m.glb', 14.08], ['DELTA 4 R/B', 27555, 'dcss-4m.glb', 14.08], ['DELTA 4 R/B', 57100, 'dcss-5m.glb', 15.58],
  ['DELTA 4H R/B', 32288, 'dcss-5m.glb', 15.58],
];
const SHARED = [['BLOCK DM-SL R/B', 25662, 'blok-dm.glb'], ['BREEZE-KM R/B', 38737, 'breezem-core.glb']];
const yaml = readFileSync(join(ROOT, 'registry/models.yaml'), 'utf8');
for (const [name, norad, file, len] of WANT) {
  const got = rb(norad, name);
  check(got && got.file === file && got.build === 'stage' && got.colour === 'rocket' && got.made === 'dimensions' && got.axes === 'app' && !got.generic, `${name} (${norad}) wears ${file} as a stage built from dimensions: ${JSON.stringify(got)}`);
  const row = yaml.split('\n').find((l) => l.includes(`file: site/models/${file},`));
  const m = row && /length_m: ([0-9.]+),/.exec(row);
  check(!!row && row.includes('kind: built-from-dimensions') && m && Number(m[1]) === len, `${file}: a built-from-dimensions row with length_m ${len}`);
  const dia = row && /diameter_m: ([0-9.]+),/.exec(row);
  const want = Math.max(len, dia ? Number(dia[1]) : 0);
  const longest = glbLongest(join(ROOT, 'site/models', file));
  check(longest && Math.abs(longest - want) / want < 0.1, `${file}'s longest side is ${longest && longest.toFixed(2)} m in the file against ${want} m in its row`);
}
for (const [name, norad, file] of SHARED) {
  const got = rb(norad, name);
  check(got && got.file === file && /drawn as/.test(got.name || ''), `${name} wears ${file} and its name says whose file it is: ${JSON.stringify(got)}`);
}
// THE ONE NAME, TWO STAGES: an Ariane 5 stage of a GS, G or ES flight (an EPS) never wears the ESC-A (since collection D4 it wears its own
// EPS file, held by tests/test_stages_d4.mjs), and a Delta IV number not on either list keeps the generic stage.
for (const [name, norad] of [['ARIANE 5 R/B', 25990], ['ARIANE 5 R/B', 41863], ['ARIANE 5 R/B', 28913], ['DELTA 4 R/B', 99999]]) {
  const got = rb(norad, name);
  const eps = name === 'ARIANE 5 R/B' && got && got.file === 'ariane5-eps.glb';
  check(got && got.build === 'stage' && (eps || (!got.file && got.generic === true)), `${name} (${norad}) keeps the generic stage or wears the EPS: ${JSON.stringify(got)}`);
}
// Every listed number wears its stage by number, whatever name it is given (the lists were checked against CelesTrak's names when made).
const NAMES = { 'ariane5-esca': /^ARIANE 5 R\/B$/, 'dcss-4m': /^DELTA 4 R\/B$/, 'dcss-5m': /^DELTA 4H? R\/B$/, 'cz3-stage3': /^CZ-(3[ABC]|8) R\/B$/,
  'molniya-blok-l': /^SL-6 R\/B\(2\)$/, 'ius-stage1': /^IUS R\/B\(1\)$/, 'ius-stage2': /^(TITAN 34D )?IUS R\/B\(2\)$/, 'titan-transtage': /^TITAN 3[AC4D]* TRANSTAGE R\/B$/,
  'blok-dm': /^BLOCK DM-SL R\/B$/, 'breezem-core': /^BREEZE-KM R\/B$/ };
let listed = 0;
// collection D4's own files (models/layers-5) are held by tests/test_stages_d4.mjs, collection D5's (models/layers-6, with the Delta K on
// delta2-stage) by tests/test_stages_d5.mjs, collection D6's (models/layers-8) by tests/test_stages_d6.mjs
const D4 = new Set(['electron-kick', 'ariane5-eps', 'pegasus-stage3', 'cz6a-stage2', 'cz8a-stage2', 'thor-ablestar',
  'star48b-pamd', 'delta-p-stage', 'delta2-stage', 'altair-x258', 'fw4d', 'star37e', 'cz12-stage2',
  // collection D6's (models/layers-8) by tests/test_stages_d6.mjs; its Blok 2BL row on molniya-blok-l stays here
  'ariane4-h10', 'agena-d', 'titan4-stage2', 'centaur-t', 'gslv-cus', 'lvm3-c25', 'soyuz-blok-i', 'soyuz2-blok-i']);
for (const [id, , made, generic, packed, stage] of BEFORE_D7.filter(([id]) => !D4.has(id))) {
  check(stage === 1 && made === 'dimensions' && !generic && NAMES[id], `${id}: a stage row [id, name, 'dimensions', 0, numbers, 1]`);
  for (const n of unpackNorads(packed)) {
    listed++;
    const got = rb(n, 'ANY NAME');
    check(got && got.file === `${id}.glb` && got.build === 'stage', `${n} wears ${id}.glb by number: ${JSON.stringify(got)}`);
  }
}
if (problems.length) {
  console.error(problems.map((p) => `FAIL ${p}`).join('\n'));
  process.exit(1);
}
console.log(`ok: ${listed} catalogue numbers on ${STAGES.length} stage lists; ${WANT.length} names and numbers of the spent stages of collection D3 each on its own file at its row's length; ${SHARED.length} shared files named; the EPS never wears the ESC-A and unlisted Delta IV stages stay generic`);
