// tests/test_safe.mjs -- the commercial-safe view (site/js/data/safe.js): off by default, on and off with a word to its
// subscribers, and every thing it names to leave out is a real id or file of the map, so a rename cannot quietly put a
// non-commercial layer back into a commercial recording (legal review 11 Dec 2026).

import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { SAFE, GAIA_HOLD, held, safeOn, setSafe, onSafe, hides } from '../site/js/data/safe.js';
import { HEROES, DEEP_LAYERS } from '../site/js/scene/deep/heroes.js';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const problems = [];
const check = (ok, what) => { if (!ok) problems.push(what); };

// The state.
check(safeOn() === false, 'the view is off when the page opens with no ?safe=1');
check(hides('deep', 'galclusters') === false && hides('sunImage') === false && hides('heroes', 'orion') === false, 'nothing that is not held is left out while it is off');
// The Gaia hold (13 Dec 2026): these are off by default on every surface, whatever the view, until ESA answers.
const HOLD_WANT = { deep: ['clusters', 'localdust'], heroes: ['lmc', 'smc'], catalogueParts: ['catalogue-oc'] };
check(JSON.stringify(GAIA_HOLD) === JSON.stringify(HOLD_WANT), `GAIA_HOLD is the five Gaia items (${JSON.stringify(GAIA_HOLD)})`);
for (const [kind, ids] of Object.entries(GAIA_HOLD)) for (const id of ids) {
  check(held(kind, id) && hides(kind, id), `${kind} ${id} is held off with the view off (the default)`);
  check(Array.isArray(SAFE[kind]) && SAFE[kind].includes(id), `${kind} ${id} is held but not in SAFE`);
}
check(!existsSync(`${ROOT}site/data/deep/catalogue-oc.bin`) && !existsSync(`${ROOT}site/data/deep/catalogue-oc.json`), 'the Gaia-only open clusters are off the served tree');
// The other held layers' data left the served tree too (so no deploy and no release zip carries it): the open and
// globular clusters' Gaia members, the local dust, the Magellanic Clouds' star counts.
for (const f of ['clusters.bin', 'clusters.json', 'globular-members.bin', 'globular-members.json', 'localdust.bin', 'localdust.json', 'lmc-density.bin', 'smc-density.bin']) {
  check(!existsSync(`${ROOT}site/data/deep/${f}`), `${f} is off the served tree`);
}
// And out of this repository: while ESA's answer is awaited the held data is kept in the internal repository
// (scripts/_held.py, tests/helpers/held.mjs), so no held/ folder may come back here.
check(!existsSync(`${ROOT}held`), 'there is no held/ folder in this repository (the held data is kept in the internal repository)');
check(readFileSync(`${ROOT}registry/asset_sources.yaml`, 'utf8').includes('hold: "Held OFF on every surface since 2026-12-13'), 'registry/asset_sources.yaml esa-gaia documents the hold');
let heard = null;
const stop = onSafe((on) => { heard = on; });
check(setSafe(true) === true && safeOn() && heard === true, 'turning it on tells a subscriber');
check(hides('deep', 'localdust') && hides('heroes', 'lmc') && hides('catalogueParts', 'catalogue-oc') && hides('sunImage') && hides('liveClouds'), 'on, it leaves out the Gaia and SDO parts');
check(!hides('deep', 'desi') && !hides('heroes', 'orion') && !hides('modelFiles', 'iss.glb'), 'on, it leaves the cleared parts in');
setSafe(false);
check(heard === false && !hides('deep', 'galclusters') && hides('deep', 'localdust'), 'turning it off tells the subscriber and puts back all but the held');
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
check(readFileSync(`${ROOT}site/js/scene/deep/catalogue.js`, 'utf8').includes("hides('catalogueParts', 'catalogue-oc') ? Promise.resolve(null)"), 'scene/deep/catalogue.js does not fetch catalogue-oc while it is held or left out');

// Every hook reads it.
const hooks = {
  'scene/deep/deepsky.js': ["hides('deep'", "hides('heroes'", "if (hides('heroes', h.def.id)) continue;"],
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
