// ui/cardshadow.js -- a moon inside its planet's shadow says so on its card (public #1701's follow-up). Fetched by
// ui/cards.js only for a moon of another planet, with its words (copy/en.shadow.js): none of it is in the first visit.
//
// Since #1701 the map draws a planet's shadow on its moons (scene/worlds.js shadowCasters, scene/eclipse.js's formula), and
// Io in Jupiter's shadow is a dark disc. Without a word on its card that reads as a fault. From the same true positions
// (worlds.js positionOf) and the same formula: the moon is in the shadow while its centre sees at least half the Sun's
// disc covered by its planet (IN_SHADOW), and the card says until when, found by stepping the clock forward.
import { COPY, t, inWords, timeText } from '../copy/en.js';
import '../copy/en.shadow.js';
import { WORLDS, positionOf } from '../scene/worlds.js';
import { obscuration } from '../scene/eclipse.js';

/** Half the Sun covered, seen from the moon's centre: in the shadow from here on (the middle of the penumbra). */
export const IN_SHADOW = 0.5;
/** How far ahead the end is looked for: Callisto's longest eclipse is under five hours. */
const LOOK_AHEAD_MS = 8 * 3600e3;
const STEP_MS = 2 * 60e3;

const ROW = new Map(WORLDS.map((w) => [w.id, w]));
const SUN = { x: 0, y: 0, z: 0 };

/** The share of the Sun its planet hides from the moon's centre at tMs (0..1), or null when it has none to ask. */
export function coverAt(id, tMs) {
  const w = ROW.get(id);
  const parent = w && ROW.get(w.parent);
  // A moon of another planet: the Moon's eclipses are scene/earth.js's and the lunar trip's, in another frame.
  if (!w || !parent || parent.id === 'sun' || parent.id === 'earth') return null;
  const p = positionOf(id, tMs);
  const o = positionOf(parent.id, tMs);
  if (!p || !o) return null;
  return obscuration(p, SUN, o, { moonRadiusKm: parent.radiusKm });
}

/** {parent, untilMs} while the moon is in its planet's shadow at tMs (untilMs null past LOOK_AHEAD_MS), else null. */
export function shadowAt(id, tMs) {
  const c = coverAt(id, tMs);
  if (c === null || c < IN_SHADOW) return null;
  let a = tMs;
  let b = null;
  for (let s = tMs + STEP_MS; s <= tMs + LOOK_AHEAD_MS; s += STEP_MS) {
    const c2 = coverAt(id, s);
    if (c2 === null) break; // past the ephemeris' span: no end is claimed
    if (c2 < IN_SHADOW) { b = s; break; }
    a = s;
  }
  if (b !== null) {
    while (b - a > 5e3) { const m = (a + b) / 2; if (coverAt(id, m) < IN_SHADOW) b = m; else a = m; }
  }
  return { parent: ROW.get(id).parent, untilMs: b };
}

/**
 * Keep ui/cards.js's hidden block for the moon `record` true to the clock: shown with its line while the moon is in the
 * shadow, hidden otherwise. The clock runs (and fast, and backwards), so it is looked at every TICK_MS while the block is
 * on the page: the end is worked out once per stay in the shadow, and between it only "in an hour" is written again.
 * `el` is the card's element maker. Returns {paint, stop} (paint(tMs) for the test).
 */
export const TICK_MS = 1000;
export function fillShadow(box, record, ctx, el, why = null) {
  const S = COPY.inShadow;
  if (!S || !record) return null;
  const id = String(record.id);
  const line = el('p', 'sr-card__note', '');
  box.appendChild(line);
  let s = null;      // this stay in the shadow: {parent, untilMs, fromMs}
  let timer = 0;
  const clockNow = () => { try { return ctx.clock.now(); } catch { return Date.now(); } };
  const paint = (tNow) => {
    // A new stay, or none: when there is none yet, the clock passed its end, or the clock went back before it was found.
    if (!s || (s.untilMs !== null && tNow >= s.untilMs) || tNow < s.fromMs) {
      const found = shadowAt(id, tNow);
      s = found ? { ...found, fromMs: tNow } : null;
    }
    if (!s) { box.hidden = true; if (why) why.hidden = true; return null; }
    const bodies = (COPY.sky && COPY.sky.bodies) || {};
    const planet = bodies[s.parent] || (ROW.get(s.parent) || {}).display || s.parent;
    const name = record.name || id;
    line.textContent = s.untilMs
      ? t(S.line, { planet, name, time: timeText.hhmm(s.untilMs), when: inWords(s.untilMs - tNow) })
      : t(S.lineLong, { planet, name });
    box.hidden = false;
    // ... and in a few words under the card's numbers (ui/cards.js `why`), where a phone shows it without a scroll.
    if (why && S.short) {
      why.textContent = s.untilMs ? t(S.short, { planet, time: timeText.hhmm(s.untilMs) }) : t(S.shortLong, { planet });
      why.hidden = false;
    }
    return s;
  };
  const stop = () => { if (timer) clearInterval(timer); timer = 0; };
  paint(clockNow());
  if (typeof setInterval === 'function') {
    timer = setInterval(() => { if (!box.isConnected) { stop(); return; } paint(clockNow()); }, TICK_MS);
  }
  return { paint, stop };
}
