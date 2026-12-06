// stage-key: the key of the marks' colours a ladder rung shows when it first opens (ui/stagekey.js, forge internal #285).
// Enters Nearby stars, the Milky Way and the Local Group the way the Stars tab's ladder does (sr.setStage), and on each:
// shoots the picture with the key up, reads what it says, and checks that it covers none of the breadcrumb
// (ui/scalerail.js), the feeds note (ui/scenenote.js), the lit network's chip (.sr-findpill), the time bar, the stars'
// deep-time line or the depth note (css/deep.css). Then it closes the last key with its x, goes back to Nearby stars and
// checks the key does not come again in the same visit. On a subject from before the key (no ui/stagekey.js) it only
// shoots the three rungs, for the before pictures. Run at width=1440 height=900 and mobile=true.
look.probe = 'stage-key';
const out = { rungs: [] };
const visible = (n) => !!(n && !n.hidden && n.getClientRects().length && n.getBoundingClientRect().width > 0
  && getComputedStyle(n).visibility !== 'hidden' && Number(getComputedStyle(n).opacity) > 0.05);
const r = (n) => { const b = n.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.top), Math.round(b.right), Math.round(b.bottom)]; };
const meet = (a, b) => a && b && a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
let hasKey = true;
try { await import('/js/ui/stagekey.js'); } catch { hasKey = false; }
out.hasKey = hasKey;
const key = () => document.querySelector('.sr-stagekey');
const OTHERS = { crumb: '.sr-scalerail', note: '.sr-scenenote', chip: '.sr-findpill', time: '.sr-time', deep: '.sr-stardeep', depth: '.sr-depthnote' };
const problems = [];
sr.deselect();
for (const id of ['stellar', 'galaxy', 'local-group']) {
  sr.setStage(id);
  const up = hasKey ? await until(() => visible(key()), 30000) : false;
  await sleep(hasKey ? 6000 : 14000);
  const row = { id, up: hasKey ? visible(key()) : null };
  if (hasKey && row.up) {
    const k = key();
    row.rect = r(k);
    row.items = [...k.querySelectorAll('.sr-stagekey__item')].map((li) => li.textContent.replace(/\s+/g, ' ').trim());
    row.stage = k.dataset.stage;
    for (const [name, sel] of Object.entries(OTHERS)) {
      const n = document.querySelector(sel);
      if (!visible(n)) continue;
      row[name] = r(n);
      if (meet(row.rect, row[name])) problems.push(`${id}: the key ${row.rect} covers the ${name} ${row[name]}`);
    }
    if (row.rect[0] < 0 || row.rect[2] > innerWidth || row.rect[1] < 0 || row.rect[3] > innerHeight) problems.push(`${id}: the key ${row.rect} runs off the ${innerWidth} x ${innerHeight} window`);
  } else if (hasKey) {
    problems.push(`${id}: no key within 30 s of entering the rung (up ${up})`);
  }
  await shot(`stage-key-${id}`, hasKey ? `${id}: ${JSON.stringify(row.items || [])}` : `${id}, before the key`);
  out.rungs.push(row);
}
if (hasKey) {
  // The close: the key goes, and does not come again this visit.
  const x = key() && key().querySelector('.ui-close');
  if (x && visible(key())) { x.click(); await sleep(800); }
  out.closed = !visible(key());
  if (!out.closed) problems.push('the key stayed after its close was pressed');
  sr.setStage('stellar');
  await sleep(6000);
  out.again = visible(key());
  if (out.again) problems.push('the key came again on a rung already keyed this visit');
  await shot('stage-key-again', `stellar again: key ${out.again ? 'shown' : 'not shown'}`);
}
if (problems.length) out.fail = problems.join('; ');
return finish(out);
