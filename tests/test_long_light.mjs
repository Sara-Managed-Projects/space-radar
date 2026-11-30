// node tests/test_long_light.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { clockText, lerpStops, dotsShown } from '../site/long-light/longlight.js';
assert.equal(clockText(1e-32), 'in the first instants'); assert.equal(clockText(1), '1 second'); assert.equal(clockText(300), '5 minutes'); assert.equal(clockText(4.35e17), '13.8 billion years');
assert.equal(lerpStops(2.5, 9).f, 0.5); assert.equal(lerpStops(99, 9).b, 8);
assert.equal(dotsShown(600, 800), 0, 'no dot while the opening text is read'); assert.equal(dotsShown(280, 800), 0); assert.equal(dotsShown(0, 800), 1);
const html = readFileSync(new URL('../site/long-light/index.html', import.meta.url), 'utf8');
const stops = html.match(/<li data-t=/g).length; assert.equal(stops, 9);
for (const li of html.split('<li data-t=').slice(1)) { assert.match(li, /class="ll-src"><a href="https:\/\//, 'every stop has a source'); assert.match(li, /How we know/); }
assert.match(html, /name="robots" content="noindex"/); assert.doesNotMatch(html, /<script(?![^>]*src=)/, 'no inline script');
console.log('long light: ok');
