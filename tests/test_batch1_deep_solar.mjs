// tests/test_batch1_deep_solar.mjs -- verification for Batch 1 deep-space & solar-system 3D improvements:
//   1. Butterfly Nebula (NGC 6302, dso-butterfly-nebula) 3D morpho-kinematic hero
//   2. Saturn Nebula (NGC 7009, dso-saturn-nebula) 3D tomographic / morpho-kinematic hero
//   3. Eskimo Nebula (NGC 2392, dso-eskimo-nebula) pole-on 3D morpho-kinematic hero
//   4. Thor's Helmet (NGC 2359, dso-thors-helmet) 3D Wolf-Rayet wind-blown bubble & blowout horns hero
//   5. Far dwarf planets (Haumea, Quaoar, Makemake, Eris, Sedna, Gonggong, Orcus) animated 3D axial spin
import * as THREE from '../site/vendor/three.module.min.js';
import { heroForRecord, heroShipped } from '../site/js/scene/deep/heroes.js';
import { buildModel, setOf, frameOf, growthOf, yearOf, lookFor } from '../site/js/scene/deep/kinematicpn.js';
import { HERO as BUTTERFLY } from '../site/js/data/hero-butterfly.js';
import { HERO as SATURN_NEB } from '../site/js/data/hero-saturn-nebula.js';
import { HERO as ESKIMO } from '../site/js/data/hero-eskimo.js';
import { HERO as THORS_HELMET } from '../site/js/data/hero-thors-helmet.js';
import { dwarfLook, dwarfFacts, dwarfSpinAngle } from '../site/js/scene/dwarfs.js';
import { modelFor, updateModelAttitude } from '../site/js/scene/models.js';
import { farBodies } from '../site/js/data/sample.js';
import { COPY } from '../site/js/copy/en.js';
import '../site/js/copy/en.later.js';
import '../site/js/copy/en.deepdata.js';
import { honestyClause } from '../site/js/ui/cardfacts.js';

const problems = [];
const check = (ok, what) => { if (!ok) problems.push(what); };

const PROFILES = [
  { id: 'butterfly', recordId: 'dso-butterfly-nebula', profile: BUTTERFLY, copyKey: 'deepButterfly', parts: ['wings', 'inner_walls', 'torus', 'jet_knots'] },
  { id: 'saturn-nebula', recordId: 'dso-saturn-nebula', profile: SATURN_NEB, copyKey: 'deepSaturnNebula', parts: ['inner_shell', 'outer_shell', 'equatorial_ring', 'jets', 'ansae'] },
  { id: 'eskimo', recordId: 'dso-eskimo-nebula', profile: ESKIMO, copyKey: 'deepEskimo', parts: ['inner_bubble', 'hood_ring', 'outer_envelope', 'jets'] },
  { id: 'thors-helmet', recordId: 'dso-thors-helmet', profile: THORS_HELMET, copyKey: 'deepThorsHelmet', parts: ['main_bubble', 'shock_rim', 'horns', 'outer_veil'] },
];

