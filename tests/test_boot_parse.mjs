// tests/test_boot_parse.mjs -- two parser changes of the boot's long-task pass (forge #14): parseUtc without
// its regular expressions, and launchesPart, one parse of the LL2 body for the launches and pads layers.
// The boot's CPU profile put parseLaunches at 181 ms on a loaded laptop, 172 of it the two date regexes.
// They are character tests now; this holds the new tests to the old regexes answer for answer, on the
// shapes the feeds send (LL2's `net`, CelesTrak's EPOCH) and on odd ones, and then on random strings.
import { parseUtc, startsWithDateTime, endsWithOffset, parseLaunches, launchesPart } from '../site/js/data/parsers.js';

const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };
const OLD_START = /^\d{4}-\d{2}-\d{2}[T ]/;
const OLD_END = /(Z|[+-]\d{2}:?\d{2})$/;
// The function as it was, for the whole answer.
const oldParseUtc = (s) => {
  if (s == null) return null;
  if (typeof s === 'number') return Number.isFinite(s) ? s : null;
  let t = String(s).trim();
  if (!t) return null;
  if (OLD_START.test(t) && !OLD_END.test(t)) t = t.replace(' ', 'T') + 'Z';
  const ms = Date.parse(t);
  return Number.isFinite(ms) ? ms : null;
};

const SHAPES = [
  '2026-12-03T14:30:00Z', '2026-12-03T14:30:00.000Z', '2026-09-06T11:11:22.279776', '2026-09-06 11:11:22',
  '2026-09-06 11:11:22.5', '2026-12-03T14:30:00+02:00', '2026-12-03T14:30:00-0530', '2026-12-03T14:30:00+0000',
  '2026-12-03T14:30', '2026-12-03', '2026-12-03T', '2026-12-03 ', ' 2026-12-03T10:00:00 ', '2026-12-03t10:00:00',
  '2026-1-03T10:00:00', '20261203T100000', '2026/12/03 10:00:00', 'Dec 3, 2026 10:00 UTC', '2026-12-03T10:00:00z',
  '2026-12-03T10:00:00+02', '2026-12-03T10:00:00+2:00', '2026-12-03T10:00:00 +02:00', '2026-12-03T10:00-1200',
  '2026-12-03 10:00:00 12:00', '2026-12-03T10:00:00:00', 'Z', '+0100', '-01:00', '12-34', 'abc', '', '   ',
  '٢٠٢٦-12-03T10:00:00', '2026-12-03T10:00:00−02:00', '2026-12-03\t10:00:00', '0000-00-00T00:00:00',
  '2026-02-30T10:00:00', '2026-12-03T24:00:00', 1764772200000, NaN, Infinity, null, undefined, 0,
];
for (const s of SHAPES) {
  const a = parseUtc(s), b = oldParseUtc(s);
  check(Object.is(a, b), `parseUtc(${JSON.stringify(s)}): ${a}, the regex version said ${b}`);
  if (typeof s === 'string') {
    const t = s.trim();
    check(startsWithDateTime(t) === OLD_START.test(t), `startsWithDateTime(${JSON.stringify(t)})`);
    check(endsWithOffset(t) === OLD_END.test(t), `endsWithOffset(${JSON.stringify(t)})`);
  }
}
// The feeds' own shapes, the answer itself.
check(parseUtc('2026-09-06T11:11:22.279776') === Date.UTC(2026, 8, 6, 11, 11, 22, 279), 'a bare CelesTrak EPOCH is UTC');
check(parseUtc('2026-09-06 11:11:22') === Date.UTC(2026, 8, 6, 11, 11, 22), 'a space for the T, read as UTC');
check(parseUtc('2026-12-03T14:30:00+02:00') === Date.UTC(2026, 11, 3, 12, 30), 'an offset is kept');
check(parseUtc('2026-12-03T14:30:00Z') === Date.UTC(2026, 11, 3, 14, 30), 'LL2 net, with its Z');
check(parseUtc('nonsense') === null && parseUtc(null) === null && parseUtc(NaN) === null, 'nothing to read is null');

