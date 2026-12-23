// Batch layers-12 (2026-12-22): Launch Library's pads (layer ground-sites, `pad-ll2-<LL2 id>`) that wear a file of their own, and four
// cards that said "the kind of thing" about a file that is the thing's own design.
//   * four pads built from dimensions (tools/pad-builder/): LC-39A, SLC-41, SLC-4E, ELA-4. Each file is on disc with a registry row
//     (class site, built from dimensions), under its row's budget and 14 colours, the size its row cites, never under the ground;
//   * the routes (data/familyroutes.js PADS, off the first visit, filled into scene/realmodels.js bySite): each LL2 id is the pad its
//     row names, each pad wears its file with `made: 'dimensions'`, its own title and a name that says what is not drawn; SLC-40 and
//     Baikonur 31/6 wear layers-9's files; every other pad keeps the generic platform; scene/heroes.js holds a pad's file until the
//     table is in;
//   * DSS-14, DSS-43 and DSS-63 wear NASA's 70 m antenna as their own design, Spirit wears NASA's MER as its own design: not `generic`,
//     and their cards say "a published model"; a dish of another kind still says "the kind of thing".
//   node tests/test_pads_l12.mjs
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };
const mod = (p) => import(pathToFileURL(join(ROOT, 'site/js', p)).href);

/** The triangles, the colours and the bounding box of one of this project's binary glTF files. */
function glbFacts(path) {
  const b = readFileSync(path);
  const doc = JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12)).toString('utf8'));
  let tris = 0;
  const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
  const offset = new Map();
  const walk = (i, t, sc) => {
    const n = doc.nodes[i];
    const s2 = sc.map((v, k) => v * ((n.scale || [1, 1, 1])[k]));
    const tt = t.map((v, k) => v + sc[k] * ((n.translation || [0, 0, 0])[k]));
    if (n.mesh != null) offset.set(n.mesh, [tt, s2]);
    for (const c of n.children || []) walk(c, tt, s2);
  };
  for (const s of doc.scenes || []) for (const i of s.nodes || []) walk(i, [0, 0, 0], [1, 1, 1]);
  const unq = (acc, v) => (acc.normalized ? v / ({ 5120: 127, 5121: 255, 5122: 32767, 5123: 65535 }[acc.componentType] || 1) : v);
  (doc.meshes || []).forEach((m, mi) => {
    for (const p of m.primitives) {
      const pos = doc.accessors[p.attributes.POSITION];
      const idx = p.indices != null ? doc.accessors[p.indices] : null;
      tris += Math.floor((idx ? idx.count : pos.count) / 3);
      const [o, sc] = offset.get(mi) || [[0, 0, 0], [1, 1, 1]];
      for (let k = 0; k < 3; k++) {
        const a = unq(pos, pos.min[k]) * sc[k] + o[k], c = unq(pos, pos.max[k]) * sc[k] + o[k];
        lo[k] = Math.min(lo[k], a, c); hi[k] = Math.max(hi[k], a, c);
      }
    }
  });
  return { tris, colours: new Set((doc.materials || []).map((m) => m.name)).size, lo, hi };
}

// file -> the sizes it must show (metres, within 6 %): [axis, metres, what]
const FILES = {
  'lc-39a.glb': [['y', 116.9, 'the mast\'s tip 105.8 m (347 ft, published) over the hardstand, 11 m up its mound']],
  'slc-41.glb': [['y', 100.1, 'the lightning masts to 100 m; the crew access tower 61 m (200 ft, published) under them']],
  'slc-4e.glb': [['x', 122.2, 'the deck and banks along the erector, 70 m long (a Falcon 9, published)']],
  'ela-4.glb': [['y', 96.3, 'the lightning masts to 96 m; the gantry 90 m (published) on its bogies, the water tower 92 m (published)']],
};
const yaml = readFileSync(join(ROOT, 'registry/models.yaml'), 'utf8');
const facts = {};
for (const [file, sizes] of Object.entries(FILES)) {
  const path = join(ROOT, 'site/models', file);
  if (!existsSync(path)) { check(false, `${file} is not on disc`); continue; }
  const row = new RegExp(`^  - \\{id: ([\\w-]+), file: site/models/${file.replace('.', '\\.')}, kb: (\\d+), budget_tris: (\\d+), class: site, kind: built-from-dimensions,[^\\n]*$`, 'm').exec(yaml);
  check(!!row, `${file}: a registry/models.yaml row, class site, built from dimensions`);
  const f = (facts[file] = glbFacts(path));
  if (row) {
    check(f.tris <= Number(row[3]), `${file}: ${f.tris} triangles, over its row's budget_tris ${row[3]}`);
    check(Math.abs(readFileSync(path).length / 1024 - Number(row[2])) <= 1, `${file}: its row says ${row[2]} kB`);
    check(/No mirror pass was run/.test(row[0]) && /Clean under tools\/stage-builder\/coplanar\.py/.test(row[0]), `${file}: its row says no mirror pass ran and the coplanar check is clean`);
    check(/OURS/.test(row[0]) && /read: 2026-12-22/.test(row[0]), `${file}: its row marks what is ours and when its sources were read`);
    check(/`pad-ll2-\d+`/.test(row[0]), `${file}: its row names the Launch Library pad that wears it`);
  }
  check(f.colours <= 14, `${file}: ${f.colours} colours, over 14 (each a draw call)`);
  check(f.lo[1] > -0.15, `${file}: its lowest point is ${f.lo[1].toFixed(3)} m, under the ground it stands on`);
  for (const [ax, m, what] of sizes) {
    const k = 'xyz'.indexOf(ax);
    const got = f.hi[k] - f.lo[k];
    check(Math.abs(got - m) / m < 0.06, `${file}: ${what}; the file measures ${got.toFixed(2)} m along ${ax}`);
  }
}
const credits = readFileSync(join(ROOT, 'CREDITS.md'), 'utf8');
check(/3b-layers-12/.test(credits) && /ELA-4/.test(credits), 'CREDITS.md has the batch');

