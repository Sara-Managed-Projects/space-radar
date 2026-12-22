// The sky and the ground of a site met low by day (scene/siteplace.js, public #1726): there by day and low only, so the map from
// space and the site at night are what they were; a sky that is blue and never green; stars, figures and comets' paths behind it;
// and ground that says it is drawn.
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const at = (p) => pathToFileURL(join(ROOT, p)).href;
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
let failed = 0;
const check = (ok, what) => { if (!ok) { failed++; console.log('FAIL ' + what); } };

const THREE = await import(at('site/vendor/three.module.min.js'));
const S = await import(at('site/js/scene/siteplace.js'));
const { earthShell, createEarthAir } = await import(at('site/js/scene/atmosphere.js'));
const D = Math.PI / 180;
const dir = (el, az) => [Math.cos(el * D) * Math.cos(az * D), Math.sin(el * D), Math.cos(el * D) * Math.sin(az * D)];

// 1. When: both shares are exactly 0 at night and from where the app's camera is everywhere else (its clearance is 127 km).
for (const a of [-90, -18, -6, NaN]) check(S.dayShare(a) === 0, `Sun at ${a}: no day sky`);
for (const a of [0, 5, 90]) check(S.dayShare(a) === 1, `Sun at ${a}: all of it`);
for (const h of [60, 127, 3000, 4e5, NaN]) { check(S.lowShare(h) === 0, `${h} km up: no day sky`); check(S.groundShare(h) === 0, `${h} km up: no drawn ground`); }
check(S.lowShare(0.2) === 1 && S.groundShare(0.2) === 1, 'at a site\'s height: all of both');

// 2. The colour. The orbit shell from the ground is green near the horizon (the bug); this sky is not, at any Sun.
{
  const g = earthShell([0, 1 + 0.17 / 6371, 0], dir(5, 90), dir(31, 0), { steps: 400 });
  check(g[1] > g[0] && g[1] > g[2], `the shell looked through from the ground is greenest (${g.map((x) => x.toFixed(2))}): why it is put away`);
  let worst = -1;
  for (const alt of [-5, -2, 0, 3, 10, 31, 60, 88]) for (const el of [0, 1, 3, 8, 20, 50, 90]) for (const az of [0, 45, 90, 135, 180]) {
    const c = S.daySkyColour(dir(el, az), dir(alt, 0));
    check(c.every((x) => Number.isFinite(x) && x >= 0 && x <= 1.2), `a colour at Sun ${alt}, view ${el}/${az}`);
    worst = Math.max(worst, c[1] - Math.max(c[0], c[2]));
  }
  check(worst <= 1e-9, `green is never the strongest (${worst.toFixed(4)})`);
  const up = S.daySkyColour(dir(50, 90), dir(45, 0)), low = S.daySkyColour(dir(1, 90), dir(45, 0));
  check(up[2] > 2 * up[0], 'blue overhead'); check(low[0] > 0.7 * low[2] && low[2] >= low[0], 'and nearly white at the horizon');
}

// 3. What is drawn, on a scene with the Earth's shell in it.
{
  const scene = new THREE.Scene();
  const shell = createEarthAir({});
  shell.userData.settled = true; shell.material.uniforms.uIntensity.value = 0.8;
  const earth = new THREE.Mesh(); earth.userData.atmosphere = shell;
  let look = 'film';
  const place = S.createSitePlace(scene, { look: () => look, renderer: null, worlds: { meshFor: (id) => (id === 'earth' ? earth : null) } });
  const obj = new THREE.Group();
  const box = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial());
  box.position.y = 0.5; obj.add(box);
  obj.position.set(0, 6.371, 0);
  const s = 70e-6; obj.scale.setScalar(s);
  const camera = new THREE.PerspectiveCamera();
  const rec = { meta: { siteKind: 'dish' }, fixed: { latDeg: 35.4, lonDeg: -116.9 } };
  const site = (km, alt) => { camera.position.set(0, 6.371 + km / 1000, 0.0004); return { obj, record: rec, spanM: 70, spanUnits: 1, platform: false, sun: new THREE.Vector3(...dir(alt, 20)), camera, mPerUnit: 1e6 }; };
  const u = shell.material.uniforms.uIntensity;
  const ground = () => obj.getObjectByName('site-ground');
  const sky = () => scene.getObjectByName('site-sky');

  check(place.frame(site(0.2, -20)) === 0 && !ground() && !sky(), 'a site at night: nothing is even made');
  check(place.frame(site(300, 50)) === 0 && !ground() && !sky(), 'nor from space');
  check(u.value === 0.8, 'and the shell is as it was');

  check(place.frame(site(0.2, 50)) === 1, 'low by day: all of it');
  check(sky().visible && ground().visible, 'the sky and the ground are drawn');
  check(u.value === 0, 'and the orbit shell is not added on top');
  // Behind it: the Milky Way and the figures' lines (-3, -2), the stars as places (-1), comet paths (0). Over it: the ground, then the marks.
  check(sky().renderOrder > 0.7 && sky().renderOrder < ground().renderOrder && ground().renderOrder < 1, 'over the stars, the lines and the map\'s tiles; under the ground and the marks');
  check(sky().material.transparent && sky().material.uniforms.uShare.value === 1 && sky().material.blending === THREE.NormalBlending, 'and it covers what is behind it, not adds to it');
  check(ground().userData.noReach === true, 'the ground is not part of how far the model reaches');
  check(Math.abs(ground().scale.x * obj.scale.x * 1e6 - 1) < 1e-9, 'a metre of it is a metre');

  place.frame(site(0.2, -20));
  check(!sky().visible && !ground().visible && u.value === 0.8, 'night falls: both gone, the shell back');
  place.frame(site(0.2, 50)); place.frame(site(90, 50));
  check(!sky().visible && !ground().visible && u.value === 0.8, 'the camera leaves for space: the same');
  place.frame(site(0.2, 50)); place.frame(null);
  check(!sky().visible && !ground().visible && u.value === 0.8 && place.share() === 0, 'the site is let go: the same');
  place.frame(site(10, 50));
  check(sky().visible && !ground().visible, 'ten kilometres up the map is the ground again, under a day sky');

  look = 'measured'; place.frame(site(0.2, 50));
  check(sky().visible && !ground().visible && place.ground() === 0, 'under the Measured look the sky stays and the made-up ground goes');
  look = 'film'; place.frame(site(0.2, 50));
  check(ground().visible && place.ground() === 1, 'and is back under Film');

  // The ground under the site is level (its yard, and a neighbour's), the hills begin beyond it, and all of it is finite.
  const p = ground().geometry.attributes.position;
  let near = 0, high = 0, bad = 0;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), r = Math.hypot(x, z);
    if (!Number.isFinite(x + y + z)) bad++;
    const over = y + (r * r) / (2 * 6371000);
    if (r < 1300) near = Math.max(near, Math.abs(over)); else high = Math.max(high, over);
  }
  check(bad === 0 && near < 0.01, `level within 1.3 km (${near.toFixed(3)} m)`);
  check(high > 60 && high < 400, `desert hills beyond (${high.toFixed(0)} m)`);
  check(ground().geometry.index.count / 3 < 30000, `${ground().geometry.index.count / 3} triangles`);
  place.dispose();
  check(!sky(), 'put away');
}

