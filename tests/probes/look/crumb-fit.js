// crumb-fit: the breadcrumb's marked rung is never cut (live 2026-12-02: at 800 px, at M82, the line read
// "… Milky Way › Past the Local G"). Flies to M82 the way a link does, then checks the marked rung lies wholly inside the
// line and that whatever does not fit is folded from the start. Run at width=800 height=600 and mobile=true (390).
look.probe = 'crumb-fit';
const out = {};
const r = sr.recordById && sr.recordById('dso-m82');
if (!r) { look.missing.push('dso-m82'); return finish({ fail: 'no M82 record' }); }
sr.select(r, { fly: true, undo: false });
await until(() => { const c = document.querySelector('.sr-scalerail__rung[aria-current]'); return c && /Local Group/.test(c.textContent) && !document.querySelector('.sr-scalerail[hidden]'); }, 60000);
await sleep(4000);
const list = document.querySelector('.sr-scalerail__rungs');
const cur = document.querySelector('.sr-scalerail__rung[aria-current]');
if (!list || !cur) return finish({ fail: 'no breadcrumb line or marked rung' });
const L = list.getBoundingClientRect(), C = cur.getBoundingClientRect();
out.word = cur.textContent.replace(/\s+/g, ' ').trim();
out.list = [Math.round(L.left), Math.round(L.right)];
out.current = [Math.round(C.left), Math.round(C.right)];
out.folded = [...document.querySelectorAll('.sr-scalerail__rung[data-folded]')].map((li) => li.dataset.rung);
out.more = !document.querySelector('.sr-scalerail__more').hidden;
out.overflow = list.scrollWidth - list.clientWidth;
await shot('crumb-fit-m82', `at M82: "${out.word}", folded ${out.folded.join(', ') || 'nothing'}`);
if (C.right > L.right + 0.5 || C.left < L.left - 0.5) out.fail = `the marked rung is cut: ${out.current} outside ${out.list}`;
else if (out.overflow > 1) out.fail = `the line still overflows by ${out.overflow} px`;
return finish(out);
