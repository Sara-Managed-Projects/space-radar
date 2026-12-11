// tests/test_debris_pieces.mjs -- which kind of piece a fragment is drawn as (collection D1, debris; data/debrispieces.js,
// tools/blender/debris_fragments.py, registry/models.yaml `debris-*`, scene/models.js TUMBLE_RATES).
//
// Holds: every piece has its file on disk and its registry row (kind illustrative, built here, a credit); a fragment's
// route is the same on every call and generic (the card says "the kind of thing"); a stage's fragments draw stage pieces
// and a satellite's draw satellite pieces; many fragments are many different pieces; nothing but klass `debris` is routed
// here; the route sits behind every named route (a named piece of debris keeps its own file); a fragment tumbles about any
// axis inside its range and a stage inside the measured range of rocket bodies.
//
//   node tests/test_debris_pieces.mjs
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { existsSync, readFileSync, statSync } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const JS = join(ROOT, 'site/js');
const DP = await import(join(JS, 'data/debrispieces.js'));
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };

// Files and rows.
const yaml = readFileSync(join(ROOT, 'registry/models.yaml'), 'utf8');
const credits = readFileSync(join(ROOT, 'CREDITS.md'), 'utf8');
for (const [id, p] of Object.entries(DP.DEBRIS_PIECES)) {
  const path = join(ROOT, 'site/models', p.file);
  check(existsSync(path), `${id}: no file site/models/${p.file}`);
  if (existsSync(path)) check(statSync(path).size < 40 * 1024, `${id}: ${p.file} is ${statSync(path).size} bytes; a fragment is a small file (under 40 kB)`);
  const row = yaml.split('\n').find((l) => l.includes(`id: debris-${id},`));
  check(!!row, `${id}: no registry/models.yaml row debris-${id}`);
  if (row) {
    check(row.includes(`file: site/models/${p.file}`), `${id}: the row names another file`);
    check(row.includes('kind: illustrative') && row.includes('origin: built') && row.includes('credit:'), `${id}: the row must be kind illustrative, origin built, with a credit`);
    check(row.includes('DebriSat'), `${id}: the row's credit must say what the kind of piece follows (DebriSat)`);
  }
  check(credits.includes('`' + p.file + '`'), `${id}: CREDITS.md has no row for ${p.file}`);
  check(p.sizeM > 0.05 && p.sizeM < 2, `${id}: sizeM ${p.sizeM} is not a tracked fragment's size (10 cm to about a metre)`);
}
for (const id of [...DP.PAYLOAD_POOL, ...DP.STAGE_POOL]) check(!!DP.DEBRIS_PIECES[id], `a pool names ${id}, which is no piece`);

// The route.
const rec = (norad, name = 'FENGYUN 1C DEB', klass = 'debris') => ({ id: `sat-${norad}`, klass, name, meta: { noradId: norad } });
const a = DP.debrisPieceFor(rec(31000));
const b = DP.debrisPieceFor(rec(31000));
check(a && a === b, 'the same fragment must get the same route on every call');
check(a && a.generic === true && a.build === 'piece' && a.axes === 'app' && a.colour === 'debris', 'a fragment route is generic, builds `piece`, has the app axes and the debris colour');
check(DP.debrisPieceFor(rec(25544, 'ISS (ZARYA)', 'satellite')) === null, 'a satellite is not routed as a fragment');
check(DP.debrisPieceFor(rec(16182, 'SL-16 R/B', 'rocket')) === null, 'a rocket body is not routed as a fragment');
check(DP.debrisPieceFor(null) === null, 'no record, no route');
// PAYLOADS ARE NEVER PIECES (the lead's review of #1612): a dead satellite keeps its satellite shape, a stage its stage, a whole
// object that came down its old shard; only a catalogued fragment gets a piece.
const { realModelFor } = await import(join(JS, 'scene/realmodels.js'));
const isPiece = (e) => !!(e && e.piece);
for (const [norad, name] of [[27386, 'ENVISAT'], [10967, 'SEASAT 1'], [6153, 'OAO 3'], [3597, 'OAO 2'], [5, 'VANGUARD 1'], [22675, 'COSMOS 2251'], [24946, 'IRIDIUM 33']]) {
  check(!isPiece(realModelFor({ id: `sat-${norad}`, name, klass: 'satellite', layer: 'debris-notable', meta: { noradId: norad, derelict: true } })), `${name} (a payload) must never be drawn as a fragment`);
  check(!isPiece(realModelFor({ id: `sat-${norad}`, name, klass: 'debris', layer: 'debris-notable', meta: { noradId: norad, derelict: true } })), `${name} (a derelict, even filed as debris) must never be drawn as a fragment`);
  check(!isPiece(realModelFor({ id: `cat-${norad}`, name, klass: 'debris', layer: 'debris-field', meta: { noradId: norad, objectType: 'PAY' } })), `${name} with object type PAY must never be drawn as a fragment`);
}
for (const [norad, name] of [[16182, 'SL-16 R/B'], [694, 'ATLAS CENTAUR 2'], [12139, 'SL-8 R/B']]) {
  check(!isPiece(realModelFor({ id: `sat-${norad}`, name, klass: 'rocket', layer: 'debris-notable', meta: { noradId: norad, derelict: true } })), `${name} (a spent stage) must never be drawn as a fragment`);
}
for (const name of ['SKYLAB', 'TIANGONG-1', 'COLUMBIA']) {
  check(DP.debrisPieceFor({ id: `re-${name}`, name, klass: 'debris', layer: 'reentries', meta: {} }) === null, `${name} on the re-entries layer is a whole object, not a fragment`);
}
check(isPiece(DP.debrisPieceFor({ id: 'cat-29716', name: '#29716', klass: 'debris', layer: 'debris-field', meta: { noradId: 29716 } })), 'a debris-field record (object type DEB, no name from its element set) is a fragment');
for (const name of ['FENGYUN 1C DEB', 'COSMOS 2251 DEB', 'IRIDIUM 33 DEB', 'COSMOS 1818 COOLANT', 'TITAN 3C TRANSTAGE DEB'])
  check(isPiece(DP.debrisPieceFor({ id: `x-${name}`, name, klass: 'debris', layer: 'active', meta: { noradId: 40000 } })), `${name} is a fragment by its name`);
