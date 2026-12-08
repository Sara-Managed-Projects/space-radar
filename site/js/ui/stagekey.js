// ui/stagekey.js -- what the marks' colours mean on a rung of the ladder, said once when the rung first opens (forge
// internal #285, finding N9 of the review of 13 November 2026).
//
// Contract: mountStageKey(ctx, opts) -> { root, check(), hide(), destroy() } | null
// Also exported, pure, for tests/test_stage_key.mjs: STAGE_KEYS, HOLD_MS, keyRows(stageId, isOn), whyNot(state)
//
// WHY. On Nearby stars a green swarm, pink rings, lilac shapes and grey rings of dots sit over the stars, and nothing on
// the map said what they were: the key was the swatches of What to show, one panel away. So the first time a rung opens
// in a visit, a small key stands at the foot of the scene with one line per kind of mark that rung draws, and goes by
// itself after HOLD_MS (or at its close). It is not shown again for that rung in the same visit.
//
// WHAT IT SAYS IS READ FROM WHAT IS DRAWN, not from the review's list:
//   Nearby stars: the planet hosts (data/layers.js `exoplanets`, the green disc of scene/glyphatlas.js), the extremes
//     (`exotics` and `extremes-more`, the pink ring: black holes, pulsars, magnetars, white and brown dwarfs), the named
//     deep-sky objects (`deep-sky`, lilac, a mark per kind: ellipse, ring, cloud, three dots -- the review's "triangles"),
//     and the catalogues' open clusters and associations (scene/deep/catalogue.js, class OCl and *Ass: OpenNGC and the
//     6 072 open clusters Hunt and Reffert found in Gaia DR3): a soft grey-blue dot from afar, a RING OF DOTS from
//     GLYPH_FROM_PX across. Those rings are the "grey rosettes" of the review: real clusters, each with a card.
//   The Milky Way, from its default view: the same green, pink and lilac marks round the Sun's part of the disc (the
//     green and pink go from views more than 65 000 ly off, scene/stage.js GALAXY_DETAIL_LAYERS, and their row with them
//     only if their layers are switched off: the key says what a colour means, not how many there are).
//   The Local Group: the named galaxies (lilac ellipses), the local volume's galaxies coloured by type (warm, white,
//     blue: scene/deep/localvolume.js) and the grey-blue soft marks of the ones whose distance is inferred. The pink
//     rings of the galaxy clusters and the farthest galaxies are far outside its first view, and not keyed.
// A row whose layer is switched off is left out; the whole key is left out while "Colour by" is not "What it is",
// because then the colours mean something else (the Colour by panel's own legend says what).
//
// A rung counts as keyed only once its key was on the screen: entered in a trip, or on a phone under a card, it is
// keyed when that ends.
//
// NOT ON EARTH OR THE SOLAR SYSTEM: there every mark carries its name, the Planets tab lists them and the scale badge
// says how much larger the dots are. Never in a trip, a clear screen, the drift, the share sheet, an embed, the opening
// or the view from the ground. The colours are the tokens of css/ui.css, each the one its scene module draws with.
//
// WHERE. Bottom right of the scene on a desktop, over the time bar's line and left of the rail, where nothing else
// stands: the breadcrumb, the feeds note and the lit network's chip are at the top (#1522, #1538), the toast, the deep-
// time line and the depth note at the bottom centre. On a phone (under 900 px) over the time bar, above the toast's place.
// REDUCED MOTION: it does not fade; it is there and then it is not (css/finishers.css).
//
// Fetched by main.js the first time a rung is entered, never at boot.

import { COPY } from '../copy/en.js';
import '../copy/en.later.js';
import '../copy/en.stagekey.js';
import { loadCss } from './latercss.js';
import { icon } from './icons.js';
import { drawGlyphIcon } from '../scene/glyphatlas.js';

/** How long the key stays, ms: four short lines read twice. Paused while the pointer or the focus is on it. */
export const HOLD_MS = 14000;
/** The fade's length, ms: the guide's --sr-slow (no fade under reduced motion). */
const FADE_MS = 320;

/**
 * Per rung: [words key, mark, tone, layer ids (any one on keeps the row; none: always)]. `mark` is a shape of
 * scene/glyphatlas.js, or `rosette` (catalogue.js's ring of dots) or `soft` (a soft point); `tone` is the css token.
 */
