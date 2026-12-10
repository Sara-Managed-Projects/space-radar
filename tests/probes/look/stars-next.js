// stars-next: the stars, far, mid and close (the stars-next package). One run walks every place the package changes, so a
// before (main) and an after (the branch) are the same pictures:
//   sky-earth      the sky behind the Earth on the first screen (scene/starfield.js)
//   sky-orion      the stellar rung from the Sun, looking at Orion (scene/stars3d.js): Betelgeuse orange, Rigel blue-white
//   mid-sirius-*   Sirius from 600 and 120 of its radii: a point with a glow, then a small disc (scene/stardisc.js)
//   hero-<star>    each star at about four radii out, where the flight leaves it (and Betelgeuse also from 2.6 radii):
//                  Proxima (red dwarf), Betelgeuse (red supergiant), Rigel (blue supergiant), Vega and Altair (fast spinners),
//                  Van Maanen's Star (a white dwarf of the catalogue) and Sirius B (NOT a record of the map: a stand-in record
//                  20 au from Sirius A with Sirius B's measured radius and temperature, for the picture only; the line says so)
//   sun-*          the Sun on its stage at arrival and closer (scene/sun.js)
// Beside each picture: the disc's state and the median of 30 frame intervals.
look.probe = 'stars-next';
const out = { scenes: [], problems: [] };
const LY_KM = 9.4607304725808e12;
const SUN_R_KM = 695700;
const frames = (n = 30, capMs = 30000) => new Promise((resolve) => {
  const stamps = [];
  const began = performance.now();
  const step = (t) => {
    stamps.push(t);
    if (stamps.length <= n && performance.now() - began < capMs) { requestAnimationFrame(step); return; }
    const gaps = [];
    for (let i = 1; i < stamps.length; i++) gaps.push(stamps[i] - stamps[i - 1]);
    gaps.sort((a, b) => a - b);
    resolve(gaps.length ? Math.round(gaps[Math.floor(gaps.length / 2)] * 10) / 10 : null);
  };
  requestAnimationFrame(step);
});
const disc = () => { try { const s = sr.starDisc ? sr.starDisc.state() : null; return s ? { id: s.id, drawn: s.drawn, radiusPx: Math.round(s.radiusPx), teffK: s.teffK, radiusKm: s.radiusKm && Math.round(s.radiusKm), flattened: s.flattened, look: s.look || null } : null; } catch (e) { return { error: String(e) }; } };
const snap = async (name, note, settleMs = 5000) => {
  await sleep(settleMs);
  const row = { name, note, medianMs: await frames(), disc: disc() };
  out.scenes.push(row);
  await shot(name, note, 500);
  return row;
};
const guard = async (name, fn) => { try { await fn(); } catch (e) { out.problems.push(`${name}: ${String((e && e.stack) || e).slice(0, 400)}`); } };
const findStar = (id, name) => {
  let rec = sr.recordById(id);
  if (!rec && sr.stars3d && sr.stars3d.records) rec = sr.stars3d.records().find((r) => r.id === id || r.name === name);
  if (!rec) { look.missing.push(`${name} (${id})`); }
  return rec || null;
};

// --- far: the sky behind the Earth, as the first screen draws it
await guard('sky-earth', async () => { await snap('sky-earth', 'the first screen: the Earth and the sky behind it (scene/starfield.js)', 4000); });

