// debris-d1: THE KINDS OF PIECE A FRAGMENT IS DRAWN AS (collection D1, debris; data/debrispieces.js, tools/blender/debris_fragments.py).
//
// The tracked fragments are on the debris field, read from CelesTrak's whole catalogue, which a runner cannot fetch. So each
// picture is of a STAND-IN: Envisat's record (on the notable-debris layer, saved with the live data) copied with klass `debris`,
// a fragment's name and a catalogue number chosen so its route is the piece asked for. Selected as a tap selects, framed as
// the app frames a selected object, then photographed twice a few seconds apart (it tumbles). On a ref without the pieces
// (main before D1) the same stand-ins wear the old shard: the before.
//
//   gh workflow run look.yml -f probe=debris-d1 -f ref=<branch>
//   gh workflow run look.yml -f probe=debris-d1 -f ref=<branch> -f mobile=true
look.probe = 'debris-d1';
const out = { pieces: [], problems: [] };
const urlOf = (path) => new URL(path, document.baseURI).href;
const guard = async (name, fn) => { try { await fn(); } catch (e) { out.problems.push(`${name}: ${String((e && e.stack) || e).slice(0, 400)}`); } };
let DP = null;
try { DP = await import(urlOf('./js/data/debrispieces.js')); } catch { DP = null; }
out.hasPieces = !!DP;
const RM = await import(urlOf('./js/scene/realmodels.js'));

try { if (!sr.isLayerOn('debris-notable')) sr.setLayerOn('debris-notable', true); } catch { /* an older ref */ }
await until(() => sr.recordById('sat-27386'), 120000, 500);
const envisat = sr.recordById('sat-27386');
if (!envisat) return finish({ ...out, fail: 'no Envisat record (sat-27386) to put the stand-ins on' });

// IN SUNLIGHT (as tests/probes/look/model.js): Envisat's orbit spends a third of each lap in the Earth's shadow, where every
// piece is drawn black. Envisat itself is selected, and the clock stepped five minutes at a time until it is lit, then ten more,
// so the three minutes of pictures that follow stay in daylight.
{
  const heroOf = (id) => { let got = null; sr.scene.traverse((o) => { if (!got && o.userData && o.userData.recordId === id && o.visible && o.parent) got = o; }); return got; };
  const sunlit = () => {
    const obj = heroOf(envisat.id), sun = sr.worlds.meshFor('sun'), earth = sr.worlds.meshFor('earth');
    if (!obj || !sun || !earth) return null;
    const p = obj.getWorldPosition(obj.position.clone()).sub(earth.position);
    const s = unit({ x: sun.position.x - earth.position.x, y: sun.position.y - earth.position.y, z: sun.position.z - earth.position.z });
    const along = p.x * s.x + p.y * s.y + p.z * s.z;
    if (along > 0) return true;
    return Math.hypot(p.x - along * s.x, p.y - along * s.y, p.z - along * s.z) > (sr.worlds.drawnRadiusUnits('earth') || 0) * 1.01;
  };
  sr.select(envisat, { fly: true, undo: false });
  await sleep(8000);
  const t0 = sr.clock.now();
  out.light = { litAtFirst: sunlit(), movedMinutes: 0 };
  let k = 0;
  if (out.light.litAtFirst === false) {
    for (k = 1; k <= 14 && !sunlit(); k++) { sr.clock.goTo(t0 + k * 5 * 60e3); await sleep(3000); }
    sr.clock.goTo(t0 + (k + 2) * 5 * 60e3);
    out.light.movedMinutes = (k + 2) * 5;
    await sleep(4000);
  }
  out.light.lit = sunlit();
}

// The stand-ins: for each kind, the first catalogue number from 90000 whose route is that kind.
const wanted = DP ? Object.keys(DP.DEBRIS_PIECES) : ['before-1', 'before-2', 'before-3', 'before-4'];
const standIns = [];
for (const kind of wanted) {
  const stage = DP && DP.STAGE_POOL.includes(kind) && !DP.PAYLOAD_POOL.includes(kind);
  const name = stage ? 'CZ-6A DEB' : 'FENGYUN 1C DEB';
  let norad = 90000;
  if (DP) {
    for (; norad < 92000; norad += 1) {
      const r = { ...envisat, klass: 'debris', name, meta: { ...envisat.meta, noradId: norad, catalogueNumber: norad } };
      const route = DP.debrisPieceFor(r);
      if (route && route.piece === kind) break;
    }
  } else norad += standIns.length;
  standIns.push({ kind, rec: { ...envisat, id: `look-debris-${kind}`, klass: 'debris', name: `${name} (stand-in: ${kind})`, meta: { ...envisat.meta, noradId: norad, catalogueNumber: norad } } });
}

for (const { kind, rec } of standIns) {
  await guard(kind, async () => {
    let upgraded = false;
    const onUp = (e) => { if (e.detail && e.detail.id === rec.id) upgraded = true; };
    window.addEventListener('sr:model-upgraded', onUp);
    const route = RM.realModelFor(rec) || {};
    sr.select(rec, { fly: true, undo: false });
    await sleep(7000);
    await until(() => (!route.file || upgraded) && sr.heroes && sr.heroes.drawnOpacity(rec.id) > 0.98, 30000, 500);
    window.removeEventListener('sr:model-upgraded', onUp);
    let tris = 0, meshes = 0;
    sr.scene.traverse((o) => { if (o.userData && o.userData.recordId === rec.id && o.visible) o.traverse((n) => { if (n.isMesh && n.visible) { meshes += 1; const g = n.geometry; tris += g ? (g.index ? g.index.count : g.attributes.position.count) / 3 : 0; } }); });
    out.pieces.push({ kind, route: { file: route.file || null, name: route.name || null }, upgraded, meshes, tris: Math.round(tris) });
    await shot(`debris-${kind}-a`, `${rec.name}: ${route.name || 'the procedural shard'}`, 300);
    await sleep(4000);
    await shot(`debris-${kind}-b`, `the same, 4 s later (it tumbles)`, 300);
  });
}
try { sr.select(null); } catch { /* fine */ }
if (out.problems.length) out.fail = out.problems.join('; ');
return finish(out);
