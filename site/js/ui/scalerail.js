// ui/scalerail.js -- where you are on the ladder, the way back, and a word at each join (internal spec
// 0076 W3-d; internal #881 and #883, the package's SR-PLAN-080, -115 and -118).
//
// Contract: wireRail(ctx) -> the rail's handle { root, refresh(), destroy() }, built once whoever calls
// Pure, for tests/test_navigate.mjs: rungOf(stageId), rungAt(stageId, distKm), railRungs(stageId, C, distKm),
//   joinNote(from, to, shown), noteWords(key), backWords(entry), railShown({ stageId, steps, blocked })
//
// WHERE IT LIVES. Not a panel of its own (docs/ui-guide.md principle 2): the scale badge's place at the
// top left of the scene area (§3.22), one line of glass, and the badge, on the Sun's stage, steps down
// under it. It says three things and nothing else:
//   1. BACK, when the visitor has a path to walk back (ui/camundo.js keeps it: the session only, never
//      sent). One text button; its name says where it goes ("Back to Jupiter").
//   2. THE RUNG, the place on the ladder the camera is on: the Earth, the Solar System, the nearby
//      stars, the Milky Way, the Local Group (scene/handoff.js CHAIN, registry/stages.yaml joins). All
//      five on a desktop with this one marked (aria-current), this one alone on a phone. Not buttons:
//      the Stars tab's ladder is the one place to climb from (principle 2), and this says where you are.
//   3. THE NOTE, once per join a visit, the first time the camera crosses it: the flight is sped up and
//      how far the next place really is, in the ladder's own words (registry/ladder.yaml `distance`,
//      never typed here). One line under the rail, polite to a screen reader, gone after NOTE_MS.
//
// NOT AT BOOT. Fetched by ui/cards.js with the first card and by ui/scalebadge.js on the Sun's stage
// (tests/test_boot_diet.mjs): a zoom out from the Earth enters that stage at its first join, and a join
// crossed while this module was on its way is said when it lands (scene/climb.js state.lastJoin). Its
// rules are in css/finishers.css, which comes with it. Never in a trip, a clear screen, the drift, the
// share sheet or an embed, nor on the ground.

import { COPY, t } from '../copy/en.js';
import '../copy/en.later.js';
import { loadCss } from './latercss.js';
import { icon } from './icons.js';
import { CHAIN, JOINS } from '../scene/handoff.js';
import { isLadderStage, isSystemStage } from '../scene/stage.js';
import { LADDER_RUNGS } from '../data/ladder.js';
import { wireTrail, goBack, trailState } from './camundo.js';

/** How long the note at a join stays, ms: a toast's four seconds and the two it takes to read a distance. */
export const NOTE_MS = 6000;
// Which rung of registry/ladder.yaml says how far each join's far side is: the Sun for the Solar System,
// the nearest star for the stars, the galaxy's centre for the Milky Way, Andromeda for the Local Group.
const NOTE_RUNG = { sun: 'sun', stellar: 'proxima', galaxy: 'galactic-centre', 'local-group': 'andromeda' };

/** The rung of the chain a stage belongs to: a world's own stage is the Solar System, a star system's the stars. Pure. */
export function rungOf(stageId) {
  if (!stageId) return null;
  if (CHAIN.includes(stageId)) return stageId;
  if (stageId === 'moon') return 'earth';
  if (isSystemStage(stageId)) return 'stellar';
  if (isLadderStage(stageId)) return null;
  return 'sun';
}

const LY_KM = 9460730472580.8;
/**
 * How far from the Sun the Local Group reaches, km: 5 million light-years. The Local Volume Database's local field, which
 * data/a45/beyond.json reads its members from, takes galaxies within 1 200 kpc (3.9 million light-years) of the Group's
 * centre; the farthest of them on this map (Sextans A, NGC 3109, Antlia) are 4.3 to 4.6 million light-years from the Sun.
 * M82 at 11.5 million and the M81 group are past it, and so is every cluster of galaxies.
 */
export const LOCAL_GROUP_REACH_KM = 5e6 * LY_KM;

