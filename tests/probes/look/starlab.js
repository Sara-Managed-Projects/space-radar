// starlab: the close-up star of several kinds side by side, drawn by the app's own modules (scene/stardisc.js and
// scene/starsurface.js) on a canvas laid over the page: the same as tools/starlab.html, on a runner. Two sheets: the tier the
// device would get (2 on a runner held by ?look=1) at four radii, and tier 0 (a phone after the latch). `-f subject=` takes
// the lab's query, e.g. `tier=1&radii=2.6&only=sun,betelgeuse` (underscores for ampersands).
look.probe = 'starlab';
const out = { sheets: [] };
const lab = async (LAB_QUERY) => {

const THREE = await import('/vendor/three.module.min.js');
const { stage } = await import('/js/scene/stage.js');
const { createStarDisc } = await import('/js/scene/stardisc.js');
const { STAR_ROTATORS } = await import('/js/data/starrotators.js');

const q = new URLSearchParams(LAB_QUERY);
const TIER = Number(q.get('tier') ?? 2);
const T = Number(q.get('t') ?? 40);
const RADII = Number(q.get('radii') ?? 4);
const TILE = Number(q.get('tile') ?? 420);
const ONLY = q.get('only') ? q.get('only').split(',') : null;
const SUN_R = 695700;
const LY = 9.4607304725808e12;

// [key, label, radius in Suns, Teff, spectral class, HIP for a rotator's measured shape]
const STARS = [
  ['sun', 'Sun-like (G2V, 5 772 K)', 1.0, 5772, 'G2V', 0],
  ['proxima', 'Proxima Cen (M5.5Ve, 3 054 K, 0.14 R)', 0.141, 3054, 'M5Ve', 0],
  ['epseri', 'eps Eri (K2V, 5 084 K, 0.74 R)', 0.735, 5084, 'K2V', 0],
  ['betelgeuse', 'Betelgeuse (M1-2Ia-Iab, 3 600 K, 764 R)', 764, 3600, 'M2Ib', 0],
  ['arcturus', 'Arcturus (K1.5III, 4 286 K, 25 R)', 25.4, 4286, 'K1.5III', 0],
  ['rigel', 'Rigel (B8Ia, 12 100 K, 79 R)', 78.9, 12100, 'B8Ia', 0],
  ['sirius', 'Sirius A (A1V, 9 845 K, 1.71 R)', 1.713, 9845, 'A1V', 0],
  ['vega', 'Vega (A0V, measured spin)', 2.726, 9600, 'A0V', 91262],
  ['altair', 'Altair (A7V, measured spin)', 2.008, 7700, 'A7V', 97649],
  ['siriusb', 'Sirius B (DA2, 25 000 K, 0.0084 R)', 0.0084, 25000, 'DA2', 0],
  ['vanmaanen', "Van Maanen's Star (DZ, 6 220 K, 0.011 R)", 0.011, 6220, 'DZ8', 0],
  ['procyon', 'Procyon A (F5IV-V, 6 530 K, 2.05 R)', 2.048, 6530, 'F5IV-V', 0],
].filter((s) => !ONLY || ONLY.includes(s[0]));

const cols = Math.min(4, STARS.length);
const rows = Math.ceil(STARS.length / cols);
const sheet = document.createElement('canvas'); sheet.style.cssText = 'position:fixed;left:0;top:0;z-index:99999;width:' + Math.min(innerWidth, 4 * TILE) + 'px;background:#000'; document.body.appendChild(sheet);
sheet.width = cols * TILE; sheet.height = rows * TILE;
const g2 = sheet.getContext('2d');
const glc = document.createElement('canvas');
const renderer = new THREE.WebGLRenderer({ canvas: glc, antialias: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.setSize(TILE, TILE, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;
Object.defineProperty(glc, 'clientHeight', { get: () => TILE });
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, 1, 1e-12, 1e9);
stage.setWorld('stellar');
const disc = createStarDisc(scene, { tier: () => TIER });
const realNow = performance.now.bind(performance);
performance.now = () => T * 1000; // the surface's clock, held

const out = [];
STARS.forEach(([key, label, rSuns, teff, spect, hip], i) => {
  const rot = hip ? STAR_ROTATORS[hip] : null;
  const rec = { id: 'lab-' + key, klass: 'star', frame: 'sun-inertial', pos: { x: -1.6 * LY, y: 8.1 * LY, z: -2.5 * LY }, meta: { spect, rotator: rot || null, hip } };
  if (rot) rec.pos = { x: 3 * LY, y: -4 * LY, z: 5 * LY };
  disc.set(rec, { radiusKm: rSuns * SUN_R, teffK: teff, how: 'lab' });
  rec.meta.rotator = rot || null; // set() may have asked for it; the lab has it already
  disc.set(rec, { radiusKm: rSuns * SUN_R, teffK: teff, how: 'lab' });
  if (rot) rec.meta.rotator = rot;
  const rU = (rSuns * SUN_R) / LY;
  camera.position.set(0, 0, 0);
  disc.update(camera, renderer); // places it
  const p = disc.mesh.position;
  camera.position.set(p.x, p.y + rU * RADII * 0.2, p.z + rU * RADII);
  camera.lookAt(p);
  camera.updateMatrixWorld(true); camera.updateProjectionMatrix();
  disc.update(camera, renderer);
  renderer.setClearColor(0x000000, 1);
  renderer.render(scene, camera);
  const x = (i % cols) * TILE, y = Math.floor(i / cols) * TILE;
  g2.drawImage(glc, x, y);
  g2.fillStyle = '#bbb'; g2.font = '13px system-ui, sans-serif';
  g2.fillText(label, x + 8, y + TILE - 10);
  out.push({ key, ...disc.state() });
});
performance.now = realNow;
return { sheet, out, renderer, disc };

};
const base = (sr.lookSubject || new URLSearchParams(location.search).get('lookSubject') || '').replace(/_/g, '&');
for (const [name, extra] of [['starlab-t2', 'tier=2&t=40'], ['starlab-t2-later', 'tier=2&t=47'], ['starlab-t0', 'tier=0&t=40'], ['starlab-near', 'tier=2&t=40&radii=2.6&only=sun,proxima,betelgeuse,arcturus']]) {
  try {
    const q = new URLSearchParams(extra + (base ? '&' + base : ''));
    q.set('tile', String(Math.floor(Math.min(innerWidth / 4, innerHeight / 3))));
    const r = await lab(q.toString());
    await shot(name, 'the star lab: ' + q.toString(), 800);
    out.sheets.push({ name, query: q.toString(), stars: r.out.map((s) => ({ key: s.key, look: s.look, cells: s.cells && +s.cells.toFixed(1), px: Math.round(s.radiusPx) })) });
    r.sheet.remove(); r.disc.dispose(); r.renderer.dispose();
  } catch (e) { look.errors.push('starlab ' + name + ': ' + String((e && e.stack) || e).slice(0, 500)); }
}
return finish(out);
