// tests/test_late.mjs -- scene/late.js, what stands where the 3D stars, the Milky Way's model, the deep-sky glows and today's clouds will be
// until their modules are fetched. Run: node tests/test_late.mjs
//   1. every member the real object has, the stand-in has, and before the module it answers as the module answers before its data;
//   2. nothing is fetched by making one; one fetch however many ask; what was set is handed over, the last of each;
//   3. a fetch that fails is asked for again, later each time, and by fetch() before import();
//   4. the clouds' first look stays START_DELAY_MS after start(); a connection that saves data fetches nothing.
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';

const JS = join(dirname(fileURLToPath(import.meta.url)), '..', 'site/js');
const problems = [];
const check = (ok, what) => { if (!ok) problems.push(what); };
const same = (a, b, what) => check(JSON.stringify(a) === JSON.stringify(b), `${what}: ${JSON.stringify(a)} is not ${JSON.stringify(b)}`);
console.warn = () => {};
const turn = () => new Promise((r) => setTimeout(r, 0));

const L = await import(join(JS, 'scene/late.js'));
const S = await import(join(JS, 'scene/stars3d.js'));
const G = await import(join(JS, 'scene/dsoglow.js'));
const X = await import(join(JS, 'scene/galaxy.js'));
const C = await import(join(JS, 'scene/liveclouds.js'));
const GIBS = await import(join(JS, 'data/gibs.js'));
const { stage, STAGES } = await import(join(JS, 'scene/stage.js'));
const fakeScene = () => ({ children: [], add(o) { this.children.push(o); }, remove(o) { this.children = this.children.filter((x) => x !== o); } });
const never = () => new Promise(() => {});

// --- 1. the members and their answers --------------------------------------------------------------
{
  const pairs = [
    ['stars', L.createLateStars3d(fakeScene(), { load: never }), S.createStars3d(null)],
    ['glows', L.createLateDsoGlow(fakeScene(), { load: never }), G.createDsoGlow(null)],
    ['galaxy', L.createLateGalaxy(fakeScene(), { load: never }), X.createGalaxy(null)],
    ['clouds', L.createLateClouds({}, () => {}, { load: never }), C.createLiveClouds({})],
  ];
  for (const [what, late, real] of pairs) {
    for (const name of Object.keys(real)) {
      if ((what === 'glows' || what === 'galaxy') && name === 'group') continue; // nobody reads it
      check(typeof late[name] === typeof real[name], `${what}: the module has \`${name}\` and scene/late.js does not`);
    }
  }
  const [[, stars, realStars], [, glows, realGlows], [, galaxy, realGalaxy]] = pairs;
  for (const n of ['count', 'dustCount', 'andromeda', 'exposureGain', 'mode']) same(galaxy[n](), realGalaxy[n](), `galaxy.${n}() before its cloud`);
  for (const n of ['records', 'count', 'unplaced', 'mode', 'pointScale', 'holeCount', 'stretch']) same(stars[n](), realStars[n](), `stars.${n}() before its data`);
  same(stars.pickAll(0, 0, {}, {}), realStars.pickAll(0, 0, {}, {}), 'stars.pickAll before its data');
  same(stars.physicalOf({ meta: { starIndex: 3 } }), realStars.physicalOf({ meta: { starIndex: 3 } }), 'a width before the catalogue');
  for (const n of ['count', 'kinds', 'shaped']) same(glows[n](), realGlows[n](), `glows.${n}() before its records`);
  same(glows.dotYield('dso-m31'), realGlows.dotYield('dso-m31'), 'no dot yields before the glows');
  for (const saveData of [false, true]) {
    const late = L.createLateClouds({ saveData }, () => {}, { load: never });
    const real = C.createLiveClouds({ saveData });
    same(late.state(), real.state(), `the clouds' state, saveData ${saveData}`);
    same(late.line(Date.now()), real.line(Date.now()), `the card's line, saveData ${saveData}`);
    same(late.credit(), real.credit(), 'the credits');
  }
  const N = await import(join(JS, 'scene/starnames.js'));
  check(['NAMED_STARS', 'SUN_RADIUS_KM', 'SUN_TEFF_K', 'LY_KM', 'recordsFromNames'].every((k) => S[k] === N[k] && S[k] !== undefined), 'the stars\' module exports what it used to hold');
}

