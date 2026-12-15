// why-dark: a dark scene says why at the top of its card (ui/cards.js `why`, .sr-card__dark). Apollo 11's site at lunar night and Io in
// Jupiter's shadow, at moments from tests/test_card_why_dark.mjs; a picture of each with its card, and the line it shows.
//   gh workflow run look.yml --ref <branch> -f probe=why-dark -f ref=<main|branch> [-f mobile=true]
look.probe = 'why-dark';
const out = { problems: [], scenes: [] };
const SCENES = [
  { name: 'apollo-11-night', id: 'apollo-11', at: '2026-12-12T21:12:44Z', say: "Apollo 11's site at lunar night" },
  { name: 'io-in-shadow', id: 'io', at: '2027-01-10T02:45:00Z', say: "Io inside Jupiter's shadow" },
];
for (const s of SCENES) {
  const rec = sr.recordById(s.id);
  if (!rec) { out.problems.push(`no record ${s.id}`); continue; }
  try { sr.select(null); } catch { /* nothing selected */ }
  if (rec.layer && !sr.isLayerOn(rec.layer)) sr.setLayerOn(rec.layer, true);
  sr.clock.goTo(Date.parse(s.at));
  sr.clock.setPaused(true);
  await sleep(1500);
  sr.select(rec, { fly: true, undo: false });
  await sleep(6000);
  try { await until(() => !sr.cameraRig.state.flying, 60000, 300); } catch { /* fine */ }
  await sleep(4000);
  const why = document.querySelector('.sr-card__dark');
  const line = why && !why.hidden ? why.textContent : null;
  const top = why && !why.hidden ? Math.round(why.getBoundingClientRect().top) : null;
  out.scenes.push({ name: s.name, clock: s.at, line, top, viewportH: innerHeight });
  if (!line) out.problems.push(`${s.name}: no line at the top of the card`);
  await shot(s.name, `${s.say}, ${s.at.slice(0, 16).replace('T', ' ')} UT: "${line || 'no line'}"`, 500);
}
if (out.problems.length) out.fail = out.problems.join('; ');
return finish(out);
