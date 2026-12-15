// ui/cardnight.js -- night at a landing site on the Moon, on its card (public #1694). Fetched by ui/cards.js nightBlock only
// for a site on the Moon, with its words (copy/en.night.js) and sky/worldframe.js: none of it is in the first visit.
//
// A visitor flown to a landing site where it is lunar night saw a near-black scene and nothing saying why. When the Sun is
// below the site's horizon at the clock's moment, the card says so: how far below, when it rises again (sky/worldframe.js
// nextRiseSet, the app's own ephemeris and the IAU's rotation of the Moon), and what lights the scene meanwhile: earthshine,
// drawn so many times brighter than a camera would catch it, where the Earth is above the horizon; nothing, on the far side.
// "Go to sunrise" moves the clock there.
import { COPY, t, fmt, inWords } from '../copy/en.js';
import '../copy/en.night.js';

/** Is it night at a place on the Moon, and what then. Pure given worldframe.js: {sunDeg, riseMs, earthUp} or null by day. */
export function nightAt(W, place, tMs) {
  const sun = W.worldBodyView('sun', tMs, place);
  if (!sun) return null;
  // The Sun's upper edge below the true horizon: night (the same edge nextRiseSet rises it by).
  if (sun.altDeg + sun.diameterDeg / 2 >= 0) return null;
  const earth = W.worldBodyView('earth', tMs, place);
  const rise = W.nextRiseSet('sun', place, tMs).rise;
  return { sunDeg: sun.altDeg, riseMs: Number.isFinite(rise) ? rise : null, earthUp: !!(earth && earth.altDeg > 0) };
}

/** Fill ui/cards.js's hidden night block for `place` at `tNow`, and show it; `el` is the card's element maker. */
/** `why`: the card's short line under its numbers (ui/cards.js), filled with the night in a few words; may be null. */
export async function fillNight(box, place, ctx, tNow, el, why = null) {
  const N = COPY.night;
  if (!N) return null;
  const W = await import('../sky/worldframe.js');
  const s = nightAt(W, place, tNow);
  if (!s) return null;
  const lines = [t(N.line, { deg: fmt.int(Math.round(-s.sunDeg)), when: s.riseMs ? inWords(s.riseMs - tNow) : N.unknown })];
  let gain = 0;
  try { const e = ctx && ctx.worlds && ctx.worlds.earthshine ? ctx.worlds.earthshine() : null; gain = e && e.gain > 0 ? e.gain : 0; } catch { gain = 0; }
  const n = Math.round(gain / 10) * 10;   // never "0 times": no gain known, the plain line
  lines.push(s.earthUp ? (n > 0 ? t(N.earthshine, { n: fmt.int(n) }) : N.earthshinePlain) : N.farSide);
  box.appendChild(el('p', 'sr-card__note', lines.join(' ')));
  if (s.riseMs) {
    const go = el('button', 'ui-btn ui-btn--sm', N.go);
    go.type = 'button';
    go.title = N.goTitle;
    go.setAttribute('data-action', 'go-sunrise');
    go.addEventListener('click', () => { try { ctx.clock.goTo(s.riseMs + 30 * 60e3); } catch { /* no clock: nothing to move */ } });
    box.appendChild(go);
  }
  box.hidden = false;
  if (why && N.short) {
    why.textContent = s.riseMs ? t(N.short, { when: inWords(s.riseMs - tNow) }) : N.shortUnknown;
    why.hidden = false;
  }
  return s;
}