// --- 2. fetched once, when wanted, with what was set ------------------------------------------------
const rung = Object.keys(STAGES).find((id) => STAGES[id].ladder);
const home = stage.worldId;
const origFetch = globalThis.fetch;
{
  let loads = 0;
  const load = async () => { loads += 1; return S; };
  const scene = fakeScene();
  const stars = L.createLateStars3d(scene, { load });
  check(stars.group.name === 'stars3d' && scene.children.length === 1, 'the group is in the scene from the start');
  stars.setMagLimit(5); stars.setMagLimit(6.2); stars.setPointScale(2.5); stars.setStretch(0.5, { x: 1, y: 0 });
  stars.setOpacity(0); stars.rebuild(); stars.update(); stars.hidePoint(4);
  check(loads === 0, 'setting things and a faded-out sky fetch nothing');
  stars.setVisible(false); stars.setOpacity(1);
  check(loads === 0, 'nor do stars that are switched off');
  const pick = stars.pickAll;
  stars.pickAll = (...a) => pick(...a).concat(['tier']); // as scene/stars3dtiles.js does
  const asked = [];
  globalThis.fetch = (u) => { asked.push(String(u).split('/').pop()); return Promise.reject(new Error('no network here')); };
  const wanted = await Promise.all([stars.ensureGeometry(), stars.ensureGeometry()]);
  globalThis.fetch = origFetch;
  same(asked, ['stars3d.bin', 'stars3d.bin'], 'the catalogue is asked for beside the module, and a miss is asked for once more');
  check(loads === 1 && wanted.every((x) => x === null), `two callers at once made ${loads} fetches; a catalogue that cannot be read is null, as before`);
  check(stars.pointScale() === 2.5, 'the point scale set before is the module\'s');
  check(scene.children.length === 1, 'the module uses the group that is there, and adds no second one');
  same(stars.pickAll(0, 0, {}, {}), ['tier'], 'a wrapped member stays wrapped when the module lands');
}
{
  // The named stars are here with no module at all, and the module takes the same list.
  let loads = 0;
  const { createStarNames } = await import(join(JS, 'scene/starnames.js'));
  const store = createStarNames({ namesDoc: { rows: [[7, 'Vega', 'α Lyr', null, 91262, 'A0', 25, 0.03, 50, 1e14, 2e14, 1e14]] }, iauDoc: null });
  const stars = L.createLateStars3d(fakeScene(), { store, load: async () => { loads += 1; return S; } });
  const records = await stars.load();
  check(loads === 0 && records.length === 1 && records[0].id === 'hip-91262' && records[0].meta.why, 'a named star has its record and its famous line, and no drawing was fetched for it');
  const measured = { meta: { measuredRadiusSuns: 2, measuredTeffK: 9000, starIndex: 7 } };
  const early = stars.physicalOf(measured);
  await stars.warm();
  check(loads === 1 && stars.records() === records, 'the module that lands later has the same list');
  same(early, stars.physicalOf(measured), 'a measured width reads the same before and after');
  let told = 0;
  const late = createStarNames({ namesDoc: { rows: [] }, iauDoc: null });
  late.onLoad(() => { told += 1; });
  await late.load();
  check(told === 1, 'and a module that landed first is told when the names come');
}
{
  // Each file once; an answer that was an error page is not kept.
  const asked = [];
  globalThis.fetch = async (u) => { asked.push(String(u).split('/').pop()); return { ok: true, json: async () => ({ rows: [] }), arrayBuffer: async () => new ArrayBuffer(0) }; };
  const stars = L.createLateStars3d(null);
  await Promise.all([stars.ensureGeometry(), stars.ensureGeometry()]);
  same(asked.sort(), ['clusters.js', 'pickindex.js', 'stars3d.bin', 'stars3d.js'], 'the module, its own import and its catalogue are asked for together, once each');
  let n = 0;
  globalThis.fetch = async () => { n += 1; return { ok: false, status: 503 }; };
  await stars.ensureGeometry();
  globalThis.fetch = origFetch;
  check(n === 1, 'a catalogue that could not be read is asked for anew');
}
for (const [what, make, module, set] of [
  ['glows', L.createLateDsoGlow, 'createDsoGlow', ['setExposure', 'setMarks', 'setShapedShare', 'setPictured', 'setRecords']],
  ['galaxy', L.createLateGalaxy, 'createGalaxy', ['setExposure', 'setVisible', 'setOpacity', 'setAndromedaShare']],
]) {
  let loads = 0;
  const calls = [];
  const fake = { [module]: () => new Proxy({}, { get: (_, n) => (n === 'then' ? undefined : (...a) => { calls.push([n, ...a]); return 0.4; }) }) };
  const it = make(null, { load: async () => { loads += 1; return fake; } });
  for (const n of set) { it[n](1); it[n](n === 'setMarks' ? false : 0.7); }
  it.rebuild(); it.update(null, null, false);
  await turn();
  check(loads === 0, `${what}: a world's stage fetches nothing`);
  stage.setWorld(rung);
  it.rebuild(); it.rebuild();
  await turn();
  check(loads === 1, `${what}: a rung of the ladder brings it, once`);
  same(calls, set.map((n) => [n, n === 'setMarks' ? false : 0.7]), `${what}: the last of each setting is handed over`);
  check(it.count() === 0.4, `${what}: and it answers for itself`);
  stage.setWorld(home);
  const warmed = make(null, { load: async () => { loads += 1; return fake; } });
  await Promise.all([warmed.warm(), warmed.warm()]);
  check(loads === 2, `${what}: warm() fetches it once`);
}
{
  // The first move of a pointer, a wheel or a key, once.
  const on = {};
  const win = { addEventListener: (k, f) => { on[k] = f; }, removeEventListener: (k) => { delete on[k]; }, setTimeout: (f) => f() };
  let runs = 0;
  L.warmOnFirstMove(() => { runs += 1; }, win);
  same(Object.keys(on).sort(), ['keydown', 'pointerdown', 'pointermove', 'wheel'], 'what counts as a move');
  on.keydown();
  check(runs === 1 && Object.keys(on).length === 0, 'the first one runs it, and nothing listens after');
}

