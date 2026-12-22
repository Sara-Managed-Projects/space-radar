// layers11-bodies: THE TWO BODIES OF BATCH LAYERS-11 (data/smallshapes.js): 99942 Apophis in DAMIT's convex tumbler model 6 (Durech et al. 2026),
// and 1P/Halley's nucleus, which has NO shape of its own here: scene/models.js buildComet's illustrative 'elongated' nucleus in NASA's 15 x 8 x 8 km
// proportions, its tails hidden for the sheet (forge #883 holds the real one).
//   1. a contact sheet for each, drawn by the app's own loader (Apophis) or builder (Halley) into a canvas laid over the page: four sides
//      (azimuth 30, 120, 210, 300) and two close-ups;
//   2. (not with subject=sheet) the records themselves on the map, selected as a tap selects, the clock held at 2026-10-15 12:00 UTC,
//      with the card's text in the summary.
//   gh workflow run look.yml --ref <branch> -f probe=layers11-bodies -f ref=<branch> -f subject=sheet -f width=1600 -f height=1000
// models/layers-14 (data/smallaxes.js): subject=axes draws the bodies at their published three axes instead: one sheet with every one of
// them side by side, a four-side sheet for Nix, Kerberos, Amalthea, Proteus and ʻOumuamua (scene/models.js buildMeasuredAxes, through the
// same records the map draws), then Nix, Kerberos and Proteus on the map with the card's text. subject=axes-sheet stops after the sheets.
look.probe = 'layers11-bodies';
const out = { sheets: [], bodies: [], problems: [] };
const urlOf = (path) => new URL(path, document.baseURI).href;
const subject = new URLSearchParams(location.search).get('lookSubject') || '';
const { SMALL_SHAPES } = await import(urlOf('./js/data/smallshapes.js'));
const RM = await import(urlOf('./js/scene/realmodels.js'));
await import(urlOf('./js/scene/sourcedtables.js'));

