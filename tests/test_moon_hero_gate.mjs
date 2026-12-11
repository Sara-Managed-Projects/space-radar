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
check(/own && own\.noModel && !drawsOnNoModelLayer\(record\)\) return;/.test(heroes), 'heroes.js: a no-model layer draws a record only by drawsOnNoModelLayer');
check(/noModel && !drawsOnNoModelLayer\(record\) \? 40/.test(readFileSync(join(JS, 'main.js'), 'utf8')), "main.js frames a selected record by the same rule");
const H = await import(pathToFileURL(join(JS, 'scene/heroes.js')).href);
const yes = () => true, no = () => false;
check(H.noModelLetsThrough({ meta: { drawn: true } }, no) === true, 'drawn: true (Venera 9 and 10) is drawn');
check(H.noModelLetsThrough({ meta: { drawn: 'a point on its orbit, shown at a size of its own' } }, no) === false, 'a caption string in `drawn` is not a model');
check(H.noModelLetsThrough({ meta: {} }, yes) === true, 'a record whose route names a file is drawn');
check(H.noModelLetsThrough(null, yes) === false, 'no record, nothing');
check(H.drawsOnNoModelLayer({ id: 'moon-x', name: 'Himalia', klass: 'moon', meta: { drawn: 'caption', diameterKm: 140 } }) === true, 'Himalia is drawn, as a small body (A1), never a satellite');
check(H.drawsOnNoModelLayer({ id: 'moon-janus', name: 'Janus', klass: 'moon', meta: { drawn: 'caption' } }) === true, 'Janus is drawn in its Cassini shape');
check(H.drawsOnNoModelLayer({ id: 'shower-x', name: 'Perseids', klass: 'shower', meta: {} }) === false, 'a meteor shower is not drawn, and costs no route lookup');

const moons = readFileSync(join(JS, 'data/moons.js'), 'utf8');
check(/drawn: diameterKm !== null \? C\.drawnBig : C\.drawn,/.test(moons) && (moons.match(/drawn: C\.drawn/g) || []).length >= 2, "data/moons.js: a moon's and a companion's `drawn` is a caption (if this changes, recheck the gate)");

// What the gate asks of the routes: a minor moon gets an illustrative small-body file (A1), Saturn's small moons their own.
const { realModelFor } = await import(pathToFileURL(join(JS, 'scene/realmodels.js')).href);
const moon = (name) => ({ id: `moon-${name.toLowerCase()}`, name, klass: 'moon', layer: 'moons', meta: { drawn: 'a point on its orbit' } });
for (const name of ['Himalia', 'Carme', 'Sycorax', 'Psamathe', 'Kiviuq']) { const r = realModelFor(moon(name)) || {}; check(/^smallbody-/.test(String(r.file)) && r.build === 'smallbody', `${name} has no shape of its own, so it is drawn as an illustrative small body (A1), never a satellite: ${JSON.stringify(r)}`); }
for (const name of ['Janus', 'Epimetheus', 'Helene']) check(!!((realModelFor(moon(name)) || {}).file), `${name} keeps its Cassini shape file`);

if (problems.length) {
  console.error(problems.map((p) => `FAIL ${p}`).join('\n'));
  process.exit(1);
}
console.log('ok: a minor moon is never drawn as a satellite; Saturn\'s small moons keep their shapes');
