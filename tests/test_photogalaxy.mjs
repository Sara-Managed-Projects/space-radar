// The galaxies and the Bullet Cluster read off their photographs (scene/deep/photogalaxy.js, scripts/build_deep_photogalaxy.py).
import * as THREE from '../site/vendor/three.module.min.js';
import { readFileSync } from 'node:fs';
import { HEROES, heroForRecord, heroShipped } from '../site/js/scene/deep/heroes.js';
import { createHero, facing, LOOK, COPY_KEY } from '../site/js/scene/deep/photogalaxy.js';
import { readPoints, setOf } from '../site/js/scene/deep/kinematicpn.js';
import { COPY } from '../site/js/copy/en.js';
import '../site/js/copy/en.later.js';
import { honestyClause } from '../site/js/ui/cardfacts.js';

const problems = [];
const check = (ok, what) => { if (!ok) problems.push(what); };
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const ids = Object.keys(LOOK), credits = read('CREDITS.md');
const D = Math.PI / 180;
// the discs: position angle, inclination, which side of the line of nodes is near (+1: pa + 90), as the build script has them
const DISC = { cartwheel: [123, 41, -1], hoag: [43, 18, 1], ngc4565: [135, 87.5, -1] };
for (const id of ids) {
  const { HERO: profile } = await import(`../site/js/data/hero-${id}.js`);
  const row = heroForRecord(profile.record);
  check(row && row.id === id && await heroShipped(profile.record), `${id}: a shipped hero`);
  const b = readFileSync(new URL(`../site/data/deep/pn-${id}.bin`, import.meta.url)), buf = b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength);
  check(b.length <= 720 * 1024, `${id}: ${b.length} bytes, 720 KB at most`);
  const P = readPoints(buf), k = profile.frame.distance_ly / profile.frame.units_ly, S = setOf(P, k), H = setOf(P, k, 0.5);
  check(P.count > 30000, `${id}: ${P.count} points`);
  const light = (Q) => { let t = 0; for (let i = 0; i < Q.count; i++) t += Q.size[i] ** 2 * (Q.col[i * 3] + Q.col[i * 3 + 1] + Q.col[i * 3 + 2]); return t; };
  check(Math.abs(light(H) / light(S) - 1) < 0.06, `${id}: half the points carry the same light (${(light(H) / light(S)).toFixed(3)})`);
  if (DISC[id]) {      // a disc seen edge on is thin: half the light lies near its plane, and it reaches far along it
    const [pa, inc, side] = DISC[id].map((v, i) => (i < 2 ? v * D : v));
    const q = [-Math.cos(pa) * side, -Math.sin(pa) * side], n = [q[0] * Math.sin(inc), q[1] * Math.sin(inc), -Math.cos(inc)];
    const h = [], r = [];
    for (let i = 0; i < S.count; i++) { const [x, y, z] = [0, 1, 2].map((c) => S.pos[i * 3 + c]); h.push(Math.abs(x * n[0] + y * n[1] + z * n[2])); r.push(Math.hypot(x, y, z)); }
    const med = (a) => a.sort((u, v) => u - v)[a.length >> 1];
    const t = med(h) / med(r);
    check(t < 0.12, `${id}: a thin disc, half its points within ${t.toFixed(3)} of its radius of the plane`);
  }
  const record = { id: profile.record, klass: profile.record.startsWith('dso-') ? 'dso' : 'exotic', meta: { heroId: id, heroDrawn: profile.drawn } };
  const hero = createHero(THREE, { record, stage: { worldId: 'earth' }, profile, points: buf, quality: () => ({ tier: 2 }) });
  hero.setLevel(2, 1); hero.frame({ look: 'film' });
  const mesh = hero.group.children[0].children[0], u = mesh.material.uniforms;
  check(hero.ready() && mesh.name.endsWith('-shells') && u.uMono.value === 0 && u.uFat.value === 1, `${id}: drawn, in colour`);
  hero.frame({ look: 'measured' }); check(u.uMono.value === 1, `${id}: grey under the Measured look`);
  const rows = COPY[COPY_KEY].rows[profile.record], said = rows.map((r) => r.join(' ')).join(' ');
  for (const c of profile.credits) check(credits.includes(c), `${id}: CREDITS.md carries "${c.slice(0, 60)}"`);
  check(rows.some((r) => profile.credits[0].includes(r[1].split(' · ')[0])), `${id}: the photograph is credited on the card`);
  check(/Modelled/.test(said) && honestyClause(record).includes('Not yet reviewed by an astronomer'), `${id}: says its depth is modelled and that it is not reviewed`);
  check(record.meta.heroCopy === COPY_KEY && /^(public domain|CC BY 4\.0)$/.test(/\((public domain|CC BY 4\.0)\)/.exec(profile.credits[0])?.[1] || ''), `${id}: a licence it may ship under`);
  check(facing(0, 0, 1, LOOK[id]).light === 1 && facing(1, 0, 0, LOOK[id]).light <= LOOK[id].light, `${id}: the photograph's own light on our line`);
  hero.dispose();
}
if (LOOK['bullet-cluster']) {
  const b = COPY[COPY_KEY].rows['exotic-cl-bullet-cluster'].find((r) => r[0] === 'Dark matter');
  check(b && /Not drawn/.test(b[1]), 'the Bullet Cluster says its dark matter is inferred and not drawn');
  check(HEROES.find((h) => h.id === 'bullet-cluster').stub.sizeLy > 1e6, 'the Bullet Cluster has a size of its own');
}
for (const code of ['ar', 'de', 'es', 'fr', 'he', 'hi', 'pt', 'ru', 'uk', 'zh']) {
  const s = read(`site/js/copy/${code}.js`);
  check(s.includes('"deepPhotoGalaxies"') && ids.every((id) => s.includes(`"${id}": "`)), `${code}: the cards' words`);
}
{ // a link flies before heroes.js has loaded: the small table main.js reads holds what heroes.js says
  const { ON_SIGHT, arriveOff } = await import('../site/js/scene/deep/onsight.js');
  const rows = [...readFileSync(new URL('../site/js/scene/deep/heroes.js', import.meta.url), 'utf8').split('\n')].filter((l) => l.includes("drawn: ['photograph', 'reconstruction']") || l.includes("'radcliffe-wave'"));
  check(JSON.stringify(ON_SIGHT) === JSON.stringify(Object.fromEntries(rows.map((l) => [/record: '([^']+)'/.exec(l)[1], Number((/arrive: ([\d.]+)/.exec(l) || [0, 1])[1])]))), 'onsight.js holds what heroes.js says');
  check(rows.length === 16 && arriveOff('dso-ic-443') === 0.002 && arriveOff('dso-m1') === 0.1, 'met on their line of sight, and only these');
}
if (problems.length) { for (const p of problems) console.error(`FAIL: ${p}`); process.exit(1); }
console.log(`galaxies read off their photographs ok: ${ids.join(', ')}`);