// models/layers-14: begin
if (subject === 'axes' || subject === 'axes-sheet') {
  const { SMALL_AXES } = await import(urlOf('./js/data/smallaxes.js'));
  try {
    const THREE = await import(urlOf('./vendor/three.module.min.js'));
    const M = await import(urlOf('./js/scene/models.js'));
    const { farBodies } = await import(urlOf('./js/data/sample.js'));
    const recordOf = (k) => (k === 'oumuamua' ? farBodies().find((r) => r.id === 'interstellar-1i')
      : { id: k, name: SMALL_AXES[k].name, klass: 'moon', layer: 'moons', meta: {} }); // data/moons.js gives each moon its lower-case name as its id
    const build = (k) => { const rec = recordOf(k); return M.modelFor(M.builderKlass(rec.klass, 'axes'), 'axes', { record: rec }); };
    const canvas = document.createElement('canvas');
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
    renderer.setPixelRatio(1);
    renderer.setScissorTest(true);
    const scene = new THREE.Scene();
    M.setSunDirection(new THREE.Vector3(0.6, 0.5, 0.62));
    const sun = new THREE.DirectionalLight(0xfff4e6, 3.0);
    sun.position.set(0.6, 0.5, 0.62).multiplyScalar(100);
    scene.add(sun, new THREE.AmbientLight(0x2a3550, 0.35));
    M.setPlanetShine(null, null, 0); M.setEarthLight(null, 0);
    const img = document.createElement('img');
    Object.assign(img.style, { position: 'fixed', left: '0', top: '0', zIndex: 99999, background: '#0b0e14', maxWidth: '100vw', maxHeight: '100vh' });
    const label = document.createElement('div');
    Object.assign(label.style, { position: 'fixed', left: '8px', bottom: '8px', zIndex: 100000, color: '#cfd6e0', font: '14px system-ui, sans-serif', whiteSpace: 'pre-line' });
    document.body.append(img, label);
    const cam = new THREE.PerspectiveCamera(12, 1, 0.001, 1000);
    const view = (az, el, span, aspect) => {
      cam.aspect = aspect; cam.updateProjectionMatrix();
      const d = (span / 2) / Math.tan((cam.fov * Math.PI) / 360) * 1.08;
      const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180;
      cam.position.set(d * Math.cos(e) * Math.sin(a), d * Math.sin(e), d * Math.cos(e) * Math.cos(a));
      cam.lookAt(0, 0, 0);
    };
    const draw = async (cells, W, H, name, text) => {
      canvas.width = W; canvas.height = H;
      renderer.setSize(W, H, false);
      renderer.setViewport(0, 0, W, H); renderer.setScissor(0, 0, W, H);
      renderer.setClearColor('#0b0e14'); renderer.clear();
      for (const c of cells) {
        scene.add(c.obj);
        view(c.az, c.el, c.span, c.w / c.h);
        renderer.setViewport(c.x, H - c.y - c.h, c.w, c.h); renderer.setScissor(c.x, H - c.y - c.h, c.w, c.h);
        renderer.render(scene, cam);
        scene.remove(c.obj);
      }
      img.src = canvas.toDataURL('image/png');
      await new Promise((r) => { img.onload = r; setTimeout(r, 3000); });
      label.textContent = text;
      await shot(name, text.split('\n')[0], 800);
    };
    // 1. all of them, each to the scale of the largest in its own system (so Nix beside Hydra reads true), one view along the middle axis
    const keys = Object.keys(SMALL_AXES);
    const COLS = 8, CELL = 200; // 1600 x 800: the look viewport, so the names line up with the cells unscaled
    const rows = Math.ceil(keys.length / COLS);
    const cells = keys.map((k, i) => ({ obj: build(k), x: (i % COLS) * CELL, y: Math.floor(i / COLS) * CELL, w: CELL, h: CELL - 22, az: 20, el: 25, span: 1.15 }));
    const names = document.createElement('div');
    Object.assign(names.style, { position: 'fixed', left: '0', top: '0', zIndex: 100001, width: `${COLS * CELL}px`, display: 'grid', gridTemplateColumns: `repeat(${COLS}, ${CELL}px)`, gridAutoRows: `${CELL}px`, color: '#cfd6e0', font: '12px system-ui, sans-serif', pointerEvents: 'none' });
    for (const k of keys) { const d = document.createElement('div'); Object.assign(d.style, { display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }); const a = SMALL_AXES[k].axesKm; d.textContent = `${SMALL_AXES[k].name}  ${SMALL_AXES[k].ratioOnly ? `${a.join(' : ')} (a ratio)` : `${a.join(' x ')} km`}`; names.append(d); }
    document.body.append(names);
    await draw(cells, COLS * CELL, rows * CELL, 'sheet-axes-all', `data/smallaxes.js: ${keys.length} bodies at their published three axes, each one unit long here (the surface is ours)\nscene/models.js buildMeasuredAxes, 2 000 triangles each`);
    names.remove();
    out.sheets.push({ key: 'axes-all', n: keys.length });
    // 2. four sides of five of them
    for (const k of ['nix', 'kerberos', 'amalthea', 'proteus', 'oumuamua']) {
      const W = 420, H = 420;
      const quad = [30, 120, 210, 300].map((az, i) => ({ obj: build(k), x: (i % 2) * W, y: Math.floor(i / 2) * H, w: W, h: H, az, el: [15, 15, -20, 40][i], span: 1.1 }));
      const e = SMALL_AXES[k];
      await draw(quad, 2 * W, 2 * H, `sheet-axes-${k}`, `${e.name}: ${e.ratioOnly ? `${e.axesKm.join(' : ')}, a ratio` : `${e.axesKm.join(' x ')} km`}, tint ${e.tint}\nazimuth 30, 120, 210, 300 at elevation 15, 15, -20, 40`);
      out.sheets.push({ key: k, axesKm: e.axesKm });
    }
    img.remove(); label.remove(); renderer.dispose();
  } catch (e) { out.problems.push('axes sheets: ' + (e && e.stack || e)); }
  if (subject === 'axes') {
    const cardText = () => { const n = [...document.querySelectorAll('[class*="sr-card"]')].find((e) => e.offsetParent && e.innerText && e.innerText.trim().length > 20); return n ? n.innerText.replace(/\s+/g, ' ').slice(0, 900) : ''; };
    sr.clock.goTo(Date.UTC(2026, 9, 15, 12, 0, 0));
    sr.clock.setPaused(true);
    try { if (!sr.isLayerOn('moons')) sr.setLayerOn('moons', true); } catch (e) { look.warns.push(`probe: moons: ${e}`); }
    await until(() => (sr.recordsFor('moons') || []).length > 100, 90000, 500);
    for (const id of ['nix', 'kerberos', 'proteus']) {
      const rec = sr.recordById(id) || (sr.recordsFor('moons') || []).find((r) => r.id === id);
      if (!rec) { out.bodies.push({ id, onMap: false }); out.problems.push(`${id}: not on the moons layer`); continue; }
      sr.select(rec, { fly: true, undo: false });
      await sleep(12000);
      const route = RM.realModelFor(rec) || {};
      let drawn = null;
      try { drawn = (await import(urlOf('./js/ui/cards.js'))).drawingLine(rec, Date.UTC(2026, 9, 15, 12, 0, 0)); } catch (e) { drawn = 'drawingLine: ' + e; }
      out.bodies.push({ id, name: rec.name, onMap: true, build: route.build || null, axesKm: route.axesKm || null, drawn, card: cardText() });
      if (route.build !== 'axes') out.problems.push(`${rec.name}: not routed to its axes (${route.build})`);
      await shot(`app-${id}`, `${rec.name} on the map, at its published axes`, 500);
    }
    sr.clock.live();
  }
  const fail = out.problems.length ? out.problems.join('; ') : undefined;
  return finish({ ...out, fail });
}
// models/layers-14: end

