// ui/toastclear.js -- a toast never lies over a control.
//
// The toast's place is chosen against the sheet, the time bar and the subject (css/ui.css .sr-toast), so it keeps it; a small
// floating button it would meet steps aside, hidden and inert, until the toast goes (CI ui gate, 11 Dec 2026: on the Planets tab
// at 390 px a two-line toast grew up over the foot of the Heliosphere chip and left it 81 x 40, under 44). Loaded by ui/share.js
// toast() on the first toast with a line, so that share.js, which comes with every card, stays under its budget.

/** The floating buttons a toast may meet (the Heliosphere chip, the tour's invite, the ambient Take): small, on their own. */
export const TOAST_CHIPS = 'button.sr-float, a.sr-float';
const UNDER = 'data-sr-under-toast';
const watched = new WeakSet();
let timers = [];

/** Do two boxes meet, with `gap` px around the first? */
export const boxesMeet = (a, b, gap = 0) => b.left < a.right + gap && b.right > a.left - gap && b.top < a.bottom + gap && b.bottom > a.top - gap;

/** Put back what stepped aside, then hide the buttons `node` (the toast) lies over now. The ones hidden, for a test. */
export function clearChips(node, doc = node && node.ownerDocument) {
  if (!doc) return [];
  for (const c of doc.querySelectorAll(`[${UNDER}]`)) { if (c.getAttribute(UNDER) === 'inert') c.inert = false; c.removeAttribute(UNDER); }
  if (!node || node.hidden || !node.isConnected) return [];
  const r = node.getBoundingClientRect();
  if (r.width < 1 || r.height < 1) return [];
  const moved = [];
  for (const c of doc.querySelectorAll(TOAST_CHIPS)) {
    if (c === node || node.contains(c) || c.contains(node)) continue;
    const b = c.getBoundingClientRect();
    if (b.width < 1 || b.height < 1 || b.height > 64 || !boxesMeet(r, b, 4)) continue;
    // a button already inert for its own reasons is left inert when the toast goes
    c.setAttribute(UNDER, c.inert ? '' : 'inert');
    c.inert = true;
    moved.push(c);
  }
  return moved;
}

/** A toast was put up: look now, and again as the view it came with settles (a tab's chip arrives a moment after its toast). */
export function clear(node) {
  if (!node) return;
  node.dataset.at = String(Math.round(performance.now())); // when: the ui probe measures a toast once it has settled
  const look = () => clearChips(node);
  if (!watched.has(node)) {
    watched.add(node);
    // hidden by its timer or by its caller, or given its action (ui/camundo.js): looked at again
    const W = node.ownerDocument && node.ownerDocument.defaultView;
    if (W && typeof W.MutationObserver === 'function') new W.MutationObserver(look).observe(node, { attributes: true, attributeFilter: ['hidden'], childList: true });
  }
  for (const t of timers) clearTimeout(t);
  look();
  timers = [120, 400, 1000].map((d) => setTimeout(look, d));
}
