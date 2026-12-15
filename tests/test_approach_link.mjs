// tests/test_approach_link.mjs -- a predicted close approach opened from a link (ui/approachlink.js, ui/urlstate.js):
//   node tests/test_approach_link.mjs
//
//   1. the link: `#approach=<a>,<b>,<TCA>&r=<metres>` read and made (parseApproach, parseRangeM, approachHash), and
//      everything malformed refused (one number, the same number twice, a date outside the map's years, a fraction);
//   2. at boot the clock goes to the closest approach and stands still, and a `t` beside it wins (bootLink);
//   3. the frame, never narrower than MIN_FRAME_KM; the line solid only within a minute of the closest approach;
//   4. the note: SOCRATES's number in it and no other, one missing object named, both missing said, an old one said;
//   5. open() against a fake map: both found (the first selected, both layers on), one missing, none (nothing selected,
//      no throw), a malformed link (one line, the keys leave the address); choosing another object ends it;
//   6. the close-calls rows open the link; the module is never in the boot graph; every new word in all 11 languages.
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const JS = join(ROOT, 'site/js');
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };

globalThis.document = globalThis.document || { dispatchEvent() {} };
globalThis.CustomEvent = globalThis.CustomEvent || class { constructor(type, init) { this.type = type; this.detail = init && init.detail; } };

const U = await import(join(JS, 'ui/urlstate.js'));
const A = await import(join(JS, 'ui/approachlink.js'));
const { COPY } = await import(join(JS, 'copy/en.js'));
const W = COPY.ops.reentry;
const TCA = Date.UTC(2026, 11, 15, 15, 30, 51);

// 1. the link
const p = U.parseApproach('25544,12465,2026-12-15T15:30:51Z');
check(p && p.a === 25544 && p.b === 12465 && p.tcaMs === TCA, `parseApproach reads the pair and the instant: ${JSON.stringify(p)}`);
for (const bad of ['', '25544', '25544,25544,2026-12-15T15:30:51Z', '25544,12465', '25544,12465,soon', '25544,12465,2400-01-01T00:00:00Z',
  '25544.5,12465,2026-12-15T15:30:51Z', '-1,12465,2026-12-15T15:30:51Z', '0,12465,2026-12-15T15:30:51Z', '1234567890,1,2026-12-15T15:30:51Z', null, undefined]) {
  check(U.parseApproach(bad) === null, `parseApproach refuses ${JSON.stringify(bad)}`);
}
check(U.parseRangeM('353') === 353 && U.parseRangeM('0') === 0, 'parseRangeM reads whole metres');
for (const bad of ['', '-3', '3.5', 'x', '123456789', null]) check(U.parseRangeM(bad) === null, `parseRangeM refuses ${JSON.stringify(bad)}`);
check(U.approachHash(25544, 12465, TCA + 218, 353) === '#approach=25544,12465,2026-12-15T15:30:51Z&r=353', `approachHash: ${U.approachHash(25544, 12465, TCA + 218, 353)}`);
check(U.approachHash(25544, 12465, TCA, null) === '#approach=25544,12465,2026-12-15T15:30:51Z', 'approachHash without a range has no r');
check(U.KEYS.includes('approach') && U.KEYS.includes('r') && U.KEYS[U.KEYS.length - 1] === 'cam', 'approach and r are keys, cam still last');

// 2. boot: the clock at the closest approach, standing still; a `t` beside it wins
const fakeClock = () => ({ t: 0, paused: false, goTo(ms) { this.t = ms; }, setPaused(v) { this.paused = !!v; }, rates: () => [1], setRate() {}, now() { return this.t; } });
const withHash = (hash, fn) => { globalThis.location = { hash, pathname: '/', search: '' }; try { return fn(); } finally { delete globalThis.location; } };
let c = fakeClock();
withHash('#approach=25544,12465,2026-12-15T15:30:51Z&r=353', () => U.bootLink(c));
check(c.t === TCA && c.paused, `bootLink sets the clock to the TCA and pauses it (t=${c.t}, paused=${c.paused})`);
c = fakeClock();
const later = Date.UTC(2026, 11, 15, 16, 0, 0);
withHash('#t=2026-12-15T16:00:00Z&approach=25544,12465,2026-12-15T15:30:51Z', () => U.bootLink(c));
check(c.t === later && c.paused, 'a `t` beside the approach wins, and the clock still stands still');
c = fakeClock();
withHash('#approach=nonsense', () => U.bootLink(c));
check(c.t === 0 && !c.paused, 'a malformed approach leaves the clock alone');

