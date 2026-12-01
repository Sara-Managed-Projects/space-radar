// pages/comets-core.js -- the arithmetic of /comets/ (scripts/seo_comets.py). Pure: no document, no clock of its own, no words.
// Positions are the map's own (data/parsers.js parseComets, propagate/kepler.js); the brightness law is JPL Horizons' T-mag (Horizons manual, quantity 9,
// read 2026-12-01): M1 + 5 log10(distance from Earth, au) + K1 log10(distance from the Sun, au). It is an estimate: a comet can be whole magnitudes off.
import * as Astronomy from '../../vendor/astronomy.js';
import { parseComets } from '../data/parsers.js';
import { kepler } from '../propagate/kepler.js';
export const AU = 149597870.7, DAY = 86400000, MAX_EPOCH_DAYS = 400, LIST = 20;
const EPS = 23.4392911 * Math.PI / 180;
export const eclToEq = ([x, y, z]) => [x, y * Math.cos(EPS) - z * Math.sin(EPS), y * Math.sin(EPS) + z * Math.cos(EPS)];
const eqToEcl = ([x, y, z]) => [x, y * Math.cos(EPS) + z * Math.sin(EPS), -y * Math.sin(EPS) + z * Math.cos(EPS)];
/** A planet about the Sun, au, ecliptic J2000. */
export const planet = (body, ms) => { const v = Astronomy.HelioVector(body, new Date(ms)); return eqToEcl([v.x, v.y, v.z]); };
export const tmag = (M1, K1, delta, r) => M1 + 5 * Math.log10(delta) + K1 * Math.log10(r);
/** What it would take to see it, by the estimate alone: 'eye', 'binoculars', 'telescope' or 'big'. */
export const reach = (m) => (m <= 5 ? 'eye' : m <= 9 ? 'binoculars' : m <= 13 ? 'telescope' : 'big');
const len = (v) => Math.hypot(v[0], v[1], v[2]);
/** Names that begin D/ are comets JPL lists as gone; a fragment of a sungrazer has its numbers from a few days beside the Sun. */
export const usable = (c, ms) => Number.isFinite(c.meta.absoluteMagnitude) && Number.isFinite(c.meta.slopeParameter) && !/^\s*D\//.test(c.name) && c.meta.qAu > 0.02 && Math.abs(ms - c.epoch) <= MAX_EPOCH_DAYS * DAY;
export function rank(body, ms, n = LIST) {
  const earth = planet('Earth', ms), all = parseComets(body), out = []; let considered = 0;
  for (const c of all) { if (!usable(c, ms)) continue; considered++; const at = (t) => { const p = kepler(c, t); return p && [p.x / AU, p.y / AU, p.z / AU]; }; const p = at(ms); if (!p) continue; const r = len(p), d = [p[0] - earth[0], p[1] - earth[1], p[2] - earth[2]], delta = len(d); if (!(r > 0 && delta > 0)) continue; const mag = tmag(c.meta.absoluteMagnitude, c.meta.slopeParameter, delta, r); const later = at(ms + DAY); const toSun = [-earth[0], -earth[1], -earth[2]]; const elong = Math.acos(Math.max(-1, Math.min(1, (d[0] * toSun[0] + d[1] * toSun[1] + d[2] * toSun[2]) / (delta * len(toSun))))) * 180 / Math.PI; const q = eclToEq(d), ra = ((Math.atan2(q[1], q[0]) * 12 / Math.PI) + 24) % 24, dec = Math.asin(q[2] / delta) * 180 / Math.PI;
    out.push({ c, id: c.id, name: c.name, mag, r, delta, p, elong, ra, dec, constellation: Astronomy.Constellation(ra, dec).name, perihelionMs: c.meta.perihelionMs, epochMs: c.epoch, inward: !!later && len(later) < r, nearSun: elong < 20, reach: reach(mag) }); }
  out.sort((a, b) => a.mag - b.mag || a.name.localeCompare(b.name)); return { total: all.length, considered, earth, rows: out.slice(0, n) };
}
/** The comet's path near now, au: every point of `steps` from -days to +days. */
export const path = (c, ms, days = 500, steps = 120) => Array.from({ length: steps + 1 }, (_, i) => { const p = kepler(c, ms + (i / steps * 2 - 1) * days * DAY); return p && [p.x / AU, p.y / AU, p.z / AU]; }).filter(Boolean);
