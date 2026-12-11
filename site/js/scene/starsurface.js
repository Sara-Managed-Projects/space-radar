// scene/starsurface.js -- what the surface of a star near the camera looks like, by its kind (the stars-next package).
//
// Contract: starLook({ teffK, radiusSuns, spect, id }) -> look        (pure; scene/stardisc.js sets its uniforms from it)
//           cellsDrawn(cellsPhys, radiusPx) -> { level, k }           (pure; the drawn granulation scale at a disc size)
//           STAR_SURFACE_GLSL                                         (the fragment code scene/stardisc.js puts in its shader)
//           LOOK_KINDS                                                (the kinds' names, for the card and the tests)
// Pure, for tests/test_starsurface.mjs: luminosityClass, massGuessSuns, surfaceGravity, granuleOverRadius, spotLatitudes.
//
// Loaded with scene/stardisc.js, the first time a star is chosen; nothing here is on the first visit.
//
// WHY. A star near the camera was a limb-darkened disc of its colour, smooth as a billiard ball, and every star was the same
// ball: Proxima, Betelgeuse and Rigel differed only by tint. Real stars are not alike. What they look like close up follows
// from two numbers the map already has for every star it draws as a disc (its temperature and its radius) and one more it has
// for most (its spectral class, from HYG):
//
//   CONVECTION OR NONE. A star cooler than about 7 000 K carries its heat out through its outer layers by boiling, and its
//   surface is a pattern of bright rising cells in dark sinking lanes: the Sun's granulation (DKIST and SST show cells of
//   about 1 000 km, ten minutes old). Hotter stars carry it by light alone: no cells, a smooth surface (Nordlund, Stein and
//   Asplund 2009, Living Rev. Solar Phys. 6, 2; the boundary near F0, about 7 000 K). Between 6 500 K and 7 500 K the
//   contrast is faded out.
//   HOW BIG THE CELLS ARE. A cell is about ten pressure scale heights across (the Sun: H_p ~ 150 km, granules ~ 1 300 km),
//   and H_p grows with the temperature over the surface gravity: H_p ~ T / g, g ~ M / R^2. So a red dwarf's cells are a
//   smaller share of an already small star, and a supergiant's are enormous: Betelgeuse's surface is a few giant cells,
//   each a large share of its radius (Schwarzschild 1975, ApJ 195, 137; the 3D models of Chiavassa et al. 2011, A&A 535,
//   A22; the VLTI/PIONIER image of pi1 Gruis, Paladini et al. 2018, Nature 553, 310). granuleOverRadius() is that scaling,
//   normalised on the Sun; for a supergiant the drawn giant cells are the models' few across the radius, with the
//   granulation scale riding inside them.
//   HOW STRONG. The Sun's granules differ by about 15 % in visible light (rms); 3D models give cooler dwarfs less contrast
//   and red giants more (Magic et al. 2013, A&A 557, A26; Tremblay et al. 2013, A&A 557, A7; Chiavassa 2011). Drawn as a
//   change of the local TEMPERATURE (a few per cent), from which the shader's Planck law makes both the brightness and the
//   colour: a rising cell is whiter, a lane redder.
//   SPOTS. Where convection meets rotation a star grows magnetic spots, cooler patches: on the Sun in two belts between 5
//   and 35 degrees of latitude, a few per thousand of the disc; on active red dwarfs larger and at any latitude, up to the
//   pole (Berdyugina 2005, Living Rev. Solar Phys. 2, 8). Drawn as patches at 0.70 (umbra) and 0.90 (penumbra) of the
//   effective temperature, with bright faculae round them toward the limb. Where and how many: chosen, seeded by the star.
//   THE OUTER ATMOSPHERE. A dwarf with a convective envelope has a chromosphere (seen at an eclipse as a thin pink rim:
//   hydrogen-alpha light), prominences and a corona (Linsky 2017, ARA&A 55, 159). Cool giants right of the "Linsky-Haisch
//   dividing line" have no hot corona; a red supergiant has a vast cool envelope of molecules and dust instead (ESO's VLT
//   SPHERE images of Betelgeuse, eso1121, eso2003; Kervella et al. 2009). Hot supergiants drive winds; a white dwarf has
//   none of this. Drawn: a rim, a few prominences and a corona for dwarfs under 7 000 K; a warm lopsided envelope for red
//   giants and supergiants; nothing but light for the rest.
//
// WHAT KIND OF CLAIM. The physics above decides WHICH features a star has and their order of size; their places, shapes
// and motion are drawn, not measured (no star but the Sun has been photographed with a surface: Betelgeuse, Antares,
// pi1 Gruis and R Doradus at a few resolution elements). The card says "surface: illustrative" for every star but the Sun.
// The scale is drawn coarser than life once the true cells would be under a few pixels (cellsDrawn), as scene/sun.js does,
// and the motion is sped up: a granule's ten minutes pass in GRAIN_PERIOD_S seconds.

