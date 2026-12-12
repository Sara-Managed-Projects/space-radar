// close-pro: the close-calls list and its one line about Pro's close-approach alerts (13 Dec 2026), for a visitor not known
// to have Pro. Run after the prelude (look.yml probe=close-pro), desktop and phone.
look.probe = 'close-pro';
const out = { took: [], seen: {} };
const settle = (ms = 1500) => sleep(ms);
const visible = (sel) => { const e = document.querySelector(sel); return !!e && !e.hidden && e.getClientRects().length > 0; };
const away = document.querySelector('[data-entrance="explore"]') || document.querySelector('.sr-welcome .ui-btn, .sr-welcome button');
if (away) away.click();
await settle(1500);
out.seen.rows = await until(() => visible('button[data-ops="state"]'), 90000);
document.querySelector('button[data-ops="state"]').click();
await settle(2000);
const t = document.getElementById('sr-ops-tab-reentry');
if (t) t.click();
out.seen.close = await until(() => visible('.sr-ops__close .sr-list__row'), 60000);
out.seen.pro = await until(() => visible('.sr-ops__pro'), 20000);
const line = document.querySelector('.sr-ops__pro');
if (line) line.scrollIntoView({ block: 'center' });
await settle(1000);
out.proText = line ? line.textContent : '';
out.proHref = line && line.querySelector('a') ? line.querySelector('a').getAttribute('href') : '';
if (!out.seen.pro) out.fail = 'no line about Pro under the close calls';
await shot('close-pro');
out.took.push('close-pro');
return finish(out);
