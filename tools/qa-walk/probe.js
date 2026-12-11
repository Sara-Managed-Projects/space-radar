// QA walk probe (11 Dec 2026): runs inside a live page via tools/cdp.mjs; returns measured problems, takes two shots.
await new Promise((r) => (document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true })));
await new Promise((r) => setTimeout(r, /^www\./.test(location.host) && /^\/([a-z]{2}\/)?$/.test(location.pathname) ? 25000 : 2500));
// refuse the consent banner the privacy-preserving way if one is up, so it does not cover the page
for (const b of document.querySelectorAll('button')) {
  if (/^(reject|decline|only necessary|necessary only|essential only)/i.test((b.textContent || '').trim())) { b.click(); break; }
}
await new Promise((r) => setTimeout(r, 400));
const W = innerWidth;
const mobile = W < 700;
const vis = (el) => { const s = getComputedStyle(el); if (s.visibility === 'hidden' || s.display === 'none' || +s.opacity === 0) return false; const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
const sel = (el) => { let s = el.tagName.toLowerCase(); if (el.id) s += '#' + el.id; else if (el.classList.length) s += '.' + [...el.classList].slice(0, 2).join('.'); const p = el.parentElement; return (p && p !== document.body ? (p.className && typeof p.className === 'string' ? '.' + p.className.split(' ')[0] + ' > ' : '') : '') + s; };
const clippedBy = (el) => { for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) { const s = getComputedStyle(p); if (/(hidden|auto|scroll|clip)/.test(s.overflowX)) return true; } return false; };
const out = { url: location.href, lang: document.documentElement.lang, dir: document.documentElement.dir || '', w: W, title: document.title };
out.overflowX = document.documentElement.scrollWidth - W;
// elements poking out of the viewport sideways
const wide = [];
for (const el of document.body.querySelectorAll('*')) {
  if (!vis(el)) continue;
  const r = el.getBoundingClientRect();
  if ((r.right > W + 1 || r.left < -1) && !clippedBy(el) && getComputedStyle(el).position !== 'fixed') wide.push(`${sel(el)} [${Math.round(r.left)},${Math.round(r.right)}]`);
  if (wide.length > 12) break;
}
out.wide = wide;
// clipped text in controls (a label cut by its box)
const clipped = [];
for (const el of document.querySelectorAll('button, a, .ui-btn, .ui-chip, label, h1, h2, h3, nav li, th, td')) {
  if (!vis(el)) continue;
  if (el.scrollWidth > el.clientWidth + 2 && el.clientWidth > 0 && /(hidden|clip)/.test(getComputedStyle(el).overflow)) clipped.push(`${sel(el)} "${(el.textContent || '').trim().slice(0, 40)}"`);
  if (clipped.length > 12) break;
}
out.clipped = clipped;
// touch targets under 44 px on a phone (inline links inside running text are exempt, WCAG 2.5.8)
if (mobile) {
  const small = [];
  for (const el of document.querySelectorAll('a[href], button, input:not([type=hidden]), select, [role=button], summary')) {
    if (!vis(el)) continue;
    const cs = getComputedStyle(el);
    if (cs.display === 'inline' && el.closest('p, li p, dd, td, figcaption, .prose, article p')) continue;
    const r = el.getBoundingClientRect();
    if (r.height < 43.5 || r.width < 24) small.push(`${sel(el)} ${Math.round(r.width)}x${Math.round(r.height)} "${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 30)}"`);
    if (small.length > 25) break;
  }
  out.smallTargets = small;
}
// broken pictures
out.brokenImgs = [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && vis(i)).map((i) => i.currentSrc || i.src).slice(0, 10);
// text in Latin letters on a page in a non-Latin script: likely untranslated (names and codes excluded by length)
const L = (out.lang || 'en').slice(0, 2);
if (['ru', 'uk', 'zh', 'hi', 'he', 'ar'].includes(L)) {
  const eng = [];
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  while (tw.nextNode()) {
    const t = tw.currentNode.nodeValue.trim();
    const pe = tw.currentNode.parentElement;
    if (!pe || !vis(pe) || pe.closest('script,style,code,pre,[translate=no],[lang^=en],.coffee,kbd')) continue;
    if (/^[A-Za-z][A-Za-z ,.'’:;!?()-]{14,}$/.test(t) && t.split(/\s+/).length >= 3 && !seen.has(t)) { seen.add(t); eng.push(t.slice(0, 80)); }
    if (eng.length > 15) break;
  }
  out.latinText = eng;
}
// low contrast text (computed colour against the first opaque background up the tree)
const lum = (c) => { const m = c.match(/[\d.]+/g); if (!m) return null; const [r, g, b] = m.slice(0, 3).map((v) => { v = +v / 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const bgOf = (el) => { for (let p = el; p; p = p.parentElement) { const b = getComputedStyle(p).backgroundColor; const a = (b.match(/[\d.]+/g) || [])[3]; if (b && b !== 'transparent' && (a === undefined || +a > 0.9) && !getComputedStyle(p).backgroundImage.includes('gradient')) return b; } return 'rgb(0,0,0)'; };
const low = [];
for (const el of document.querySelectorAll('p, a, span, li, button, label, h1, h2, h3, small, figcaption, dt, dd, td')) {
  if (!vis(el) || ![...el.childNodes].some((n) => n.nodeType === 3 && n.nodeValue.trim())) continue;
  const cs = getComputedStyle(el);
  const a = (cs.color.match(/[\d.]+/g) || [])[3];
  if (a !== undefined && +a < 0.5) continue;
  const l1 = lum(cs.color); const l2 = lum(bgOf(el));
  if (l1 == null || l2 == null) continue;
  const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  const big = parseFloat(cs.fontSize) >= 24 || (parseFloat(cs.fontSize) >= 18.66 && +cs.fontWeight >= 700);
  if (ratio < (big ? 3 : 4.5)) low.push(`${sel(el)} ${ratio.toFixed(2)} "${el.textContent.trim().slice(0, 30)}"`);
  if (low.length > 12) break;
}
out.lowContrast = low;
// text smaller than 14 px (visible, not screen-reader-only), and fixed bars at the bottom edge (the home bar's place)
{
  const small = new Map();
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (tw.nextNode()) {
    const t = tw.currentNode.nodeValue.trim(); const pe = tw.currentNode.parentElement;
    if (!t || t.length < 2 || !pe || !vis(pe) || pe.closest('script,style,.sr,.vh,.sr-only,.skip,[aria-hidden=true]')) continue;
    const r = pe.getBoundingClientRect(); if (r.width < 4 || r.height < 4) continue;
    const fs = parseFloat(getComputedStyle(pe).fontSize);
    if (fs < 13.5) { const k = `${sel(pe)} ${fs}px`; if (!small.has(k)) small.set(k, t.slice(0, 30)); }
    if (small.size > 30) break;
  }
  out.smallText = [...small].map(([k, v]) => `${k} "${v}"`);
  const vp = document.querySelector('meta[name=viewport]');
  out.viewport = vp ? vp.content : null;
  out.fixedBottom = [...document.querySelectorAll('body *')].filter((el) => { const cs = getComputedStyle(el); if (!/(fixed|sticky)/.test(cs.position) || !vis(el)) return false; const r = el.getBoundingClientRect(); return r.bottom >= innerHeight - 4 && r.top > innerHeight / 2; }).slice(0, 8).map((el) => `${sel(el)} pb=${getComputedStyle(el).paddingBottom} b=${getComputedStyle(el).bottom}`);
}
// headings, landmarks, language switch present
out.h1 = document.querySelectorAll('h1').length;
out.langLinks = [...document.querySelectorAll('a[hreflang]')].filter(vis).length;
out.hasMain = !!document.querySelector('main, [role=main]');
if (window.cdpShot) {
  await window.cdpShot('top');
  const foot = document.querySelector('footer');
  if (foot && document.documentElement.scrollHeight > innerHeight * 1.5) { foot.scrollIntoView({ block: 'end' }); await new Promise((r) => setTimeout(r, 600)); await window.cdpShot('foot'); }
}
return out;
