// tests/test_events.mjs -- spec 0031: one event stream, and eclipses computed in the browser.
//
// The eclipse times below are what the vendored astronomy-engine 2.1.19 (site/vendor/astronomy.js)
// computed on the first run, 2026-09-23, pinned to the minute. CHECKED AGAINST NASA GSFC's tables
// the same day (https://eclipse.gsfc.nasa.gov/SEdecade/SEdecade2021.html and
// https://eclipse.gsfc.nasa.gov/LEdecade/LEdecade2021.html, Fred Espenak), whose greatest-eclipse
// times are in TD. Converted with the library's own TD - UT (76 s for 2027, Espenak-Meeus), all six
// agree within 6 s; the PR that added this file quotes the rows. In UT the library's peaks may sit
// a few seconds early of what the Earth really does, because the measured TD - UT is nearer 69 s:
// seconds, inside the minute the rows print.

// "Local" is the visitor's own clock, and the local-circumstances line prints it. Pin the zone to
// the fixture place before anything formats a time, or the row reads in this machine's zone.
process.env.TZ = 'Europe/Madrid';

import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { deepStrictEqual } from 'node:assert';
import { readFileSync } from 'node:fs';

const JS = join(dirname(fileURLToPath(import.meta.url)), '..', 'site/js');
const { buildEvents, nextEvent, localCircumstances, nearestCity, whereWords, BUILT_TYPES } = await import(join(JS, 'data/events.js'));
const { EVENT_TYPES } = await import(join(JS, 'data/events.registry.js'));
const { buildNextItems, rowText, classText } = await import(join(JS, 'ui/next.js'));
const { CITIES } = await import(join(JS, 'copy/en.js'));

const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };
const notes = [];

const H = 3600e3, D = 24 * H;
const now = Date.UTC(2026, 8, 22);
const iso = (ms) => new Date(ms).toISOString().slice(0, 16) + 'Z';
const near = (ms, want, tolS = 60) => Math.abs(ms - Date.parse(want)) <= tolS * 1000;

// 1. The mirror is the registry, and only what has a builder is built -----------------------------
{
  const ids = EVENT_TYPES.map((x) => x.id);
  check(ids.length === 15, `fifteen event types in the mirror, data-release the newest (forge #547) (${ids.length})`);
  const off = EVENT_TYPES.filter((x) => !x.enabled).map((x) => x.id).sort().join(',');
  check(off === 'conjunction,decay,mission-milestone,reentry', `the four types with no builder or no secret are switched off (${off})`);
  check(BUILT_TYPES.join(',') === 'launch,meteor-shower,close-approach,solar-eclipse,lunar-eclipse,solstice,equinox,station-pass,starlink-train,aurora,data-release', `built types, in registry order: ${BUILT_TYPES}`);
}

