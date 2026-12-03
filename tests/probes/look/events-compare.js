// events-compare: "Compare dates" in the Earth events pane (ui/eventcompare.js, forge #563). Opens the live operations view's
// Earth tab, flies to one real event (a fire if NASA's list has one, the first row otherwise), presses Compare dates, waits for
// NASA GIBS's two photographs and takes the pane with the swipe open: halfway, then moved to 30 % with the focus on the slider.
// The row flown to opens the event's card; the probe steps back to the pane with the card's crumb, as a visitor does.
// Run after the prelude: `cat _prelude.js events-compare.js > /tmp/p.js; node tools/cdp.mjs <url> /tmp/p.js --shot-dir=<dir>
// [--mobile --width=390 --height=844]`, or `gh workflow run look.yml -f probe=events-compare -f ref=<branch>`.
look.probe = 'events-compare';
const out = { took: [], seen: {} };
const settle = (ms = 1500) => sleep(ms);
const visible = (sel) => { const e = document.querySelector(sel); return !!e && !e.hidden && e.getClientRects().length > 0; };
const snap = async (name) => { await shot(name); out.took.push(name); };

const away = document.querySelector('[data-entrance="explore"]') || document.querySelector('.sr-welcome .ui-btn, .sr-welcome button');
if (away) away.click();
await settle(1500);

// The view, at its Earth events pane.
out.seen.door = await until(() => visible('button[data-ops="events"]') || visible('button[data-ops="state"]'), 90000);
const door = document.querySelector('button[data-ops="events"]') || document.querySelector('button[data-ops="state"]');
if (door) door.click();
await settle(1500);
const tabBtn = document.getElementById('sr-ops-tab-events');
if (tabBtn) tabBtn.click();
out.seen.events = await until(() => visible('.sr-ops__eventlist .sr-list__row'), 60000);
await settle(1000);

// One real event: a fire if there is one (land to see), else the first row.
const rows = [...document.querySelectorAll('.sr-ops__eventlist .ui-row')];
const fire = rows.find((r) => /Fire|fire/.test(r.textContent)) || rows[0];
if (fire) { out.event = fire.textContent.replace(/\s+/g, ' ').slice(0, 100); fire.click(); }
await settle(9000);

// The row opens the event's card over the view (as it does for its map line); its crumb steps back to the pane.
const back = [...document.querySelectorAll('button')].find((b) => /Live operations/.test(b.textContent) && b.getClientRects().length > 0);
out.seen.back = !!back;
if (back) back.click();
await settle(2000);

// Compare dates.
out.seen.button = await until(() => visible('.sr-ops__comparebtn'), 20000);
const btn = document.querySelector('.sr-ops__comparebtn');
if (btn) btn.click();
out.seen.panel = await until(() => visible('.sr-evcmp'), 20000);
out.seen.pictures = await until(() => {
  const s = [...document.querySelectorAll('.sr-evcmp__side')];
  return s.length === 2 && s.every((side) => { const i = side.querySelector('img'); return (i && !i.hidden && i.complete && i.naturalWidth > 0) || side.querySelector('.sr-evcmp__said').textContent; });
}, 45000);
await settle(1500);
const panel = document.querySelector('.sr-evcmp');
if (panel) panel.scrollIntoView({ block: 'start' });
await settle(800);
out.days = [...document.querySelectorAll('.sr-evcmp input[type=date]')].map((i) => i.value);
out.caps = [...document.querySelectorAll('.sr-evcmp__cap')].map((c) => c.textContent);
out.said = [...document.querySelectorAll('.sr-evcmp__said')].map((c) => c.textContent);
out.expanded = btn ? btn.getAttribute('aria-expanded') : null;
await snap('events-compare');

// The slider moved, its focus ring showing.
const field = document.querySelector('.sr-evcmp .sr-photocmp__field');
if (field) {
  field.focus({ focusVisible: true });
  field.value = '30';
  field.dispatchEvent(new Event('input', { bubbles: true }));
  out.valueText = field.getAttribute('aria-valuetext');
  out.clip = document.querySelector('.sr-evcmp__side--second').style.clipPath;
}
const pic = document.querySelector('.sr-evcmp__pic');
if (pic) pic.scrollIntoView({ block: 'start' });
await settle(800);
await snap('events-compare-30');

// The tap targets on this panel (44 px on a phone).
out.targets = [...document.querySelectorAll('.sr-evcmp button, .sr-evcmp input, .sr-ops__comparebtn')].map((e) => { const r = e.getBoundingClientRect(); return `${e.className.split(' ').pop()} ${Math.round(r.width)}x${Math.round(r.height)}`; });

if (!out.seen.panel) out.fail = 'the compare panel did not open';
else if (!out.seen.pictures) out.fail = 'neither picture nor its words arrived in 45 s';
return finish(out);
