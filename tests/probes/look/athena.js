// athena: IM-2 Athena at its site near Mons Mouton (forge #126), as the app arrives there, beside Odysseus (IM-1).
//   1. Athena selected and flown to as a click does, the clock where the Sun is highest over the site in the next month;
//   2. the same from closer (a third of the arrival distance);
//   3. Odysseus the same way, the file Athena wears as it was built (30 degrees up);
//   4. Athena again at Low quality (tier 0, stripped), as a weak phone draws it.
// For each: the drawn model's height over its own ground and the tilt of its longest horizontal stretch, read from the scene.
//   gh workflow run look.yml -f probe=athena -f ref=<branch>                  (desktop)
//   gh workflow run look.yml -f probe=athena -f ref=<branch> -f mobile=true   (phone)
look.probe = 'athena';
const out = { scenes: [], problems: [], models: {} };
const text = (sel) => { const n = document.querySelector(sel); return n ? n.textContent.replace(/\s+/g, ' ').trim().slice(0, 500) : null; };
const need = (cond, msg) => { if (!cond) out.problems.push(msg); return cond; };
const on = (id) => { try { if (!sr.isLayerOn(id)) sr.setLayerOn(id, true); } catch { out.problems.push(`no layer ${id}`); } };
const camState = () => (typeof rig.state === 'function' ? rig.state() : rig.state) || {};
const snap = async (name, note, settle = 0) => {
  out.scenes.push({ name, note, selected: sr.selected ? (sr.selected() || {}).id || null : null, card: text('.sr-card h2, .sr-card__title'), distance: camState().distance, quality: sr.quality ? sr.quality.choice : null });
  await shot(name, note, settle);
};
const P = await import(new URL('./js/propagate/index.js', document.baseURI).href);
const dot = (a, c) => a.x * c.x + a.y * c.y + a.z * c.z;
const dirOf = (id, world) => {
  const t = sr.clock.now(); const rec = sr.recordById(id); const p = P.propagate(rec, t); const pos = sr.stage.toScene(p, p.frame, t);
  const c = sr.worlds.meshFor(world).position; return unit({ x: pos.x - c.x, y: pos.y - c.y, z: pos.z - c.z });
};
const lightUp = async (id, world, stepMs, n) => {
  let best = null; const t0 = sr.clock.now();
  for (let k = 0; k < n; k++) {
    sr.clock.goTo(t0 + k * stepMs); await sleep(250);
    const c = dot(dirOf(id, world), sunward(world));
    if (!best || c > best.c) best = { c, t: t0 + k * stepMs };
  }
  sr.clock.goTo(best.t); await sleep(1500); out.lit = out.lit || {}; out.lit[id] = +best.c.toFixed(3);
};
/** The drawn file of a site: its extent along its own up and the tilt of its longest axis, in its wrapper's frame. */
const lie = (id) => {
  try {
    let found = null;
    sr.scene.traverse((n) => { if (!found && n.userData && n.userData.recordId === id && n.userData.realModel) found = n; });
    if (!found) return { file: false };
    const inner = found.children[0]; if (!inner) return { file: true };
    found.updateMatrixWorld(true);
    const inv = found.matrixWorld.clone().invert();
    const pts = []; const v = new (found.position.constructor)();
    inner.traverse((o) => { if (!o.isMesh) return; const Pa = o.geometry.attributes.position; for (let i = 0; i < Pa.count; i += 3) { v.fromBufferAttribute(Pa, i).applyMatrix4(o.matrixWorld).applyMatrix4(inv); pts.push([v.x, v.y, v.z]); } });
    const ys = pts.map((p) => p[1]); const lo = Math.min(...ys), hi = Math.max(...ys);
    const xs = pts.map((p) => p[0]); const zs = pts.map((p) => p[2]);
    const span = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...zs) - Math.min(...zs));
    return { file: true, heightOverSpan: +((hi - lo) / span).toFixed(3), lowest: +lo.toFixed(4) };
  } catch (e) { return { error: String(e) }; }
};
try { sr.clock.setPaused(true); sr.clock.goTo(Date.UTC(2026, 11, 1, 0, 0)); } catch { /* the clock stays live */ }
on('landing-sites');
need(await until(() => !!sr.recordById('im-2') && !!sr.recordById('im-1'), 60000), 'im-2 or im-1 never loaded');
sr.setStage('moon');
await sleep(6000);
await lightUp('im-2', 'moon', 86400e3, 30);
if (await go('im-2', null, 9000)) {
  await sleep(4000);
  out.models['im-2'] = lie('im-2');
  out.arrival = camState().distance;
  out.lowArrival = sr.lowArrivalLast || null;
  out.lamp = (document.querySelector('.sr-card button[data-action="flood"]') || {}).getAttribute ? document.querySelector('.sr-card button[data-action="flood"]').getAttribute('aria-pressed') : null;
  out.cameraUpDotGroundUp = (() => { try { const a = sr.heroes.arrivalOf('im-2'); const u = sr.camera.up; return a ? +(u.x * a.up.x + u.y * a.up.y + u.z * a.up.z).toFixed(3) : null; } catch { return null; } })();
  await snap('01-athena-arrival', 'Athena (IM-2) as the app arrives: the usual flight, then the low move 12 degrees over its ground, its lamp on (our lamp, the card says so)', 2000);
  try { rig.flyTo({ distance: out.arrival / 3, ms: 0 }); } catch (e) { out.problems.push('closer: ' + e); }
  await sleep(4000);
  await snap('02-athena-close', 'Athena from a third of the arrival distance: the Nova-C body flat on its side, the upper legs in the air', 1500);
}
await lightUp('im-1', 'moon', 86400e3, 30);
if (await go('im-1', null, 9000)) {
  await sleep(4000);
  out.models['im-1'] = lie('im-1');
  await snap('03-odysseus-arrival', 'Odysseus (IM-1) the same way: the same file as it was built, its long axis about 30 degrees up', 2000);
}
try { sr.quality.setChoice('low', { keep: false }); } catch (e) { out.problems.push('low quality: ' + e); }
await sleep(3000);
await lightUp('im-2', 'moon', 86400e3, 30);
if (await go('im-2', null, 9000)) {
  await sleep(4000);
  out.models['im-2-low'] = lie('im-2');
  await snap('04-athena-tier0', `Athena at Low quality (tier ${sr.quality ? sr.quality.plan().tier : '?'}, stripped), as a weak phone draws it`, 2000);
}
need(out.models['im-2'] && out.models['im-2'].file, 'Athena\'s file was not drawn');
// THE SAME SIDE VIEW OF BOTH: the camera low over each site's ground (its own up and east), at the arrival distance, lit by the
// card's Light it so the shape can be judged near the pole. Odysseus's long axis rises about 30 degrees; Athena's lies level.
const side = async (id, name, note) => {
  if (!(await go(id, null, 9000))) return;
  await sleep(3000);
  const up = dirOf(id, 'moon'); const east = unit(cross(north('moon'), up));
  try { rig.flyTo({ offset: unit(mix(up, 0.18, east, 1)), distance: out.arrival * 0.6, ms: 0 }); } catch (e) { out.problems.push('side ' + id + ': ' + e); }
  const light = [...document.querySelectorAll('.sr-card button[data-action="flood"]')][0];
  if (light && light.getAttribute('aria-pressed') !== 'true') light.click();
  await sleep(4500);
  await snap(name, note, 1500);
};
try { sr.quality.setChoice('auto', { keep: false }); } catch { /* as it was */ }
await sleep(2000);
await side('im-2', '05-athena-side', 'Athena from the side, low over its ground, Light it on: the Nova-C body level on its side, two legs up');
await side('im-1', '06-odysseus-side', 'Odysseus the same way: the same file as built, its long axis about 30 degrees up, resting on its tank');
try { sr.clock.setPaused(false); sr.clock.live(); } catch { /* left as it was */ }
const fail = out.problems.length ? out.problems.join(' | ') : undefined;
return finish({ ...out, fail });
