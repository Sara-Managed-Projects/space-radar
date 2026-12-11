// The drawer's tiles on a first open of each ornament group: from the tap to every tile showing its picture.
// Builder first visit (/?build=1). With --shot-dir: a picture 300 ms after each tap.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const vis = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
const until = async (fn, cap) => { const s = performance.now(); while (performance.now() - s < cap) { const v = fn(); if (v) return v; await sleep(25); } return null; };
const shown = (img) => img && img.getAttribute('src') && img.complete && img.naturalWidth > 0;
const out = { groups: {} };
const t0 = performance.now();
await until(() => [...document.querySelectorAll('.tb__grid .tb__tile')].find(vis), 60000);
out.trayAt = Math.round(performance.now());
const shot = typeof cdpShot === 'function' ? cdpShot : async () => {};
async function watch(name) {
  const start = performance.now();
  const tiles = () => [...document.querySelectorAll('.tb__grid .tb__tile')].filter(vis);
  const first = {}; let all = null;
  await sleep(0);
  const shotAt = sleep(300).then(() => shot(`${name}-300ms`));
  while (performance.now() - start < 30000) {
    const ts = tiles();
    for (const b of ts) { const id = b.dataset.id; if (!(id in first) && shown(b.querySelector('img'))) first[id] = Math.round(performance.now() - start); }
    if (ts.length && ts.every((b) => b.dataset.id in first)) { all = Math.round(performance.now() - start); break; }
    await sleep(25);
  }
  await shotAt;
  const ts = tiles();
  const at300 = ts.filter((b) => (first[b.dataset.id] ?? 1e9) <= 300).length;
  const srcs = ts.map((b) => (b.querySelector('img').getAttribute('src') || '').slice(0, 14));
  out.groups[name] = { tiles: ts.length, allShownMs: all, shownBy300ms: at300, firstMs: Math.min(...Object.values(first)), static: srcs.filter((s) => s.startsWith('/img/')).length, live: srcs.filter((s) => s.startsWith('data:')).length, missing: ts.filter((b) => !(b.dataset.id in first)).map((b) => b.dataset.id) };
}
await watch('baubles');
const seg = () => [...document.querySelectorAll('.tb__panel [role=radio], #tb-panel [role=radio]')].filter(vis);
for (const [i, name] of [[1, 'planets'], [2, 'craft'], [3, 'deep']]) {
  const b = seg()[i]; if (!b) { out.groups[name] = 'no button'; continue; }
  b.click(); await watch(name);
}
out.kb = Math.round(performance.getEntriesByType('resource').reduce((s, r) => s + r.transferSize, 0) / 1024);
out.thumbKb = Math.round(performance.getEntriesByType('resource').filter((r) => /\/img\/thumbs\//.test(r.name)).reduce((s, r) => s + r.transferSize, 0) / 1024);
return out;
