// scene/starnames.js -- the named stars as records, without what draws them (the boot graph's room, 2026-12-01).
//
//   createStarNames(opts) -> { load, onLoad, records, rows, byIndex }     recordsFromNames(rows), starRecord(...)
//
// Search, the labels and the card work from these 3 400 records, which come after the first visit (main.js OFF THE FIRST
// VISIT); the 109 389 points are drawn from a rung of the ladder only, so scene/stars3d.js is fetched when they first
// could be seen (scene/late.js) and takes this list as it finds it. It re-exports what it used to hold.

import { STARS_NOTABLE } from '../data/starsnotable.js';
import { EXOTICS } from '../data/exotics.js';

export const LY_KM = 9460730472580.8;
/**
 * How many named stars data/stars3d.names.json holds (scripts/build-stars3d.py), shipped here so the
 * Stars layer can state its number before the file has loaded (main.js OFF THE FIRST VISIT).
 * tests/test_stars3d.mjs holds it to the file: rebuild one, update the other.
 */
export const NAMED_STARS = 3390;
/** The Sun's nominal radius and effective temperature (IAU 2015 B3). */
export const SUN_RADIUS_KM = 695700;
export const SUN_TEFF_K = 5772;
const SUN_INERTIAL = 'sun-inertial';

// FAMOUS STARS (registry/stars-notable.yaml, 2026-09-22). No star record carried `meta.why`, so
// ui/labels.js named a star on the ladder only once it was selected, and a card for Vega said what
// any star's card says. A row keys on the HIP number the record id is built from; the one star with
// no HIP number (Wolf 359) keys on its exact proper name, which check_registry.py proves is unique.
const FAMOUS_BY_HIP = new Map(STARS_NOTABLE.filter((s) => s.hip).map((s) => [s.hip, s]));
const FAMOUS_BY_PROPER = new Map(STARS_NOTABLE.filter((s) => !s.hip && s.proper).map((s) => [s.proper, s]));

// A fact sheet of registry/exotics.yaml that is a star with a `hip:` (Betelgeuse): its distance range and note replace HYG's one
// Hipparcos distance on the star's own record, so a search for the name and the exotics layer's marker say the same thing (internal #267).
const EXOTIC_STAR_BY_HIP = new Map(EXOTICS.filter((x) => x.kind === 'star' && x.hip).map((x) => [x.hip, x]));

/** The registry row for a names-file row, or null. */
function famousRow(proper, hip) {
  if (hip) return FAMOUS_BY_HIP.get(hip) || null;
  return proper ? FAMOUS_BY_PROPER.get(proper) || null : null;
}

