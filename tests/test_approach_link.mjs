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
//   6. the close-calls rows open the link; the module is never in the boot graph; every new word in all 11 languages;
//   7. an object the map lacks, from the account API's elements copy: only the numbers asked, never cookies, nothing older
//      than 72 h placed, the epoch said and CelesTrak credited beside SOCRATES (step 3, 15 Dec 2026).
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const JS = join(ROOT, 'site/js');
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };

globalThis.document = globalThis.document || { dispatchEvent() {} };
globalThis.CustomEvent = globalThis.CustomEvent || class { constructor(type, init) { this.type = type; this.detail = init && init.detail; } };
// The elements copy (step 3): no test ever reaches the network. 404 unless a test puts an answer here.
const fetched = [];
let elementsAnswer = null;
globalThis.fetch = async (url, init) => {
  fetched.push({ url: String(url), init });
  return elementsAnswer ? { ok: true, json: async () => elementsAnswer } : { ok: false, json: async () => ({}) };
};
const isoAgo = (h) => new Date(Date.now() - h * 3600_000).toISOString().replace('Z', '');
const omm = (n, name, epoch) => ({ OBJECT_NAME: name, OBJECT_ID: '1981-053B', EPOCH: epoch, MEAN_MOTION: 15.5, ECCENTRICITY: 0.0005,
  INCLINATION: 51.6, RA_OF_ASC_NODE: 10, ARG_OF_PERICENTER: 20, MEAN_ANOMALY: 30, EPHEMERIS_TYPE: 0, CLASSIFICATION_TYPE: 'U',
  NORAD_CAT_ID: n, ELEMENT_SET_NO: 999, REV_AT_EPOCH: 1, BSTAR: 0.0001, MEAN_MOTION_DOT: 0.00001, MEAN_MOTION_DDOT: 0 });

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
const NEW = ['approachNote', 'approachNoteNoRange', 'approachMissing', 'approachNone', 'approachOld', 'approachDrawn', 'approachBad', 'approachShadow', 'approachOther', 'approachRange', 'approachEpoch'];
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

