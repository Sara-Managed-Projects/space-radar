// The second landing page (internal #663): the legs' sums, the orbit, its own list of media, true words.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { LEGS, TOTAL, FADE, legAt, startOf, frameOf, place, settle, wordsAt, step, energy } from '../site/welcome/sky/sky.js';
assert.equal(TOTAL, 192); assert.deepEqual(LEGS.map((l) => l.n), [36, 36, 36, 48, 36]);
assert.deepEqual([legAt(0).k, legAt(1).k, legAt(0).light, legAt(1).light], [0, 4, 1, 1]);
for (let k = 1; k < 5; k++) { const a = legAt(startOf(k) - 1e-6), b = legAt(startOf(k) + 1e-6); assert.equal(a.k, k - 1); assert.equal(b.k, k); assert.ok(a.light < 0.01 && b.light < 0.01, 'legs meet on black'); }
for (const l of LEGS) { let was = -1; for (let u = 0; u <= 1; u += 0.01) { const f = frameOf(l, u); assert.ok(f >= was && f <= l.n - 1); was = f; } assert.equal(frameOf(l, 0), 0); assert.equal(frameOf(l, 1), l.n - 1); }
for (const l of LEGS) { const w = place(l, 1440, 900, 1920, 1080); assert.ok(w.x <= 0 && w.y <= 0 && w.x + w.w >= 1440 && w.y + w.h >= 900, 'a wide screen is covered'); const t = place(l, 390, 844, 1920, 1080); assert.ok(Math.abs(t.x + l.cx * t.w - 195) < 1e-6, 'the object is in the middle of a phone'); assert.ok(Math.abs(t.w - 390 * l.tall) < 1e-6); }
assert.equal(settle(3.4, 0), 3); assert.equal(settle(3.4, 9), 3.4); assert.ok(settle(3.4, 0.5) > 3 && settle(3.4, 0.5) < 3.4); for (let x = 0; x < 6; x += 0.1) assert.ok(Math.abs(settle(x, 0.7) - x) <= 0.5);
// Saturn's last frame spans 12 to 83.5 per cent of its width: the whole ring is on the phone
{ const t = place(LEGS[1], 390, 844, 1920, 1080); assert.ok(t.x + 0.108 * t.w >= -4 && t.x + 0.834 * t.w <= 394, 'the ring is whole'); }
// a circle stays one, energy is kept, 1.45 is faster than escape (the root of 2)
{ let b = { x: 1, y: 0, vx: 0, vy: 1 }; const e = energy(b); for (let i = 0; i < 5000; i++) { b = step(b, 0.006); assert.ok(Math.abs(Math.hypot(b.x, b.y) - 1) < 1e-3); } assert.ok(Math.abs(energy(b) - e) < 1e-6); }
{ let b = { x: 1, y: 0, vx: 0, vy: 1.15 }, far = 0; const e = energy(b), a = -1 / (2 * e); for (let i = 0; i < 8000; i++) { b = step(b, 0.006); far = Math.max(far, Math.hypot(b.x, b.y)); } assert.ok(Math.abs(far - (2 * a - 1)) < 0.01, 'the far point of the ellipse'); assert.ok(far < 2.1, 'the ellipse stays in the picture, 2.1 each way'); }
assert.ok(energy({ x: 1, y: 0, vx: 0, vy: 1.45 }) > 0); assert.ok(energy({ x: 1, y: 0, vx: 0, vy: 1.25 }) < 0); assert.ok(1.45 > Math.SQRT2 && FADE > 0);
const at = (p) => readFileSync(new URL(p, import.meta.url), 'utf8'), h = at('../site/welcome/sky/index.html'), own = JSON.parse(at('../site/welcome/sky/media.json')), night = JSON.parse(at('../site/welcome/media.json'));
assert.notEqual(own.key, night.key); for (const m of h.matchAll(/\/welcome-media\/(\w+)\/([\w./-]+\.(?:avif|webp))/g)) { const list = m[1] === own.key ? own : m[1] === night.key ? night : null; assert.ok(list && list.files[m[2]], `${m[1]}/${m[2]} is in a list`); }
assert.deepEqual([0, 0.3, 0.5, 0.75, 1].map(wordsAt), [0, 0, 0, 0.5, 1]);
assert.ok(!/Payments are not working/.test(h)); assert.equal((h.match(/Plans are not on sale yet/g) || []).length, 1);
{ const out = JSON.parse(execFileSync('python3', ['-c', 'import sys,json;sys.path.insert(0,"scripts");import build_welcome_sky as b;p=open("templates/welcome/plans.part.html").read();print(json.dumps([b.plans(p,True),b.plans(p,False)]))'], { cwd: new URL('..', import.meta.url), encoding: 'utf8' })); assert.ok(!/plans__note/.test(out[0]) && /class="tiers"/.test(out[0])); assert.equal((out[1].match(/plans__note/g) || []).length, 1); }
for (const w of ['noindex', 'Tiangong', '$5', '$40', '$10', '$80', '$9', '843 of the tracked satellites', 'modelled', 'Planned', 'Picture credits', 'A. Smercina', 'CC BY 4.0']) assert.ok(h.includes(w), w);
assert.ok(!/<!--[\w-]+-->/.test(h)); assert.ok(!/flew|every satellite|account\.spaceradar\.ai\/v1|testimonial|trusted by/i.test(h)); assert.equal((h.match(/<h1/g) || []).length, 1);
console.log('landing sky: ok');
