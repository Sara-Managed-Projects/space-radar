// The account reminders page as Remind me opens it (?add=pass:...&from=firstpass): first paint, what it asks, the
// main action's size and contrast, a picture. Signed out; nothing is pressed, filled or sent.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
await new Promise((r) => (document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true })));
await sleep(3000);
const rgb = (s) => (s.match(/[\d.]+/g) || []).map(Number);
const lum = ([r, g, b]) => { const f = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return Math.round(((x + 0.05) / (y + 0.05)) * 100) / 100; };
function bgOf(e) { for (let n = e; n; n = n.parentElement) { const c = rgb(getComputedStyle(n).backgroundColor); if (c.length >= 3 && (c.length < 4 || c[3] > 0.5)) return c.slice(0, 3); } return [0, 0, 0]; }
const paint = Object.fromEntries(performance.getEntriesByType('paint').map((p) => [p.name, Math.round(p.startTime)]));
const nav = performance.getEntriesByType('navigation')[0];
const main = document.querySelector('main') || document.body;
const btns = [...main.querySelectorAll('.ui-btn, button, a.ui-btn')].filter((b) => b.getBoundingClientRect().height).slice(0, 8).map((b) => { const r = b.getBoundingClientRect(); const cs = getComputedStyle(b); const bg = bgOf(b); return { text: b.textContent.trim().slice(0, 50), cls: b.className.slice(0, 60), w: Math.round(r.width), h: Math.round(r.height), top: Math.round(r.top), contrast: ratio(rgb(cs.color), bg) }; });
const h1 = document.querySelector('h1');
const firstPrimary = main.querySelector('.ui-btn--primary');
const pr = firstPrimary ? firstPrimary.getBoundingClientRect() : null;
await cdpShot('page');
return { paint, domMs: Math.round(nav.domContentLoadedEventEnd), loadMs: Math.round(nav.loadEventEnd), kb: Math.round(performance.getEntriesByType('resource').reduce((t, r) => t + (r.transferSize || 0), nav.transferSize || 0) / 1024), h1: h1 ? h1.textContent.trim() : null, lead: (main.querySelector('p') || {}).textContent?.trim().slice(0, 160), primaryAboveFold: pr ? pr.bottom <= innerHeight : null, btns, forms: document.querySelectorAll('form').length, overflowX: document.documentElement.scrollWidth > innerWidth };