// --- far: the sky from the ground at night (sky/groundsky.js): Orion from Flagstaff, the brightest stars large
await guard('sky-ground', async () => {
  const A = await import('/vendor/astronomy.js');
  const DEG = Math.PI / 180;
  const p = { name: 'Flagstaff', latDeg: 35.2, lonDeg: -111.65, latRad: 35.2 * DEG, lonRad: -111.65 * DEG, altKm: 2.1, source: 'manual' };
  sr.setObserver(p);
  if (!sr.skyView.active) sr.skyView.enter(p);
  await until(() => sr.skyView.ownsSky, 20000, 200);
  const o = new A.Observer(p.latDeg, p.lonDeg, 0);
  const dark = A.SearchAltitude('Sun', o, -1, new Date(Date.UTC(2026, 11, 10, 12)), 2, -25).date.getTime();
  const t = dark + 3.5 * 3600e3;
  sr.clock.goTo(t);
  const eq = { ra: 5.6, dec: 1.0 }; // the middle of Orion, hours and degrees
  const h = A.Horizon(new Date(t), o, eq.ra, eq.dec, 'normal');
  sr.skyView.lookAtDeg(h.azimuth, Math.max(12, h.altitude));
  await sleep(4000);
  out.ground = { orionAlt: +h.altitude.toFixed(1), orionAz: +h.azimuth.toFixed(1) };
  await snap('sky-ground', 'the sky from Flagstaff at night, Orion (sky/groundsky.js)', 4000);
  sr.skyView.exit && sr.skyView.exit();
  await sleep(3000);
});

// --- far: the stellar rung from the Sun towards Orion
sr.setStage('stellar');
await until(() => !!(sr.stars3d && sr.stars3d.records && sr.stars3d.records().length > 1000), 120000, 500);
sr.setLayerOn('stars', true);
await stage('stellar', 9000);
for (const id of ['exoplanets', 'systems', 'exotics', 'extremes-more', 'pulsars', 'beyond-more', 'quasars', 'deep-sky']) { try { sr.setLayerOn(id, false); } catch { /* not on this build */ } }
const e = 23.4392911 * Math.PI / 180;
const A = sr.stage.affineFrom('sun-inertial', sr.stage.tMs);
const at = (raDeg, decDeg, ly) => {
  const ra = raDeg * Math.PI / 180, dec = decDeg * Math.PI / 180;
  const q = [Math.cos(dec) * Math.cos(ra), Math.cos(dec) * Math.sin(ra), Math.sin(dec)];
  const k = [q[0], q[1] * Math.cos(e) + q[2] * Math.sin(e), -q[1] * Math.sin(e) + q[2] * Math.cos(e)].map((v) => v * ly * LY_KM);
  const p = [0, 1, 2].map((i) => A.o[i] + A.x[i] * k[0] + A.y[i] * k[1] + A.z[i] * k[2]);
  return { x: p[0], y: p[1], z: p[2] };
};
const sun = at(0, 0, 0);
await guard('sky-orion', async () => {
  const orion = at(83.0, 0.5, 20);
  rig.flyTo({ targetScene: orion, offset: unit({ x: sun.x - orion.x, y: sun.y - orion.y, z: sun.z - orion.z }), distance: 20 * LY_KM / sr.stage.unitKm, ms: 0 });
  await sleep(6000);
  // which point layers draw this sky, and with what (the diagnosis of a change that does not show)
  out.pointsSeen = [];
  sr.scene.traverse((o) => { if (o.isPoints && o.visible) { const u = o.material && o.material.uniforms || {}; const pick = (k) => (u[k] ? +Number(u[k].value).toFixed(3) : undefined); out.pointsSeen.push({ name: o.name || (o.parent && o.parent.name) || '?', n: o.geometry && o.geometry.drawRange ? Math.min(o.geometry.drawRange.count, (o.geometry.attributes.position || {}).count || 0) : null, opacity: o.material && o.material.opacity, uGain: pick('uGain'), uGlow: pick('uGlow'), uShell: pick('uShell'), uMagLimit: pick('uMagLimit') }); } });
  await snap('sky-orion', 'the stellar rung from the Sun, looking at Orion: Betelgeuse top left, Rigel bottom right (scene/stars3d.js)', 8000);
  // which layer draws these stars: the same picture with the naked-eye sky (scene/starfield.js, 5 044 stars) hidden
  const sky = []; sr.scene.traverse((o) => { if (o.isPoints && o.visible && o.name === 'stars') sky.push(o); });
  sky.forEach((o) => { o.visible = false; });
  await snap('sky-orion-no5044', 'the same, scene/starfield.js hidden for the picture', 3000);
  sky.forEach((o) => { o.visible = true; });
  out.skyObjects = [];
  sr.scene.traverse((o) => { if ((o.isMesh || o.isPoints) && o.renderOrder <= -1) { let v = true; for (let p = o; p; p = p.parent) if (!p.visible) v = false; out.skyObjects.push({ type: o.type, name: o.name, parent: o.parent && o.parent.name, shown: v, ro: o.renderOrder, map: !!(o.material && o.material.map) }); } });
  const hid = []; sr.scene.traverse((o) => { if ((o.isMesh || o.isPoints) && o.renderOrder <= -1 && o.visible) { hid.push(o); } });
  hid.forEach((o) => { o.visible = false; });
  await snap('sky-orion-nosky', 'the same, every sky object (render order under 0) hidden for the picture', 3000);
  hid.forEach((o) => { o.visible = true; });
});

