// be-stars: the Be stars' discs (registry/be-discs.yaml) round their close-up stars, and Achernar drawn as the measured fast rotator
// it is (Domiciano de Souza et al. 2014). Each star selected and met from about three of its disc's half widths (Achernar: four radii).
look.probe = 'be-stars';
const out = { scenes: [], problems: [] };
const guard = async (name, fn) => { try { await fn(); } catch (e) { out.problems.push(`${name}: ${String((e && e.stack) || e).slice(0, 400)}`); } };
const disc = () => { try { const s = sr.starDisc ? sr.starDisc.state() : null; return s ? { id: s.id, drawn: s.drawn, radiusPx: Math.round(s.radiusPx), flattened: s.flattened, look: s.look } : null; } catch { return null; } };
const snap = async (name, note, ms = 6000) => { await sleep(ms); out.scenes.push({ name, note, disc: disc() }); await shot(name, note, 500); };
sr.setStage('stellar');
await stage('stellar', 9000);
for (const id of ['exoplanets', 'systems', 'exotics', 'deep-sky']) { try { sr.setLayerOn(id, false); } catch { /* not on this build */ } }
const find = (id) => sr.recordById(id) || (sr.stars3d && sr.stars3d.records ? sr.stars3d.records().find((r) => r.id === id) : null);
for (const [id, label, far] of [['hip-4427', 'gamma Cassiopeiae and its disc', 16], ['hip-26451', 'zeta Tauri, its disc nearly edge-on', 22], ['hip-78401', 'delta Scorpii and its wide disc', 55], ['hip-7588', 'Achernar, the measured spinner', 4]]) {
  await guard(id, async () => {
    const r = find(id);
    if (!r) { look.missing.push(id); return; }
    sr.select(r, { fly: true, undo: false });
    await until(() => sr.starDisc && sr.starDisc.state().id === r.id, 30000, 500);
    await sleep(20000);
    const st = sr.starDisc.state();
    const u = st.radiusKm ? st.radiusKm / sr.stage.unitKm : 0;
    if (u > 0) { rig.state.minDistance = Math.min(rig.state.minDistance, u * 2); rig.flyTo({ distance: u * far, ms: 0 }); }
    await snap(`${id}`, `${label}, ${far} radii out`, 7000);
  });
}
if (out.problems.length) out.fail = out.problems.join('; ');
return finish(out);
