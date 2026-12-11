// scene/stardisc.js -- a star as a place: a disc of its own size and colour once the camera is near
// enough to see one (public #436).
//
// Contract: createStarDisc(scene) -> { set(record | null, physical | null), update(camera, renderer),
//             state(), dispose(), mesh }
//   physical: { radiusKm, teffK, how }   scene/stars3d.js starPhysical() or the Exoplanet Archive's row
//   A star an interferometer has measured to be flattened by its spin carries `record.meta.rotator` (data/starrotators.js, from
//   registry/stars-notable.yaml `rotator:`, internal #276): set() fetches it the first time a star with a measured width is chosen.
// Pure, for tests/test_stardisc.mjs: limbDarkening(mu, teffK), limbAt(mu, teffK, nm), discOpacity(radiusPx), HIDE_POINT_PX
//   and for tests/test_rotators.mjs: rotatorLaw(), rotatorPoint(), poleDirection()
//
// WHY. On the stellar rung a star was a point at any distance: fly to Sirius and the camera parked
// 0.4 light-years off a dot. A star is a ball of gas with a width, and that width is known (or can
// be worked out, which the card says): Sirius is 1.7 Suns across, Betelgeuse several hundred. So
// the selected star, and the host of a selected planet, is drawn as what it is: a sphere of its
// radius at its measured place, in the colour of its temperature, darker toward the limb as every
// star is. main.js flies to twelve radii, where it is a disc a fifth of the screen wide.
//
// WHAT IS MEASURED AND WHAT IS NOT. The place is the catalogue's. The colour is the black-body
// colour of its temperature, the path every star takes (scene/starfield.js). The radius is the
// Archive's for a planet's host; for a catalogue star it is WORKED OUT from its brightness and
// colour (scene/stars3d.js starPhysical), which the card prints as "estimated". The limb darkening
// is MODELLED FROM THE STAR'S OWN TEMPERATURE (internal #277; it was the Sun's linear law for every star): a grey
// atmosphere in radiative equilibrium (Eddington), whose temperature at optical depth tau is T^4 = 3/4 Teff^4 (tau +
// 2/3), seen at an angle of cosine mu from tau = mu (Eddington-Barbier), so each colour's brightness at mu over its
// brightness at the centre is Planck's law at T(mu) over Planck's law at T(1). The same three exponentials as the Sun's
// (scene/sun.js, checked there against the measured 550 nm law), now at each star's Teff: a cool star's edge is
// darker and redder than a hot star's. A real atmosphere is not grey; the card still calls the disc a model.
// THE SURFACE AND THE LIGHT ROUND IT (the stars-next package, scene/starsurface.js): ILLUSTRATIVE, BY KIND. A star other than
// the Sun has never been photographed as more than a few resolution elements, so nothing here is a map of a star. What is
// physics is which features a star of this temperature, radius and class has and their order of size: boiling cells under
// 7 000 K, sized by the pressure scale height (a red dwarf's tiny, a supergiant's a few giant ones), spots and faculae on
// cool dwarfs, a chromosphere's rim, prominences and a corona on dwarfs with a convective envelope, a cool lopsided
// envelope round a red supergiant, a smooth face and a long glare on hot stars and white dwarfs. Places, shapes and motion
// are drawn. The surface turns and lives on the wall clock, sped up, and stands still under reduced motion.
//
// THE ROTATORS (internal #276). A few stars have been imaged by interferometers (CHARA, VLTI) and are measurably not round: they spin
// so fast that the equator bulges, and gravity darkening makes the equator cooler and dimmer than the poles (Vega, Altair, Regulus,
// Rasalhague). Their rows in registry/stars-notable.yaml carry a `rotator:` block read from the paper: the polar radius, the
// temperature at the pole and at the equator, and the angles the axis is seen at. What is drawn from them:
//   * the shape: an oblate spheroid through the measured polar and equatorial radii, so both extents are the papers'. The papers' own
//     models are Roche surfaces, which differ from a spheroid between the pole and the equator: by up to 0.6 % of the radius for Vega,
//     1.6 % for Rasalhague, 3.2 % for Altair and 3.7 % for Regulus, the fastest (tests/test_rotators.mjs computes it). MEASURED
//     at the pole and at the equator; between them a drawing convenience.
//   * the brightness: T = Tpole * (g / gpole)^beta with g the effective gravity of a Roche model at that point, i.e. von Zeipel's law
//     of gravity darkening. beta is NOT assumed: it is the exponent that makes the equator come out at the paper's equator temperature
//     (the papers' own fitted betas, where they give one, agree with it to 0.01; the test checks). MODELLED from the paper's fit.
//   * the axis: from the paper's inclination and position angle, so the star is turned as it is in the sky. It is a fixed direction in
//     space, so orbiting the star shows it from the side. MEASURED (the sense of the spin, pole or antipode, is not drawn).
// Seen from 12 radii the disc is drawn as if from far away (orthographic); at the nearest allowed stop the edge is a little too wide.

const DEG = Math.PI / 180;
/** The obliquity of the ecliptic at J2000 (IAU 1976), radians: turns the celestial pole into the sun-inertial frame. */
const OBLIQUITY = 23.4392911 * DEG;

/**
 * The shape and the darkening law of a rotator, from the three numbers a paper gives. Units: the pole radius 1, G M 1.
 * `k` = polar over equatorial radius; `c` is the Roche surface's constant (1/r + c r^2 sin^2 = 1, so omega^2 / 6.75 for omega
 * in units of the breakup rate); `beta` is the von Zeipel exponent that gives the paper's equator temperature. Pure.
 */
export function rotatorLaw(polarOverEq, teffPoleK, teffEqK) {
  const q = 1 / polarOverEq;
  const c = (1 - 1 / q) / (q * q);
  const gEq = 1 / (q * q) - 2 * c * q;
  const beta = Math.log(teffEqK / teffPoleK) / Math.log(gEq);
  return { k: polarOverEq, c, beta, gEq };
}

/**
 * What a view ray sees of a rotator at a point (x, y) of the picture, in equatorial radii, looking down -z in view space with the
 * spin axis `pole` (unit, view space). Null outside the star. Otherwise { z, mu, g, teffK }: the depth, the cosine between the
 * surface normal and the line of sight, the effective gravity in the pole's, and the local effective temperature. The GLSL in
 * FRAG is this function line for line. Pure.
 */
export function rotatorPoint(x, y, pole, law, teffPoleK) {
  const m = 1 / (law.k * law.k) - 1;
  const s0 = x * pole[0] + y * pole[1];
  const d = x * x + y * y;
  const A = 1 + m * pole[2] * pole[2];
  const B = m * s0 * pole[2];
  const C = d + m * s0 * s0 - 1;
  const disc = B * B - A * C;
  if (!(disc > 0)) return null;
  const z = (-B + Math.sqrt(disc)) / A;
  const dp = x * pole[0] + y * pole[1] + z * pole[2];
  let nx = x + m * dp * pole[0], ny = y + m * dp * pole[1], nz = z + m * dp * pole[2];
  const nl = Math.hypot(nx, ny, nz);
  const mu = Math.max(0, nz / nl);
  // physical units: the pole radius 1, so the point is v / k
  const px = x / law.k, py = y / law.k, pz = z / law.k;
  const r = Math.hypot(px, py, pz);
  const pp = px * pole[0] + py * pole[1] + pz * pole[2];
  const gx = -px / (r * r * r) + 2 * law.c * (px - pp * pole[0]);
  const gy = -py / (r * r * r) + 2 * law.c * (py - pp * pole[1]);
  const gz = -pz / (r * r * r) + 2 * law.c * (pz - pp * pole[2]);
  const g = Math.hypot(gx, gy, gz);
  return { z, mu, g, teffK: teffPoleK * Math.pow(g, law.beta) };
}

