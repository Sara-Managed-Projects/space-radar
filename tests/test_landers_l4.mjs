// Batch layers-4 (2026-12-21): the landers and probes on surfaces. Each file is on disc with a registry row, under the batch's cap of
// 20 000 triangles and 14 colours, the size its row cites, and worn by the records it was built for, and only by them:
//   * the sites.yaml rows (scene/realmodels.js bySite): Huygens, Luna 13, Luna 23 and Luna 24, each now its own file;
//   * the landing-sites rows (registry/landing-sites-1-5.yaml `model` and `model_name`, data/smalllists.js meta.route, off the first
//     visit): Luna 9, Venera 7 and 8, Venera 11 to 14, the VEGA landers, Beagle 2.
//   node tests/test_landers_l4.mjs
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };
const mod = (p) => import(pathToFileURL(join(ROOT, 'site/js', p)).href);

/** The triangles, the colours (one `own #hex` material each) and the bounding box of one of this project's binary glTF files. */
function glbFacts(path) {
  const b = readFileSync(path);
  const jsonLen = b.readUInt32LE(12);
  const doc = JSON.parse(b.subarray(20, 20 + jsonLen).toString('utf8'));
  let tris = 0;
  const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
  // the node translations (one part node, then role nodes under it): a position accessor's min/max plus its node's offsets
  const offset = new Map();
  // (meshopt quantizes positions: a node's scale and translation, and a normalized accessor's integer range, bring them back to metres)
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
        const a = unq(pos, pos.min[k]) * sc[k] + o[k], b = unq(pos, pos.max[k]) * sc[k] + o[k];
        lo[k] = Math.min(lo[k], a, b); hi[k] = Math.max(hi[k], a, b);
      }
    }
  });
  const colours = new Set((doc.materials || []).map((m) => m.name));
  return { tris, colours: colours.size, lo, hi };
}

// file, the record ids that wear it, and a size the file must show (metres, within 12 %): [axis, what, published or OURS]
const FILES = {
  'huygens.glb': { sites: ['huygens'], span: [['x', 1.3, 'the descent module, 1.3 m across (cited)', 0.66]] },
  'luna-13.glb': { sites: ['luna-13'] },
  'luna-24.glb': { sites: ['luna-24'] },
  'luna-23.glb': { sites: ['luna-23'] },
  'luna-9.glb': { landing: ['moon-luna-9'] },
  'venera-7.glb': { landing: ['venera-7', 'venera-8'], span: [['x', 1.0, 'the capsule, 1 m (cited, the 3MV family)', 0.5]] },
  'venera-13.glb': { landing: ['venera-13', 'venera-14'] },
  'vega.glb': { landing: ['vega-1', 'vega-2'], span: [['x', 2.2, 'the drag plate, 2.2 m (the venera-9 row)', 1.1]] },
  'beagle-2.glb': { landing: ['beagle-2'] },
};
const yaml = readFileSync(join(ROOT, 'registry/models.yaml'), 'utf8');
for (const [file, want] of Object.entries(FILES)) {
  const path = join(ROOT, 'site/models', file);
  if (!existsSync(path)) { check(false, `${file} is not on disc`); continue; }
  const row = new RegExp(`^  - \\{id: [\\w-]+, file: site/models/${file.replace('.', '\\.')}, kb: (\\d+), budget_tris: (\\d+), class: site, kind: built-from-dimensions,`, 'm').exec(yaml);
  check(!!row, `${file}: a registry/models.yaml row, class site, built from dimensions`);
  const f = glbFacts(path);
  check(f.tris <= 20000, `${file}: ${f.tris} triangles, over the batch's cap of 20 000`);
  if (row) check(f.tris <= Number(row[2]), `${file}: ${f.tris} triangles, over its row's budget_tris ${row[2]}`);
  check(f.colours <= 14, `${file}: ${f.colours} colours, over 14 (each a draw call)`);
  check(f.lo[1] > -0.06, `${file}: its lowest point is ${f.lo[1].toFixed(3)} m, under the ground it stands on`);
  for (const [ax, m, what, half] of want.span || []) {
    const k = 'xyz'.indexOf(ax);
    // the half-width from the middle of the body (the file's origin) out along the axis, the nearer side: no smaller than the cited size
    // less 12 %, and no more than a quarter over it (a horn, a strap or a stud stands out from the body)
    const r = Math.min(Math.abs(f.lo[k]), Math.abs(f.hi[k]));
    check((r > half * 0.88 && r < half * 1.25) || Math.abs((f.hi[k] - f.lo[k]) - m) / m < 0.12, `${file}: ${what}, and the file measures ${(f.hi[k] - f.lo[k]).toFixed(2)} m (half ${r.toFixed(2)})`);
  }
}

