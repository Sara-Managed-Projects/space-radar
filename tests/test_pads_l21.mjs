// Batch layers-21 (2026-12-23): the twenty pads in Launch Library's upcoming list of 2026-12-22 (layer ground-sites, `pad-ll2-<LL2 id>`)
// that were still the generic launch platform after layers-12.
//   * sixteen files built from dimensions (tools/pad-builder/) and two pad forms (tools/pad-builder/padform.py). Each file is on disc with
//     a registry row (class site; built from dimensions, or illustrative for a form), under its row's budget and 14 colours, the size its
//     row cites, never under the ground, its row `paid_ok: true` (our own shape) and its pictures credited with their licences;
//   * the routes (data/familyroutes.js PADS, off the first visit): each LL2 id is the pad Launch Library names, each wears its file with the
//     `made` its kind says, its own title, a name that says no rocket is drawn; an 'Unknown Pad' wears the kind of thing (`generic`) and
//     its card says so; scene/realmodels.js names none of the files.
//   node tests/test_pads_l21.mjs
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

// file -> [kind, the sizes it must show (metres, within 6 %): [axis, metres, what]]
const BD = 'built-from-dimensions', IL = 'illustrative';
const FILES = {
  'lc-39a-starship.glb': [BD, [['y', 146, 'the integration tower and its rod to 146 m (the FAA\'s catch tower "similar in appearance")']]],
  'slc-2w.glb': [BD, []],
  'lc-36.glb': [BD, [['y', 193, 'the lightning tower and its candlestick, 633 ft (published)']]],
  'ela-1.glb': [BD, []],
  'mahia-lc-1b.glb': [BD, []],
  'xichang-lc-3.glb': [BD, []],
  'jiuquan-la-94.glb': [BD, []],
  'jiuquan-lm-12.glb': [BD, []],
  'haiyang-ship.glb': [BD, [['x', 162.5, 'the ship 162.5 m long (published)'], ['z', 40, 'the ship 40 m wide (published)']]],
  'wenchang-clc-2.glb': [BD, []],
  'tanegashima-lp-2.glb': [BD, [['y', 75.5, 'the lightning towers 75.5 m (published)']]],
  'uchinoura-mu.glb': [BD, []],
  'kii.glb': [BD, []],
  'sdsc-flp.glb': [BD, []],
  'sdsc-slp.glb': [BD, [['y', 120, 'the four lightning towers 120 m (published)']]],
  'bowen-eris.glb': [BD, []],
  'cape-pad-form.glb': [IL, []],
  'wallops-pad-form.glb': [IL, []],
};
const yaml = readFileSync(join(ROOT, 'registry/models.yaml'), 'utf8');
const facts = {};
for (const [file, [kind, sizes]] of Object.entries(FILES)) {
  const path = join(ROOT, 'site/models', file);
  if (!existsSync(path)) { check(false, `${file} is not on disc`); continue; }
  const row = new RegExp(`^  - \\{id: ([\\w-]+), file: site/models/${file.replace('.', '\\.')}, kb: (\\d+), budget_tris: (\\d+), class: site, kind: ${kind},[^\\n]*$`, 'm').exec(yaml);
  check(!!row, `${file}: a registry/models.yaml row, class site, kind ${kind}`);
  const f = (facts[file] = glbFacts(path));
  if (row) {
    check(f.tris <= Number(row[3]), `${file}: ${f.tris} triangles, over its row's budget_tris ${row[3]}`);
    check(Math.abs(readFileSync(path).length / 1024 - Number(row[2])) <= 1, `${file}: its row says ${row[2]} kB`);
    check(/No mirror pass was run/.test(row[0]) && /Clean under tools\/stage-builder\/coplanar\.py/.test(row[0]), `${file}: its row says no mirror pass ran and the coplanar check is clean`);
    check(/paid_ok: true, paid_why: own\}$/.test(row[0]), `${file}: its row says it is our own shape (paid_ok: true, paid_why: own)`);
    check(/`pad-ll2-\d+`/.test(row[0]), `${file}: its row names the Launch Library pad that wears it`);
    check(!/skyrocket\.de|eoportal/i.test(row[0]), `${file}: its row cites no source the project does not use`);
    if (kind === BD) {
      check(/OURS/.test(row[0]) && /read: 2026-12-23/.test(row[0]), `${file}: its row marks what is ours and when its sources were read`);
      // every picture cited carries its licence; a picture that is not open-licensed is not cited at all
      for (const m of row[0].matchAll(/\{use: [^{}]*?url: "([^"]+)", licence: "([^"]+)"/g)) {
        check(/CC BY|Public domain|GODL-India|open government data/.test(m[2]), `${file}: ${m[1]} is cited with an open licence (${m[2]})`);
      }
    } else {
      check(/NO PICTURE OF THIS PAD IS PUBLIC/.test(row[0]) && /OURS/.test(row[0]), `${file}: the form's row says no picture is public and its sizes are ours`);
    }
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
const batch = credits.slice(credits.indexOf('## 3b-layers-21.'), credits.indexOf('<!-- layers-21: end -->', credits.indexOf('## 3b-layers-21.')));
check(batch.length > 100, 'CREDITS.md has the batch');
for (const file of Object.keys(FILES)) check(batch.includes('`' + file + '`'), `CREDITS.md's batch names ${file}`);

// The routes. Each LL2 id with the name Launch Library gives its pad (the upcoming list of 2026-12-22) and how it is made:
// D its own file from dimensions, G a pad of the same kind's file (generic), F a form (generic)
const WANT = {
  203: ['lc-39a-starship.glb', 'Launch Complex 39A Starship Pad', 'D'], 39: ['slc-2w.glb', 'Space Launch Complex 2W', 'D'],
  121: ['lc-36.glb', 'Launch Complex 36A', 'D'], 34: ['ela-1.glb', 'Ariane Launch Area 1 (ELV)', 'D'],
  185: ['mahia-lc-1b.glb', 'Rocket Lab Launch Complex 1B', 'D'], 66: ['xichang-lc-3.glb', 'Launch Complex 3 (LC-3/LA-1)', 'D'],
  22: ['jiuquan-la-94.glb', 'Launch Area 94 (SLS-2 / 603)', 'D'], 247: ['jiuquan-lm-12.glb', 'Long March 12 series Pad', 'D'],
  89: ['haiyang-ship.glb', 'Haiyang offshore launch location', 'D'], 219: ['wenchang-clc-2.glb', 'Commercial LC-2', 'D'],
  209: ['tanegashima-lp-2.glb', 'Yoshinobu Launch Complex LP-2', 'D'], 47: ['uchinoura-mu.glb', 'Mu Center', 'D'],
  220: ['kii.glb', 'Space One Launch Pad', 'D'], 50: ['sdsc-flp.glb', 'Satish Dhawan Space Centre First Launch Pad', 'D'],
  82: ['sdsc-slp.glb', 'Satish Dhawan Space Centre Second Launch Pad', 'D'], 238: ['bowen-eris.glb', 'Eris Pad', 'D'],
  210: ['mahia-lc-1b.glb', 'Unknown Pad', 'G'], 48: ['baikonur-site-1.glb', 'Unknown Pad', 'G'],
  72: ['cape-pad-form.glb', 'Unknown Pad', 'F'], 177: ['wallops-pad-form.glb', 'Unknown Pad', 'F'],
};
const RM = await mod('scene/realmodels.js');
const { parseLaunches } = await mod('data/parsers.js');
const C = await mod('ui/cards.js');
await (await mod('scene/sourcedtables.js')).familyRoutesReady;
const { PADS } = await mod('data/familyroutes.js');
check(PADS.length === 26, `${PADS.length} pad rows, want 26 (layers-12's six and these twenty)`);
check(new Set(PADS.map((r) => r[1])).size === PADS.length, 'no LL2 id has two rows');
const fixture = parseLaunches(JSON.parse(readFileSync(join(ROOT, 'tests/fixtures/harvest/ll2_previous.json'), 'utf8')));
const fixturePads = new Map(fixture.pads.map((p) => [p.meta.ll2Id, p]));
const padRec = (n) => ({ id: `pad-ll2-${n}`, name: 'x', klass: 'site', layer: 'ground-sites', meta: { siteKind: 'pad', ll2Id: n } });
for (const [n, [file, ll2Name, how]] of Object.entries(WANT)) {
  const e = RM.REAL_MODELS.bySite[`pad-ll2-${n}`];
  const made = how === 'F' ? 'form' : 'dimensions';
  check(e && e.file === file && e.colour === 'site' && e.made === made && !!e.generic === (how !== 'D'), `pad-ll2-${n} (${ll2Name}) wears ${file}, made ${made}${how === 'D' ? '' : ', generic'} (${JSON.stringify(e)})`);
  check(e && e.arrive && e.arrive.spans > 0 && e.spanM > 0, `pad-ll2-${n}: met low at its own size`);
  check(e && e.displayName && RM.routeTitle(e) === e.displayName && !/no rocket/.test(e.displayName), `pad-ll2-${n}: titled by its own name, not by the card's ("${e && e.displayName}")`);
  check(e && /no rocket/.test(e.name), `pad-ll2-${n}: its name says no rocket is drawn ("${e && e.name}")`);
  if (how !== 'D') check(e && /Launch Library does not say which pad/.test(e.name), `pad-ll2-${n}: an unnamed pad's name says Launch Library does not say which ("${e && e.name}")`);
  const f = facts[file] || (existsSync(join(ROOT, 'site/models', file)) ? glbFacts(join(ROOT, 'site/models', file)) : null);
  if (e && f) check(Math.abs(e.spanM - Math.max(...f.hi.map((h, k) => h - f.lo[k]))) <= 1, `pad-ll2-${n}: spanM ${e.spanM} is ${file}'s largest side`);
  check(RM.realModelFor(padRec(Number(n))) === e, `realModelFor(pad-ll2-${n}) is its route`);
  const line = C.drawingLine(padRec(Number(n))) || '';
  if (how === 'D') check(/published dimensions/.test(line) && !/not this exact one/.test(line), `pad-ll2-${n}'s card says it is built from published dimensions: ${line}`);
  if (how === 'G') check(/not this exact one/.test(line), `pad-ll2-${n}'s card says it is the kind of thing: ${line}`);
  if (how === 'F') check(/illustrative form/.test(line) && /not this exact one/.test(line), `pad-ll2-${n}'s card says it is a form of the kind of thing: ${line}`);
  const p = fixturePads.get(Number(n));
  if (p) {
    check(p.meta.padName === ll2Name, `pad-ll2-${n} is "${ll2Name}" in the fixture (${p.meta.padName})`);
    check(p.id === `pad-ll2-${n}` && RM.realModelFor(p) === e, `the fixture's ${ll2Name} (data/parsers.js) wears ${file}`);
  }
}
// the Launch Library ids with a row are exactly layers-12's six and these twenty
const L12 = [87, 80, 29, 16, 67, 20];
check(PADS.every((r) => L12.includes(r[1]) || WANT[r[1]]), 'every PADS row is layers-12\'s or this batch\'s');
const other = RM.realModelFor(padRec(999));
check(other && other.file === 'pad.glb' && other.generic, 'a pad with no row keeps the generic platform');
// first-visit bytes: the pads' rows are not in scene/realmodels.js
const rm = readFileSync(join(ROOT, 'site/js/scene/realmodels.js'), 'utf8');
const named = Object.keys(FILES).filter((f) => rm.includes(f));
check(!named.length, `scene/realmodels.js names none of the new pad files (they are in data/familyroutes.js): ${named.join(', ')}`);
// the builders are in the tree, and build.sh knows each file
const build = readFileSync(join(ROOT, 'tools/pad-builder/build.sh'), 'utf8');
for (const file of Object.keys(FILES)) check(build.includes(file.replace('.glb', '')), `tools/pad-builder/build.sh builds ${file}`);

if (problems.length) { console.error('pads layers-21 FAILED:\n  ' + problems.join('\n  ')); process.exit(1); }
console.log(`pads layers-21 ok: ${Object.keys(FILES).length} files (16 built from dimensions, 2 forms), ${Object.keys(WANT).length} more Launch Library pads routed (${PADS.length} in all), no rocket on any`);
