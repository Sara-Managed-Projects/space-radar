// data/smallaxes.js -- minor moons drawn at their PUBLISHED THREE AXES, and 1I/ʻOumuamua at its light curve's proportions, routed BY NAME
// and loaded after the boot graph (models/layers-14, 22 Dec 2026).
//
// WHAT IS MEASURED AND WHAT IS OURS. Nobody publishes a shape model of these moons that this app can read (Proteus's and Larissa's
// plate models sit on a Planetary Data System host that answers scripts with a bot check, so they stay held). What IS published for each
// is its size along three axes, measured from spacecraft or Hubble images. So each is drawn by scene/models.js buildMeasuredAxes: a
// lumpy rock whose bounding box is exactly those three axes, in its own grey. The size and the proportions are the measurement; the
// lumps, the craters and the way it faces are OURS, and the card says so (copy/en.later.js objectSeenLater: axes, axesProlate,
// axesLobes). No `spin`: none of these has a pole and a prime meridian in a constants file this app reads, so each is drawn still.
//
// Each route is of the form of data/smallshapes.js's: klass-gated and a whole word (scene/realmodels.js modelOf), `build: 'axes'` and
// no `file` (scene/heroes.js draws the build and has nothing to upgrade to), `axesKm` the three axes, longest first, `tint` the lightness
// rule of the real small bodies, 0.5 * (geometric albedo / 0.21) ^ 0.55 held to 0.12..0.98, as a neutral grey (the albedo is in the
// comment; an albedo marked OURS is not published). scene/sourcedtables.js copies each key into REAL_MODELS.named after the names
// realmodels.js holds itself, so nothing here is in the first visit. tests/test_small_worlds_l14.mjs checks every row.
//
// SOURCES, all read 2026-12-22 from the English Wikipedia's article on each moon (its infobox, which cites the paper):
//   [V22]  Verbiscer et al. 2022, The Planetary Science Journal 3, 95 (New Horizons phase curves): Nix and Hydra
//   [W16]  Weaver et al. 2016, Science 351 (New Horizons): Nix's albedo; Kerberos and Styx's axes and albedos from the New Horizons
//          team's LPSC 2016 special session, as the articles cite it
//   [TH20] Thomas & Helfenstein 2020, Icarus 344 (Cassini): Methone, Pallene; [T20] Thomas et al. 2020: Aegaeon; [H20] Hedman et al.
//          2020, The Astronomical Journal 159 (Cassini): Polydeuces; [T13] Thomas et al. 2013, Icarus 226: Methone's and Pallene's albedos;
//          [VB18] Verbiscer et al. 2018: Polydeuces's albedo
//   [TB98] Thomas, Burns et al. 1998, Icarus 135 (Galileo): Metis, Adrastea, Thebe; [D26] Denk et al. 2026: Amalthea;
//          [SR00] Simonelli, Rossier et al. 2000: the Jovian albedos
//   [K01]  Karkoschka 2001, Icarus 151, 69-77 (Voyager 2): the Uranian inner moons. Each but Puck was fitted as a prolate spheroid,
//          a x b x b: only the length and the width were measured, the depth is taken as the width (the card says so: axesProlate).
//          Puck's mean radius is 81 +- 2 km and it is close to round; its infobox prints "81 x 81 x 81 km", radii, so 162 km is drawn.
//          [SL06] Showalter & Lissauer 2006, Science 311: their albedos
//   [K03]  Karkoschka 2003, Icarus 162, 400-407 (Voyager 2 and Hubble): the Neptunian inner moons, their axes and albedos. Proteus's
//          infobox leads with Stooke 1994's 424 x 390 x 396 km; this table keeps Karkoschka 2003's 454 x 424 x 404 km, the same paper
//          as the other five.
// HELD, with no three axes published: Anthe (a radius range), Himalia (a projected outline, 205.6 x 141.3 km, and Cassini's
// 150 x 120 km), Hippocamp, Nereid, Perdita, Mab and Cupid (a mean size only). They keep the kind data/smallbodies.js gives them.
const ROW = (name, axesKm, tint, seen = 'axes', extra = {}) => ({
  build: 'axes', colour: 'asteroid', tint, world: true, name, klass: ['moon'], axesKm, seen, ...extra,
});

