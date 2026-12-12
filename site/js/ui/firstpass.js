// ui/firstpass.js -- a first visit's own sky, in one line (H3, revenue sprint, 12 Dec 2026).
//
// Contract: mountFirstPass(section, ctx, opts) -> Promise<{shown, reason}>   adds the block to the welcome's section
// Also exported, pure, for tests/test_firstpass.mjs:
//   pickPass(passes, observer, nowMs), remindHref(pass, observer, lang), STATION_ID, HOURS
//
// WHAT. The welcome (ui/welcome.js) says what the map is. Under its lines, this says what the visitor can see from where
// they are: "Next pass you can see from Lisbon: International Space Station at 18:42, for 4 minutes, from the north-west
// to the south-east", with the Tonight view's own caveat for a guessed place, and two buttons: Remind me (the one ember:
// the account site's reminders page with this pass, where the sign-in opens if needed) and Show me (the Tonight tab).
//
// THE PLACE. The one the map has (a link, a kept place), else the time zone's guess (sky/guessplace.js), which this does
// NOT set as the map's place: only the Tonight tab does that, as before. No IP lookup, no prompt for location.
//
// THE PASS. The ISS's next pass by the rule the home's first line uses too (sky/passpick.js pickPass: visible, a 40-degree
// peak when the place is a guess, a crewed station first), so the line and the card name the same pass and a newcomer
// sees one time. Worked out once on the main thread from the one record the map has drawn. No pass: no block, and the
// welcome is as it was.
//
// WHAT LEAVES THE PAGE. Nothing, until Remind me is pressed: then the account site gets the pass's time, its two compass
// points and the city's name from the map's own list (never coordinates, never a place the browser gave). The
// platform hears `first_pass_view` and `first_pass_click {action}` through the queue (ui/platform-bridge.js), which it
// sends only after consent.

import { COPY, CITIES, timeText } from '../copy/en.js';
import '../copy/en.later.js';
import { LANG } from '../copy/lang.js';
import { tonightWords } from '../sky/tonight.js';
import { pickPass as pick } from '../sky/passpick.js';
import { guessObserver } from '../sky/guessplace.js';
import { sr } from './platform-bridge.js';

export const STATION_ID = 'sat-25544';
export const HOURS = 48;
const ACCOUNT = 'https://account.spaceradar.ai';
const DIRS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
const dir8 = (az) => DIRS[Math.round((((az * 180) / Math.PI) % 360 + 360) % 360 / 45) % 8];

/** The pass to show: the Tonight view's next visible one (its guess rule included), or null. Pure. */
export function pickPass(passes, observer, nowMs) {
  return pick((passes || []).filter((p) => p && p.startMs > nowMs), observer, nowMs);
}

/** The reminders page with this pass: add = pass:<norad>:<startMs>:<from>-<to>, the sign-up trigger "firstpass" (the
 * account site's own parameter, not the map's channel tag), and the city's name when the
 * place has one from the map's own list (the line about Pro names it). No coordinates: the reminder needs only the pass. */
export function remindHref(pass, observer, lang = 'en') {
  const key = `pass:25544:${Math.round(pass.startMs)}:${dir8(pass.startAz)}-${dir8(pass.endAz)}`;
  const q = new URLSearchParams({ add: key, from: 'firstpass' });
  // only a name from the map's own list (an embedding page or the browser can name a place anything)
  const city = observer && typeof observer.name === 'string' && CITIES.some((c) => c.name === observer.name) ? observer.name : '';
  if (city) q.set('city', city);
  // the account site serves English at the root and the other languages under /<lang>/ (/reminders/, /de/reminders/):
  // /en/reminders/ is its 404 page, which every English visitor's Remind me opened until 12 Dec 2026
  const prefix = lang && lang !== 'en' && /^[a-z]{2}$/.test(lang) ? `/${lang}` : '';
  return `${ACCOUNT}${prefix}/reminders/?${q.toString()}`;
}

