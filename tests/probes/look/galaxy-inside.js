// galaxy-inside: the Milky Way's outside model is not drawn from inside the disc (public #1629). The Eagle Nebula, the Orion Nebula,
// the Carina Nebula and Sagittarius A* are each selected as a tap selects them and photographed after a 40 s settle (the band of #1629
// came in only once the nebula's model and the galaxy had loaded); then the galaxy rung from above, where the model must still draw.
// Beside each picture: the stage, and the galaxy model's own state where the page exposes it.
//   gh workflow run look.yml -f probe=galaxy-inside -f ref=<branch> [-f mobile=true]
look.probe = 'galaxy-inside';
const out = { scenes: [], problems: [] };
sr.clock.goTo(Date.UTC(2026, 11, 12, 2, 24, 0));
sr.clock.setPaused(true);
// The deep-sky records arrive with their layer: wait for them (the first run on main started before they had).
await until(() => sr.recordById('dso-m16') && sr.recordById('dso-m42'), 120000, 1000);
const state = () => ({ stage: sr.stage && sr.stage.worldId, galaxy: sr.galaxy && sr.galaxy.mode ? sr.galaxy.mode() : null, outside: sr.galaxy && sr.galaxy.outside ? sr.galaxy.outside() : null });
for (const [ids, name] of [[['dso-m16', 'm16'], 'm16'], [['dso-m42', 'm42'], 'm42'], [['carina-nebula', 'dso-carina-nebula', 'dso-ngc3372'], 'carina'], [['exotic-sgr-a-star', 'sgr-a-star'], 'galactic-centre']]) {
  let r = null;
  for (const id of ids) { r = sr.recordById(id); if (r) break; }
  if (!r) { out.problems.push(`${name}: none of ${ids.join(', ')} is a record`); continue; }
  sr.select(r, { fly: true, undo: false });
  await sleep(40000);
  const s = state();
  out.scenes.push({ name, id: r.id, ...s });
  if (s.galaxy === 'drawn') out.problems.push(`${name}: the outside model is drawn from inside the disc`);
  await shot(`inside-${name}`, `${r.name} (${r.id}) after 40 s: stage ${s.stage}, galaxy model ${s.galaxy}, outside share ${s.outside}`, 300);
}
try { sr.select(null); } catch { /* fine */ }
sr.setStage('galaxy');
await sleep(30000);   // the galaxy rung draws the shape wherever the camera stands (the rule is the stellar rung's)
const g = state();
out.scenes.push({ name: 'galaxy-rung', ...g });
if (g.galaxy && g.galaxy !== 'drawn') out.problems.push('the galaxy rung: the outside model is not drawn from outside');
await shot('outside-galaxy-rung', `the galaxy rung: stage ${g.stage}, galaxy model ${g.galaxy}, outside share ${g.outside}`, 300);
if (out.problems.length) out.fail = out.problems.join('; ');
return finish(out);
