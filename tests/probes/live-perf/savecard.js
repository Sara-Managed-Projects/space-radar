// The tree's save card on a first visit: open the builder, tap Share, picture the card. Returns each line of the card's
// paragraphs as laid out, so a word split at its hyphen ("sign-" / "in") shows. Nothing is typed or sent.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const vis = (el) => { if (!el) return false; const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
const until = async (fn, cap) => { const s = performance.now(); while (performance.now() - s < cap) { const v = fn(); if (v) return v; await sleep(50); } return null; };
await until(() => [...document.querySelectorAll('.tb__tile')].find(vis), 90000);
await sleep(1500);
const share = [...document.querySelectorAll('.tb__acts .ui-btn--primary')].find(vis);
if (!share) return { error: 'no share button' };
share.click();
const card = await until(() => [...document.querySelectorAll('.tb__gate')].find(vis), 15000);
if (!card) return { error: 'no save card' };
await sleep(400);
const lines = (p) => { const out = []; const w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT); let n; let cur = ''; let top = null;
  while ((n = w.nextNode())) for (let i = 0; i < n.length; i++) { const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + 1); const b = r.getClientRects()[0]; if (!b) continue; if (top !== null && Math.abs(b.top - top) > 4) { out.push(cur); cur = ''; } top = b.top; cur += n.data[i]; }
  if (cur) out.push(cur); return out; };
const ps = [...card.querySelectorAll('p, h2')].filter(vis).map(lines);
await cdpShot('save-card');
return { lang: document.documentElement.lang, lines: ps, splitAtHyphen: ps.flat().filter((l) => /[-‑]\s*$/.test(l)) };