// 3. frame and line
check(A.frameKm(0.353) === A.MIN_FRAME_KM && A.frameKm(NaN) === A.MIN_FRAME_KM && A.frameKm(40) === 160, 'frameKm: four times the separation, never under the minimum');
check(A.lineState(TCA, TCA) === 'solid' && A.lineState(TCA + 59_000, TCA) === 'solid', 'the line is solid at the closest approach');
check(A.lineState(TCA + 61_000, TCA) === 'dashed' && A.lineState(TCA - 3_600_000, TCA) === 'dashed' && A.lineState(NaN, TCA) === 'dashed', 'and dashed away from it');
check(A.frameKm(22, 8) === 176 && A.frameKm(5, 8) === A.MIN_FRAME_KM, 'a phone frames twice as wide');
const mid = A.midpoint({ x: 0, y: 2, z: 4 }, { x: 2, y: 4, z: 0 });
check(mid.x === 1 && mid.y === 3 && mid.z === 2 && A.midpoint(null, mid) === mid, 'the camera follows the pair\'s middle');
check(A.pairEnds({ x: 0, y: 0, z: 0 }, { x: 3, y: 4, z: 0 }).len === 5 && A.pairEnds(null, { x: 1, y: 0, z: 0 }) === null && A.pairEnds({ x: 1, y: 1, z: 1 }, { x: 1, y: 1, z: 1 }) === null, 'pairEnds');

// 4. the note
const fmtv = { when: () => '15 Dec 2026, 15:30', metres: (m) => String(m) };
const full = A.noteText(W, { tcaMs: TCA, rangeM: 353, missing: [], nowMs: TCA, ...fmtv });
const src = readFileSync(join(JS, 'ui/approachlink.js'), 'utf8');
check(/timeText\.utcTime\(ms\)/.test(src), 'the note gives the time of day, not the date alone');
check(full === `Closest approach 15 Dec 2026, 15:30 UTC: 353 m apart, as CelesTrak SOCRATES predicts. ${W.approachDrawn}`, `the note: ${full}`);
const one = A.noteText(W, { tcaMs: TCA, rangeM: 353, missing: [12465], nowMs: TCA, ...fmtv });
check(one.startsWith('NORAD 12465 is not on this map. ') && one.includes('353 m'), `one missing: ${one}`);
const none = A.noteText(W, { tcaMs: TCA, rangeM: null, missing: [25544, 12465], nowMs: TCA, ...fmtv });
check(none.startsWith('Neither object is on this map. ') && !/\bm apart\b/.test(none), `none, no range: ${none}`);
const old = A.noteText(W, { tcaMs: TCA, rangeM: 353, missing: [], nowMs: TCA + 4 * 86400e3, ...fmtv });
check(old.endsWith(W.approachOld), `an old approach says so: ${old}`);
const dark = A.noteText(W, { tcaMs: TCA, rangeM: 353, missing: [], nowMs: TCA, shadow: true, ...fmtv });
check(dark.endsWith(`${W.approachDrawn} ${W.approachShadow}`), `both in Earth's shadow is said: ${dark}`);
check(!A.noteText(W, { tcaMs: TCA, rangeM: 353, missing: [12465], nowMs: TCA, shadow: true, ...fmtv }).includes(W.approachShadow), 'not when one is missing');
// the overlay hides behind the Earth
const O = { x: 0, y: 0, z: 0 };
check(A.behindSphere({ x: -10, y: 0, z: 0 }, { x: 10, y: 0, z: 0 }, O, 1) === true, 'a point across the sphere is hidden');
check(A.behindSphere({ x: -10, y: 0, z: 0 }, { x: -5, y: 0, z: 0 }, O, 1) === false && A.behindSphere({ x: -10, y: 5, z: 0 }, { x: 10, y: 5, z: 0 }, O, 1) === false, 'a point this side of it, or past its edge, is not');
check(/approachOther/.test(src) && /approachRange/.test(src) && /lineState|state === 'solid'/.test(src), 'the other object is named and the miss distance tagged on the line');

