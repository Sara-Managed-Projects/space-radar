// crumb-fit: the breadcrumb's marked rung is never cut (live 2026-12-02: at 800 px, at M82, the line read
// "… Milky Way › Past the Local G"). Flies to M82 the way a link does, then checks the marked rung lies wholly inside the
// line and that whatever does not fit is folded from the start. Run at a narrow desktop (width=960 height=800; the desktop layout starts at 900 px, ui/shell.js DESKTOP_QUERY) and mobile=true (390).
look.probe = 'crumb-fit';
const out = {};
// The way a shared link arrives (#at=, which waits for the deep-sky layer to land: the record is not there at boot).
location.hash = '#at=dso-m82';
const visible = () => {
  const root = document.querySelector('.sr-scalerail');
  const c = document.querySelector('.sr-scalerail__rung[aria-current]');
  return root && !root.hidden && root.getBoundingClientRect().width > 0 && c && /Local Group/.test(c.textContent) ? c : null;
};
const ok = await until(visible, 120000);
if (!ok) {
  await shot('crumb-fit-m82', 'the rail never showed a Local Group rung');
  return finish({ fail: 'the breadcrumb did not show a Local Group rung within 120 s of #at=dso-m82' });
}
await sleep(4000);
// On a phone an open card leaves the rail as Back alone (css/finishers.css): close the card to read the rungs.
if (document.documentElement.classList.contains('sr-phone')) {
  const x = document.querySelector('[data-view=card] .ui-close, .sr-card .ui-close');
  if (x) { x.click(); await sleep(2500); }
}
const list = document.querySelector('.sr-scalerail__rungs');
const cur = document.querySelector('.sr-scalerail__rung[aria-current]');
if (!list || !cur) return finish({ fail: 'no breadcrumb line or marked rung' });
const L = list.getBoundingClientRect(), C = cur.getBoundingClientRect();
out.word = cur.textContent.replace(/\s+/g, ' ').trim();
out.list = [Math.round(L.left), Math.round(L.right)];
out.current = [Math.round(C.left), Math.round(C.right)];
out.folded = [...document.querySelectorAll('.sr-scalerail__rung[data-folded]')].map((li) => li.dataset.rung);
const moreEl = document.querySelector('.sr-scalerail__more');
out.more = !!(moreEl && !moreEl.hidden);
out.overflow = list.scrollWidth - list.clientWidth;
await shot('crumb-fit-m82', `at M82: "${out.word}", folded ${out.folded.join(', ') || 'nothing'}`);
if (!(L.width > 0)) out.fail = 'the breadcrumb line has no width';
else if (C.right > L.right + 0.5 || C.left < L.left - 0.5) out.fail = `the marked rung is cut: ${out.current} outside ${out.list}`;
else if (out.overflow > 1) out.fail = `the line still overflows by ${out.overflow} px`;
return finish(out);
