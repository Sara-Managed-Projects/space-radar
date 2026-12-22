// tests/test_stages_d6.mjs -- the spent stages of collection D6 (tools/stage-builder/stages_d6.py, data/familyroutes.js, registry/models.yaml):
// the `visual` layer's rocket bodies that still wore the generic stage (Ariane 4 H10, Agena D, Titan IV core second stage, Soyuz Blok I, LVM3
// C25) and their siblings in the debris field (Titan IV Centaur, GSLV Mk II CUS), routed by catalogue number from data/familyroutes.js `STAGES`
// (late, off the boot graph) like D3 to D5. One catalogue name covers several stages (GSLV R/B: the CUS or the LVM3's C25; SL-4 R/B: the Soyuz-U's
// or the Soyuz-2.1b's Blok I), so each number was matched to its stage by GCAT. Held here: each listed number wears its own stage at its row's
// length, each row is built from dimensions with its OURS numbers, mirror pass and coplanar check said, the D6 lists hold exactly the numbers
// the rows count, the Orion 38 fourth stages of the Minotaur I and the Taurus wear the Pegasus third stage under their own names, the stages
// left out keep the generic stage, and NO CATALOGUE NUMBER IS ON TWO LISTS anywhere in data/familyroutes.js (FAMILIES and STAGES).
//
//   node tests/test_stages_d6.mjs
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const { realModelFor, unpackNorads } = await import(pathToFileURL(join(ROOT, 'site/js/scene/realmodels.js')).href);
await (await import(pathToFileURL(join(ROOT, 'site/js/scene/sourcedtables.js')).href)).familyRoutesReady;
const { STAGES, FAMILIES } = await import(pathToFileURL(join(ROOT, 'site/js/data/familyroutes.js')).href);
// Collection D7's rows (models/layers-10, from the row of ariane1-h8 on) are held by tests/test_stages_d7.mjs; this test counts the rows before them.
const D7_AT = STAGES.findIndex(([id]) => id === 'ariane1-h8');
const BEFORE_D7 = D7_AT < 0 ? STAGES : STAGES.slice(0, D7_AT);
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
const rb = (norad, name, klass = 'rocket') => realModelFor({ id: `sat-${norad}`, name, klass, layer: 'active', meta: { noradId: norad } });

