// The deep-space layer's two halves agree: the list the harvester fetches from JPL Horizons
// (harvest/lists/horizons-ids.yaml) and the records the browser draws (data/sample.js
// sampleDeepSpace()). Ten craft were added on 2026-09-22, Psyche to STEREO-A, and each can appear
// two ways -- as the bundled stand-in, and as JPL's own vectors once the harvester's snapshot holds
// its id -- so both ways are checked here, against positions fetched from Horizons that day. The five
// that circle another world (MRO, Mars Express, Hope, Juno, LRO) are drawn from that world, and
// have a section of their own below.
//
//   node tests/test_deep_space.mjs
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const JS = join(ROOT, 'site/js');
const { sampleDeepSpace } = await import(join(JS, 'data/sample.js'));
// TGO, Chandrayaan-2, Danuri and MMX load with their layer (data/layers.js `prepare`), as the app does it.
await import(join(JS, 'data/deepcraft.later.js'));
const { parseHorizonsVectors } = await import(join(JS, 'data/parsers.js'));
const { propagate } = await import(join(JS, 'propagate/index.js'));
const { LAYERS } = await import(join(JS, 'data/layers.js'));
const { buildIndex, findMatches } = await import(join(JS, 'ui/search.js'));
const { realModelFor, REAL_MODELS } = await import(join(JS, 'scene/realmodels.js'));
const { drawingLine, firstSentence, classLine, honestyClause, rightNowFor } = await import(join(JS, 'ui/cards.js'));
const { toStage, worldHelioEclKm, WORLD_RADIUS_KM } = await import(join(JS, 'propagate/frames.js'));
const { lapTimes } = await import(join(JS, 'propagate/orbiter.js'));
const { TDB_MINUS_UTC_MS, horizonsTimeScale, horizonsToUtcMs } = await import(join(JS, 'data/parsers.js'));

const AU_KM = 149597870.7;
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };
const dist = (p, v) => Math.hypot(p.x - v[0], p.y - v[1], p.z - v[2]);
const at = (iso) => Date.parse(iso + 'T00:00:00Z');

// --- the list --------------------------------------------------------------------------------
// No YAML parser in the browser's toolchain, and the rows are one flow mapping per line, so a
// line pattern reads them exactly. A row this pattern cannot read is itself a failure below.
const yamlText = readFileSync(join(ROOT, 'harvest/lists/horizons-ids.yaml'), 'utf8');
const idLines = yamlText.split('\n').filter((l) => /^\s*-\s*\{\s*id:/.test(l));
// `center:` is optional and names the world a craft circles (2026-09-22); the rest are the Sun's.
const list = idLines.map((l) => {
  const m = /id:\s*"(-?\d+)"\s*,\s*name:\s*"([^"]+)"\s*,\s*app_id:\s*([a-z0-9-]+)\s*(?:,\s*center:\s*"'500@(\d+)'"\s*)?(?:,\s*step:\s*"'(?:\d+ [hd])'"\s*)?(?:,\s*window:\s*\{before:\s*\d+d,\s*after:\s*\d+d\}\s*)?\}/.exec(l);
  return m ? { id: m[1], name: m[2], appId: m[3], center: m[4] ? Number(m[4]) : null } : { bad: l };
});
check(list.every((r) => !r.bad), `every horizons-ids.yaml row reads as {id, name, app_id[, center]}: ${JSON.stringify(list.filter((r) => r.bad))}`);
const rows = list.filter((r) => !r.bad);
check(new Set(rows.map((r) => r.id)).size === rows.length, 'no Horizons id is fetched twice');

// ENDED MISSIONS (2026-10-06): Cassini, Galileo and Mars 2020's cruise are in the layer and are nowhere today. Their
// rows answer null by design and are drawn only from their path files (site/data/eph,
// tests/test_ephemerides.mjs), so the rules below for a stand-in that must answer today are not
// theirs; their own are here.
const everyRecord = sampleDeepSpace();
const ended = everyRecord.filter((r) => r.meta && r.meta.construction === 'own-path');
// ENDED MISSIONS WITH NO PATH (2026-12-20, internal #888): Mars Global Surveyor and Magellan. JPL Horizons holds no path for
// either, so they are cards and events and are drawn at no date; their own rules are below.
const untracked = everyRecord.filter((r) => r.meta && r.meta.construction === 'no-path');
const records = everyRecord.filter((r) => !ended.includes(r) && !untracked.includes(r));
const byId = new Map(records.map((r) => [r.id, r]));
check(JSON.stringify(ended.map((r) => r.id)) === JSON.stringify(['deep-cassini', 'deep-galileo', 'deep-mars-2020', 'deep-dawn', 'deep-rosetta', 'deep-near', 'deep-stardust', 'deep-deep-impact', 'deep-messenger', 'deep-ulysses', 'deep-deep-space-1', 'deep-ladee', 'deep-clementine', 'deep-mariner-2', 'deep-galileo-probe']), `the ended missions are Cassini, Galileo, Mars 2020's cruise and Dawn (${ended.map((r) => r.id)})`);
{
  const { EPHEMERIDES } = await import(join(JS, 'data/ephemerides.js'));
  for (const rec of ended) {
    const md = rec.meta;
    check(rec.layer === 'deep-space' && rec.propagator === 'sampled' && Array.isArray(rec.samples) && rec.samples.length === 0, `${rec.id}: an ended mission has no samples of its own`);
    check(propagate(rec, Date.parse('2026-09-22T00:00:00Z')) === null && propagate(rec, Date.parse(md.endDate + 'T00:00:00Z') - 86400e3) === null, `${rec.id}: without its file it is drawn nowhere, today or then`);
    check(!!EPHEMERIDES[rec.id] && String(EPHEMERIDES[rec.id].horizonsId) === String(md.horizonsId), `${rec.id}: it has a path file, of the same Horizons id`);
    check(/^\d{4}-\d\d-\d\d$/.test(md.launchDate) && /^\d{4}-\d\d-\d\d$/.test(md.endDate) && EPHEMERIDES[rec.id].to.startsWith(md.pathEndDate || md.endDate), `${rec.id}: launch and end dates, and the file stops on the day it ended`);
    // Stardust (2026-10-08): JPL's file stops twelve days before the transmitter went off. The row says so, in words the card prints.
    if (md.pathEndDate) check(md.pathEndDate < md.endDate && Date.parse(md.endDate) - Date.parse(md.pathEndDate) < 14 * 86400e3 && /stops on \d{1,2} [A-Z][a-z]+ \d{4}/.test(md.why), `${rec.id}: a path that stops before the end stops days before, and the card says when`);
    check(typeof md.note === 'string' && md.note.length > 20 && md.note.length <= 160, `${rec.id}: a note of 160 characters at most`);
    check(/nowhere to draw it today/.test(md.why) && /JPL Horizons/.test(md.why), `${rec.id}: says why nothing is drawn today, and where its path is from`);
    check(rows.every((r) => r.id !== String(md.horizonsId)), `${rec.id}: the harvester must not ask Horizons for it today (its trajectory has ended)`);
  }
}
check(JSON.stringify(untracked.map((r) => r.id)) === JSON.stringify(['deep-mars-global-surveyor', 'deep-magellan']), `the ended missions with no path are Mars Global Surveyor and Magellan (${untracked.map((r) => r.id)})`);
{
  const { EPHEMERIDES } = await import(join(JS, 'data/ephemerides.js'));
  const { MISSIONS } = await import(join(JS, 'data/missions.js'));
  const { endedWords, pathBeginsWords } = await import(join(JS, 'ui/cardfacts.js'));
  for (const rec of untracked) {
    const md = rec.meta;
    check(rec.layer === 'deep-space' && rec.propagator === 'sampled' && rec.samples.length === 0 && md.horizonsId == null && !EPHEMERIDES[rec.id], `${rec.id}: no samples, no Horizons id and no path file`);
    for (const iso of ['2026-09-22', md.launchDate, md.endDate]) check(propagate(rec, Date.parse(iso + 'T00:00:00Z') - 86400e3) === null, `${rec.id}: drawn nowhere on ${iso}`);
    check(/^\d{4}-\d\d-\d\d$/.test(md.launchDate) && /^\d{4}-\d\d-\d\d$/.test(md.endDate) && md.launchDate < md.endDate, `${rec.id}: launch and end dates`);
    check(typeof md.note === 'string' && md.note.length > 20 && md.note.length <= 160, `${rec.id}: a note of 160 characters at most`);
    check(/JPL Horizons holds no path for it, so the map draws it at no date/.test(md.why) && /a path drawn by hand would not be a measured one/.test(md.why), `${rec.id}: the card says there is no path and none is drawn by hand`);
    // Inside its years as after them, the card names its last day (ui/cardfacts.js endedWords) and never "the path JPL holds for it begins".
    const mid = (Date.parse(md.launchDate) + Date.parse(md.endDate)) / 2;
    for (const tMs of [mid, Date.parse('2026-09-22')]) {
      const m = { ok: false, tMs };
      check(!!endedWords(rec, m) && pathBeginsWords(rec, m) === null, `${rec.id}: at ${new Date(tMs).toISOString().slice(0, 10)} the card names the day it ended and claims no path`);
    }
    // Its events are told and offer a world; none moves the clock (registry/missions.yaml `place: none`).
    const mission = MISSIONS.find((x) => x.record === rec.id);
    check(mission && mission.events.length >= 3 && mission.events.every((e) => e.place === 'none' && e.world), `${rec.id}: a mission of dated events, each \`place: none\` with a world`);
    check(mission && /nssdc\.gsfc\.nasa\.gov/.test(mission.source.url), `${rec.id}: its events are read on NASA NSSDCA`);
    // It wears NASA's mesh by name, which nothing draws until a path exists.
    const model = realModelFor(rec);
    check(model && model.file === { 'deep-mars-global-surveyor': 'mars-global-surveyor.glb', 'deep-magellan': 'magellan.glb' }[rec.id], `${rec.id}: matched to NASA's model by name (${model && model.file})`);
  }
}
// 2026-12-02 (internal #112): TGO, Chandrayaan-2, Danuri and MMX made it 34.
// 2026-12-12: Mio (BepiColombo) made it 35; the cruise-era BepiColombo row became MPO.
check(records.length === 35, `the deep-space layer holds thirty-five craft that are somewhere today (found ${records.length})`);
check(byId.size === records.length, 'record ids are unique');
// The four rows of data/deepcraft.later.js (2026-12-02): the layer imports that module before it builds its records,
// and its item budget keeps every record (at 40 it cut the last four).
{
  const layer = LAYERS.find((l) => l.id === 'deep-space');
  check(layer && typeof layer.prepare === 'function', 'the deep-space layer has a prepare() that loads data/deepcraft.later.js');
  check(layer && layer.budget && layer.budget.maxItems >= everyRecord.length, `the deep-space layer's maxItems (${layer && layer.budget && layer.budget.maxItems}) keeps all ${everyRecord.length} records`);
  for (const id of ['deep-tgo', 'deep-chandrayaan-2', 'deep-danuri', 'deep-mmx']) check(byId.has(id), `${id} is a record once data/deepcraft.later.js is imported`);
  check(!/deep-tgo|deep-mmx|ShadowCam/.test(readFileSync(join(JS, 'data/sample.js'), 'utf8').replace(/\/\/.*$/gm, '')), 'the four rows are not in data/sample.js, which the light embed fetches');
}

