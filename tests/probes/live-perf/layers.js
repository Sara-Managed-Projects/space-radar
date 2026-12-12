// The map's first visit: from index.json to the first satellites drawn. Each sr:layer event with its time, the
// resource timings of the data files, the boot screen's lift, and the long tasks between index.json and the first layer.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const out = { layers: [] };
window.addEventListener('sr:layer', (e) => out.layers.push([e.detail.id, e.detail.count, Math.round(performance.now())]));
const lt = []; try { new PerformanceObserver((l) => lt.push(...l.getEntries())).observe({ type: 'longtask', buffered: true }); } catch { }
const t0 = performance.now();
while (performance.now() - t0 < 60000) { const b = document.getElementById('boot'); if (b && b.classList.contains('gone')) break; await sleep(50); }
out.lift = Math.round(performance.now());
while (out.layers.length < 6 && performance.now() - t0 < 60000) await sleep(100);
await sleep(1500);
const res = performance.getEntriesByType('resource');
const one = (re) => { const r = res.find((x) => re.test(x.name)); return r ? [Math.round(r.startTime), Math.round(r.responseEnd)] : null; };
out.mainJs = one(/\/js\/main\.js/);
out.index = one(/data\/v1\/index\.json/);
const data = res.filter((r) => /data\/v1\/(?!index)/.test(r.name)).map((r) => [r.name.split('/').pop(), Math.round(r.startTime), Math.round(r.responseEnd), Math.round(r.transferSize / 1024)]).sort((a, b) => a[1] - b[1]);
out.firstSnapshotReq = data.length ? data[0][1] : null;
out.data = data.slice(0, 10);
const iEnd = out.index ? out.index[1] : 0; const fReq = out.firstSnapshotReq || 0;
out.longBetween = lt.filter((e) => e.startTime + e.duration > iEnd && e.startTime < fReq).map((e) => [Math.round(e.startTime), Math.round(e.duration)]);
out.longAll = lt.map((e) => [Math.round(e.startTime), Math.round(e.duration)]);
return out;