const WANT = [
  // [catalogue name, NORAD (in orbit, CelesTrak 20 Dec 2026), file, length_m in the row, numbers on the list]
  ['ARIANE 40 R/B', 20443, 'ariane4-h10.glb', 12.1, 43], ['ARIANE 44L+3 R/B', 23732, 'ariane4-h10.glb', 12.1, 43],
  ['IDEFIX & ARIANE 42P R/B', 27422, 'ariane4-h10.glb', 12.1, 43],
  ['THOR AGENA D R/B', 733, 'agena-d.glb', 6.3, 31], ['TITAN 34B R/B', 7688, 'agena-d.glb', 6.3, 31], ['ATLAS AGENA R/B', 27785, 'agena-d.glb', 6.3, 31],
  ['TITAN 4B R/B', 26474, 'titan4-stage2.glb', 9.9, 2],
  ['TITAN 4B CENTAUR R/B', 25009, 'centaur-t.glb', 9.0, 13], ['TITAN 4 CENTAUR R/B', 22989, 'centaur-t.glb', 9.0, 13],
  ['GSLV R/B', 56760, 'gslv-cus.glb', 10.05, 6],
  ['GSLV R/B', 54149, 'lvm3-c25.glb', 13.75, 2], ['LVM3 R/B', 67233, 'lvm3-c25.glb', 13.75, 2],
  ['SL-4 R/B', 39679, 'soyuz-blok-i.glb', 6.75, 1],
  ['SL-4 R/B', 68753, 'soyuz2-blok-i.glb', 6.76, 1],
];
const D6 = ['ariane4-h10', 'agena-d', 'titan4-stage2', 'centaur-t', 'gslv-cus', 'lvm3-c25', 'soyuz-blok-i', 'soyuz2-blok-i'];
const yaml = readFileSync(join(ROOT, 'registry/models.yaml'), 'utf8');
const lists = {};
for (const [id, , , , packed] of BEFORE_D7) (lists[id] ||= []).push(...unpackNorads(packed));
for (const [name, norad, file, len, count] of WANT) {
  const id = file.replace('.glb', '');
  const got = rb(norad, name);
  check(got && got.file === file && got.build === 'stage' && got.colour === 'rocket' && got.made === 'dimensions' && got.axes === 'app' && !got.generic, `${name} (${norad}) wears ${file} as a stage built from dimensions: ${JSON.stringify(got)}`);
  const row = yaml.split('\n').find((l) => l.includes(`file: site/models/${file},`));
  const m = row && /length_m: ([0-9.]+),/.exec(row);
  check(!!row && row.includes('kind: built-from-dimensions') && row.includes('class: rocket') && row.includes('budget_tris: 20000') && row.includes('look: pbr') && m && Number(m[1]) === len, `${file}: a built-from-dimensions rocket row, look pbr, cap 20000, length_m ${len}`);
  check(!!row && row.includes('OURS') && row.includes('No mirror pass was run') && row.includes('Clean under tools/stage-builder/coplanar.py') && row.includes(`a NORAD list of the ${count} in orbit`) && row.includes('GCAT'), `${file}: its row says what is OURS, the mirror pass, the coplanar check, GCAT and its ${count} numbers`);
  check((lists[id] || []).length === count, `${id}: ${count} numbers on its list, found ${(lists[id] || []).length}`);
  const dia = row && /diameter_m: ([0-9.]+),/.exec(row);
  const want = Math.max(len, dia ? Number(dia[1]) : 0);
  const longest = glbLongest(join(ROOT, 'site/models', file));
  check(longest && Math.abs(longest - want) / want < 0.1, `${file}'s longest side is ${longest && longest.toFixed(2)} m in the file against ${want} m in its row`);
}
// THE ORION 38 FOURTH STAGES of the Minotaur I and the Taurus wear the Pegasus third stage they reuse, under their own names; so does the
// Pegasus third stage catalogued as APEX R/B; and the SL-6 R/B that GCAT names Blok-2BL wears the Molniya fourth stage.
for (const [name, norad, file, re] of [['MINOTAUR R/B', 26066, 'pegasus-stage3.glb', /Minotaur I fourth stage/], ['MINOTAUR 1 R/B', 48849, 'pegasus-stage3.glb', /Minotaur I fourth stage/],
  ['TAURUS R/B', 26103, 'pegasus-stage3.glb', /Taurus fourth stage/], ['APEX R/B', 23198, 'pegasus-stage3.glb', /APEX R\/B/], ['SL-6 R/B', 23753, 'molniya-blok-l.glb', /Blok 2BL/]]) {
  const got = rb(norad, name);
  check(got && got.file === file && got.build === 'stage' && re.test(got.name || ''), `${name} ${norad} wears ${file} under its own name: ${JSON.stringify(got)}`);
}
const OWN = new Set(['ariane4-h10.glb', 'agena-d.glb', 'titan4-stage2.glb', 'centaur-t.glb', 'gslv-cus.glb', 'lvm3-c25.glb', 'soyuz-blok-i.glb', 'soyuz2-blok-i.glb']);
// THE STAGES LEFT OUT (they kept the generic stage until collection D7): the Ariane 3 H10 (another equipment bay) and the Agena B, a payload GCAT finds under THOR AGENA D R/B,
// an apogee motor under ATLAS AGENA R/B(2), the Minotaur IV fourth stage on its 2.3 m guidance ring and Taurus 3's, a TITAN 4 R/B GCAT has reentered.
for (const [name, norad] of [['ARIANE 3 R/B', 15388], ['ATLAS AGENA B R/B', 222], ['THOR AGENA D R/B', 727], ['ATLAS AGENA R/B(2)', 15422],
  ['MINOTAUR 4 R/B', 37228], ['TAURUS R/B', 25490]]) {  // TITAN 4 R/B 20642 (reentered in GCAT, in orbit in CelesTrak) wears titan4-stage2.glb from collection D7
  const got = rb(norad, name);
  // since collection D7 (tests/test_stages_d7.mjs) each wears a file or form of its own: here, only that it wears none of this collection's files
  check(got && got.build === 'stage' && !OWN.has(got.file), `${name} (${norad}) wears none of this collection's files: ${JSON.stringify(got)}`);
}
// NO NUMBER ON TWO LISTS: across every family and stage row of data/familyroutes.js (a second row would never be reached: the first wins).
const owner = new Map();
for (const [id, , , , packed] of FAMILIES.concat(STAGES)) {
  for (const n of unpackNorads(packed)) {
    check(!owner.has(n), `${n} is on two lists: ${owner.get(n)} and ${id}`);
    if (!owner.has(n)) owner.set(n, id);
  }
}
let listed = 0;
for (const id of D6) {
  for (const n of lists[id] || []) {
    listed++;
    const got = rb(n, 'ANY NAME');
    check(got && got.file === `${id}.glb` && got.build === 'stage', `${n} wears ${id}.glb by number: ${JSON.stringify(got)}`);
  }
}
if (problems.length) {
  console.error(problems.map((p) => `FAIL ${p}`).join('\n'));
  process.exit(1);
}
console.log(`ok: ${listed} catalogue numbers on the eight D6 stage lists, each on its own file at its row's length; the Minotaur I, Taurus and APEX Orion 38 stages wear the Pegasus third stage and the Blok 2BL the Molniya fourth stage under their own names; the stages left out wear none of D6's files; ${owner.size} numbers in data/familyroutes.js, none on two lists`);
