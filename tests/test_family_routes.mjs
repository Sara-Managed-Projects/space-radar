// test_family_routes: the families routed by catalogue number from site/js/data/familyroutes.js (models/cn-gov, 21 Dec 2026).
//
// Holds the table to what its head promises: every family is a registry/models.yaml real_models row whose file is on disc; every row
// says how it was made (`made` is one of the card's sentences, the row's `honesty:` that sentence; an illustrative form says `form`
// and is generic); a family form (generic) is named as a kind ("a ..." / "an ..."); the numbers are packed ascending; no number is under
// two families; no number takes a route realmodels.js already names; and, once the table is in, realModelFor() gives each number its
// family's file, in the app's axes, as a satellite. And it is fetched late: nothing imports it statically, so neither the boot graph
// nor the idle warm-up (ui/cards.js, scene/models.js and what they import) brings it; scene/realmodels.js wantFamilyRoutes() fetches it,
// called only from inside the first hero's and the first card's code, never at a module's top level in a browser.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const JS = join(ROOT, 'site/js');
const at = (p) => import(pathToFileURL(join(ROOT, p)).href);
const problems = [];
const check = (ok, why) => { if (!ok) problems.push(why); };

const RM = await at('site/js/scene/realmodels.js');
check(!RM.familyRoutesIn(), 'the family routes are in before anything asked for them');
const before = new Set(Object.keys(RM.REAL_MODELS.norad).map(Number));
const FAM = await at('site/js/data/familyroutes.js');
await (await at('site/js/scene/sourcedtables.js')).familyRoutesReady; // in Node, scene/sourcedtables.js fetches the table at once
check(RM.familyRoutesIn(), 'scene/sourcedtables.js in Node did not bring the family routes');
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
const ids = new Set();
let numbers = 0;
check(Array.isArray(FAM.FAMILIES) && FAM.FAMILIES.length > 0, 'FAMILIES is empty');
for (const fam of FAM.FAMILIES) {
  const [id, name, how, generic, packed, prefix, launches] = fam;
  check(fam.length >= 5 && fam.length <= 7 && typeof id === 'string' && typeof packed === 'string', `a family row is [id, name, made, generic, numbers, prefix?, launches?]: ${JSON.stringify(fam).slice(0, 80)}`);
  // models-megacon-4: the optional name prefix and the COSPAR launches it is held to
  if (fam.length >= 6) {
    check(typeof prefix === 'string' && /^[A-Z0-9][A-Z0-9 -]{3,}$/.test(prefix), `${id}: the prefix is a catalogue name's start, in capitals: ${JSON.stringify(prefix)}`);
    if (fam.length === 7) check(typeof launches === 'string' && /^\d{4}-\d{3}( \d{4}-\d{3})*$/.test(launches), `${id}: the launches are COSPAR launches (YYYY-NNN), space-separated`);
    const lone = launches ? launches.split(' ')[0] : null;
    const got = RM.realModelFor({ id: `pre-${id}`, name: `${prefix}99999`, klass: 'satellite', layer: 'active', meta: { noradId: 999990, ...(lone && { intlDesignator: `${lone}Z` }) } });
    check(got && got.file === `${id}.glb` && got.made === how, `${id}: a new satellite named ${prefix}... (a number not in the table) wears ${id}.glb: ${JSON.stringify(got)}`);
    if (lone) check((RM.realModelFor({ id: `pre-${id}-x`, name: `${prefix}99999`, klass: 'satellite', layer: 'active', meta: { noradId: 999991, intlDesignator: '1999-001A' } }) || {}).file !== `${id}.glb`, `${id}: the prefix is held to its launches`);
    check((RM.realModelFor({ id: `pre-${id}-deb`, name: `${prefix}99999 DEB`, klass: 'debris', layer: 'debris', meta: { noradId: 999992 } }) || {}).file !== `${id}.glb`, `${id}: the prefix routes satellites only`);
  }
  check(!ids.has(id), `${id} is two rows`);
  ids.add(id);
  const file = `${id}.glb`;
  const row = rowOf(id);
  check(row, `${id}: no registry/models.yaml real_models row with that id`);
  if (row) check(row.file === file, `${id}: the row's file is ${row.file}, not ${file}`);
  check(existsSync(join(ROOT, 'site/models', file)), `${id}: site/models/${file} is not on disc`);
  if (row && row.illustrative) {
    check(how === 'form' && generic === 1 && typeof made.form === 'string', `${id}: an illustrative form says made 'form' (COPY.drawing.objectMade.form) and is generic`);
    // an illustrative form of one unpictured craft says made 'form'; a generic form for a kind of satellite (smallsat-5) says no made at all, so the card says only
    // "drawn as ... the kind of thing, not this exact one" (some of the craft it reaches have pictures we did not match)
    check(generic === 1 && (how === null ? /^smallsat-/.test(id) : how === 'form' && typeof made.form === 'string'), `${id}: an illustrative form is generic and says made 'form' (one unpictured craft) or no made (a generic smallsat- form)`);
  } else {
    check(typeof made[how] === 'string', `${id}: made ${JSON.stringify(how)} is not one of the card's sentences`);
    if (row) check(made[how] === row.honesty, `${id}: made ${how} prints "${made[how]}", the row's honesty is "${row.honesty}"`);
  }
  check(generic === 0 || generic === 1, `${id}: generic is 0 or 1`);
  check(typeof name === 'string' && name.length > 1, `${id}: no name`);
  if (generic) check(/^an? /.test(name), `${id}: a family form's name says a kind ("a ..."): ${name}`);
  check(/^[0-9a-z]+( [0-9a-z]+)*$/.test(packed), `${id}: the numbers are base-36 steps, space-separated`);
  const list = RM.unpackNorads(packed);
  check(list.length > 0 && list.every((n, i) => Number.isInteger(n) && n > 0 && (i === 0 || n > list[i - 1])), `${id}: the numbers ascend and are catalogue numbers`);
  for (const n of list) {
    numbers++;
    check(!seen.has(n), `${n} is under ${seen.get(n)} and ${id}`);
    seen.set(n, id);
    check(!before.has(n), `${n} (${id}) already has a route in scene/realmodels.js: one number, one route`);
    const got = RM.realModelFor({ id: `sat-${n}`, name: 'ANY NAME', klass: 'satellite', layer: 'active', meta: { noradId: n } });
    check(got && got.file === file && got.axes === 'app' && got.colour === 'satellite' && got.made === how && !!got.generic === !!generic,
      `${n} (${id}) wears ${file} from realModelFor: ${JSON.stringify(got)}`);
  }
}

