// Batch layers-9 (2026-12-22): the ground objects that were still drawn generic or only as a mark. Each file is on disc with a registry
// row (class site, built from dimensions), under its row's budget and 14 colours, the size its row cites, and worn by the records it was
// built for, and only by them:
//   * the landing-sites rows (registry/landing-sites-1-5.yaml, data/smalllists.js meta.route, off the first visit): the Ye-8 landing stage
//     of Luna 17 and Luna 21 (`luna-17.glb`), the Pioneer Venus Day Probe (`pioneer-venus-small.glb`);
//   * the two pads that wore the generic launch platform (scene/realmodels.js bySite): Gagarin's Start (`baikonur-site-1.glb`) and
//     Space Launch Complex 40 (`slc-40.glb`), each at its own size (spanM, the file's largest side) and with no rocket.
//   node tests/test_ground_l9.mjs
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

// file -> the records that wear it, and the sizes it must show (metres, within 6 %): [axis, metres, what]
const FILES = {
  'luna-17.glb': { landing: ['moon-luna-17', 'moon-luna-21'], size: [['y', 1.36, "the platform's edge 1.36 m up (Luna 16's stage under it)"]] },
  'pioneer-venus-small.glb': { landing: ['pioneer-venus-day'], size: [['x', 0.76, 'the heat shield 0.76 m across (published: around 0.8 m)']] },
  'baikonur-site-1.glb': { site: 'baikonur-site-1', size: [['x', 287.7, 'the pit 250 m long and its embankment and towers (published 250 m)'], ['z', 161.4, 'the pit 100 m wide (published), the floodlight masts beyond it']] },
  'slc-40.glb': { site: 'spacex-slc-40', size: [['y', 112.1, 'the lightning masts to 112 m; the crew access tower 91.4 m (300 ft, published) under them']] },
};
const yaml = readFileSync(join(ROOT, 'registry/models.yaml'), 'utf8');
const facts = {};
for (const [file, want] of Object.entries(FILES)) {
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
  }
  check(f.colours <= 14, `${file}: ${f.colours} colours, over 14 (each a draw call)`);
  check(f.lo[1] > -0.15, `${file}: its lowest point is ${f.lo[1].toFixed(3)} m, under the ground it stands on`);
  for (const [ax, m, what] of want.size || []) {
    const k = 'xyz'.indexOf(ax);
    const got = f.hi[k] - f.lo[k];
    check(Math.abs(got - m) / m < 0.06, `${file}: ${what}; the file measures ${got.toFixed(2)} m along ${ax}`);
  }
}
check(/Gagarin's Start/.test(readFileSync(join(ROOT, 'CREDITS.md'), 'utf8')) && /3b-layers-9/.test(readFileSync(join(ROOT, 'CREDITS.md'), 'utf8')), 'CREDITS.md has the batch');

// the landing-sites rows: drawn, routed through their own meta.route, named for what differs
const { REAL_MODELS, realModelFor } = await mod('scene/realmodels.js');
const { landingRecords } = await mod('data/smalllists.js');
const rec = landingRecords(JSON.parse(readFileSync(join(ROOT, 'site/data/lists/landing-sites.json'), 'utf8')));
for (const [file, want] of Object.entries(FILES)) {
  for (const id of want.landing || []) {
    const r = rec.find((x) => x.id === id);
    if (!r) { check(false, `${id} is not a landing-sites record`); continue; }
    const e = realModelFor(r);
    check(r.meta.drawn === true && r.meta.markOnly === false, `${id}: drawn, not only marked`);
    check(e && e.file === file && e.made === 'dimensions' && e.build === 'lander' && !e.generic, `${id}: wears ${file} (${JSON.stringify(e)})`);
  }
}
const nameOf = (id) => realModelFor(rec.find((x) => x.id === id)).name;
check(/Lunokhod 1 gone/.test(nameOf('moon-luna-17')) && /not known/.test(nameOf('moon-luna-17')), "Luna 17's name says the rover is gone and that both pairs of ramps down is not known");
check(/Luna 17's design/.test(nameOf('moon-luna-21')) && /Lunokhod 2 gone/.test(nameOf('moon-luna-21')), "Luna 21's name says whose design it wears");
check(/upright/.test(nameOf('pioneer-venus-day')) && /not known/.test(nameOf('pioneer-venus-day')), "the Day Probe's name says it is drawn upright and how it came to rest is not known");
// the other Pioneer Venus probes, the Venus descents and the crashes stay marks; the rovers keep their own sites and files
for (const id of ['pioneer-venus-large', 'pioneer-venus-north', 'pioneer-venus-night', 'venera-4', 'mars-2', 'moon-luna-15']) {
  const r = rec.find((x) => x.id === id);
  check(r && !r.meta.drawn && !r.meta.route, `${id} stays a mark`);
}
check(REAL_MODELS.bySite['lunokhod-1'].file === 'lunokhod-1.glb' && REAL_MODELS.bySite['lunokhod-2'].file === 'lunokhod-2.glb', 'the Lunokhods keep their own files');

// the two pads: their own file, colour site (no vehicle), at the file's own size, made from dimensions; the generic pad stays the default
const { handKeptSites } = await mod('data/sample.js');
const sites = handKeptSites();
for (const [file, want] of Object.entries(FILES)) {
  if (!want.site) continue;
  const r = sites.find((x) => x.id === want.site);
  const e = REAL_MODELS.bySite[want.site];
  check(r && r.meta.siteKind === 'pad' && !r.meta.liftoffs, `${want.site}: a hand-kept pad with no liftoffs`);
  check(e && e.file === file && e.colour === 'site' && e.made === 'dimensions' && !e.generic && realModelFor(r) === e, `${want.site}: wears ${file} (${JSON.stringify(e)})`);
  const f = facts[file];
  if (e && f) check(Math.abs(e.spanM - Math.max(...f.hi.map((h, k) => h - f.lo[k]))) <= 1, `${want.site}: spanM ${e.spanM} is the file's largest side`);
  check(e && e.arrive && e.arrive.spans > 0, `${want.site}: met low, as the other ground sites are`);
}
check(/45 m pit drawn 4 m deep/.test(REAL_MODELS.bySite['baikonur-site-1'].name), "Gagarin's Start's name says the pit is drawn shallow");
check(/no rocket/.test(REAL_MODELS.bySite['spacex-slc-40'].name) && /no hangar/.test(REAL_MODELS.bySite['spacex-slc-40'].name), "SLC-40's name says what is not drawn");
check(REAL_MODELS.bySiteClass.pad.file === 'pad.glb' && REAL_MODELS.bySiteClass.pad.generic, 'every other pad keeps the generic launch platform');
// first-visit bytes: the two pad rows are the only routing this batch adds to scene/realmodels.js
const rm = readFileSync(join(ROOT, 'site/js/scene/realmodels.js'), 'utf8');
check((rm.match(/layers-9/g) || []).length === 1, 'scene/realmodels.js carries one layers-9 block');

if (problems.length) { console.error('ground layers-9 FAILED:\n  ' + problems.join('\n  ')); process.exit(1); }
console.log(`ground layers-9 ok: ${Object.keys(FILES).length} files, 3 landing-sites rows and 2 pads worn by them`);
