// lander-light: what a visitor sees on clicking a landing site on the Moon, at the moment the map opens it (public #1694), and
// Chang'e 4 half a lunation on (the far side at night).
// Apollo 11, Apollo 17, Chang'e 4 and SLIM are each selected and flown to as a click does. Beside each picture: the Sun's
// height over the site at the clock's moment (degrees, from the site's own up and the Sun's direction), the clock, the
// stage, the exposure, and the mean brightness of the picture's middle (0 to 255, read back from the canvas), so a dark
// scene is a number, not an impression.
//   gh workflow run look.yml -f probe=lander-light -f ref=<branch>
look.probe = 'lander-light';
const out = { scenes: [], problems: [] };
const P = await import(new URL('./js/propagate/index.js', document.baseURI).href);
const posOf = (rec) => { const t = sr.clock.now(); const p = P.propagate(rec, t); return p ? sr.stage.toScene(p, p.frame, t) : null; };
const sunUpDeg = (rec, world) => {
  const p = posOf(rec); const m = sr.worlds.meshFor(world); if (!p || !m) return null;
  const u = unit({ x: p.x - m.position.x, y: p.y - m.position.y, z: p.z - m.position.z }); const s = sunward(world);
  return Math.round(Math.asin(Math.max(-1, Math.min(1, u.x * s.x + u.y * s.y + u.z * s.z))) * 180 / Math.PI * 10) / 10;
};
/** The mean brightness of the middle third of the canvas, read through a small 2D copy (WebGL keeps no buffer: read at once after a frame). */
const middleBrightness = async () => {
  await new Promise((r) => requestAnimationFrame(r));
  const cv = document.getElementById('stage'); if (!cv) return null;
  const c = document.createElement('canvas'); c.width = 96; c.height = 60; const g = c.getContext('2d');
  try { g.drawImage(cv, cv.width / 3, cv.height / 3, cv.width / 3, cv.height / 3, 0, 0, 96, 60); } catch { return null; }
  const d = g.getImageData(0, 0, 96, 60).data; let sum = 0; for (let i = 0; i < d.length; i += 4) sum += 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
  return Math.round(sum / (d.length / 4));
};
for (const id of ['apollo-11', 'apollo-17', 'change-4', 'slim']) {
  const rec = sr.recordById(id);
  if (!rec) { out.problems.push(`no record ${id}`); continue; }
  if (rec.layer && !sr.isLayerOn(rec.layer)) sr.setLayerOn(rec.layer, true);
  sr.select(rec, { fly: true, undo: false });
  // the flight's end, not a fixed wait: a phone's software renderer on the runner is slow, and a model is drawn smaller on the way
  await sleep(8000);
  try { await until(() => !rig.flightProgress || rig.flightProgress() === null || rig.flightProgress() >= 1, 60000, 500); } catch { /* fine */ }
  await sleep(6000);
  const world = (rec.meta && rec.meta.world) || rec.world || 'moon';
  const es = sr.worlds && sr.worlds.earthshine ? sr.worlds.earthshine() : null;
  const camKm = (() => { const p = posOf(rec); return p ? Math.round(sr.camera.position.distanceTo(p) * sr.stage.unitKm) : null; })();
  const row = { id, name: rec.name, clock: new Date(sr.clock.now()).toISOString(), stage: sr.stage.worldId, sunUpDeg: sunUpDeg(rec, world), exposure: sr.renderer ? sr.renderer.toneMappingExposure : null, middle: await middleBrightness(), cameraKm: camKm, earthshine: es ? { gain: Math.round(es.gain), adapt: Math.round(es.adapt * 100) / 100, drawn: Math.round(es.drawn * 1000) / 1000 } : null };
  out.scenes.push(row);
  await shot(`${id}-as-clicked`, `${rec.name} as a click opens it: ${row.clock}, the Sun ${row.sunUpDeg} degrees up, middle brightness ${row.middle}`, 1500);
  try { sr.select(null); } catch { /* fine */ }
  await sleep(1500);
}
// The far side at night (public #1694): Chang'e 4 half a lunation on, where the Earth is below its horizon and nothing lights it.
{
  const rec = sr.recordById('change-4');
  if (rec) {
    const t0 = sr.clock.now();
    sr.clock.goTo(t0 + 14.77 * 86400e3);
    sr.select(rec, { fly: true, undo: false });
    await sleep(16000);
    const row = { id: 'change-4', view: 'half a lunation on', clock: new Date(sr.clock.now()).toISOString(), sunUpDeg: sunUpDeg(rec, 'moon'), middle: await middleBrightness() };
    out.scenes.push(row);
    await shot('change-4-far-night', `Chang'e 4 half a lunation on: ${row.clock}, the Sun ${row.sunUpDeg} degrees up, middle brightness ${row.middle}`, 1500);
    try { sr.select(null); } catch { /* fine */ }
    sr.clock.goTo(t0);
  }
}
if (out.problems.length) out.fail = out.problems.join('; ');
return finish(out);
