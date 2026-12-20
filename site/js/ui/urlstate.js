// ui/urlstate.js -- the one place the URL hash is read and written.
//
// MEASURED 2026-09-08: there were two writers in two dialects. main.js wrote `#wonder` and read a
// bare word; ui/controls.js wrote `#m=wonder` and read a key=value pair. A shared `#m=now` link
// therefore booted main.js into Wonder while the panel said Now, and a moment change from the
// panel could bounce the app back through the hashchange listener. Spec 0017 (share a view) wants
// the hash to carry more keys later; that only works if exactly one module owns the format.
//
// Format: `#k=v&k2=v2`. Other keys are left alone when one is written. On READ the old bare form
// (`#now`) is still accepted, so links people already shared keep working; on WRITE only the
// keyed form is produced.
//
// EVERY KEY, since 2026-09-23 (spec 0032, deep links). `m` the moment; `v` the format version;
// `trip` and `stop` a trip at a stop (a 1-based number, or a stop id); `at` a record id; `event` a
// mission's event, `<mission>.<event>` (registry/missions.yaml, ui/missions.js; 2026-10-06); `t` an
// ISO UTC instant, or `now`; `rate` the clock's rate; `stage` the world or rung the map is centred
// on; `exp` the exposure the sky is drawn at when it is not the default (`eye` or `deep`, public
// #460: a shared postcard and the link beside it show the same sky); `drawn` the look the worlds are
// drawn in when it is not the default (`measured`, spec 0073 requirement 8: read and written exactly as
// `exp` is. Not `look`: `?look=1` is a tool's query key, scene/quality.js lookHeld). A key outside KEYS is dropped on read and never written, so a link made by a newer map with
// one more key still opens everything this one understands. A `v` other than VERSION marks the
// whole state unknown: this reader cannot tell what the keys it does recognise mean in that form.
//
// Values are encoded on write and decoded on read. A record id never needs it; an ISO instant
// does (`:` is fine in a fragment, `+` is not). Keys are written in KEYS order whatever order they
// were patched in, so the address bar reads the same way every time: `#m=wonder&trip=…&stop=5`.
//
// Everything goes through history.replaceState, never pushState: a deep link into a trip is one
// history entry and Back leaves the site, as it did before. Spec 0025 named the consequence -- Back
// is not Previous Stop -- and the README states it.

