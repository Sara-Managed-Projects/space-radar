// funnel: a first visit in a language (&lang=<subject>, en by default), then sign-in opened as a visitor opens it (the
// rail's account button where it shows, else More and its account row), and the sheet photographed. Nothing is typed.
look.probe = 'funnel';
const out = { htmlLang: document.documentElement.lang, steps: [] };
const vis = (e) => { if (!e) return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'; };
await sleep(4000);
await shot('home-' + out.htmlLang, 'first visit');
try {
  let acct = document.querySelector('.sr-rail__btn--account');
  if (!vis(acct)) {
    const more = document.querySelector('.sr-rail__btn--more');
    out.steps.push({ more: !!more, moreVisible: vis(more) });
    if (more) { more.click(); await sleep(1500); await shot('more-' + out.htmlLang, 'the More menu'); }
    const rows = [...document.querySelectorAll('#sr-more .sr-more__item, #sr-more button, #sr-more a')];
    out.moreRows = rows.map((r) => (r.innerText || r.getAttribute('aria-label') || '').trim()).filter(Boolean);
    acct = rows.find((r) => /account|sign|sesión|connexion|anmeld|entrar|войти|увійти|登录|साइन|התחבר|تسجيل/i.test((r.innerText || '') + (r.getAttribute('aria-label') || '') + r.className));
  }
  out.steps.push({ acct: !!acct, label: acct && (acct.getAttribute('aria-label') || acct.innerText) });
  if (acct) acct.click();
  const sheetUp = await until(() => { const h = document.getElementById('sr-platform'); const r = h && h.shadowRoot; return r && [...r.querySelectorAll('h2')].some(vis); }, 20000);
  const r = document.getElementById('sr-platform') && document.getElementById('sr-platform').shadowRoot;
  out.sheet = r ? [...r.querySelectorAll('h2,p,label,button')].filter(vis).map((e) => (e.innerText || e.getAttribute('aria-label') || '').trim()).filter(Boolean) : null;
  out.sheetUp = sheetUp;
  await shot('signin-' + out.htmlLang, 'the sign-in sheet');
  if (!sheetUp) look.errors.push('the sign-in sheet did not open');
} catch (err) { look.errors.push('probe: ' + (err && err.stack || err)); }
return finish(out);
