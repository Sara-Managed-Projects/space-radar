// ground-true-size: dishes and pads at their real size, met low from their own side (public #1722). Each site is selected
// in daylight as a click does; after the flight and the low move the probe says how far the camera is, how high over the
// ground, how many metres across the model is drawn (heroes.drawnReach, against its registry size) and shoots the view.
//   gh workflow run look.yml -f probe=ground-true-size -f ref=main         # before
//   gh workflow run look.yml -f probe=ground-true-size -f ref=<branch>     # after
look.probe = 'ground-true-size';
const out = { scenes: [], problems: [] };
const P = await import(new URL('./js/propagate/index.js', document.baseURI).href);
const dot = (a, c) => a.x * c.x + a.y * c.y + a.z * c.z;
const posOf = (rec) => { const t = sr.clock.now(); const p = P.propagate(rec, t); return sr.stage.toScene(p, p.frame, t); };
const upOf = (rec) => { const pos = posOf(rec); const c = sr.worlds.meshFor('earth').position; return unit({ x: pos.x - c.x, y: pos.y - c.y, z: pos.z - c.z }); };
const T_NOW = sr.clock.now(); // each site starts from today: a launch morning in 1968 is not the next site's day
const REAL = { 'dss-14': 70, 'dss-25': 34, 'saturn-v-lc-39a': 111, 'shuttle-lc-39b': 56, 'spacex-slc-40': 49 };
try { if (sr.loadAfterFirstVisit && sr.laterLayersLoaded && !sr.laterLayersLoaded()) await sr.loadAfterFirstVisit(); } catch { /* fine */ }

for (const id of Object.keys(REAL)) {
  const rec = sr.recordById(id);
  if (!rec) { out.problems.push(`no record ${id}`); continue; }
  if (rec.layer && !sr.isLayerOn(rec.layer)) sr.setLayerOn(rec.layer, true);
  try { sr.select(null); } catch { /* fine */ }
  // leaving a place on the Earth's ground flies home: a selection made during that flight is not a click's
  await sleep(1500); await until(() => !rig.state.flying, 15000, 250);
  // A pad whose rocket stands only around its liftoffs (realmodels.js padVehicleShown) is shot on a launch morning: the
  // brightest hour of the 23 before its first timed liftoff, so the rocket is drawn at its real size.
  // A liftoff with a time: the 23 hours before it; a date alone: that UTC day (padVehicleShown's two windows).
  const lift = (rec.meta && Array.isArray(rec.meta.liftoffs) ? rec.meta.liftoffs : []).map(String)[0];
  let best = null; const t0 = !lift ? T_NOW : lift.includes('T') ? Date.parse(lift) - 23 * 3600e3 : Date.parse(`${lift}T00:00:00Z`);
  for (let k = 0; k < 24; k++) { sr.clock.goTo(t0 + k * 3600e3); await sleep(120); const c = dot(upOf(rec), sunward('earth')); if (!best || c > best.c) best = { c, t: t0 + k * 3600e3 }; }
  sr.clock.goTo(best.t); sr.clock.setPaused(true);
  await sleep(800);
  sr.select(rec, { fly: true, undo: false });
  await sleep(16000);
  const site = posOf(rec), cam = sr.camera.position, km = sr.stage.unitKm;
  const dM = Math.hypot(cam.x - site.x, cam.y - site.y, cam.z - site.z) * km * 1000;
  const up = upOf(rec);
  const hM = dot({ x: cam.x - site.x, y: cam.y - site.y, z: cam.z - site.z }, up) * km * 1000;
  const reach = sr.heroes && sr.heroes.drawnReach ? sr.heroes.drawnReach(id) : 0;
  const s = { id, realM: REAL[id], at: new Date(best.t).toISOString(), cameraM: Math.round(dM), heightM: Math.round(hM), drawnReachM: Math.round(reach * km * 1000), low: sr.lowArrivalLast || null, sunUp: Math.round(best.c * 100) / 100 };
  out.scenes.push(s);
  await shot(id, `${rec.name}: selected in daylight as a click does`, 1500);
  sr.clock.setPaused(false);
}
try { sr.select(null); } catch { /* fine */ }
if (out.problems.length) out.fail = out.problems.join('; ');
return finish(out);