/**
 * The spin axis as a unit vector in the sun-inertial frame (heliocentric ecliptic J2000), the pole that faces the Sun: from the
 * direction from the Sun to the star `u` (any length), the axis's inclination to the line of sight and its position angle on the
 * sky, east of north, both in degrees as the papers give them. Pure.
 */
export function poleDirection(u, inclinationDeg, positionAngleDeg) {
  const n = Math.hypot(u.x, u.y, u.z);
  const ux = u.x / n, uy = u.y / n, uz = u.z / n;
  // the celestial north pole in ecliptic coordinates
  const cp = [0, Math.sin(OBLIQUITY), Math.cos(OBLIQUITY)];
  const dot = cp[0] * ux + cp[1] * uy + cp[2] * uz;
  let north = [cp[0] - dot * ux, cp[1] - dot * uy, cp[2] - dot * uz];
  const nl = Math.hypot(...north);
  north = north.map((v) => v / nl);
  // east = north pole x line of sight (the direction of increasing right ascension)
  let east = [cp[1] * uz - cp[2] * uy, cp[2] * ux - cp[0] * uz, cp[0] * uy - cp[1] * ux];
  const el = Math.hypot(...east);
  east = east.map((v) => v / el);
  const pa = positionAngleDeg * DEG, inc = inclinationDeg * DEG;
  const sky = [Math.cos(pa) * north[0] + Math.sin(pa) * east[0], Math.cos(pa) * north[1] + Math.sin(pa) * east[1], Math.cos(pa) * north[2] + Math.sin(pa) * east[2]];
  const toSun = [-ux, -uy, -uz];
  return { x: Math.cos(inc) * toSun[0] + Math.sin(inc) * sky[0], y: Math.cos(inc) * toSun[1] + Math.sin(inc) * sky[1], z: Math.cos(inc) * toSun[2] + Math.sin(inc) * sky[2] };
}
//
// NOTHING AT BOOT: main.js imports this the first time a star or a planet of another star is
// selected. One quad, one draw call, no texture.
//
// PRECISION. On the stellar rung one unit is a light-year and Sirius is 1.3e-7 units across, 8.6
// units from the origin: far below what a float32 vertex can hold. So the quad's corners are built
// in VIEW space, from the model-view matrix three.js multiplies in double precision on the CPU:
// the centre is (camera to star), a small number, and the corners are added to it there. The depth
// is written as zero (the depth test is off) because the star is nearer than the near plane.

import * as THREE from '../../vendor/three.module.min.js';
import { stage } from './stage.js';
import { kelvinToRgb } from './starfield.js';
import { starLook, cellsDrawn, STAR_SURFACE_GLSL, SPIN_PERIOD_S } from './starsurface.js';

const SUN_INERTIAL = 'sun-inertial';
// The quad reaches this many radii out: the disc, and a glow that is gone by the edge.
const EXTENT = 3.0;
// Under this many pixels of radius the star is its point (scene/stars3d.js); the disc fades in above.
const SHOW_FROM_PX = 1.5;
const SHOW_FULL_PX = 4;
/** From this radius on screen (a third of a pixel) the mid tier's halo begins, so a star close enough to be blinding is never dark. */
const HALO_FROM_PX = 0.3;
/** The mid tier (a soft disc in a halo measured in pixels): whole up to MID_FROM_PX of radius, gone by MID_TO_PX; the halo reaches MID_HALO_PX. */
export const MID_FROM_PX = 4;
export const MID_TO_PX = 40;
export const MID_HALO_PX = 28;
/** From this radius on screen the catalogue's point for the same star is switched off. */
export const HIDE_POINT_PX = 3;

/** The Sun's nominal effective temperature (IAU 2015 Resolution B3): a star with no temperature is drawn as the Sun. */
const SUN_TEFF_K = 5772;
/** The Sun's nominal radius in km (IAU 2015 Resolution B3). */
const SUN_RADIUS_KM = 695700;
/** The three colours' wavelengths in nm (red, green, blue) as scene/sun.js, and hc / k in nm K. */
export const LIMB_NM = [610, 550, 465];
const HC_OVER_K = 1.438777e7;
const planck = (nm, t) => 1 / (Math.exp(HC_OVER_K / (nm * t)) - 1);
/** Brightness at cosine `mu` over the centre's, at `nm`, for a star of effective temperature `teffK` (grey atmosphere). Pure. */
export function limbAt(mu, teffK = SUN_TEFF_K, nm = LIMB_NM[1]) {
  const teff = teffK > 0 ? teffK : SUN_TEFF_K;
  const t = (m) => teff * Math.pow(0.75 * (Math.max(0, Math.min(1, m)) + 2 / 3), 0.25);
  return planck(nm, t(mu)) / planck(nm, t(1));
}
/** Limb darkening in visible (green) light: 1 at the centre, about 0.33 at the Sun's edge, less for cooler stars. Pure. */
export function limbDarkening(mu, teffK = SUN_TEFF_K) {
  return limbAt(mu, teffK, LIMB_NM[1]);
}

/**
 * Whether a variable star's disc follows its card's light curve: not an ECLIPSING binary's (EA, EB, EW; shape 'binary'), whose
 * star does not dim. The other one passes in front of it, which a close pair draws (Algol, beta Lyrae). Pure.
 */
export function dimsWithCurve(row) {
  return !!row && !(row.shape === 'binary' || /^E/.test(String(row.type || '')));
}

/** How much of the disc is drawn at a radius on screen: nothing while it would be a speck. Pure. */
export function discOpacity(radiusPx) {
  const k = Math.max(0, Math.min(1, (radiusPx - SHOW_FROM_PX) / (SHOW_FULL_PX - SHOW_FROM_PX)));
  return k * k * (3 - 2 * k);
}

