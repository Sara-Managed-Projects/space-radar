// launch-models: THE ROCKETS OF THE LAUNCH LAYER IN THEIR OWN MODELS (internal #409 item 1, #127). Two parts, `-f subject=` picks:
//   sheets  a contact sheet per launch model, drawn by the app's own loader (scene/realmodels.js loadRealModel, the toon look and
//           the same two lights as tools/shape-sheet.html) into a canvas laid over the page: the whole stack from four sides
//           (azimuth 30, 120, 210, 300, a little above) and two close-ups (the top and the base). One picture a model.
//   map     the launch layer on, the first launch of a Falcon 9 and the first of another vehicle whose row names a model
//           (registry/rockets.yaml `model:`), each selected as a click on its row does, waited for until its file replaces the
//           procedural stack (`sr:model-upgraded`), and photographed as the app frames it; then the clock moved to 40 s after its
//           liftoff and photographed again, on its way up.
//   (empty) both.
//   gh workflow run look.yml -f probe=launch-models -f ref=<branch> -f subject=sheets -f width=1600 -f height=1000
//   gh workflow run look.yml -f probe=launch-models -f ref=<branch> -f subject=map            (and again with -f mobile=true)
look.probe = 'launch-models';
const out = { sheets: [], launches: [], problems: [] };
const urlOf = (path) => new URL(path, document.baseURI).href;
const want = (new URLSearchParams(location.search).get('lookSubject') || '').trim();
const FIRST = ['falcon9-launch', 'falcon-heavy-launch', 'starship-launch', 'new-glenn-launch', 'long-march-5-launch', 'sls-launch'];
// `-f subject=sheets2`: the second batch (internal #409): Electron, Long March 2C, 2D and 3B/E, Ariane 62 and 64, Vulcan VC2S and VC4S,
// H3-22 and H3-30, Soyuz-2.1b with Fregat.
const SECOND = ['electron-launch', 'long-march-2c-launch', 'long-march-2d-launch', 'long-march-3b-launch', 'ariane-62-launch', 'ariane-64-launch',
  'vulcan-vc2s-launch', 'vulcan-vc4s-launch', 'h3-22-launch', 'h3-30-launch', 'soyuz-2-fregat-launch'];
// `-f subject=sheets3`: the third batch (internal #409): the held variants and the Vulcan's paint.
const THIRD = ['vulcan-vc2s-launch', 'vulcan-vc4s-launch', 'vulcan-vc4l-launch', 'ariane-62-block-2-launch', 'ariane-64-block-2-launch', 'h3-24-launch'];
// `-f subject=sheets4`: the fourth batch (internal #409): six more Long Marches.
// `-f subject=sheets5`: the fifth: Atlas V N22 and 551, PSLV XL and CA, LVM3, GSLV Mk II, SSLV and Vega-C.
const FOURTH = ['long-march-4b-launch', 'long-march-2f-launch', 'long-march-6a-launch', 'long-march-6c-launch', 'long-march-8a-launch', 'long-march-12-launch'];
const FIFTH = ['atlas-v-n22-launch', 'atlas-v-551-launch', 'pslv-xl-launch', 'pslv-ca-launch', 'lvm3-launch', 'gslv-mk2-launch', 'sslv-launch', 'vega-c-launch'];
const MODELS = want === 'sheets5' ? FIFTH : want === 'sheets4' ? FOURTH : want === 'sheets3' ? THIRD : want === 'sheets2' ? SECOND : want === 'sheets' ? FIRST : FIRST.concat(SECOND, THIRD.slice(2), FOURTH, FIFTH);