const SUN_TEFF_K = 5772;
/** A granule's size over the Sun's radius: ~1 300 km / 695 700 km. */
export const SUN_GRANULE_OVER_R = 1300 / 695700;
/** The drawn cells' smallest size on screen, px across: under it the next coarser scale is drawn instead. */
export const CELL_MIN_PX = 7;
/** Seconds of wall clock for one granule's life (the Sun's take about ten minutes). */
export const GRAIN_PERIOD_S = 14;
/** Seconds of wall clock for one turn of the drawn star (sped up; the card does not claim a period). */
export const SPIN_PERIOD_S = 360;

export const LOOK_KINDS = ['dwarf', 'giant', 'supergiant', 'hot', 'white-dwarf'];

/**
 * The luminosity class from a spectral type string: 'I' (supergiant, Ia, Iab, Ib, 0), 'II', 'III', 'IV', 'V', 'D' (white
 * dwarf), or '' when the string says nothing. Pure.
 */
export function luminosityClass(spect) {
  const s = String(spect || '').trim();
  if (/^(D[ABOQZCX]|DG|DF|DK|DM|wd)/i.test(s) || /^D\b/.test(s)) return 'D';
  // the roman numeral after the temperature class (Morgan-Keenan): 'M1-2Ia-Iab' -> Ia, 'K3IIIvar' -> III, 'M5Ve' -> V
  const m = s.match(/^(?:sd|d|g|c)?[OBAFGKMLTCSWN][0-9.]*(?:[-/][OBAFGKM]?[0-9.]+)?\s*(Ia\+|Iab|Ia|Ib|0|III|II|IV|VI|V|I)?/);
  const r = m && m[1];
  if (r) {
    if (r === 'VI') return 'V';
    if (r === '0' || r[0] === 'I' && !['II', 'III', 'IV'].includes(r)) return 'I';
    return r;
  }
  return '';
}

/**
 * A rough mass in Suns for the surface gravity (which sets the cells' size): dwarfs from the mass-radius relation of the
 * main sequence (R ~ M^0.8), white dwarfs 0.6, giants 1.5, bright giants 4, supergiants by radius 10-20. Only an order of
 * magnitude matters here (the cells' size goes as M / R): the card never prints it. Pure.
 */
export function massGuessSuns(radiusSuns, cls) {
  const r = Math.max(1e-3, radiusSuns);
  if (cls === 'D' || r < 0.05) return 0.6;
  if (cls === 'I' || r > 150) return Math.min(25, Math.max(10, 10 + r / 100));
  if (cls === 'II') return 4;
  if (cls === 'III' || r > 8) return 1.5;
  return Math.min(60, Math.max(0.08, Math.pow(r, 1.25)));
}

/** Surface gravity in the Sun's: M / R^2. Pure. */
export function surfaceGravity(radiusSuns, massSuns) {
  return massSuns / (radiusSuns * radiusSuns);
}

