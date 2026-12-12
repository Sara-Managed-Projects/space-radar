// tests/test_sky_events.mjs -- the dated pages say what the sky does, and their links open the map there.
//
// registry/sky-events.yaml types only what a calendar or an agency states; the page's instants,
// phases, elongations and eclipses are computed (scripts/seo_facts.mjs, Astronomy Engine). This
// recomputes them from the registry and fails when a date written in a title, a name or a summary
// has moved off the computed one, when a sentence about the Moon contradicts the computed phase,
// when a `#t=` link does not do what the page says (read with the app's own parser,
// site/js/ui/urlstate.js), or when a page's link names a world that does not exist.
//   node tests/test_sky_events.mjs
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const registry = JSON.parse(execFileSync('python3', ['-c', `
import yaml, json, datetime, sys
def d(o):
    if isinstance(o, datetime.datetime): return o.astimezone(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
    return o.isoformat()
doc = yaml.safe_load(open('registry/sky-events.yaml'))
worlds = [w['id'] for w in yaml.safe_load(open('registry/worlds.yaml'))['worlds']]
json.dump({'doc': doc, 'worlds': worlds}, sys.stdout, default=d)
`], { cwd: ROOT, encoding: 'utf8' }));
const { events } = await import(join(ROOT, 'scripts/seo_facts.mjs'));
const U = await import(join(ROOT, 'site/js/ui/urlstate.js'));

const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const rows = registry.doc.events;
check(rows.length >= 6, `the registry carries the five asked-for events and the total eclipse (${rows.length})`);
const computed = events(rows.map((r) => ({ ...r, near: r.near, happens: r.happens })));

/** Every "13 to 14 December 2026" and "6 February 2027" in a string, as [{days: [13, 14], month, year}]. */
function dateRanges(text) {
  const out = [];
  const re = new RegExp(`(\\d{1,2})(?: to (\\d{1,2}))? (${MONTHS.join('|')}) (\\d{4})`, 'g');
  for (const m of text.matchAll(re)) {
    const a = Number(m[1]);
    const b = m[2] ? Number(m[2]) : a;
    out.push({ days: [a, b], month: MONTHS.indexOf(m[3]), year: Number(m[4]) });
  }
  return out;
}