/** One record per named star, from the names file. Exported for the test and for search. */
export function recordsFromNames(rows) {
  const out = [];
  for (const r of Array.isArray(rows) ? rows : []) {
    const [idx, proper, bayer, flam, hip, spect, distLy, mag, lum, x, y, z, iau] = r; // 0079 r15-a45: the IAU's name, joined in by data/a45.js withIauNames
    if (!Number.isFinite(x)) continue;
    const catalogueName = proper || (iau && iau.name) || bayer || flam || (hip ? `HIP ${hip}` : null); // 0079 r15-a45
    if (!catalogueName) continue;
    const famous = famousRow(proper, hip);
    // The name a person uses wins over the names file's (Tau Ceti over "τ Cet", Alpha Centauri A
    // over Rigil Kentaurus): search lists record.name and the label and card print it. The file's
    // own name stays first among the aliases, so "rigil kentaurus" and "ran" still find their star.
    const name = famous && famous.name ? famous.name : catalogueName;
    const aliases = [...new Set([catalogueName, bayer, flam, hip ? `HIP ${hip}` : null, iau ? iau.name : null, iau ? iau.designation : null])].filter((a) => a && a !== name); // 0079 r15-a45: + the IAU's name and designation
    const meta = { hip, spect, distLy, mag, lum, aliases, named: true };
    if (iau) meta.iau = iau; // 0079 r15-a45
    const exotic = hip ? EXOTIC_STAR_BY_HIP.get(hip) : null;
    if (exotic) {
      meta.distLy = exotic.distLy;
      if (exotic.distLyLow != null && exotic.distLyHigh != null) { meta.distLyLow = exotic.distLyLow; meta.distLyHigh = exotic.distLyHigh; }
      if (exotic.distance_note) meta.distanceNote = exotic.distance_note;
      meta.distSource = exotic.source;
      // A star that varies by a magnitude and a half has no three-digit magnitude: the card says "about 0.5, varies".
      if (Array.isArray(exotic.vmag_range) && exotic.vmag != null) { meta.mag = exotic.vmag; meta.magVaries = exotic.vmag_range; }
    }
    if (famous) {
      meta.why = famous.why; meta.whySource = famous.source;
      if (famous.mag != null) meta.mag = famous.mag; // a value the registry corrects (Sirius, internal #311)
      if (famous.spect) meta.spect = famous.spect;
      if (Array.isArray(famous.mag_range)) meta.magVaries = famous.mag_range; // a long-period variable (Mira): no one brightness, no light output from it
      // A width read off an interferometer, with its source (registry/stars-notable.yaml): the card then says "measured".
      if (famous.radius_suns > 0) { meta.measuredRadiusSuns = famous.radius_suns; meta.measuredTeffK = famous.teff_k; meta.widthSource = famous.physical_source; }
    }
    let pos = { x, y, z };
    // Gaia DR3 parallax (registry/stars-notable.yaml, internal #383): HYG's distance for a few near stars is older than DR3. The record takes
    // DR3's, and its position moves along HYG's direction to it, so the card, the page and the selected star agree.
    if (famous && famous.plx_mas > 0) {
      const old = Math.hypot(x, y, z);
      const ly = Math.round(PC_LY_MAS / famous.plx_mas * 100) / 100;
      if (old > 0) pos = { x: x * ly / old, y: y * ly / old, z: z * ly / old };
      meta.distLy = ly;
      meta.distSource = `Gaia DR3 ${famous.gaia_dr3}, parallax ${famous.plx_mas} ± ${famous.plx_err_mas} mas`;
    }
    // A distance a paper gives where HYG's Hipparcos parallax is known to be far off (Mintaka, Alnitak: registry/stars-notable.yaml `dist_ly`): the
    // record takes it, with its error as a range and the paper as its source, and its position moves along HYG's direction to it.
    if (famous && famous.dist_ly > 0 && !(famous.plx_mas > 0)) {
      const old = Math.hypot(x, y, z);
      if (old > 0) pos = { x: x * famous.dist_ly / old, y: y * famous.dist_ly / old, z: z * famous.dist_ly / old };
      if (Number.isFinite(lum) && distLy > 0) meta.lum = lum * (famous.dist_ly / distLy) ** 2; // light output scales with the square of the distance HYG had it at
      meta.distLy = famous.dist_ly;
      if (famous.dist_err_ly > 0) { meta.distLyLow = famous.dist_ly - famous.dist_err_ly; meta.distLyHigh = famous.dist_ly + famous.dist_err_ly; }
      meta.distSource = famous.dist_source;
    }
    out.push(starRecord(idx, name, pos, meta));
  }
  return out;
}

// Light-years per parsec times a parallax in milliarcseconds: distance_ly = 3261.5638 / plx_mas (1 pc = 3.26156378 ly).
const PC_LY_MAS = 3261.5637769;

/** One star's record. */
export function starRecord(idx, name, ly, meta) {
  return {
    id: meta.hip ? `hip-${meta.hip}` : `hyg-${idx}`,
    name,
    klass: 'star',
    layer: 'stars',
    propagator: 'static',
    frame: SUN_INERTIAL,
    pos: { x: ly.x * LY_KM, y: ly.y * LY_KM, z: ly.z * LY_KM },
    cls: 'measured',
    meta: { starIndex: idx, cite: 'HYG Stellar Database v4.4 (CC BY-SA 4.0), Gaia and Hipparcos distances', ...meta },
  };
}