// 2. The eclipses of the next 400 days from 2026-09-22 ------------------------------------------
const events = buildEvents([], now, {});
const solar = events.filter((e) => e.type === 'solar-eclipse');
const lunar = events.filter((e) => e.type === 'lunar-eclipse');
{
  // NASA GSFC SEdecade2021: "2027 Feb 06 16:00:47 Annular" and "2027 Aug 02 10:07:49 Total" (TD).
  // The library: 15:59:33 and 10:06:35 UT, which is 16:00:48 and 10:07:50 TD.
  check(solar.length === 2, `two solar eclipses in 400 days (${solar.map((e) => iso(e.t))})`);
  const feb = solar.find((e) => e.id === 'solar-eclipse:2027-02-06');
  const aug = solar.find((e) => e.id === 'solar-eclipse:2027-08-02');
  check(feb && feb.kind === 'annular' && near(feb.t, '2027-02-06T15:59:33Z'), `2027-02-06 is annular, peak 15:59:33 UT (${feb && feb.kind} ${feb && iso(feb.t)})`);
  check(aug && aug.kind === 'total' && near(aug.t, '2027-08-02T10:06:35Z'), `2027-08-02 is total, peak 10:06:35 UT (${aug && aug.kind} ${aug && iso(aug.t)})`);
  check(aug && aug.obscuration === 1 && feb && feb.obscuration > 0.8 && feb.obscuration < 1, 'total covers the whole Sun at the centre line, annular leaves a ring');
  // The centre of the shadow at peak: Egypt, near Luxor, for August; the South Atlantic for February.
  check(aug && aug.where && Math.abs(aug.where.lat - 25.5) < 0.5 && Math.abs(aug.where.lon - 33.2) < 0.5, `August's shadow is deepest over Egypt (${aug && aug.where && [aug.where.lat.toFixed(1), aug.where.lon.toFixed(1)]})`);
  check(aug && aug.where.words === 'about 500 km from Cairo', `and the row says how far from the nearest city, not that it crosses it: "${aug && aug.where.words}"`);
  check(feb && /km from Sao Paulo$/.test(feb.where.words), `February's point is at sea, so the row gives a distance: "${feb && feb.where.words}"`);

  // NASA GSFC LEdecade2021: "2027 Feb 20 23:14:06 Penumbral", "2027 Jul 18 16:04:09 Penumbral",
  // "2027 Aug 17 07:14:59 Penumbral" (TD). Pinned from the library's own answers on the first run:
  // 23:12:44, 16:02:55, 07:13:45 UT, which is 23:13:59, 16:04:10, 07:15:00 TD.
  check(lunar.length === 3 && lunar.every((e) => e.kind === 'penumbral'), `three penumbral lunar eclipses (${lunar.map((e) => `${e.kind} ${iso(e.t)}`)})`);
  check(lunar[0] && lunar[0].id === 'lunar-eclipse:2027-02-20' && near(lunar[0].t, '2027-02-20T23:12:44Z'), `the first is 2027-02-20 23:12 UT (${lunar[0] && iso(lunar[0].t)})`);
  check(lunar[1] && near(lunar[1].t, '2027-07-18T16:02:55Z') && lunar[2] && near(lunar[2].t, '2027-08-17T07:13:45Z'), 'then 2027-07-18 and 2027-08-17');
  check(lunar[0] && lunar[0].t_window[0] < lunar[0].t && lunar[0].t < lunar[0].t_window[1] && (lunar[0].t_window[1] - lunar[0].t_window[0]) > 3 * H, 'a lunar eclipse carries its penumbral window, hours long');

  for (const e of [...solar, ...lunar]) {
    check(e.class === 'measured' && e.source === 'computed' && e.t_precision === 'minute' && e.prominence === 1 && e.location_dependent === true, `${e.id} is computed, to the minute, prominence 1`);
    check(typeof e.say === 'string' && e.say.includes(e.kind === 'total' ? 'Total' : e.kind === 'annular' ? 'Annular' : 'Penumbral') && !/expected/i.test(e.say), `${e.id} says its kind and never "expected": "${e.say}"`);
  }
  check(events.every((e, i) => i === 0 || events[i - 1].prominence < e.prominence || (events[i - 1].prominence === e.prominence && events[i - 1].t <= e.t)), 'the stream is ordered by prominence, then time');
  check(events.every((e) => e.t > now), 'nothing already over');
}

// 3. nextEvent(), the one call spec 0030 makes ------------------------------------------------------
{
  const n = nextEvent('solar-eclipse', now);
  check(n && n.id === 'solar-eclipse:2027-02-06' && n.kind === 'annular', `nextEvent('solar-eclipse') from 2026-09-22 is the February annular (${n && n.id})`);
  const after = nextEvent('solar-eclipse', n.t);
  check(after && after.id === 'solar-eclipse:2027-08-02', `and from that one's peak, the August total (${after && after.id})`);
  check(nextEvent('lunar-eclipse', now)?.id === 'lunar-eclipse:2027-02-20', 'the next lunar eclipse');
  check(nextEvent('nonsense', now) === null, 'an unknown type is null');
  check(nextEvent('reentry', now) === null && nextEvent('conjunction', now) === null, 'a disabled type is null');
  check(nextEvent('station-pass', now) === null, 'a pass with no place and no records is null, not a throw');
  check(nextEvent('solar-eclipse', NaN) === null, 'a bad time is null');
  // spec 0037: `kind` narrows an eclipse, and looks 1 200 days ahead because a kind is rarer
  const tot = nextEvent('solar-eclipse', now, null, [], { kind: 'total' });
  check(tot && tot.id === 'solar-eclipse:2027-08-02' && tot.kind === 'total', `kind: total skips the annular to 2027-08-02 (${tot && tot.id})`);
  check(nextEvent('solar-eclipse', now, null, [], { kind: 'annular' })?.id === 'solar-eclipse:2027-02-06', 'kind: annular is the February one');
  const lunTot = nextEvent('lunar-eclipse', now, null, [], { kind: 'total' });
  check(lunTot && lunTot.id === 'lunar-eclipse:2028-12-31', `the next TOTAL lunar eclipse is 2028-12-31, past 400 days (${lunTot && lunTot.id})`);
  check(nextEvent('lunar-eclipse', now, null, [], { kind: 'annular' }) === null, 'kind: annular on a lunar eclipse is null (the library has no such kind)');
  check(nextEvent('solar-eclipse', now, null, [], { kind: 'nonsense' }) === null, 'an unknown kind is null');
  check(nextEvent('solar-eclipse', now, null, [], {})?.id === n.id, 'no kind is the same answer as before');
  const far = nextEvent('solar-eclipse', Date.UTC(2027, 7, 3));
  check(far && far.id === 'solar-eclipse:2028-01-26', `a later start finds a later eclipse (${far && far.id})`);
}

