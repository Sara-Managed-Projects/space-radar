// data/smallshapes.js -- small bodies drawn from their own published shape models, routed BY NAME, loaded after the boot graph
// (models/layers-3, 21 Dec 2026; forge #65 and #66).
//
// WHY A TABLE OF ITS OWN. Every route written into scene/realmodels.js is in every first visit, and the boot graph has a byte budget
// (registry/budgets.yaml first_visit_bytes). Like data/geobuses.js and data/cubesats.js, this table comes with scene/sourcedtables.js,
// which ui/cards.js and scene/models.js import, so no card and no model shape is drawn without it. scene/sourcedtables.js copies each
// key into REAL_MODELS.named after the names realmodels.js holds itself (a key it already has keeps its own route). Until then, the
// body falls through to the illustrative kind data/smallbodies.js gives it, as before.
//
// Each entry is a route of the same form as the 0079 B1 and B2 rows of realmodels.js: klass-gated and a whole word, `world` draws it on
// the smooth ramp of the real shape models, `tint` is 0.5 * (geometric albedo / 0.21) ^ 0.55 as a neutral grey (the albedo and its
// source are in the registry row), `seen` picks the card's sentence on how the shape was measured (copy/en.later.js objectSeenLater),
// and `spin` is the pole and the prime meridian in the IAU's form (scene/moonshape.js), the model's own +z the pole.
// The files are made by scripts/gen_smallmoon_shapes.mjs; tests/test_small_shapes.mjs checks every entry, file and row.
export const SMALL_SHAPES = {
  // Saturn IX. Gaskell's model from Cassini's flyby of June 2004. NAIF's pck00011.tpc, BODY609: pole RA 356.90, Dec +77.80, W 178.58 + 931.639 a day
  // (a 9.27 h turn). The shape file does not state that its axes follow the IAU's prime meridian, so the side shown at a moment is the formula's.
  phoebe: { file: 'moon-phoebe.glb', colour: 'asteroid', tint: '#4E4E4E', world: true, name: 'Phoebe', klass: ['moon'], spinWords: 'spin', seen: 'phoebe',
    spin: { poleRaDeg: 356.9, poleDecDeg: 77.8, w0Deg: 178.58, wDegPerDay: 931.639 } },
  // DAMIT model 4395 (Marsset et al. 2020): pole ecliptic longitude 42, latitude -15, 7.81322 h, phase 0 at JD 2433827.77154. Turned into the IAU's
  // form here (RA and Dec of the pole in J2000, and W0 carried to J2000 at that rate), so the phase today is the model's, carried 70 years: not a prediction.
  pallas: { file: 'asteroid-pallas.glb', colour: 'asteroid', tint: '#686868', world: true, name: '2 Pallas', klass: ['asteroid'], spinWords: 'spin', seen: 'pallas',
    spin: { poleRaDeg: 44.1136, poleDecDeg: 1.125, w0Deg: 38.894, wDegPerDay: 1105.8180878 } },
  // DAMIT model 4394 (Hanus et al. 2016, 2018): pole ecliptic longitude 318, latitude -47, 3.603957 h, phase 0 at JD 2447808, turned the same way.
  phaethon: { file: 'asteroid-phaethon.glb', colour: 'asteroid', tint: '#585858', world: true, name: '3200 Phaethon', klass: ['asteroid'], spinWords: 'spin', seen: 'convex',
    spin: { poleRaDeg: 345.8502, poleDecDeg: -58.4877, w0Deg: 297.059, wDegPerDay: 2397.3648964 } },
};
