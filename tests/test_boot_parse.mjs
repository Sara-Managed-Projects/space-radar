// tests/test_boot_parse.mjs -- two parser changes of the boot's long-task pass (forge #14): parseUtc without
// its regular expressions, and launchesPart, one parse of the LL2 body for the launches and pads layers.
// The boot's CPU profile put parseLaunches at 181 ms on a loaded laptop, 172 of it the two date regexes.
// They are character tests now; this holds the new tests to the old regexes answer for answer, on the
// shapes the feeds send (LL2's `net`, CelesTrak's EPOCH) and on odd ones, and then on random strings.
import { parseUtc, startsWithDateTime, endsWithOffset, parseLaunches, launchesPart, launchStanding, isFinalLaunchStatus } from '../site/js/data/parsers.js';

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

// LL2 statuses and time (finding 9 of the day-4 launches audit): a final status is not upcoming, a plan long
// past its time is not "awaiting liftoff", an In Flight row stays. 1 Go, 2 TBD, 3 Success, 4 Failure, 5 Hold, 6 In Flight, 7 Partial Failure, 8 TBC.
const NOW = Date.UTC(2026, 11, 12, 12, 0, 0);
const H = 3600e3;
const STATUS = { 1: 'Go', 2: 'TBD', 3: 'Success', 4: 'Failure', 5: 'Hold', 6: 'In Flight', 7: 'Partial Failure', 8: 'TBC' };
const row = (id, netMs, extra = {}) => ({
  id: `S${id}-${netMs}`, name: `Row ${STATUS[id]} ${netMs - NOW}`, net: new Date(netMs).toISOString(),
  status: { id, abbrev: STATUS[id], name: STATUS[id] },
  pad: { id: 7, name: 'Pad', latitude: 28.5, longitude: -80.6, location: { name: 'Somewhere' } },
  mission: { orbit: { abbrev: 'LEO' } }, rocket: { configuration: { full_name: 'Falcon 9 Block 5' } }, ...extra,
});
const standing = (id, dt, win) => launchStanding({ id, abbrev: STATUS[id] }, NOW + dt, win == null ? null : NOW + win, NOW);
for (const id of [3, 4, 7]) {
  check(isFinalLaunchStatus({ id }) && isFinalLaunchStatus({ abbrev: STATUS[id] }), `status ${id} is final`);
  check(standing(id, -3 * H) === 'finished', `status ${id}, NET 3 h ago: finished, not upcoming`);
  check(standing(id, -47 * H) === 'finished' && standing(id, -49 * H) === 'gone', `status ${id}: kept for 48 h, then gone`);
  check(standing(id, 3 * H) === 'gone', `status ${id} with a NET ahead is gone (the status is the later word)`);
}
for (const id of [1, 2, 5, 8]) {
  check(!isFinalLaunchStatus({ id }), `status ${id} is not final`);
  check(standing(id, 3 * H) === 'upcoming', `status ${id}, NET ahead: upcoming`);
  check(standing(id, -30 * 60e3) === 'awaiting', `status ${id}, NET 30 min ago: awaiting liftoff`);
  check(standing(id, -3 * H) === 'gone', `status ${id}, NET 3 h ago: a stale plan, gone`);
  check(standing(id, -3 * H, -1 * H) === 'awaiting' && standing(id, -5 * H, -3 * H) === 'gone', `status ${id}: a window that ended 1 h ago still holds it, one that ended 3 h ago does not`);
}
check(standing(6, -3 * H) === 'flying' && standing(6, -11 * H) === 'flying' && standing(6, -13 * H) === 'gone', 'In Flight stays for 12 h');
check(launchStanding(null, NOW - 9 * H, null, NOW) === 'upcoming' && launchStanding({}, NOW - 9 * H, null, NOW) === 'upcoming', 'no status: nothing claimed against the row');
check(launchStanding({ id: 1 }, null, null, NOW) === 'upcoming', 'no time: upcoming');

