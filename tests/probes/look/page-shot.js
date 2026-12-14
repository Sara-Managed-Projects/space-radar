// page-shot: a plain page from its top down, a picture per screen (at most five), and what a reader would trip on:
// anything wider than the window, and a table that scrolls sideways.
look.probe = 'page-shot';
const out = { url: location.href, title: document.title };
await sleep(800);
const H = innerHeight; const total = document.documentElement.scrollHeight;
out.height = total;
// A child of a parent that scrolls or clips sideways and itself fits the window (a sideways nav strip) is hidden by that parent, not sticking out.
const clipped = (e) => { for (let p = e.parentElement; p && p !== document.body; p = p.parentElement) { const o = getComputedStyle(p); if (/(auto|scroll|hidden|clip)/.test(o.overflowX)) { const P = p.getBoundingClientRect(); if (P.right <= innerWidth + 1) return true; } } return false; };
out.wide = [...document.querySelectorAll('body *')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && r.right > innerWidth + 1 && !e.closest('.tbl__s') && !clipped(e); }).slice(0, 6).map((e) => e.tagName + '.' + String(e.className).split(' ')[0] + (e.textContent.trim() ? ' "' + e.textContent.trim().slice(0, 30) + '"' : ''));
out.tables = [...document.querySelectorAll('.tbl__s')].map((t) => ({ scrolls: t.scrollWidth > t.clientWidth + 1, w: t.scrollWidth, view: t.clientWidth }));
for (let i = 0, y = 0; i < 5 && y < total; i++, y += H - 80) { scrollTo(0, y); await sleep(500); await shot(`page-${i + 1}`, `from ${y}px`); }
if (out.wide.length) out.fail = 'wider than the window: ' + out.wide.join(', ');
return finish(out);
