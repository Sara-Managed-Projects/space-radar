// notice-crumb: the scene's feeds note ("Satellites could not be read. Sources ×", ui/scenenote.js) never covers the
// breadcrumb (ui/scalerail.js). Live 2026-12-03 at 1440 x 900, on Pluto: the two shared the band at the inset, the crumb's
// "… › Local Group" ran into the note and the note lost its first words. Flies to M82 the way a link does so the breadcrumb
// is long, then makes the note show the way the app decides it (ui/scenenote.js refusedEverywhere): every CelesTrak row
// reads "could-not-look" and the station and bright-satellite layers hold nothing. Then checks the note's and the
// breadcrumb's rectangles do not meet and the breadcrumb's marked rung is whole. Run at width=1440 height=900,
// width=960 height=800 and mobile=true.
look.probe = 'notice-crumb';
const out = {};
const visible = (n) => !!(n && !n.hidden && n.getClientRects().length && n.getBoundingClientRect().width > 0);
location.hash = '#at=dso-m82';
const rail = () => document.querySelector('.sr-scalerail');
const up = await until(() => visible(rail()) && /Local Group/.test((document.querySelector('.sr-scalerail__rung[aria-current]') || {}).textContent || ''), 120000);
await sleep(4000);
// On a phone an open card leaves the rail as Back alone (css/finishers.css): close the card to read the rungs.
if (document.documentElement.classList.contains('sr-phone')) {
  const x = document.querySelector('[data-view=card] .ui-close, .sr-card .ui-close');
  if (x) { x.click(); await sleep(2500); }
}
// The feeds as the note reads them: CelesTrak refused everywhere, no satellites on the two layers it counts.
const note = () => document.querySelector('.sr-scenenote');
if (!sr.sceneNote || !sr.sources || typeof sr.sources.status !== 'function') return finish({ fail: 'no scene note or sources on the page' });
const status = sr.sources.status.bind(sr.sources);
sr.sources.status = () => status().map((s) => (s && /^celestrak-/.test(String(s.id)) ? { ...s, state: 'could-not-look', fetchedAt: null } : s));
const recordsFor = sr.recordsFor;
sr.recordsFor = (id) => (id === 'stations' || id === 'visual' ? [] : recordsFor(id));
sr.sceneNote.check();
out.via = 'check';
let shown = await until(() => visible(note()), 5000);
// The note decides only once the first round of layers has settled (its own sr:layers-ready listener); on a fast runner
// that can have passed before the probe got here, so it is said again.
if (!shown) { out.via = 'layers-ready'; window.dispatchEvent(new Event('sr:layers-ready')); shown = await until(() => visible(note()), 5000); }
// Last: the note's other line (a link's, ui/scenenote.js say), same place, same box, without the Sources button.
if (!shown) { out.via = 'say'; sr.sceneNote.say(note().querySelector('.sr-scenenote__text').textContent); shown = await until(() => visible(note()), 5000); }
await sleep(1500);
const r = (n) => { const b = n.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.top), Math.round(b.right), Math.round(b.bottom)]; };
out.railUp = up;
out.noteShown = shown && visible(note());
out.note = note() ? note().textContent.trim() : '';
out.noteRect = out.noteShown ? r(note()) : null;
out.railRect = visible(rail()) ? r(rail()) : null;
const list = document.querySelector('.sr-scalerail__rungs');
const cur = document.querySelector('.sr-scalerail__rung[aria-current]');
out.word = cur ? cur.textContent.replace(/\s+/g, ' ').trim() : '';
out.folded = [...document.querySelectorAll('.sr-scalerail__rung[data-folded]')].map((li) => li.dataset.rung);
await shot('notice-crumb-1', `feeds note ${JSON.stringify(out.noteRect)}, breadcrumb ${JSON.stringify(out.railRect)} "${out.word}"`);
const meet = (a, b) => a && b && a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
if (!up) out.fail = 'the breadcrumb never showed a Local Group rung within 120 s of #at=dso-m82';
else if (!out.noteShown) out.fail = 'the feeds note did not show with every CelesTrak row refused';
else if (meet(out.noteRect, out.railRect)) out.fail = `the note ${out.noteRect} and the breadcrumb ${out.railRect} overlap`;
else if (list && cur && visible(list) && visible(cur)) {
  const L = list.getBoundingClientRect(), C = cur.getBoundingClientRect();
  if (C.right > L.right + 0.5 || C.left < L.left - 0.5) out.fail = `the marked rung is cut: ${r(cur)} outside ${r(list)}`;
} else out.fail = 'no marked rung drawn';
sr.sources.status = status;
sr.recordsFor = recordsFor;
return finish(out);