if (want !== 'map') {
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
      const loaded = await RM.loadRealModel({ file: id + '.glb', colour: 'rocket', klass: ['rocket'] });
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
      [30, 120, 210, 300].forEach((az, i) => cells.push({ x: i * W, y: 0, w: W, h: H, az, el: 6, target: mid, span: size.y }));
      const top = new THREE.Vector3(mid.x, box.max.y - size.y * 0.16, mid.z), base = new THREE.Vector3(mid.x, box.min.y + size.y * 0.1, mid.z);
      cells.push({ x: 4 * W, y: H - CH, w: CW, h: CH, az: 40, el: 12, target: top, span: size.y * 0.34 });
      cells.push({ x: 4 * W, y: H - 2 * CH - 30, w: CW, h: CH, az: 220, el: -18, target: base, span: size.y * 0.24 });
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

if (want !== 'sheets' && want !== 'sheets2' && want !== 'sheets3' && want !== 'sheets4' && want !== 'sheets5') {
  try {
    const RM = await import(urlOf('./js/scene/realmodels.js'));
    sr.setLayerOn('launches', true);
    await until(() => (sr.recordsFor('launches') || []).length > 0, 120000, 1000);
    const list = sr.recordsFor('launches') || [];
    out.layer = list.map((r) => ({ id: r.id, name: r.name, variant: r.meta && r.meta.modelVariant, file: (RM.launchModelFor(r) || {}).file || null }));
    const withModel = list.filter((r) => RM.launchModelFor(r));
    const f9 = withModel.find((r) => r.meta.modelVariant === 'falcon-9');
    const other = withModel.find((r) => r.meta.modelVariant !== 'falcon-9');
    for (const rec of [f9, other].filter(Boolean)) {
      const route = RM.launchModelFor(rec);
      let upgraded = false;
      const onUp = (e) => { if (e.detail && e.detail.id === rec.id) upgraded = true; };
      window.addEventListener('sr:model-upgraded', onUp);
      // The clock goes to the launch's own day (a number of ms, as sr.clock.goTo takes it): a rocket on a pad in the dark draws black.
      const t0 = Number.isFinite(rec.meta.netMs) ? rec.meta.netMs : Date.parse(rec.meta.netIso || '');
      const pause = (on) => { try { sr.clock.setPaused && sr.clock.setPaused(on); } catch { /* an older clock */ } };
      if (Number.isFinite(t0)) { sr.clock.goTo(t0 - 15 * 60e3); pause(true); await sleep(3000); }
      sr.select(rec, { fly: true, undo: false });
      await sleep(8000);
      await until(() => upgraded, 40000, 500);
      const tag = rec.meta.modelVariant;
      const px = () => { try { return sr.heroes.drawnPx(rec.id); } catch { return null; } };
      await sleep(2500);
      const padPx = px();
      await shot(`map-${tag}-pad`, `${rec.name} (${tag}, ${route.file}) on the pad 15 min before liftoff, as the app frames it; upgraded: ${upgraded}; drawn ${padPx} px`, 1500);
      // And nearer, as a visitor's zoom would: the map draws a rocket on its pad at its true size, so the app's own framing of
      // a pad (a region) shows it as a dot. The rig is flown in to four times the rocket's height (meta or 70 m), in scene units.
      try {
        const rig = sr.cameraRig;
        const hKm = ((route && rec.meta.heightM) || 70) / 1000;
        const want = (4 * hKm) / sr.stage.unitKm;
        const before = rig.state.distance;
        rig.flyTo({ distance: want, ms: 0 });
        await sleep(4000);
        out.near = out.near || [];
        out.near.push({ tag, unitKm: sr.stage.unitKm, want, before, after: rig.state.distance, px: px() });
        await shot(`map-${tag}-pad-near`, `${rec.name} on the pad, the camera flown in to four times its height; drawn ${px()} px`, 1500);
      } catch (e) { out.problems.push('near: ' + (e && e.message || e)); }
      let climbPx = null;
      if (Number.isFinite(t0)) {
        sr.clock.goTo(t0 + 40e3);
        pause(true);
        await sleep(4000);
        sr.select(rec, { fly: true, undo: false });
        await sleep(9000);
        climbPx = px();
        await shot(`map-${tag}-climb`, `${rec.name} 40 s after liftoff; drawn ${climbPx} px`, 1500);
        pause(false);
        try { sr.clock.live && sr.clock.live(); } catch { /* fine */ }
      }
      window.removeEventListener('sr:model-upgraded', onUp);
      out.launches.push({ id: rec.id, name: rec.name, variant: tag, file: route.file, upgraded, padPx, climbPx, t0: Number.isFinite(t0) ? new Date(t0).toISOString() : null });
      sr.deselect();
      await sleep(2000);
    }
    if (!f9) out.problems.push('no Falcon 9 launch on the layer today');
  } catch (e) { out.problems.push('map: ' + (e && e.stack || e)); }
}
return finish(out);