export const HASH_KEY = 'm';
// `present` (2026-10-06, public #441): a trip opened for a room, `1`, or `auto` to advance by itself.
// `cam` (2026-10-07, internal #397): where the camera stands round what it looks at, so a shared
// view reopens as it was framed: `<azimuth>,<polar>,<distance in km>`, angles in degrees.
// `ambient` and the five after it (spec 0036, ui/autopilot.js): a screen that plays on its own.
// `ambient` is `1`, a reel's id (registry/autopilot.yaml) or trip ids with commas; `autopilot` is
// the same key under the name people guess, and read() hands it back as `ambient`.
// `p` (2026-10-08, internal #137): a shared spot on the ground, `<lat>,<lon>` to 0.1 degree. Only
// sky/placelink.js makes or reads its value, and only "Share this place" puts it in a link.
// `go` (2026-10-08, internal #466): the short link a reel ends on, `#go=kepler-186-f` or
// `#go=kepler-186`. It is `at` under the name a person can type and say: read() hands it back as
// `at` (a planet's or a star system's id without its `exo-` or `star-` prefix, which main.js
// resolveAt tries), and write() never produces it, so once the flight has begun the address bar
// carries the ordinary `at=` and a link copied from there is the ordinary link.
// `drift` (spec 0071, ui/drift.js): the camera wanders on its own. `1`, or words with commas:
// what to travel through, `any`, `notags`, a pace (ui/driftplan.js readOptions).
// `build` (0076 W4-c, internal #906): the release a shared link was made by, `1.3.0`. ui/share.js shareUrl writes it
// beside `v=1`; read() hands it back and nothing acts on it (a newer map opens an older link and says nothing
// of it yet); write() never produces it, as for `go`, so an address bar never carries a stale build.
// `moment` (0079 C1, site/js/moments/): a mission replayed, `#moment=demo-saturn&t=162`; beside it `t` is the moment's
// mission second, not the map's clock (bootLink and laterLink below leave the map's clock alone for it).
export const KEYS = ['m', 'v', 'build', 'drift', 'ambient', 'autopilot', 'shuffle', 'sound', 'voice', 'captions', 'pace', 'trip', 'stop', 'present', 'at', 'go', 'event', 't', 'rate', 'stage', 'exp', 'drawn', 'p', 'imagine', 'moment', 'cam']; // 0079 C1: moment
// b200-f1-find: begin -- forge #150/#152/#153: a Find question (`find=exo_ly50_hz_rocky`, ui/findcore.js parseFind), a
// catalogue owner (`owner=IND`, data/owners.js), an operator (`operator=spacex`), a debris cloud (`debris=fy1c`) and a
// constellation (`constellation=kuiper`, data/clouds.js). ui/find.js writes them; main.js opens Find when a link has one.
KEYS.splice(KEYS.indexOf('cam'), 0, 'find', 'owner', 'operator', 'debris', 'constellation'); // before `cam`, which stays last
// b200-f1-find: end
// b200-f2-worlds: begin (forge #144, #145) -- `cut` a world opened to its layers (`#cut=mars`, ui/cutaway.js);
// `size` and `dist` the Planets tab's sliders (`#size=2000&dist=log`, scene/orrery.js parseSize, parseDist).
// Written before `cam`, which stays the last key (tests/test_urlstate.mjs: a pose ends the link).
KEYS.splice(KEYS.indexOf('cam'), 0, 'cut', 'size', 'dist');
// b200-f2-worlds: end
// b200-f5-make: begin (forge #155, #157) -- `path` a flight made in the editor, the whole path in the link (ui/flightpath.js
// encodePath: `#path=z...`, deflated); `proj` the picture's projection, `dome` (a 180-degree fisheye, `dome,30` tilted 30
// degrees) or `360` (equirectangular), scene/projection.js parseProj. Before `cam`, which stays last.
KEYS.splice(KEYS.indexOf('cam'), 0, 'path', 'proj');
// b200-f5-make: end
// b200-f6-learn: begin -- forge #160: `play` a daily challenge (`#play=find-earth`, `which-world`, `guess-distance`; `1` the list), ui/play.js
KEYS.splice(KEYS.indexOf('cam'), 0, 'play');
// b200-f6-learn: end
// b200-f7-ground: begin (forge #146, #147) -- `ground` a landing site to stand on (`#ground=apollo-15`, a
// registry/ground.yaml row) and `sky` a place on another world to look up from (`#sky=mars:jezero`, `#sky=titan`,
// `#sky=europa:10,200`; sky/worldframe.js parseSkyLink). scene/groundstage.js writes them; before `cam`, which stays last.
// `figure` a constellation seen from the side (`#figure=orion`, `#figure=big-dipper`, or an IAU code, `#figure=Cyg`;
// registry/sideviews.yaml, ui/figureside.js), in the same call because every byte of this file is a first visit's.
KEYS.splice(KEYS.indexOf('cam'), 0, 'ground', 'sky', 'figure', 'born'); // `born` the star of your year's day (ui/yourstar.js)
// b200-f7-ground: end
// research train (ops): `ops` the live operations view open in the sidebar and its pane (`#ops=state`, `#ops=events:volcano`; ui/ops.js).
KEYS.splice(KEYS.indexOf('cam'), 0, 'ops');
// research train (catalogues): `cat` a catalogue open in the sidebar and what it shows (`#cat=launches`, `#cat=launches:1969`,
// `#cat=eclipse`, `#cat=asteroids`, `#cat=exoplanets:pl_orbper,pl_rade`; ui/catalogue.js parseCat). Before `cam`, which stays last.
KEYS.splice(KEYS.indexOf('cam'), 0, 'cat');
// close approaches (15 Dec 2026): `approach` a predicted close approach, `<noradA>,<noradB>,<TCA ISO>`, and beside it `r`
// the miss distance in metres as CelesTrak SOCRATES gives it (parseApproach, parseRangeM below; ui/approachlink.js). The
// map shows that number and never works out its own. Before `cam`, which stays last.
KEYS.splice(KEYS.indexOf('cam'), 0, 'approach', 'r');
export const VERSION = '1';
/** The release this code is (0076 W4-c). A release bumps it with CHANGELOG.md; tests/test_access.mjs holds its shape. */
export const BUILD = '3.0.1';
/** The map's centre on a first visit, which an address with no keys at all means. */
export const DEFAULT_STAGE = 'earth';

