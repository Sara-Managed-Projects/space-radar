// album: the pictures of each category's album on models.spaceradar.ai (the category catalog, 12 Dec 2026). For every class
// of site/js/data/visualclasses.js with an `album`, each entry is shown as the app shows it (a record selected and flown to,
// as a click on its row does; or, where the member is not a record the app selects, what its `select:` names: another
// record, a stage rung, or a layer switched on over the Earth), then photographed with the page's own controls hidden,
// the canvas alone. Nothing is drawn for the picture that the app does not draw.
//
//   gh workflow run look.yml -f probe=album                              # every category (about 25 minutes)
//   gh workflow run look.yml -f probe=album -f subject=SUN.GAS_GIANT     # some, their ids joined by a dot
//
// Each picture is `album-<CLASS>-<n>.png`, n its place in the album; the summary names the record or view behind it, and `missing` lists any entry
// the app could not show, and `unshown` the categories it could show nothing of (it fails only when it takes no picture at all).
look.probe = 'album';
const out = { categories: [], problems: [] };
const { VISUAL_CLASSES } = await import('/js/data/visualclasses.js');
const want = (new URLSearchParams(location.search).get('lookSubject') || '').split('.').filter(Boolean);
const classes = VISUAL_CLASSES.filter((c) => c.album && c.album.length && (!want.length || want.includes(c.id)));

// The canvas alone: every element but the canvas hidden by one style sheet, taken away after the picture.
const bare = (on, labels = false, stars = false) => {
  let st = document.getElementById('look-album-bare');
  if (on && !st) {
    st = document.createElement('style');
    st.id = 'look-album-bare';
    // the map's own canvas only: not the legends' swatches; with `labels`, the names it writes over the scene too (#labels)
    st.textContent = 'body *{visibility:hidden !important} #stage{visibility:visible !important}' + (labels ? ' #labels, #labels *{visibility:visible !important}' + (stars ? '' : ' #labels .label[data-klass="star"], #labels .label[data-klass="star"] *{visibility:hidden !important}') : '');   // the names of the thing photographed, not the stars' names behind it
    document.head.appendChild(st);
  } else if (!on && st) st.remove();
};

const layersOn = new Set();
let bandOn = false;
let clockBack = null;   // a ground entry moved the clock (groundHour): put back after its picture, or after it failed
async function putClockBack() {
  if (clockBack === null) return;
  try { sr.select(null); sr.clock.goTo(clockBack); } catch { /* fine */ }
  clockBack = null;
  await sleep(1500);
}
const LY_KM = 9.4607304725808e12, AU_KM = 1.495978707e8, OBL = 23.4392911 * Math.PI / 180;
const PROP = await import(new URL('./js/propagate/index.js', document.baseURI).href);
/** A record's place in the scene now: its `pos` when it carries one, else propagated (a site on the ground). */
const sceneOf = (r) => { const t = sr.clock.now(); if (r.pos) return sr.stage.toScene(r.pos, 'sun-inertial', sr.stage.tMs); const p = PROP.propagate(r, t); return p ? sr.stage.toScene(p, p.frame, t) : null; };
/** A sky direction (RA, Dec in degrees, J2000) as a unit vector in the scene's axes (as the desi probe does). */
const dirOf = (ra, dec) => {
  const a = ra * Math.PI / 180, d = dec * Math.PI / 180;
  const q = [Math.cos(d) * Math.cos(a), Math.cos(d) * Math.sin(a), Math.sin(d)];
  const e = [q[0], q[1] * Math.cos(OBL) + q[2] * Math.sin(OBL), -q[1] * Math.sin(OBL) + q[2] * Math.cos(OBL)];
  const k = 1e15;
  const s0 = sr.stage.toScene({ x: 0, y: 0, z: 0 }, 'sun-inertial', sr.stage.tMs);
  const s1 = sr.stage.toScene({ x: e[0] * k, y: e[1] * k, z: e[2] * k }, 'sun-inertial', sr.stage.tMs);
  return unit({ x: s1.x - s0.x, y: s1.y - s0.y, z: s1.z - s0.z });
};
/** A camera stood where the app draws a thing a visitor reaches by flying (the album entry's `view`). */
/**
 * A star system's stage (`stage: system-<id>`), stood in as a visitor reaches it: its host star selected (the stage is built
 * then, not when it is set by hand), then the camera `au` from the host, `tilt` degrees off the pole of the planets' plane
 * (found from the planet `around` a quarter of a lap apart), so the orbits read as rings in depth. Nothing is left
 * selected: the planets' marks and names and, with `stars`, the two suns' names are the map's own labels.
 */