// Every id the harvester fetches has a record under the app id the list names, with the same name.
for (const r of rows) {
  const rec = byId.get(r.appId);
  check(rec, `horizons-ids.yaml ${r.id} (${r.name}) names ${r.appId}, which sampleDeepSpace() does not have`);
  if (!rec) continue;
  check(String(rec.meta.horizonsId) === r.id, `${r.appId} carries horizonsId ${rec.meta.horizonsId}, the list says ${r.id}`);
  check(rec.name === r.name, `${r.appId} is called "${rec.name}" in the app and "${r.name}" in the list`);
  // A craft drawn from its world must be FETCHED relative to that world, and nothing else may be:
  // data/parsers.js keeps the stand-in for any other answer, so a mismatch here is a craft that
  // would silently never use the snapshot.
  const naif = { mars: 499, jupiter: 599, moon: 301, mercury: 199, didymos: 20065803 }[rec.meta.orbits] || null;
  check(r.center === naif, `${r.appId}: the list asks for it relative to ${r.center || 'the Sun'}, the app draws it from ${rec.meta.orbits || 'the Sun'}`);
}
// ...and every record with an id is fetched. The two without one are drawn from an anchor or from
// elements with no phase, and are matched to their shapes by name (scene/realmodels.js, `named:`).
const listed = new Set(rows.map((r) => r.id));
for (const rec of records) {
  const hid = rec.meta.horizonsId;
  if (hid == null) continue; // Mio (BepiColombo) has no Horizons record: see the Mercury section
  // MAVEN (2026-10-08): Horizons holds nothing for it after 2026-03-01, so there is nothing to fetch;
  // it is drawn on its last tracked orbit and its card says so.
  if (rec.meta.construction === 'last-tracked-orbit') { check(!listed.has(String(hid)) && rec.cls === 'sample' && /no contact with MAVEN since 6 December 2025/.test(rec.meta.why) && /is not known\.$/.test(rec.meta.why), `${rec.id}: a craft nobody hears from is not fetched, and says what is not known`); continue; }
  check(listed.has(String(hid)), `${rec.id} carries Horizons id ${hid} and the harvester never fetches it`);
}
const unlisted = records.filter((r) => r.meta.horizonsId == null).map((r) => r.id).sort();
check(JSON.stringify(unlisted) === JSON.stringify(['deep-mio']),
  `every craft has a Horizons id (Gaia since 2026-09-22, Solar Orbiter (-144) since 2026-11-16) but Mio, which JPL has no record of (found ${unlisted})`);
// A model keyed on an id the harvester does not fetch would be a model on a stand-in forever.
for (const key of Object.keys(REAL_MODELS.horizons)) {
  if (ended.some((r) => String(r.meta.horizonsId) === key)) continue; // drawn from its path file
  if (records.some((r) => String(r.meta.horizonsId) === key && r.meta.construction === 'last-tracked-orbit')) continue; // MAVEN: its last tracked orbit
  check(listed.has(key), `scene/realmodels.js draws Horizons id ${key}, which horizons-ids.yaml does not fetch`);
}

// --- every record ----------------------------------------------------------------------------
for (const rec of records) {
  const md = rec.meta || {};
  const frame = md.orbits ? `${md.orbits}-inertial` : 'sun-inertial';
  check(rec.layer === 'deep-space' && rec.source === 'horizons-deep-space' && rec.frame === frame,
    `${rec.id}: layer, source and frame (${rec.frame}) are the deep-space layer's`);
  check(rec.cls === 'sample', `${rec.id}: a bundled stand-in is classed sample, not ${rec.cls}`);
  check(rec.klass === 'probe' || rec.klass === 'telescope', `${rec.id}: klass ${rec.klass}`);
  check(typeof md.note === 'string' && md.note.trim().length > 20, `${rec.id}: has a note`);
  check(typeof md.note === 'string' && md.note.length <= 160, `${rec.id}: note is ${md.note && md.note.length} characters, over 160`);
  for (const [k, s] of [['note', md.note], ['why', md.why], ['destination', md.destination]]) {
    if (typeof s === 'string') check(!s.includes(' -- '), `${rec.id}: ${k} carries a " -- "`);
  }
  check(typeof md.why === 'string' && md.why.length > 40, `${rec.id}: says why it is a stand-in`);
  // No cliffs: a bundled record must answer today and a year from now, not go quietly missing.
  // Hera (2026-12-12) is held for 120 days after its last state, not for ever: see the Didymos section.
  for (const iso of rec.id === 'deep-hera' ? [] : ['2026-09-22', '2027-09-22']) {
    const p = propagate(rec, at(iso));
    check(p && [p.x, p.y, p.z].every(Number.isFinite), `${rec.id}: no position on ${iso}`);
  }
}

// --- the ten added 2026-09-22 ----------------------------------------------------------------
// Positions fetched from JPL Horizons on 2026-09-22 (VECTORS, CENTER='500@10', ecliptic J2000, km,
// 00:00 TDB), rounded to the kilometre. The first date of each is the row's element epoch; the
// others are where the row's `drift` sentence makes a claim, each with the range of distances that
// sentence can honestly be read to allow.
const HORIZONS = {
  'deep-psyche': { epoch: '2026-09-22', at: { '2026-09-22': [3019658, 245025730, -10602988], '2026-12-21': [-178124000, 241936039, -7315395] },
    claims: [['2026-12-21', 1.5e6, 2.6e6, '2 million km after three months']] },
  'deep-lucy': { epoch: '2026-09-22', at: { '2026-09-22': [-555791683, -510436847, -36446382], '2027-03-21': [-520234951, -635617889, -32255521] },
    claims: [['2027-03-21', 0, 16500, 'within 16 000 km for six months']] },
  'deep-europa-clipper': { epoch: '2026-09-22', at: { '2026-09-22': [117851807, -73719082, -4830920], '2026-12-03': [49352377, 138129685, -99424] },
    claims: [['2026-12-03', 0, 12500, 'within 12 000 km until the Earth flyby']] },
  'deep-juice': { epoch: '2026-10-01', at: { '2026-10-01': [146212145, 20041098, -2138], '2026-09-22': [156251883, -2849760, -47407], '2027-01-29': [-169903604, 83587565, -5525] },
    claims: [['2026-09-22', 1.5e6, 2.5e6, 'up to 2 million km out before the flyby'], ['2027-01-29', 80000, 140000, 'about 110 000 km four months after']] },
  // BepiColombo left this table on 2026-12-12: it is at Mercury, and its two rows are held in the Mercury section below.
  // Hera left this table on 2026-12-12: it is at the Didymos system, held in the Hera section below.
  'deep-osiris-apex': { epoch: '2026-09-22', at: { '2026-09-22': [145000489, -90438641, -5430], '2027-01-20': [-36209536, 118841431, 8400] },
    claims: [['2027-01-20', 0, 2000, 'within about 1 000 km for four months']] },
  'deep-hayabusa2': { epoch: '2026-09-22', at: { '2026-09-22': [135043485, -67760030, -11093173], '2026-11-21': [144372660, 65443681, -9399866] },
    claims: [['2026-11-21', 100000, 170000, '130 000 km after two months']] },
  'deep-stereo-a': { epoch: '2026-09-22', at: { '2026-09-22': [53180424, 134302536, -190120], '2026-11-21': [-93756534, 110134962, -319800] },
    claims: [['2026-11-21', 0, 5000, 'within a few thousand km for two months']] },
  // Gaia joined this table on 2026-09-22, when it turned out to have left L2 in March 2025. Same
  // query, COMMAND='-139479'.
  'deep-gaia': { epoch: '2026-09-22', at: { '2026-09-22': [135000631, -85879500, -160555], '2026-11-21': [151241804, 55026517, -217869], '2027-03-21': [-95522318, 122030231, 98154] },
    claims: [['2026-11-21', 0, 2000, 'within 2 000 km for two months'], ['2027-03-21', 15000, 22000, '20 000 km for six']] },  // Spitzer and Kepler joined on 2026-10-07: switched off, still in their orbits. Same query,
  // COMMAND='-79' and '-227', fetched that day.
  'deep-spitzer': { epoch: '2026-09-22', at: { '2026-09-22': [-148709665, -21907989, -2347092], '2026-12-21': [14800423, -151918614, -1967846], '2027-03-21': [153194659, 1859554, 2121970] },
    claims: [['2026-12-21', 0, 1000, 'within 1 000 km for three months'], ['2027-03-21', 5000, 8000, '7 000 km for six']] },
  'deep-kepler': { epoch: '2026-09-22', at: { '2026-09-22': [-76820248, -136181611, 1221120], '2026-12-21': [122189358, -94795044, 249860], '2027-03-21': [94467965, 112870596, -1117433] },
    claims: [['2026-12-21', 0, 3000, 'within 3 000 km for three months'], ['2027-03-21', 12000, 17000, '16 000 km for six']] },
  // MMX joined on 2026-12-02 (internal #112), cruising to Mars. Same query, COMMAND='-239', fetched that day; its
  // elements are for 1 December (it launched on 19 October) and JPL's file ends 21 December.
  'deep-mmx': { epoch: '2026-12-01', at: { '2026-12-01': [46713214, 144779118, 1054902], '2026-12-21': [-6177032, 158821247, 1394147] },
    claims: [['2026-12-21', 3000, 5000, 'within 5 000 km to 21 December 2026']] },
};
const TELESCOPES = new Set(['deep-gaia', 'deep-spitzer', 'deep-kepler']);
const ADDED = [...Object.keys(HORIZONS).filter((id) => id !== 'deep-spitzer' && id !== 'deep-kepler'), 'deep-hope'];

