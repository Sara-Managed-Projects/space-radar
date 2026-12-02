// internal #285: the planet hosts of the Kepler field thin out with the camera's distance on a rung, so from the nearby
// stars they are not a green cloud over the stars; they are full near the camera; the selection is never thinned.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const { createGlyphLayer, FAR_FADE_LY } = await import(join(ROOT, 'site/js/scene/glyphs.js'));
const { stage, STAGES } = await import(join(ROOT, 'site/js/scene/stage.js'));
let failed = 0;
const check = (ok, what) => { if (!ok) { failed++; console.error(`FAIL: ${what}`); } };

check(Array.isArray(FAR_FADE_LY.exoplanets) && FAR_FADE_LY.exoplanets[0] < FAR_FADE_LY.exoplanets[1], 'the exoplanet layer has a fade rule');
const was = stage.worldId;
stage.setWorld('stellar'); // a unit is a light-year
const LY = 1; // scene units on the stellar rung
const LY_KM = 9460730472580.8;
const mk = (id, x) => ({ id, name: id, klass: 'exoplanet', cls: 'a', frame: 'sun-inertial', x: x * LY_KM });
const records = [mk('near', 100 * LY), mk('mid', 1500 * LY), mk('far', 3000 * LY)];
const scene = { add() {}, remove() {} };
const run = (layerId, selected) => {
  const layer = createGlyphLayer(scene, { id: layerId, klass: 'exoplanet', frame: 'sun-inertial' });
  layer.setPositionSource((rec) => ({ x: rec.x, y: 0, z: 0, frame: 'sun-inertial' }));
  layer.setRecords(records);
  layer.mesh.visible = true;
  if (selected) layer.setSelected(selected);
  const camera = { position: { x: 0, y: 0, z: 0 }, projectionMatrix: { elements: new Array(16).fill(1) } };
  layer.update(Date.now(), camera);
  const a = layer.mesh.geometry.getAttribute('iOpacity').array;
  return Object.fromEntries(records.map((r, i) => [r.id, a[i]]));
};
const o = run('exoplanets');
check(o.near > 0.95 && o.mid < o.near && o.mid > o.far && Math.abs(o.far - 0.12) < 0.02, `near full, mid thinner, far at the floor: ${JSON.stringify(o)}`);
const other = run('stars');
check(other.near === other.far, `another layer is not thinned: ${JSON.stringify(other)}`);
const sel = run('exoplanets', 'far');
check(sel.far > 0.95, `the selection is never thinned: ${JSON.stringify(sel)}`);

