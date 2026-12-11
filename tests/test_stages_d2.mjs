// tests/test_stages_d2.mjs -- the spent stages of collection D2 (tools/stage-builder/stages.py, scene/realmodels.js, registry/models.yaml):
// each catalogue name wears its own stage at its published length, and nothing else does (not the stage's debris, not a satellite
// that carries the letters, not another stage of the same rocket).
//
//   node tests/test_stages_d2.mjs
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
  ['SL-16 R/B', 'zenit2-stage2.glb', 11.047], ['SL-14 R/B', 'tsyklon3-stage3.glb', 2.72], ['SL-12 R/B(2)', 'blok-dm.glb', 6.28],
  ['BREEZE-M R/B', 'breezem-core.glb', 2.65], ['FREGAT R/B', 'fregat.glb', 1.875], ['CZ-2C R/B', 'cz2c-stage2.glb', 7.757],
  ['CZ-2D R/B', 'cz2d-stage2.glb', 10.9], ['CZ-4B R/B', 'cz4-stage3.glb', 4.79], ['CZ-4C R/B', 'cz4-stage3.glb', 4.79],
  ['BLOCK DM R/B', 'blok-dm.glb', 6.28], ['BREEZE M R/B', 'breezem-core.glb', 2.65],
];
const yaml = readFileSync(join(ROOT, 'registry/models.yaml'), 'utf8');
let n = 90100;
for (const [name, file, len] of WANT) {
  const got = rb(n++, name);
  check(got && got.file === file && got.build === 'stage' && got.made === 'dimensions' && got.axes === 'app' && !got.generic, `${name} wears ${file} as a stage built from dimensions: ${JSON.stringify(got)}`);
  const row = yaml.split('\n').find((l) => l.includes(`file: site/models/${file},`));
  const m = row && /length_m: ([0-9.]+),/.exec(row);
  check(!!row && row.includes('kind: built-from-dimensions') && m && Number(m[1]) === len, `${file}: a built-from-dimensions row with length_m ${len}`);
  // THE FILE ITSELF: its longest side, from the glTF's own node scale (write-glb.mjs stores half the longest extent) or its
  // accessors, within 10 % of the registry's length. A stage drawn half again too long once passed a test that read only the YAML.
  const dia = row && /diameter_m: ([0-9.]+),/.exec(row);
  const want = Math.max(len, dia ? Number(dia[1]) : 0);     // a Fregat is wider than it is tall
  const longest = glbLongest(join(ROOT, 'site/models', file));
  check(longest && Math.abs(longest - want) / want < 0.1, `${file}'s longest side is ${longest && longest.toFixed(2)} m in the file against ${want} m in its row`);
}
for (const [name, klass] of [['SL-16 DEB', 'debris'], ['CZ-2C DEB', 'debris'], ['FREGAT DEB', 'debris'], ['SL-12 R/B(1)', 'rocket'], ['CZ-4B R/B', 'satellite'], ['BREEZE-M DEB', 'debris']]) {
  const got = rb(n++, name, klass);
  check(!got || !WANT.some(([, f]) => f === got.file), `${name} (klass ${klass}) wears none of the D2 stages: ${JSON.stringify(got)}`);
}
if (problems.length) {
  console.error(problems.map((p) => `FAIL ${p}`).join('\n'));
  process.exit(1);
}
console.log(`ok: ${WANT.length} catalogue names of the spent stages of collection D2 each on its own file, each file at its row's length`);
