// What a desktop first visit waits on before its first paint: every request that started before it, slowest first.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
while (!performance.getEntriesByType('paint').length && performance.now() < 70000) await sleep(200);
await sleep(1500);
const fcp = (performance.getEntriesByType('paint').find((p) => p.name === 'first-contentful-paint') || {}).startTime || null;
const nav = performance.getEntriesByType('navigation')[0];
const res = performance.getEntriesByType('resource').filter((r) => r.startTime < (fcp || 1e9)).map((r) => [r.name.replace(/^https?:\/\/(www\.)?spaceradar\.ai/, '').slice(0, 90), Math.round(r.startTime), Math.round(r.duration), r.transferSize, r.initiatorType]);
const slow = [...res].sort((a, b) => b[2] - a[2]).slice(0, 12);
return { fcp: fcp && Math.round(fcp), webdriver: navigator.webdriver, opening: document.documentElement.classList.contains('sr-opening-on'), nav: { responseEnd: Math.round(nav.responseEnd), domInteractive: Math.round(nav.domInteractive), dcl: Math.round(nav.domContentLoadedEventEnd), load: Math.round(nav.loadEventEnd) }, nBefore: res.length, slow, lastStarted: res.sort((a, b) => b[1] - a[1]).slice(0, 6) };