/**
 * A camera pose as the `cam` key's value. Angles in degrees to a tenth, the distance in
 * kilometres to four figures (so the link means the same on any stage's units). The lens is not
 * in it: photo mode's lens is put back when photo mode is left, so a link never needs one.
 * '' when the pose is not one. Pure.
 */
export function camValue(pose) {
  const p = pose || {};
  if (![p.azimuthDeg, p.polarDeg, p.distanceKm].every(Number.isFinite) || !(p.distanceKm > 0)) return '';
  const deg = (v) => String(Math.round(v * 10) / 10);
  const parts = [deg(((p.azimuthDeg % 360) + 360) % 360), deg(Math.min(179.9, Math.max(0.1, p.polarDeg))), String(Number(p.distanceKm.toPrecision(4)))];
  return parts.join(',');
}

/** And back: {azimuthDeg, polarDeg, distanceKm}, or null for anything that is not a pose. Pure. */
export function parseCam(text) {
  const parts = String(text == null ? '' : text).split(',');
  if (parts.length !== 3 || parts.some((x) => !/^-?\d+(\.\d+)?(e[+-]?\d+)?$/i.test(x.trim()))) return null;
  const [az, pol, dist] = parts.map(Number);
  if (!(pol > 0 && pol < 180) || !(dist > 0) || !Number.isFinite(az)) return null;
  return { azimuthDeg: ((az % 360) + 360) % 360, polarDeg: pol, distanceKm: dist };
}

export function hashParts() {
  const raw = (typeof location !== 'undefined' ? location.hash : '') || '';
  return raw.replace(/^#/, '').split('&').filter(Boolean);
}

function decode(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value; // a stray `%` from a hand-typed link is a value, not a crash
  }
}

/**
 * Every key the hash carries, decoded, unknown keys dropped. `unknownVersion` is set when `v` is
 * present and not this format's. The legacy bare word (`#now`, `#now/anything`) reads as `m`
 * unless a keyed `m` is also there, in which case the keyed one wins.
 */
export function read() {
  const out = {};
  let bare = null;
  for (const part of hashParts()) {
    const eq = part.indexOf('=');
    if (eq < 0) {
      // Legacy: `#now`, and `#now/anything` from the very first build.
      const word = part.split('/')[0];
      if (word && bare === null) bare = word;
      continue;
    }
    const key = part.slice(0, eq);
    if (KEYS.includes(key)) out[key] = decode(part.slice(eq + 1));
  }
  if (out.m === undefined && bare !== null) out.m = bare;
  if (out.autopilot !== undefined) { if (out.ambient === undefined) out.ambient = out.autopilot; delete out.autopilot; }
  // 0077 W3-e: `goOnly` says the `at` below came from a `go=` and not from an `at=` (public #564): main.js flies a landing only for that.
  if (out.go !== undefined) { if (out.at === undefined) { out.at = out.go; out.goOnly = true; } delete out.go; }
  if (out.v !== undefined && out.v !== VERSION) out.unknownVersion = true;
  return out;
}