if (subject !== 'app') {
  try {
    const THREE = await import(urlOf('./vendor/three.module.min.js'));
    const M = await import(urlOf('./js/scene/models.js'));
    const W = 420, H = 420, CW = 380, CH = 380;
    const canvas = document.createElement('canvas');
    canvas.width = W * 2 + CW; canvas.height = H * 2;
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
    // Halley: the comet as scene/models.js builds it for its record, once scene/cometlook.js has swapped in the nucleus; the tails are hidden here
    const halleyObj = async () => {
      const g = M.modelFor('comet', undefined, { record: { id: 'comet-1P', name: '1P/Halley', klass: 'comet', meta: {} } });
      // cometlook.js dressNucleus swaps the lump's geometry for the file's nucleus and gives it a vertex-coloured material
      const dressed = () => { let ok = false; g.traverse((o) => { if (o.isMesh && o.material && o.material.vertexColors && !(g.userData.tails && isIn(o, g.userData.tails))) ok = true; }); return ok; };
      const isIn = (o, p) => { for (let q = o; q; q = q.parent) if (q === p) return true; return false; };
      await until(dressed, 30000, 250);
      if (!dressed()) out.problems.push('halley: the nucleus was not dressed in 30 s');
      if (g.userData.tails) g.userData.tails.visible = false;
      return g;
    };
    const subjects = [['apophis', SMALL_SHAPES.apophis], ['halley', { file: 'comet-nuclei.glb (built)', name: '1P/Halley, illustrative nucleus', tint: '#3A3632' }]];
    for (const [key, entry] of subjects) {
      const obj = key === 'halley' ? await halleyObj() : await RM.loadRealModel(entry).then((m) => m && m.clone(true));
      if (!obj) { out.problems.push(`${key}: did not load`); continue; }
      scene.add(obj);
      const box = new THREE.Box3().setFromObject(obj);
      const size = box.getSize(new THREE.Vector3()), mid = box.getCenter(new THREE.Vector3());
      const cam = new THREE.PerspectiveCamera(12, W / H, 0.001, 1000);
      // The close-ups look along the terminator (the Sun 90 degrees to the side), where the relief throws shadows; `edge` shifts the view toward a limb.
      const view = (az, el, span, aspect, edge = 0) => {
        cam.aspect = aspect; cam.updateProjectionMatrix();
        const d = (span / 2) / Math.tan((cam.fov * Math.PI) / 360) * 1.08;
        const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180;
        const t = new THREE.Vector3(mid.x + edge * Math.cos(a), mid.y + edge * 0.8, mid.z - edge * Math.sin(a));
        cam.position.set(t.x + d * Math.cos(e) * Math.sin(a), t.y + d * Math.sin(e), t.z + d * Math.cos(e) * Math.cos(a));
        cam.lookAt(t);
      };
      const big = Math.max(size.x, size.y, size.z) * 1.05;
      const cells = [];
      [30, 120, 210, 300].forEach((az, i) => cells.push({ x: (i % 2) * W, y: (1 - Math.floor(i / 2)) * H, w: W, h: H, az, el: [15, 15, -20, 40][i], span: big }));
      cells.push({ x: 2 * W, y: 2 * H - CH, w: CW, h: CH, az: 134, el: 5, span: big * 0.5, edge: 0 });
      cells.push({ x: 2 * W, y: 2 * H - 2 * CH - 30, w: CW, h: CH, az: 160, el: 25, span: big * 0.5, edge: -big * 0.2 });
      renderer.setViewport(0, 0, canvas.width, canvas.height); renderer.setScissor(0, 0, canvas.width, canvas.height);
      renderer.setClearColor('#0b0e14'); renderer.clear();
      M.setPlanetShine(null, null, 0); M.setEarthLight(null, 0);
      for (const c of cells) {
        view(c.az, c.el, c.span, c.w / c.h, c.edge || 0);
        renderer.setViewport(c.x, c.y, c.w, c.h);
        renderer.setScissor(c.x, c.y, c.w, c.h);
        renderer.render(scene, cam);
      }
      scene.remove(obj);
      img.src = canvas.toDataURL('image/png');
      await new Promise((r) => { img.onload = r; setTimeout(r, 3000); });
      let tris = 0;
      obj.traverse((n) => { if (n.isMesh && n.geometry) { const g = n.geometry; tris += (g.index ? g.index.count : g.attributes.position.count) / 3; } });
      label.textContent = `${entry.file}  ${entry.name}  ${Math.round(tris)} triangles  tint ${entry.tint}  (azimuth 30, 120, 210, 300 at elevation 15, 15, -20, 40; two close-ups on the terminator)`;
      out.sheets.push({ key, file: entry.file, tris: Math.round(tris), size: [size.x, size.y, size.z].map((v) => +v.toFixed(3)) });
      await shot(`sheet-${key}`, label.textContent, 800);
    }
    img.remove(); label.remove(); renderer.dispose();
  } catch (e) { out.problems.push('sheets: ' + (e && e.stack || e)); }
}

