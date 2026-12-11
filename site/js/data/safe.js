// data/safe.js -- the commercial-safe view: what it leaves out, and whether it is on (legal review 11 Dec 2026).
//
// WHY. Free and paid users may use what they record and save commercially (the creators page; the Ultra commercial
// licence, www.spaceradar.ai/legal/commercial-licence/). A few things the map draws are not cleared for that: ESA's Gaia
// data (CC BY-NC 3.0 IGO) under several deep-sky layers, catalogues that VizieR serves "for scientific use", the SDO
// picture of the Sun (its page grants non-commercial use only), the Rosetta shape models (ESA archive data, no
// commercial grant), the live clouds' Himawari third (JMA terms never recorded), and real astronauts' recorded voices
// (a person's voice in promotion needs their permission). The view switches all of them off at once, so a recording,
// a postcard or a render made with it on holds only what may be used commercially, with the credits its licences ask.
// The evidence for every row: ~/space-radar-handoff/legal-2026-12-11/ultra-commercial-inventory.md §3, §4, §6.
//
// Contract: SAFE (what is left out, by kind), safeOn(), setSafe(on), onSafe(fn) -> unsubscribe, hides(kind, id).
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
  // scene/realmodels.js files: the Rosetta shape models of 67P, Lutetia and Steins.
  modelFiles: Object.freeze(['comet-67p.glb', 'asteroid-lutetia.glb', 'asteroid-steins.glb']),
  // site/data/moments/*.json audio: real astronauts' voices.
  audio: Object.freeze(['audio/a11-landed.m4a', 'audio/a11-small-step.m4a', 'audio/a13-problem-1.m4a', 'audio/a13-problem-2.m4a']),
  // scene/sun.js: SDO's picture of the day. scene/liveclouds.js: the live clouds (the static map shows instead).
  // sky/skyvariables.js: the GCVS brightness curves (VizieR); the stars keep their catalogue brightness.
  sunImage: true,
  liveClouds: true,
  variables: true,
});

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

/** True when the view is on and leaves out `id` of `kind` (a key of SAFE), or all of a boolean kind. Pure but for the state. */
export function hides(kind, id) {
  if (!on) return false;
  const k = SAFE[kind];
  return k === true || (Array.isArray(k) && k.includes(id));
}