for (const r of rows) {
  const c = computed.find((x) => x.id === r.id);
  const when = new Date(c.instantMs);
  const text = `${r.name}. ${r.short}. ${r.summary}`;
  const ranges = dateRanges(text);
  check(ranges.length > 0, `${r.id}: the title, name or summary states a date`);
  const here = ranges.some((x) => x.year === when.getUTCFullYear() && x.month === when.getUTCMonth() && x.days[0] <= when.getUTCDate() && when.getUTCDate() <= x.days[1]);
  check(here, `${r.id}: computed ${c.instant} is not within any date the page states (${JSON.stringify(ranges)})`);
  // A NIGHT IS THE ONE THE PEAK FALLS IN (review of 2026-11-16). "16 to 17 November" passed the check above for a peak at
  // 17 November 23:48 UT, because the 17th is in it: but that peak is in the night of 17 to 18, and the page sent readers
  // out a night early. A range of two days is read as a night, noon UT to noon UT, with or without the year after it.
  const nights = [...text.matchAll(new RegExp(`(\\d{1,2}) to (\\d{1,2}) (${MONTHS.join('|')})(?: (\\d{4}))?`, 'g'))]
    .map((m) => ({ a: Number(m[1]), b: Number(m[2]), month: MONTHS.indexOf(m[3]), year: m[4] ? Number(m[4]) : when.getUTCFullYear() }));
  for (const n of nights) {
    if (r.kind !== 'meteor-shower' || n.b !== n.a + 1) continue;
    const from = Date.UTC(n.year, n.month, n.a, 12);
    check(c.instantMs >= from && c.instantMs <= from + 86400e3, `${r.id}: the page says the night of ${n.a} to ${n.b} ${MONTHS[n.month]}, and the computed peak ${c.instant} is not in it (noon UT to noon UT)`);
  }
  // An hour the summary states is the computed one, to the hour.
  for (const m of r.summary.matchAll(/at about (\d{1,2})(?::(\d{2}))?(?: to (\d{1,2}))? (?:hours )?UT/g)) {
    const lo = Number(m[1]) + (m[2] ? Number(m[2]) / 60 : 0);
    const hi = m[3] ? Number(m[3]) : lo;
    const h = when.getUTCHours() + when.getUTCMinutes() / 60;
    const off = h < lo ? lo - h : h > hi ? h - hi : 0;
    check(Math.min(off, 24 - off) <= 1, `${r.id}: the summary says "${m[0]}" and the computed instant is ${c.instant}`);
  }
  // The Moon is stated, and the map opened, near the peak: the same instant for both, within eight hours of it.
  if (r.kind === 'meteor-shower') {
    const moonAt = Date.parse(r.moon_at);
    check(moonAt === Date.parse(r.link.t), `${r.id}: \`moon_at\` (${r.moon_at}) and the link's moment (${r.link.t}) are one instant`);
    const off = Math.abs(moonAt - c.instantMs) / 3600e3;
    check(off <= 8, `${r.id}: the Moon is stated ${off.toFixed(1)} hours from the computed peak ${c.instant}, over eight: the phase and the link are another night's`);
  }
  // A mission's date is the agency's, typed: it is what the page prints and must equal what the title says.
  if (r.kind === 'mission') check(r.happens === c.instant, `${r.id}: the date is the registry's own`);
  // The words about the Moon agree with the computed phase.
  const moon = c.moon || c.moonAtPeak;
  if (c.moon) {
    if (/thin/i.test(r.summary)) check(c.moon.percent <= 25, `${r.id}: "thin Moon" but it is ${c.moon.percent} percent lit`);
    if (/half Moon/i.test(r.summary)) check(c.moon.percent >= 35 && c.moon.percent <= 65, `${r.id}: "half Moon" but it is ${c.moon.percent} percent lit`);
    if (/waning/i.test(r.summary)) check(!c.moon.waxing, `${r.id}: "waning" but the Moon is waxing`);
    if (/waxing/i.test(r.summary)) check(c.moon.waxing, `${r.id}: "waxing" but the Moon is waning`);
  }
  if (r.kind === 'eclipse') {
    check(c.kind === r.eclipse, `${r.id}: the registry says ${r.eclipse} and the sky says ${c.kind}`);
    check(moon.percent === 0, `${r.id}: a solar eclipse is at the new Moon (${moon.percent} percent lit)`);
  }
  // Internal #105: the full Moons, the lunar eclipses and the planet meetings are held to the sky, not to what the row says.
  if (r.kind === 'full-moon') {
    check(c.moonAtPeak.phaseDeg > 179 && c.moonAtPeak.phaseDeg < 181, `${r.id}: the Moon is not full at ${c.instant} (phase ${c.moonAtPeak.phaseDeg})`);
    check(c.distanceKm > 356000 && c.distanceKm < 407000, `${r.id}: the Moon's distance ${c.distanceKm} km is outside what an orbit of 357 000 to 406 700 km can give`);
    check(typeof r.moon_name === 'string' && r.moon_name.endsWith(' Moon'), `${r.id}: the traditional name is typed, ending in Moon`);
    check(c.month === Number(r.id.slice(-5, -3)), `${r.id}: the id's month is not the computed one (${c.month})`);
    // A row that calls its Moon the year's closest (the Cold Moon of 24 December 2026, a supermoon) must be: every full Moon
    // of that calendar year is found and none is nearer. The word is a claim of the sky, so the sky holds it.
    if (/closest|nearest|supermoon/i.test(`${r.name} ${r.short} ${r.summary}`)) {
      const A = await import(join(ROOT, 'site/vendor/astronomy.js')).then((m) => m.default || m);
      const year = Number(c.instant.slice(0, 4));
      const dists = [];
      for (let t = A.MakeTime(new Date(Date.UTC(year, 0, 1))); ;) {
        const q = A.SearchMoonPhase(180, t, 40);
        if (!q || q.date.getUTCFullYear() !== year) break;
        dists.push(A.GeoMoon(q).Length() * A.KM_PER_AU);
        t = q.AddDays(1);
      }
      const nearest = Math.min(...dists);
      check(dists.length >= 12 && Math.abs(c.distanceKm - nearest) < 2, `${r.id}: the page says the year's closest full Moon, but it is at ${c.distanceKm} km and the nearest of ${year}'s ${dists.length} is at ${Math.round(nearest)} km`);
    }
  }
  if (r.kind === 'lunar-eclipse') {
    check(c.kind === r.eclipse, `${r.id}: the registry says ${r.eclipse} and the sky says ${c.kind}`);
    check(c.moonAtPeak.percent === 100, `${r.id}: a lunar eclipse is at the full Moon (${c.moonAtPeak.percent} percent lit)`);
    check(c.umbralPercent > 0 && c.upCount > 10, `${r.id}: some of the Moon is in the shadow, and some bundled cities see it`);
    check((c.totalMinutes > 0) === (r.eclipse === 'total'), `${r.id}: totality only in a total eclipse`);
  }
  if (r.kind === 'conjunction') {
    check(c.separationDeg < 1 && /within a degree/.test(r.summary), `${r.id}: the page says within a degree and the sky says ${c.separationDeg}`);
    check(c.bodies.every((b) => b.visibility === c.bodies[0].visibility), `${r.id}: the two planets are on different sides of the Sun`);
    check(new RegExp(c.bodies[0].visibility === 'morning' ? 'morning' : 'evening').test(r.summary), `${r.id}: the summary names the wrong part of the day`);
    check(c.bodies.every((b) => b.elongationDeg >= 20), `${r.id}: a meeting under 20 degrees from the Sun is not worth a page`);
  }
  for (const a of c.also) {
    if (a.what === 'greatest-western-elongation') {
      check(a.visibility === 'morning' && a.elongationDeg > 46 && a.elongationDeg < 48, `${r.id}: Venus at its greatest western elongation is 46 to 48 degrees in the morning sky (${a.elongationDeg})`);
      check(Math.abs(a.instantMs - c.instantMs) < 36 * 3600e3, `${r.id}: the elongation is within a day and a half of the page's main event`);
    }
  }

  // THE DEEP LINK, read by the app's own parser, in a page with no state.
  const hash = `#t=${r.link.t}&at=${r.link.at}`;
  globalThis.location = { hash };
  const goTo = [];
  const rest = U.bootLink({ goTo: (ms) => goTo.push(ms), setRate() {}, rates: () => [] });
  check(goTo.length === 1 && goTo[0] === Date.parse(r.link.t), `${r.id}: ${hash} does not set the clock to ${r.link.t} (${goTo})`);
  check(rest.at === r.link.at && rest.t === undefined, `${r.id}: the link's \`at\` reaches the app as ${r.link.at} (${rest.at})`);
  const change = U.linkChange(U.read(), { at: null, trip: null, live: true });
  check(change && change.clock && change.clock.goTo === Date.parse(r.link.t) && change.at && change.at.open === r.link.at, `${r.id}: pasted over a running tab, the link moves the clock and opens ${r.link.at}`);
  check(registry.worlds.includes(r.link.at) || r.link.at === 'earth', `${r.id}: \`at=${r.link.at}\` names a world the map has`);
  const dt = Math.abs(Date.parse(r.link.t) - c.instantMs);
  check(dt <= 36 * 3600e3, `${r.id}: the link's moment is ${(dt / 3600e3).toFixed(1)} hours from the event, over a day and a half`);
}
delete globalThis.location;

