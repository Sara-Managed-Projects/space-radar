// tests/test_stages_d3.mjs -- the spent stages of collection D3 (tools/stage-builder/stages_d3.py, scene/realmodels.js, registry/models.yaml):
// each catalogue name wears its own stage at its row's length, the two names that cover two different stages (ARIANE 5 R/B, DELTA 4 R/B) pick
// the stage by catalogue number and keep the generic stage for any other, and nothing else wears them (debris, satellites, other stages).
//
//   node tests/test_stages_d3.mjs
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';
import { readFileSync as readBin } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const { realModelFor } = await import(pathToFileURL(join(ROOT, 'site/js/scene/realmodels.js')).href);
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
  // [catalogue name, NORAD, file, length_m in the row]
  ['SL-6 R/B(2)', 90001, 'molniya-blok-l.glb', 2.8], ['IUS R/B(1)', 90002, 'ius-stage1.glb', 3.49], ['IUS R/B(2)', 90003, 'ius-stage2.glb', 3.74],
  ['TITAN 34D IUS R/B(2)', 90004, 'ius-stage2.glb', 3.74], ['TITAN 3C TRANSTAGE R/B', 90005, 'titan-transtage.glb', 4.62],
  ['TITAN 34D TRANSTAGE R/B', 90006, 'titan-transtage.glb', 4.62], ['CZ-3A R/B', 90007, 'cz3-stage3.glb', 10.36], ['CZ-3B R/B', 90008, 'cz3-stage3.glb', 10.36],
  ['CZ-3C R/B', 90009, 'cz3-stage3.glb', 10.36], ['ARIANE 5 R/B', 39510, 'ariane5-esca.glb', 7.0], ['ARIANE 5 R/B', 57216, 'ariane5-esca.glb', 7.0],
  ['DELTA 4 R/B', 40535, 'dcss-4m.glb', 14.08], ['DELTA 4 R/B', 27555, 'dcss-4m.glb', 14.08], ['DELTA 4 R/B', 57100, 'dcss-5m.glb', 15.58],
  ['DELTA 4H R/B', 32288, 'dcss-5m.glb', 15.58],
];
const SHARED = [['BLOCK DM-SL R/B', 'blok-dm.glb'], ['BREEZE-KM R/B', 'breezem-core.glb']];
const yaml = readFileSync(join(ROOT, 'registry/models.yaml'), 'utf8');
for (const [name, norad, file, len] of WANT) {
  const got = rb(norad, name);
  check(got && got.file === file && got.build === 'stage' && got.made === 'dimensions' && got.axes === 'app' && !got.generic, `${name} (${norad}) wears ${file} as a stage built from dimensions: ${JSON.stringify(got)}`);
  const row = yaml.split('\n').find((l) => l.includes(`file: site/models/${file},`));
  const m = row && /length_m: ([0-9.]+),/.exec(row);
  check(!!row && row.includes('kind: built-from-dimensions') && m && Number(m[1]) === len, `${file}: a built-from-dimensions row with length_m ${len}`);
  const dia = row && /diameter_m: ([0-9.]+),/.exec(row);
  const want = Math.max(len, dia ? Number(dia[1]) : 0);
  const longest = glbLongest(join(ROOT, 'site/models', file));
  check(longest && Math.abs(longest - want) / want < 0.1, `${file}'s longest side is ${longest && longest.toFixed(2)} m in the file against ${want} m in its row`);
}
for (const [name, file] of SHARED) {
  const got = rb(90100, name);
  check(got && got.file === file && /drawn as/.test(got.name || ''), `${name} wears ${file} and its name says whose file it is: ${JSON.stringify(got)}`);
}
// THE ONE NAME, TWO STAGES: an Ariane 5 stage of a GS, G or ES flight (an EPS), and a Delta IV number not on either list, keep the generic stage.
for (const [name, norad] of [['ARIANE 5 R/B', 25990], ['ARIANE 5 R/B', 41863], ['ARIANE 5 R/B', 28913], ['DELTA 4 R/B', 99999]]) {
  const got = rb(norad, name);
  check(got && !got.file && got.generic === true && got.build === 'stage', `${name} (${norad}) keeps the generic stage: ${JSON.stringify(got)}`);
}
const FILES = new Set(WANT.map(([, , f]) => f));
for (const [name, klass] of [['SL-6 DEB', 'debris'], ['IUS DEB', 'debris'], ['TITAN 3C TRANSTAGE DEB', 'debris'], ['CZ-3B DEB', 'debris'], ['ARIANE 5 DEB (SYLDA)', 'debris'],
  ['DELTA 4 R/B', 'satellite'], ['SL-6 R/B(1)', 'rocket'], ['CZ-3 R/B', 'rocket'], ['MOLNIYA 1-91', 'satellite']]) {
  const got = rb(39510, name, klass);
  check(!got || !FILES.has(got.file), `${name} (klass ${klass}) wears none of the D3 stages: ${JSON.stringify(got)}`);
}
if (problems.length) {
  console.error(problems.map((p) => `FAIL ${p}`).join('\n'));
  process.exit(1);
}
console.log(`ok: ${WANT.length} catalogue names and numbers of the spent stages of collection D3 each on its own file at its row's length; ${SHARED.length} shared files named; the EPS and unlisted stages stay generic`);
