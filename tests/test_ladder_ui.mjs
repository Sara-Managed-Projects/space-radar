// tests/test_ladder_ui.mjs -- spec 0028 step 8: the breadcrumb and the trip to the edge name real things.
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const JS = join(ROOT, 'site/js');
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };

const { LADDER_RUNGS, WE_SHOW } = await import(join(JS, 'data/ladder.js'));
const { TOURS } = await import(join(JS, 'data/tours.js'));
const { LAYERS } = await import(join(JS, 'data/layers.js'));
const { worldRecords } = await import(join(JS, 'scene/worlds.js'));
const { recordsFromNames } = await import(join(JS, 'scene/stars3d.js'));
const { parseDso } = await import(join(JS, 'data/parsers.js'));
const { STAGES } = await import(join(JS, 'scene/stage.js'));

// every record the app can produce without a network, by id
const ids = new Map();
for (const r of worldRecords()) ids.set(r.id, r);
for (const r of recordsFromNames(JSON.parse(readFileSync(join(ROOT, 'site/data/stars3d.names.json'), 'utf8')).rows)) ids.set(r.id, r);
for (const r of parseDso(JSON.parse(readFileSync(join(ROOT, 'site/data/dso.json'), 'utf8')))) ids.set(r.id, r);
for (const l of LAYERS) if (typeof l.sample === 'function' && (l.id === 'exotics' || l.id === 'galaxy')) for (const r of l.sample()) ids.set(r.id, r);

// Nine since 0076 W1-b: the edge rung (spec 0075 task 65), a place rather than a record.
// Ten since b200-c1-culture (forge #148): the heliosphere, a place between Neptune and Proxima.
// Eleven since forge internal #21 (round 4 of the DESI DR1 look): the cosmic web, a place between M87 and the horizon.
check(LADDER_RUNGS.length === 11, `eleven rungs (${LADDER_RUNGS.length})`);
let prev = 0;
for (const rung of LADDER_RUNGS) {
  // b200-c1-culture-helio: begin -- the heliosphere's distance is where Voyager 1 crossed the heliopause
  // (scene/heliosphere.js HELIO.crossings), and the flight goes 300 AU out (ui/heliorung.js).
  if (rung.target.place === 'heliosphere') {
    const { HELIO, KM_PER_AU } = await import(join(JS, 'scene/heliosphere.js'));
    const { HELIO_RUNG } = await import(join(JS, 'ui/heliorung.js'));
    const v1 = HELIO.crossings.find((c) => c.craft === 'deep-voyager-1' && c.surface === 'hp');
    const km = v1.au * KM_PER_AU;
    check(km > prev, `the heliosphere is farther than the rung before it (${km} km)`);
    check(rung.distance === `${Math.round(km / 1e9)} billion km`, `its distance is Voyager 1's crossing of the heliopause (${rung.distance})`);
    check(HELIO_RUNG.au * KM_PER_AU > km && HELIO_RUNG.au * KM_PER_AU < 9460730472580.8, 'the flight stops outside the heliopause and short of a light-year');
    prev = km;
    continue;
  }
  // b200-c1-culture-helio: end
  // forge internal #21: the cosmic web's distance is DESI DR1's farthest galaxies drawn (the red ones to z 1.1), and the flight
  // stands outside the survey's northern wedge, a few billion light-years out (ui/webrung.js, scene/deep/desi.js arrivalPose).
  if (rung.target.place === 'cosmic-web') {
    const { comovingLy } = await import(join(JS, 'data/cosmology.js'));
    const { webPose } = await import(join(JS, 'ui/webrung.js'));
    const man = JSON.parse(readFileSync(join(ROOT, 'site/data/deep/desi.json'), 'utf8'));
    const km = comovingLy(man.samples.lrg.z[1]) * 9460730472580.8;
    check(km > prev, `the cosmic web is farther than the rung before it (${km} km)`);
    check(rung.distance === `out to ${Math.round(comovingLy(man.samples.lrg.z[1]) / 1e9)} billion light-years`, `its distance is DESI's farthest galaxies drawn (${rung.distance})`);
    const p = webPose(16 / 9, 45);
    check(p.distanceKm > 2.5e9 * 9460730472580.8 && p.distanceKm < 7.5e9 * 9460730472580.8, 'a wide screen arrives 2.5 to 7.5 billion light-years from the survey (both caps framed, issue #731)');
    prev = km;
    continue;
  }
  if (rung.target.place) {
    const { horizonLy } = await import(join(JS, 'data/cosmology.js'));
    check(rung.target.place === 'horizon' && rung === LADDER_RUNGS[LADDER_RUNGS.length - 1], `the place rung is the horizon, and the last (${rung.id})`);
    check(horizonLy() * 9460730472580.8 > prev, 'the horizon is farther than every rung before it');
    check(rung.distance.startsWith(String(Math.round(horizonLy() / 1e9))), `its distance is the cosmology's horizon (${rung.distance})`);
    continue;
  }
  const key = rung.target.world || rung.target.record;
  const rec = ids.get(key);
  check(!!rec, `rung ${rung.id} names a record the app has (${key})`);
  if (rec && rung.target.record) check(rec.layer === rung.layer, `rung ${rung.id} names its record's layer (${rec.layer} vs ${rung.layer})`);
  // distances climb: km for the first three, light-years after
  const distKm = rec && rec.pos ? Math.hypot(rec.pos.x, rec.pos.y, rec.pos.z) : null;
  if (distKm !== null) { check(distKm > prev, `${rung.id} is farther than the rung before it`); prev = distKm; }
}
// Five since 2026-10-14: the local volume's galaxies (spec 0075 stage e) joined stars, planets, deep-sky objects and exotics.
check(WE_SHOW.length === 5 && WE_SHOW.every((w) => Number.isInteger(w.n) && w.source), 'the honesty line has five sourced numbers');
check(WE_SHOW.find((w) => w.what === 'stars drawn').n === 109389, 'the star count in the honesty line matches the binary');

const trip = TOURS.find((t) => t.id === 'to-the-edge');
check(!!trip && trip.stage === 'stellar' && STAGES[trip.stage] && STAGES[trip.stage].ladder, 'the edge trip lives on the stellar rung');
check(trip.stops.length === 8, `eight stops (${trip.stops.length})`);
for (const stop of trip.stops) {
  const key = stop.target.world || stop.target.record;
  check(ids.has(key), `stop ${stop.id} targets a record the app has (${key})`);
  check(Number.isFinite(stop.distance_km) && stop.distance_km > 1e12, `stop ${stop.id} frames from at least a light-year (${stop.distance_km})`);
}
check(trip.stops[trip.stops.length - 1].card.body.includes('109 389') && trip.stops[trip.stops.length - 1].card.body.includes('13 372'), 'the last card carries the honesty numbers');
check(trip.blurb.includes('back to Earth'), 'the blurb says leaving returns to Earth');

if (problems.length) { console.error('ladder ui FAILED:\n  ' + problems.join('\n  ')); process.exit(1); }
console.log('ladder ui ok: eleven rungs, each farther than the last, each a real record, the heliosphere, the cosmic web or the horizon; the edge trip has eight resolvable stops on the stellar rung');
