import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { PAGES, skip } from './helpers/pages_dir.mjs';
import { project, place, persp, colourOf, fit } from '../site/js/pages/starmap.js';
const near = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} ${b}`);
const up = project([0, 0, 3], 1, 0); near(up[1], 3); const top = project([0, 0, 3], 1, Math.PI / 2); near(top[1], 0);
near(Math.hypot(...project([1, 2, 3], 0.7, 0.4)), Math.hypot(1, 2, 3)); // a turn keeps distances
assert.deepEqual(place([[0, 0, 10, 10], [5, 5, 10, 10], [20, 0, 5, 5]]), [true, false, true]);
assert.equal(persp([0, 0, -34], 34), null); near(persp([2, 1, 0], 34)[0], 2); assert.ok(persp([0, 0, -10], 34)[2] > 1 && persp([0, 0, 10], 34)[2] < 1, 'nearer looks larger');
assert.equal(colourOf('sdM4')[0], 14); assert.equal(colourOf('A0m...')[0], 214); assert.equal(colourOf('DG')[0], 215); assert.equal(colourOf('dM6  e')[0], 14);
if (!PAGES) { skip("the star map page's stars and frame (pages/scripts/seo_starmap.py)"); console.log('star map: ok (the drawing only)'); process.exit(0); }
const rows = JSON.parse(execFileSync('python3', ['-c', 'import sys,json;sys.path.insert(0,sys.argv[1]);import seo_starmap as s;print(json.dumps([s.stars(),s.M]))', PAGES + '/scripts'], { encoding: 'utf8' }));
const [st, M] = rows; assert.ok(st.length >= 15); assert.equal(st[0].name, 'Proxima Centauri');
for (const s of st) near(Math.hypot(...s.g), s.ly, 0.03);
for (const r of M) near(r.reduce((a, b) => a + b * b, 0), 1, 1e-9); near(M[0].reduce((a, b, i) => a + b * M[1][i], 0), 0, 1e-9);
// the north galactic pole the map uses (site/js/scene/starfield.js: 192.85948, 27.12825) must come out straight up
const D = Math.PI / 180, ra = 192.85948 * D, de = 27.12825 * D, pole = [Math.cos(de) * Math.cos(ra), Math.cos(de) * Math.sin(ra), Math.sin(de)];
near(M[2].reduce((a, b, i) => a + b * pole[i], 0), 1, 1e-8);
for (const tilt of [0, 22, 45, 90].map((d) => d * D)) for (const [w, h] of [[260, 360], [330, 500], [830, 715]]) { const P = st.map((q) => q.g), f = fit(P, tilt, 34, w, h); for (let i = 0; i < 360; i += 5) for (const p of P) { const q = persp(project(p, i * D, tilt), 34); assert.ok(q && Math.abs(q[0] * f.scale) <= w / 2 * 1.01 && Math.abs((q[1] - f.lift) * f.scale) <= h / 2 * 1.02, 'no star is cut off at any turn'); } }
console.log(`star map: ok (${st.length} stars)`);
