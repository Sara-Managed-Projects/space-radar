// Live speed and accessibility probe (11 Dec 2026 review). Runs after tests/vendor/axe.min.js inside one page
// through tools/cdp.mjs. Read-only: it never clicks anything but a consent "reject" button.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
await new Promise((r) => (document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true })));
const isMap = !!document.querySelector('canvas') && (location.pathname === '/' || location.pathname === '/index.html') && /www\./.test(location.host);
await sleep(isMap ? 12000 : 4000);
const get = (t) => new Promise((res) => { const a = []; try { const o = new PerformanceObserver((l) => a.push(...l.getEntries())); o.observe({ type: t, buffered: true }); setTimeout(() => { o.disconnect(); res(a); }, 400); } catch (e) { res([]); } });
const out = { url: location.href, w: innerWidth, h: innerHeight, dpr: devicePixelRatio, lang: document.documentElement.lang, dir: document.documentElement.dir || '' };
const lcp = await get('largest-contentful-paint'), ls = await get('layout-shift'), loaf = await get('long-animation-frame'), lt = await get('longtask');
const paint = performance.getEntriesByType('paint'), nav = performance.getEntriesByType('navigation')[0] || {};
const last = lcp[lcp.length - 1];
const desc = (el) => { if (!el) return ''; if (!el.tagName) return '#text'; let s = el.tagName.toLowerCase(); if (el.id) s += '#' + el.id; else if (typeof el.className === 'string' && el.className) s += '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.'); return s; };
Object.assign(out, {
  ttfb: Math.round(nav.responseStart || 0), dcl: Math.round(nav.domContentLoadedEventEnd || 0), load: Math.round(nav.loadEventEnd || 0),
  fcp: Math.round((paint.find((p) => p.name === 'first-contentful-paint') || {}).startTime || 0),
  lcp: last ? Math.round(last.startTime) : null, lcpEl: last ? desc(last.element) + ' ' + String(last.url || '').slice(-70) : null,
  cls: +ls.filter((e) => !e.hadRecentInput).reduce((s, e) => s + e.value, 0).toFixed(4),
  shifts: ls.filter((e) => e.value > 0.002).slice(0, 6).map((e) => [Math.round(e.startTime), +e.value.toFixed(4), (e.sources || []).map((s) => desc(s.node)).join('|')]),
  longTasks: lt.length, longTaskMs: Math.round(lt.reduce((s, e) => s + e.duration, 0)), maxLongTask: Math.round(Math.max(0, ...lt.map((e) => e.duration))),
  tbt: Math.round(lt.reduce((s, e) => s + Math.max(0, e.duration - 50), 0)),
  loafBlocking: Math.round(loaf.reduce((s, e) => s + (e.blockingDuration || 0), 0)),
  loafTop: loaf.sort((a, b) => b.duration - a.duration).slice(0, 4).map((e) => [Math.round(e.startTime), Math.round(e.duration), (e.scripts || []).slice(0, 2).map((s) => String(s.sourceURL || '').split('/').pop() + ':' + (s.sourceFunctionName || '') + ':' + Math.round(s.duration)).join(' ')]),
});
const res = performance.getEntriesByType('resource');
const kind = (r) => /\.css(\?|$)/.test(r.name) ? 'css' : /\.m?js(\?|$)/.test(r.name) ? 'js' : /\.woff2?(\?|$)/.test(r.name) ? 'font' : /\.(jpe?g|png|webp|avif|svg|gif)(\?|$)/i.test(r.name) ? 'img' : /\.(glb|ktx2|bin|drc)(\?|$)/.test(r.name) ? 'model' : /\.json(\?|$)/.test(r.name) ? 'json' : 'other';
const by = {};
for (const r of res) { const k = kind(r); by[k] = by[k] || { n: 0, kb: 0, rawKb: 0 }; by[k].n++; by[k].kb += r.transferSize / 1024; by[k].rawKb += r.decodedBodySize / 1024; }
for (const k in by) { by[k].kb = Math.round(by[k].kb); by[k].rawKb = Math.round(by[k].rawKb); }
out.bytes = by; out.totalKb = Math.round(res.reduce((s, r) => s + r.transferSize, 0) / 1024 + (nav.transferSize || 0) / 1024); out.requests = res.length + 1;
out.htmlKb = Math.round((nav.transferSize || 0) / 1024);
out.cached = res.filter((r) => r.transferSize === 0 && r.decodedBodySize > 0).length;
out.revalidated = res.filter((r) => r.transferSize > 0 && r.transferSize < 400 && r.decodedBodySize > 400).length;
out.blocking = res.filter((r) => r.renderBlockingStatus === 'blocking').map((r) => r.name.replace(location.origin, '') + ' ' + Math.round(r.responseEnd));
out.thirdParty = [...new Set(res.map((r) => new URL(r.name).host).filter((h) => h !== location.host))];
out.heavy = res.filter((r) => r.transferSize > 150 * 1024).map((r) => r.name.replace(location.origin, '').slice(-90) + ' ' + Math.round(r.transferSize / 1024) + 'k');
// Images: format, size against what is drawn.
const imgs = [];
for (const im of document.images) {
  const r = im.getBoundingClientRect(); if (!r.width || !im.naturalWidth) continue;
  const src = im.currentSrc || im.src; const e = res.find((x) => x.name === src);
  const over = im.naturalWidth / (r.width * devicePixelRatio);
  imgs.push({ src: src.replace(location.origin, '').slice(-80), fmt: (src.match(/\.(\w+)(\?|$)/) || [])[1], nat: im.naturalWidth, drawn: Math.round(r.width), over: +over.toFixed(2), kb: e ? Math.round(e.transferSize / 1024) : null, lazy: im.loading, above: r.top < innerHeight, dims: im.hasAttribute('width') && im.hasAttribute('height') });
}
out.images = { n: imgs.length, legacy: imgs.filter((i) => /jpe?g|png|gif/i.test(i.fmt || '')).length, oversized: imgs.filter((i) => i.over > 1.6 && (i.kb || 0) > 20), aboveLazy: imgs.filter((i) => i.above && i.lazy === 'lazy').map((i) => i.src), noDims: imgs.filter((i) => !i.dims).map((i) => i.src).slice(0, 6), legacyList: imgs.filter((i) => /jpe?g|png|gif/i.test(i.fmt || '') && (i.kb || 0) > 20).slice(0, 8) };
// Fonts
const faces = [];
for (const sh of document.styleSheets) { let rules; try { rules = sh.cssRules; } catch { continue; } for (const r of rules) if (r.type === 5) faces.push(r.style.getPropertyValue('font-family') + ' ' + r.style.getPropertyValue('font-weight') + ' display=' + (r.style.getPropertyValue('font-display') || 'auto')); }
out.fontFaces = faces.length; out.fontNoSwap = faces.filter((f) => /display=(auto|block)/.test(f)).slice(0, 6);
out.fontsLoaded = [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family + ' ' + f.weight).slice(0, 12);
if (performance.memory) out.heapMb = Math.round(performance.memory.usedJSHeapSize / 1048576);
const sr = window.spaceRadar;
if (sr && sr.renderer) { const i = sr.renderer.info; out.gl = { calls: i.render.calls, tris: i.render.triangles, geos: i.memory.geometries, tex: i.memory.textures, progs: (i.programs || []).length, pr: sr.renderer.getPixelRatio() }; }
// Frames over 5 s.
await new Promise((r) => { let n = 0, worst = 0, t0 = performance.now(), prev = t0; const f = (t) => { n++; worst = Math.max(worst, t - prev); prev = t; if (t - t0 < 5000) requestAnimationFrame(f); else { out.fps = +(n / ((t - t0) / 1000)).toFixed(1); out.worstFrame = Math.round(worst); r(); } }; requestAnimationFrame(f); });
// Consent: refuse the privacy-preserving way so it does not cover the page.
for (const b of document.querySelectorAll('button')) { if (/^(reject|decline|only necessary|necessary only|essential only|only essentials)/i.test((b.textContent || '').trim())) { b.click(); break; } }
await sleep(500);
// Accessibility.
const vis = (el) => { const s = getComputedStyle(el); if (s.visibility === 'hidden' || s.display === 'none' || +s.opacity === 0) return false; const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
if (window.axe) {
  try {
    const r = await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] }, resultTypes: ['violations'] });
    out.axe = r.violations.map((v) => ({ id: v.id, impact: v.impact, n: v.nodes.length, nodes: v.nodes.slice(0, 4).map((n) => n.target.join(' ') + ' :: ' + String(n.failureSummary || '').replace(/\s+/g, ' ').slice(0, 160)) }));
  } catch (e) { out.axe = 'error ' + e; }
}
// Focus rings: focus each visible control from the keyboard's point of view and see that something changes.
const FOC = 'a[href], button, input:not([type=hidden]), select, textarea, summary, [tabindex]:not([tabindex="-1"]), canvas[tabindex]';
const ring = (el) => { const s = getComputedStyle(el); return [s.outlineStyle, s.outlineWidth, s.outlineColor, s.boxShadow, s.backgroundColor, s.borderColor, s.textDecorationLine].join('|'); };
const noRing = []; let nf = 0;
document.body.focus();
for (const el of [...document.querySelectorAll(FOC)].filter(vis).slice(0, 80)) {
  nf++; const before = ring(el); el.focus({ preventScroll: true, focusVisible: true });
  if (document.activeElement !== el) continue;
  const after = ring(el); const s = getComputedStyle(el);
  const visible = (after !== before) && !(s.outlineStyle === 'none' && s.boxShadow === 'none' && after.split('|').slice(4).join() === before.split('|').slice(4).join());
  if (!visible) noRing.push(desc(el) + ' "' + (el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 30) + '"');
  el.blur();
}
out.focusChecked = nf; out.noFocusRing = noRing.slice(0, 12); out.noFocusRingN = noRing.length;
// Tab order: does the first Tab land on a skip link?
const firstFoc = [...document.querySelectorAll(FOC)].find((e) => e.tabIndex >= 0);
out.firstTab = firstFoc ? desc(firstFoc) + ' ' + (firstFoc.textContent || '').trim().slice(0, 30) : null;
// Touch targets on a coarse pointer.
if (matchMedia('(pointer: coarse)').matches) {
  const small = [];
  for (const el of document.querySelectorAll('a[href], button, input, select, summary, [role=button], [role=tab], [role=switch]')) {
    if (!vis(el)) continue; const r = el.getBoundingClientRect();
    const inline = getComputedStyle(el).display === 'inline' && el.closest('p, li p, td, dd, figcaption');
    if (inline) continue; // WCAG 2.5.8 exempts targets in a sentence
    if (r.height < 44 || r.width < 24) small.push(desc(el) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height) + ' "' + (el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 24) + '"');
  }
  out.smallTargetsN = small.length; out.smallTargets = small.slice(0, 12);
}
// Motion that keeps running.
out.infiniteAnimations = document.getAnimations().filter((a) => { try { return a.effect && a.effect.getTiming().iterations === Infinity && a.playState === 'running'; } catch { return false; } }).map((a) => desc(a.effect.target) + ' ' + (a.animationName || '')).slice(0, 8);
out.sw = !!(navigator.serviceWorker && navigator.serviceWorker.controller);
out.reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
out.autoplayVideos = [...document.querySelectorAll('video')].filter((v) => !v.paused).length;
out.landmarks = { main: document.querySelectorAll('main, [role=main]').length, h1: document.querySelectorAll('h1').length, skip: !!document.querySelector('a[href="#main"], a.skip, a[class*=skip]') };
return out;