// --- mid and close: one star at a time
for (const id of ['exoplanets', 'systems', 'exotics']) { try { sr.setLayerOn(id, true); } catch { /* not on this build */ } } // back on: a planet host is drawn by the systems layer
const unitsOf = () => { const s = sr.starDisc ? sr.starDisc.state() : null; return s && s.radiusKm ? s.radiusKm / sr.stage.unitKm : 0; };
const arrive = async (rec) => {
  sr.select(rec, { fly: true, undo: false });
  await until(() => unitsOf() > 0, 30000, 500);
  await sleep(20000);
};
await guard('mid-sirius', async () => {
  const rec = findStar('hip-32349', 'Sirius');
  if (!rec) return;
  await arrive(rec);
  const u = unitsOf();
  rig.flyTo({ distance: u * 600, ms: 0 });
  await snap('mid-sirius-600', 'Sirius from 600 of its radii (some 7 au): a point and its glow, a disc 1-2 px wide', 6000);
  rig.flyTo({ distance: u * 120, ms: 0 });
  await snap('mid-sirius-120', 'Sirius from 120 of its radii (1.4 au): a small disc in its halo', 6000);
});
const HEROES = [
  ['proxima', 'hip-70890', 'Proxima Centauri', 'Proxima Centauri, a red dwarf: 0.14 Suns, 3 054 K (Boyajian et al. 2012)'],
  ['betelgeuse', 'hip-27989', 'Betelgeuse', 'Betelgeuse, a red supergiant (M2Ib): radius worked out from its brightness and colour'],
  ['rigel', 'hip-24436', 'Rigel', 'Rigel, a blue-white supergiant (B8Ia)'],
  ['vega', 'hip-91262', 'Vega', 'Vega, a fast spinner seen near its pole (measured shape)'],
  ['altair', 'hip-97649', 'Altair', 'Altair, a fast spinner seen from the side (measured shape, CHARA)'],
  ['vanmaanen', null, "Van Maanen's Star", "Van Maanen's Star, a white dwarf (DG) of the catalogue"],
];
for (const [key, id, name, label] of HEROES) {
  await guard(`hero-${key}`, async () => {
    const rec = findStar(id || `name:${name}`, name);
    if (!rec) return;
    await arrive(rec);
    // A planet host (Proxima) opens on its system's stage, where scene/systems.js draws it as a sphere (scene/starsphere.js).
    if (sr.stage.worldId !== 'stellar') {
      let mesh = null;
      await until(() => { sr.scene.traverse((o) => { if (!mesh && o.name && o.name.startsWith('systems:') && o.userData && o.userData.trueRadiusUnits > 0 && o.userData.recordId && !o.userData.planet) mesh = o; }); return !!mesh; }, 20000, 500);
      if (!mesh) { out.problems.push(`${name}: on ${sr.stage.worldId} and no star mesh`); return; }
      const r = mesh.userData.trueRadiusUnits;
      rig.state.minDistance = Math.min(rig.state.minDistance, r * 1.5);
      rig.flyTo({ targetScene: mesh.position.clone(), distance: r * 4, ms: 0 });
      await sleep(3000);
      out.systemStar = { stage: sr.stage.worldId, mesh: mesh.name, shader: mesh.material && mesh.material.type, scale: mesh.scale.x / r };
      await snap(`hero-${key}`, `${label}, about four radii out, on its system's stage (scene/systems.js with scene/starsphere.js)`, 6000);
      rig.flyTo({ targetScene: mesh.position.clone(), distance: r * 2.2, ms: 0 });
      await snap(`hero-${key}-near`, `${label}, 2.2 radii out`, 6000);
      return;
    }
    let u = unitsOf();
    if (!(u > 0)) { sr.select(rec, { fly: false, undo: false }); await sleep(8000); u = unitsOf(); }
    if (!(u > 0)) { out.problems.push(`${name}: no disc (no radius): disc ${JSON.stringify(disc())}, record ${JSON.stringify({ id: rec.id, klass: rec.klass, meta: rec.meta && { starIndex: rec.meta.starIndex, measuredRadiusSuns: rec.meta.measuredRadiusSuns } })}`); return; }
    rig.state.minDistance = Math.min(rig.state.minDistance, u * 2);
    rig.flyTo({ distance: u * 4, ms: 0 });
    await snap(`hero-${key}`, `${label}, about four radii out`, 6000);
    if (key === 'betelgeuse' || key === 'proxima') {
      rig.flyTo({ distance: u * 2.6, ms: 0 });
      await snap(`hero-${key}-near`, `${label}, 2.6 radii out (the nearest stop)`, 6000);
    }
  });
}
// Sirius B: a stand-in record (the map has no row for it), 20 au from Sirius A, with its measured radius and temperature.
await guard('hero-siriusb', async () => {
  const a = findStar('hip-32349', 'Sirius');
  if (!a || !a.pos || !sr.starDisc) return;
  const AU = 149597870.7;
  const n = Math.hypot(a.pos.x, a.pos.y, a.pos.z);
  const pos = { x: a.pos.x + 20 * AU * (a.pos.y / n), y: a.pos.y - 20 * AU * (a.pos.x / n), z: a.pos.z };
  const b = { ...a, id: 'look-sirius-b', name: 'Sirius B (stand-in for the picture)', pos, meta: { ...a.meta, starIndex: -1, hip: 0, rotator: null, measuredRadiusSuns: 0.0084, measuredTeffK: 25000, spect: 'DA2' } };
  sr.select(b, { fly: true, undo: false });
  await until(() => unitsOf() > 0 && sr.starDisc.state().id === b.id, 30000, 500);
  await sleep(15000);
  const u = unitsOf();
  out.siriusB = { disc: disc(), selected: sr.selected && sr.selected() ? sr.selected().id : null };
  rig.state.minDistance = Math.min(rig.state.minDistance, u * 2);
  rig.flyTo({ distance: u * 4, ms: 0 });
  await snap('hero-siriusb', 'Sirius B (a stand-in record for the picture: 0.0084 Suns, 25 000 K, Bond et al. 2017), four radii out, Sirius A 20 au behind', 6000);
});

// --- the Sun on its own stage
await guard('sun', async () => {
  await stage('sun', 8000);
  await go('sun', null, 6000);
  await until(() => sr.sunDetail && sr.sunDetail.state().on, 60000);
  await snap('sun-arrival', 'the Sun on its stage at arrival (scene/sun.js)', 5000);
  const d = rig.state.distance;
  rig.flyTo({ distance: d * 0.45, ms: 0 });
  await snap('sun-close', 'the Sun closer: granulation and the limb', 6000);
});

if (out.problems.length) out.fail = out.problems.join('; ');
return finish(out);
