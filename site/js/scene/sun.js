// scene/sun.js -- the Sun as a star, when the camera is close to it (spec 0055 task 3, public #412).
//
// Contract: createSunDetail({ mesh, camera, sprite?, tier? }) ->
//             { update(tMs, share, earthWorld, { still, look }?), setRegions(list), setFlares(list), setCmes(list),
//               activity(), latch(), state(), dispose() }
//           UNDER_MEASURED   what each generated part does under the Measured look (scene/exposure.js)
//
// OFF THE FIRST VISIT. From the Earth, where every visit starts, the Sun is a quarter of a degree
// across: a few pixels, drawn by scene/worlds.js as a flat disc of its map with a round glow. main.js
// imports this file the first time the Sun's disc is SUN_DETAIL_AT of half the view tall, and then
// the Sun's own mesh wears the material below and a corona drawn in the plane of the sky. Under the
// frame latch everything here is taken off again and the disc and the glow are what they were.
//
// WHAT IS DRAWN, AND WHAT KIND OF CLAIM EACH PART IS:
//
//   LIMB DARKENING -- modelled. The Sun's edge is darker and redder than its middle because a line
//   of sight that grazes the limb stops higher in the atmosphere, where the gas is cooler. For a
//   grey atmosphere in radiative equilibrium (Eddington's approximation) the temperature at optical
//   depth tau is T^4 = (3/4) Teff^4 (tau + 2/3), and the light that leaves at an angle whose cosine
//   is mu comes from tau = mu (the Eddington-Barbier relation). So each colour's brightness at mu,
//   over its brightness at the centre, is Planck's law at T(mu) over Planck's law at T(1): three
//   exponentials, no table. Teff is the IAU's nominal 5 772 K (2015 Resolution B3). CHECKED AGAINST
//   A MEASUREMENT: at 550 nm the Sun's limb darkening is I(mu) / I(1) = 0.30 + 0.93 mu - 0.23 mu^2
//   (Cox, ed., Allen's Astrophysical Quantities, 2000, as quoted by en.wikipedia.org/wiki/Limb_darkening,
//   read 2026-10-06); the model's green channel stays within 0.05 of that from the centre to the
//   limb (tests/test_sun.mjs), 0.33 against 0.30 at the very edge.
//
//   THE GRANULATION -- illustrative. Real granules are about a thousand kilometres across, 1/700 of
//   the radius: on a disc 900 pixels tall they are less than a pixel, and each lives some ten
//   minutes. What is drawn is a pattern of ROUND cells: two offset lattices of granules, each a dome
//   bright in its middle and dimmer toward its rim, a place belonging to the granule that is nearest
//   in its own radii, so that the lanes between them are arcs and never the straight facets of a
//   Voronoi diagram (a look at the live build on 2026-10-12 read those as "large polygonal cells"). THE SCALE FOLLOWS THE CAMERA: GRAIN_CELLS across the radius from far away (cells
//   of some 17 000 km, seventeen times too big), doubling as the camera comes closer so that a
//   cell stays about a hundredth of the view's height, down to GRAIN_CELLS x 2^GRAIN_LEVEL_MAX
//   across the radius, which is a granule's real size; two neighbouring scales are cross-faded, so
//   nothing pops. Each cell has a life of its own, GRAIN_LIFE_S seconds of
//   the app's clock (some fifteen times too fast): it is born small and dim, grows and brightens,
//   then shrinks and darkens into the lanes round it, and a new one is born somewhere else in its
//   patch. While it lives it drifts outward from the middle of a larger cell, SUPER_CELLS across the
//   radius, toward that cell's border, as granules ride the supergranular flow. The larger cells
//   are a smooth lattice, not today's supergranules. Scale, speed, contrast and drift are chosen.
//   One scale, or two while they cross-fade, at every tier that draws it; not drawn at tier 0.
//
//   THE SURFACE FROM VERY CLOSE -- illustrative. The map is 2 048 texels round: from where the disc
//   is wider than the view a texel is many pixels, and the picture was "flat orange facets". Between
//   CLOSE_FROM and CLOSE_FULL radii from the centre the map is cross-faded into its own mean
//   colour (its last mip: no texel of the map is seen any more) and the grain's contrast
//   rises from GRAIN_CONTRAST to GRAIN_CONTRAST_CLOSE, so the drawn granulation carries the picture
//   and not a stretched photograph. THE LIGHT IS SHADED FROM THE SPHERE ITSELF: the line of sight
//   is met with the Sun's own sphere in the fragment shader, so limb darkening does not show the
//   mesh's facets. NOTHING CLIPS TO WHITE: the map's whitest patches are leaned to yellow-white
//   before the grain is laid on them, and a soft shoulder above HOT_KNEE holds every colour under 1.
//
//   FACULAE -- illustrative. Near the limb the lanes along the larger cells' borders, and round each
//   drawn sunspot group, are drawn brighter than the granules instead of darker: the bright network
//   a white-light photograph shows toward the edge. Where the borders are is the same chosen lattice.
//
//   SUNSPOTS -- measured places and sizes, one drawn spot per group. data/sunregions.js: NOAA's
//   list of today's numbered groups, each at its reported latitude and distance from the central
//   meridian, carried round by the Sun's turning since, and as big as its reported area. A group is
//   many spots; one round umbra in a penumbra stands in for it, and how dark they are (UMBRA,
//   PENUMBRA) is chosen to look like a white-light photograph.
//
//   THE CORONA -- illustrative. The real corona is a millionth as bright as the disc and is seen
//   only in an eclipse or a coronagraph. It is drawn so it can be seen at all: a pearly light (the
//   photosphere's own light scattered by electrons, so white, drawn a little warm at the limb) that
//   falls off steeply from the limb, reaching farther in a few streamers near the equator and
//   thinning over the poles into fine rays, in the plane of the sky. Where the streamers are is a
//   pattern seeded by the Carrington rotation number, not today's corona. It breathes: a faint wave
//   of brightness moves outward along each streamer once in CORONA_BREATH_S / 2 seconds and the
//   streamers lean by a quarter of a degree. Chosen to be slow and small; nothing here is a flame.
//
//   PROMINENCES -- measured places, illustrative shapes. At each of NOAA's numbered regions that is
//   within 15 degrees of the limb the camera sees (data/sunactivity.js limbOffsetDeg), and seen from
//   within 15 degrees of its own horizon (sightElevationDeg: from very close every place is near the
//   limb, and a sheet stood under the camera was a wall whose foot cut the disc, internal #760), one small
//   upright sheet anchored at the region and turned about its own vertical toward the camera: three
//   nested loops or a ragged hedgerow, hydrogen-alpha red going white where it is densest, 0.02 to
//   0.15 radii tall by the region's area. The Sun's own sphere hides what is behind the limb. A
//   region with a flare of class M or X in its decay stands taller, to 0.4 radii: the trigger is
//   measured, the shape and height are not. Nobody publishes where today's prominences are; these
//   say "this region is active" and no more. At most 8 at once, 2 at tier 0.
//
//   FLARES -- measured time, class, region and decay; illustrative brightness. data/sunactivity.js:
//   NOAA's edited event list. At the clock's time a flare of class C or above that is rising or
//   within six of its own half-lives of its peak is a white kernel at its region's place (and, at M
//   or X, lifts that region's prominence). Real flares of class C are not visible in white light;
//   the kernel is drawn so the event can be seen. A flare whose region is not on today's list is
//   not drawn. With no list nothing is drawn: no flare is ever invented.
//
//   CORONAL MASS EJECTIONS -- measured start, direction, width and speed; a modelled flight; an
//   illustrative look. data/sunactivity.js: NASA DONKI's analyses, read from our saved copy only.
//   For the hours after its start a CME of 500 km/s or faster is drawn as a coronagraph shows one,
//   in three parts: a bright loop at the front, a darker cavity behind it, and a bright core (the
//   erupted prominence) well behind the front; pearly white, because it is sunlight scattered by
//   electrons. It is kept to the cone of the reported half-angle about the reported direction and
//   moves out at the reported speed held constant, followed to CME_REACH_RADII (25) radii and never
//   drawn fainter than can be seen while it is listed (data/sunactivity.js CME_FLOOR); in the plane
//   of the sky, as the corona is, so thrown sideways it is a loop and thrown at the camera a ring
//   round the Sun, the halo a coronagraph sees. The three parts and their brightness are the
//   picture's; the place of the front is the catalogue's. With no saved copy none is drawn.
//
//   THE FACE OF THE DAY -- measured (internal spec 0076 W1-d, #916; scene/sunimage.js says how). When our
//   saved copy holds SDO's newest picture in extreme ultraviolet (AIA 171 angstrom, SDO's false colour),
//   the half of the Sun that faced the Earth when it was taken wears it, turned with the Sun since, in
//   both looks: the spots, the grain and the limb darkening drawn there give way to it, and the far side,
//   which no picture saw, is drawn as above but in the picture's own false-colour palette (aia171), the
//   two cross-faded over a band of 26 degrees ending 75 degrees from the picture's middle. It is drawn within SUN_IMAGE_MAX_DAYS of its moment
//   (data/sunactivity.js imageFade), faded in over a second when it arrives and as the disc grows, and
//   under Film from very close it gives way to the drawn surface as the map does (uClose). With no copy
//   (offline, a failed read, a connection that saves data) nothing changes from the disc above.
//
//   LOOPS OVER TODAY'S ACTIVE REGIONS -- OFF FOR RELEASE 1.2.0 (LOOPS_ON). When on: measured places,
//   illustrative everything else; FILM ONLY. Over
//   each of NOAA's numbered regions (the spots' list, biggest first, LOOP_SLOTS by tier), a few thin
//   arcs of light standing on the surface, as the 171 angstrom pictures show them: LOOPS_PER nested
//   loops, their span LOOP_SPAN_K times the group's drawn radius (LOOP_SPAN_MIN to LOOP_SPAN_MAX radii),
//   their axis east-west and tilted by Joy's law (LOOP_JOY of the latitude, the leading end nearer the
//   equator), their heights and leans chosen. Gold, as the picture is. They do not move. Under Measured
//   they are taken off. One merged mesh: one draw call.
//
// NO BLOOM, NO PASS (tests/test_contract.mjs): every light here is an additive, soft-edged material
// of its own. REDUCED MOTION (`still`): the clock's own events (a flare's fading, a CME's flight)
// still follow the clock, and nothing else moves: one fixed phase of the grain, the loops and the
// corona. UNDER THE FRAME LATCH everything here is taken off.
//
// UNDER THE MEASURED LOOK (`look: 'measured'`, UNDER_MEASURED below): the generated grain and the
// faculae drawn along it are off, the loops are taken off, and the corona and the prominences are held
// still as under reduced motion; the limb darkening, the spots, the flares and the CMEs are as in Film,
// except that on the face SDO's picture covers only the picture is drawn (no flare kernel there either).
//
// The card says so (copy/en.js drawing.worldSun; the spots' line and copy/en.later.js sunAlive when a list is drawn).