/**
 * A granule's size over the star's radius: the Sun's, times the pressure scale height's ratio (T / g, normalised on the
 * Sun), over the radius's ratio. Pure.
 */
export function granuleOverRadius(teffK, radiusSuns, massSuns) {
  // H_p ~ T / g and g ~ M / R^2, so size / R ~ T R / M; the power 1.17 is a two-point fit through the Sun (0.002 R) and
  // pi1 Gruis's measured cells (27 % of its diameter, Paladini et al. 2018), as research-external.md section 3.2 has it.
  const x = (teffK / SUN_TEFF_K) * radiusSuns / massSuns;
  return Math.min(0.6, Math.max(0.001, SUN_GRANULE_OVER_R * Math.pow(x, 1.17)));
}

/** The latitudes in degrees between which spots are drawn: the Sun's belts, or the whole star for a cool active dwarf. Pure. */
export function spotLatitudes(teffK, kind) {
  if (kind !== 'dwarf') return [0, 0];
  if (teffK < 4000) return [15, 65];  // M dwarfs: groups at middle latitudes, and the polar spot (polar, below)
  if (teffK < 5200) return [5, 70];   // active K dwarfs: high-latitude spots are common
  return [5, 35];                     // the Sun's butterfly belts
}

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const smooth = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };

/** A number in [0, 1) from a string: each star its own pattern. Pure. */
export function seedOf(id) {
  let h = 2166136261;
  for (const ch of String(id || '')) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  return ((h >>> 0) % 100000) / 100000;
}

/**
 * The look of one star: which features it has and how strong, from its temperature, radius and spectral class. Pure.
 * Fields: kind, cellsPhys (cells across the radius, as nature makes them), giantCells (the few big ones of a supergiant,
 * 0 otherwise), conv (the granulation's temperature swing, a fraction), spots (0..1 how much), spotLat [lo, hi] degrees,
 * faculae, chromo, corona, proms, envelope, glare, seed.
 */
