// ui/approachlink.js -- a predicted close approach opened from a link: `#approach=<noradA>,<noradB>,<TCA ISO>&r=<metres>`
// (ui/urlstate.js parseApproach, parseRangeM, approachHash). The close-approach alerts (account mail, push, /reminders/)
// and the close-calls rows (ui/opsreentry.js) make these links.
//
// Contract: createApproach(ctx, { scene, note, clearNote, clearKeys }) -> { open(keys), close(), active(), update(), view() }
// Pure, for tests/test_approach_link.mjs: frameKm(sepKm), lineState(clockMs, tcaMs), noteText(words, view), MIN_FRAME_KM,
// AT_TCA_MS, OLD_MS, plus pairEnds(a, b), clearTop(top, h, left, w, boxes), controlsOf(boxes), tagTop(endY, h, left, w, boxes),
// CONTROL_MAX_PX
//
// WHAT IT DOES. The clock goes to the closest approach and stands still (ui/urlstate.js bootLink at a first load; open()
// here for a link pasted over a running tab). Both objects are looked for by their catalogue number (`sat-<n>`); the one
// found first is selected and the camera framed on it, wide enough that the other is in the picture (frameKm). A thin
// line joins the two. A held note names the time and the miss distance, with the credit linked.
//
// THE NUMBER IS CELESTRAK'S. The miss distance on the note is SOCRATES's own (`r`), never one worked out here: the map
// places both objects from public elements, which can be kilometres off at this scale. So the line is solid only while
// the clock is within AT_TCA_MS of the closest approach; scrubbed or played away from it, it is dashed (lineState).
//
// AN OBJECT THE MAP DOES NOT HAVE (many SOCRATES pairs are a rocket stage or debris, which no layer of real elements
// holds): its elements are asked of the account API's daily copy (GET /elements?n=<a>,<b>, internal elements.py; legal,
// 15 Dec 2026), which only ever sends the catalogue numbers. Placed from them, it has a marker of its own on the overlay
// (no layer holds it, so nothing else draws it), the note gives the elements' epoch and credits CelesTrak, and nothing older
// than MAX_ELEMENT_AGE_MS is placed. Still missing (not in the copy, too old, no answer within ELEMENTS_WAIT_MS): the one
// there is is selected and the note says which number is missing; neither, the default view, the clock at the closest
// approach and the same note. A malformed link: the keys leave the address, one line says so. Nothing throws.

import * as THREE from '../../vendor/three.module.min.js';
import { COPY, t, fmt, timeText } from '../copy/en.js';
import '../copy/en.ops.js';
import { parseApproach, parseRangeM, linkInstant } from './urlstate.js';
import { SOCRATES_CREDIT, ELEMENTS_CREDIT } from '../data/opsdata.js';
import { parseCelestrakGP } from '../data/parsers.js';
import { sunlitState, sunAndEarthScene } from '../scene/shadow.js';

export const MIN_FRAME_KM = 50;            // the narrowest frame: both markers and a little of the orbit round them
export const AT_TCA_MS = 60 * 1000;        // within a minute of the closest approach the line is drawn solid
export const OLD_MS = 3 * 86400 * 1000;    // a closest approach more than three days gone: the note says elements move on
const FIND_WAIT_MS = 25000;                // how long a link waits for the layer that may hold its objects
const COLOUR = 0xff9f43;                   // the map's accent (css --sr-ember), as the selection's leader; one draw call
const DIM_ORBIT = 0.18;                    // the selection's orbit line, dimmed while the pair is the subject (it is 0.55)
const TAG_GAP_PX = 10;                     // the other object's tag, this far right of and above its place
export const ELEMENTS_URL = 'https://account.spaceradar.ai/v1/api/elements';
export const ELEMENTS_WAIT_MS = 6000;      // how long a link waits for the elements of an object it does not have
export const MAX_ELEMENT_AGE_MS = 72 * 3600 * 1000; // never placed from elements older than this (legal, 15 Dec 2026)

/**
 * Records for catalogue numbers the map does not have, from the account API's daily copy, or [] (no answer, a 404, too
 * old). Only the numbers go out: no cookie, no account. Each record is marked `meta.linked` and has no layer (none holds it).
 */
