// tests/test_trip_event_times.mjs -- forge #798: the trip's event stops keep their times.
//
// Planning every trip at boot cost 450-660 ms of the main thread (runner profiles in the issue): mostly the eclipse
// searches behind `{event: solar-eclipse.next}` stops, the station's passes and the place guess. Three changes take
// it away, and none may move a stop:
//   - nextEvent() works out a solar eclipse's view from the place for the one eclipse it answers, not for every one
//     in its window (data/events.js), and localCircumstances() keeps its answers on exactly what they are made from;
//   - zoneOffsetMinutes() keeps a zone's offset for the minute (sky/guessplace.js), so the place guess is not one
//     formatter call per bundled city on every stop;
//   - a trip's card is planned without the searches: eventSearchable() says only whether an event could be found
//     at all, and the trip searches when it starts (ui/trip.js resolveTour).
//
// tests/fixtures/trip_event_times.json is what main answered to the questions below before the change (b67ceacb,
// 2026-12-04): the first event's instant, kind and view from the place for every eclipse and season stop a trip can
// ask, from six dates and six places; the station's next pass from the harvest fixture; and the place guessed for
// fourteen zones either side of their clock changes. The code must answer the same, and the same when asked again.

process.env.TZ = 'UTC';

import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const JS = join(ROOT, 'site/js');
const { nextEvent, eventSearchable, localCircumstances, COSTLY_EVENT_TYPES } = await import(join(JS, 'data/events.js'));
const { EVENT_TYPES } = await import(join(JS, 'data/events.registry.js'));
const { guessObserver } = await import(join(JS, 'sky/guessplace.js'));
const { CITIES } = await import(join(JS, 'copy/en.js'));
const { parseCelestrakGP } = await import(join(JS, 'data/parsers.js'));
const { TOURS } = await import(join(JS, 'data/tours.js'));

const want = JSON.parse(readFileSync(join(ROOT, 'tests/fixtures/trip_event_times.json'), 'utf8')).rows;
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };
const seen = new Set();
const same = (key, got) => {
  seen.add(key);
  check(key in want, `${key}: not in the fixture`);
  check(isDeepStrictEqual(got, want[key]), `${key}: ${JSON.stringify(got)}, main answered ${JSON.stringify(want[key])}`);
};

const gp = readFileSync(join(ROOT, 'tests/fixtures/harvest/celestrak_gp.json'), 'utf8');
const stations = parseCelestrakGP(gp, { layer: 'stations', source: 'celestrak-stations' });
const R = Math.PI / 180;
const place = (latDeg, lonDeg) => ({ latDeg, lonDeg, latRad: latDeg * R, lonRad: lonDeg * R, altKm: 0 });
const places = { none: null, madrid: place(40.42, -3.7), auckland: place(-36.85, 174.76), reykjavik: place(64.15, -21.94), lima: place(-12.05, -77.04), cairo: place(30.04, 31.24) };
const asks = [['solar-eclipse', null], ['solar-eclipse', 'total'], ['solar-eclipse', 'annular'], ['lunar-eclipse', null], ['lunar-eclipse', 'total'], ['solstice', 'june'], ['solstice', 'december'], ['equinox', null]];
const froms = ['2026-12-04T00:00:00Z', '2027-07-30T12:00:00Z', '2027-08-02T11:00:00Z', '2028-01-20T00:00:00Z', '2028-07-15T00:00:00Z', '2030-11-20T00:00:00Z'];
const eventRow = (ev) => ev && { t: ev.t, kind: ev.kind ?? null, local: ev.local ?? null };

// 1. Eclipses and the turns of the year, from six dates and six places, asked twice --------------------------------
let visible = 0;
for (const from of froms) for (const [pn, obs] of Object.entries(places)) for (const [type, kind] of asks) {
  const key = `${type}|${kind}|${from}|${pn}`;
  const first = nextEvent(type, Date.parse(from), obs, [], { kind });
  same(key, eventRow(first));
  if (first && first.local && first.local.visible) visible += 1;
  // A kept answer is a copy: what one caller does to it is not the next caller's answer.
  if (first && first.local) first.local.peakMs = -1;
  const again = nextEvent(type, Date.parse(from), obs, [], { kind });
  check(isDeepStrictEqual(eventRow(again), want[key]), `${key}: asked again, ${JSON.stringify(eventRow(again))}`);
}
check(visible >= 30, `the questions reach eclipses seen from the place, not only missed ones (${visible})`);

// 2. The station's next pass ----------------------------------------------------------------------------------------
for (const from of ['2026-09-08T00:00:00Z', '2026-09-10T06:00:00Z', '2026-09-13T16:00:00Z']) for (const [pn, obs] of Object.entries(places)) {
  const ev = nextEvent('station-pass', Date.parse(from), obs, stations);
  same(`station-pass|${from}|${pn}`, ev && { t: ev.t, window: ev.t_window });
}