export function starLook({ teffK, radiusSuns, massSuns, spect, id, variableType } = {}) {
  const T = teffK > 0 ? teffK : SUN_TEFF_K;
  const R = radiusSuns > 0 ? radiusSuns : 1;
  let cls = luminosityClass(spect);
  // A Mira or a semi-regular variable (the GCVS type, data/variables.json) is an evolved giant whatever its estimated width says
  // (Mira's catalogue magnitude is one moment of an eight-magnitude swing, and its class string, M5e-M9e, names no class).
  if (!cls && /^(M|SR|L)/.test(String(variableType || ''))) cls = 'III';
  if (!cls) cls = R < 0.05 ? 'D' : R > 150 ? 'I' : R > 8 ? 'III' : 'V';
  const M = massSuns > 0 ? massSuns : massGuessSuns(R, cls); // a planet host's mass is in its table
  const conv01 = 1 - smooth(6500, 7500, T);                 // 1 with a convective envelope, 0 without
  let kind;
  if (cls === 'D') kind = 'white-dwarf';
  else if (conv01 < 0.5) kind = 'hot';
  else if (cls === 'I') kind = 'supergiant';
  else if (cls === 'II' || cls === 'III' || (cls === 'IV' && R > 2.5)) kind = 'giant'; // a large subgiant (Algol B, 3.4 Suns) draws as the giant it is becoming
  else kind = 'dwarf';
  const g = granuleOverRadius(T, R, M);
  // (kind is decided below; the supergiant's inner scale is set there)
  const cellsPhys = kind === 'supergiant' ? 5 : Math.max(1, 1 / g);
  // The rms swing of the local temperature: ~3 % for the Sun (15 % in intensity at 550 nm), less for red dwarfs, more
  // for giants and supergiants (their cells carry most of the flux and are hotter against cooler lanes).
  let conv = 0.03 * conv01;
  // (a cool star's brightness swings more for the same change of temperature: Planck's law is steeper in the visible)
  if (kind === 'dwarf') conv *= 0.3 + 0.7 * smooth(3000, 5200, T);
  if (kind === 'giant') conv *= 1.5;
  if (kind === 'supergiant') conv *= 3.2;
  if (kind === 'white-dwarf') conv = T < 12000 ? 0.012 : 0; // cool DA white dwarfs convect (Tremblay 2013); hot ones do not
  // Spots: none on a hot star or a white dwarf; few on giants; on dwarfs more the cooler (and the faster-spinning) they are.
  let spots = 0;
  if (kind === 'dwarf') spots = conv01 * (0.3 + 0.35 * (1 - smooth(3200, 6000, T)));
  if (kind === 'giant' || kind === 'supergiant') spots = 0.15 * conv01;
  const dwarfAtmos = kind === 'dwarf' ? conv01 : 0;
  // HOW BRIGHT IT IS (the lead's review of #1578: "stars must look like light sources, not matte objects"). L = R^2 (T / Teff_sun)^4
  // in Suns. The glare round the disc grows with log L (a red dwarf glows, a supergiant dazzles); the disc itself is lifted over
  // its own colour and rolled toward white at its centre the hotter it is, through a soft shoulder (emissive() in the GLSL), so a
  // hot star reads as a light too bright for its colour and a cool one keeps its colour. The limb darkening is kept under it.
  const lum = R * R * Math.pow(T / SUN_TEFF_K, 4);
  const logL = Math.log10(Math.max(1e-6, lum));
  const look = {
    kind,
    luminosityClass: cls,
    massGuessSuns: M,
    cellsPhys,
    // A red supergiant: one to three giant cells across the radius with structures of 0.15-0.35 R inside them (Chiavassa et al.
    // 2010, A&A 515, A12: "a large (~30 mas) convective cell" and "5-15 mas" structures on a 42 mas disc), so the inner scale
    // replaces the gravity estimate, which comes out too fine for these stars.
    giantCells: kind === 'supergiant' ? 1.6 : kind === 'giant' && R > 30 ? 4 : 0,
    conv,
    spots,
    spotLat: spotLatitudes(T, kind),
    // the umbra's drop in temperature over the star's: ~0.3 for the Sun (4 000 K in 5 772), ~0.1 for a mid-M dwarf
    spotDT: 0.1 + 0.2 * smooth(3200, 5800, T),
    faculae: kind === 'dwarf' ? 0.6 * conv01 : 0,
    chromo: dwarfAtmos,
    // a corona for dwarfs with a convective envelope; for a hot supergiant the same streaky light stands for its wind
    corona: dwarfAtmos * (T > 4500 ? 1 : 0.7) || (kind === 'hot' && cls === 'I' ? 0.45 : 0),
    proms: dwarfAtmos,
    envelope: kind === 'supergiant' ? 1 : kind === 'giant' ? 0.35 : 0,
    spotScale: kind === 'dwarf' && T < 4000 ? 4.5 : 5,
    soft: kind === 'giant' || kind === 'supergiant' ? 1 : 0,
    // A light too bright to look at: a hot star's glare reaches farther. A white dwarf's most of all, which is all it shows.
    luminositySuns: lum,
    glare: kind === 'white-dwarf' ? 0.9 : Math.min(1.3, Math.max(0.2, (0.45 + 0.13 * logL) * (0.8 + 0.4 * smooth(4000, 20000, T)))),
    glareWidth: 1 + 0.6 * Math.min(1, Math.max(0, logL / 5)),
    lift: 1.08 + 0.4 * smooth(4500, 15000, T) + 0.1 * Math.min(1, Math.max(0, logL / 4)),
    white: 0.15 + 0.6 * smooth(6000, 20000, T),
    // a red dwarf's big cool spot over one pole (Doppler images of active M dwarfs: Barnes et al. 2015, Berdyugina 2005)
    polar: kind === 'dwarf' && T < 4000 ? 1 : 0,
    seed: seedOf(id),
  };
  return look;
}

