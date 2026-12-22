// sats-l17: the contact sheets of models/layers-17 (2026-12-22), a copy of sat-sheets with its subject filled in: the Block 1 and Block 2
// BlueBirds, ALOS, Koronas-Foton, DUPLEX and KNACKSAT-2, each drawn by the app's own loader from four sides and one close-up from below.
//   gh workflow run look.yml -f probe=sats-l17 -f ref=<branch> -f width=2200 -f height=600
// A `subject` (files without `.glb`, joined by _) draws those instead. No catalogue is read: the files are drawn as files.
look.probe = 'sats-l17';
const out = { sheets: [], problems: [] };
const urlOf = (path) => new URL(path, document.baseURI).href;
const files = (new URLSearchParams(location.search).get('lookSubject') || 'bluebird-block1_bluebird-block2_alos_koronas-foton_duplex_knacksat-2').split('_').map((s) => s.trim()).filter(Boolean);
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
