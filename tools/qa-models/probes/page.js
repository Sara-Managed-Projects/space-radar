// a model page: the top, then its pictures; with the kit's album, open it, go on, close it and say where the focus went
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
await wait(1500);
const out = { pics: document.querySelectorAll('.mpics a').length, album: !!document.querySelector('dialog.lb') };
await window.cdpShot('top');
const sec = document.querySelector('.mpics');
if (sec) { sec.scrollIntoView({ block: 'center' }); await wait(800); await window.cdpShot('pictures'); }
const a = document.querySelector('.mpics a');
if (a && out.album) {
  a.click(); await wait(900);
  const dlg = document.querySelector('dialog.lb');
  out.open = dlg.open; out.focusOnClose = document.activeElement === dlg.querySelector('.lb__x');
  out.count = dlg.querySelector('.lb__n').textContent; out.caption = dlg.querySelector('.lb__t').textContent; out.credit = dlg.querySelector('.lb__cr').textContent;
  const r = (s) => { const b = dlg.querySelector(s).getBoundingClientRect(); return [Math.round(b.width), Math.round(b.height)]; };
  out.sizes = { close: r('.lb__x'), prev: r('.lb__prev'), next: r('.lb__next') };
  await window.cdpShot('album');
  dlg.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true })); await wait(700);
  out.afterArrow = dlg.querySelector('.lb__n').textContent;
  dlg.querySelector('.lb__next').focus(); await wait(300);
  await window.cdpShot('album-next');
  dlg.close(); await wait(300);
  out.closed = !dlg.open; out.focusBack = document.activeElement && document.activeElement.matches('.mpics a');
}
out.overflowX = document.documentElement.scrollWidth > innerWidth;
return out;