// The routes. Each LL2 id with the name Launch Library gives its pad (the upcoming list of 2026-12-22; the fixture where it has the pad).
const WANT = { 87: ['lc-39a.glb', 'Launch Complex 39A'], 80: ['slc-40.glb', 'Space Launch Complex 40'], 29: ['slc-41.glb', 'Space Launch Complex 41'],
  16: ['slc-4e.glb', 'Space Launch Complex 4E'], 67: ['ela-4.glb', 'Ariane Launch Area 4'], 20: ['baikonur-site-1.glb', '31/6'] };
const RM = await mod('scene/realmodels.js');
const { parseLaunches } = await mod('data/parsers.js');
const padRec = (n) => ({ id: `pad-ll2-${n}`, name: 'x', klass: 'site', layer: 'ground-sites', meta: { siteKind: 'pad', ll2Id: n } });
check(!RM.familyRoutesIn() && RM.realModelFor(padRec(87)).file === 'pad.glb', 'before the table is in, a pad is the generic platform (and scene/heroes.js holds it)');
await (await mod('scene/sourcedtables.js')).familyRoutesReady;
const { PADS } = await mod('data/familyroutes.js');
// layers-21 added more rows (tests/test_pads_l21.mjs): these six are still in the table
for (const n of Object.keys(WANT)) check(PADS.some((r) => r[1] === Number(n)), `pad ${n} has a row in PADS`);
const fixture = parseLaunches(JSON.parse(readFileSync(join(ROOT, 'tests/fixtures/harvest/ll2_previous.json'), 'utf8')));
const fixturePads = new Map(fixture.pads.map((p) => [p.meta.ll2Id, p]));
for (const [n, [file, ll2Name]] of Object.entries(WANT)) {
  const e = RM.REAL_MODELS.bySite[`pad-ll2-${n}`];
  check(e && e.file === file && e.colour === 'site' && e.made === 'dimensions' && !e.generic, `pad-ll2-${n} (${ll2Name}) wears ${file} (${JSON.stringify(e)})`);
  check(e && e.arrive && e.arrive.spans > 0 && e.spanM > 0, `pad-ll2-${n}: met low at its own size`);
  check(e && e.displayName && RM.routeTitle(e) === e.displayName && !/no rocket/.test(e.displayName), `pad-ll2-${n}: titled by its own name, not by the card's ("${e && e.displayName}")`);
  check(e && /no rocket|not drawn/.test(e.name), `pad-ll2-${n}: its name says what is not drawn ("${e && e.name}")`);
  const f = facts[file];
  if (e && f) check(Math.abs(e.spanM - Math.max(...f.hi.map((h, k) => h - f.lo[k]))) <= 1, `pad-ll2-${n}: spanM ${e.spanM} is ${file}'s largest side`);
  const p = fixturePads.get(Number(n));
  if (p) {
    check(p.meta.padName === ll2Name, `pad-ll2-${n} is "${ll2Name}" in the fixture (${p.meta.padName})`);
    check(p.id === `pad-ll2-${n}` && RM.realModelFor(p) === e, `the fixture's ${ll2Name} (data/parsers.js) wears ${file}`);
  }
}
const slc40 = RM.REAL_MODELS.bySite['spacex-slc-40'];
check(RM.REAL_MODELS.bySite['pad-ll2-80'].name === slc40.name && RM.REAL_MODELS.bySite['pad-ll2-80'].spanM === slc40.spanM, 'Launch Library\'s SLC-40 says what the hand-kept SLC-40 says');
check(/Site 31\/6 was built after/.test(RM.REAL_MODELS.bySite['pad-ll2-20'].name) && /not drawn/.test(RM.REAL_MODELS.bySite['pad-ll2-20'].name), '31/6 says it is drawn as the pad it was built after, and what of its own is not drawn');
check(/crew access arm gone/.test(RM.REAL_MODELS.bySite['pad-ll2-87'].name), 'LC-39A says its crew access arm is gone');
check(/drawn shallow/.test(RM.REAL_MODELS.bySite['pad-ll2-67'].name), 'ELA-4 says its trenches are drawn shallow');
const other = RM.realModelFor(padRec(999)); // 39 (SLC-2W) has a file of its own since layers-21
check(other && other.file === 'pad.glb' && other.generic, 'every other pad keeps the generic platform');
// the hand-kept 39A keeps its Saturn V, and the two layers-9 pads keep their own names as titles
check(RM.REAL_MODELS.bySite['saturn-v-lc-39a'].file === 'saturn-v.glb', 'the hand-kept LC-39A keeps its Saturn V');
check(RM.routeTitle(slc40) === 'Space Launch Complex 40, Cape Canaveral (Falcon 9)' && RM.routeTitle(RM.REAL_MODELS.bySite['baikonur-site-1']) === "Baikonur Site 1, Gagarin's Start", 'the two layers-9 pads are titled by their sites.yaml names, not their cards\'');
// scene/heroes.js: a Launch Library pad's file waits for the table
const heroes = readFileSync(join(ROOT, 'site/js/scene/heroes.js'), 'utf8');
check(/const padWait = !familyRoutesIn\(\) && record\.meta && record\.meta\.ll2Id != null;/.test(heroes) && /if \(early && early\.file && !padWait\) upgradeTo\(early\);/.test(heroes)
  && /record\.meta\.noradId \|\| padWait/.test(heroes), 'scene/heroes.js holds a Launch Library pad\'s file until the table is in');