/**
 * The rung a place belongs to BY ITS DISTANCE FROM THE SUN, when the stage is a rung of the ladder: the stage alone
 * is the scale the camera is drawn at, not where it is. M82 is met on the stellar rung (main.js select: a galaxy
 * that small is drawn there), and the rail said "Nearby stars" 11.5 million light-years out; El Gordo's 10 billion
 * said "Local Group". The joins of registry/stages.yaml decide (scene/handoff.js JOINS, each `out_km`: past it a
 * place belongs to the next rung). Past the Local Group there is no rung: the last one, the Local Group's, is the
 * stage everything farther is drawn on, and `beyond` says the place is past the Group itself. Anywhere else
 * (a world's stage, a star system's) the stage decides, as before. Pure: { rung, beyond }.
 */
export function rungAt(stageId, distKm) {
  if (!isLadderStage(stageId) || !(distKm > 0) || !Number.isFinite(distKm)) return { rung: rungOf(stageId), beyond: false };
  let rung = CHAIN[0];
  for (const j of JOINS) if (distKm > j.out_km) rung = j.to;
  return { rung, beyond: rung === CHAIN[CHAIN.length - 1] && distKm > LOCAL_GROUP_REACH_KM };
}

/**
 * The five rungs with this one marked: [{ id, word, here }]. `distKm`, on a rung of the ladder: how far from the Sun
 * the place shown is (rungAt). Past the Local Group the last rung is marked and says so (`C.beyond`). Pure.
 */
export function railRungs(stageId, C = COPY.r12Navigate, distKm = NaN) {
  const { rung, beyond } = rungAt(stageId, distKm);
  return CHAIN.map((id) => ({ id, word: beyond && id === rung && C.beyond ? C.beyond : C.rungs[id] || id, here: id === rung }));
}

/** The ladder's distance for a join's far side, as registry/ladder.yaml writes it. */
function ladderDistance(key) {
  const row = LADDER_RUNGS.find((r) => r.id === NOTE_RUNG[key]);
  return row ? row.distance : null;
}

/** The note's line for the join whose far side is `key`, or null. Pure. */
export function noteWords(key, C = COPY.r12Navigate) {
  const distance = ladderDistance(key);
  const tmpl = C.notes[key];
  return distance && tmpl ? t(tmpl, { distance }) : null;
}

/**
 * The note a move from stage `from` to stage `to` earns: its outermost join, the one whose far side is
 * the farthest place it reached or left, as { key, text }; null when it crossed none or this visit has
 * been told already. Only the outermost: a jump from the Earth to TRAPPIST-1 is about the stars, and a
 * line about the Sun's distance there would answer a question nobody asked. Pure.
 */
export function joinNote(from, to, shown = new Set()) {
  const a = CHAIN.indexOf(rungOf(from));
  const b = CHAIN.indexOf(rungOf(to));
  if (a < 0 || b < 0 || a === b) return null;
  const key = CHAIN[Math.max(a, b)];
  if (shown.has(key)) return null;
  const text = noteWords(key);
  return text ? { key, text } : null;
}

/** Back's visible word and its name: "Back", "Back to Jupiter" (or to the rung it left). Pure. */
export function backWords(entry, C = COPY.r12Navigate) {
  if (!entry) return { text: C.back, label: C.back };
  const where = entry.name || (entry.selected && entry.selected.name) || C.rungs[rungOf(entry.stage)] || '';
  const label = where ? t(C.backTo, { name: where }) : C.back;
  return { text: C.back, label };
}

/** Is there anything to say? Off the Earth's own stage, or with a path to walk back; never when blocked. Pure. */
/**
 * Which rungs to fold so the line fits (live 2026-12-02: at 800 px, at M82, "… Milky Way › Past the Local G" lost the end of
 * the bold rung). The earliest rungs go first, never the marked one; a folded start shows as "…". `widths` are the rungs'
 * own widths in order (each with its separator), `here` the marked one's index, `room` the list's width, `more` the "…"
 * marker's. Returns the indices to fold, in order. Pure.
 */
export function foldRungs(widths, here, room, more = 0) {
  const folded = [];
  let total = widths.reduce((a, w) => a + w, 0);
  for (let i = 0; i < widths.length && total > room + 0.5; i++) {
    if (i === here) continue;
    if (!folded.length) total += more;
    total -= widths[i];
    folded.push(i);
  }
  return folded;
}

export function railShown({ stageId, steps = 0, blocked = false } = {}) {
  if (blocked) return false;
  const rung = rungOf(stageId);
  if (!rung) return false;
  return rung !== 'earth' || steps > 0;
}