// 4. A solar eclipse from one place ---------------------------------------------------------------
const place = (latDeg, lonDeg) => ({ latDeg, lonDeg, latRad: latDeg * Math.PI / 180, lonRad: lonDeg * Math.PI / 180, altKm: 0 });
const madrid = place(40.4168, -3.7038);
const auckland = place(-36.8485, 174.7633);
{
  const aug = solar.find((e) => e.id === 'solar-eclipse:2027-08-02');
  const m = localCircumstances(aug, madrid);
  // THE SPEC SAID "over 90 %". The library says 86 % of the Sun's area: Madrid is north of the path
  // of totality, which NASA's table runs through the south of Spain. The test pins the library's
  // number and the spec's figure is corrected in the PR (2026-09-23).
  check(m && m.visible === true && m.obscuration > 0.85 && m.obscuration < 0.9, `Madrid sees 86 % of the Sun covered (${m && m.obscuration && (m.obscuration * 100).toFixed(1)} %)`);
  check(m && m.beginMs < m.peakMs && m.peakMs < m.endMs && near(m.peakMs, '2027-08-02T08:51:08Z'), `begins, deepest, ends in order, deepest 08:51 UT (${m && iso(m.peakMs)})`);
  const a = localCircumstances(aug, auckland);
  check(a && a.visible === false, `Auckland does not see it (${JSON.stringify(a)})`);
  check(localCircumstances(aug, null) === null, 'no place, no local line');
  check(localCircumstances(lunar[0], madrid) === null, 'a lunar eclipse has no solar local circumstances');
  const withPlace = buildEvents([], now, { observer: madrid }).find((e) => e.id === aug.id);
  check(withPlace && withPlace.local && withPlace.local.visible === true, 'with an observer, the stream carries the local circumstances');

  // The row text at the two fixture places, as the PR quotes it (times in Madrid's own clock).
  const rowAt = (obs) => {
    const it = buildNextItems([], now, { observer: obs, eclipses: true }).find((x) => x.kind === 'solar-eclipse');
    return it ? rowText(it, now) : null;
  };
  // buildNextItems shows the NEXT solar eclipse, February's, so the August row is told directly.
  const augItem = (obs) => ({ kind: 'solar-eclipse', record: null, tMs: aug.t, eclipseKind: aug.kind, where: aug.where, local: localCircumstances(aug, obs), event: aug });
  const madridRow = rowText(augItem(madrid), now);
  const aucklandRow = rowText(augItem(auckland), now);
  check(/From where you are: begins 09:45, deepest 10:51 with 86% of the Sun covered, ends 12:02$/.test(madridRow), `Madrid's row: "${madridRow}"`);
  check(/Not visible from where you are$/.test(aucklandRow), `Auckland's row: "${aucklandRow}"`);
  notes.push(`Madrid, 2027-08-02: "${madridRow}"`);
  notes.push(`Auckland, 2027-08-02: "${aucklandRow}"`);
  notes.push(`Madrid, next solar eclipse: "${rowAt(madrid)}"`);
}

