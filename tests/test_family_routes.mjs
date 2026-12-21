// test_family_routes: the families routed by catalogue number from site/js/data/familyroutes.js (models/cn-gov, 21 Dec 2026).
//
// Holds the table to what its head promises: every key is a registry/models.yaml real_models row whose file is on disc; every entry
// says how it was made (`made` is one of the card's sentences, the row's `honesty:` that sentence); a family form (`generic: true`)
// is named as a kind ("a ..." / "an ..."); no number is under two keys; no number takes a route realmodels.js already names; and, once
// scene/sourcedtables.js has run, realModelFor() gives each number its family's file, in the app's axes, as a satellite. The table is
// not in the boot graph (tests/test_boot_diet.mjs lists it with scene/sourcedtables.js).
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const at = (p) => import(pathToFileURL(join(ROOT, p)).href);
const problems = [];
const check = (ok, why) => { if (!ok) problems.push(why); };

const RM = await at('site/js/scene/realmodels.js');
const before = new Set(Object.keys(RM.REAL_MODELS.norad).map(Number));
const FAM = await at('site/js/data/familyroutes.js');
await at('site/js/scene/sourcedtables.js');
const { COPY } = await at('site/js/copy/en.js');
const made = (COPY.drawing && COPY.drawing.objectMade) || {};

const yaml = readFileSync(join(ROOT, 'registry/models.yaml'), 'utf8');
const rowOf = (id) => {
  const line = (yaml.match(new RegExp(`^ {2}- \\{id: ${id}, file: site/models/[^\\n]*`, 'm')) || [])[0];
  if (!line) return null;
  const file = (line.match(/file: site\/models\/([\w.-]+\.glb)/) || [])[1];
  const honesty = (line.match(/honesty: "([^"]*)"/) || [])[1] || null;
  return { file, honesty, illustrative: /kind: illustrative, origin: built/.test(line) };
};

const seen = new Map();
let numbers = 0;
check(Object.keys(FAM.FAMILY_FILES).length > 0, 'FAMILY_FILES is empty');
for (const [id, entry] of Object.entries(FAM.FAMILY_FILES)) {
  const row = rowOf(id);
  check(row, `${id}: no registry/models.yaml real_models row with that id`);
  check(entry.file === `${id}.glb`, `${id}: its file is ${entry.file}, not ${id}.glb (the key is the row's id)`);
  if (row) check(row.file === entry.file, `${id}: the row's file is ${row.file}, the table's ${entry.file}`);
  check(existsSync(join(ROOT, 'site/models', entry.file)), `${id}: site/models/${entry.file} is not on disc`);
  if (row && row.illustrative) {
    // an illustrative form (kind: illustrative, origin: built): nothing shows the craft, so the card says `form` (COPY.drawing.objectMade.form) and that it is the kind of thing
    check(entry.made === 'form' && entry.generic === true && typeof made.form === 'string', `${id}: an illustrative form says made: 'form' and is \`generic\` (${JSON.stringify(entry)})`);
  } else {
    check(typeof made[entry.made] === 'string', `${id}: made ${JSON.stringify(entry.made)} is not one of the card's sentences`);
    if (row) check(made[entry.made] === row.honesty, `${id}: made ${entry.made} prints "${made[entry.made]}", the row's honesty is "${row.honesty}"`);
  }
  check(typeof entry.name === 'string' && entry.name.length > 1, `${id}: no name`);
  if (entry.generic) check(/^an? /.test(entry.name), `${id}: a family form's name says a kind ("a ..."): ${entry.name}`);
  check(Array.isArray(FAM.FAMILY_NORADS[id]) && FAM.FAMILY_NORADS[id].length > 0, `${id}: no numbers in FAMILY_NORADS`);
}
for (const [id, list] of Object.entries(FAM.FAMILY_NORADS)) {
  check(FAM.FAMILY_FILES[id], `FAMILY_NORADS.${id} has no FAMILY_FILES entry`);
  for (const n of list) {
    numbers++;
    check(Number.isInteger(n) && n > 0, `${id}: ${n} is not a catalogue number`);
    check(!seen.has(n), `${n} is under ${seen.get(n)} and ${id}`);
    seen.set(n, id);
    check(!before.has(n), `${n} (${id}) already has a route in scene/realmodels.js: one number, one route`);
    const got = RM.realModelFor({ id: `sat-${n}`, name: 'ANY NAME', klass: 'satellite', layer: 'active', meta: { noradId: n } });
    const want = FAM.FAMILY_FILES[id] || {};
    check(got && got.file === want.file && got.axes === 'app' && got.colour === 'satellite' && got.made === want.made && !!got.generic === !!want.generic,
      `${n} (${id}) wears ${want.file} from realModelFor: ${JSON.stringify(got)}`);
  }
}
// the table is read after the boot graph, never by realmodels.js itself
check(!/familyroutes/.test(readFileSync(join(ROOT, 'site/js/scene/realmodels.js'), 'utf8')), 'scene/realmodels.js imports data/familyroutes.js: it belongs with scene/sourcedtables.js, outside the boot graph');

if (problems.length) {
  console.error(`family routes: ${problems.length} problem(s)\n  ` + problems.join('\n  '));
  process.exit(1);
}
console.log(`family routes ok: ${Object.keys(FAM.FAMILY_FILES).length} files, ${numbers} catalogue numbers, each worn by its family's file and by no other route`);
