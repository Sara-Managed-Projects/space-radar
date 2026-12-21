// stages-d3: REAL CATALOGUED SPENT STAGES OF COLLECTION D3, EACH IN ITS OWN SHAPE (tools/stage-builder/stages_d3.py, scene/realmodels.js).
// The debris field (CelesTrak's whole catalogue; look.yml saves it for this probe) is turned on, and for every stage of D2 the first
// sunlit rocket body with that catalogue name is selected and photographed as the app frames it, twice a few seconds apart (it
// tumbles). On main the same records wear the generic stage: the before.
//   gh workflow run look.yml -f probe=stages-d3 -f ref=<branch> [-f mobile=true]
look.probe = 'stages-d3';
const out = { stages: [], problems: [] };
const urlOf = (path) => new URL(path, document.baseURI).href;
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
try { sr.setLayerOn('debris-field', true); } catch (e) { out.problems.push('debris-field: ' + e.message); }
await until(() => (sr.recordsFor('debris-field') || []).length > 1000, 240000, 1000);
const field = sr.recordsFor('debris-field') || [];
out.field = field.length;
if (field.length < 1000) return finish({ ...out, fail: `the debris field did not load (${field.length} records): is celestrak-satcat saved?` });

const NAMES = ['ARIANE 5 R/B', 'SL-6 R/B(2)', 'IUS R/B(1)', 'IUS R/B(2)', 'TITAN 3C TRANSTAGE R/B', 'DELTA 4 R/B', 'DELTA 4H R/B', 'CZ-3B R/B'];
for (const name of NAMES) {
  const list = field.filter((r) => r.klass === 'rocket' && String(r.name || '').toUpperCase() === name && (RM.realModelFor(r) || {}).file).slice(0, 8);
  let done = false;
  for (const rec of list) {
    let upgraded = false;
    const onUp = (e) => { if (e.detail && e.detail.id === rec.id) upgraded = true; };
    window.addEventListener('sr:model-upgraded', onUp);
    const route = RM.realModelFor(rec) || {};
    sr.select(rec, { fly: true, undo: false });
    await sleep(7000);
    await until(() => (!route.file || upgraded) && sr.heroes && sr.heroes.drawnOpacity(rec.id) > 0.98, 30000, 500);
    window.removeEventListener('sr:model-upgraded', onUp);
    if (sunlit(rec.id) === false) continue;
    const tag = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
    out.stages.push({ name, id: rec.id, route: { file: route.file || null, name: route.name || null, generic: !!route.generic }, upgraded });
    await shot(`stage-${tag}-a`, `${rec.name} (${rec.id}): ${route.name || 'the generic stage'}`, 300);
    await sleep(5000);
    await shot(`stage-${tag}-b`, 'the same, 5 s later (it tumbles)', 300);
    done = true;
    break;
  }
  if (!done) out.problems.push(`${name}: no sunlit record among ${list.length}`);
}
try { sr.select(null); } catch { /* fine */ }
if (out.problems.length) out.fail = out.problems.join('; ');
return finish(out);