export const STAGE_KEYS = {
  stellar: [
    ['planets', 'exoplanet', 'exoplanet', ['exoplanets']],
    ['extremes', 'exotic', 'exotic', ['exotics', 'extremes-more']],
    ['named', 'dso-cloud', 'dso', ['deep-sky']],
    ['clusters', 'rosette', 'cluster', ['deep-sky']],
  ],
  galaxy: [
    ['planets', 'exoplanet', 'exoplanet', ['exoplanets']],
    ['extremes', 'exotic', 'exotic', ['exotics', 'extremes-more']],
    ['named', 'dso-cloud', 'dso', ['deep-sky']],
  ],
  'local-group': [
    ['galaxies', 'dso-galaxy', 'dso', ['deep-sky', 'beyond-more']],
    ['typed', 'soft', 'typed', ['deep-sky']],
    ['inferred', 'soft', 'inferred', ['deep-sky']],
  ],
};

/** The rows to show on a stage, given which layers are on. [] off the ladder. Pure. */
export function keyRows(stageId, isOn = () => true) {
  const rows = STAGE_KEYS[stageId];
  if (!rows) return [];
  return rows.filter(([, , , layers]) => !layers || !layers.length || layers.some((id) => { try { return isOn(id) !== false; } catch { return true; } }))
    .map(([words, mark, tone]) => ({ words, mark, tone }));
}

/** Why the key is not shown now, or null to show it. Pure. */
export function whyNot(s = {}) {
  if (!STAGE_KEYS[s.stageId]) return 'not-a-rung';
  if (s.seen) return 'seen';
  if (s.blocked) return 'blocked';
  if (s.keyed) return 'coloured-by';
  if (!s.rows) return 'nothing-on';
  return null;
}

function el(doc, tag, className, text) {
  const n = doc.createElement(tag);
  if (className) n.className = className;
  if (text !== undefined && text !== null) n.textContent = text;
  return n;
}

// The two marks the atlas has no cell for, painted the way the shaders draw them, as a mask the token colour shows through.
function paintOwn(canvas, mark) {
  const s = canvas.width;
  const g = canvas.getContext('2d');
  g.clearRect(0, 0, s, s);
  g.fillStyle = '#fff';
  if (mark === 'rosette') {
    // scene/deep/catalogue.js symbol(): a faint middle and seven dots on a ring at 0.68 of the radius.
    g.globalAlpha = 0.35;
    g.beginPath(); g.arc(s / 2, s / 2, s * 0.16, 0, Math.PI * 2); g.fill();
    g.globalAlpha = 1;
    for (let i = 0; i < 7; i += 1) {
      const a = (i / 7) * Math.PI * 2 - Math.PI / 2;
      g.beginPath(); g.arc(s / 2 + Math.cos(a) * s * 0.34, s / 2 + Math.sin(a) * s * 0.34, s * 0.075, 0, Math.PI * 2); g.fill();
    }
  } else {
    // A soft point: a disc that fades to nothing at its rim (localvolume.js, catalogue.js under GLYPH_FROM_PX).
    const grad = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s * 0.42);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grad;
    g.beginPath(); g.arc(s / 2, s / 2, s * 0.42, 0, Math.PI * 2); g.fill();
  }
  return canvas;
}

const masks = new Map();
function markNode(doc, mark, tone) {
  const n = el(doc, 'span', `sr-stagekey__mark sr-stagekey__mark--${tone}`);
  n.setAttribute('aria-hidden', 'true');
  let url = masks.get(mark);
  if (url === undefined) {
    try {
      const c = doc.createElement('canvas');
      c.width = c.height = 48;
      url = `url(${(mark === 'rosette' || mark === 'soft' ? paintOwn(c, mark) : drawGlyphIcon(c, mark)).toDataURL('image/png')})`;
    } catch { url = ''; }
    masks.set(mark, url);
  }
  if (url) { n.style.webkitMaskImage = url; n.style.maskImage = url; }
  return n;
}

let mounted = null;

