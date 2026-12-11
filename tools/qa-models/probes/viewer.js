// the one-model viewer: wait for the model, picture it, measure the controls
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const t0 = Date.now();
while (Date.now() - t0 < 90000 && !(document.getElementById('msg') || {}).hidden) await wait(300);
await wait(2500);
await window.cdpShot('viewer');
const out = { loaded: !!document.getElementById('msg').hidden, buttons: [] };
for (const b of document.querySelectorAll('.bar button, .bar a')) {
  if (b.hidden || !b.offsetParent) continue;
  const r = b.getBoundingClientRect();
  out.buttons.push({ id: b.id, w: Math.round(r.width), h: Math.round(r.height), label: b.getAttribute('aria-label') || b.textContent.trim(), title: b.title || '' });
}
const reset = document.getElementById('reset');
if (reset) { document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab' })); reset.focus(); await wait(400); await window.cdpShot('focus'); out.focusVisible = reset.matches(':focus-visible'); }
return out;