export const SMALL_AXES = {
  // Pluto's small moons (New Horizons, July 2015)
  nix: ROW('Nix', [49.8, 33.2, 31.1], '#DBDBDB'), // [V22]; albedo 0.56 [W16]
  hydra: ROW('Hydra', [50.9, 36.1, 30.9], '#FAFAFA'), // [V22]; albedo 0.83 (Stern et al. 2015)
  // Kerberos is two lobes resting together, the larger about 8 km across and the smaller about 5 km: drawn as two lumps in that ratio
  // whose box is the 19 x 10 x 9 km measured; where they meet and how they lie are OURS.
  kerberos: ROW('Kerberos', [19, 10, 9], '#DBDBDB', 'axesLobes', { lobes: [8, 5] }), // [W16]; albedo 0.56
  styx: ROW('Styx', [16, 9, 8], '#EDEDED'), // [W16]; albedo 0.65
  // Saturn's ring-arc and Lagrangian moonlets (Cassini)
  methone: ROW('Methone', [3.88, 2.58, 2.42], '#DDDDDD'), // [TH20]; albedo 0.57 [T13]
  pallene: ROW('Pallene', [5.76, 4.16, 3.68], '#C7C7C7'), // [TH20]; albedo 0.47 [T13]
  aegaeon: ROW('Aegaeon', [1.4, 0.5, 0.4], '#6A6A6A'), // [T20]; albedo OURS, 0.15: only "far below 0.15" (geometric) is published
  polydeuces: ROW('Polydeuces', [3.5, 3.1, 2.62], '#FAFAFA'), // [H20]; albedo 1.24 [VB18], held to 0.98
  // Jupiter's inner moons (Galileo)
  metis: ROW('Metis', [60, 40, 34], '#414141'), // [TB98]; albedo 0.061 [SR00]
  adrastea: ROW('Adrastea', [20, 16, 14], '#555555'), // [TB98]; albedo 0.10 [TB98]
  amalthea: ROW('Amalthea', [252, 146, 126], '#505050'), // [D26]; albedo 0.090 [SR00] (it is red; the grey is the rule's, as for every body here)
  thebe: ROW('Thebe', [116, 98, 84], '#383838'), // [TB98]; albedo 0.047 [SR00]
  // Uranus's inner moons (Voyager 2): [K01]; albedos [SL06], Cordelia's and Ophelia's read off a figure (Karkoschka 2001, Hubble)
  puck: ROW('Puck', [162, 162, 162], '#575757'), // albedo 0.104, the mean of 0.099 and 0.108
  portia: ROW('Portia', [156, 126, 126], '#454545', 'axesProlate'), // albedo 0.069
  cordelia: ROW('Cordelia', [50, 36, 36], '#3E3E3E', 'axesProlate'), // albedo about 0.056
  ophelia: ROW('Ophelia', [54, 38, 38], '#414141', 'axesProlate'), // albedo about 0.062
  bianca: ROW('Bianca', [64, 46, 46], '#434343', 'axesProlate'), // albedo 0.065
  cressida: ROW('Cressida', [92, 74, 74], '#454545', 'axesProlate'), // albedo 0.069
  desdemona: ROW('Desdemona', [90, 54, 54], '#4D4D4D', 'axesProlate'), // albedo 0.084
  juliet: ROW('Juliet', [150, 74, 74], '#484848', 'axesProlate'), // albedo 0.075
  rosalind: ROW('Rosalind', [72, 72, 72], '#474747', 'axesProlate'), // albedo 0.072 (its fit came out round)
  belinda: ROW('Belinda', [128, 64, 64], '#444444', 'axesProlate'), // albedo 0.067
  // Neptune's inner moons (Voyager 2 and Hubble): [K03], axes and albedos. Proteus and Larissa: their PDS plate models are held (above).
  naiad: ROW('Naiad', [96, 60, 52], '#474747'), // albedo 0.072
  thalassa: ROW('Thalassa', [108, 100, 52], '#505050'), // albedo 0.091
  despina: ROW('Despina', [180, 148, 128], '#505050'), // albedo 0.090
  galatea: ROW('Galatea', [204, 184, 144], '#4A4A4A'), // albedo 0.079
  larissa: ROW('Larissa', [216, 204, 168], '#505050'), // albedo 0.091
  proteus: ROW('Proteus', [454, 424, 404], '#535353'), // albedo 0.096; 416 km and more across, so data/smallbodies.js drew it round until now
  // 1I/ʻOumuamua: NOBODY HAS SEEN ITS SHAPE. Its brightness rose and fell by a factor of about ten as it turned, so it is far longer than
  // it is wide, or a flat disc seen edge-on (Mashchenko 2019 fits a 1:8 cigar or a 1:6 disc). NASA (14 Nov 2018) gives 100 to 1000 m long
  // and 35 to 167 m wide and thick: about six to one. Drawn as the cigar, 6 : 1 : 1, a ratio and not a size (`ratioOnly`); the card says
  // the shape is inferred from its light curve, not seen, and replaces the record's own `departure` (data/sample.js), which spoke of the
  // potato drawn before. The grey is OURS, the rule's at an albedo of 0.1: its colour is reddish and its albedo is not measured.
  oumuamua: {
    build: 'axes', colour: 'asteroid', tint: '#555555', world: true, name: 'ʻOumuamua', klass: ['asteroid'], axesKm: [6, 1, 1], ratioOnly: true,
    generic: true, seen: 'oumuamua', ownDeparture: true,
  },
};
