// tests/test_moon_hero_gate.mjs -- a minor moon is never drawn as a satellite (3D audit, 11 Dec 2026).
//
// The moons layer says `noModel`; scene/heroes.js let a record through when its `meta.drawn` was set, meaning a small list's own
// model (Venera 9 and 10, `drawn: true`). A moon's `meta.drawn` is its card's caption, a string, so every one of the ~385 moons
// without a file reached modelFor('moon'), which has no builder and drew a comms satellite with a dish. Now `drawn` must be true,
// or the record's route must name a file (Saturn's small moons in their Cassini shapes keep theirs).
//
//   node tests/test_moon_hero_gate.mjs
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const JS = join(ROOT, 'site/js');
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };

const heroes = readFileSync(join(JS, 'scene/heroes.js'), 'utf8');
const gate = /if \(own && own\.noModel && !\(record\.meta && record\.meta\.drawn === true\) && !\(\(realModelFor\(record\) \|\| \{\}\)\.file\)\) return;/;
check(gate.test(heroes), 'heroes.js: a no-model layer lets a record through only when meta.drawn === true or its route names a file');
check(!/own\.noModel && !\(record\.meta && record\.meta\.drawn\)\)/.test(heroes), 'heroes.js: the old truthy `drawn` gate is gone');

const moons = readFileSync(join(JS, 'data/moons.js'), 'utf8');
check(/drawn: diameterKm !== null \? C\.drawnBig : C\.drawn,/.test(moons), "data/moons.js: a moon's `drawn` is its caption (if this changes, recheck the gate)");

// What the gate asks of the routes: a minor moon has no file, Saturn's small moons have theirs.
const { realModelFor } = await import(pathToFileURL(join(JS, 'scene/realmodels.js')).href);
const moon = (name) => ({ id: `moon-${name.toLowerCase()}`, name, klass: 'moon', layer: 'moons', meta: { drawn: 'a point on its orbit' } });
for (const name of ['Himalia', 'Carme', 'Sycorax', 'Psamathe', 'Kiviuq']) check(!((realModelFor(moon(name)) || {}).file), `${name} has no shape file, so it gets no model (and never a satellite)`);
for (const name of ['Janus', 'Epimetheus', 'Helene']) check(!!((realModelFor(moon(name)) || {}).file), `${name} keeps its Cassini shape file`);

if (problems.length) {
  console.error(problems.map((p) => `FAIL ${p}`).join('\n'));
  process.exit(1);
}
console.log('ok: a minor moon is never drawn as a satellite; Saturn\'s small moons keep their shapes');
