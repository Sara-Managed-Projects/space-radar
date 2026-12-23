// tests/test_stages_d10.mjs -- the spent stages of collection D10 (tools/stage-builder/stages_d10.py, data/familyroutes.js, registry/models.yaml):
// the liquid upper stages that still wore the D7 size-class forms (liquid-small-form, liquid-medium-form, liquid-large-form). Held here: the four
// builds (the SLS ICPS with its Orion stage adapter and the H-I second stage from published dimensions, the Zhuque-2E second stage at GCAT's
// 12.0 m by 3.4 m, and the Black Arrow's Waxwing, layers-20) and the two forms at their published size
// (the Long March 6 third stage, the Volga) each wear their own file at their row's size, with OURS, mirror-pass, coplanar, GCAT and paid_ok
// words in the row; every number on a D10 row wears that row's file and card; the stages whose size is not published stay on the liquid forms
// under a card that names the stage and says it is a form; the numbers moved here are off the generic form rows; and NO CATALOGUE NUMBER IS ON
// TWO LISTS anywhere in data/familyroutes.js (FAMILIES and STAGES).
//
//   node tests/test_stages_d10.mjs
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const { realModelFor, unpackNorads } = await import(pathToFileURL(join(ROOT, 'site/js/scene/realmodels.js')).href);
await (await import(pathToFileURL(join(ROOT, 'site/js/scene/sourcedtables.js')).href)).familyRoutesReady;
const { STAGES, FAMILIES } = await import(pathToFileURL(join(ROOT, 'site/js/data/familyroutes.js')).href);
const D10_AT = STAGES.findIndex(([id]) => id === 'icps');
const D10_ROWS = D10_AT < 0 ? [] : STAGES.slice(D10_AT);
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };
check(D10_ROWS.length > 0, 'the D10 rows start at icps');
/** The longest side of a .glb in metres: every node's scale times its mesh's position bounds (min/max of the accessor). */
function glbLongest(path) {
  const b = readFileSync(path);
  const len = b.readUInt32LE(12);
  const j = JSON.parse(b.slice(20, 20 + len).toString('utf8'));
  const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
  for (const node of j.nodes || []) {
    if (node.mesh === undefined) continue;
    const sc = node.scale || [1, 1, 1], tr = node.translation || [0, 0, 0];
    for (const prim of j.meshes[node.mesh].primitives) {
      const acc = j.accessors[prim.attributes.POSITION];
      if (!acc.min || !acc.max) continue;
      const norm = acc.normalized ? ({ 5120: 127, 5122: 32767, 5121: 255, 5123: 65535 }[acc.componentType] || 1) : 1;
      for (let k = 0; k < 3; k++) {
        lo[k] = Math.min(lo[k], tr[k] + sc[k] * acc.min[k] / norm);
        hi[k] = Math.max(hi[k], tr[k] + sc[k] * acc.max[k] / norm);
      }
    }
  }
  return Math.max(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]);
}
const rb = (norad, name, klass = 'rocket') => realModelFor({ id: `sat-${norad}`, name, klass, layer: 'debris-field', meta: { noradId: norad } });
const yaml = readFileSync(join(ROOT, 'registry/models.yaml'), 'utf8');
const rowOf = (file) => yaml.split('\n').find((l) => l.includes(`file: site/models/${file},`));
const lists = {};
for (const [id, , , , packed] of D10_ROWS) (lists[id] ||= []).push(...unpackNorads(packed));
const credit = readFileSync(join(ROOT, 'CREDITS.md'), 'utf8');

