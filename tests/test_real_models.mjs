// tests/test_real_models.mjs -- no spacecraft quietly falls back to a placeholder (public #472).
//
// Thirty-two models were rebuilt or added in one pull request (#466). That is exactly where one
// craft loses its model -- a file renamed, a route left pointing at the old name, a row with no
// route -- and nothing says so: the loader fails, the generic shape is drawn, and the card still
// says "Hubble". Held here, with no browser:
//
//   1. Every `real_models` row of registry/models.yaml has its file on disc, and the file is a
//      real binary glTF 2 with at least one mesh that has positions (not an error page, not an
//      empty export).
//   2. Every row is WORN: at least one route in scene/realmodels.js names its file. A model nobody
//      can reach is 100 to 300 kB of a repository saying something the app does not do.
//   3. Every route's file is a row, and is on disc: a route to a file that is not there is the
//      placeholder, drawn under a real name.
//   4. Every craft with a route of its own gets it: a record made from the route's own key -- the
//      catalogue number, the Horizons id, the site, the name with its class -- comes back from
//      realModelFor() with that file, and not a generic shape.
//
//   node tests/test_real_models.mjs
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };
const { REAL_MODELS, realModelFor } = await import(pathToFileURL(join(ROOT, 'site/js/scene/realmodels.js')).href);
// D1 (debris): a fragment keeps the debris shape -- the procedural shard or one of the fragment files (data/debrispieces.js), never a ship's file.
const debrisShape = (e) => e === null || !!(e && e.piece && /^debris-/.test(String(e.file)));

await (await import(pathToFileURL(join(ROOT, 'site/js/scene/sourcedtables.js')).href)).familyRoutesReady; // and the families routed by number (models/cn-gov), which Node gets at once // the CubeSat and bus tables come with the card and the shapes, not the boot (scene/sourcedtables.js)

