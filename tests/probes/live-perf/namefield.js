// The tree builder's name field: its box with and without the coarse-pointer rule (#after in the URL injects it,
// byte for byte as tree/site/css/tree.css has it). Picture of the top bar.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const t0 = performance.now();
while (!document.querySelector('.tb__name') && performance.now() - t0 < 90000) await sleep(100);
if (location.hash === '#after') { const s = document.createElement('style'); s.textContent = '@media (pointer: coarse) { input.tb__name { min-height: 44px; margin-block: -8px; position: relative; z-index: 1; } }'; document.head.append(s); }
await sleep(4000);
const f = document.querySelector('.tb__name'); const r = f.getBoundingClientRect();
const bar = document.querySelector('.tb__top'); const b = bar ? bar.getBoundingClientRect() : null;
await cdpShot('top');
const id = document.querySelector('.tb__id').getBoundingClientRect(); const sv = document.querySelector('.tb__save').getBoundingClientRect();
const hit = (y) => document.elementFromPoint(r.left + 20, y) === f;
return { idCol: Math.round(id.height), idTop: Math.round(id.top - (b ? b.top : 0)), idBottom: Math.round((b ? b.bottom : 0) - id.bottom), saveBottomInBar: b ? Math.round(b.bottom - sv.bottom) : null, hitTop: hit(r.top + 2), hitBottom: hit(r.bottom - 2), coarse: matchMedia('(pointer: coarse)').matches, field: [Math.round(r.width), Math.round(r.height)], bar: b ? Math.round(b.height) : null, fontPx: getComputedStyle(f).fontSize };
