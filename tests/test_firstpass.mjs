// The first visit's own sky (site/js/ui/firstpass.js, H3): the pass picked by the Tonight view's own rule, and the
// reminder link carries the pass and a place rounded to a tenth of a degree, nothing else.
//   node tests/test_firstpass.mjs
import { pickPass, remindHref, HOURS, STATION_ID } from '../site/js/ui/firstpass.js';
import { readFileSync } from 'node:fs';

const fails = [];
const check = (ok, what) => { if (!ok) fails.push(what); };
const D = Math.PI / 180;
const now = Date.UTC(2026, 11, 14, 12);
const set = { source: 'set', latDeg: 51.51, lonDeg: -0.13, latRad: 51.51 * D, lonRad: -0.13 * D, name: 'London' };
const guess = { ...set, source: 'guess' };
const pass = (startH, peakDeg, extra = {}) => ({ startMs: now + startH * 3600e3, peakMs: now + startH * 3600e3 + 120e3, endMs: now + startH * 3600e3 + 240e3, peakEl: peakDeg * D, startAz: 315 * D, endAz: 135 * D, visible: true, sunlit: true, record: { id: STATION_ID }, ...extra });

check(HOURS === 48 && STATION_ID === 'sat-25544', 'two days ahead, the ISS');
check(pickPass([], set, now) === null && pickPass(null, set, now) === null, 'no passes, no block');
check(pickPass([pass(-1, 60)], set, now) === null, 'a pass already begun before now is not offered');
const low = pass(3, 25);
check(pickPass([low], set, now) === low, 'a set place takes a 25-degree pass');
check(pickPass([low], guess, now) === null, 'a guessed place wants 40 degrees (the Tonight view\'s rule)');
const href = remindHref(pass(3, 60), set, 'de');
const u = new URL(href);
check(u.origin === 'https://account.spaceradar.ai' && u.pathname === '/de/reminders/', `the reminders page in the page's language (${href})`);
// English is the account site's root: /en/reminders/ is its 404 page (measured live, 12 Dec 2026), /reminders/ the page.
for (const [lang, path] of [['en', '/reminders/'], ['fr', '/fr/reminders/'], ['zh', '/zh/reminders/'], [undefined, '/reminders/'], ['../x', '/reminders/']]) {
  const p = new URL(lang === undefined ? remindHref(pass(3, 60), set) : remindHref(pass(3, 60), set, lang)).pathname;
  check(p === path, `the reminders page for ${lang}: ${p}, not ${path}`);
}
check(/^pass:25544:\d+:NW-SE$/.test(u.searchParams.get('add')), `the pass as its key: ${u.searchParams.get('add')}`);
check(u.searchParams.get('city') === 'London' && !u.searchParams.has('lat') && !u.searchParams.has('lon'), 'the city\'s name, never coordinates');
check(u.searchParams.get('from') === 'firstpass' && [...u.searchParams.keys()].length === 3, 'nothing else in the link');
check(!new URL(remindHref(pass(3, 60), { ...set, source: 'geolocation', name: 'My location' })).searchParams.has('city'), 'a place the browser gave is never named');
check(!new URL(remindHref(pass(3, 60), { ...set, source: 'set', name: 'Anything an embedding page says' })).searchParams.has('city'), 'only a name from the map\'s own list');
const src = readFileSync(new URL('../site/js/ui/firstpass.js', import.meta.url), 'utf8');
check(!/getCurrentPosition|fetch\(/.test(src), 'no location prompt and no request of its own');
check(/sr\('track', 'first_pass_view'/.test(src) && /sr\('track', 'first_pass_click'/.test(src), 'two events, through the platform queue');

if (fails.length) { console.error('first pass FAILED:\n  ' + fails.join('\n  ')); process.exit(1); }
console.log('first pass ok: the Tonight view\'s pass rule, a link with the pass and a city name, no coordinates, no prompt, two events');
