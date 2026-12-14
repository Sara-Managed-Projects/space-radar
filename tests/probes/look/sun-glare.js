// sun-glare: the Sun rising over the Earth's limb, seen from six Earth radii out (scene/worlds.js sunGlare).
// The camera looks at the Earth's centre from the night side, `phi` degrees off the
// anti-Sun line, so the Sun is phi degrees from the Earth's centre in the picture and the limb is at 9.59 degrees.
// Pictures with the Sun wholly behind the limb, half behind it and clear of it, and the glare's share the map reports.
//   gh workflow run look.yml --ref <branch> -f probe=sun-glare -f ref=main [-f mobile=true]
//   gh workflow run look.yml --ref <branch> -f probe=sun-glare -f ref=<branch> [-f mobile=true]
look.probe = 'sun-glare';
const out = { problems: [], scenes: [] };
if (sr.stage.worldId !== 'earth') { sr.setStage('earth'); await sleep(3000); }
try { sr.select(null); } catch { /* nothing selected */ }
sr.clock.setPaused(true);
await sleep(1500);
const R = 6371 / sr.stage.unitKm;
const OUT = 6; // Earth radii from its centre: the limb 9.6 degrees from the middle of the picture, the Sun well inside it
const LIMB = Math.asin(1 / OUT) * 180 / Math.PI;
const SUN = 0.2666; // the Sun's angular radius, degrees
const sun = sr.worlds.sunDirOf('earth');
if (!sun) out.problems.push('no Sun direction');
const V3 = sr.camera.position.constructor;
const s = new V3(sun.x, sun.y, sun.z).normalize();
const axis = new V3(0, 1, 0).cross(s).normalize();
for (const [name, phi, say] of [
  ['behind', LIMB - 3 * SUN, 'the Sun wholly behind the Earth'],
  ['grazing', LIMB - 1.2 * SUN, 'the Sun just behind the limb'],
  ['half', LIMB, 'the Sun half over the limb'],
  ['clear', LIMB + 6 * SUN, 'the Sun clear of the limb'],
]) {
  const u = s.clone().negate().applyAxisAngle(axis, (phi * Math.PI) / 180);
  sr.cameraRig.flyTo({ targetScene: { x: 0, y: 0, z: 0 }, distance: OUT * R, offset: { x: u.x, y: u.y, z: u.z }, ms: 0 });
  await sleep(2500);
  const ecl = sr.worlds.eclipse();
  const row = { name, phi: Math.round(phi * 1000) / 1000, glare: ecl && Number.isFinite(ecl.glare) ? Math.round(ecl.glare * 1000) / 1000 : null };
  out.scenes.push(row);
  await shot(`glare-${name}`, `From six Earth radii out, ${say} (${row.phi} degrees from the Earth's centre; the limb at ${LIMB.toFixed(2)}): glare ${row.glare === null ? 'not reported' : row.glare}`, 500);
}
if (out.problems.length) out.fail = out.problems.join('; ');
return finish(out);
