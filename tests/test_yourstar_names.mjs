// tests/test_yourstar_names.mjs -- the star of your year names its star and constellation in the page's language.
//
// The Russian panel said "Arcturus" and "Boötes" (accuracy review, 12 Dec 2026). The star's name is in data/names/<code>.json
// already (the file ui/localnames.js gives the map); the 88 constellations had no names but the IAU's Latin ones. Now
// data/constellations-i18n/<code>.json holds Wikidata's label of each in ten languages, by IAU abbreviation, and the
// panel reads both, in another language only. This holds:
//   1. ten files, each the 88 IAU abbreviations of data/constellation-names.json at most, every name non-empty, and the
//      well-known ones as their languages say them (Boötes: Волопас, Волопас, Bärenhüter, Bouvier, 牧夫座);
//   2. localStarName: the map's own name first, then the file's, then the catalogue's;
//   3. the panel fetches them only in another language, and the Russian names file names Arcturus Арктур.
//
//   node tests/test_yourstar_names.mjs
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DATA = join(ROOT, 'site/data');
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };

const ids = new Set(JSON.parse(readFileSync(join(DATA, 'constellation-names.json'), 'utf8')).map((c) => c.id));
check(ids.size === 88, `the IAU's 88 constellations (${ids.size})`);
const LANGS = ['es', 'fr', 'de', 'pt', 'ru', 'uk', 'zh', 'hi', 'he', 'ar'];
check(readdirSync(join(DATA, 'constellations-i18n')).sort().join() === LANGS.map((l) => `${l}.json`).sort().join(), 'one file per language, no other');
const files = {};
for (const l of LANGS) {
  const f = JSON.parse(readFileSync(join(DATA, 'constellations-i18n', `${l}.json`), 'utf8'));
  files[l] = f.names || {};
  const keys = Object.keys(files[l]);
  check(f.lang === l && f.count === keys.length && /Wikidata/.test(f.source), `${l}: its language, its count and its source`);
  check(keys.every((k) => ids.has(k)) && keys.every((k) => String(files[l][k]).trim()), `${l}: every key an IAU abbreviation, every name said`);
  check(keys.length >= (l === 'hi' ? 70 : 88), `${l}: ${keys.length} of 88 named`);
}
const BOO = { ru: 'Волопас', uk: 'Волопас', de: 'Bärenhüter', fr: 'Bouvier', zh: '牧夫座' };
for (const [l, name] of Object.entries(BOO)) check(files[l].Boo === name, `${l}: Boötes is ${name} (${files[l].Boo})`);
check(files.ru.UMa === 'Большая Медведица' && files.de.Ori === 'Orion' && files.fr.Cyg === 'Cygne', 'a few more as their languages say them');

const Y = await import(join(ROOT, 'site/js/ui/yourstar.js'));
const names = { Arcturus: 'Арктур' };
check(Y.localStarName({ name: 'Arcturus', meta: {} }, names) === 'Арктур', "the names file's name, when the map gave none");
check(Y.localStarName({ name: 'Arcturus', meta: { localName: 'Арктур (ru)' } }, names) === 'Арктур (ru)', "the map's own name first");
check(Y.localStarName({ name: 'HIP 1', meta: {} }, names) === 'HIP 1' && Y.localStarName({ name: 'Vega' }, null) === 'Vega', 'else the catalogue name');

const src = readFileSync(join(ROOT, 'site/js/ui/yourstar.js'), 'utf8');
check(/LANG === 'en' \? Promise\.resolve\(\[\{\}, \{\}\]\)/.test(src) && src.includes('constellations-i18n/${LANG}.json') && src.includes('names/${LANG}.json'),
  'the panel asks for both files in another language and for neither in English');
const ru = JSON.parse(readFileSync(join(DATA, 'names', 'ru.json'), 'utf8')).names;
check(ru.Arcturus === 'Арктур', 'the Russian names file names Arcturus Арктур');

if (problems.length) {
  console.error(`FAIL test_yourstar_names (${problems.length}):\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log(`ok: the 88 constellations in ten languages (Hindi ${Object.keys(files.hi).length}, the rest 88), and the star of your year names its star and constellation in the page's language`);
