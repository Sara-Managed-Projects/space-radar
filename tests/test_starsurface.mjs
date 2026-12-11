// tests/test_starsurface.mjs -- a close star's surface by its kind (scene/starsurface.js, the stars-next package).
// Holds the physics that decides WHICH features a star has and their order of size: convection only under ~7 000 K, cells
// sized by the pressure scale height (tiny on a red dwarf, a few giant ones on a red supergiant), spots and an outer
// atmosphere on cool dwarfs only, an envelope on red supergiants, the drawn scale never under a few pixels, and the shader
// wired into scene/stardisc.js with a tier-0 path and stillness under reduced motion.
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const S = await import(join(ROOT, 'site/js/scene/starsurface.js'));
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };

// luminosity classes from HYG's spectral strings
for (const [s, want] of [['G2V', 'V'], ['M5Ve', 'V'], ['M2Ib', 'I'], ['B8Ia', 'I'], ['M1-2Ia-Iab', 'I'], ['K1.5III', 'III'], ['K0II', 'II'],
  ['F5IV-V', 'IV'], ['A0m...', ''], ['DA2', 'D'], ['DG', 'D'], ['DZ8', 'D'], ['', ''], ['sdM4', ''], ['A1Vm', 'V'], ['K3IIIvar', 'III']]) {
  check(S.luminosityClass(s) === want, `luminosityClass(${JSON.stringify(s)}) = ${JSON.stringify(S.luminosityClass(s))}, want ${JSON.stringify(want)}`);
}

const sun = S.starLook({ teffK: 5772, radiusSuns: 1, spect: 'G2V', id: 'sun' });
const proxima = S.starLook({ teffK: 3054, radiusSuns: 0.141, spect: 'M5Ve', id: 'hip-70890' });
const betel = S.starLook({ teffK: 3600, radiusSuns: 764, spect: 'M2Ib', id: 'hip-27989' });
const arct = S.starLook({ teffK: 4286, radiusSuns: 25.4, spect: 'K1.5III', id: 'hip-69673' });
const rigel = S.starLook({ teffK: 12100, radiusSuns: 78.9, spect: 'B8Ia', id: 'hip-24436' });
const sirius = S.starLook({ teffK: 9845, radiusSuns: 1.713, spect: 'A1V', id: 'hip-32349' });
const wd = S.starLook({ teffK: 25000, radiusSuns: 0.0084, spect: 'DA2', id: 'sirius-b' });
const noClass = S.starLook({ teffK: 3500, radiusSuns: 600, spect: '', id: 'x' });

check(sun.kind === 'dwarf' && proxima.kind === 'dwarf' && betel.kind === 'supergiant' && arct.kind === 'giant' && rigel.kind === 'hot' && sirius.kind === 'hot' && wd.kind === 'white-dwarf',
  `kinds: sun ${sun.kind}, proxima ${proxima.kind}, betelgeuse ${betel.kind}, arcturus ${arct.kind}, rigel ${rigel.kind}, sirius ${sirius.kind}, sirius b ${wd.kind}`);
check(S.starLook({ teffK: 4900, radiusSuns: 3.43, spect: 'K IV', id: 'algol-b' }).kind === 'giant' && S.starLook({ teffK: 6530, radiusSuns: 2.05, spect: 'F5IV-V', id: 'x' }).kind === 'dwarf', 'a large subgiant (Algol B) is a giant; Procyon (IV-V, 2 Suns) a dwarf');
check(S.starLook({ teffK: 4826, radiusSuns: 7, spect: 'M5e-M9e', id: 'hip-10826', variableType: 'M' }).kind === 'giant' && S.starLook({ teffK: 4826, radiusSuns: 7, spect: 'M5e-M9e', id: 'x' }).kind === 'dwarf', 'Mira, with no class in its spectral string, is a giant by its variable type');
check(noClass.kind === 'supergiant', 'no class: a cool star hundreds of Suns wide is taken as a supergiant');

// the Sun's granules: ~700 across its radius (1 300 km of 695 700)
check(Math.abs(sun.cellsPhys - 695700 / 1300) < 30, `the Sun: ${sun.cellsPhys.toFixed(0)} granules across its radius (~535)`);
{ const km = (l, r) => r * 695700 / l.cellsPhys; check(km(proxima, 0.141) < km(sun, 1) / 4, `a red dwarf's granules are several times smaller than the Sun's (${km(proxima, 0.141).toFixed(0)} km against ${km(sun, 1).toFixed(0)})`); }
check(betel.cellsPhys < 60 && betel.giantCells > 0 && betel.giantCells < 5, `Betelgeuse: a few giant cells across the radius (${betel.giantCells}), granulation ${betel.cellsPhys.toFixed(1)} across`);
check(arct.cellsPhys < sun.cellsPhys / 5, `a red giant's cells are much larger than the Sun's (${arct.cellsPhys.toFixed(0)})`);