// 7. an object the map lacks, from the elements copy
{
  fetched.length = 0;
  elementsAnswer = { elements: [omm(12465, 'SL-3 R/B', isoAgo(6))], credit: { text: 'Orbital data: CelesTrak (T. S. Kelso)' } };
  const got = await A.fetchElements([12465]);
  check(got.length === 1 && got[0].id === 'sat-12465' && got[0].meta.linked && got[0].layer === null, 'fetchElements: a record, marked linked, in no layer');
  check(fetched[0].url === `${A.ELEMENTS_URL}?n=12465` && fetched[0].init.credentials === 'omit', `only the number goes out, no cookie: ${fetched[0].url}`);
  elementsAnswer = { elements: [omm(12465, 'SL-3 R/B', isoAgo(73))] };
  check((await A.fetchElements([12465])).length === 0, 'elements older than 72 h are never placed');
  elementsAnswer = { elements: [omm(99999, 'OTHER', isoAgo(1))] };
  check((await A.fetchElements([12465])).length === 0, 'elements for a number not asked are refused');
  elementsAnswer = null;
  check((await A.fetchElements([12465])).length === 0, 'a 404 is no record, and no throw');
  check((await A.fetchElements([])).length === 0 && fetched.length === 4, 'nothing asked for no number');
  const line = A.noteText(W, { tcaMs: TCA, rangeM: 353, missing: [], nowMs: TCA, ...fmtv, linked: [{ n: 12465, epochMs: TCA - 3600_000 }] });
  check(line.includes(W.approachEpoch.replace('{n}', '12465').split('{when}')[0]) && !line.includes('not on this map'), `the epoch is said: ${line}`);

  // open(): the ISS on the map, the rocket body from the copy
  elementsAnswer = { elements: [omm(12465, 'SL-3 R/B', isoAgo(6))] };
  fetched.length = 0;
  m = fakeMap([25544]);
  await m.api.open(keys);
  const v = m.api.view();
  check(m.ctx.sel && m.ctx.sel.id === 'sat-25544' && v.other && v.other.meta.linked, 'the one on the map is selected, the other placed from the copy');
  const said = m.said[m.said.length - 1];
  check(!said.text.includes('not on this map') && said.text.includes('NORAD 12465'), `the note says where the other came from: ${said.text}`);
  check(said.opts.action2 && said.opts.action2.href === 'https://celestrak.org/' && said.opts.action.href === 'https://celestrak.org/SOCRATES/', 'CelesTrak credited beside SOCRATES');
  check(fetched.length === 1 && fetched[0].url.endsWith('?n=12465'), 'one request, for the missing number only');

  // both from the copy: nothing selected, the pair still drawn
  elementsAnswer = { elements: [omm(25544, 'ISS (ZARYA)', isoAgo(2)), omm(12465, 'SL-3 R/B', isoAgo(6))] };
  m = fakeMap([]);
  m.ctx.sel = { id: 'sat-1' };
  await m.api.open(keys);
  const v2 = m.api.view();
  check(m.ctx.sel === null && v2.recA && v2.recB && v2.other === v2.recB && v2.anchor === v2.recA, 'both from the copy: nothing selected, the pair is the subject');
  m.api.update();
  check(m.api.active(), 'and it stays open with nothing selected');
  m.ctx.sel = { id: 'sat-7' };
  m.api.update();
  check(!m.api.active(), 'until the visitor chooses something');

  // one end from the copy, the other still missing: not "placed" (nothing would draw it); the note names the missing one
  elementsAnswer = { elements: [omm(12465, 'SL-3 R/B', isoAgo(6))] };
  m = fakeMap([]);
  await m.api.open(keys);
  const half = m.said[m.said.length - 1];
  check(half.text.startsWith('Neither object is on this map.') && !half.opts.action2 && !m.api.view().recB, `one from the copy, one missing: as before (${half.text})`);

  // a new link over a pair from the copy: the camera stops following the old pair's middle
  elementsAnswer = { elements: [omm(25544, 'ISS (ZARYA)', isoAgo(2)), omm(12465, 'SL-3 R/B', isoAgo(6))] };
  m = fakeMap([]);
  let stopped = 0;
  m.ctx.cameraRig = { stopFollow() { stopped += 1; }, follow() {}, flyTo() {}, state: {} };
  await m.api.open(keys);
  elementsAnswer = null;
  await m.api.open({ approach: '11111,22222,2026-12-15T15:30:51Z' });
  check(stopped === 1, `the old pair's follow is released (${stopped})`);

  // none found: a choice leaves the note alone, as before
  m = fakeMap([]);
  await m.api.open(keys);
  m.ctx.sel = { id: 'sat-7' };
  m.api.update();
  check(m.api.active() && !m.cleared.includes('approach'), 'none found: choosing an object does not end the note');

  // a link taken away while the copy is asked: active() says so, and close() stops it opening
  elementsAnswer = { elements: [omm(12465, 'SL-3 R/B', isoAgo(6))] };
  m = fakeMap([25544]);
  const pending = m.api.open(keys);
  check(m.api.active(), 'an open still waiting counts as active');
  m.api.close();
  await pending;
  check(!m.api.active() && !m.api.view(), 'and a close meanwhile stops it');

  // the copy has neither: as before, the note names what is missing; with everything on the map, nothing is asked
  elementsAnswer = null;
  fetched.length = 0;
  m = fakeMap([25544, 12465]);
  await m.api.open(keys);
  check(fetched.length === 0, 'both on the map: no request at all');
  check(!m.said[m.said.length - 1].opts.action2, 'and no elements credit');
}

if (problems.length) {
  console.error(`approach link FAILED:\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log('approach link ok: the link read and made, malformed ones refused, the clock still at the closest approach, SOCRATES\'s number on the note, a missing object named, the rows linked, never at boot, every word in 11 languages');
