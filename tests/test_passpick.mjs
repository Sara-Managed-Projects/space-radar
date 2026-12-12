// One rule for "the pass to offer" (site/js/sky/passpick.js; lead, 12 Dec 2026): the home's first line (ui/sentence.js)
// and the first-visit card (ui/firstpass.js) pick the same pass for the same place and clock, so a newcomer sees one
// time; for a place guessed from the time zone only a 40-degree pass; none, nothing said.
//   node tests/test_passpick.mjs
import { pickPass, offerable, minPeakDeg, GUESS_MIN_PEAK_DEG } from '../site/js/sky/passpick.js';
import { pickPass as cardPick } from '../site/js/ui/firstpass.js';
import { sentenceCandidates } from '../site/js/ui/sentence.js';
import { nextVisible } from '../site/js/sky/tonight.js';

const fails = [];
const check = (ok, what) => { if (!ok) fails.push(what); };
const D = Math.PI / 180;
const H = 3600e3;
const now = Date.UTC(2026, 11, 13, 22);
const guess = { source: 'guess', name: 'London', latDeg: 51.5, lonDeg: -0.1, latRad: 51.5 * D, lonRad: -0.1 * D };
const set = { ...guess, source: 'set' };
const iss = { id: 'sat-25544', name: 'ISS (ZARYA)', klass: 'station' };
const sat = { id: 'sat-20580', name: 'HST', klass: 'satellite' };
// the case the pictures showed: a low ISS pass at 06:26, a high one at 07:13, a bright satellite in between
const low = { record: iss, startMs: now + 8.4 * H, endMs: now + 8.5 * H, peakEl: 25 * D, visible: true, startAz: 0, endAz: 0 };
const mid = { record: sat, startMs: now + 8.8 * H, endMs: now + 8.9 * H, peakEl: 30 * D, visible: true, startAz: 0, endAz: 0 };
const high = { record: iss, startMs: now + 9.2 * H, endMs: now + 9.3 * H, peakEl: 52 * D, visible: true, startAz: 0, endAz: 0 };
const all = [low, mid, high];
const asItem = (p) => ({ kind: 'pass', record: p.record, tMs: p.startMs, peakEl: p.peakEl });

check(minPeakDeg(guess) === GUESS_MIN_PEAK_DEG && minPeakDeg(set) === 10, 'a guessed place wants 40 degrees, a set one 10');
check(offerable(all, guess).length === 1, 'for a guess, only the 52-degree pass may be offered');
const card = cardPick(all, guess, now);
const tonight = nextVisible(all, guess, now);
const sentence = sentenceCandidates({ nowMs: now, items: all.map(asItem), observer: guess }).find((c) => c.id === 'pass');
check(card === high && tonight === high, 'the card and Tonight pick the 52-degree ISS pass, not the 30-degree satellite before it');
check(sentence && sentence.tMs === high.startMs, `the home's line names the same pass (${sentence && new Date(sentence.tMs).toISOString()})`);
check(pickPass(all, set, now) === low, 'a set place takes the station\'s first visible pass above 10 degrees, as the line did');
const kosmos = { record: { id: 'sat-23087', klass: 'satellite' }, startMs: now + 2 * H, endMs: now + 2.1 * H, peakEl: 60 * D, visible: true };
check(pickPass([kosmos, high], guess, now) === high, 'a crewed station before an earlier satellite: the newcomer sees the ISS');
const none = sentenceCandidates({ nowMs: now, items: [low, mid].map(asItem), observer: guess });
check(!none.some((c) => c.id === 'pass'), 'no pass good enough for a guess: no pass clause, never an invented time');
check(cardPick([low, mid], guess, now) === null, 'and no card');

if (fails.length) { console.error('passpick FAILED:\n  ' + fails.join('\n  ')); process.exit(1); }
console.log('passpick ok: one rule for the home line, the first-visit card and Tonight; a guess wants 40 degrees; none, nothing said');
