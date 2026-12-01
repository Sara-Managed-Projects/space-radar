// The question pages' arithmetic (internal #676), against numbers known apart from our files, and the same sums in the page's own Python.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import * as A from '../site/vendor/astronomy.js';
import { weightOn, ageOn, readDay, readWeight, lightMinutes, kmFromEarth, AU_KM, DAY } from '../site/js/pages/tools.js';
const near = (a, b, e, m) => assert.ok(Math.abs(a - b) <= e, `${m || ''} ${a} is not ${b} within ${e}`);
// the Moon pulls about a sixth as hard, Mars 0.38, Jupiter (at 1 bar) about 2.6
near(weightOn(60, 1.62, 9.82), 10, 0.2, 'Moon'); near(weightOn(100, 3.73, 9.82), 38, 0.2, 'Mars'); near(weightOn(1, 25.92, 9.82), 2.64, 0.01, 'Jupiter');
near(lightMinutes(AU_KM), 499.004784 / 60, 1e-6, 'light over one au, IAU');
const t0 = Date.UTC(2000, 0, 1); near(ageOn(t0, t0 + 686.98 * 10 * DAY, 686.98).years, 10, 1e-9, 'ten Mars years');
{ const a = ageOn(t0, t0 + 686.98 * 10 * DAY, 686.98); near((a.next - t0) / DAY, 686.98 * 11, 1e-6, 'a birthday today names the next'); }
{ const a = ageOn(t0, t0, 88); assert.equal(a.years, 0); near((a.next - t0) / DAY, 88, 1e-9); }
const now = Date.UTC(2026, 11, 1, 12);
assert.equal(readDay('2000-02-29', now), Date.UTC(2000, 1, 29)); for (const s of ['2001-02-29', '2026-12-02', '1899-12-31', '', 'x', null]) assert.equal(readDay(s, now), null, String(s));
assert.equal(readDay('2026-12-01', now), Date.UTC(2026, 11, 1)); assert.equal(readWeight('70,5'), 70.5); for (const s of ['', ' ', '0', '-4', '1001', 'abc', null]) assert.equal(readWeight(s), null, String(s));
// published closest approaches: Mars 27 August 2003 09:51 UT, 55 758 006 km (NASA); Jupiter 26 September 2022, about 591 million km; Mars 1 December 2022, about 81.4 million km
near(kmFromEarth(A, 'Mars', new Date('2003-08-27T09:51:00Z')) / 1e6, 55.758006, 0.02, 'Mars 2003');
near(kmFromEarth(A, 'Jupiter', new Date('2022-09-26T00:00:00Z')) / 1e6, 591.2, 1, 'Jupiter 2022'); near(kmFromEarth(A, 'Mars', new Date('2022-12-01T02:00:00Z')) / 1e6, 81.4, 0.3, 'Mars 2022');
const py = JSON.parse(execFileSync('python3', ['-c', 'import sys,json;sys.path.insert(0,"scripts");import seo_tools as t;print(json.dumps({"w":t.weight(70,1.62,9.82),"a":t.age(30,686.98,365.256),"l":t.light_minutes(149.5978707),"rows":t.doc()["bodies"],"pages":[[p.path,p.title,p.description,p.body,p.extra_script] for p in t.pages("https://x")]}))'], { encoding: 'utf8', maxBuffer: 1e7 }));
near(py.w, 11.55, 0.01); near(py.a, 15.95, 0.01); near(py.l, 499.004784 / 60, 1e-5);
// Kepler's third law holds between every year and distance in the registry, to 2 per cent: the sheets' distances and years are different averages (Saturn 1.15, Pluto 1.8 per cent off); a slipped digit would show here
for (const r of py.rows) if (r.year_d && r.sun_mkm) near((r.year_d / 365.256) ** 2 / (r.sun_mkm / 149.598) ** 3, 1, 0.02, r.world);
// "Saturn: about 95 Earths, more than nine times farther, about a seventh more"
{ const s = py.rows.find((r) => r.world === 'saturn'); near(s.mass_e, 95, 1); assert.ok(s.radius_km / 6371 > 9); near(s.gravity / 9.82, 8 / 7, 0.01); }
// "on average over the years, Mercury is the nearest planet"
{ const mean = (b) => { let s = 0; for (let i = 0; i < 600; i++) s += kmFromEarth(A, b, new Date(now + i * 30 * DAY)); return s / 600; }; const m = mean('Mercury'); assert.ok(m < mean('Venus') && m < mean('Mars'), 'Mercury is nearest on average'); }
assert.deepEqual(py.pages.map((p) => p[0]), ['weight-on-other-worlds/index.html', 'age-on-other-planets/index.html', 'how-far-are-the-planets/index.html']);
for (const [path, title, desc, body] of py.pages) { assert.ok(title.endsWith('?') && title.length <= 60, path); assert.ok(desc.length >= 70 && desc.length <= 160, `${path} ${desc.length}`); assert.equal((body.match(/<h1/g) || []).length, 1); assert.equal((body.match(/btn--map/g) || []).length, 1, 'one ember action'); assert.ok(/<noscript>/.test(body)); for (const m of body.matchAll(/href="\.\.\/(lab\/[^"]+)"/g)) assert.ok(readFileSync(new URL(`../site/${m[1]}`, import.meta.url)).length, m[1]); }
const src = readFileSync(new URL('../site/js/pages/tools.js', import.meta.url), 'utf8'); assert.ok(!/fetch\(|localStorage|sendBeacon|XMLHttpRequest|document\.cookie/.test(src), 'nothing typed leaves the page or is kept');
console.log('tools: ok');