/** A star whose width an interferometer read, as scene/stars3d.js physicalOf answers it before the catalogue is in; else null. Pure. */
export function measuredPhysical(record) {
  const m = record && record.meta;
  return m && m.measuredRadiusSuns > 0 ? { radiusKm: SUN_RADIUS_KM * m.measuredRadiusSuns, teffK: m.measuredTeffK, how: 'measured' } : null;
}

/**
 * The names file, read once. `opts` as scene/stars3d.js createStars3d: `names` another address, or `namesDoc`, `iauDoc`
 * and `unplacedNames` for a test that has read the files itself.
 */
export function createStarNames(opts = {}) {
  const here = typeof import.meta !== 'undefined' ? import.meta.url : undefined;
  const src = { names: opts.names ?? (here ? new URL('../../data/stars3d.names.json', here) : 'data/stars3d.names.json') };
  let namedRows = null;
  let byIndex = new Map(); // 0079 r15-a45: named records by star index (the IAU names a star the binary's name column does not)
  let records = [];
  let landed = () => {}; // scene/stars3d.js, told when the records are in

  // `no-cache` = revalidate against the server (a 304 when unchanged): the files keep their names
  // when a rebuild changes them, so a plain cached copy could be a month stale.
  async function fetchJson(u) { const r = await fetch(String(u), { cache: 'no-cache' }); if (!r.ok) throw new Error(`${u}: HTTP ${r.status}`); return r.json(); }

  /** The named stars, as records: what the layer, search and the card work from. Small file. */
  async function load() {
    if (namedRows) return records;
    const doc = opts.namesDoc || await fetchJson(src.names);
    namedRows = Array.isArray(doc && doc.rows) ? doc.rows : [];
    // 0079 r15-a45: begin -- the IAU Working Group on Star Names' list, joined to the names (data/a45.js); a miss leaves the names as they were
    let noDistance = [];
    try {
      const a45 = await import('../data/a45.js');
      const iauDoc = opts.iauDoc || (opts.namesDoc ? null : await a45.loadIau());
      if (iauDoc) namedRows = a45.withIauNames(namedRows, iauDoc);
      // the 63 named stars HYG has a direction for and no distance (scene/unplaced.js draws the rest): searchable, with no place in space
      const unplacedDoc = opts.unplacedNames || (opts.namesDoc ? null : await a45.loadUnplacedNames());
      if (unplacedDoc) noDistance = a45.unplacedNamedRecords(unplacedDoc);
    } catch (e) { console.warn('stars3d: the IAU names did not load', e); }
    // 0079 r15-a45: end
    records = recordsFromNames(namedRows).concat(noDistance); // 0079 r15-a45
    // The white dwarfs that circle bright stars (registry/star-companions.yaml, the stars-next package): records of their own at their
    // places on their orbits, with the card's words in the page's language. Not in a test's doc-fed load; a miss leaves the names as they were.
    if (!opts.namesDoc) {
      try {
        const [c, d] = await Promise.all([import('./companions.js'), import('../data/starcompanions.js'), import('../copy/en.stars.js')]);
        const { COPY } = await import('../copy/en.js');
        const hosts = new Map(records.map((r) => [r.id, r]));
        const words = (id) => (COPY.companions && COPY.companions[id]) || null;
        records = records.concat(c.companionRecords(d.STAR_COMPANIONS, hosts, opts.tMs ? opts.tMs() : Date.now(), words));
      } catch (e) { console.warn('stars3d: the companions did not load', e); }
    }
    byIndex = new Map(records.filter((r) => r.meta.starIndex >= 0).map((r) => [r.meta.starIndex, r])); // 0079 r15-a45
    landed();
    return records;
  }

  return { load, onLoad: (fn) => { landed = fn; }, records: () => records, rows: () => namedRows, byIndex: (i) => byIndex.get(i) || null };
}
