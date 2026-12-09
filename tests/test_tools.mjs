// The question pages' arithmetic (internal #676), against numbers known apart from our files, and the same sums in the page's own Python.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { PAGES, skip } from './helpers/pages_dir.mjs';
import { readFileSync } from 'node:fs';
import * as A from '../site/vendor/astronomy.js';
import { weightOn, ageOn, readDay, readWeight, lightMinutes, kmFromEarth, AU_KM, DAY, jump, laps, ecliptic, onStrip, lightAu, orbitFrame, layoutLabels, lineCutsBox, jumpLabel } from '../site/js/pages/tools.js';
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
// the drawings. A 0.45 m jump: the Moon 2.73 m and 3.67 s in the air (by hand: 2 sqrt(2 h / g)), the Earth 0.605 s; Apollo-era rule of thumb, six times as high
{ const m = jump(1.62, 9.82), e = jump(9.82, 9.82); near(m.h, 2.728, 0.002, 'Moon jump'); near(m.t, 3.67, 0.01); near(e.h, 0.45, 1e-12); near(e.t, 0.6055, 0.001); near(m.h / e.h, 6.06, 0.01); near(m.t * m.t * 1.62 / 8, m.h, 1e-9, 'h = g t2 / 8'); }
// laps: a Mars year is 686.98 days, so 30 years hold 15 whole laps; Jupiter's 11.86 years give 2; a birthday itself counts
assert.equal(laps(30 * 365.256 / 686.98), 15); assert.equal(laps(30 * 365.256 / 4332.589), 2); assert.equal(laps(10), 10); assert.equal(laps(0.99), 0);
// light: one au in 499.004784 s, Neptune's 30.07 au in about 4.17 hours; the strip is linear
near(lightAu(499.004784 / 60), 1, 1e-9); near(30.07 / lightAu(60), 4.168, 0.002); near(onStrip(5.2, 52, 500), 50, 1e-12); near(onStrip(1, 2, 300) * 2, onStrip(2, 2, 300), 1e-12);
// the ecliptic: the Earth stays in it (under 0.001 au) and circles counter-clockwise from the north; Mars never leaves it by more than 1.85 degrees
{ for (let i = 0; i < 12; i++) { const t = now + i * 30.4 * DAY, p = ecliptic(A.HelioVector('Earth', new Date(t))), q = ecliptic(A.HelioVector('Earth', new Date(t + DAY))), m = ecliptic(A.HelioVector('Mars', new Date(t))); assert.ok(Math.abs(p[2]) < 0.001); assert.ok(p[0] * q[1] - p[1] * q[0] > 0); assert.ok(Math.abs(Math.asin(m[2] / Math.hypot(...m))) * 180 / Math.PI < 1.86); } }
// Jupiter: 25.92 is GM over the mean radius squared, 24.79 over the equatorial (GM 126.687e6 km3/s2, 69 911 and 71 492 km, NASA's sheet)
near(126.687e6 / 69911 ** 2 * 1000, 25.92, 0.005); near(126.687e6 / 71492 ** 2 * 1000, 24.79, 0.005);
// the age picture's names: for many dates, both phone widths (358 and 288 px of canvas, 4:9) and the desktop's (992 x 496), three widths of name up to the widest allowed: no name on a name, a ball,
// a birth ring or an orbit, none outside its panel, and no leader through another name
{ const Y = { Mercury: 87.969, Venus: 224.7, Earth: 365.256, Mars: 686.98, Jupiter: 4332.589, Saturn: 10755.7, Uranus: 30685.4, Neptune: 60189, Pluto: 90560 }, sets = [Object.keys(Y).slice(0, 4), Object.keys(Y).slice(4)]; let n = 0;
  const at = (b, t) => ecliptic(A.HelioVector(b, new Date(t))), paths = Object.fromEntries(Object.keys(Y).map((b) => [b, Array.from({ length: 49 }, (_, i) => at(b, now - Y[b] * DAY * i / 48))])), hit = (a, b) => Math.abs(a.x - b.x) < (a.w + b.w) / 2 && Math.abs(a.y - b.y) < (a.h + b.h) / 2;
  for (const [W, H] of [[358, 805 / 2], [288, 324], [496, 496]]) for (const k of [0, 1]) for (let j = 0; j < 40; j++) { const t = now + j * 211 * DAY, birth = t - (11 + j * 1.7) * 365.25 * DAY, set = sets[k], b = { x: 0, y: H * k, w: W, h: H }, F = orbitFrame(set.map((q) => paths[q]), b), xy = (p) => ({ x: F.x + p[0] * F.s, y: F.y - p[1] * F.s }), r = k ? 6 : 8.5;
    for (const wide of [70, 98, 118]) { const balls = set.map((q) => ({ ...xy(at(q, t)), r, w: wide })), L = layoutLabels(balls, b), m = `${W} ${set[0]} ${j} ${wide}`; assert.equal(L.length, set.length, m);
      for (const l of L) { assert.ok(l.x - l.w / 2 >= b.x && l.x + l.w / 2 <= b.x + W && l.y - 9 >= b.y && l.y + 9 <= b.y + H, `${m} inside`); for (const o of L) if (o !== l) assert.ok(!hit(l, o), `${m} name on name`); for (const q of balls) assert.ok(!hit(l, { ...q, w: 2 * r, h: 2 * r }), `${m} name on ball`);
        for (const q of set) { assert.ok(!hit(l, { ...xy(at(q, birth)), w: 13, h: 13 }), `${m} name on ring`); for (const p of paths[q]) assert.ok(!hit(l, { ...xy(p), w: 2, h: 2 }), `${m} name on orbit`); } for (const o of L) if (o !== l) assert.ok(!lineCutsBox([balls[l.i].x, balls[l.i].y], l.end, o), `${m} leader through a name`); n++; } } }
  assert.ok(n >= 3000, `${n} names checked`); console.log(`names checked: ${n}`); }
