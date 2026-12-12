// The tree builder's header: does the name fit? #after injects the new rules as built (tree.css, 12 Dec 2026), after
// the page's own sheet, plus the ellipsis. Measures every header child and the name's text against its box.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const t0 = performance.now();
while (!document.querySelector('.tb__name') && performance.now() - t0 < 90000) await sleep(100);
if (location.hash === '#after') { const s = document.createElement('style'); s.textContent = '@media (max-width: 430px){.tb__top{padding-inline:8px;gap:4px}.tb__acts{gap:0}.tb__redo{display:none}.tb[data-mode=build] .tb__acts>.ui-btn--primary{width:44px;min-width:44px;padding-inline:0;justify-content:center}} .tb__name{text-overflow:ellipsis}'; document.head.append(s); }
await sleep(3000);
const f = document.querySelector('.tb__name');
const cs = getComputedStyle(f);
const c = document.createElement('canvas').getContext('2d'); c.font = cs.font;
const text = f.value || f.placeholder;
const need = Math.ceil(c.measureText(text).width);
const top = document.querySelector('.tb__top');
const kids = [...top.querySelectorAll(':scope > *, .tb__acts > *')].filter((e) => e.getBoundingClientRect().width > 0).map((e) => (e.className.baseVal ?? e.className).toString().split(' ').slice(-1)[0] + ':' + Math.round(e.getBoundingClientRect().width));
const share = document.querySelector('.tb__acts > .ui-btn--primary'); const sr = share.getBoundingClientRect();
const icon = share.querySelector('svg'); const ir = icon ? icon.getBoundingClientRect() : null;
await cdpShot('top');
return { text, need, box: Math.round(f.clientWidth), fits: need <= f.clientWidth, ellipsis: cs.textOverflow, kids, share: [Math.round(sr.width), Math.round(sr.height)], iconCentered: ir ? Math.abs((ir.left + ir.width / 2) - (sr.left + sr.width / 2)) < 1.5 : null, overflowX: document.documentElement.scrollWidth > innerWidth };
