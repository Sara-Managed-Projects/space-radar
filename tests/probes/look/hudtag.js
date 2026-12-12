// hudtag: the selected thing's floating tag on a phone and what stands at the top of the scene. The subject (lookSubject) is
// selected as the model probe does; then the tag's box, every element under the band the tag sits in, and any overlap.
look.probe = 'hudtag';
const out = { lang: document.documentElement.lang };
const id = (new URLSearchParams(location.search).get('lookSubject') || 'sat-25544').split('_')[0];
try {
  const r = sr.recordById && sr.recordById(id);
  if (r && sr.select) { sr.select(r, { fly: true, undo: false }); await sleep(9000); }
  const tag = document.querySelector('.sr-tag');
  const box = (e) => { const b = e.getBoundingClientRect(); return { l: Math.round(b.left), t: Math.round(b.top), r: Math.round(b.right), b: Math.round(b.bottom) }; };
  out.tag = tag ? box(tag) : null;
  const seen = new Set(); out.band = [];
  for (const y of [60, 75, 90, 105]) for (const x of [30, 120, 200, 300, 360]) for (const e of document.elementsFromPoint(x, y)) {
    const k = e.tagName + '#' + e.id + '.' + String(e.className).split(' ').slice(0, 3).join('.');
    if (seen.has(k) || e === document.body || e === document.documentElement || e.tagName === 'CANVAS') continue; seen.add(k);
    out.band.push({ k, box: box(e), text: (e.innerText || '').slice(0, 50) });
  }
  const over = []; if (tag) { const a = tag.getBoundingClientRect(); for (const e of document.querySelectorAll('#sr-top, .sr-top, #sr-time, .sr-time, .sr-shownat, [class*="shown"], [class*="clock"], .sr-scalerail__back, #sr-rail')) { const b = e.getBoundingClientRect(); if (b.width && b.height && a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom) over.push({ k: e.tagName + '#' + e.id + '.' + String(e.className).slice(0, 60), box: box(e) }); } }
  out.overlaps = over;
  out.vw = innerWidth; out.vh = innerHeight;
  out.panels = [...document.querySelectorAll('#sr-side, #sr-rail, #sr-time, #sr-card, #sr-show, #sr-top, #sr-embed, .sr-scalerail')].filter((n) => !n.hidden && n.getBoundingClientRect().width > 0).map((n) => ({ k: n.tagName + '#' + n.id + '.' + String(n.className).split(' ')[0], box: box(n) }));
  await shot('hudtag-' + out.lang, 'the tag and the top band');
} catch (err) { look.errors.push('probe: ' + (err && err.stack || err)); }
return finish(out);
