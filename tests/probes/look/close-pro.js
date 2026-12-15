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
// a phone's half sheet shows a few rows: the shorter "With debris" list leaves the line in view
const chip = [...document.querySelectorAll('.sr-ops__reentry [aria-pressed], .sr-ops__reentry .ui-seg__btn, .sr-ops__reentry .ui-chip')].find((b) => /debris/i.test(b.textContent || ''));
if (chip) { chip.click(); await settle(800); out.seen.filtered = true; }
const line = document.querySelector('.sr-ops__pro');
if (line) {
  line.scrollIntoView({ block: 'center' });
  // a phone's sheet scrolls itself: bring the line to the middle of whichever box scrolls it
  for (let n = line.parentElement; n; n = n.parentElement) {
    const st = getComputedStyle(n);
    if (/(auto|scroll)/.test(st.overflowY) && n.scrollHeight > n.clientHeight) {
      const r = line.getBoundingClientRect(), b = n.getBoundingClientRect();
      n.scrollTop += r.top - b.top - b.height / 2;
      break;
    }
  }
}
await settle(1000);
out.proText = line ? line.textContent : '';
out.proHref = line && line.querySelector('a') ? line.querySelector('a').getAttribute('href') : '';
out.seen.proAfter = visible('.sr-ops__pro');
out.seen.credit = visible('.sr-ops__source a[href="https://celestrak.org/SOCRATES/"]');
if (!out.seen.pro || !out.seen.proAfter) out.fail = 'no line about Pro under the close calls';
else if (!/\/plan\/\?from=closecalls/.test(out.proHref)) out.fail = `the line links elsewhere: ${out.proHref}`;
else if (!out.seen.credit) out.fail = 'no CelesTrak credit under the close calls';
await shot('close-pro');
out.took.push('close-pro');
return finish(out);