const seenPayload = new Set(), seenStage = new Set();
for (let n = 30000; n < 30400; n += 1) {
  const p = DP.debrisPieceFor(rec(n));
  check(DP.PAYLOAD_POOL.includes(p.piece), `a satellite's fragment ${n} drew ${p.piece}, not a satellite piece`);
  seenPayload.add(p.piece);
  const s = DP.debrisPieceFor(rec(n, 'CZ-6A DEB'));
  check(DP.STAGE_POOL.includes(s.piece), `a stage's fragment ${n} drew ${s.piece}, not a stage piece`);
  seenStage.add(s.piece);
}
check(seenPayload.size === new Set(DP.PAYLOAD_POOL).size, `400 satellite fragments drew ${seenPayload.size} kinds of piece; every kind in the pool should appear`);
check(seenStage.size === new Set(DP.STAGE_POOL).size, `400 stage fragments drew ${seenStage.size} kinds of piece`);
for (const [name, stage] of [['SL-14 DEB', true], ['DELTA 1 DEB', true], ['THOR ABLESTAR DEB', true], ['BREEZE-M DEB', true], ['ATLAS 5 CENTAUR DEB', true],
  ['COSMOS 2251 DEB', false], ['SOYUZ-MS 22 DEB', false], ['PROGRESS-MS 20 DEB', false], ['VANGUARD 2 DEB', false], ['PROTON 4 DEB', false], ['SL-4 DEB', true], ['IRIDIUM 33 DEB', false], ['NOAA 16 DEB', false], ['FENGYUN 1C DEB', false], ['DMSP 5D-2 F13 DEB', false]]) {
  check(DP.fromStage(name) === stage, `${name}: fromStage should be ${stage}`);
}

// Behind every named route: realmodels.js asks debrisPieceFor only after its tables, so a named piece of debris keeps its file.
const rm = readFileSync(join(JS, 'scene/realmodels.js'), 'utf8');
const at = rm.indexOf("if (record.klass === 'debris') return debrisPieceFor(record);");
check(at > 0, 'realmodels.js must route klass debris to debrisPieceFor');
check(at > rm.indexOf('REAL_MODELS.named)') && at > rm.indexOf('REAL_MODELS.norad[norad]'), 'the fragment route must come after the norad and named routes');

// The tumble.
const models = readFileSync(join(JS, 'scene/models.js'), 'utf8');
const rates = /export const TUMBLE_RATES = \{\s*stage: \{ minS: (\d+), maxS: (\d+), anyAxis: false \},\s*fragment: \{ minS: (\d+), maxS: (\d+), anyAxis: true \},/.exec(models);
check(!!rates, 'models.js TUMBLE_RATES: a stage (end over end) and a fragment (any axis)');
if (rates) {
  const [, s0, s1, f0, f1] = rates.map(Number);
  // Stromberg et al., AMOS 2023: SL-8 115 to 968 s, SL-16 78 to 520 s, CZ-4C 192 to 488 s; most rotating rocket bodies 50 to 150 s.
  check(s0 >= 10 && s1 <= 1000 && s0 < s1, `a stage's range ${s0}..${s1} s must sit inside the measured 11..968 s`);
  check(f1 <= s1 && f0 < f1 && f0 >= 1, `a fragment's range ${f0}..${f1} s must be faster than a stage's`);
}
// Not a strobe on a fast clock: the cap on drawn seconds per wall second scales with the period (internal #425's 90 s turn).
check(models.includes('TUMBLE_MAX_RATE * Math.min(1, tu.periodMs / 90000)'), 'the tumble cap must scale with the period, or a 5 s fragment strobes on a fast clock');
{
}
check(/function buildDebris[\s\S]{0,700}userData\.attitude = 'tumble'[\s\S]{0,120}tumbleKind = 'fragment'/.test(models), 'buildDebris must tumble as a fragment');
check(/debris: \{ default: buildDebris, piece: buildDebris \}/.test(models), 'the debris row must have the `piece` variant the route builds');
const heroes = readFileSync(join(JS, 'scene/heroes.js'), 'utf8');
check(heroes.includes('clone.userData.tumbleKind = entry.obj.userData.tumbleKind'), 'a fragment file must keep tumbling as a fragment when it replaces the shard');

if (problems.length) {
  console.error(problems.map((p) => `FAIL ${p}`).join('\n'));
  process.exit(1);
}
console.log('ok: debris pieces');