// 5. The move changed no row: a twelve-row launch and approach fixture ----------------------------
// Expected is what buildNextItems() returned for this fixture on origin/main (f1064a2), before the
// builders moved to data/events.js, dumped 2026-09-23 and pasted here.
{
  const launch = (id, dt, extra = {}) => ({ id, name: id, layer: 'launches', klass: 'rocket', meta: { netMs: now + dt, ...extra } });
  const neo = (id, dt, meta = {}) => ({ id, name: id, layer: 'asteroids', klass: 'asteroid', meta: { closeApproachMs: now + dt, ...meta } });
  const fixture = [
    launch('Falcon 9 Block 5 | Starlink 10-12', 5 * H, { netPrecision: 'Hour', statusAbbrev: 'Go' }),
    launch('Electron | Owl For One', 2 * D, { netPrecision: 'Minute', statusAbbrev: 'Go' }),
    launch('Long March 8A', 26 * H, { statusAbbrev: 'TBC' }),
    launch('Ariane 6 | VA266', 20 * D, { netPrecision: 'Month', statusAbbrev: 'TBD' }),
    launch('Already gone', -2 * H, { statusAbbrev: 'Success' }),
    launch('Next quarter', 45 * D, { netPrecision: 'Quarter' }),
    neo('2026 RX1', 3 * H, { missDistanceLd: 0.42 }),
    neo('(99942) Apophis', 12 * D, { missDistanceKm: 5.9e6 }),
    neo('2026 SB', 7 * D, {}),
    neo('2026 QQ3', -1 * D, { missDistanceLd: 3.1 }),
    neo('2026 RF7', 29 * D, { missDistanceLd: 12.5 }),
    neo('2026 SA', 31 * D, { missDistanceLd: 8 }),
  ];
  const before = [
    { kind: 'approach', record: '2026 RX1', tMs: 1790046000000, ld: 0.42 },
    { kind: 'launch', record: 'Falcon 9 Block 5 | Starlink 10-12', tMs: 1790053200000, precision: 'Hour', status: 'Go' },
    { kind: 'launch', record: 'Long March 8A', tMs: 1790128800000, precision: null, status: 'TBC' },
    { kind: 'launch', record: 'Electron | Owl For One', tMs: 1790208000000, precision: 'Minute', status: 'Go' },
    { kind: 'approach', record: '2026 SB', tMs: 1790640000000, ld: null },
    { kind: 'approach', record: '(99942) Apophis', tMs: 1791072000000, ld: 15.34859521331946 },
    { kind: 'launch', record: 'Ariane 6 | VA266', tMs: 1791763200000, precision: 'Month', status: 'TBD' },
    { kind: 'approach', record: '2026 RF7', tMs: 1792540800000, ld: 12.5 },
  ];
  const after = buildNextItems(fixture, now).map((it) => ({ ...it, record: it.record && it.record.id }));
  try { deepStrictEqual(after, before); } catch (e) { problems.push(`the twelve-row fixture's items changed in the move:\n${e.message}`); }
  // And as records: a launch is a plan, an approach JPL's number.
  const stream = buildEvents(fixture, now, { showers: null, eclipses: false });
  check(stream.length === 8 && stream.filter((e) => e.type === 'launch').every((e) => e.class === 'inferred'), `8 records (four of each inside 30 days), every launch 'inferred' (${stream.length})`);
  check(stream.filter((e) => e.type === 'close-approach').every((e) => e.class === 'measured' && e.record && e.id === `close-approach:${e.record.id}`), 'every approach measured, with its record');
}

// 6. Every row says what its time is ------------------------------------------------------------
{
  const items = buildNextItems([{ id: 'F9', name: 'F9', layer: 'launches', meta: { netMs: now + 5 * H } }], now, { eclipses: true });
  const launchRow = items.find((i) => i.kind === 'launch');
  const ecl = items.find((i) => i.kind === 'solar-eclipse');
  check(/plan/.test(classText(launchRow)) && /to the minute/.test(classText(ecl)), `a launch says plan, an eclipse says computed to the minute ("${classText(launchRow)}" / "${classText(ecl)}")`);
  check(classText({ kind: 'pass', record: { epoch: now - 3 * H } }, now) === 'Worked out here from orbital elements measured 3 hours ago', `a pass gives its elements' age: "${classText({ kind: 'pass', record: { epoch: now - 3 * H } }, now)}"`);
}

