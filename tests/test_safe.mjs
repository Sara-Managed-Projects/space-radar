// tests/test_safe.mjs -- the commercial-safe view (site/js/data/safe.js): off by default, on and off with a word to its
// subscribers, and every thing it names to leave out is a real id or file of the map, so a rename cannot quietly put a
// non-commercial layer back into a commercial recording (legal review 11 Dec 2026).

import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { SAFE, safeOn, setSafe, onSafe, hides } from '../site/js/data/safe.js';
import { HEROES, DEEP_LAYERS } from '../site/js/scene/deep/heroes.js';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const problems = [];
const check = (ok, what) => { if (!ok) problems.push(what); };

// The state.
check(safeOn() === false, 'the view is off when the page opens with no ?safe=1');
check(hides('deep', 'localdust') === false && hides('sunImage') === false, 'nothing is left out while it is off');
let heard = null;
const stop = onSafe((on) => { heard = on; });
check(setSafe(true) === true && safeOn() && heard === true, 'turning it on tells a subscriber');
check(hides('deep', 'localdust') && hides('heroes', 'lmc') && hides('catalogueParts', 'catalogue-oc') && hides('sunImage') && hides('liveClouds'), 'on, it leaves out the Gaia and SDO parts');
check(!hides('deep', 'desi') && !hides('heroes', 'orion') && !hides('modelFiles', 'iss.glb'), 'on, it leaves the cleared parts in');
setSafe(false);
check(heard === false && !hides('deep', 'localdust'), 'turning it off tells the subscriber and puts everything back');
stop();
setSafe(true);
check(heard === false, 'a stopped subscriber hears nothing more');
setSafe(false);

// Every id and file it names exists.
const deepIds = new Set([...DEEP_LAYERS.map((d) => d.id), 'clusters']); // 'clusters': the class layer deepsky.js adds (globular.js)
for (const id of SAFE.deep) check(deepIds.has(id), `SAFE.deep names "${id}", which is no deep layer`);
const heroIds = new Set(HEROES.map((h) => h.id));
for (const id of SAFE.heroes) check(heroIds.has(id), `SAFE.heroes names "${id}", which is no hero`);
for (const f of SAFE.modelFiles) {
  check(existsSync(`${ROOT}site/models/${f}`), `SAFE.modelFiles names ${f}, which site/models/ does not have`);
  check(readFileSync(`${ROOT}site/js/scene/realmodels.js`, 'utf8').includes(`'${f}'`), `SAFE.modelFiles names ${f}, which scene/realmodels.js does not draw`);
}
const moments = ['apollo-11', 'apollo-13'].map((id) => readFileSync(`${ROOT}site/data/moments/${id}.json`, 'utf8')).join('\n');
for (const src of SAFE.audio) {
  check(existsSync(`${ROOT}site/${src}`), `SAFE.audio names ${src}, which site/ does not have`);
  check(moments.includes(`"${src}"`), `SAFE.audio names ${src}, which no Moment plays`);
}
const layers = readFileSync(`${ROOT}registry/layers.yaml`, 'utf8');
for (const id of SAFE.layers) check(new RegExp(`^\\s*-?\\s*id:\\s*${id}\\s*$`, 'm').test(layers), `SAFE.layers names "${id}", which registry/layers.yaml does not list`);
check(readFileSync(`${ROOT}site/js/scene/deep/catalogue.js`, 'utf8').includes("'catalogue-oc'"), 'scene/deep/catalogue.js still loads catalogue-oc as its second part');

// Every hook reads it.
const hooks = {
  'scene/deep/deepsky.js': ["hides('deep'", "hides('heroes'"],
  'scene/deep/catalogue.js': ["hides('catalogueParts'"],
  'scene/sun.js': ["hides('sunImage')"],
  'scene/liveclouds.js': ["hides('liveClouds')"],
  'scene/realmodels.js': ["hides('modelFiles'"],
  'moments/player.js': ["hides('audio'"],
  'sky/skyvariables.js': ["hides('variables')"],
  'ui/safeview.js': ['SAFE.layers'],
};
for (const [file, needles] of Object.entries(hooks)) {
  const src = readFileSync(`${ROOT}site/js/${file}`, 'utf8');
  for (const n of needles) check(src.includes(n), `site/js/${file} no longer reads ${n}`);
}

if (problems.length) {
  console.error(`safe: ${problems.length} problem(s)`);
  for (const p of problems) console.error('  - ' + p);
  process.exit(1);
}
console.log(`safe ok: off until asked, on and off with a word to its subscribers; ${SAFE.deep.length} deep layers, ${SAFE.heroes.length} heroes, the Gaia half of the catalogue, ${SAFE.modelFiles.length} models, ${SAFE.audio.length} voices, the launches layer, the SDO Sun, the live clouds and the variable stars named and real, and every hook reads it`);