import * as THREE from '../../vendor/three.module.min.js';
import { MAX_SPOTS, spotDirection, spotRadiusRad, splitRegion, regionsFresh, CARRINGTON_SYNODIC_DAYS } from '../data/sunregions.js';
import { imageFade } from '../data/sunactivity.js';
import { drawnUnder, stillUnder } from './exposure.js';
import { MAX_FLARES, MAX_CMES, PROM_CAP, FLARE_ERUPTIVE_FLUX, CME_REACH_RADII, flaresAt, cmesAt, limbOffsetDeg, prominenceSeen, prominenceShape } from '../data/sunactivity.js';
import { hides } from '../data/safe.js';

/**
 * What each part that is generated here does under the Measured look (scene/exposure.js MEASURED_RULES;
 * tests/test_look_setting.mjs holds that a module with noise in its shaders says). The grain and its
 * faculae are a pattern of ours seventeen times too big; the corona's and the prominences' places and
 * sizes stand for something real, their motion does not.
 */
export const UNDER_MEASURED = { grain: 'hidden', faculae: 'hidden', corona: 'still', prominences: 'still', loops: 'hidden' };

/** The IAU's nominal solar effective temperature, kelvin (2015 Resolution B3). */
export const T_EFF = 5772;
/** The wavelengths the three channels stand for, nm. */
export const CHANNEL_NM = [610, 550, 465];
/** hc / k in nm K: Planck's exponent is this over (wavelength x temperature). */
export const HC_OVER_K = 1.438777e7;
/** The measured law at 550 nm, I(mu) / I(1) = a0 + a1 mu + a2 mu^2 (the block above). */
export const LIMB_550 = [0.30, 0.93, -0.23];
/** The Sun's disc, as a share of half the view's height, at which main.js fetches this module. */
export const SUN_DETAIL_AT = 0.06;
/** The grain's cells across one radius, and one cell's life in app seconds (illustrative). */
export const GRAIN_CELLS = 40;
export const GRAIN_CONTRAST = 0.16;
/** The grain's contrast from very close, where it carries the picture (illustrative). */
export const GRAIN_CONTRAST_CLOSE = 0.38;
/** A cell's width as a share of half the view's height that the scale aims at: ten pixels in a view 900 tall. */
export const GRAIN_TARGET = 0.022;
/** The most doublings of GRAIN_CELLS: 40 x 2^4 = 640 cells across the radius, a granule's real size (1/700). */
export const GRAIN_LEVEL_MAX = 4;
/**
 * THE CELLS ARE TWO OFFSET LATTICES OF ROUND GRANULES. A granule's point stays within GRAIN_JITTER
 * of its lattice cell's middle (and drifts half of GRAIN_DRIFT each way over its life), and the
 * granule reaches no farther than GRAIN_REACH from its point. With 0.15, 0.2 and 0.75 a place on the
 * surface can only be reached by the 8 cells on its near side, so tiers 0 and 1, which read those
 * 8, draw exactly what tier 2 draws from all 27 (with an unbounded reach the cheap loop left square
 * seams in the picture: rendered from the twin and looked at, 2026-10-12). One such lattice is a
 * tidy row of dots; two, the second shifted by GRAIN_SHIFT, fill the surface.
 */
export const GRAIN_JITTER = 0.15;
export const GRAIN_REACH = 0.75;
export const GRAIN_SHIFT = [0.5, 0.37, 0.71];
/** How far into its own radius a granule's bright middle goes before it dims toward its rim. */
export const GRAIN_EDGE = 0.25;
/** A granule's rim against its middle (a dome, not a plate), and the lanes' half-width, in granule radii. */
export const GRAIN_DOME = 0.3;
export const GRAIN_LANE = 0.28;
/** The share of its life a granule takes to grow, and again to shrink away. */
export const GRAIN_GROW = 0.25;
/** The camera's distance from the centre, Sun radii, between which the map gives way to the drawn surface. */
export const CLOSE_FROM = 2.2;
export const CLOSE_FULL = 1.35;
/**
 * The mip of the map that stands for its colour from very close: past the last one, which is the
 * whole map's mean, one colour. (A mip that still had texels in it, 32 round, was tried first: at
 * the poles its texels are wedges, and the look of 2026-10-12 showed a pinwheel there.)
 */
export const CLOSE_MIP = 12;
/** Above this the brightest channel is bent under 1 by a soft shoulder: nothing on the disc clips to white. */
export const HOT_KNEE = 0.78;
export const GRAIN_LIFE_S = 45;
/** The shader's clock counts lives and wraps here; a cell's seed is its birth number modulo this, so the wrap is seamless. */
export const GRAIN_WRAP = 64;
/** The larger cells across one radius, and how far a granule drifts over its life, in its own cell widths (illustrative). */
export const SUPER_CELLS = 8;
export const GRAIN_DRIFT = 0.2;
/** The mean of the shade the grain multiplies by, measured by tests/test_sun.mjs: taken off so the disc's brightness holds. */
export const GRAIN_MEAN = 0.35;
/** How much brighter than the photosphere a facula is drawn at its strongest (illustrative). */
export const FACULA_GAIN = 0.3;
/** One sway of a prominence, and one breath of the corona, in app seconds (illustrative). */
export const PROM_SWAY_S = 24;
export const CORONA_BREATH_S = 60;
/** Prominences fade in between these disc shares: below, the tallest is a pixel or two. */
export const PROM_FROM = 0.1;
export const PROM_FULL = 0.3;
/** Peak brightness of a prominence and of a CME's front, against the disc's 1 (illustrative). */
export const PROM_GAIN = 0.9;
export const CME_GAIN = 1.0;
/**
 * A CME's cloud is drawn from this disc share up, full from twice it: far under SUN_DETAIL_AT,
 * because the camera has to stand well back to have a cloud twenty radii out in the view. At 0.012
 * the disc is some ten pixels across in a view 900 tall and the cloud's reach is the whole view.
 */
export const CME_FROM = 0.012;
/** The phases everything holds under reduced motion: a still picture of the same Sun. */
export const STILL = { grain: 0.37, sway: 0.2, breath: 0.6 };
/** The grain fades in between these disc shares: below, a cell is under two pixels. */
export const GRAIN_FROM = 0.25;
export const GRAIN_FULL = 0.8;
/** A spot's brightness, as a share of the photosphere round it (illustrative). */
export const UMBRA = 0.22;
export const PENUMBRA = 0.72;
/** The umbra's share of a group's drawn radius. */
export const UMBRA_SHARE = 0.45;
/** The corona's plane, in Sun radii from the centre to its edge, and its brightness at the limb. */
export const CORONA_RADII = 7;
export const CORONA_GAIN = 0.9;
/** SDO's picture fades in over this long when it arrives, wall-clock ms (scene/sunimage.js). */
export const IMAGE_ARRIVE_MS = 1200;
/** The 171 ramp's red against its green (fitted, the shader's aia171), the picture's mean green as linear light, and the map's mean luminance (linear). */
export const AIA171_RED = 1.44;
export const AIA171_MEAN_LIN = 0.096;
export const MAP_LUMA = 0.929;
/**
 * THE LOOPS ARE OFF FOR RELEASE 1.2.0 (the review of 2026-10-15: seen from the Earth's side they read as
 * dashes and nested coils). The code stays; nothing draws them while this is false. opts.loops overrides
 * it for tests only.
 */
export const LOOPS_ON = false;
/**
 * The picture is drawn where SDO saw a place at least this share as squarely as the camera does (fading
 * between the two): over a pole the picture's edge-on strip would be stretched four times and more. Seen
 * from the Earth's side the two angles are the same and the whole face is the picture. (A look of
 * 2026-10-15 from over the north pole showed the smear.)
 */
export const IMAGE_STRETCH = [0.3, 0.6];
/** Loops: regions given loops at once by tier, loops per region by tier, and their shape (all illustrative). */
export const LOOP_SLOTS = [4, 8, 8];
export const LOOPS_PER = [2, 3, 3];
export const LOOP_STEPS = 20;
export const LOOP_SPAN_K = 3.5;
export const LOOP_SPAN_MIN = 0.035;
export const LOOP_SPAN_MAX = 0.14;
/** Joy's law, as a share of the latitude: a group's axis is tilted about half its latitude, the leading end toward the equator. */
export const LOOP_JOY = 0.5;
/** A loop's width as a share of its region's span, and at least this angle seen from the camera (about 1.5 pixels in 900). */
export const LOOP_WIDTH = 0.03;
export const LOOP_MIN_ANGLE = 0.0016;
export const LOOP_GAIN = 0.3;

/** The grey atmosphere's temperature where a ray leaving at cosine `mu` comes from. */
export function limbTemperature(mu) {
  return T_EFF * Math.pow(0.75 * (Math.max(0, Math.min(1, mu)) + 2 / 3), 0.25);
}

/** Planck's law at one wavelength, without its constant: 1 / (exp(hc / (lambda k T)) - 1). */
function planck(nm, T) { return 1 / (Math.exp(HC_OVER_K / (nm * T)) - 1); }

/** The model: brightness at `mu` over brightness at the centre, at `nm`. Twin of the GLSL `limb`. */
export function modelLimb(mu, nm) {
  return planck(nm, limbTemperature(mu)) / planck(nm, limbTemperature(1));
}

/** The measurement at 550 nm. */
export function measuredLimb550(mu) {
  const m = Math.max(0, Math.min(1, mu));
  return LIMB_550[0] + LIMB_550[1] * m + LIMB_550[2] * m * m;
}

/** The Carrington rotation number at a time, near enough (rotation 1 began on 1853-11-09): it only seeds the corona's pattern. */
export function carringtonNumber(tMs) {
  return Math.floor((tMs / 86400000 + 2440587.5 - 2398167.4) / CARRINGTON_SYNODIC_DAYS) + 1;
}

export const SUN_VERT = /* glsl */`
#include <common>
#include <logdepthbuf_pars_vertex>
varying vec2 vUv;
varying vec3 vNormalW;
varying vec3 vPosW;
varying vec3 vPosL;
void main() {
  vUv = uv;
  vPosL = position;
  vec4 worldPos = modelMatrix * vec4( position, 1.0 );
  vPosW = worldPos.xyz;
  vNormalW = normalize( mat3( modelMatrix ) * normal );
  gl_Position = projectionMatrix * viewMatrix * worldPos;
  #include <logdepthbuf_vertex>
}
`;

/** Neighbour offsets of the cellular grain: all 27 cells (tier 2), or 8 on the point's near side (tiers 0 and 1). */
const CELLS_LOOP_FULL = `  for ( int z = -1; z <= 1; z++ ) for ( int y = -1; y <= 1; y++ ) for ( int x = -1; x <= 1; x++ ) {
    vec3 g = vec3( float( x ), float( y ), float( z ) );`;
const CELLS_LOOP_NEAR = `  vec3 s = 2.0 * step( vec3( 0.5 ), f ) - 1.0;   // toward the nearer face, per axis
  for ( int z = 0; z <= 1; z++ ) for ( int y = 0; y <= 1; y++ ) for ( int x = 0; x <= 1; x++ ) {
    vec3 g = vec3( float( x ), float( y ), float( z ) ) * s;`;

