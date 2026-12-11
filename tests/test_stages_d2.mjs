// tests/test_stages_d2.mjs -- the spent stages of collection D2 (tools/stage-builder/stages.py, scene/realmodels.js, registry/models.yaml):
// each catalogue name wears its own stage at its published length, and nothing else does (not the stage's debris, not a satellite
// that carries the letters, not another stage of the same rocket).
//
//   node tests/test_stages_d2.mjs
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const { realModelFor } = await import(pathToFileURL(join(ROOT, 'site/js/scene/realmodels.js')).href);
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };
const rb = (norad, name, klass = 'rocket') => realModelFor({ id: `sat-${norad}`, name, klass, layer: 'active', meta: { noradId: norad } });

const WANT = [
  ['SL-16 R/B', 'zenit2-stage2.glb', 11.047], ['SL-14 R/B', 'tsyklon3-stage3.glb', 2.72], ['SL-12 R/B(2)', 'blok-dm.glb', 6.28],
  ['BREEZE-M R/B', 'breezem-core.glb', 2.65], ['FREGAT R/B', 'fregat.glb', 1.875], ['CZ-2C R/B', 'cz2c-stage2.glb', 7.757],
  ['CZ-2D R/B', 'cz2d-stage2.glb', 10.9], ['CZ-4B R/B', 'cz4-stage3.glb', 4.79], ['CZ-4C R/B', 'cz4-stage3.glb', 4.79],
];
const yaml = readFileSync(join(ROOT, 'registry/models.yaml'), 'utf8');
let n = 90100;
for (const [name, file, len] of WANT) {
  const got = rb(n++, name);
  check(got && got.file === file && got.build === 'stage' && got.made === 'dimensions' && got.axes === 'app' && !got.generic, `${name} wears ${file} as a stage built from dimensions: ${JSON.stringify(got)}`);
  const row = yaml.split('\n').find((l) => l.includes(`file: site/models/${file},`));
  check(!!row && row.includes('kind: built-from-dimensions') && row.includes(`length_m: ${len}`), `${file}: a built-from-dimensions row with length_m ${len}`);
}
for (const [name, klass] of [['SL-16 DEB', 'debris'], ['CZ-2C DEB', 'debris'], ['FREGAT DEB', 'debris'], ['SL-12 R/B(1)', 'rocket'], ['CZ-4B R/B', 'satellite'], ['BREEZE-M DEB', 'debris']]) {
  const got = rb(n++, name, klass);
  check(!got || !WANT.some(([, f]) => f === got.file), `${name} (klass ${klass}) wears none of the D2 stages: ${JSON.stringify(got)}`);
}
if (problems.length) {
  console.error(problems.map((p) => `FAIL ${p}`).join('\n'));
  process.exit(1);
}
console.log(`ok: ${WANT.length} spent stages of collection D2 each on its own name, at its published length`);
