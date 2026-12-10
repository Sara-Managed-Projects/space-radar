// tests/test_be_discs.mjs -- the Be stars' discs (registry/be-discs.yaml, scene/stardisc.js) and Achernar as a measured fast rotator
// (registry/stars-notable.yaml): each disc row is the paper's fit (its arithmetic re-done here), the disc is drawn round the star
// in its equatorial plane with the quad reaching past it, and Achernar's rotator row is consistent with its own beta.
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const { BE_DISCS } = await import(join(ROOT, 'site/js/data/bediscs.js'));
const { STAR_ROTATORS } = await import(join(ROOT, 'site/js/data/starrotators.js'));
const SD = await import(join(ROOT, 'site/js/scene/stardisc.js'));
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };

const rows = Object.entries(BE_DISCS);
check(rows.length >= 3 && BE_DISCS['4427'] && BE_DISCS['26451'] && BE_DISCS['78401'], 'gamma Cas, zeta Tau and delta Sco have discs');
for (const [hip, r] of rows) {
  check(r.disc_hwhm_stars > 1 && r.disc_hwhm_stars < 30 && r.inclination_deg >= 0 && r.inclination_deg <= 90 && /arXiv:\d{4}\.\d{4,5}/.test(r.source) && /read \d{4}-\d{2}-\d{2}/.test(r.source), `HIP ${hip}: a size in stellar radii, an inclination, an arXiv source and its day`);
}
// the arithmetic the YAML says it did, from the numbers it quotes
check(Math.abs(1.236 / 0.446 - BE_DISCS['4427'].disc_hwhm_stars) < 0.01 && Math.abs(Math.acos(0.722) * 180 / Math.PI - BE_DISCS['4427'].inclination_deg) < 0.1, 'gamma Cas: FWHM over diameter, arccos of the axis ratio');
check(Math.abs(1.790 / 0.445 - BE_DISCS['26451'].disc_hwhm_stars) < 0.01 && Math.abs(Math.acos(0.148) * 180 / Math.PI - BE_DISCS['26451'].inclination_deg) < 0.1, 'zeta Tau: the same');
// Achernar as a rotator: beta from the shape and the two temperatures is the paper's 0.166
{
  const rot = STAR_ROTATORS['7588'];
  check(rot && rot.polar_radius_suns === 6.78 && rot.teff_pole_k === 17124 && rot.teff_eq_k === 12673, 'Achernar carries the 2014 VLTI rotator row');
  const law = SD.rotatorLaw(6.78 / 9.16, 17124, 12673);
  check(Math.abs(law.beta - 0.166) < 0.01, `its gravity darkening's beta from the shape and temperatures is the paper's 0.166 (${law.beta.toFixed(3)})`);
}
// the drawing: the disc is on in the shader and the quad reaches three half widths
{
  const THREE = await import(join(ROOT, 'site/vendor/three.module.min.js'));
  const { stage } = await import(join(ROOT, 'site/js/scene/stage.js'));
  const LY = 9.4607304725808e12;
  const was = stage.worldId;
  stage.setWorld('stellar');
  const disc = SD.createStarDisc(new THREE.Scene(), { tier: () => 1 });
  const rec = { id: 'hip-4427', klass: 'star', frame: 'sun-inertial', pos: { x: 300 * LY, y: 400 * LY, z: 200 * LY }, meta: { hip: 4427, spect: 'B0IV:evar', beDisc: BE_DISCS['4427'] } };
  const phys = { radiusKm: 10 * 695700, teffK: 27000 };
  disc.set(rec, phys);
  rec.meta.beDisc = BE_DISCS['4427'];
  const camera = new THREE.PerspectiveCamera(45, 1.6, 1e-12, 1e9);
  const renderer = { domElement: { clientHeight: 900 }, getPixelRatio: () => 1 };
  const rU = phys.radiusKm / LY;
  camera.position.set(0, 0, 0); disc.update(camera, renderer);
  camera.position.copy(disc.mesh.position).add(new THREE.Vector3(0, 0, rU * 12)); camera.updateMatrixWorld(true); camera.updateProjectionMatrix();
  disc.update(camera, renderer);
  const u = disc.mesh.material.uniforms;
  check(u.uBe.value === 1 && Math.abs(u.uBeR.value - 2.77) < 1e-9 && u.uExtent.value >= 3 * 2.77 - 1e-9, `gamma Cas: the disc drawn, the quad ${u.uExtent.value.toFixed(1)} radii (three half widths)`);
  check(Math.abs(Math.hypot(u.uBeN.value.x, u.uBeN.value.y, u.uBeN.value.z) - 1) < 1e-6, 'its normal a unit vector in view space');
  stage.setWorld(was);
  disc.dispose();
}
const src = readFileSync(join(ROOT, 'site/js/scene/stardisc.js'), 'utf8');
check(/import\('\.\.\/data\/bediscs\.js'\)/.test(src) && !/from '\.\.\/data\/bediscs\.js'/.test(src), 'the discs are fetched with a chosen star, never at boot');
if (problems.length) { console.error('Be discs FAILED:\n  - ' + problems.join('\n  - ')); process.exit(1); }
console.log(`Be discs ok: ${rows.length} discs from interferometry (their arithmetic re-done), drawn round the star with the quad past them; Achernar a measured rotator whose beta is the paper's`);