for (const [id, h] of Object.entries(HORIZONS)) {
  const rec = byId.get(id);
  check(rec, `${id} is in the layer`);
  if (!rec) continue;
  check(rec.klass === (TELESCOPES.has(id) ? 'telescope' : 'probe'), `${id} is a ${rec.klass}`);
  check(rec.propagator === 'kepler' && rec.meta.construction === 'osculating', `${id} is drawn from its osculating elements`);
  check(Number.isFinite(rec.elements.maRad) && rec.elements.tpMs === undefined, `${id} carries a mean anomaly, so its phase is real`);
  check(rec.elements.epochMs === at(h.epoch), `${id}: element epoch is ${new Date(rec.elements.epochMs).toISOString()}, not ${h.epoch}`);
  // At its own epoch the row is JPL's position, to the rounding of the elements.
  const p0 = propagate(rec, at(h.epoch));
  const d0 = p0 ? dist(p0, h.at[h.epoch]) : Infinity;
  check(d0 < 1000, `${id}: ${Math.round(d0)} km from Horizons at its own epoch ${h.epoch} -- a digit is wrong`);
  // And the card's drift sentence is what the elements really do.
  for (const [iso, lo, hi, says] of h.claims) {
    const p = propagate(rec, at(iso));
    const d = p ? dist(p, h.at[iso]) : Infinity;
    check(d >= lo && d <= hi, `${id}: the card says "${says}", and on ${iso} it is ${Math.round(d).toLocaleString('en')} km`);
  }
  check(/JPL Horizons gave for it on \d{1,2} \w+ 2026/.test(rec.meta.why), `${id}: the honesty line names the day the orbit is from`);
}
// --- craft round another world (added 2026-09-22) ------------------------------------------------
// MRO, Mars Express, Hope, Juno and LRO are drawn FROM the world they circle (data/sample.js
// construction D, propagate/orbiter.js). What is held here, each against JPL's own numbers:
//   1. the stand-in starts on Horizons' state and strays exactly as its card says;
//   2. neither the stand-in nor the harvested snapshot is ever drawn inside the world;
//   3. the snapshot's arcs stay within the distance the card states;
//   4. the drawn craft is as far from the DRAWN world as the real one is from the real one;
//   5. the card never calls either "measured", and says what is known instead;
//   6. a snapshot that cannot place them (heliocentric, or coarser than six hours) is refused.
const ROUND = {
  'deep-mro': 'mars', 'deep-mars-express': 'mars', 'deep-hope': 'mars', 'deep-juno': 'jupiter', 'deep-lro': 'moon',
  // 2026-12-02 (internal #112); their answers are in a second fixture, horizons-round-a-world-2.json.
  'deep-tgo': 'mars', 'deep-chandrayaan-2': 'moon', 'deep-danuri': 'moon',
};
const ADDED_ROUND = ['deep-tgo', 'deep-chandrayaan-2', 'deep-danuri'];
// JPL Horizons, EPHEM_TYPE=VECTORS, CENTER='500@499' (Mars; 599 Jupiter, 301 the Moon), VEC_TABLE=2,
// OUT_UNITS=KM-S, 00:00 TDB on the date, fetched 2026-09-22, to 0.1 km. The first date is the
// stand-in's own epoch; the others are where its `drift` sentence makes a claim, with the range of
// distances that sentence can honestly be read to allow.
const ROUND_HORIZONS = {
  'deep-mro': { at: { '2026-09-22': [919.3, 803.9, 3481.3], '2026-09-23': [2131.6, -2270.5, 1971.5], '2026-09-26': [-2160.6, 2262.9, -1853.8], '2026-09-27': [-1310.3, 3019.1, 1622.4] },
    claims: [['2026-09-23', 1000, 2200, '1 600 km from MRO after a day'], ['2026-09-26', 3650, 7400, 'after four days where MRO is on that ring is not known'], ['2026-09-27', 3650, 7400, 'not known']] },
  'deep-mars-express': { at: { '2026-09-22': [1422.3, -1469.8, 3262.3], '2026-09-23': [-5517.5, 203.3, -12549.7], '2026-09-24': [-609.2, 7213, -1555.6] },
    claims: [['2026-09-23', 0, 3000, 'up to 3 000 km from it within a day'], ['2026-09-24', 3000, 30000, 'after two days where it is on that orbit is not known']] },
  'deep-hope': { at: { '2026-09-22': [-13429.2, 32991.7, -4245.4], '2026-10-22': [-6561, 31325.7, -8434.6], '2026-11-21': [681.6, 27654.9, -12083.2] },
    claims: [['2026-10-22', 0, 200, 'within 200 km for a month'], ['2026-11-21', 0, 350, '350 km for two']] },
  'deep-juno': { at: { '2026-09-22': [1350578.5, -661190.2, -5432547.7], '2026-10-11': [523666.9, -724714.1, -1097504.3], '2026-10-13': [140139.5, 338003.8, -1443841.8] },
    claims: [['2026-10-11', 0, 6000, 'within 6 000 km until its close pass of 11 October 2026'], ['2026-10-13', 20000, Infinity, 'wrong after it']] },
  'deep-lro': { at: { '2026-09-22': [-1673.3, -729.4, 131.4], '2026-10-06': [1629.2, 728.2, 323.2], '2026-10-22': [-464.8, 55.8, 1760.7] },
    claims: [['2026-10-06', 0, 100, 'within 100 km of it for two weeks'], ['2026-10-22', 400, 800, 'about 600 km off after a month']] },
  // Same queries, fetched 2026-12-02 (COMMAND='-143' from Mars, '-152' and '-155' from the Moon).
  'deep-tgo': { at: { '2026-09-22': [1021.1, -3337.4, -1456.6], '2026-09-23': [-809.3, 380.6, -3648], '2026-10-06': [-891.6, -3679.3, -51.3] },
    claims: [['2026-09-23', 300, 600, 'about 500 km from it after a day'], ['2026-10-06', 3800, 8000, 'after two weeks where it is on that ring is not known']] },
  'deep-chandrayaan-2': { at: { '2026-09-22': [290.8, -926.6, -1544.3], '2026-09-23': [459.9, -1650.9, 643.7], '2026-10-06': [201.5, -577.9, -1733.6] },
    claims: [['2026-09-23', 0, 100, 'within 100 km of it for a day'], ['2026-10-06', 1000, 1600, 'about 1 300 km off after two weeks']] },
  'deep-danuri': { at: { '2026-09-22': [38, -92.7, -1788.6], '2026-09-23': [-521, 624, -1603.8], '2026-10-06': [-534, 653.2, -1595.5] },
    claims: [['2026-09-23', 0, 100, 'within 100 km of it for a day'], ['2026-10-06', 1000, 1600, 'about 1 300 km off after two weeks']] },
};
// The UTC instant of 00:00 TDB on a date: the orbiters are on the UTC clock (data/parsers.js).
const atTdb = (iso) => at(iso) - TDB_MINUS_UTC_MS;
// Mars Odyssey joined on 2026-10-07 (COMMAND='-53', same query). It is held to rule 1 here: on
// Horizons' state at its epoch, and straying as its card says. The snapshot fixture above was cut
// before it existed, so rules 2 to 6 are not run on it; the parser treats it as it treats MRO.
{
  const rec = byId.get('deep-mars-odyssey');
  check(rec && rec.propagator === 'orbiter' && rec.frame === 'mars-inertial' && rec.meta.orbits === 'mars' && rec.meta.construction === 'round-a-world',
    'Mars Odyssey is drawn from Mars');
  if (rec) {
    const H = { '2026-09-22': [3664.2, -1037.9, -178.8], '2026-09-23': [2008.0, -943.0, -3064.2], '2026-10-06': [3698.4, -630.0, -645.2] };
    const p0 = propagate(rec, atTdb('2026-09-22'));
    const d0 = p0 ? dist(p0, H['2026-09-22']) : Infinity;
    check(d0 < 1, `deep-mars-odyssey: ${d0.toFixed(2)} km from Horizons at its own epoch`);
    for (const [iso, lo, hi, says] of [['2026-09-23', 0, 100, 'within 100 km of it for a day'], ['2026-10-06', 400, 800, 'about 700 km off after two weeks']]) {
      const p = propagate(rec, atTdb(iso));
      const d = p ? dist(p, H[iso]) : Infinity;
      check(d >= lo && d <= hi, `deep-mars-odyssey: the card says "${says}", and on ${iso} it is ${Math.round(d)} km`);
      check(rec.meta.why.includes(says.split(' ').slice(0, 3).join(' ')), `deep-mars-odyssey: the card carries "${says}"`);
    }
    const R = WORLD_RADIUS_KM.mars;
    for (let t = atTdb('2026-09-23'); t < atTdb('2026-09-25'); t += 60000) {
      const p = propagate(rec, t);
      if (!p || Math.hypot(p.x, p.y, p.z) < R + 100) { check(false, `deep-mars-odyssey is drawn ${p ? Math.round(Math.hypot(p.x, p.y, p.z) - R) : '?'} km up at ${new Date(t).toISOString()}`); break; }
    }
  }
}
const jdTdbToUtcMs = (jd) => (jd - 2440587.5) * 86400000 - TDB_MINUS_UTC_MS;
const MIN = 60000;
const HOUR = 3600000;
const radius = (p) => Math.hypot(p.x, p.y, p.z);

