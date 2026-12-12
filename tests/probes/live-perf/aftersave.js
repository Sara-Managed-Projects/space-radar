// Tree builder: Share -> save card -> "Save with a free account": what is on screen after the tap. Nothing is typed.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const vis = (el) => { if (!el) return false; const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
const until = async (fn, cap) => { const s = performance.now(); while (performance.now() - s < cap) { const v = fn(); if (v) return v; await sleep(50); } return null; };
await until(() => [...document.querySelectorAll('.tb__tile')].find(vis), 90000); await sleep(3000);
const out = {};
[...document.querySelectorAll('.tb__acts .ui-btn--primary')].find(vis).click();
const card = await until(() => [...document.querySelectorAll('.tb__gate')].find(vis), 15000);
const go = [...card.querySelectorAll('.ui-btn--primary')].find(vis);
const errs = []; window.addEventListener('error', (e) => errs.push(String(e.message))); window.addEventListener('unhandledrejection', (e) => errs.push('rej ' + String(e.reason)));
const t = performance.now(); go.click();
for (const at of [500, 3000, 10000, 20000]) {
  await sleep(at - (performance.now() - t));
  const h = document.getElementById('sr-platform'); const r = h && h.shadowRoot;
  out[at] = { url: location.href, platformHost: !!h, shadow: !!r, shadowText: r ? (r.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 200) : null, inputs: r ? [...r.querySelectorAll('input')].map((i) => i.type + (vis(i) ? ':vis' : ':hid')) : [], dialogs: [...document.querySelectorAll('dialog[open], [role=dialog]')].filter(vis).map((d) => (d.id || d.className).toString().slice(0, 40)), scripts: [...document.scripts].map((s) => s.src).filter((s) => /platform|account/.test(s)) };
  await cdpShot('after-' + at);
}
out.errs = errs;
out.res = performance.getEntriesByType('resource').filter((r) => /account|platform/.test(r.name)).map((r) => r.name.slice(0, 90) + ' ' + Math.round(r.startTime) + '+' + Math.round(r.duration) + ' ' + r.responseStatus);
return out;