// 4. The kind of country, from where a site is.
for (const [id, lat, lon, kind, want] of [['DSS-14', 35.4259, -116.8895, 'dish', 'arid'], ['LC-39A', 28.6083, -80.6044, 'pad', 'coast'], ['SLC-40', 28.5619, 279.4228, 'pad', 'coast'], ['Baikonur', 45.92, 63.34, 'pad', 'arid'], ['DSS-63', 40.4312, -4.248, 'dish', 'steppe'], ['Plesetsk', 62.9, 40.6, 'pad', 'green']]) {
  const got = S.siteKind({ meta: { siteKind: kind }, fixed: { latDeg: lat, lonDeg: lon } });
  check(got === want, `${id} stands in ${want} country (${got})`);
}

// 5. Wired: fetched when wanted, never at boot; stars' and planets' marks and names go by day, what goes round the Earth keeps its own.
{
  const heroes = read('site/js/scene/heroes.js'), main = read('site/js/main.js'), labels = read('site/js/ui/labels.js');
  check(/import\('\.\/siteplace\.js'\)/.test(heroes) && !/from '\.\/siteplace\.js'/.test(heroes + main), 'fetched with a site\'s file, not at boot');
  check(/if \(entry\.placed && c\.record\.id === selectedId && \(!entry\.pad \|\| entry\.climbK < 1\)\) placeAt = entry;/.test(heroes), 'the selected site only (a launch only while on its pad: tests/test_pad_arrival.mjs)');
  check(/ctx\.daySky = k;/.test(heroes), 'the sky\'s share is told to the rest');
  const m = main.match(/ctx\.dayHides = (\(layer\) => [^\n]*);/);
  check(!!m, 'ctx.dayHides');
  if (m) {
    const ctx = { daySky: 1 };
    const hides = new Function('ctx', `return ${m[1]};`)(ctx);
    check(hides({ group: 'beyond' }) && hides({ group: 'solar-system' }), 'by day: the stars\' and the planets\' layers');
    check(!hides({ group: 'around-earth' }) && !hides({ group: 'earth' }) && !hides(undefined), 'not the satellites, nor the sites');
    ctx.daySky = 0; check(!hides({ group: 'beyond' }), 'at night and from space: none');
    ctx.daySky = undefined; check(!hides({ group: 'beyond' }), 'nor before any site was met');
  }
  check(/gl\.setVisible\(drawable && !ctx\.dayHides\(layer\)\)/.test(main), 'the marks'); check(/ctx\.daySky > 0\.5 && ctx\.dayHides\(/.test(labels), 'the names');
  check(/ctx\.worldLights\.setVisible\([^\n]*!\(ctx\.daySky > 0\.5\)\)/.test(main), 'the planets\' lights');
}

// 6. It says what it is: on the card, in every language, for the sites that have it and no others; and under the album's pictures.
{
  for (const f of readdirSync(join(ROOT, 'site/js/copy')).filter((n) => /^[a-z]{2}\.js$/.test(n))) check(/["']?sitePlace["']?: ["']/.test(read(`site/js/copy/${f}`)), `copy/${f} says the ground is drawn`);
  const C = await import(at('site/js/ui/cards.js'));
  const { handKeptSites } = await import(at('site/js/data/sample.js'));
  const rec = (id) => handKeptSites().find((r) => r.id === id);
  for (const id of ['dss-14', 'saturn-v-lc-39a', 'spacex-slc-40']) check(/illustrative/.test(C.sitePlaceLine(rec(id)) || ''), `${id}'s card says so`);
  check(C.sitePlaceLine(rec('apollo-11')) === null && C.sitePlaceLine({ id: 'iss', klass: 'station' }) === null, 'a site on the Moon and a station do not');
  const { VISUAL_CLASSES } = await import(at('site/js/data/visualclasses.js'));
  for (const e of VISUAL_CLASSES.flatMap((c) => c.album || []).filter((a) => a && a.ground)) check(/\bdrawn\b/.test(e.name || ''), `the album says ${e.id}'s ground is drawn`);
}

if (failed) { console.log(`site place: ${failed} failed`); process.exit(1); }
console.log('site place ok: a day sky and a drawn ground at a site met low by day; nothing at night, nothing from space');
