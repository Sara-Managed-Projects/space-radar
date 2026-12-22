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
check(REAL_MODELS.bySite['saturn-v-lc-39a'].spanM === 111 && REAL_MODELS.bySite['shuttle-lc-39b'].spanM === 56, 'LC-39A\'s Saturn V at 111 m, LC-39B\'s Shuttle at 56 m');
// Every Earth ground site with a model of its own is met low (an `arrive`); landers elsewhere keep theirs (no size: the pixel rule).
for (const id of ['dss-25', 'saturn-v-lc-39a', 'shuttle-lc-39b']) check(REAL_MODELS.bySite[id].arrive && REAL_MODELS.bySite[id].arrive.spans > 0, `${id} is met low by its own size`);
check(REAL_MODELS.bySiteClass.dish.arrive.spans > 0 && REAL_MODELS.bySiteClass.pad.arrive.spans > 0, 'every dish and pad is met low by its own size');
check(!REAL_MODELS.bySite['apollo-11'].spanM && !REAL_MODELS.bySite['viking-1'].spanM, 'landers on other worlds keep the pixel rule');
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
check(/entry\.spanM = altitudeCapApplies\(record\) && !real\.standsOnPad \? 0 : trueSpanM\(record, real\);/.test(src), 'only a thing on the ground gets a true size (a launch on its pad too: tests/test_pad_arrival.mjs)');
check((src.match(/trueGroundScale\(/g) || []).length >= 3, 'both scale sites read the true size');
check(/entry\.padHidden = true;\s*\n\s*if \(!padVehicleShown\(c\.record, tMs\)\) \{ obj\.visible = false; continue; \}\s*\n\s*entry\.padHidden = false;/.test(src) && /if \(entry\.padHidden\) return null;/.test(src), 'a pad whose rocket is not drawn now is not met low (LC-39A outside its liftoffs)');

// 4. THE LOWERED FLOOR (the lead's review): the rig never goes above its usual clearance, null puts it back; main.js
// lowers it for one site and keepFloor() at the top of every frame puts it back once the selection or the stage changes.
{
  const THREE = await import(pathToFileURL(join(ROOT, 'site/vendor/three.module.min.js')).href).catch(() => null);
  const { createCameraRig } = await import(pathToFileURL(join(ROOT, 'site/js/scene/camera.js')).href);
  if (THREE) {
    const rig = createCameraRig(new THREE.PerspectiveCamera(45, 1.6, 1e-6, 1e9), null);
    check(rig.state.clearance === 1.02, `the usual clearance is 1.02 (${rig.state.clearance})`);
    rig.setWorldClearance(0.99999); check(rig.state.clearance === 0.99999, 'lowered for a site');
    rig.setWorldClearance(5); check(rig.state.clearance === 1.02, 'never above the usual');
    rig.setWorldClearance(0.99999); rig.setWorldClearance(null); check(rig.state.clearance === 1.02, 'null puts it back');
    // THE REVIEW'S CASE: a floor 30 m under the site, the camera dragged 7 degrees under its horizon. Before the fix the rig
    // pushed it to the sphere's far exit, through the planet; now it keeps above the horizon, near the site.
    const R = 6371, unit = 1000; // the Earth's stage: a unit is 1 000 km
    const cam = new THREE.PerspectiveCamera(45, 1.6, 1e-6, 1e9);
    cam.up.set(0, 1, 0);
    const r2 = createCameraRig(cam, null);
    r2.setWorldRadius(R / unit); r2.setWorldCentre({ x: 0, y: 0, z: 0 });
    const site = { x: 0, y: R / unit, z: 0 };
    r2.setWorldClearance((R / unit - 0.03 / unit) / (R / unit));
    r2.flyTo({ targetScene: site, distance: 0.56 / unit, polar: Math.PI / 2 + (7 * Math.PI) / 180, azimuth: 0, ms: 0 });
    if (r2.update) r2.update(0.016);
    const p = cam.position, offKm = Math.hypot(p.x - site.x, p.y - site.y, p.z - site.z) * unit, upKm = (p.y - site.y) * unit;
    check(offKm < 1, `the camera stays by the site (${offKm.toFixed(3)} km off, not through the Earth)`);
    check(upKm > 0, `and above its horizon (${(upKm * 1000).toFixed(1)} m up)`);
    r2.setWorldClearance(null);
  } else check(false, 'three.js not found for the rig check');
  const main = readFileSync(join(ROOT, 'site/js/main.js'), 'utf8');
  check(/function frame\(nowReal\) \{\s*\n\s*requestAnimationFrame\(frame\);\s*\n\s*if \(idle\.skip\(nowReal\)\) return;\s*\n(\s*\/\/.*\n)*\s*if \(ctx\.keepFloor\) ctx\.keepFloor\(\);/.test(main), 'every drawn frame checks the floor first, after the idle gate (internal #520: a skipped frame does nothing)');
  check(/ctx\.keepFloor = keepFloor;/.test(main), 'through ctx: frame() is in another block, and a bare call there threw (look run 49471383109)');
  check(/if \(selected !== lowFloor\.record \|\| stage\.worldId !== lowFloor\.stageId\) \{ restoreFloor\(\); return; \}/.test(main), 'a new selection or stage by any route puts the floor back');
  check(/camera\.up\.set\(ux \/ n, uy \/ n, uz \/ n\)/.test(main), 'while it is low, the screen\'s up follows the site\'s own as its world turns');
  check(/function restoreSiteUp\(\) \{\s*\n\s*restoreFloor\(\);/.test(main), 'and every flight to a record and every deselect');
  check(/lowFloor = \{ record, stageId: stage\.worldId(, aim: [^}]+)? \}/.test(main), 'the lowered floor names its site and stage');
  check(/selected = record;\s*\n\s*if \(ctx\.keepFloor\) ctx\.keepFloor\(\);/.test(main), 'select() puts it back as it changes the selection, not a frame later');
  check(/selected = null;\s*\n\s*if \(ctx\.keepFloor\) ctx\.keepFloor\(\);/.test(main), 'and deselect()');
  check(/ctx\.setStage = \(stageId\) => \{\s*\n\s*if \(ctx\.keepFloor\) queueMicrotask/.test(main), 'and a stage change');
}

if (failed) { console.log(`ground true size: ${failed} failed`); process.exit(1); }
console.log('ground true size ok: dishes at their registry diameters (70, 34, 70, 70 m), pads at 49 m, either scale site');
