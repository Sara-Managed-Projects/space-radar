// tests/test_feel.mjs -- the feel of space (internal #669): the deeper black only when asked for, from the palette's own
// edge colour; the names quiet in a flight outside a trip, the selection's kept.
//
//   node tests/test_feel.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = (p) => readFileSync(join(ROOT, p), 'utf8');
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };
const r = src('site/js/scene/renderer.js');
const SPACE = Number(/export const SPACE = (0x[0-9a-f]+)/.exec(r)[1]), DEEP = Number(/export const SPACE_DEEP = (0x[0-9a-f]+)/.exec(r)[1]);
const spaceColour = new Function('SPACE', 'SPACE_DEEP', `return ${/export const spaceColour = (.*);\n/.exec(r)[1]}`)(SPACE, DEEP);
ok(SPACE === 0x0b0e14 && spaceColour('') === SPACE && spaceColour('?look=1') === SPACE, 'today’s black stays the default');
ok(spaceColour('?space=deep') === DEEP && spaceColour('?look=1&space=deep') === DEEP && spaceColour('?space=deeper') === SPACE, 'the deeper black only when asked for');
const tokens = src('site/css/ui.css');
ok(new RegExp(`--sr-space-edge:\\s*#${DEEP.toString(16).padStart(6, '0')}`).test(tokens), 'the deeper black is the palette’s own edge colour');
ok(/renderer\.setClearColor\(space, 1\)/.test(r) && /scene\.background = new THREE\.Color\(space\)/.test(r), 'one colour for the clear and the background');
const css = src('site/css/ui.css');
ok(/html\[data-sr-moving\]:not\(\.sr-trip-mode\) #labels \.label:not\(\[data-kind='selection'\]\) \{\s*opacity: 0\.25;/.test(css), 'in a flight the other names whisper, the selection’s does not');
ok(/html:not\(\.sr-trip-mode\) #labels \.label \{\s*transition: opacity var\(--sr-slow\) var\(--sr-ease\);/.test(css), 'they fade on the shared tokens');
const main = src('site/js/main.js');
ok(/const moving = !!cameraRig\.state\.flying && !document\.documentElement\.classList\.contains\('sr-trip-mode'\);/.test(main) && /toggleAttribute\('data-sr-moving', moving\)/.test(main), 'the loop marks a flight, not a trip');
console.log(`feel: ${n} checks ok`);