/** Build the key's host once; it shows itself on `sr:stage`. */
export function mountStageKey(ctx, opts = {}) {
  if (mounted) return mounted;
  if (!ctx || typeof document === 'undefined') return null;
  const win = opts.win || window;
  const doc = win.document;
  const html = doc.documentElement;
  const C = COPY.stageKey;
  if (!C) return null;

  const root = el(doc, 'section', 'sr-stagekey sr-float ui-pop');
  root.setAttribute('role', 'note');
  root.setAttribute('aria-label', C.title);
  root.hidden = true;
  const head = el(doc, 'div', 'ui-pop__head');
  head.appendChild(el(doc, 'h2', 'ui-pop__title', C.title));
  const close = el(doc, 'button', 'ui-close');
  close.type = 'button';
  close.setAttribute('aria-label', C.close);
  close.title = C.close;
  close.appendChild(icon('x'));
  head.appendChild(close);
  root.appendChild(head);
  const body = el(doc, 'div', 'ui-pop__body');
  const list = el(doc, 'ul', 'sr-stagekey__list');
  body.appendChild(list);
  body.appendChild(el(doc, 'p', 'ui-pop__note', C.note));
  root.appendChild(body);
  doc.body.appendChild(root);
  loadCss('finishers', doc);

  const seen = new Set();
  let timer = 0;
  let fadeTimer = 0;
  let held = false;
  let remaining = HOLD_MS;
  let startedAt = 0;

  const blocked = () => {
    const cls = html.classList;
    return cls.contains('sr-trip-mode') || cls.contains('sr-clean') || cls.contains('sr-ambient') || cls.contains('sr-sharing')
      || cls.contains('sr-embed') || !!(ctx.skyView && ctx.skyView.active) || !!(ctx.opening && ctx.opening.live)
      // On a phone a card's sheet or the full sheet has the screen: the key waits (css/finishers.css hides it too).
      || (cls.contains('sr-phone') && (cls.contains('sr-card-open') || html.getAttribute('data-sheet') === 'full'));
  };
  const keyed = () => {
    try { const id = typeof ctx.colourKey === 'function' ? ctx.colourKey() || 'class' : 'class'; return id !== 'class'; } catch { return false; }
  };
  const isOn = (id) => (typeof ctx.isLayerOn === 'function' ? ctx.isLayerOn(id) : true);
  const reduced = () => { try { return !!win.matchMedia && win.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return false; } };

  function clearTimers() {
    if (timer) win.clearTimeout(timer);
    if (fadeTimer) win.clearTimeout(fadeTimer);
    timer = 0; fadeTimer = 0;
  }

  function hide() {
    clearTimers();
    if (root.hidden) return;
    if (reduced()) { root.hidden = true; root.removeAttribute('data-leaving'); return; }
    root.setAttribute('data-leaving', '');
    fadeTimer = win.setTimeout(() => { root.hidden = true; root.removeAttribute('data-leaving'); fadeTimer = 0; }, FADE_MS);
  }

  function arm(ms) {
    if (timer) win.clearTimeout(timer);
    remaining = ms;
    startedAt = Date.now();
    timer = win.setTimeout(() => { timer = 0; hide(); }, ms);
  }

  function show(stageId, rows) {
    clearTimers();
    list.textContent = '';
    for (const r of rows) {
      const li = el(doc, 'li', 'sr-stagekey__item');
      li.appendChild(markNode(doc, r.mark, r.tone));
      li.appendChild(el(doc, 'span', 'sr-stagekey__words', (C.marks && C.marks[r.words]) || r.words));
      list.appendChild(li);
    }
    root.dataset.stage = stageId;
    root.removeAttribute('data-leaving');
    root.hidden = false;
    seen.add(stageId);
    if (!held) arm(HOLD_MS);
  }

  function check(e) {
    const stageId = e && e.detail && e.detail.worldId ? e.detail.worldId : (ctx.stage ? ctx.stage.worldId : null);
    // Leaving the rung takes its key with it.
    if (!root.hidden && root.dataset.stage !== stageId) hide();
    const rows = keyRows(stageId, isOn);
    const why = whyNot({ stageId, seen: seen.has(stageId), blocked: blocked(), keyed: keyed(), rows: rows.length });
    if (!why) show(stageId, rows);
  }

  close.addEventListener('click', hide);
  // Held while it is being read: the pointer on it, or the focus in it.
  const hold = () => { if (held) return; held = true; if (timer) { win.clearTimeout(timer); timer = 0; remaining = Math.max(2000, remaining - (Date.now() - startedAt)); } };
  const release = () => { if (!held) return; held = false; if (!root.hidden && !fadeTimer) arm(remaining); };
  root.addEventListener('pointerenter', hold);
  root.addEventListener('pointerleave', release);
  root.addEventListener('focusin', hold);
  root.addEventListener('focusout', release);
  // Escape only, on the key itself (heard only while focus is on its close), and never taken from a field (test_search.mjs).
  root.addEventListener('keydown', (ev) => {
    const t = ev.target;
    const tag = t && t.tagName ? String(t.tagName).toUpperCase() : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) return;
    if (ev.key === 'Escape') hide();
  });
  // A trip, a clear screen or the share sheet coming up takes it away; a rung not keyed yet is keyed once they go.
  const onClass = () => {
    if (!root.hidden) { if (blocked()) hide(); return; }
    if (!fadeTimer && !blocked()) check();
  };
  const watch = typeof MutationObserver === 'function' ? new MutationObserver(onClass) : null;
  if (watch) watch.observe(html, { attributes: true, attributeFilter: ['class', 'data-sheet'] });
  win.addEventListener('sr:stage', check);
  check();

  mounted = {
    root,
    check,
    hide,
    destroy() {
      clearTimers();
      win.removeEventListener('sr:stage', check);
      if (watch) watch.disconnect();
      root.remove();
      mounted = null;
    },
  };
  return mounted;
}
