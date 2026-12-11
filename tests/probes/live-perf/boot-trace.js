// What the boot screen waits for: the request waterfall up to the moment #boot is told to go, and the main thread's work.
const t0 = performance.now();
let lift = null;
while (!document.getElementById('boot') && performance.now() - t0 < 30000) await new Promise((r) => setTimeout(r, 10));
const seen = () => { const b = document.getElementById('boot'); return !b || b.classList.contains('gone'); };
await new Promise((res) => { const tick = () => { if (seen()) { lift = Math.round(performance.now()); res(); } else if (performance.now() - t0 > 120000) res(); else requestAnimationFrame(tick); }; tick(); setTimeout(function poll() { if (seen()) { lift = lift || Math.round(performance.now()); res(); } else setTimeout(poll, 20); }, 20); });
const tL = performance.now(); while (!window.__srLayersReady && performance.now() - tL < 60000) await new Promise((r) => setTimeout(r, 100));
const layersReady = window.__srLayersReady ? Math.round(performance.now()) : null;
await new Promise((r) => setTimeout(r, 1500));
const nav = performance.getEntriesByType('navigation')[0];
const res = performance.getEntriesByType('resource').map((r) => ({ u: r.name.replace(location.origin, ''), t: r.initiatorType, s: Math.round(r.startTime), e: Math.round(r.responseEnd), kb: +(r.transferSize / 1024).toFixed(1), raw: +(r.decodedBodySize / 1024).toFixed(1) }));
const before = res.filter((r) => r.s < lift);
const kind = (u) => /\.m?js(\?|$)/.test(u) ? 'js' : /\.css/.test(u) ? 'css' : /\.woff2/.test(u) ? 'font' : /\.(webp|png|jpe?g|ktx2|avif)/.test(u) ? 'img' : /\.json/.test(u) ? 'json' : /\.bin/.test(u) ? 'bin' : 'other';
const sum = {}; for (const r of before) { const k = kind(r.u); sum[k] = sum[k] || { n: 0, kb: 0, raw: 0, lastEnd: 0 }; sum[k].n++; sum[k].kb += r.kb; sum[k].raw += r.raw; sum[k].lastEnd = Math.max(sum[k].lastEnd, r.e); }
for (const k in sum) { sum[k].kb = Math.round(sum[k].kb); sum[k].raw = Math.round(sum[k].raw); }
const loaf = await new Promise((r2) => { const a = []; try { new PerformanceObserver((l) => a.push(...l.getEntries())).observe({ type: 'long-animation-frame', buffered: true }); } catch { } setTimeout(() => r2(a), 300); });
const lt = await new Promise((r2) => { const a = []; try { new PerformanceObserver((l) => a.push(...l.getEntries())).observe({ type: 'longtask', buffered: true }); } catch { } setTimeout(() => r2(a), 300); });
const marks = performance.getEntriesByType('mark').filter((m) => m.startTime < lift + 5000).map((m) => [m.name, Math.round(m.startTime)]);
const scriptsBefore = {}; for (const f of loaf) { if (f.startTime > lift) continue; for (const s of f.scripts || []) { const k = (s.sourceURL || '').replace(location.origin, '').split('?')[0] + ' ' + (s.invoker || '').slice(0, 40); scriptsBefore[k] = (scriptsBefore[k] || 0) + s.duration; } }
const topScripts = Object.entries(scriptsBefore).sort((a, b) => b[1] - a[1]).slice(0, 12).map(([k, v]) => [k, Math.round(v)]);
const lastJs = before.filter((r) => kind(r.u) === 'js').sort((a, b) => b.e - a.e).slice(0, 5);
const fcpE = performance.getEntriesByType('paint').find((p) => p.name === 'first-contentful-paint');
const cls = await new Promise((r2) => { let v = 0; try { new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) v += e.value; }).observe({ type: 'layout-shift', buffered: true }); } catch { } setTimeout(() => r2(+v.toFixed(4)), 300); });
return { layersReady, fcp: fcpE ? Math.round(fcpE.startTime) : null, cls, lift, html: [Math.round(nav.responseStart), Math.round(nav.responseEnd)], dcl: Math.round(nav.domContentLoadedEventEnd), sum, lastJs,
  longTasksBefore: lt.filter((e) => e.startTime < lift).map((e) => [Math.round(e.startTime), Math.round(e.duration)]),
  busyBeforeMs: Math.round(lt.filter((e) => e.startTime < lift).reduce((s, e) => s + e.duration, 0)), topScripts, marks,
  waterfall: before.sort((a, b) => a.s - b.s).map((r) => [r.s, r.e, r.kb, r.u.slice(0, 70)]) };
