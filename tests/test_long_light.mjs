// node tests/test_long_light.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { clockText, sceneAt, lst, horizon, project, pathFor, BUDGET } from '../site/long-light/longlight.js';
import { FRAG, SCENES } from '../site/long-light/scenes.js';
assert.equal(clockText(1e-32), 'first instants'); assert.equal(clockText(1), '1 second'); assert.equal(clockText(300), '5 minutes'); assert.equal(clockText(1.2e13), '380 000 years'); assert.equal(clockText(4.35e17), '13.8 billion years');
assert.equal(sceneAt(0, [10, 20, 40]), 0); assert.equal(sceneAt(30, [10, 20, 40]), 1.5); assert.equal(sceneAt(99, [10, 20, 40]), 2);
const near = (a, b, e) => assert.ok(Math.abs(a - b) < e, `${a} ${b}`);
near(lst(Date.UTC(2000, 0, 1, 12), 0), 280.46, 0.01); // Greenwich sidereal time at J2000
near(horizon(0, 90, 40, 123)[0] * 180 / Math.PI, 40, 1e-9); // the pole stands as high as the latitude
const [alt, az] = horizon(100, 20, 40, 100); near(alt * 180 / Math.PI, 70, 1e-6); near(az, Math.PI, 1e-6); // on the meridian, south
assert.equal(project(0, 0, Math.PI), null); near(project(28 * Math.PI / 180, Math.PI, Math.PI)[1], 0, 1e-9);
const html = readFileSync(new URL('../site/long-light/index.html', import.meta.url), 'utf8');
const li = html.split('<li id="s').slice(1); assert.equal(li.length, SCENES);
for (const t of li) { assert.match(t, /class="ll-src"><a href="https:\/\//); assert.match(t, /How we know/); assert.match(t, /class="ll-kind">[^<]*(illustrative|measured)/i, 'every scene says what its picture is'); }
assert.match(li[3], /WMAP Science Team/); assert.match(html, /name="robots" content="noindex"/); assert.doesNotMatch(html, /<script(?![^>]*src=)/);
assert.match(html, /id="sound" aria-pressed="false"/, 'sound is off until asked'); assert.equal((FRAG.match(/\{/g) || []).length, (FRAG.match(/\}/g) || []).length);
const js = readFileSync(new URL('../site/long-light/longlight.js', import.meta.url), 'utf8'); assert.equal(js.split('new AC()').length, 2); assert.ok(js.indexOf('new AC()') > js.indexOf("addEventListener('click'"));
assert.match(html, /Turn sound on/); assert.match(li[7], /not to scale/);
assert.deepEqual(pathFor(5, false), { low: false, scale: 1 }); assert.equal(pathFor(72, false).low, true); assert.ok(72 * 0.6 * pathFor(72, false).scale ** 2 <= BUDGET + 0.01); assert.equal(pathFor(500, false).scale, 0.5); assert.deepEqual(pathFor(5, true), { low: true, scale: 0.75 }); assert.equal(pathFor(9999, true).scale, 0.35);
console.log('long light: ok');