const mix = [];
for (const id of [1, 2, 3, 4, 5, 6, 7, 8]) { mix.push(row(id, NOW + 5 * H)); mix.push(row(id, NOW - 1 * H)); mix.push(row(id, NOW - 5 * H)); mix.push(row(id, NOW - 60 * H)); }
const out = parseLaunches({ results: mix }, { nowMs: NOW });
const kept = (id, dt) => out.launches.find((l) => l.id === `launch-S${id}-${NOW + dt}`);
check(kept(3, 5 * H) === undefined && kept(4, 5 * H) === undefined && kept(7, 5 * H) === undefined, 'a final row with a NET ahead is dropped');
check(kept(3, -1 * H) && kept(3, -1 * H).meta.final === true && kept(3, -5 * H) && kept(7, -5 * H) && kept(4, -5 * H), 'final rows of the last 48 h are kept, marked final (the Today card reads them)');
check(kept(3, -60 * H) === undefined && kept(4, -60 * H) === undefined, 'final rows older than 48 h are dropped');
check(kept(1, 5 * H) && kept(8, 5 * H).meta.final === false && kept(1, 5 * H).meta.standing === 'upcoming', 'upcoming rows are kept, not final');
check(kept(1, -1 * H) && kept(5, -1 * H).meta.standing === 'awaiting', 'Go/Hold an hour past NET: awaiting liftoff, kept');
check(kept(1, -5 * H) === undefined && kept(2, -5 * H) === undefined && kept(5, -5 * H) === undefined && kept(8, -5 * H) === undefined, 'Go/TBD/Hold/TBC five hours past NET are stale and dropped');
check(kept(6, -5 * H) && kept(6, -5 * H).meta.standing === 'flying' && kept(6, -60 * H) === undefined, 'In Flight is kept five hours in, dropped after 60');
check(out.pads.length === 1, 'the pad survives a dropped launch (pads are places)');
check(out.events.every((e) => e.statusAbbrev !== 'Success' && e.statusAbbrev !== 'Failure' && e.statusAbbrev !== 'Partial Failure'), 'a finished flight is not a calendar launch event');
check(out.events.length === out.launches.filter((l) => !l.meta.final).length, 'every kept, unfinished launch has its event');
// the live case: a Success row hours past NET with Go rows ahead
const live = parseLaunches({ results: [row(3, NOW - 90 * 60e3, { name: 'Angara 1.2 | Done' }), row(1, NOW + 2 * H, { name: 'Next | Go' })] }, { nowMs: NOW });
check(live.launches.length === 2 && live.launches[0].meta.final === true && live.launches[1].meta.final === false, 'the live case: both kept, the Success one marked final');
check(parseLaunches({ results: [row(3, Date.UTC(2020, 0, 1))] }).launches.length === 0 && parseLaunches({ results: [row(1, Date.now() + 5 * H)] }).launches.length === 1, 'without nowMs the present is Date.now()');
const abbrevOnly = (abbrev, dt, extra) => ({ ...row(1, NOW + dt, extra), status: { abbrev } });
const ab = parseLaunches({ results: [abbrevOnly('Success', -1 * H, { id: 'A1' }), abbrevOnly('Go', -5 * H, { id: 'A2' }), abbrevOnly('In Flight', -2 * H, { id: 'A3' }), { ...row(1, NOW - 5 * H, { id: 'A4' }), status: { id: null, abbrev: 'Partial Failure' } }, { ...row(1, NOW - 9 * H, { id: 'A5' }), status: undefined }, { ...row(3, NOW - 1 * H, { id: 'A6', net: 'soon' }) }, { ...row(1, NOW - 9 * H, { id: 'A7' }), status: { id: 9, abbrev: 'Odd' } }] }, { nowMs: NOW });
const abIds = ab.launches.map((l) => l.id).join(',');
check(abIds === 'launch-A1,launch-A3,launch-A4,launch-A5', `abbrev-only and null-id statuses read by name; no status is kept; a stale Go and an unknown id are dropped; a final row with no time is dropped (${abIds})`);
check(ab.launches[0].meta.final && ab.launches[1].meta.standing === 'flying' && ab.launches[3].meta.standing === 'upcoming', 'standing on the parsed rows');
// the window end reaches the parser: Hold with a window that closed 1 h ago is awaiting, 3 h ago is gone
const win = parseLaunches({ results: [row(5, NOW - 4 * H, { id: 'W1', window_end: new Date(NOW - 1 * H).toISOString() }), row(5, NOW - 5 * H, { id: 'W2', window_end: new Date(NOW - 3 * H).toISOString() })] }, { nowMs: NOW });
check(win.launches.map((l) => l.id).join(',') === 'launch-W1', 'window_end holds a Hold row through parseLaunches');

if (problems.length) { console.error('boot parse FAILED:\n  ' + problems.join('\n  ')); process.exit(1); }
console.log(`boot parse ok: launchesPart hands each half of one parse out once; parseUtc: ${SHAPES.length} shapes and 20 000 random strings answer as the regexes did`);