export async function fetchElements(numbers, { fetchFn = typeof fetch === 'function' ? fetch : null, nowMs = Date.now(), waitMs = ELEMENTS_WAIT_MS } = {}) {
  const ns = (Array.isArray(numbers) ? numbers : []).filter((n) => Number.isInteger(n) && n > 0).slice(0, 2);
  if (!ns.length || typeof fetchFn !== 'function') return [];
  const abort = typeof AbortController === 'function' ? new AbortController() : null;
  const timer = abort ? setTimeout(() => abort.abort(), waitMs) : 0;
  try {
    const res = await fetchFn(`${ELEMENTS_URL}?n=${ns.join(',')}`, { credentials: 'omit', mode: 'cors', signal: abort ? abort.signal : undefined });
    if (!res || !res.ok) return [];
    const body = await res.json();
    const rows = body && Array.isArray(body.elements) ? body.elements : [];
    return parseCelestrakGP(rows, { source: 'celestrak-elements' })
      .filter((r) => ns.includes(r.meta && r.meta.catalogueNumber) && Number.isFinite(r.epoch) && nowMs - r.epoch <= MAX_ELEMENT_AGE_MS)
      .map((r) => Object.assign(r, { layer: null, meta: Object.assign(r.meta, { linked: true }) }));
  } catch {
    return [];
  } finally {
    if (timer) clearTimeout(timer);
  }
}

/**
 * How far out the camera stands, km: `times` the separation (four; eight on a phone, whose clear band above the note is a
 * fifth of the screen), never under MIN_FRAME_KM. Pure.
 */
export function frameKm(sepKm, times = 4) {
  return Number.isFinite(sepKm) && sepKm > 0 ? Math.max(MIN_FRAME_KM, sepKm * times) : MIN_FRAME_KM;
}

/** The middle of two scene positions, or the one there is. Pure. */
export function midpoint(a, b) {
  if (!a) return b || null;
  if (!b) return a;
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, z: (a.z + b.z) / 2 };
}

/** 'solid' at the closest approach (within AT_TCA_MS), 'dashed' anywhere else. Pure. */
export function lineState(clockMs, tcaMs) {
  return Number.isFinite(clockMs) && Number.isFinite(tcaMs) && Math.abs(clockMs - tcaMs) <= AT_TCA_MS ? 'solid' : 'dashed';
}

/** The two ends of the line, or null when either position is missing or they coincide. Pure. */
export function pairEnds(a, b) {
  if (!a || !b) return null;
  const len = Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z);
  if (!(len > 0) || !Number.isFinite(len)) return null;
  return { a: { x: a.x, y: a.y, z: a.z }, b: { x: b.x, y: b.y, z: b.z }, len };
}

/**
 * `top`, or, where a tag `h` tall spanning `left`..`left + w` would lie there on one of `boxes` ({left, top, right,
 * bottom}: the floating controls at the top of the screen), the first place under them it touches none. Pure.
 */
export function clearTop(top, h, left, w, boxes = []) {
  const hits = (y) => (boxes || []).filter((b) => b && left < b.right && left + w > b.left && y < b.bottom && y + h > b.top);
  let y = top;
  for (let i = 0; i < 4; i++) {
    const on = hits(y);
    if (!on.length) return y;
    y = Math.max(...on.map((b) => b.bottom)) + TAG_GAP_PX;
  }
  return y;
}

export const CONTROL_MAX_PX = 80;          // a box this tall or less is a control a tag keeps off; taller is a panel

/** The boxes that are controls (the time line, Back, the search row), not panels (the card, the note). Pure. */
export function controlsOf(boxes = []) {
  return (boxes || []).filter((b) => b && b.bottom - b.top <= CONTROL_MAX_PX);
}

/**
 * The top edge, in px, of the other object's tag for an end at `endY`: TAG_GAP_PX above it, or, where that lies on a
 * control (on a phone the time line and Back sat on "SL-3 R/B", 15 Dec), below the end and clear of the controls.
 * Panels do not count: the first fix pushed the tag under the card, off the screen. Pure.
 */
export function tagTop(endY, h, left, w, boxes = []) {
  const controls = controlsOf(boxes);
  const above = endY - TAG_GAP_PX - h;
  return clearTop(above, h, left, w, controls) === above ? above : clearTop(endY + TAG_GAP_PX, h, left, w, controls);
}

