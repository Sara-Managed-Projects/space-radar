// tests/test_model_licence.mjs -- the owner's licence rule (22 Dec 2026, scripts/model_licence.py) on the map's side: the
// model files whose registry row says `paid_ok: false` are left out of every paid export (data/safe.js holdExport, held by
// ui/mapapi.js for srMap.picture and srMap.record.start, refused by srMap.offline.keep), and the card credits a model's open
// sources (ui/modelcredits.js, from site/data/model-credits.json).
//
//   node tests/test_model_licence.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { installDom } from './helpers/minidom.mjs';

installDom();
globalThis.CustomEvent ??= class extends Event { constructor(type, init) { super(type); this.detail = init ? init.detail : null; } };
const ROOT = new URL('..', import.meta.url);
const S = await import('../site/js/data/safe.js');
const M = await import('../site/js/ui/mapapi.js');
const C = await import('../site/js/ui/modelcredits.js');

let failed = 0;
const ok = async (name, fn) => {
  try { await fn(); console.log(`ok  ${name}`); } catch (e) { failed += 1; console.log(`FAIL ${name}\n     ${e && e.message}`); }
};

// The registry's paid_ok:false files (what scripts/check_registry.py check_model_licence holds SAFE.modelFiles equal to).
const yaml = readFileSync(new URL('registry/models.yaml', ROOT), 'utf8');
const blocked = [...yaml.matchAll(/^ {2}- \{id: [^,]+, file: site\/models\/([^,]+\.glb),.*paid_ok: false,/gm)].map((m) => m[1]).sort();

await ok('SAFE.modelFiles is the registry\'s paid_ok: false files', () => {
  assert.deepEqual([...S.SAFE.modelFiles].sort(), blocked);
});

await ok('the export hold leaves those files out with the safe view off, and only while held', () => {
  assert.equal(S.safeOn(), false);
  for (const f of S.SAFE.modelFiles) assert.equal(S.hides('modelFiles', f), false, `${f} shows with no export running`);
  const release = S.holdExport();
  const again = S.holdExport();
  assert.equal(S.exportHeld(), true);
  for (const f of S.SAFE.modelFiles) assert.equal(S.hides('modelFiles', f), true, `${f} is left out during an export`);
  assert.equal(S.hides('modelFiles', 'iss.glb'), false, 'a cleared file stays in');
  assert.equal(S.hides('deep', 'galclusters'), false, 'the hold is for models only: other safe-view kinds are not touched');
  release(); release();
  assert.equal(S.exportHeld(), true, 'an overlapping export still holds');
  again();
  assert.equal(S.exportHeld(), false);
  for (const f of S.SAFE.modelFiles) assert.equal(S.hides('modelFiles', f), false);
});

await ok('paidBlocked: the map\'s own copies of those files, nothing else', () => {
  const base = 'https://www.spaceradar.ai/';
  const files = ['comet-67p.glb'];
  assert.equal(M.paidBlocked('models/comet-67p.glb', base, files), true);
  assert.equal(M.paidBlocked('https://www.spaceradar.ai/models/comet-67p.glb?v=2', base, files), true);
  assert.equal(M.paidBlocked('models/iss.glb', base, files), false);
  assert.equal(M.paidBlocked('textures/comet-67p.glb', base, files), false);
  assert.equal(M.paidBlocked('https://elsewhere.example/models/comet-67p.glb', base, files), false);
});

// A scene with one blocked model on screen and one cleared one: srMap.picture hides the first while it draws, and puts it back.
const fakeScene = () => {
  const objs = [{ visible: true, userData: { modelFile: S.SAFE.modelFiles[0] || 'none.glb' } }, { visible: true, userData: { modelFile: 'iss.glb' } }];
  return { objs, traverse(fn) { for (const o of objs) fn(o); } };
};
await ok('srMap.picture holds the export and hides a blocked model already on screen', async () => {
  const scene = fakeScene();
  let seen = null;
  const ctx = { scene, stage: { current: () => 'earth' } };
  Object.defineProperty(ctx, 'renderer', { get() { seen = { held: S.exportHeld(), vis: scene.objs.map((o) => o.visible) }; throw new Error('no GPU in a test'); } });
  const api = M.createMapApi(ctx, globalThis);
  await assert.rejects(api.picture({ width: 100, height: 100 }));
  assert.ok(seen, 'the picture reached the renderer');
  assert.equal(seen.held, true, 'the export hold was on while the picture drew');
  assert.deepEqual(seen.vis, [!S.SAFE.modelFiles.length, true], 'a blocked model (when there is one) was hidden, the cleared one not');
  assert.deepEqual(scene.objs.map((o) => o.visible), [true, true], 'both are back after');
  assert.equal(S.exportHeld(), false, 'the hold is released after');
});

await ok('the export paths in ui/mapapi.js go through the hold', () => {
  const src = readFileSync(new URL('site/js/ui/mapapi.js', ROOT), 'utf8');
  assert.match(src, /start: async \(opts = \{\}\) => \{\n\s+const release = holdForExport\(\);/);
  assert.match(src, /const release = holdForExport\(\);\n\s+try \{ return await \(await wantRec\(\)\)\.picture/);
  assert.match(src, /paidBlocked\(u, pageBase\(\)\) \? null : offlineRoute/);
  const rm = readFileSync(new URL('site/js/scene/realmodels.js', ROOT), 'utf8');
  assert.match(rm, /return m && hides\('modelFiles', m\.file\) \? null : m;/, 'realModelFor places no held file');
  assert.equal((rm.match(/userData\.modelFile = entry\.file/g) || []).length, 2, 'both ways a file loads carry its name');
});

await ok('the card credits a model and its open sources, each a link', () => {
  const make = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null && text !== '') n.textContent = String(text); return n; };
  const copy = { line: 'Model: {credit} · {licence}', sources: 'Sources:' };
  const nodes = C.creditNodes({ m: '3D model: NASA', l: 'public domain', r: [['IHEP/CAS', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Yutu_rover.jpg'], ['x', '', 'javascript:alert(1)']] }, copy, make);
  assert.equal(nodes.length, 3);
  assert.equal(nodes[0].textContent, 'Model: 3D model: NASA · public domain');
  const items = nodes[2].children;
  assert.equal(items.length, 2);
  assert.equal(items[0].children[0].href, 'https://commons.wikimedia.org/wiki/File:Yutu_rover.jpg');
  assert.equal(items[1].children[0].tagName.toLowerCase(), 'span', 'a link that is not https is shown as text');
  assert.deepEqual(C.creditNodes(null, copy, make), []);
});

await ok('the credits table covers every model file, and every open source the registry names', () => {
  const t = JSON.parse(readFileSync(new URL('site/data/model-credits.json', ROOT), 'utf8'));
  const files = [...yaml.matchAll(/^ {2}- \{id: [^,]+, file: site\/models\/([^,]+\.glb),/gm)].map((m) => m[1]);
  for (const f of files) assert.ok(t[f] && t[f].m, `${f} has a credit line`);
  const credits = readFileSync(new URL('CREDITS.md', ROOT), 'utf8');
  assert.ok(credits.includes('## 3b-credits. Every open source our 3D models draw on'), 'CREDITS.md carries the list');
});

await ok('every language says the two lines, and English keeps them off the first visit (copy/en.later.js)', () => {
  assert.ok(!/modelCredits/.test(readFileSync(new URL('site/js/copy/en.js', ROOT), 'utf8')), 'copy/en.js is in the boot graph');
  assert.match(readFileSync(new URL('site/js/copy/en.later.js', ROOT), 'utf8'), /modelCredits: \{\n\s+line: '[^']*\{credit\}[^']*\{licence\}[^']*',\n\s+sources: '/);
  for (const lang of ['de', 'es', 'fr', 'pt', 'ru', 'uk', 'zh', 'hi', 'he', 'ar']) {
    const src = readFileSync(new URL(`site/js/copy/${lang}.js`, ROOT), 'utf8');
    assert.match(src, /"?modelCredits"?: \{\n\s+"?line"?: "[^"]*\{credit\}[^"]*\{licence\}[^"]*",\n\s+"?sources"?: "/, `${lang} modelCredits`);
  }
  assert.match(readFileSync(new URL('site/js/ui/cards.js', ROOT), 'utf8'), /import\('\.\/modelcredits\.js'\)/, 'the card fetches the credits module on use');
});

// The lead's rule for redraws (22 Dec 2026): a news site's or a maker's picture, all rights reserved, may be LOOKED AT ONLY; it is
// neither a non-open citation nor a reason to keep a file of ours out of paid use. Only Gunter's Space Page and ESA eoPortal are refused.
await ok('a looked-at-only picture keeps an own build paid_ok and is not refused; Gunter and eoPortal are', () => {
  const py = `import sys, json; sys.path.insert(0, 'scripts'); import model_licence as ml
row = {'id': 'x', 'kind': 'built-from-dimensions', 'origin': 'built', 'credit': 'c',
       'licence': "The numbers are facts (GCAT CC BY 4.0, credited); the shape is this project's, under this repository's licence.",
       'references': [{'url': 'https://news.example.cn/pic.jpg', 'licence': 'all rights reserved, looked at only', 'credit': 'a news site', 'read': '2026-12-22', 'use': 'LOOKED AT ONLY for the layout'}]}
bad = dict(row, references=row['references'] + [{'url': 'https://space.skyrocket.de/doc_sdat/x.htm', 'licence': 'x', 'credit': 'x', 'read': '2026-12-22', 'use': 'x'}])
eo = dict(row, references=[{'url': 'https://www.eoportal.org/satellite-missions/x', 'licence': 'x', 'credit': 'x', 'read': '2026-12-22', 'use': 'x'}])
print(json.dumps([ml.file_class(row), ml.paid_ok_of(row), bool(ml.non_open_citations(row)), bool(ml.non_open_citations(bad)), bool(ml.non_open_citations(eo))]))`;
  const out = JSON.parse(execFileSync('python3', ['-c', py], { cwd: fileURLToPath(ROOT), encoding: 'utf8' }));
  assert.deepEqual(out, ['own', true, false, true, true]);
});

if (failed) { console.log(`${failed} failed`); process.exit(1); }
console.log('model licence: all ok');
