// tests/test_stages_d7.mjs -- the spent stages of collection D7 (tools/stage-builder/stages_d7.py, data/familyroutes.js, registry/models.yaml):
// every rocket body in orbit that still wore the generic stage after collection D6, each number matched to its stage by GCAT and routed from
// data/familyroutes.js `STAGES` (late, off the boot graph). Held here: the stages built from published dimensions (Ariane 1 H8, Ariane 2/3 H10,
// Agena B, Minotaur IV fourth stage, Centaur D-1T, Centaur II, S-IVB) each wear their own file at their row's length with OURS, mirror-pass and
// coplanar words; the illustrative forms are registry kind illustrative, origin built, worn as generic ('the kind of thing'), and the rows that
// say no picture is public carry made 'form' and a card name that starts 'a ...' and says 'form'; every number on a D7 row wears that row's
// file; FREGAT R/B 101574 (GCAT: a Soyuz-2.1b Blok I) wears the Soyuz-2.1b Blok I while the other FREGAT R/B keep the Fregat; the GSLV CUS's aft
// skirt no longer hides the CE-7.5; and NO CATALOGUE NUMBER IS ON TWO LISTS anywhere in data/familyroutes.js.
//
//   node tests/test_stages_d7.mjs
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const { realModelFor, unpackNorads } = await import(pathToFileURL(join(ROOT, 'site/js/scene/realmodels.js')).href);
await (await import(pathToFileURL(join(ROOT, 'site/js/scene/sourcedtables.js')).href)).familyRoutesReady;
const { STAGES, FAMILIES } = await import(pathToFileURL(join(ROOT, 'site/js/data/familyroutes.js')).href);
const D7_AT = STAGES.findIndex(([id]) => id === 'ariane1-h8');
const D8_AT = STAGES.findIndex(([id]) => id === 'centaur-v');   // collection D8 (tests/test_stages_d8.mjs) follows
const D7_ROWS = D7_AT < 0 ? [] : STAGES.slice(D7_AT, D8_AT < 0 ? undefined : D8_AT);
const FROM_D7 = D7_AT < 0 ? [] : STAGES.slice(D7_AT);           // a form's numbers, D8's Lijian-2 row on the medium liquid form included
const problems = [];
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
const check = (ok, msg) => { if (!ok) problems.push(msg); };
const rb = (norad, name, klass = 'rocket') => realModelFor({ id: `sat-${norad}`, name, klass, layer: 'debris-field', meta: { noradId: norad } });
const yaml = readFileSync(join(ROOT, 'registry/models.yaml'), 'utf8');
const rowOf = (file) => yaml.split('\n').find((l) => l.includes(`file: site/models/${file},`));
check(D7_ROWS.length > 0, 'the D7 rows start at ariane1-h8');

// THE BUILDS: [catalogue name, NORAD (in orbit, CelesTrak 20 Dec 2026), file, length_m in the row, numbers on the file's D7 lists]
const WANT = [
  ['ARIANE 1 R/B', 15876, 'ariane1-h8.glb', 10.5, 2],
  ['ARIANE 2 R/B', 19122, 'ariane23-h10.glb', 11.29, 8], ['ARIANE 3 R/B', 15388, 'ariane23-h10.glb', 11.29, 8],
  ['ATLAS AGENA B R/B', 222, 'agena-b.glb', 7.2, 10], ['THOR AGENA B R/B', 741, 'agena-b.glb', 7.2, 10],
  ['MINOTAUR 4 R/B', 37228, 'minotaur4-stage4.glb', 2.5, 4], ['MINOTAUR 4 R/B', 45877, 'minotaur4-stage4.glb', 2.5, 4],
  ['MINOTAUR 4 R/B', 63598, 'minotaur4-stage4.glb', 2.5, 4], ['MINOTAUR 4 R/B', 68631, 'minotaur4-stage4.glb', 2.5, 4],
  ['TITAN 3E CENTAUR R/B', 8111, 'centaur-d1t.glb', 9.6, 5], ['TITAN 3E CENTAUR R/B(1)', 10272, 'centaur-d1t.glb', 9.6, 5],
  ['ATLAS 2AS CENTAUR R/B', 26636, 'centaur-2.glb', 10.1, 21], ['ATLAS 2 CENTAUR R/B', 21804, 'centaur-2.glb', 10.1, 21],
  ['SATURN 5 R/B', 4226, 's-ivb.glb', 18.74, 5],
];
const lists = {};
for (const [id, , , , packed] of FROM_D7) (lists[id] ||= []).push(...unpackNorads(packed));
for (const [name, norad, file, len, count] of WANT) {
  const id = file.replace('.glb', '');
  const got = rb(norad, name);
  check(got && got.file === file && got.build === 'stage' && got.colour === 'rocket' && got.made === 'dimensions' && got.axes === 'app' && !got.generic, `${name} (${norad}) wears ${file} as a stage built from dimensions: ${JSON.stringify(got)}`);
  const row = rowOf(file);
  const m = row && /length_m: ([0-9.]+),/.exec(row);
  check(!!row && row.includes('kind: built-from-dimensions') && row.includes('class: rocket') && row.includes('budget_tris: 20000') && row.includes('look: pbr') && m && Number(m[1]) === len, `${file}: a built-from-dimensions rocket row, look pbr, cap 20000, length_m ${len}`);
  check(!!row && row.includes('OURS') && row.includes('No mirror pass was run') && row.includes('Clean under tools/stage-builder/coplanar.py') && row.includes(`a NORAD list of the ${count} in orbit`) && row.includes('GCAT'), `${file}: its row says what is OURS, the mirror pass, the coplanar check, GCAT and its ${count} numbers`);
  check((lists[id] || []).length === count, `${id}: ${count} numbers on its D7 lists, found ${(lists[id] || []).length}`);
  const longest = glbLongest(join(ROOT, 'site/models', file));
  check(longest && Math.abs(longest - len) / len < 0.1, `${file}'s longest side is ${longest && longest.toFixed(2)} m in the file against ${len} m in its row`);
}

