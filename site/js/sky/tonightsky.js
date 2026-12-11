// sky/tonightsky.js -- tonight's dark hours, the planets and the Moon from a place, and a compass letter: the pure
// half of sky/tonightbest.js, with nothing of the map in it (perf review, 11 Dec 2026).
//
// WHY ITS OWN FILE. The crawlable pages that answer "what can I see tonight" (/today/, /planets-tonight/:
// pages/live.js, ui/daycard.js) need only these. sky/tonightbest.js also words satellite passes, which takes
// ui/labels.js and with it three.js, the scene and the real models' table: about 290 KB compressed that those
// pages fetched and never ran. sky/tonightbest.js re-exports everything here, so the map and the tests are unchanged.
//
// Pure: no DOM, no clock of its own, no fetch. Astronomy Engine works out the planets, the Moon and the twilight.

import * as Astronomy from '../../vendor/astronomy.js';
import { COPY } from '../copy/en.js';

export const DEG = 180 / Math.PI;
export const STEP_MS = 10 * 60e3;
/** A planet must climb this high in the dark to be offered; Mercury and Venus, which never get far from the Sun, half that. */
export const MIN_ALT_DEG = 10;
export const MIN_ALT_INNER_DEG = 5;
/** The planets anyone can see without a lens, in the order they are tried. */
export const NAKED_EYE_PLANETS = ['venus', 'jupiter', 'mars', 'saturn', 'mercury'];
const BODY = { sun: 'Sun', moon: 'Moon', mercury: 'Mercury', venus: 'Venus', mars: 'Mars', jupiter: 'Jupiter', saturn: 'Saturn' };
export function observerOf(o) {
  const latDeg = Number.isFinite(o && o.latDeg) ? o.latDeg : o && o.latRad * DEG;
  const lonDeg = Number.isFinite(o && o.lonDeg) ? o.lonDeg : o && o.lonRad * DEG;
  if (!Number.isFinite(latDeg) || !Number.isFinite(lonDeg)) return null;
  return new Astronomy.Observer(latDeg, lonDeg, 0);
}

function altAz(body, ms, obs) {
  const d = new Date(ms);
  const eq = Astronomy.Equator(body, d, obs, true, true);
  const h = Astronomy.Horizon(d, obs, eq.ra, eq.dec, 'normal');
  return { altDeg: h.altitude, azDeg: h.azimuth };
}

/**
 * Tonight, as two instants: from the end of civil twilight (the Sun 6 degrees down, the rule
 * sky/passes.js uses for "dark enough") to its start in the morning. Dark already: from now.
 * `{startMs, endMs, darkNow}`, or null where the Sun does not get that low in the next day.
 */
export function nightWindow(observer, nowMs) {
  const obs = observerOf(observer);
  if (!obs || !Number.isFinite(nowMs)) return null;
  try {
    const now = new Date(nowMs);
    const darkNow = altAz('Sun', nowMs, obs).altDeg < -6;
    let startMs = nowMs;
    if (!darkNow) {
      const dusk = Astronomy.SearchAltitude('Sun', obs, -1, now, 1, -6);
      if (!dusk) return null;
      startMs = dusk.date.getTime();
    }
    const dawn = Astronomy.SearchAltitude('Sun', obs, +1, new Date(startMs + 60e3), 1, -6);
    if (!dawn) return null;
    return { startMs, endMs: dawn.date.getTime(), darkNow };
  } catch {
    return null;
  }
}

/**
 * The moments of tonight a visitor jumps to (check 15): the end of civil twilight in the evening,
 * the middle of the night, and the start of civil twilight in the morning. In the small hours
 * "tonight" is the night already under way, so dusk is the one behind. `{duskMs, midnightMs,
 * dawnMs}` or null where the Sun does not get 6 degrees down.
 */