/**
 * Merge `patch` into the hash. A null, undefined or empty value removes its key; a key outside
 * KEYS is ignored; the legacy bare word and any unknown key already in the hash are dropped, so
 * what is written is always the keyed form and only known keys. No-op when nothing changes.
 * replaceState, so it does not pile up history.
 */
export function write(patch) {
  if (!patch || typeof location === 'undefined') return;
  const current = {};
  for (const part of hashParts()) {
    const eq = part.indexOf('=');
    if (eq < 0) continue; // the legacy bare word is never written back
    const key = part.slice(0, eq);
    // `go` is read as `at` and never written back (KEYS says why); nor is `build`.
    if (KEYS.includes(key) && key !== 'go' && key !== 'build') current[key] = part.slice(eq + 1); // raw: already encoded
  }
  for (const key of Object.keys(patch)) {
    if (!KEYS.includes(key) || key === 'go' || key === 'build') continue;
    const value = patch[key];
    if (value === null || value === undefined || value === '') delete current[key];
    else current[key] = encodeURIComponent(String(value));
  }
  const next = KEYS.filter((key) => key in current).map((key) => `${key}=${current[key]}`);
  const target = next.length ? `#${next.join('&')}` : '';
  if ((location.hash || '') === target) return;
  try {
    // An empty target drops the `#` too, rather than leaving a bare one on the address bar.
    // THE WHOLE ADDRESS, NEVER THE FRAGMENT ALONE (review of 2026-11-16). A URL given to replaceState is resolved
    // against the document's BASE, and the app shell of a language (/es/, /fr/ ...) has <base href="../">
    // (scripts/seo_i18n.py home_shell), so '#at=moon' alone named https://www.spaceradar.ai/#at=moon: the first
    // selection moved a Spanish visit to the English root, and a reload, the copied address and Share lost the
    // language. A path that starts at the root means the same under any base.
    history.replaceState(null, '', `${location.pathname || '/'}${location.search || ''}${target}`);
  } catch {
    location.hash = target;
  }
}

/**
 * `?from=<channel>` is a tag on a link we hand out ("?from=ig" on a profile, "?from=embed" on an
 * embed's link back). It is read ONCE and into nothing: no variable keeps it, nothing is stored,
 * no request carries it, and no link the app makes can contain it (ui/share.js builds its links
 * from origin + path + the keys in KEYS, never from the query). All this does is take it, and only
 * it, off the address bar with replaceState, so that `/?from=ig` reads `/` and a copied address is
 * the address of the view. The other query keys (`?sw=0`, `?tier=`, `?embed=1`) and the hash stay.
 * The canonical link of every page ignores the query already (scripts/check_seo.py holds it).
 * Returns whether the address bar was changed. tests/test_from_tag.mjs holds all of this.
 */
export function dropFrom(loc = typeof location !== 'undefined' ? location : null, hist = typeof history !== 'undefined' ? history : null) {
  if (!loc || !hist || !/[?&]from=/.test(String(loc.search || ''))) return false;
  const rest = String(loc.search).slice(1).split('&').filter((part) => part && part.split('=')[0] !== 'from');
  try {
    hist.replaceState(hist.state, '', `${loc.pathname}${rest.length ? `?${rest.join('&')}` : ''}${loc.hash || ''}`);
    return true;
  } catch {
    return false;
  }
}

/** Remove these keys, keeping every other. */
export function clear(keys) {
  write(Object.fromEntries((keys || []).map((key) => [key, null])));
}

/**
 * Which stop a link's `stop` names, as an index into `tour.stops`, or -1. A number is 1-based --
 * it is what the progress row shows and what the trip writes; anything else is a stop id.
 * Pure, so a test can hold it; the trip's own count of stops that resolved today may be smaller
 * than the registry's, and the caller clamps for that.
 */