// convection only in cool stars
check(sun.conv > 0.02 && sun.conv < 0.04, `the Sun's cells swing the temperature by ~3 % (${sun.conv})`);
check(rigel.conv === 0 && sirius.conv === 0 && wd.conv === 0, 'hot stars and a hot white dwarf: no cells');
check(proxima.conv < sun.conv && betel.conv > sun.conv, 'a red dwarf\'s contrast is lower than the Sun\'s, a supergiant\'s higher');
check(S.starLook({ teffK: 7000, radiusSuns: 1.5, spect: 'F0V' }).conv > 0 && S.starLook({ teffK: 7000, radiusSuns: 1.5, spect: 'F0V' }).conv < sun.conv, 'at 7 000 K the cells are fading out');

// spots and the outer atmosphere
check(sun.spots > 0 && proxima.spots > sun.spots && rigel.spots === 0 && wd.spots === 0, 'spots: on cool dwarfs, more on red dwarfs, none on hot stars');
check(sun.spotLat[0] === 5 && sun.spotLat[1] === 35 && proxima.spotLat[1] === 65 && proxima.polar === 1 && sun.polar === 0, 'the Sun\'s belts; a red dwarf\'s groups at middle latitudes and its polar spot');
check(sun.chromo > 0 && sun.corona > 0 && sun.proms > 0, 'the Sun-like dwarf: rim, corona, prominences');
check(betel.corona === 0 && betel.chromo === 0 && betel.envelope === 1 && arct.corona === 0, 'cool giants: no hot corona (the dividing line); a supergiant\'s envelope');
check(rigel.chromo === 0 && rigel.proms === 0 && rigel.envelope === 0 && rigel.corona > 0 && rigel.corona < sun.corona, 'a hot supergiant: a faint streaky wind and nothing of a dwarf\'s outer atmosphere');
check(sirius.corona === 0 && sirius.chromo === 0 && wd.corona === 0 && wd.chromo === 0 && wd.envelope === 0, 'a hot dwarf and a white dwarf: light only');
check(rigel.glare > sun.glare && sun.glare > proxima.glare && rigel.glareWidth > sun.glareWidth && wd.glare > sun.glare, `the glare grows with the light: Rigel ${rigel.glare.toFixed(2)}, the Sun ${sun.glare.toFixed(2)}, Proxima ${proxima.glare.toFixed(2)}, a white dwarf ${wd.glare}`);
check(rigel.lift > sun.lift && sun.lift > proxima.lift && rigel.white > sun.white && proxima.lift >= 1, 'a hot star\'s disc is lifted more and rolled further toward white than a cool one\'s');
check(Math.abs(sun.luminositySuns - 1) < 1e-9 && rigel.luminositySuns > 1e4, 'L = R^2 T^4 in Suns');
check(S.seedOf('hip-27989') !== S.seedOf('hip-24436') && S.seedOf('a') === S.seedOf('a'), 'each star its own pattern, the same every time');

// the drawn scale: never under CELL_MIN_PX, the true size when it can be seen
{
  const near = S.cellsDrawn(sun.cellsPhys, 20000);
  check(near.level === 0 && near.cells === sun.cellsPhys, 'a disc 20 000 px in radius shows the true granules');
  const far = S.cellsDrawn(sun.cellsPhys, 300);
  check(300 / far.cells <= S.CELL_MIN_PX + 1e-9 && 300 / (far.cells / 2) >= S.CELL_MIN_PX && far.k >= 0 && far.k < 1, `a 300 px disc cross-fades cells either side of ${S.CELL_MIN_PX} px (${(300 / far.cells).toFixed(1)} and ${(600 / far.cells).toFixed(1)})`);
  check(far.fade < near.fade && near.fade === 1, 'drawn coarser than life, the cells are fainter; at the true size, full contrast');
  let prev = -1;
  for (let px = 50; px < 5000; px *= 1.07) { const c = S.cellsDrawn(sun.cellsPhys, px); const eff = c.cells * Math.pow(2, -c.k); check(eff >= prev - 1e-6, 'the drawn scale grows smoothly with the disc'); prev = eff; }
}

