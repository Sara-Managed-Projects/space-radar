// page-consent: a first visit's cookie notice on the tree's builder (lead, 13 Dec 2026: the card covered most of the
// drawer at 390 and 768 and its edge at 1440). Waits for the platform's notice in its shadow layer, then measures how
// much of the drawer and of its tab strip it covers. Subject: tree.spaceradar.ai__BUILD (served here, host mapped).
look.probe = 'page-consent';
const out = { url: location.href };
const notice = () => { for (const e of document.body.children) { const r = e.shadowRoot; if (!r) continue; const n = r.querySelector('[data-sr-notice]'); if (n) return n; } return null; };
await until(() => document.querySelector('.tb__tray .tb__tabs'), 60000);
out.notice = await until(() => { const n = notice(); return n && n.hasAttribute('data-in'); }, 30000);
await sleep(1500);
const n = notice();
const area = (r) => Math.max(0, r.width) * Math.max(0, r.height);
const cut = (a, b) => ({ width: Math.min(a.right, b.right) - Math.max(a.left, b.left), height: Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) });
if (n) {
  const N = n.getBoundingClientRect();
  out.kind = n.classList.contains('sp-bar') ? 'bar' : 'card';
  out.box = { l: Math.round(N.left), t: Math.round(N.top), r: Math.round(N.right), b: Math.round(N.bottom) };
  // the drawer on screen: the largest visible one (a stale, hidden copy measured 0 % on 13 Dec while the card plainly covered it)
  const biggest = (sel) => [...document.querySelectorAll(sel)].map((e) => e.getBoundingClientRect()).filter((r) => r.width && r.height).sort((a, b) => area(b) - area(a))[0];
  const tray = biggest('.tb__tray'); const tabs = biggest('.tb__tabs');
  out.trays = document.querySelectorAll('.tb__tray').length;
  out.trayCovered = Math.round(100 * area(cut(N, tray)) / area(tray));
  out.tabsCovered = Math.round(100 * area(cut(N, tabs)) / area(tabs));
  out.buttons = [...n.querySelectorAll('button')].map((b) => b.textContent.trim());
}
out.html = { app: document.documentElement.hasAttribute('data-sr-app'), bottom: document.documentElement.style.getPropertyValue('--sr-app-bottom'), right: document.documentElement.style.getPropertyValue('--sr-app-right') };
await shot('consent-first-visit', 'the builder on a first visit, with the cookie notice');
if (!n) out.fail = 'no cookie notice appeared';
else if (out.trayCovered > 0 || out.tabsCovered > 0) out.fail = `the ${out.kind} covers ${out.trayCovered}% of the drawer and ${out.tabsCovered}% of its tabs`;
return finish(out);
