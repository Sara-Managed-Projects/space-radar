// The Radcliffe Wave (scene/deep/radcliffe.js, scripts/build_deep_radcliffe.py) and the two marched volumes (scene/deep/deepvolume.js).
import * as THREE from '../site/vendor/three.module.min.js';
import { readFileSync } from 'node:fs';
import { wavePoints, createHero, COPY_KEY, DIM } from '../site/js/scene/deep/radcliffe.js';
import { createVolume, softOf, DISC_AXES } from '../site/js/scene/deep/deepvolume.js';
import { galToEcl } from '../site/js/scene/deep/localdust.js';
import { parseDso } from '../site/js/data/parsers.js';
import { HEROES } from '../site/js/scene/deep/heroes.js';
import { COPY } from '../site/js/copy/en.js';
import '../site/js/copy/en.deepgalaxies.js';

const problems = [];
const check = (ok, what) => { if (!ok) problems.push(what); };
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const raw = read('site/data/deep/radcliffe.json'), data = JSON.parse(raw);
const near = (p, list) => Math.min(...list.map((c) => Math.hypot(c[0] - p[0], c[1] - p[1], c[2] - p[2])));
check(raw.length < 8000 && data.licence === 'CC0 1.0', `a small file, CC0 (${raw.length} B)`);
check(data.clouds.length === 128 && data.bridges.length === 54 && data.clusters.length === 89, 'the measured places the card counts');
check(data.clouds.concat(data.bridges).every((p) => near(p, data.curve) < 125), 'every cloud lies by the curve');
check(near([-339, -188, -139], data.clouds) < 60, 'Orion A is on it (about 410 pc, l 209, b -19)');
const W = wavePoints(data), V = wavePoints(data);
check(W.count < 75000 && W.pos.every((v, i) => v === V.pos[i]), `${W.count} points, the same on every visit`);
let off = 0;
for (let i = 0; i < W.count; i += 97) off = Math.max(off, near([W.pos[i * 3], W.pos[i * 3 + 1], W.pos[i * 3 + 2]], data.curve.concat(data.clouds, data.bridges, data.clusters)));
check(off < 700, `the gas stays by the curve (${off.toFixed(0)} pc at most)`);
const rec = parseDso(JSON.parse(read('site/data/dso.json'))).find((r) => r.id === 'dso-radcliffe-wave');
check(!!rec && rec.meta.sizeLy > 3000, 'its record is found, with a size');
{ // drawn where it is: a cloud's point, carried through the hero's frame, comes back to the cloud's own ecliptic place
  const hero = createHero(THREE, { record: rec, stage: { worldId: 'stellar' }, profile: { record: rec.id, drawn: ['catalogue', 'illustration'] }, data });
  const mesh = hero.group.children[0].children[0], p = mesh.geometry.getAttribute('iPos').array, k = 9460730472580.8, n = W.count - 1;
  const want = galToEcl(data.clusters[data.clusters.length - 1]).map((v) => v * 3.261563777), R = [rec.pos.x / k, rec.pos.y / k, rec.pos.z / k];
  const d = Math.hypot(p[n * 3], p[n * 3 + 1], p[n * 3 + 2]), e = Math.hypot(want[0] - R[0], want[1] - R[1], want[2] - R[2]);
  check(Math.abs(d - e) < 1, `the last young cluster stands ${e.toFixed(0)} ly from the record, drawn at ${d.toFixed(0)}`);
  hero.setLevel(2, 1); hero.frame({ gain: 1, look: 'film' });
  check(mesh.name.endsWith('-shells') && mesh.visible, 'drawn');
  const veil = hero.group.children.find((o) => /veil/.test(o.name));
  hero.frame({ gain: 1, look: 'film', dtMs: 200 }); const part = veil.material.opacity;
  for (let i = 0; i < 9; i++) hero.frame({ gain: 1, look: 'film', dtMs: 200 });
  check(part > 0 && part < 0.8 && Math.abs(veil.material.opacity - DIM) < 1e-6, 'chosen, what is round it dims, over a moment');
  hero.setLevel(0, 0); check(!veil.visible && veil.material.opacity === 0, 'and comes back');
  hero.dispose();
}
const stub = HEROES.find((h) => h.id === 'radcliffe-wave').stub;
check(stub.span[0] > 2000, 'not drawn from inside it: at home on the stellar rung nothing of it is fetched');
const said = COPY[COPY_KEY].rows[rec.id].map((r) => r.join(' ')).join(' ');
check(/Measured/.test(said) && /Modelled/.test(said) && /Illustration/.test(said) && /not a photograph/.test(said), 'the card says what is which');
// the volumes
for (const [kind, id] of [['disc', 'm82'], ['gas', 'el-gordo']]) {
  const v = createVolume(THREE, kind, id, 0.1);
  v.frame({ cam: { x: 0, y: 0, z: 50 }, share: 1, gain: 1, mono: 0, tier: 0 });
  check(v.mesh.visible && v.mesh.material.uniforms.uSteps.value <= 48, `${id}: the volume draws`);
  v.frame({ cam: { x: 0, y: 0, z: 50 }, share: 0, gain: 1, mono: 0, tier: 0 });
  check(!v.mesh.visible, `${id}: and not at no share`);
  v.dispose();
}
check(readFileSync(new URL('../site/data/deep/pn-el-gordo-gas.bin', import.meta.url)).length === 25600, 'the gas grid is 160 x 160');
check([0, 1, 2].every((i) => Math.abs(Math.hypot(...DISC_AXES[i]) - 1) < 1e-9), 'the disc\'s axes are unit');
const w = softOf({ count: 2, col: new Float32Array([1, 0.2, 0.15, 0.6, 0.7, 0.8]) }, 'disc');
check(w[0] < 0.75 && w[1] > 0.75, 'the red wind stays when the galaxy\'s points give way to the volume');
if (problems.length) { for (const p of problems) console.error(`FAIL: ${p}`); process.exit(1); }
console.log(`the Radcliffe Wave and the marched volumes ok: ${W.count} points, ${raw.length} B`);