// The snapshot as the harvester writes it once horizons-ids.yaml asks for these relative to their
// world, cut from real answers: tests/fixtures/snapshots/horizons-round-a-world.json says which.
const ROUND_FX = JSON.parse(readFileSync(join(ROOT, 'tests/fixtures/snapshots/horizons-round-a-world.json'), 'utf8'));
// The three added 2026-12-02 come from a second file of the same shape (fetched that day, TIME_TYPE=UT); merged here.
{
  const more = JSON.parse(readFileSync(join(ROOT, 'tests/fixtures/snapshots/horizons-round-a-world-2.json'), 'utf8'));
  Object.assign(ROUND_FX.body, more.body);
  Object.assign(ROUND_FX.truth, more.truth);
}
const ROUND_FX_TRUTH_JUNO = () => ROUND_FX.truth['-61'];
const roundLive = new Map(parseHorizonsVectors(ROUND_FX.body, sampleDeepSpace()).map((r) => [r.id, r]));
// The worst distance from JPL's finer-step truth each card allows ("within about 160 km" and so
// on), measured over 2026-09-22..10-22 in data/sample.js; Juno's is at its perijove, 2026-10-11
// 22:59 TDB, which the fixture straddles.
const ARC_KM = { 'deep-mro': 165, 'deep-mars-express': 92, 'deep-hope': 1, 'deep-juno': 950, 'deep-lro': 7,
  'deep-tgo': 70, 'deep-chandrayaan-2': 30, 'deep-danuri': 7 };
// How low each may be drawn. Danuri's own orbit dips to 47 km above the Moon (Horizons -155, 2026-09-22..10-22), so
// 50 km, which every other craft here clears, would fail the real orbit; 30 still catches a craft drawn into the ground.
const FLOOR_KM = { 'deep-danuri': 30 };

for (const [id, world] of Object.entries(ROUND)) {
  const rec = byId.get(id);
  check(rec, `${id} is in the layer`);
  if (!rec) continue;
  const R = WORLD_RADIUS_KM[world];
  const md = rec.meta;
  check(rec.propagator === 'orbiter' && rec.frame === `${world}-inertial` && md.orbits === world && md.construction === 'round-a-world',
    `${id} is drawn from ${world}: ${rec.propagator}, ${rec.frame}, ${md.orbits}`);
  check(rec.cls === 'sample' && rec.muKm3S2 > 0 && rec.samples.length === 1, `${id}: one bundled state and ${world}'s GM`);

  // 1. On Horizons' state at its epoch, and straying as the card says.
  const h = ROUND_HORIZONS[id];
  const p0 = propagate(rec, atTdb('2026-09-22'));
  const d0 = p0 ? dist(p0, h.at['2026-09-22']) : Infinity;
  check(d0 < 1, `${id}: ${d0.toFixed(2)} km from Horizons at its own epoch -- a digit is wrong, or the TDB shift is`);
  for (const [iso, lo, hi, says] of h.claims) {
    const p = propagate(rec, atTdb(iso));
    const d = p ? dist(p, h.at[iso]) : Infinity;
    check(d >= lo && d <= hi, `${id}: the card says "${says}", and on ${iso} it is ${Math.round(d).toLocaleString('en')} km`);
  }
  for (const [, , , says] of h.claims) check(md.why.includes(says.split(' ').slice(0, 3).join(' ')), `${id}: the card carries "${says}"`);
  if (id === 'deep-juno') {
    // "Until its close pass" at 10-minute steps through the pass itself (perijove 2026-10-11 22:59
    // TDB, in the fixture's truth), where Juno moves 55 km/s and a minute is 3 300 km.
    let before = 0;
    let after = Infinity;
    for (const [jd, x, y, z] of ROUND_FX_TRUTH_JUNO()) {
      const p = propagate(rec, jdTdbToUtcMs(jd));
      const d = p ? dist(p, [x, y, z]) : Infinity;
      if (jd <= 2461325.5) before = Math.max(before, d); // to 2026-10-12 00:00 TDB
      else if (jd >= 2461325.75) after = Math.min(after, d); // from 06:00
    }
    check(before <= 6000, `Juno's stand-in is ${Math.round(before)} km out through its close pass; the card says within 6 000`);
    check(after > 6000, `Juno's stand-in is only ${Math.round(after)} km out after its close pass, where the card says it is wrong`);
  }

  // 2. Never inside its world: 48 hours at one-minute steps, the stand-in and the snapshot, and a
  //    lap a year on for the stand-in, which draws for ever.
  const live = roundLive.get(id);
  check(live && live.propagator === 'orbiter' && live.cls === 'inferred' && live.frame === rec.frame,
    `${id}: a snapshot relative to ${world} becomes JPL's states, inferred (${live && live.propagator}/${live && live.cls})`);
  const sweepFrom = world === 'jupiter' ? jdTdbToUtcMs(ROUND_FX.truth['-61'][0][0]) : atTdb('2026-09-23');
  let lowest = Infinity;
  let lowestLive = Infinity;
  for (let t = sweepFrom; t <= sweepFrom + 48 * HOUR; t += MIN) {
    const p = propagate(rec, t);
    const q = live && propagate(live, t);
    lowest = Math.min(lowest, p ? radius(p) : -Infinity);
    lowestLive = Math.min(lowestLive, q ? radius(q) : -Infinity);
  }
  for (let t = at('2027-09-22'); t <= at('2027-09-22') + md.periodMin * MIN; t += md.periodMin * MIN / 500) {
    const p = propagate(rec, t);
    lowest = Math.min(lowest, p ? radius(p) : -Infinity);
  }
  const floor = FLOOR_KM[id] || 50;
  check(lowest > R + floor, `${id}: the stand-in comes within ${Math.round(lowest - R)} km of ${world}'s surface`);
  check(lowestLive > R + floor, `${id}: the snapshot comes within ${Math.round(lowestLive - R)} km of ${world}'s surface`);

  // 3. The snapshot's arcs against JPL's own finer steps.
  const truth = ROUND_FX.truth[String(md.horizonsId)];
  let worst = 0;
  for (const [jd, x, y, z] of truth) {
    const q = live && propagate(live, jdTdbToUtcMs(jd));
    worst = Math.max(worst, q ? dist(q, [x, y, z]) : Infinity);
  }
  check(worst <= ARC_KM[id], `${id}: the snapshot strays ${worst.toFixed(1)} km from JPL, and the card allows ${ARC_KM[id]}`);

  // 4. Drawn from the drawn world: on that world's own stage (sun-inertial, origin on the world),
  //    the craft is |p| from Astronomy Engine's world -- the one scene/worlds.js draws.
  for (const t of [sweepFrom, sweepFrom + 7 * HOUR, sweepFrom + 31 * HOUR]) {
    const p = propagate(live, t);
    const onStage = p && toStage(live, p, { worldId: world, frame: 'sun-inertial' }, t);
    const o = worldHelioEclKm(world, t);
    const off = onStage ? Math.abs(dist(onStage, [o.x, o.y, o.z]) - radius(p)) : Infinity;
    check(off < 1e-3, `${id}: drawn ${off} km off its own distance from the drawn ${world}`);
  }

  // 5. The card: never "measured", and what IS known.
  for (const [how, r] of [['stand-in', rec], ['snapshot', live]]) {
    if (!r) continue;
    const m = { cls: propagate(r, sweepFrom).cls, tMs: sweepFrom };
    const line = classLine(r, m) + ' ' + (honestyClause(r) || '');
    check(!/\bmeasured position\b|closer to the truth/i.test(line), `${id} (${how}): the card claims a measurement: "${line}"`);
    // "circles Mars over the poles every 112 minutes, 240 to 310 km up": the row's own `orbit`.
    const orbit = md.snapshotKnown.slice('it '.length, md.snapshotKnown.indexOf(';'));
    check(/ every [\d ]+ (minutes|hours|days)/.test(orbit) && / km/.test(orbit) && line.includes(orbit),
      `${id} (${how}): the card says how high and how often: "${line}"`);
  }
  // "Standing on: Mars" was MRO's first row in the browser, 2026-09-22. It is in orbit, and the
  // height is the one the orbit sentence gives.
  for (const [how, r] of [['stand-in', rec], ['snapshot', live]]) {
    const cells = new Map(rightNowFor(r, { clock: { now: () => sweepFrom }, worlds: null, selected: () => null }));
    const up = cells.get(`Height above ${world === 'moon' ? 'the Moon' : world[0].toUpperCase() + world.slice(1)}`);
    const km = up ? Number(up.replace(/[^\d]/g, '')) : NaN;
    check(cells.has('In orbit round') && !cells.has('Standing on') && km > 0 && km < 6e6,
      `${id} (${how}): the card says it is in orbit, and how high: ${JSON.stringify([...cells])}`);
  }
  check(typeof live.meta.orbitKnown === 'string' && live.meta.orbitKnown.includes('every six hours'),
    `${id}: the snapshot's card says how it is drawn: "${live.meta.orbitKnown}"`);
  for (const s of [md.why, md.snapshotKnown, md.note]) check(!s.includes(' -- '), `${id}: a " -- " in its copy`);
}