/**
 * The granulation scale drawn when the disc is `radiusPx` in radius: the true number of cells across the radius while a cell
 * is at least CELL_MIN_PX across, else halved until it is. Returned as a level (cells = cellsPhys / 2^level) and the
 * fraction k toward the next coarser level, so the shader cross-fades two scales and nothing pops. Pure.
 */
export function cellsDrawn(cellsPhys, radiusPx) {
  const maxCells = Math.max(2, radiusPx / CELL_MIN_PX);
  const need = Math.max(0, Math.log2(cellsPhys / maxCells));
  const level = Math.floor(need);
  // Drawn coarser than life, the cells are drawn fainter: each doubling of their size takes some of their contrast, so a
  // disc a hundred pixels wide is mottled, not tiled, and the true contrast returns as the true size comes into view.
  const fade = 1 / (1 + 0.16 * need);
  return { level, k: need - level, cells: cellsPhys / Math.pow(2, level), fade };
}

// ------------------------------------------------------------------------------------------------------------- the GLSL
// Reads: uniforms below, `vP` (picture position in equatorial radii), `uPole` (view-space spin axis), `uE1`, `uE2` (the
// body's equator axes in view space, turned by the spin); writes nothing itself: stardisc.js calls surfaceTemp() for a
// point on the disc and outerLight() off it.
export const STAR_SURFACE_GLSL = /* glsl */ `
uniform float uTime;      // seconds, frozen under reduced motion
uniform float uDetail;    // 0: tier 0 (no cells, no prominences), 1: one octave, 2: two
uniform float uCells;     // cells across the radius at the drawn level
uniform float uCellsK;    // 0..1 toward the next coarser level
uniform float uGiant;
uniform float uSoft;      // 1: soft blotchy cells (giants), 0: granules in lanes (dwarfs)     // the supergiant's giant cells across the radius (0: none)
uniform float uConv;      // the temperature swing of the cells, a fraction
uniform float uSpots;
uniform float uSpotDT;
uniform float uSpotScale; // how many spot patches across the star (more and smaller on a red dwarf)
uniform float uCellsFade; // the cells' contrast kept at the drawn scale (cellsDrawn().fade)   // the umbra's temperature drop, a fraction
uniform vec2 uSpotLat;    // sin of the belts' latitudes
uniform float uFaculae;
uniform float uChromo;
uniform float uCorona;
uniform float uProms;
uniform float uEnvelope;
uniform float uGlare;
uniform float uGlareW;   // how far the glare reaches, 1 for the Sun, more for a luminous star
uniform float uLift;     // the disc's light over its colour (emissive)
uniform float uWhite;    // how far a hot star's centre rolls toward white
uniform float uPolar;    // 1: a red dwarf's polar spot
uniform float uSeed;
uniform vec3 uE1;
uniform vec3 uE2;

vec3 srHash3(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.xxy + p.yxx) * p.zyx);
}
float srHash1(vec3 p) { return srHash3(p).x; }
float srValue(vec3 p) {
  vec3 i = floor(p); vec3 f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(srHash1(i), srHash1(i + vec3(1,0,0)), u.x), mix(srHash1(i + vec3(0,1,0)), srHash1(i + vec3(1,1,0)), u.x), u.y),
             mix(mix(srHash1(i + vec3(0,0,1)), srHash1(i + vec3(1,0,1)), u.x), mix(srHash1(i + vec3(0,1,1)), srHash1(i + vec3(1,1,1)), u.x), u.y), u.z);
}
float srFbm(vec3 p) { return 0.5 * srValue(p) + 0.3 * srValue(p * 2.03 + 7.1) + 0.2 * srValue(p * 4.11 + 3.7); }

// Cells: a granule at each lattice cell, its point wandering and its life cycling with time. Returns the brightness of the
// place in -1..1: the inside of a cell bright in its middle, the lanes between cells dark, a dying cell dim.
float srCells(vec3 p, float t) {
  vec3 i = floor(p); vec3 f = fract(p);
  float d1 = 9.0, d2 = 9.0, life1 = 0.0;
  for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec3 o = vec3(float(x), float(y), float(z));
    vec3 h = srHash3(i + o + uSeed * 17.0);
    float ph = t + h.x * 6.2832;
    vec3 c = o + 0.5 + 0.32 * (h - 0.5) + 0.12 * vec3(sin(ph), cos(ph * 0.83 + h.y * 6.0), sin(ph * 0.71 + h.z * 6.0)) - f;
    float d = dot(c, c);
    float lifeAmp = 0.65 + 0.35 * sin(ph * 0.5 + h.z * 6.2832);
    if (d < d1) { d2 = d1; d1 = d; life1 = lifeAmp; } else if (d < d2) { d2 = d; }
  }
  d1 = sqrt(d1); d2 = sqrt(d2);
  float lane = smoothstep(0.0, 0.42, d2 - d1);       // 0 in a lane, 1 inside a cell: lanes soft and narrow-ish, never a crack
  float dome = 1.0 - 0.75 * d1 * d1;                 // brightest at the middle
  return (lane * dome * life1) * 2.0 - 1.0;
}
// A giant cell: one bright rising middle fading to its edges, no lane and no straight Voronoi edge: the sum of a soft blob
// at each lattice place, of its own strength (the 3D models' few big cells are soft, round and uneven).
float srGiant(vec3 p, float t) {
  vec3 i = floor(p); vec3 f = fract(p);
  float v = 0.0;
  for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec3 o = vec3(float(x), float(y), float(z));
    vec3 h = srHash3(i + o + uSeed * 31.0);
    vec3 c = o + 0.5 + 0.5 * (h - 0.5) + 0.1 * sin(t + h * 6.2832) - f;
    v += (0.45 + 0.9 * h.y) * exp(-dot(c, c) * 3.2);
  }
  return clamp((v - 0.75) * 1.7, -1.0, 1.0);
}

// Spots: round umbrae in penumbrae, some in groups, at lattice places that hold one with a chance set by uSpots. Returns
// (penumbra, umbra, facular ring), each 0..1. The edge is wobbled a little so no spot is a perfect disc.
vec3 srSpots(vec3 p) {
  vec3 i = floor(p); vec3 f = fract(p);
  float pen = 0.0, umb = 0.0, fac = 0.0;
  float wob = 0.12 * (srValue(p * 3.1) - 0.5);
  for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec3 o = vec3(float(x), float(y), float(z));
    vec3 h = srHash3(i + o + uSeed * 57.0);
    // spots come in active regions: a place holds one only where a slow pattern of activity is high, so they cluster
    float act = smoothstep(0.32, 0.58, srValue((i + o) * 0.42 + uSeed * 13.0));
    if (h.x > uSpots * 1.3 * act) continue;
    // sizes from pores to big groups (a steep spread: many small, a few large)
    float r = 0.06 + 0.36 * h.y * h.y * h.y;
    vec3 c = o + 0.5 + 0.6 * (srHash3(i + o + 3.7) - 0.5) - f;
    float d = length(c) + wob * r * 3.0;
    // soft edges: the penumbra fades out over a third of the radius, the umbra into the penumbra
    pen = max(pen, 1.0 - smoothstep(r * 0.62, r * 1.08, d));
    umb = max(umb, 1.0 - smoothstep(r * 0.2, r * 0.55, d));
    fac = max(fac, 1.0 - smoothstep(r, r * 2.2, d));
  }
  return vec3(pen, umb, fac);
}

// The local temperature over the effective temperature at the body point q (unit vector in the star's own frame), mu the
// cosine to the line of sight. 1.0 where nothing is drawn.
float surfaceTemp(vec3 q, float mu) {
  float tt = 1.0;
  float t = uTime * ${(2 * Math.PI / GRAIN_PERIOD_S).toFixed(5)};
  if (uDetail > 0.5 && uConv > 0.0) {
    vec3 pc = q * uCells;
    // tier 2: the cells' grid bent by a smooth noise, so they are organic and never rows of tiles
    if (uDetail > 1.5) pc += 0.55 * vec3(srValue(pc * 0.35), srValue(pc * 0.35 + 5.2), srValue(pc * 0.35 + 9.7)) - 0.275;
    // a giant's surface is blotchy, not granular: soft cells (uSoft) where a dwarf has lanes
    float c = uSoft > 0.5 ? srGiant(pc, t * 0.3) : srCells(pc, t);
    if (uCellsK > 0.01) c = mix(c, uSoft > 0.5 ? srGiant(pc * 0.5 + 31.0, t * 0.25) : srCells(pc * 0.5 + 31.0, t * 0.8), uCellsK);
    // and the patches of brighter and darker granules (mesogranulation-like), at every tier
    c = 0.85 * c + 0.5 * (srValue(q * uCells * 0.22 + uSeed * 3.0) - 0.5);
    // seen at a slant the cells' contrast drops (corrugation and the higher layers): fade toward the limb
    c *= 0.35 + 0.65 * smoothstep(0.0, 0.5, mu);
    if (uGiant > 0.0) {
      // A supergiant: a few giant cells, the granulation inside them
      float gc = srGiant(q * uGiant + 5.0, t * 0.05);
      float big = srFbm(q * 1.9 + uSeed * 9.0 + vec3(0.0, 0.0, t * 0.01));
      c = 0.4 * c + 0.8 * gc + 1.0 * (big - 0.5);
    }
    tt *= 1.0 + uConv * c * (uGiant > 0.0 ? 1.0 : uCellsFade);
  } else if (uGiant > 0.0) {
    // tier 0: the giant cells' light and dark patches only, as one cheap noise
    tt *= 1.0 + uConv * 1.4 * (srFbm(q * 2.2 + uSeed * 9.0) - 0.5) * 2.0;
  }
  if (uSpots > 0.0) {
    float lat = abs(q.z);
    float belt = smoothstep(uSpotLat.x - 0.05, uSpotLat.x + 0.05, lat) * (1.0 - smoothstep(uSpotLat.y - 0.05, uSpotLat.y + 0.05, lat));
    if (uSpotLat.y > 0.99) belt = 1.0;
    vec3 sp = srSpots(q * uSpotScale + vec3(uTime * 0.0015, 0.0, 0.0)) * belt;
    float pen = sp.x, umb = sp.y, fac = max(0.0, sp.z - sp.x);
    // a spot's umbra is cooler by uSpotDT of the star's temperature (some 30 % on the Sun, nearer 10 % on a red dwarf:
    // Berdyugina 2005, fig. 7), its penumbra by about half that
    tt *= 1.0 - 0.45 * uSpotDT * pen - 0.55 * uSpotDT * umb;
    if (uPolar > 0.0) {
      // the polar spot: over the pole the camera sees more of (q.z > 0), its edge wobbling
      float e = q.z + 0.05 * (srValue(q * 7.0 + uSeed * 5.0) - 0.5) * 2.0;
      float capPen = smoothstep(0.84, 0.94, e), capUmb = smoothstep(0.92, 0.99, e);
      tt *= 1.0 - uPolar * uSpotDT * (0.25 * capPen + 0.3 * capUmb);
    }
    // faculae: bright near the limb, invisible at the centre
    tt *= 1.0 + uFaculae * 0.05 * fac * pow(1.0 - mu, 1.5);
  }
  return tt;
}

// The disc as a light: lifted over its colour by uLift, its centre rolled toward white by uWhite (more for a hot star), through
// a soft shoulder so nothing clips flat and the limb darkening below the knee is kept.
vec3 emissive(vec3 disc, float mu) {
  vec3 d = disc * uLift;
  float peak = max(d.r, max(d.g, d.b));
  d = mix(d, vec3(peak), uWhite * mu * mu * smoothstep(0.6, 1.2, peak));
  const float K = 0.82;
  vec3 over = max(d - K, 0.0);
  return min(d, vec3(K)) + (1.0 - K) * (1.0 - exp(-over / (1.0 - K)));
}

// The light off the disc at picture radius r (in equatorial radii, r > edge), angle phi, in the star's colour space:
// glare (the eye's), and for the kinds that have them a chromosphere's rim, prominences, a corona, or a cool envelope.
vec3 outerLight(float r, float edge, float phi, vec3 colour) {
  float h = max(0.0, r - edge);
  vec3 col = vec3(0.0);
  // GLARE: a point-spread function's halo (a narrow core and a 1/(1+x^2) wing), the eye's or the lens's, not the star's
  float hw = h / uGlareW;
  float glare = uGlare * (0.17 * exp(-hw * 9.0) + 0.065 / (1.0 + hw * hw * 12.0));
  // the light bleeding over the limb: a narrow bright skirt hugging the disc, so the edge glows instead of ending like paper
  // (faint: the eye's glare at the limb is never brighter than the limb itself, or a cool star gets a drawn outline)
  glare += uGlare * 0.07 * exp(-h * 18.0);
  col += colour * glare;
  vec3 ring = vec3(cos(phi), sin(phi), 0.0);
  float t = uTime;
  if (uCorona > 0.0) {
    // the corona: pearly, steep near the limb, a few streamers
    float s = srFbm(ring * 2.2 + uSeed * 13.0 + vec3(0.0, 0.0, t * 0.004));
    float stream = pow(smoothstep(0.35, 0.8, s), 2.0);
    float rays = 0.6 + 0.4 * srValue(ring * 18.0 + uSeed * 5.0);
    float k = 0.16 * exp(-h * 10.0) + stream * rays * 0.08 * exp(-h * 2.6) + 0.035 * exp(-h * 3.5);
    col += mix(colour, vec3(1.0, 0.97, 0.93), 0.6) * k * uCorona;
  }
  if (uChromo > 0.0) {
    // the chromosphere: a thin rim of hydrogen-alpha pink (drawn about four times its true 2 000 km depth on the Sun)
    // soft and faint, a glow hugging the limb, not an outline (the lead's review of #1578): the prominences carry the colour
    float rim = exp(-h / 0.005);
    col += mix(colour, vec3(1.0, 0.42, 0.48), 0.55) * rim * 0.14 * uChromo;
  }
  if (uProms > 0.0 && uDetail > 0.5 && h < 0.2) {
    // prominences: a few places on the limb where tongues and arches of the same pink stand up
    float where = smoothstep(0.62, 0.78, srFbm(ring * 3.0 + uSeed * 41.0 + vec3(t * 0.003)));
    float tall = 0.04 + 0.1 * srValue(ring * 6.0 + uSeed * 3.0);
    float body = srFbm(vec3(ring.xy * 26.0, h * 30.0 - t * 0.05) + uSeed * 7.0);
    float p = where * smoothstep(0.45, 0.6, body) * (1.0 - smoothstep(tall * 0.5, tall, h));
    col += vec3(1.0, 0.36, 0.42) * p * 0.95 * uProms;
  }
  if (uEnvelope > 0.0) {
    // a red giant's cool envelope of molecules and dust: wide, faint, lopsided (VLT SPHERE: Betelgeuse's plume)
    float lop = 0.55 + 0.9 * srFbm(ring * 1.3 + uSeed * 29.0 + vec3(t * 0.002));
    float k = (0.075 * exp(-h * 3.8) + 0.012 * exp(-h * 1.3)) * lop;
    col += colour * vec3(1.0, 0.62, 0.45) * k * uEnvelope;
  }
  return col;
}
`;