function cellsGlsl( cheap ) {
  return `// Granules that live and die, as two offset lattices of round cells. Each lattice cell holds one granule:
// born at 't' whole plus its own offset, grown by GRAIN_GROW of its life, shrinking away over the last
// GRAIN_GROW, gone at the next whole and born again somewhere else in its lattice cell (seeded by its birth
// number). Its radius and its light are nothing at birth and at death, so nothing jumps. 'flow' carries its
// point across its lattice cell over the life: the drift out of a larger cell.
// ROUND, NOT A POLYGON MESH. A place belongs to the granule whose point is nearest IN THAT GRANULE'S OWN
// RADII (u = distance / radius), so the border of two granules is an arc of a circle and never a straight
// facet; a granule is a dome, bright in its middle and dimmer toward its rim; and beyond every granule's
// radius there is only lane.
// u1, u2: the nearest and the second nearest, in radii. a1: the nearest one's light.
// ${cheap ? 'Tiers 0 and 1 read the 8 cells on the near side of the point, not all 27: no other cell can reach it (GRAIN_REACH).' : 'Tier 2 reads all 27 neighbouring cells.'}
void cellsOf( vec3 p, float t, vec3 flow, float salt, inout float u1, inout float u2, inout float a1 ) {
  vec3 i = floor( p );
  vec3 f = fract( p );
${cheap ? CELLS_LOOP_NEAR : CELLS_LOOP_FULL}
    vec3 h = hash3( i + g + salt );
    float age = h.x + t;
    float born = floor( age );
    float ph = age - born;
    vec3 o = 0.5 + ${GRAIN_JITTER.toFixed(2)} * ( 2.0 * hash3( i + g + salt + mod( born, ${GRAIN_WRAP.toFixed(1)} ) * vec3( 0.37, 0.61, 0.83 ) ) - 1.0 ) + flow * ( ph - 0.5 );
    float w = smoothstep( 0.0, ${GRAIN_GROW.toFixed(2)}, ph ) * smoothstep( 0.0, ${GRAIN_GROW.toFixed(2)}, 1.0 - ph );
    float u = length( g + o - f ) / max( ${GRAIN_REACH.toFixed(2)} * w * ( 0.75 + 0.25 * h.y ), 1e-4 );
    if ( u < u1 ) { u2 = u1; u1 = u; a1 = smoothstep( 0.0, 0.4, w ) * ( 0.7 + 0.3 * h.z ); } else if ( u < u2 ) { u2 = u; }
  }
}
// x: the nearest granule, in its radii (1 and over: no granule here). y: its light. z: the gap to the next, small on a lane.
vec3 cells( vec3 p, float t, vec3 flow ) {
  float u1 = 8.0;
  float u2 = 8.0;
  float a1 = 0.0;
  cellsOf( p, t, flow, 0.0, u1, u2, a1 );
  cellsOf( p + vec3( ${GRAIN_SHIFT.map((x) => x.toFixed(2)).join(', ')} ), t + 0.5, flow, 31.0, u1, u2, a1 );
  return vec3( u1, a1, min( u2, 1.0 ) - u1 );
}`;
}

/** The larger cells' flow at a point of the unit sphere: zero at a cell's middle, outward, zero again on its border. Twin of the GLSL. */
export function superFlow(p) {
  const q = [0, 1, 2].map((k) => p[k] * SUPER_CELLS + 0.8 * Math.sin(p[(k + 1) % 3] * SUPER_CELLS * 0.9));
  return { q, flow: q.map((v) => Math.sin(6.2831853 * v)) };
}

/**
 * The JS twin of the shader's \`cells\` (same hash, same lives, same two lattices), in doubles, so a
 * node test can check that reading 8 cells instead of 27 changes nothing, and watch one cell live and die.
 * @param {number[]} p  a point on the lattice (the unit-sphere point times the scale)
 * @param {number} t    lives elapsed, 0..GRAIN_WRAP
 * @param {boolean} near  tiers 0 and 1
 * @param {number[]} [flow]  the drift over one life, lattice units
 * @returns {number[]} [the nearest granule in its own radii, its light, the gap to the next]
 */
export function cellsTwin(p, t, near, flow = [0, 0, 0]) {
  const fract = (x) => x - Math.floor(x);
  const hash = (a, b, c) => {
    const x = a * 127.1 + b * 311.7 + c * 74.7, y = a * 269.5 + b * 183.3 + c * 246.1, z = a * 113.5 + b * 271.9 + c * 124.6;
    return [fract(Math.sin(x) * 43758.5453123), fract(Math.sin(y) * 43758.5453123), fract(Math.sin(z) * 43758.5453123)];
  };
  const step = (a, b, x) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
  let u1 = 8, u2 = 8, a1 = 0;
  const lattice = (q, tt, salt) => {
    const i = [Math.floor(q[0]), Math.floor(q[1]), Math.floor(q[2])];
    const f = [q[0] - i[0], q[1] - i[1], q[2] - i[2]];
    const s = f.map((v) => (near ? (v < 0.5 ? -1 : 1) : 1));
    const lo = near ? 0 : -1;
    for (let z = lo; z <= 1; z++) for (let y = lo; y <= 1; y++) for (let x = lo; x <= 1; x++) {
      const g = near ? [x * s[0], y * s[1], z * s[2]] : [x, y, z];
      const id = [i[0] + g[0] + salt, i[1] + g[1] + salt, i[2] + g[2] + salt];
      const h = hash(id[0], id[1], id[2]);
      const age = h[0] + tt;
      const born = Math.floor(age);
      const ph = age - born;
      const m = born % GRAIN_WRAP;
      const j = hash(id[0] + m * 0.37, id[1] + m * 0.61, id[2] + m * 0.83);
      const w = step(0, GRAIN_GROW, ph) * step(0, GRAIN_GROW, 1 - ph);
      const r = [0, 1, 2].map((k) => g[k] + 0.5 + GRAIN_JITTER * (2 * j[k] - 1) + flow[k] * (ph - 0.5) - f[k]);
      const u = Math.hypot(r[0], r[1], r[2]) / Math.max(GRAIN_REACH * w * (0.75 + 0.25 * h[1]), 1e-4);
      if (u < u1) { u2 = u1; u1 = u; a1 = step(0, 0.4, w) * (0.7 + 0.3 * h[2]); } else if (u < u2) { u2 = u; }
    }
  };
  lattice(p, t, 0);
  lattice([p[0] + GRAIN_SHIFT[0], p[1] + GRAIN_SHIFT[1], p[2] + GRAIN_SHIFT[2]], t + 0.5, 31);
  return [u1, a1, Math.min(u2, 1) - u1];
}

/** The shade the grain multiplies the photosphere by, 0 in a lane to 1 in the middle of a granule at the height of its life. Twin of the GLSL. */
export function grainShade(u, light, gap) {
  if (!(u < 1)) return 0;
  const x = Math.min(1, Math.max(0, (u - GRAIN_EDGE) / (1 - GRAIN_EDGE)));
  const y = Math.min(1, Math.max(0, gap / GRAIN_LANE));
  return y * y * (3 - 2 * y) * (GRAIN_DOME + (1 - GRAIN_DOME) * (1 - x * x * (3 - 2 * x))) * light;
}

/**
 * Which scale the grain is drawn at: 0 is GRAIN_CELLS across the radius, each whole number twice as
 * many, up to GRAIN_LEVEL_MAX. `camRadii` is the camera's distance from the Sun's centre in radii and
 * `f` the projection's 1 / tan(half the vertical field), so f / (camRadii - 1) is how many half-views
 * tall one radius of surface is, straight under the camera. Pure; the shader is handed the number.
 */
export function grainLevel(camRadii, f) {
  if (!(camRadii > 1) || !(f > 0)) return GRAIN_LEVEL_MAX;
  const level = Math.log2(f / ((camRadii - 1) * GRAIN_CELLS * GRAIN_TARGET));
  return Math.min(GRAIN_LEVEL_MAX, Math.max(0, level));
}

/** How far the map has given way to the drawn surface, 0..1, at a camera distance in radii. Pure. */
export function closeShare(camRadii) {
  if (!Number.isFinite(camRadii)) return 0;
  const x = Math.min(1, Math.max(0, (CLOSE_FROM - camRadii) / (CLOSE_FROM - CLOSE_FULL)));
  return x * x * (3 - 2 * x);
}

/** The soft shoulder: a brightness above HOT_KNEE is bent toward 1 and never reaches it. Twin of the GLSL. */
export function hotShoulder(m) {
  if (!(m > HOT_KNEE)) return m;
  return HOT_KNEE + (1 - HOT_KNEE) * (1 - Math.exp(-(m - HOT_KNEE) / (1 - HOT_KNEE)));
}