// 6. What cannot place them is refused. The fixture texts made heliocentric (their centre line
//    rewritten to the Sun, as every snapshot before 2026-09-22 was) keep the stand-in; so does a
//    snapshot twelve hours apart, which the `arc` sentences were not measured at.
{
  const helio = {};
  const coarse = {};
  for (const [k, text] of Object.entries(ROUND_FX.body)) {
    helio[k] = text.replace(/Center body name:[^\n]*/, 'Center body name: Sun (10)');
    const lines = text.split('\n');
    const soe = lines.indexOf('$$SOE');
    coarse[k] = lines.filter((l, i) => i <= soe || !/^\d/.test(l) || (i - soe) % 2 === 1).join('\n');
  }
  for (const [label, body] of [['heliocentric', helio], ['twelve-hourly', coarse]]) {
    const got = new Map(parseHorizonsVectors(body, sampleDeepSpace()).map((r) => [r.id, r]));
    for (const id of Object.keys(ROUND)) {
      const r = got.get(id);
      check(r && r.cls === 'sample' && r.meta.construction === 'round-a-world', `${id}: a ${label} snapshot must leave the stand-in (${r && r.meta.construction})`);
    }
  }
}

// 7. The orbit line. Evenly spaced in time, a lap of Juno's crossed Jupiter; lapTimes() spaces the
//    points in eccentric anomaly. The lowest point of any chord of the line, over a lap started
//    every day for a month, for the stand-in.
{
  const juno = byId.get('deep-juno');
  const lowestChord = (times) => {
    const pts = times.map((t) => propagate(juno, t)).filter(Boolean);
    let m = Infinity;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % pts.length];
      for (let k = 0; k <= 10; k++) {
        const f = k / 10;
        m = Math.min(m, Math.hypot(a.x + f * (b.x - a.x), a.y + f * (b.y - a.y), a.z + f * (b.z - a.z)));
      }
    }
    return m;
  };
  let even = Infinity;
  let spaced = Infinity;
  const P = juno.meta.periodMin * MIN;
  for (let d = 0; d < 30; d++) {
    const t0 = at('2026-09-22') + d * 86400000;
    even = Math.min(even, lowestChord(Array.from({ length: 240 }, (_, k) => t0 + (P * k) / 240)));
    spaced = Math.min(spaced, lowestChord(lapTimes(juno, t0, 240)));
  }
  check(even < WORLD_RADIUS_KM.jupiter, `evenly spaced, Juno's line should cut Jupiter (it is why lapTimes exists): lowest ${Math.round(even)} km`);
  check(spaced > WORLD_RADIUS_KM.jupiter + 5000, `Juno's orbit line comes within ${Math.round(spaced - WORLD_RADIUS_KM.jupiter)} km of Jupiter`);
}
// One sentence each, sourced in the comment beside it; the older rows' notes predate that rule.
for (const id of [...ADDED, ...ADDED_ROUND]) {
  const note = byId.get(id) && byId.get(id).meta.note;
  check(typeof note === 'string' && note.endsWith('.') && !/\.\s+[A-Z]/.test(note.slice(0, -1)), `${id}: the note is one sentence: "${note}"`);
}

// --- the two ways a record appears -----------------------------------------------------------
// With the snapshot: a Horizons body for every listed id turns each into JPL's vectors, and keeps
// its name, note, destination and aliases -- data/parsers.js replaces the position and nothing else.
// These made-up bodies name no centre, which reads as the Sun's: right for the craft on their own
// paths round the Sun, and exactly what the five round another world must refuse (section above).
function horizonsText(t0Ms, r, v) {
  const jd = (ms) => (ms / 86400000 + 2440587.5).toFixed(9);
  const row = (ms, k) => `${jd(ms)}, A.D. x, ${r.map((c, i) => (c + v[i] * k * 21600).toExponential(15)).join(', ')}, ${v.map((c) => c.toExponential(15)).join(', ')},`;
  return `header\n$$SOE\n${row(t0Ms, 0)}\n${row(t0Ms + 21600000, 1)}\n$$EOE\nfooter`;
}
{
  const t0 = at('2026-09-22');
  const body = {};
  for (const r of rows) body[r.id] = horizonsText(t0, [AU_KM, 0, 0], [0, 29.8, 0]);
  const live = parseHorizonsVectors(body, sampleDeepSpace());
  check(live.length === everyRecord.length, 'the snapshot drops no record');
  for (const rec of live) {
    if (rec.meta.construction === 'own-path' || rec.meta.construction === 'no-path') { check(rec.samples.length === 0, `${rec.id}: an ended mission is left as it is`); continue; }
    const base = byId.get(rec.id);
    if (rec.meta.horizonsId == null || rec.meta.orbits) {
      check(rec.cls === 'sample' && rec.propagator === base.propagator, `${rec.id} has no id, or circles a world, and stays the stand-in`);
      continue;
    }
    check(rec.cls === 'measured' && rec.propagator === 'sampled' && rec.meta.construction === 'horizons',
      `${rec.id}: with its id in the snapshot it is drawn from JPL's vectors`);
    check(rec.name === base.name && rec.meta.note === base.meta.note && rec.meta.destination === base.meta.destination &&
      JSON.stringify(rec.meta.aliases) === JSON.stringify(base.meta.aliases),
      `${rec.id}: the snapshot keeps its name, note, destination and aliases`);
  }
  // The live site today: a snapshot harvested before this list grew has only the old eight ids.
  const old = {};
  for (const id of ['-170', '-21', '-74', '-61', '-31', '-32', '-98', '-96']) old[id] = body[id];
  const partial = new Map(parseHorizonsVectors(old, sampleDeepSpace()).map((r) => [r.id, r]));
  for (const id of ADDED) {
    const rec = partial.get(id);
    check(rec && rec.cls === 'sample' && rec.propagator === byId.get(id).propagator, `${id}: missing from an older snapshot, it is the bundled stand-in`);
  }
  check(partial.get('deep-voyager-1').cls === 'measured', 'and the older snapshot still makes Voyager 1 measured');
  // ...and it held -74 and -61 heliocentric, which since 2026-09-22 cannot place MRO or Juno.
  for (const id of ['deep-mro', 'deep-juno']) check(partial.get(id).cls === 'sample', `${id}: an older, heliocentric snapshot leaves the stand-in`);
}


