// tests/test_batch_a_deep.mjs -- batch A of objects read off photographs (scripts/build_deep_photo_a.py, drawn by
// scene/deep/kinematicpn.js): IC 443, Tycho's remnant, SN 1006, the Boomerang and the Bubble. Each is a shipped hero with a
// record, a point file with depth whose half is the same light, no sheet, grey under Measured, and a card that says what
// the photograph gives and what is modelled, in eleven languages.
//   node tests/test_batch_a_deep.mjs
import * as THREE from '../site/vendor/three.module.min.js';
import { readFileSync } from 'node:fs';
import { heroForRecord, heroShipped } from '../site/js/scene/deep/heroes.js';
import { createHero, readPoints, setOf, COPY_KEYS } from '../site/js/scene/deep/kinematicpn.js';
import { COPY } from '../site/js/copy/en.js';
import '../site/js/copy/en.later.js';
import '../site/js/copy/en.deepdata.js';
import { honestyClause } from '../site/js/ui/cardfacts.js';

const problems = [];
const check = (ok, what) => { if (!ok) problems.push(what); };
const dso = JSON.parse(readFileSync(new URL('../site/data/dso.json', import.meta.url), 'utf8')).objects;
const credits = readFileSync(new URL('../CREDITS.md', import.meta.url), 'utf8');
const py = readFileSync(new URL('../scripts/build_deep_photo_a.py', import.meta.url), 'utf8');

// the record, how round it must be (depth over width), and the licence its photograph is under
const ROWS = [['ic443', 'dso-ic-443', 0.5, 'CC BY 2.0'], ['tycho', 'dso-tycho-remnant', 0.7, 'public domain'], ['sn1006', 'dso-sn-1006', 0.7, 'public domain'],
  ['boomerang', 'dso-boomerang-nebula', 0.4, 'public domain'], ['bubble', 'dso-bubble-nebula', 0.4, 'public domain']];
for (const [id, recordId, round, licence] of ROWS) {
  const { HERO } = await import(`../site/js/data/hero-${id}.js`);
  const row = heroForRecord(recordId), rec = dso.find((o) => `dso-${o.id}` === recordId);
  check(row && row.id === id && await heroShipped(recordId), `${id}: a shipped hero`);
  check(rec && Math.abs(rec.raDeg - HERO.frame.ra_deg) < 1e-3 && Math.abs(rec.decDeg - HERO.frame.dec_deg) < 1e-3, `${id}: its record stands where the points were measured from`);
  check(rec && Math.abs(rec.distLy / HERO.frame.distance_ly - 1) < 0.01, `${id}: at the record's distance (${rec && rec.distLy})`);
  const b = readFileSync(new URL(`../site/data/deep/pn-${id}.bin`, import.meta.url)), buf = b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength);
  const P = readPoints(buf), S = setOf(P, HERO.frame.distance_ly), H = setOf(P, HERO.frame.distance_ly, 0.5);
  check(P.count > 40000 && b.length <= 720 * 1024, `${id}: ${P.count} points in ${b.length} bytes`);
  const spread = (c) => { const a = []; for (let i = c; i < S.pos.length; i += 3) a.push(Math.abs(S.pos[i])); a.sort((p, q) => p - q); return a[Math.floor(a.length * 0.9)]; };
  const w = Math.max(spread(0), spread(1)), z = spread(2);
  check(z > round * w && z < 1.6 * w, `${id}: as deep as its shape says (${z.toFixed(2)} of ${w.toFixed(2)})`);
  const light = (Q) => { let t = 0; for (let i = 0; i < Q.count; i++) t += Q.size[i] ** 2 * (Q.col[i * 3] + Q.col[i * 3 + 1] + Q.col[i * 3 + 2]); return t; };
  check(Math.abs(light(H) / light(S) - 1) < 0.04, `${id}: half the points carry the same light`);
  let near = 0; for (let i = 2; i < S.pos.length; i += 3) near += S.pos[i] > 0;
  check(near / S.count > 0.15 && near / S.count < 0.85, `${id}: a near side and a far one (${(near / S.count).toFixed(2)})`);
  const record = { id: recordId, klass: 'dso', meta: { heroId: id, heroDrawn: HERO.drawn } };
  const hero = createHero(THREE, { record, stage: { worldId: 'earth' }, profile: HERO, points: buf, quality: () => ({ tier: 2 }) });
  hero.setLevel(2, 1); hero.frame({ look: 'film' });
  const u = hero.group.children[0].children[0].material.uniforms;
  check(hero.ready() && u.uMono.value === 0, `${id}: drawn, in colour`);
  hero.frame({ look: 'measured' }); check(u.uMono.value === 1, `${id}: grey under the Measured look`);
  hero.dispose();
  const words = COPY[COPY_KEYS[id]].rows[recordId];
  check(words.length === 5 && words[3][1].endsWith(licence), `${id}: the card credits the photograph and its licence`);
  check(/Modelled/.test(words[2][1]) && honestyClause(record).includes('Not yet reviewed by an astronomer'), `${id}: says the depth is modelled and not reviewed`);
  check(HERO.credits.length === 1 && credits.includes(HERO.credits[0]) && HERO.credits[0].includes(licence), `${id}: CREDITS.md has its credit`);
  check(py.includes(`"${id}": dict(`) && py.includes(HERO.layers[0].source), `${id}: the build script names the same photograph`);
}
for (const l of ['ar', 'de', 'es', 'fr', 'he', 'hi', 'pt', 'ru', 'uk', 'zh']) {
  const s = readFileSync(new URL(`../site/js/copy/${l}.js`, import.meta.url), 'utf8');
  check(s.includes('"deepPhotoA"') && ROWS.every(([, r]) => s.includes(`"${r}"`)), `${l}: has the cards`);
}

if (problems.length) {
  for (const p of problems) console.error(`FAIL: ${p}`);
  process.exit(1);
}
console.log('batch A ok: IC 443, Tycho, SN 1006, the Boomerang and the Bubble from their photographs, the depth modelled');