function sunFragment( cheap ) {
  return `
#include <common>
#include <logdepthbuf_pars_fragment>
uniform sampler2D uMap;
uniform float uHasMap;
uniform vec3 uTint;
uniform float uTime;        // granule lives elapsed (app seconds / GRAIN_LIFE_S), wrapped at GRAIN_WRAP
uniform float uGrain;       // 0 far away and at tier 0, 1 close
uniform float uLevel;       // the grain's scale: 0 is GRAIN_CELLS across the radius, each whole number twice as many
uniform float uClose;       // 0 while the map carries the picture, 1 from very close, where the drawn surface does
uniform vec3 uCentre;       // the Sun's centre and radius in the scene, for the sphere's own normal
uniform float uRadius;
uniform vec4 uSpots[ ${MAX_SPOTS} ];   // xyz: the group's place on the unit sphere, body-fixed; w: its radius, radians
uniform int uSpotCount;
uniform vec4 uFlares[ ${MAX_FLARES} ]; // xyz: the flaring region's place; w: the flare's brightness now
uniform int uFlareCount;
uniform sampler2D uImage;   // SDO's picture of the day, cropped to the disc (scene/sunimage.js)
uniform float uImageOn;     // 0 with none; how strongly it is drawn
uniform vec3 uImageC;       // where it was taken from, its right (west) and its up (north), in the Sun's axes
uniform vec3 uImageW;
uniform vec3 uImageN;
uniform float uImageR;      // the Sun's radius as a share of the texture's side
uniform float uImageGain;
uniform vec2 uImageEdge;    // the cosines from its middle over which it fades in: its own limb
varying vec2 vUv;
varying vec3 vNormalW;
varying vec3 vPosW;
varying vec3 vPosL;

const float T_EFF = ${T_EFF.toFixed(1)};
const float HC_OVER_K = ${HC_OVER_K.toExponential(6)};
float planck( float nm, float T ) { return 1.0 / ( exp( HC_OVER_K / ( nm * T ) ) - 1.0 ); }
// Limb darkening of a grey atmosphere, per colour (the JS twin is modelLimb in scene/sun.js).
vec3 limb( float mu ) {
  float T  = T_EFF * pow( 0.75 * ( mu + 2.0 / 3.0 ), 0.25 );
  float T1 = T_EFF * pow( 0.75 * ( 1.0 + 2.0 / 3.0 ), 0.25 );
  return vec3( planck( ${CHANNEL_NM[0].toFixed(1)}, T ) / planck( ${CHANNEL_NM[0].toFixed(1)}, T1 ),
               planck( ${CHANNEL_NM[1].toFixed(1)}, T ) / planck( ${CHANNEL_NM[1].toFixed(1)}, T1 ),
               planck( ${CHANNEL_NM[2].toFixed(1)}, T ) / planck( ${CHANNEL_NM[2].toFixed(1)}, T1 ) );
}

// SDO's false-colour ramp for AIA 171 angstrom, sRGB in and out: green is the intensity, red rises
// 1.44 times as fast and saturates, blue only in the brightest. FITTED on the picture of 2026-10-15
// 16:56:58 (the mean red and blue of its disc pixels in twenty bins of green, every bin within 0.03).
vec3 aia171( float g ) {
  g = clamp( g, 0.0, 1.0 );
  return vec3( min( 1.0, ${AIA171_RED.toFixed(2)} * g ), g, 0.8 * pow( max( g - 0.62, 0.0 ) / 0.38, 1.7 ) );
}

vec3 hash3( vec3 p ) {
  p = vec3( dot( p, vec3( 127.1, 311.7, 74.7 ) ), dot( p, vec3( 269.5, 183.3, 246.1 ) ), dot( p, vec3( 113.5, 271.9, 124.6 ) ) );
  return fract( sin( p ) * 43758.5453123 );
}
${cellsGlsl(cheap)}
// The shade of one scale of the grain: bright in a granule's middle, dark in the lanes, by its weight.
vec2 grainAt( vec3 p, float scale, float t, vec3 flow ) {
  vec3 c = cells( p * scale, t, flow );
  if ( c.x >= 1.0 ) return vec2( 0.0 );
  float dome = ${GRAIN_DOME.toFixed(2)} + ${(1 - GRAIN_DOME).toFixed(2)} * ( 1.0 - smoothstep( ${GRAIN_EDGE.toFixed(2)}, 1.0, c.x ) );
  return vec2( smoothstep( 0.0, ${GRAIN_LANE.toFixed(2)}, c.z ) * dome * c.y, c.y );
}

void main() {
  #include <logdepthbuf_fragment>
  // The normal of the SPHERE where this line of sight meets it, not the mesh's: a coarse mesh then
  // shows no facet in the limb darkening. (The mesh lies inside the sphere, so the line always meets it.)
  vec3 ray = normalize( vPosW - cameraPosition );
  vec3 n = normalize( vNormalW );
  if ( uRadius > 0.0 ) {
    vec3 oc = cameraPosition - uCentre;
    float along = dot( oc, ray );
    float disc = along * along - ( dot( oc, oc ) - uRadius * uRadius );
    if ( disc > 0.0 ) n = normalize( oc + ray * ( - along - sqrt( disc ) ) );
  }
  float mu = clamp( dot( n, - ray ), 0.0, 1.0 );
  vec3 body = texture2D( uMap, vUv ).rgb;
  // From very close the map gives way to its own mean colour: no texel of it is on the screen.
  if ( uClose > 0.0 ) body = mix( body, textureLod( uMap, vec2( 0.5 ), ${CLOSE_MIP.toFixed(1)} ).rgb, uClose );
  // The map is one pale white with a faint mottle (internal #280): the Sun is white to the eye. The soft
  // shoulder at the end of this shader keeps the grain from clipping.
  vec3 colour = mix( uTint, body, uHasMap ) * limb( mu );

  vec3 p = normalize( vPosL );
  float lanes = 0.5;
  float network = 0.0;
  if ( uGrain > 0.0 ) {
    // The larger cells: q is whole at a cell's middle and midway between two wholes at its border.
    vec3 q = p * ${SUPER_CELLS.toFixed(1)} + 0.8 * sin( p.yzx * ${(SUPER_CELLS * 0.9).toFixed(1)} );   // bent, so the borders are not a grid
    vec3 flow = ${GRAIN_DRIFT.toFixed(2)} * sin( 6.2831853 * q );
    // Two neighbouring scales, cross-faded over the middle of the step between them; one alone at either end.
    float lower = floor( uLevel );
    float blend = smoothstep( 0.3, 0.7, uLevel - lower );
    float scale = ${GRAIN_CELLS.toFixed(1)} * exp2( lower );
    vec2 g = vec2( 0.0 );
    if ( blend < 1.0 ) g += ( 1.0 - blend ) * grainAt( p, scale, uTime, flow );
    if ( blend > 0.0 ) g += blend * grainAt( p, scale * 2.0, uTime + 7.3, flow );
    lanes = g.x;
    // Foreshortened into the limb the cells run together, as they do in a photograph. The lanes are
    // cooler gas: darker, and redder (the blue falls most).
    float contrast = mix( ${GRAIN_CONTRAST.toFixed(2)}, ${GRAIN_CONTRAST_CLOSE.toFixed(2)}, uClose ) * uGrain * smoothstep( 0.05, 0.45, mu );
    colour *= 1.0 + contrast * ( lanes - ${GRAIN_MEAN.toFixed(2)} ) * vec3( 0.85, 1.0, 1.3 );
    vec3 k = -cos( 6.2831853 * q );
    network = smoothstep( 0.9, 0.99, max( k.x, max( k.y, k.z ) ) ) * smoothstep( 0.35, 0.75, g.y );   // a thin border, in patches
    // From very close the larger cells show too, faintly: brighter in their middles.
    colour *= 1.0 - 0.05 * uClose * uGrain * ( k.x + k.y + k.z ) / 3.0;
  }

  float plage = 0.0;
  for ( int i = 0; i < ${MAX_SPOTS}; i++ ) {
    if ( i >= uSpotCount ) break;
    float a = acos( clamp( dot( p, uSpots[ i ].xyz ), -1.0, 1.0 ) );
    float r = uSpots[ i ].w * ( 1.0 + 0.12 * ( lanes - 0.5 ) * uGrain );   // a ragged edge where the grain is drawn
    float pen = 1.0 - smoothstep( r * 0.85, r, a );
    float umb = 1.0 - smoothstep( r * ${(UMBRA_SHARE * 0.8).toFixed(3)}, r * ${UMBRA_SHARE.toFixed(3)}, a );
    colour *= mix( 1.0, ${PENUMBRA.toFixed(2)}, pen ) * mix( 1.0, ${(UMBRA / PENUMBRA).toFixed(4)}, umb );
    plage = max( plage, ( 1.0 - smoothstep( r * 1.2, r * 3.2, a ) ) * ( 1.0 - pen ) );
  }

  // Faculae: toward the limb the lanes of the network, and round a group, are bright, not dark.
  float towardLimb = ( 1.0 - smoothstep( 0.4, 0.72, mu ) ) * smoothstep( 0.03, 0.15, mu );
  colour *= 1.0 + ${FACULA_GAIN.toFixed(2)} * uGrain * towardLimb * min( 1.0, network + plage ) * ( 1.0 - lanes ) * ( 1.0 - lanes );

  // THE DRAWN SURFACE IN THE PICTURE'S PALETTE, while the picture is drawn: its brightness without the
  // limb darkening (grain, spots and the map's mottling kept), as 171 angstrom light's mean green, brighter
  // toward the limb as the picture is (the limb's ring measured 1.7 times its middle), through aia171.
  // Drawn, not observed: the card says the far side is drawn.
  float plain = dot( colour, vec3( 0.2126, 0.7152, 0.0722 ) ) / max( limb( mu ).g, 0.05 ) / ${MAP_LUMA.toFixed(3)};
  float g171 = pow( max( ${AIA171_MEAN_LIN.toFixed(4)} * plain * ( 1.0 + 0.7 * pow( 1.0 - mu, 3.0 ) ), 0.0 ), 1.0 / 2.2 );
  colour = mix( colour, pow( aia171( g171 ), vec3( 2.2 ) ) * uImageGain, uImageOn );

  // THE FACE OF THE DAY: where SDO's picture saw this place, the picture (its own limb, its own colour)
  // in place of all of the above, faded in over the picture's own limb, and only where this camera does
  // not see the place much more squarely than SDO did (IMAGE_STRETCH): seen from over a pole, the strip
  // the picture saw edge-on would be a smear of stretched pixels, and the modelled disc is drawn there.
  // Read everywhere, so the texture's mipmaps have their derivatives; weighed to nothing with no picture.
  float sdo = dot( p, uImageC );
  float seen = smoothstep( uImageEdge.x, uImageEdge.y, sdo ) * smoothstep( ${IMAGE_STRETCH[0].toFixed(2)}, ${IMAGE_STRETCH[1].toFixed(2)}, sdo / max( mu, 0.02 ) ) * uImageOn;
  vec2 iuv = vec2( 0.5 + uImageR * dot( p, uImageW ), 0.5 - uImageR * dot( p, uImageN ) );
  colour = mix( colour, texture2D( uImage, iuv ).rgb * uImageGain, seen );

  // Flares: a white kernel and a wider glow at the region, as bright as the clock's time makes it.
  for ( int i = 0; i < ${MAX_FLARES}; i++ ) {
    if ( i >= uFlareCount ) break;
    float a = acos( clamp( dot( p, uFlares[ i ].xyz ), -1.0, 1.0 ) );
    float w = uFlares[ i ].w;
    float r = 0.018 + 0.022 * w;
    colour += vec3( 1.0, 0.96, 0.88 ) * w * ( 1.6 * exp( - a * a / ( r * r ) ) + 0.25 * exp( - a / ( r * 4.0 ) ) );
  }

  // Nothing clips to white: above the knee the brightest channel is bent under 1, and the others with it.
  float top = max( colour.r, max( colour.g, colour.b ) );
  if ( top > ${HOT_KNEE.toFixed(2)} ) colour *= ( ${HOT_KNEE.toFixed(2)} + ${(1 - HOT_KNEE).toFixed(2)} * ( 1.0 - exp( - ( top - ${HOT_KNEE.toFixed(2)} ) / ${(1 - HOT_KNEE).toFixed(2)} ) ) ) / top;

  gl_FragColor = vec4( colour, 1.0 );
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;
}

/** The photosphere's fragment shader at tier 2: the full 27-cell grain. */
export const SUN_FRAG = sunFragment( false );
/** Tiers 0 and 1: the same shader with the 8-cell grain (internal #549: the grain cost 9.5 ms a frame at 1440 x 900 on an Iris Plus 640). */
export const SUN_FRAG_CHEAP = sunFragment( true );


export const CORONA_VERT = /* glsl */`
#include <common>
#include <logdepthbuf_pars_vertex>
varying vec2 vP;
void main() {
  vP = position.xy;   // in Sun radii: the plane is a child of the Sun's unit sphere
  gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
  #include <logdepthbuf_vertex>
}
`;

export const CORONA_FRAG = /* glsl */`
#include <common>
#include <logdepthbuf_pars_fragment>
uniform float uOpacity;
uniform float uNorth;   // the angle from the plane's +Y round to the Sun's north pole, as drawn
uniform float uSeed;
uniform float uTime;    // one breath of the corona, 0..1 (app seconds / CORONA_BREATH_S, wrapped)
varying vec2 vP;

float hash1( float n ) { return fract( sin( n * 91.3458 + uSeed * 7.13 ) * 47453.5453 ); }
// Smooth noise round a circle: 'cellsRound' steps in one turn, and it closes on itself.
float ring( float turn, float cellsRound ) {
  float x = turn * cellsRound;
  float i = floor( x );
  float f = fract( x );
  f = f * f * ( 3.0 - 2.0 * f );
  return mix( hash1( mod( i, cellsRound ) + cellsRound * 3.0 ), hash1( mod( i + 1.0, cellsRound ) + cellsRound * 3.0 ), f );
}

void main() {
  #include <logdepthbuf_fragment>
  float r = length( vP );
  if ( r < 0.98 ) discard;   // the disc itself; the sphere covers it anyway
  float angle = atan( vP.x, vP.y ) - uNorth;         // 0 toward the Sun's north, as drawn
  // The streamers lean a quarter of a degree and back, more the farther out; whole breaths, so the wrap is seamless.
  float turn = fract( angle / 6.2831853 + 0.0007 * sin( 6.2831853 * ( uTime + 0.15 * r ) ) * smoothstep( 1.0, 3.0, r ) );
  float equator = abs( sin( angle ) );               // 1 over the equator's two limbs, 0 over the poles
  // Streamers: a few broad ones, kept to low latitudes, and a finer set that breaks their outline.
  float broad = ring( turn, 5.0 );
  float fine  = ring( turn, 13.0 );
  float reach = clamp( ( 0.15 + 0.85 * smoothstep( 0.25, 0.85, broad ) ) * mix( 0.2, 1.0, equator ) + 0.3 * ( fine - 0.5 ), 0.0, 1.0 );
  // Polar rays: thin, many, only where the streamers are not.
  float rays = 0.75 + 0.25 * ring( turn, 96.0 ) * ( 1.0 - equator );
  // Steep over a hole, shallow along a streamer; and thinned with distance so the far field is sky, not haze.
  float fall = pow( r, -mix( 6.0, 2.6, reach ) ) / ( 1.0 + 0.15 * r * r );
  float inner = pow( r, -16.0 );                     // the bright ring at the limb
  // It breathes: a faint wave of brightness moving outward, each streamer out of step with the next.
  fall *= 1.0 + 0.07 * sin( 6.2831853 * ( 0.45 * r - 2.0 * uTime + 1.3 * broad ) ) * smoothstep( 1.05, 1.6, r );
  float edge = 1.0 - smoothstep( ${(CORONA_RADII * 0.6).toFixed(2)}, ${CORONA_RADII.toFixed(2)}, r );
  float light = ( 0.5 * inner + 0.5 * fall * rays ) * edge * smoothstep( 0.98, 1.01, r );
  // Pearly: the photosphere's light scattered by electrons is white. A little warm at the limb, never blue or grey.
  vec3 pearl = mix( vec3( 1.0, 0.94, 0.84 ), vec3( 1.0, 0.975, 0.94 ), smoothstep( 1.0, 2.5, r ) );
  gl_FragColor = vec4( pearl * light * ${CORONA_GAIN.toFixed(2)} * uOpacity, 1.0 );
  #include <colorspace_fragment>
}
`;

export const PROM_VERT = /* glsl */`
#include <common>
#include <logdepthbuf_pars_vertex>
varying vec2 vQ;
void main() {
  vQ = vec2( position.x * 2.0, position.y + 0.5 );   // x: -1..1 across the sheet; y: 0 at the surface, 1 at its top
  gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
  #include <logdepthbuf_vertex>
}
`;

/** A prominence: one upright sheet, three nested loops (uKind 0) or a hedgerow (uKind 1). Additive; soft on every edge. */
export const PROM_FRAG = /* glsl */`
#include <common>
#include <logdepthbuf_pars_fragment>
uniform float uOpacity;
uniform float uKind;
uniform float uSeed;
uniform float uTime;    // one sway, 0..1 (app seconds / PROM_SWAY_S, wrapped)
uniform float uHot;     // 0, or the brightness of the flare of class M or X now fading at this region
varying vec2 vQ;

float hash1( float n ) { return fract( sin( n * 127.1 + uSeed * 311.7 ) * 43758.5453 ); }
float wobble1( float x ) {
  float i = floor( x );
  float f = fract( x );
  f = f * f * ( 3.0 - 2.0 * f );
  return mix( hash1( i ), hash1( i + 1.0 ), f );
}
// One arch: an ellipse 'a' wide and 'b' tall standing on the surface, soft over 'thick'.
float arch( vec2 q, float a, float b, float thick ) {
  float d = abs( length( vec2( q.x / a, q.y / b ) ) - 1.0 ) * min( a, b );
  return exp( - d * d / ( thick * thick ) );
}

void main() {
  #include <logdepthbuf_fragment>
  vec2 q = vQ;
  float sway = sin( 6.2831853 * ( uTime + uSeed ) );
  float light = 0.0;
  if ( uKind < 0.5 ) {
    q.x += ( 0.05 * sway + 0.2 * ( uSeed - 0.5 ) ) * q.y;             // it leans, and sways about the lean
    float along = atan( q.y, q.x );                                    // 0 at one foot, pi at the other
    // Three strands that do not share a centre, knots of light sliding along two of them, and a haze between.
    light  = arch( q, 0.72, 0.90, 0.028 ) * ( 0.6 + 0.4 * sin( 7.0 * along - 6.2831853 * 2.0 * uTime + 20.0 * uSeed ) );
    light += 0.75 * arch( q - vec2( 0.10, 0.0 ), 0.50, 0.62, 0.024 ) * ( 0.6 + 0.4 * sin( 5.0 * along + 6.2831853 * 3.0 * uTime ) );
    light += 0.55 * arch( q + vec2( 0.16, 0.0 ), 0.30, 0.36, 0.020 );
    light += 0.2 * arch( q, 0.66, 0.80, 0.11 );
    light += 0.3 * exp( - 9.0 * q.y ) * ( 1.0 - smoothstep( 0.45, 0.9, abs( q.x ) ) );   // the glow at its feet
  } else {
    float top = ( 0.45 + 0.5 * wobble1( 3.0 * q.x + 10.0 ) ) * ( 1.0 - 0.6 * q.x * q.x );   // a ragged top, lower at the ends
    float body = 1.0 - smoothstep( 0.5 * top, top, q.y );
    float threads = 0.5 + 0.5 * wobble1( 22.0 * ( q.x + 0.05 * sway * q.y ) + 40.0 );
    float knots = 0.72 + 0.28 * sin( 11.0 * q.y + 6.2831853 * ( wobble1( 5.0 * q.x ) + uTime ) );   // knots sinking, as the gas rains back
    light = 0.9 * body * threads * knots * ( 1.0 - smoothstep( 0.55, 0.97, abs( q.x ) ) );
  }
  light *= uOpacity * ( 1.0 + 0.8 * uHot ) * ( 1.0 - smoothstep( 0.9, 1.0, vQ.y ) ) * ( 1.0 - smoothstep( 0.85, 1.0, abs( vQ.x ) ) );
  // Hydrogen-alpha red where it is thin, white where it is densest.
  vec3 colour = mix( vec3( 1.0, 0.22, 0.16 ), vec3( 1.0, 0.92, 0.85 ), smoothstep( 0.9, 2.4, light ) );
  gl_FragColor = vec4( colour * light * ${PROM_GAIN.toFixed(2)}, 1.0 );
  #include <colorspace_fragment>
}
`;

/**
 * A CME, drawn in the plane of the sky through the Sun's centre (the corona's own plane and vertex
 * shader), as a white-light coronagraph shows one, in three parts:
 *   the FRONT   a shell of radius uR about the Sun, kept to the cone of the reported half-angle about
 *               uDir. Along each line of sight the shell is met at two points, toward the camera and
 *               away; where they lie inside the cone it shows, brightest where the line grazes it:
 *               thrown sideways it is a loop, thrown at the camera a ring round the Sun (a halo);
 *   the CAVITY  behind the front, much fainter than it and not empty;
 *   the CORE    a bright knot at CME_CORE_AT of the way out along uDir: the erupted prominence.
 * And the loop's two legs, faint, back toward the Sun along the cone's edge. Pearly white: this is
 * sunlight scattered by electrons. The place of the front is the catalogue's; the rest is the picture's.
 */
export const CME_CORE_AT = 0.42;
export const CME_FRAG = /* glsl */`
#include <common>
#include <logdepthbuf_pars_fragment>
uniform float uOpacity;
uniform float uR;         // the front's distance from the Sun's centre, radii
uniform float uCosHalf;   // the cosine of the cone's reported half-angle
uniform vec3 uDir;        // the reported direction in the plane's own axes: x right, y up, z toward the camera
varying vec2 vP;
void main() {
  #include <logdepthbuf_fragment>
  float b = length( vP );
  float s = b / uR;                                                     // 0 on the Sun's centre line, 1 at the front
  if ( s > 1.15 || b < 0.97 ) discard;
  float depth = sqrt( max( uR * uR - b * b, 0.0 ) );
  float toward = dot( normalize( vec3( vP, depth ) ), uDir );
  float away = dot( normalize( vec3( vP, - depth ) ), uDir );
  float inside = max( toward, away );
  float cone = smoothstep( uCosHalf - 0.1, uCosHalf + 0.06, inside );
  // The front: a bright loop with a sharp leading edge and a softer inner one, finely striated.
  float lead = ( s - 0.95 ) / ( s > 0.95 ? 0.045 : 0.085 );
  float ripple = 0.86 + 0.14 * sin( 23.0 * atan( vP.y, vP.x ) + 1.7 * uR ) * sin( 7.0 * atan( vP.y, vP.x ) - uR );
  float front = exp( - lead * lead ) * ripple;
  // A thin sheath of compressed corona just ahead of it.
  float sheath = 0.12 * ( 1.0 - smoothstep( 0.98, 1.15, s ) ) * step( 0.95, s );
  // The cavity: darker than the front and the core, not empty.
  float cavity = 0.09 * ( 1.0 - smoothstep( 0.86, 0.95, s ) );
  // The loop's legs, back toward the Sun along the cone's edge.
  float leg = ( inside - uCosHalf ) / 0.045;
  float legs = 0.3 * exp( - leg * leg ) * ( 1.0 - smoothstep( 0.8, 0.95, s ) ) * smoothstep( 0.08, 0.35, s );
  // The core: the erupted prominence, a ragged bright knot well behind the front.
  vec2 fromCore = vP - uDir.xy * ${CME_CORE_AT.toFixed(2)} * uR;
  float knot = dot( fromCore, fromCore ) / ( 0.0169 * uR * uR );         // its radius is 0.13 of the front's
  float core = 0.85 * exp( - knot ) * ( 0.75 + 0.25 * sin( 9.0 * fromCore.x / uR + 2.0 ) * sin( 11.0 * fromCore.y / uR ) );
  float light = ( ( front + sheath + cavity ) * cone + legs + core ) * uOpacity * smoothstep( 0.98, 1.02, b );
  if ( light < 0.003 ) discard;
  // Pearly white, a touch warm: Thomson-scattered sunlight, not grey.
  gl_FragColor = vec4( vec3( 1.0, 0.97, 0.93 ) * light * ${CME_GAIN.toFixed(2)}, 1.0 );
  #include <colorspace_fragment>
}
`;

/**
 * LOOPS OVER TODAY'S ACTIVE REGIONS (Film only, illustrative shapes at NOAA's places). Every loop of every
 * region is one ribbon in ONE mesh: its vertices carry where they are on a loop in the region's own axes
 * (along the group's axis, across it, up), in units of the region's span, and which region slot they
 * belong to; the slots' places, spans, axes and opacities are uniforms set every frame, so nothing is
 * rebuilt when the Sun turns or the list changes, and a slot with no region draws nothing.
 */
export const LOOP_VERT = (slots) => /* glsl */`
#include <common>
#include <logdepthbuf_pars_vertex>
attribute vec3 aLocal;     // along the axis, across it, up: in spans
attribute vec3 aTan;       // the loop's direction there, in the same axes
attribute vec2 aRibbon;    // x: -1..1 across the ribbon; y: 0..1 along the loop
attribute float aSlot;
uniform vec4 uLoopAt[ ${slots} ];     // xyz: the region's place on the unit sphere; w: its span, radii
uniform vec4 uLoopAxis[ ${slots} ];   // xyz: the group's axis, tangent to the sphere; w: opacity
varying vec2 vRibbon;
varying float vOpacity;
void main() {
  int i = int( aSlot + 0.5 );
  vOpacity = uLoopAxis[ i ].w;
  vRibbon = aRibbon;
  if ( vOpacity <= 0.0 ) { gl_Position = vec4( 0.0, 0.0, 2.0, 1.0 ); return; }   // outside the clip volume: nothing drawn
  vec3 up = uLoopAt[ i ].xyz;
  float span = uLoopAt[ i ].w;
  vec3 ax = uLoopAxis[ i ].xyz;
  vec3 ac = normalize( cross( up, ax ) );
  vec3 c = up * ( 1.0 + aLocal.z * span ) + ( ax * aLocal.x + ac * aLocal.y ) * span;
  vec3 t = ax * aTan.x + ac * aTan.y + up * aTan.z;
  vec4 wc = modelMatrix * vec4( c, 1.0 );
  vec3 tw = normalize( mat3( modelMatrix ) * t );
  vec3 toCam = cameraPosition - wc.xyz;
  float dist = length( toCam );
  vec3 side = cross( tw, toCam / max( dist, 1e-9 ) );
  float sl = length( side );
  side = sl > 1e-6 ? side / sl : vec3( 0.0 );
  // As wide as a share of the span, and never under a pixel and a half: a thinner line shimmers.
  float width = max( ${LOOP_WIDTH.toFixed(3)} * span * length( modelMatrix[ 0 ].xyz ), ${LOOP_MIN_ANGLE.toFixed(4)} * dist );
  wc.xyz += side * aRibbon.x * width;
  gl_Position = projectionMatrix * viewMatrix * wc;
  #include <logdepthbuf_vertex>
}
`;

export const LOOP_FRAG = /* glsl */`
#include <common>
#include <logdepthbuf_pars_fragment>
varying vec2 vRibbon;
varying float vOpacity;
void main() {
  #include <logdepthbuf_fragment>
  float across = 1.0 - vRibbon.x * vRibbon.x;
  // Rooted in the surface: faint at the feet, brightest along the legs and the top.
  float feet = smoothstep( 0.0, 0.1, vRibbon.y ) * smoothstep( 0.0, 0.1, 1.0 - vRibbon.y );
  float light = across * across * feet * ( 0.65 + 0.35 * sin( 3.14159265 * vRibbon.y ) ) * vOpacity;
  if ( light < 0.002 ) discard;
  // Gold, as the 171 angstrom picture is in SDO's false colour.
  gl_FragColor = vec4( vec3( 1.0, 0.78, 0.32 ) * light * ${LOOP_GAIN.toFixed(2)}, 1.0 );
  #include <colorspace_fragment>
}
`;

/** One loop's shape in its slot, chosen and fixed: [scale, across, height, lean], from the slot and the loop's number. Pure. */
export function loopShape(slot, j) {
  const h = (k) => { const x = Math.sin((slot * 12.9898 + j * 78.233 + k * 37.719) * 1.0) * 43758.5453; return x - Math.floor(x); };
  // Not a nest of copies: each loop its own span, place across the group, height and lean.
  const scale = j === 0 ? 1 : 0.45 + 0.75 * h(1);
  return [scale, (h(2) - 0.5) * 0.9, scale * (0.35 + 0.4 * h(3)), (h(4) - 0.5) * 1.1];
}

/** A loop's centre line at t (0..1) in its region's axes, in spans, and its direction there. Pure. */
export function loopPoint(shape, t) {
  const [scale, across, height, lean] = shape;
  const a = Math.PI * t;
  const z = height * Math.sin(a);
  const dz = height * Math.PI * Math.cos(a);
  return {
    at: [-0.5 * scale * Math.cos(a), across + lean * z, z],
    tan: [0.5 * scale * Math.PI * Math.sin(a), lean * dz, dz],
  };
}

/** The loops' one geometry for a tier: LOOP_SLOTS slots of LOOPS_PER loops, each a ribbon of LOOP_STEPS segments. */
export function loopGeometry(tier) {
  const k = Math.max(0, Math.min(2, tier));
  const slots = LOOP_SLOTS[k];
  const per = LOOPS_PER[k];
  const n = LOOP_STEPS + 1;
  const count = slots * per * n * 2;
  const local = new Float32Array(count * 3);
  const tan = new Float32Array(count * 3);
  const ribbon = new Float32Array(count * 2);
  const slot = new Float32Array(count);
  const index = [];
  let v = 0;
  for (let s = 0; s < slots; s++) {
    for (let j = 0; j < per; j++) {
      const shape = loopShape(s, j);
      const first = v;
      for (let q = 0; q < n; q++) {
        const pt = loopPoint(shape, q / LOOP_STEPS);
        for (const side of [-1, 1]) {
          local.set(pt.at, v * 3);
          tan.set(pt.tan, v * 3);
          ribbon[v * 2] = side;
          ribbon[v * 2 + 1] = q / LOOP_STEPS;
          slot[v] = s;
          v += 1;
        }
        if (q > 0) {
          const a = first + (q - 1) * 2;
          index.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
        }
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(local, 3)); // three wants a position; the shader reads aLocal
  g.setAttribute('aLocal', new THREE.BufferAttribute(local, 3));
  g.setAttribute('aTan', new THREE.BufferAttribute(tan, 3));
  g.setAttribute('aRibbon', new THREE.BufferAttribute(ribbon, 2));
  g.setAttribute('aSlot', new THREE.BufferAttribute(slot, 1));
  g.setIndex(index);
  // The vertices are placed in the shader: a sphere that holds every loop of every region.
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1 + LOOP_SPAN_MAX * 1.5);
  return { geometry: g, slots, per };
}

/**
 * A region's slot: its span in radii and its axis, east-west tilted by Joy's law with the leading (west)
 * end toward the equator. `s` its place on the unit sphere (+Y north). Pure.
 */
export function loopFrame(s, latDeg, areaMsh, out = { span: 0, axis: [1, 0, 0] }) {
  out.span = Math.min(LOOP_SPAN_MAX, Math.max(LOOP_SPAN_MIN, LOOP_SPAN_K * spotRadiusRad(areaMsh)));
  // West at s is north x s; north along the surface is north less its part along s.
  let wx = s[2], wz = -s[0];
  const wl = Math.hypot(wx, wz) || 1;
  wx /= wl; wz /= wl;
  let nx = -s[1] * s[0], ny = 1 - s[1] * s[1], nz = -s[1] * s[2];
  const nl = Math.hypot(nx, ny, nz) || 1;
  nx /= nl; ny /= nl; nz /= nl;
  const tilt = LOOP_JOY * Math.abs(latDeg) * Math.PI / 180;
  const sign = latDeg >= 0 ? 1 : -1;
  out.axis[0] = Math.cos(tilt) * wx - sign * Math.sin(tilt) * nx;
  out.axis[1] = -sign * Math.sin(tilt) * ny;
  out.axis[2] = Math.cos(tilt) * wz - sign * Math.sin(tilt) * nz;
  return out;
}

/**
 * @param {object} opts
 * @param {THREE.Mesh}   opts.mesh    the Sun's own mesh (scene/worlds.js): a unit sphere, +Y its north pole
 * @param {THREE.Camera} opts.camera
 * @param {THREE.Object3D} [opts.sprite]  the round glow it wears far away; faded out while the corona is drawn
 * @param {number} [opts.tier]  0: no grain, two prominences and one CME at most
 * @param {boolean} [opts.loops]  tests only: draw the loops although LOOPS_ON is false
 * @param {Function} [opts.imageLoader]  tier -> Promise<{ mod, img }>: scene/sunimage.js and its loadSunImage(); for tests
 */
export function createSunDetail(opts = {}) {
  const mesh = opts.mesh;
  const camera = opts.camera;
  const sprite = opts.sprite || (mesh && mesh.userData ? mesh.userData.corona : null);
  const tier = Number.isFinite(opts.tier) ? opts.tier : 1;
  if (!mesh || !camera) return null;
  const plain = mesh.material; // the flat disc it wears far away, and again under the latch
  // The halo's own level, 1 (worlds.js coronaSprite): not read from the material, which the glare dims frame by frame.
  const spriteOpacity = 1;
  const spots = [];
  for (let i = 0; i < MAX_SPOTS; i++) spots.push(new THREE.Vector4(0, 1, 0, 0));
  const flareSlots = [];
  for (let i = 0; i < MAX_FLARES; i++) flareSlots.push(new THREE.Vector4(0, 1, 0, 0));
  const material = new THREE.ShaderMaterial({
    name: 'sun-photosphere',
    vertexShader: SUN_VERT,
    fragmentShader: tier >= 2 ? SUN_FRAG : SUN_FRAG_CHEAP,
    uniforms: {
      uMap: { value: plain.map || null },
      uHasMap: { value: plain.map ? 1 : 0 },
      uTint: { value: plain.color ? plain.color.clone() : new THREE.Color(0xfff3e3) },
      uTime: { value: 0 },
      uGrain: { value: 0 },
      uLevel: { value: 0 },
      uClose: { value: 0 },
      uCentre: { value: new THREE.Vector3() },
      uRadius: { value: 0 },
      uSpots: { value: spots },
      uSpotCount: { value: 0 },
      uFlares: { value: flareSlots },
      uFlareCount: { value: 0 },
      uImage: { value: null },
      uImageOn: { value: 0 },
      uImageC: { value: new THREE.Vector3(0, 0, 1) },
      uImageW: { value: new THREE.Vector3(1, 0, 0) },
      uImageN: { value: new THREE.Vector3(0, 1, 0) },
      uImageR: { value: 0.48 },
      uImageGain: { value: 1 },
      uImageEdge: { value: new THREE.Vector2(0.1, 0.32) },
    },
    toneMapped: false, // as the flat disc: the Sun stays out of the tone mapper's way
    fog: false,
  });
  const corona = new THREE.Mesh(
    new THREE.PlaneGeometry(CORONA_RADII * 2, CORONA_RADII * 2),
    new THREE.ShaderMaterial({
      name: 'sun-corona',
      vertexShader: CORONA_VERT,
      fragmentShader: CORONA_FRAG,
      uniforms: { uOpacity: { value: 0 }, uNorth: { value: 0 }, uSeed: { value: 0 }, uTime: { value: STILL.breath } },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    }),
  );
  corona.name = 'sun-corona-plane';
  corona.userData.kind = 'corona';
  corona.renderOrder = 1;
  corona.visible = false;
  mesh.add(corona);

  // Prominences: a pool of small upright sheets, each placed by hand every frame (its base on the
  // surface at a region, its height along the radius there, its face toward the camera).
  const promCap = PROM_CAP[Math.max(0, Math.min(2, tier))];
  const promGeometry = new THREE.PlaneGeometry(1, 1);
  const proms = [];
  for (let i = 0; i < promCap; i++) {
    const sheet = new THREE.Mesh(promGeometry, new THREE.ShaderMaterial({
      name: 'sun-prominence',
      vertexShader: PROM_VERT,
      fragmentShader: PROM_FRAG,
      uniforms: { uOpacity: { value: 0 }, uKind: { value: 0 }, uSeed: { value: 0 }, uTime: { value: STILL.sway }, uHot: { value: 0 } },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false,
    }));
    sheet.name = 'sun-prominence';
    sheet.userData.kind = 'prominence';
    sheet.renderOrder = 2;
    sheet.matrixAutoUpdate = false;
    sheet.visible = false;
    mesh.add(sheet);
    proms.push(sheet);
  }
  // CME fronts: sheets in the corona's plane, facing the camera, each told where its front is.
  const cmeCap = tier >= 1 ? MAX_CMES : 1;
  const cmeGeometry = new THREE.PlaneGeometry(CME_REACH_RADII * 2.2, CME_REACH_RADII * 2.2);
  const fronts = [];
  for (let i = 0; i < cmeCap; i++) {
    const front = new THREE.Mesh(cmeGeometry, new THREE.ShaderMaterial({
      name: 'sun-cme',
      vertexShader: CORONA_VERT,
      fragmentShader: CME_FRAG,
      uniforms: { uOpacity: { value: 0 }, uR: { value: 1 }, uCosHalf: { value: 0.87 }, uDir: { value: new THREE.Vector3(1, 0, 0) } },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    }));
    front.name = 'sun-cme-front';
    front.userData.kind = 'cme';
    front.renderOrder = 2;
    front.visible = false;
    mesh.add(front);
    fronts.push(front);
  }

  // LOOPS: one mesh for every region's loops (loopGeometry), placed by the slots' uniforms each frame.
  const loopBuilt = loopGeometry(tier);
  const loopAt = [];
  const loopAxis = [];
  for (let i = 0; i < loopBuilt.slots; i++) { loopAt.push(new THREE.Vector4(0, 1, 0, LOOP_SPAN_MIN)); loopAxis.push(new THREE.Vector4(1, 0, 0, 0)); }
  const loops = new THREE.Mesh(loopBuilt.geometry, new THREE.ShaderMaterial({
    name: 'sun-loops',
    vertexShader: LOOP_VERT(loopBuilt.slots),
    fragmentShader: LOOP_FRAG,
    uniforms: { uLoopAt: { value: loopAt }, uLoopAxis: { value: loopAxis } },
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false,
  }));
  loops.name = 'sun-loops';
  loops.userData.kind = 'loops';
  loops.renderOrder = 2;
  loops.visible = false;
  mesh.add(loops);
  let looped = 0;
  const _loop = { span: 0, axis: [1, 0, 0] };

  // THE FACE OF THE DAY: asked for once, the first time the detail is on (scene/sunimage.js).
  let image = null;        // loadSunImage()'s answer
  let imageMod = null;     // scene/sunimage.js
  let imageAsked = false;
  let imageFailed = false;
  let imageArrived = 0;
  let imageOn = 0;
  let imageFrameNow = null;
  const _frame = { c: [0, 0, 1], w: [1, 0, 0], n: [0, 1, 0] };
  let disposed = false;
  const show = { image: true, loops: true }; // the probe's before (debug), nothing else
  const loopsOn = opts.loops === true || LOOPS_ON;
  const wallNow = () => (typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now());
  function askImage() {
    imageAsked = true;
    const loader = opts.imageLoader || ((t) => import('./sunimage.js').then((mod) => mod.loadSunImage({ tier: t }).then((img) => ({ mod, img }))));
    Promise.resolve().then(() => loader(tier)).then((got) => {
      const img = got && got.img;
      if (disposed || latched) { if (img) img.dispose(); return; }
      if (!img || !got.mod) { imageFailed = true; return; }
      imageMod = got.mod;
      image = img;
      imageArrived = wallNow();
      const u = material.uniforms;
      u.uImage.value = img.texture;
      u.uImageR.value = img.radiusUv;
      u.uImageGain.value = imageMod.IMAGE_GAIN;
      u.uImageEdge.value.set(imageMod.IMAGE_EDGE[0], imageMod.IMAGE_EDGE[1]);
    }).catch(() => { imageFailed = true; });
  }

  let flares = [];
  let cmes = [];
  let regionNumbers = new Set();
  let promNow = [];
  let flaresNow = [];
  let cmesNow = [];
  let activityKey = '';
  const _c = new THREE.Vector3();
  const _x = new THREE.Vector3();
  const _z = new THREE.Vector3();
  const _cam = [0, 0, 1];
  const _d = [0, 0, 0];
  const _place = { observedMs: 0, latDeg: 0, eastDeg: 0 };
  const _plane = new THREE.Quaternion();

  let latched = false;
  let regions = [];
  let drawn = 0;
  let groups = 0;
  let pairs = 0;
  const _part = { observedMs: 0, latDeg: 0, eastDeg: 0 };
  let on = false;
  const _q = new THREE.Quaternion();
  const _v = new THREE.Vector3();
  const _n = new THREE.Vector3();
  const _r = new THREE.Vector3();
  const _u = new THREE.Vector3();
  const _e = [0, 0, 0];
  const _s = [0, 0, 0];

  function wear(detail) {
    if (detail === on) return;
    on = detail;
    // The map may have arrived since the module did (scene/worlds.js `waiting`).
    if (detail) {
      material.uniforms.uMap.value = plain.map || null;
      material.uniforms.uHasMap.value = plain.map ? 1 : 0;
      if (!plain.map && plain.color) material.uniforms.uTint.value.copy(plain.color);
    }
    mesh.material = detail ? material : plain;
    corona.visible = detail;
    if (!detail) {
      for (const sheet of proms) sheet.visible = false;
      material.uniforms.uFlareCount.value = 0;
      promNow = []; flaresNow = [];
      loops.visible = false; looped = 0;
      imageOn = 0;
    }
    if (sprite && sprite.material) sprite.material.opacity = detail ? 0 : spriteOpacity;
    // scene/worlds.js sets the halo's opacity every frame from how much of the Sun is in sight (sunGlare), times this.
    if (sprite) sprite.userData.glareBase = detail ? 0 : spriteOpacity;
  }

  return {
    /**
     * Every frame. `share` is the Sun's disc as a share of half the view's height (worlds.discShare);
     * `earthWorld` the Earth's place in the scene, for the central meridian the spots are counted from.
     */
    update(tMs, share, earthWorld, how) {
      const look = how && how.look;
      const still = !!(how && how.still) || stillUnder(look, UNDER_MEASURED.corona);
      const detail = !latched && share >= SUN_DETAIL_AT * 0.8; // a little hysteresis under where it was fetched
      wear(detail);
      // A CME IS SEEN FROM FARTHER BACK THAN THE SURFACE IS. Twenty radii out it is twenty times the
      // disc: to have it in the view the camera stands where the disc is a few pixels and the detail
      // above is off. So the clouds have a threshold of their own, CME_FROM, and are drawn with or
      // without the photosphere's detail (never under the latch).
      const cmeFade = latched ? 0 : Math.min(1, Math.max(0, (share - CME_FROM) / CME_FROM));
      // The plane of the sky: it faces the camera; the mesh turns under it, so undo the mesh's own turn.
      mesh.updateWorldMatrix(true, false);
      mesh.getWorldQuaternion(_q).invert();
      _plane.copy(_q).multiply(camera.quaternion);
      // The meridian that faces the Earth, in the Sun's own axes: the lists are counted from it.
      let meridian = false;
      if (earthWorld) {
        _v.copy(earthWorld);
        mesh.worldToLocal(_v);
        if (_v.lengthSq() > 0) { _v.normalize(); _e[0] = _v.x; _e[1] = _v.y; _e[2] = _v.z; meridian = true; }
      }
      // CME clouds: the newest in flight, in the frame of the Sun-Earth line as the catalogue gives them.
      cmesNow = cmeFade > 0 && meridian && cmes.length ? cmesAt(cmes, tMs, cmeCap) : [];
      let flying = 0;
      for (const now of cmesNow) {
        _place.observedMs = tMs; _place.latDeg = now.cme.latDeg; _place.eastDeg = now.cme.eastDeg;
        if (!spotDirection(_place, _e, tMs, _d)) continue;
        const front = fronts[flying];
        const fu = front.material.uniforms;
        front.quaternion.copy(_plane);
        fu.uDir.value.set(_d[0], _d[1], _d[2]).applyQuaternion(_q.copy(_plane).invert());
        fu.uR.value = now.radii;
        fu.uCosHalf.value = Math.cos(now.cme.halfAngleDeg * Math.PI / 180);
        fu.uOpacity.value = now.opacity * cmeFade;
        front.visible = true;
        flying += 1;
      }
      for (let i = flying; i < cmeCap; i++) fronts[i].visible = false;
      let cmeKey = '';
      for (const now of cmesNow) cmeKey += 'c' + now.cme.id;
      if (!detail) { activityKey = cmeKey; return; }
      const u = material.uniforms;
      if (!u.uHasMap.value && plain.map) { u.uMap.value = plain.map; u.uHasMap.value = 1; }
      const secs = tMs / 1000;
      const wrap = (x, n) => x - Math.floor(x / n) * n;
      u.uTime.value = still ? STILL.grain * GRAIN_WRAP : wrap(secs / GRAIN_LIFE_S, GRAIN_WRAP);
      const swayPhase = still ? STILL.sway : wrap(secs / PROM_SWAY_S, 1);
      const g = tier >= 1 && drawnUnder(look, UNDER_MEASURED.grain) ? Math.min(1, Math.max(0, (share - GRAIN_FROM) / (GRAIN_FULL - GRAIN_FROM))) : 0;
      u.uGrain.value = g * g * (3 - 2 * g);
      // Where the camera is, in Sun radii: the grain's scale, and how far the map has given way.
      mesh.getWorldPosition(u.uCentre.value);
      u.uRadius.value = mesh.getWorldScale(_v).x;
      camera.getWorldPosition(_c);
      const fromCentre = u.uRadius.value > 0 ? _c.distanceTo(u.uCentre.value) / u.uRadius.value : Infinity;
      u.uLevel.value = grainLevel(fromCentre, camera.projectionMatrix.elements[5]);
      // Only where the grain is drawn is there a drawn surface to give way to (never at tier 0).
      u.uClose.value = closeShare(fromCentre) * u.uGrain.value;

      // THE FACE OF THE DAY: where it was taken from, carried round by the turning since; faded in as it
      // arrives and as the disc grows, out with its age, and under Film from very close where the drawn
      // surface carries the picture (uClose is 0 under Measured, where the grain is off).
      if (!imageAsked && !latched) askImage();
      imageOn = 0;
      imageFrameNow = null;
      if (image && imageMod && meridian && show.image) {
        imageFrameNow = imageMod.imageFrame(image.observedMs, _e, tMs, _frame);
        if (imageFrameNow) {
          const grow = Math.min(1, Math.max(0, (share - SUN_DETAIL_AT * 0.8) / (SUN_DETAIL_AT * 1.2)));
          const arrive = Math.min(1, Math.max(0, (wallNow() - imageArrived) / IMAGE_ARRIVE_MS));
          imageOn = imageFade(image.observedMs, tMs) * grow * grow * (3 - 2 * grow) * arrive * (1 - u.uClose.value);
          u.uImageC.value.fromArray(imageFrameNow.c);
          u.uImageW.value.fromArray(imageFrameNow.w);
          u.uImageN.value.fromArray(imageFrameNow.n);
        }
      }
      u.uImageOn.value = hides('sunImage') ? 0 : imageOn; // data/safe.js: SDO's page grants non-commercial use only

      // The corona's plane is the plane of the sky.
      corona.quaternion.copy(_plane);
      // Where the Sun's north is in that plane: its pole against the camera's right and up.
      _n.set(0, 1, 0).applyQuaternion(mesh.getWorldQuaternion(_q));
      _r.set(1, 0, 0).applyQuaternion(camera.quaternion);
      _u.set(0, 1, 0).applyQuaternion(camera.quaternion);
      const c = corona.material.uniforms;
      c.uNorth.value = Math.atan2(_n.dot(_r), _n.dot(_u));
      c.uSeed.value = carringtonNumber(tMs) % 1000;
      c.uTime.value = still ? STILL.breath : wrap(secs / CORONA_BREATH_S, 1);
      c.uOpacity.value = Math.min(1, Math.max(0, (share - SUN_DETAIL_AT * 0.8) / (SUN_DETAIL_AT * 0.8)));

      // Today's groups, counted from the meridian that faces the Earth, in the Sun's own axes.
      drawn = 0; groups = 0; pairs = 0;
      const listed = regions.length > 0 && meridian && regionsFresh(regions[0].observedMs, tMs);
      if (listed) {
        {
          for (const region of regions) {
            const parts = splitRegion(region);
            if (drawn + parts.length > MAX_SPOTS) break; // a pair is never drawn as half of one
            for (const part of parts) {
              _part.observedMs = region.observedMs; _part.latDeg = part.latDeg; _part.eastDeg = part.eastDeg;
              if (!spotDirection(_part, _e, tMs, _s)) break;
              spots[drawn].set(_s[0], _s[1], _s[2], spotRadiusRad(part.areaMsh));
              drawn += 1;
            }
            groups += 1;
            if (parts.length === 2) pairs += 1;
          }
        }
      }
      u.uSpotCount.value = drawn;

      // Flares: the strongest now showing at regions that have a place today.
      flaresNow = listed && flares.length ? flaresAt(flares, tMs, regionNumbers) : [];
      let lit = 0;
      const measured = !drawnUnder(look, UNDER_MEASURED.loops);
      const kept = [];
      for (const now of flaresNow) {
        const region = regions.find((r) => r.region === now.flare.region);
        if (!region || !spotDirection(region, _e, tMs, _s)) continue;
        // Under Measured, on the face SDO's picture covers, only the picture: no kernel of ours on it.
        if (measured && imageFrameNow && imageOn * imageMod.imageWeight(_s, imageFrameNow) > 0.5) continue;
        flareSlots[lit].set(_s[0], _s[1], _s[2], now.brightness);
        kept.push(now);
        lit += 1;
      }
      flaresNow = kept;
      u.uFlareCount.value = lit;

      // Prominences: the regions near the limb this camera sees, biggest first, up to the tier's cap.
      camera.getWorldPosition(_c);
      mesh.worldToLocal(_c);
      const camRadii = _c.length();
      const closeness = Math.min(1, Math.max(0, (share - PROM_FROM) / (PROM_FULL - PROM_FROM)));
      const before = promNow.length;
      promNow = [];
      if (listed && camRadii > 1 && closeness > 0) {
        _cam[0] = _c.x / camRadii; _cam[1] = _c.y / camRadii; _cam[2] = _c.z / camRadii;
        for (const region of regions) {
          if (promNow.length >= promCap) break;
          if (!spotDirection(region, _e, tMs, _s)) continue;
          const offsetDeg = limbOffsetDeg(_s, _cam, camRadii);
          // Near the limb AND seen from low over its own horizon (internal #760): from very close every
          // place in view is near the limb, and one seen from overhead stood a wall round the camera.
          const fade = prominenceSeen(_s, _cam, camRadii) * closeness;
          if (!(fade > 0)) continue;
          let hot = 0;
          for (const now of flaresNow) if (now.flare.region === region.region && now.flare.flux >= FLARE_ERUPTIVE_FLUX) hot = Math.max(hot, Math.min(1, now.brightness));
          const shape = prominenceShape(region, hot);
          const sheet = proms[promNow.length];
          // Up is the radius at the region; across is at right angles to it and to the line to the camera.
          _n.set(_s[0], _s[1], _s[2]);
          _x.copy(_c).sub(_n).cross(_n).negate();
          if (_x.lengthSq() < 1e-12) continue;
          _x.normalize();
          _z.crossVectors(_x, _n);
          const tall = shape.height / 0.9 + 0.015;   // the loops reach 0.9 of the sheet; its foot is sunk under the surface
          sheet.matrix.makeBasis(_r.copy(_x).multiplyScalar(shape.width), _u.copy(_n).multiplyScalar(tall), _z);
          sheet.matrix.setPosition(_n.x * (0.985 + tall / 2), _n.y * (0.985 + tall / 2), _n.z * (0.985 + tall / 2));
          sheet.matrixWorldNeedsUpdate = true;
          const pu = sheet.material.uniforms;
          pu.uOpacity.value = fade;
          pu.uKind.value = shape.kind;
          pu.uSeed.value = shape.seed;
          pu.uTime.value = swayPhase;
          pu.uHot.value = hot;
          sheet.visible = true;
          promNow.push({ region: region.region, kind: shape.kind, height: shape.height, width: shape.width, fade, offsetDeg, hot });
        }
      }
      for (let i = promNow.length; i < before; i++) proms[i].visible = false;

      // Loops over today's regions, biggest first, under Film only; they fade in with the prominences.
      looped = 0;
      if (loopsOn && listed && closeness > 0 && show.loops && drawnUnder(look, UNDER_MEASURED.loops)) {
        for (const region of regions) {
          if (looped >= loopBuilt.slots) break;
          if (!spotDirection(region, _e, tMs, _s)) continue;
          loopFrame(_s, region.latDeg, region.areaMsh, _loop);
          loopAt[looped].set(_s[0], _s[1], _s[2], _loop.span);
          loopAxis[looped].set(_loop.axis[0], _loop.axis[1], _loop.axis[2], closeness);
          looped += 1;
        }
      }
      for (let i = looped; i < loopBuilt.slots; i++) loopAxis[i].w = 0;
      loops.visible = looped > 0;

      let key = promNow.length ? 'p' + promNow.length : '';
      if (looped) key += 'l' + looped;
      if (imageOn > 0) key += 'i';
      else if (imageFailed) key += 'n';
      for (const now of flaresNow) key += 'f' + now.flare.region + now.flare.cls;
      activityKey = key + cmeKey;
    },
    /** data/sunactivity.js parseFlares(): the flare list, or [] to draw none. */
    setFlares(list) { flares = Array.isArray(list) ? list : []; },
    /** data/sunactivity.js parseCmes(): the CME list, or [] to draw none. */
    setCmes(list) { cmes = Array.isArray(list) ? list : []; },
    /** A short key that changes when what is drawn of the Sun's activity changes: main.js tells the card. */
    activity() { return activityKey; },
    /** data/sunregions.js parseSunRegions(): today's groups, or [] to draw none. */
    setRegions(list) {
      regions = Array.isArray(list) ? list.slice(0, MAX_SPOTS) : [];
      regionNumbers = new Set(regions.map((r) => r.region));
    },
    /** The frame latch tripped: back to the flat disc and the round glow, for good. */
    latch() { latched = true; wear(false); for (const front of fronts) front.visible = false; cmesNow = []; activityKey = ''; },
    /** Tools only (the `sun` look probe's before): draw SDO's picture and the loops, or not. Nothing in the app calls it. */
    debug(o = {}) {
      if (typeof o.image === 'boolean') show.image = o.image;
      if (typeof o.loops === 'boolean') show.loops = o.loops;
      return { ...show };
    },
    state() {
      return { on, latched, grain: material.uniforms.uGrain.value, level: material.uniforms.uLevel.value, close: material.uniforms.uClose.value, spots: groups, circles: drawn, pairs, regions: regions.length,
        observedMs: regions.length ? regions[0].observedMs : null, corona: corona.material.uniforms.uOpacity.value,
        prominences: promNow.slice(),
        flares: flaresNow.map((f) => ({ region: f.flare.region, cls: f.flare.cls, maxMs: f.flare.maxMs, brightness: f.brightness })),
        cmes: cmesNow.map((x) => ({ id: x.cme.id, startMs: x.cme.startMs, speedKmS: x.cme.speedKmS, radii: x.radii, opacity: x.opacity })),
        flareList: flares.length, cmeList: cmes.length,
        loops: looped,
        // SDO's picture: null until asked, { failed } when there is none, else its date and how strongly it is drawn now.
        image: image ? { observedMs: image.observedMs, wavelengthA: image.wavelengthA, instrument: image.instrument, file: image.file, shown: imageOn, side: image.side, gpuBytes: image.gpuBytes }
          : (imageFailed ? { failed: true, shown: 0 } : null) };
    },
    dispose() {
      disposed = true;
      wear(false);
      mesh.remove(loops);
      loopBuilt.geometry.dispose();
      loops.material.dispose();
      if (image) { image.dispose(); image = null; }
      mesh.remove(corona);
      corona.geometry.dispose();
      corona.material.dispose();
      for (const sheet of proms) { mesh.remove(sheet); sheet.material.dispose(); }
      for (const front of fronts) { mesh.remove(front); front.material.dispose(); }
      promGeometry.dispose();
      cmeGeometry.dispose();
      material.dispose();
    },
  };
}
