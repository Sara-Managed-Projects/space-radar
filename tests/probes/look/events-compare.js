// events-compare: "Compare dates" (ui/eventcompare.js, forge #563) from both of its doors, on one real event. Opens the live
// operations view's Earth tab, flies to a fire if NASA's list has one (the first row otherwise), which opens the event's card:
// 1. THE CARD: its "Compare dates" tile, the panel under the quiet row, halfway, then the slider at 30 % with the focus on it;
// 2. THE PANE: back by the card's crumb, the pane's own "Compare dates" button.
// Each time it holds (a `fail` otherwise): the panel's heading is the first thing seen, not under a sticky head; the picture is
// at least 320 px tall; the two date fields sit on one row; both pictures, or their words, arrived; the first day is left.
// Run after the prelude: `cat _prelude.js events-compare.js > /tmp/p.js; node tools/cdp.mjs <url> /tmp/p.js --shot-dir=<dir>
// [--mobile --width=390 --height=844]`, or `gh workflow run look.yml -f probe=events-compare -f ref=<branch>`.
look.probe = 'events-compare';
const out = { took: [], seen: {}, checks: {} };
const fails = [];
const settle = (ms = 1500) => sleep(ms);
const visible = (sel, root = document) => { const e = root.querySelector(sel); return !!e && !e.hidden && e.getClientRects().length > 0; };
const snap = async (name) => { await shot(name); out.took.push(name); };

async function pictures(panel) {
  return until(() => {
    const s = [...panel.querySelectorAll('.sr-evcmp__side')];
    return s.length === 2 && s.every((side) => { const i = side.querySelector('img'); return (i && !i.hidden && i.complete && i.naturalWidth > 0) || side.querySelector('.sr-evcmp__said').textContent; });
  }, 45000);
}

function hold(where, panel) {
  const title = panel.querySelector('.sr-evcmp__title');
  const r = title.getBoundingClientRect();
  const hit = document.elementFromPoint(r.left + 4, r.top + 2);
  const headingSeen = !!hit && title.contains(hit) || hit === title || (panel.contains(hit) && !!hit.closest('.sr-evcmp__head'));
  const w = panel.getBoundingClientRect();
  const topCovered = [w.left + 4, (w.left + w.right) / 2, w.right - 4].map((x) => document.elementFromPoint(x, w.top + 1)).filter((h) => h && !panel.contains(h) && !h.contains(panel)).map((h) => `${h.tagName}.${String(h.className).slice(0, 40)}`);
  const pic = panel.querySelector('.sr-evcmp__pic').getBoundingClientRect();
  const inside = pic.left >= w.left - 1 && pic.right <= w.right + 1;
  const days = [...panel.querySelectorAll('.sr-evcmp__day')].map((d) => d.getBoundingClientRect());
  const oneRow = days.length === 2 && Math.abs(days[0].top - days[1].top) < 2 && days.every((d) => d.height < 100);
  const fieldsOneLine = [...panel.querySelectorAll('.sr-evcmp__day .ui-field')].every((f) => f.getBoundingClientRect().height <= 48);
  const firstLeft = (panel.querySelector('.sr-evcmp__tag--left').textContent || '') !== '' && panel.querySelector('.sr-evcmp__cap').textContent.includes(panel.querySelector('.sr-evcmp__tag--left').textContent);
  const c = { topCovered, inside, headingSeen, headingTop: Math.round(r.top), coveredBy: hit && !headingSeen ? `${hit.tagName}.${String(hit.className).slice(0, 60)}` : '', picW: Math.round(pic.width), picH: Math.round(pic.height), oneRow, fieldsOneLine, firstLeft,
    days: [...panel.querySelectorAll('input[type=date]')].map((i) => i.value), caps: [...panel.querySelectorAll('.sr-evcmp__cap')].map((x) => x.textContent), said: [...panel.querySelectorAll('.sr-evcmp__said')].map((x) => x.textContent) };
  out.checks[where] = c;
  if (!headingSeen) fails.push(`${where}: the heading is covered (${c.coveredBy})`);
  if (topCovered.length) fails.push(`${where}: the panel's top edge is under ${topCovered.join(', ')}`);
  if (!inside) fails.push(`${where}: the picture is wider than its panel`);
  if (c.picH < 320) fails.push(`${where}: the picture is ${c.picH} px tall, under 320`);
  if (!oneRow || !fieldsOneLine) fails.push(`${where}: the two date fields wrap`);
  if (!firstLeft) fails.push(`${where}: the first day is not the left side`);
}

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

// One real event: a fire if there is one (land to see), else the first row. It flies there and opens the event's card.
const rows = [...document.querySelectorAll('.sr-ops__eventlist .ui-row')];
const fire = rows.find((r) => /Fire|fire/.test(r.textContent)) || rows[0];
if (fire) { out.event = fire.textContent.replace(/\s+/g, ' ').slice(0, 100); fire.click(); }
await settle(9000);

// 1. THE CARD's door.
out.seen.cardTile = await until(() => visible('[data-focus="event-compare"]'), 20000);
const tile = document.querySelector('[data-focus="event-compare"]');
if (tile) tile.click();
out.seen.cardPanel = await until(() => visible('.sr-card__evcmp .sr-evcmp'), 20000);
const cardPanel = document.querySelector('.sr-card__evcmp .sr-evcmp');
if (cardPanel) {
  out.seen.cardPictures = await pictures(cardPanel);
  await settle(1500);
  hold('card', cardPanel);
  out.cardExpanded = tile.getAttribute('aria-expanded');
  await snap('card-compare');
  const field = cardPanel.querySelector('.sr-photocmp__field');
  field.focus({ focusVisible: true });
  field.value = '30';
  field.dispatchEvent(new Event('input', { bubbles: true }));
  out.valueText = field.getAttribute('aria-valuetext');
  cardPanel.querySelector('.sr-evcmp__pic').scrollIntoView({ block: 'center' });
  await settle(800);
  await snap('card-compare-30');
  cardPanel.querySelector('.ui-close').click();
  await settle(500);
  out.cardClosed = !document.querySelector('.sr-card__evcmp .sr-evcmp') && tile.isConnected ? tile.getAttribute('aria-expanded') : 'repainted';
} else fails.push('the card\'s panel did not open');

// 2. THE PANE's door: back by the card's crumb.
const back = [...document.querySelectorAll('button')].find((b) => /Live operations/.test(b.textContent) && b.getClientRects().length > 0);
out.seen.back = !!back;
if (back) back.click();
await settle(2000);
out.seen.paneButton = await until(() => visible('.sr-ops__comparebtn'), 20000);
const btn = document.querySelector('.sr-ops__comparebtn');
if (btn) btn.click();
out.seen.panePanel = await until(() => visible('.sr-ops__compare .sr-evcmp'), 20000);
const panePanel = document.querySelector('.sr-ops__compare .sr-evcmp');
if (panePanel) {
  out.seen.panePictures = await pictures(panePanel);
  await settle(1500);
  hold('pane', panePanel);
  out.paneExpanded = btn.getAttribute('aria-expanded');
  await snap('pane-compare');
} else fails.push('the pane\'s panel did not open');

// The tap targets on the open panel (44 px on a phone).
out.targets = [...document.querySelectorAll('.sr-evcmp button, .sr-evcmp input, .sr-ops__comparebtn, [data-focus="event-compare"]')].map((e) => { const r = e.getBoundingClientRect(); return `${e.className.split(' ').pop() || e.dataset.focus} ${Math.round(r.width)}x${Math.round(r.height)}`; });

if (fails.length) out.fail = fails.join('; ');
return finish(out);