function stationRecord(ctx) {
  for (const id of ['stations', 'visual']) {
    for (const r of (ctx && typeof ctx.recordsFor === 'function' ? ctx.recordsFor(id) : []) || []) if (r && r.id === STATION_ID && r.satrec) return r;
  }
  return null;
}

export async function mountFirstPass(section, ctx, opts = {}) {
  const doc = opts.doc || document;
  const C = COPY.firstPass;
  const observer = ctx.observer || guessObserver(CITIES);
  const rec = stationRecord(ctx);
  if (!section || !observer || !rec) return { shown: false, reason: !observer ? 'no-place' : 'no-record' };
  const nowMs = ctx.clock && typeof ctx.clock.now === 'function' ? ctx.clock.now() : Date.now();
  const { runPasses } = await import('../sky/passworker.js');
  const msg = { id: 1, fromMs: nowMs, hours: HOURS, observer: { latRad: observer.latRad, lonRad: observer.lonRad, latDeg: observer.latDeg, lonDeg: observer.lonDeg, altKm: observer.altKm || 0 },
    records: [{ id: rec.id, name: rec.name, satrec: rec.satrec, meta: {} }] };
  const passes = (runPasses(msg).passes || []).map((p) => ({ ...p, record: rec }));
  const pass = pickPass(passes, observer, nowMs);
  if (!pass) return { shown: false, reason: 'no-pass' };
  const w = tonightWords({ observer, nowMs, ready: true, pass, later: null, dark: null, couldNotLook: false, scrubbed: false });
  if (!w.line) return { shown: false, reason: 'no-words' };

  const box = doc.createElement('div');
  box.className = 'sr-welcome__pass';
  const head = doc.createElement('p');
  head.className = 'sr-welcome__passhead';
  head.textContent = C.title;
  const where = doc.createElement('p');
  where.className = 'sr-welcome__passnote';
  where.textContent = w.place || '';
  const line = doc.createElement('p');
  line.className = 'sr-welcome__passline';
  // a pass on another day says which (the Tonight line gives the hour alone: "07:13" tomorrow morning read as today)
  const sameDay = new Date(pass.startMs).toDateString() === new Date(nowMs).toDateString();
  line.textContent = sameDay || !w.parts ? w.line : w.line.replace(w.parts.time, timeText.dayAndTime(pass.startMs));
  box.append(head, line, where);

  const row = doc.createElement('div');
  row.className = 'sr-welcome__passbtns';
  const remind = doc.createElement('a');
  remind.className = 'ui-btn ui-btn--primary ui-btn--sm';
  remind.href = remindHref(pass, observer, LANG);
  remind.textContent = C.remind;
  remind.title = C.remindTitle;
  const show = doc.createElement('button');
  show.type = 'button';
  show.className = 'ui-btn ui-btn--secondary ui-btn--sm';
  show.textContent = C.show;
  show.title = C.showTitle;
  // Not my city: the Tonight tab, whose place box opens by itself while the place is a guess (ui/tonight.js)
  const other = doc.createElement('button');
  other.type = 'button';
  other.className = 'ui-btn ui-btn--quiet ui-btn--sm';
  other.textContent = C.notMine;
  other.title = C.notMineTitle;
  row.append(remind, show, other);
  other.addEventListener('click', () => {
    sr('track', 'first_pass_click', { action: 'place' });
    if (typeof opts.onShow === 'function') opts.onShow();
  });
  box.appendChild(row);
  remind.addEventListener('click', () => sr('track', 'first_pass_click', { action: 'remind' }));
  show.addEventListener('click', () => {
    sr('track', 'first_pass_click', { action: 'show' });
    if (typeof opts.onShow === 'function') opts.onShow();
  });
  const anchor = section.querySelector('.sr-welcome__actions');
  section.insertBefore(box, anchor || null);
  if (section.isConnected) sr('track', 'first_pass_view', { guess: observer.source === 'guess' }); // not for a welcome already closed
  return { shown: true, reason: null, remind };
}
