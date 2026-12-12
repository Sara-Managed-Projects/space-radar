// keyhintbar: on a phone, the first visit's gestures card and the time pill's step buttons. The card shown, the overlap of each
// step button with the card measured; then the clock moved back once (the pill goes "away" and grows a row) and measured again.
look.probe = 'keyhintbar';
const out = { w: innerWidth, h: innerHeight, looks: [] };
const box = (e) => { const r = e.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height }; };
const overlap = (a, b) => Math.max(0, Math.min(a.r, b.r) - Math.max(a.l, b.l)) * Math.max(0, Math.min(a.b, b.b) - Math.max(a.t, b.t));
const measure = (label) => {
  const card = document.querySelector('.sr-keyhint');
  const steps = [...document.querySelectorAll('.sr-time__step')].filter((s) => s.getBoundingClientRect().width > 0);
  const c = card && !card.hidden ? box(card) : null;
  const row = { label, card: c && { top: Math.round(c.t), bottom: Math.round(c.b) }, steps: steps.map((s) => { const b = box(s); return { name: s.getAttribute('aria-label'), top: Math.round(b.t), bottom: Math.round(b.b), covered: c ? Math.round(overlap(b, c)) : 0 }; }) };
  out.looks.push(row);
  return row;
};
try {
  await sleep(2500);
  if (sr.keyhint && sr.keyhint.show) await sr.keyhint.show(); else if (window.spaceRadar && window.spaceRadar.keyhint) await window.spaceRadar.keyhint.show();
  await until(() => { const k = document.querySelector('.sr-keyhint'); return k && !k.hidden && k.getBoundingClientRect().height > 0; }, 20000);
  await sleep(1200);
  measure('shown');
  await shot('keyhint-' + innerWidth, 'the gestures card over the pill, live');
  const back = [...document.querySelectorAll('.sr-time__step')].find((s) => /back/i.test(s.getAttribute('aria-label') || ''));
  if (back) { back.click(); await sleep(1500); measure('away'); await shot('keyhint-away-' + innerWidth, 'the clock moved back: the pill grows'); }
  // a card up: on a phone the hint steps aside (keyhint.css, as the pill does)
  try {
    const live = [...document.querySelectorAll('.sr-time__step, .sr-time button')].find((s) => /live|now/i.test((s.getAttribute('aria-label') || '') + (s.innerText || '')));
    if (live) { live.click(); await sleep(800); }
    const r = sr.recordById && (sr.recordById('sat-25544') || sr.recordById('iss'));
    if (r && sr.select) { sr.select(r, { fly: false, undo: false }); await sleep(2500); }
    const k = document.querySelector('.sr-keyhint');
    out.cardUp = { cardOpen: document.documentElement.classList.contains('sr-card-open'), hintVisible: !!(k && getComputedStyle(k).visibility !== 'hidden' && k.getBoundingClientRect().height > 0) };
    await shot('keyhint-card-' + innerWidth, 'a card up');
  } catch (err) { look.errors.push('card: ' + err); }
  for (const l of out.looks) for (const s of l.steps) if (s.covered > 0) look.errors.push(`${l.label}: "${s.name}" covered by the card (${s.covered} px²)`);
} catch (err) { look.errors.push('probe: ' + (err && err.stack || err)); }
return finish(out);
