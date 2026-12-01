import assert from 'node:assert/strict';
import { sunHeight, light, address } from '../site/js/pages/cameras.js';
// On the equator at longitude 0: overhead near noon on the March equinox, under the feet at midnight; at 23.44 south overhead near noon on the December solstice.
const best = (day, lat) => Math.max(...Array.from({ length: 121 }, (_, i) => sunHeight(day + (660 + i) * 6e4, lat, 0)));
assert.ok(best(Date.UTC(2026, 2, 20), 0) > 89.3); assert.ok(sunHeight(Date.UTC(2026, 2, 20, 0, 7), 0, 0) < -88);
assert.ok(best(Date.UTC(2026, 11, 21), -23.44) > 89.5); assert.ok(Math.abs(best(Date.UTC(2026, 11, 21), 40) - 26.56) < 0.2);
assert.deepEqual([light(10), light(-6), light(-30)], ['day', 'dusk', 'night']); assert.equal(address('a.jpg', 120000), 'a.jpg?t=2');
console.log('cameras sun: ok');
