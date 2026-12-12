// moon-shadows: a moon's shadow on its planet and the planet's on its moon (scene/worlds.js shadowCasters; the Gaia Sky
// study, REPORT.md item 1). The clock is set to moments from the map's own ephemeris (tests/test_moon_shadows.mjs) and
// the world is selected as a click selects it; a picture on arrival, with the shadows the map says it drew.
//   gh workflow run look.yml --ref <branch> -f probe=moon-shadows -f ref=main [-f mobile=true]
//   gh workflow run look.yml --ref <branch> -f probe=moon-shadows -f ref=<branch> [-f mobile=true]
look.probe = 'moon-shadows';
const out = { problems: [], scenes: [] };
const SCENES = [
  { name: 'jupiter-io-shadow', id: 'jupiter', at: '2027-01-11T00:00:00Z', say: "Jupiter with Io's shadow on it" },
  { name: 'jupiter-two-shadows', id: 'jupiter', at: '2027-01-12T19:00:00Z', say: "Jupiter with Io's and Europa's shadows at once" },
  { name: 'io-eclipsed', id: 'io', at: '2027-01-10T02:45:00Z', say: "Io inside Jupiter's shadow" },
  { name: 'io-lit', id: 'io', at: '2027-01-10T06:00:00Z', say: 'Io in sunlight, three hours later' },
];
for (const s of SCENES) {
  const rec = sr.recordById(s.id);
  if (!rec) { out.problems.push(`no record ${s.id}`); continue; }
  try { sr.select(null); } catch { /* nothing selected */ }
  sr.clock.goTo(Date.parse(s.at));
  sr.clock.setPaused(true);
  await sleep(1500);
  sr.select(rec, { undo: false });
  await until(() => !sr.cameraRig.state.flying, 30000, 200);
  await sleep(4000);
  const ecl = sr.worlds && sr.worlds.eclipse ? sr.worlds.eclipse() : null;
  const row = { name: s.name, clock: s.at, shadows: ecl && ecl.shadows ? ecl.shadows : null };
  out.scenes.push(row);
  await shot(s.name, `${s.say}, ${s.at.slice(0, 16).replace('T', ' ')} UT; the map draws ${row.shadows ? JSON.stringify(row.shadows) : 'no shadows of moons'}`, 500);
}
if (out.problems.length) out.fail = out.problems.join('; ');
return finish(out);
