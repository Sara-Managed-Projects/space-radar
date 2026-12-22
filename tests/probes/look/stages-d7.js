// stages-d7: REAL CATALOGUED SPENT STAGES OF COLLECTION D7, EACH IN ITS OWN SHAPE OR FORM (tools/stage-builder/stages_d7.py, data/familyroutes.js).
// A copy of stages-d6.js for the D7 files: every rocket body in orbit that still wore the generic stage after D6, matched to its stage by GCAT.
// Each record is picked by the file it wears, since one name covers several stages. The debris field (CelesTrak's whole catalogue; look.yml
// saves it for this probe) is turned on, and for the builds, the reworked GSLV CUS, the FREGAT R/B that GCAT names a Blok I and a few forms the
// first sunlit rocket body is selected and photographed as the app frames it, twice a few seconds apart (it tumbles); a stage with no sunlit
// record is photographed in the dark rather than skipped. On main the same records wear the generic stage: the before.
//   gh workflow run look.yml -f probe=stages-d7 -f ref=<branch> [-f mobile=true]
// `-f subject=sheets`: instead, a contact sheet per D7 file and the GSLV CUS (the app's own loader and toon look, as the launch-models probe
// draws them): four sides (azimuth 30, 120, 210, 300) and two close-ups (the top and the base).
//   gh workflow run look.yml -f probe=stages-d7 -f ref=<branch> -f subject=sheets -f width=1600 -f height=1000
look.probe = 'stages-d7';
const out = { stages: [], problems: [] };
const urlOf = (path) => new URL(path, document.baseURI).href;
const RM = await import(urlOf('./js/scene/realmodels.js'));
await RM.wantFamilyRoutes(); // the stages are routed by number from data/familyroutes.js, which comes late
const want = (new URLSearchParams(location.search).get('lookSubject') || '').trim();
const MODELS = ['ariane1-h8', 'ariane23-h10', 'agena-b', 'minotaur4-stage4', 'centaur-d1t', 'centaur-2', 's-ivb', 'gslv-cus',
  'soz-motor-form', 'dnepr-stage3-form', 'yz-form', 'burner2-form', 'star37-form', 'delta-dsv3-form', 'haps-form', 'kick-small-form', 'kick-large-form',
  'liquid-small-form', 'liquid-medium-form', 'liquid-large-form', 'iabs-form', 'adapter-form', 'small-piece-form'];
out.sheets = [];
if (want === 'sheets') {
  try {
    const THREE = await import(urlOf('./vendor/three.module.min.js'));
    const RM = await import(urlOf('./js/scene/realmodels.js'));
    const M = await import(urlOf('./js/scene/models.js'));
    const W = 300, H = 820, CW = 380, CH = 380;            // four tall cells, then two square close-ups
    const canvas = document.createElement('canvas');
    canvas.width = W * 4 + CW; canvas.height = H;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
    renderer.setPixelRatio(1);
    renderer.setSize(canvas.width, canvas.height, false);
    renderer.setScissorTest(true);
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#0b0e14');
    M.setSunDirection(new THREE.Vector3(0.6, 0.5, 0.62));
    const sun = new THREE.DirectionalLight(0xfff4e6, 3.0);
    sun.position.set(0.6, 0.5, 0.62).multiplyScalar(100);
    scene.add(sun, new THREE.AmbientLight(0x2a3550, 0.35));
    const img = document.createElement('img');
    Object.assign(img.style, { position: 'fixed', left: '0', top: '0', zIndex: 99999, background: '#0b0e14', maxWidth: '100vw', maxHeight: '100vh' });
    const label = document.createElement('div');
    Object.assign(label.style, { position: 'fixed', left: '8px', bottom: '8px', zIndex: 100000, color: '#cfd6e0', font: '14px system-ui, sans-serif' });
    document.body.append(img, label);
    for (const id of MODELS) {
      const loaded = await RM.loadRealModel({ file: id + '.glb', colour: 'rocket', klass: ['rocket'], axes: 'app' });
      if (!loaded) { out.problems.push(`${id}: did not load`); continue; }
      const obj = loaded.clone(true);
      scene.add(obj);
      const box = new THREE.Box3().setFromObject(obj);
      const size = box.getSize(new THREE.Vector3()), mid = box.getCenter(new THREE.Vector3());
      const cam = new THREE.PerspectiveCamera(12, W / H, 0.001, 1000);
      const view = (az, el, target, span, aspect) => {
        cam.aspect = aspect; cam.fov = 12; cam.updateProjectionMatrix();
        const d = (span / 2) / Math.tan((cam.fov * Math.PI) / 360) * 1.08;
        const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180;
        cam.position.set(target.x + d * Math.cos(e) * Math.sin(a), target.y + d * Math.sin(e), target.z + d * Math.cos(e) * Math.cos(a));
        cam.lookAt(target);
      };
      const cells = [];
      [30, 120, 210, 300].forEach((az, i) => cells.push({ x: i * W, y: 0, w: W, h: H, az, el: 6, target: mid, span: Math.max(size.y, size.x * H / W * 1.25, size.z * H / W * 1.25) }));
      const top = new THREE.Vector3(mid.x, box.max.y - size.y * 0.16, mid.z), base = new THREE.Vector3(mid.x, box.min.y + size.y * 0.1, mid.z);
      cells.push({ x: 4 * W, y: H - CH, w: CW, h: CH, az: 40, el: 12, target: top, span: Math.max(size.y, size.x, size.z) * 0.34 });
      cells.push({ x: 4 * W, y: H - 2 * CH - 30, w: CW, h: CH, az: 220, el: -18, target: base, span: Math.max(size.y, size.x, size.z) * 0.24 });
      renderer.setViewport(0, 0, canvas.width, canvas.height); renderer.setScissor(0, 0, canvas.width, canvas.height);
      renderer.setClearColor('#0b0e14'); renderer.clear();
      // The app's loop keeps the shared model uniforms on the map's own scene: the shadow of the world behind the camera there
      // (setPlanetShine) would fall across this sheet, whose model stands at the origin. Off for these renders, which run synchronously.
      M.setPlanetShine(null, null, 0); M.setEarthLight(null, 0);
      for (const c of cells) {
        view(c.az, c.el, c.target, c.span, c.w / c.h);
        renderer.setViewport(c.x, c.y, c.w, c.h);
        renderer.setScissor(c.x, c.y, c.w, c.h);
        renderer.render(scene, cam);
      }
      scene.remove(obj);
      img.src = canvas.toDataURL('image/png');
      await new Promise((r) => { img.onload = r; setTimeout(r, 3000); });
      let tris = 0;
      obj.traverse((n) => { if (n.isMesh && n.geometry) { const g = n.geometry; tris += (g.index ? g.index.count : g.attributes.position.count) / 3; } });
      label.textContent = `${id}.glb  ${Math.round(tris)} triangles  (azimuth 30, 120, 210, 300; the top and the base)`;
      out.sheets.push({ id, tris: Math.round(tris), size: [size.x, size.y, size.z].map((v) => +v.toFixed(3)) });
      await shot(`sheet-${id}`, label.textContent, 800);
    }
    img.remove(); label.remove(); renderer.dispose();
  } catch (e) { out.problems.push('sheets: ' + (e && e.stack || e)); }
}

