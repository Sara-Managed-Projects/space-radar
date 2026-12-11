// Keyboard-only walk (11 Dec 2026 review): real Tab presses through tools/cdp.mjs's cdpInput (needs --shot-dir).
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
await new Promise((r) => (document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true })));
const isMap = /www\./.test(location.host) && (location.pathname === '/' || /^\/(he|ar|es|de|fr|pt|ru|uk|zh|hi)\/$/.test(location.pathname));
await sleep(isMap ? 15000 : 3500);
const out = { url: location.href, lang: document.documentElement.lang, dir: document.documentElement.dir || '', w: innerWidth };
const deep = () => { let a = document.activeElement; while (a && a.shadowRoot && a.shadowRoot.activeElement) a = a.shadowRoot.activeElement; return a; };
const desc = (el) => { if (!el || el === document.body) return 'body'; if (!el.tagName) return '#text'; let s = el.tagName.toLowerCase(); if (el.id) s += '#' + el.id; else if (typeof el.className === 'string' && el.className.trim()) s += '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.'); const name = (el.getAttribute('aria-label') || el.textContent || el.value || '').trim().replace(/\s+/g, ' ').slice(0, 28); return s + (name ? ' "' + name + '"' : ''); };
// The consent notice takes focus on a first visit: note it, then close it the privacy-preserving way with Escape.
out.focusAtStart = desc(deep());
const host = document.getElementById('sr-platform');
const dlg = document.querySelector('[role=dialog]:not([hidden]), dialog[open]') || (host && host.shadowRoot && host.shadowRoot.querySelector('[role=dialog]:not([hidden]), dialog[open]'));
out.dialogAtStart = dlg ? desc(dlg) + ' modal=' + dlg.getAttribute('aria-modal') : null;
if (dlg) { await cdpInput('key', 'Escape'); await sleep(500); out.dialogClosedByEscape = !(dlg.isConnected && getComputedStyle(dlg).display !== 'none' && !dlg.hidden && dlg.getBoundingClientRect().height > 0); }
document.activeElement && document.activeElement.blur && document.activeElement.blur();
window.scrollTo(0, 0);
const seq = []; const problems = { noRing: [], hidden: [], obscured: [], offscreen: [] };
const seen = new Map(); let loops = 0; let shots = 0;
const MAX = isMap ? 90 : 70;
for (let i = 0; i < MAX; i++) {
  await cdpInput('key', 'Tab'); await sleep(isMap ? 260 : 120);
  const el = deep();
  if (!el || el === document.body) { seq.push('body'); continue; }
  const d = desc(el); seq.push(d);
  seen.set(el, (seen.get(el) || 0) + 1);
  if (seen.get(el) > 1) { loops++; if (loops > 3) break; }
  const s = getComputedStyle(el); const r = el.getBoundingClientRect();
  const ringed = (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) || (s.boxShadow && s.boxShadow !== 'none');
  // A ring may also be drawn by a parent's :focus-within or a ::after; check the parent's outline/box-shadow too.
  let ring = ringed; if (!ring) { const p = el.parentElement; if (p) { const ps = getComputedStyle(p); ring = (ps.outlineStyle !== 'none' && parseFloat(ps.outlineWidth) > 0) || ps.boxShadow !== 'none'; } const a = getComputedStyle(el, '::after'); if (!ring && a && a.content !== 'none' && (a.outlineStyle !== 'none' || a.boxShadow !== 'none' || a.borderStyle !== 'none')) ring = true; }
  if (!ring) problems.noRing.push(d);
  if (r.width < 2 || r.height < 2 || s.visibility === 'hidden' || +s.opacity === 0) problems.hidden.push(d + ' ' + Math.round(r.width) + 'x' + Math.round(r.height));
  else if (r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) problems.offscreen.push(d);
  else {
    const cx = Math.min(innerWidth - 1, Math.max(0, r.left + r.width / 2)), cy = Math.min(innerHeight - 1, Math.max(0, r.top + r.height / 2));
    const top = document.elementFromPoint(cx, cy);
    if (top && top !== el && !el.contains(top) && !top.contains(el)) problems.obscured.push(d + ' under ' + desc(top));
  }
  if (shots < 3 && i in { 0: 1, 4: 1, 12: 1 }) { try { await cdpShot('focus-' + i); shots++; } catch { } }
}
out.tabs = seq.length; out.sequence = seq.slice(0, 40); out.loopedBack = loops > 0;
out.firstStop = seq[0]; out.skipFirst = /skip|main/i.test(seq[0] || '');
for (const k in problems) { out[k + 'N'] = problems[k].length; out[k] = [...new Set(problems[k])].slice(0, 10); }
out.stuckOnBody = seq.filter((x) => x === 'body').length;
return out;