let rail = null;

function el(doc, tag, className, text) {
  const n = doc.createElement(tag);
  if (className) n.className = className;
  if (text !== undefined && text !== null) n.textContent = text;
  return n;
}

/** Build the rail, once; every later call is the same rail. */
export function wireRail(ctx, opts = {}) {
  if (rail) return rail;
  if (!ctx || typeof document === 'undefined') return null;
  wireTrail(ctx);
  const win = opts.win || window;
  const doc = win.document;
  const C = COPY.r12Navigate;
  const html = doc.documentElement;

  const root = el(doc, 'div', 'sr-scalerail sr-float');
  root.setAttribute('role', 'group');
  root.setAttribute('aria-label', C.label);
  root.hidden = true;
  const line = el(doc, 'div', 'sr-scalerail__line');
  const back = el(doc, 'button', 'sr-scalerail__back');
  back.type = 'button';
  back.appendChild(icon('chevron-left', 16));
  const backText = el(doc, 'span', 'sr-scalerail__backtext', C.back);
  back.appendChild(backText);
  back.hidden = true;
  line.appendChild(back);
  const list = el(doc, 'ol', 'sr-scalerail__rungs');
  list.title = C.title;
  // The start of the line, folded away when it does not fit (foldRungs): "…".
  const more = el(doc, 'li', 'sr-scalerail__more', C.more || '\u2026');
  more.setAttribute('aria-hidden', 'true');
  more.hidden = true;
  list.appendChild(more);
  const items = new Map();
  CHAIN.forEach((id, i) => {
    const li = el(doc, 'li', 'sr-scalerail__rung', C.rungs[id] || id);
    li.dataset.rung = id;
    if (i) {
      const sep = el(doc, 'span', 'sr-scalerail__sep', C.sep);
      sep.setAttribute('aria-hidden', 'true');
      li.insertBefore(sep, li.firstChild);
    }
    items.set(id, li);
    list.appendChild(li);
  });
  line.appendChild(list);
  root.appendChild(line);
  const note = el(doc, 'p', 'sr-scalerail__note');
  note.setAttribute('role', 'status');
  note.hidden = true;
  root.appendChild(note);
  doc.body.appendChild(root);

  let styled = false;
  let pending = null; // a join crossed before the rules landed: said once they have
  loadCss('finishers', doc).then(() => {
    styled = true;
    refresh();
    if (pending) { const p = pending; pending = null; lastStage = p.from; onStage({ detail: { worldId: p.to } }); }
  });

  const shown = new Set();
  let lastStage = ctx.stage ? ctx.stage.worldId : null;
  let noteTimer = 0;

  const blocked = () => {
    const cls = html.classList;
    return cls.contains('sr-trip-mode') || cls.contains('sr-clean') || cls.contains('sr-ambient') || cls.contains('sr-sharing')
      || cls.contains('sr-embed') || !!(ctx.skyView && ctx.skyView.active);
  };

  function place() {
    // The badge on the Sun's stage stands under the rail (css/finishers.css reads --sr-rail-h).
    const h = root.hidden ? 0 : Math.ceil(root.getBoundingClientRect().height);
    const v = h ? `${h + 8}px` : '';
    if (html.style.getPropertyValue('--sr-rail-h') !== v) {
      if (v) html.style.setProperty('--sr-rail-h', v);
      else html.style.removeProperty('--sr-rail-h');
    }
    if (html.classList.contains('sr-rail-on') === root.hidden) html.classList.toggle('sr-rail-on', !root.hidden);
  }

  // How far from the Sun the place shown is, km, on a rung of the ladder (the Sun is the origin there, registry/stages.yaml
  // `centre: sun`): the selection's, else the camera's own. NaN anywhere else: the stage decides (rungAt).
  function placeKm() {
    const st = ctx.stage;
    if (!st || !isLadderStage(st.worldId) || !(st.unitKm > 0)) return NaN;
    const sel = typeof ctx.selected === 'function' ? ctx.selected() : null;
    const p = sel && typeof ctx.positionOfRecord === 'function' ? ctx.positionOfRecord(sel) : null;
    const at = p && Number.isFinite(p.x) ? p : ctx.camera ? ctx.camera.position : null;
    return at ? Math.hypot(at.x, at.y, at.z) * st.unitKm : NaN;
  }

  function refresh() {
    const stageId = ctx.stage ? ctx.stage.worldId : null;
    const { size, top } = trailState();
    const on = styled && railShown({ stageId, steps: size, blocked: blocked() });
    if (root.hidden === on) root.hidden = !on;
    for (const r of railRungs(stageId, C, placeKm())) {
      const li = items.get(r.id);
      if (!li) continue;
      if (r.here) li.setAttribute('aria-current', 'location');
      else li.removeAttribute('aria-current');
      const words = li.lastChild;
      if (words && words.nodeType === 3 && words.nodeValue !== r.word) words.nodeValue = r.word;
    }
    back.hidden = size === 0;
    fit();
    const words = backWords(top, C);
    if (backText.textContent !== words.text) backText.textContent = words.text;
    back.setAttribute('aria-label', words.label);
    back.title = words.label;
    place();
  }

  // Fold the earliest rungs until the line fits, never the marked one (foldRungs). Measured on the drawn line.
  function fit() {
    for (const li of items.values()) delete li.dataset.folded;
    more.hidden = true;
    if (root.hidden || !list.clientWidth || list.scrollWidth <= list.clientWidth + 1) return;
    const shown = CHAIN.map((id) => items.get(id)).filter((li) => li && li.getClientRects().length);
    const here = shown.findIndex((li) => li.hasAttribute('aria-current'));
    more.hidden = false;
    const moreW = more.getBoundingClientRect().width;
    more.hidden = true;
    const gap = parseFloat(win.getComputedStyle(list).columnGap) || 0;
    const widths = shown.map((li) => li.getBoundingClientRect().width + gap);
    const folds = foldRungs(widths, here, list.clientWidth, moreW + gap);
    for (const i of folds) shown[i].dataset.folded = '1';
    more.hidden = folds.length === 0;
  }

  function say(text) {
    note.textContent = text;
    note.hidden = false;
    if (noteTimer) win.clearTimeout(noteTimer);
    noteTimer = win.setTimeout(() => { note.hidden = true; noteTimer = 0; place(); }, NOTE_MS);
    place();
  }

  function onStage(e) {
    const to = e && e.detail && e.detail.worldId ? e.detail.worldId : (ctx.stage ? ctx.stage.worldId : null);
    const from = lastStage;
    lastStage = to;
    refresh();
    if (!styled) { pending = { from: pending ? pending.from : from, to }; return; }
    // Only where the visitor can read it, and once per join a visit: told only when it was shown.
    if (root.hidden || blocked()) return;
    const n = joinNote(from, to, shown);
    if (!n) return;
    shown.add(n.key);
    say(n.text);
  }

  back.addEventListener('click', () => {
    goBack(ctx);
    refresh();
  });
  const onAny = () => refresh();
  win.addEventListener('sr:stage', onStage);
  win.addEventListener('sr:trail', onAny);
  win.addEventListener('sr:select', onAny);
  win.addEventListener('resize', onAny);
  // The classes that hide it (a trip, a clear screen, the drift, the share sheet) change without an event of their own.
  const watch = typeof MutationObserver === 'function' ? new MutationObserver(onAny) : null;
  if (watch) watch.observe(html, { attributes: true, attributeFilter: ['class', 'data-sheet'] });
  // A join crossed in the moment before this module landed (the first long zoom fetches it): said now.
  const last = ctx.climb && ctx.climb.state ? ctx.climb.state.lastJoin : null;
  // No clock on it: the badge that fetches this module is fetched by that same join, and on a slow
  // machine (a runner's software GL) the two fetches took longer than any fixed window (seen 2026-10-16).
  if (last && last.to === lastStage && last.from !== last.to) {
    lastStage = last.from;
    onStage({ detail: { worldId: last.to } });
  }
  refresh();

  rail = {
    root,
    refresh,
    destroy() {
      win.removeEventListener('sr:stage', onStage);
      win.removeEventListener('sr:trail', onAny);
      win.removeEventListener('sr:select', onAny);
      win.removeEventListener('resize', onAny);
      if (watch) watch.disconnect();
      if (noteTimer) win.clearTimeout(noteTimer);
      html.style.removeProperty('--sr-rail-h');
      html.classList.remove('sr-rail-on');
      root.remove();
      rail = null;
    },
  };
  return rail;
}
