// tests/test_cometlook.mjs -- the pure rules of scene/cometlook.js (the comet's coma, jets and tails) and the lazy loading contract.
//   * activity rises as the comet nears the Sun, 0 beyond 3.2 au, 1 inside 0.6 au;
//   * the coma grows with activity;
//   * jets leave the SUN-FACING hemisphere only (the group's -X is the Sun), are unit vectors, and are repeatable from a seed;
//   * scene/models.js does not import cometlook.js statically (it is fetched on demand, never in the boot graph).
import { readFileSync } from 'node:fs';
const ok = (c, m) => { if (!c) { console.error('FAIL: ' + m); process.exit(1); } };
const src = readFileSync(new URL('../site/js/scene/cometlook.js', import.meta.url), 'utf8');
const pure = src.slice(src.indexOf('const NUC'), src.indexOf('// The renderer'));
const mod = new Function(`${pure.replace(/export /g, '')}; return { activityAt, comaRadius, jetDirections };`)();
ok(mod.activityAt(5) === 0 && mod.activityAt(0.4) === 1, 'activity: 0 far, 1 near');
ok(mod.activityAt(2.0) > mod.activityAt(2.5), 'activity falls with distance');
ok(mod.activityAt(NaN) > 0 && mod.activityAt(NaN) < 1, 'unknown distance: a middling activity');
ok(mod.comaRadius(1) > mod.comaRadius(0) * 2, 'the coma grows with activity');
const d = mod.jetDirections(7, 5);
ok(d.length >= 3, 'at least three jets');
for (const v of d) { ok(v[0] < 0, 'a jet leaves the sunlit side'); ok(Math.abs(Math.hypot(...v) - 1) < 1e-9, 'unit vector'); }
ok(JSON.stringify(d) === JSON.stringify(mod.jetDirections(7, 5)), 'repeatable from its seed');
const models = readFileSync(new URL('../site/js/scene/models.js', import.meta.url), 'utf8');
ok(!/^import .*cometlook/m.test(models) && /import\('\.\/cometlook\.js'\)/.test(models), 'models.js loads cometlook.js on demand only');
ok(/1P\\\//.test(models) && /index: 2, axes: \[1, 8 \/ 15, 8 \/ 15\], km: 15 \}/.test(models), '1P/Halley takes the elongated nucleus in NASA\'s 15 x 8 x 8 km proportions (models/layers-11)');
console.log('cometlook ok');
