// sat-sheets: A CONTACT SHEET PER SATELLITE MODEL, for the pull requests of the models work (forge #174 and the 3D-for-every-object
// brief): each file drawn by the app's own loader (scene/realmodels.js loadRealModel, the look its row asks for) into a canvas laid
// over the page, from four sides (azimuth 35, 125, 215, 305, a little above) and one close-up from below on the middle. One picture
// a model, named sheet-<file>.
//   gh workflow run look.yml -f probe=sat-sheets -f ref=<branch> -f subject=<file>_<file>_... -f width=2200 -f height=600
// `subject` is the files' names without `.glb`, joined by an underscore.
look.probe = 'sat-sheets';
const out = { sheets: [], problems: [] };
const urlOf = (path) => new URL(path, document.baseURI).href;
const files = (new URLSearchParams(location.search).get('lookSubject') || '').split('_').map((s) => s.trim()).filter(Boolean);
if (!files.length) out.problems.push('no subject: give the files, joined by _');
try {
  const THREE = await import(urlOf('./vendor/three.module.min.js'));
  const RM = await import(urlOf('./js/scene/realmodels.js'));
  const M = await import(urlOf('./js/scene/models.js'));
  const C = 420;
  const canvas = document.createElement('canvas');
  canvas.width = C * 5; canvas.height = C;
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
  // THE FIRST FILE WORE THE TOON LOOK (forge #174, 2026-12-22): a part puts on the physically based look only
  // once the app's tier is up (pbr.js wantPbr, set by scene/heroes.js each frame), and swaps on the frame AFTER
  // that (pbr.js follow). The first file of a sheet run was drawn before either, so it read flat and smooth.
  // Wait for the tier (up to 5 s), and draw every file once unseen before the frames that are kept.
  const P = await import(urlOf('./js/scene/pbr.js'));
  for (let t = 0; t < 50 && !P.wantPbr(); t++) await new Promise((r) => setTimeout(r, 100));
  for (const id of files) {
    const loaded = await RM.loadRealModel({ file: id + '.glb', colour: 'satellite', klass: ['satellite'] });
    if (!loaded) { out.problems.push(`${id}: did not load`); continue; }
    const obj = loaded.clone(true);
    scene.add(obj);
    const box = new THREE.Box3().setFromObject(obj);
    const size = box.getSize(new THREE.Vector3()), mid = box.getCenter(new THREE.Vector3());
    const span = Math.max(size.x, size.y, size.z);
    const cam = new THREE.PerspectiveCamera(14, 1, 0.001, 1000);
    const view = (az, el, target, s) => {
      const d = (s / 2) / Math.tan((cam.fov * Math.PI) / 360) * 1.15;
      const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180;
      cam.position.set(target.x + d * Math.cos(e) * Math.sin(a), target.y + d * Math.sin(e), target.z + d * Math.cos(e) * Math.cos(a));
      cam.lookAt(target);
    };
    const cells = [35, 125, 215, 305].map((az, i) => ({ x: i * C, az, el: 18, target: mid, s: span }));
    cells.push({ x: 4 * C, az: 60, el: -28, target: mid, s: span * 0.45 });
    renderer.setViewport(0, 0, canvas.width, canvas.height); renderer.setScissor(0, 0, canvas.width, canvas.height);
    renderer.setClearColor('#0b0e14'); renderer.clear();
    M.setPlanetShine(null, null, 0); M.setEarthLight(null, 0);
    for (const c of cells.slice(0, 1)) { view(c.az, c.el, c.target, c.s); renderer.render(scene, cam); } // unseen: the looks settle
    renderer.setViewport(0, 0, canvas.width, canvas.height); renderer.setScissor(0, 0, canvas.width, canvas.height); renderer.clear();
    for (const c of cells) {
      view(c.az, c.el, c.target, c.s);
      renderer.setViewport(c.x, 0, C, C);
      renderer.setScissor(c.x, 0, C, C);
      renderer.render(scene, cam);
    }
    scene.remove(obj);
    img.src = canvas.toDataURL('image/png');
    await new Promise((r) => { img.onload = r; setTimeout(r, 3000); });
    let tris = 0;
    obj.traverse((n) => { if (n.isMesh && n.geometry) { const g = n.geometry; tris += (g.index ? g.index.count : g.attributes.position.count) / 3; } });
    label.textContent = `${id}.glb  ${Math.round(tris)} triangles  (azimuth 35, 125, 215, 305; a close-up from below)`;
    out.sheets.push({ id, tris: Math.round(tris), size: [size.x, size.y, size.z].map((v) => +v.toFixed(3)) });
    await shot(`sheet-${id}`, label.textContent, 800);
  }
  img.remove(); label.remove(); renderer.dispose();
} catch (e) { out.problems.push('sheets: ' + (e && e.stack || e)); }
return finish(out);
