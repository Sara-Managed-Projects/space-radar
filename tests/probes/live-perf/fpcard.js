// The first visit's ISS pass card (ui/firstpass.js, H3): when it shows, when Remind me can be tapped, its size and
// contrast, and a picture. Run on a fresh profile (a first visit). No form is filled or sent.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const T = () => Math.round(performance.now());
const rgb = (s) => (s.match(/[\d.]+/g) || []).map(Number);
const lum = ([r, g, b]) => { const f = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return Math.round(((x + 0.05) / (y + 0.05)) * 100) / 100; };
function bgOf(e) { for (let n = e; n; n = n.parentElement) { const c = rgb(getComputedStyle(n).backgroundColor); if (c.length >= 3 && (c.length < 4 || c[3] > 0.5)) return c.slice(0, 3); } return [0, 0, 0]; }
let seenAt = null, usableAt = null, coveredAt = null, box = null;
while (performance.now() < 90000) {
  box = document.querySelector('.sr-welcome__pass');
  if (box && seenAt === null && box.getBoundingClientRect().height) seenAt = T();
  const a = box && box.querySelector('a.ui-btn--primary');
  if (a && usableAt === null) {
    const r = a.getBoundingClientRect(); const hit = r.height && document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    if (hit && (hit === a || a.contains(hit))) usableAt = T();
    else if (hit && hit.id === 'sr-platform' && coveredAt === null) {
      // the consent notice is over Remind me: noted, then answered with the privacy-preserving choice
      coveredAt = T(); const k = hit.shadowRoot; if (k) for (const b of k.querySelectorAll('button')) if (/only essentials/i.test(b.textContent || '')) { b.click(); break; }
    }
  }
  if (usableAt !== null) break;
  await sleep(100);
}
const paint = Object.fromEntries(performance.getEntriesByType('paint').map((p) => [p.name, Math.round(p.startTime)]));
const lcp = await new Promise((res) => { try { new PerformanceObserver((l) => { const e = l.getEntries(); res(e.length ? Math.round(e[e.length - 1].startTime) : null); }).observe({ type: 'largest-contentful-paint', buffered: true }); setTimeout(() => res(null), 500); } catch { res(null); } });
if (!box) { await cdpShot('nocard'); return { paint, lcp, card: null, welcome: !!document.querySelector('.sr-welcome'), note: 'no .sr-welcome__pass within 90 s' }; }
const btns = [...box.querySelectorAll('.ui-btn')].map((b) => { const r = b.getBoundingClientRect(); const cs = getComputedStyle(b); const bg = bgOf(b); return { text: b.textContent.trim(), w: Math.round(r.width), h: Math.round(r.height), fg: cs.color, bg: `rgb(${bg.join(',')})`, contrast: ratio(rgb(cs.color), bg), font: cs.fontSize }; });
const txt = [...box.querySelectorAll('p')].map((p) => { const cs = getComputedStyle(p); return { cls: p.className, text: p.textContent.trim().slice(0, 90), contrast: ratio(rgb(cs.color), bgOf(p)), font: cs.fontSize }; });
const remind = box.querySelector('a.ui-btn--primary');
box.scrollIntoView({ block: 'center' }); await sleep(400);
await cdpShot('card');
const ext = (box.closest('.sr-welcome') || box).getBoundingClientRect();
return { paint, lcp, seenAt, usableAt, coveredByConsentAt: coveredAt, coarse: matchMedia('(pointer: coarse)').matches, btns, txt, remindHref: remind ? remind.href : null, welcomeInView: ext.top >= 0 && ext.bottom <= innerHeight + 1, overflowX: document.documentElement.scrollWidth > innerWidth };