// 7. What it costs -----------------------------------------------------------------------------------
{
  // Cold: a different UTC day each run, so the once-a-day search really runs. Warm: the same day.
  const cold = [], warm = [];
  // CPU time, not wall time (2026-09-29): with three agents' test suites and headless Chromes on
  // the same laptop, the wall-clock median of this loop read 50.3-55.2 ms against the 50 ms line on
  // an unchanged tree, while the search itself had not changed. This process's own CPU time is what
  // the memo line is about, and other processes' load does not count against it.
  const cpuMs = () => { const u = process.cpuUsage(); return (u.user + u.system) / 1000; };
  for (let i = 0; i < 100; i++) {
    const t0 = cpuMs();
    buildEvents([], now + (i + 2) * D, {});
    cold.push(cpuMs() - t0);
  }
  for (let i = 0; i < 100; i++) {
    const t0 = cpuMs();
    buildEvents([], now + 200 * D + i * 60e3, {});
    warm.push(cpuMs() - t0);
  }
  const median = (xs) => xs.slice().sort((a, b) => a - b)[xs.length >> 1];
  notes.push(`buildEvents([], now) over 100 runs: median ${median(cold).toFixed(1)} ms searching (a new day each run), ${median(warm).toFixed(2)} ms within a day`);
  check(median(cold) < 50, `a cold search stays under the spec's 50 ms memo line (${median(cold).toFixed(1)} ms)`);
}