if (want === 'sheets') return finish(out);
const heroOf = (id) => { let got = null; sr.scene.traverse((o) => { if (!got && o.userData && o.userData.recordId === id && o.visible && o.parent) got = o; }); return got; };
const sunlit = (id) => {
  const obj = heroOf(id), sun = sr.worlds.meshFor('sun'), earth = sr.worlds.meshFor('earth');
  if (!obj || !sun || !earth) return null;
  const p = obj.getWorldPosition(obj.position.clone()).sub(earth.position);
  const s = unit({ x: sun.position.x - earth.position.x, y: sun.position.y - earth.position.y, z: sun.position.z - earth.position.z });
  const along = p.x * s.x + p.y * s.y + p.z * s.z;
  if (along > 0) return true;
  return Math.hypot(p.x - along * s.x, p.y - along * s.y, p.z - along * s.z) > (sr.worlds.drawnRadiusUnits('earth') || 0) * 1.01;
};
try { sr.setLayerOn('debris-field', true); } catch (e) { out.problems.push('debris-field: ' + e.message); }
await until(() => (sr.recordsFor('debris-field') || []).length > 1000, 240000, 1000);
const field = sr.recordsFor('debris-field') || [];
out.field = field.length;
if (field.length < 1000) return finish({ ...out, fail: `the debris field did not load (${field.length} records): is celestrak-satcat saved?` });

// The S-IVB, the Centaur D-1T and the Atlas Agena B's Agena B are all in solar or lunar orbit (CelesTrak ORBIT_CENTER SU or EM), so the map
// has no element set to draw them: they are in the sheets only. The Agena B is photographed under THOR AGENA B R/B, which is in Earth orbit.
const NAMES = [['ARIANE 1 R/B', 'ariane1-h8.glb'], ['ARIANE 3 R/B', 'ariane23-h10.glb'], ['THOR AGENA B R/B', 'agena-b.glb'], ['MINOTAUR 4 R/B', 'minotaur4-stage4.glb'],
  ['ATLAS 2AS CENTAUR R/B', 'centaur-2.glb'], ['GSLV R/B', 'gslv-cus.glb'],
  ['FREGAT R/B', 'soyuz2-blok-i.glb'], ['SL-12 R/B(AUX MOTOR)', 'soz-motor-form.glb'], ['SL-24 R/B', 'dnepr-stage3-form.glb'], ['YZ-1 R/B', 'yz-form.glb'],
  ['CZ-10B R/B', 'liquid-large-form.glb']];
for (const [name, file] of NAMES) {
  const list = field.filter((r) => r.klass === 'rocket' && String(r.name || '').toUpperCase() === name && (RM.realModelFor(r) || {}).file === file).slice(0, 8);
  let done = false;
  for (const rec of list) {
    let upgraded = false;
    const onUp = (e) => { if (e.detail && e.detail.id === rec.id) upgraded = true; };
    window.addEventListener('sr:model-upgraded', onUp);
    const route = RM.realModelFor(rec) || {};
    sr.select(rec, { fly: true, undo: false });
    await sleep(7000);
    await until(() => (!route.file || upgraded) && sr.heroes && sr.heroes.drawnOpacity(rec.id) > 0.98, 30000, 500);
    window.removeEventListener('sr:model-upgraded', onUp);
    const lit = sunlit(rec.id);
    if (lit === false && rec !== list[list.length - 1]) continue;   // the last one is photographed lit or not
    const tag = file.replace('.glb', '');
    out.stages.push({ name, id: rec.id, route: { file: route.file || null, name: route.name || null, generic: !!route.generic }, upgraded, lit });
    await shot(`stage-${tag}-a`, `${rec.name} (${rec.id}): ${route.name || 'the generic stage'}`, 300);
    await sleep(5000);
    await shot(`stage-${tag}-b`, 'the same, 5 s later (it tumbles)', 300);
    done = true;
    break;
  }
  if (!done) out.problems.push(`${name}: no sunlit record among ${list.length}`);
}
try { sr.select(null); } catch { /* fine */ }
if (out.problems.length) out.fail = out.problems.join('; ');
return finish(out);
