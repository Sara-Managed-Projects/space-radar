// The tree's way to an account on a first visit, as a phone taps it (needs --shot-dir for cdpInput):
// builder interactive -> tap Share -> the save card -> tap its main button -> the account's sign-in sheet shows its email
// field. NOTHING IS TYPED OR SENT: the probe stops when the email field is on screen.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const t0 = performance.now();
const at = () => Math.round(performance.now());
const vis = (el) => { if (!el) return false; const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
const out = { steps: {} };
const until = async (fn, cap = 60000) => { const s = performance.now(); while (performance.now() - s < cap) { const v = fn(); if (v) return v; await sleep(50); } return null; };
const tap = async (el) => { const r = el.getBoundingClientRect(); await cdpInput('touchTap', Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)); };
const box = (el) => { const r = el.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]; };
// 1. what greets a first visit: a gate, or the builder
const gate0 = await until(() => [...document.querySelectorAll('.tb__gate')].find(vis) || [...document.querySelectorAll('.tb__tile')].find(vis));
out.steps.firstScreen = at(); out.firstIs = gate0 && gate0.matches('.tb__gate') ? 'gate' : 'builder';
await cdpShot('1-first');
// 2. the builder answering: tiles up and the main thread quiet for 500 ms
const lt = []; try { new PerformanceObserver((l) => lt.push(...l.getEntries())).observe({ type: 'longtask', buffered: true }); } catch { }
const quiet = async () => { const s = performance.now(); let last = performance.now(); while (performance.now() - s < 40000) { await sleep(100); const busy = lt.some((e) => e.startTime + e.duration > performance.now() - 500); if (!busy && performance.now() - last > 500) return at(); if (busy) last = performance.now(); } return at(); };
// 3. the way to the sign-in sheet
const platformEmail = () => { const h = document.getElementById('sr-platform'); const root = h && h.shadowRoot; const i = root && [...root.querySelectorAll('input[type=email], input[autocomplete=email], input[name=email]')].find(vis); return i || null; };
if (out.firstIs === 'gate') {
  const go = [...document.querySelectorAll('.tb__gate .ui-btn--primary, .tb__gate button')].find(vis);
  out.gateButton = go ? (go.textContent || '').trim() + ' ' + box(go).join('x') : null;
  if (go) { await tap(go); out.steps.tappedSignIn = at(); }
} else {
  out.steps.builderQuiet = await quiet();
  const share = [...document.querySelectorAll('.tb__acts .ui-btn--primary')].find(vis);
  out.shareButton = share ? (share.textContent || '').trim() + ' ' + box(share).join('x') : null;
  if (share) {
    await tap(share); out.steps.tappedShare = at();
    const card = await until(() => [...document.querySelectorAll('.tb__gate')].find(vis), 10000);
    out.steps.saveCard = card ? at() : null;
    if (card) {
      await sleep(300);
      out.cardFocus = document.activeElement && (document.activeElement.textContent || '').trim();
      out.cardDialog = card.getAttribute('role') + ' modal=' + card.getAttribute('aria-modal') + ' label=' + !!document.getElementById(card.getAttribute('aria-labelledby') || 'x');
      out.cardButtons = [...card.querySelectorAll('button')].filter(vis).map((b) => (b.textContent || '').trim() + ' ' + box(b).join('x'));
      if (window.axe) { try { const r = await window.axe.run(card, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] }, resultTypes: ['violations'] }); out.cardAxe = r.violations.map((v) => v.id + ' x' + v.nodes.length); } catch (e) { out.cardAxe = 'error ' + e; } }
      await cdpShot('2-save-card');
      const go = [...card.querySelectorAll('.ui-btn--primary')].find(vis);
      if (go) { await tap(go); out.steps.tappedSignIn = at(); }
    }
  }
}
const email = await until(platformEmail, 20000);
out.steps.emailField = email ? at() : null;
out.emailField = email ? box(email).join('x') + ' type=' + email.type + ' autocomplete=' + email.autocomplete + ' label=' + (email.labels && email.labels.length ? 'yes' : (email.getAttribute('aria-label') ? 'aria' : 'no')) : 'not found';
if (email) await cdpShot('3-signin');
out.longest = Math.round(Math.max(0, ...lt.map((e) => e.duration)));
out.longTasks = lt.map((e) => [Math.round(e.startTime), Math.round(e.duration)]);
const loaf = await new Promise((res) => { const a = []; try { new PerformanceObserver((l) => a.push(...l.getEntries())).observe({ type: 'long-animation-frame', buffered: true }); } catch { } setTimeout(() => res(a), 300); });
out.frames = loaf.filter((f) => f.duration > 300).map((f) => [Math.round(f.startTime), Math.round(f.duration), Math.round(f.renderStart ? f.startTime + f.duration - f.renderStart : 0), [...(f.scripts || [])].sort((a, b) => b.duration - a.duration).slice(0, 3).map((x) => (x.sourceURL || '').split('/').pop() + ':' + (x.sourceFunctionName || x.invoker || '').slice(0, 40) + ':' + Math.round(x.duration)).join(' | ')]);
out.kb = Math.round(performance.getEntriesByType('resource').reduce((s, r) => s + r.transferSize, 0) / 1024);
return out;
