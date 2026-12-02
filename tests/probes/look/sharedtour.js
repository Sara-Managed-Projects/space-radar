// sharedtour: the shared "Deimos" tour of 2 Dec 2026 (?sr-trip=z3zmg6na7tfx), stop by stop, through the public map API as the
// account's player flies it (platform/tools/play.js): the Moon, Mars and Pluto at the distances the author saved, each
// stop with the stage it was taken on. On main the stage is dropped and the map stays on the Earth's stage, where Mars and
// Pluto are drawn enlarged: the camera ends at or inside the disc (the bug). On a ref with the fix it moves to each world's
// stage first. Run it with `-f ref=main` for the before. Returns, per stop, the stage, the camera's distance in km and in
// the world's drawn radii (above 1 is outside the disc).
look.probe = 'sharedtour';
const out = { stops: [] };
out.api = await until(() => window.srMap && window.srMap.camera, 60000);
const STOPS = [
  { target: 'moon', azimuthDeg: 14.3, polarDeg: 90, distanceKm: 6080.9 },
  { target: 'mars', stage: 'mars', azimuthDeg: 59.4, polarDeg: 91.4, distanceKm: 11863.2 },
  { target: 'pluto', stage: 'pluto', azimuthDeg: 180, polarDeg: 86.4, distanceKm: 4159.05 },
];
// The player's window fit (platform/tools/play.js fitOf): a narrower window than the author's 16:10 stands back by
// the aspect, so a phone held upright sees the same width of sky.
const fit = Math.min(4, Math.max(1, 1.6 / (innerWidth / innerHeight)));
out.fit = +fit.toFixed(2);
for (const s0 of STOPS) {
  if (!out.api) break;
  const s = { ...s0, distanceKm: s0.distanceKm * fit };
  await window.srMap.camera.fly(s, { ms: 3000 });
  await shot(`stop-${s.target}`, `${s.target} at ${s.distanceKm} km, as the tour plays it`, 4000);
  const cam = window.srMap.camera.get();
  const rKm = sr.worlds && sr.worlds.drawnRadiusUnits ? sr.worlds.drawnRadiusUnits(s.target) * (sr.stage ? sr.stage.unitKm : 1000) : null;
  out.stops.push({ target: s.target, savedKm: s0.distanceKm, stage: cam.stage, distanceKm: Math.round(cam.distanceKm), drawnRadiusKm: rKm && Math.round(rKm), radii: rKm ? +(cam.distanceKm / rKm).toFixed(2) : null });
}
if (!out.api) out.fail = 'window.srMap never came';
return finish(out);
