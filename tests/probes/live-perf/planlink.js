// The plan page's licence line (Ultra card): the link's box and tap area, with and without the coarse rule
// (#after injects it through the CSSOM, byte for byte as account/src/assets/site.css has it). Nothing else may move.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
await new Promise((r) => (document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true })));
await sleep(2500);
const host = document.getElementById('sr-platform'); const k = host && host.shadowRoot;
if (k) for (const b of k.querySelectorAll('button')) if (/only essentials|essential/i.test(b.textContent || '')) { b.click(); break; }
await sleep(800);
if (location.hash === '#after') { const s = [...document.styleSheets].find((x) => { try { return x.cssRules.length; } catch { return false; } }); s.insertRule('@media (pointer: coarse) { .ac-feats a { padding-block: var(--ac-s3); } }', s.cssRules.length); await sleep(300); }
const a = document.querySelector('.ac-feats a[href*="licence"]');
if (!a) return { error: 'no licence link', links: [...document.querySelectorAll('.ac-feats a')].map((x) => x.href) };
const r = a.getBoundingClientRect(); const lines = a.getClientRects().length;
const card = a.closest('.ac-plan') || a.closest('section'); const ul = a.closest('ul');
const li = a.closest('li'); const prev = li.previousElementSibling, next = li.nextElementSibling;
const hit = (y) => { const e = document.elementFromPoint(r.left + Math.min(20, r.width / 2), y); return !!e && (e === a || a.contains(e)); };
card.scrollIntoView({ block: 'center' }); await sleep(500);
const r2 = a.getBoundingClientRect(); a.style.outline = '2px dashed var(--atm, #6aa8ff)';
await cdpShot('ultra-card'); a.style.outline = '';
const hit2 = (y) => { const e = document.elementFromPoint(r2.left + Math.min(20, r2.width / 2), y); return !!e && (e === a || a.contains(e)); };
// tap area: scan vertically through the link's left edge
let top = null, bot = null; for (let y = Math.floor(r2.top) - 30; y <= Math.ceil(r2.bottom) + 30; y++) if (hit2(y)) { if (top === null) top = y; bot = y; }
return { coarse: matchMedia('(pointer: coarse)').matches, text: a.textContent.trim(), box: [Math.round(r.width), Math.round(r.height)], lines, tapHeight: top === null ? 0 : bot - top + 1, ulHeight: Math.round(ul.getBoundingClientRect().height), cardHeight: Math.round(card.getBoundingClientRect().height), liTops: [prev, li, next].filter(Boolean).map((e) => Math.round(e.getBoundingClientRect().top - ul.getBoundingClientRect().top)), color: getComputedStyle(a).color, bg: getComputedStyle(card).backgroundColor };
