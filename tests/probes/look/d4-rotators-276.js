// d4-rotators-276: Alderamin and Caph, the two fast spinners added for internal #276, each at about four radii out, from where the
//   flight arrives and again from a quarter of the way round the star (the same steps as d4-rotators).
//   Then from straight over the pole (c) and from the Sun's side (d), the view the paper's inclination is measured against.
// It looks at a ref with or without their rows: without them they are plain named stars of the catalogue, so the probe
// writes down whether each disc is flattened and the pictures show the difference. It fails only when a star cannot be found.
look.probe = 'd4-rotators-276';
const out = { step: {}, stars: {} };
const find = (id, name) => {
  const rec = sr.recordById(id) || (sr.stars3d && sr.stars3d.records ? sr.stars3d.records().find((r) => r.id === id || r.name === name) : null);
  if (!rec) { look.missing.push(id); out.fail = `${name} (${id}) not found`; }
  return rec || null;
};
const guard = async (name, fn) => { try { await fn(); out.step[name] = 'ok'; } catch (e) { out.step[name] = 'threw'; look.errors.push('probe: ' + name + ' threw: ' + (e && e.stack || e)); } };
sr.setStage('stellar'); await sleep(12000);

const one = async (key, id, name, label) => {
  await guard(key, async () => {
    const rec = find(id, name);
    if (!rec) return;
    sr.select(rec, { fly: true, undo: false });
    await sleep(25000);
    const st = sr.starDisc ? sr.starDisc.state() : null;
    const units = st && st.radiusKm ? st.radiusKm / sr.stage.unitKm : 0;
    if (units) { rig.flyTo({ distance: units * 4, ms: 0 }); await sleep(6000); }
    const after = sr.starDisc ? sr.starDisc.state() : null;
    out.stars[key] = { id: rec.id, flattened: after && after.flattened, drawn: after && after.drawn, radiusPx: after && Math.round(after.radiusPx), teffK: after && after.teffK };
    await shot(`d4-${key}-a`, `${label} about four radii out, from the side the flight arrived on`, 3000);
    rig.flyTo({ azimuth: rig.state.azimuth + Math.PI / 2, polar: rig.state.polar, ms: 0 });
    await sleep(5000);
    await shot(`d4-${key}-b`, `${label} from a quarter of the way round the star`, 3000);
    // c: from straight over the pole, where gravity darkening leaves the centre as bright as a round star's (a round star: any view);
    // d: from the Sun's side, the view the paper fitted (the inclination it gives is to this line of sight).
    const view = async (name, dir, words) => {
      if (!dir) return;
      const n = Math.hypot(dir[0], dir[1], dir[2]);
      if (!(n > 0)) return;
      rig.flyTo({ azimuth: Math.atan2(dir[0] / n, dir[2] / n), polar: Math.acos(Math.max(-1, Math.min(1, dir[1] / n))), ms: 0 });
      await sleep(5000);
      const s2 = sr.starDisc ? sr.starDisc.state() : null;
      out.stars[key + '-' + name] = { flattened: s2 && s2.flattened, pole: s2 && s2.pole };
      await shot(`d4-${key}-${name}`, `${label} ${words}`, 3000);
    };
    const now = sr.starDisc ? sr.starDisc.state() : null;
    const pole = now && now.pole ? now.pole : [0, 1, 0];
    await view('c', pole, now && now.pole ? 'from straight over its pole' : 'from above (round: the same as any view)');
    if (rec.pos) await view('d', [-rec.pos.x, -rec.pos.z, rec.pos.y], 'from the Sun\'s side, as the paper saw it');
  });
};
await one('alderamin', 'hip-105199', 'Alderamin', 'Alderamin (Zhao et al. 2009: Rpol 2.162, Req 2.740 Suns, axis 56 degrees from the line of sight)');
await one('caph', 'hip-746', 'Caph', 'Caph (Che et al. 2011: Rpol 3.06, Req 3.79 Suns, seen 20 degrees from its pole)');
// Two rotators already on main (#1416), as the reference for the shared code: the same four views.
await one('vega', 'hip-91262', 'Vega', 'Vega (Rpol 2.418, Req 2.726 Suns, seen 6 degrees from its pole)');
await one('altair', 'hip-97649', 'Altair', 'Altair (Rpol 1.565, Req 2.008 Suns, axis 51 degrees from the line of sight)');
return finish(out);
