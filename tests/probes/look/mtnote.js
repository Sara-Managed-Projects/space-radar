// mtnote: a first visit in a machine-translated language (&lang=<subject>, es by default): the scene's note says so once,
// with its link to the English. A picture of it, and the line, the link and whether a second look would show it again.
look.probe = 'mtnote';
const out = { htmlLang: document.documentElement.lang };
const note = () => document.querySelector('.sr-scenenote');
await until(() => note() && !note().hidden && /\S/.test(note().textContent) && !!note().querySelector("a.ui-btn:not([hidden])"), 60000);
await sleep(800);
const n = note();
out.shown = !!(n && !n.hidden);
out.line = n ? (n.querySelector('.sr-scenenote__text') || {}).textContent : null;
const a = n && n.querySelector('a.ui-btn');
out.link = a ? { text: a.textContent, href: a.getAttribute('href'), hidden: a.hidden } : null;
out.seen = localStorage.getItem('sr:mtnote');
if (n) { const r = n.getBoundingClientRect(); out.box = { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), inside: r.right <= innerWidth && r.left >= 0 }; }
await shot('mtnote-' + out.htmlLang, 'the first visit in ' + out.htmlLang);
if (!out.shown || !out.link) return finish({ ...out, fail: 'the note or its English link did not show' });
return finish(out);
