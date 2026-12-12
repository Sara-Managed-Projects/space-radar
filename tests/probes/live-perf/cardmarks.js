// What the first-pass card waits on: the chain's marks (cardmarks-init.js), the modules' fetches, long tasks before it.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
while (!(window.__cm && window.__cm.ev.card) && performance.now() < 90000) await sleep(200);
await sleep(500);
const M = window.__cm || { ev: {}, long: [] };
const res = performance.getEntriesByType('resource');
const mod = (re) => { const r = res.find((x) => re.test(x.name)); return r ? [Math.round(r.startTime), Math.round(r.responseEnd)] : null; };
const card = M.ev.card || 1e9;
const longBefore = M.long.filter(([s]) => s < card);
const sum = (a, b) => longBefore.filter(([s]) => s >= a && s < b).reduce((t, [, d]) => t + d, 0);
const fcp = performance.getEntriesByType('paint').find((p) => p.name === 'first-contentful-paint');
const stations = res.filter((x) => /stations|visual|25544|gp\.php|celestrak/i.test(x.name)).map((x) => [x.name.replace(/^https?:\/\/[^/]+/, '').slice(0, 70), Math.round(x.startTime), Math.round(x.responseEnd)]);
return {
  fcp: fcp ? Math.round(fcp.startTime) : null, ev: M.ev,
  welcomeJs: mod(/\/ui\/welcome\.js/), firstpassJs: mod(/\/ui\/firstpass\.js/), passworkerJs: mod(/\/sky\/passworker\.js/), tonightJs: mod(/\/sky\/tonight\.js/),
  stations,
  longTotalBeforeCard: longBefore.reduce((t, [, d]) => t + d, 0), longCount: longBefore.length,
  longAfterWelcome: M.ev.welcome ? longBefore.filter(([s]) => s >= M.ev.welcome) : [],
  longTop: [...longBefore].sort((a, b) => b[1] - a[1]).slice(0, 8),
  blockedBetween: { toLayers: sum(0, M.ev['sr:layers-ready'] || card), layersToOpeningEnd: sum(M.ev['sr:layers-ready'] || 0, M.ev['sr:opening-end'] || card), openingEndToCard: sum(M.ev['sr:opening-end'] || card, card) },
};
