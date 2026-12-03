// new-planets: the exoplanet explorer's "New this month" view (forge #564): the Views row with its new chip, the list of the
// planets the NASA Exoplanet Archive released in the last 30 days (or, on a copy without release dates, the line that says so),
// and a row chosen, which flies to the planet's system as a dot does. It fails when the pressed chip is cut by the sticky
// heading or a planet's last letter sits alone on a line (review of #1533).
// Run after the prelude, with the harvester's fresh copy of the Archive (the live copy has no dates until this is deployed):
// the look workflow with probe=new-planets harvest=nasa-exoplanet-archive [mobile=true].
look.probe = 'new-planets';
const out = { took: [], seen: {} };
const settle = (ms = 1500) => sleep(ms);
const q = (sel) => document.querySelector(sel);
const visible = (sel) => { const e = q(sel); return !!e && !e.hidden && e.getClientRects().length > 0; };
const snap = async (name, note = '') => { await shot(name, note); out.took.push(name); };
const PANE = '.sr-cat__pane[data-cat="exoplanets"]';
const text = (sel) => ((q(sel) || {}).textContent || '').replace(/\s+/g, ' ').trim().slice(0, 200);
const open = async (arg = '') => {
  const c = await sr.wantCatalogue();
  if (!c) return false;
  await c.open('exoplanets', { arg, focus: false });
  return until(() => visible(PANE) && !q(`${PANE} .sr-cat__wait`), 60000);
};

const away = q('[data-entrance="explore"]') || q('.sr-welcome .ui-btn, .sr-welcome button');
if (away) away.click();
await settle(1500);

// 1. the plot, as before, with the new chip at the end of the Views row
out.seen.plot = await open('');
await settle(3000);
const views = q(`${PANE} .sr-cat__filter`);
if (views) views.scrollIntoView({ block: 'start' });
await settle(500);
out.views = [...document.querySelectorAll(`${PANE} .sr-cat__filter .ui-chip`)].slice(0, 5).map((b) => `${b.textContent.trim()}=${b.getAttribute('aria-pressed')}`);
await snap('explorer-views', out.views.join(' | '));

// 2. the chip pressed: the list (or the no-dates line), newest first
const chip = [...document.querySelectorAll(`${PANE} .ui-chip`)].find((b) => /new this month/i.test(b.textContent));
out.seen.chip = !!chip;
if (chip) chip.click();
out.seen.list = await until(() => !q(`${PANE} .sr-exo__newview .sr-cat__wait`) && visible(`${PANE} .sr-exo__newview`), 60000);
await settle(1500);
out.link = location.hash;
out.lead = text(`${PANE} .sr-exo__newlead`);
out.empty = visible(`${PANE} .sr-exo__newempty`) ? text(`${PANE} .sr-exo__newempty`) : null;
out.rows = [...document.querySelectorAll(`${PANE} .sr-exo__newview tbody tr`)].map((tr) => tr.textContent.replace(/\s+/g, ' ').trim()).slice(0, 40);
out.count = text(`${PANE} .sr-exo__newview .sr-cat__tablewrap .sr-cat__count`);
out.source = text(`${PANE} .sr-exo__newview .sr-cat__source`);
out.plotHidden = !visible(`${PANE} .sr-exo__plotview`);
// The pressed chip stays whole below the sticky heading (review of #1533: on a phone it was cut in half). The page places
// it; the probe does not scroll before this check and this picture.
const head = q('.sr-cat__head');
if (chip) {
  const c = chip.getBoundingClientRect(), h = head ? head.getBoundingClientRect() : { bottom: 0 };
  out.chipBox = { top: Math.round(c.top), bottom: Math.round(c.bottom), headBottom: Math.round(h.bottom), vh: innerHeight };
  out.chipWhole = c.top >= h.bottom - 0.5 && c.bottom <= innerHeight + 0.5 && c.height > 0;
}
const wrapped = [...document.querySelectorAll(`${PANE} .sr-exo__newview .sr-find__go`)].filter((b) => b.getClientRects().length > 1 || /\n/.test(b.innerText));
out.lastLetterAlone = wrapped.filter((b) => /^\S{1,2}$/.test(b.innerText.split('\n').pop().trim())).map((b) => b.textContent);
await snap('new-this-month', `${out.rows.length} rows; ${out.lead}`);
const table = q(`${PANE} .sr-exo__newview .sr-cat__table`);
if (table) { table.scrollIntoView({ block: 'end' }); await settle(500); await snap('new-this-month-end', `${out.count}; ${out.source}`); }

// 3. a row chosen: the planet's system and its card
const first = q(`${PANE} .sr-exo__newview .sr-find__go`);
out.chosen = first ? first.textContent.trim() : null;
if (first) {
  first.click();
  await settle(12000);
  const sel = sr.selected ? sr.selected() : null;
  out.selected = sel && (sel.name || sel.id) || null;
  await snap('new-this-month-flyto', `${out.chosen} chosen: ${out.selected || 'no card'}`);
}

if (out.seen.chip === false) out.fail = 'no "New this month" chip in the Views row';
else if (!out.seen.list) out.fail = 'the list view did not show';
else if (!out.plotHidden) out.fail = 'the plot is still shown beside the list';
else if (out.chipWhole === false) out.fail = `the New this month chip is cut by the heading: ${JSON.stringify(out.chipBox)}`;
else if (out.lastLetterAlone && out.lastLetterAlone.length) out.fail = `a planet's last letter alone on its line: ${out.lastLetterAlone.join(', ')}`;
return finish(out);
