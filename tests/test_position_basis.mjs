// tests/test_position_basis.mjs -- the position tag and the card's honesty line say where a position comes from
// (ui/cardfacts.js basisOf, classLine; public #1720).
//
// Every source but SGP4 returned the class `measured`, and the tag said "Measured position" for Io (computed from a
// theory of Jupiter's moons) and the Apollo 11 lunar module (its published landing coordinates); a fresh TLE (a fit to
// tracking) said it too. The class stays for the confidence filter; the words now follow the source. Held here, over
// one record of each kind built as the map builds it where that can run in node:
//   1. Each source gets its own line: the ISS on fresh elements, Jupiter, the Moon, Io, Titan, the Sun, a Horizons craft
//      at a sample, the landers and the rovers of registry/sites.yaml, a launch pad, a star, a companion star; a storm
//      keeps the measured line (its centre was observed).
//   2. No world and no hand-kept site of the measured class says "measured".
//   3. The confidence filter's classes are unchanged.
//   4. The six lines are in English and the ten languages.
//
//   node tests/test_position_basis.mjs
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const imp = (p) => import(pathToFileURL(join(ROOT, p)).href);
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };
const F = await imp('site/js/ui/cardfacts.js');
const { COPY } = await imp('site/js/copy/en.js');
await imp('site/js/copy/en.facts.js');
const W = await imp('site/js/scene/worlds.js');

const T0 = Date.UTC(2027, 0, 10, 2, 45);
const T = T0;
const F_place = (word) => COPY.truth.placeWord.replace('{word}', word);
const worlds = new Map(W.worldRecords().map((r) => [r.id, r]));
const line = (r, extra = {}) => F.classLine(r, { cls: r.cls, tMs: T, ...extra });

// 1. Each source.
const iss = { id: 'iss', klass: 'satellite', propagator: 'sgp4', cls: 'measured', satrec: {}, epoch: T - 3 * 3600e3 };
check(/^position propagated from elements 3 hours old$/.test(line(iss)), `ISS on 3-hour-old elements: "${line(iss)}"`);
const issBefore = { ...iss, epoch: T + 2 * 3600e3 };
check(/worked back 2 hours/.test(line(issBefore)), `worked back before its set: "${line(issBefore)}"`);
check(line(worlds.get('jupiter')) === COPY.cls.basisTheory, `Jupiter: "${line(worlds.get('jupiter'))}"`);
check(line(worlds.get('moon')) === COPY.cls.basisTheory, `the Moon: "${line(worlds.get('moon'))}"`);
check(line(worlds.get('io')) === COPY.cls.basisTheory, `Io (Jupiter's moon theory): "${line(worlds.get('io'))}"`);
check(worlds.get('titan') && line(worlds.get('titan')) === COPY.cls.basisFitted, `Titan (fitted elements): "${worlds.get('titan') ? line(worlds.get('titan')) : 'no record'}"`);
const craft = { id: 'juno', klass: 'probe', propagator: 'sampled', cls: 'measured', samples: [] };
check(line(craft) === COPY.cls.basisHorizons, `a Horizons craft at a sample: "${line(craft)}"`);
const apollo = { id: 'apollo-11', klass: 'site', propagator: 'fixed', cls: 'measured', meta: { siteKind: 'surface', world: 'moon' } };
check(line(apollo) === COPY.cls.basisLanding, `Apollo 11's site: "${line(apollo)}"`);
const lost = { id: 'luna-2', klass: 'site', propagator: 'fixed', cls: 'measured', meta: { siteKind: 'landing-site' } };
check(line(lost) === COPY.cls.basisLanding, `a landing from the small lists: "${line(lost)}"`);
const pad = { id: 'slc-40', klass: 'site', propagator: 'fixed', cls: 'measured', meta: { siteKind: 'pad' } };
check(line(pad) === COPY.cls.basisCoordinates, `a pad: "${line(pad)}"`);
const star = { id: 'sirius', klass: 'star', propagator: 'static', cls: 'measured' };
check(line(star) === COPY.cls.basisCatalogue, `a star: "${line(star)}"`);
// The review's cases. The Sun has no orbit here: calculated, plainly.
check(line(worlds.get('sun')) === COPY.cls.basisComputed, `the Sun: "${line(worlds.get('sun'))}"`);
// The registry's surface rows as data/sample.js builds them: a lander at its landing site; a rover, driving or stopped,
// and Ingenuity (placed from its flights' waypoints) at their published coordinates.
const S = await imp('site/js/data/sample.js');
const sites = new Map(S.handKeptSites().map((r) => [r.id, r]));
for (const id of ['apollo-11', 'change-4', 'viking-1', 'huygens']) check(sites.get(id) && line(sites.get(id)) === COPY.cls.basisLanding, `${id}, a lander: "${sites.get(id) ? line(sites.get(id)) : 'no record'}"`);
for (const id of ['gale', 'jezero', 'lunokhod-1', 'opportunity', 'ingenuity']) check(sites.get(id) && line(sites.get(id)) === COPY.cls.basisCoordinates, `${id}, not at its landing site: "${sites.get(id) ? line(sites.get(id)) : 'no record'}"`);
// A storm's centre was observed: fixed, but not a site, so the measured line stays.
const storm = { id: 'storm-x', klass: 'storm', propagator: 'fixed', cls: 'measured' };
check(line(storm) === COPY.cls.measured, `a storm keeps the measured line: "${line(storm)}"`);
// A companion star (scene/companions.js) is placed by its orbit round its host, not a catalogue.
const csrc = readFileSync(join(ROOT, 'site/js/scene/companions.js'), 'utf8');
check(/basis: 'theory',/.test(csrc), "Sirius B and the other companion stars: calculated from their orbit");
check(line({ id: 'sirius-b', klass: 'star', propagator: 'static', cls: 'measured', meta: { basis: 'theory' } }) === COPY.cls.basisTheory, 'and the line says so');
const own = { ...pad, meta: { siteKind: 'pad', basis: 'catalogue' } };
check(line(own) === COPY.cls.basisCatalogue, 'a record can name its own basis');