// the jumps' numbers: four figures and a point at 11 px mono (6.7 px each) fit their column at 358 and 288, neighbours stand at two heights, and the unit is left to the scale
for (const w of [358, 288]) { const cw = (w - 34) / 6, a = jumpLabel(0, cw), b = jumpLabel(1, cw); assert.ok(4 * 6.7 < cw - 4); assert.equal(a.unit, false); assert.ok(Math.abs(a.up - b.up) >= 11); } assert.equal(jumpLabel(1, 159).unit, true);
if (!PAGES) skip("the tools pages' numbers, the registry's years and distances, and the ten pages (pages/scripts/seo_tools.py)");
else {
const py = JSON.parse(execFileSync('python3', ['-c', 'import sys,json;sys.path.insert(0,sys.argv[1]);import seo_tools as t;print(json.dumps({"w":t.weight(70,1.62,9.82),"a":t.age(30,686.98,365.256),"l":t.light_minutes(149.5978707),"rows":t.doc()["bodies"],"pages":[[p.path,p.title,p.description,p.body,p.extra_script] for p in t.pages("https://x")]}))', PAGES + '/scripts'], { encoding: 'utf8', maxBuffer: 1e7 }));
near(py.w, 11.55, 0.01); near(py.a, 15.95, 0.01); near(py.l, 499.004784 / 60, 1e-5);
// Kepler's third law holds between every year and distance in the registry, to 2 per cent: the sheets' distances and years are different averages (Saturn 1.15, Pluto 1.8 per cent off); a slipped digit would show here
for (const r of py.rows) if (r.year_d && r.sun_mkm) near((r.year_d / 365.256) ** 2 / (r.sun_mkm / 149.598) ** 3, 1, 0.02, r.world);
// "Saturn: about 95 Earths, more than nine times farther, about a seventh more"
{ const s = py.rows.find((r) => r.world === 'saturn'); near(s.mass_e, 95, 1); assert.ok(s.radius_km / 6371 > 9); near(s.gravity / 9.82, 8 / 7, 0.01); }
// "on average over the years, Mercury is the nearest planet"
{ const mean = (b) => { let s = 0; for (let i = 0; i < 600; i++) s += kmFromEarth(A, b, new Date(now + i * 30 * DAY)); return s / 600; }; const m = mean('Mercury'); assert.ok(m < mean('Venus') && m < mean('Mars'), 'Mercury is nearest on average'); }
// the three drawn pages first, then the seven table pages (internal #676)
assert.deepEqual(py.pages.map((p) => p[0]), ['weight-on-other-worlds', 'age-on-other-planets', 'how-far-are-the-planets', 'how-long-is-a-day-on-other-planets', 'how-big-are-the-planets', 'how-hot-are-the-planets', 'how-many-moons-do-the-planets-have', 'what-is-the-air-like-on-other-planets', 'how-heavy-are-the-planets', 'which-planets-have-rings'].map((d) => `${d}/index.html`));
for (const [path, title, desc, body] of py.pages) { assert.ok(title.endsWith('?') && title.length <= 60, path); assert.ok(desc.length >= 70 && desc.length <= 160, `${path} ${desc.length}`); assert.equal((body.match(/<h1/g) || []).length, 1); assert.equal((body.match(/btn--map/g) || []).length, 1, 'one ember action'); if (/<canvas/.test(body)) assert.ok(/<noscript>/.test(body), `${path} draws, so says what it shows without script`); for (const m of body.matchAll(/href="\.\.\/(lab\/[^"]+)"/g)) assert.ok(readFileSync(new URL(`../site/${m[1]}`, import.meta.url)).length, m[1]); }
}
const src = readFileSync(new URL('../site/js/pages/tools.js', import.meta.url), 'utf8'); assert.ok(!/fetch\(|localStorage|sendBeacon|XMLHttpRequest|document\.cookie/.test(src), 'nothing typed leaves the page or is kept');
console.log('tools: ok');
