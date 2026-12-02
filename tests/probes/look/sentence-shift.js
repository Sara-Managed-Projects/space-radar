// sentence-shift: the home's first line (ui/sentence.js) must not move the search box when it arrives (2 Dec 2026: at
// 800 x 600 the line came a moment after the box was placed and pushed it down by about 36 px, so a click aimed at the box
// opened the line's launch card). Run at a desktop size (width=800 height=600, and 1440 x 900).
// The probe takes the line out of the head (as before ui/today.js has made it), reads the search box's top, puts the line
// back shown, reads again, hides it (a line with nothing to say), reads again. All three tops must be the same.
look.probe = 'sentence-shift';
const out = {};
const box = () => document.querySelector('.sr-explore__head input[type="search"], .sr-search input, input[type="search"]');
const top = () => { const b = box(); return b ? Math.round(b.getBoundingClientRect().top * 10) / 10 : null; };
await until(() => document.querySelector('.sr-sentence'), 20000);
const line = document.querySelector('.sr-sentence');
if (!line || !box()) {
  out.fail = 'no ' + (line ? 'search box' : 'sentence line') + ' on the home';
  return finish(out);
}
const spot = { parent: line.parentNode, next: line.nextSibling };
const wasHidden = line.hidden;
line.remove();
await sleep(300);
out.before = top();
await shot('sentence-shift-0-before-the-line', 'the head before the line is made: its place is held');
spot.parent.insertBefore(line, spot.next);
line.hidden = false;
await sleep(300);
out.shown = top();
await shot('sentence-shift-1-line-shown', 'the line in its place: the search box has not moved');
line.hidden = true;
await sleep(300);
out.hidden = top();
line.hidden = wasHidden;
out.text = (line.textContent || '').trim().slice(0, 60);
out.moved = Math.max(Math.abs(out.shown - out.before), Math.abs(out.hidden - out.before));
if (out.moved > 0.5) out.fail = `the search box moved ${out.moved} px when the line came or went (before ${out.before}, shown ${out.shown}, hidden ${out.hidden})`;
return finish(out);
