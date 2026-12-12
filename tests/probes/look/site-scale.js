// site-scale: a thing on the ground seen from orbit and from near it (public #1689). Goldstone's DSS-14 and Cape Canaveral's
// SLC-40 are each selected and flown to as a click does (the map frames the Earth from orbit), then the camera is put 40 km
// above the site, looking down at it, and photographed again. Before the fix the selected model was drawn hundreds of
// kilometres across from orbit; after it, the site is its dot and label from orbit and its model near it.
// The clock is moved to an hour when the Sun is high over the site, so the ground is lit.
//   gh workflow run look.yml -f probe=site-scale -f ref=main              # before
//   gh workflow run look.yml -f probe=site-scale -f ref=<branch>          # after
look.probe = 'site-scale';
const out = { scenes: [], problems: [] };
const P = await import(new URL('./js/propagate/index.js', document.baseURI).href);
const dot = (a, c) => a.x * c.x + a.y * c.y + a.z * c.z;
const posOf = (rec) => { const t = sr.clock.now(); const p = P.propagate(rec, t); return sr.stage.toScene(p, p.frame, t); };
const upOf = (rec) => { const pos = posOf(rec); const c = sr.worlds.meshFor('earth').position; return unit({ x: pos.x - c.x, y: pos.y - c.y, z: pos.z - c.z }); };

for (const id of ['dss-14', 'spacex-slc-40']) {
  const rec = sr.recordById(id);
  if (!rec) { out.problems.push(`no record ${id}`); continue; }
  if (rec.layer && !sr.isLayerOn(rec.layer)) sr.setLayerOn(rec.layer, true);
  // the Sun high over the site: the best of 24 hours
  let best = null; const t0 = sr.clock.now();
  for (let k = 0; k < 24; k++) { sr.clock.goTo(t0 + k * 3600e3); await sleep(150); const c = dot(upOf(rec), sunward('earth')); if (!best || c > best.c) best = { c, t: t0 + k * 3600e3 }; }
  sr.clock.goTo(best.t); sr.clock.setPaused(true);
  sr.select(rec, { fly: true, undo: false });
  await sleep(14000);
  out.scenes.push({ id, view: 'as framed', sunUp: Math.round(best.c * 100) / 100 });
  await shot(`${id}-orbit`, `${rec.name}: selected and flown to as a click does`, 1500);
  const up = upOf(rec);
  rig.flyTo({ targetScene: posOf(rec), offset: unit(mix(up, 1, { x: 0.3, y: 0.2, z: 0.1 }, 1)), distance: 40 / sr.stage.unitKm, ms: 0 });
  await sleep(9000);
  out.scenes.push({ id, view: '40 km above it' });
  await shot(`${id}-near`, `${rec.name}: the camera 40 km above it`, 1500);
  try { sr.select(null); } catch { /* fine */ }
  sr.clock.setPaused(false);
}
if (out.problems.length) out.fail = out.problems.join('; ');
return finish(out);
