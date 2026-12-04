// tests/test_feel.mjs -- the feel of space (internal #669): the names quiet in a flight outside a trip, the selection's kept.
//
//   node tests/test_feel.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = (p) => readFileSync(join(ROOT, p), 'utf8');
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };
const css = src('site/css/ui.css');
ok(/html\[data-sr-moving\]:not\(\.sr-trip-mode\) #labels \.label:not\(\[data-kind='selection'\]\) \{\s*opacity: 0\.25;/.test(css), 'in a flight the other names whisper, the selection’s does not');
ok(/html:not\(\.sr-trip-mode\):not\(\[data-sr-moving\]\) #labels \.label \{\s*transition: opacity var\(--sr-slow\) var\(--sr-ease\);/.test(css), 'quiet at once, back on a fade on the shared tokens');
const main = src('site/js/main.js');
ok(/const moving = !!cameraRig\.state\.flying && !document\.documentElement\.classList\.contains\('sr-trip-mode'\);/.test(main) && /toggleAttribute\('data-sr-moving', moving\)/.test(main), 'the loop marks a flight, not a trip');
console.log(`feel: ${n} checks ok`);
