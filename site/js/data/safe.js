// data/safe.js -- the commercial-safe view: what it leaves out, and whether it is on (legal review 11 Dec 2026).
//
// WHY. Free and paid users may use what they record and save commercially (the creators page; the Ultra commercial
// licence, www.spaceradar.ai/legal/commercial-licence/). A few things the map draws are not cleared for that: ESA's Gaia
// data (CC BY-NC 3.0 IGO) under several deep-sky layers, catalogues that VizieR serves "for scientific use", the SDO
// picture of the Sun (its page grants non-commercial use only), any model file not cleared for paid use (none since the
// Rosetta shape models were replaced on 22 Dec 2026), the live clouds' Himawari third (JMA terms never recorded), and real astronauts' recorded voices
// (a person's voice in promotion needs their permission). The view switches all of them off at once, so a recording,
// a postcard or a render made with it on holds only what may be used commercially, with the credits its licences ask.
// The evidence for every row: ~/space-radar-handoff/legal-2026-12-11/ultra-commercial-inventory.md §3, §4, §6.
//
// GAIA HOLD (13 Dec 2026). ESA distributes Gaia data under CC BY-NC 3.0 IGO and asks commercial users to write first
// (https://www.cosmos.esa.int/web/esdc/terms-and-conditions: use that "directly or indirectly generates a financial gain").
// The map is free but the project sells plans, so the Gaia-derived layers below are held OFF on every surface, safe view
// or not, until ESA answers. GAIA_HOLD lists them; held(kind, id) says whether one is held; hides() is true for a held
// item whether the safe view is on or off. To lift the hold for a layer, remove it from GAIA_HOLD (and the row
// registry/asset_sources.yaml esa-gaia `hold:`), with ESA's written answer. While held, the layers' data files are kept
// in the internal repository, not in this one; lifting puts a layer's files back in site/data/deep/. The note: side-session-notes
// gaia-licence-2026-12-13.md (legal). AT-HYG (the stars' Gaia DR3 distances) is not held: it ships under its own
// CC BY-SA 4.0 licence and is named in the same request to ESA.
//
// Contract: SAFE (what is left out, by kind), GAIA_HOLD, held(kind, id), safeOn(), setSafe(on), onSafe(fn) -> unsubscribe,
// hides(kind, id), EXPORT_KINDS, holdExport() -> release, exportHeld().
// Nothing here imports anything: the scene modules that read it stay on their own load path. Never stored: a page
// opens with it off unless its address says ?safe=1 (a render job, a creator's bookmark).

export const SAFE = Object.freeze({
  // scene/deep/deepsky.js layer ids: 'clusters' (Gaia DR3/EDR3 members of open and globular clusters), 'localdust'
  // (built from Gaia DR3), 'localvolume', 'galclusters', 'magellanic' (VizieR, scientific use).
  deep: Object.freeze(['clusters', 'localdust', 'localvolume', 'galclusters', 'magellanic']),
  // scene/deep/heroes.js: the Magellanic Clouds' disc light is Gaia DR3 star counts.
  heroes: Object.freeze(['lmc', 'smc']),
  // scene/deep/catalogue.js: the second file, Hunt & Reffert's Gaia-only open clusters.
  catalogueParts: Object.freeze(['catalogue-oc']),
  // What to show (registry/layers.yaml): Launch Library 2 publishes no licence.
  layers: Object.freeze(['launches']),
  // scene/realmodels.js files whose registry row says `paid_ok: false` (scripts/check_registry.py holds the two equal). Empty since
  // 2026-12-22: the Rosetta shape models of 67P, Lutetia and Steins, the three there were, gave way to DAMIT's and a form of ours.
  modelFiles: Object.freeze([]),
  // site/data/moments/*.json audio: real astronauts' voices.
  audio: Object.freeze(['audio/a11-landed.m4a', 'audio/a11-small-step.m4a', 'audio/a13-problem-1.m4a', 'audio/a13-problem-2.m4a']),
  // scene/sun.js: SDO's picture of the day. scene/liveclouds.js: the live clouds (the static map shows instead).
  // sky/skyvariables.js: the GCVS brightness curves (VizieR); the stars keep their catalogue brightness.
  sunImage: true,
  liveClouds: true,
  variables: true,
});

/** Held off on every surface until ESA answers (see GAIA HOLD above). Each id is also in SAFE. */
export const GAIA_HOLD = Object.freeze({
  deep: Object.freeze(['clusters', 'localdust']),      // Gaia DR3/EDR3 members of open and globular clusters; the local 3D dust
  heroes: Object.freeze(['lmc', 'smc']),               // the Magellanic Clouds' disc light, counted from Gaia DR3
  catalogueParts: Object.freeze(['catalogue-oc']),     // Hunt & Reffert's Gaia-only open clusters (file kept in the internal repository while held)
});

/** Whether `id` of `kind` is held off for every visitor (GAIA_HOLD). */
export function held(kind, id) {
  const k = GAIA_HOLD[kind];
  return Array.isArray(k) && k.includes(id);
}

let on = false;
const subs = new Set();
try { on = typeof location !== 'undefined' && new URLSearchParams(location.search).get('safe') === '1'; } catch { on = false; }

/** Whether the commercial-safe view is on. */
export function safeOn() { return on; }

/** Turn it on or off; tells every subscriber and fires `sr:safe` on window with {on}. */
export function setSafe(value) {
  const next = !!value;
  if (next === on) return on;
  on = next;
  for (const fn of subs) { try { fn(on); } catch (e) { console.warn('safe: a subscriber failed', e); } }
  try { if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('sr:safe', { detail: { on } })); } catch { /* no window in a test */ }
  return on;
}

/** Call `fn(on)` on every change; returns the way to stop. */
export function onSafe(fn) { subs.add(fn); return () => subs.delete(fn); }

/** True when `id` of `kind` is held (GAIA_HOLD, always), or when the view is on and leaves it out (a key of SAFE), or all of
 *  a boolean kind. Pure but for the state. */
export function hides(kind, id) {
  if (held(kind, id)) return true;
  if (exportHolds > 0 && EXPORT_KINDS.includes(kind)) { const k = SAFE[kind]; if (Array.isArray(k) && k.includes(id)) return true; }
  if (!on) return false;
  const k = SAFE[kind];
  return k === true || (Array.isArray(k) && k.includes(id));
}

// THE EXPORT HOLD (22 Dec 2026, the owner's licence rule). A Pro or Ultra export (the 4K clip, the timelapse, the print
// poster: srMap.record.start and srMap.picture, ui/mapapi.js) may draw a model only when its file is ours or under a licence
// that allows commercial use (registry/models.yaml `paid_ok:`, derived by scripts/model_licence.py). SAFE.modelFiles is
// exactly the files whose row says `paid_ok: false` (scripts/check_registry.py holds the two equal), and while an export
// runs they are left out whether the safe view is on or not. holdExport() -> release(); several may overlap.
export const EXPORT_KINDS = Object.freeze(['modelFiles']);
let exportHolds = 0;
export function holdExport() {
  exportHolds += 1;
  let done = false;
  return () => { if (!done) { done = true; exportHolds = Math.max(0, exportHolds - 1); } };
}
/** Whether an export is running (holdExport() not yet released). */
export function exportHeld() { return exportHolds > 0; }
