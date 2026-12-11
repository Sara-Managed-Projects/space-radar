// Sprint pass: how soon a phone can press the page's main button, plus paint, long tasks, axe and small targets.
const t0 = performance.now();
const SEL = ['[data-remind]', '[data-ac-remind]', 'button[data-ac-add]', '.ui-btn--primary', '.btn--map', 'a.ui-btn--primary', 'button.ui-btn--primary'];
const vis = (el) => { if (!el) return false; const s = getComputedStyle(el); const r = el.getBoundingClientRect(); return s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > 0.5 && r.width > 0 && r.height > 0 && r.top < innerHeight && !el.disabled && el.getAttribute('aria-disabled') !== 'true'; };
let cta = null, ctaAt = null;
while (performance.now() - t0 < 60000) { for (const s of SEL) { const el = [...document.querySelectorAll(s)].find(vis); if (el) { cta = el; break; } } if (cta) { ctaAt = Math.round(performance.now()); break; } await new Promise((r) => setTimeout(r, 50)); }
await new Promise((r) => (document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true })));
await new Promise((r) => setTimeout(r, 5000));
const get = (t) => new Promise((res) => { const a = []; try { new PerformanceObserver((l) => a.push(...l.getEntries())).observe({ type: t, buffered: true }); } catch { } setTimeout(() => res(a), 300); });
const lt = await get('longtask'), lcp = await get('largest-contentful-paint'), ls = await get('layout-shift');
// Usable: the button is there and the main thread has had a 500 ms quiet stretch after it appeared (the TTI rule, shortened).
let usable = ctaAt;
if (ctaAt !== null) { const after = lt.filter((e) => e.startTime + e.duration > ctaAt).sort((a, b) => a.startTime - b.startTime); let q = ctaAt; for (const e of after) { if (e.startTime - q >= 500) break; q = Math.max(q, e.startTime + e.duration); } usable = Math.round(q); }
const fcp = performance.getEntriesByType('paint').find((p) => p.name === 'first-contentful-paint');
const desc = (el) => { if (!el || !el.tagName) return ''; let s = el.tagName.toLowerCase(); if (el.id) s += '#' + el.id; else if (typeof el.className === 'string' && el.className.trim()) s += '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.'); return s + ' "' + (el.textContent || el.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 30) + '"'; };
const small = [];
for (const el of document.querySelectorAll('a[href], button, input:not([type=hidden]), select, summary, [role=button]')) { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); if (!r.width || s.visibility === 'hidden' || s.display === 'none' || r.left < -100) continue; if (s.display === 'inline' && el.closest('p, li p, td, dd, figcaption')) continue; if (r.height < 44 || r.width < 24) small.push(desc(el) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height)); }
let axe = null; if (window.axe) { try { const r = await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] }, resultTypes: ['violations'] }); axe = r.violations.map((v) => v.id + ' x' + v.nodes.length + ' ' + v.nodes.slice(0, 2).map((n) => n.target.join(' ')).join(' | ')); } catch (e) { axe = 'error ' + e; } }
const res = performance.getEntriesByType('resource');
return { url: location.href, cta: desc(cta), ctaVisible: ctaAt, ctaUsable: usable, fcp: fcp ? Math.round(fcp.startTime) : null, lcp: lcp.length ? Math.round(lcp[lcp.length - 1].startTime) : null, lcpEl: lcp.length ? desc(lcp[lcp.length - 1].element) : null,
  cls: +ls.filter((e) => !e.hadRecentInput).reduce((s, e) => s + e.value, 0).toFixed(4), longTasks: lt.map((e) => [Math.round(e.startTime), Math.round(e.duration)]).slice(0, 8),
  kb: Math.round(res.reduce((s, r) => s + r.transferSize, 0) / 1024), js: Math.round(res.filter((r) => /\.m?js/.test(r.name)).reduce((s, r) => s + r.transferSize, 0) / 1024), requests: res.length,
  heavy: res.filter((r) => r.transferSize > 60000).map((r) => r.name.split('/').slice(-2).join('/') + ' ' + Math.round(r.transferSize / 1024) + 'k'), smallN: small.length, small: small.slice(0, 10), axe };
