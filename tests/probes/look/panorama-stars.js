// panorama-stars: the Milky Way panorama's own stars against the catalogue's (the stars-next package). Since 2026-12-11 the 2k map is
// NASA SVS's background without the Hipparcos and Tycho stars, as the 4k always was; before, Solar System Scope's painting carried
// baked stars that sat beside the catalogue's. Three places, each a full picture and a zoom: the Nearby stars rung 126 au behind
// the Sun looking at Orion, the sky from Flagstaff at night looking at Orion, and the first screen. The 2k map is held (the texture
// tiers would swap in the 4k, which is starless on both refs).
look.probe = 'panorama-stars';
const out = { scenes: [], problems: [] };
const LY_KM = 9.4607304725808e12;
const guard = async (name, fn) => { try { await fn(); } catch (e) { out.problems.push(`${name}: ${String((e && e.stack) || e).slice(0, 400)}`); } };
const snap = async (name, note, ms = 5000) => { await sleep(ms); out.scenes.push({ name, note }); await shot(name, note, 500); };
try { if (sr.texTiers && sr.texTiers.hold) sr.texTiers.hold(0); } catch { /* not on this build */ }
await guard('first', async () => {
  // the fainter stars arrive after the first visit (where the build has them)
  await until(() => sr.starfield && sr.starfield.faintCount && sr.starfield.faintCount() > 0, 30000, 500);
  out.faint = sr.starfield && sr.starfield.faintCount ? sr.starfield.faintCount() : null;
  await snap('first-screen', 'the first screen: the sky behind the Earth', 3000);
});
await guard('ground', async () => {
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
  const h = A.Horizon(new Date(t), o, 5.6, 1.0, 'normal');
  sr.skyView.lookAtDeg(h.azimuth, Math.max(12, h.altitude));
  await snap('ground-orion', 'the sky from Flagstaff at night, Orion', 5000);
  if (sr.skyView.exit) sr.skyView.exit();
  await sleep(3000);
});
await guard('rung', async () => {
  sr.clock.goTo(Date.now());
  sr.setStage('stellar');
  await stage('stellar', 9000);
  for (const id of ['exoplanets', 'systems', 'exotics', 'extremes-more', 'pulsars', 'beyond-more', 'quasars', 'deep-sky']) { try { sr.setLayerOn(id, false); } catch { /* not on this build */ } }
  const e = 23.4392911 * Math.PI / 180;
  const A = sr.stage.affineFrom('sun-inertial', sr.stage.tMs);
  const at = (raDeg, decDeg, ly) => { const ra = raDeg * Math.PI / 180, dec = decDeg * Math.PI / 180; const q = [Math.cos(dec) * Math.cos(ra), Math.cos(dec) * Math.sin(ra), Math.sin(dec)]; const k = [q[0], q[1] * Math.cos(e) + q[2] * Math.sin(e), -q[1] * Math.sin(e) + q[2] * Math.cos(e)].map((v) => v * ly * LY_KM); const pp = [0, 1, 2].map((i) => A.o[i] + A.x[i] * k[0] + A.y[i] * k[1] + A.z[i] * k[2]); return { x: pp[0], y: pp[1], z: pp[2] }; };
  const sun = at(0, 0, 0), orion = at(83.0, 0.5, 20);
  rig.flyTo({ targetScene: orion, offset: unit({ x: sun.x - orion.x, y: sun.y - orion.y, z: sun.z - orion.z }), distance: 20.002 * LY_KM / sr.stage.unitKm, ms: 0 });
  await snap('rung-orion', 'the Nearby stars rung, 126 au behind the Sun, looking at Orion', 8000);
});
if (out.problems.length) out.fail = out.problems.join('; ');
return finish(out);