// first-visit bytes: the pads' rows are not in scene/realmodels.js
const rm = readFileSync(join(ROOT, 'site/js/scene/realmodels.js'), 'utf8');
check(!/(lc-39a|slc-41|slc-4e|ela-4)\.glb/.test(rm), 'scene/realmodels.js names none of the new pad files (they are in data/familyroutes.js)');

// The four label fixes: the cards say "a published model" of the design they are, not "the kind of thing".
const C = await mod('ui/cards.js');
const dish = (id) => ({ id, name: id, klass: 'site', layer: 'hand-kept-sites', siteClass: 'dish', meta: { siteKind: 'dish' } });
for (const id of ['dss-14', 'dss-43', 'dss-63']) {
  const e = RM.REAL_MODELS.bySite[id];
  check(e && e.file === 'dsn70.glb' && !e.generic && !e.made, `${id} wears NASA's 70 m antenna, not generic (${JSON.stringify(e)})`);
  const line = C.drawingLine(dish(id)) || '';
  check(/published model of a 70-metre Deep Space Network antenna/.test(line) && !/not this exact one/.test(line), `${id}'s card: ${line}`);
  check(RM.routeTitle(e) === '', `${id} keeps its own title`);
}
check(RM.REAL_MODELS.bySiteClass.dish.generic && /not this exact one/.test(C.drawingLine(dish('dss-99')) || ''), 'a dish of another kind still says the kind of thing');
const spirit = RM.REAL_MODELS.bySite.spirit;
check(spirit.file === 'mer.glb' && !spirit.generic && /Mars Exploration Rover/.test(spirit.name) && /Opportunity/.test(spirit.name) && RM.routeTitle(spirit) === '', `Spirit wears the MER as its own design, not generic (${JSON.stringify(spirit)})`);
const sline = C.drawingLine({ id: 'spirit', name: 'Spirit', klass: 'site', layer: 'hand-kept-sites', meta: { siteKind: 'rover', siteShape: 'rover' } }) || '';
check(/published model of a Mars Exploration Rover/.test(sline) && !/not this exact one/.test(sline), `Spirit's card: ${sline}`);

if (problems.length) { console.error('pads layers-12 FAILED:\n  ' + problems.join('\n  ')); process.exit(1); }
console.log(`pads layers-12 ok: ${Object.keys(FILES).length} files, ${PADS.length} Launch Library pads routed, 3 dishes and Spirit say a published model of their own design`);
