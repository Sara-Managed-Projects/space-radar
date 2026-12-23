// pads-l21: THE LAUNCH PADS OF BATCH LAYERS-21 (Launch Library's twenty other pads: sixteen files built in tools/pad-builder/ and two forms;
// a copy of pads-l12.js): a contact sheet per file, drawn by the app's own loader and look into a canvas laid over the page, four sides
// (azimuth 30, 120, 210, 300) and two close-ups.
//   gh workflow run look.yml --ref <branch> -f probe=pads-l21 -f ref=<branch> -f width=1600 -f height=1000 [-f subject=lc-36_kii]
look.probe = 'pads-l21';
const out = { sheets: [], problems: [] };
const urlOf = (path) => new URL(path, document.baseURI).href;
// `-f subject=venera-9_luna-16` (any model files' names joined by an underscore): those files instead .
const PICK = (new URLSearchParams(location.search).get('lookSubject') || '').split('_').filter((s) => /^[a-z0-9-]+$/.test(s));
const MODELS = PICK.length ? PICK : ['lc-39a-starship', 'slc-2w', 'lc-36', 'ela-1', 'mahia-lc-1b', 'xichang-lc-3', 'jiuquan-la-94', 'jiuquan-lm-12', 'haiyang-ship',
  'wenchang-clc-2', 'tanegashima-lp-2', 'uchinoura-mu', 'kii', 'sdsc-flp', 'sdsc-slp', 'bowen-eris', 'cape-pad-form', 'wallops-pad-form'];
const COLOUR = {};
{
  try {
    const THREE = await import(urlOf('./vendor/three.module.min.js'));
    const RM = await import(urlOf('./js/scene/realmodels.js'));
    const M = await import(urlOf('./js/scene/models.js'));
    const W = 420, H = 420, CW = 380, CH = 380;            // four tall cells, then two square close-ups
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
    for (const id of MODELS) {
      const loaded = await RM.loadRealModel({ file: id + '.glb', colour: COLOUR[id] || 'site', klass: ['site'] });
      if (!loaded) { out.problems.push(`${id}: did not load`); continue; }
      const obj = loaded.clone(true);
      scene.add(obj);
      const box = new THREE.Box3().setFromObject(obj);
      const size = box.getSize(new THREE.Vector3()), mid = box.getCenter(new THREE.Vector3());
      const big = Math.max(size.x, size.y, size.z);
      const cam = new THREE.PerspectiveCamera(12, W / H, Math.max(0.001, big / 2000), Math.max(1000, big * 40));
      const view = (az, el, target, span, aspect) => {
        cam.aspect = aspect; cam.fov = 12; cam.updateProjectionMatrix();
        const d = (span / 2) / Math.tan((cam.fov * Math.PI) / 360) * 1.08;
        const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180;
        cam.position.set(target.x + d * Math.cos(e) * Math.sin(a), target.y + d * Math.sin(e), target.z + d * Math.cos(e) * Math.cos(a));
        cam.lookAt(target);
      };
      const cells = [];
      [30, 120, 210, 300].forEach((az, i) => cells.push({ x: (i % 2) * W, y: (1 - Math.floor(i / 2)) * H, w: W, h: H, az, el: [15, 15, -20, 40][i], target: mid, span: Math.max(size.y, size.x * H / W * 1.25, size.z * H / W * 1.25) }));
      const top = mid.clone(), base = mid.clone();
      cells.push({ x: 2 * W, y: 2 * H - CH, w: CW, h: CH, az: 40, el: 12, target: top, span: [size.x, size.y, size.z].sort((a, b) => a - b)[1] * 0.9 });
      cells.push({ x: 2 * W, y: 2 * H - 2 * CH - 30, w: CW, h: CH, az: 220, el: -18, target: base, span: [size.x, size.y, size.z].sort((a, b) => a - b)[1] * 0.9 });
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
      label.textContent = `${id}.glb  ${Math.round(tris)} triangles  (azimuth 30, 120, 210, 300 at elevation 15, 15, -20, 40; two close-ups of the body)`;
      out.sheets.push({ id, tris: Math.round(tris), size: [size.x, size.y, size.z].map((v) => +v.toFixed(3)) });
      await shot(`sheet-${id}`, label.textContent, 800);
    }
    img.remove(); label.remove(); renderer.dispose();
  } catch (e) { out.problems.push('sheets: ' + (e && e.stack || e)); }
}

return finish(out);