// --- the registry's rows ---------------------------------------------------------------------------
const yaml = readFileSync(join(ROOT, 'registry/models.yaml'), 'utf8');
const section = yaml.slice(yaml.indexOf('\nreal_models:'));
const rows = [...section.matchAll(/^ {2}- \{id: ([\w-]+), file: site\/models\/([\w.-]+\.glb),(.*)$/gm)].map((m) => ({ id: m[1], file: m[2], usedFor: (/used_for: "([^"]*)"/.exec(m[3]) || [])[1] || '' }));
// A model may wait for the record that will carry it, IF its row says so in as many words
// (`used_for: "NOTHING YET, ..."` and the reason): MAVEN, with no path to draw it on since March 2026.
const waiting = (row) => /^NOTHING YET\b/.test(row.usedFor);
check(rows.length >= 50, `registry/models.yaml real_models was read (${rows.length} rows)`);
check(new Set(rows.map((r) => r.file)).size === rows.length, 'no two rows name the same file');

/** A binary glTF 2, read far enough to know it holds a mesh: {meshes, triangles} or a reason. */
function readGlb(path) {
  const b = readFileSync(path);
  if (b.length < 20 || b.readUInt32LE(0) !== 0x46546c67) return { why: 'not a binary glTF (no glTF magic)' };
  if (b.readUInt32LE(4) !== 2) return { why: `glTF version ${b.readUInt32LE(4)}, not 2` };
  if (b.readUInt32LE(8) !== b.length) return { why: `the header says ${b.readUInt32LE(8)} B and the file is ${b.length} B (cut short?)` };
  const jsonLen = b.readUInt32LE(12);
  if (b.readUInt32LE(16) !== 0x4e4f534a) return { why: 'the first chunk is not JSON' };
  let doc = null;
  try { doc = JSON.parse(b.subarray(20, 20 + jsonLen).toString('utf8')); } catch (e) { return { why: `its JSON does not parse: ${e.message}` }; }
  const meshes = doc.meshes || [];
  let triangles = 0; let positioned = 0;
  for (const mesh of meshes) {
    for (const p of mesh.primitives || []) {
      const pos = p.attributes && doc.accessors && doc.accessors[p.attributes.POSITION];
      if (!pos || !(pos.count > 0)) continue;
      positioned += 1;
      const idx = p.indices != null ? doc.accessors[p.indices] : null;
      triangles += Math.floor((idx ? idx.count : pos.count) / 3);
    }
  }
  if (!meshes.length || !positioned) return { why: 'it holds no mesh with positions' };
  if (!(triangles > 0)) return { why: 'its meshes have no triangles' };
  return { meshes: meshes.length, triangles };
}

// --- the routes ---------------------------------------------------------------------------------------
const routes = []; // { table, key, entry }
for (const [table, map] of Object.entries(REAL_MODELS)) for (const [key, entry] of Object.entries(map)) routes.push({ table, key, entry });
// A route that picks its file from the record (Starlink, by launch year, batch five): each answer is a
// route of its own here, or the first generation's file would be worn by nothing this list can see.
for (const year of [2020, 2025]) {
  routes.push({ table: 'named', key: `starlink@${year}`, entry: realModelFor({ id: `sl-${year}`, name: 'STARLINK-1007', klass: 'satellite', layer: 'active', meta: { noradId: 99000, launchYear: year } }) });
}
// The launch layer: a rocket row that names a `model:` (registry/rockets.yaml) routes its launches to that file (launchModelFor); each is a route here.
{
  const { ROCKET_BY_ID } = await import(pathToFileURL(join(ROOT, 'site/js/data/rocketmatch.js')).href);
  for (const row of Object.values(ROCKET_BY_ID)) if (row.model) routes.push({ table: 'launch', key: row.id, entry: realModelFor({ id: `launch-${row.id}`, name: row.display, klass: 'rocket', layer: 'launches', meta: { modelVariant: row.id, rocket: (row.model_names || [])[0] } }) });
  // internal #409: a row's `model_names` keeps its file to the version it is. A launch the row took by family under another name keeps the procedural stack.
  for (const row of Object.values(ROCKET_BY_ID)) {
    if (!row.model || !Array.isArray(row.model_names)) continue;
    const other = realModelFor({ id: `launch-${row.id}-other`, name: row.display, klass: 'rocket', layer: 'launches', meta: { modelVariant: row.id, rocket: `${row.model_names[0]} (a later version)` } });
    check(other === null || other.file !== `${row.model}.glb`, `${row.id}: a launch named other than ${row.model_names.join(' / ')} must not wear ${row.model}.glb`);
    const same = realModelFor({ id: `launch-${row.id}-same`, name: row.display, klass: 'rocket', layer: 'launches', meta: { modelVariant: row.id, rocket: ` ${row.model_names[0].toUpperCase()} ` } });
    check(same && same.file === `${row.model}.glb`, `${row.id}: a launch of ${row.model_names[0]} (any case, spaces round it) wears ${row.model}.glb`);
  }
}
// Batch six: the navigation rows pick a file from the record's launch year or name; each answer is a route here.
for (const [name, year] of [['NAVSTAR 56 (USA 180)', 2004], ['NAVSTAR 71 (USA 256)', 2014], ['NAVSTAR 81 (USA 319)', 2021], ['GSAT0210 (GALILEO 13)', 2016], ['QZS-2 (MICHIBIKI-2)', 2017], ['IRNSS-1B', 2014],
  ['QZS-1R (MICHIBIKI-1R)', 2021], ['QZS-3 (MICHIBIKI-3)', 2017], ['QZS-7 (MICHIBIKI-7)', 2026], ['GSAT0101 (GALILEO-PFM)', 2011]]) { // release 1.8.0: the files of internal #751
  routes.push({ table: 'named', key: `${name}@${year}`, entry: realModelFor({ id: `nav-${name}`, name, klass: 'satellite', layer: 'active', meta: { noradId: 99200, launchYear: year } }) });
}
// models-megacon-3: Guowang picks its maker's file by launch (GUOWANG_LAUNCHES); each answer is a route here.
for (const [norad, intl] of [[62323, '2024-240A'], [64283, '2025-121A'], [65106, '2025-168A']]) {
  routes.push({ table: 'named', key: `hulianwang digui@${intl}`, entry: realModelFor({ id: `gw-${norad}`, name: 'HULIANWANG DIGUI-01', klass: 'satellite', layer: 'active', meta: { noradId: norad, intlDesignator: intl } }) });
}
// D1 (debris): a fragment picks one of the eleven piece files by its number (data/debrispieces.js); each piece is a route here.
{
  const { DEBRIS_PIECES } = await import(pathToFileURL(join(ROOT, 'site/js/data/debrispieces.js')).href);
  for (const p of Object.values(DEBRIS_PIECES)) routes.push({ table: 'debris', key: p.file, entry: { file: p.file, colour: 'debris', name: p.name, generic: true } });
}
// A1: an asteroid or a minor moon with no shape of its own picks one of six small-body files (data/smallbodies.js); each is a route here.
{
  const { SMALL_BODIES } = await import(pathToFileURL(join(ROOT, 'site/js/data/smallbodies.js')).href);
  for (const p of Object.values(SMALL_BODIES)) routes.push({ table: 'smallbody', key: p.file, entry: { file: p.file, colour: 'asteroid', name: p.name, generic: true } });
}
// layers-4: a landing-sites row that says what its file is of carries its own route (data/smalllists.js meta.route, worn by realModelFor); each is a route here.
{
  const { landingRecords } = await import(pathToFileURL(join(ROOT, 'site/js/data/smalllists.js')).href);
  for (const r of landingRecords(JSON.parse(readFileSync(join(ROOT, 'site/data/lists/landing-sites.json'), 'utf8')))) {
    if (r.meta && r.meta.route) routes.push({ table: 'landing', key: r.id, entry: realModelFor(r) });
  }
}
check(routes.length > 150, `scene/realmodels.js routes were read (${routes.length})`);
const routedFiles = new Set(routes.map((r) => r.entry && r.entry.file).filter(Boolean));

// 1 and 2
let triangles = 0;
for (const row of rows) {
  const path = join(ROOT, 'site/models', row.file);
  if (!existsSync(path)) { problems.push(`${row.id}: registry/models.yaml names site/models/${row.file} and it is not on disc`); continue; }
  const glb = readGlb(path);
  if (glb.why) problems.push(`${row.id}: site/models/${row.file}: ${glb.why}`);
  else triangles += glb.triangles;
  if (waiting(row)) check(!routedFiles.has(row.file), `${row.id}: its row says "NOTHING YET" and a route wears it: say what it is used for`);
  else check(routedFiles.has(row.file), `${row.id}: site/models/${row.file} has a row and no route in scene/realmodels.js: no craft wears it (a model that waits for its record says used_for: "NOTHING YET, ..." and why)`);
}
// 3
const rowFiles = new Set(rows.map((r) => r.file));
for (const file of routedFiles) {
  check(rowFiles.has(file), `scene/realmodels.js routes to ${file}, which has no real_models row (no licence, no budget)`);
  check(existsSync(join(ROOT, 'site/models', file)), `scene/realmodels.js routes to ${file}, which is not in site/models: the placeholder would be drawn under a real name`);
}
for (const f of readdirSync(join(ROOT, 'site/models')).filter((x) => x.endsWith('.glb'))) check(rowFiles.has(f), `site/models/${f} is on disc with no real_models row`);

// 4. A record made from each route's own key gets that route's model.
const recordFor = ({ table, key, entry }) => {
  if (table === 'norad') return { id: `sat-${key}`, name: `OBJECT ${key}`, klass: 'satellite', meta: { noradId: Number(key) } };
  if (table === 'horizons') return { id: `deep-${key}`, name: `craft ${key}`, klass: 'probe', meta: { horizonsId: key } };
  if (table === 'bySite') return { id: key, name: key, klass: 'site', meta: {} };
  if (table === 'named') return { id: `named-${key}`, name: key.toUpperCase(), klass: (entry.klass && entry.klass[0]) || 'satellite', meta: {} };
  return null;
};
let own = 0; let generic = 0;
for (const route of routes) {
  const { table, key, entry } = route;
  if (!entry) { problems.push(`${table}[${key}] is empty`); continue; }
  if (entry.generic) { generic += 1; continue; } // a class's shape, said as one ("a spent rocket stage")
  const record = recordFor(route);
  if (!record) continue;
  own += 1;
  let got = null;
  try { got = realModelFor(record); } catch (e) { problems.push(`${table}[${key}]: realModelFor threw: ${e.message}`); continue; }
  if (!got) { problems.push(`${table}[${key}] (${entry.name}): a record with that ${table === 'named' ? 'name' : 'id'} gets NO model: it would be a dot or the placeholder`); continue; }
  check(!got.generic, `${table}[${key}] (${entry.name}): gets a generic shape ("${got.name}") instead of its own`);
  const want = entry.file || entry.build;
  const have = got.file || got.build;
  // Two keys may share a name ("oco 2" and "oco-2"): the model is what must agree, not the object.
  check(!!have && (have === want || typeof entry.resolve === 'function'), `${table}[${key}] (${entry.name}): wears ${have}, and its route says ${want}`);
  if (got.file) check(existsSync(join(ROOT, 'site/models', got.file)), `${table}[${key}] (${entry.name}): its model ${got.file} is not on disc`);
}
check(own >= 60, `the routes of their own were exercised (${own})`);
// The comet that a telescope found is not the telescope (the miss that made the class gate).
const tessComet = realModelFor({ id: 'comet-C/2019M4', name: 'C/2019 M4 (TESS)', klass: 'comet', meta: {} });
check(!tessComet || !tessComet.file || !/tess/i.test(tessComet.file), 'C/2019 M4 (TESS), a comet, does not wear the TESS spacecraft');

// A MODEL GENERATED FROM PHOTOGRAPHS SAYS SO ON THE CARD, IN THE ROW'S OWN WORDS (2026-10-12, public #938).
// registry/models.yaml `kind: derived-from-images` carries `honesty:`; scene/realmodels.js marks the
// route `made: 'images'`; ui/cards.js adds COPY.drawing.objectMade.images. Three files, one sentence.
{
  const { COPY } = await import(pathToFileURL(join(ROOT, 'site/js/copy/en.js')).href);
  const { drawingLine } = await import(pathToFileURL(join(ROOT, 'site/js/ui/cards.js')).href).catch((e) => ({ drawingLine: null, why: e }));
  // 2026-10-13: three sentences, not one. `images` and `render` are the two a derived-from-images
  // row may print (a photograph is not an artist's render), `dimensions` is the one a
  // built-from-dimensions row prints; the route's `made` picks the sentence and the row must agree.
  const made = [...section.matchAll(/^ {2}- \{id: ([\w-]+), file: site\/models\/([\w.-]+\.glb),.*kind: (derived-from-images|built-from-dimensions),.*honesty: "([^"]*)"/gm)].map((m) => ({ id: m[1], file: m[2], kind: m[3], honesty: m[4] }));
  const sentences = (COPY.drawing && COPY.drawing.objectMade) || {};
  const copy = sentences.images || null;
  check(made.some((row) => row.id === 'cygnus'), 'the Cygnus row is no longer read as a made model: the pattern above has stopped matching models.yaml');
  for (const row of made) {
    // A Moments-only model (used_for: "NOTHING YET, ...") is loaded by id by site/js/moments/,
    // not by a scene/realmodels.js route — the waiting check above already holds that contract.
    const reg = rows.find((r) => r.id === row.id);
    if (reg && waiting(reg)) continue;
    const worn = routes.filter((r) => r.entry && r.entry.file === row.file);
    check(worn.length > 0, `${row.id}: no route wears ${row.file}`);
    for (const r of worn) {
      const how = r.entry.made;
      check(typeof how === 'string' && sentences[how] === row.honesty, `${row.id}: ${r.table}[${r.key}] says made: ${JSON.stringify(how)}, whose card sentence is ${JSON.stringify(sentences[how])}, and the row's honesty line is ${JSON.stringify(row.honesty)}`);
      check((how === 'dimensions' || how === 'renders') === (row.kind === 'built-from-dimensions'), `${row.id}: made: '${how}' on a row of kind ${row.kind}`); // b200-m4-buses: `renders`, a bus built from sizes and the maker's renders
    }
  }
  // models-milcom-7: `form` is an illustrative row's word (data/familyroutes.js); test_family_routes.mjs holds it to a kind: illustrative row
  // models/cn-gov: `form`, an illustrative form of a craft nothing shows, is worn only from a row of kind illustrative (origin built), and says the card's own sentence
  const formRow = (file) => new RegExp(`^ {2}- \\{id: [\\w-]+, file: site/models/${file.replace(/\./g, '\\.')},[^\\n]*kind: illustrative, origin: built`, 'm').test(section);
  for (const r of routes) if (r.entry && r.entry.made === 'form') check(formRow(r.entry.file) && r.entry.generic === true && typeof ((COPY.drawing || {}).objectMade || {}).form === 'string', `${r.table}[${r.key}] says made: 'form': ${r.entry.file} must be a row of kind illustrative, origin built, and the route generic`);
  for (const r of routes) if (r.entry && r.entry.made && r.entry.made !== 'form') check(made.some((row) => row.file === r.entry.file), `${r.table}[${r.key}] says made: '${r.entry.made}' and ${r.entry.file} has no row of a made kind`);
  // The Cygnus route itself: the ship gets the file, and the Swan's other namesakes do not.
  const ship = realModelFor({ id: 'sat-68689', name: 'CYGNUS NG-24', klass: 'satellite', layer: 'stations', meta: { noradId: 68689 } });
  check(ship && ship.file === 'cygnus.glb' && ship.build === 'cygnus' && ship.generic === true && ship.made === 'images', `CYGNUS NG-24 wears cygnus.glb over the procedural shape, as the kind of thing: ${JSON.stringify(ship)}`);
  for (const other of [{ id: 'exotic-cygnus-x-1', name: 'Cygnus X-1', klass: 'exotic' }, { id: 'dso-cygnus-loop', name: 'Cygnus Loop', klass: 'dso' }, { id: 'x', name: 'CYGNUS NG-24 DEB', klass: 'debris' }, { id: 'y', name: 'CYGNUSAT 1', klass: 'satellite' }]) {
    const got = realModelFor({ ...other, meta: {} });
    check(!got || got.file !== 'cygnus.glb', `${other.name} (${other.klass}) does not wear the cargo ship`);
  }
  // THE FIRST BATCH (2026-10-13, public #946, #964, #968, #994): each file is worn by ONE catalogue
  // number, and the craft a careless route would give it to do not get it.
  const sat = (norad, name, klass = 'satellite') => realModelFor({ id: `sat-${norad}`, name, klass, layer: 'active', meta: { noradId: norad } });
  // THE SECOND BATCH (2026-10-13, public #947, #969; NOAA 21 rebuilt from dimensions): Hitomi, Ajisai
  // and the two LAGEOS by number, as themselves.
  for (const [norad, name, file, how] of [[57800, 'XRISM', 'xrism.glb', 'dimensions'], [54234, 'NOAA 21 (JPSS-2)', 'noaa21.glb', 'dimensions'], [10967, 'SEASAT 1', 'seasat.glb', 'render'], [38358, 'NUSTAR', 'nustar.glb', 'dimensions'],
    [41337, 'ASTRO-H (HITOMI)', 'hitomi.glb', 'dimensions'], [16908, 'AJISAI (EGS)', 'ajisai.glb', 'dimensions'], [8820, 'LAGEOS 1', 'lageos.glb', 'dimensions'], [22195, 'LAGEOS 2', 'lageos.glb', 'dimensions'],
    // THE THIRD BATCH (2026-10-13): the other laser-ranging balls, each from its own ILRS page.
    [7646, 'STARLETTE', 'starlette.glb', 'dimensions'], [22824, 'STELLA', 'starlette.glb', 'dimensions'], [38077, 'LARES', 'lares.glb', 'dimensions'], [53105, 'LARES-2', 'lares2.glb', 'dimensions'],
    [19751, 'COSMOS 1989 (ETALON 1)', 'etalon.glb', 'dimensions'], [20026, 'COSMOS 2024 (ETALON 2)', 'etalon.glb', 'dimensions'], [25398, 'WESTPAC', 'westpac.glb', 'dimensions'],
    // THE FOURTH BATCH (2026-10-13, public #953, #954, #965): three NASA craft built from dimensions.
    [65053, 'NISAR', 'nisar.glb', 'dimensions'], [49954, 'IXPE', 'ixpe.glb', 'dimensions'], [58928, 'PACE', 'pace.glb', 'dimensions']]) {
    const got = sat(norad, name);
    check(got && got.file === file && got.made === how && !got.generic, `${name} (${norad}) wears ${file}, made: '${how}', as itself: ${JSON.stringify(got)}`);
  }
  for (const [norad, name, file, klass] of [
    [43013, 'NOAA 20 (JPSS-1)', 'noaa21.glb'],   // a different bus: NASA's Suomi model
    [33591, 'NOAA 19', 'noaa21.glb'],            // the POES bus
    [41337, 'ASTRO-H (HITOMI)', 'xrism.glb'],    // the same bus with an optical bench this file lacks
    [44322, 'RCM-1', 'seasat.glb'],              // the other radar satellites keep the generic build
    [99001, 'SEASAT 1 DEB', 'seasat.glb', 'debris'],
    [99002, 'NUSTAR DEB', 'nustar.glb', 'debris'],
    [99003, 'XRISM R/B', 'xrism.glb', 'rocket'],
    [57800, 'XRISM', 'hitomi.glb'],              // XRISM has no extensible bench: it keeps its own file
    [7646, 'STARLETTE', 'lageos.glb'],           // every ball wears its OWN surface (batch three), never another's:
    [38077, 'LARES', 'lageos.glb'],
    [38077, 'LARES', 'lares2.glb'],              // LARES and LARES-2 are two balls of two sizes and two arrays
    [53105, 'LARES-2', 'lares.glb'],
    [52307, 'STARLINK-3755', 'lares2.glb'],      // the id LARES-2 is often given is a Starlink
    [19751, 'COSMOS 1989 (ETALON 1)', 'ajisai.glb'],
    [27944, 'LARETS', 'westpac.glb'],            // no page read gives Larets's arrangement: it has no file
    [27944, 'LARETS', 'starlette.glb'],
    [60533, 'LEMUR-2-STELLA', 'starlette.glb'],  // a CubeSat with Stella in its name is not the ball
    [99004, 'ASTRO-H DEB', 'hitomi.glb', 'debris'],  // Hitomi's fragments stay fragments
    [38358, 'NUSTAR', 'ixpe.glb'],               // two X-ray telescopes on a mast, two files (batch four)
    [49954, 'IXPE', 'nustar.glb'],
    [99007, 'PACE', 'pace.glb'],                 // a name is not the route: only catalogue number 58928 is NASA's PACE
    [99008, 'SWOT', 'swot.glb'],
    [39634, 'SENTINEL-1A', 'nisar.glb'],         // a radar satellite with a flat blade is not the mesh reflector
    [46984, 'SENTINEL-6A', 'swot.glb'],          // the other altimeter keeps NASA's model of itself
    [99005, 'SOYUZ-MS 29 DEB', 'soyuz-ms.glb', 'debris'],
    [99006, 'SL-4 R/B', 'soyuz-ms.glb', 'rocket'],   // the Soyuz ROCKET's stage is not the ship
  ]) {
    const got = sat(norad, name, klass || 'satellite');
    check(!got || got.file !== file, `${name} (${norad}) does not wear ${file}`);
  }
  // THE FIFTH BATCH (2026-10-13, public #983, #998, #1000): three commercial craft BY NAME, each a
  // file over the build it replaces, as the kind of thing. The launch-year gate is the same gate.
  for (const [name, year, file, build] of [['STARLINK-1007', 2019, 'starlink-v1.glb', 'starlink-v1'], ['STARLINK-4321', 2022, 'starlink-v1.glb', 'starlink-v1'],
    ['UMBRA-07', undefined, 'umbra.glb', 'radar-mesh'], ['ICEYE-X2', undefined, 'iceye.glb', 'radar'], ['ICEYE-X31', undefined, 'iceye.glb', 'radar']]) {
    const got = realModelFor({ id: `b5-${name}`, name, klass: 'satellite', layer: 'active', meta: { noradId: 99100, launchYear: year } });
    check(got && got.file === file && got.build === build && got.generic === true && got.made === 'dimensions' && got.axes === 'app', `${name} (launched ${year}) wears ${file} over the build ${build}, as the kind of thing: ${JSON.stringify(got)}`);
  }
  // The V2 Mini wears its own file since 2026-12-02 (forge internal #129, public #999), over the same build and behind the same
  // launch-year gate: from 2023, and when the year is unknown. The direct-to-cell craft wear it too.
  for (const [name, year] of [['STARLINK-5001', 2023], ['STARLINK-33001', 2026], ['STARLINK-11290 [DTC]', 2024], ['STARLINK-9999', undefined]]) {
    const got = realModelFor({ id: `b5v2-${name}`, name, klass: 'satellite', layer: 'active', meta: { noradId: 99102, launchYear: year } });
    check(got && got.build === 'starlink-v2' && got.file === 'starlink-v2mini.glb' && got.made === 'dimensions' && got.axes === 'app' && got.generic === true, `${name} (launched ${year}) wears starlink-v2mini.glb over the procedural V2 Mini: ${JSON.stringify(got)}`);
  }
  for (const [name, klass] of [['STARLINK-30058 DEB', 'debris'], ['ONEWEB-0612', 'satellite'], ['KUIPER-00012', 'satellite']]) {
    const got = realModelFor({ id: `b5v2n-${name}`, name, klass, layer: 'active', meta: { noradId: 99103, launchYear: 2025 } });
    check(!got || got.file !== 'starlink-v2mini.glb', `${name} (klass ${klass}) does not wear starlink-v2mini.glb`);
  }
  for (const [name, klass, file] of [['STARLINK-1007 DEB', 'debris', 'starlink-v1.glb'], ['UMBRA-07 DEB', 'debris', 'umbra.glb'], ['ICEYE-X2 DEB', 'debris', 'iceye.glb'],
    ['CAPELLA-11 (ACADIA-1)', 'satellite', 'umbra.glb'],          // Capella's dish is offset-fed on a boom: not Umbra's plan
    ['QPS-SAR-5 (TSUKUYOMI-I)', 'satellite', 'umbra.glb'],
    ['PENUMBRA-1', 'satellite', 'umbra.glb'],                     // a whole word, not letters inside one
    ['STRIX-1', 'satellite', 'iceye.glb'], ['SENTINEL-1A', 'satellite', 'iceye.glb'], ['NICEYE-1', 'satellite', 'iceye.glb'],
    ['ONEWEB-0012', 'satellite', 'starlink-v1.glb'], ['KUIPER-00008', 'satellite', 'starlink-v1.glb']]) {
    const got = realModelFor({ id: `b5n-${name}`, name, klass, layer: 'active', meta: { noradId: 99101, launchYear: 2020 } });
    check(!got || got.file !== file, `${name} (klass ${klass}) does not wear ${file}`);
  }
  // THE SIXTH BATCH (2026-10-13, public #985, #986, #989, #990, #978): the navigation constellations keep every
  // key and gate they had; a file is an answer chosen from the record's own name or launch year.
  const nav = (name, launchYear, klass = 'satellite', noradId = 99300) => realModelFor({ id: `b6-${name}`, name, klass, layer: 'active', meta: { noradId, launchYear } });
  for (const [name, year, file, build, called] of [
    ['NAVSTAR 43 (USA 132)', 1997, 'gps-iir.glb', 'navigation', 'a GPS Block IIR navigation satellite'], ['NAVSTAR 46 (USA 145)', 1999, 'gps-iir.glb', 'navigation', 'a GPS Block IIR navigation satellite'],
    ['NAVSTAR 64 (USA 206)', 2009, 'gps-iir.glb', 'navigation', 'a GPS Block IIR navigation satellite'], ['GPS BIIR-5  (PRN 22)', 2000, 'gps-iir.glb', 'navigation', 'a GPS Block IIR navigation satellite'],
    ['NAVSTAR 65 (USA 213)', 2010, 'gps-iif.glb', 'navigation-gps-iif', 'a GPS Block IIF navigation satellite'], ['NAVSTAR 76 (USA 266)', 2016, 'gps-iif.glb', 'navigation-gps-iif', 'a GPS Block IIF navigation satellite'],
    ['NAVSTAR 77 (USA 289)', 2018, 'gps-iii.glb', 'navigation-gps-iii', 'a GPS III navigation satellite'], ['NAVSTAR 86 (USA 585)', 2026, 'gps-iii.glb', 'navigation-gps-iii', 'a GPS III navigation satellite'],
    ['GSAT0201 (GALILEO 5)', 2014, 'galileo-foc.glb', 'navigation', 'a Galileo navigation satellite'], ['GSAT0234 (GALILEO 34)', 2025, 'galileo-foc.glb', 'navigation', 'a Galileo navigation satellite'],
    ['QZS-2 (MICHIBIKI-2)', 2017, 'michibiki.glb', 'navigation', 'a QZSS navigation satellite'], ['QZS-4 (MICHIBIKI-4)', 2017, 'michibiki.glb', 'navigation', 'a QZSS navigation satellite'],
    // RELEASE 1.8.0 (internal #751): QZS-1R and QZS-6 wear qzs-1r.glb, QZS-3 qzs-3.glb, QZS-7 qzs-7.glb, and the three Galileo IOV craft galileo-iov.glb.
    ['QZS-1R (MICHIBIKI-1R)', 2021, 'qzs-1r.glb', 'navigation', 'a QZSS navigation satellite'], ['QZS-6 (MICHIBIKI-6)', 2025, 'qzs-1r.glb', 'navigation', 'a QZSS navigation satellite'],
    ['QZS-3 (MICHIBIKI-3)', 2017, 'qzs-3.glb', 'navigation', 'a QZSS navigation satellite'], ['QZS-7 (MICHIBIKI-7)', 2026, 'qzs-7.glb', 'navigation', 'a QZSS navigation satellite'],
    ['GSAT0101 (GALILEO-PFM)', 2011, 'galileo-iov.glb', 'navigation', 'a Galileo navigation satellite'], ['GSAT0103 (GALILEO-FM3)', 2012, 'galileo-iov.glb', 'navigation', 'a Galileo navigation satellite'],
    ['IRNSS-1A', 2013, 'irnss.glb', 'navigation', 'an IRNSS navigation satellite'], ['IRNSS-1I', 2018, 'irnss.glb', 'navigation', 'an IRNSS navigation satellite']]) {
    const got = nav(name, year);
    check(got && got.file === file && got.build === build && got.name === called && got.generic === true && got.made === 'dimensions' && got.axes === 'app', `${name} (launched ${year}) wears ${file} over the build ${build}, as the kind of thing: ${JSON.stringify(got)}`);
  }
  // What no file was built for keeps the family box and wears NO file: another block, another maker's bus, another antenna.
  for (const [name, year] of [['NAVSTAR 38 (USA 135)', 1997], ['NAVSTAR 30 (USA 100)', 1996], ['NAVSTAR 90 (USA 999)', 2017], ['NAVSTAR 81 (USA 319)', undefined],
    ['GSAT0301 (GALILEO 35)', 2027], ['QZS-5 (MICHIBIKI-5)', 2024],
    ['NVS-01 (IRNSS-1J)', 2023], ['IRNSS-1J', 2023], ['BEIDOU-3 M1', 2017], ['BEIDOU-2 G1', 2010]]) {
    const got = nav(name, year);
    check(got && String(got.build).startsWith('navigation') && !got.file && !got.made && !got.axes && got.generic === true, `${name} (launched ${year}) keeps a procedural navigation shape and wears no file: ${JSON.stringify(got)}`);
  }
  // One constellation's or block's file never reaches another's craft, debris, or a communications satellite that carries a navigation payload.
  const sixth = ['gps-iir.glb', 'gps-iif.glb', 'gps-iii.glb', 'galileo-foc.glb', 'michibiki.glb', 'irnss.glb', 'saocom.glb', 'qzs-1r.glb', 'qzs-3.glb', 'qzs-7.glb', 'galileo-iov.glb'];
  for (const [name, year, klass, id] of [['NAVSTAR 56 (USA 180) DEB', 2004, 'debris'], ['GSAT0210 (GALILEO 13) DEB', 2016, 'debris'], ['IRNSS-1A DEB', 2013, 'debris'], ['QZS-2 DEB', 2017, 'debris'],
    ['GSAT-10', 2012, 'satellite'], ['GSAT-15', 2015, 'satellite'], ['GSAT0210', 2016, 'satellite'], ['COSMOS 2433 [GLONASS-M]', 2007, 'satellite', 32275], ['GLONASS 701K', 2011, 'satellite'],
    ['INMARSAT 4-F2', 2005, 'satellite'], ['SES-5', 2012, 'satellite'], ['QZS-20', 2030, 'satellite'], ['AQZS-2', 2017, 'satellite'],
    ['SAOCOM 1A DEB', 2018, 'debris'], ['SAOCOM 2A', 2030, 'satellite'], ['SENTINEL-1A', 2014, 'satellite', 39634], ['TERRASAR-X', 2007, 'satellite', 31698], ['PAZ', 2018, 'satellite']]) {
    const got = nav(name, year, klass, id);
    check(!got || !sixth.includes(got.file), `${name} (klass ${klass}, launched ${year}) wears none of batch six's files: ${JSON.stringify(got)}`);
  }
  const worn = (name, year, file) => { const g = nav(name, year); return g && g.file === file; };
  check(!worn('NAVSTAR 65 (USA 213)', 2010, 'gps-iir.glb') && !worn('NAVSTAR 64 (USA 206)', 2009, 'gps-iif.glb') && !worn('NAVSTAR 76 (USA 266)', 2016, 'gps-iii.glb') && !worn('NAVSTAR 77 (USA 289)', 2018, 'gps-iif.glb'), 'the edges of the GPS blocks: 2009 is IIR, 2010 and 2016 are IIF, 2018 is III');
  // SAOCOM 1A and 1B by number, as themselves; the radar blade is only what is drawn while the file loads.
  for (const [norad, name] of [[43641, 'SAOCOM 1A'], [46265, 'SAOCOM 1B']]) {
    const got = sat(norad, name);
    check(got && got.file === 'saocom.glb' && got.build === 'radar' && got.name === name && !got.generic && got.made === 'dimensions' && got.axes === 'app', `${name} (${norad}) wears saocom.glb as itself: ${JSON.stringify(got)}`);
  }
  // BATCH SEVEN (public #992, #966, #979, #984): MetOp-B and -C, XMM-Newton, TerraSAR-X and TanDEM-X by number; StriX by name.
  for (const [norad, cat, name, file, build] of [[38771, 'METOP-B', 'MetOp-B', 'metop.glb', undefined], [43689, 'METOP-C', 'MetOp-C', 'metop.glb', undefined],
    [25989, 'XMM-NEWTON', 'XMM-Newton', 'xmm-newton.glb', undefined], [31698, 'TERRASAR-X', 'TerraSAR-X', 'terrasar-x.glb', 'radar'], [36605, 'TANDEM-X', 'TanDEM-X', 'terrasar-x.glb', 'radar']]) {
    const got = sat(norad, cat);
    check(got && got.file === file && got.build === build && got.name === name && !got.generic && got.made === 'dimensions' && got.axes === 'app', `${cat} (${norad}) wears ${file} as itself: ${JSON.stringify(got)}`);
  }
  for (const name of ['STRIX-1', 'STRIX-3', 'STRIX-12']) {
    const got = nav(name, 2024);
    check(got && got.file === 'strix.glb' && got.build === 'radar' && got.generic === true && got.made === 'dimensions' && got.axes === 'app' && got.name === 'a StriX radar satellite', `${name} wears strix.glb over the radar blade, as the kind of thing: ${JSON.stringify(got)}`);
  }
  // None of the four files reaches another craft: a newer MetOp, debris, a rocket body, the same design under another name, a name that only contains the word.
  const seventh = ['metop.glb', 'xmm-newton.glb', 'terrasar-x.glb', 'strix.glb'];
  for (const [name, year, klass, id] of [['METOP-SGA1', 2025, 'satellite', 65140], ['METOP-A', 2006, 'satellite', 29499], ['METOP-B DEB', 2012, 'debris'], ['FREGAT R/B', 2012, 'rocket-body'],
    ['XMM-NEWTON DEB', 1999, 'debris'], ['ARIANE 5 R/B', 1999, 'rocket-body'], ['PAZ', 2018, 'satellite'], ['TERRASAR-X DEB', 2007, 'debris'], ['STRIX-1 DEB', 2022, 'debris'],
    ['ASTRIX-1', 2024, 'satellite'], ['ICEYE-X2', 2018, 'satellite'], ['SENTINEL-1A', 2014, 'satellite', 39634], ['NOAA 21 (JPSS-2)', 2022, 'satellite', 54234], ['XRISM', 2023, 'satellite', 57800]]) {
    const got = nav(name, year, klass, id);
    check(!got || !seventh.includes(got.file), `${name} (klass ${klass}, launched ${year}) wears none of batch seven's files: ${JSON.stringify(got)}`);
  }
  // BATCH EIGHT (public #944, #945, #948, #949, #950): Envisat, ERS-1, Sentinel-1, -2 and -3A/B by number; Sentinel-3C by name.
  for (const [norad, cat, name, file, build, was] of [[27386, 'ENVISAT', 'Envisat', 'envisat.glb', 'radar', 'envisat'], [21574, 'ERS-1', 'ERS-1', 'ers-1.glb', 'radar', 'ers1'],
    [39634, 'SENTINEL-1A', 'Sentinel-1A', 'sentinel-1.glb', 'radar'], [41456, 'SENTINEL-1B', 'Sentinel-1B', 'sentinel-1.glb', 'radar'], [62261, 'SENTINEL-1C', 'Sentinel-1C', 'sentinel-1.glb', 'radar'], [66315, 'SENTINEL-1D', 'Sentinel-1D', 'sentinel-1.glb', 'radar'],
    [40697, 'SENTINEL-2A', 'Sentinel-2A', 'sentinel-2.glb'], [42063, 'SENTINEL-2B', 'Sentinel-2B', 'sentinel-2.glb'], [60989, 'SENTINEL-2C', 'Sentinel-2C', 'sentinel-2.glb'],
    [41335, 'SENTINEL-3A', 'Sentinel-3A', 'sentinel-3.glb'], [43437, 'SENTINEL-3B', 'Sentinel-3B', 'sentinel-3.glb']]) {
    const got = sat(norad, cat);
    check(got && got.file === file && got.build === build && got.name === name && !got.generic && got.made === 'dimensions' && got.axes === 'app' && got.was === was, `${cat} (${norad}) wears ${file} as itself: ${JSON.stringify(got)}`);
  }
  {
    // Sentinel-3C: the live saved data has it under 100690, which data/parsers.js reads as a placeholder, so the NAME carries it.
    const got = nav('SENTINEL-3C', 2026, 'satellite', 100690);
    check(got && got.file === 'sentinel-3.glb' && got.name === 'Sentinel-3C' && !got.generic && !got.build && got.made === 'dimensions' && got.axes === 'app', `SENTINEL-3C wears sentinel-3.glb by name: ${JSON.stringify(got)}`);
    check(!Object.prototype.hasOwnProperty.call(REAL_MODELS.norad, 100690), 'no route is keyed on 100690: Sentinel-3C is routed by name');
    // The two dead craft say so on the card, in a sentence of their own after "drawn as".
    for (const key of ['envisat', 'ers1']) {
      const was = COPY.drawing.objectWas && COPY.drawing.objectWas[key];
      check(typeof was === 'string' && /shown steady/.test(was) && /nobody steers it/.test(was), `COPY.drawing.objectWas.${key} says the drawing is steady and the craft is not steered: ${JSON.stringify(was)}`);
    }
    check(/dead since 2012/.test(COPY.drawing.objectWas.envisat), 'Envisat is "dead since 2012" in the drawing line, the words data/layers.js already uses for it');
  }
  // None of the five files reaches another craft: the other Sentinels, debris, a rocket body, a name that only contains the word.
  const eighth = ['envisat.glb', 'ers-1.glb', 'sentinel-1.glb', 'sentinel-2.glb', 'sentinel-3.glb'];
  for (const [name, year, klass, id] of [['SENTINEL-5P', 2017, 'satellite', 42969], ['SENTINEL-6A', 2020, 'satellite', 46984], ['SENTINEL-6B', 2025, 'satellite', 66514], ['SENTINEL-3C DEB', 2026, 'debris'],
    ['SENTINEL-3C R/B', 2026, 'rocket-body'], ['SENTINEL-3CX', 2030, 'satellite'], ['SENTINEL-3D', 2030, 'satellite'], ['SENTINEL-2D', 2030, 'satellite'], ['SENTINEL-1 DEB', 2014, 'debris'], ['ENVISAT DEB', 2002, 'debris'],
    ['ERS-1 DEB', 1991, 'debris'], ['ERS-2', 1995, 'satellite', 23560], ['ERS-17', 1965, 'satellite'], ['ARIANE 40 R/B', 1991, 'rocket-body'], ['METOP-B', 2012, 'satellite', 38771], ['PAZ', 2018, 'satellite'], ['RADARSAT-2', 2007, 'satellite', 32382]]) {
    const got = nav(name, year, klass, id);
    check(!got || !eighth.includes(got.file), `${name} (klass ${klass}, launched ${year}) wears none of batch eight's files: ${JSON.stringify(got)}`);
  }
  // BATCH NINE (public #951, #957, #958, #977): Sentinel-5P, CryoSat-2, SMOS and ALOS-2, each by number. ALOS-2 keeps the radar blade as what is drawn while its file loads.
  for (const [norad, cat, name, file, build] of [[42969, 'SENTINEL-5P', 'Sentinel-5P', 'sentinel-5p.glb'], [36508, 'CRYOSAT 2', 'CryoSat-2', 'cryosat-2.glb'],
    [36036, 'SMOS', 'SMOS', 'smos.glb'], [39766, 'ALOS-2', 'ALOS-2', 'alos-2.glb', 'radar']]) {
    const got = sat(norad, cat);
    check(got && got.file === file && got.build === build && got.name === name && !got.generic && got.made === 'dimensions' && got.axes === 'app' && !got.was, `${cat} (${norad}) wears ${file} as itself: ${JSON.stringify(got)}`);
  }
  // None of the four files reaches another craft: ALOS and ALOS-4 (other antennas), the RADARSAT and COSMO-SkyMed radars, debris, names that only contain the word.
  const ninth = ['sentinel-5p.glb', 'cryosat-2.glb', 'smos.glb', 'alos-2.glb'];
  for (const [name, year, klass, id] of [['ALOS (DAICHI)', 2006, 'satellite', 28931], ['ALOS-4 (DAICHI-4)', 2024, 'satellite', 60182], ['ALOS-2 DEB', 2014, 'debris'], ['RADARSAT-2', 2007, 'satellite', 32382],
    ['RCM-1', 2019, 'satellite', 44322], ['COSMO-SKYMED 1', 2007, 'satellite', 31598], ['SENTINEL-6A', 2020, 'satellite', 46984], ['SENTINEL-5P DEB', 2017, 'debris'], ['CRYOSAT 2 DEB', 2010, 'debris'],
    ['SMOS DEB', 2009, 'debris'], ['PROBA-1', 2001, 'satellite'], ['ROCKOT R/B', 2009, 'rocket-body'], ['SENTINEL-3A', 2016, 'satellite', 41335]]) {
    const got = nav(name, year, klass, id);
    check(!got || !ninth.includes(got.file), `${name} (klass ${klass}, launched ${year}) wears none of batch nine's files: ${JSON.stringify(got)}`);
  }
  // BATCH TEN (public #988, #995, #996): GLONASS-M and -K wear a file over the build they had, still `generic` as every navigation
  // file is; Himawari-8 and -9 and Fengyun-3A to 3D wear theirs as themselves. BeiDou-3 was built and did not ship: it keeps its shape.
  for (const [norad, cat, name, file] of [[40267, 'HIMAWARI-8', 'Himawari-8', 'himawari.glb'], [41836, 'HIMAWARI-9', 'Himawari-9', 'himawari.glb'],
    [32958, 'FENGYUN 3A', 'Fengyun-3A', 'fengyun-3.glb'], [37214, 'FENGYUN 3B', 'Fengyun-3B', 'fengyun-3.glb'], [39260, 'FENGYUN 3C', 'Fengyun-3C', 'fengyun-3.glb'], [43010, 'FENGYUN 3D', 'Fengyun-3D', 'fengyun-3.glb']]) {
    const got = sat(norad, cat);
    check(got && got.file === file && !got.build && got.name === name && !got.generic && got.made === 'dimensions' && got.axes === 'app', `${cat} (${norad}) wears ${file} as itself: ${JSON.stringify(got)}`);
  }
  for (const [norad, cat, file, build] of [[32275, 'COSMOS 2433 [GLONASS-M]', 'glonass-m.glb', 'navigation-glonass-m'], [54377, 'COSMOS 2564 [GLONASS-M]', 'glonass-m.glb', 'navigation-glonass-m'],
    [40315, 'COSMOS 2501 [GLONASS-K]', 'glonass-k.glb', 'navigation-glonass-k'], [65590, 'COSMOS 2596 [GLONASS-K1]', 'glonass-k.glb', 'navigation-glonass-k']]) {
    const got = sat(norad, cat);
    check(got && got.file === file && got.build === build && got.generic === true && got.made === 'dimensions' && got.axes === 'app', `${cat} (${norad}) wears ${file} over ${build}: ${JSON.stringify(got)}`);
  }
  // A placeholder number (90 000 and up) reaches the `glonass` name key: the bracket decides; K2 keeps the family box.
  for (const [name, file, build] of [['COSMOS 2620 [GLONASS-K1]', 'glonass-k.glb', 'navigation-glonass-k'], ['COSMOS 2699 [GLONASS-M]', 'glonass-m.glb', 'navigation-glonass-m'], ['COSMOS 2650 [GLONASS-K2]', undefined, 'navigation']]) {
    const got = nav(name, 2026, 'satellite', 100744);
    check(got && got.file === file && got.build === build && got.generic === true, `${name} (a placeholder number) is drawn as ${build}${file ? ` wearing ${file}` : ' with no file'}: ${JSON.stringify(got)}`);
  }
  // None of the four files reaches another craft: BeiDou-3 (CAST's and SECM's), BeiDou's other orbits, GLONASS-K2, the second Fengyun-3 batch,
  // Fengyun-4 and -2, the other geostationary weather craft, debris.
  const tenth = ['glonass-m.glb', 'glonass-k.glb', 'fengyun-3.glb', 'himawari.glb'];
  for (const [name, year, klass, id] of [['BEIDOU-3 M1', 2017, 'satellite', 43001], ['BEIDOU-3 M7', 2018, 'satellite', 43107], ['BEIDOU-3 M28', 2024, 'satellite', 61187], ['BEIDOU-3 G2', 2020, 'satellite', 45344], ['BEIDOU-3 IGSO-1', 2019, 'satellite', 44204],
    ['COSMOS 2569 [GLONASS-K2]', 2023, 'satellite', 57517], ['COSMOS 2219', 1992, 'satellite', 22219], ['FENGYUN 3E', 2021, 'satellite', 49008], ['FENGYUN 3G', 2023, 'satellite', 56232],
    ['FENGYUN 4A', 2016, 'satellite', 41882], ['FENGYUN 2H', 2018, 'satellite', 43491], ['FENGYUN 1C DEB', 1999, 'debris', 29716], ['HIMAWARI-7', 2006, 'satellite', 28937], ['ELEKTRO-L 3', 2019, 'satellite', 44903],
    ['BEIDOU-3 M1 DEB', 2017, 'debris']]) {
    const got = nav(name, year, klass, id);
    check(!got || !tenth.includes(got.file), `${name} (klass ${klass}, launched ${year}) wears none of batch ten's files: ${JSON.stringify(got)}`);
  }
  // 0078 r14-m2: begin
  // RELEASE 1.4.0, STAGE r14-m2 (public #1121, #1122, #1123, #1154, #1155, #1156): six communications craft wear a file of their own over the
  // stand-in they had (the geostationary bus, or a generic satellite), each by NUMBER, as itself (not `generic`), built from dimensions.
  for (const [norad, cat, name, file] of [[27825, 'THURAYA-2', 'Thuraya-2', 'thuraya.glb'], [32404, 'THURAYA-3', 'Thuraya-3', 'thuraya.glb'],
    [28628, 'INMARSAT 4-F1', 'Inmarsat-4 F1', 'inmarsat-4.glb'], [33278, 'INMARSAT 4-F3', 'Inmarsat-4 F3', 'inmarsat-4.glb'],
    [56370, 'VIASAT-3 F1', 'ViaSat-3 F1', 'viasat-3.glb'], [68893, 'VIASAT-3 F3', 'ViaSat-3 F3', 'viasat-3.glb'],
    [39188, 'O3B FM5', 'O3b FM5', 'o3b.glb'], [44115, 'O3B FM18', 'O3b FM18', 'o3b.glb'],
    [37188, 'GLOBALSTAR M079', 'Globalstar M079', 'globalstar-2.glb'], [52888, 'GLOBALSTAR M087', 'Globalstar M087', 'globalstar-2.glb'],
    [54755, 'O3B MPOWER F1', 'O3b mPOWER F1', 'o3b-mpower.glb'], [100688, 'O3B MPOWER F13', 'O3b mPOWER F13', 'o3b-mpower.glb']]) {
    const got = sat(norad, cat);
    check(got && got.file === file && !got.build && got.name === name && !got.generic && got.made === 'dimensions' && got.axes === 'app', `${cat} (${norad}) wears ${file} as itself: ${JSON.stringify(got)}`);
  }
  // The route table lists every craft of the issues' tables (65 numbers), and none of them is routed twice.
  {
    const r14m2 = ['thuraya.glb', 'inmarsat-4.glb', 'viasat-3.glb', 'o3b.glb', 'globalstar-2.glb', 'o3b-mpower.glb'];
    const counts = Object.fromEntries(r14m2.map((f) => [f, Object.values(REAL_MODELS.norad).filter((e) => e.file === f).length]));
    check(JSON.stringify(counts) === JSON.stringify({ 'thuraya.glb': 2, 'inmarsat-4.glb': 3, 'viasat-3.glb': 3, 'o3b.glb': 20, 'globalstar-2.glb': 25, 'o3b-mpower.glb': 13 }), `the six files reach 2, 3, 3, 20, 25 and 12 craft: ${JSON.stringify(counts)}`);
    // Not the shape of anything else: Thuraya-4 (Airbus), Inmarsat-4A F4 and -5, ViaSat-2, the first-generation Globalstar and the OG1 ORBCOMM craft, other geostationary craft.
    for (const [name, year, klass, id] of [['THURAYA 4-NGS', 2025, 'satellite', 99301], ['INMARSAT 4A-F4', 2013, 'satellite', 99302], ['INMARSAT 5-F1', 2013, 'satellite', 99303], ['VIASAT-2', 2017, 'satellite', 99304],
      ['GLOBALSTAR M004', 1999, 'satellite', 99305], ['GLOBALSTAR M099', 2026, 'satellite', 99306], ['ORBCOMM FM101', 1999, 'satellite', 99307], ['O3B MPOWER F99', 2030, 'satellite', 99308],
      ['THURAYA-2 DEB', 2003, 'debris', 99309], ['INMARSAT 4-F1 DEB', 2005, 'debris', 99310]]) {
      const got = nav(name, year, klass, id);
      check(!got || !r14m2.includes(got.file), `${name} (klass ${klass}) wears none of the r14-m2 files: ${JSON.stringify(got)}`);
    }
  }
  // 0078 r14-m2: end
  // 0078 r14-m7: begin
  // STAGE r14-m7 (public #1102 to #1109, #1093): each craft wears its file as itself, by number; no neighbour wears any of them.
  for (const [norad, cat, name, file] of [
    [38337, 'GCOM-W1 (SHIZUKU)', 'GCOM-W1 Shizuku', 'gcom-w.glb'],
    [43065, 'GCOM-C (SHIKISAI)', 'GCOM-C Shikisai', 'gcom-c.glb'],
    [41173, 'DAMPE', 'DAMPE Wukong', 'dampe.glb'],
    [43194, 'ZHANGHENG 1-01 (CSES-1)', 'Zhangheng 1-01 (CSES-1)', 'cses.glb'],
    [64393, 'ZHANGHENG 1-02 (CSES-2)', 'Zhangheng 1-02 (CSES-2)', 'cses.glb'],
    [27858, 'SCISAT 1', 'SCISAT-1', 'scisat-1.glb'],
    [62256, 'PROBA-3 CSC', 'PROBA-3 coronagraph spacecraft', 'proba-3-csc.glb'],
    [62258, 'PROBA-3 OSC', 'PROBA-3 occulter spacecraft', 'proba-3-osc.glb'],
    [39159, 'PROBA-V', 'PROBA-V', 'proba-v.glb'],
    [44343, 'FORMOSAT 7-3', 'FORMOSAT-7 / COSMIC-2 (7-3)', 'formosat-7.glb'],
    [44349, 'FORMOSAT 7-1', 'FORMOSAT-7 / COSMIC-2 (7-1)', 'formosat-7.glb'],
    [44350, 'FORMOSAT 7-4', 'FORMOSAT-7 / COSMIC-2 (7-4)', 'formosat-7.glb'],
    [44351, 'FORMOSAT 7-2', 'FORMOSAT-7 / COSMIC-2 (7-2)', 'formosat-7.glb'],
    [44353, 'FORMOSAT 7-6', 'FORMOSAT-7 / COSMIC-2 (7-6)', 'formosat-7.glb'],
    [44358, 'FORMOSAT 7-5', 'FORMOSAT-7 / COSMIC-2 (7-5)', 'formosat-7.glb'],
    [3597, 'OAO 2', 'OAO-2', 'oao-2.glb'],
    [6153, 'OAO 3 (COPERNICUS)', 'OAO-3 Copernicus', 'oao-3.glb'],
  ]) {
    const got = sat(norad, cat);
    check(got && got.file === file && !got.build && got.name === name && !got.generic && got.made === 'dimensions' && got.axes === 'app', `${cat} (${norad}) wears ${file} as itself: ${JSON.stringify(got)}`);
  }
  const r14m7 = ['gcom-w.glb', 'gcom-c.glb', 'dampe.glb', 'cses.glb', 'scisat-1.glb', 'proba-3-csc.glb', 'proba-3-osc.glb', 'proba-v.glb', 'formosat-7.glb', 'oao-2.glb', 'oao-3.glb'];
  for (const [name, norad] of [['GCOM-W2', 99001], ['GCOM-C2', 99002], ['PROBA-1', 26958], ['PROBA-2', 36599], ['SCISAT 2', 99003], ['FORMOSAT 5', 42920], ['FORMOSAT 7R', 99004], ['OAO 1', 2118], ['ZHANGHENG 2', 99005], ['DAMPE DEB', 99006]]) {
    const got = sat(norad, name);
    check(!got || !r14m7.includes(got.file), `${name} (${norad}) wears none of stage r14-m7's files: ${JSON.stringify(got)}`);
  }
  // 0078 r14-m7: end
  // RELEASE 1.7.8 (public #973): Pleiades 1A and 1B wear pleiades.glb as themselves, by number (CelesTrak names 'PLEIADES 1A' and 'PLEIADES 1B', from the issue's table).
  for (const [norad, cat, name] of [[38012, 'PLEIADES 1A', 'Pleiades 1A'], [39019, 'PLEIADES 1B', 'Pleiades 1B']]) {
    const got = sat(norad, cat);
    check(got && got.file === 'pleiades.glb' && got.colour === 'satellite' && got.name === name && !got.generic && got.made === 'dimensions' && got.axes === 'app', `${cat} (${norad}) wears pleiades.glb as itself: ${JSON.stringify(got)}`);
  }
  // It does not reach: Pleiades Neo 3 and 4 (a different bus), another optical imager, the Soyuz rocket body or debris that carries the name, or a name that only contains the letters.
  for (const [norad, name, klass] of [[48268, 'PLEIADES NEO 3'], [49070, 'PLEIADES NEO 4'], [99998, 'PLEIADES 1A DEB', 'debris'], [99997, 'FREGAT DEB', 'debris'], [90038, 'PLEIADES-HR TEST SATELLITE']]) {
    const got = sat(norad, name, klass || 'satellite');
    check(!got || got.file !== 'pleiades.glb', `${name} (${norad}) does not wear pleiades.glb: ${JSON.stringify(got)}`);
  }
  // RELEASE 1.7.8 (public #974): SPOT 6 and SPOT 7 wear spot67.glb as themselves, by number (CelesTrak names 'SPOT 6' and 'SPOT 7').
  for (const [norad, cat] of [[38755, 'SPOT 6'], [40053, 'SPOT 7']]) {
    const got = sat(norad, cat);
    check(got && got.file === 'spot67.glb' && got.colour === 'satellite' && !got.generic && got.made === 'dimensions' && got.axes === 'app', `${cat} (${norad}) wears spot67.glb as itself: ${JSON.stringify(got)}`);
  }
  // It does not reach: the other SPOT craft (other buses), the Pleiades pair and Pleiades Neo (a different bus), debris, or a name that only contains the letters.
  // (The NORAD numbers below that are not routes in realmodels.js are the lead's to confirm against the live catalogue; I did not look them up.)
  for (const [norad, name, klass] of [[25260, 'SPOT 4'], [27421, 'SPOT 5'], [38012, 'PLEIADES 1A'], [39019, 'PLEIADES 1B'], [48268, 'PLEIADES NEO 3'], [49070, 'PLEIADES NEO 4'],
    [99999, 'SPOT 6 DEB', 'debris'], [90038, 'SPOTIFY TEST SATELLITE']]) {
    const got = sat(norad, name, klass || 'satellite');
    check(!got || got.file !== 'spot67.glb', `${name} (${norad}) does not wear spot67.glb: ${JSON.stringify(got)}`);
  }
  // RELEASE 1.7.8 (public #975): the twelve SkySat C-series craft wear skysat.glb as themselves, by number (CelesTrak names SKYSAT-C1 to -C12, from the issue's table; the lead to confirm each against the live catalogue).
  for (const [norad, cat] of [[41601, 'SKYSAT-C1'], [41773, 'SKYSAT-C2'], [41774, 'SKYSAT-C3'], [41771, 'SKYSAT-C4'], [41772, 'SKYSAT-C5'], [42992, 'SKYSAT-C6'],
    [42991, 'SKYSAT-C7'], [42990, 'SKYSAT-C8'], [42989, 'SKYSAT-C9'], [42988, 'SKYSAT-C10'], [42987, 'SKYSAT-C11'], [43797, 'SKYSAT-C12']]) {
    const got = sat(norad, cat);
    check(got && got.file === 'skysat.glb' && got.colour === 'satellite' && got.name === 'SkySat' && got.catalogue === cat && !got.generic && got.made === 'dimensions' && got.axes === 'app',
      `${cat} (${norad}) wears skysat.glb as itself: ${JSON.stringify(got)}`);
  }
  // It does not reach: the prototypes SkySat-A and -B (shorter, no propulsion, another look), Planet's Pelican and Doves (Flock), a rocket body or debris of the same launches, or a name that only contains
  // the letters. (The numbers of the Dove, the debris and the made-up name are not routes; I did not look them up: the lead to confirm.)
  for (const [norad, name, klass] of [[39418, 'SKYSAT-A'], [40072, 'SKYSAT-B'], [58296, 'PELICAN-1'], [99999, 'FLOCK 4P-1'], [99998, 'PSLV DEB', 'debris'], [99997, 'SKYSAT-C1 DEB', 'debris'],
    [90041, 'SKYSAT-X TEST SATELLITE']]) {
    const got = sat(norad, name, klass || 'satellite');
    check(!got || got.file !== 'skysat.glb', `${name} (${norad}) does not wear skysat.glb: ${JSON.stringify(got)}`);
  }
  // RELEASE 1.7.8 (public #987): the 28 BeiDou-3 medium-orbit craft wear beidou-3-meo.glb by NUMBER. CAST's twelve (M1 to M6, M13, M14, M17, M18, M23, M24) as themselves; SECM's eight
  // (M7 to M12, M15, M16) and the eight not confirmed either way (M19 to M22, M25 to M28) still `generic`, the kind of thing.
  for (const [norad, cat, generic] of [[43001, 'BEIDOU-3 M1', false], [43002, 'BEIDOU-3 M2', false], [43107, 'BEIDOU-3 M7', true], [43108, 'BEIDOU-3 M8', true], [43207, 'BEIDOU-3 M4', false], [43208, 'BEIDOU-3 M3', false], [43245, 'BEIDOU-3 M9', true], [43246, 'BEIDOU-3 M10', true], [43581, 'BEIDOU-3 M5', false], [43582, 'BEIDOU-3 M6', false], [43602, 'BEIDOU-3 M12', true], [43603, 'BEIDOU-3 M11', true], [43622, 'BEIDOU-3 M13', false], [43623, 'BEIDOU-3 M14', false], [43647, 'BEIDOU-3 M16', true], [43648, 'BEIDOU-3 M15', true], [43706, 'BEIDOU-3 M17', false], [43707, 'BEIDOU-3 M18', false], [44542, 'BEIDOU-3 M24', false], [44543, 'BEIDOU-3 M23', false], [44793, 'BEIDOU-3 M22', true], [44794, 'BEIDOU-3 M21', true], [44864, 'BEIDOU-3 M19', true], [44865, 'BEIDOU-3 M20', true], [58654, 'BEIDOU-3 M28', true], [58655, 'BEIDOU-3 M26', true], [61186, 'BEIDOU-3 M25', true], [61187, 'BEIDOU-3 M27', true]]) {
    const got = sat(norad, cat);
    check(got && got.file === 'beidou-3-meo.glb' && got.colour === 'satellite' && got.name === `BeiDou-3 ${cat.split(' ').pop()}` && got.catalogue === cat && !got.build && !!got.generic === generic && got.made === 'dimensions' && got.axes === 'app', `${cat} (${norad}) wears beidou-3-meo.glb: ${JSON.stringify(got)}`);
  }
  // It does not reach: BeiDou's geostationary and inclined craft, BeiDou-2, a placeholder number with a BeiDou-3 M name (the name key keeps its box), a rocket body, or the other navigation craft.
  for (const [norad, name, klass] of [[45344, 'BEIDOU-3 G2'], [44204, 'BEIDOU-3 IGSO-1'], [37763, 'BEIDOU-2 G1'], [99300, 'BEIDOU-3 M1'], [43005, 'CZ-3B R/B', 'debris'],
    [41549, 'NAVSTAR 74 (USA 266)'], [37846, 'GSAT0102 (GALILEO-FM2)'], [32275, 'COSMOS 2433 [GLONASS-M]'], [41875, 'QZS-2 (MICHIBIKI-2)']]) {
    const got = sat(norad, name, klass || 'satellite');
    check(!got || got.file !== 'beidou-3-meo.glb', `${name} (${norad}) does not wear beidou-3-meo.glb: ${JSON.stringify(got)}`);
  }
  // (The numbers 45344, 44204, 37763, 43005, 41549, 37846 and 41875 are from memory of the catalogue, not looked up: the lead confirms them or swaps in numbers it knows.)
  // The two existing checks that name 'BEIDOU-3 M1' (the `nav()` loop 'keeps a procedural navigation shape', and batch ten's 'does not reach') stay true: the first uses the
  // placeholder number 99300 (the name key still answers), the second only asks that no file of batch ten is worn.
  // RELEASE 1.8.0 (internal #751): by NAME, as every navigation file is. The same names reach one file each, and no other craft's name does.
  for (const [name, file] of [['QZS-1R (MICHIBIKI-1R)', 'qzs-1r.glb'], ['QZS-6 (MICHIBIKI-6)', 'qzs-1r.glb'], ['QZS-3 (MICHIBIKI-3)', 'qzs-3.glb'], ['QZS-7 (MICHIBIKI-7)', 'qzs-7.glb'],
    ['QZS-2 (MICHIBIKI-2)', 'michibiki.glb'], ['QZS-4 (MICHIBIKI-4)', 'michibiki.glb'], ['GSAT0101 (GALILEO-PFM)', 'galileo-iov.glb'], ['GSAT0102 (GALILEO-FM2)', 'galileo-iov.glb'],
    ['GSAT0103 (GALILEO-FM3)', 'galileo-iov.glb'], ['GSAT0201 (GALILEO 5)', 'galileo-foc.glb']]) {
    const got = nav(name, 2020);
    check(got && got.file === file && got.generic === true && got.made === 'dimensions' && got.axes === 'app', `${name} wears ${file} as the kind of thing: ${JSON.stringify(got)}`);
  }
  // It does not reach: QZS-5 (no file), a name that only starts like one, debris of one, a Galileo of the second generation, or a GSAT communications satellite.
  for (const [name, klass] of [['QZS-5 (MICHIBIKI-5)', 'satellite'], ['QZS-10', 'satellite'], ['QZS-1R DEB', 'debris'], ['QZS-7 DEB', 'debris'], ['GSAT0101 DEB', 'debris'], ['GSAT0301 (GALILEO 35)', 'satellite'], ['GSAT-10', 'satellite'], ['GSAT0110', 'satellite']]) {
    const got = nav(name, 2020, klass);
    const iov = ['qzs-1r.glb', 'qzs-3.glb', 'qzs-7.glb', 'galileo-iov.glb'];
    check(!got || !iov.includes(got.file), `${name} (${klass}) wears none of release 1.8.0's navigation files: ${JSON.stringify(got)}`);
  }
  // RELEASE 1.8.0 (internal #753): PAZ (CelesTrak `PAZ`, NORAD 43215, 2018-020A) wears terrasar-x.glb by number, as TerraSAR-X and TanDEM-X do (DLR's PAZ mission page: PAZ is based on the TerraSAR-X platform).
  {
    const got = sat(43215, 'PAZ');
    check(got && got.file === 'terrasar-x.glb' && got.colour === 'satellite' && got.name === 'PAZ' && got.catalogue === 'PAZ' && !got.generic && got.made === 'dimensions' && got.axes === 'app', `PAZ (43215) wears terrasar-x.glb as itself: ${JSON.stringify(got)}`);
    // A record with a placeholder number still reaches the name key and keeps the blade; a name that only contains the letters, or its debris, wears no file.
    const byName = sat(90500, 'PAZ');
    check(byName && !byName.file && byName.build === 'radar' && byName.generic === true, `PAZ with a placeholder number keeps the radar blade: ${JSON.stringify(byName)}`);
    for (const [norad, name, klass] of [[99996, 'PAZ DEB', 'debris'], [90501, 'PAZ-1 TEST SATELLITE'], [32382, 'RADARSAT-2']]) {
      const other = sat(norad, name, klass || 'satellite');
      check(!other || other.file !== 'terrasar-x.glb', `${name} (${norad}) does not wear terrasar-x.glb: ${JSON.stringify(other)}`);
    }
  }
  // RELEASE 1.7.5, CRAFT PART A (public #963, #967, #971, #972): four astronomy satellites wear a file of their own as themselves, by NORAD number
  // (read in the live saved catalogue of 2026-11-03): none was a generic shape with a name, and HXMT, which was the generic space telescope, no longer is.
  for (const [norad, cat, name, file] of [[44874, 'CHEOPS', 'CHEOPS', 'cheops.glb'], [42758, 'HXMT (HUIYAN)', 'Insight-HXMT (Huiyan)', 'hxmt.glb'],
    [60089, 'SVOM', 'SVOM', 'svom.glb'], [58753, 'EINSTEIN PROBE', 'Einstein Probe', 'einstein-probe.glb']]) {
    const got = sat(norad, cat);
    check(got && got.file === file && !got.build && got.colour === 'telescope' && got.name === name && !got.generic && got.made === 'dimensions' && got.axes === 'app',
      `${cat} (${norad}) wears ${file} as itself: ${JSON.stringify(got)}`);
  }
  // None of the four files reaches another craft: each other, the other X-ray and gamma-ray telescopes, the Chinese science satellite DAMPE, debris with the name.
  {
    const craftFiles = ['cheops.glb', 'hxmt.glb', 'svom.glb', 'einstein-probe.glb'];
    for (const [norad, cat, klass] of [[25989, 'XMM-NEWTON'], [28485, 'SWIFT'], [38358, 'NUSTAR'], [41173, 'DAMPE'], [57800, 'XRISM'], [41337, 'ASTRO-H (HITOMI)'],
      [99998, 'CHEOPS DEB', 'debris'], [99997, 'HXMT (HUIYAN) DEB', 'debris'], [99996, 'SVOM DEB', 'debris'], [99995, 'EINSTEIN PROBE DEB', 'debris'], [90060, 'SVOM-X TEST SATELLITE']]) {
      const got = sat(norad, cat, klass || 'satellite');
      check(!got || !craftFiles.includes(got.file), `${cat} (${norad}) wears none of release 1.7.5's four telescope files: ${JSON.stringify(got)}`);
    }
  }
  // BATCH RADARWX (release 1.9.0; public #980, #981, #997): the two radar pairs by number, COSMO-SkyMed and RADARSAT, each generation on its own file, and Elektro-L 2 to 5.
  for (const [norad, cat, name, file, build] of [[31598, 'COSMO-SKYMED 1', 'COSMO-SkyMed 1', 'cosmo-skymed.glb', 'radar'], [32376, 'COSMO-SKYMED 2', 'COSMO-SkyMed 2', 'cosmo-skymed.glb', 'radar'],
    [33412, 'COSMO-SKYMED 3', 'COSMO-SkyMed 3', 'cosmo-skymed.glb', 'radar'], [37216, 'COSMO-SKYMED 4', 'COSMO-SkyMed 4', 'cosmo-skymed.glb', 'radar'],
    [44873, 'CSG-1', 'CSG-1', 'csg.glb', 'radar'], [51444, 'CSG-2', 'CSG-2', 'csg.glb', 'radar'], [67304, 'CSG-3', 'CSG-3', 'csg.glb', 'radar'],
    [32382, 'RADARSAT-2', 'RADARSAT-2', 'radarsat-2.glb', 'radar'], [44322, 'RCM-1', 'RCM-1', 'rcm.glb', 'radar'], [44323, 'RCM-3', 'RCM-3', 'rcm.glb', 'radar'], [44324, 'RCM-2', 'RCM-2', 'rcm.glb', 'radar'],
    [41105, 'ELEKTRO-L 2', 'Elektro-L 2', 'elektro-l.glb', undefined], [44903, 'ELEKTRO-L 3', 'Elektro-L 3', 'elektro-l.glb', undefined],
    [55506, 'ELEKTRO-L 4', 'Elektro-L 4', 'elektro-l.glb', undefined], [67756, 'ELEKTRO-L 5', 'Elektro-L 5', 'elektro-l.glb', undefined]]) {
    const got = sat(norad, cat);
    check(got && got.file === file && got.build === build && got.name === name && !got.generic && got.made === 'dimensions' && got.axes === 'app', `${cat} (${norad}) wears ${file} as itself: ${JSON.stringify(got)}`);
  }
  // Each of the five files is its own craft's: the first generation is not the second, RADARSAT-2 is not the constellation, RADARSAT-1 keeps NASA's model, and no debris, rocket body or look-alike name takes one.
  const radarwx = ['cosmo-skymed.glb', 'csg.glb', 'radarsat-2.glb', 'rcm.glb', 'elektro-l.glb'];
  check(sat(31598, 'COSMO-SKYMED 1').file !== sat(44873, 'CSG-1').file, 'COSMO-SkyMed and its second generation do not share a file (public #980: "the second-generation bus separately")');
  check(sat(32382, 'RADARSAT-2').file !== sat(44322, 'RCM-1').file, 'RADARSAT-2 and the RCM bus do not share a file (public #981: "the RCM bus separately")');
  check(sat(23710, 'RADARSAT-1').file === 'radarsat1.glb', 'RADARSAT-1 keeps NASA\'s model');
  for (const [name, year, klass, id] of [['COSMO-SKYMED 1 DEB', 2007, 'debris'], ['CSG-1 DEB', 2019, 'debris'], ['RADARSAT-2 DEB', 2007, 'debris'], ['RCM-1 DEB', 2019, 'debris'], ['DELTA 2 R/B', 2007, 'rocket-body'], ['FALCON 9 R/B', 2019, 'rocket-body'],
    ['ELEKTRO-L 2 DEB', 2015, 'debris'], ['PROTON-M DM-03 R/B', 2019, 'rocket-body'], ['SAOCOM 1A', 2018, 'satellite', 43641], ['TERRASAR-X', 2007, 'satellite', 31698], ['FENGYUN 4A', 2016, 'satellite', 41882], ['ELEKTRO-L 1', 2011, 'satellite', 37372], ['ARKTIKA-M 1', 2021, 'satellite', 47719]]) {
    const got = nav(name, year, klass, id);
    check(!got || !radarwx.includes(got.file), `${name} (klass ${klass}, launched ${year}) wears none of batch radarwx's files: ${JSON.stringify(got)}`);
  }
  // SWOT is JPL's OWN published model (public #952): its file, as itself, and NOT `made`: nobody here made it.
  {
    const swot = sat(54754, 'SWOT');
    check(swot && swot.file === 'swot.glb' && !swot.made && !swot.generic && swot.axes === 'app', `SWOT (54754) wears swot.glb as a published model of itself, turned to the app's axes: ${JSON.stringify(swot)}`);
    for (const n of [65053, 49954, 58928]) check(sat(n, 'X').axes === 'app', `${n} flies in the app's axes`);
  }
  // 0078 r14-m3: begin
  // RELEASE 1.4.0, STAGE M3 (public #1096 to #1100, #1111): every catalogue number of the four military families, AMSAT-OSCAR 7 and
  // SWAS wears its own file as itself (not generic), the built ones `made: 'dimensions'` in the app's axes, SWAS (NASA's own) not made.
  {
    const fam = { 'wgs.glb': [32258, 34713, 36108, 38070, 39168, 39222, 40746, 41879, 42075, 44071], 'aehf.glb': [36868, 38254, 39256, 43651, 44481, 45465],
      'muos.glb': [38093, 39206, 40374, 40887, 41622], 'sbirs-geo.glb': [37481, 39120, 41937, 43162, 48618, 53355], 'ao-7.glb': [7530] };
    for (const [file, list] of Object.entries(fam)) for (const n of list) {
      const got = sat(n, 'X');
      check(got && got.file === file && got.made === 'dimensions' && !got.generic && got.axes === 'app', `${n} wears ${file}, built from dimensions, in the app's axes: ${JSON.stringify(got)}`);
    }
    const swas = sat(25560, 'SWAS');
    check(swas && swas.file === 'swas.glb' && !swas.made && !swas.generic && swas.axes === 'app', `SWAS (25560) wears NASA's own swas.glb as itself: ${JSON.stringify(swas)}`);
  }
  // 0078 r14-m3: end
  // THE ELEVENTH BATCH (2026-10-15, public #1075 to #1079): five agencies' own models, none `made`; the
  // ones turned to the app's axes say so, SORCE (a Sun-pointer) is not turned. And the routing-only extras.
  {
    for (const [norad, name, file, axes] of [[41240, 'JASON-3', 'jason-3.glb', 'app'], [40376, 'SMAP', 'smap.glb', 'app'], [27651, 'SORCE', 'sorce.glb', undefined]]) {
      const got = sat(norad, name);
      check(got && got.file === file && !got.made && !got.generic && got.axes === axes, `${name} (${norad}) wears ${file} as a published model of itself${axes ? ', turned to the app\'s axes' : ', not turned'}: ${JSON.stringify(got)}`);
    }
    const ostm = sat(33105, 'JASON-2 (OSTM)');
    check(ostm && ostm.file === 'jason.glb' && !ostm.generic, `JASON-2 (OSTM) keeps NASA's OSTM model, now as itself: ${JSON.stringify(ostm)}`);
    for (const [norad, name, file] of [[66514, 'SENTINEL-6B', 'sentinel6.glb'], [43477, 'GRACE-FO 2', 'grace.glb']]) {
      const got = sat(norad, name);
      check(got && got.file === file && got.generic === true && !got.axes, `${name} (${norad}) wears ${file} as its twin, and says so: ${JSON.stringify(got)}`);
    }
    const s6a = sat(46984, 'SENTINEL-6A');
    check(s6a && s6a.file === 'sentinel6.glb' && !s6a.generic, `SENTINEL-6A keeps NASA's model of itself: ${JSON.stringify(s6a)}`);
    const clipper = realModelFor({ id: 'deep-europa-clipper', name: 'Europa Clipper', klass: 'probe', meta: { horizonsId: -159 } });
    check(clipper && clipper.file === 'europa-clipper.glb' && !clipper.generic && clipper.axes === 'app', `Europa Clipper (Horizons -159) wears NASA's model, turned to the app's axes: ${JSON.stringify(clipper)}`);
    // THE TWELFTH BATCH (2026-10-15, public #1080 to #1084): five deep-space probes built here from
    // published dimensions, each by its own Horizons id, as itself, to the app's axes; no other craft
    // wears them (the other probes that were generic stay so).
    for (const [hid, id, name, file] of [[-255, 'deep-psyche', 'Psyche', 'psyche.glb'], [-49, 'deep-lucy', 'Lucy', 'lucy.glb'], [-28, 'deep-juice', 'JUICE', 'juice.glb'],
      [-121, 'deep-bepicolombo', 'BepiColombo', 'bepicolombo-mpo.glb'], [-91, 'deep-hera', 'Hera', 'hera.glb']]) {
      const got = realModelFor({ id, name, klass: 'probe', meta: { horizonsId: hid } });
      check(got && got.file === file && got.made === 'dimensions' && got.axes === 'app' && !got.generic && !got.build, `${name} (Horizons ${hid}) wears ${file}, built from dimensions, as itself: ${JSON.stringify(got)}`);
    }
    for (const [hid, id, name] of [[-37, 'deep-hayabusa2', 'Hayabusa2'], [-62, 'deep-hope', 'Hope'], [-41, 'deep-mars-express', 'Mars Express']]) {
      const got = realModelFor({ id, name, klass: 'probe', meta: { horizonsId: hid } });
      check(!got || !['psyche.glb', 'lucy.glb', 'juice.glb', 'bepicolombo.glb', 'bepicolombo-mpo.glb', 'bepicolombo-mio.glb', 'hera.glb'].includes(got.file), `${name} wears none of the twelfth batch's files: ${JSON.stringify(got)}`);
    }
    // BEPICOLOMBO'S TWO ORBITERS (3D collections, 12 Dec 2026): -121 is the MPO alone since the 9-10 December separation, and
    // JAXA's Mio, which JPL carries no record of, wears its own file by name; only a probe does, and the cruise stack is worn by nothing.
    const mio = realModelFor({ id: 'deep-mio', name: 'Mio', klass: 'probe', meta: {} });
    check(mio && mio.file === 'bepicolombo-mio.glb' && mio.made === 'dimensions' && mio.axes === 'app', `a probe named Mio wears bepicolombo-mio.glb: ${JSON.stringify(mio)}`);
    const notMio = realModelFor({ id: 'star-mio', name: 'Mio', klass: 'star', meta: {} });
    check(!notMio || notMio.file !== 'bepicolombo-mio.glb', `only a probe wears Mio's file: ${JSON.stringify(notMio)}`);
    const mioWord = realModelFor({ id: 'deep-x', name: 'Miocene probe', klass: 'probe', meta: {} });
    check(!mioWord || mioWord.file !== 'bepicolombo-mio.glb', `Mio's file needs the whole word: ${JSON.stringify(mioWord)}`);
    // 0077 W1-b: begin
    // 2026-10-20 (release 1.3.0 W1-b, public #1085 to #1088): those three and Gaia wear their own files, built here, each by its Horizons id.
    for (const [hid, id, name, klass, file] of [[-41, 'deep-mars-express', 'Mars Express', 'probe', 'mars-express.glb'], [-139479, 'deep-gaia', 'Gaia', 'telescope', 'gaia.glb'],
      [-37, 'deep-hayabusa2', 'Hayabusa2', 'probe', 'hayabusa2.glb'], [-62, 'deep-hope', 'Hope', 'probe', 'hope.glb']]) {
      const got = realModelFor({ id, name, klass, meta: { horizonsId: hid } });
      check(got && got.file === file && got.made === 'dimensions' && got.axes === 'app' && !got.generic, `${name} (Horizons ${hid}) wears ${file}, built from dimensions, as itself: ${JSON.stringify(got)}`);
    }
    // 0077 W1-b: end
    const gale = realModelFor({ id: 'gale', name: 'Curiosity, Gale crater', klass: 'site', meta: { siteShape: 'rover' } });
    const jezero = realModelFor({ id: 'jezero', name: 'Perseverance, Jezero crater', klass: 'site', meta: { siteShape: 'rover' } });
    check(gale && gale.file === 'curiosity.glb' && gale.name === 'Curiosity' && !gale.generic && !gale.axes, `Gale crater draws Curiosity's own model, standing as published: ${JSON.stringify(gale)}`);
    check(jezero && jezero.file === 'perseverance.glb', `Jezero keeps Perseverance: ${JSON.stringify(jezero)}`);
  }
  if (typeof drawingLine === 'function') {
    const line = drawingLine({ id: 'sat-57800', name: 'XRISM', klass: 'satellite', layer: 'visual', meta: { noradId: 57800 } }, Date.UTC(2026, 9, 13));
    check(typeof line === 'string' && line.startsWith('drawn as XRISM') && line.includes(sentences.dimensions) && !/published model/.test(line), `XRISM's card says it is drawn as XRISM from published dimensions (built in code since 2026-11-17), and not from a published model: ${JSON.stringify(line)}`);
    const nu = drawingLine({ id: 'sat-38358', name: 'NUSTAR', klass: 'satellite', layer: 'notable', meta: { noradId: 38358 } }, Date.UTC(2026, 9, 13));
    const sw = drawingLine({ id: 'sat-54754', name: 'SWOT', klass: 'satellite', layer: 'active', meta: { noradId: 54754 } }, Date.UTC(2026, 9, 13));
    check(typeof sw === 'string' && /published model of SWOT/.test(sw) && !sw.includes(sentences.dimensions), `SWOT's card says it is drawn from a published model, and not that it was built here: ${JSON.stringify(sw)}`);
    const ni = drawingLine({ id: 'sat-65053', name: 'NISAR', klass: 'satellite', layer: 'active', meta: { noradId: 65053 } }, Date.UTC(2026, 9, 13));
    check(typeof ni === 'string' && ni.startsWith('drawn as NISAR') && ni.includes(sentences.dimensions) && !/published model/.test(ni), `NISAR's card says it was built from dimensions: ${JSON.stringify(ni)}`);
    check(typeof nu === 'string' && nu.startsWith('drawn as NuSTAR') && nu.includes(sentences.dimensions) && !/published model/.test(nu), `NuSTAR's card says it was built from dimensions, and not that somebody published it: ${JSON.stringify(nu)}`);
  }
  // The Soyuz: by name, on the stations layer, over its build, as the kind of thing (the Cygnus's pattern).
  const soyuz = realModelFor({ id: 'sat-100057', name: 'SOYUZ-MS 29', klass: 'station', layer: 'stations', meta: { noradId: 100057 } });
  check(soyuz && soyuz.file === 'soyuz-ms.glb' && soyuz.build === 'soyuz' && soyuz.generic === true && soyuz.made === 'dimensions', `SOYUZ-MS 29 wears soyuz-ms.glb over the procedural Soyuz, as the kind of thing: ${JSON.stringify(soyuz)}`);
  // THE THIRD BATCH: the Progress has a file of its own, and the two are never swapped.
  const progress = realModelFor({ id: 'sat-68837', name: 'PROGRESS-MS 34', klass: 'station', layer: 'stations', meta: { noradId: 68837 } });
  check(progress && progress.file === 'progress-ms.glb' && progress.build === 'progress' && progress.generic === true && progress.made === 'dimensions', `PROGRESS-MS 34 wears progress-ms.glb over the procedural Progress, and not the crewed ship: ${JSON.stringify(progress)}`);
  check(soyuz.file !== 'progress-ms.glb', 'a Soyuz is not drawn as a Progress');
  // The other visiting vehicles of the batch, each by name on the stations layer, over its own build,
  // as the kind of thing; and what must NOT wear each.
  const visit = (name, klass = 'satellite', layer = 'stations') => realModelFor({ id: 'sat-9', name, klass, layer, meta: { noradId: 9 } });
  for (const [name, file, build] of [['CREW DRAGON 13', 'dragon-crew.glb', 'dragon'], ['DRAGON CRS-33', 'dragon-cargo.glb', 'dragon-cargo'], ['SHENZHOU-23 (SZ-23)', 'shenzhou.glb', 'shenzhou'], ['TIANZHOU-10', 'tianzhou.glb', 'tianzhou'], ['PROGRESS-MS 35', 'progress-ms.glb', 'progress']]) {
    for (const klass of ['station', 'satellite']) {
      const got = visit(name, klass);
      check(got && got.file === file && got.build === build && got.generic === true && got.made === 'dimensions' && got.axes === 'app', `${name} (klass ${klass}) wears ${file} over the build ${build}, as the kind of thing: ${JSON.stringify(got)}`);
    }
    const deb = visit(name + ' DEB', 'debris', 'active');
    check(!deb || debrisShape(deb), `${name} DEB is debris and wears no ship's file: ${JSON.stringify(deb)}`);
  }
  for (const [name, file, klass] of [['CREW DRAGON 13', 'dragon-cargo.glb'], ['DRAGON CRS-33', 'dragon-crew.glb'], ['SHENZHOU-23 (SZ-23)', 'tianzhou.glb'], ['TIANZHOU-10', 'shenzhou.glb'], ['SHENZHOU-23 (SZ-23)', 'soyuz-ms.glb'],
    ['CSS (TIANHE)', 'tianzhou.glb', 'station'], ['CZ-2F R/B', 'shenzhou.glb', 'rocket'], ['FALCON 9 R/B', 'dragon-crew.glb', 'rocket'], ['DRAGONFLY', 'dragon-crew.glb'], ['SNAPDRAGON', 'dragon-cargo.glb']]) {
    const got = visit(name, klass || 'satellite');
    check(!got || got.file !== file, `${name} does not wear ${file}: ${JSON.stringify(got && got.file)}`);
  }
  // `axes: 'app'` only on files built to the app's axes HERE (scene/heroes.js then keeps the build's
  // attitude): never on a published mesh, whose axes say nothing about which way the craft points.
  // 2026-10-13, batch four: ONE OTHER CASE. A published mesh that was TURNED to the app's axes before its
  // bake, as one piece, may say it too, and only when its registry row's `modified:` says so in these
  // words (SWOT, JPL's own model: the altimeter's dish put on +Z, the wings along X).
  const turnedHere = (file) => yaml.split('\n').some((line) => line.includes(`file: site/models/${file},`) && /turned as one piece so that the file's [-xyz, ]+ are the app's \+X, \+Y, \+Z/.test(line));
  // models-megacon-3: a route that picks its file by `resolve` is checked by its answers (the routes pushed above); an illustrative shape of ours (`kind: illustrative, origin: built`) is made here too, and carries no `made:` (its card says 'the kind of thing')
  const builtIllustrative = (file) => yaml.split('\n').some((line) => line.includes(`file: site/models/${file},`) && /kind: illustrative, origin: built/.test(line));
  for (const r of routes) if (r.entry && r.entry.axes !== undefined && !(r.entry.file === undefined && typeof r.entry.resolve === 'function')) check(r.entry.axes === 'app' && (!!r.entry.made || turnedHere(r.entry.file) || builtIllustrative(r.entry.file)), `${r.table}[${r.key}] says axes: ${JSON.stringify(r.entry.axes)}; only a file made here (made:, or an illustrative shape of ours), or a published one whose row says it was turned to the app's axes, may say axes: 'app'`);
  check(!turnedHere('hubble.glb') && turnedHere('swot.glb'), 'the turned-here rule reads the registry: Hubble was not turned, SWOT was');
  if (typeof drawingLine === 'function') {
    // HITOMI IS DRAWN WHOLE AND IS A WRECK: its card must say so, after how the shape was made.
    const h = drawingLine({ id: 'sat-41337', name: 'ASTRO-H (HITOMI)', klass: 'satellite', layer: 'visual', meta: { noradId: 41337 } }, Date.UTC(2026, 9, 13));
    const was = COPY.drawing.objectWas && COPY.drawing.objectWas.hitomi;
    check(typeof was === 'string' && /broke apart/.test(was) && /main body/.test(was), `COPY.drawing.objectWas.hitomi says the craft broke apart and what is tracked is its main body: ${JSON.stringify(was)}`);
    check(typeof h === 'string' && h.startsWith('drawn as Hitomi') && h.includes(sentences.dimensions) && h.endsWith(was), `Hitomi's card says it is drawn as Hitomi, from published dimensions, and that it is shown whole though it broke apart: ${JSON.stringify(h)}`);
    for (const r of routes) if (r.entry && r.entry.was !== undefined) check(typeof (COPY.drawing.objectWas || {})[r.entry.was] === 'string', `${r.table}[${r.key}] says was: '${r.entry.was}', and COPY.drawing.objectWas has no such sentence`);
    const lg = drawingLine({ id: 'sat-8820', name: 'LAGEOS 1', klass: 'satellite', layer: 'active', meta: { noradId: 8820 } }, Date.UTC(2026, 9, 13));
    check(typeof lg === 'string' && lg.startsWith('drawn as LAGEOS') && lg.includes(sentences.dimensions) && !/kind of thing/.test(lg), `LAGEOS 1's card says it is drawn as LAGEOS, built from dimensions: ${JSON.stringify(lg)}`);
  }
  if (made.length && typeof drawingLine === 'function') {
    const line = drawingLine({ id: 'sat-68689', name: 'CYGNUS NG-24', klass: 'satellite', layer: 'stations', meta: { noradId: 68689 } }, Date.UTC(2026, 9, 12));
    check(typeof line === 'string' && line.includes(copy) && line.includes('the kind of thing'), `the card of a Cygnus says both that it is the kind of thing and how the shape was made: ${JSON.stringify(line)}`);
  } else if (made.length) problems.push('ui/cards.js could not be imported in node, so the card line of a generated model was not read');
}

// 0078 r14-m4: begin
// TEN WEATHER AND EARTH-OBSERVATION DESIGNS (release 1.4.0 stage r14-m4; public #1114 to #1119, #1112, #1113): each number wears its file as
// itself, built from dimensions, to the app's axes, not a class's shape; the neighbours that are not these designs do not.
{
  const sat = (norad, name, klass = 'satellite') => realModelFor({ id: `sat-${norad}`, name, klass, layer: 'active', meta: { noradId: norad } });
  const mine = ['meteosat-msg.glb', 'fengyun-2.glb', 'mtg-i.glb', 'mtg-s.glb', 'insat-3d.glb', 'gk2a.glb', 'gk2b.glb', 'meteor-m2.glb', 'midori-2.glb', 'resurs-dk1.glb'];
  for (const [norad, cat, name, file] of [[28912, 'METEOSAT-9 (MSG-2)', 'Meteosat-9', 'meteosat-msg.glb'], [38552, 'METEOSAT-10 (MSG-3)', 'Meteosat-10', 'meteosat-msg.glb'], [40732, 'METEOSAT-11 (MSG-4)', 'Meteosat-11', 'meteosat-msg.glb'],
    [40367, 'FENGYUN 2G', 'Fengyun-2G', 'fengyun-2.glb'], [43491, 'FENGYUN 2H', 'Fengyun-2H', 'fengyun-2.glb'], [54743, 'METEOSAT-12 (MTG-I1)', 'Meteosat-12 (MTG-I1)', 'mtg-i.glb'], [64723, 'MTG-S1', 'MTG-S1', 'mtg-s.glb'],
    [39216, 'INSAT-3D', 'INSAT-3D', 'insat-3d.glb'], [41752, 'INSAT-3DR', 'INSAT-3DR', 'insat-3d.glb'], [58990, 'INSAT-3DS', 'INSAT-3DS', 'insat-3d.glb'], [43823, 'GEO-KOMPSAT-2A', 'GEO-KOMPSAT-2A', 'gk2a.glb'], [45246, 'GEO-KOMPSAT-2B', 'GEO-KOMPSAT-2B', 'gk2b.glb'],
    [40069, 'METEOR-M 2', 'Meteor-M No.2', 'meteor-m2.glb'], [44387, 'METEOR-M2 2', 'Meteor-M No.2-2', 'meteor-m2.glb'], [57166, 'METEOR-M2 3', 'Meteor-M No.2-3', 'meteor-m2.glb'], [59051, 'METEOR-M2 4', 'Meteor-M No.2-4', 'meteor-m2.glb'],
    [27597, 'MIDORI II (ADEOS-II)', 'Midori II (ADEOS-II)', 'midori-2.glb'], [29228, 'RESURS-DK 1', 'Resurs-DK 1', 'resurs-dk1.glb']]) {
    const got = sat(norad, cat);
    check(got && got.file === file && !got.build && got.name === name && !got.generic && got.made === 'dimensions' && got.axes === 'app', `${cat} (${norad}) wears ${file} as itself: ${JSON.stringify(got)}`);
  }
  // MTG-I2 is in the live data under 100530, a number the parser once read as a placeholder: by name too, klass-gated, a whole word.
  const i2 = realModelFor({ id: 'sat-100530', name: 'MTG-I2', klass: 'satellite', layer: 'active', meta: {} });
  check(i2 && i2.file === 'mtg-i.glb' && i2.made === 'dimensions' && !i2.generic, `MTG-I2 wears the imager's file by name: ${JSON.stringify(i2)}`);
  // None of the ten files reaches another craft: the first generation and MSG-1, the earlier Fengyun-2 numbers, other INSAT and GSAT craft, the Korean and Russian neighbours, debris.
  for (const [name, klass, id] of [['METEOSAT-8 (MSG-1)', 'satellite', 27509], ['METEOSAT 7', 'satellite', 24932], ['FENGYUN 2F', 'satellite', 38049], ['FENGYUN 4A', 'satellite', 41882], ['INSAT-4A', 'satellite', 28911],
    ['GSAT-30', 'satellite', 45026], ['GEO-KOMPSAT-1 (COMS 1)', 'satellite', 36744], ['KOMPSAT-5', 'satellite', 39227], ['METEOR 2-21', 'satellite', 12585], ['METEOR-M 1', 'satellite', 35865], ['RESURS-P 1', 'satellite', 39186],
    ['MTG-I2 DEB', 'debris', 100531], ['METEOSAT-9 DEB', 'debris', 28913], ['MIDORI (ADEOS)', 'satellite', 24277], ['ADEOS-II DEB', 'debris', 27598]]) {
    const got = sat(id, name, klass);
    check(!got || !mine.includes(got.file), `${name} (klass ${klass}) wears none of r14-m4's files: ${JSON.stringify(got)}`);
  }
}
// 0078 r14-m4: end
// 0078 r14-m6: begin
// RELEASE 1.4.0, STAGE M6 (public #1137 to #1146): ten national Earth-observation files, each worn by its own catalogue numbers and by no other craft (OCEANSAT-2 was built and held: it wears no file).
{
  const sat6 = (norad, name, klass = 'satellite') => realModelFor({ id: `sat-${norad}`, name, klass, layer: 'active', meta: { noradId: norad } });
  const M6 = [[40336, 'CBERS 4', 'cbers-4.glb'], [44883, 'CBERS 4A', 'cbers-4a.glb'], [47699, 'AMAZONIA 1', 'amazonia-1.glb'], [38338, 'ARIRANG-3 (KOMPSAT-3)', 'kompsat-3.glb'], [40536, 'KOMPSAT-3A', 'kompsat-3.glb'],
    [39227, 'ARIRANG-5 (KOMPSAT-5)', 'kompsat-5.glb'], [32783, 'CARTOSAT-2A', 'cartosat-2.glb'], [36795, 'CARTOSAT-2B', 'cartosat-2.glb'], [41599, 'CARTOSAT-2C', 'cartosat-2.glb'], [41948, 'CARTOSAT-2D', 'cartosat-2.glb'],
    [42767, 'CARTOSAT-2E', 'cartosat-2.glb'], [43111, 'CARTOSAT-2F', 'cartosat-2.glb'], [37387, 'RESOURCESAT-2', 'resourcesat-2.glb'], [41877, 'RESOURCESAT-2A', 'resourcesat-2.glb'], [54361, 'EOS-6 (OCEANSAT-3)', 'eos-06.glb'], [43180, 'KANOPUS-V 3', 'kanopus-v.glb'], [43181, 'KANOPUS-V 4', 'kanopus-v.glb'], [43876, 'KANOPUS-V 5', 'kanopus-v.glb'], [43877, 'KANOPUS-V 6', 'kanopus-v.glb'],
    [59371, 'RESURS-P 4', 'resurs-p.glb'], [62430, 'RESURS-P 5', 'resurs-p.glb']];
  for (const [norad, name, file] of M6) {
    const got = sat6(norad, name);
    check(got && got.file === file && got.made === 'dimensions' && got.axes === 'app' && !got.generic, `${name} (${norad}) wears ${file}, made: 'dimensions', as itself: ${JSON.stringify(got)}`);
  }
  // the craft that share a name or a bus but are not these files
  // KANOPUS-V-IK (other cameras, same bus) may wear the series' file only as the kind of thing (generic; the families' twentieth pass)
  // the families' twentieth pass: renamed generic copies, each as the kind of thing
  for (const [norad, name, file] of [[62668, 'JAY-C', 'defiant-bus.glb'], [44078, 'EMISAT', 'ims2-bus.glb'], [42825, 'KANOPUS-V-IK', 'kanopus-v.glb']]) {
    const got = sat6(norad, name);
    check(got && got.file === file && !!got.generic && /^an? /.test(got.name), `${name} (${norad}) wears ${file} as generic, named as a kind: ${JSON.stringify(got)}`);
  }
  { const ik = sat6(42825, 'KANOPUS-V-IK'); check(!ik || ik.file !== 'kanopus-v.glb' || !!ik.generic, `KANOPUS-V-IK (42825) wears kanopus-v.glb only as generic: ${JSON.stringify(ik)}`); }
  for (const [norad, name, file, klass] of [[29228, 'RESURS-DK 1', 'resurs-p.glb'], [28649, 'IRS-P5 (CARTOSAT-1)', 'cartosat-2.glb'], [44804, 'CARTOSAT-3', 'cartosat-2.glb'],
    [29268, 'ARIRANG-2 (KOMPSAT-2)', 'kompsat-3.glb'], [43823, 'GEO-KOMPSAT-2A', 'kompsat-3.glb'], [99010, 'CBERS 4 DEB', 'cbers-4.glb', 'debris'], [99011, 'RESURS-P 4 R/B', 'resurs-p.glb', 'rocket'],
    [35931, 'OCEANSAT-2', 'resourcesat-2.glb'], [35931, 'OCEANSAT-2', 'eos-06.glb'], [54361, 'EOS-6 (OCEANSAT-3)', 'resourcesat-2.glb'], [37387, 'RESOURCESAT-2', 'eos-06.glb']]) {
    const got = sat6(norad, name, klass || 'satellite');
    check(!got || got.file !== file, `${name} (${norad}) does not wear ${file}`);
  }
}
// 0078 r14-m6: end

// RELEASE 1.8.0 (public #1171): the PSLV fourth stage wears pslv-ps4.glb, by catalogue name and only as a spent stage (klass rocket).
{
  const rb = (norad, name, klass = 'rocket') => realModelFor({ id: `sat-${norad}`, name, klass, layer: 'debris-notable', meta: { noradId: norad } });
  for (const [norad, name] of [[44862, 'PSLV R/B'], [99970, 'PSLV R/B(1)']]) {
    const got = rb(norad, name);
    check(got && got.file === 'pslv-ps4.glb' && got.build === 'stage' && got.colour === 'rocket' && got.made === 'dimensions' && got.axes === 'app' && !got.generic,
      `${name} wears pslv-ps4.glb as a stage built from dimensions: ${JSON.stringify(got)}`);
  }
  // It does not reach: the variant's other catalogue name, the debris of the same launches, a satellite that carries the letters, another country's stage, or the stages that still wait for pictures.
  for (const [norad, name, klass] of [[99971, 'PSLV-CA R/B'], [27089, 'PSLV DEB', 'debris'], [99972, 'PSLV R/B', 'satellite'], [99973, 'PSLVX TEST R/B'], [99974, 'DELTA 2 R/B'], [99975, 'KOSMOS 3M R/B'], [99976, 'ZENIT-2 R/B'], [99977, 'CZ-4B R/B']]) {
    const got = rb(norad, name, klass || 'rocket');
    check(!got || got.file !== 'pslv-ps4.glb', `${name} (klass ${klass || 'rocket'}) does not wear pslv-ps4.glb: ${JSON.stringify(got)}`);
  }
}

// RELEASE 1.8.0 (public #1153): the three BeiDou-3 IGSO craft wear beidou-3-igso.glb as themselves; the four BeiDou-3 geostationary craft wear it as the kind of thing; BeiDou-2 and the MEO craft never do.
{
  const bd = (norad, name, klass = 'satellite') => realModelFor({ id: `sat-${norad}`, name, klass, layer: 'active', meta: { noradId: norad } });
  for (const [norad, cat, generic] of [[44204, 'BEIDOU-3 IGSO-1', false], [44337, 'BEIDOU-3 IGSO-2', false], [44709, 'BEIDOU-3 IGSO-3', false], [43683, 'BEIDOU-3 G1', true], [45344, 'BEIDOU-3 G2', true], [45807, 'BEIDOU-3 G3', true], [56564, 'BEIDOU-3 G4', true]]) {
    const got = bd(norad, cat);
    check(got && got.file === 'beidou-3-igso.glb' && got.colour === 'satellite' && got.catalogue === cat && !!got.generic === generic && got.made === 'dimensions' && got.axes === 'app',
      `${cat} (${norad}) wears beidou-3-igso.glb${generic ? ' as the kind of thing' : ' as itself'}: ${JSON.stringify(got)}`);
  }
  // It does not reach: BeiDou-2's craft (another bus), BeiDou-3's medium-orbit craft (their own file), debris or a rocket body of the same launches, or a name that only contains the letters.
  for (const [norad, name, klass] of [[36828, 'BEIDOU-2 IGSO-1'], [37256, 'BEIDOU-2 IGSO-2'], [36287, 'BEIDOU-2 G1'], [44231, 'BEIDOU-2 G8'], [43001, 'BEIDOU-3 M1'], [43107, 'BEIDOU-3 M7'],
    [99980, 'BEIDOU-3 IGSO-1 DEB', 'debris'], [99981, 'CZ-3B R/B', 'rocket'], [90050, 'BEIDOU-3 IGSO-9 TEST SATELLITE']]) {
    const got = bd(norad, name, klass || 'satellite');
    check(!got || got.file !== 'beidou-3-igso.glb', `${name} (${norad}) does not wear beidou-3-igso.glb: ${JSON.stringify(got)}`);
  }
}

// RELEASE 1.9.0 (public #1001): every ONEWEB wears oneweb.glb over the procedural OneWeb; its debris keeps the debris shape.
{
  const ir = (norad, name, klass = 'satellite') => realModelFor({ id: `sat-${norad}`, name, klass, layer: 'active', meta: { noradId: norad } });
  for (const name of ['ONEWEB-0012', 'ONEWEB-0045', 'ONEWEB-0644']) {
    const got = ir(70001, name);
    check(got && got.file === 'oneweb.glb' && got.build === 'oneweb' && got.generic === true && got.made === 'dimensions' && got.axes === 'app', `${name} wears oneweb.glb over the procedural OneWeb, as the kind of thing: ${JSON.stringify(got)}`);
  }
  check(debrisShape(ir(70002, 'ONEWEB-0012 DEB', 'debris')), 'OneWeb debris keeps the debris shape');
}

// THE FAMILIES' SEVENTH PASS (forge #174): GeeSAT by catalogue number from data/familyroutes.js, the first and last of each
{
  const sat = (norad, name) => ({ id: `sat-${norad}`, name, klass: 'satellite', layer: 'active', meta: { noradId: norad } });
  for (const [norad, name, file] of [[52785, 'GEESAT-1 01', 'geesat.glb'], [65723, 'GEESAT-6 11', 'geesat.glb']]) {
    const got = realModelFor(sat(norad, name));
    check(got && got.file === file && got.axes === 'app', `${name} (${norad}) wears ${file} (${JSON.stringify(got && got.file)})`);
  }
}
// THE FAMILIES' EIGHTH PASS (forge #174): CO3D, DMC3, CAS500 and BlackSky Gen-3 by catalogue number from data/familyroutes.js
{
  const sat = (norad, name) => ({ id: `sat-${norad}`, name, klass: 'satellite', layer: 'active', meta: { noradId: norad } });
  for (const [norad, name, file] of [[64903, 'CO3D 1', 'co3d.glb'], [40717, 'DMC3-FM3', 'dmc3.glb'], [43618, 'SSTL S1-4', 'dmc3.glb'], [47932, 'CAS500-1', 'cas500-1.glb'], [69013, 'CAS500-2', 'cas500-1.glb'],
    [66655, 'CAS500-3', 'cas500-3.glb'], [69869, 'CAS500-4', 'cas500-4.glb'], [63027, 'GLOBAL-31', 'blacksky-gen3.glb'], [101678, 'GLOBAL-37', 'blacksky-gen3.glb']]) {
    const got = realModelFor(sat(norad, name));
    check(got && got.file === file && got.axes === 'app', `${name} (${norad}) wears ${file} (${JSON.stringify(got && got.file)})`);
  }
}
// THE FAMILIES' NINTH PASS (forge #174): Satrec's SI-300 (DubaiSat-2, Deimos-2), DubaiSat-1, KhalifaSat, Göktürk-2, THEOS-2, TeLEOS-2, PerúSAT-1, KazEOSat-1 and 2, NigeriaSat-2, Pléiades Neo, EnMAP and THEOS (an illustrative form) by catalogue number from data/familyroutes.js
{
  const sat = (norad, name) => ({ id: `sat-${norad}`, name, klass: 'satellite', layer: 'active', meta: { noradId: norad } });
  for (const [norad, name, file] of [[39419, 'DUBAISAT-2', 'si-300.glb'], [40013, 'DEIMOS-2', 'si-300.glb'], [35682, 'DUBAISAT-1', 'dubaisat-1.glb'], [43676, 'KHALIFASAT', 'khalifasat.glb'], [39030, 'GOKTURK 2', 'gokturk-2.glb'], [58016, 'THEOS-2 (T2V)', 'theos-2.glb'], [56310, 'TELEOS-2', 'teleos-2.glb'], [41770, 'PERUSAT 1', 'perusat-1.glb'], [39731, 'KAZEOSAT 1', 'kazeosat-1.glb'], [37789, 'NIGERIASAT-2', 'nigeriasat-2.glb'], [40010, 'KAZEOSAT 2', 'kazeosat-2.glb'], [48268, 'PLEIADES NEO 3', 'pleiades-neo.glb'], [49070, 'PLEIADES NEO 4', 'pleiades-neo.glb'], [52159, 'ENMAP', 'enmap.glb']]) {
    const got = realModelFor(sat(norad, name));
    check(got && got.file === file && got.axes === 'app', `${name} (${norad}) wears ${file} (${JSON.stringify(got && got.file)})`);
  }
  for (const [norad, name, file] of [[58694, 'XPOSAT', 'xposat.glb'], [60454, 'EOS-08', 'eos08.glb'], [60543, 'AWS', 'aws.glb'], [42920, 'FORMOSAT 5', 'formosat5.glb'], [69017, 'EDDA-1', 'planet-pelican.glb'], [43807, 'EU:CROPIS', 'eucropis.glb'], [60507, 'TANAGER-1', 'tanager1.glb'], [40076, 'TDS-1', 'tds1.glb'], [63226, 'ETIHAD-SAT', 'etihadsat.glb'], [66666, 'FORMOSAT-8A', 'formosat8a.glb'], [38782, 'VRSS-1', 'vrss1.glb'], [62626, 'MBZSAT', 'mbzsat.glb'], [33331, 'GEOEYE 1', 'geoeye1.glb'], [101128, 'PELICAN-12', 'planet-pelican.glb'], [100886, 'TANAGER-2', 'tanager1.glb'], [100896, 'NUSAT-56 (E MALLADA)', 'satellogic-newsat.glb']]) {
    const got = realModelFor(sat(norad, name));
    check(got && got.file === file && got.axes === 'app', `${name} (${norad}) wears ${file} (${JSON.stringify(got && got.file)})`);
  }
  for (const [norad, name, file] of [[43529, 'PAKTES-1A', 'paktes1a.glb'], [43783, 'KAZSTSAT', 'kazstsat.glb'], [43792, 'ESEO', 'eseo.glb'], [39088, 'SAPPHIRE', 'sapphire.glb'], [39422, 'STSAT-3', 'stsat3.glb'], [41603, 'LAPAN-A3', 'lapana3.glb'], [42831, 'FLP', 'flp.glb'], [58017, 'FORMOSAT-7R', 'formosat7r.glb'], [100689, 'FLEX', 'flex.glb'], [63229, 'SPACEEYE-T1', 'spaceeyet.glb']]) {
    const got = realModelFor(sat(norad, name));
    check(got && got.file === file && got.made === 'form' && !!got.generic, `${name} (${norad}) wears the illustrative ${file}, made 'form' and generic (${JSON.stringify(got)})`);
  }
  const theos = realModelFor(sat(33396, 'THEOS'));
  check(theos && theos.file === 'theos.glb' && theos.made === 'form' && !!theos.generic, `THEOS (33396) wears the illustrative theos.glb, made 'form' and generic (${JSON.stringify(theos)})`);
}
// THE FAMILIES' TENTH PASS (forge #174): PRISMA, GOSAT-2, KOMPSAT-2, SARAL, SCATSAT-1, HySIS, EOS-04, Oceansat-2, Cartosat-1, FireSat and Vindlér by catalogue number from data/familyroutes.js
{
  const sat = (norad, name) => ({ id: `sat-${norad}`, name, klass: 'satellite', layer: 'active', meta: { noradId: norad } });
  for (const [norad, name, file, made] of [[44072, 'PRISMA', 'prisma.glb', 'renders'], [43672, 'GOSAT 2 (IBUKI 2)', 'gosat-2.glb', 'dimensions'], [29268, 'ARIRANG-2 (KOMPSAT-2)', 'kompsat-2.glb', 'dimensions'], [39086, 'SARAL', 'saral.glb', 'renders'], [41790, 'SCATSAT 1', 'scatsat-1.glb', 'renders'], [43719, 'HYSIS', 'hysis.glb', 'renders'], [51656, 'EOS-4', 'eos-04.glb', 'renders'], [35931, 'OCEANSAT-2', 'oceansat-2.glb', 'renders'], [28649, 'IRS-P5 (CARTOSAT-1)', 'cartosat-1.glb', 'renders'], [63256, 'FIRESAT 0', 'firesat.glb', 'renders'], [69886, 'FIRESAT1', 'firesat.glb', 'renders'], [68484, 'VINDLER 2.2', 'vindler.glb', 'renders'], [54686, 'DONGPO 08', 'jilin1-gf03.glb', 'dimensions'], [59099, 'MUSAT-2', 'muon-sat.glb', 'form'], [46458, 'JILIN-1 GAOFEN 3F', 'jilin1-gf03.glb', 'dimensions'], [40961, 'JILIN-1', 'jilin1-gxa.glb', 'form'], [68691, 'JILIN GAOFEN OBJECT A', 'jilin1-gf07.glb', 'form']]) {
    const got = realModelFor(sat(norad, name));
    check(got && got.file === file && got.axes === 'app' && got.made === made, `${name} (${norad}) wears ${file}, made '${made}' (${JSON.stringify(got && got.file)})`);
  }
}
// REVIEW OF 2026-11-16: A ROUTE NEVER GIVES TWO OBJECTS ONE TITLE. 149 satellites in 17 families were titled by their family's route name (six GOES all "GOES weather
// satellite", 25 Kinéis, LAGEOS 1 and 2). The card and the label take a route's title from routeTitle(): the object's own name unless the route is for that one object.
{
  const { routeTitle } = await import(pathToFileURL(join(ROOT, 'site/js/scene/realmodels.js')).href);
  const { displayName } = await import(pathToFileURL(join(ROOT, 'site/js/ui/cardfacts.js')).href);
  const { labelName } = await import(pathToFileURL(join(ROOT, 'site/js/ui/labels.js')).href);
  // every route by number, by Horizons id and by site: no title is given twice
  const titled = new Map();
  for (const table of ['norad', 'horizons', 'bySite']) {
    for (const [key, entry] of Object.entries(REAL_MODELS[table])) {
      const title = routeTitle(entry);
      if (!title) continue;
      check(!titled.has(title), `${table}[${key}] and ${titled.get(title)} would both be titled "${title}": a family's name belongs in the "drawn" line, give each a name of its own or none`);
      titled.set(title, `${table}[${key}]`);
    }
  }
  check(titled.size > 150, `the routes that title their object were read (${titled.size})`);
  // a route by name word reaches many objects when its name is a class's: none of those titles
  for (const [key, entry] of Object.entries(REAL_MODELS.named)) {
    if (/^an? /i.test(String(entry.name || '')) || entry.generic) check(routeTitle(entry) === (entry.displayName || ''), `named[${key}] ("${entry.name}") is a kind of thing and titles nothing`);
  }
  const sat = (norad, name, klass = 'satellite') => ({ id: `sat-${norad}`, name, klass, layer: 'active', meta: { noradId: norad } });
  // the catalogue's own name, with the family in the "drawn" line
  for (const [norad, name, drawn] of [[41866, 'GOES 16', 'a GOES weather satellite'], [51850, 'GOES 18', 'a GOES weather satellite'], [36411, 'EWS-G2 (GOES 15)', 'a GOES weather satellite'],
    [19548, 'TDRS 3', 'a Tracking and Data Relay Satellite'], [42915, 'TDRS 13', 'a Tracking and Data Relay Satellite'], [8820, 'LAGEOS 1', 'LAGEOS'], [22195, 'LAGEOS 2', 'LAGEOS'],
    [60084, 'KINEIS-1A', 'Kinéis'], [47505, 'HAWK-2A', 'HawkEye 360 (DEFIANT bus)'], [43890, 'GRUS-1A', 'GRUS-1'], [69885, 'GRUS-3A', 'GRUS-3'], [40086, 'ORBCOMM FM109', 'ORBCOMM OG2'],
    [32258, 'WGS F1 (USA 195)', 'WGS (Wideband Global SATCOM)'], [38755, 'SPOT 6', 'SPOT 6 / SPOT 7'], [2802, 'SL-8 R/B', 'a Kosmos-3M second stage', 'rocket']]) {
    const r = sat(norad, name, name.endsWith('R/B') ? 'rocket' : 'satellite');
    const got = realModelFor(r);
    check(displayName(r) === name && labelName(r) === name, `${name} is titled by its own name on the card and the label (card "${displayName(r)}", label "${labelName(r)}")`);
    check(got && got.name === drawn, `${name}: the family's name is what is drawn ("${got && got.name}")`);
  }
  // the families' third pass (forge #174): SuperView Neo, PIESAT master and auxiliary, Jilin-1 Gaofen-03, -02, Kuanfu-01, -02 by catalogue number
  for (const [norad, name, file] of [[52320, 'SUPERVIEW NEO-1 01', 'superview-neo1.glb'], [68378, 'SUPERVIEW NEO-2 06', 'superview-neo2.glb'], [63208, 'SUPERVIEW NEO-3 02', 'superview-neo3.glb'],
    [56153, 'PIESAT-1 A', 'piesat-1a.glb'], [100749, 'PIESAT-2 13', 'piesat-1a.glb'], [62335, 'PIESAT-2 11', 'piesat-1b.glb'], [54251, 'JILIN-1 GAOFEN 03D08', 'jilin1-gf03.glb'],
    [49338, 'JILIN-1 GAOFEN 2F', 'jilin1-gf02.glb'], [45016, 'JILIN-1 KUANFU 01', 'jilin1-kuanfu01.glb'], [61194, 'JILIN-01 KUANFU 02B 6', 'jilin1-kuanfu02.glb']]) {
    const got = realModelFor(sat(norad, name));
    check(got && got.file === file && got.axes === 'app', `${name} (${norad}) wears ${file} (${JSON.stringify(got && got.file)})`);
  }
  // (JILIN-1 GAOFEN 3F and the GAOFEN OBJECTs left this list in the families' eleventh pass: GCAT gives them as 03B-05 and GF07)
  for (const [norad, name] of [[43099, 'SUPERVIEW-1 03']]) {
    check(!(realModelFor(sat(norad, name)) || {}).file?.match(/^(jilin1-|superview-neo)/), `${name}, a generation not drawn, wears none of the third pass's files`);
  }
  // the families' fourth pass (forge #174): the Gaofen generations by catalogue number; Gaofen-1 itself and 5 01A keep what they had
  for (const [norad, name, file] of [[43260, 'GAOFEN-1 03', 'gaofen-1b.glb'], [49122, 'GAOFEN-5 02', 'gaofen-5.glb'], [101644, 'GAOFEN-7 02', 'gaofen-7.glb'],
    [40894, 'GAOFEN-9 01', 'gaofen-9.glb'], [60249, 'GAOFEN-11 05', 'gaofen-11.glb'], [55912, 'GAOFEN-13 02', 'gaofen-13.glb'], [66175, 'GAOFEN-14 02', 'gaofen-14.glb']]) {
    const got = realModelFor(sat(norad, name));
    check(got && got.file === file && got.axes === 'app', `${name} (${norad}) wears ${file} (${JSON.stringify(got && got.file)})`);
  }
  check((realModelFor(sat(39150, 'GAOFEN-1')) || {}).file === 'gaofen-1.glb', 'GAOFEN-1 keeps gaofen-1.glb');
  check((realModelFor(sat(54640, 'GAOFEN-5 01A')) || {}).file !== 'gaofen-5.glb', 'GAOFEN-5 01A, another build, does not wear gaofen-5.glb'); // big-3: it wears its own form, gaofen-5-01a.glb
  // the families' fifth pass (forge #174): the one-of-a-kind Gaofen craft by catalogue number
  for (const [norad, name, file] of [[40118, 'GAOFEN-2', 'gaofen-2.glb'], [41194, 'GAOFEN-4', 'gaofen-4.glb'], [43484, 'GAOFEN-6', 'gaofen-6.glb'],
    [40701, 'GAOFEN-8', 'gaofen-8.glb'], [45856, 'GAOFEN DUOMO (GFDM)', 'gaofen-dm.glb']]) {
    const got = realModelFor(sat(norad, name));
    check(got && got.file === file && got.axes === 'app', `${name} (${norad}) wears ${file} (${JSON.stringify(got && got.file)})`);
  }
  // the families' sixth pass (forge #174): the single craft that look different from their family's file
  for (const [norad, name, file] of [[43099, 'SUPERVIEW-1 03', 'superview-1.glb'], [41914, 'JILIN-1 03', 'jilin1-shipin03.glb'], [43946, 'JILIN-1 10', 'jilin1-guangpu.glb'],
    [48864, 'TIANQI-14', 'tianqi-8.glb'], [49027, 'TIANQI-15', 'tianqi-8.glb'], [46810, 'TIANQI-6', 'tianqi-6.glb']]) {
    const got = realModelFor(sat(norad, name));
    check(got && got.file === file && got.axes === 'app', `${name} (${norad}) wears ${file} (${JSON.stringify(got && got.file)})`);
  }
  // the families' first pass (forge #174): each family's own file, by catalogue number; the HawkEye Pathfinder keeps its own, OG1 has none
  for (const [norad, name, file] of [[47505, 'HAWK-2A', 'hawkeye360-defiant.glb'], [101146, 'HAWK-16A', 'hawkeye360-defiant.glb'], [43765, 'HAWK-A', 'hawkeye360-block1.glb'],
    [43890, 'GRUS-1A', 'grus-1.glb'], [64579, 'GRUS-3ALPHA', 'grus-3.glb'], [69919, 'GRUS-3D', 'grus-3.glb'], [41189, 'ORBCOMM FM116', 'orbcomm-og2.glb'],
    [101385, 'QPS-SAR-19 (YAMATSUMI-II)', 'qps-sar.glb']]) {
    const got = realModelFor(sat(norad, name));
    check(got && got.file === file && got.axes === 'app', `${name} (${norad}) wears ${file} (${JSON.stringify(got && got.file)})`);
  }
  check(!(realModelFor(sat(25415, 'ORBCOMM FM19')) || {}).file?.startsWith('orbcomm-og2'), 'ORBCOMM FM19, a first-generation craft, does not wear orbcomm-og2.glb');
  // the families' second pass (forge #174): each family's own file by catalogue number; the craft of another build are not routed to it
  for (const [norad, name, file] of [[25118, 'ORBCOMM FM06', 'orbcomm-og1.glb'], [47504, 'ION SCV-002', 'ion-scv.glb'], [43636, 'CENTISPACE-1 S1', 'centispace-1.glb'],
    [62576, 'CENTISPACE-1 S7', 'centispace-2.glb'], [57795, 'TIANQI-24', 'tianqi.glb'], [43022, 'JILIN-1 04', 'jilin1-shipin.glb']]) {
    const got = realModelFor(sat(norad, name));
    check(got && got.file === file && got.axes === 'app', `${name} (${norad}) wears ${file} (${JSON.stringify(got && got.file)})`);
  }
  for (const [norad, name, file] of [[46810, 'TIANQI-6', 'tianqi.glb'], [41914, 'JILIN-1 03', 'jilin1-shipin.glb']]) {
    check((realModelFor(sat(norad, name)) || {}).file !== file, `${name}, another build, does not wear ${file}`);
  }
  // models-megacon-1 (internal #75, #886): every KUIPER-n wears kuiper.glb, made from the maker's renders; the prototypes' KUIPERSAT does not match
  for (const [norad, name, year] of [[63724, 'KUIPER-00008', 2025], [64000, 'KUIPER-00120', 2025], [101300, 'KUIPER-00726', 2026]]) {
    const got = realModelFor({ ...sat(norad, name), meta: { noradId: norad, launchYear: year } });
    check(got && got.file === 'kuiper.glb' && got.made === 'renders' && got.axes === 'app' && got.generic === true && got.name === 'an Amazon Leo (Kuiper) satellite', `${name} wears kuiper.glb as the kind of thing: ${JSON.stringify(got)}`);
  }
  check(!(realModelFor(sat(58000, 'KUIPERSAT-1')) || {}).file?.startsWith('kuiper'), 'the 2023 prototype KUIPERSAT-1 does not wear the production file');
  // models-megacon-2 (internal #58): every QIANFAN-n and QIANFAN n OBJECT x wears qianfan.glb, made from the maker's animation
  for (const [norad, name, year] of [[60379, 'QIANFAN-1', 2024], [101264, 'QIANFAN 17 OBJECT A', 2026], [69325, 'QIANFAN-163', 2026]]) {
    const got = realModelFor({ ...sat(norad, name), meta: { noradId: norad, launchYear: year } });
    check(got && got.file === 'qianfan.glb' && got.made === 'renders' && got.axes === 'app' && got.generic === true && got.name === 'a Qianfan (Thousand Sails) satellite', `${name} wears qianfan.glb as the kind of thing: ${JSON.stringify(got)}`);
  }
  // models-megacon-3 (internal #173): a Guowang (HULIANWANG DIGUI) craft wears its maker's illustrative form, chosen by launch; by its
  // catalogue number when the record has no designator; a launch not in the list wears nothing; the test craft are not matched
  for (const [norad, intl, name, file] of [[62323, '', 'HULIANWANG DIGUI-01', 'guowang-cast.glb'], [64283, '2025-121A', 'HULIANWANG DIGUI-30', 'guowang-secm.glb'],
    [65106, '', 'HULIANWANG DIGUI-49', 'guowang-galaxy.glb'], [101668, '2026-284A', 'HULIANWANG DIGUI-250', 'guowang-galaxy.glb']]) {
    const got = realModelFor({ ...sat(norad, name), meta: { noradId: norad, launchYear: 2025, intlDesignator: intl } });
    check(got && got.file === file && !got.made && got.axes === 'app' && got.generic === true && /^a Guowang satellite of /.test(got.name), `${name} wears ${file} as the kind of thing: ${JSON.stringify(got)}`);
  }
  check(!(realModelFor({ ...sat(999990, 'HULIANWANG DIGUI-999'), meta: { noradId: 999990, intlDesignator: '2027-001A' } }) || {}).file, 'a Guowang launch whose maker is not in the list wears no file');
  check(!/^guowang-/.test((realModelFor(sat(57288, 'HULIANWANG JISHU SHIYAN 1A')) || {}).file || ''), 'a Hulianwang test craft wears no Guowang file'); // big-1: it wears hlw-jss.glb, its own illustrative form
  // one object, one route: the name a person uses still titles it
  for (const [norad, name, title] of [[25544, 'ISS (ZARYA)', 'International Space Station'], [20580, 'HST', 'Hubble Space Telescope'], [39084, 'LANDSAT 8', 'Landsat 8']]) {
    check(displayName(sat(norad, name)) === title, `${name} is still titled "${title}" (got "${displayName(sat(norad, name))}")`);
  }
  // the ISS's modules that the catalogue lists apart: all five wear the station and are titled by their own names
  for (const [norad, name, title] of [[49044, 'ISS (NAUKA)', 'Nauka, an ISS module'], [36086, 'POISK', 'Poisk, an ISS module'], [25575, 'ISS (UNITY)', 'Unity, an ISS module'],
    [26400, 'ISS (ZVEZDA)', 'Zvezda, an ISS module'], [26700, 'ISS (DESTINY)', 'Destiny, an ISS module']]) {
    const r = sat(norad, name, 'station');
    const got = realModelFor(r);
    check(got && got.file === 'iss.glb' && got.catalogue === name, `${name} wears iss.glb (${JSON.stringify(got)})`);
    check(displayName(r) === title, `${name} is titled "${title}" (got "${displayName(r)}")`);
  }
  // GOES and TDRS: one NASA file for craft of different generations is the kind of thing, and says so
  for (const name of ['GOES 14', 'GOES 19', 'TDRS 5', 'TDRS 12']) {
    const got = realModelFor(sat(70010, name));
    check(got && got.generic === true && (/^goes\.glb$/.test(got.file) || (name === 'TDRS 5' ? got.file === 'tdrs-gen1.glb' : got.file === 'tdrs-gen2.glb')), `${name} wears NASA's file as the kind of thing (${JSON.stringify(got)})`);
  }
  // the landers that had a file of their design in the library and wore the generic lander
  const site = (id) => realModelFor({ id, name: id, klass: 'site', meta: { siteShape: 'lander' } });
  for (const [id, file, generic] of [['luna-20', 'luna-16.glb', false], ['luna-23', 'luna-23.glb', false], ['luna-24', 'luna-24.glb', false], // layers-4: Luna 23 and 24 their own Ye-8-5M files
    ['surveyor-5', 'surveyor.glb', false], ['surveyor-6', 'surveyor.glb', false], ['surveyor-7', 'surveyor-3.glb', false]]) {
    const got = site(id);
    check(got && got.file === file && !!got.generic === generic && got.made === 'dimensions' && /^(Luna|Surveyor) \d+, /.test(got.displayName || ''), `${id} wears ${file}${generic ? ' as the kind of thing' : ''} and keeps its site's title (${JSON.stringify(got)})`);
  }
  // stand-ins that say so: WorldView-1 and -2 (the same bus, shorter), BlueWalker 3 (the BlueBirds' prototype)
  for (const [norad, name] of [[32060, 'WORLDVIEW-1 (WV-1)'], [35946, 'WORLDVIEW-2 (WV-2)']]) {
    const got = realModelFor(sat(norad, name));
    check(got && got.file === 'worldview-3.glb' && got.generic === true && got.catalogue === name && displayName(sat(norad, name)) === name, `${name} wears worldview-3.glb as a stand-in and keeps its name (${JSON.stringify(got)})`);
  }
  const bw = realModelFor(sat(53807, 'BLUEWALKER-3'));
  check(bw && bw.build === 'spacemobile' && bw.generic === true, `BlueWalker 3 wears the BlueBird sheet as a stand-in (${JSON.stringify(bw)})`);
  check(debrisShape(realModelFor(sat(70011, 'BLUEWALKER-3 DEB', 'debris'))), 'its debris keeps the debris shape');
}

// models-milcom-7: begin -- CBAS and ESPASat by catalogue number (data/familyroutes.js) as ILLUSTRATIVE forms: generic, made 'form', a name
// that says a kind; a USA number not listed wears neither file.
{
  const sat = (norad, name) => ({ id: `sat-${norad}`, name, klass: 'satellite', layer: 'active', meta: { noradId: norad } });
  for (const [norad, name, file] of [[43339, 'USA 283', 'cbas.glb'], [55263, 'USA 342', 'cbas.glb'], [43445, 'USA 285', 'espasat.glb'], [43446, 'USA 286', 'espasat.glb']]) {
    const got = realModelFor(sat(norad, name));
    check(got && got.file === file && got.generic === true && got.made === 'form' && got.axes === 'app' && /^an? /.test(got.name || ''), `${name} (${norad}) wears ${file} as an illustrative form (${JSON.stringify(got)})`);
  }
  const other = realModelFor(sat(43340, 'USA 284'));
  check(!other || !/^(cbas|espasat)\.glb$/.test(other.file || ''), `USA 284 wears neither CBAS nor ESPASat (${JSON.stringify(other)})`);
}
// models-milcom-7: end
// models-milcom-2: begin -- the Russian military families' second pass, by catalogue number (data/familyroutes.js, fetched late: awaited
// here as a Node caller must); a COSMOS name under another number routes nothing.
{
  await (await import(pathToFileURL(join(ROOT, 'site/js/scene/sourcedtables.js')).href)).familyRoutesReady;
  const sat = (norad, name, klass = 'satellite') => ({ id: `sat-${norad}`, name, klass, layer: 'active', meta: { noradId: norad } });
  for (const [norad, file, made] of [
    [14699, 'tselina-d.glb', 'dimensions'], [22626, 'tselina-d.glb', 'dimensions'], [36519, 'parus.glb', 'dimensions'], [61730, 'bars-m.glb', 'dimensions'],
    [41032, 'eks-tundra.glb', 'renders'], [54223, 'eks-tundra.glb', 'renders'], [36095, 'lotos-s.glb', 'renders'], [62216, 'lotos-s.glb', 'renders'],
    [48865, 'pion-nks.glb', 'renders'], [42907, 'blagovest.glb', 'renders'], [44517, 'geo-ik-2.glb', 'renders']]) {
    const got = realModelFor(sat(norad, `OBJECT ${norad}`));
    check(got && got.file === file && got.made === made && !got.generic && got.axes === 'app', `${norad} wears ${file} as itself: ${JSON.stringify(got)}`);
  }
  for (const name of ['COSMOS 2550', 'COSMOS 2520', 'COSMOS 2510 (EKS 1)']) {
    const got = realModelFor(sat(99779, name));
    check(!got || !['pion-nks.glb', 'blagovest.glb', 'eks-tundra.glb'].includes(got.file), `${name} under another number wears none of these files: ${JSON.stringify(got)}`);
  }
}
// models-milcom-2: end
// models-milcom-6: begin -- Milstar, DSCS III, GSSAP, Telesat LEO, Mira by catalogue number (data/familyroutes.js); a USA number not in the table wears none of these files.
{
  const sat = (norad, name, klass = 'satellite') => ({ id: `sat-${norad}`, name, klass, layer: 'active', meta: { noradId: norad } });
  for (const [norad, name, file, made, generic] of [
    [23712, 'USA 115 (MILSTAR-1 2)', 'milstar-1.glb', 'dimensions', false], [27711, 'USA 169 (MILSTAR-2 4)', 'milstar-2.glb', 'dimensions', false],
    [25019, 'USA 134', 'dscs-3.glb', 'dimensions', false], [27875, 'USA 170', 'dscs-3.glb', 'dimensions', false],
    [41745, 'USA 271', 'gssap.glb', 'renders', false], [51281, 'USA 325', 'gssap.glb', 'renders', false],
    [43113, 'LEO 1 (LEO VANTAGE 1)', 'telesat-leo-vantage-1.glb', 'dimensions', false], [57392, 'LEO 3', 'telesat-leo-3.glb', 'dimensions', false],
    [62673, 'LEO EXPRESS 2', 'impulse-mira.glb', 'dimensions', false], [101115, 'LEO EXPRESS 4', 'impulse-mira-2.glb', 'renders', false]]) {
    const got = realModelFor(sat(norad, name));
    check(got && got.file === file && got.made === made && !!got.generic === generic && got.axes === 'app', `${name} (${norad}) wears ${file}${generic ? ' as the kind of thing' : ' as itself'}: ${JSON.stringify(got)}`);
  }
  const other = realModelFor(sat(99779, 'USA 115'));
  check(!other || !['milstar-1.glb', 'milstar-2.glb', 'dscs-3.glb', 'gssap.glb'].includes(other.file), `a USA name under another number wears none of these files: ${JSON.stringify(other)}`);
  const deb = realModelFor(sat(99780, 'LEO EXPRESS 1 DEB', 'debris'));
  check(!deb || !/^impulse-mira/.test(String(deb.file)), `Mira debris is not drawn as the craft: ${JSON.stringify(deb)}`);
}
// models-milcom-6: end
// models-milcom-1: begin -- the military and government families' first pass: by catalogue number from data/familyroutes.js (fetched late,
// so awaited here), Kosmos 1833 by number in scene/realmodels.js; a COSMOS or RASSVET name alone routes nothing.
{
  await (await import(pathToFileURL(join(ROOT, 'site/js/scene/sourcedtables.js')).href)).familyRoutesReady;
  const sat = (norad, name, klass = 'satellite') => ({ id: `sat-${norad}`, name, klass, layer: 'active', meta: { noradId: norad } });
  for (const [norad, name, file, made, generic] of [
    [65565, 'PRAETORIAN SDA_602', 'sda-t1tl-york.glb', 'dimensions', false], [100079, 'PRAETORIAN SDA_521', 'sda-t1tl-york.glb', 'dimensions', false],
    [65974, 'SDA_1664', 'sda-t1tl-lockheed.glb', 'renders', false], [101003, 'SDA-NG-T1TL-421', 'sda-t1tl-northrop.glb', 'renders', false],
    [59625, 'LEGION 1', 'worldview-legion.glb', 'dimensions', false], [62901, 'LEGION 6', 'worldview-legion.glb', 'dimensions', false],
    [27056, 'COSMOS 2385', 'strela-3.glb', 'dimensions', false], [38733, 'COSMOS 2481', 'strela-3.glb', 'dimensions', false],
    [68360, 'RASSVET-3 1', 'rassvet-3.glb', 'renders', false], [101573, 'RASSVET-3 48', 'rassvet-3.glb', 'renders', false],
    [100325, 'GLOBALSTAR M098', 'globalstar-3.glb', 'renders', false], [32265, 'GLOBALSTAR M066', 'globalstar-1.glb', 'dimensions', false],
    [37152, 'COSMOS 2467', 'gonets-m.glb', 'dimensions', true], [17589, 'COSMOS 1833', 'tselina2.glb', undefined, true]]) {
    const got = realModelFor(sat(norad, name));
    check(got && got.file === file && got.made === made && !!got.generic === generic, `${name} (${norad}) wears ${file}${generic ? ' as the kind of thing' : ' as itself'}: ${JSON.stringify(got)}`);
  }
  const plain = realModelFor(sat(99777, 'COSMOS 2385'));
  check(!plain || !['strela-3.glb', 'gonets-m.glb'].includes(plain.file), `a COSMOS name under another number wears none of these files: ${JSON.stringify(plain)}`);
  const other = realModelFor(sat(99778, 'RASSVET-3 49'));
  check(!other || other.file !== 'rassvet-3.glb', `a RASSVET-3 name under a number not listed is not drawn as the craft: ${JSON.stringify(other)}`);
}
// models-milcom-1: end
// models-milcom-3: begin -- EMKA, Plazma-A and Oko, and six illustrative builds, by catalogue number from data/familyroutes.js (fetched late,
// so awaited here). The illustrative files say made 'form' and are worn as the kind of thing; a COSMOS name under another number wears none of them.
{
  await (await import(pathToFileURL(join(ROOT, 'site/js/scene/sourcedtables.js')).href)).familyRoutesReady;
  const sat = (norad, name, klass = 'satellite') => ({ id: `sat-${norad}`, name, klass, layer: 'active', meta: { noradId: norad } });
  for (const [norad, name, file, made, generic] of [
    [54109, 'COSMOS 2561', 'emka.glb', 'renders', true], [65267, 'COSMOS 2591', 'emka.glb', 'renders', true],
    [18187, 'COSMOS 1867', 'plazma-a.glb', 'dimensions', false], [20663, 'COSMOS 2084', 'oko-us-k.glb', 'dimensions', false],
    [40555, 'COSMOS 2504', 'nivelir.glb', 'form', true], [39490, 'COSMOS 2493 (SKRL-756 1)', 'skrl-756.glb', 'form', true],
    [64095, 'COSMOS 2588', 'karat-200.glb', 'form', true], [64467, 'COSMOS 2589', 'ru-14f166.glb', 'form', true],
    [64527, 'COSMOS 2590', 'ru-14f166-ss.glb', 'form', true], [41121, 'COSMOS 2513', 'garpun.glb', 'form', true]]) {
    const got = realModelFor(sat(norad, name));
    check(got && got.file === file && got.made === made && !!got.generic === generic && got.axes === 'app' && (made !== 'form' || /^an illustrative /.test(got.name)),
      `${name} (${norad}) wears ${file}${generic ? ' as the kind of thing' : ' as itself'}: ${JSON.stringify(got)}`);
  }
  const plain = realModelFor(sat(99779, 'COSMOS 2504'));
  check(!plain || !['nivelir.glb', 'emka.glb', 'garpun.glb'].includes(plain.file), `a COSMOS name under another number wears none of these files: ${JSON.stringify(plain)}`);
  const deb = realModelFor(sat(99780, 'COSMOS 2589 DEB', 'debris'));
  check(!deb || deb.file !== 'ru-14f166.glb', `14F166A debris is not drawn as the craft: ${JSON.stringify(deb)}`);
}
// models-milcom-3: end
// models-milcom-4: begin -- the Ekspress and EUTELSAT QUANTUM satellites, by catalogue number from data/familyroutes.js (fetched late, so
// awaited here); another Ekspress-1000 (LUCH-5A, its bus held) and the name alone under another number do not wear these files.
{
  await (await import(pathToFileURL(join(ROOT, 'site/js/scene/sourcedtables.js')).href)).familyRoutesReady;
  const sat = (norad, name, klass = 'satellite') => ({ id: `sat-${norad}`, name, klass, layer: 'active', meta: { noradId: norad } });
  for (const [norad, name, file] of [
    [39612, 'EXPRESS-AT1', 'ekspress-at.glb'], [39613, 'EXPRESS-AT2', 'ekspress-at.glb'], [40895, 'EXPRESS-AM8', 'ekspress-am8.glb'],
    [45985, 'EXPRESS 103', 'ekspress-103.glb'], [45986, 'EXPRESS 80', 'ekspress-1000n.glb'], [50001, 'EXPRESS AMU-7', 'ekspress-1000n.glb'],
    [50002, 'EXPRESS AMU-3', 'ekspress-1000n.glb'], [39487, 'EXPRESS-AM5', 'ekspress-2000.glb'], [40277, 'EUTELSAT 53A', 'ekspress-am6.glb'],
    [49056, 'EUTELSAT QUANTUM', 'eutelsat-quantum.glb']]) {
    const got = realModelFor(sat(norad, name));
    check(got && got.file === file && got.made === 'dimensions' && !got.generic && got.axes === 'app', `${name} (${norad}) wears ${file} as itself: ${JSON.stringify(got)}`);
  }
  const luch = realModelFor(sat(37951, 'LUCH-5A'));
  check(!luch || !/^(ekspress-|eutelsat-quantum)/.test(String(luch.file)), `LUCH-5A (an Ekspress-1000 whose bus is held) wears none of these files: ${JSON.stringify(luch)}`);
  const named = realModelFor(sat(99779, 'EXPRESS-AM8'));
  check(!named || named.file !== 'ekspress-am8.glb', `the name EXPRESS-AM8 under another number does not wear ekspress-am8.glb: ${JSON.stringify(named)}`);
}
// models-milcom-4: end

// models-milcom-9: begin -- Ekspress-MD2 and KazSat-2 (the Yakhta bus) and Ekspress-AM44 (its bus disputed) by catalogue number
// (data/familyroutes.js, fetched late, so awaited here) as ILLUSTRATIVE forms; their family route outranks the geostationary bus table.
{
  await (await import(pathToFileURL(join(ROOT, 'site/js/scene/sourcedtables.js')).href)).familyRoutesReady;
  const sat = (norad, name) => ({ id: `sat-${norad}`, name, klass: 'satellite', layer: 'active', meta: { noradId: norad } });
  for (const [norad, name, file] of [[38745, 'EXPRESS-MD2', 'ekspress-md2.glb'], [37749, 'KAZSAT-2', 'ekspress-md2.glb'], [33595, 'EXPRESS-AM44', 'ekspress-am44.glb']]) {
    const got = realModelFor(sat(norad, name));
    check(got && got.file === file && got.generic === true && got.made === 'form' && got.axes === 'app' && /^an? /.test(got.name || ''), `${name} (${norad}) wears ${file} as an illustrative form (${JSON.stringify(got)})`);
  }
  check(/disagree/.test((realModelFor(sat(33595, 'EXPRESS-AM44')) || {}).name || ''), 'Ekspress-AM44\'s card name says the sources disagree on its bus');
  const other = realModelFor(sat(39487, 'EXPRESS-AM5'));
  check(!other || !/^ekspress-(md2|am44)\.glb$/.test(other.file || ''), `Express-AM5 wears neither milcom-9 file (${JSON.stringify(other)})`);
}
// models-milcom-9: end
// models-milcom-8: begin -- the military catalogue's unpictured craft by catalogue number (data/familyroutes.js, fetched late, so awaited
// here) as ILLUSTRATIVE forms: generic, made 'form', a name that says a kind; a neighbouring number wears none of these files.
{
  await (await import(pathToFileURL(join(ROOT, 'site/js/scene/sourcedtables.js')).href)).familyRoutesReady;
  const sat = (norad, name) => ({ id: `sat-${norad}`, name, klass: 'satellite', layer: 'active', meta: { noradId: norad } });
  const files = /^(persona|naprazheniye|lotos-subsat|mozhaets-6|ru-unk-a|ru-unk-b|usa-p11|usa-sldcom)\.glb$/;
  // rumil-1: the two Persona craft wear the build to the Persona drawing, made 'dimensions', not the earlier form
  for (const [norad, name] of [[39177, 'COSMOS 2486'], [40699, 'COSMOS 2506']]) {
    const got = realModelFor(sat(norad, name));
    check(got && got.file === 'persona.glb' && got.made === 'dimensions', `${name} (${norad}) wears persona.glb built to dimensions (${JSON.stringify(got)})`);
  }
  for (const [norad, name, file] of [[42986, 'COSMOS 2523', 'naprazheniye.glb'],
    [54383, 'COSMOS 2566', 'lotos-subsat.glb'], [58172, 'COSMOS 2571', 'lotos-subsat.glb'], [65589, 'COSMOS 2595 (MOZHAETS 6)', 'mozhaets-6.glb'],
    [67675, 'COSMOS 2601', 'ru-unk-a.glb'], [67682, 'COSMOS 2608', 'ru-unk-a.glb'], [68754, 'COSMOS 2609', 'ru-unk-b.glb'], [68764, 'COSMOS 2614', 'ru-unk-b.glb'],
    [21949, 'USA 81', 'usa-p11.glb'], [23893, 'USA 119', 'usa-sldcom.glb']]) {
    const got = realModelFor(sat(norad, name));
    check(got && got.file === file && got.generic === true && got.made === 'form' && got.axes === 'app' && /^an? /.test(got.name || ''), `${name} (${norad}) wears ${file} as an illustrative form (${JSON.stringify(got)})`);
  }
  for (const [norad, name] of [[68755, 'deb Blok-I'], [68760, 'DQ-2'], [39178, 'COSMOS 2486 neighbour']]) {
    const other = realModelFor(sat(norad, name));
    check(!other || !files.test(other.file || ''), `${name} (${norad}) wears none of milcom-8's files (${JSON.stringify(other)})`);
  }
}
// models-milcom-8: end
// models-milcom-5: begin -- Eutelsat's Spacebus 4000C, Spacebus NEO and Eurostar Neo craft wear their own builds by number (data/familyroutes.js), as themselves;
// the families' other members wear two of these files as the kind of thing (tests/test_geo_buses.mjs), and a name alone routes nothing.
{
  const geoRec = (norad, name, klass = 'satellite') => ({ id: `sat-${norad}`, name, klass, layer: 'active', meta: { noradId: norad, meanMotion: 1.0027, eccentricity: 0.0002, inclinationDeg: 0.05 } });
  for (const [norad, name, file] of [[38992, 'EUTELSAT 21B', 'spacebus-4000c-straight.glb'], [40875, 'EUTELSAT 8 WEST B', 'spacebus-4000c-straight.glb'],
    [28924, 'EUTELSAT 174A', 'spacebus-4000c-cross.glb'], [37836, 'EUTELSAT 16A', 'spacebus-4000c-cross.glb'], [36101, 'EUTELSAT 36B', 'spacebus-4000c-cross7.glb'],
    [45027, 'EUTELSAT KONNECT', 'spacebus-neo-100.glb'], [53765, 'EUTELSAT KONNECT VHTS', 'spacebus-neo-200-vhts.glb'], [54259, 'EUTELSAT 10B', 'spacebus-neo-200-ku.glb'],
    [54048, 'EUTELSAT HOTBIRD 13F', 'eurostar-neo-hotbird.glb'], [54225, 'EUTELSAT HOTBIRD 13G', 'eurostar-neo-hotbird.glb'], [59346, 'EUTELSAT 36D', 'eurostar-neo-36d.glb']]) {
    const got = realModelFor(geoRec(norad, name));
    check(got && got.file === file && got.made === 'renders' && !got.generic && got.axes === 'app' && !got.sourcedBus, `${name} (${norad}) wears ${file} as itself: ${JSON.stringify(got)}`);
  }
  const other = realModelFor(geoRec(28526, 'NSS-10'));
  check(other && !/^spacebus-4000c/.test(other.file), `a Spacebus 4000C without a build of its own keeps the stand-in (the family is held): ${JSON.stringify(other)}`);
  const renamed = realModelFor(geoRec(99779, 'EUTELSAT 21B'));
  check(!renamed || renamed.file !== 'spacebus-4000c-straight.glb', `the name EUTELSAT 21B under another number wears none of these files: ${JSON.stringify(renamed)}`);
}
// models-milcom-5: end

if (problems.length) { console.error('real models FAILED:\n  ' + problems.slice(0, 40).join('\n  ') + (problems.length > 40 ? `\n  ... and ${problems.length - 40} more` : '')); process.exit(1); }
console.log(`real models ok: ${rows.length} models on disc are binary glTF 2 with meshes (${triangles} triangles in all), each worn by a route (${rows.filter(waiting).map((r) => r.id).join(', ') || 'none'} waiting, and saying so) and each route's file a row; ${own} craft with a route of their own get it from realModelFor, none a generic shape (${generic} routes are a class's shape and say so)`);