// 7b. The station's next pass over one place, for a trip stop (spec 0038 task 2) --------------------
// The harvest fixture's ISS elements (epoch 2026-09-07T11:57Z), from Madrid, a day after the epoch so
// the elements are as honest as they get. The two instants are chosen from the passes the fixture
// gives: from 00:00 UTC on 09-08 the first pass above 10 degrees (00:47, the station in the Earth's
// shadow) cannot be seen and the evening's 19:07 can; from 16:00 on 09-13 the first is at 16:47 in
// daylight and 20:00 is dark and sunlit.
{
  const { parseCelestrakGP } = await import(join(JS, 'data/parsers.js'));
  const { predictPasses } = await import(join(JS, 'sky/passes.js'));
  const { fromPasses, STATION_PASS_HORIZON_MS } = await import(join(JS, 'data/events.js'));
  const gp = readFileSync(join(JS, '..', '..', 'tests/fixtures/harvest/celestrak_gp.json'), 'utf8');
  const stations = parseCelestrakGP(gp, { layer: 'stations', source: 'celestrak-stations' });
  const other = parseCelestrakGP(gp, { layer: 'visual', source: 'celestrak-visual' }); // the same satellite in another layer
  const madridObs = { latDeg: 40.42, lonDeg: -3.70, latRad: 40.42 * Math.PI / 180, lonRad: -3.70 * Math.PI / 180, altKm: 0 };
  for (const [fromIso, label] of [['2026-09-08T00:00:00Z', 'shadowed night pass'], ['2026-09-13T16:00:00Z', 'daytime pass']]) {
    const from = Date.parse(fromIso);
    const all = predictPasses(stations, madridObs, from, STATION_PASS_HORIZON_MS / H);
    const first = all.find((p) => p.peakElDeg >= 10 && !p.clippedStart);
    const ev = nextEvent('station-pass', from, madridObs, [...other, ...stations]);
    check(ev && all.some((p) => p.peakMs === ev.t && p.peakElDeg >= 10), `${fromIso}: the event's t is a predictPasses() peak above 10 degrees (${ev && iso(ev.t)})`);
    check(first && first.visible === false && ev && ev.pass.visible === true && ev.t > first.peakMs && ev.t - from < 2 * D,
      `${fromIso}: a visible pass within 48 h wins over the earlier ${label} (${first && iso(first.peakMs)} unseen, chose ${ev && iso(ev.t)})`);
    check(ev && ev.record && ev.record.layer === 'stations' && ev.type === 'station-pass' && ev.class === 'inferred' && ev.t_window[0] < ev.t && ev.t < ev.t_window[1],
      `${fromIso}: the record is the stations layer's ISS, 'inferred', with its window around the peak`);
    notes.push(`station-pass.next from ${fromIso}, Madrid: first above 10 degrees ${iso(first.peakMs)} (${label}), chosen ${iso(ev.t)}, peak ${ev.pass.peakElDeg.toFixed(0)} degrees, visible`);
  }
  // With no visible pass in the first 48 hours the first pass above 10 degrees is the answer.
  const noVis = fromPasses(stations, Date.parse('2026-09-08T00:00:00Z'), { observer: madridObs, passHorizonMs: 12 * H });
  check(noVis.length === 1 && noVis[0].pass.visible === false && iso(noVis[0].t) === '2026-09-08T00:47Z', `inside 12 hours with nothing visible, the first pass (${noVis[0] && iso(noVis[0].t)})`);
  check(nextEvent('station-pass', Date.parse('2026-09-08T00:00:00Z'), null, stations) === null, 'no observer, no pass: null');
  check(nextEvent('station-pass', Date.parse('2026-09-08T00:00:00Z'), madridObs, other) === null, 'the ISS in another layer only is not the stations layer: null');
  // Latitude 80 N: the station's 51.6 degree orbit never climbs 10 degrees over it.
  const north = { latDeg: 80, lonDeg: 15, latRad: 80 * Math.PI / 180, lonRad: 15 * Math.PI / 180, altKm: 0 };
  check(nextEvent('station-pass', Date.parse('2026-09-08T00:00:00Z'), north, stations) === null, 'from 80 N there is no pass above 10 degrees in a week: null');
  // Measured: the cost the design asked for, seven days of one record, cold (a fresh place each time
  // defeats the one-hour memo) and warm.
  const cold = [], warm = [];
  for (let i = 0; i < 5; i++) {
    const obs = { ...madridObs, lonRad: madridObs.lonRad + i * 1e-4 };
    let t0 = performance.now();
    nextEvent('station-pass', Date.parse('2026-09-08T00:00:00Z'), obs, stations);
    cold.push(performance.now() - t0);
    t0 = performance.now();
    nextEvent('station-pass', Date.parse('2026-09-08T00:10:00Z'), obs, stations);
    warm.push(performance.now() - t0);
  }
  const med = (xs) => xs.slice().sort((a, b) => a - b)[xs.length >> 1];
  notes.push(`predictPasses() for seven days of the ISS: median ${med(cold).toFixed(0)} ms cold, ${med(warm).toFixed(2)} ms reusing the hour's list`);
  // Relative to the cold ask on the same machine, so a busy machine slows both and the check still holds.
  check(med(warm) < med(cold) / 10, `a second ask within the hour reuses the list (${med(warm).toFixed(2)} ms, cold ${med(cold).toFixed(0)} ms)`);
  // The Coming up list asks every minute (ui/next.js): the day of passes is worked out once a quarter of
  // an hour for one place and one set of elements, not each time (a 1.5 to 3.4 s frame a minute, 2026-10-10).
  {
    const { PASS_MEMO_MS, passWorkCount } = await import(join(JS, 'data/events.js'));
    const from = Date.parse('2026-09-13T16:00:00Z');
    const rows = (ms, obs = madridObs, recs = stations) => buildEvents(recs, ms, { observer: obs }).filter((e) => e.type === 'station-pass');
    const n0 = passWorkCount();
    let t0 = performance.now(); const first = rows(from); const coldMs = performance.now() - t0;
    t0 = performance.now(); const again = rows(from + 60e3); const warmMs = performance.now() - t0;
    check(first.length > 0, 'the list has a pass of the station over Madrid in the day after 13 September 16:00');
    check(again.length === first.length && again.every((e, i) => e.t === first[i].t), 'a minute later the same passes, at the same times');
    check(passWorkCount() === n0 + 1, `a minute later the day of passes is not worked out again (${passWorkCount() - n0} time)`);
    check(PASS_MEMO_MS === 15 * 60e3, 'the passes are kept a quarter of an hour');
    const moved = rows(from + 120e3, { ...madridObs, latDeg: 60, latRad: 60 * Math.PI / 180 });
    check(passWorkCount() === n0 + 2 && JSON.stringify(moved.map((e) => e.t)) !== JSON.stringify(first.map((e) => e.t)), 'another place is another list');
    rows(from + 180e3); rows(from + 180e3 + PASS_MEMO_MS + 1);
    check(passWorkCount() === n0 + 4, 'back at the first place, and then past the quarter hour: worked out each time');
    rows(from);
    check(passWorkCount() === n0 + 5, 'a clock put back works the passes out afresh');
    check(rows(from + 26 * 3600e3 - 1).length >= 0 && rows(from + 6 * 60e3).every((e) => e.t > from - 3600e3), 'no row of the kept list is from before the list');
    notes.push(`a day of station passes for the Coming up list: ${coldMs.toFixed(0)} ms, ${warmMs.toFixed(2)} ms a minute later`);
  }
  // 7b. The passes off the main thread (internal #562): a runner is handed in, the list is not blocked ------------
  {
  const { usePassRunner, onPassesReady, passWorkCount } = await import(join(JS, 'data/events.js'));
  const { runPasses } = await import(join(JS, 'sky/passworker.js'));
  const { runPassesSliced, SLICE } = await import(join(JS, 'sky/passclient.js'));
  const from = Date.parse('2026-09-13T16:00:00Z');
  const obs = { ...madridObs, latDeg: 52.2, latRad: 52.2 * Math.PI / 180, lonDeg: 0.1, lonRad: 0.1 * Math.PI / 180 };
  const rowsOf = (ms) => buildEvents(stations, ms, { observer: obs }).filter((e) => e.type === 'station-pass');
  const reference = rowsOf(from);                       // worked out in place, no runner
  const asked = [];
  usePassRunner((msg) => { asked.push(msg); return Promise.resolve(runPasses(msg)); });
  const obs2 = { ...obs, latDeg: 52.3, latRad: 52.3 * Math.PI / 180 };
  let ready = 0;
  const off = onPassesReady(() => { ready += 1; });
  const n0 = passWorkCount();
  const before = buildEvents(stations, from, { observer: obs2 }).filter((e) => e.type === 'station-pass');
  check(before.length === 0 && asked.length === 1, 'with a runner the first list has no passes yet and the day of passes was asked of it, once');
  buildEvents(stations, from + 1000, { observer: obs2 });
  check(asked.length === 1, 'asking again while the answer is on its way does not ask twice');
  await new Promise((r) => setTimeout(r, 20));
  check(ready === 1, 'the list is told when the answer is in');
  const after = buildEvents(stations, from, { observer: obs2 }).filter((e) => e.type === 'station-pass');
  // A catalogue that lands a moment later (other elements, the same place): the rows stay while the new answer
  // is on its way, each with the record the catalogue holds now; a new place starts from nothing.
  {
    // The same satellites with elements a breath newer: another key, as when a fresher catalogue lands.
    const fewer = stations.map((r) => (r.satrec ? { ...r, satrec: { ...r.satrec, jdsatepoch: r.satrec.jdsatepoch + 1e-6 } } : { ...r }));
    const kept = buildEvents(fewer, from + 3000, { observer: obs2 }).filter((e) => e.type === 'station-pass');
    const ids = new Set(fewer.map((r) => r.id));
    const want = after.filter((e) => ids.has(e.record.id)).length;
    check(asked.length === 2 && kept.length === want && want > 0, `a second catalogue for the same place asks again and keeps the rows meanwhile (${kept.length} of ${want}, asked ${asked.length})`);
    check(kept.every((e) => fewer.includes(e.record)), 'each kept row holds the record of the catalogue as it is now');
    const moved = buildEvents(fewer, from + 3500, { observer: { ...obs2, lonDeg: 9, lonRad: 9 * Math.PI / 180 } }).filter((e) => e.type === 'station-pass');
    check(moved.length === 0, 'another place does not borrow them');
    await new Promise((r) => setTimeout(r, 20));
  }
  usePassRunner(null);
  const inPlace = buildEvents(stations, from + 2000, { observer: { ...obs2, altKm: 0.001 } }).filter((e) => e.type === 'station-pass');
  check(after.length > 0 && after.length === buildEvents(stations, from, { observer: obs2 }).filter((e) => e.type === 'station-pass').length, 'after the answer the passes are in the list');
  check(asked[0].records.every((r) => r.satrec && r.id !== undefined) && asked[0].hours === 24, 'the message carries plain records and 24 hours');
  check(passWorkCount() >= n0 + 1, 'the work is counted');
  check(reference.length > 0 && inPlace.length > 0, 'without a runner the passes are worked out in place as before');
  off();
  const sliced = await runPassesSliced(asked[0], (fn) => fn());
  const whole = runPasses(asked[0]);
  const key = (ps) => ps.map((p) => `${p.recordId}@${p.startMs}`).sort().join();
  check(SLICE >= 1 && key(sliced.passes) === key(whole.passes) && whole.passes.length > 0, `worked out in slices of ${SLICE} records the passes are the same ${whole.passes.length}`);
  }
}

