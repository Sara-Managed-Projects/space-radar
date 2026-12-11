// phone-pass: the QA of 11 Dec 2026's phone walk of the map. Run after the prelude at 844 x 390 (a phone held sideways),
// 360 x 740 and 430 x 932 with mobile=true. A card (the Moon), then Find, then the home: each photographed, and for each
// the measurements a picture alone cannot prove: anything in the side column that overlaps another thing with words,
// any control under 44 px, any words under 14 px, anything cut at the column's edge.
look.probe = 'phone-pass';
const settle = (ms = 1500) => sleep(ms);
const visible = (sel) => { const e = document.querySelector(sel); return !!e && !e.hidden && e.getClientRects().length > 0; };
const esc = () => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
const snap = (name) => shot(name);
const measure = (name) => {
  const side = document.querySelector('#sr-side');
  const sr = side ? side.getBoundingClientRect() : { left: 0, right: innerWidth, top: 0, bottom: innerHeight };
  const els = [...document.querySelectorAll('#sr-side *, .sr-toast, .sr-time, .sr-top *')].filter((e) => {
    const r = e.getBoundingClientRect(); const cs = getComputedStyle(e);
    return r.width > 1 && r.height > 1 && cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > 0.05 && r.bottom > 0 && r.top < innerHeight;
  });
  const words = els.filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.nodeValue.trim()));
  const id = (e) => `${e.tagName.toLowerCase()}${e.id ? '#' + e.id : ''}${e.classList.length ? '.' + [...e.classList].slice(0, 2).join('.') : ''} "${(e.textContent || '').trim().slice(0, 24)}"`;
  const overlaps = [];
  for (let i = 0; i < words.length; i++) for (let j = i + 1; j < words.length; j++) {
    const a = words[i], b = words[j];
    if (a.contains(b) || b.contains(a)) continue;
    const r = a.getBoundingClientRect(), q = b.getBoundingClientRect();
    const ox = Math.min(r.right, q.right) - Math.max(r.left, q.left), oy = Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top);
    if (ox > 4 && oy > 4) {
      const top = document.elementFromPoint(Math.max(r.left, q.left) + ox / 2, Math.max(r.top, q.top) + oy / 2);
      overlaps.push(`${id(a)} x ${id(b)} (${Math.round(ox)}x${Math.round(oy)}; on top: ${top ? id(top) : '-'})`);
    }
    if (overlaps.length > 12) break;
  }
  const cut = els.filter((e) => side && side.contains(e) && e.matches('button, a, .ui-btn') && (e.getBoundingClientRect().right > sr.right + 1 || e.getBoundingClientRect().left < sr.left - 1)).map(id).slice(0, 10);
  const small = els.filter((e) => e.matches('button, a, [role=button], input, summary') && e.getBoundingClientRect().height < 43.5).map((e) => `${id(e)} ${Math.round(e.getBoundingClientRect().height)}`).slice(0, 15);
  const tiny = words.filter((e) => parseFloat(getComputedStyle(e).fontSize) < 13.5).map((e) => `${id(e)} ${getComputedStyle(e).fontSize}`).slice(0, 15);
  return { name, w: innerWidth, h: innerHeight, land: document.documentElement.classList.contains('sr-phone-land'), overlaps, cut, small, tiny };
};
const out = [];
location.hash = '#at=moon';
await until(() => visible('.sr-card'), 30000);
await settle(5000);
out.push(measure('card'));
await snap('card');
const sc = document.querySelector('#sr-side .sr-side__cardslot, #sr-side .sr-card');
if (sc) { sc.scrollTop = 9999; await settle(600); out.push(measure('card-scrolled')); await snap('card-scrolled'); }
esc(); await settle(1200);
out.push(measure('home'));
await snap('home');
return finish({ measured: out });