/**
 * Is `p` hidden from `eye` by a sphere (`centre`, `radius`): does the segment eye -> p pass through it? All in one frame. Pure.
 * The pair's overlay is drawn over the canvas, so it hides itself when the Earth is in front, as the 3D line is.
 */
export function behindSphere(eye, p, centre, radius) {
  if (!eye || !p || !centre || !(radius > 0)) return false;
  const dx = p.x - eye.x, dy = p.y - eye.y, dz = p.z - eye.z;
  const len2 = dx * dx + dy * dy + dz * dz;
  if (!(len2 > 0)) return false;
  const cx = centre.x - eye.x, cy = centre.y - eye.y, cz = centre.z - eye.z;
  const along = Math.max(0, Math.min(1, (cx * dx + cy * dy + cz * dz) / len2));
  const qx = eye.x + dx * along - centre.x, qy = eye.y + dy * along - centre.y, qz = eye.z + dz * along - centre.z;
  return qx * qx + qy * qy + qz * qz < radius * radius;
}

/**
 * The note's line. `words` is COPY.ops.reentry; `view` { tcaMs, rangeM (or null), missing: [numbers], nowMs, when, metres,
 * linked: [{ n, epochMs }] } where `when` and `metres` format a time and a whole number (passed in so the test needs no
 * locale), and `linked` are the objects placed from the elements copy, whose epoch is said. Pure.
 */
export function noteText(words, view) {
  const w = words || {};
  const v = view || {};
  const when = v.when(v.tcaMs);
  let line = Number.isFinite(v.rangeM) ? t(w.approachNote, { when, m: v.metres(v.rangeM) }) : t(w.approachNoteNoRange, { when });
  const missing = Array.isArray(v.missing) ? v.missing : [];
  if (missing.length === 1) line = `${t(w.approachMissing, { n: missing[0] })} ${line}`;
  else if (missing.length > 1) line = `${w.approachNone} ${line}`;
  // Both drawn: their places are the public elements', not SOCRATES's (they can be kilometres apart at its 300 m).
  else line = `${line} ${w.approachDrawn}`;
  // Both in Earth's shadow at the closest approach: why the station is dark. Said, never brightened.
  if (!missing.length && v.shadow) line = `${line} ${w.approachShadow}`;
  for (const l of Array.isArray(v.linked) ? v.linked : []) line = `${line} ${t(w.approachEpoch, { n: l.n, when: (v.epochWhen || v.when)(l.epochMs) })}`;
  if (Number.isFinite(v.nowMs) && v.nowMs - v.tcaMs > OLD_MS) line = `${line} ${w.approachOld}`;
  return line;
}