// The parser is the one the page's links are written for: a link with the wrong key is dropped, and the test sees it.
globalThis.location = { hash: '#when=2027-02-06T16:00:00Z&at=earth' };
const wrong = U.bootLink({ goTo() { problems.push('a made-up key moved the clock'); }, setRate() {}, rates: () => [] });
check(wrong.when === undefined, 'a key the app does not read is dropped (so a typo in a registry link would fail above)');
delete globalThis.location;

// forge #90: each year's shower peak. A computed year is the map's own arithmetic to the day; an IMO
// year is within a day of it (the IMO's maximum is a few hours off the solar longitude's in places).
const showersDoc = JSON.parse(execFileSync('python3', ['-c', "import yaml, json, sys; json.dump(yaml.safe_load(open('registry/showers.yaml')), sys.stdout, default=str)"], { cwd: ROOT, encoding: 'utf8' }));
const { SHOWERS } = await import(join(ROOT, 'site/js/data/showers.js'));
const { peakInstant } = await import(join(ROOT, 'site/js/sky/radiants.js'));
const years = Object.keys(showersDoc.peaks_from || {}).sort();
for (const row of showersDoc.showers) {
  const sh = SHOWERS.find((x) => x.id === row.id);
  for (const y of years) {
    const typed = row.peaks && row.peaks[y];
    check(typeof typed === 'string', `${row.id}: no peak for ${y}, though peaks_from has the year`);
    if (!typed) continue;
    const ms = peakInstant(sh, Number(y));
    const day = Date.UTC(Number(y), Number(typed.slice(0, 2)) - 1, Number(typed.slice(3)));
    const off = Math.abs(Date.UTC(Number(y), new Date(ms).getUTCMonth(), new Date(ms).getUTCDate()) - day) / 86400e3;
    if (/^computed/.test(showersDoc.peaks_from[y])) check(off === 0, `${row.id} ${y}: marked computed, but ${typed} is not the solar longitude's date (${new Date(ms).toISOString().slice(0, 10)})`);
    else check(off <= 1, `${row.id} ${y}: the IMO's ${typed} is ${off} days from the solar longitude's date`);
  }
}
// THE HORIZON (forge #90): nine months before the calendar runs out, say so. A warning, not a failure:
// the monthly job (forge #94) reads it and opens the work of adding the next year.
const NINE_MONTHS = 274 * 86400e3;
const lastEvent = Math.max(...computed.map((c) => c.instantMs));
const lastPeakYear = Number(years[years.length - 1]);
const horizon = Date.now() + NINE_MONTHS;
const short = [];
if (lastEvent < horizon) short.push(`the last sky event (${new Date(lastEvent).toISOString().slice(0, 10)}) is less than nine months away: add the next year's rows to registry/sky-events.yaml`);
if (Date.UTC(lastPeakYear, 11, 31) < horizon) short.push(`registry/showers.yaml has peaks only to ${lastPeakYear}: add the next year (IMO calendar, or computed from sol)`);
for (const w of short) console.warn(`sky events WARNING: ${w}`);
check(lastEvent > Date.parse('2028-12-01T00:00:00Z') && lastPeakYear >= 2028, 'the calendar reaches December 2028');

if (problems.length) { console.error('sky events FAILED:\n  ' + problems.join('\n  ')); process.exit(1); }
console.log(`sky events ok: ${rows.length} events recomputed with Astronomy Engine, every stated date inside the computed one, the Moon's words agree, and each #t= link sets the clock and opens its world through the app's own parser; shower peaks for ${years.join(', ')} agree with the solar longitude; ${short.length ? 'horizon WARNED' : 'over nine months of calendar left'}`);
