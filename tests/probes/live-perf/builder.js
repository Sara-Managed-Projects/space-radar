// The tree builder on a first visit: when its tiles are up and the main thread is first quiet, the bytes before that,
// the longest task, and when each model was asked for.
const t0 = performance.now();
const vis = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
let tilesAt = null;
while (performance.now() - t0 < 60000) { const t = [...document.querySelectorAll('.tb__tile')].find(vis); if (t) { tilesAt = Math.round(performance.now()); break; } await new Promise((r) => setTimeout(r, 50)); }
await new Promise((r) => setTimeout(r, 20000));
const lt = await new Promise((res) => { const a = []; try { new PerformanceObserver((l) => a.push(...l.getEntries())).observe({ type: 'longtask', buffered: true }); } catch { } setTimeout(() => res(a), 300); });
let q = tilesAt || 0;
for (const e of lt.filter((e) => e.startTime + e.duration > q).sort((a, b) => a.startTime - b.startTime)) { if (e.startTime - q >= 500) break; q = Math.max(q, e.startTime + e.duration); }
const interactive = Math.round(q);
const res = performance.getEntriesByType('resource');
const before = res.filter((r) => r.responseEnd <= interactive);
const models = res.filter((r) => /\.glb/.test(r.name)).map((r) => r.name.split('/').pop() + '@' + Math.round(r.startTime));
const maps = res.filter((r) => /\/tex\//.test(r.name)).map((r) => r.name.split('/').pop() + ' ' + Math.round(r.transferSize / 1024) + 'k@' + Math.round(r.startTime));
const tree = window.__tree && window.__tree.stage;
return { tilesAt, interactive, kbBeforeInteractive: Math.round(before.reduce((s, r) => s + r.transferSize, 0) / 1024), kbAt20s: Math.round(res.reduce((s, r) => s + r.transferSize, 0) / 1024),
  longest: Math.round(Math.max(0, ...lt.map((e) => e.duration))), longBeforeInteractive: lt.filter((e) => e.startTime < interactive).map((e) => Math.round(e.duration)), models, maps,
  hang: tree ? tree.state.hang.length : null, hungObjects: tree ? tree.ornaments.children.length : null, orbiters: tree ? tree.orbiters.children.length : null };
