// debris-d1: REAL CATALOGUED FRAGMENTS, EACH DRAWN AS ITS KIND OF PIECE, AND ENVISAT AS ITSELF (collection D1, debris;
// data/debrispieces.js, tools/blender/debris_fragments.py).
//
// The debris field (all tracked debris, read from CelesTrak's whole catalogue; look.yml saves that file for this probe) is
// turned on, and for every kind of piece the first real fragment whose route is that kind is selected, from the breakups the
// lead asked for first (FENGYUN 1C DEB, COSMOS 2251 DEB, IRIDIUM 33 DEB) and, for the stage pieces, any stage's debris. A
// fragment in the Earth's shadow is passed over for the next one of its kind (they are drawn black there). Each is photographed
// as the app frames a selected object, twice a few seconds apart (it tumbles). Then Envisat, a dead satellite and not a
// fragment, is photographed as itself. On a ref without the pieces (main before D1) the same fragments wear the old shard.
//
//   gh workflow run look.yml -f probe=debris-d1 -f ref=<branch> [-f mobile=true]
look.probe = 'debris-d1';
const out = { pieces: [], envisat: null, problems: [] };
const urlOf = (path) => new URL(path, document.baseURI).href;
const guard = async (name, fn) => { try { await fn(); } catch (e) { out.problems.push(`${name}: ${String((e && e.stack) || e).slice(0, 400)}`); } };
let DP = null;
try { DP = await import(urlOf('./js/data/debrispieces.js')); } catch { DP = null; }
out.hasPieces = !!DP;
const RM = await import(urlOf('./js/scene/realmodels.js'));

const heroOf = (id) => { let got = null; sr.scene.traverse((o) => { if (!got && o.userData && o.userData.recordId === id && o.visible && o.parent) got = o; }); return got; };
const sunlit = (id) => {
  const obj = heroOf(id), sun = sr.worlds.meshFor('sun'), earth = sr.worlds.meshFor('earth');
  if (!obj || !sun || !earth) return null;
  const p = obj.getWorldPosition(obj.position.clone()).sub(earth.position);
  const s = unit({ x: sun.position.x - earth.position.x, y: sun.position.y - earth.position.y, z: sun.position.z - earth.position.z });
  const along = p.x * s.x + p.y * s.y + p.z * s.z;
  if (along > 0) return true;
  return Math.hypot(p.x - along * s.x, p.y - along * s.y, p.z - along * s.z) > (sr.worlds.drawnRadiusUnits('earth') || 0) * 1.01;
};
const trisOf = (id) => { let tris = 0, meshes = 0; sr.scene.traverse((o) => { if (o.userData && o.userData.recordId === id && o.visible) o.traverse((n) => { if (n.isMesh && n.visible) { meshes += 1; const g = n.geometry; tris += g ? (g.index ? g.index.count : g.attributes.position.count) / 3 : 0; } }); }); return { meshes, tris: Math.round(tris) }; };

// The field.
try { sr.setLayerOn('debris-field', true); } catch (e) { out.problems.push('debris-field: ' + e.message); }
await until(() => (sr.recordsFor('debris-field') || []).length > 1000, 240000, 1000);
const field = sr.recordsFor('debris-field') || [];
out.field = field.length;
if (field.length < 1000) return finish({ ...out, fail: `the debris field did not load (${field.length} records): is celestrak-satcat saved?` });

const FIRST = /^(FENGYUN 1C|COSMOS 2251|IRIDIUM 33) DEB\b/;
const kinds = DP ? Object.keys(DP.DEBRIS_PIECES) : ['shard'];
const candidates = (kind) => {
  const from = (rows) => rows.filter((r) => r.klass === 'debris' && (!DP || ((RM.realModelFor(r) || {}).piece === kind)));
  const named = from(field.filter((r) => FIRST.test(r.name || '')));
  const stage = DP && DP.STAGE_POOL.includes(kind) && !DP.PAYLOAD_POOL.includes(kind) ? from(field.filter((r) => DP.fromStage(r.name))) : [];
  const list = named.length ? named : stage;
  return (DP ? list : field.filter((r) => FIRST.test(r.name || ''))).slice(0, 8);
};

const photograph = async (rec, label, tag) => {
  let upgraded = false;
  const onUp = (e) => { if (e.detail && e.detail.id === rec.id) upgraded = true; };
  window.addEventListener('sr:model-upgraded', onUp);
  const route = RM.realModelFor(rec) || {};
  sr.select(rec, { fly: true, undo: false });
  await sleep(7000);
  await until(() => (!route.file || upgraded) && sr.heroes && sr.heroes.drawnOpacity(rec.id) > 0.98, 30000, 500);
  window.removeEventListener('sr:model-upgraded', onUp);
  const lit = sunlit(rec.id);
  if (lit === false) return { lit };
  const row = { id: rec.id, name: rec.name, klass: rec.klass, route: { file: route.file || null, name: route.name || null, piece: route.piece || null }, upgraded, lit, ...trisOf(rec.id) };
  await shot(`${tag}-a`, `${rec.name} (${rec.id}): ${label}`, 300);
  await sleep(4000);
  await shot(`${tag}-b`, 'the same, 4 s later (it tumbles)', 300);
  return row;
};

for (const kind of (DP ? kinds : ['shard', 'shard2'])) {
  await guard(kind, async () => {
    const list = DP ? candidates(kind) : candidates('shard').slice(kind === 'shard' ? 0 : 3);
    for (const rec of list) {
      const route = RM.realModelFor(rec) || {};
      const row = await photograph(rec, route.name || 'the procedural shard', `debris-${kind}`);
      if (row && row.lit !== false) { out.pieces.push({ kind, ...row }); return; }
    }
    out.problems.push(`${kind}: no sunlit real fragment of this kind among ${list.length} tried`);
  });
}

// Envisat as itself: a dead satellite, never a fragment.
await guard('envisat', async () => {
  try { if (!sr.isLayerOn('debris-notable')) sr.setLayerOn('debris-notable', true); } catch { /* an older ref */ }
  await until(() => sr.recordById('sat-27386'), 60000, 500);
  const env = sr.recordById('sat-27386');
  if (!env) { out.problems.push('envisat: no record sat-27386'); return; }
  const route = RM.realModelFor(env) || {};
  out.envisat = { klass: env.klass, layer: env.layer, route: { file: route.file || null, build: route.build || null, name: route.name || null, piece: route.piece || null } };
  if (route.piece) out.problems.push('Envisat is drawn as a fragment piece');
  sr.select(env, { fly: true, undo: false });
  await sleep(9000);
  out.envisat.lit = sunlit(env.id);
  out.envisat.drawn = trisOf(env.id);
  await shot('envisat', `Envisat (sat-27386), a dead satellite: ${route.name || 'its class shape'}`, 300);
});

try { sr.select(null); } catch { /* fine */ }
if (out.problems.length) out.fail = out.problems.join('; ');
return finish(out);
