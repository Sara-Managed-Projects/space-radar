// variable-stars: a variable star's close-up follows the card's light curve (sky/variables.js) on the map's clock (the stars-next
// package). Betelgeuse at four radii before the Great Dimming (2019-10-01) and in its depth (2020-02-12), both measured; Mira at its
// modelled maximum and minimum nearest now. On a ref without the change the disc does not change (the before).
look.probe = 'variable-stars';
const out = { scenes: [], problems: [] };
const guard = async (name, fn) => { try { await fn(); } catch (e) { out.problems.push(`${name}: ${String((e && e.stack) || e).slice(0, 400)}`); } };
const disc = () => { try { const s = sr.starDisc ? sr.starDisc.state() : null; return s ? { id: s.id, drawn: s.drawn, radiusPx: Math.round(s.radiusPx), look: s.look, radiusKm: s.radiusKm, teffK: s.teffK, variable: s.variable || null, clock: new Date(sr.clock.now()).toISOString(), magNow: (() => { const row = rows.find((x) => x.id === (s.variable || {}).id); return row ? V.magAt(row, sr.clock.now()) : null; })() } : null; } catch (e) { return { error: String(e) }; } };
const snap = async (name, note, ms = 5000) => { await sleep(ms); out.scenes.push({ name, note, disc: disc() }); await shot(name, note, 500); };
const V = await import('/js/sky/variables.js');
const rows = await (await fetch('/data/variables.json')).json().then((d) => d.rows);
sr.setStage('stellar');
await stage('stellar', 9000);
for (const id of ['exoplanets', 'systems', 'exotics', 'deep-sky']) { try { sr.setLayerOn(id, false); } catch { /* not on this build */ } }
const find = (id) => sr.recordById(id) || (sr.stars3d && sr.stars3d.records ? sr.stars3d.records().find((r) => r.id === id) : null);
const meet = async (id) => {
  const r = find(id);
  if (!r) { look.missing.push(id); return null; }
  sr.select(r, { fly: true, undo: false });
  await until(() => sr.starDisc && sr.starDisc.state().id === r.id, 30000, 500);
  await sleep(20000);
  const st = sr.starDisc.state();
  const u = st.radiusKm ? st.radiusKm / sr.stage.unitKm : 0;
  if (u > 0) { rig.state.minDistance = Math.min(rig.state.minDistance, u * 2); rig.flyTo({ distance: u * 4, ms: 0 }); }
  return r;
};
await guard('betelgeuse', async () => {
  const r = await meet('hip-27989');
  if (!r) return;
  // from the Sun's side, the view the 2020 VLT/SPHERE picture was taken from (the veil is on the face turned to us)
  if (r.pos) { const d = [-r.pos.x, -r.pos.z, r.pos.y]; const n = Math.hypot(...d); rig.flyTo({ azimuth: Math.atan2(d[0] / n, d[2] / n), polar: Math.acos(Math.max(-1, Math.min(1, d[1] / n))), ms: 0 }); await sleep(3000); }
  for (const [day, words] of [['2019-10-01', 'before the Great Dimming (V 0.5, measured)'], ['2020-02-12', 'in the depth of the Great Dimming (V 1.6, measured)']]) {
    sr.clock.goTo(Date.parse(`${day}T00:00:00Z`));
    await snap(`betelgeuse-${day}`, `Betelgeuse ${words}, four radii out`, 5000);
  }
});
await guard('mira', async () => {
  const row = rows.find((x) => x.name === 'Mira');
  if (!row || !(await meet('hip-10826'))) return;
  const now = Date.now(), day = 86400e3;
  let best = { max: [now, 99], min: [now, -99] };
  for (let t = now - 200 * day; t < now + 200 * day; t += day) { const m = V.magAt(row, t); if (m < best.max[1]) best.max = [t, m]; if (m > best.min[1]) best.min = [t, m]; }
  out.mira = { max: [new Date(best.max[0]).toISOString().slice(0, 10), +best.max[1].toFixed(2)], min: [new Date(best.min[0]).toISOString().slice(0, 10), +best.min[1].toFixed(2)] };
  sr.clock.goTo(best.max[0]); await snap('mira-max', `Mira at its modelled maximum (V ${best.max[1].toFixed(1)}), four radii out`, 5000);
  sr.clock.goTo(best.min[0]); await snap('mira-min', `Mira at its modelled minimum (V ${best.min[1].toFixed(1)}), four radii out`, 5000);
});
if (out.problems.length) out.fail = out.problems.join('; ');
return finish(out);
