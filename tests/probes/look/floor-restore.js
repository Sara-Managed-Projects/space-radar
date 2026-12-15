// floor-restore: the world's clearance a site at its real size lowers (public #1722) comes back however the selection
// changes. Each path starts from DSS-14 met low in daylight; after it the probe reads the rig's clearance (1.02 is the
// usual) and how high the camera is over the Earth's mean ground. A time jump keeps the site, so its floor may stay low,
// and the camera must still be over the ground.
look.probe = 'floor-restore';
const out = { paths: [], problems: [] };
const P = await import(new URL('./js/propagate/index.js', document.baseURI).href);
const dot = (a, c) => a.x * c.x + a.y * c.y + a.z * c.z;
const site = sr.recordById('dss-14');
if (!site) { out.problems.push('no dss-14'); return finish(out); }
if (site.layer && !sr.isLayerOn(site.layer)) sr.setLayerOn(site.layer, true);
const posOf = (rec) => { const t = sr.clock.now(); const p = P.propagate(rec, t); return sr.stage.toScene(p, p.frame, t); };
const earthC = () => sr.worlds.meshFor('earth').position;
const camAltKm = () => { const c = earthC(), p = sr.camera.position; return Math.hypot(p.x - c.x, p.y - c.y, p.z - c.z) * sr.stage.unitKm - 6371; };
let best = null; const t0 = sr.clock.now();
for (let k = 0; k < 24; k++) { sr.clock.goTo(t0 + k * 3600e3); await sleep(120); const p = posOf(site), c = earthC(); const u = unit({ x: p.x - c.x, y: p.y - c.y, z: p.z - c.z }); const v = dot(u, sunward('earth')); if (!best || v > best.v) best = { v, t: t0 + k * 3600e3 }; }
const meetLow = async () => {
  try { sr.select(null); } catch { /* fine */ }
  await sleep(1500); await until(() => !rig.state.flying, 15000, 250);
  if (sr.stage.worldId !== 'earth') { sr.setStage('earth'); await sleep(3000); }
  sr.clock.goTo(best.t); await sleep(500);
  sr.select(site, { fly: true, undo: false });
  await sleep(16000);
  return { lowered: rig.state.clearance, altKm: Math.round(camAltKm() * 1000) / 1000 };
};
const after = async (name, act) => {
  const before = await meetLow();
  try { await act(); } catch (e) { out.problems.push(`${name}: ${e}`); }
  await sleep(2500);
  const row = { path: name, before, clearance: rig.state.clearance, selected: sr.selected() ? sr.selected().id : null, stage: sr.stage.worldId, camAltKm: Math.round(camAltKm() * 1000) / 1000 };
  out.paths.push(row);
  if (!(before.lowered < 1.02)) out.problems.push(`${name}: the floor was never lowered (${before.lowered})`);
  // the site itself still selected on its own stage (a time jump; Back to it): its floor may stay low; anything else may not
  const own = row.selected === 'dss-14' && row.stage === 'earth';
  if (!own && row.clearance !== 1.02) out.problems.push(`${name}: the floor stayed at ${row.clearance} with ${row.selected} on ${row.stage}`);
  if (sr.stage.worldId === 'earth' && row.camAltKm < -1) out.problems.push(`${name}: the camera is ${row.camAltKm} km under the mean ground`);
};
const iss = () => sr.recordById('sat-25544');
await after('search', async () => {
  const input = document.querySelector('.sr-search__input');
  input.focus(); input.value = 'ISS'; input.dispatchEvent(new Event('input', { bubbles: true }));
  await sleep(1500);
  const li = document.querySelector('.sr-search__list li'); if (!li) throw new Error('no result row'); li.click();
});
await after('url hash', async () => { location.hash = '#at=sat-25544'; });
await after('browser back', async () => { location.hash = '#at=sat-25544'; await sleep(2500); await meetLow(); history.back(); });
await after('card-only tap', async () => { sr.select(iss(), { cardOnly: true }); });
await after('stage change', async () => { sr.setStage('sun'); });
await after('trip step', async () => {
  const tours = sr.trip.tours(); const tour = tours.find((t) => t.offerable !== false) || tours[0];
  await sr.trip.start(tour.id); await until(() => sr.trip.state.phase === 'intro', 30000); sr.trip.jumpTo(0); sr.trip.play(); await sleep(6000); sr.trip.stop && sr.trip.stop();
});
await after('time jump', async () => { sr.clock.goTo(sr.clock.now() + 6 * 3600e3); });
await after('deselect', async () => { sr.select(null); });
if (out.problems.length) out.fail = out.problems.join('; ');
return finish(out);