// 3. The place guessed from the clock, either side of the changes ---------------------------------------------------
const zones = ['Europe/Madrid', 'Europe/London', 'America/New_York', 'America/Sao_Paulo', 'Asia/Kolkata', 'Asia/Kathmandu', 'Australia/Lord_Howe', 'Pacific/Chatham', 'Etc/UTC', 'UTC', 'America/St_Johns', 'Asia/Shanghai', 'Africa/Casablanca', null];
const instants = ['2026-03-29T00:59:00Z', '2026-03-29T01:00:00Z', '2026-03-29T01:01:00Z', '2026-10-25T00:59:30Z', '2026-10-25T01:00:00Z', '2026-11-01T05:59:59Z', '2026-11-01T06:00:00Z', '2026-12-04T12:00:00Z', '2027-04-04T15:00:00Z'];
for (const z of zones) for (const i of instants) {
  for (let n = 0; n < 2; n++) {
    const g = guessObserver(CITIES, { timeZone: z, now: new Date(i) });
    const row = g && { name: g.name, latDeg: g.latDeg, lonDeg: g.lonDeg, how: g.how };
    if (n === 0) same(`guess|${z}|${i}`, row);
    else check(isDeepStrictEqual(row, want[`guess|${z}|${i}`]), `guess|${z}|${i}: asked again, ${JSON.stringify(row)}`);
  }
}
check(seen.size === Object.keys(want).length, `every fixture row is asked (${seen.size} of ${Object.keys(want).length})`);

// 4. A trip's card counts an event stop without the search, and is never more hopeful than the search could be -----
// eventSearchable() is false exactly where nextEvent() answers null before it looks; true for every event stop a
// shipped trip has (an eclipse or a turn of the year is always found inside its window; a pass needs the place and
// the station, as the search does).
{
  const madrid = places.madrid;
  const from = Date.parse('2026-09-08T00:00:00Z');
  for (const ty of EVENT_TYPES) {
    if (!eventSearchable(ty.id, madrid, stations)) check(nextEvent(ty.id, from, madrid, stations) === null, `${ty.id}: not searchable, yet nextEvent found one`);
  }
  check(!eventSearchable('no-such-type'), 'an unknown type is not searchable');
  check(!eventSearchable('solar-eclipse', null, [], { kind: 'december' }), 'a kind the type does not have is not searchable');
  check(!eventSearchable('station-pass', null, stations), 'a pass with no place is not searchable');
  check(!eventSearchable('station-pass', madrid, []), 'a pass with no station loaded is not searchable');
  check(eventSearchable('station-pass', madrid, stations), 'a pass with a place and the station is searchable');
  const stops = TOURS.flatMap((t) => t.stops.map((s) => ({ tour: t.id, stop: s })))
    .filter(({ stop }) => stop.time && typeof stop.time === 'object' && stop.time.event !== undefined);
  check(stops.length >= 5, `the shipped trips have event stops to count (${stops.length})`);
  check([...COSTLY_EVENT_TYPES].sort().join(',') === 'lunar-eclipse,solar-eclipse,station-pass', `only the three long searches are skipped on a card (${[...COSTLY_EVENT_TYPES]})`);
  for (const { tour, stop } of stops) {
    const [type] = String(stop.time.event).split('.');
    check(eventSearchable(type, madrid, stations, { kind: stop.time.kind || null }), `${tour}/${stop.id}: ${stop.time.event} counts on the card`);
    if (type !== 'station-pass') {
      for (const from of froms) {
        check(nextEvent(type, Date.parse(from), null, [], { kind: stop.time.kind || null }) !== null, `${tour}/${stop.id}: ${stop.time.event} is found from ${from}, as its card promised`);
      }
    }
  }
}

// 5. The view from the place, asked directly: the same as the first time, and a copy -------------------------------
{
  const ev = nextEvent('solar-eclipse', Date.parse('2027-07-30T12:00:00Z'), null, [], { kind: 'total' });
  const a = localCircumstances(ev, places.madrid);
  const b = localCircumstances(ev, places.madrid);
  check(a && b && a !== b && isDeepStrictEqual(a, b), 'localCircumstances: the same answer again, as a new object');
  check(a && a.visible === true, `2 Aug 2027 from Madrid is seen (${JSON.stringify(a)})`);
}

if (problems.length) {
  console.error(`test_trip_event_times: ${problems.length} problem(s)`);
  for (const p of problems.slice(0, 30)) console.error('  - ' + p);
  process.exit(1);
}
console.log(`test_trip_event_times: ok, ${seen.size} answers the same as main's (${visible} eclipses seen from the place), and a card counts no event the search could not find`);
