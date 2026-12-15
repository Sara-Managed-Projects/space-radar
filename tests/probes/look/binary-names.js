// binary-names: a binary's two stars by their own names. Search "Kepler-16 B" and "Kepler-16 b" (the star, the planet,
// first), then choose the star from the list, and open the host's card on the system's stage ("Kepler-16 A", as its label).
//   gh workflow run look.yml --ref <branch> -f probe=binary-names -f ref=<main|branch> [-f mobile=true]
look.probe = 'binary-names';
const out = { problems: [], searches: [] };
const input = document.querySelector('.sr-search__input');
// The systems' index (Kepler-16 is in it) lands with the later layers: wait for the planet to be known.
// The planet comes with the exoplanet layer; the systems' index (the host and its companion) after it, and the search
// index is rebuilt a moment after that layer lands: wait for the host, then for the rebuild.
try { await until(() => sr.recordById('exo-kepler-16-b') && sr.recordById('star-kepler-16'), 90000, 500); } catch { out.problems.push('no Kepler-16 system after 90 s'); }
await sleep(3000);
out.systemsSearchable = await import('/js/ui/searchrows.js').then((m) => m.companionEntries().map((r) => r.name), (e) => `no ui/searchrows.js companionEntries: ${e}`);
for (const q of ['Kepler-16 B', 'Kepler-16 b']) {
  input.focus(); input.value = q; input.dispatchEvent(new Event('input', { bubbles: true }));
  await sleep(2500);
  const rows = [...document.querySelectorAll('.sr-search__list li')].map((n) => n.innerText.replace(/\s+/g, ' ').trim()).slice(0, 4);
  out.searches.push({ q, rows });
  await shot(`search-${q.endsWith('B') ? 'star' : 'planet'}`, `"${q}" in the search field: ${rows.join(' | ')}`);
}
// Choose the star from the list, as a visitor would.
input.focus(); input.value = 'Kepler-16 B'; input.dispatchEvent(new Event('input', { bubbles: true }));
await sleep(2500);
const first = document.querySelector('.sr-search__list li');
if (first) first.dispatchEvent(new MouseEvent('click', { bubbles: true }));
await sleep(6000);
try { await until(() => !sr.cameraRig.state.flying, 60000, 300); } catch { /* fine */ }
await sleep(3000);
const sel = sr.selected ? sr.selected() : null;
out.chosen = sel ? { id: sel.id, name: sel.name } : null;
out.chosenTitle = (document.querySelector('.sr-card__name') || {}).textContent || null;
await shot('chosen-star', `Kepler-16 B chosen from the list: the card is "${out.chosenTitle}"`, 500);
// The host's card on its stage.
const host = sr.recordById('star-kepler-16') || (sel && sel.meta && sel.meta.companionOf ? sr.recordById(sel.meta.companionOf) : null);
if (host) {
  sr.select(host, { undo: false });
  await sleep(6000);
  try { await until(() => !sr.cameraRig.state.flying, 60000, 300); } catch { /* fine */ }
  await sleep(3000);
  out.hostTitle = (document.querySelector('.sr-card__name') || {}).textContent || null;
  await shot('host-card', `Kepler-16's host on its stage: the card is "${out.hostTitle}"`, 500);
} else out.problems.push('no host record');
if (out.problems.length) out.fail = out.problems.join('; ');
return finish(out);