// THE FILES: [file, kind, made, length_m and diameter_m in the row, its numbers by GCAT (CelesTrak 20 Dec 2026, no decay date), the source its row must cite]
const WANT = [
  ['icps.glb', 'built-from-dimensions', 'dimensions', 15.8, 5.4, [54258], /nasa\.gov\/reference\/space-launch-system-interim-cryogenic-propulsion-stage-icps/],
  ['h1-stage2.glb', 'built-from-dimensions', 'dimensions', 10.32, 2.49, [20491], /ja\.wikipedia\.org\/wiki\/H-I/],
  ['cz6-stage3-form.glb', 'illustrative', 'form', 0.786, 2.25, [44784, 49023, 49061], /zh\.wikipedia\.org/],
  ['volga-form.glb', 'illustrative', 'form', 1.025, 2.72, [62905, 68756], /ru\.wikipedia\.org/],
  // layers-20: built at GCAT's size (the maker and Wikipedia publish no length for the stage), its row saying the size is GCAT's
  ['zq2e-stage2.glb', 'built-from-dimensions', 'dimensions', 12.0, 3.4, [69537], /commons\.wikimedia\.org\/wiki\/File:Zhuque-2E\.png/],
  // layers-20 (the gap pass): the Black Arrow's Waxwing third stage, off the small kick form
  ['waxwing.glb', 'built-from-dimensions', 'dimensions', 1.22, 0.69, [5581], /en\.wikipedia\.org\/wiki\/Waxwing_\(rocket_motor\)/],
];
{
  const row = rowOf('zq2e-stage2.glb') || '';
  check(/THE SIZE IS GCAT'S/.test(row) && /at GCAT's size/.test(row) && /Zhuque-2E Y6 Stage 2, 12\.0 m by 3\.4 m/.test(row), "zq2e-stage2.glb: its row says the 12.0 m by 3.4 m size is GCAT's");
  check(/GCAT's size/.test(rb(69537, 'ZHUQUE-2E R/B')?.name || ''), "69537's card says the stage is built at GCAT's size");
  // GCAT's other Zhuque-2E second stages (62113, 64054, 69095, 101070) have re-entered; none is routed
  for (const n of [62113, 64054, 69095, 101070]) check(!STAGES.some(([, , , , packed]) => unpackNorads(packed).includes(n)), `${n} (re-entered) is on no list`);
}
for (const [file, kind, made, len, dia, norads, cites] of WANT) {
  const id = file.replace('.glb', '');
  const form = made === 'form';
  for (const norad of norads) {
    const got = rb(norad, 'ANY NAME');
    check(got && got.file === file && got.build === 'stage' && got.colour === 'rocket' && got.made === made && got.axes === 'app' && !!got.generic === form && (!form || /form at its published size/.test(got.name || '')),
      `${norad} wears ${file} (made ${made}${form ? ', generic, its card saying it is a form at its published size' : ''}): ${JSON.stringify(got)}`);
  }
  check(JSON.stringify((lists[id] || []).slice().sort((a, b) => a - b)) === JSON.stringify(norads.slice().sort((a, b) => a - b)),
    `${id}: its D10 list is ${norads.join(', ')}, found ${(lists[id] || []).join(', ')}`);
  const row = rowOf(file);
  const m = row && /length_m: ([0-9.]+), diameter_m: ([0-9.]+),/.exec(row);
  check(!!row && row.includes(`kind: ${kind}`) && row.includes('origin: built') && row.includes('class: rocket') && row.includes('budget_tris: 20000') && row.includes('look: pbr') && m && Number(m[1]) === len && Number(m[2]) === dia,
    `${file}: a ${kind} rocket row, look pbr, cap 20000, ${len} m by ${dia} m`);
  check(!!row && row.includes('OURS') && row.includes('No mirror pass was run') && row.includes('Clean under tools/stage-builder/coplanar.py') && row.includes(`a NORAD list of the ${norads.length} in orbit`) && row.includes('GCAT') && row.includes('stages_d10.py') && row.includes('(collection D10)') && /paid_ok: true(, paid_why: [a-z-]+)?\}$/.test(row),
    `${file}: its row says what is OURS, the mirror pass, the coplanar check, GCAT, stages_d10.py, its ${norads.length} numbers and paid_ok`);
  check(!!row && cites.test(row), `${file}: its row cites its source (${cites})`);
  check(!!row && !/skyrocket|eoportal/i.test(row), `${file}: its row cites no closed source`);
  const longest = glbLongest(join(ROOT, 'site/models', file));
  check(longest && Math.abs(longest - Math.max(len, dia)) / Math.max(len, dia) < 0.05, `${file}'s longest side is ${longest && longest.toFixed(2)} m in the file against ${Math.max(len, dia)} m in its row`);
  check(credit.includes(`| \`${file}\``), `${file}: a CREDITS.md row`);
}
for (const [id, name, made, generic] of D10_ROWS) {
  check(/^an? /.test(name), `${id}: a D10 card says 'a ...': ${name}`);
  if (id.endsWith('-form')) check(generic === 1 && made === 'form' && /form/.test(name), `${id} (${name}): a D10 form row is generic, made 'form', with 'form' in its card`);
  else check(made === 'dimensions' && generic === 0, `${id}: a D10 row on a built file is made 'dimensions' and not generic`);
}

