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
for (const [host, wd, label] of [['hip-32349', 'sirius-b', 'Sirius'], ['hip-37279', 'procyon-b', 'Procyon'], ['hip-19849', '40-eri-b', '40 Eridani']]) {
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
    // eight directions round the pair's line: the first that puts both on the screen, B right of A, clear of the sidebar
    const dn = unit(d);
    const side2 = unit(cross(dn, side));
    for (let k = 0; k < 8; k += 1) {
      const t = (k * Math.PI) / 4;
      const off = { x: Math.cos(t) * side.x + Math.sin(t) * side2.x, y: Math.cos(t) * side.y + Math.sin(t) * side2.y, z: Math.cos(t) * side.z + Math.sin(t) * side2.z };
      rig.flyTo({ targetScene: mid, offset: off, distance: sepU * 4.5, ms: 0 }); // (the rig keeps the selected star A where the app frames it)
      await sleep(900);
      const pa = screenX(a), pb = screenX(b);
      if (Math.abs(pa.y) < 0.7 && Math.abs(pb.y) < 0.7 && pa.x > -0.25 && pb.x > -0.25 && pa.x < 0.8 && pb.x < 0.8) break;
    }
    // and the pair a little right of the middle, so the sidebar hides neither
    out[wd].onScreen = { a: screenX(a), b: screenX(b) };
    // what is drawn where: every candidate light, projected (normalised device coordinates)
    {
      const P = (p) => { const v = sr.camera.position.clone().set(p.x, p.y, p.z).project(sr.camera); return [+v.x.toFixed(3), +v.y.toFixed(3)]; };
      const seen = {};
      seen.recordA = P(scenePos(A)); seen.recordB = P(scenePos(B));
      if (sr.starDisc && sr.starDisc.mesh) seen.disc = P(sr.starDisc.mesh.position);
      sr.scene.traverse((o) => {
        if (!o.isPoints || !o.visible || !o.geometry || !o.geometry.attributes.position) return;
        const pa = o.geometry.attributes.position, mag = o.geometry.attributes.aAbsMag;
        const n = Math.min(pa.count, o.geometry.drawRange && Number.isFinite(o.geometry.drawRange.count) ? o.geometry.drawRange.count : pa.count);
        for (let i = 0; i < n; i += 1) {
          const q = { x: pa.array[i * 3], y: pa.array[i * 3 + 1], z: pa.array[i * 3 + 2] };
          const v = sr.camera.position.clone().set(q.x, q.y, q.z);
          if (v.distanceTo(sr.camera.position) > sepU * 40) continue;
          const s2 = P(q);
          (seen[o.name || '?'] = seen[o.name || '?'] || []).push({ i, ndc: s2, absMag: mag ? +mag.array[i].toFixed(2) : null });
        }
      });
      out[wd].lights = seen;
    }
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
