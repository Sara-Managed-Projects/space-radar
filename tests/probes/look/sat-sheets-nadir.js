// sat-sheets-nadir: A WHOLE-MODEL SHEET FOR A SATELLITE FILE, framed on its own (the mega-constellations, internal #75, #886, #58, #173).
// The in-app pictures of the `model` probe frame a craft against the Earth, and a long array leaves its body at the picture's edge
// and its Earth face in shade. This draws each named file by the app's own loader (scene/realmodels.js loadRealModel) into a canvas
// laid over the page, alone on dark, in the app's axes turned so the Earth face is DOWN: four sides of the whole model (azimuth 30,
// 120, 210, 300, a little above), the Earth face straight on from below, and a close-up of the body. One picture a file.
//   gh workflow run look.yml --ref <branch> -f probe=sat-sheets-nadir -f ref=<branch> -f subject=kuiper.qianfan -f width=1700 -f height=1150
// `subject`: file ids (site/models/<id>.glb) joined by a dot. The close-up looks at the file's own origin (a builder's body centre),
// as many metres across as an id written id_3.5 says (look.yml allows letters, digits, dot, dash and underscore) (default: a third of the model's largest side).
look.probe = 'sat-sheets-nadir';
const out = { sheets: [], problems: [] };
const urlOf = (path) => new URL(path, document.baseURI).href;
const want = (new URLSearchParams(location.search).get('lookSubject') || 'kuiper').trim();
const IDS = want.split(/\.(?=[a-z])/i).filter(Boolean); // a dot before a letter: kuiper_3.2.qianfan
try {
  const THREE = await import(urlOf('./vendor/three.module.min.js'));
  const RM = await import(urlOf('./js/scene/realmodels.js'));
  const M = await import(urlOf('./js/scene/models.js'));
  const C = 560;                                     // six square cells, three by two
  const canvas = document.createElement('canvas');
  canvas.width = C * 3; canvas.height = C * 2;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  renderer.setSize(canvas.width, canvas.height, false);
  renderer.setScissorTest(true);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#0b0e14');
  const sun = new THREE.DirectionalLight(0xfff4e6, 3.0);
  scene.add(sun, new THREE.AmbientLight(0x2a3550, 0.5));
  const lightFrom = (x, y, z) => { const d = new THREE.Vector3(x, y, z).normalize(); M.setSunDirection(d.clone()); sun.position.copy(d).multiplyScalar(100); };
  const img = document.createElement('img');
  Object.assign(img.style, { position: 'fixed', left: '0', top: '0', zIndex: 99999, background: '#0b0e14', maxWidth: '100vw', maxHeight: '100vh' });
  const label = document.createElement('div');
  Object.assign(label.style, { position: 'fixed', left: '8px', bottom: '8px', zIndex: 100000, color: '#cfd6e0', font: '14px system-ui, sans-serif' });
  document.body.append(img, label);
  M.setPlanetShine(null, null, 0); M.setEarthLight(null, 0);
  for (const item of IDS) {
    const [id, bodyM] = item.split('_');
    const loaded = await RM.loadRealModel({ file: id + '.glb', colour: 'satellite', klass: ['satellite'] });
    if (!loaded) { out.problems.push(`${id}: did not load`); continue; }
    const obj = loaded.clone(true);
    const holder = new THREE.Group();
    holder.add(obj);
    holder.rotation.x = Math.PI / 2;                   // the app's +Z (the Earth face) to -Y: the Earth is down
    scene.add(holder);
    holder.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(holder);
    const sphere = box.getBoundingSphere(new THREE.Sphere());
    const size = box.getSize(new THREE.Vector3());
    const cam = new THREE.PerspectiveCamera(20, 1, 0.001, 1000);
    const view = (az, el, target, radius) => {
      const d = radius / Math.sin((cam.fov * Math.PI) / 360) * 1.02;
      const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180;
      cam.position.set(target.x + d * Math.cos(e) * Math.sin(a), target.y + d * Math.sin(e), target.z + d * Math.cos(e) * Math.cos(a));
      cam.up.set(0, Math.abs(el) > 80 ? 0 : 1, Math.abs(el) > 80 ? -1 : 0);
      cam.near = d / 100; cam.far = d * 10; cam.updateProjectionMatrix();
      cam.lookAt(target);
    };
    // The loader centres and scales the file inside two groups (realmodels.js normalise): its own origin and metres are those of
    // the glTF scene inside them.
    let fileScene = obj;
    while (fileScene.children.length === 1 && fileScene.children[0].isGroup && !fileScene.isScene && fileScene.type !== 'Scene' && !(fileScene.userData && fileScene.userData.gltf)) fileScene = fileScene.children[0];
    const origin = fileScene.getWorldPosition(new THREE.Vector3());
    const metre = fileScene.getWorldScale(new THREE.Vector3()).x;
    const bodyR = Number(bodyM) > 0 ? (Number(bodyM) * metre) / 2 : Math.max(size.x, size.y, size.z) / 6;
    const cells = [
      { az: 30, el: 15, t: sphere.center, r: sphere.radius, sun: [0.5, 0.7, 0.6], what: 'azimuth 30' },
      { az: 120, el: 15, t: sphere.center, r: sphere.radius, sun: [0.7, 0.6, -0.4], what: 'azimuth 120' },
      { az: 210, el: 15, t: sphere.center, r: sphere.radius, sun: [-0.5, 0.7, -0.6], what: 'azimuth 210' },
      { az: 300, el: 15, t: sphere.center, r: sphere.radius, sun: [-0.7, 0.6, 0.4], what: 'azimuth 300' },
      { az: 0, el: -89.5, t: sphere.center, r: sphere.radius, sun: [0.3, -1, 0.4], what: 'the Earth face, straight on from below' },
      { az: 40, el: -25, t: origin, r: bodyR, sun: [0.5, 0.2, 0.8], what: 'the body close up, from below and aside' },
    ];
    renderer.setViewport(0, 0, canvas.width, canvas.height); renderer.setScissor(0, 0, canvas.width, canvas.height);
    renderer.setClearColor('#0b0e14'); renderer.clear();
    cells.forEach((c, i) => {
      // The app's loop sets the shared model uniforms again between files (the world's shadow, its light): off before each cell,
      // or the second file of a sheet run draws dark with a shadow edge across its wing.
      M.setPlanetShine(null, null, 0); M.setEarthLight(null, 0);
      lightFrom(...c.sun);
      view(c.az, c.el, c.t, c.r);
      const x = (i % 3) * C, y = (1 - Math.floor(i / 3)) * C;   // GL's y runs up: the first row on top
      renderer.setViewport(x, y, C, C);
      renderer.setScissor(x, y, C, C);
      renderer.render(scene, cam);
    });
    scene.remove(holder);
    img.src = canvas.toDataURL('image/png');
    await new Promise((r) => { img.onload = r; setTimeout(r, 3000); });
    let tris = 0;
    obj.traverse((n) => { if (n.isMesh && n.geometry) { const g = n.geometry; tris += (g.index ? g.index.count : g.attributes.position.count) / 3; } });
    label.textContent = `${id}.glb  ${Math.round(tris)} triangles; top row azimuth 30, 120, 210; bottom row azimuth 300, the Earth face from below, the body close up`;
    out.sheets.push({ id, tris: Math.round(tris), size: [size.x, size.y, size.z].map((v) => +v.toFixed(3)) });
    await shot(`sheet-${id}`, label.textContent, 800);
  }
  img.remove(); label.remove(); renderer.dispose();
} catch (e) { out.problems.push('sheets: ' + (e && e.stack || e)); }
if (out.problems.length) out.fail = out.problems.join('; ');
return finish(out);