// --- BepiColombo at Mercury (2026-12-12) ----------------------------------------------------------
// MPO (`deep-bepicolombo`, JPL Horizons -121) and Mio (`deep-mio`, no Horizons record) are drawn FROM Mercury, on the
// 12 December state of -121 relative to Mercury (CENTER='500@199', ecliptic J2000, km, km/s, JD 2461386.5 TDB), fetched
// that day. ESA's trajectory: fit to tracking through 2026-12-07, a prediction after; the card says so. Held here:
//   1. the stand-in starts on Horizons' state and strays as the card says (Horizons states below, fetched 2026-12-12);
//   2. never inside Mercury; drawn from the drawn Mercury;
//   3. the card says how high and how often, that it is a prediction, and that MPO leaves the orbit by March 2027;
//   4. Mio has no id, is not fetched, is not called measured, and says that no JPL record exists for it;
//   5. a snapshot relative to Mercury turns MPO into JPL's states (inferred) and leaves Mio the stand-in; a heliocentric one leaves both.
{
  const mpo = byId.get('deep-bepicolombo');
  const mio = byId.get('deep-mio');
  const J = (jd) => jdTdbToUtcMs(jd);
  const H = [
    [2461386.5, [487.0281019, -309.7157624, 4990.0754651]],
    [2461386.625, [-2525.080006, -13054.64976, 2459.400315]], [2461386.75, [-2889.24915, -10855.22619, -5068.78788]],
    [2461386.875, [741.851764, 1915.280284, 2982.901653]], [2461387.0, [-2333.057184, -12551.43904, 3211.380007]],
    [2461387.5, [-3065.474567, -12357.74673, -3746.285472]], [2461388.5, [-2194.184152, -11648.15853, 2703.365172]],
    [2461390.5, [-161.710679, -3867.628098, 5948.87204]], [2461394.5, [-2802.878723, -10980.61997, -3996.238672]],
  ];
  check(mpo && mio, 'MPO and Mio are both in the layer');
  check(mpo.name === 'BepiColombo MPO' && mpo.meta.horizonsId === -121 && mpo.meta.aliases.includes('BepiColombo'), `MPO keeps its id and the alias BepiColombo: ${mpo.name}`);
  check(mio.name === 'Mio (BepiColombo)' && mio.meta.horizonsId == null && ['MMO', 'Mercury Magnetospheric Orbiter', 'BepiColombo Mio'].every((a) => mio.meta.aliases.includes(a)), 'Mio is named and aliased, and carries no Horizons id');
  for (const r of [mpo, mio]) {
    check(r.propagator === 'orbiter' && r.frame === 'mercury-inertial' && r.meta.orbits === 'mercury' && r.meta.construction === 'round-a-world' && r.cls === 'sample' && r.muKm3S2 === 22031.868551 && r.samples.length === 1,
      `${r.id} is drawn from Mercury on one bundled state with Mercury's GM`);
    check(r.meta.launchDate === '2018-10-20' && r.klass === 'probe' && r.meta.periodMin === 558.1, `${r.id}: launched 2018-10-20, a probe, 558.1 minutes`);
    check(r.samples[0].tMs === Date.UTC(2026, 11, 12) - TDB_MINUS_UTC_MS, `${r.id}: its epoch is 12 December 2026, 00:00 TDB on the UTC clock`);
  }
  check(JSON.stringify(mpo.samples) === JSON.stringify(mio.samples), 'Mio is drawn on MPO\'s state');
  // 1. Against Horizons: at its epoch, and the card's claims (about 15 km for a day, about 4 000 km at two days, unknown at four).
  const err = (jd) => { const h = H.find((x) => x[0] === jd); const p = propagate(mpo, J(jd)); return p ? dist(p, h[1]) : Infinity; };
  check(err(2461386.5) < 0.5, `MPO: ${err(2461386.5)} km from Horizons at its own epoch`);
  for (const jd of [2461386.625, 2461386.75, 2461386.875, 2461387.0, 2461387.5]) check(err(jd) <= 15, `MPO: the card says within about 15 km for a day, and at JD ${jd} it is ${Math.round(err(jd))} km`);
  check(err(2461388.5) > 3000 && err(2461388.5) < 5000, `MPO: the card says about 4 000 km off after two days (${Math.round(err(2461388.5))} km)`);
  check(err(2461390.5) > 7000, `MPO: after four days where it is on the orbit is not known (${Math.round(err(2461390.5))} km out)`);
  for (const k of ['why']) {
    check(/within about 15 km of it for a day/.test(mpo.meta[k]) && /about 4 000 km/.test(mpo.meta[k]) && /not known/.test(mpo.meta[k]), `MPO ${k}: carries the measured drift`);
    check(/fitted to tracking through 7 December/.test(mpo.meta[k]) && /a prediction/.test(mpo.meta[k]) && /March 2027/.test(mpo.meta[k]) && /480 x 1 500 km/.test(mpo.meta[k]) && /will then be wrong/.test(mpo.meta[k]), `MPO ${k}: says it is ESA's trajectory, a prediction after 7 December, and that it will be wrong from about March 2027`);
  }
  check(/every 558 minutes/.test(mpo.meta.why) && /590 km up out to 11 640 km/.test(mpo.meta.why), 'MPO: the orbit in words');
  check(!/75-hour|75 hours/.test(mpo.meta.why + mpo.meta.note + mio.meta.why + mio.meta.note), 'the 75-hour orbit of 21 November is not given as the current one');
  // 2. Never inside Mercury, over two days at one-minute steps and a lap a year on; drawn from the drawn Mercury.
  const R = WORLD_RADIUS_KM.mercury;
  for (const r of [mpo, mio]) {
    let lowest = Infinity;
    for (let t = J(2461386.5); t <= J(2461386.5) + 48 * HOUR; t += MIN) lowest = Math.min(lowest, radius(propagate(r, t)));
    for (let t = at('2027-12-12'); t <= at('2027-12-12') + 558.1 * MIN; t += 558.1 * MIN / 500) lowest = Math.min(lowest, radius(propagate(r, t)));
    check(lowest > R + 500, `${r.id}: comes within ${Math.round(lowest - R)} km of Mercury's surface (the lowest the orbit is is 590)`);
    const t = J(2461386.5) + 7 * HOUR;
    const p = propagate(r, t);
    const onStage = toStage(r, p, { worldId: 'mercury', frame: 'sun-inertial' }, t);
    const o = worldHelioEclKm('mercury', t);
    check(Math.abs(dist(onStage, [o.x, o.y, o.z]) - radius(p)) < 1e-3, `${r.id}: drawn from the drawn Mercury`);
  }
  // 3 and 4. The card.
  const pk = Math.hypot(...mpo.samples[0].rKm) - 0;
  check(Math.abs(pk - 5023) < 5, 'the state is 5 023 km from the centre at its epoch');
  for (const r of [mpo, mio]) {
    const m = { cls: propagate(r, J(2461386.5)).cls, tMs: J(2461386.5) };
    const line = classLine(r, m) + ' ' + (honestyClause(r) || '');
    check(!/\bmeasured position\b|closer to the truth/i.test(line), `${r.id}: the card claims a measurement: "${line}"`);
    const cells = new Map(rightNowFor(r, { clock: { now: () => m.tMs }, worlds: null, selected: () => null }));
    check(cells.has('In orbit round') && cells.has('Height above Mercury') && !cells.has('Standing on'), `${r.id}: the card says it is in orbit round Mercury: ${JSON.stringify([...cells])}`);
    for (const s2 of [r.meta.why, r.meta.note, r.meta.snapshotKnown || '']) check(!s2.includes(' -- '), `${r.id}: a " -- " in its copy`);
    check(r.meta.note.endsWith('.') && r.meta.note.length <= 160 && !/\.\s+[A-Z]/.test(r.meta.note.slice(0, -1)), `${r.id}: the note is one sentence of 160 characters at most: "${r.meta.note}"`);
  }
  check(/21 November 2026/.test(mpo.meta.note) && /7 December/.test(mpo.meta.note) && /9 December/.test(mpo.meta.note) && !/on its way|cruise|heliocentric/i.test(mpo.meta.note + mpo.meta.why), `MPO's note: ${mpo.meta.note}`);
  check(mio.meta.why.startsWith('No separate JPL record exists for Mio; it separated from MPO on 9 December 2026 into the same orbit (about 590 x 11 640 km, 9.3 h) and the map draws it on MPO’s state until JAXA/ESA publish its own.'), 'Mio says that no JPL record exists for it');
  check(mio.meta.snapshotKnown === undefined, 'Mio has no snapshot sentence: nothing is fetched for it');
  // 5. The snapshot.
  const jdRow = (jd, st) => `${jd.toFixed(9)}, A.D. x, ${st.map((c) => c.toExponential(15)).join(', ')},`;
  const text = (centre) => `Target body name: MPO-BepiColombo (-121)\nCenter body name: ${centre}\n$$SOE\n` +
    `${jdRow(2461386.5, [487.0281019136310, -309.7157623787555, 4990.075465129284, -0.3141154088522455, -2.120400072988664, 1.265391983646055])}\n` +
    `${jdRow(2461386.75, [-2889.249150335789, -10855.22619092561, -5068.787879832609, 0.1152696996884259, 0.8246837439185195, -0.5535883717077387])}\n$$EOE\n`;
  const snap = new Map(parseHorizonsVectors({ '-121': text('Mercury (199)') }, sampleDeepSpace()).map((r) => [r.id, r]));
  const lm = snap.get('deep-bepicolombo');
  check(lm.propagator === 'orbiter' && lm.cls === 'inferred' && lm.frame === 'mercury-inertial' && lm.samples.length === 2, `a snapshot relative to Mercury turns MPO into JPL's states, inferred (${lm.propagator}/${lm.cls})`);
  check(lm.meta.orbitKnown.includes('every six hours') && lm.meta.orbitKnown.includes('every 558 minutes') && lm.meta.orbitKnown.includes('within about 2 km'), `and its card says how: "${lm.meta.orbitKnown}"`);
  check(snap.get('deep-mio').cls === 'sample', 'Mio stays the stand-in whatever the snapshot holds');
  const helio = new Map(parseHorizonsVectors({ '-121': text('Sun (10)') }, sampleDeepSpace()).map((r) => [r.id, r]));
  check(helio.get('deep-bepicolombo').cls === 'sample', 'a heliocentric table cannot place MPO round Mercury and leaves the stand-in');
}

