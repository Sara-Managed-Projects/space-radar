// ui/approachlink.js -- a predicted close approach opened from a link: `#approach=<noradA>,<noradB>,<TCA ISO>&r=<metres>`
// (ui/urlstate.js parseApproach, parseRangeM, approachHash). The close-approach alerts (account mail, push, /reminders/)
// and the close-calls rows (ui/opsreentry.js) make these links.
//
// Contract: createApproach(ctx, { scene, note, clearNote, clearKeys }) -> { open(keys), close(), active(), update(), view() }
// Pure, for tests/test_approach_link.mjs: frameKm(sepKm), lineState(clockMs, tcaMs), noteText(words, view), MIN_FRAME_KM,
// AT_TCA_MS, OLD_MS, plus pairEnds(a, b)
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
// holds): the one there is is selected and the note says which number is missing. Neither: the default view, the clock
// at the closest approach and the same note. A malformed link: the keys leave the address, one line says so. Nothing
// throws, and no request is made for a missing object (a later step serves a daily copy of their elements).

import * as THREE from '../../vendor/three.module.min.js';
import { COPY, t, fmt, timeText } from '../copy/en.js';
import '../copy/en.ops.js';
import { parseApproach, parseRangeM, linkInstant } from './urlstate.js';
import { SOCRATES_CREDIT } from '../data/opsdata.js';

export const MIN_FRAME_KM = 50;            // the narrowest frame: both markers and a little of the orbit round them
export const AT_TCA_MS = 60 * 1000;        // within a minute of the closest approach the line is drawn solid
export const OLD_MS = 3 * 86400 * 1000;    // a closest approach more than three days gone: the note says elements move on
const FIND_WAIT_MS = 25000;                // how long a link waits for the layer that may hold its objects
const COLOUR = 0xf2b84b;                   // the close-calls accent (css --sr-warn); one line, one draw call

/** How far out the camera stands, km: four times the separation, never under MIN_FRAME_KM. Pure. */
export function frameKm(sepKm) {
  return Number.isFinite(sepKm) && sepKm > 0 ? Math.max(MIN_FRAME_KM, sepKm * 4) : MIN_FRAME_KM;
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
 * The note's line. `words` is COPY.ops.reentry; `view` { tcaMs, rangeM (or null), missing: [numbers], nowMs, when, metres }
 * where `when` and `metres` format a time and a whole number (passed in so the test needs no locale). Pure.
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

  let view = null; // { a, b, tcaMs, rangeM, recA, recB, primary }
  let seq = 0;

  const say = (text, opts) => { if (typeof note === 'function') note(text, opts); };
  // The note already says it is a close approach, so its button names the source alone: the full credit ran past a
  // 390 px phone's edge. The title keeps the whole credit line.
  const linked = { text: SOCRATES_CREDIT.text.replace(/^[^:]*:\s*/, ''), href: SOCRATES_CREDIT.href, title: SOCRATES_CREDIT.text };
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
      const ends = other ? pairEnds(ctx.positionOfRecord(primary), ctx.positionOfRecord(other)) : null;
      rig.flyTo({ distance: frameKm(ends ? ends.len * unitKm : NaN) / unitKm, ms: 700 });
      if (view && view.primary === primary) view.framed = true; // for the look probe: the frame is set
    };
    requestAnimationFrame(look);
  }

  function showLayer(record) {
    if (!record || !record.layer || typeof ctx.isLayerOn !== 'function' || ctx.isLayerOn(record.layer)) return;
    ctx.setLayerOn(record.layer, true);
    document.dispatchEvent(new CustomEvent('sr:layer-toggle', { detail: { id: record.layer, on: true, handled: true, from: 'link' } }));
  }

  async function open(keys) {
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
    const missing = [!recA ? p.a : null, !recB ? p.b : null].filter(Boolean);
    const primary = recA || recB || null;
    view = { ...p, rangeM, recA, recB, primary };
    const text = noteText(words(), {
      tcaMs: p.tcaMs, rangeM, missing, nowMs: Date.now(),
      when: (ms) => `${timeText.utcLong(ms)}, ${timeText.utcTime(ms)}`, metres: (m) => fmt.int(m),
    });
    say(text, { link: true, hold: true, wrap: true, action: linked });
    if (primary) {
      showLayer(recA); showLayer(recB);
      ctx.select(primary, { fly: true });
      frame(primary, recA && recB ? (primary === recA ? recB : recA) : null);
    } else if (typeof ctx.selected === 'function' && ctx.selected() && typeof ctx.deselect === 'function') {
      ctx.deselect();
    }
    return true;
  }

  function close() {
    seq += 1;
    const was = !!view;
    view = null;
    line.visible = false;
    // The held note goes with the approach (it has no timer of its own: `hold`).
    if (was && typeof clearNote === 'function') clearNote();
  }

  /** Once a frame: the line's two ends where the map puts both objects now, solid only at the closest approach. */
  function update() {
    if (!view) return;
    // The visitor chose something else: the approach is over, and the address stops naming it.
    const chosen = typeof ctx.selected === 'function' ? ctx.selected() : null;
    if (view.primary && chosen && chosen !== view.recA && chosen !== view.recB) { close(); if (clearKeys) clearKeys(['approach', 'r']); return; }
    const ends = view.recA && view.recB ? pairEnds(ctx.positionOfRecord(view.recA), ctx.positionOfRecord(view.recB)) : null;
    if (!ends) { line.visible = false; return; }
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
  }

  return { open, close, update, active: () => !!view, view: () => view };
}
