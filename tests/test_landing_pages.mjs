// The two landing pages (internal #663): the film's sums, the light path, true prices, no invented words.
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { frameAt, readShare, filmAllowed, beatAt, loadOrder, liveCount } from '../site/welcome/welcome.js';
assert.deepEqual([0, 0.5, 1, 2, -1].map((p) => frameAt(p, 11)), [0, 5, 10, 10, 0]);
assert.equal(readShare(0, 1000, 500), 0); assert.equal(readShare(-250, 1000, 500), 0.5); assert.equal(readShare(-900, 1000, 500), 1); assert.equal(readShare(0, 400, 500), 0);
assert.equal(filmAllowed({}, true), false); assert.equal(filmAllowed({}, false), true); assert.equal(filmAllowed({ connection: { saveData: true } }, false), false); for (const t of ['2g', 'slow-2g', '3g']) assert.equal(filmAllowed({ connection: { effectiveType: t } }, false), false, t); assert.equal(filmAllowed({ connection: { effectiveType: '4g' } }, false), true);
assert.equal(beatAt([{ from: 0, to: 0.2 }, { from: 0.3, to: 0.5 }], 0.25), -1); assert.equal(beatAt([{ from: 0, to: 0.2 }, { from: 0.3, to: 0.5 }], 0.4), 1);
const o = loadOrder(50); assert.equal(o.length, 50); assert.equal(new Set(o).size, 50); assert.deepEqual(o.slice(0, 2), [0, 49]);
assert.equal(await liveCount(async () => ({ ok: false })), null); assert.equal((await liveCount(async () => ({ ok: true, json: async () => ({ snapshots: { 'celestrak-active': { items: 5, fetched_at: '2026-12-01T00:00:00Z' } } }) }))).items, 5); assert.equal(await liveCount(async () => ({ ok: true, json: async () => ({ snapshots: {} }) })), null);
for (const d of ['sky', 'night']) { const f = new URL(`../site/welcome/${d}/index.html`, import.meta.url); if (!existsSync(f)) continue; const h = readFileSync(f, 'utf8'); for (const w of ['noindex', '$0', '$3', '$24', '$8', '$64', '$9', 'support@spaceradar.ai', 'Payments are not working', 'Planned', 'no account']) assert.ok(h.includes(w), `${d}: ${w}`); for (const m of h.matchAll(/(?:src|srcset|href|poster)="(\.\.\/media\/[^" ]+)/g)) assert.ok(existsSync(new URL(m[1], f)), `${d}: ${m[1]} is a file`); assert.ok(!/testimonial|trusted by|award-winning|\d+ (reviews|users)/i.test(h)); }
console.log('welcome: ok');