// --- Hera at the Didymos system (2026-12-12) -------------------------------------------------------
// Hera (`deep-hera`, JPL Horizons -91) reached the Didymos pair on 11 November 2026 and is drawn FROM the Didymos system
// (`didymos-inertial`), on JPL's six-hourly states relative to the system barycentre (CENTER='500@20065803') for 12 to 16 December,
// fetched that day. JPL's file is a PREDICTION (revised 2026-11-03, tracking through 2026-11-01); the card says so. Held here:
//   1. the stand-in starts on Horizons' state and follows it as the card says (Horizons positions below: three-hourly states);
//   2. it is drawn from the drawn Didymos, whose orbit in propagate/frames.js is the asteroid record's own;
//   3. after the last state it is HELD for 120 days, then not drawn; before the first it is carried back seven days only;
//   4. the card says prediction, stand-in, the turns and the 11 November arrival; no model, no `periodMin`;
//   5. a snapshot relative to the Didymos system turns it into JPL's states (inferred); a heliocentric one leaves the stand-in.
{
  const hera = byId.get('deep-hera');
  const J = (jd) => jdTdbToUtcMs(jd);
  const H = [ // [JD TDB, km from the Didymos system barycentre]: 03:00 (the manoeuvre falls before it), +27 h, +45 h, +93 h, +96 h
    [2461386.5, [-20.378368, -17.211935, 17.766922]], [2461386.625, [-20.730795, -17.124472, 17.226515]], [2461387.625, [-25.367455, -9.769980, 10.147931]],
    [2461388.375, [-27.804701, -3.750768, 4.405767]], [2461390.375, [-27.564870, 12.711501, -10.855158]], [2461390.5, [-27.326256, 13.696838, -11.752216]],
  ];
  check(hera && hera.name === 'Hera' && hera.meta.horizonsId === -91 && hera.klass === 'probe' && hera.meta.launchDate === '2024-10-07', 'Hera keeps its id, name and launch');
  check(hera.propagator === 'orbiter' && hera.frame === 'didymos-inertial' && hera.meta.orbits === 'didymos' && hera.meta.construction === 'round-a-world' && hera.cls === 'sample' && hera.muKm3S2 === 3.51278e-8 && hera.samples.length === 17 && hera.holdAfter === true,
    `Hera is drawn from the Didymos system on seventeen bundled states with Didymos's GM: ${hera.propagator}/${hera.frame}/${hera.samples.length}`);
  check(hera.samples[0].tMs === Date.UTC(2026, 11, 12) - TDB_MINUS_UTC_MS && hera.samples[16].tMs === Date.UTC(2026, 11, 16) - TDB_MINUS_UTC_MS, 'its states run 12 to 16 December 2026, 00:00 TDB on the UTC clock');
  check(hera.meta.periodMin === undefined && !/on its way/.test(hera.meta.note), 'no period (it repeats no orbit) and no "on its way"');
  // 1. against Horizons
  const err = (jd) => { const h = H.find((x) => x[0] === jd); const p = propagate(hera, J(jd)); return p ? dist(p, h[1]) : Infinity; };
  check(err(2461386.5) < 0.01 && err(2461390.5) < 0.01, `Hera: ${err(2461386.5)} km from JPL at its first state, ${err(2461390.5)} at its last`);
  check(err(2461386.625) > 0.3 && err(2461386.625) < 1.0, `Hera: the card says within about 1 km of JPL's track, 0.9 at the manoeuvre (${err(2461386.625)})`);
  for (const jd of [2461387.625, 2461388.375, 2461390.375]) check(err(jd) < 0.05, `Hera: within 0.05 km of JPL between two states, at JD ${jd} (${err(jd)} km)`);
  check(hera.meta.snapshotKnown.includes('within about 1 km of JPL’s own track') , 'the arc is in the snapshot sentence');
  // 2. drawn from the drawn Didymos, and the Didymos of frames.js is the asteroid record's
  const { namedAsteroids } = await import(join(JS, 'data/sample.js'));
  const didy = namedAsteroids().find((a) => a.id === 'asteroid-65803');
  for (const iso of ['2026-12-12', '2026-11-11', '2027-03-01']) {
    const dp = propagate(didy, at(iso));
    const o = worldHelioEclKm('didymos', at(iso));
    check(o && dist(dp, [o.x, o.y, o.z]) < 1, `frames.js's Didymos is the map's asteroid-65803 on ${iso}: ${o && Math.round(dist(dp, [o.x, o.y, o.z]))} km apart`);
  }
  {
    const t = J(2461387.0);
    const p = propagate(hera, t);
    const onStage = toStage(hera, p, { worldId: 'didymos', frame: 'sun-inertial' }, t);
    const o = worldHelioEclKm('didymos', t);
    check(Math.abs(dist(onStage, [o.x, o.y, o.z]) - Math.hypot(p.x, p.y, p.z)) < 1e-3 && Math.hypot(p.x, p.y, p.z) > 20 && Math.hypot(p.x, p.y, p.z) < 40, 'Hera is drawn 20 to 40 km from the drawn Didymos');
  }
  // 3. held, and not drawn outside
  const last = hera.samples[16];
  const held = propagate(hera, at('2026-12-20'));
  check(held && dist(held, last.rKm) < 1e-6, 'after the last state Hera stays where it puts it');
  check(propagate(hera, at('2026-12-22')) !== null, 'and is still drawn on 22 December 2026');
  check(lapTimes(hera, at('2026-12-20'), 8) === null, 'a held Hera has no laps to draw an orbit line from');
  check(propagate(hera, at('2026-12-24')) === null && propagate(hera, at('2027-09-22')) === null, 'and not after 23 December 2026: a stalled harvest shows nothing, not a stale dot');
  check(propagate(hera, at('2026-09-22')) === null && propagate(hera, at('2026-11-20')) === null, 'nor long before its first state: it was not at the pair');
  check(propagate(hera, at('2026-12-08')) !== null, 'but it is carried back four days');
  // 4. the card
  const m = { cls: 'inferred', tMs: J(2461387.0) };
  const line = classLine(hera, m) + ' ' + (honestyClause(hera) || '');
  check(!/\bmeasured position\b|closer to the truth/i.test(line), `Hera: the card claims a measurement: "${line}"`);
  // The honesty line is short for a phone (lead's rule of 2026-12-12: 2 to 3 plain sentences); the method is in `sourceNote`.
  for (const [re, what] of [[/11 November 2026/, 'the arrival'], [/JPL’s prediction, not tracking/, 'a prediction'], [/tens of km/, 'how far off'], [/hidden after 7 days/, 'when it is hidden'], [/25 to 30 km/, 'ESA\'s distance']]) {
    check(re.test(hera.meta.why), `Hera's why says ${what}: ${hera.meta.why}`);
  }
  check(hera.meta.why.length < 400 && (hera.meta.why.match(/\. /g) || []).length <= 2, `Hera's honesty line is 2 to 3 sentences, under 400 characters (${hera.meta.why.length})`);
  for (const [re, what] of [[/revised 3 November 2026/, 'the file date'], [/fitted to tracking through 1 November/, 'the fit'], [/3\.51278e-8/, 'the GM'], [/GM_Didy/, 'where the GM is from'], [/within about 1 km of JPL’s own track/, 'the arc'], [/within 1 km of JPL for a day and 3 km for two/, 'the drift'], [/20 km out within a day of a turn and 84 km at four days/, 'the turn'], [/held where the last state puts it, for seven days, then not drawn/, 'the hold'], [/turned through 90 degrees at each corner/, 'the turns'], [/8 000 km \(7 990 measured\)/, 'the offset of the map\'s Didymos']]) {
    check(re.test(hera.meta.sourceNote), `Hera's sourceNote says ${what}: ${hera.meta.sourceNote}`);
  }
  check(!hera.meta.why.includes(' -- ') && hera.meta.note.endsWith('.') && hera.meta.note.length <= 160 && !/\.\s+[A-Z]/.test(hera.meta.note.slice(0, -1)), `Hera's note is one sentence of 160 characters at most: "${hera.meta.note}"`);
  check(/11 November 2026/.test(hera.meta.note) && !/\bto arrive\b|on its way|heliocentric/i.test(hera.meta.note + hera.meta.why), `Hera's note: ${hera.meta.note}`);
  // 5. the snapshot
  const jdRow = (jd, st) => `${jd.toFixed(9)}, A.D. x, ${st.map((c) => c.toExponential(15)).join(', ')},`;
  const text = (centre) => `Target body name: Hera (spacecraft) (-91)\nCenter body name: ${centre}\n$$SOE\n` +
    `${jdRow(2461386.5, [-2.037836810946465E+01, -1.721193484382222E+01, 1.776692196552782E+01, 1.990926383133029E-05, -1.362306871277807E-04, 6.073101132849288E-06])}\n` +
    `${jdRow(2461386.75, [-2.136287391185760E+01, -1.624049182823651E+01, 1.637113460941618E+01, -5.826356075910866E-05, 8.166222596385213E-05, -7.948836498371963E-05])}\n$$EOE\n`;
  const snap = new Map(parseHorizonsVectors({ '-91': text('Didymos (system barycenter) (20065803) {source: Hera_latest}') }, sampleDeepSpace()).map((r) => [r.id, r]));
  const sh = snap.get('deep-hera');
  check(sh.propagator === 'orbiter' && sh.cls === 'inferred' && sh.frame === 'didymos-inertial' && sh.samples.length === 2, `a snapshot relative to the Didymos system turns Hera into JPL's states, inferred (${sh.propagator}/${sh.cls})`);
  check(sh.meta.orbitKnown.includes('every six hours') && sh.meta.orbitKnown.includes('a prediction made before it arrived') && sh.meta.orbitKnown.includes('within about 1 km'), `and its card says how: "${sh.meta.orbitKnown}"`);
  check(sh.holdAfter === true && sh.extrapolateMs === 7 * 86400000 && /JPL’s states for it run from 11 December 2026 to 12 December 2026/.test(sh.meta.why) && /then hidden/.test(sh.meta.why) && sh.meta.sourceNote.includes('fetched daily') && !/12 to 16 December 2026, read/.test(sh.meta.sourceNote), 'the snapshot is held seven days after its last state, and its card says where its states end');
  const helio = new Map(parseHorizonsVectors({ '-91': text('Sun (10)') }, sampleDeepSpace()).map((r) => [r.id, r]));
  check(helio.get('deep-hera').cls === 'sample', 'a heliocentric table cannot place Hera at the pair and leaves the stand-in');
  const wrong = new Map(parseHorizonsVectors({ '-91': text('Mars (499)') }, sampleDeepSpace()).map((r) => [r.id, r]));
  check(wrong.get('deep-hera').cls === 'sample', 'nor can a table about another centre');
}