// 8. The nearest-city helper -------------------------------------------------------------------------
{
  const n = nearestCity(40.4, -3.7, CITIES);
  check(n && n.city.name === 'Madrid' && n.km < 5, 'Madrid is nearest to Madrid');
  check(whereWords(30.1, 31.3) === 'near Cairo', `within 250 km it says near: "${whereWords(30.1, 31.3)}"`);
  check(nearestCity(0, 0, []) === null && whereWords(NaN, 0) === null, 'no cities or no point, no words');
}

// The turns of the year (internal #384) ------------------------------------------------------------
// The published instants, UT, to the minute: the table of en.wikipedia.org/wiki/Template:Solstice-equinox
// (its `/year` sub-template), which gives the U.S. Naval Observatory's "Earth's Seasons" page as its
// source; read 2026-10-08. (aa.usno.navy.mil itself reset every connection from this machine that day.)
{
  const TABLE = {
    2026: ['03-20T14:46', '06-21T08:25', '09-23T00:06', '12-21T20:50'],
    2027: ['03-20T20:25', '06-21T14:11', '09-23T06:02', '12-22T02:43'],
    2028: ['03-20T02:17', '06-20T20:02', '09-22T11:45', '12-21T08:20'],
    2029: ['03-20T08:01', '06-21T01:48', '09-22T17:37', '12-21T14:14'],
    2030: ['03-20T13:51', '06-21T07:31', '09-22T23:27', '12-21T20:09'],
  };
  const KIND = [['equinox', 'march'], ['solstice', 'june'], ['equinox', 'september'], ['solstice', 'december']];
  let worst = 0;
  let n = 0;
  for (const [year, row] of Object.entries(TABLE)) {
    row.forEach((stamp, i) => {
      const want = Date.parse(`${year}-${stamp}:00Z`);
      const [type, kind] = KIND[i];
      const ev = nextEvent(type, want - 20 * 86400e3, null, [], { kind });
      const off = ev ? Math.abs(ev.t - want) : Infinity;
      worst = Math.max(worst, off);
      n += 1;
      // The table is rounded to the minute: half a minute of rounding and a few seconds of theory.
      check(ev && ev.kind === kind && off <= 60e3, `the ${kind} ${type} of ${year} is ${year}-${stamp} UT to the minute (${ev && new Date(ev.t).toISOString()})`);
    });
  }
  check(n === 20, `twenty instants held (${n})`);
  console.log(`  solstices and equinoxes 2026 to 2030: 20 instants, the furthest ${Math.round(worst / 1000)} s from the published minute`);
  // A kind is found within a year whatever the season; a bare reference is whichever comes first.
  const from = Date.parse('2026-10-08T12:00:00Z');
  const dec = nextEvent('solstice', from);
  const jun = nextEvent('solstice', from, null, [], { kind: 'june' });
  check(dec && dec.kind === 'december' && dec.id === 'solstice:2026-12-21', `from October the next solstice is December's (${dec && dec.id})`);
  check(jun && jun.id === 'solstice:2027-06-21' && jun.t > dec.t, `and the next JUNE solstice is the one after it (${jun && jun.id})`);
  check(nextEvent('solstice', from, null, [], { kind: 'march' }) === null && nextEvent('equinox', from, null, [], { kind: 'total' }) === null, 'a kind the type does not have is null');
  check(/^December solstice on 21 December 2026: /.test(dec.say) && dec.title === 'December solstice' && dec.class === 'measured' && dec.location_dependent === false, `the record says what it is (${dec.say})`);
  // Coming up: inside thirty days only, and not when a caller asks for no computed events.
  const near = buildEvents([], Date.parse('2026-12-01T00:00:00Z'), {}).filter((e) => e.type === 'solstice' || e.type === 'equinox');
  check(near.length === 1 && near[0].id === 'solstice:2026-12-21', `three weeks before it, the December solstice is in the stream (${near.map((e) => e.id)})`);
  // And as the Coming up list draws it: a title, the date, and how it is known.
  const rows = buildNextItems([], Date.parse('2026-12-01T00:00:00Z'), { eclipses: true }).filter((r) => r.kind === 'season');
  check(rows.length === 1 && /^December solstice on 21 December 2026: the south/.test(rowText(rows[0], Date.parse('2026-12-01T00:00:00Z'))) && /minute/.test(classText(rows[0], Date.parse('2026-12-01T00:00:00Z')) || ''), `one row in Coming up, with its sentence and its class (${rows.map((r) => rowText(r, 0))})`);
  check(buildEvents([], from, {}).every((e) => e.type !== 'solstice' && e.type !== 'equinox'), 'ten weeks before, it is not');
  check(buildEvents([], Date.parse('2026-12-01T00:00:00Z'), { eclipses: false }).every((e) => e.type !== 'solstice'), 'and a caller that asks for nothing computed gets none');
}

if (problems.length) { console.error('events FAILED:\n  ' + problems.join('\n  ')); process.exit(1); }
for (const n of notes) console.log('  ' + n);
console.log('events ok: eclipses computed here and pinned against NASA GSFC, one stream feeding the Next list, nextEvent for spec 0030, local circumstances by place');
