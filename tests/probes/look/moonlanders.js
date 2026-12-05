// moonlanders: landers on the Moon at the app's real arrival (forge #823, and the #1544 check of 2026-12-05): Chang'e 3,
// Apollo 11, Odysseus (IM-1) and Athena (IM-2, where the ref has its row), each at a FIXED instant its site is lit (one
// instant per site, the same in every run, so a before and an after are comparable), at the quality the device is given and
// at Low (tier 0). Then a second pass that meets Athena FIRST and the others after it, so anything Athena's own arrival (its
// low move, its screen up, its lamp) leaves behind shows on the next site.
// For each: whether the camera is on the site's side of the Moon (not behind the limb), its up against the site's up, its
// distance, and the ground patch (there, drawn in what order).
//   gh workflow run look.yml -f probe=moonlanders -f ref=<full sha>
look.probe = 'moonlanders';
const out = { scenes: [], problems: [], at: {} };
const need = (cond, msg) => { if (!cond) out.problems.push(msg); return cond; };
const on = (id) => { try { if (!sr.isLayerOn(id)) sr.setLayerOn(id, true); } catch { out.problems.push(`no layer ${id}`); } };
const P = await import(new URL('./js/propagate/index.js', document.baseURI).href);
const LIT = { 'change-3': Date.UTC(2027, 0, 1, 0), 'apollo-11': Date.UTC(2026, 11, 23, 0), 'im-1': Date.UTC(2026, 11, 3, 0), 'im-2': Date.UTC(2026, 11, 2, 0) };
const siteScene = (id) => { const t = sr.clock.now(); const rec = sr.recordById(id); const p = P.propagate(rec, t); return sr.stage.toScene(p, p.frame, t); };
const read = (id) => {
  try {
    const s = siteScene(id); const c = sr.worlds.meshFor('moon').position; const cam = sr.camera.position; const up = sr.camera.up;
    const ground = unit({ x: s.x - c.x, y: s.y - c.y, z: s.z - c.z });
    const toCam = unit({ x: cam.x - s.x, y: cam.y - s.y, z: cam.z - s.z });
    let patch = null;
    sr.scene.traverse((n) => { if (!patch && n.name === 'ground-patch' && n.parent && n.parent.userData && n.parent.userData.recordId === id) patch = n; });
    const orders = []; if (patch) patch.traverse((n) => { if (n.isMesh) orders.push(n.renderOrder); });
    return {
      camAboveGround: +(toCam.x * ground.x + toCam.y * ground.y + toCam.z * ground.z).toFixed(3), // > 0: on the site's side
      upDotGround: +(up.x * ground.x + up.y * ground.y + up.z * ground.z).toFixed(3),
      distance: +Math.hypot(cam.x - s.x, cam.y - s.y, cam.z - s.z).toFixed(4),
      patch: patch ? { visible: patch.visible, orders: [...new Set(orders)] } : null,
      tiles: (() => { try { const st = sr.quality.tiles(); return st && st.sets ? Object.fromEntries(Object.entries(st.sets).map(([k, l]) => [k, { world: l.world, on: l.on, showing: l.showing, drawn: l.drawn, level: l.level }])) : null; } catch { return 'n/a'; } })(),
      lamp: (document.querySelector('.sr-card button[data-action="flood"]') || { getAttribute: () => null }).getAttribute('aria-pressed'),
    };
  } catch (e) { return { error: String(e) }; }
};
const meet = async (id, name) => {
  if (!sr.recordById(id)) { out.scenes.push({ id, missing: true }); return; }
  sr.clock.goTo(LIT[id]); await sleep(1500);
  if (!(await go(id, null, 9000))) return;
  await sleep(5000);
  out.at[name] = read(id);
  await shot(name, `${id} at the app's arrival at ${new Date(LIT[id]).toISOString().slice(0, 10)}`, 1500);
};
try { sr.clock.setPaused(true); } catch { /* live */ }
on('landing-sites');
await until(() => !!sr.recordById('im-1') && !!sr.recordById('apollo-11'), 60000);
sr.setStage('moon');
await sleep(6000);
for (const [tier, choice] of [['auto', 'auto'], ['tier0', 'low']]) {
  try { sr.quality.setChoice(choice, { keep: false }); } catch (e) { out.problems.push('quality ' + choice + ': ' + e); }
  await sleep(2500);
  for (const id of ['change-3', 'apollo-11', 'im-1', 'im-2']) await meet(id, `${tier}-${id}`);
}
// Athena first, then the others: does anything of hers stay?
try { sr.quality.setChoice('auto', { keep: false }); } catch { /* as it was */ }
await sleep(2500);
for (const id of ['im-2', 'change-3', 'apollo-11']) await meet(id, `after-athena-${id}`);
try { sr.clock.setPaused(false); sr.clock.live(); } catch { /* as it was */ }
for (const [k, v] of Object.entries(out.at)) need(!v || v.error || v.camAboveGround > 0, `${k}: the camera is behind the Moon (${v && v.camAboveGround})`);
const fail = out.problems.length ? out.problems.join(' | ') : undefined;
return finish({ ...out, fail });
