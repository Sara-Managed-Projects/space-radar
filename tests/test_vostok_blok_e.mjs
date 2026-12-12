// tests/test_vostok_blok_e.mjs -- SL-3 R/B is the Vostok third stage, Blok E, and wears its own file (release 2.0.0, batch m2-buses; forge #60).
//   1. A rocket named SL-3 R/B gets vostok-blok-e.glb (made from dimensions, not generic); its debris and a satellite of that name do not.
//   2. The generic stage still answers every other stage name, and the stage still held (Ariane 40) keeps it, and the seven D2 built wear their own files:
//      a held family never wears a guess.
//   node tests/test_vostok_blok_e.mjs
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const problems = [];
const check = (ok, what) => { if (!ok) problems.push(what); };
const { realModelFor } = await import(pathToFileURL(join(ROOT, 'site/js/scene/realmodels.js')).href);
await import(pathToFileURL(join(ROOT, 'site/js/scene/sourcedtables.js')).href); // the CubeSat and bus tables come with the card and the shapes, not the boot (scene/sourcedtables.js)
const rec = (name, klass) => ({ id: `x-${name}`, name, klass, layer: 'active', meta: {} });

const e = realModelFor(rec('SL-3 R/B', 'rocket'));
check(e && e.file === 'vostok-blok-e.glb' && e.made === 'dimensions' && !e.generic, `SL-3 R/B wears ${e && (e.file || e.build)}`);
check(existsSync(join(ROOT, 'site/models/vostok-blok-e.glb')), 'vostok-blok-e.glb is not on disc');
check(!realModelFor(rec('SL-3 DEB', 'debris')) || realModelFor(rec('SL-3 DEB', 'debris')).file !== 'vostok-blok-e.glb', 'SL-3 debris wears the stage');
check(!realModelFor(rec('SL-3 R/B', 'satellite')) || realModelFor(rec('SL-3 R/B', 'satellite')).file !== 'vostok-blok-e.glb', 'a satellite named SL-3 R/B wears the stage');
// D2 (#1622) gave seven of the once-held stages their own files; Ariane 40 is still held.
for (const [name, file] of [['SL-16 R/B', 'zenit2-stage2.glb'], ['SL-14 R/B', 'tsyklon3-stage3.glb'], ['CZ-4B R/B', 'cz4-stage3.glb'], ['CZ-4C R/B', 'cz4-stage3.glb'], ['CZ-2C R/B', 'cz2c-stage2.glb'], ['SL-12 R/B(2)', 'blok-dm.glb'], ['BREEZE-M R/B', 'breezem-core.glb']]) {
  const g = realModelFor(rec(name, 'rocket'));
  check(g && String(g.file || '').endsWith(file), `${name} wears its own stage ${file} since D2 (got ${g && (g.file || g.build)})`);
}
for (const held of ['ARIANE 40 R/B']) {
  const g = realModelFor(rec(held, 'rocket'));
  check(g && g.build === 'stage' && !g.file && g.generic === true, `${held} is held and must keep the generic stage (got ${g && (g.file || g.build)})`);
}
if (problems.length) { console.error('vostok blok e FAILED:\n  ' + problems.join('\n  ')); process.exit(1); }
console.log('vostok blok e ok: SL-3 R/B wears the Blok E file; its debris does not; the held stages keep the generic stage');