// the sites.yaml rows: each wears its own file, built from dimensions, and is no longer a stand-in
const { REAL_MODELS, realModelFor } = await mod('scene/realmodels.js');
for (const [file, want] of Object.entries(FILES)) {
  for (const id of want.sites || []) {
    const e = REAL_MODELS.bySite[id];
    check(e && e.file === file && e.made === 'dimensions' && !e.generic && e.build === 'lander', `${id}: bySite wears ${file}, made from dimensions, not a stand-in (${JSON.stringify(e)})`);
  }
}
check(REAL_MODELS.bySite['luna-16'].file === 'luna-16.glb' && REAL_MODELS.bySite['luna-20'].file === 'luna-16.glb', 'Luna 16 and 20 keep the Ye-8-5 file');

// the landing-sites rows: drawn, routed through their own meta.route to the file their registry row names, named, and nothing else is
const { landingRecords } = await mod('data/smalllists.js');
const rec = landingRecords(JSON.parse(readFileSync(join(ROOT, 'site/data/lists/landing-sites.json'), 'utf8')));
const wear = new Map();
for (const [file, want] of Object.entries(FILES)) for (const id of want.landing || []) wear.set(id, file);
wear.set('venera-11', 'venera-9.glb');
wear.set('venera-12', 'venera-9.glb');
for (const [id, file] of wear) {
  const r = rec.find((x) => x.id === id);
  if (!r) { check(false, `${id} is not a landing-sites record`); continue; }
  const e = realModelFor(r);
  check(r.meta.drawn === true && r.meta.markOnly === false, `${id}: drawn, not only marked`);
  check(e && e.file === file && e.made === 'dimensions' && e.build === 'lander' && /\w/.test(e.name || ''), `${id}: wears ${file} under a name of its own (${JSON.stringify(e)})`);
}
// layers-9 (tests/test_ground_l9.mjs) routes three more: the Luna 17 and 21 landing stages and the Pioneer Venus Day Probe
const LATER = new Set(['moon-luna-17', 'moon-luna-21', 'pioneer-venus-day']);
const routed = rec.filter((r) => r.meta.route && !LATER.has(r.id)).map((r) => r.id).sort();
check(routed.join() === [...wear.keys()].sort().join(), `only the rows this batch drew carry a route (${routed.join()})`);
// what differs is said: Venera 8's capsule is Venera 7's design, Venera 11 and 12 are Venera 9's, Beagle 2 is partly open
const nameOf = (id) => realModelFor(rec.find((x) => x.id === id)).name;
check(/Venera 7's design/.test(nameOf('venera-8')) && /Venera 9's design/.test(nameOf('venera-11')) && /on its side/.test(nameOf('venera-7')), 'the Venera names say whose design each wears, and that Venera 7 probably lay on its side');
check(/two of its four arrays open/.test(nameOf('beagle-2')), 'Beagle 2 is named as partly opened');
check(/heat shield gone/.test(REAL_MODELS.bySite.huygens.name), "Huygens's name says its heat shield is not there");
// no other record of the list is caught by the new files: the Venus descents and the Pioneer Venus probes stay marks
for (const id of ['venera-4', 'venera-5', 'venera-6', 'pioneer-venus-night', 'mars-2', 'schiaparelli']) {
  const r = rec.find((x) => x.id === id);
  check(r && !r.meta.drawn && !r.meta.route, `${id} stays a mark`);
}

// layers-18: a lander's route names the drawing, not the site (scene/realmodels.js routeTitle). Every routed landing-sites row is titled,
// labelled and carded by its own row name ("Luna 17 landing site", not "Luna 17's landing stage, Lunokhod 1 gone…"), and its card's
// drawing line still names the model. The same for the two sites.yaml landers with no `displayName` of their own, Luna 13 and Huygens.
const { routeTitle } = await mod('scene/realmodels.js');
const { labelName } = await mod('ui/labels.js');
const { displayName: cardName } = await mod('ui/cardfacts.js');
const { drawingLine } = await mod('ui/cards.js');
const { handKeptSites } = await mod('data/sample.js');
const titled = [...rec.filter((r) => r.meta.route), ...handKeptSites().filter((r) => ['luna-13', 'huygens'].includes(r.id))];
check(titled.length >= 15, `the routed landing-sites rows and Luna 13 and Huygens are all checked (${titled.length})`);
for (const r of titled) {
  const e = realModelFor(r);
  const want = r.meta.displayName || r.name;
  check(e && routeTitle(e) === '' && labelName(r) === want && cardName(r) === want, `${r.id}: label and card title are its own name "${want}" (label "${labelName(r)}", card "${cardName(r)}")`);
  check(e && drawingLine(r, Date.UTC(2026, 11, 22)).includes(`drawn as ${e.name}`), `${r.id}: its card still says it is drawn as "${e && e.name}"`);
}

if (problems.length) { console.error('landers layers-4 FAILED:\n  ' + problems.join('\n  ')); process.exit(1); }
console.log(`landers layers-4 ok: ${Object.keys(FILES).length} files under 20 000 triangles and 14 colours, ${wear.size} landing-sites rows and 4 sites worn by them`);