// Issue #731: the named galaxy clusters (layer `beyond-more`) step out with the camera's distance from the SUN, as the deep catalogue
// does (scene/deep/catalogue.js FAR_WIN, farFade: the same smooth ramp, and the whole layer kept while one of its objects is selected),
// so from the cosmic web's arrival no purple mark lies over DESI's fan.
{
  const { SUN_FAR_WIN, sunFarFade } = await import(join(ROOT, 'site/js/scene/onemark.js'));
  const C = await import(join(ROOT, 'site/js/scene/deep/catalogue.js'));
  const win = SUN_FAR_WIN['beyond-more'];
  check(Array.isArray(win) && win[0] >= C.FAR_WIN[1] && win[0] <= 1000 && win[1] > win[0] && win[1] <= 3000, `the clusters fade out between ${win && win.join(' and ')} million light-years from the Sun (from about 800, after the catalogue's ${C.FAR_WIN.join(' to ')})`);
  check(sunFarFade('beyond-more', 100) === 1 && sunFarFade('beyond-more', win[0]) === 1 && sunFarFade('beyond-more', win[1]) === 0 && sunFarFade('beyond-more', 6000) === 0, 'whole near the Sun, gone past the window and at the arrival (6 billion)');
  check(Math.abs(sunFarFade('beyond-more', (win[0] + win[1]) / 2) - 0.5) < 1e-9, 'half way at the middle of the window');
  let mono = true; for (let m = 0; m < 3000; m += 25) if (sunFarFade('beyond-more', m + 25) > sunFarFade('beyond-more', m)) mono = false;
  check(mono, 'it never comes back further out');
  // The catalogue's own ramp, the same shape: 1 - smoothstep over the window.
  for (const f of [0.1, 0.25, 0.5, 0.75, 0.9]) {
    const a = sunFarFade('beyond-more', win[0] + f * (win[1] - win[0])), b = C.farFade(C.FAR_WIN[0] + f * (C.FAR_WIN[1] - C.FAR_WIN[0]));
    check(Math.abs(a - b) < 1e-9, `the same ramp as the catalogue's at ${f} of the way (${a.toFixed(3)} and ${b.toFixed(3)})`);
  }
  check(sunFarFade('beyond-more', 6000, true) === 1, 'held whole while one of its objects is selected');
  check(String(SUN_FAR_WIN['deep-sky']) === String(win), 'the hand-placed deep-sky marks (the Local Group, Hoag\'s Object, the Cartwheel) step out on the same window');
  check(sunFarFade('exoplanets', 6000) === 1 && sunFarFade('quasars', 6000) === 1 && sunFarFade('beyond-more', NaN) === 1, 'no other layer has the rule; no distance, no fade');

  // The live layer on the Local Group's stage (a unit is a million light-years there): clusters 300 Mly to 3 billion out.
  stage.setWorld('local-group');
  const MLY_KM = LY_KM * 1e6;
  const sun = stage.toScene({ x: 0, y: 0, z: 0 }, 'sun-inertial', stage.tMs);
  const unitMly = stage.unitKm / MLY_KM;
  const cl = (id, mly) => ({ id, name: id, klass: 'dso', cls: 'measured', frame: 'sun-inertial', x: mly * MLY_KM, layer: 'beyond-more' });
  const clusters = [cl('coma', 320), cl('abell-1795', 860), cl('el-gordo', 3000)];
  const runAt = (camMly, selected = null, layerId = 'beyond-more') => {
    const layer = createGlyphLayer(scene, { id: layerId, klass: 'dso', frame: 'sun-inertial' });
    layer.setPositionSource((rec) => ({ x: rec.x, y: 0, z: 0, frame: 'sun-inertial' }));
    layer.setRecords(clusters);
    layer.mesh.visible = true;
    if (selected) layer.setSelected(selected);
    // The camera off to the side, camMly from the Sun.
    const camera = { position: { x: sun.x, y: sun.y + camMly / unitMly, z: sun.z }, projectionMatrix: { elements: new Array(16).fill(1) } };
    layer.update(stage.tMs, camera);
    const a = layer.mesh.geometry.getAttribute('iOpacity').array;
    return { share: layer.farShare(), ...Object.fromEntries(clusters.map((r, i) => [r.id, a[i]])) };
  };
  const near = runAt(300), part = runAt(1200), far = runAt(6000);
  check(near.share === 1 && near.coma > 0.95 && near['el-gordo'] > 0.95, `from 300 million light-years the clusters are whole: ${JSON.stringify(near)}`);
  check(part.share > 0 && part.share < 1 && part.coma < near.coma && part.coma > 0, `from 1.2 billion part way out: ${JSON.stringify(part)}`);
  check(far.share === 0 && far.coma === 0 && far['abell-1795'] === 0 && far['el-gordo'] === 0, `from the arrival (6 billion) none is drawn: ${JSON.stringify(far)}`);
  const held = runAt(6000, 'abell-1795');
  check(held.share === 1 && held['abell-1795'] > 0.95 && held.coma > 0.95 && held['el-gordo'] > 0.95, `a selected cluster keeps the layer drawn from there: ${JSON.stringify(held)}`);
  const other = runAt(6000, null, 'quasars');
  check(other.share === 1 && other.coma > 0.95, `another layer on the rung is untouched: ${JSON.stringify(other)}`);
}
stage.setWorld(was);
if (failed) process.exit(1);
console.log('glyph far fade ok: the Kepler hosts thin from 500 to 2 500 ly out, to a floor of 12 %; the galaxy clusters step out from 800 to 1 600 million light-years from the Sun, unless one is selected; the selection and other layers are untouched');
