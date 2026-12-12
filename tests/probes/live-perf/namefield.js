// The tree builder's name field: its box with and without the coarse-pointer rule (#after in the URL injects it,
// byte for byte as tree/site/css/tree.css has it). Picture of the top bar.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const t0 = performance.now();
while (!document.querySelector('.tb__name') && performance.now() - t0 < 90000) await sleep(100);
if (location.hash === '#after') { const s = document.createElement('style'); s.textContent = '@media (pointer: coarse) { .tb__name { min-height: 44px; } }'; document.head.append(s); }
await sleep(4000);
const f = document.querySelector('.tb__name'); const r = f.getBoundingClientRect();
const bar = document.querySelector('.tb__top'); const b = bar ? bar.getBoundingClientRect() : null;
await cdpShot('top');
return { coarse: matchMedia('(pointer: coarse)').matches, field: [Math.round(r.width), Math.round(r.height)], bar: b ? Math.round(b.height) : null, fontPx: getComputedStyle(f).fontSize };
