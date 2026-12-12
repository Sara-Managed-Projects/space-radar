// album: the pictures of each category's album on models.spaceradar.ai (the category catalog, 12 Dec 2026). For every class
// of site/js/data/visualclasses.js with an `album`, each entry is shown as the app shows it (a record selected and flown to,
// as a click on its row does; or, where the member is not a record the app selects, what its `select:` names: another
// record, a stage rung, or a layer switched on over the Earth), then photographed with the page's own controls hidden,
// the canvas alone. Nothing is drawn for the picture that the app does not draw.
//
//   gh workflow run look.yml -f probe=album                              # every category (about 25 minutes)
//   gh workflow run look.yml -f probe=album -f subject=SUN.GAS_GIANT     # some, their ids joined by a dot
//
// Each picture is `album-<CLASS>-<n>.png`, n its place in the album; the summary names the record or view behind it, and `missing` lists any entry
// the app could not show, and `unshown` the categories it could show nothing of (it fails only when it takes no picture at all).
look.probe = 'album';
const out = { categories: [], problems: [] };
const { VISUAL_CLASSES } = await import('/js/data/visualclasses.js');
const want = (new URLSearchParams(location.search).get('lookSubject') || '').split('.').filter(Boolean);
const classes = VISUAL_CLASSES.filter((c) => c.album && c.album.length && (!want.length || want.includes(c.id)));

// The canvas alone: every element but the canvas hidden by one style sheet, taken away after the picture.
const bare = (on) => {
  let st = document.getElementById('look-album-bare');
  if (on && !st) {
    st = document.createElement('style');
    st.id = 'look-album-bare';
    st.textContent = 'body *{visibility:hidden !important} #stage{visibility:visible !important}';   // the map's own canvas only: not the legends' swatches
    document.head.appendChild(st);
  } else if (!on && st) st.remove();
};

const layersOn = new Set();
async function show(entry) {
  const id = typeof entry === 'string' ? entry : entry.id;
  const sel = typeof entry === 'string' ? null : entry.select;
  const r = sr.recordById(id);
  // a record on a layer that is off by default (landing sites, launch sites, quasars) is shown with its layer on, as a visitor who
  // ticks it sees it; the layer is switched back off after the picture
  if (r && r.layer && !sr.isLayerOn(r.layer)) { sr.setLayerOn(r.layer, true); layersOn.add(r.layer); }
  if (r) { sr.select(r, { fly: true, undo: false }); return { shown: id, how: 'record' }; }
  if (!sel) return null;
  const [kind, val] = sel.includes(':') ? sel.split(':') : ['record', sel];
  if (kind === 'stage') { try { sr.select(null); } catch { /* fine */ } sr.setStage(val); return { shown: sel, how: 'stage' }; }
  if (kind === 'layer') {
    if (!sr.isLayerOn(val)) { sr.setLayerOn(val, true); layersOn.add(val); }
    const earth = sr.recordById('earth');
    if (earth) sr.select(earth, { fly: true, undo: false });
    return { shown: sel, how: 'layer over the Earth' };
  }
  const other = sr.recordById(val);
  if (other) { sr.select(other, { fly: true, undo: false }); return { shown: val, how: 'record (through another)' }; }
  return null;
}

for (const c of classes) {
  const cat = { id: c.id, title: c.title, pictures: [] };
  let shown = 0;
  for (const [i, entry] of c.album.entries()) {
    const id = typeof entry === 'string' ? entry : entry.id;
    const n = i + 1;   // the album's own position: models_catalog.py and kind-media.py name the picture by it, so a missing entry never lends its number
    let got = null;
    try { got = await show(entry); } catch (e) { look.warns.push(`${c.id}: ${id}: ${e}`); }
    if (!got) { look.missing.push(`${c.id}: ${id}`); continue; }
    shown += 1;
    await sleep(shown === 1 ? 20000 : 14000);   // the first of a category may wait for its stage and its model to load
    bare(true);
    await shot(`album-${c.id}-${n}`, `${c.title}: ${id} (${got.how}${got.how === 'record' ? '' : ': ' + got.shown})`, 800);
    bare(false);
    cat.pictures.push({ n, id, ...got });
    for (const l of layersOn) { try { sr.setLayerOn(l, false); } catch { /* fine */ } }
    layersOn.clear();
  }
  // a category none of whose entries the app shows yet (the microwave background, the cosmic web: each needs its own camera) is
  // listed, not failed; a run that photographs nothing at all fails
  if (!cat.pictures.length) (out.unshown = out.unshown || []).push(c.id);
  out.categories.push(cat);
  try { sr.select(null); } catch { /* fine */ }
  try { if (sr.stage && sr.stage.worldId !== 'earth') sr.setStage('earth'); } catch { /* fine */ }
}
out.count = out.categories.reduce((k, c) => k + c.pictures.length, 0);
if (!out.count) out.problems.push('no picture at all');
if (out.problems.length) out.fail = out.problems.join('; ');
return finish(out);