// --- 1. Deep-sky 3D morpho-kinematic heroes ------------------------------------------------------
for (const item of PROFILES) {
  const row = heroForRecord(item.recordId);
  check(!!row && row.id === item.id, `${item.recordId}: registered in HEROES as ${item.id}`);
  check(await heroShipped(item.recordId), `${item.recordId}: heroShipped is true`);

  const { points, counts } = buildModel(item.profile);
  check(points.length >= 1200 && points.length <= 6000, `${item.id}: point count ${points.length} is within budget [1200..6000]`);
  for (const part of item.parts) {
    check((counts[part] || 0) >= 40, `${item.id}: part '${part}' has ${counts[part]} points`);
  }

  // Verify true 3D volumetric distribution across all 3 symmetry axes.
  let maxX = 0, maxY = 0, maxZ = 0;
  for (const p of points) {
    if (Math.abs(p.x) > maxX) maxX = Math.abs(p.x);
    if (Math.abs(p.y) > maxY) maxY = Math.abs(p.y);
    if (Math.abs(p.z) > maxZ) maxZ = Math.abs(p.z);
  }
  check(maxX > 5 && maxY > 5 && maxZ > 10, `${item.id}: spans all three 3D axes (maxX=${maxX.toFixed(1)}, maxY=${maxY.toFixed(1)}, maxZ=${maxZ.toFixed(1)})`);

  // Verify sky-frame packing in light-years.
  const packed = setOf(item.profile, { detail: 1 });
  const F = frameOf(item.profile);
  check(packed.count === points.length + 1, `${item.id}: setOf packs ${packed.count} points including central star`);
  check(Math.abs(Math.hypot(...F.up) - 1) < 1e-6 && Math.abs(Math.hypot(...F.e1) - 1) < 1e-6, `${item.id}: orthonormal sky basis`);

  // Verify lazy build() and scene graph contract (matches deepsky.js coordinator contract).
  const loaded = await row.build();
  const stage = { tMs: Date.UTC(2026, 0, 1), worldId: 'earth' };
  const record = { id: item.recordId, name: item.id, klass: 'dso', meta: { heroId: item.id, heroDrawn: item.profile.drawn } };
  const hero = loaded.createHero(THREE, { record, stage });

  const sky = hero.group.children[0];
  check(sky && sky.children.length === 1 && sky.children[0].name.endsWith('-shells'), `${item.id}: draw-order mesh ends with -shells`);
  check(hero.card && hero.card.copy === item.copyKey, `${item.id}: hero.card.copy = ${item.copyKey}`);
  check(record.meta.heroCopy === item.copyKey, `${item.id}: sets record.meta.heroCopy = ${item.copyKey}`);

  hero.setLevel(2, 1);
  hero.frame({ look: 'film', reduced: false });
  check(hero.group.visible === true, `${item.id}: visible at level 2`);
  const shellsMesh = sky.children[0];
  check(shellsMesh.material.uniforms.uMono.value === 0, `${item.id}: uMono is 0 under film look`);

  hero.setLevel(3, 1);
  hero.frame({ look: 'measured', reduced: false });
  check(shellsMesh.material.uniforms.uMono.value === 1 && lookFor('measured').mono === 1, `${item.id}: uMono is 1 under measured look`);
  const g2026 = hero.group.userData.growth;
  check(g2026 > 1.0, `${item.id}: homologous growth at 2026 (${g2026.toFixed(5)}) > 1.0`);

  // Advance clock by 200 years and verify expansion animations grow on the clock.
  stage.tMs = Date.UTC(2226, 0, 1);
  hero.frame({ look: 'film', reduced: false });
  const g2226 = hero.group.userData.growth;
  check(g2226 > g2026 && Math.abs(shellsMesh.scale.x - g2226) < 1e-6, `${item.id}: expands homologously on clock (${g2026.toFixed(4)} -> ${g2226.toFixed(4)})`);

  // Verify reduced motion holds expansion frozen when clock advances further.
  stage.tMs = Date.UTC(2426, 0, 1);
  hero.frame({ look: 'film', reduced: true });
  check(Math.abs(hero.group.userData.growth - g2226) < 1e-9, `${item.id}: pauses expansion under prefers-reduced-motion`);

  // Verify card copy and honesty clause integration.
  const clause = honestyClause(record);
  check(typeof clause === 'string' && clause.includes('Not yet reviewed by an astronomer'), `${item.id}: honestyClause includes hero attribution`);
  const copyRows = COPY[item.copyKey] && COPY[item.copyKey].rows && COPY[item.copyKey].rows[item.recordId];
  check(Array.isArray(copyRows) && copyRows.length >= 4, `${item.id}: COPY.${item.copyKey}.rows['${item.recordId}'] has ${copyRows && copyRows.length} rows`);

  hero.dispose();
}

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
  check(Math.abs(dwarfSpinAngle(look, quarterMs) - Math.PI / 2) < 1e-6, `${id}: dwarfSpinAngle at 1/4 period is pi/2`);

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
