// model-sheets: A CONTACT SHEET PER SATELLITE MODEL FILE, drawn by the app's own loader (scene/realmodels.js loadRealModel) in the physically based look the app uses at
// tier 1 and up (scene/pbr.js), with the same two lights as tools/shape-sheet.html, into a canvas laid over the page. One picture a file: four views from around and above
// (azimuth/elevation 35/18, 100/6, 215/14, 20/64) and a close-up of the body (40/20). For the pictures a models pull request owes (smallsat-1, 2026-12-21).
//   gh workflow run look.yml -f probe=model-sheets -f ref=<branch> -f subject=cubesat-8u_cubesat-16u-wings -f width=1700 -f height=900
// `subject`: file names without `.glb`, joined by an underscore, or `set-<name>` for a list in SETS below.
look.probe = 'model-sheets';
const out = { sheets: [], problems: [] };
const urlOf = (path) => new URL(path, document.baseURI).href;
// A subject is at most 80 characters (look.yml), so a batch's files can be named here once and asked for as `set-<name>`.
const SETS = {
  smallsat1: ['cubesat-0.5u', 'cubesat-1.5u', 'cubesat-4u', 'cubesat-8u', 'cubesat-8u-wings', 'cubesat-16u', 'cubesat-16u-wings'],
  smallsat5: ['head-wn100', 'sda-t0-york', 'saudisat-5', 'gnomes-v2', 'smallsat-box-s', 'smallsat-box-m', 'smallsat-box-l', 'smallsat-box2pan-s', 'smallsat-box2pan-m', 'smallsat-box2pan-l', 'smallsat-box4pan-s', 'smallsat-box4pan-m', 'smallsat-cyl-m', 'nrl-calsphere', 'nrl-calsphere-white'],
  smallsat12: ['espace-calistus', 'nsl-thinsat'],
  smallsat14: ['radix', 'etrss-1', 'prsc-eo1'],
  smallsat15: ['ada-computing', 'tianyan-01', 'tianyan-02', 'tianyan-23', 'tianqin-1', 'by70-4', 'bufeng-1', 'wt-1b', 'shuntian', 'weilai-1r', 'xingshidai-20', 'jamx01'],
  smallsat16: ['poppy-block3', 'sinah-1', 'ssot', 'eos-sat-1', 'umka-1', 'inversion-ray', 'xona-pts', 'canx-2', 'nee-pegaso', 'range-cubesat', 'elo-alpha', 'snap-3', 'monolith', 'cz11-stage4-cas2t', 'apogeo-pico', 'hunity', 'oresat0-5', 'k-hero', 'sedna', 'r5-s10', 'buccaneer-mm', 'origamisat-2', 'lusiada', 'daejeonsat-1'],
  smallsat3: ['aprizesat', 'sda-t0-lockheed', 'neonsat', 'saudicomsat', 'saudisat-1c', 'head-1', 'gnomes'],
  cubedress: ['cubesat-12u-1pan', 'cubesat-12u-4pan', 'cubesat-12u-sail', 'cubesat-16u-4pan', 'cubesat-1u-sail', 'cubesat-2u-boom', 'cubesat-3u-1pan', 'cubesat-3u-4pan', 'cubesat-3u-boom', 'cubesat-4u-boom', 'cubesat-6u-1pan', 'cubesat-6u-3pan', 'cubesat-6u-4pan', 'cubesat-8u-1pan', 'cubesat-8u-4pan'],
  pocketqubes: ['cubesat-1p', 'cubesat-1p-ant', 'cubesat-1.5p', 'cubesat-3p-wings'],
  smallsat6: ['punch-wfi', 'punch-nfi', 'xona-pulsar', 'orbital-sidekick-ghost', 'ionosfera-m', 'bae-azalea', 'alsat-2', 'alsat-1b', 'canx-gnb', 'lincoln-calibration-sphere', 'popacs', 'larets'],
  smallsat8: ['skykraft', 'lynk-tower', 'tu-berlin-s-net', 'norsat-1', 'norsat-2', 'norsat-3', 'norsat-4', 'saudisat-2', 'saudisat-3', 'saudisat-4', 'egyptsat-a', 'misrsat-2'],
  smallsat10: ['kleo-connect', 'nsl-thinsat-half', 'satvu-hotsat', 'sstl-carbsar', 'cassiope', 'neossat', 'exactview-1', 'nextsat-1', 'nextsat-2', 'rasat', 'hisaki', 'jas-2', 'ten-koh', 'rising-2', 'uosat-2', 'pcsat', 'inta-nanosat', 'technosat'],
  smallsat11: ['amsat-microsat'],
  smallsat13: ['prefire', 'minxss-2', 'stars-kukai', 'stars-x', 'skysat-ab', 'afr-1', 'meridian-fcl', 'altair-1'],
  smallsat2: ['iride-hawk', 'iride-eaglet', 'yam-arrow', 'yam-leostella', 'kepler-aether', 'kepler-aether-2'],
  cubesats: ['cubesat-0.5u', 'cubesat-1u', 'cubesat-1.5u', 'cubesat-2u', 'cubesat-3u', 'cubesat-3u-wings', 'cubesat-4u', 'cubesat-6u', 'cubesat-6u-wings', 'cubesat-8u', 'cubesat-8u-wings', 'cubesat-12u', 'cubesat-12u-wings', 'cubesat-16u', 'cubesat-16u-wings'],
};
const asked = (new URLSearchParams(location.search).get('lookSubject') || '').split('_').map((s) => s.trim()).filter(Boolean);
const FILES = asked.flatMap((s) => (s.startsWith('set-') ? SETS[s.slice(4)] || [] : [s]));
if (!FILES.length) out.problems.push('no files: pass -f subject=<file>_<file> (names without .glb)');
try {
  const THREE = await import(urlOf('./vendor/three.module.min.js'));
  const RM = await import(urlOf('./js/scene/realmodels.js'));
  const M = await import(urlOf('./js/scene/models.js'));
  const P = await import(urlOf('./js/scene/pbr.js'));
  if (P.setModelLook) P.setModelLook('pbr');
  const W = 400, H = 400, CW = 600;            // four square views in a 2 x 2 block, then one tall close-up
  const canvas = document.createElement('canvas');
  canvas.width = 2 * W + CW; canvas.height = 2 * H;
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
  Object.assign(img.style, { position: 'fixed', left: '0', top: '0', zIndex: 99999, background: '#0b0e14', width: '100vw', height: '100vh', objectFit: 'contain' });  // the whole window, whatever its size: the app's rails never show round the sheet
  const label = document.createElement('div');
  Object.assign(label.style, { position: 'fixed', left: '8px', bottom: '8px', zIndex: 100000, color: '#cfd6e0', font: '14px system-ui, sans-serif' });
  document.body.append(img, label);
  for (const id of FILES) {
    const loaded = await RM.loadRealModel({ file: id + '.glb', colour: 'satellite', klass: ['satellite'], axes: 'app' });
    if (!loaded) { out.problems.push(`${id}: did not load`); continue; }
    const obj = loaded.clone(true);
    scene.add(obj);
    const box = new THREE.Box3().setFromObject(obj);
    const size = box.getSize(new THREE.Vector3()), mid = box.getCenter(new THREE.Vector3());
    const span = Math.max(size.x, size.y, size.z);
    const cam = new THREE.PerspectiveCamera(12, 1, 0.0001, 1000);
    const view = (az, el, target, s, aspect) => {
      cam.aspect = aspect; cam.updateProjectionMatrix();
      const d = (s / 2) / Math.tan((cam.fov * Math.PI) / 360) * 1.15;
      // near and far hug the model: this renderer has a plain depth buffer, and a near plane of 0.0001 m with the camera metres away left only ~15 mm of
      // depth resolution, so parts a centimetre proud broke up and far faces showed through near ones on every sheet (smallsat, 22 Dec)
      cam.near = d * 0.1; cam.far = d * 10; cam.updateProjectionMatrix();
      const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180;
      cam.position.set(target.x + d * Math.cos(e) * Math.sin(a), target.y + d * Math.sin(e), target.z + d * Math.cos(e) * Math.cos(a));
      cam.lookAt(target);
    };
    const cells = [[35, 18], [100, 6], [215, 14], [20, 64]].map(([az, el], i) => ({ x: (i % 2) * W, y: (1 - Math.floor(i / 2)) * H, w: W, h: H, az, el, target: mid, span }));
    const body = Math.min(size.x, size.y, size.z) > 0 ? Math.max(Math.min(size.x, size.z), size.y) : span;
    cells.push({ x: 2 * W, y: 0, w: CW, h: 2 * H, az: 40, el: 20, target: mid, span: Math.min(span, body * 1.6) });
    renderer.setViewport(0, 0, canvas.width, canvas.height); renderer.setScissor(0, 0, canvas.width, canvas.height);
    renderer.setClearColor('#0b0e14'); renderer.clear();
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
    label.textContent = `${id}.glb  ${Math.round(tris)} triangles, ${[size.x, size.y, size.z].map((v) => v.toFixed(3)).join(' x ')} m  (35/18, 100/6, 215/14, 20/64; close 40/20)`;
    out.sheets.push({ id, tris: Math.round(tris), size: [size.x, size.y, size.z].map((v) => +v.toFixed(3)) });
    await shot(`sheet-${id}`, label.textContent, 800);
  }
  img.remove(); label.remove(); renderer.dispose();
} catch (e) { out.problems.push('sheets: ' + (e && e.stack || e)); }
if (out.problems.length) out.fail = out.problems.join('; ');
return finish(out);
