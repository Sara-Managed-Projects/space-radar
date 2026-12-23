// tests/test_stages_d9.mjs -- the spent stages of collection D9 (tools/stage-builder/stages_d9.py, data/familyroutes.js, registry/models.yaml):
// the kick and apogee motors that wore the D7 size-class forms (kick-small-form, kick-large-form), and three rocket bodies that wore a near
// relative's file. Held here: the eight builds from published dimensions (the Star 24, 26B, 27, 63D and 63F at Northrop Grumman's catalogue
// sizes; the Long March 3 H-8 third stage, the H-II second stage, the Long March 2F second stage) each wear their own file at their row's
// length, with OURS, mirror-pass, coplanar and GCAT words in the row; every number on a D9 row wears that row's file; the motors left on the
// kick forms wear them under a card that names the motor GCAT finds, and the Chinese solid launchers' upper stages under 'form' cards; the
// siblings kept on a relative's file say so in their card; the numbers moved here are off their old rows; and NO CATALOGUE NUMBER IS ON TWO
// LISTS anywhere in data/familyroutes.js (FAMILIES and STAGES).
//
//   node tests/test_stages_d9.mjs
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const { realModelFor, unpackNorads } = await import(pathToFileURL(join(ROOT, 'site/js/scene/realmodels.js')).href);
await (await import(pathToFileURL(join(ROOT, 'site/js/scene/sourcedtables.js')).href)).familyRoutesReady;
const { STAGES, FAMILIES } = await import(pathToFileURL(join(ROOT, 'site/js/data/familyroutes.js')).href);
const D9_AT = STAGES.findIndex(([id]) => id === 'star27');
const D10_AT = STAGES.findIndex(([id]) => id === 'icps');   // collection D10 (tests/test_stages_d10.mjs) follows
const D9_ROWS = D9_AT < 0 ? [] : STAGES.slice(D9_AT, D10_AT < 0 ? undefined : D10_AT);
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };
check(D9_ROWS.length > 0, 'the D9 rows start at star27');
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
for (const [id, , , , packed] of D9_ROWS) (lists[id] ||= []).push(...unpackNorads(packed));
const credit = readFileSync(join(ROOT, 'CREDITS.md'), 'utf8');

// THE BUILDS: [file, length_m and diameter_m in the row, its numbers by GCAT (CelesTrak 20 Dec 2026, no decay date), the ones worn as 'the kind of thing']
const WANT = [
  ['star24.glb', 1.029, 0.622, [8599, 8822], []],
  ['star26b.glb', 0.841, 0.663, [5556, 5904, 6276, 6788, 7219, 7412, 7817], []],
  ['star27.glb', 1.237, 0.693, [11970, 14069, 20317, 22266, 23524, 26376, 28520, 33521, 59985, 15596, 33404], [15596, 33404]],
  ['star63d.glb', 1.778, 1.6, [16295, 16483, 20404], []],
  ['star63f.glb', 2.71, 1.603, [22089, 23229], []],
  ['cz3-h8.glb', 10.36, 2.25, [14900, 16528, 20474, 20559], []],
  ['h2-stage2.glb', 11.0, 4.0, [22980, 23523, 24279], []],
  ['cz2f-stage2.glb', 15.52, 3.35, [67690], []],
];
for (const [file, len, dia, norads, generic] of WANT) {
  const id = file.replace('.glb', '');
  for (const norad of norads) {
    const got = rb(norad, 'ANY NAME');
    const g = generic.includes(norad);
    check(got && got.file === file && got.build === 'stage' && got.colour === 'rocket' && got.made === 'dimensions' && got.axes === 'app' && !!got.generic === g,
      `${norad} wears ${file} as a stage built from dimensions${g ? ', the kind of thing' : ''}: ${JSON.stringify(got)}`);
  }
  check(JSON.stringify((lists[id] || []).slice().sort((a, b) => a - b)) === JSON.stringify(norads.slice().sort((a, b) => a - b)),
    `${id}: its D9 list is ${norads.join(', ')}, found ${(lists[id] || []).join(', ')}`);
  const row = rowOf(file);
  const m = row && /length_m: ([0-9.]+), diameter_m: ([0-9.]+),/.exec(row);
  check(!!row && row.includes('kind: built-from-dimensions') && row.includes('origin: built') && row.includes('class: rocket') && row.includes('budget_tris: 20000') && row.includes('look: pbr') && m && Number(m[1]) === len && Number(m[2]) === dia,
    `${file}: a built-from-dimensions rocket row, look pbr, cap 20000, ${len} m by ${dia} m`);
  check(!!row && row.includes('OURS') && row.includes('No mirror pass was run') && row.includes('Clean under tools/stage-builder/coplanar.py') && row.includes(`a NORAD list of the ${norads.length} in orbit`) && row.includes('GCAT') && row.includes('stages_d9.py') && row.includes('(collection D9)'),
    `${file}: its row says what is OURS, the mirror pass, the coplanar check, GCAT, stages_d9.py and its ${norads.length} numbers`);
  if (id.startsWith('star')) check(!!row && row.includes('Northrop Grumman Propulsion Products Catalog'), `${file}: its row cites the maker's catalogue`);
  const longest = glbLongest(join(ROOT, 'site/models', file));
  check(longest && Math.abs(longest - Math.max(len, dia)) / Math.max(len, dia) < 0.05, `${file}'s longest side is ${longest && longest.toFixed(2)} m in the file against ${Math.max(len, dia)} m in its row`);
  check(credit.includes(`| \`${file}\``), `${file}: a CREDITS.md row`);
}
for (const [id, name, made, generic] of D9_ROWS) {
  check(/^an? /.test(name), `${id}: a D9 card says 'a ...': ${name}`);
  if (id.endsWith('-form')) check(generic === 1 && (made === '' || (made === 'form' && /form/.test(name))), `${id} (${name}): a D9 form row is generic; made 'form' only with 'form' in its card`);
  else check(made === 'dimensions' && (generic === 0 || /drawn as/.test(name)), `${id}: a D9 row on a built file is made 'dimensions', and 'the kind of thing' only when its card says what it is drawn as: ${name}`);
}