export function stopIndex(tour, value) {
  if (!tour || !Array.isArray(tour.stops) || value === null || value === undefined) return -1;
  const text = String(value).trim();
  if (!text) return -1;
  if (/^\d+$/.test(text)) {
    const n = Number(text);
    return n >= 1 && n <= tour.stops.length ? n - 1 : -1;
  }
  return tour.stops.findIndex((stop) => stop && stop.id === text);
}

/** The moment the hash names, or null. `valid` is the list of moment ids the app knows. */
export function readMoment(valid) {
  const ids = Array.isArray(valid) ? valid : [];
  const m = read().m;
  return ids.includes(m) ? m : null;
}

/** Write the moment, keeping every other key. */
export function writeMoment(moment) {
  write({ [HASH_KEY]: moment });
}

/**
 * Read the link ONCE, at boot, apply its clock keys (`t`, `rate`) there and then, and return the
 * rest of it for the caller to apply when the layers have landed.
 *
 * WHY, measured 2026-09-23 in headless Chrome. main.js used to read the hash at `sr:layers-ready`,
 * 7-17 s after boot. By then the app's own clock writer (main.js, one write a second, trailing edge)
 * had been putting the clock INTO the hash, so what was applied was not the visitor's link but a
 * stale echo of the app's own state. A visitor who jumped to 2027-01-01 and pressed 1 h/s right
 * after load was wound back 16 min of app time the moment the layers landed (0.27 h at SwiftShader's
 * frame rate; about seven hours in a real browser), and the eclipse probe (#228) needed a throwaway
 * jump because its first goTo() was undone the same way. Reading the link before any writer runs
 * and applying the clock at once -- it needs nothing loaded, every position is a function of it --
 * means a first scrub after load always sticks.
 *
 * `clock` is the app clock (clock.js), passed in so a test can hold it. A link in a format this
 * reader does not know applies nothing, here as at layers-ready. The returned object never carries
 * `t` or `rate`, so the later half cannot move the clock.
 *
 * AN EMBED (public #439) names its view in the query, `?embed=1&at=<id>`, because a CMS may strip
 * the fragment from an iframe's src. `embed` is therefore not one of KEYS: the hash never carries
 * it, write() never produces it, and the app's own links are unchanged by it.
 */
/** The dates a link may name: the range the date field offers (ui/whenparse.js MIN_YEAR, MAX_YEAR; tests/test_urlstate.mjs holds them equal). */
export const T_MIN_MS = Date.UTC(1700, 0, 1);
export const T_MAX_MS = Date.UTC(2200, 11, 31, 23, 59, 59);

/**
 * A link's `t` as an instant: { ms, clamped }, or null when it is not a date at all. A date outside
 * T_MIN_MS..T_MAX_MS is held to the nearer end, and `clamped` says so: `#t=+275760-09-13T00:00:00Z` put the clock
 * on the last instant a Date can hold and every repaint of the time pill threw (review of 16 Nov 2026). Pure.
 */
export function linkInstant(text) {
  if (!text || text === 'now') return null;
  const ms = Date.parse(text);
  if (!Number.isFinite(ms)) return null;
  if (ms < T_MIN_MS) return { ms: T_MIN_MS, clamped: true };
  if (ms > T_MAX_MS) return { ms: T_MAX_MS, clamped: true };
  return { ms, clamped: false };
}

/**
 * A link's `approach` as { a, b, tcaMs }, or null: two different whole NORAD catalogue numbers (1 to 9 digits) and an
 * instant inside T_MIN_MS..T_MAX_MS (a clamped one is no closest approach). Pure.
 */
export function parseApproach(text) {
  const m = /^\s*(\d{1,9}),(\d{1,9}),([^,]+)$/.exec(String(text == null ? '' : text));
  if (!m) return null;
  const a = Number(m[1]);
  const b = Number(m[2]);
  const at = linkInstant(m[3].trim());
  if (!(a > 0) || !(b > 0) || a === b || !at || at.clamped) return null;
  return { a, b, tcaMs: at.ms };
}

