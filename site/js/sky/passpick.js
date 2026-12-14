// sky/passpick.js -- the one rule for "the pass to offer" (lead, 12 Dec 2026): the home's first line (ui/sentence.js) and
// the first-visit card (ui/firstpass.js) and the Tonight view (sky/tonight.js nextVisible) all pick with it, so a newcomer
// never sees two times for the same place. No imports: it sits in the boot graph beside the home's sentence.
//
// THE RULE (pickPass, the home's line and the first-visit card). Visible (sunlit, your sky dark enough), high enough for
// how sure we are of the place (40 degrees for a place guessed from the time zone, 10 for one set: `offerable`), still to
// end; a crewed station first (the home's line always led with the station: ui/today.js's rule), else the earliest, rocket
// bodies and debris only when nothing else is. Null when none qualifies: the caller says nothing rather than a time that
// is not worth looking up for. The Tonight view keeps its own pick (a station only within three hours of the earliest)
// over the same `offerable` passes.

export const GUESS_MIN_PEAK_DEG = 40;
export const SET_MIN_PEAK_DEG = 10;
export const CREWED_WAIT_MS = 3 * 3600e3;
const DEG = 180 / Math.PI;
const LAST_RESORT = new Set(['rocket', 'debris']);
const klassOf = (p) => (p && p.record && p.record.klass) || 'satellite';
const startOf = (p) => (Number.isFinite(p.startMs) ? p.startMs : p.tMs);

export function minPeakDeg(observer) {
  return observer && observer.source === 'guess' ? GUESS_MIN_PEAK_DEG : SET_MIN_PEAK_DEG;
}

/** The passes that may be offered: visible, high enough for how sure we are of the place. A pass may carry its peak as
 * `peakEl` (radians, sky/passes.js) or `peakElDeg`. Pure. */
export function offerable(passes, observer) {
  const min = minPeakDeg(observer);
  return (Array.isArray(passes) ? passes : []).filter((p) => {
    if (!p || p.visible === false) return false;
    // The height you can see: the visible peak when the top of the arc is in Earth's shadow or a sky not yet dark (sky/passes.js shownPeak).
    const seen = p.visible === true && (p.sunlitAtPeak === false || p.observerDarkAtPeak === false) && Number.isFinite(p.visiblePeakElDeg);
    const deg = seen ? p.visiblePeakElDeg : Number.isFinite(p.peakElDeg) ? p.peakElDeg : Number(p.peakEl) * DEG;
    return Number.isFinite(deg) && deg >= min;
  });
}

/** The pass to offer, or null. `passes` may be sky/passes.js passes ({startMs, endMs, peakEl, visible, record}) or the
 * Coming-up list's items ({tMs, peakEl, record}, already visible). Pure. */
export function pickPass(passes, observer, nowMs) {
  const open = offerable(passes, observer)
    .filter((p) => (Number.isFinite(p.endMs) ? p.endMs : startOf(p) + 60e3) > nowMs)
    .sort((a, b) => startOf(a) - startOf(b));
  const worth = open.filter((p) => !LAST_RESORT.has(klassOf(p)));
  const pool = worth.length ? worth : open;
  const first = pool[0];
  if (!first) return null;
  return pool.find((p) => klassOf(p) === 'station') || first;
}