// THE FORMS: an illustrative row each, worn as generic; 'form' rows say so in the card's name.
const FORMS = ['soz-motor-form', 'dnepr-stage3-form', 'yz-form', 'burner2-form', 'star37-form', 'delta-dsv3-form', 'haps-form', 'kick-small-form',
  'kick-large-form', 'liquid-small-form', 'liquid-medium-form', 'liquid-large-form', 'iabs-form', 'adapter-form', 'small-piece-form'];
for (const id of FORMS) {
  const row = rowOf(`${id}.glb`);
  check(!!row && row.includes('kind: illustrative') && row.includes('origin: built') && row.includes('class: rocket') && row.includes('budget_tris: 20000') && row.includes('OURS') && row.includes('No mirror pass was run') && row.includes('Clean under tools/stage-builder/coplanar.py') && row.includes(`a NORAD list of the ${(lists[id] || []).length} in orbit`), `${id}: an illustrative, built rocket row with OURS, mirror pass, coplanar check and its ${(lists[id] || []).length} numbers`);
  const m = row && /length_m: ([0-9.]+), diameter_m: ([0-9.]+),/.exec(row);
  const want = m ? Math.max(Number(m[1]), Number(m[2])) : 0;
  const longest = glbLongest(join(ROOT, 'site/models', `${id}.glb`));
  // jets and boxes stand out of a form's frame by up to a fifth
  check(want && Math.abs(longest - want) / want < 0.2, `${id}.glb's longest side is ${longest.toFixed(2)} m against ${want} m in its row`);
}
for (const [id, name, made, generic] of D7_ROWS) {
  if (id.endsWith('-form')) {
    check(FORMS.includes(id) && generic === 1 && (made === 'form' || made === ''), `${id} (${name}): a form row is generic, made 'form' or no sentence`);
    if (made === 'form') check(/^an? /.test(name) && /form/.test(name), `${id}: the card of a form says 'a ...' and 'form': ${name}`);
  } else check(made === 'dimensions', `${id}: a row on a built file is made 'dimensions'`);
}
// EVERY NUMBER ON A D7 ROW wears that row's file (none is caught by an earlier route), and forms are generic.
let listed = 0;
for (const [id, , made, generic, packed] of D7_ROWS) {
  for (const n of unpackNorads(packed)) {
    listed++;
    const got = rb(n, 'ANY NAME');
    check(got && got.file === `${id}.glb` && got.build === 'stage' && !!got.generic === (generic === 1), `${n} wears ${id}.glb by number (generic ${generic}): ${JSON.stringify(got)}`);
  }
}
// THE FREGAT FIX: GCAT names FREGAT R/B 101574 a Soyuz-2.1b Blok I (2026-275, 'Blok-I 14S54'); the other FREGAT R/B keep the Fregat.
{
  const got = rb(101574, 'FREGAT R/B');
  check(got && got.file === 'soyuz2-blok-i.glb' && got.made === 'dimensions' && !got.generic, `FREGAT R/B 101574 wears the Soyuz-2.1b Blok I: ${JSON.stringify(got)}`);
  for (const n of [100461, 101319]) {
    const f = rb(n, 'FREGAT R/B');
    check(f && f.file === 'fregat.glb', `FREGAT R/B ${n} (GCAT: a Fregat) keeps the Fregat: ${JSON.stringify(f)}`);
  }
}
// THE ORION 38 SPLIT: the Minotaur IV ISA (42925, no guidance ring by GCAT) wears the Pegasus third stage, Taurus 1's too; Taurus 3's a form.
check((rb(42925, 'MINOTAUR R/B') || {}).file === 'pegasus-stage3.glb', 'MINOTAUR R/B 42925 (Minotaur IV ISA) wears the Pegasus third stage');
check((rb(23032, 'TAURUS R/B') || {}).file === 'pegasus-stage3.glb', 'TAURUS R/B 23032 (Taurus 1) wears the Pegasus third stage');
check((rb(25490, 'TAURUS R/B') || {}).file === 'kick-large-form.glb', 'TAURUS R/B 25490 (Taurus 3) wears the large kick-motor form');
// THE CUS FIX: the GSLV CUS's aft skirt starts above the CE-7.5's bell (stages_d6.py gslv_cus: the skirt from YS 1.95 m), so the engine shows.
{
  const src = readFileSync(join(ROOT, 'tools/stage-builder/stages_d6.py'), 'utf8');
  const fn = src.slice(src.indexOf('def gslv_cus'), src.indexOf('\ndef ', src.indexOf('def gslv_cus') + 5));
  const ys = /YS = ([0-9.]+)/.exec(fn);
  check(ys && Number(ys[1]) >= 1.5, `gslv_cus: the aft skirt starts at ${ys && ys[1]} m, above the CE-7.5's bell`);
}
// NO NUMBER ON TWO LISTS.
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
console.log(`ok: ${listed} catalogue numbers on ${D7_ROWS.length} D7 stage rows, each wearing its row's file; ${WANT.length} names and numbers on the seven builds at their rows' lengths; ${FORMS.length} illustrative forms; FREGAT R/B 101574 wears the Soyuz-2.1b Blok I; the CUS's skirt opens on its engine; ${owner.size} numbers in data/familyroutes.js, none on two lists`);