/** `r`, the miss distance in whole metres (0 to 10 000 000), or null. Pure. */
export function parseRangeM(text) {
  if (!/^\d{1,8}$/.test(String(text == null ? '' : text).trim())) return null;
  const m = Number(text);
  return m <= 1e7 ? m : null;
}

/** The hash of a close approach's link, as the alerts and the close-calls rows make it. Pure. */
export function approachHash(a, b, tcaMs, rangeM) {
  const iso = new Date(Math.round(tcaMs / 1000) * 1000).toISOString().replace('.000Z', 'Z');
  const r = Number.isFinite(rangeM) && rangeM >= 0 ? `&r=${Math.round(rangeM)}` : '';
  return `#approach=${a},${b},${iso}${r}`;
}

export function bootLink(clock, extra = null, { embed = false } = {}) {
  // `extra`: the keys an embed's QUERY carries (ui/embed.js embedLink); the hash wins over them.
  const st = extra ? { ...extra, ...read() } : read();
  const replay = st.moment !== undefined && st.moment !== '0'; // 0079 C1: a moment's `t` is its own clock's
  let outOfRange = false;
  if (clock && !st.unknownVersion && !replay) { // 0079 C1
    const at = linkInstant(st.t);
    if (at) { clock.goTo(at.ms); outOfRange = at.clamped; }
    // A close approach's link: the clock stands still, at the closest approach unless the link also names a `t` (the
    // address bar of an approach the visitor has scrubbed from, reloaded) (ui/approachlink.js).
    const near = st.approach !== undefined && !embed ? parseApproach(st.approach) : null; // an embed opens no approach (main.js)
    if (near) { if (!at) clock.goTo(near.tcaMs); if (typeof clock.setPaused === 'function') clock.setPaused(true); }
    if (st.rate) {
      const r = Number(st.rate);
      if (r > 0 && clock.rates().includes(r)) clock.setRate(r);
    }
  }
  const rest = { ...st };
  delete rest.t;
  delete rest.rate;
  // Not a key of the link: main.js says one line about it when the layers land (applyUrlState).
  if (outOfRange) rest.tOutOfRange = true;
  return rest;
}

/**
 * What of the boot link is still the visitor's to apply once the layers land. All of it, unless a
 * trip is already running: then nothing that would move the camera or the map -- `trip`, `stop`,
 * `at` and `stage` go -- because the visitor started that trip themselves after the page opened,
 * and the link is older than their decision. Measured 2026-09-23 on main before bootLink(): a trip
 * started 8 s into the boot was restarted at its first stop when the layers landed 10 s later (its
 * own `trip=` key, written into the hash, read back as a link; ui/trip.js start() on the running
 * trip is jump(0)), so the first stop was flown twice. bootLink() ends that echo; this covers a
 * link that named a trip of its own. Pure.
 */
export function laterLink(link, tripRunning) {
  // 0077 W3-e: begin (public #564)
  // An imagined world (`imagine=N`) is a stage of its own with no object ids on it: a link that also names a place says two
  // things, and the world wins, as it does for a link pasted over a running tab (main.js hashchange returns once it has opened
  // the world). So nothing that selects or flies applies. `goOnly` is read()'s mark, and is not a key of the link.
  // 0079 C1: begin
  // A moment is a stage of its own as well: nothing that selects or flies applies under it.
  if (link && link.moment !== undefined && link.moment !== '0') {
    const { at, go, goOnly, stage, cam, trip, stop, event, ...replay } = link;
    return replay;
  }
  // 0079 C1: end
  if (link && link.imagine !== undefined && link.imagine !== '0') {
    const { at, go, goOnly, stage, cam, trip, stop, event, ...world } = link;
    return world;
  }
  // 0077 W3-e: end
  if (!link || !tripRunning) return link;
  const rest = { ...link };
  for (const key of ['trip', 'stop', 'at', 'event', 'stage', 'cam']) delete rest[key];
  return rest;
}


