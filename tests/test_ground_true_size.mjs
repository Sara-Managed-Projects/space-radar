// A thing on the ground with a known size is drawn at that size (public #1722): a dish from its registry diameter, a pad
// from its file's `spanM`. The pure functions in scene/heroes.js, and the rows they read.
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
let failed = 0;
const check = (ok, what) => { if (!ok) { failed++; console.log('FAIL ' + what); } };

const H = await import(pathToFileURL(join(ROOT, 'site/js/scene/heroes.js')).href);
const { REAL_MODELS } = await import(pathToFileURL(join(ROOT, 'site/js/scene/realmodels.js')).href);
const { SITES } = await import(pathToFileURL(join(ROOT, 'site/js/data/sites.js')).href);

// 1. The real size a site is drawn at.
const dishes = SITES.filter((r) => r.class === 'dish');
check(dishes.length >= 4, `the registry's dishes: ${dishes.length}`);
const want = { 'dss-14': 70, 'dss-25': 34, 'dss-43': 70, 'dss-63': 70 };
for (const [id, m] of Object.entries(want)) {
  const row = dishes.find((r) => r.id === id);
  check(row && row.diameter_m === m, `${id} is ${m} m in registry/sites.yaml (${row && row.diameter_m})`);
  const rec = { id, propagator: 'fixed', meta: { diameterM: row && row.diameter_m } };
  check(H.trueSpanM(rec, REAL_MODELS.bySiteClass.dish) === m, `${id} drawn ${m} m across`);
}
check(REAL_MODELS.bySiteClass.pad.spanM === 49, 'a pad is drawn at the launch platform\'s 49 m');
check(H.trueSpanM({ meta: { siteKind: 'pad' } }, REAL_MODELS.bySiteClass.pad) === 49, 'a pad with no size of its own takes its file\'s');
check(H.trueSpanM({ meta: {} }, { file: 'x.glb' }) === 0, 'no size known: 0, and the pixel rule stays');

// 2. The scale: a model 1.2 units across drawn 70 m wide on the Earth's stage (a unit is some kilometres).
for (const unitKm of [1, 1000, 6371]) {
  const s = H.trueGroundScale(70, 1.2, unitKm);
  const drawnM = s * 1.2 * unitKm * 1000;
  check(Math.abs(drawnM - 70) < 1e-6, `unit ${unitKm} km: drawn ${drawnM} m (want 70)`);
}
check(H.trueGroundScale(0, 1, 1) === 0 && H.trueGroundScale(70, 0, 1) === 0, 'unknown size or unmeasured model: 0');

// 3. Wired: measured at the upgrade, used by both scale sites, only for things on the ground.
const src = readFileSync(join(ROOT, 'site/js/scene/heroes.js'), 'utf8');
check(/entry\.spanM = altitudeCapApplies\(record\) \? 0 : trueSpanM\(record, real\);/.test(src), 'only a thing on the ground gets a true size');
check((src.match(/trueGroundScale\(/g) || []).length >= 3, 'both scale sites read the true size');

if (failed) { console.log(`ground true size: ${failed} failed`); process.exit(1); }
console.log('ground true size ok: dishes at their registry diameters (70, 34, 70, 70 m), pads at 49 m, either scale site');