async function standInSystem(v) {
  const sys = v.stage.slice('system-'.length);
  const hostId = 'star-' + sys;
  await until(() => !!sr.recordById(hostId), 60000, 500);
  const host = sr.recordById(hostId);
  if (!host) return null;
  sr.select(host, { fly: true, undo: false });
  if (!(await until(() => sr.stage.worldId === v.stage, 30000, 250))) return null;
  await sleep(4000);
  const pid = String(v.around || '');
  const pr = sr.recordById(pid);
  const at = () => sr.systems.drawnPositionOf(pid);
  if (!pr || !(await until(() => !!at(), 20000, 250))) return null;
  const c = sr.systems.drawnPositionOf(hostId) || { x: 0, y: 0, z: 0 };
  const t0 = sr.clock.now();
  const days = Number((pr.meta && (pr.meta.periodDays || pr.meta.period)) || 0) || 100;
  const rel = (p) => ({ x: p.x - c.x, y: p.y - c.y, z: p.z - c.z });
  const p1 = rel(at());
  sr.clock.goTo(t0 + (days / 4) * 86400e3); await sleep(600);
  const p2 = rel(at());
  sr.clock.goTo(t0); await sleep(600);
  const n = unit(cross(p1, p2)), u = unit(p1);
  const tl = (Number.isFinite(v.tilt) ? v.tilt : 55) * Math.PI / 180;
  // Nothing selected: the planet's mark and name and the stars' names are the map's own (public #1713); a selection would put
  // its name in the HUD's tag, which the album hides. Put down the host too, which entered the stage.
  try { sr.select(null); } catch { /* fine */ }
  rig.flyTo({ targetScene: c, offset: unit(mix(n, Math.cos(tl), u, Math.sin(tl))), distance: (v.au * AU_KM) / sr.stage.unitKm, ms: 0 });
  return { shown: `${v.stage}, ${v.au} AU from ${hostId}, ${v.tilt} degrees off the plane's pole`, how: 'view' };
}