// 2. None of them says "measured".
for (const r of [iss, ...worlds.values(), ...sites.values(), craft, apollo, lost, pad, star]) {
  if (r.cls !== 'measured' || r.meta && r.meta.clsLine) continue;
  check(!/measured/i.test(line(r)), `${r.id}: "${line(r)}" says measured`);
}
for (const r of worlds.values()) check(r.cls !== 'measured' || F.basisOf(r) !== null, `${r.id}: a world with no basis`);
// The tag is the line's first clause: short enough to stay whole.
for (const k of Object.values(F.BASIS_KEY)) check(COPY.cls[k].length <= F.TAG_HONESTY_MAX, `${k} fits the tag (${COPY.cls[k].length} characters)`);

// 2b. THE CARD'S "HOW WE KNOW" ROW AGREES WITH THE TAG (the lead's review of #1721: Curiosity's row said "Place: Measured"
// under a tag reading "At its published coordinates"): for every record above, the row's word is its basis's short word
// whenever the tag speaks from a basis, and "Measured" only where the tag still says measured.
{
  const T = COPY.truth;
  // The small lists' records with a line of their own (data/smalllists.js; review of this row): an approximate landing,
  // a landing on a small body, a meteor shower.
  const approx = { id: 'luna-9-approx', klass: 'site', propagator: 'fixed', cls: 'measured', meta: { siteKind: 'landing-site', clsLine: 'approxPlace', approxDeg: 3 } };
  const noPlace = { id: 'hayabusa-landing', klass: 'site', propagator: 'fixed', cls: 'measured', meta: { siteKind: 'landing-site', clsLine: 'noPlace' } };
  const shower = { id: 'perseids', klass: 'shower', propagator: 'static', cls: 'measured', meta: { clsLine: 'shower' } };
  const L = await imp('site/js/ui/truthlegend.js');
  const all = [iss, ...worlds.values(), ...sites.values(), craft, apollo, lost, pad, star, storm, approx, noPlace, shower];
  for (const r of all) {
    if (r.cls !== 'measured') continue;
    const hint = F.truthHint(r, null, { cls: r.cls, tMs: T0 });
    const tag = line(r);
    const basis = F.measuredBasis(r);
    if (basis) {
      const want = T.hints[F.PLACE_HINT[basis]];
      check(typeof hint === 'string' && hint.startsWith(F_place(want)), `${r.id}: the row says "${hint}", the tag "${tag}" (want ${want})`);
    } else if (r.meta && r.meta.clsLine) {
      const want = T.hints[F.CLSLINE_HINT[r.meta.clsLine]];
      check(want && hint.startsWith(F_place(want)), `${r.id}: its own line "${tag}", the row "${hint}" (want ${want})`);
    } else {
      check(tag === COPY.cls.measured, `${r.id}: no basis, so the tag still says measured: "${tag}"`);
    }
    check(!/Measured/.test(hint || '') || /measured/.test(tag), `${r.id}: the row says Measured while the tag says "${tag}"`);
    // The legend inside the row says the same word (ui/truthlegend.js legendRows' "Where").
    const where = L.legendRows(r, null, { cls: r.cls, tMs: T0 }).here[0][1];
    check(hint === F_place(where) || hint.startsWith(F_place(where)), `${r.id}: the row says "${hint}", its legend "${where}"`);
  }
  for (const k of Object.values(F.PLACE_HINT)) check(typeof T.hints[k] === 'string' && T.hints[k], `English truth.hints.${k}`);
}

// 3. The filter's classes.
check(iss.cls === 'measured' && worlds.get('io').cls === 'measured', 'the classes are as they were: the filter still finds these under measured');
const conf = readFileSync(join(ROOT, 'site/js/ui/confidence.js'), 'utf8');
check(/export const CONFIDENCE = \['measured', 'inferred', 'illustrative', 'sample'\];/.test(conf), 'the confidence filter is unchanged');

// 4. The words.
for (const k of Object.values(F.BASIS_KEY)) check(typeof COPY.cls[k] === 'string' && COPY.cls[k].length > 0, `English ${k}`);
for (const lang of ['ru', 'uk', 'de', 'fr', 'es', 'pt', 'zh', 'hi', 'he', 'ar']) {
  const src = readFileSync(join(ROOT, `site/js/copy/${lang}.js`), 'utf8');
  for (const k of Object.values(F.BASIS_KEY)) check(new RegExp(`\\n {4}"?${k}"?: "[^"]+"`).test(src), `${lang}: ${k}`);
  for (const k of [...Object.values(F.PLACE_HINT), 'placeDirection']) check(new RegExp(`\\n {6}"?${k}"?: "[^"]+"`).test(src), `${lang}: truth.hints.${k}`);
}

if (problems.length) { console.error(problems.map((p) => `FAIL ${p}`).join('\n')); process.exit(1); }
console.log('position basis ok: the tag says where each position comes from (elements, orbit, fitted orbit, Horizons, landing site, coordinates, catalogue), never "measured" of a computed or published place, in eleven languages');
