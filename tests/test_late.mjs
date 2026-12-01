// tests/test_late.mjs -- scene/late.js, what stands where the 3D stars, the deep-sky glows and today's clouds will be
// until their modules are fetched. Run: node tests/test_late.mjs
//   1. every member the real object has, the stand-in has, and before the module it answers as the module answers before its data;
//   2. nothing is fetched by making one; one fetch however many ask; what was set is handed over, the last of each;
//   3. a fetch that fails is asked for again, later each time, and the Stars layer is loaded anew when it lands;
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
    ['clouds', L.createLateClouds({}, () => {}, { load: never }), C.createLiveClouds({})],
  ];
  for (const [what, late, real] of pairs) {
    for (const name of Object.keys(real)) {
      if (what === 'glows' && name === 'group') continue; // nobody reads it
      check(typeof late[name] === typeof real[name], `${what}: the module has \`${name}\` and scene/late.js does not`);
    }
  }
  const [[, stars, realStars], [, glows, realGlows], [, clouds, realClouds]] = pairs;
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
  check(S.NAMED_STARS === L.NAMED_STARS && S.SUN_RADIUS_KM === L.SUN_RADIUS_KM && S.SUN_TEFF_K === L.SUN_TEFF_K, 'the stars\' module exports the numbers main.js reads early');
}

// --- 2. fetched once, when wanted, with what was set ------------------------------------------------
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
  const origFetch = globalThis.fetch;
  globalThis.fetch = () => Promise.reject(new Error('no network here'));
  const wanted = await Promise.all([stars.ensureGeometry(), stars.ensureGeometry()]);
  globalThis.fetch = origFetch;
  check(loads === 1 && wanted.every((x) => x === null), `two callers at once made ${loads} fetches; a catalogue that cannot be read is null, as before`);
  check(stars.pointScale() === 2.5, 'the point scale set before is the module\'s');
  check(scene.children.length === 1, 'the module uses the group that is there, and adds no second one');
  same(stars.pickAll(0, 0, {}, {}), ['tier'], 'a wrapped member stays wrapped when the module lands');
}
{
  let loads = 0;
  const calls = [];
  const fake = { createDsoGlow: () => new Proxy({}, { get: (_, n) => n === 'then' ? undefined : (...a) => { calls.push([n, ...a]); return n === 'dotYield' ? 0.4 : undefined; } }) };
  const glows = L.createLateDsoGlow(null, { load: async () => { loads += 1; return fake; } });
  glows.setExposure(1.5); glows.setMarks(true); glows.setMarks(false); glows.setShapedShare(1); glows.rebuild(); glows.update(null, null, false);
  await turn();
  check(loads === 0, 'a world\'s stage fetches no glows');
  glows.setRecords(['a']);
  glows.setRecords(['a', 'b']);
  await turn();
  same([loads, calls.length], [1, 4], 'the deep-sky records bring the module, once, and the last of each setting is replayed');
  same(calls.find((c) => c[0] === 'setRecords'), ['setRecords', ['a', 'b']], 'the last records');
  same(calls.find((c) => c[0] === 'setMarks'), ['setMarks', false], 'a frame latch from before the module holds');
  check(glows.dotYield('x') === 0.4, 'and the glows answer for themselves');
  const rung = Object.keys(STAGES).find((id) => STAGES[id].ladder);
  const was = stage.worldId;
  loads = 0;
  const onRung = L.createLateDsoGlow(null, { load: async () => { loads += 1; return fake; } });
  stage.setWorld(rung);
  onRung.rebuild();
  await turn();
  check(loads === 1, 'a rung of the ladder brings the glows');
  stage.setWorld(was);
}

// --- 3. a fetch that fails --------------------------------------------------------------------------
{
  let tries = 0;
  let again = 0;
  const timers = [];
  const later = (fn, ms) => timers.push([fn, ms]);
  const real = { load: async () => ['a star'], setVisible() {}, setOpacity() {} };
  const load = async () => { tries += 1; if (tries < 3) throw new Error('offline'); return { createStars3d: () => real }; };
  const stars = L.createLateStars3d(null, { load, later, again: () => { again += 1; } });
  let told = null;
  try { await stars.load(); } catch (e) { told = e; }
  check(told && tries === 1 && timers.length === 1 && timers[0][1] === L.RETRY_MS, 'the layer is told it could not be had, and it is asked for again RETRY_MS later');
  stars.setOpacity(1);
  check(await stars.ensureGeometry() === null && tries === 1, 'a rung in between does not hammer the server');
  timers[0][0](); await turn();
  check(tries === 2 && timers[1] && timers[1][1] === 2 * L.RETRY_MS && again === 0, 'a second miss waits twice as long');
  timers[1][0](); await turn();
  check(tries === 3 && again === 1, 'when it lands, the layer is loaded anew');
  same(await stars.load(), ['a star'], 'and has its records');
  // A layer that never failed is not loaded twice.
  let extra = 0;
  const fine = L.createLateStars3d(null, { load: async () => ({ createStars3d: () => real }), later, again: () => { extra += 1; } });
  await fine.load(); await turn();
  check(extra === 0, 'a first load that works is the only one');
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
  const idle = L.createLateClouds({}, () => {}, { load, clock: () => now });
  await idle.lookNow?.call(idle).catch(() => {});
  check(started.length === 1, 'a module that landed without start() is not started');
  const src = readFileSync(join(JS, 'scene/liveclouds.js'), 'utf8');
  check(/schedule\(Math\.max\(0, START_DELAY_MS - elapsedMs\)\)/.test(src), 'and the first look is START_DELAY_MS after the asking');
}

if (problems.length) { for (const p of problems) console.error(`::error::${p}`); process.exit(1); }
console.log('late ok: the stars, the glows and the clouds answer as they did until their modules land, and take what was set');
