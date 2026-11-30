// tests/test_batch1_deep_solar.mjs -- verification for Batch 1 deep-space & solar-system 3D improvements:
//   1. Butterfly Nebula (NGC 6302, dso-butterfly-nebula) 3D morpho-kinematic hero
//   2. Saturn Nebula (NGC 7009, dso-saturn-nebula) 3D tomographic / morpho-kinematic hero
//   3. Eskimo Nebula (NGC 2392, dso-eskimo-nebula) pole-on 3D morpho-kinematic hero
//   4. Thor's Helmet (NGC 2359, dso-thors-helmet) 3D Wolf-Rayet wind-blown bubble & blowout horns hero
//   5. Far dwarf planets (Haumea, Quaoar, Makemake, Eris, Sedna, Gonggong, Orcus) animated 3D axial spin
import * as THREE from '../site/vendor/three.module.min.js';
import { heroForRecord, heroShipped } from '../site/js/scene/deep/heroes.js';
import { readFileSync } from 'node:fs';
import { createHero, readPoints, setOf, turned, COPY_KEYS } from '../site/js/scene/deep/kinematicpn.js';
import { HERO as BUTTERFLY } from '../site/js/data/hero-butterfly.js';
import { HERO as SATURN_NEB } from '../site/js/data/hero-saturn-nebula.js';
import { HERO as ESKIMO } from '../site/js/data/hero-eskimo.js';
import { HERO as THORS_HELMET } from '../site/js/data/hero-thors-helmet.js';
import { dwarfLook, dwarfFacts } from '../site/js/scene/dwarfs.js';
import { modelFor, updateModelAttitude } from '../site/js/scene/models.js';
import { farBodies } from '../site/js/data/sample.js';
import { COPY } from '../site/js/copy/en.js';
import '../site/js/copy/en.later.js';
import '../site/js/copy/en.deepdata.js';
import { honestyClause } from '../site/js/ui/cardfacts.js';

const problems = [];
const check = (ok, what) => { if (!ok) problems.push(what); };

const PROFILES = [['butterfly', 'dso-butterfly-nebula', BUTTERFLY], ['saturn-nebula', 'dso-saturn-nebula', SATURN_NEB], ['eskimo', 'dso-eskimo-nebula', ESKIMO], ['thors-helmet', 'dso-thors-helmet', THORS_HELMET]];
for (const [id, recordId, profile] of PROFILES) {
  const row = heroForRecord(recordId), key = COPY_KEYS[id];
  check(row && row.id === id && await heroShipped(recordId), `${id}: a shipped hero`);
  const b = readFileSync(new URL(`../site/data/deep/pn-${id}.bin`, import.meta.url)), buf = b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength);
  const P = readPoints(buf), S = setOf(P, profile.frame.distance_ly), H = setOf(P, profile.frame.distance_ly, 0.5);
  check(P.count > 40000 && b.length < 800 * 1024, `${id}: ${P.count} points in ${b.length} bytes`);
  const span = [0, 1, 2].map((c) => { let m = 0; for (let i = c; i < S.pos.length; i += 3) m = Math.max(m, Math.abs(S.pos[i])); return m; });
  check(span[2] > 0.15 * Math.min(span[0], span[1]), `${id}: it has depth (${span.map((q) => q.toFixed(2))})`);
  const light = (Q) => { let t = 0; for (let i = 0; i < Q.count; i++) t += Q.size[i] ** 2 * (Q.col[i * 3] + Q.col[i * 3 + 1] + Q.col[i * 3 + 2]); return t; };
  check(Math.abs(light(H) / light(S) - 1) < 0.04, `${id}: half the points carry the same light`);
  let refused = false; try { readPoints(buf.slice(0, 99)); } catch { refused = true; }
  check(refused, `${id}: a cut file is refused`);
  const record = { id: recordId, klass: 'dso', meta: { heroId: id, heroDrawn: profile.drawn } };
  const hero = createHero(THREE, { record, stage: { worldId: 'earth' }, profile, points: buf, quality: () => ({ tier: 2 }) });
  hero.setLevel(2, 1); hero.frame({ look: 'film' });
  const mesh = hero.group.children[0].children[0], u = mesh.material.uniforms;
  check(hero.ready() && mesh.name.endsWith('-shells') && u.uMono.value === 0 && u.uFat.value === 1, `${id}: drawn, in colour`);
  hero.frame({ look: 'measured' }); check(u.uMono.value === 1, `${id}: grey under the Measured look`);
  check(profile.drawn[0] === 'photograph' && COPY[key].rows[recordId][2][1].length > 10, `${id}: the photograph is credited on the card`);
  check(honestyClause(record).includes('Not yet reviewed by an astronomer'), `${id}: says it is not reviewed`);
  hero.dispose();
}
check(turned(0, 0, 1).fat === 1 && turned(1, 0, 0).fat > 2, 'the footprints widen off our line of sight');

// --- 2. Solar System Far Dwarf Planets Animated 3D Axial Spin -----------------------------------
const far = farBodies();
const EXPECTED_SPINS = {
  'dwarf-haumea': 3.915341,
  'dwarf-quaoar': 17.6788,
  'dwarf-makemake': 22.8266,
  'dwarf-eris': 381.6,
  'dwarf-sedna': 10.273,
  'dwarf-gonggong': 22.4,
  'dwarf-orcus': 13.188,
};

for (const [id, hours] of Object.entries(EXPECTED_SPINS)) {
  const look = dwarfLook(id);
  const facts = dwarfFacts(id);
  check(look && Math.abs(look.spinHours - hours) < 1e-6, `${id}: DWARF_LOOKS has measured spinHours=${hours}`);
  check(facts && Math.abs(facts.spinHours - hours) < 1e-6, `${id}: dwarfFacts exposes spinHours=${hours}`);

  const quarterMs = (hours * 3600000) / 4;

  const rec = far.find((r) => r.id === id);
  const model = modelFor('asteroid', undefined, { record: rec });
  check(model.userData.dwarf === true && Math.abs(model.userData.spinHours - hours) < 1e-6, `${id}: buildDwarf stamps spinHours on userData`);

  // Attitude at t=0 vs t=1/4 period rotates around local +Y axis.
  updateModelAttitude(model, rec, { x: 1, y: 0, z: 0 }, { x: 0, y: -1, z: 0 }, 0);
  const q0 = model.quaternion.clone();
  delete model.userData.dwarfSpin;
  updateModelAttitude(model, rec, { x: 1, y: 0, z: 0 }, { x: 0, y: -1, z: 0 }, quarterMs);
  const q1 = model.quaternion.clone();
  const angleBetween = 2 * Math.acos(Math.min(1, Math.abs(q0.dot(q1))));
  check(Math.abs(angleBetween - Math.PI / 2) < 1e-3, `${id}: 3D model rotates by 90 deg over a quarter spin period (got ${(angleBetween * 180 / Math.PI).toFixed(2)} deg)`);
}

if (problems.length) {
  for (const p of problems) console.error(`FAIL: ${p}`);
  process.exit(1);
}
console.log('batch 1 deep-space & solar-system 3D models ok: 4 morpho-kinematic nebulae + 7 rotating far dwarf planets verified');
