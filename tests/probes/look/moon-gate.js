// moon-gate: a minor moon selected is its mark, not a satellite (3D audit, 11 Dec 2026; tests/test_moon_hero_gate.mjs). Himalia and
// Sycorax (no shape file) and Janus (Cassini's shape) selected in turn, the clock held at 2026-10-15 12:00 UTC; for each the summary says
// whether a model was drawn and of which class. On main the two minor moons draw a comms satellite: the before.
//   gh workflow run look.yml -f probe=moon-gate -f ref=<branch> [-f mobile=true]
look.probe = 'moon-gate';
const out = { moons: [], problems: [] };
sr.clock.goTo(Date.UTC(2026, 9, 15, 12, 0, 0));
sr.clock.setPaused(true);
try { if (!sr.isLayerOn('moons')) sr.setLayerOn('moons', true); } catch (e) { look.warns.push('probe: moons layer: ' + e); }
await until(() => (sr.recordsFor('moons') || []).length > 100, 60000, 500);
const moons = sr.recordsFor('moons') || [];
for (const name of ['Himalia', 'Sycorax', 'Janus']) {
  const rec = moons.find((r) => String(r.name || '').toLowerCase() === name.toLowerCase());
  if (!rec) { out.problems.push(`${name}: not on the moons layer`); continue; }
  sr.select(rec, { fly: true, undo: false });
  await sleep(14000);
  let hero = null;
  sr.scene.traverse((o) => { if (!hero && o.userData && o.userData.recordId === rec.id && o.visible && o.parent) hero = o; });
  const row = { name, id: rec.id, model: hero ? { klass: hero.userData.klass || null, variant: hero.userData.variant || null, real: !!hero.userData.realModel, name: hero.name } : null };
  out.moons.push(row);
  if (name !== 'Janus' && hero && !hero.userData.realModel) out.problems.push(`${name}: drawn as ${hero.name} (class ${hero.userData.klass})`);
  if (name === 'Janus' && !(hero && hero.userData.realModel)) out.problems.push('Janus: its Cassini shape was not drawn');
  await shot(`moon-${name.toLowerCase()}`, `${name} selected: ${row.model ? row.model.name : 'its mark only'}`, 300);
}
try { sr.select(null); } catch { /* fine */ }
if (out.problems.length) out.fail = out.problems.join('; ');
return finish(out);
