// Every LCP candidate the map reports, with its size, and when the boot screen goes.
await new Promise((r) => (document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true })));
const t0 = performance.now(); let bootGone = null;
while (performance.now() - t0 < 60000) { const b = document.getElementById('boot'); if (!b || getComputedStyle(b).display === 'none' || b.hidden || +getComputedStyle(b).opacity === 0) { bootGone = Math.round(performance.now()); break; } await new Promise((r) => setTimeout(r, 100)); }
await new Promise((r) => setTimeout(r, 8000));
const desc = (el) => { if (!el) return '(removed)'; if (!el.tagName) return '#text'; let s = el.tagName.toLowerCase(); if (el.id) s += '#' + el.id; else if (typeof el.className === 'string' && el.className.trim()) s += '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.'); return s + ' "' + (el.textContent || el.currentSrc || '').trim().slice(0, 40) + '"'; };
const lcp = await new Promise((res) => { const a = []; new PerformanceObserver((l) => a.push(...l.getEntries())).observe({ type: 'largest-contentful-paint', buffered: true }); setTimeout(() => res(a), 400); });
const fcp = performance.getEntriesByType('paint').find((p) => p.name === 'first-contentful-paint');
const box = (id) => { const e = document.querySelector(id); if (!e) return null; const r = e.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]; };
return { fcp: fcp && Math.round(fcp.startTime), bootGone, candidates: lcp.map((e) => [Math.round(e.startTime), e.size, desc(e.element), (e.url || '').split('/').pop()]), bootLine: box('#boot-line'), bootMark: box('.boot-mark') };
