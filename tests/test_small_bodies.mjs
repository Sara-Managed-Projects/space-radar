// tests/test_small_bodies.mjs -- an asteroid or a minor moon with no shape of its own (collection A1; data/smallbodies.js,
// tools/blender/small_bodies.py, registry/models.yaml `smallbody-*`).
// Holds: six files on disk with rows (illustrative, built here, credited); the route is stable, generic and tinted; a body 400 km or
// more across, a far dwarf with its own look, and every body with a real shape keep theirs; small bodies are mostly rubble piles;
// the albedo comes from H and the diameter when both are known; the greys are few (one parse each in the model cache).
//   node tests/test_small_bodies.mjs
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { existsSync, readFileSync } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const JS = join(ROOT, 'site/js');
const SB = await import(pathToFileURL(join(JS, 'data/smallbodies.js')).href);
const { realModelFor } = await import(pathToFileURL(join(JS, 'scene/realmodels.js')).href);
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };
const yaml = readFileSync(join(ROOT, 'registry/models.yaml'), 'utf8');
for (const [id, p] of Object.entries(SB.SMALL_BODIES)) {
  check(existsSync(join(ROOT, 'site/models', p.file)), `${id}: no file ${p.file}`);
  const row = yaml.split('\n').find((l) => l.includes(`file: site/models/${p.file},`));
  check(!!row && row.includes('kind: illustrative') && row.includes('origin: built') && row.includes('credit:'), `${id}: an illustrative, built, credited row`);
}
const ast = (id, meta = {}) => ({ id, name: id, klass: 'asteroid', layer: 'neos', meta });
const a = realModelFor(ast('neo-2024-yr4', { diameterKm: 0.06, absoluteMagnitude: 23.9 }));
check(a && /^smallbody-/.test(a.file) && a.build === 'smallbody' && a.generic === true && a.world === true && /^#[0-9a-f]{6}$/.test(a.tint), `a small NEO is an illustrative small body, tinted: ${JSON.stringify(a)}`);
check(JSON.stringify(realModelFor(ast('neo-2024-yr4', { diameterKm: 0.06, absoluteMagnitude: 23.9 }))) === JSON.stringify(a), 'the same body gets the same route');
check(realModelFor(ast('big', { diameterKm: 512 })) === null, 'a body 400 km or more across stays round (no small-body file)');
for (const [id, name] of [['ast-101955', 'Bennu'], ['ast-433', 'Eros'], ['ast-25143', 'Itokawa']]) {
  const r = realModelFor({ id, name, klass: 'asteroid', layer: 'neos', meta: {} });
  check(!r || !/^smallbody-/.test(String(r.file)), `${name} keeps its real shape: ${JSON.stringify(r)}`);
}
check(realModelFor({ id: 'moon-janus', name: 'Janus', klass: 'moon', layer: 'moons', meta: {} }).file === 'moon-janus.glb', 'Janus keeps its Cassini shape');
check(SB.smallBodyFor({ id: 'x', klass: 'satellite', meta: {} }) === null && SB.smallBodyFor({ id: 'x', klass: 'comet', meta: {} }) === null, 'only asteroids and moons');
let tops = 0, n = 0;
for (let i = 0; i < 600; i++) { const r = SB.smallBodyFor(ast(`neo-${i}`, { diameterKm: 0.3 })); n++; if (r.shape === 'spinning-top' || r.shape === 'contact-binary') tops++; }
for (let i = 0; i < 200; i++) { const r = SB.smallBodyFor({ id: `moon-${i}`, klass: 'moon', meta: {} }); check(r.shape !== 'spinning-top', `a minor moon of unknown size is never a small rubble-pile top (moon-${i})`); }
check(tops / n > 0.45, `bodies under 1 km are mostly rubble piles and binaries (${tops}/${n})`);
const p = SB.albedoOf(ast('x', { diameterKm: 1.329, absoluteMagnitude: 17.5 }));   // (1329 / 1.329 x 10^-3.5)^2 = 0.1
check(Math.abs(p - 0.1) < 0.002, `albedo from H and D: 1.329 km at H 17.5 gives ${p.toFixed(4)} (0.1)`);
check(SB.albedoOf({ klass: 'moon', meta: {} }) === SB.DEFAULT_ALBEDO.moon, 'a moon without H falls back to the dark default');
const greys = new Set(); for (let al = 0.01; al < 1; al += 0.002) greys.add(SB.greyOf(al));
check(greys.size <= 25, `few greys (${greys.size}), one cached parse each`);
const rm = readFileSync(join(JS, 'scene/realmodels.js'), 'utf8');
check(rm.includes("${entry.tint ? `:${entry.tint}` : ''}"), 'realmodels.js caches a file per tint, so one grey does not paint every body');
// THE REVIEW'S CASES: a companion at its parent's place, 'Oumuamua, a candidate dwarf, a far body, a hazardous asteroid: no route.
check(SB.smallBodyFor({ id: 'c1', klass: 'moon', layer: 'companions', meta: { atParent: true } }) === null, 'a companion drawn at its parent is not a rock on top of it');
check(SB.smallBodyFor({ id: 'interstellar-1i', klass: 'asteroid', layer: 'far-bodies', meta: {} }) === null, "'Oumuamua is not a rubble pile");
check(SB.smallBodyFor({ id: 'cand-1', klass: 'asteroid', layer: 'companions', meta: { farKind: 'candidate' } }) === null, 'a candidate dwarf planet keeps its row');
check(SB.smallBodyFor({ id: 'pha-1', klass: 'asteroid', layer: 'pha', meta: { diameterKm: 0.3 } }) === null, 'a hazardous asteroid (a no-model layer) gets no route, so its card names no shape');
// The card says what is drawn: a minor moon drawn as a kind of small body says so, not "none is drawn".
const cards = readFileSync(join(JS, 'ui/cards.js'), 'utf8');
check(/if \(klass === 'moon'\) \{[\s\S]{0,400}route\.generic[\s\S]{0,120}objectFamily/.test(cards), "cards.js: a moon drawn as a small body says 'drawn as ... the kind of thing'");
if (problems.length) { console.error(problems.map((x) => `FAIL ${x}`).join('\n')); process.exit(1); }
console.log('ok: small bodies (six kinds, tinted by albedo, real shapes and round bodies kept)');
