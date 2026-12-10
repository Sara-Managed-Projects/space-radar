// stars-binary: the white dwarfs that circle bright stars (scene/companions.js, registry/star-companions.yaml): Sirius A and B
// seen together from about three times their separation, then Sirius B selected and met close (its card beside it), then the
// same for Procyon. Beside each picture: the pair's separation in au and the disc's state.
look.probe = 'stars-binary';
const out = { scenes: [], problems: [] };
const AU_KM = 149597870.7;
const guard = async (name, fn) => { try { await fn(); } catch (e) { out.problems.push(`${name}: ${String((e && e.stack) || e).slice(0, 400)}`); } };
const disc = () => { try { const s = sr.starDisc ? sr.starDisc.state() : null; return s ? { id: s.id, drawn: s.drawn, radiusPx: Math.round(s.radiusPx), look: s.look } : null; } catch { return null; } };
const snap = async (name, note, ms = 5000) => { await sleep(ms); out.scenes.push({ name, note, disc: disc() }); await shot(name, note, 500); };
sr.setStage('stellar');
await until(() => !!(sr.stars3d && sr.stars3d.records && sr.stars3d.records().some((r) => r.id === 'sirius-b')), 120000, 500);
await stage('stellar', 9000);
for (const id of ['exoplanets', 'systems', 'exotics', 'extremes-more', 'pulsars', 'beyond-more', 'quasars', 'deep-sky']) { try { sr.setLayerOn(id, false); } catch { /* not on this build */ } }
const rec = (id) => sr.recordById(id) || sr.stars3d.records().find((r) => r.id === id) || null;
const scenePos = (r) => { const v = { x: 0, y: 0, z: 0 }; const p = sr.stage.toScene(r.pos, r.frame || 'sun-inertial', sr.stage.tMs); return p ? { x: p.x, y: p.y, z: p.z } : v; };
for (const [host, wd, label] of [['hip-32349', 'sirius-b', 'Sirius'], ['hip-37279', 'procyon-b', 'Procyon']]) {
  await guard(wd, async () => {
    const A = rec(host), B = rec(wd);
    if (!A || !B) { out.problems.push(`${wd}: no record (${!!A}, ${!!B})`); return; }
    const sepAu = Math.hypot(B.pos.x - A.pos.x, B.pos.y - A.pos.y, B.pos.z - A.pos.z) / AU_KM;
    out[wd] = { sepAu: +sepAu.toFixed(2), name: B.name, why: B.meta.why };
    sr.select(A, { fly: true, undo: false });
    await sleep(22000);
    const a = scenePos(A), b = scenePos(B);
    const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, z: (a.z + b.z) / 2 };
    const sepU = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
    rig.state.minDistance = Math.min(rig.state.minDistance, sepU * 0.5);
    // look across the pair, from the side, so both are in the frame
    const d = { x: b.x - a.x, y: b.y - a.y, z: b.z - a.z };
    const side = unit(cross(d, { x: 0, y: 1, z: 0 }));
    // and from the side where B lands right of A on the screen, clear of the sidebar on the left
    const screenX = (p) => { const v = sr.camera.position.clone().set(p.x, p.y, p.z).project(sr.camera); return { x: v.x, y: v.y }; };
    rig.flyTo({ targetScene: mid, offset: side, distance: sepU * 2.2, ms: 0 });
    await sleep(1500);
    if (screenX(b).x < screenX(a).x) { rig.flyTo({ targetScene: mid, offset: { x: -side.x, y: -side.y, z: -side.z }, distance: sepU * 2.2, ms: 0 }); await sleep(1500); }
    // and the pair a little right of the middle, so the sidebar hides neither
    out[wd].onScreen = { a: screenX(a), b: screenX(b) };
    await snap(`${wd}-pair`, `${label} A and B together, ${sepAu.toFixed(1)} au apart on the paper's orbit today, seen from the side`, 6000);
    sr.select(B, { fly: true, undo: false });
    await until(() => sr.starDisc && sr.starDisc.state().id === B.id, 30000, 500);
    await sleep(20000);
    const st = sr.starDisc.state();
    const u = st.radiusKm ? st.radiusKm / sr.stage.unitKm : 0;
    if (u > 0) { rig.state.minDistance = Math.min(rig.state.minDistance, u * 2); rig.flyTo({ distance: u * 4, ms: 0 }); }
    await snap(`${wd}-close`, `${B.name} selected, four radii out, its card beside it`, 7000);
  });
}
if (out.problems.length) out.fail = out.problems.join('; ');
return finish(out);
