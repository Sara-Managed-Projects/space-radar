// scene/weather/index.js -- weather on every world, behind one door (spec 0066).
//
// Contract: createWeather({ worlds, camera, onChange, ... }) -> what main.js keeps as ctx.weather:
//   start(), tick(tMs, opts), latch(), line(worldId, clockMs), credit(), perMinute(), state()
//
// main.js imports THIS file, dynamically, and nothing else of scene/weather/: the first visit does
// not pay for weather, tier 0 and a connection that saves data never do (main.js weatherStandIn
// answers the card for them). Two halves, which share nothing but the door:
//   worldweather.js  the other worlds' air in motion, in the world shader (modelled, illustrative)
//   lightning.js     the Earth's lightning from NOAA's map (measured)

import { createWorldWeather } from './worldweather.js';
import { createLightning } from './lightning.js';
import { COPY, t, fmt } from '../../copy/en.js';
import '../../copy/en.later.js';

/** Mars's season in words: Ls 0-90 is northern spring, and so on round the year. */
export function seasonName(ls) {
  return COPY.weather.seasons[Math.floor((((ls % 360) + 360) % 360) / 90)];
}

export function createWeather({ worlds, camera = null, reducedMotion = false, onChange = () => {}, fetchImpl, decodeImage, now } = {}) {
  const air = createWorldWeather({ worlds, reducedMotion });
  const lightning = createLightning({
    earth: () => (worlds && worlds.meshFor ? worlds.meshFor('earth') : null),
    camera, reducedMotion, onChange,
    ...(fetchImpl ? { fetchImpl } : {}), ...(decodeImage ? { decodeImage } : {}), ...(now ? { now } : {}),
  });
  return {
    failed: false,
    start: (o) => lightning.start(o),
    /** Every frame, after worlds.update() and the Earth's. */
    tick(tMs, opts = {}) {
      if (opts.latched) air.latch();
      air.update(tMs);
      lightning.tick(tMs, opts);
    },
    /** The frame latch: the worlds back in their own shader; the lightning stops in tick(). */
    latch: () => air.latch(),
    /** The quality setting's Low, on and off again (main.js): the latch's removal, and its return. */
    setStripped: (on) => (on ? air.latch() : air.unlatch()),
    /** Measured or Film (scene/exposure.js): every row's own `measured:` rule, asked in worldweather.js. */
    setLook(look) { if (air.setLook(look)) onChange(); },
    /** The look probes' before (?look=1 only; internal spec 0076 W2-b): the giants as main drew them. */
    setBeforeGiants: (on) => air.setBeforeGiants(on),
    rings: () => air.rings(),
    /**
     * A world's one line for its card, or null when nothing is drawn for it. The Earth's is the
     * lightning's; the rest are the registry's worlds, while they wear the weather. Under the
     * Measured look only what is still drawn is said (COPY.lookSaid has the sentences that differ),
     * and a world the look changes says which look is on, last.
     */
    line(worldId, clockMs) {
      if (worldId === 'earth') return lightning.line(clockMs);
      const text = COPY.weather.worlds[worldId];
      if (!text || !air.worn().includes(worldId)) return null;
      const measured = air.look() === 'measured';
      const M = COPY.lookSaid;
      const said = air.lookMatters(worldId) ? (measured ? M.measured : M.film) : null;
      const on = air.drawnOf(worldId);
      // A world whose whole weather is illustrative (Mars's season, Titan's clouds) has nothing left to say.
      if (measured && !on.flow && !on.mars && !on.patches) return said;
      const pick = (film, key) => (measured && M[key] && M[key][worldId] !== undefined ? M[key][worldId] : film);
      const w = air.state().worlds.find((x) => x.id === worldId);
      const line = t(pick(text, 'worlds'), { season: w && w.season ? seasonName(w.season.ls) : '', tau: w && w.season ? fmt.num(w.season.tau, 1) : '' });
      // Lightning is said only where it is drawn: not where less motion was asked for.
      const flash = COPY.weather.flashes[worldId];
      const also = pick(COPY.weather.also[worldId], 'also');
      // Jupiter's storms (2026-10-12): what turns is said only where it turns; the poles wherever they are drawn.
      const storms = air.storms(worldId);
      const turning = storms === 'moving' ? pick(COPY.weatherStorms.turning[worldId], 'turning') : null;
      const poles = storms && on.cyclones ? pick(COPY.weatherStorms.poles[worldId], 'poles') : null;
      // The generated close-range cloud texture (2026-10-12): said wherever it can be drawn, which
      // is never under the Measured look.
      const detail = air.detail(worldId) && !measured ? COPY.weatherDetail : null;
      // Saturn's polar vortex (2026-10-12): said wherever it is drawn (not under the Measured look); that it turns only where it does.
      const vortex = air.vortex(worldId);
      const vortexLine = vortex ? COPY.weatherVortex[vortex === 'moving' ? 'turning' : 'still'][worldId] : null;
      // Jupiter's Great Red Spot where it is (internal spec 0076 W2-b): when, from whom, how far either side.
      const spot = air.spotLine ? air.spotLine(worldId, clockMs) : null;
      return [line, also, spot, turning, poles, vortexLine, detail, flash && air.flashing(worldId) ? flash : null, said].filter(Boolean).join(' ');
    },
    credit: () => lightning.credit(),
    perMinute: () => lightning.perMinute(),
    lookNow: () => lightning.lookNow(),
    state: () => ({ air: air.state(), lightning: lightning.state() }),
  };
}
