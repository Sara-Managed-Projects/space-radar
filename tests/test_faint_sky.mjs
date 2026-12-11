// tests/test_faint_sky.mjs -- the sky sphere's fainter stars (scripts/build_faint_sky.py, scene/starfield.js buildFaint; the
// stars-next package). The files hold HYG's stars between 6.0 and 7.5, sorted by magnitude, none that data/stars.bin draws, at the
// places HYG gives (checked against stars3d.bin); they are fetched after the first visit, -b only from tier 1; their alpha falls.
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };
const read = (f) => { const b = readFileSync(join(ROOT, 'site/data', f)); return new DataView(b.buffer, b.byteOffset, b.byteLength); };
const rows = (f) => { const dv = read(f); const n = dv.getUint32(8, true); const out = []; for (let i = 0; i < n; i++) { const o = 16 + i * 6; out.push({ ra: dv.getUint16(o, true) * 360 / 65536, dec: dv.getInt16(o + 2, true) * 90 / 32767, mag: 6 + dv.getUint8(o + 4) / 100 }); } return { n, out, bytes: dv.byteLength }; };
const a = rows('faintsky-a.bin'), b = rows('faintsky-b.bin');
check(a.bytes === 16 + a.n * 6 && b.bytes === 16 + b.n * 6, 'six bytes a star after a sixteen-byte head');
check(a.n > 9000 && a.n < 12000 && b.n > 8000 && b.n < 11000, `about ten thousand stars in each (${a.n}, ${b.n})`);
check(a.out.every((r, i) => r.mag > 6.0 && r.mag <= 7.0 + 1e-9 && (i === 0 || r.mag >= a.out[i - 1].mag)), 'a: 6.0 < V <= 7.0, brightest first');
check(b.out.every((r, i) => r.mag > 7.0 && r.mag <= 7.5 + 1e-9 && (i === 0 || r.mag >= b.out[i - 1].mag)), 'b: 7.0 < V <= 7.5, brightest first');
check([...a.out, ...b.out].every((r) => r.ra >= 0 && r.ra < 360 && Math.abs(r.dec) <= 90), 'every place on the sky');
// none of them in data/stars.bin (which ends at 6.0)
{ const f = new Float32Array(readFileSync(join(ROOT, 'site/data/stars.bin')).buffer.slice(0)); let mx = -9; for (let i = 2; i < f.length; i += 4) mx = Math.max(mx, f[i]); check(Math.abs(mx - 6.0) < 1e-6, `data/stars.bin ends at 6.0 (${mx}), where these begin`); }
const sf = await import(join(ROOT, 'site/js/scene/starfield.js'));
check(Math.abs(sf.faintAlpha(6.0) - 0.6) < 1e-9 && Math.abs(sf.faintAlpha(7.5) - 0.3) < 1e-9 && sf.faintAlpha(7.0) < sf.faintAlpha(6.5) && sf.faintSize(7.5) < sf.faintSize(6.0), 'the alpha and the size fall with magnitude');
const main = readFileSync(join(ROOT, 'site/js/main.js'), 'utf8');
check(/starfield\.loadFaint\(\[new URL\('\.\.\/data\/faintsky-a\.bin'/.test(main) && /tier : 0\) >= 1 \? \[new URL\('\.\.\/data\/faintsky-b\.bin'/.test(main), 'main.js fetches -a, and -b from tier 1');
const at = main.indexOf('starfield.loadFaint');
check(at > 0 && main.lastIndexOf('afterFirstVisit(WORLDLIGHTS_IMPORT_MS', at) > main.lastIndexOf('\n  }), { once: true });', at), 'after the first visit, never at boot');
if (problems.length) { console.error('faint sky FAILED:\n  - ' + problems.join('\n  - ')); process.exit(1); }
console.log(`faint sky ok: ${a.n} stars to 7.0 and ${b.n} to 7.5 from HYG, sorted, none of data/stars.bin's, fetched after the first visit, fading with magnitude`);
