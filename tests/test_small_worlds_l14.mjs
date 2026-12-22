// tests/test_small_worlds_l14.mjs -- small worlds at their published three axes (models/layers-14).
//
//   node tests/test_small_worlds_l14.mjs
//
// 1. Every row of data/smallaxes.js is a build with no file, klass-gated, with three positive axes (longest first), a grey, and a card
//    sentence in English and in each of the ten languages; realmodels.js names none of them itself (the table is off the boot graph).
// 2. Each moon's record in site/data/moons.json (buildMoons, the moons layer) takes its row once scene/sourcedtables.js is in, and
//    nothing else does: an asteroid, a craft or a comet with the same word keeps its own route. The moons with no three axes published
//    (Himalia, Anthe, Hippocamp, Nereid, Perdita, Mab, Cupid) keep the kind data/smallbodies.js gives them.
// 3. scene/models.js draws each at exactly its axes' proportions, one unit long, in one mesh and one material on the smooth ramp, 2 000
//    triangles, a closed surface (every edge shared by two faces); Kerberos has a waist between its two lobes, a single lump has none.
// 4. The card says what is measured and what is ours: the size and proportions, the surface is ours; for the Uranian moons the depth
//    is taken as the width; Kerberos's two lobes; ʻOumuamua's shape is inferred from its light curve, not seen, and the record's old
//    departure (about the potato drawn before) is not printed. 2I and 3I are unchanged.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const problems = [];
const check = (ok, what) => { if (!ok) problems.push(what); };
const imp = (p) => import(pathToFileURL(join(ROOT, p)).href);

const { REAL_MODELS, realModelFor } = await imp('site/js/scene/realmodels.js');
const { SMALL_AXES } = await imp('site/js/data/smallaxes.js');
const keys = Object.keys(SMALL_AXES);
check(keys.length >= 29, `data/smallaxes.js has its rows (${keys.length})`);

