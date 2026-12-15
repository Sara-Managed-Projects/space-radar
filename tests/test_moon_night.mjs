// tests/test_moon_night.mjs -- a landing site on the Moon at night (public #1694): earthshine lights it and the card says so.
//
// Clicked at lunar night, Apollo 11 was near black (brightness 2 of 255, look probe lander-light) and nothing said why. Held:
//   * earthshine at the ground: the drawing gain rises from 250 (the whole disc) to 1 500 with the camera near the Moon's
//     ground (scene/worlds.js earthshineAdapt, earthshineGainAt), still scaled by the Earth's phase (earthshineShare);
//   * the models take it on their night side, on the faces turned to the Earth (scene/models.js setEarthLight, earthLit),
//     in both shaders, and heroes.js passes it only beside the Moon;
//   * the night and its sunrise from the app's own ephemeris (ui/cards.js nightAt over sky/worldframe.js): Apollo 11 at
//     night on 12 Dec 2026 21:12 UTC, the Earth up; Chang'e 4 in daylight then and, half a lunation later, at night with the
//     Earth below its horizon (the far side's dark); the sunrise found is where the Sun's upper edge meets the horizon;
//   * the card's night block, and its words in all eleven languages with their placeholders.
//
//   node tests/test_moon_night.mjs
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const imp = (p) => import(pathToFileURL(join(ROOT, p)).href);
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };
const read = (p) => readFileSync(join(ROOT, p), 'utf8');

// ---- earthshine at the ground
const Wd = await imp('site/js/scene/worlds.js');
check(Wd.EARTHSHINE_GAIN === 250 && Wd.EARTHSHINE_GROUND_GAIN === 1500, 'the gains: 250 for the disc, 1 500 at the ground');
check(Wd.earthshineAdapt(1.5) === 0 && Wd.earthshineAdapt(5) === 0 && Wd.earthshineAdapt(0.3) === 1 && Wd.earthshineAdapt(0.1) === 1, 'adapt: 0 from a radius and a half up, 1 within three tenths');
check(Wd.earthshineAdapt(400 / 1737.4) === 1 && Wd.earthshineAdapt(200 / 1737.4) === 1, 'a lander framed on a phone (400 km) or a desktop (200 km): the whole ground gain');
{
  let prev = 2, mono = true;
  for (let a = 0.05; a < 3; a *= 1.3) { const k = Wd.earthshineAdapt(a); if (k > prev + 1e-12) mono = false; prev = k; }
  check(mono, 'adapt falls steadily as the camera rises');
}
check(Math.abs(Wd.earthshineGainAt(0) - 250) < 1e-9 && Math.abs(Wd.earthshineGainAt(1) - 1500) < 1e-9, 'the gain at the ends');
const fullEarth = Wd.earthshineShare(0, 384400);
check(Math.abs(fullEarth * 1500 - 0.179) < 0.005, `under a full Earth at the ground: ${(fullEarth * 1500 * 100).toFixed(1)} % of sunlight, about 18 %`);
check(Wd.earthshineShare(Math.PI * 0.95, 384400) * 1500 < 0.01, 'a thin Earth gives little, at any gain');
const wsrc = read('site/js/scene/worlds.js');
check(/earthshineState\.drawn = latched \? 0 : share \* earthshineState\.gain;/.test(wsrc), 'the drawn earthshine uses the adapted gain, and the latch still turns it off');