// wiring: the shader is in the disc, there is a tier-0 path, it is still under reduced motion, nothing at boot
{
  const disc = readFileSync(join(ROOT, 'site/js/scene/stardisc.js'), 'utf8');
  check(/STAR_SURFACE_GLSL/.test(disc) && /surfaceTemp\(/.test(disc) && /outerLight\(/.test(disc), 'scene/stardisc.js draws the surface and the outer light');
  check(/prefers-reduced-motion/.test(disc) && /still \? 100/.test(disc), 'the surface stands still under reduced motion');
  check(/tier <= 0 \? 0/.test(disc), 'tier 0: no cells (uDetail 0)');
  check(/uDetail > 0\.5 && uConv > 0\.0/.test(S.STAR_SURFACE_GLSL) && /uProms > 0\.0 && uDetail > 0\.5/.test(S.STAR_SURFACE_GLSL), 'the shader skips the cells and prominences at tier 0');
  const main = readFileSync(join(ROOT, 'site/js/main.js'), 'utf8');
  check(!/from '\.\/scene\/starsurface\.js'/.test(main), 'scene/starsurface.js is not imported by main.js: it comes with the disc');
  check(/createStarDisc\(scene, \{[^}]*tier:/.test(main), 'main.js gives the disc the device tier');
}

// the mid tier: a small disc carries a halo measured in pixels, which is gone once the disc is large
{
  const THREE = await import(join(ROOT, 'site/vendor/three.module.min.js'));
  const { createStarDisc, MID_TO_PX } = await import(join(ROOT, 'site/js/scene/stardisc.js'));
  const { stage } = await import(join(ROOT, 'site/js/scene/stage.js'));
  const LY = 9.4607304725808e12;
  const was = stage.worldId;
  stage.setWorld('stellar');
  const disc = createStarDisc(new THREE.Scene(), { tier: () => 0 });
  const rec = { id: 'hip-32349', klass: 'star', frame: 'sun-inertial', pos: { x: -1.6 * LY, y: 8.1 * LY, z: -2.5 * LY }, meta: { spect: 'A1V' } };
  const phys = { radiusKm: 1.713 * 695700, teffK: 9845 };
  disc.set(rec, phys);
  const camera = new THREE.PerspectiveCamera(45, 1.6, 1e-12, 1e9);
  const renderer = { domElement: { clientHeight: 900 }, getPixelRatio: () => 2 };
  const rU = phys.radiusKm / LY;
  const at = (radii) => { camera.position.set(0, 0, 0); disc.update(camera, renderer); camera.position.copy(disc.mesh.position).add(new THREE.Vector3(0, 0, rU * radii)); camera.updateMatrixWorld(true); camera.updateProjectionMatrix(); disc.update(camera, renderer); return { ...disc.state(), u: disc.mesh.material.uniforms }; };
  const small = at(300);
  check(small.radiusPx > 1.5 && small.radiusPx < 4 && small.u.uMid.value === 1 && small.u.uExtent.value > 8, `a disc ${small.radiusPx.toFixed(1)} px wide is the mid tier: halo whole, the quad ${small.u.uExtent.value.toFixed(1)} radii`);
  const big = at(4);
  check(big.radiusPx > MID_TO_PX && big.u.uMid.value === 0 && big.u.uExtent.value === 3, 'a large disc: no pixel halo, the quad three radii');
  check(big.look === 'hot' && big.u.uDetail.value === 0, 'Sirius is a hot star; tier 0 draws no cells');
  stage.setWorld(was);
  disc.dispose();
}

// a variable star's close-up follows the card's light curve (sky/variables.js), compressed so a Mira at minimum is dim, not black
{
  const disc = readFileSync(join(ROOT, 'site/js/scene/stardisc.js'), 'utf8');
  check(/import\('\.\.\/sky\/variables\.js'\)/.test(disc) && /varModel\.magAt\(varRow, t\)/.test(disc) && /col \*= uVar; midLight \*= uVar;/.test(disc), 'the disc reads the light curve on the clock and scales its light');
  check(/Math\.pow\(10, -0\.4 \* \(m - varRow\.max\) \/ comp\)/.test(disc) && /\(varRow\.min - varRow\.max\) \/ 2\.5/.test(disc), 'the flux ratio compressed by the swing');
  check(/uVeil > 0\.0/.test(disc) && /Number\(record\.meta\.hip\) === 27989/.test(disc), 'Betelgeuse\'s Great Dimming veil, for Betelgeuse only');
  const k = Math.pow(10, -0.4 * (10.1 - 2.0) / Math.min(3.5, (10.1 - 2.0) / 2.5));
  check(k > 0.05 && k < 0.12, `Mira at minimum (10.1 against 2.0 at maximum) keeps ${(k * 100).toFixed(0)} % of its light on screen, not 0.06 %`);
  const main = readFileSync(join(ROOT, 'site/js/main.js'), 'utf8');
  check(/createStarDisc\(scene, \{[^}]*clock: \(\) =>/.test(main), 'main.js gives the disc the map\'s clock');
}

if (problems.length) { console.error('star surface FAILED:\n  - ' + problems.join('\n  - ')); process.exit(1); }
console.log(`star surface ok: ${sun.cellsPhys.toFixed(0)} granules across the Sun's radius, ${proxima.cellsPhys.toFixed(0)} across Proxima's, ${betel.giantCells} giant cells across Betelgeuse's; cells only under 7 000 K, spots and an outer atmosphere on cool dwarfs, an envelope on red supergiants, light only on hot stars and white dwarfs`);
