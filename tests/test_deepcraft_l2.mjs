// tests/test_deepcraft_l2.mjs -- five far craft of batch layers-2 (scene/sourcedtables.js, into realmodels.js `horizons`, registry/models.yaml, data/modelframes.js):
// the ExoMars TGO, Euclid, the Chandrayaan-2 orbiter, Danuri and MMX each wear their own file by their JPL Horizons number, each file is at
// the size its row cites, and each flies by the law its row names (the TGO's file is NASA's, in its own axes; the four built here are in the
// app's: +Z the face the law points, the wings along X).
//
//   node tests/test_deepcraft_l2.mjs
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync, readFileSync as readBin } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const { realModelFor } = await import(pathToFileURL(join(ROOT, 'site/js/scene/realmodels.js')).href);
// Off the boot graph: the routes come with scene/sourcedtables.js (a card's and a hero's shape import it), so before it they are absent.
const BEFORE = realModelFor({ id: 'deep-tgo', name: 'deep-tgo', klass: 'probe', layer: 'deep', meta: { horizonsId: -143 } });
await import(pathToFileURL(join(ROOT, 'site/js/scene/sourcedtables.js')).href);
const { MODEL_FRAMES } = await import(pathToFileURL(join(ROOT, 'site/js/data/modelframes.js')).href);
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
const yaml = readFileSync(join(ROOT, 'registry/models.yaml'), 'utf8');
// [record id, Horizons number, file, law, built here, the longest side the row cites (m)]
const WANT = [
  ['deep-tgo', -143, 'tgo.glb', 'nadir', false, 17.5],
  ['deep-euclid', -680, 'euclid.glb', 'sun', true, 4.7],
  ['deep-chandrayaan-2', -152, 'chandrayaan2-orbiter.glb', 'nadir', true, 5.8],
  ['deep-danuri', -155, 'danuri.glb', 'nadir', true, 6.3],
  ['deep-mmx', -239, 'mmx.glb', 'earth', true, 9.0],
];
for (const [id, hz, file, law, built, len] of WANT) {
  const got = realModelFor({ id, name: id, klass: 'probe', layer: 'deep', meta: { horizonsId: hz } });
  check(got && got.file === file && !got.generic, `${id} (Horizons ${hz}) wears ${file}: ${JSON.stringify(got)}`);
  check(!!got && (built ? got.made === 'dimensions' : got.made === undefined), `${id}: made ${built ? "'dimensions'" : 'from a published model'}: ${JSON.stringify(got)}`);
  const row = yaml.split('\n').find((l) => l.includes(`file: site/models/${file},`));
  check(!!row && (built ? row.includes('kind: built-from-dimensions') : row.includes('Public domain (NASA')), `${file}: its row says what it is`);
  check(MODEL_FRAMES[file] && MODEL_FRAMES[file].law === law, `${file} flies by \`${law}\`: ${JSON.stringify(MODEL_FRAMES[file])}`);
  const longest = glbLongest(join(ROOT, 'site/models', file));
  check(longest && Math.abs(longest - len) / len < 0.1, `${file}'s longest side is ${longest && longest.toFixed(2)} m against ${len} m cited`);
}
check(!BEFORE || BEFORE.file !== 'tgo.glb', 'the TGO route is in scene/realmodels.js itself: it belongs in scene/sourcedtables.js, off the boot graph');
if (problems.length) {
  console.error(problems.map((p) => `FAIL ${p}`).join('\n'));
  process.exit(1);
}
console.log(`ok: ${WANT.length} far craft of batch layers-2 each on its own file by its Horizons number, at its cited size, flown by its row's law`);
