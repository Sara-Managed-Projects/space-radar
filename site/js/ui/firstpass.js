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
// THE PASS. The one the home's first line names (sky/passpick.js pickPass, the one rule: visible, sunlit, a dark enough
// sky, a 40-degree peak when the place is a guess, a crewed station first within three hours), from the same records
// (the stations and bright satellites the map has drawn) over the same day, so a newcomer sees one time. No pass: no
// block, and the welcome is as it was. Remind me only for the ISS, the one pass the account's reminders know.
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
export const HOURS = 24; // the home's sentence looks one day ahead: the same window, so the same pass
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
  return `${ACCOUNT}/${lang}/reminders/?${q.toString()}`;
}

/** The records the home's sentence and Tonight look at: the stations and the bright satellites the map has drawn. */
function passRecords(ctx) {
  const out = [];
  for (const id of ['stations', 'visual']) for (const r of (ctx && typeof ctx.recordsFor === 'function' ? ctx.recordsFor(id) : []) || []) if (r && r.satrec) out.push(r);
  return out;
}

export async function mountFirstPass(section, ctx, opts = {}) {
  const doc = opts.doc || document;
  const C = COPY.firstPass;
  const observer = ctx.observer || guessObserver(CITIES);
  const recs = passRecords(ctx);
  if (!section || !observer || !recs.length) return { shown: false, reason: !observer ? 'no-place' : 'no-record' };
  const nowMs = ctx.clock && typeof ctx.clock.now === 'function' ? ctx.clock.now() : Date.now();
  const { runPasses } = await import('../sky/passworker.js');
  const msg = { id: 1, fromMs: nowMs, hours: HOURS, observer: { latRad: observer.latRad, lonRad: observer.lonRad, latDeg: observer.latDeg, lonDeg: observer.lonDeg, altKm: observer.altKm || 0 },
    records: recs.map((r) => ({ id: r.id, name: r.name, satrec: r.satrec, meta: {} })) };
  const byId = new Map(recs.map((r) => [r.id, r]));
  const passes = (runPasses(msg).passes || []).map((p) => ({ ...p, record: byId.get(p.recordId) || { id: p.recordId, name: p.recordId } }));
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
  const iss = !!(pass.record && pass.record.id === STATION_ID);
  if (iss) row.append(remind, show, other); else row.append(show, other);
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
  return { shown: true, reason: null, remind: iss ? remind : null };
}