// ---- earthshine on the models
const M = await imp('site/js/scene/models.js');
check(Math.abs(M.earthLit(0.5, 1, 0.18) - 0.09) < 1e-12, 'a face turned to the Earth takes albedo x strength');
check(M.earthLit(0.5, -1, 0.18) === 0, 'a face turned away takes none');
check(M.setEarthLight(null, 0.18) === 0 && M.setEarthLight({ x: 0, y: 1, z: 0 }, 0) === 0, 'no direction or no strength: off');
check(M.setEarthLight({ x: 0, y: 2, z: 0 }, 0.18) === 0.18, 'with both: on');
M.setEarthLight(null, 0);
for (const f of ['site/js/scene/models.js', 'site/js/scene/pbr.js']) {
  const s = read(f);
  check(/uEarthLight \* facingE \* facingE/.test(s) && /uniform vec3 uEarthDir;/.test(s), `${f}: the night term carries the Earth's light`);
}
const hsrc = read('site/js/scene/heroes.js');
check(/lit\.id === 'moon'/.test(hsrc) && /M\.setEarthLight\(/.test(hsrc) && /setEarthshineAdapt\(onMoon \? earthshineAdapt\(/.test(hsrc), 'heroes.js: only beside the Moon, the adapt and the light each frame');

// ---- night and sunrise
const WF = await imp('site/js/sky/worldframe.js');
const C = await imp('site/js/ui/cards.js');
const CN = await imp('site/js/ui/cardnight.js');
const T0 = Date.parse('2026-12-12T21:12:44Z');
const apollo11 = { world: 'moon', latDeg: 0.67416, lonDeg: 23.47314 };
const change4 = { world: 'moon', latDeg: -45.4561, lonDeg: 177.5885 };
const a = CN.nightAt(WF, apollo11, T0);
check(a && Math.abs(a.sunDeg - -21.8) < 1.5, `Apollo 11 at night then, the Sun ${a ? a.sunDeg.toFixed(1) : '?'} degrees (the probe measured -21.8)`);
check(a && a.earthUp, 'the Earth is up over Apollo 11: earthshine');
check(a && a.riseMs > T0 && a.riseMs - T0 < 16 * 86400e3, `its sunrise within a lunar night: ${a ? ((a.riseMs - T0) / 86400e3).toFixed(1) : '?'} days`);
if (a && a.riseMs) {
  const v = WF.worldBodyView('sun', a.riseMs, apollo11);
  check(Math.abs(v.altDeg + v.diameterDeg / 2) < 0.05, `at that sunrise the Sun's upper edge is on the horizon (${(v.altDeg + v.diameterDeg / 2).toFixed(3)} degrees)`);
  check(CN.nightAt(WF, apollo11, a.riseMs + 3600e3) === null, 'an hour after it, no longer night');
}
check(CN.nightAt(WF, change4, T0) === null, "Chang'e 4 in daylight then (the probe measured +32.4)");
const half = T0 + 14.77 * 86400e3;
const c = CN.nightAt(WF, change4, half);
check(c && !c.earthUp, "Chang'e 4 half a lunation later: night, and the Earth below its horizon (the far side's dark)");

// ---- the card's block and its words
check(C.nightBlock({ id: 'x', klass: 'site', meta: { world: 'mars', latDeg: 1, lonDeg: 2 } }, {}) === null, 'a site on Mars: no Moon night block');
check(C.nightBlock({ id: 'x', klass: 'satellite', meta: {} }, {}) === null, 'not a site: none');
const csrc = read('site/js/ui/cards.js');
const nsrc = readFileSync(join(ROOT, 'site/js/ui/cardnight.js'), 'utf8');
check(/const night = nightBlock\(record, ctx, why\);/.test(csrc) && /import\('\.\/cardnight\.js'\)/.test(csrc) && /data-action', 'go-sunrise'/.test(nsrc), 'the card builds the block from ui/cardnight.js, fetched for a site on the Moon, with Go to sunrise');
const KEYS = ['line', 'unknown', 'earthshine', 'earthshinePlain', 'farSide', 'go', 'goTitle'];
const en = (await imp('site/js/copy/en.night.js'));
const enNight = (en.COPY_LATER || en.default || {}).night || (await imp('site/js/copy/en.js')).COPY.night;
check(enNight && KEYS.every((k) => typeof enNight[k] === 'string'), 'English has every key');
for (const lang of ['ru', 'uk', 'de', 'fr', 'es', 'pt', 'zh', 'hi', 'he', 'ar']) {
  const src = read(`site/js/copy/${lang}.js`);
  const at = src.search(/\n {2}"?night"?: \{/);
  check(at > 0, `${lang}: has the night block`);
  if (at < 0) continue;
  const block = src.slice(at, src.indexOf('\n  }', at));
  for (const k of KEYS) check(new RegExp(`"?${k}"?: "`).test(block), `${lang}: night.${k}`);
  check(/\{deg\}/.test(block) && /\{when\}/.test(block) && /\{n\}/.test(block), `${lang}: keeps {deg}, {when} and {n}`);
}

if (problems.length) { console.error(problems.map((p) => `FAIL ${p}`).join('\n')); process.exit(1); }
console.log(`moon night ok: earthshine ${(fullEarth * 1500 * 100).toFixed(0)} % of sunlight at the ground under a full Earth, on the ground and the models; Apollo 11's night and sunrise from the ephemeris; the far side dark; the card's words in eleven languages`);