/**
 * A link that arrives in a tab that is ALREADY RUNNING: Back, Forward, or an address pasted over
 * this one (public #331). The app's own writes are replaceState and fire no hashchange, so a
 * hashchange is always somebody else's link, and the URL is the state: the whole view it names is
 * applied, not only the selection (which is all main.js did before: Back from a dated view of the
 * Moon to a live view of the ISS selected the ISS and left the clock in 2027 on the Moon's map).
 *
 * Returns what to do, for main.js to carry out, or null when the link names no view at all (a bare
 * `#sources`, a moment alone, a format this reader does not know): then nothing is touched.
 *   clock  { goTo: ms, rate, clamped? } | { rate } | { live: true } | null    `t` absent means now (spec 0032 req 5);
 *          `clamped`: the date was outside T_MIN_MS..T_MAX_MS and is held to the nearer end; `{ rate }`: a rate and no `t`
 *   stage  the stage id the link names, or null
 *   trip   { start: id, stop } | { jump: stop } | { stop: true } | null
 *   event  the mission event, or null
 *   at     { open: id } | { none: true } | null
 * A trip owns its clock and its selection, so a link into a trip sets the clock only when it names
 * an instant, and never `at`. Pure.
 *
 * @param {object} link  read()
 * @param {{at: string|null, trip: string|null, live: boolean, stage?: string}} now  what the app is showing
 */
export function linkChange(link, now = {}) {
  if (!link || link.unknownVersion) return null;
  // THE EMPTY ADDRESS (internal #460, seen in a real tab on 2026-10-08). Back to the address the
  // visit began at, with no keys at all, changed nothing: the station stayed selected, on the
  // Moon's map, over an address that says "the default view". An address with no keys IS a view,
  // the one a first visit opens on: nothing selected, the Earth's map, now. (A link that names an
  // object and no `stage=` IS read as the Earth's map since #485: the app writes `stage=` on every
  // stage change off the Earth (main.js), so its absence says the Earth -- except in a link to a
  // trip or an event, which pick their own stage.)
  // `now.stage` is the map's centre now; a caller that does not say is asked for nothing new.
  const elsewhere = typeof now.stage === 'string' && now.stage !== DEFAULT_STAGE;
  const named = ['trip', 'stop', 'at', 'event', 't', 'rate', 'stage', 'cam'].some((k) => link[k] !== undefined);
  if (!named) {
    const bare = !KEYS.some((k) => link[k] !== undefined);
    if (!bare || !(elsewhere || now.at || now.trip || now.live === false)) return null;
    return { clock: now.live === false ? { live: true } : null, stage: elsewhere ? DEFAULT_STAGE : null, trip: now.trip ? { stop: true } : null, event: null, at: now.at ? { none: true } : null };
  }
  const out = { clock: null, stage: link.stage || (elsewhere && !link.trip && !link.event ? DEFAULT_STAGE : null), trip: null, event: null, at: null };
  const at = linkInstant(link.t);
  const rate = Number(link.rate) > 0 ? Number(link.rate) : 1;
  if (at) out.clock = at.clamped ? { goTo: at.ms, rate, clamped: true } : { goTo: at.ms, rate };
  // `#rate=3600` and no `t`: the rate, from now (a fresh load applies it the same way: bootLink).
  else if (Number(link.rate) > 0 && !link.trip) out.clock = { rate };
  if (link.trip) {
    out.trip = now.trip === link.trip ? { jump: link.stop || '1' } : { start: link.trip, stop: link.stop || null };
    return out;
  }
  if (!out.clock && now.live === false) out.clock = { live: true };
  if (now.trip) out.trip = { stop: true };
  if (link.event) { out.event = link.event; return out; }
  if (link.at) { if (link.at !== now.at) out.at = { open: link.at }; } else if (now.at) out.at = { none: true };
  return out;
}
