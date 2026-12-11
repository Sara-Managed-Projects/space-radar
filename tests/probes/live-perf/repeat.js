await new Promise((r) => (document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true })));
await new Promise((r) => setTimeout(r, 2500));
const paint = performance.getEntriesByType('paint').find((p) => p.name === 'first-contentful-paint');
const res = performance.getEntriesByType('resource');
const css = res.filter((r) => /\.css/.test(r.name));
return { fcp: paint ? Math.round(paint.startTime) : null, cssNetwork: css.filter((r) => r.transferSize > 0).length, css: css.map((r) => [r.name.split('/').pop(), r.transferSize, Math.round(r.responseEnd)]), blocking: res.filter((r) => r.renderBlockingStatus === 'blocking').map((r) => r.name.split('/').pop() + ':' + Math.round(r.responseEnd)) };
