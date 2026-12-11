// a page with screenshot links: the screenshots, then (unless ?noclick) a click on the first one, the next one, and close
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
await wait(1500);
document.querySelectorAll('.sr-consent, [data-sr-consent-dialog]').forEach((d) => d.remove());
const a = document.querySelector('a.shot');
const out = { shots: document.querySelectorAll('a.shot').length, kit: !!(a && a.hasAttribute('data-lb') && document.querySelector('dialog.lb[data-lb-of]')) };
if (a) { a.scrollIntoView({ block: 'center' }); await wait(1200); }
await window.cdpShot('shots');
if (a && !location.search.includes('noclick')) {
  a.click(); await wait(1500);
  const dlg = document.querySelector('dialog.lb');
  out.open = !!(dlg && dlg.open);
  if (out.open) {
    out.count = (dlg.querySelector('.lb__n') || {}).textContent || '';
    out.buttons = [...dlg.querySelectorAll('button')].filter((b) => b.offsetParent).map((b) => { const r = b.getBoundingClientRect(); return `${b.className.split(' ').pop()} ${Math.round(r.width)}x${Math.round(r.height)} "${b.getAttribute('aria-label')}" ${b.textContent.trim() ? 'glyph:' + b.textContent.trim() : 'icon'}`; });
    await window.cdpShot('album');
    dlg.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true })); await wait(1200);
    out.afterArrow = (dlg.querySelector('.lb__n') || {}).textContent || '';
    await window.cdpShot('album-next');
    dlg.close(); await wait(300);
    out.focusBack = !!(document.activeElement && document.activeElement.matches('a.shot'));
  }
}
out.overflowX = document.documentElement.scrollWidth > innerWidth;
return out;