if (subject !== 'sheet') {
  const cardText = () => { const n = [...document.querySelectorAll('[class*="sr-card"]')].find((e) => e.offsetParent && e.innerText && e.innerText.trim().length > 20); return n ? n.innerText.replace(/\s+/g, ' ').slice(0, 900) : ''; };
  sr.clock.goTo(Date.UTC(2026, 9, 15, 12, 0, 0));
  sr.clock.setPaused(true);
  for (const id of ['comets', 'asteroids']) { try { if (!sr.isLayerOn(id)) sr.setLayerOn(id, true); } catch (e) { look.warns.push(`probe: ${id}: ${e}`); } }
  await until(() => (sr.recordsFor('comets') || []).length > 3 && (sr.recordsFor('asteroids') || []).length > 3, 90000, 500);
  for (const [id, layer] of [['asteroid-99942', 'asteroids'], ['comet-1P', 'comets']]) {
    const rec = sr.recordById(id) || (sr.recordsFor(layer) || []).find((r) => r.id === id);
    if (!rec) { out.bodies.push({ id, onMap: false }); continue; }
    const wantsFile = !!(RM.realModelFor(rec) || {}).file; // Halley's route has no file: nothing to wait for
    let upgraded = false;
    const onUp = (e) => { if (e.detail && e.detail.id === rec.id) upgraded = true; };
    window.addEventListener('sr:model-upgraded', onUp);
    sr.select(rec, { fly: true, undo: false });
    await sleep(10000);
    if (wantsFile) await until(() => upgraded, 60000, 500);
    window.removeEventListener('sr:model-upgraded', onUp);
    await sleep(2000);
    const route = RM.realModelFor(rec) || {};
    let drawn = null;
    try { drawn = (await import(urlOf('./js/ui/cards.js'))).drawingLine(rec, Date.UTC(2026, 9, 15, 12, 0, 0)); } catch (e) { drawn = 'drawingLine: ' + e; }
    out.bodies.push({ id, name: rec.name, onMap: true, file: route.file || null, upgraded, drawn, card: cardText() });
    if (wantsFile && !upgraded) out.problems.push(`${rec.name}: the file did not replace the stand-in in a minute`);
    await shot(`app-${id}`, `${rec.name} on the map: ${route.file || 'no file'}`, 500);
  }
  sr.clock.live();
}

const fail = out.problems.length ? out.problems.join('; ') : undefined;
return finish({ ...out, fail });
