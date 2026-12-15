// system-marks: star systems as a visitor opens them, by selecting the host star (scene/systems.js MARK_PX, public #1713).
// Kepler-16 (two suns, one planet round both) and TRAPPIST-1 (seven planets), each at the arrival's own whole-system
// framing, the card open; then the card put down so only the map and its names are left. On main the planets are
// specks; here each is a dot on its ring.
//   gh workflow run look.yml --ref <branch> -f probe=system-marks -f ref=main [-f mobile=true]
//   gh workflow run look.yml --ref <branch> -f probe=system-marks -f ref=<branch> [-f mobile=true]
look.probe = 'system-marks';
const out = { problems: [], systems: [] };
for (const sys of ['kepler-16', 'trappist-1']) {
  const hostId = `star-${sys}`;
  await until(() => !!sr.recordById(hostId), 60000, 500);
  const host = sr.recordById(hostId);
  if (!host) { out.problems.push(`no ${hostId}`); continue; }
  sr.select(host, { fly: true, undo: false });
  if (!(await until(() => sr.stage.worldId === `system-${sys}`, 30000, 250))) { out.problems.push(`no stage for ${sys}`); continue; }
  await until(() => !rig.state.flying, 30000, 250);
  await sleep(5000);
  const marks = sr.systems && sr.systems.group ? sr.systems.group.getObjectByName('systems:marks') : null;
  out.systems.push({ sys, marks: !!marks });
  await shot(`${sys}-card`, `${sys} as its star's selection opens it${marks ? '' : ' (no planet marks on this ref)'}`, 500);
  try { sr.select(null); } catch { /* fine */ }
  await sleep(2000);
  // The label's own dot against the planet's mark, on the screen (public #1713 review: they must be one dot).
  const offsets = [];
  for (const node of document.querySelectorAll('#labels .label:not([hidden])')) {
    const txt = node.textContent.trim();
    const named = (r) => (sr.systems.nameOnStage && sr.systems.nameOnStage(r.id)) || r.name;
    const rec = (sr.systems.records() || []).find((r) => (r.klass === 'exoplanet' || r.klass === 'star') && (named(r) === txt || txt.endsWith(named(r))));
    if (!rec) continue;
    const p = sr.systems.drawnPositionOf(rec.id);
    if (!p) continue;
    const q = p.clone().project(sr.camera);
    const c = sr.renderer.domElement.getBoundingClientRect();
    const mx = c.left + (q.x + 1) / 2 * c.width, my = c.top + (1 - q.y) / 2 * c.height;
    const d = node.querySelector('.dot').getBoundingClientRect();
    offsets.push({ id: rec.id, px: Math.round(Math.hypot(d.left + d.width / 2 - mx, d.top + d.height / 2 - my) * 10) / 10 });
  }
  const worst = offsets.reduce((m, o) => Math.max(m, o.px), 0);
  out.systems[out.systems.length - 1].labelDotOffsets = offsets;
  if (marks && offsets.length && worst > 1) out.problems.push(`${sys}: a planet's label dot ${worst} px from its mark`);
  await shot(`${sys}-map`, `${sys}, the card put down: the map and its names; label dots ${offsets.length ? 'at most ' + worst + ' px' : 'not measured'} from the marks`, 500);
  // The second star, chosen as a tap on it chooses it (public #1713 part 2): its own card.
  const comp = sr.recordById(`companion-${sys}`);
  if (comp) {
    sr.select(comp, { fly: false, undo: false });
    await sleep(3000);
    await shot(`${sys}-companion-card`, `${comp.name} chosen: its own card`, 500);
    try { sr.select(null); } catch { /* fine */ }
  }
  sr.setStage('earth');
  await sleep(4000);
}
if (out.problems.length) out.fail = out.problems.join('; ');
return finish(out);