// --- 3. a fetch that fails --------------------------------------------------------------------------
{
  let tries = 0;
  const timers = [];
  const later = (fn, ms) => timers.push([fn, ms]);
  const load = async () => { tries += 1; if (tries < 3) throw new Error('offline'); return { createGalaxy: () => ({ count: () => 9 }) }; };
  const galaxy = L.createLateGalaxy(null, { load, later });
  check(await galaxy.warm() === null && timers.length === 1 && timers[0][1] === L.RETRY_MS, 'a miss is null, and asked for again RETRY_MS later');
  check(await galaxy.ensureGeometry() === null && await galaxy.prewarm() === null && tries === 1, 'a rung in between does not hammer the server');
  timers[0][0](); await turn();
  check(tries === 2 && timers[1] && timers[1][1] === 2 * L.RETRY_MS, 'a second miss waits twice as long');
  timers[1][0](); await turn();
  check(tries === 3 && galaxy.count() === 9 && timers.length === 2, 'and then it is there');
  // first(): what imports the same file waits for it, and is told when a refused one has landed.
  {
    let ok = false; const at = []; const runs = [];
    const g = L.createLateGalaxy(null, { load: async () => { if (!ok) throw new Error('offline'); return { createGalaxy: () => ({}) }; }, later: (fn) => at.push(fn) });
    let threw = false; let again = 0;
    await g.first(() => runs.push(1), () => { again += 1; }).catch(() => { threw = true; });
    check(threw && runs.length === 0 && again === 0, 'nothing imports a file the server has refused');
    ok = true; at[0](); await turn();
    check(again === 1, 'and it is told when the file is here');
    await g.first(() => runs.push(2), () => {});
    check(runs.join() === '2', 'then it goes ahead');
    const main = readFileSync(join(JS, 'main.js'), 'utf8');
    for (const f of ['deep/deepsky', 'stars3dtiles', 'unplaced']) check(new RegExp(`first\\(\\(\\) => import\\('\\./scene/${f}\\.js'\\)`).test(main), `main.js imports scene/${f}.js behind first()`);
  }
  // import() alone would be refused for the life of the page: the files are fetched first.
  const src = readFileSync(join(JS, 'scene/late.js'), 'utf8');
  check((src.match(/load = bring\(\[/g) || []).length === 4 && !/load = \(\) => import\(/.test(src), 'every module is brought by bring(), never by import() alone');
  const { statSync } = await import('node:fs');
  for (const m of src.matchAll(/bring\(\[([^\]]+)\]/g)) for (const f of m[1].match(/'[^']+'/g)) check(statSync(join(JS, 'scene', f.slice(1, -1)), { throwIfNoEntry: false }), `${f} is a file`);
}

// --- 4. the clouds ----------------------------------------------------------------------------------
{
  let loads = 0;
  let now = 1000;
  const started = [];
  const soon = [];
  const load = async () => { loads += 1; return { createLiveClouds: () => ({ start: (o) => started.push(o) }) }; };
  const clouds = L.createLateClouds({ saveData: false }, (ms, run) => soon.push([ms, run]), { load, clock: () => now });
  clouds.tick(0);
  clouds.start();
  clouds.start();
  check(loads === 0 && soon.length === 1 && soon[0][0] >= 3000 && soon[0][0] < GIBS.START_DELAY_MS, 'start() has the module fetched after the first visit and before the first look, once');
  now = 4500;
  soon[0][1](); await turn();
  same(started, [{ elapsedMs: 3500 }], 'the module is told how long ago it was asked to start');
  const saver = L.createLateClouds({ saveData: true }, () => problems.push('a connection that saves data had the clouds fetched'), { load });
  saver.start();
  const src = readFileSync(join(JS, 'scene/liveclouds.js'), 'utf8');
  check(/schedule\(Math\.max\(0, START_DELAY_MS - elapsedMs\)\)/.test(src), 'and the first look is START_DELAY_MS after the asking');
}

if (problems.length) { for (const p of problems) console.error(`::error::${p}`); process.exit(1); }
console.log('late ok: the stars, the glows and the clouds answer as they did until their modules land, and take what was set');
