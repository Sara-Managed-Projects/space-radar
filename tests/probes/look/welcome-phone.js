// welcome-phone: a first visit on a phone (forge #271). Run with mobile=true (390 x 844).
// An automated browser never gets the welcome by itself (ui/welcome.js whyNot: 'automated'), so the probe
// forgets the visit (no `sr:welcome`), asks ui/welcome.js why it would not show for a person on a fresh
// phone (it must be null: shown), and opens it with ctx.welcome.show(), the probe door the module offers.
look.probe = 'welcome-phone';
const out = { phone: document.documentElement.classList.contains('sr-phone'), width: innerWidth, height: innerHeight };
try { localStorage.removeItem('sr:welcome'); } catch { /* no memory */ }
const m = await import('/js/ui/welcome.js');
out.whyNotForAPerson = m.whyNot({ seen: false, deepLink: false, embed: false, ambient: false, tripRunning: false, automated: false });
await sleep(4000);
await shot('welcome-phone-0-before', 'a fresh phone visit before the welcome (the automated browser does not get it by itself)');
await sr.welcome.show();
const shown = await until(() => {
  const el = document.querySelector('.sr-welcome');
  if (!el) return null;
  const r = el.getBoundingClientRect();
  return r.height > 0 && r.bottom > 0 && r.top < innerHeight ? r : null;
}, 8000);
await sleep(1200);
const el = document.querySelector('.sr-welcome');
const btns = el ? [...el.querySelectorAll('.sr-welcome__actions button')].map((b) => ({ text: b.textContent.trim(), h: Math.round(b.getBoundingClientRect().height) })) : [];
out.welcome = { shown: !!shown, top: shown ? Math.round(shown.top) : null, bottom: shown ? Math.round(shown.bottom) : null, buttons: btns };
await shot('welcome-phone-1-shown', 'the welcome with its ways in, at 390 x 844');
if (out.whyNotForAPerson !== null) out.fail = 'a fresh phone visit would not get the welcome: ' + out.whyNotForAPerson;
else if (!shown) out.fail = 'the welcome did not appear on screen';
else if (btns.length < 3) out.fail = 'the welcome shows ' + btns.length + ' ways in, not three';
return finish(out);