// --- found, drawn and described --------------------------------------------------------------
{
  const index = buildIndex(records, LAYERS);
  for (const [q, id] of [['psyche', 'deep-psyche'], ['Europa Clipper', 'deep-europa-clipper'], ['clipper', 'deep-europa-clipper'],
    ['lucy', 'deep-lucy'], ['juice', 'deep-juice'], ['jupiter icy moons', 'deep-juice'], ['bepicolombo', 'deep-bepicolombo'],
    ['hera', 'deep-hera'], ['osiris-apex', 'deep-osiris-apex'], ['osiris-rex', 'deep-osiris-apex'], ['apex', 'deep-osiris-apex'],
    ['hayabusa', 'deep-hayabusa2'], ['hope', 'deep-hope'], ['emirates', 'deep-hope'], ['stereo', 'deep-stereo-a'],
    ['mars express', 'deep-mars-express'], ['lro', 'deep-lro'], ['lunar reconnaissance', 'deep-lro'], ['gaia', 'deep-gaia'],
    // 2026-12-02 (internal #112)
    ['tgo', 'deep-tgo'], ['trace gas', 'deep-tgo'], ['exomars', 'deep-tgo'], ['chandrayaan-2', 'deep-chandrayaan-2'],
    ['danuri', 'deep-danuri'], ['kplo', 'deep-danuri'], ['mpo', 'deep-bepicolombo'], ['mio', 'deep-mio'], ['mmo', 'deep-mio'], ['mercury magnetospheric', 'deep-mio'], ['mmx', 'deep-mmx'], ['martian moons', 'deep-mmx']]) {
    const hit = findMatches(index, q).hits[0];
    check(hit && hit.record.id === id, `search "${q}" finds ${id} first (got ${hit && hit.record.id})`);
  }
}
// Three of them got NASA's own model on 2026-10-05 (issue #431): OSIRIS-APEX is the OSIRIS-REx
// spacecraft, STEREO-A and LRO are published under their own names. A model of the craft itself is
// not borrowing, so they leave this loop and are held to the opposite claim below it.
// 2026-10-15, batch eleven (public #1075): Europa Clipper wears NASA's own model of itself.
const OWN_MODEL = { 'deep-osiris-apex': 'osiris-rex.glb', 'deep-stereo-a': 'stereo.glb', 'deep-lro': 'lro.glb', 'deep-europa-clipper': 'europa-clipper.glb',
  // 2026-12-21, batch layers-2: the ExoMars TGO wears NASA's own model of itself (routed from scene/sourcedtables.js).
  'deep-tgo': 'tgo.glb' };
for (const [id, file] of Object.entries(OWN_MODEL)) {
  const rec = byId.get(id);
  const entry = realModelFor(rec);
  check(entry && entry.file === file && !entry.generic, `${id} is drawn with ${file}: ${JSON.stringify(entry)}`);
  const line = drawingLine(rec);
  check(typeof line === 'string' && line.includes('a published model') && !line.includes('generic'),
    `${id}: the card says it is a published model of the craft: ${line}`);
}
// 2026-10-15, batch twelve (public #1080 to #1084): five probes BUILT HERE from published dimensions.
// Not "a published model", which nobody published: the card says it is drawn as the craft, and how
// the shape was made (COPY.drawing.objectOwn and objectMade.dimensions).
const MADE_HERE = { 'deep-psyche': ['psyche.glb', 'Psyche'], 'deep-lucy': ['lucy.glb', 'Lucy'], 'deep-juice': ['juice.glb', 'JUICE'],
  'deep-bepicolombo': ['bepicolombo-mpo.glb', 'BepiColombo’s Mercury Planetary Orbiter'], 'deep-mio': ['bepicolombo-mio.glb', 'Mio, BepiColombo’s magnetospheric orbiter'], 'deep-hera': ['hera.glb', 'Hera'],
  // 0077 W1-b: begin
  // 2026-10-20, release 1.3.0 W1-b (public #1085, #1087, #1088): three more built here, until then the generic probe.
  'deep-mars-express': ['mars-express.glb', 'Mars Express'], 'deep-hayabusa2': ['hayabusa2.glb', 'Hayabusa2'], 'deep-hope': ['hope.glb', 'Hope (Emirates Mars Mission)'],
  // 0077 W1-b: end
};
for (const [id, [file, name]] of Object.entries(MADE_HERE)) {
  const rec = byId.get(id);
  const entry = realModelFor(rec);
  check(entry && entry.file === file && entry.made === 'dimensions' && entry.axes === 'app' && !entry.generic && !entry.build, `${id} is drawn with ${file}, built here, to the app's axes: ${JSON.stringify(entry)}`);
  const line = drawingLine(rec);
  check(typeof line === 'string' && line.startsWith(`drawn as ${name}`) && line.includes('shape built from published dimensions') && !line.includes('a published model') && !line.includes('generic'),
    `${id}: the card says it is drawn as ${name}, built from published dimensions: ${line}`);
}
// 2026-12-21, batch layers-2: four more built here, routed from scene/sourcedtables.js. Their rows carry an `attitude:`, so the
// frame comes from data/modelframes.js and the route does not say axes: 'app' (tests/test_attitude.mjs: one or the other).
for (const [id, [file, name]] of Object.entries({ 'deep-euclid': ['euclid.glb', 'Euclid'], 'deep-chandrayaan-2': ['chandrayaan2-orbiter.glb', 'Chandrayaan-2 orbiter'],
  'deep-danuri': ['danuri.glb', 'Danuri (KPLO)'], 'deep-mmx': ['mmx.glb', 'MMX (Martian Moons eXploration)'] })) {
  const rec = byId.get(id);
  const entry = realModelFor(rec);
  check(entry && entry.file === file && entry.made === 'dimensions' && !entry.axes && !entry.generic && !entry.build, `${id} is drawn with ${file}, built here, its frame from its row: ${JSON.stringify(entry)}`);
  const line = drawingLine(rec);
  check(typeof line === 'string' && line.startsWith(`drawn as ${name}`) && line.includes('shape built from published dimensions') && !line.includes('generic'),
    `${id}: the card says it is drawn as ${name}, built from published dimensions: ${line}`);
}
// 0077 W1-b: begin
// Gaia (public #1086): built here too, and the one built file that keeps a procedural build, as JWST's does: buildGaia is what
// is drawn while gaia.glb is in flight. The card says it is drawn as Gaia, built from published dimensions.
{
  const rec = byId.get('deep-gaia');
  const entry = realModelFor(rec);
  check(entry && entry.file === 'gaia.glb' && entry.build === 'gaia' && entry.made === 'dimensions' && entry.axes === 'app' && !entry.generic, `deep-gaia is drawn with gaia.glb, built here, its procedural shape kept for the wait: ${JSON.stringify(entry)}`);
  const line = drawingLine(rec);
  check(typeof line === 'string' && line.startsWith('drawn as Gaia') && line.includes('shape built from published dimensions') && !line.includes('a published model') && !line.includes('generic'),
    `deep-gaia: the card says it is drawn as Gaia, built from published dimensions: ${line}`);
}
// 0077 W1-b: end
for (const id of [...ADDED.filter((x) => x !== 'deep-gaia'), 'deep-mars-express', 'deep-lro', ...ADDED_ROUND].filter((x) => !OWN_MODEL[x] && !MADE_HERE[x] && !['deep-euclid', 'deep-chandrayaan-2', 'deep-danuri', 'deep-mmx'].includes(x))) {
  const rec = byId.get(id);
  // No model of its own in the repository, so the generic probe -- and the card says so. (Gaia,
  // in the osculating table since 2026-09-22, keeps the one scene/models.js builds for it.)
  check(realModelFor(rec) === null, `${id} must not borrow another craft's model: ${JSON.stringify(realModelFor(rec))}`);
  const line = drawingLine(rec);
  check(typeof line === 'string' && line.includes('a generic probe') && line.includes('not this exact one'),
    `${id}: the card admits the shape is generic: ${line}`);
}
{
  const m = { distSunKm: 1.64 * AU_KM, lightMinutes: 16.1, tMs: at('2026-09-22'), altKm: null };
  const psyche = firstSentence(byId.get('deep-psyche'), {}, m, null);
  check(psyche.includes('on its way to the metal-rich asteroid 16 Psyche'), `the probe card says where Psyche is going: "${psyche}"`);
  check(psyche.length <= 160, `and stays one sentence of 160 characters: ${psyche.length}`);
  const bepi = firstSentence(byId.get('deep-bepicolombo'), {}, m, null);
  check(!bepi.includes('on its way to'), `BepiColombo arrives in months, so it carries no destination to go stale: "${bepi}"`);
}

// TIME_TYPE='UT' (horizons-ids.yaml, internal #424 / #552): a table that says JDUT is already UTC, and a
// saved TDB table is read as before. The same MRO table given both ways must land on the same instants.
{
  const tdbText = ROUND_FX.body['-74'];
  check(horizonsTimeScale(tdbText) === 'TDB' && horizonsToUtcMs(tdbText) === TDB_MINUS_UTC_MS, 'a saved table headed JDTDB is read as TDB');
  check(horizonsTimeScale('no header') === 'TDB' && horizonsTimeScale(null) === 'TDB', 'a text with no header is read as it always was');
  const utText = tdbText.replace(/JDTDB/, 'JDUT').replace(/Calendar Date \(TDB\)/, 'Calendar Date (UT)').replace(/^(\d{7}\.\d+)/gm, (m) => (Number(m) - TDB_MINUS_UTC_MS / 86400000).toFixed(9));
  check(horizonsTimeScale(utText) === 'UT' && horizonsToUtcMs(utText) === 0, 'a table headed JDUT is read as UT');
  const a = parseHorizonsVectors({ '-74': tdbText }, sampleDeepSpace()).find((r) => r.id === 'deep-mro');
  const b = parseHorizonsVectors({ '-74': utText }, sampleDeepSpace()).find((r) => r.id === 'deep-mro');
  check(a && b && a.samples.length === b.samples.length && a.samples.length > 3, 'both forms give MRO a sample set');
  if (a && b) {
    const worst = Math.max(...a.samples.map((s2, i) => Math.abs(s2.tMs - b.samples[i].tMs)));
    check(worst < 2, `the same instants whichever scale the table is in (worst ${worst} ms apart)`);
  }
}

if (problems.length) {
  console.log(`deep space: ${problems.length} problem(s)`);
  for (const p of problems) console.log('  - ' + p);
  process.exit(1);
}
console.log(`deep space ok: ${rows.length} Horizons ids and ${records.length} records agree both ways; the ten added ` +
  '2026-09-22 sit on JPL\'s positions at their epochs and drift as their cards say; the five round another ' +
  'world never go inside it, stay as close to JPL as their cards say, and are never called measured; a ' +
  'snapshot swaps in vectors and keeps the words; search finds them; each admits its generic shape');
