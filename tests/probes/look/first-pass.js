// first-pass: a first visit's own sky (H3, ui/firstpass.js). The welcome with the next ISS pass from a place, Remind me
// as the one ember and Guided trip stepped down. An automated browser never gets the welcome by itself, so the probe
// sets a place (London, as a guess: the 40-degree rule applies) and opens it with ctx.welcome.show(), as welcome-phone does.
// Run at 1440 x 900 and with mobile=true (390 x 844).
look.probe = 'first-pass';
const out = { width: innerWidth, height: innerHeight };
try { localStorage.removeItem('sr:welcome'); } catch { /* no memory */ }
const { observerFrom } = await import('/js/sky/guessplace.js');
const { CITIES } = await import('/js/copy/en.js');
const city = CITIES.find((c) => c.name === 'London');
if (city && typeof sr.setObserver === 'function') sr.setObserver(observerFrom(city, 'probe'));
out.place = sr.observer ? sr.observer.name : null;
await until(() => window.__srLayersReady, 30000);
await sleep(2000);
await sr.welcome.show();
await until(() => document.querySelector('.sr-welcome__pass'), 15000);
// the home's first line and the card must name the same pass (sky/passpick.js): wait for the line to say a pass, then keep both
await until(() => /passes over you/.test((document.querySelector('.sr-sentence__text') || {}).textContent || ''), 20000);
out.homeLine = (document.querySelector('.sr-sentence__text') || {}).textContent || null;
const box = document.querySelector('.sr-welcome__pass');
await sleep(1200);
const el = document.querySelector('.sr-welcome');
if (el) el.scrollIntoView({ block: 'start' });
await sleep(400);
const embers = el ? [...el.querySelectorAll('.ui-btn--primary')].map((b) => b.textContent.trim()) : [];
out.pass = box ? { text: box.innerText, remind: (box.querySelector('a.ui-btn--primary') || {}).href || null } : null;
out.embers = embers;
await shot('first-pass-1', 'the welcome with the next ISS pass from London (as a guess), Remind me the one ember');
// Not my city: the Tonight tab, whose place box opens by itself while the place is a guess
const notMine = box ? [...box.querySelectorAll('button')].find((b) => /Not my city/.test(b.textContent)) : null;
if (notMine) {
  notMine.click();
  await sleep(2500);
  out.afterNotMine = { tonight: !!document.querySelector('.sr-tonight-view'), placeOpen: !!document.querySelector('.sr-tonight-view__where input, .sr-tonight-view__where [role="combobox"], .sr-place input') };
  await shot('first-pass-2-not-my-city', 'after Not my city: Tonight, with the place box to choose a town');
}
if (!el) out.fail = 'the welcome did not open';
else if (!box) out.note = 'no pass the 40-degree rule takes in the next 48 h from London today: the welcome is as before';
else if (embers.length !== 1 || !/Remind/.test(embers[0])) out.fail = 'one ember, Remind me, was expected; found ' + JSON.stringify(embers);
return finish(out);