const VERT = /* glsl */ `
uniform float uSize;
uniform float uExtent;
varying vec2 vP;
void main() {
  vP = position.xy * uExtent;
  vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  mv.xy += position.xy * uSize;
  gl_Position = projectionMatrix * mv;
  gl_Position.z = 0.0;
}
`;
const FRAG = /* glsl */ `
uniform vec3 uColour;
uniform float uOpacity;
uniform float uTeff;
uniform float uExtent;  // how many radii the quad reaches: EXTENT, more while the disc is small and its halo is not
uniform float uRadPx;   // the disc's radius on the screen, device pixels
uniform float uBe;      // 1: a Be star's disc is drawn (registry/be-discs.yaml)
uniform float uBeR;     // its half width at half maximum, stellar radii
uniform vec3 uBeN;      // its normal (the spin axis), view space
uniform float uVar;     // a variable star's light now over its light at maximum, compressed (sky/variables.js magAt)
uniform float uVarRed;  // 1 for a Mira: cooler (redder) as it fades (its temperature swings by several hundred kelvin)
uniform float uVeil;    // Betelgeuse's Great Dimming: the dust veil's strength now (0 outside 2019-11 to 2020-04)
uniform vec3 uVeilN;    // celestial north on the sky at the star, view space
uniform vec3 uVeilE;    // toward the Earth (the Sun), view space
// AN ACCRETION DISC (beta Lyrae's gainer, registry/star-companions.yaml): an opaque slab round the star, in stellar radii
uniform float uAcc;     // 1: drawn
uniform float uAccR;    // outer radius
uniform float uAccH;    // half thickness
uniform float uAccRin;  // the radius where the temperature law starts
uniform float uAccTin;  // the temperature there, K
uniform float uAccSlope;// T = uAccTin (rho / uAccRin)^uAccSlope
uniform vec3 uAccN;     // its normal (the orbit's), view space
uniform float uAccRef;  // the temperature its light is measured against (the donor's), K
uniform vec3 uAccRefCol;// that temperature's colour
uniform vec3 uAccToD;   // toward the donor from the gainer, view space (the side it lights)
uniform float uHaloK;   // the mid halo's own opacity: from a third of a pixel of radius, ahead of the disc's
uniform float uMid;     // 1 while the disc is a few pixels (the mid tier: a soft disc in a halo), 0 once it is large
// A rotator (internal #276): 1.0 for a flattened star. k = polar over equatorial radius, c = the Roche constant, beta = the darkening
// exponent, pole = the spin axis in view space. All zero for a round star, and then nothing below the first branch runs.
uniform float uRot;
uniform float uK;
uniform float uC;
uniform float uBeta;
uniform vec3 uPole;
varying vec2 vP;
${STAR_SURFACE_GLSL}
const float HC_OVER_K = ${HC_OVER_K.toExponential(6)};
float planck(float nm, float T) { return 1.0 / (exp(HC_OVER_K / (nm * T)) - 1.0); }
// Limb darkening of a grey atmosphere, per colour: a surface whose effective temperature is tLoc, seen at cosine mu, over the
// brightness of the centre of a star of effective temperature tRef (the JS twin is limbAt).
vec3 limbT(float mu, float tLoc, float tRef) {
  float T = tLoc * pow(0.75 * (mu + 2.0 / 3.0), 0.25);
  float T1 = tRef * pow(0.75 * (1.0 + 2.0 / 3.0), 0.25);
  return vec3(planck(${LIMB_NM[0].toFixed(1)}, T) / planck(${LIMB_NM[0].toFixed(1)}, T1),
              planck(${LIMB_NM[1].toFixed(1)}, T) / planck(${LIMB_NM[1].toFixed(1)}, T1),
              planck(${LIMB_NM[2].toFixed(1)}, T) / planck(${LIMB_NM[2].toFixed(1)}, T1));
}
void main() {
  float r = length(vP);
  float cover;
  vec3 disc;
  float edge = 1.0; // the radius of the silhouette in this direction, in equatorial radii
  if (uRot < 0.5) {
    float px = fwidth(r) * 1.5;
    cover = 1.0 - smoothstep(1.0 - px, 1.0, r);
    float mu = sqrt(max(0.0, 1.0 - r * r));
    // The surface (scene/starsurface.js): cells, spots and faculae as a change of the local temperature, at the point of the
    // star's own turning frame under this pixel.
    vec3 n = vec3(vP, mu);
    float tLoc = uTeff * surfaceTemp(vec3(dot(n, uE1), dot(n, uE2), dot(n, uPole)), mu);
    // Limb darkening at the star's own temperature; the limb is redder than the centre because each colour darkens by its own law.
    disc = emissive(uColour * limbT(mu, tLoc, uTeff), mu);
    // THE GREAT DIMMING (Betelgeuse, 2019-20): a dust cloud between the star and us darkened its southern half, as VLT/SPHERE
    // imaged it (Montargès et al. 2021, Nature 594, 365): a soft dark veil over the south of the face turned to the Earth, a
    // little redder (dust reddens). Its shape is illustrative; when, and on which half, is measured.
    if (uVeil > 0.0) {
      float south = smoothstep(0.2, -0.55, dot(n, uVeilN));
      float facing = smoothstep(-0.15, 0.45, dot(n, uVeilE));
      float v = uVeil * south * facing;
      disc *= (1.0 - v) * mix(vec3(1.0), vec3(1.0, 0.82, 0.7), v);
    }
  } else {
    // The oblate spheroid through the measured radii: JS twin rotatorPoint().
    float m = 1.0 / (uK * uK) - 1.0;
    float s0 = dot(vP, uPole.xy);
    float A = 1.0 + m * uPole.z * uPole.z;
    float B = m * s0 * uPole.z;
    float C = dot(vP, vP) + m * s0 * s0 - 1.0;
    float D = B * B - A * C;
    float px = fwidth(D) * 1.5;
    cover = px > 0.0 ? smoothstep(0.0, px, D) : step(0.0, D);
    float z = (-B + sqrt(max(D, 0.0))) / A;
    vec3 v = vec3(vP, z);
    float dp = dot(v, uPole);
    vec3 n = normalize(v + m * dp * uPole);
    float mu = max(0.0, n.z);
    vec3 P = v / uK;
    float rr = length(P);
    vec3 g = -P / (rr * rr * rr) + 2.0 * uC * (P - dot(P, uPole) * uPole);
    float tLoc = uTeff * pow(length(g), uBeta) * surfaceTemp(vec3(dot(n, uE1), dot(n, uE2), dot(n, uPole)), mu);
    disc = emissive(uColour * limbT(mu, tLoc, uTeff), mu);
    // The ellipse the spheroid casts: semi-minor b along the axis's shadow on the picture, 1 across it.
    float b = sqrt(uPole.z * uPole.z + uK * uK * (1.0 - uPole.z * uPole.z));
    float l = length(uPole.xy);
    float cu = (l > 1e-4 && r > 1e-6) ? dot(vP, uPole.xy) / (l * r) : 0.0;
    edge = 1.0 / sqrt(cu * cu / (b * b) + (1.0 - cu * cu));
  }
  // Off the disc (scene/starsurface.js outerLight): the glare, which is the eye's or the lens's, and for the kinds that have
  // them the chromosphere's rim, prominences, a corona or a red giant's envelope; gone by the quad's edge.
  vec3 outer = vec3(0.0);
  vec3 midLight = vec3(0.0);
  if (cover < 0.999) {
    outer = outerLight(r, edge, atan(vP.y, vP.x), uColour) * (1.0 - smoothstep(${(EXTENT - 0.6).toFixed(1)}, ${EXTENT.toFixed(1)}, r));
    // THE MID TIER: while the disc is a few pixels wide a halo measured in PIXELS carries the light the catalogue's point had
    // (its glow and glare, scene/stars3d.js), so the point grows into a disc inside its halo instead of shrinking to one.
    // It has its own opacity (uHaloK): it is there from a third of a pixel, before the disc is.
    if (uMid > 0.0) {
      float hp = max(0.0, r - edge) * uRadPx;
      float halo = 0.55 * exp(-hp * hp / 40.0) + 0.3 / pow(1.0 + hp * hp / 30.0, 1.25);
      midLight = uColour * halo * uMid * uHaloK * (1.0 - smoothstep(uExtent * 0.7, uExtent, r));
    }
  }
  vec3 col = disc * cover + outer * (1.0 - cover);
  float a = cover;
  // A BE STAR'S DISC (registry/be-discs.yaml): the gas shed from its equator, a thin disc in the equatorial plane (normal uBeN, view
  // space) whose light falls off as a Gaussian of the measured half width uBeR (stellar radii), in hydrogen pink. Where the
  // line of sight meets the disc behind the star the star hides it; in front, it lies over the star. Seen nearly edge-on it is a
  // thin band. Brightness, colour, thickness and the fall-off past the measured size are drawn.
  float beA = 0.0;
  if (uBe > 0.5) {
    float nz = uBeN.z;
    float edgeOn = 1.0 - smoothstep(0.08, 0.2, abs(nz));
    float rrPlane = 0.0, zd = 0.0;
    if (abs(nz) > 0.02) { zd = -(uBeN.x * vP.x + uBeN.y * vP.y) / nz; rrPlane = length(vec3(vP, zd)); }
    float nxy = max(length(uBeN.xy), 1e-4);
    float band = abs(dot(vP, uBeN.xy / nxy));                    // how far off the disc's line on the picture, edge-on
    float rrBand = length(vP);
    float rr = mix(rrPlane, rrBand, edgeOn);
    float t = rr / uBeR;
    // the light's half width at half maximum is the measured one (exp(-ln2 t^2) is a half at t = 1); gone by two and a half
    // (no cut at the star's edge: a gap there read as a dark ring round the limb; the part of the plane inside the star is behind
    // its surface and hidden below)
    float dens = exp(-0.693 * t * t) * (1.0 - smoothstep(1.3, 2.2, t));
    // faint: optically thin gas, brightest near the star; seen at a slant its path through the thin disc is longer
    float face = mix(0.08 + 0.03 * min(4.0, 1.0 / max(abs(nz), 0.05)), 0.3 * exp(-band * band / 0.008), edgeOn);
    beA = clamp(dens * face, 0.0, 0.35);
    // behind the star: hidden where the star is drawn
    bool behind = edgeOn < 0.5 ? (r < edge && zd < sqrt(max(0.0, 1.0 - r * r))) : (r < edge && dot(vP, uBeN.xy) < 0.0);
    if (behind) beA *= 1.0 - cover;
    vec3 hCol = mix(vec3(1.0, 0.36, 0.44), uColour, 0.3);
    // LIGHT ONLY, ADDED: optically thin gas glows over what is behind it and darkens nothing (a dark crescent across zeta Tau and a
    // dark ring round gamma Cas's limb were this line taking light away); the alpha is left alone, so it is added in the blend.
    col += hCol * beA;
  }
  // AN ACCRETION DISC (beta Lyrae): the gas the gainer pulls off the donor, an opaque disc of the measured outer radius and
  // half thickness (Mourard et al. 2018) in the orbit's plane, the star inside it hidden. The line of sight through this pixel
  // (along +z, toward the camera) meets the slab |p.n| <= H inside the cylinder |p - (p.n) n| <= R over an interval of z; its
  // nearer end is the surface seen: the rim, or a face. The face's temperature falls outward by the model's law (Brož et al.
  // 2021); the rim is the law at the outer radius. Its light is measured against the donor's temperature, so the two discs agree.
  float accA = 0.0, accGlow = 0.0;
  if (uAcc > 0.5) {
    vec3 n = uAccN;
    float a0 = vP.x * n.x + vP.y * n.y;
    float lo = -1e6, hi = 1e6;
    bool rimHi = false;
    // the slab
    if (abs(n.z) > 1e-5) { float z1 = (-uAccH - a0) / n.z, z2 = (uAccH - a0) / n.z; lo = min(z1, z2); hi = max(z1, z2); }
    else if (abs(a0) > uAccH) { lo = 1.0; hi = -1.0; }
    // the cylinder: (1 - nz^2) z^2 - 2 a0 nz z + (r^2 - a0^2 - R^2) <= 0
    float A = 1.0 - n.z * n.z, B = -a0 * n.z, Cc = r * r - a0 * a0 - uAccR * uAccR;
    if (A > 1e-6) {
      float D = B * B - A * Cc;
      if (D < 0.0) { lo = 1.0; hi = -1.0; }
      else { float sq = sqrt(D); float c1 = (-B - sq) / A, c2 = (-B + sq) / A; lo = max(lo, c1); if (c2 < hi) { hi = c2; rimHi = true; } }
    } else if (Cc > 0.0) { lo = 1.0; hi = -1.0; }
    float len = hi - lo;
    if (len > 0.0) {
      // opaque by its optical depth along the line of sight: deep in, it hides all behind it; along its thin edges the chord
      // through the gas is short and it thins out, so the outline is soft, not a wall (the depth scale is drawn, not measured)
      accA = (1.0 - exp(-len / 0.45)) * clamp(len / max(fwidth(len), 1e-4), 0.0, 1.0);
      vec3 P = vec3(vP, hi);
      float h = dot(P, n);
      vec3 Pp = P - h * n;
      float rho = length(Pp);
      float muS; float T;
      // the rim's outward normal, or a face's: a face seen nearly edge-on is lit as the rim beside it (the slab's corner is not
      // sharp in the gas), so no dark seam runs between them
      // the rim is the gas's rounded edge, not a wall: its normal tips up and down toward the top and bottom, so it darkens there
      if (rimHi) { float t = clamp(h / uAccH, -1.0, 1.0); muS = max(0.0, Pp.z / max(rho, 1e-4)) * sqrt(max(0.0, 1.0 - t * t)) + 0.35 * abs(t) * abs(n.z); T = uAccTin * pow(uAccR / uAccRin, uAccSlope); }
      // a face: the hot inner gas is under the disc's own photosphere (Mourard et al. 2018: the continuum forms a few Suns below
      // the rim), so the face seen is never hotter than a little under the donor (the cap is drawn); it darkens toward the rim
      else { muS = max(abs(n.z), max(0.0, Pp.z / max(rho, 1e-4)) * smoothstep(0.85, 1.0, rho / uAccR)) * mix(1.0, 0.8, smoothstep(0.6, 1.0, rho / uAccR)); T = min(uAccTin * pow(max(rho, uAccRin) / uAccRin, uAccSlope), 0.88 * uAccRef); }
      // the gas is cooler and thinner toward its top and bottom (the model's vertical structure, drawn): dimmer off the midplane
      T *= 1.0 - 0.12 * smoothstep(0.4, 1.0, abs(h) / uAccH);
      // a gentle grain along the flow (illustrative: the disc's structure is not resolved), turning with it
      vec3 q = vec3(dot(Pp, uE1), dot(Pp, cross(n, uE1)), h);
      float grain = 1.0 + 0.07 * (srFbm(q * vec3(0.9, 0.9, 1.6) + uSeed * 5.0) - 0.5) * (uDetail > 0.5 ? 1.0 : 0.0);
      // the side facing the donor is lit by it (irradiated): a little hotter there (drawn)
      vec3 Ns = rimHi ? Pp / max(rho, 1e-4) : n * sign(dot(n, vec3(0.0, 0.0, 1.0)) + 1e-6);
      float irr = max(0.0, dot(Ns, uAccToD)) * max(0.0, dot(Pp / max(rho, 1e-4), uAccToD));
      T *= 1.0 + 0.1 * irr;
      // dimmer than the temperature alone gives, and never whitened: in the H band the donor outshines the whole disc (Zhao et al.
      // 2008: 1.24) though the disc is larger on the sky, so its gas is fainter than a photosphere (the factor is drawn). The donor
      // stays the brightest thing in the picture.
      vec3 dc = 0.55 * uAccRefCol * limbT(max(muS, 0.05), T * grain, uAccRef);
      const float KN = 0.7;
      vec3 over = max(dc - KN, 0.0);
      vec3 accCol = min(dc, vec3(KN)) + (1.0 - KN) * (1.0 - exp(-over / (1.0 - KN)));
      // the outer 15 % of its radius and height thins out: alpha and light fade to the outline (a rounded box on the picture)
      float nxy0 = max(length(n.xy), 1e-4);
      float uu = abs(dot(vP, n.xy / nxy0)) / (uAccH * nxy0 + uAccR * abs(n.z)), vv = abs(dot(vP, vec2(-n.y, n.x) / nxy0)) / uAccR;
      float fade = 1.0 - smoothstep(0.85, 1.0, pow(pow(uu, 4.0) + pow(vv, 4.0), 0.25));
      accA *= fade;
      accCol *= mix(0.55, 1.0, fade);
      col = col * (1.0 - accA) + accCol * accA;
      a = a + (1.0 - a) * accA;
    }
    // its glow: the eye's glare round the disc's outline (the ellipse it casts on the picture), in the rim's colour
    float nxy = max(length(n.xy), 1e-4);
    float u = dot(vP, n.xy / nxy), v = dot(vP, vec2(-n.y, n.x) / nxy);
    float hh = uAccH * nxy + uAccR * abs(n.z);
    float dd = max(0.0, length(vec2(u / hh, v / uAccR)) - 1.0) * min(hh, uAccR) / uAccH;
    float g = (1.0 - accA) * (0.09 * exp(-dd * 5.0) + 0.035 / (1.0 + dd * dd * 8.0)) * (1.0 - smoothstep(uExtent * 0.6, uExtent * 0.95, r));
    col += uColour * g; // light only, added (its alpha left alone, as a Be star's disc)
    midLight *= 1.0 - accA; // the hidden star's halo is behind the disc too
    accGlow = g;
  }
  if (cover <= 0.002 && beA <= 0.002 && accA <= 0.002 && accGlow <= 0.002 && max(outer.r, max(outer.g, outer.b)) * uOpacity + max(midLight.r, max(midLight.g, midLight.b)) <= 0.002) discard;
  // Premultiplied: the disc hides the stars behind it, the glow is added to them.
  // A VARIABLE STAR (the stars-next package): its light follows the card's light curve on the map's clock (sky/variables.js:
  // Betelgeuse's Great Dimming from measurements, Mira and the eclipsing stars from the GCVS's elements). Its covering is not.
  col *= uVar; midLight *= uVar;
  if (uVarRed > 0.5) { vec3 ember = mix(vec3(1.0, 0.42, 0.22), vec3(1.0), smoothstep(0.08, 0.9, uVar)); col *= ember; midLight *= ember; }
  gl_FragColor = vec4(col * uOpacity + midLight * (1.0 - cover * uOpacity), a * uOpacity);
  #include <colorspace_fragment>
}
`;