// FETCHED LATE. No module imports the table statically, and the one dynamic import is realmodels.js wantFamilyRoutes(); that is called
// at no module's top level in a browser (scene/sourcedtables.js only under `typeof window === 'undefined'`).
const all = [];
(function walk(d) { for (const n of readdirSync(d)) { const p = join(d, n); if (statSync(p).isDirectory()) walk(p); else if (p.endsWith('.js')) all.push(p); } })(JS);
for (const f of all) {
  const src = readFileSync(f, 'utf8');
  const rel = relative(JS, f);
  check(!/^\s*(import|export)[^;]*from\s*['"][^'"]*familyroutes\.js['"]/m.test(src) && !/^\s*import\s*['"][^'"]*familyroutes\.js['"]/m.test(src), `${rel} imports data/familyroutes.js statically: it would come with the boot or the warm-up`);
  if (rel !== 'scene/realmodels.js') check(!/import\(['"][^'"]*familyroutes\.js['"]\)/.test(src), `${rel} fetches data/familyroutes.js itself: ask scene/realmodels.js wantFamilyRoutes()`);
  for (const line of src.split('\n')) {
    if (/^(?:await\s+)?wantFamilyRoutes\(\)/.test(line)) check(false, `${rel} asks for the family routes at its top level: ${line.trim().slice(0, 80)}`);
  }
}
const rmSrc = readFileSync(join(JS, 'scene/realmodels.js'), 'utf8');
check((rmSrc.match(/import\('\.\.\/data\/familyroutes\.js'\)/g) || []).length === 1, 'scene/realmodels.js fetches data/familyroutes.js once, in wantFamilyRoutes()');
check(/^export const familyRoutesReady = typeof window === 'undefined' \? wantFamilyRoutes\(\) : null;$/m.test(readFileSync(join(JS, 'scene/sourcedtables.js'), 'utf8')), 'scene/sourcedtables.js brings the family routes in Node only');
for (const [file, why] of [['scene/heroes.js', 'the first close-up'], ['ui/cards.js', 'the first card']]) check(/wantFamilyRoutes\(\)\.then\(/.test(readFileSync(join(JS, file), 'utf8')), `${file} asks for the family routes at ${why}`);

if (problems.length) {
  console.error(`family routes: ${problems.length} problem(s)\n  ` + problems.join('\n  '));
  process.exit(1);
}
console.log(`family routes ok: ${FAM.FAMILIES.length} files, ${numbers} catalogue numbers, each worn by its family's file and by no other route; the table comes with the first close-up or card, never at boot or in the warm-up`);