export function nightMoments(observer, nowMs) {
  const obs = observerOf(observer);
  const win = nightWindow(observer, nowMs);
  if (!obs || !win) return null;
  let duskMs = win.startMs;
  if (win.darkNow) {
    try {
      const dusk = Astronomy.SearchAltitude('Sun', obs, -1, new Date(win.endMs - 24 * 3600e3), 1, -6);
      if (dusk && dusk.date.getTime() <= nowMs) duskMs = dusk.date.getTime();
    } catch { /* the window's own start */ }
  }
  return { duskMs, midnightMs: (duskMs + win.endMs) / 2, dawnMs: win.endMs };
}

/**
 * A planet tonight: when it is highest while the sky is dark, how high and which way then, how
 * bright. Null when it never clears MIN_ALT_DEG in the window (it is not offered at all then).
 */
export function planetTonight(id, observer, win) {
  const obs = observerOf(observer);
  const body = BODY[id];
  if (!obs || !body || !win) return null;
  try {
    let best = null;
    for (let ms = win.startMs; ms <= win.endMs; ms += STEP_MS) {
      const aa = altAz(body, ms, obs);
      if (!best || aa.altDeg > best.altDeg) best = { ms, ...aa };
    }
    const min = id === 'mercury' || id === 'venus' ? MIN_ALT_INNER_DEG : MIN_ALT_DEG;
    if (!best || best.altDeg < min) return null;
    const mag = Astronomy.Illumination(body, new Date(best.ms)).mag;
    return { kind: 'planet', id, bestMs: best.ms, altDeg: best.altDeg, azDeg: best.azDeg, mag };
  } catch {
    return null;
  }
}

/**
 * The Moon tonight: how much of it is lit, whether that is growing, when it rises and sets inside
 * a day of the window's start, and whether it is up at any time while the sky is dark.
 */
export function moonTonight(observer, win) {
  const obs = observerOf(observer);
  if (!obs || !win) return null;
  try {
    const at = new Date(win.startMs);
    const il = Astronomy.Illumination('Moon', at);
    const phase = Astronomy.MoonPhase(at); // 0 new, 90 first quarter, 180 full, 270 last quarter
    let best = null;
    for (let ms = win.startMs; ms <= win.endMs; ms += STEP_MS) {
      const aa = altAz('Moon', ms, obs);
      if (!best || aa.altDeg > best.altDeg) best = { ms, ...aa };
    }
    const upAtStart = altAz('Moon', win.startMs, obs).altDeg > 0;
    const rise = Astronomy.SearchRiseSet('Moon', obs, +1, at, 1);
    const set = Astronomy.SearchRiseSet('Moon', obs, -1, at, 1);
    const riseMs = rise ? rise.date.getTime() : null;
    const setMs = set ? set.date.getTime() : null;
    return {
      kind: 'moon', id: 'moon',
      percent: Math.round(il.phase_fraction * 100),
      waxing: phase < 180,
      phase: phaseName(phase),
      upAtStart,
      // Up at some point in the dark: at the start, or it rises before the window ends.
      upTonight: best.altDeg > 0,
      riseMs: riseMs !== null && riseMs < win.endMs ? riseMs : null,
      setMs: setMs !== null && setMs < win.endMs && (upAtStart || (riseMs !== null && setMs > riseMs)) ? setMs : null,
      bestMs: best.ms, altDeg: best.altDeg, azDeg: best.azDeg, mag: il.mag,
    };
  } catch {
    return null;
  }
}

/** The eight names, from the Moon's ecliptic angle from the Sun: 'new', 'waxingCrescent', ... */
export function phaseName(phaseDeg) {
  const p = ((phaseDeg % 360) + 360) % 360;
  if (p < 12 || p >= 348) return 'new';
  if (p < 78) return 'waxingCrescent';
  if (p < 102) return 'firstQuarter';
  if (p < 168) return 'waxingGibbous';
  if (p < 192) return 'full';
  if (p < 258) return 'waningGibbous';
  if (p < 282) return 'lastQuarter';
  return 'waningCrescent';
}

/** Sixteen-point compass letters for a row ("SSW"), from copy/en.js. */
export function compassShort(azDeg) {
  const list = COPY.sky.compassShort;
  if (!Number.isFinite(azDeg) || !Array.isArray(list)) return '';
  return list[Math.round((((azDeg % 360) + 360) % 360) / 22.5) % 16];
}
