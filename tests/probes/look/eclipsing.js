// eclipsing: Algol as two stars on their measured orbit (scene/companions.js, scene/stardisc.js's close pair; the stars-next package).
// Algol A selected, both discs drawn: from the Sun's side out of eclipse, from the Sun's side at a primary minimum (Kreiner's
// ephemeris: B in front of A, the eclipse as the Earth sees it), and from the side at the same instant (the geometry).
look.probe = 'eclipsing';
const out = { scenes: [], problems: [] };
const guard = async (name, fn) => { try { await fn(); } catch (e) { out.problems.push(`${name}: ${String((e && e.stack) || e).slice(0, 400)}`); } };
const disc = () => { try { const s = sr.starDisc ? sr.starDisc.state() : null; return s ? { id: s.id, drawn: s.drawn, radiusPx: Math.round(s.radiusPx), teffK: s.teffK, pair: s.pair ? { id: s.pair.id, drawn: s.pair.drawn, radiusPx: Math.round(s.pair.radiusPx), teffK: s.pair.teffK } : null } : null; } catch (e) { return { error: String(e) }; } };
const snap = async (name, note, ms = 4000) => { await sleep(ms); out.scenes.push({ name, note, disc: disc(), clock: new Date(sr.clock.now()).toISOString() }); await shot(name, note, 500); };
const rows = await (await fetch('/data/variables.json')).json().then((d) => d.rows);
const algol = rows.find((x) => x.name === 'Algol');
const DAY = 86400e3, JD0 = 2440587.5;
const minAt = (n) => (algol.linear.epochJd + n * algol.linear.periodD - JD0) * DAY;
sr.setStage('stellar');
await stage('stellar', 9000);
for (const id of ['exoplanets', 'systems', 'exotics', 'deep-sky']) { try { sr.setLayerOn(id, false); } catch { /* not on this build */ } }
await guard('algol', async () => {
  const A = sr.recordById('hip-14576') || sr.stars3d.records().find((r) => r.id === 'hip-14576');
  if (!A) { look.missing.push('hip-14576'); return; }
  sr.select(A, { fly: true, undo: false });
  await until(() => sr.starDisc && sr.starDisc.state().id === A.id, 30000, 500);
  await sleep(20000);
  const n = Math.round((Date.now() - minAt(0)) / (algol.linear.periodD * DAY));
  const rA = sr.starDisc.state().radiusKm / sr.stage.unitKm;
  const sunSide = () => { const d = [-A.pos.x, -A.pos.z, A.pos.y]; const k = Math.hypot(...d); return { azimuth: Math.atan2(d[0] / k, d[2] / k), polar: Math.acos(Math.max(-1, Math.min(1, d[1] / k))) }; };
  rig.state.minDistance = Math.min(rig.state.minDistance, rA * 2);
  // out of eclipse: a quarter period after the minimum, B beside A on the sky
  sr.clock.goTo(minAt(n) + 0.25 * algol.linear.periodD * DAY);
  rig.flyTo({ ...sunSide(), distance: rA * 14, ms: 0 });
  await snap('algol-out', 'Algol from the Sun\'s side, a quarter period after a primary minimum: B beside A', 5000);
  sr.clock.goTo(minAt(n));
  rig.flyTo({ ...sunSide(), distance: rA * 14, ms: 0 });
  await snap('algol-min', 'Algol from the Sun\'s side at a primary minimum (Kreiner 2004): B in front of A, the eclipse the Earth sees', 5000);
  rig.flyTo({ azimuth: sunSide().azimuth + Math.PI / 2, polar: sunSide().polar, distance: rA * 14, ms: 0 });
  await snap('algol-side', 'the same instant from the side: B between A and the Sun', 5000);
});
if (out.problems.length) out.fail = out.problems.join('; ');
return finish(out);
