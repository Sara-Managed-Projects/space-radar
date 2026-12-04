// chip-crumb: the lit network's chip ("Starlink: 11 181 lit ×", ui/findmap.js) never covers the breadcrumb (ui/scalerail.js).
// Live 2026-12-02 at a desktop just over 900 px: the chip lay across "Solar System › … › Local Group". Lights Starlink as
// its network chip does (Find's own link), flies to M82 the way a link does so the breadcrumb is long, then checks the
// chip's and the breadcrumb's rectangles do not meet and the breadcrumb's marked rung is whole. Run at width=960
// height=800, width=1440 height=900 and mobile=true, with -f subject=STARLINK-31529 (look.yml then saves the active
// catalogue's column twin, so the chip has its count).
look.probe = 'chip-crumb';
const out = {};
const visible = (n) => !!(n && !n.hidden && n.getClientRects().length && n.getBoundingClientRect().width > 0);
const f = typeof sr.wantFind === 'function' ? await sr.wantFind() : null;
if (!f) return finish({ fail: 'Find did not load' });
f.openLink({ constellation: 'starlink' });
const pill = () => document.querySelector('.sr-findpill');
const lit = await until(() => visible(pill()) && /\d/.test(pill().textContent), 240000, 500);
out.pill = pill() ? pill().textContent.trim() : '';
if (!lit) { await shot('chip-crumb-0', 'no lit chip'); return finish({ ...out, fail: 'the Starlink chip never showed a count within 240 s' }); }
location.hash = '#at=dso-m82';
const rail = () => document.querySelector('.sr-scalerail');
const up = await until(() => visible(rail()) && /Local Group/.test((document.querySelector('.sr-scalerail__rung[aria-current]') || {}).textContent || ''), 120000);
await sleep(4000);
// On a phone an open card leaves the rail as Back alone (css/finishers.css): close the card to read the rungs.
if (document.documentElement.classList.contains('sr-phone')) {
  const x = document.querySelector('[data-view=card] .ui-close, .sr-card .ui-close');
  if (x) { x.click(); await sleep(2500); }
}
const r = (n) => { const b = n.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.top), Math.round(b.right), Math.round(b.bottom)]; };
out.railUp = up;
out.pillShown = visible(pill());
out.pillRect = out.pillShown ? r(pill()) : null;
out.railRect = visible(rail()) ? r(rail()) : null;
const list = document.querySelector('.sr-scalerail__rungs');
const cur = document.querySelector('.sr-scalerail__rung[aria-current]');
out.word = cur ? cur.textContent.replace(/\s+/g, ' ').trim() : '';
out.folded = [...document.querySelectorAll('.sr-scalerail__rung[data-folded]')].map((li) => li.dataset.rung);
await shot('chip-crumb-1', `Starlink lit, at M82: chip ${JSON.stringify(out.pillRect)}, breadcrumb ${JSON.stringify(out.railRect)} "${out.word}"`);
const meet = (a, b) => a && b && a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
if (!up) out.fail = 'the breadcrumb never showed a Local Group rung within 120 s of #at=dso-m82';
else if (!out.pillShown) out.fail = 'the lit chip went away on the flight to M82';
else if (meet(out.pillRect, out.railRect)) out.fail = `the chip ${out.pillRect} and the breadcrumb ${out.railRect} overlap`;
else if (list && cur && visible(list) && visible(cur)) {
  const L = list.getBoundingClientRect(), C = cur.getBoundingClientRect();
  if (C.right > L.right + 0.5 || C.left < L.left - 0.5) out.fail = `the marked rung is cut: ${r(cur)} outside ${r(list)}`;
} else out.fail = 'no marked rung drawn';
return finish(out);