// EVERY NUMBER ON A D9 ROW wears that row's file (none is caught by an earlier route).
let listed = 0;
for (const [id, name, , generic, packed] of D9_ROWS) {
  for (const n of unpackNorads(packed)) {
    listed++;
    const got = rb(n, 'ANY NAME');
    check(got && got.file === `${id}.glb` && got.build === 'stage' && !!got.generic === (generic === 1) && got.name === name, `${n} wears ${id}.glb by number as '${name}': ${JSON.stringify(got)}`);
  }
}

// THE MOTORS LEFT ON THE KICK FORMS: a card that names what GCAT finds; the Chinese solid launchers' upper stages, whose length is not published, as forms.
const NAMED = [
  [9998, /SVM-5/], [13907, /SVM-6/], [20837, /MAGE 1/], [25611, /Fengyun-2/], [21052, /ATS-5/], [29000, /FW-5/], [8752, /SOLRAD/], [15465, /KM/],
  [1805, /Diamant/], [15390, /Leasat/], [20344, /Leasat/], [23725, /FG-46/], [39255, /Epsilon/], [25388, /M-V/], [5126, /M-4S/], [22197, /MAGE 1S/], [22562, /Start/],
];
for (const [n, re] of NAMED) {
  const got = rb(n, 'ANY NAME');
  check(got && /^kick-(small|large)-form\.glb$/.test(got.file) && got.generic && re.test(got.name || ''), `${n} wears a kick form under a card naming its motor (${re}): ${JSON.stringify(got)}`);
}
for (const n of [43161, 43872, 58507, 68690, 64093, 66411, 69102, 101554, 101691, 68205, 100138, 100710]) {
  const got = rb(n, 'ANY NAME');
  check(got && got.file === 'kick-large-form.glb' && got.generic && got.made === 'form' && /form/.test(got.name || ''), `${n}, a Chinese solid launcher's upper stage, wears the large kick form as a form: ${JSON.stringify(got)}`);
}
for (const [f, n] of [['kick-small-form', 43], ['kick-large-form', 33]]) { // layers-20 moved the Waxwing (5581) to its own file
  const all = STAGES.filter(([id]) => id === f).flatMap(([, , , , packed]) => unpackNorads(packed));
  check(all.length === n, `${f}: ${n} numbers on its lists, found ${all.length}`);
  check((rowOf(`${f}.glb`) || '').includes(`a NORAD list of the ${n} in orbit`), `${f}: its row counts ${n}`);
}

// THE SIBLINGS KEPT ON A RELATIVE'S FILE: the card says what it is drawn as.
for (const [n, file, re, generic] of [
  [33059, 'blok-dm.glb', /Blok DM-SLB.*drawn as Proton's/, false], [22138, 'ius-stage1.glb', /Transfer Orbit Stage.*drawn as the IUS first stage/, true],
  [20669, 'ius-stage1.glb', /Orbus 21S.*drawn as the IUS first stage/, true], [20713, 'centaur-d.glb', /Centaur I, drawn as the Centaur D-1A/, true],
  [23440, 'breezem-core.glb', /Breeze-K.*drawn as the Breeze-KM/, true], [28538, 'atlas5-centaur.glb', /Atlas IIIB.*drawn as the Atlas V Centaur/, true],
  [42925, 'pegasus-stage3.glb', /drawn as the Pegasus third stage/, true]]) {
  const got = rb(n, 'ANY NAME');
  check(got && got.file === file && re.test(got.name || '') && !!got.generic === generic, `${n} wears ${file} under a card that says so (${re}): ${JSON.stringify(got)}`);
}
// MOVED OFF THEIR OLD ROWS: the H-8, H-II and Long March 2F second stages, the Star 63s and the Burner IIA no longer wear their old files.
for (const [n, old] of [[14900, 'cz3-stage3'], [22980, 'h2a-stage2'], [67690, 'cz2c-stage2'], [16295, 'kick-large-form'], [5556, 'kick-small-form'], [11970, 'kick-small-form']]) {
  check(!STAGES.some(([f, , , , packed]) => f === old && unpackNorads(packed).includes(n)), `${n} is off ${old}`);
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
console.log(`ok: ${listed} catalogue numbers on ${D9_ROWS.length} D9 stage rows, each wearing its row's file and card; ${WANT.length} builds at their rows' lengths; ${NAMED.length} motors named on the kick forms and 12 Chinese upper stages as forms; 7 siblings with honest cards; ${owner.size} numbers in data/familyroutes.js (FAMILIES and STAGES), none on two lists`);