async function stand(id, v) {
  try { sr.select(null); } catch { /* fine */ }
  if (String(v.stage || '').startsWith('system-')) return standInSystem(v);
  // a band of the sky's other light (What to show: Other light), set whole and set back after the picture
  if (v.band) { try { sr.otherLight.set(v.band, 1, null); bandOn = true; } catch (e) { look.warns.push('band: ' + e); } }
  if (v.layer && !sr.isLayerOn(v.layer)) { sr.setLayerOn(v.layer, true); layersOn.add(v.layer); }
  try { if (sr.loadAfterFirstVisit && sr.laterLayersLoaded && !sr.laterLayersLoaded()) await sr.loadAfterFirstVisit(); } catch (e) { look.warns.push('later layers: ' + e); }
  try { if (sr.wantDeep) await sr.wantDeep(); } catch (e) { look.warns.push('wantDeep: ' + e); }
  sr.setStage(v.stage);
  await sleep(6000);
  const km = v.km ? v.km : v.au ? v.au * AU_KM : v.mly ? v.mly * 1e6 * LY_KM : v.gly * 1e9 * LY_KM;
  let target = sr.stage.toScene({ x: 0, y: 0, z: 0 }, 'sun-inertial', sr.stage.tMs);
  const around = String(v.around || 'sun');
  if (around.startsWith('radec:')) {
    const [ra, dec, gly] = around.slice(6).split(',').map(Number);
    const d = dirOf(ra, dec), u = (gly * 1e9 * LY_KM) / sr.stage.unitKm;
    target = { x: d.x * u, y: d.y * u, z: d.z * u };
  } else if (around !== 'sun') {
    const r = sr.recordById(around);
    if (!r) return null;
    if (r.layer && !sr.isLayerOn(r.layer)) { sr.setLayerOn(r.layer, true); layersOn.add(r.layer); }
    // A thing on a world's ground is shot in daylight: the clock goes to the hour of the next day when the Sun is highest over it.
    if (v.sunlit && v.stage && sr.worlds.meshFor(v.stage)) {
      const up = () => { const p = sceneOf(r); const c = sr.worlds.meshFor(v.stage).position; return unit({ x: p.x - c.x, y: p.y - c.y, z: p.z - c.z }); };
      let best = null; const t0 = sr.clock.now();
      const step = v.stage === 'earth' ? 3600e3 : 86400e3;   // the Earth turns in a day; the Moon's day is 29.5 of ours
      for (let k = 0; k < (v.stage === 'earth' ? 24 : 30); k++) { sr.clock.goTo(t0 + k * step); await sleep(150); const u = up(), s = sunward(v.stage); const c = u.x * s.x + u.y * s.y + u.z * s.z; if (!best || c > best.c) best = { c, t: t0 + k * step }; }
      sr.clock.goTo(best.t); await sleep(500);
    }
    if (v.select) { sr.select(r, { fly: true, undo: false }); await sleep(9000); }
    target = sceneOf(r);
    if (!target) return null;
    if (v.up) {   // the camera over the site, along the world's up there, leaning by `offset`
      const c = sr.worlds.meshFor(v.stage).position; const u = unit({ x: target.x - c.x, y: target.y - c.y, z: target.z - c.z });
      // `tilt`: degrees from straight down, toward the ground's own horizon (a tangent there), so a dish shows its bowl
      const tl = (Number.isFinite(v.tilt) ? v.tilt : 55) * Math.PI / 180;
      let t = cross(u, { x: 0, y: 1, z: 0 }); if (Math.hypot(t.x, t.y, t.z) < 1e-6) t = cross(u, { x: 1, y: 0, z: 0 }); t = unit(t);
      rig.flyTo({ targetScene: target, offset: unit(mix(u, Math.cos(tl), t, Math.sin(tl))), distance: km / sr.stage.unitKm, ms: 0 });
      return { shown: `${v.stage}, ${km} km above ${around}`, how: 'view' };
    }
  }
  const o = Array.isArray(v.offset) && v.offset.length === 3 ? v.offset : [0.55, 0.45, 0.7];   // the side the camera stands on (a tilt for depth)
  rig.flyTo({ targetScene: target, offset: unit({ x: o[0], y: o[1], z: o[2] }), distance: km / sr.stage.unitKm, ms: 0 });
  return { shown: `${v.stage}, ${v.au ? v.au + ' AU' : v.mly ? v.mly + ' Mly' : v.gly + ' Gly'} from ${around}`, how: 'view' };
}
async function groundHour(r, g) {
  const earth = sr.worlds.meshFor('earth');
  if (!earth) return;
  if (clockBack === null) clockBack = sr.clock.now();   // never over an earlier entry's, so the run's own time is kept
  const lift = g.liftoff && r.meta && Array.isArray(r.meta.liftoffs) ? String(r.meta.liftoffs[0]) : '';
  const t0 = lift ? (lift.includes('T') ? Date.parse(lift) - 23 * 3600e3 : Date.parse(`${lift}T00:00:00Z`)) : clockBack;
  let best = null;
  for (let k = 0; k < 24; k++) {
    sr.clock.goTo(t0 + k * 3600e3); await sleep(120);
    const p = sceneOf(r); const c = earth.position;
    if (!p) continue;
    const u = unit({ x: p.x - c.x, y: p.y - c.y, z: p.z - c.z }), s = sunward('earth'), v = u.x * s.x + u.y * s.y + u.z * s.z;
    if (!best || v > best.v) best = { v, t: t0 + k * 3600e3 };
  }
  if (best) { sr.clock.goTo(best.t); await sleep(500); }
}