// EVERY NUMBER ON A D10 ROW wears that row's file and card (none is caught by an earlier route).
let listed = 0;
for (const [id, name, , generic, packed] of D10_ROWS) {
  for (const n of unpackNorads(packed)) {
    listed++;
    const got = rb(n, 'ANY NAME');
    check(got && got.file === `${id}.glb` && got.build === 'stage' && !!got.generic === (generic === 1) && got.name === name, `${n} wears ${id}.glb by number as '${name}': ${JSON.stringify(got)}`);
  }
}

// THE STAGES WHOSE SIZE IS NOT PUBLISHED stay on the liquid forms, under a card naming the stage and saying it is a form.
const LEFT = [
  [69974, 'liquid-large-form', /Long March 10B second stage.*form/],
  [100472, 'liquid-medium-form', /Long March 6C second stage.*form/], [101526, 'liquid-medium-form', /Long March 6C second stage.*form/],
  [35579, 'liquid-small-form', /Falcon 1 second stage.*form/],
];
for (const [n, file, re] of LEFT) {
  const got = rb(n, 'ANY NAME');
  check(got && got.file === `${file}.glb` && got.generic && got.made === 'form' && re.test(got.name || ''), `${n} wears ${file} under a card that names its stage as a form (${re}): ${JSON.stringify(got)}`);
}
// NO GENERIC ROW IS LEFT ON THE LIQUID FORMS: every number on them has a card naming its stage.
for (const f of ['liquid-small-form', 'liquid-medium-form', 'liquid-large-form']) {
  for (const [, name, made] of STAGES.filter(([id]) => id === f)) check(made === 'form' && /stage \(form/.test(name), `${f}: every row names its stage as a form: ${name}`);
}
for (const [f, n] of [['liquid-small-form', 1], ['liquid-medium-form', 4], ['liquid-large-form', 1]]) {
  const all = STAGES.filter(([id]) => id === f).flatMap(([, , , , packed]) => unpackNorads(packed));
  check(all.length === n, `${f}: ${n} numbers on its lists, found ${all.length}`);
  check((rowOf(`${f}.glb`) || '').includes(`a NORAD list of the ${n} in orbit`), `${f}: its row counts ${n}`);
}
// MOVED OFF THE FORMS: the ICPS, the H-I second stage, the Long March 6 third stages and the Volgas.
for (const n of [54258, 20491, 44784, 49023, 49061, 62905, 68756, 69537, 5581]) {
  check(!STAGES.some(([f, , , , packed]) => /^(liquid-(small|medium|large)|kick-small)-form$/.test(f) && unpackNorads(packed).includes(n)), `${n} is off the liquid and kick forms`);
}

// NO NUMBER ON TWO LISTS, across FAMILIES and STAGES.
const owner = new Map();
for (const [id, , , , packed] of FAMILIES.concat(STAGES)) {
  for (const n of unpackNorads(packed)) {
    check(!owner.has(n), `${n} is on two lists: ${owner.get(n)} and ${id}`);
    if (!owner.has(n)) owner.set(n, id);
  }
}
if (problems.length) {
  console.error(problems.map((p) => `FAIL ${p}`).join('\n'));
  process.exit(1);
}
console.log(`ok: ${listed} catalogue numbers on ${D10_ROWS.length} D10 stage rows, each wearing its row's file and card; ${WANT.length} files at their rows' sizes (4 built, the Zhuque-2E at GCAT's size; 2 forms at the published size); ${LEFT.length} stages whose size is not published named on the liquid forms; ${owner.size} numbers in data/familyroutes.js (FAMILIES and STAGES), none on two lists`);