// 1
const LANGS = ['ar', 'de', 'es', 'fr', 'he', 'hi', 'pt', 'ru', 'uk', 'zh'];
const later = readFileSync(join(ROOT, 'site/js/copy/en.later.js'), 'utf8');
const section = later.slice(later.indexOf('objectSeenLater: {'));
const enBlock = section.slice(0, section.indexOf('\n  },'));
const langBlocks = Object.fromEntries(LANGS.map((l) => {
  const s = readFileSync(join(ROOT, `site/js/copy/${l}.js`), 'utf8');
  const at = s.indexOf('COPY.objectSeenLater = {');
  return [l, at < 0 ? '' : s.slice(at, s.indexOf('\n};', at))];
}));
for (const [k, e] of Object.entries(SMALL_AXES)) {
  check(!Object.prototype.hasOwnProperty.call(REAL_MODELS.named, k), `scene/realmodels.js names ${k} itself: its route belongs in data/smallaxes.js, off the boot graph`);
  check(e.build === 'axes' && !e.file && e.world === true && e.colour === 'asteroid', `${k}: a build with no file, on the smooth ramp`);
  check(Array.isArray(e.klass) && e.klass.length === 1 && (e.klass[0] === 'moon' || (k === 'oumuamua' && e.klass[0] === 'asteroid')), `${k}: gated to its klass`);
  const a = e.axesKm;
  check(Array.isArray(a) && a.length === 3 && a.every((v) => Number.isFinite(v) && v > 0) && a[0] >= a[1] && a[1] >= a[2], `${k}: three positive axes, longest first (${a})`);
  check(/^#([0-9A-F]{2})\1\1$/.test(e.tint), `${k}: a neutral grey (${e.tint})`);
  check(!e.spin && !e.spinWords, `${k}: no pole is read for it, so it is drawn still and says nothing about turning`);
  check(new RegExp(`\\n\\s+${e.seen}: '`).test(enBlock), `${k}: seen '${e.seen}' has no sentence in copy/en.later.js objectSeenLater`);
  for (const l of LANGS) check(langBlocks[l].includes(`"${e.seen}": "`), `${k}: seen '${e.seen}' has no sentence in copy/${l}.js`);
}
for (const k of keys) check(!/\.glb/.test(JSON.stringify(SMALL_AXES[k])), `${k}: names no file`);

// 2
const { buildMoons } = await imp('site/js/data/moons.js');
const moons = buildMoons(JSON.parse(readFileSync(join(ROOT, 'site/data/moons.json'), 'utf8')));
const byName = new Map(moons.map((r) => [r.name, r]));
const before = new Map(moons.map((r) => [r.id, realModelFor(r)]));
await imp('site/js/scene/sourcedtables.js');
const MOONS = keys.filter((k) => k !== 'oumuamua');
for (const k of MOONS) {
  const rec = byName.get(SMALL_AXES[k].name);
  check(rec, `${SMALL_AXES[k].name} is a record of the moons layer`);
  if (!rec) continue;
  check(realModelFor(rec) === SMALL_AXES[k], `${rec.name} takes its row of data/smallaxes.js (${JSON.stringify(realModelFor(rec)).slice(0, 90)})`);
  check(before.get(rec.id) !== SMALL_AXES[k], `${rec.name} had no such route before the table was in`);
}
let routed = 0;
for (const r of moons) if (realModelFor(r) && realModelFor(r).build === 'axes') routed++;
check(routed === MOONS.length, `exactly the table's ${MOONS.length} moons are drawn at their axes (${routed})`);
for (const name of ['Himalia', 'Anthe', 'Hippocamp', 'Nereid', 'Perdita', 'Mab', 'Cupid']) {
  const rec = byName.get(name);
  const got = rec ? realModelFor(rec) : null;
  check(rec && got && got.build === 'smallbody' && got.generic === true, `${name} (no three axes published) keeps its kind of small body (${got && got.build})`);
}
for (const [name, klass, layer] of [['9 Metis', 'asteroid', 'asteroids'], ['3548 Eurybates', 'asteroid', 'asteroids'], ['PROTEUS', 'satellite', 'active'], ['Thebe', 'asteroid', 'asteroids'], ['C/2026 A1 (Hydra)', 'comet', 'comets'], ['1I/ʻOumuamua', 'comet', 'comets']]) {
  const got = realModelFor({ id: `t-${name}`, name, klass, layer, meta: {} });
  check(!got || got.build !== 'axes', `a ${klass} named ${name} takes a moon's row (${got && got.name})`);
}
const sample = await imp('site/js/data/sample.js');
const records = sample.farBodies().filter((r) => /^interstellar-/.test(String(r.id)));
const oumu = records.find((r) => r.id === 'interstellar-1i');
check(oumu, 'data/sample.js has 1I/ʻOumuamua');
const asRecord = (b) => b; // farBodies() gives the records the far-bodies layer draws
if (oumu) check(realModelFor(asRecord(oumu)) === SMALL_AXES.oumuamua, `ʻOumuamua takes its row (${JSON.stringify(realModelFor(asRecord(oumu))).slice(0, 80)})`);
for (const id of ['interstellar-2i', 'interstellar-3i']) {
  const b = records.find((r) => r.id === id);
  check(b && (!realModelFor(asRecord(b)) || realModelFor(asRecord(b)).build !== 'axes'), `${id} stays as it was`);
}

// 3
const M = await imp('site/js/scene/models.js');
check(M.MEASURED_AXES_DETAIL === 9, 'the sphere is a geodesic of detail 9 (2 000 triangles)');
function measure(obj) {
  const meshes = [];
  obj.traverse((n) => { if (n.isMesh) meshes.push(n); });
  const g = meshes[0] && meshes[0].geometry;
  return { meshes, g };
}
function boxOf(g) {
  g.computeBoundingBox();
  const b = g.boundingBox;
  return [b.max.x - b.min.x, b.max.y - b.min.y, b.max.z - b.min.z];
}
function closed(g) {
  const idx = g.index.array;
  const edges = new Map();
  for (let i = 0; i < idx.length; i += 3) {
    for (const [a, b] of [[idx[i], idx[i + 1]], [idx[i + 1], idx[i + 2]], [idx[i + 2], idx[i]]]) {
      const key = a < b ? `${a},${b}` : `${b},${a}`;
      edges.set(key, (edges.get(key) || 0) + 1);
    }
  }
  for (const n of edges.values()) if (n !== 2) return false;
  return true;
}
const recordFor = (k) => (k === 'oumuamua' ? asRecord(oumu) : byName.get(SMALL_AXES[k].name));
for (const k of keys) {
  const rec = recordFor(k);
  if (!rec) continue;
  const route = realModelFor(rec);
  const obj = M.modelFor(M.builderKlass(rec.klass, route.build), route.build, { record: rec });
  const { meshes, g } = measure(obj);
  check(meshes.length === 1 && obj.userData.materials.length === 1, `${k}: one mesh, one material (${meshes.length}, ${obj.userData.materials.length})`);
  if (!g) continue;
  const tris = g.index.count / 3;
  check(tris === 2000, `${k}: 2 000 triangles (${tris})`);
  check(closed(g), `${k}: a closed surface`);
  const box = boxOf(g);
  const a = route.axesKm;
  const want = [1, a[1] / a[0], a[2] / a[0]];
  check(box.every((v, i) => Math.abs(v - want[i]) < 1e-4), `${k}: drawn at its axes' proportions (${box.map((v) => v.toFixed(4))} against ${want.map((v) => v.toFixed(4))})`);
  const m = meshes[0].material;
  check(m.userData.kind === 'world' && `#${m.color.getHexString()}`.toUpperCase() === route.tint.toUpperCase(), `${k}: its grey on the world ramp (${m.userData.kind}, #${m.color.getHexString()})`);
  check(obj.userData.realSizeM === (route.ratioOnly ? 500 : a[0] * 1000), `${k}: its real size (${obj.userData.realSizeM} m)`);
  check(obj.userData.generic === false && obj.userData.variant === 'axes', `${k}: the axes build, not a fallback`);
}
// Kerberos's waist: the widest |y| near x = 0 is well under the widest near its bigger lobe's middle
function waist(g) {
  const p = g.attributes.position;
  const bins = new Array(21).fill(0);
  for (let i = 0; i < p.count; i++) {
    const b = Math.round((p.getX(i) + 0.5) * 20);
    bins[b] = Math.max(bins[b], Math.hypot(p.getY(i), p.getZ(i)));
  }
  return bins;
}
{
  const kb = M.modelFor('asteroid', 'axes', { record: byName.get('Kerberos') });
  const bins = waist(measure(kb).g);
  const neck = Math.min(...bins.slice(7, 15));
  const lobe = Math.max(...bins.slice(2, 9));
  check(neck < 0.8 * lobe, `Kerberos is two lobes with a waist between them (neck ${neck.toFixed(3)}, lobe ${lobe.toFixed(3)})`);
  const nx = M.modelFor('asteroid', 'axes', { record: byName.get('Nix') });
  const nb = waist(measure(nx).g);
  check(Math.min(...nb.slice(8, 13)) > 0.85 * Math.max(...nb.slice(8, 13)), 'Nix, one lump, has no waist');
  const a1 = measure(M.modelFor('asteroid', 'axes', { record: byName.get('Nix') })).g.attributes.position.array;
  const a2 = measure(nx).g.attributes.position.array;
  check(a1.length === a2.length && a1.every((v, i) => v === a2[i]), 'the same moon is the same rock every time (seeded by its id)');
}

// 4
const { drawingLine } = await imp('site/js/ui/cards.js');
const T = Date.UTC(2026, 9, 15);
const line = (rec) => String(drawingLine(rec, T) || '');
{
  const nix = line(byName.get('Nix'));
  check(nix.startsWith('drawn from published dimensions for Nix') && /measured size and proportions/.test(nix) && /surface is ours/.test(nix) && /way it faces/.test(nix),
    `Nix's card says its size and proportions are measured and its surface and the way it faces are ours: ${nix}`);
  const portia = line(byName.get('Portia'));
  check(/depth taken as its width/.test(portia), `Portia's card says its depth is taken as its width: ${portia}`);
  const kerberos = line(byName.get('Kerberos'));
  check(/two lobes New Horizons saw/.test(kerberos), `Kerberos's card names its two lobes: ${kerberos}`);
  const proteus = line(byName.get('Proteus'));
  check(proteus.startsWith('drawn from published dimensions for Proteus'), `Proteus's card names its measured axes: ${proteus}`);
  const himalia = line(byName.get('Himalia'));
  check(/the kind of thing/.test(himalia), `Himalia keeps its kind of thing: ${himalia}`);
  if (oumu) {
    const o = line(asRecord(oumu));
    check(/inferred from how its light rose and fell/.test(o) && /not seen/.test(o) && /100 and 1000 m/.test(o) && !/much longer or flatter than this/.test(o),
      `ʻOumuamua's card says its shape is inferred from its light curve, not seen, and drops the old departure: ${o}`);
  }
  for (const id of ['interstellar-2i', 'interstellar-3i']) {
    const b = records.find((r) => r.id === id);
    if (b) check(line(asRecord(b)).includes(String(b.meta.departure)), `${id}'s card still prints its own departure`);
  }
}

if (problems.length) {
  console.error(`small worlds (layers-14): ${problems.length} problem(s)\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log(`small worlds ok: ${MOONS.length} minor moons at their published three axes and ʻOumuamua at its light curve's proportions, each routed, drawn and worded`);
