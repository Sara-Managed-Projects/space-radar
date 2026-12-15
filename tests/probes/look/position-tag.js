// position-tag: the third line of the tracked object's tag, and the card's How we know row, per source (ui/cardfacts.js basisOf, public #1720). One
// record of each kind is selected as a click selects it; the tag's line is read and photographed.
//   gh workflow run look.yml --ref <branch> -f probe=position-tag -f ref=<main|branch> [-f mobile=true]
look.probe = 'position-tag';
const out = { problems: [], scenes: [] };
const IDS = ['sat-25544', 'jupiter', 'io', 'titan', 'apollo-11', 'gale', 'hip-32349'];
for (const id of IDS) {
  const rec = sr.recordById(id);
  if (!rec) { out.scenes.push({ id, missing: true }); continue; }
  try { sr.select(null); } catch { /* nothing selected */ }
  if (rec.layer && !sr.isLayerOn(rec.layer)) sr.setLayerOn(rec.layer, true);
  sr.select(rec, { fly: true, undo: false });
  await sleep(6000);
  try { await until(() => !sr.cameraRig.state.flying, 60000, 300); } catch { /* fine */ }
  await sleep(3000);
  const h = document.querySelector('.sr-tag__honesty');
  const tag = h ? h.textContent : null;
  // The card's "How we know" row (ui/cardfacts.js truthHint): its word must agree with the tag.
  const hintEl = [...document.querySelectorAll('.sr-card .sr-disc__hint')].find((e) => /:/.test(e.textContent));
  const row = hintEl ? hintEl.textContent : null;
  out.scenes.push({ id, propagator: rec.propagator, cls: rec.cls, tag, row });
  await shot(id, `${rec.name}: the tag says "${tag || 'nothing'}"`, 500);
  if (hintEl) {
    hintEl.scrollIntoView({ block: 'center' });
    await sleep(800);
    await shot(`${id}-row`, `${rec.name}: the card's How we know row says "${row}"`, 300);
  }
}
if (out.scenes.every((s) => s.missing)) out.fail = 'no record found';
return finish(out);
