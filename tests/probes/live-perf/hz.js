// Deep-space layer with the Horizons snapshot as served: how it boots, what it holds, where every craft is at one instant.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
await new Promise((r) => (document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true })));
const t0 = performance.now();
while (!window.__srLayersReady && performance.now() - t0 < 180000) await sleep(250);
const ready = Math.round(performance.now());
await sleep(4000);
const sr = window.spaceRadar;
const recs = (sr && sr.recordsFor && sr.recordsFor('deep-space')) || [];
const prop = await import('/js/propagate/index.js').catch(() => null);
const T = Date.parse('2026-12-11T12:00:00Z');
const at = {};
for (const r of recs) { try { const p = prop && prop.propagate(r, T); at[r.id] = p ? [p.x, p.y, p.z] : null; } catch (e) { at[r.id] = 'err'; } }
const res = performance.getEntriesByType('resource').find((e) => /horizons-deep-space\.json/.test(e.name));
const lcp = await new Promise((res2) => { const a = []; try { new PerformanceObserver((l) => a.push(...l.getEntries())).observe({ type: 'largest-contentful-paint', buffered: true }); } catch { } setTimeout(() => res2(a.length ? Math.round(a[a.length - 1].startTime) : null), 300); });
return { readyMs: ready, lcp, hzBytes: res ? res.transferSize : null, hzMs: res ? Math.round(res.responseEnd - res.startTime) : null, records: recs.length,
  horizons: recs.filter((r) => r.meta && r.meta.construction === 'horizons').length, orbiters: recs.filter((r) => r.propagator === 'orbiter').length,
  samples: recs.reduce((s, r) => s + ((r.meta && r.meta.sampleCount) || (r.samples && r.samples.length) || 0), 0), at, heapMb: performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null };