// Random strings over the alphabet the two tests look at, many of them near a date's shape.
let seed = 14;
const rnd = (n) => { seed = (seed * 1103515245 + 12345) % 2147483648; return (seed >>> 8) % n; }; // the high bits: the low ones of this generator repeat
const ALPHA = '0123456789-:+TZ tz.';
const BASES = ['2026-12-03T10:00:00', '2026-12-03 10:00', '2026-12-03', ''];
for (let i = 0; i < 20000; i += 1) {
  let t = BASES[rnd(BASES.length)];
  if (rnd(3) === 0 && t) { const k = rnd(t.length); t = t.slice(0, k) + ALPHA[rnd(ALPHA.length)] + t.slice(k + 1); }
  const extra = rnd(8);
  for (let j = 0; j < extra; j += 1) t += ALPHA[rnd(ALPHA.length)];
  if (startsWithDateTime(t) !== OLD_START.test(t)) { problems.push(`startsWithDateTime differs on ${JSON.stringify(t)}`); break; }
  if (endsWithOffset(t) !== OLD_END.test(t)) { problems.push(`endsWithOffset differs on ${JSON.stringify(t)}`); break; }
  if (!Object.is(parseUtc(t), oldParseUtc(t))) { problems.push(`parseUtc differs on ${JSON.stringify(t)}`); break; }
}

// launchesPart: the two layers' halves of one parse, each handed out once, the same as parsing twice.
const body = { results: [0, 1, 2].map((i) => ({
  id: 'L' + i, name: 'Launch ' + i, net: `2026-12-0${4 + i}T1${i}:00:00Z`, window_start: `2026-12-0${4 + i}T1${i}:00:00Z`, window_end: `2026-12-0${4 + i}T1${i}:30:00Z`,
  pad: { id: 80 + (i % 2), name: 'Pad ' + (i % 2), latitude: 28.5 + i, longitude: -80.6, location: { name: 'Somewhere' } },
  mission: { orbit: { abbrev: 'LEO' } }, rocket: { configuration: { full_name: 'Falcon 9 Block 5' } },
})) };
const whole = parseLaunches(body);
const L1 = launchesPart(body, 'launches');
const P1 = launchesPart(body, 'pads');
check(JSON.stringify(L1) === JSON.stringify(whole.launches) && L1.length === 3, 'the launches half is parseLaunches(body).launches');
check(JSON.stringify(P1) === JSON.stringify(whole.pads) && P1.length === 2, 'the pads half is parseLaunches(body).pads');
const L2 = launchesPart(body, 'launches');
const P2 = launchesPart(body, 'pads');
check(L2 !== L1 && P2 !== P1 && L2[0] !== L1[0], 'a half asked for again is a fresh parse: no record object is handed out twice');
check(launchesPart(body, 'pads') !== P2, 'a half is never handed out twice in a row');
const text = JSON.stringify(body);
const Lt = launchesPart(text, 'launches');
const Pt = launchesPart(JSON.stringify(body), 'pads'); // an equal string: the same body
check(JSON.stringify(Lt) === JSON.stringify(whole.launches) && JSON.stringify(Pt) === JSON.stringify(whole.pads), 'a text body reads the same');
const other = { results: body.results.slice(0, 1) };
launchesPart(body, 'launches');
check(launchesPart(other, 'pads').length === 1, 'another body is parsed for itself, not answered from the held one');
check(launchesPart(null, 'launches').length === 0 && launchesPart('not json', 'pads').length === 0, 'nothing to read is empty, as parseLaunches says');

if (problems.length) { console.error('boot parse FAILED:\n  ' + problems.join('\n  ')); process.exit(1); }
console.log(`boot parse ok: launchesPart hands each half of one parse out once; parseUtc: ${SHAPES.length} shapes and 20 000 random strings answer as the regexes did`);