/**
 * A catalogue star or a companion: the only records a variable star's row or a close pair can be. The Sun, chosen on a first
 * visit, is neither, so nothing is fetched for it (the first minute's bytes, registry/budgets.yaml after_first_visit_bytes). Pure.
 */
export function catalogued(record) {
  const md = (record && record.meta) || {};
  return !!record && (md.hip > 0 || /^hip-\d+$/.test(String(record.id || '')) || !!md.companionOf);
}

export function createStarDisc(scene, opts = {}) {
  const material = new THREE.ShaderMaterial({
    vertexShader: VERT, fragmentShader: FRAG,
    uniforms: {
      uSize: { value: 0 }, uExtent: { value: EXTENT }, uRadPx: { value: 0 }, uMid: { value: 0 }, uVar: { value: 1 }, uVarRed: { value: 0 }, uVeil: { value: 0 }, uVeilN: { value: new THREE.Vector3(0, 1, 0) }, uVeilE: { value: new THREE.Vector3(0, 0, 1) }, uHaloK: { value: 0 }, uBe: { value: 0 }, uBeR: { value: 3 }, uBeN: { value: new THREE.Vector3(0, 0, 1) }, uColour: { value: new THREE.Color(1, 1, 1) }, uOpacity: { value: 0 }, uTeff: { value: SUN_TEFF_K },
      uAcc: { value: 0 }, uAccR: { value: 5 }, uAccH: { value: 1 }, uAccRin: { value: 1.5 }, uAccTin: { value: 30000 }, uAccSlope: { value: -0.73 }, uAccN: { value: new THREE.Vector3(0, 0, 1) }, uAccRef: { value: 14000 }, uAccRefCol: { value: new THREE.Color(1, 1, 1) }, uAccToD: { value: new THREE.Vector3(1, 0, 0) },
      uRot: { value: 0 }, uK: { value: 1 }, uC: { value: 0 }, uBeta: { value: 0 }, uPole: { value: new THREE.Vector3(0, 0, 1) },
      // the surface (scene/starsurface.js)
      uTime: { value: 0 }, uDetail: { value: 1 }, uCells: { value: 40 }, uCellsK: { value: 0 }, uGiant: { value: 0 }, uSoft: { value: 0 }, uConv: { value: 0 },
      uSpots: { value: 0 }, uSpotDT: { value: 0.3 }, uSpotScale: { value: 5.5 }, uCellsFade: { value: 1 }, uSpotLat: { value: new THREE.Vector2(0, 0) }, uFaculae: { value: 0 }, uChromo: { value: 0 }, uCorona: { value: 0 },
      uProms: { value: 0 }, uEnvelope: { value: 0 }, uGlare: { value: 0.6 }, uGlareW: { value: 1 }, uLift: { value: 1 }, uWhite: { value: 0 }, uPolar: { value: 0 }, uSeed: { value: 0 },
      uE1: { value: new THREE.Vector3(1, 0, 0) }, uE2: { value: new THREE.Vector3(0, 1, 0) },
    },
    transparent: true, depthTest: false, depthWrite: false, toneMapped: false, side: THREE.DoubleSide,
    blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  mesh.name = 'star-disc';
  mesh.frustumCulled = false;
  // Over the marks of things far behind it (the glyph layers): twelve radii out nothing is in front of a star.
  mesh.renderOrder = 60;
  mesh.visible = false;
  if (scene) scene.add(mesh);

  let record = null;
  let physical = null;
  let radiusUnits = 0;
  let radiusPx = 0;
  let placedFor = '';
  const _v = new THREE.Vector3();
  const _pole = new THREE.Vector3();
  let poleScene = null; // the spin axis of a rotator, a unit vector in the scene
  let beScene = null; // a Be star's disc normal, scene axes
  let accScene = null; // an accretion disc's normal (beta Lyrae's gainer: the orbit's), scene axes
  let wordsAsked = false;
  let closePairs = null;
  let pairsAsked = null;
  let pairDisc = null; // the partner of a close pair (Algol B to Algol A, or A to B), a second disc of this kind
  let varAsked = null;
  let varRows = null;
  let varModel = null;
  let varRow = null;
  const _veilN = new THREE.Vector3();
  const _veilE = new THREE.Vector3();
  const clockNow = () => { try { const t = opts.clock ? opts.clock() : Date.now(); return Number.isFinite(t) ? t : Date.now(); } catch { return Date.now(); } };
  let look = null; // scene/starsurface.js starLook(): which features this star's surface and outer light have
  const bodyPole = new THREE.Vector3(0, 1, 0); // the axis the drawn surface turns about, scene axes (the rotator's own when it has one)
  const _e1 = new THREE.Vector3();
  const _e2 = new THREE.Vector3();
  const reduced = () => !!(typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const tierNow = () => { try { const t = opts.tier ? opts.tier() : 1; return Number.isFinite(t) ? t : 1; } catch { return 1; } };

  function place() {
    const key = `${record ? record.id : ''}:${stage.worldId}`;
    if (key === placedFor) return;
    placedFor = key;
    radiusUnits = 0;
    if (!record || !physical || !record.pos || stage.worldId !== 'stellar') return;
    if (!stage.toSceneInto(record.pos, record.frame || SUN_INERTIAL, _v, stage.tMs)) return;
    mesh.position.copy(_v);
    mesh.updateMatrixWorld(true);
    radiusUnits = physical.radiusKm / stage.unitKm;
    const rgb = kelvinToRgb(physical.teffK);
    material.uniforms.uColour.value.setRGB(rgb[0], rgb[1], rgb[2], THREE.SRGBColorSpace);
    material.uniforms.uSize.value = radiusUnits * EXTENT;
    material.uniforms.uTeff.value = physical.teffK > 0 ? physical.teffK : SUN_TEFF_K;
    // A variable star (data/variables.json), by its Hipparcos number or its name, as the card finds it (ui/varcurve.js variableFor).
    varRow = null;
    if (varRows && record) {
      const md = record.meta || {};
      const hip = Number(md.hip || (/^hip-(\d+)$/.exec(String(record.id || '')) || [])[1]);
      varRow = (hip > 0 && varRows.find((x) => x.hip === hip)) || varRows.find((x) => x.name && x.name.toLowerCase() === String(record.name || '').trim().toLowerCase()) || null;
    }
    // The surface's look, from its kind (scene/starsurface.js): what a star of this temperature, radius and class shows.
    look = starLook({ teffK: physical.teffK, radiusSuns: physical.radiusKm / SUN_RADIUS_KM, spect: record.meta && record.meta.spect, id: record.id, variableType: varRow ? varRow.type : null });
    const un = material.uniforms;
    un.uGiant.value = look.giantCells; un.uSoft.value = look.soft; un.uConv.value = look.conv; un.uSpots.value = look.spots; un.uSpotDT.value = look.spotDT; un.uSpotScale.value = look.spotScale;
    un.uSpotLat.value.set(Math.sin(look.spotLat[0] * DEG), Math.sin(look.spotLat[1] * DEG));
    un.uFaculae.value = look.faculae; un.uChromo.value = look.chromo; un.uCorona.value = look.corona; un.uProms.value = look.proms;
    un.uEnvelope.value = look.envelope; un.uGlare.value = look.glare; un.uGlareW.value = look.glareWidth; un.uLift.value = look.lift; un.uWhite.value = look.white; un.uPolar.value = look.polar; un.uSeed.value = look.seed;
    // A round star's drawn axis: a direction seeded by the star (nobody measured it); a rotator's is its own, below.
    { const a = 0.25 + 0.9 * look.seed, b = 40 * look.seed; bodyPole.set(Math.sin(a) * Math.cos(b), Math.cos(a), Math.sin(a) * Math.sin(b)).normalize(); }
    // A Be star's disc (registry/be-discs.yaml): its normal from the measured major axis (the spin axis is square to it on the sky)
    // and inclination; the surface turns about it too.
    beScene = null;
    material.uniforms.uBe.value = 0;
    const be = record.meta && record.meta.beDisc;
    if (be && be.disc_hwhm_stars > 0 && (record.frame || SUN_INERTIAL) === SUN_INERTIAL && record.pos) {
      const n = poleDirection(record.pos, be.inclination_deg, be.major_pa_deg + 90);
      if (Number.isFinite(n.x)) {
        beScene = new THREE.Vector3(n.x, n.z, -n.y).normalize(); // the axis remap of scene/stage.js
        bodyPole.copy(beScene);
        material.uniforms.uBe.value = 1;
        material.uniforms.uBeR.value = be.disc_hwhm_stars;
      }
    }
    // An accretion disc (beta Lyrae's gainer): the star hidden inside it, so none of its own outer light; the disc's sizes in the
    // star's radii, its plane the orbit's, its light against the donor's temperature (scene/companions.js CLOSE_PAIRS).
    accScene = null;
    material.uniforms.uAcc.value = 0;
    const acc = physical.accretion;
    if (acc && acc.outer_radius_suns > 0 && acc.normal && Number.isFinite(acc.normal.x)) {
      const rs = physical.radiusKm / SUN_RADIUS_KM;
      accScene = new THREE.Vector3(acc.normal.x, acc.normal.z, -acc.normal.y).normalize(); // the axis remap of scene/stage.js
      bodyPole.copy(accScene);
      un.uAcc.value = 1;
      un.uAccR.value = acc.outer_radius_suns / rs; un.uAccH.value = acc.half_thickness_suns / rs; un.uAccRin.value = acc.inner_radius_suns / rs;
      un.uAccTin.value = acc.t_inner_k; un.uAccSlope.value = acc.t_slope; un.uAccRef.value = acc.refTeffK;
      un.uAccRefCol.value.setRGB(...kelvinToRgb(acc.refTeffK), THREE.SRGBColorSpace);
      // the halo far off is the rim's colour, not the hidden star's
      const tRim = acc.t_inner_k * Math.pow(acc.outer_radius_suns / acc.inner_radius_suns, acc.t_slope);
      un.uColour.value.setRGB(...kelvinToRgb(tRim), THREE.SRGBColorSpace);
      un.uGlare.value = 0; un.uChromo.value = 0; un.uCorona.value = 0; un.uProms.value = 0; un.uEnvelope.value = 0;
    }
    // A flattened star: the shape, the darkening law and the axis, as the paper has them. A frame other than the Sun's is not drawn flat.
    poleScene = null;
    material.uniforms.uRot.value = 0;
    // The numbers arrive on the record (set() fetches data/starrotators.js the first time a star with a measured width is chosen).
    const rr = record.meta && record.meta.rotator;
    const rot = rr && rr.polar_radius_suns > 0 && physical.radiusKm > 0 ? { polarOverEq: rr.polar_radius_suns / (physical.radiusKm / SUN_RADIUS_KM), teffPoleK: rr.teff_pole_k, teffEqK: rr.teff_eq_k, inclinationDeg: rr.inclination_deg, poleAngleDeg: rr.pole_pa_deg } : null;
    if (rot && rot.polarOverEq > 0 && rot.polarOverEq < 1 && (record.frame || SUN_INERTIAL) === SUN_INERTIAL && record.pos) {
      const u = poleDirection(record.pos, rot.inclinationDeg, rot.poleAngleDeg);
      const law = rotatorLaw(rot.polarOverEq, rot.teffPoleK, rot.teffEqK);
      if (Number.isFinite(u.x) && Number.isFinite(law.beta)) {
        poleScene = new THREE.Vector3(u.x, u.z, -u.y); // the axis remap of scene/stage.js
        bodyPole.copy(poleScene);
        material.uniforms.uRot.value = 1;
        material.uniforms.uTeff.value = rot.teffPoleK; // the colour's reference is the pole
        material.uniforms.uColour.value.setRGB(...kelvinToRgb(rot.teffPoleK), THREE.SRGBColorSpace);
        material.uniforms.uK.value = law.k;
        material.uniforms.uC.value = law.c;
        material.uniforms.uBeta.value = law.beta;
        // a measured spinner is drawn a little brighter, so its hot white-blue poles and its cooler, dimmer, redder equator read
        // as light (the lead's review of #1578, with CHARA's Altair as the reference); the ratio between them is von Zeipel's
        material.uniforms.uLift.value = (look ? look.lift : 1) + 0.3;
        material.uniforms.uWhite.value = Math.max(material.uniforms.uWhite.value, 0.45);
      }
    }
  }

  return {
    mesh,
    /** The selected star (or the star a selected planet goes round), or null. */
    set(next, phys) {
      // A CLOSE PAIR (scene/companions.js CLOSE_PAIRS, Algol): the star's measured size and temperature from the pair's paper, and its
      // partner drawn as a disc of its own beside it (pairDisc), the nearer of the two over the farther: an eclipse is then simply
      // one star passing in front of the other, from wherever it is seen.
      const pair = next && !opts.isPartner && closePairs ? closePairs.get(next.id) : null;
      if (pair) phys = next.id === pair.host.id ? pair.hostPhys : pair.compPhys;
      record = next && phys && phys.radiusKm > 0 ? next : null;
      physical = record ? phys : null;
      placedFor = '';
      if (!opts.isPartner) {
        if (pair) {
          if (!pairDisc) pairDisc = createStarDisc(scene, { ...opts, isPartner: true, changed: null });
          const other = next.id === pair.host.id ? pair.companion : pair.host;
          pairDisc.set(other, next.id === pair.host.id ? pair.compPhys : pair.hostPhys);
        } else if (pairDisc) pairDisc.set(null, null);
        if (next && !closePairs && !pairsAsked && catalogued(next)) {
          pairsAsked = import('./companions.js').then((m) => { closePairs = m.CLOSE_PAIRS; if (record && closePairs.get(record.id)) this.set(record, physical); }).catch(() => { pairsAsked = null; });
        }
      }
      // A star measured to be flattened by its spin (internal #276): its numbers, and the words for them, are modules fetched the first time
      // a star with a measured width is chosen (a few dozen); then the disc is placed again and `opts.changed` repaints the card, which prints them too.
      // The card's "Surface: illustrative" row (copy/en.stars.js): its words come with the first star chosen.
      // A Be star's disc (registry/be-discs.yaml): its row is fetched the first time a star with a Hipparcos number is chosen.
      if (record && record.meta && record.meta.hip && record.meta.beDisc === undefined) {
        const rec = record;
        rec.meta.beDisc = null; // asked once
        Promise.all([import('../data/bediscs.js'), import('../copy/en.stars.js')]).then(([m]) => {
          const row = m.BE_DISCS[rec.meta.hip];
          if (!row) return;
          rec.meta.beDisc = row; placedFor = '';
          if (opts.changed) opts.changed();
        }).catch(() => {});
      }
      // A variable star's row (data/variables.json) and the light-curve model, fetched the first time a star is chosen.
      if (record && !varAsked && catalogued(record)) {
        varAsked = Promise.all([import('../data/variablerows.js').then((m) => m.variableRows()), import('../sky/variables.js')])
          .then(([rows, model]) => { varRows = rows; varModel = model; placedFor = ''; })
          .catch(() => { varAsked = null; });
      }
      if (record && !wordsAsked) { wordsAsked = true; import('../copy/en.stars.js').then(() => { if (opts.changed) opts.changed(); }).catch(() => {}); }
      if (record && record.meta && record.meta.measuredRadiusSuns > 0 && record.meta.rotator === undefined) {
        const rec = record;
        rec.meta.rotator = null; // asked once
        Promise.all([import('../data/starrotators.js'), import('../copy/en.stars.js')]).then(([m]) => {
          const rot = m.STAR_ROTATORS[rec.meta.hip];
          if (!rot) return;
          rec.meta.rotator = rot; placedFor = '';
          if (opts.changed) opts.changed();
        }).catch(() => {});
      }
    },
    update(camera, renderer) {
      radiusPx = 0;
      if (pairDisc) pairDisc.update(camera, renderer);
      if (!record) { mesh.visible = false; return; }
      // a companion on a short orbit (Algol B: 2.87 days) moves while it is watched: its place at the stage's instant, every frame
      if (record.meta && record.meta.placeAt && stage.worldId === 'stellar') {
        record.pos = record.meta.placeAt(stage.tMs);
        if (stage.toSceneInto(record.pos, record.frame || SUN_INERTIAL, _v, stage.tMs)) { mesh.position.copy(_v); mesh.updateMatrixWorld(true); }
      }
      place();
      if (!(radiusUnits > 0)) { mesh.visible = false; return; }
      camera.updateMatrixWorld();
      _pole.copy(bodyPole).transformDirection(camera.matrixWorldInverse);
      material.uniforms.uPole.value.copy(_pole);
      // The surface turns about the axis (sped up: one turn in SPIN_PERIOD_S) and lives (scene/starsurface.js); still under reduced motion.
      const still = reduced();
      const secs = still ? 100 : (performance.now() / 1000) % 20000;
      material.uniforms.uTime.value = secs;
      const spin = still ? 0 : (secs / SPIN_PERIOD_S) * 2 * Math.PI;
      _e1.set(1, 0, 0);
      if (Math.abs(bodyPole.x) > 0.9) _e1.set(0, 0, 1);
      _e1.addScaledVector(bodyPole, -_e1.dot(bodyPole)).normalize();
      _e2.crossVectors(bodyPole, _e1);
      const cs = Math.cos(spin), sn = Math.sin(spin);
      const e1x = _e1.x * cs + _e2.x * sn, e1y = _e1.y * cs + _e2.y * sn, e1z = _e1.z * cs + _e2.z * sn;
      _e2.set(_e2.x * cs - _e1.x * sn, _e2.y * cs - _e1.y * sn, _e2.z * cs - _e1.z * sn);
      _e1.set(e1x, e1y, e1z);
      material.uniforms.uE1.value.copy(_e1).transformDirection(camera.matrixWorldInverse);
      material.uniforms.uE2.value.copy(_e2).transformDirection(camera.matrixWorldInverse);
      const d = _v.copy(mesh.position).sub(camera.position).length();
      const h = renderer && renderer.domElement ? (renderer.domElement.clientHeight || 800) : 800;
      radiusPx = d > 0 ? (radiusUnits / d) * camera.projectionMatrix.elements[5] * 0.5 * h : 0;
      const k = d > radiusUnits * 1.05 ? discOpacity(radiusPx) : 0; // and never from inside it
      // The cells' drawn scale at this size on screen, and how much detail the device's tier affords (0: none, the light only).
      const tier = tierNow();
      material.uniforms.uDetail.value = tier <= 0 ? 0 : tier >= 2 ? 2 : 1;
      if (look) { const c = cellsDrawn(look.cellsPhys, radiusPx * Math.max(1, (renderer && renderer.getPixelRatio ? renderer.getPixelRatio() : 1))); material.uniforms.uCells.value = c.cells; material.uniforms.uCellsK.value = c.k; material.uniforms.uCellsFade.value = c.fade; }
      material.uniforms.uOpacity.value = k;
      // the light now over the light at maximum, from the card's model; compressed (a third power of the flux ratio) so a Mira near
      // minimum, eight magnitudes down, is a dim red ember and not a black disc; within VAR_YEARS of today, else the maximum
      let vk = 1;
      // an ECLIPSING binary's star does not dim: the other one passes in front of it, which a close pair draws (Algol, beta Lyrae)
      // and a far one cannot, so its disc keeps its light (EA, EB, EW: the card's curve is the pair's, not this disc's)
      if (varRow && varModel && dimsWithCurve(varRow)) {
        const t = clockNow();
        const m = Math.abs(t - Date.now()) < varModel.VAR_YEARS * 365.25 * 86400e3 ? varModel.magAt(varRow, t) : null;
        // compressed by the swing: Betelgeuse's 1.6 magnitudes shown as they are, Mira's eight to a cube root, so both read
        const comp = Math.min(3.5, Math.max(1, (varRow.min - varRow.max) / 2.5));
        if (Number.isFinite(m) && Number.isFinite(varRow.max)) vk = Math.min(1, Math.pow(10, -0.4 * (m - varRow.max) / comp));
      }
      material.uniforms.uVar.value = vk;
      material.uniforms.uVarRed.value = varRow && varRow.type === 'M' ? 1 : 0;
      // as a Mira fades its cells are kept in sight: their contrast is raised as the light falls (illustrative), so the dim disc
      // is the giant's surface turned down and not a flat brown ball
      if (look) material.uniforms.uConv.value = look.conv * (varRow && varRow.type === 'M' ? 1 + 2.5 * (1 - vk) : 1);
      // the Great Dimming's veil: Betelgeuse only, rising from mid-November 2019, deepest from late January to late February 2020,
      // gone by mid-April (the dates of the measured light curve's dip, data/variables.json)
      let veil = 0;
      if (record && record.meta && Number(record.meta.hip) === 27989) {
        const t = clockNow();
        const d = (s) => Date.parse(`${s}T00:00:00Z`);
        const up = Math.min(1, Math.max(0, (t - d('2019-11-15')) / (d('2020-01-20') - d('2019-11-15'))));
        const down = Math.min(1, Math.max(0, (d('2020-04-15') - t) / (d('2020-04-15') - d('2020-02-25'))));
        veil = 0.6 * Math.min(up, down);
        if (veil > 0 && record.pos) {
          const nn = poleDirection(record.pos, 90, 0); // north on the sky at the star
          const toEarth = _veilE.set(-record.pos.x, -record.pos.z, record.pos.y).normalize(); // the Sun's side, in scene axes
          _veilN.set(nn.x, nn.z, -nn.y).normalize().transformDirection(camera.matrixWorldInverse);
          toEarth.transformDirection(camera.matrixWorldInverse);
          material.uniforms.uVeilN.value.copy(_veilN);
          material.uniforms.uVeilE.value.copy(toEarth);
        }
      }
      material.uniforms.uVeil.value = veil;
      // The mid tier: under MID_TO_PX of radius the quad reaches MID_HALO_PX beyond the edge, and the halo fades out as the disc grows.
      const dpr = renderer && renderer.getPixelRatio ? renderer.getPixelRatio() : 1;
      const mid = 1 - Math.min(1, Math.max(0, (radiusPx - MID_FROM_PX) / (MID_TO_PX - MID_FROM_PX)));
      let ext = mid > 0 && radiusPx > 0 ? Math.max(EXTENT, 1 + MID_HALO_PX / radiusPx) : EXTENT;
      // a Be star's disc reaches past the glow: the quad reaches three of its half widths
      if (beScene) {
        ext = Math.max(ext, 3 * material.uniforms.uBeR.value);
        material.uniforms.uBeN.value.copy(beScene).transformDirection(camera.matrixWorldInverse);
      }
      // an accretion disc reaches its outer radius, and its glow a little past it
      if (accScene) {
        ext = Math.max(ext, 1.6 * material.uniforms.uAccR.value);
        material.uniforms.uAccN.value.copy(accScene).transformDirection(camera.matrixWorldInverse);
      }
      material.uniforms.uMid.value = mid;
      material.uniforms.uExtent.value = ext;
      material.uniforms.uRadPx.value = radiusPx * dpr;
      material.uniforms.uSize.value = radiusUnits * ext;
      // the mid halo: from HALO_FROM_PX of radius, whole by SHOW_FROM_PX, never from inside the star
      const hk = d > radiusUnits * 1.05 ? Math.min(1, Math.max(0, (radiusPx - HALO_FROM_PX) / (SHOW_FROM_PX - HALO_FROM_PX))) : 0;
      material.uniforms.uHaloK.value = hk * hk * (3 - 2 * hk);
      mesh.visible = k > 0.003 || material.uniforms.uHaloK.value * mid > 0.003;
      // a close pair: the nearer disc is drawn over the farther (their discs are opaque, so the far one is eclipsed where they overlap)
      if (pairDisc && pairDisc.mesh) {
        // an accretion disc is lit on the side facing its partner
        pairDisc.toward(mesh.position, camera);
        this.toward(pairDisc.mesh.position, camera);
        const near = mesh.position.distanceTo(camera.position) <= pairDisc.mesh.position.distanceTo(camera.position);
        mesh.renderOrder = near ? 61 : 60;
        pairDisc.mesh.renderOrder = near ? 60 : 61;
      }
    },
    /** Point an accretion disc's lit side at `pos` (its partner's place in the scene). */
    toward(pos, camera) {
      if (!accScene) return;
      material.uniforms.uAccToD.value.copy(pos).sub(mesh.position).normalize().transformDirection(camera.matrixWorldInverse);
    },
    /** The partner of a close pair as a sphere too (ui/labels.js places its name clear of it), or null. */
    partnerSphere: () => (pairDisc ? pairDisc.sphere() : null),
    /** The drawn disc as a sphere in scene units {id, x, y, z, r}, or null while it is not drawn: the labels' layer hides what lies behind it (internal #275). */
    sphere: () => (mesh.visible && radiusUnits > 0 && record ? { id: record.id, x: mesh.position.x, y: mesh.position.y, z: mesh.position.z, r: radiusUnits * (accScene ? material.uniforms.uAccR.value : 1) } : null),
    /** Radius on screen in pixels: main.js switches the catalogue's point off past HIDE_POINT_PX. */
    radiusPx: () => radiusPx,
    state: () => ({ pair: pairDisc ? pairDisc.state() : null, accretion: accScene ? { outerRadii: material.uniforms.uAccR.value, halfThickRadii: material.uniforms.uAccH.value, normal: [accScene.x, accScene.y, accScene.z] } : null, id: record ? record.id : null, flattened: material.uniforms.uRot.value > 0.5, radiusKm: physical ? physical.radiusKm : null, teffK: physical ? physical.teffK : null, how: physical ? physical.how : null, radiusPx, drawn: mesh.visible, opacity: material.uniforms.uOpacity.value, variable: varRow ? { id: varRow.id, light: material.uniforms.uVar.value } : null, look: look ? look.kind : null, cells: material.uniforms.uCells.value, pole: poleScene ? [poleScene.x, poleScene.y, poleScene.z] : null }),
    dispose() {
      if (pairDisc) pairDisc.dispose();
      if (scene) scene.remove(mesh);
      mesh.geometry.dispose();
      material.dispose();
    },
  };
}