async function show(entry) {
  const id = typeof entry === 'string' ? entry : entry.id;
  const sel = typeof entry === 'string' ? null : entry.select;
  if (typeof entry !== 'string' && entry.view) return stand(id, entry.view);
  const r = sr.recordById(id);
  // a record on a layer that is off by default (landing sites, launch sites, quasars) is shown with its layer on, as a visitor who
  // ticks it sees it; the layer is switched back off after the picture
  if (r && r.layer && !sr.isLayerOn(r.layer)) { sr.setLayerOn(r.layer, true); layersOn.add(r.layer); }
  // `ground` (public #1722): a site on the Earth's ground, met low at its real size, is chosen in daylight as a visitor would
  // see it -- the brightest hour of the day, or with `liftoff: true` of the 24 hours up to its first listed liftoff (a rocket
  // stands on a hand-kept pad only then, realmodels.js padVehicleShown).
  if (r && typeof entry !== 'string' && entry.ground) await groundHour(r, entry.ground);
  if (r) { sr.select(r, { fly: true, undo: false }); return { shown: id, how: 'record' }; }
  if (!sel) return null;
  const [kind, val] = sel.includes(':') ? sel.split(':') : ['record', sel];
  // A star system's stage is entered by selecting its host star, as a visitor does: set by hand, the stage is not built
  // (scene/systems.js builds it when main.js selects the star; tests/probes/look/r15-a6.js found the same). The star's
  // record comes with the systems' table after the first screen, so it is waited for.
  if (kind === 'stage' && val.startsWith('system-')) {
    const hostId = 'star-' + val.slice('system-'.length);
    await until(() => !!sr.recordById(hostId), 60000, 500);
    const host = sr.recordById(hostId);
    if (!host) return null;
    sr.select(host, { fly: true, undo: false });
    await until(() => sr.stage.worldId === val, 30000, 250);
    return { shown: `${hostId} on ${sr.stage.worldId}`, how: 'host star' };
  }
  if (kind === 'stage') { try { sr.select(null); } catch { /* fine */ } sr.setStage(val); return { shown: sel, how: 'stage' }; }
  if (kind === 'layer') {
    if (!sr.isLayerOn(val)) { sr.setLayerOn(val, true); layersOn.add(val); }
    const earth = sr.recordById('earth');
    if (earth) sr.select(earth, { fly: true, undo: false });
    return { shown: sel, how: 'layer over the Earth' };
  }
  const other = sr.recordById(val);
  if (other) { sr.select(other, { fly: true, undo: false }); return { shown: val, how: 'record (through another)' }; }
  return null;
}

for (const c of classes) {
  const cat = { id: c.id, title: c.title, pictures: [] };
  let shown = 0;
  for (const [i, entry] of c.album.entries()) {
    const id = typeof entry === 'string' ? entry : entry.id;
    const n = i + 1;   // the album's own position: models_catalog.py and kind-media.py name the picture by it, so a missing entry never lends its number
    let got = null;
    try { got = await show(entry); } catch (e) { look.warns.push(`${c.id}: ${id}: ${e}`); }
    if (!got) { look.missing.push(`${c.id}: ${id}`); await putClockBack(); continue; }
    shown += 1;
    await sleep(shown === 1 ? 20000 : 14000);   // the first of a category may wait for its stage and its model to load
    bare(true, !!(typeof entry !== 'string' && entry.view && entry.view.labels), !!(typeof entry !== 'string' && entry.view && entry.view.stars));
    await shot(`album-${c.id}-${n}`, `${c.title}: ${id} (${got.how}${got.how === 'record' ? '' : ': ' + got.shown})`, 800);
    bare(false);
    cat.pictures.push({ n, id, ...got });
    for (const l of layersOn) { try { sr.setLayerOn(l, false); } catch { /* fine */ } }
    layersOn.clear();
    if (bandOn) { try { sr.otherLight.set(null, 1, null); } catch { /* fine */ } bandOn = false; }
    await putClockBack();
  }
  // a category none of whose entries the app shows yet (the microwave background, the cosmic web: each needs its own camera) is
  // listed, not failed; a run that photographs nothing at all fails
  if (!cat.pictures.length) (out.unshown = out.unshown || []).push(c.id);
  out.categories.push(cat);
  try { sr.select(null); } catch { /* fine */ }
  try { if (sr.stage && sr.stage.worldId !== 'earth') sr.setStage('earth'); } catch { /* fine */ }
  for (const l of layersOn) { try { sr.setLayerOn(l, false); } catch { /* fine */ } }
  layersOn.clear();
}
out.count = out.categories.reduce((k, c) => k + c.pictures.length, 0);
if (!out.count) out.problems.push('no picture at all');
if (out.problems.length) out.fail = out.problems.join('; ');
return finish(out);