// 5. open() against a fake map
function fakeMap(have) {
  const recs = new Map(have.map((n) => [`sat-${n}`, { id: `sat-${n}`, layer: n === 25544 ? 'stations' : 'visual' }]));
  const on = new Set();
  const said = [];
  const cleared = [];
  let notesCleared = 0;
  const ctx = {
    clock: fakeClock(), layers: [{ id: 'active', deferred: false }], stage: { unitKm: 1 }, scene: { add() {} },
    recordById: (id) => recs.get(id) || null, positionOfRecord: (r) => (r.id === 'sat-25544' ? { x: 0, y: 0, z: 0 } : { x: 0.353, y: 0, z: 0 }),
    isLayerOn: (id) => on.has(id), setLayerOn: (id, v) => { if (v) on.add(id); }, sel: null,
    selected() { return this.sel; }, select(r) { this.sel = r; }, deselect() { this.sel = null; },
  };
  const api = A.createApproach(ctx, { scene: ctx.scene, note: (text, opts) => said.push({ text, opts }), clearNote: () => { notesCleared += 1; }, clearKeys: (k) => cleared.push(...k) });
  return { ctx, api, said, cleared, on, notes: () => notesCleared };
}
const keys = { approach: '25544,12465,2026-12-15T15:30:51Z', r: '353' };
let m = fakeMap([25544, 12465]);
await m.api.open(keys);
check(m.ctx.sel && m.ctx.sel.id === 'sat-25544', 'both found: the first is selected');
check(m.on.has('stations') && m.on.has('visual'), 'both objects\' layers are on');
check(m.ctx.clock.t === TCA && m.ctx.clock.paused, 'open() stands the clock at the TCA');
const last = m.said[m.said.length - 1];
check(last && last.text.includes('353') && last.opts.hold && last.opts.wrap && last.opts.action && last.opts.action.href === 'https://celestrak.org/SOCRATES/', 'the note holds, with the credit linked');
m.api.update();
check(m.api.active(), 'the approach stays while one of the pair is selected');
m.ctx.sel = { id: 'sat-99999' };
m.api.update();
check(!m.api.active() && m.cleared.includes('approach') && m.cleared.includes('r'), 'choosing another object ends it and the address stops naming it');
check(m.notes() === 1, 'and its held note goes with it');

// Back to an approach the visitor scrubbed from: the link's own `t` is applied here too (no bootLink on a hashchange)
m = fakeMap([25544, 12465]);
await m.api.open({ ...keys, t: '2026-12-15T16:00:00Z' });
check(m.ctx.clock.t === Date.UTC(2026, 11, 15, 16, 0, 0) && m.ctx.clock.paused, 'a `t` beside the approach sets the clock on open() as well');

// a choice made while the active group loads stands
m = fakeMap([25544]);
m.ctx.layers = [{ id: 'active', deferred: true }];
m.ctx.loadLayerNow = () => { m.ctx.sel = { id: 'sat-7' }; return Promise.resolve(); };
await m.api.open(keys);
check(m.ctx.sel.id === 'sat-7' && !m.api.active() && m.cleared.includes('approach'), 'a visitor\'s choice during the wait stands, and the approach is not opened over it');

// an embed opens no approach: bootLink leaves its clock alone
c = fakeClock();
withHash('#approach=25544,12465,2026-12-15T15:30:51Z', () => U.bootLink(c, null, { embed: true }));
check(c.t === 0 && !c.paused, 'an embed with an approach key keeps its clock');

m = fakeMap([25544]);
await m.api.open(keys);
check(m.ctx.sel && m.ctx.sel.id === 'sat-25544', 'one missing: the one there is is selected');
check(m.said[m.said.length - 1].text.startsWith('NORAD 12465 is not on this map.'), 'and the note names the missing number');

m = fakeMap([]);
m.ctx.sel = { id: 'sat-1' };
let threw = false;
try { await m.api.open(keys); } catch { threw = true; }
check(!threw && m.ctx.sel === null && m.ctx.clock.t === TCA, 'none found: no throw, nothing selected, the clock at the TCA');
check(m.said[m.said.length - 1].text.startsWith('Neither object is on this map.'), 'and the note says so');

m = fakeMap([25544, 12465]);
await m.api.open({ approach: '25544,25544,2026-12-15T15:30:51Z' });
check(m.said.length === 1 && m.said[0].text === W.approachBad && m.cleared.includes('approach') && m.ctx.sel === null, 'a malformed link: one line, the keys go, nothing selected');

