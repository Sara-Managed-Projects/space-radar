// tests/test_pages_no_three.mjs -- the crawlable pages' script (pages/live.js) never fetches three.js or the scene (perf review,
// 11 Dec 2026). /today/ and /planets-tonight/ name tonight's planets and Moon; through sky/tonightbest.js -> ui/labels.js they
// fetched three.js, the worlds and the real models' table, about 290 KB compressed, and ran none of it. sky/tonightsky.js is
// the pure half they use now. This walks what a page fetches on load: every static import, plus the lazy import()s of
// pages/live.js and ui/daycard.js themselves, one level. Deeper lazy imports behind a press (a share sheet, a mission's
// path) may still reach the scene, as they did before, and are not counted. Single-quoted specifiers only (the house style).
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join, normalize, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const JS = join(dirname(dirname(fileURLToPath(import.meta.url))), 'site', 'js');
const LAZY_FROM = new Set(['pages/live.js', 'ui/daycard.js']);
const STATIC = /^\s*(?:import|export)\s[^;]*?from\s+'([^']+)'|^\s*import\s+'([^']+)'/gm;
const LAZY = /import\('([^']+)'\)/g;
const seen = new Set(['pages/live.js']);
const queue = ['pages/live.js'];
const parent = new Map();
while (queue.length) {
  const f = queue.shift();
  const path = join(JS, f);
  if (!existsSync(path)) continue;
  const src = readFileSync(path, 'utf8');
  const specs = [...src.matchAll(STATIC)].map((m) => m[1] || m[2]);
  if (LAZY_FROM.has(f)) specs.push(...[...src.matchAll(LAZY)].map((m) => m[1]));
  for (const s of specs) {
    const d = relative(JS, normalize(join(dirname(path), s)));
    if (!seen.has(d)) { seen.add(d); parent.set(d, f); queue.push(d); }
  }
}
const chain = (d) => { const out = [d]; while (parent.has(out[out.length - 1])) out.push(parent.get(out[out.length - 1])); return out.join(' <- '); };
const bad = [...seen].filter((d) => /three\.(module|core)/.test(d) || d.startsWith('scene/') || d === 'ui/labels.js');
if (bad.length) {
  console.error('pages/live.js reaches the map\'s 3D code:\n  ' + bad.slice(0, 6).map(chain).join('\n  '));
  process.exit(1);
}
if (!seen.has('sky/tonightsky.js')) { console.error('pages/live.js no longer loads sky/tonightsky.js: this test walks the wrong graph'); process.exit(1); }
console.log(`pages without three ok: pages/live.js and what it loads are ${seen.size} modules, none of them three.js, the scene or ui/labels.js`);
