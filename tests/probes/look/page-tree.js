// page-tree: the tree builder's drawer (owner, 13 Dec 2026: "everything is broken on tree"). Opens /?build=1, then each
// tab and each ornament group: a picture of the screen, how many rows each segmented row takes, and anything that sticks
// out of the drawer. Run at 1440 x 900, 768 x 1024 and 390 x 844.
look.probe = 'page-tree';
const out = { tabs: [] };
await until(() => document.querySelector('.tb__tray .tb__tabs .ui-seg__btn'), 60000);
await sleep(4000);
const tray = document.querySelector('.tb__tray');
const rows = (box) => new Set([...box.children].filter((c) => c.offsetParent).map((c) => Math.round(c.getBoundingClientRect().top))).size;
const measure = () => {
  const T = tray.getBoundingClientRect();
  const panel = tray.querySelector('.tb__panel');
  const over = [];
  // A child of a parent that scrolls or clips inside the drawer (a sideways tab strip) is hidden by that parent, not sticking out.
  const clipped = (e) => { for (let p = e.parentElement; p && p !== tray; p = p.parentElement) { const o = getComputedStyle(p); if (/(auto|scroll|hidden|clip)/.test(o.overflowX + ' ' + o.overflow)) { const P = p.getBoundingClientRect(); if (P.left >= T.left - 1 && P.right <= T.right + 1) return true; } } return false; };
  for (const e of panel.querySelectorAll('*')) {
    const r = e.getBoundingClientRect();
    if (!r.width || !r.height || clipped(e)) continue;
    if (r.right > T.right + 1 || r.left < T.left - 1) over.push({ k: e.tagName + '.' + String(e.className).split(' ').slice(0, 3).join('.'), l: Math.round(r.left), r: Math.round(r.right), trayR: Math.round(T.right) });
  }
  const segs = [...panel.querySelectorAll('.ui-seg')].map((s) => ({ items: s.children.length, rows: rows(s), w: Math.round(s.getBoundingClientRect().width) }));
  return { tabRows: rows(tray.querySelector('.tb__tabs')), segs, over: over.slice(0, 8), overCount: over.length, tray: { w: Math.round(T.width), h: Math.round(T.height) } };
};
const tabBtns = [...tray.querySelectorAll('.tb__tabs .ui-seg__btn')];
for (const b of tabBtns) {
  b.click(); await sleep(1500);
  const id = b.dataset.tab || b.textContent.trim();
  const m = { tab: id, ...measure() };
  out.tabs.push(m);
  await shot('tree-' + id, 'the drawer on ' + id);
  if (id === 'ornaments') {
    const groupSeg = tray.querySelector('.tb__panel .ui-seg[role="radiogroup"]');
    const gb = groupSeg ? [...groupSeg.querySelectorAll('.ui-seg__btn')] : [];
    for (const g of gb.slice(1)) { g.click(); await sleep(1200); const gid = g.textContent.trim().replace(/\s+/g, '-'); out.tabs.push({ tab: 'ornaments/' + gid, ...measure() }); await shot('tree-ornaments-' + gid, 'ornaments, ' + gid); }
    if (gb[0]) { gb[0].click(); await sleep(600); }
  }
}
const panel = tray.querySelector('.tb__panel');
out.advent = !!tray.querySelector('.tb__advent');
const bad = out.tabs.filter((x) => x.overCount || x.tabRows > 1 || x.segs.some((s) => s.rows > 1));
if (bad.length) out.fail = bad.map((x) => `${x.tab}: tabs ${x.tabRows} rows, segs ${x.segs.map((s) => s.rows).join('/')}, ${x.overCount} out`).join('; ');
void panel;
return finish(out);