// 6. rows, boot graph, words
const reentrySrc = readFileSync(join(JS, 'ui/opsreentry.js'), 'utf8');
check(/approachHash\(a, b, r\.tcaMs, r\.rangeM\)/.test(reentrySrc) && /onClick: openPair\(r\)/.test(reentrySrc), 'the close-calls rows open the approach link');
const mainSrc = readFileSync(join(JS, 'main.js'), 'utf8');
check(!/^import[^;]*approachlink/m.test(mainSrc) && /import\('\.\/ui\/approachlink\.js'\)/.test(mainSrc), 'ui/approachlink.js is loaded only for such a link');
const NEW = ['approachNote', 'approachNoteNoRange', 'approachMissing', 'approachNone', 'approachOld', 'approachDrawn', 'approachBad', 'approachShadow', 'approachOther', 'approachRange'];
for (const k of NEW) check(typeof W[k] === 'string' && W[k].length > 0, `en has ${k}`);
for (const lang of ['es', 'fr', 'de', 'pt', 'ru', 'uk', 'zh', 'hi', 'he', 'ar']) {
  const src = readFileSync(join(JS, `copy/${lang}.js`), 'utf8');
  for (const k of NEW) {
    const hit = new RegExp(`"${k}": "([^"]*)"`).exec(src);
    check(hit, `${lang} has ${k}`);
    if (!hit) continue;
    for (const ph of (W[k].match(/\{[a-z]+\}/g) || [])) check(hit[1].includes(ph), `${lang} ${k} keeps ${ph}`);
    if (/Note/.test(k)) check(hit[1].includes('CelesTrak SOCRATES'), `${lang} ${k} names CelesTrak SOCRATES`);
  }
}

// The tags keep clear of the floating controls (15 Dec: at 390 px the time line and Back sat on "SL-3 R/B · NORAD 12465").
{
  // The 390 px phone as it was: the time line 16..326 x 73..99, Back 16..95 x 116..162; the tag 182 x 26 at left 17.
  const boxes = [{ left: 16, top: 73, right: 326, bottom: 99 }, { left: 16, top: 116, right: 95, bottom: 162 }];
  check(A.tagTop(400, 26, 17, 182, boxes) === 400 - 10 - 26, 'a tag with room above its end stays above it');
  check(A.tagTop(124, 26, 17, 182, []) === 88, 'with no controls the tag is above its end, as before');
  const y = A.tagTop(124, 26, 17, 182, boxes);
  const over = (t) => boxes.some((b) => 17 < b.right && 17 + 182 > b.left && t < b.bottom && t + 26 > b.top);
  check(A.tagTop(124, 26, 17, 182, boxes) !== 88, 'the tag that sat on the time line moves');
  check(!over(y), `the moved tag touches no control (top ${y})`);
  check(y >= 124 + 10, 'it moves below its end');
  check(y === 172, 'below its end and below Back, which it would touch there');
  // 15 Dec, the first fix: the card and the side sheet are .sr-float too, and the tag went below them, off the screen.
  const panels = [...boxes, { left: 0, top: 439, right: 390, bottom: 1223 }, { left: 0, top: 249, right: 390, bottom: 427 }];
  check(A.tagTop(124, 26, 17, 182, panels) === 172, 'the card and the note (panels) do not push the tag down');
  check(A.tagTop(356, 26, 18, 182, panels) === 320, 'an end inside a panel keeps its tag above it, where no control above is');
  check(A.tagTop(124, 26, 200, 100, [{ left: 16, top: 116, right: 95, bottom: 162 }]) === 88, 'a control beside the tag, not under it, moves nothing');
  check(A.clearTop(150, 26, 30, 60, boxes) === 172, 'the range tag under Back goes just below it');
  check(A.clearTop(300, 26, 30, 60, boxes) === 300, 'the range tag clear of the controls stays at the middle of the line');
  check(A.clearTop(80, 26, 30, 60, [...boxes, { left: 0, top: 100, right: 390, bottom: 120 }]) === 172, 'stacked controls: below the lowest it touches');
}

if (problems.length) {
  console.error(`approach link FAILED:\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log('approach link ok: the link read and made, malformed ones refused, the clock still at the closest approach, SOCRATES\'s number on the note, a missing object named, the rows linked, never at boot, every word in 11 languages');
