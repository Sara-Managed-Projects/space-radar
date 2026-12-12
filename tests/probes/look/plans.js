// plans: the plans links for a visitor who is not signed in. The platform does not load on the runner, so its word is
// played here (`sr:platform` {signedIn:false}, what ui/platform-bridge.js passes on). Phone: the More menu. Desktop: the
// Sources sheet, where the map's footer list is shown.
look.probe = 'plans';
const out = { htmlLang: document.documentElement.lang };
await sleep(3000);
document.dispatchEvent(new CustomEvent('sr:platform', { detail: { signedIn: false } }));
await sleep(500);
try {
  const more = document.querySelector('.sr-rail__btn--more');
  const vis = (e) => e && e.getBoundingClientRect().width > 0;
  if (vis(more)) {
    more.click(); await sleep(1200);
    const row = document.querySelector('[data-sr-plans]');
    out.row = row && { hidden: row.hidden, text: row.innerText, href: row.getAttribute('href') };
    await shot('more-' + out.htmlLang, 'the More menu, signed out');
  } else {
    const status = document.querySelector('.sr-statusline');
    if (status) status.click();
    await sleep(2500);
    const a = [...document.querySelectorAll('#sr-sitefoot a, .sr-sitefoot a')].find((x) => /plan\//.test(x.getAttribute('href') || ''));
    if (a) { a.scrollIntoView({ block: 'center' }); await sleep(800); }
    out.footer = a && { text: a.innerText, visible: vis(a) };
    await shot('sources-' + out.htmlLang, 'the Sources sheet with the footer list');
  }
} catch (err) { look.errors.push('probe: ' + (err && err.stack || err)); }
return finish(out);