export function createApproach(ctx, { scene, note, clearNote, clearKeys } = {}) {
  const words = () => (COPY.ops && COPY.ops.reentry) || {};
  const positions = new Float32Array(6);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const solid = new THREE.LineBasicMaterial({ color: COLOUR, transparent: true, opacity: 0.95, depthWrite: false });
  const dashed = new THREE.LineDashedMaterial({ color: COLOUR, transparent: true, opacity: 0.8, depthWrite: false, dashSize: 1, gapSize: 1 });
  const line = new THREE.Line(geometry, solid);
  line.name = 'approach-line';
  line.frustumCulled = false;
  line.renderOrder = 2;
  line.visible = false;
  (scene || ctx.scene).add(line);

  let view = null; // { a, b, tcaMs, rangeM, recA, recB, primary, other }

  // THE OVERLAY (the lead's review of the first pictures, 15 Dec: "nothing names SL-3 R/B or says which line is the
  // pair"). A WebGL line is one pixel wide, so the pair's line is drawn again over the canvas, 2 px in the accent, with
  // the other object's name at its end and SOCRATES's miss distance at its middle. aria-hidden: the note says it all.
  const doc = typeof document !== 'undefined' ? document : null;
  let overlay = null;
  if (doc && typeof doc.createElement === 'function' && typeof doc.createElementNS === 'function') {
    overlay = doc.createElement('div');
    overlay.className = 'sr-appr sr-hud-keep';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.hidden = true;
    const NS = 'http://www.w3.org/2000/svg';
    const svg = doc.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'sr-appr__svg');
    const seg = doc.createElementNS(NS, 'line');
    seg.setAttribute('class', 'sr-appr__line');
    svg.appendChild(seg);
    // The marker of an object placed from the elements copy: no layer draws it (one per end, shown only for such an end).
    const dots = [0, 1].map(() => {
      const c = doc.createElementNS(NS, 'circle');
      c.setAttribute('class', 'sr-appr__dot');
      c.setAttribute('r', '5');
      svg.appendChild(c);
      return c;
    });
    overlay.appendChild(svg);
    const other = doc.createElement('div');
    other.className = 'sr-appr__tag';
    const range = doc.createElement('div');
    range.className = 'sr-appr__tag sr-appr__tag--range sr-num';
    overlay.appendChild(other);
    overlay.appendChild(range);
    overlay.parts = { svg, seg, other, range, dots };
    (doc.body || doc.documentElement).appendChild(overlay);
  }
  const _pa = new THREE.Vector3();
  const _pb = new THREE.Vector3();
  let orbitWas = null;
  function dimOrbit(on) {
    const m = ctx.orbitLine && ctx.orbitLine.line && ctx.orbitLine.line.material;
    if (!m) return;
    if (on && orbitWas === null) { orbitWas = m.opacity; m.opacity = DIM_ORBIT; }
    else if (!on && orbitWas !== null) { m.opacity = orbitWas; orbitWas = null; }
  }
  function hideOverlay() { if (overlay) overlay.hidden = true; }
  /** Screen px of a scene point in the canvas, or null behind the eye or the Earth. */
  function toScreen(pos, out, rect, earth) {
    const cam = ctx.camera;
    if (!cam || !pos) return null;
    if (earth && behindSphere(cam.position, pos, earth.earth, earth.radius)) return null;
    out.set(pos.x, pos.y, pos.z).project(cam);
    if (!(out.z < 1) || !Number.isFinite(out.x)) return null;
    return { x: rect.left + (out.x + 1) / 2 * rect.width, y: rect.top + (1 - out.y) / 2 * rect.height };
  }
  /** The floating controls a tag must not cover: the search row, the time line, Back and the other chips at the top. */
  function floatBoxes() {
    if (!doc || typeof doc.querySelectorAll !== 'function') return [];
    const out = [];
    for (const e of doc.querySelectorAll('.sr-float, .sr-top__search')) {
      if (e.closest && e.closest('.sr-appr')) continue;
      const r = e.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) out.push({ left: r.left, top: r.top, right: r.right, bottom: r.bottom });
    }
    return out;
  }
  function drawOverlay(ends, state) {
    if (!overlay || !view || !view.other) { hideOverlay(); return; }
    const canvas = ctx.renderer && ctx.renderer.domElement;
    const rect = canvas && canvas.getBoundingClientRect ? canvas.getBoundingClientRect() : null;
    if (!rect || !(rect.width > 0)) { hideOverlay(); return; }
    const earth = sunAndEarthScene(ctx.clock ? ctx.clock.now() : NaN);
    const pa = toScreen(ends.a, _pa, rect, earth);
    const pb = toScreen(ends.b, _pb, rect, earth);
    if (!pa || !pb) { hideOverlay(); return; }
    const { svg, seg, other, range, dots } = overlay.parts;
    seg.setAttribute('x1', pa.x.toFixed(1)); seg.setAttribute('y1', pa.y.toFixed(1));
    seg.setAttribute('x2', pb.x.toFixed(1)); seg.setAttribute('y2', pb.y.toFixed(1));
    [[view.recA, pa], [view.recB, pb]].forEach(([rec, p], i) => {
      const on = !!(rec && rec.meta && rec.meta.linked);
      if (on) { dots[i].setAttribute('cx', p.x.toFixed(1)); dots[i].setAttribute('cy', p.y.toFixed(1)); }
      dots[i].toggleAttribute('hidden', !on);
    });
    seg.toggleAttribute('data-dashed', state === 'dashed');
    // The other object's end: which end is it depends on which was found first (recA or recB is the primary).
    const end = view.other === view.recB ? pb : pa;
    const w = words();
    const name = t(w.approachOther, { name: view.other.name || '', n: view.other === view.recB ? view.b : view.a });
    if (other.textContent !== name) other.textContent = name;
    // Right of its end, or left of it where the right would run off the screen (a 390 px phone cut "12465"), never past
    // either edge.
    const tw = other.offsetWidth || 0;
    const edge = TAG_GAP_PX;
    let x = end.x + TAG_GAP_PX;
    if (x + tw > innerWidth - edge) x = end.x - TAG_GAP_PX - tw;
    x = Math.max(edge, Math.min(x, innerWidth - edge - tw));
    // Above its end, unless that lies on a floating control (on a phone the time line and Back sat on "SL-3 R/B"): then below.
    const boxes = floatBoxes();
    const th = other.offsetHeight || 0;
    const ty = Math.min(tagTop(end.y, th, x, tw, boxes), innerHeight - th - TAG_GAP_PX);
    other.style.transform = `translate3d(${x.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
    // SOCRATES's number belongs to the closest approach: away from it (the dashed line) the tag goes.
    const showRange = state === 'solid' && Number.isFinite(view.rangeM);
    range.hidden = !showRange;
    if (showRange) {
      const m = t(w.approachRange, { m: fmt.int(view.rangeM) });
      if (range.textContent !== m) range.textContent = m;
      // At the line's middle; moved down where it would sit on a control, never off the screen.
      const rw = range.offsetWidth || 0, rh = range.offsetHeight || 0;
      const mx = (pa.x + pb.x) / 2, my = (pa.y + pb.y) / 2;
      const ry = Math.min(clearTop(my - rh / 2, rh, mx - rw / 2, rw, controlsOf(boxes)), innerHeight - rh - TAG_GAP_PX);
      range.style.transform = `translate3d(${(mx - rw / 2).toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
    }
    overlay.hidden = false;
  }
  let seq = 0;

  const say = (text, opts) => { if (typeof note === 'function') note(text, opts); };
  // The note already says it is a close approach, so its button names the source alone: the full credit ran past a
  // 390 px phone's edge. The title keeps the whole credit line.
  const linked = { text: SOCRATES_CREDIT.text.replace(/^[^:]*:\s*/, ''), href: SOCRATES_CREDIT.href, title: SOCRATES_CREDIT.text };
  // An object placed from the elements copy: CelesTrak's credit beside SOCRATES's (legal, 15 Dec 2026), named the same way.
  const elementsCredit = { text: ELEMENTS_CREDIT.text.replace(/^[^:]*:\s*/, ''), href: ELEMENTS_CREDIT.href, title: ELEMENTS_CREDIT.text };
  const SOCRATES_SHORT = SOCRATES_CREDIT.text.replace(/^.*CelesTrak\s+/, '').replace(/\s*\(.*$/, ''); // "SOCRATES Plus"
  const ELEMENTS_SHORT = ELEMENTS_CREDIT.text.replace(/:.*$/, ''); // "Orbital data"
  const findRec = (n) => (typeof ctx.recordById === 'function' ? ctx.recordById(`sat-${n}`) : null);

  /** The layer that may still hold a working satellite: CelesTrak's active group, loaded only when something asks. */
  function loadActive() {
    const layer = (ctx.layers || []).find((l) => l && l.id === 'active');
    if (!layer || !layer.deferred || typeof ctx.loadLayerNow !== 'function') return Promise.resolve();
    return Promise.race([ctx.loadLayerNow(layer), new Promise((resolve) => setTimeout(resolve, FIND_WAIT_MS))]).catch(() => {});
  }

  function frame(primary, other) {
    // One object drawn: select's own flight frames it, as any selection is framed.
    if (!other) return;
    const rig = ctx.cameraRig;
    if (!rig || typeof rig.flyTo !== 'function' || typeof requestAnimationFrame !== 'function') return;
    const unitKm = ctx.stage && ctx.stage.unitKm ? ctx.stage.unitKm : 1;
    const began = performance.now();
    let quiet = 0;
    let flew = false;
    const look = () => {
      // After select's own flight, as main.js applyCam waits: a pose set mid-flight is undone by it. That flight may not have
      // begun on the first frames (seen on a runner: framed at 87 km, then select's flight took the camera to 1 393 km),
      // so the frame waits to see it fly, or for 1.5 s, before counting quiet frames.
      const flying = !!(rig.state && rig.state.flying);
      flew = flew || flying;
      quiet = flying ? 0 : quiet + 1;
      const waited = performance.now() - began;
      if ((quiet < 3 || (!flew && waited < 1500)) && waited < 15000) { requestAnimationFrame(look); return; }
      if (!view || view.anchor !== primary) return;
      // The visitor chose something meanwhile: theirs stands (update() closes the approach on the next frame).
      if (typeof ctx.selected === 'function' && (ctx.selected() || null) !== view.primary) return;
      const ends = pairEnds(ctx.positionOfRecord(primary), ctx.positionOfRecord(other));
      // The camera follows the pair's middle, not the selection: centred on the station, the other end ran under the note
      // (the lead's review of the second pictures, 15 Dec). Played on, the middle moves with both.
      if (typeof rig.follow === 'function') rig.follow(() => midpoint(ctx.positionOfRecord(primary), ctx.positionOfRecord(other)));
      const phone = typeof innerWidth === 'number' && innerWidth < 600;
      rig.flyTo({ distance: frameKm(ends ? ends.len * unitKm : NaN, phone ? 8 : 4) / unitKm, ms: 700 });
      if (view && view.anchor === primary) view.framed = true; // for the look probe: the frame is set
    };
    requestAnimationFrame(look);
  }

  function showLayer(record) {
    if (!record || !record.layer || typeof ctx.isLayerOn !== 'function' || ctx.isLayerOn(record.layer)) return;
    ctx.setLayerOn(record.layer, true);
    document.dispatchEvent(new CustomEvent('sr:layer-toggle', { detail: { id: record.layer, on: true, handled: true, from: 'link' } }));
  }

  let opening = 0; // opens still waiting for a layer or the elements copy: a link taken away meanwhile closes them
  async function open(keys) {
    opening += 1;
    try { return await openNow(keys); } finally { opening -= 1; }
  }

  async function openNow(keys) {
    const mine = ++seq;
    const p = parseApproach(keys && keys.approach);
    if (!p) { close(); say(words().approachBad, { link: true }); if (clearKeys) clearKeys(['approach', 'r']); return false; }
    const rangeM = parseRangeM(keys.r);
    const clock = ctx.clock;
    // At the closest approach, or at the link's own `t` beside it (the app writes the clock into the address, so Back to an
    // approach the visitor scrubbed from carries one). Applied here as well as at boot: a link pasted over a running tab
    // or Back never reaches bootLink, and main.js's hashchange returns before linkChange for an approach.
    if (clock) {
      const own = linkInstant(keys.t);
      clock.goTo(own && !own.clamped ? own.ms : p.tcaMs);
      if (typeof clock.setPaused === 'function') clock.setPaused(true);
    }
    const chosenBefore = typeof ctx.selected === 'function' ? ctx.selected() : null;
    let recA = findRec(p.a);
    let recB = findRec(p.b);
    if (!recA || !recB) {
      say(COPY.link.finding, { link: true, hold: true });
      await loadActive();
      if (mine !== seq) return false;
      // The visitor chose something while the layer loaded: theirs stands, and the approach is not opened over it.
      const chosenNow = typeof ctx.selected === 'function' ? ctx.selected() : null;
      if (chosenNow !== chosenBefore) { close(); if (clearKeys) clearKeys(['approach', 'r']); return false; }
      recA = recA || findRec(p.a);
      recB = recB || findRec(p.b);
    }
    // The catalogue's record is the one selected; an object it lacks comes from the elements copy (only the numbers go out).
    const primary = recA || recB || null;
    if (!recA || !recB) {
      const got = await fetchElements([!recA ? p.a : null, !recB ? p.b : null].filter(Boolean));
      if (mine !== seq) return false;
      const chosenNow = typeof ctx.selected === 'function' ? ctx.selected() : null;
      if (chosenNow !== chosenBefore) { close(); if (clearKeys) clearKeys(['approach', 'r']); return false; }
      const of = (n) => got.find((r) => r.meta.catalogueNumber === n) || null;
      // Placed only as a pair: one object from the copy with the other still missing would be "placed" with nothing
      // drawing it (no layer, no line), so the note names the missing one as before.
      if ((recA || of(p.a)) && (recB || of(p.b))) {
        recA = recA || of(p.a);
        recB = recB || of(p.b);
      }
    }
    const missing = [!recA ? p.a : null, !recB ? p.b : null].filter(Boolean);
    const linkedRecs = [recA, recB].filter((r) => r && r.meta && r.meta.linked);
    // The other end: the one that is not the selection (recB when both came from the copy and nothing is selected).
    const otherRec = recA && recB ? (primary === recB ? recA : recB) : null;
    // Both from the copy: nothing is selected; the camera frames the pair from its first object.
    const anchor = primary || (otherRec ? recA : null);
    releaseFollow(view); // a pair from the copy that this link replaces: its follow goes with it
    view = { ...p, rangeM, recA, recB, primary, other: otherRec, anchor };
    const dark = (r) => { try { return sunlitState(r, p.tcaMs) === 'shadow'; } catch { return false; } };
    const text = noteText(words(), {
      tcaMs: p.tcaMs, rangeM, missing, nowMs: Date.now(), shadow: !!(recA && recB && dark(recA) && dark(recB)),
      when: (ms) => `${timeText.utcLong(ms)}, ${timeText.utcTime(ms)}`, metres: (m) => fmt.int(m),
      linked: linkedRecs.map((r) => ({ n: r.meta.catalogueNumber, epochMs: r.epoch })),
      epochWhen: (ms) => `${timeText.utcDay(ms)} ${timeText.utcHm(ms)} UTC`,
    });
    // Two credits: short labels, so both sit on one row of a 390 px phone (the first pictures stacked them and the note
    // covered the pair); each title keeps the whole credit, and the note's words name CelesTrak in both sentences.
    if (linkedRecs.length) say(text, { link: true, hold: true, wrap: true, action: { ...linked, text: SOCRATES_SHORT }, action2: { ...elementsCredit, text: ELEMENTS_SHORT } });
    else say(text, { link: true, hold: true, wrap: true, action: linked });
    if (primary) {
      showLayer(recA); showLayer(recB);
      ctx.select(primary, { fly: true });
      dimOrbit(!!otherRec);
      frame(primary, otherRec);
    } else {
      if (typeof ctx.selected === 'function' && ctx.selected() && typeof ctx.deselect === 'function') ctx.deselect();
      if (anchor) frame(anchor, view.other);
    }
    return true;
  }

  /** Both came from the copy (nothing selected): the camera followed their middle; it stops with the pair. */
  function releaseFollow(v) {
    const rig = ctx.cameraRig;
    if (v && v.other && !v.primary && rig && typeof rig.stopFollow === 'function'
      && !(typeof ctx.selected === 'function' && ctx.selected())) rig.stopFollow();
  }

  function close() {
    seq += 1;
    const was = !!view;
    // The camera followed the pair's middle: back to the selection's own follow while it is still chosen.
    const rig = ctx.cameraRig;
    if (view && view.other && view.primary && rig && typeof rig.follow === 'function' && typeof ctx.selected === 'function'
      && ctx.selected() === view.primary) {
      const keep = view.primary;
      rig.follow(() => ctx.positionOfRecord(keep));
    } else releaseFollow(view);
    view = null;
    line.visible = false;
    hideOverlay();
    dimOrbit(false);
    // The held note goes with the approach (it has no timer of its own: `hold`).
    if (was && typeof clearNote === 'function') clearNote();
  }

  /** Once a frame: the line's two ends where the map puts both objects now, solid only at the closest approach. */
  function update() {
    if (!view) return;
    // The visitor chose something else: the approach is over, and the address stops naming it.
    const chosen = typeof ctx.selected === 'function' ? ctx.selected() : null;
    // (Neither object found: nothing was chosen for the approach, so a choice leaves its note alone, as before.)
    if ((view.primary || view.anchor) && chosen && chosen !== view.recA && chosen !== view.recB) { close(); if (clearKeys) clearKeys(['approach', 'r']); return; }
    const ends = view.recA && view.recB ? pairEnds(ctx.positionOfRecord(view.recA), ctx.positionOfRecord(view.recB)) : null;
    if (!ends) { line.visible = false; hideOverlay(); return; }
    positions[0] = ends.a.x; positions[1] = ends.a.y; positions[2] = ends.a.z;
    positions[3] = ends.b.x; positions[4] = ends.b.y; positions[5] = ends.b.z;
    geometry.attributes.position.needsUpdate = true;
    const state = lineState(ctx.clock ? ctx.clock.now() : NaN, view.tcaMs);
    const material = state === 'solid' ? solid : dashed;
    if (line.material !== material) line.material = material;
    if (state === 'dashed') {
      dashed.dashSize = ends.len / 12;
      dashed.gapSize = ends.len / 12;
      line.computeLineDistances();
    }
    line.visible = true;
    drawOverlay(ends, state);
  }

  return { open, close, update, active: () => !!view || opening > 0, view: () => view };
}
