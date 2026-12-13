// page-shot: a plain page from its top down, a picture per screen (at most five), and what a reader would trip on:
// anything wider than the window, and a table that scrolls sideways.
look.probe = 'page-shot';
const out = { url: location.href, title: document.title };
await sleep(800);
const H = innerHeight; const total = document.documentElement.scrollHeight;
out.height = total;
out.wide = [...document.querySelectorAll('body *')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && r.right > innerWidth + 1 && !e.closest('.tbl__s'); }).slice(0, 6).map((e) => e.tagName + '.' + String(e.className).split(' ')[0]);
out.tables = [...document.querySelectorAll('.tbl__s')].map((t) => ({ scrolls: t.scrollWidth > t.clientWidth + 1, w: t.scrollWidth, view: t.clientWidth }));
for (let i = 0, y = 0; i < 5 && y < total; i++, y += H - 80) { scrollTo(0, y); await sleep(500); await shot(`page-${i + 1}`, `from ${y}px`); }
if (out.wide.length) out.fail = 'wider than the window: ' + out.wide.join(', ');
return finish(out);
