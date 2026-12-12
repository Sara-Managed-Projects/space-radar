// The phone cookie bar on the tree builder (platproxy.py serves the new platform.js): the bar, then Share -> the save
// card (the bar must step aside, never answering), then "Not now" (the bar must come back). Nothing is accepted.
// Desktop: the full notice as before. Pictures with --shot-dir: 1-bar, 2-card, 3-back.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const vis = (el) => { if (!el) return false; const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
const until = async (fn, cap) => { const s = performance.now(); while (performance.now() - s < cap) { const v = fn(); if (v) return v; await sleep(50); } return null; };
const root = () => { const h = document.getElementById('sr-platform'); return h && h.shadowRoot; };
const box = (el) => { const r = el.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]; };
const out = {};
await until(() => [...document.querySelectorAll('.tb__tile')].find(vis), 90000);
const bar = await until(() => root() && root().querySelector('.sp-bar[data-in]'), 20000);
const full = root() && root().querySelector('.sp-ck');
out.kind = bar ? 'bar' : full ? 'full notice' : 'none';
await sleep(500);
if (bar) {
  const r = bar.getBoundingClientRect();
  out.bar = { h: Math.round(r.height), bottomGap: Math.round(innerHeight - r.bottom), fits: bar.scrollHeight <= bar.clientHeight + 1, role: bar.getAttribute('role'), label: bar.getAttribute('aria-label'), dir: getComputedStyle(bar).direction };
  out.buttons = [...bar.querySelectorAll('button')].map((b) => [b.textContent.trim(), ...box(b), getComputedStyle(b).backgroundColor, getComputedStyle(b).fontWeight, getComputedStyle(b).color]);
  out.line = bar.querySelector('.sp-bar__txt').textContent.trim();
}
await cdpShot('1-' + out.kind.replace(' ', '-'));
if (bar) {
  const share = [...document.querySelectorAll('.tb__acts .ui-btn--primary')].find(vis);
  share.click();
  const card = await until(() => [...document.querySelectorAll('.tb__gate')].find(vis), 10000);
  await sleep(1800);
  out.withCard = { card: !!card, yield: bar.hasAttribute('data-yield'), inert: bar.inert, onPage: bar.isConnected, opacity: getComputedStyle(bar).opacity, cardButtonOnTop: (() => { const go = card && [...card.querySelectorAll('.ui-btn--primary')].find(vis); if (!go) return null; const r = go.getBoundingClientRect(); const at = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!at && go.contains(at); })() };
  await cdpShot('2-card');
  const later = card && [...card.querySelectorAll('button')].find((b) => vis(b) && !b.classList.contains('ui-btn--primary'));
  if (later) later.click();
  await sleep(2200);
  out.afterClose = { yield: bar.hasAttribute('data-yield'), inert: bar.inert, onPage: bar.isConnected, opacity: getComputedStyle(bar).opacity };
  await cdpShot('3-back');
}
out.consentCookie = /(^|; )sr_consent=/.test(document.cookie);
out.gtm = performance.getEntriesByType('resource').filter((r) => /googletagmanager|google-analytics/.test(r.name)).map((r) => r.name.slice(0, 60));
return out;
