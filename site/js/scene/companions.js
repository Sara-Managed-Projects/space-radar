// scene/companions.js -- the white dwarfs that circle bright stars, at their measured places on their measured orbits
// (the stars-next package; registry/star-companions.yaml).
//
// Contract: companionRecords(rows, hostById, tMs) -> star records          (scene/starnames.js appends them to the named stars)
//           placeKm(row, hostPosKm, tMs) -> {x, y, z} km, sun-inertial     (the companion's place; record.meta.placeAt calls it)
// Pure, for tests/test_companions.mjs: relativeOrbit(orbit, year) -> {north, east, depth} in au, yearOf(tMs), skyBasis(u),
//   absMagOf(radiusSuns, teffK)
//
// WHAT IS MEASURED. The orbit: the paper's period, size on the sky, eccentricity, tilt, node, periastron and its date (Bond et al.
// 2017 for Sirius, Bond et al. 2015 for Procyon), solved by Kepler's equation at the clock's instant, so on any date the companion
// is where the paper's orbit puts it relative to its star. The size in au is the arcseconds over the paper's own parallax. The
// white dwarf's radius and temperature are the paper's; its brightness (the point it is drawn as from afar) follows from them through
// the same bolometric correction every catalogue star's width is worked out with (scene/stars3d.js).
// WHAT IS NOT. An orbit measured on the sky does not say on which side of the plane of the sky the companion is: two mirror images
// fit the same positions. The depth here is one of them (z = C X + H Y away from us, the convention of the Thiele-Innes constants);
// at Sirius that is at most 0.69 of the separation, and the card says the depth is not measured. The host stays where the
// catalogue puts it, which is its own place: the orbit is the companion's relative to it.

import { bolometricCorrection } from './stars3d.js';

const DEG = Math.PI / 180;
const AU_KM = 149597870.7;
const LY_KM = 9.4607304725808e12;
const SUN_RADIUS_KM = 695700;
/** The obliquity of the ecliptic at J2000 (IAU 1976): the celestial pole in the sun-inertial (ecliptic) frame. */
const OBLIQUITY = 23.4392911 * DEG;
const J2000_MS = Date.UTC(2000, 0, 1, 12, 0, 0);
const JULIAN_YEAR_MS = 365.25 * 86400000;

/** A Julian-epoch year for an instant: 2000.0 at J2000. Pure. */
export function yearOf(tMs) {
  return 2000 + (tMs - J2000_MS) / JULIAN_YEAR_MS;
}

function solveKepler(M, e) {
  let E = e < 0.8 ? M : Math.PI;
  for (let k = 0; k < 30; k += 1) {
    const d = (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
    E -= d;
    if (Math.abs(d) < 1e-12) break;
  }
  return E;
}

/**
 * Where the companion is relative to its host at a fractional year, from a relative visual orbit: the Thiele-Innes constants
 * (A, B, F, G for the sky, C, H for the depth) times the eccentric-anomaly coordinates. Returns au: north (along increasing
 * declination), east (along increasing right ascension), depth (away from us, one of the two mirror images). Pure.
 */
export function relativeOrbit(orbit, year) {
  const aAu = orbit.a_arcsec / (orbit.plx_mas / 1000);
  const w = orbit.omega_deg * DEG, W = orbit.node_deg * DEG, i = orbit.i_deg * DEG, e = orbit.e;
  const A = aAu * (Math.cos(w) * Math.cos(W) - Math.sin(w) * Math.sin(W) * Math.cos(i));
  const B = aAu * (Math.cos(w) * Math.sin(W) + Math.sin(w) * Math.cos(W) * Math.cos(i));
  const F = aAu * (-Math.sin(w) * Math.cos(W) - Math.cos(w) * Math.sin(W) * Math.cos(i));
  const G = aAu * (-Math.sin(w) * Math.sin(W) + Math.cos(w) * Math.cos(W) * Math.cos(i));
  const C = aAu * Math.sin(w) * Math.sin(i);
  const H = aAu * Math.cos(w) * Math.sin(i);
  let M = (2 * Math.PI * (year - orbit.periastron_yr)) / orbit.period_yr;
  // A period that grows (beta Lyrae, by 19 s a year): the cycle count E from T = t0 + p0 E + q E^2, the light curve's own
  // ephemeris (sky/variables.js phaseAt), so the eclipse drawn is the one the card's curve dips for. Its fraction is the phase.
  const Q = orbit.quadratic;
  if (Q && Q.q_d > 0 && Q.p0_d > 0) {
    const dt = 2451545.0 + (year - 2000) * 365.25 - Q.t0_jd;
    const E = (2 * dt) / (Q.p0_d + Math.sqrt(Q.p0_d * Q.p0_d + 4 * Q.q_d * dt));
    M = 2 * Math.PI * (E - Math.floor(E));
  }
  M = ((M % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
  const E = solveKepler(M, e);
  const X = Math.cos(E) - e;
  const Y = Math.sqrt(1 - e * e) * Math.sin(E);
  return { north: A * X + F * Y, east: B * X + G * Y, depth: C * X + H * Y };
}

/** North, east and away-from-us unit vectors at a direction `u` (sun-inertial, any length). Pure. */
export function skyBasis(u) {
  const n = Math.hypot(u.x, u.y, u.z);
  const ux = u.x / n, uy = u.y / n, uz = u.z / n;
  const cp = [0, Math.sin(OBLIQUITY), Math.cos(OBLIQUITY)]; // the celestial north pole in ecliptic axes (as scene/stardisc.js poleDirection)
  const dot = cp[0] * ux + cp[1] * uy + cp[2] * uz;
  let north = [cp[0] - dot * ux, cp[1] - dot * uy, cp[2] - dot * uz];
  const nl = Math.hypot(...north);
  north = north.map((v) => v / nl);
  // east = pole x line of sight: the direction of increasing right ascension
  let east = [cp[1] * uz - cp[2] * uy, cp[2] * ux - cp[0] * uz, cp[0] * uy - cp[1] * ux];
  const el = Math.hypot(...east);
  east = east.map((v) => v / el);
  return { north, east, away: [ux, uy, uz] };
}

/**
 * The normal of the orbit's plane as a unit vector, sun-inertial, at a host at `hostPosKm`: the cross product of the Thiele-Innes
 * directions (A, B, C) and (F, G, H) in the sky basis, so the same plane the companion is placed in. A disc in the orbit's plane
 * (beta Lyrae's) is drawn square to it; its sign does not matter to a disc. Pure.
 */
export function orbitNormal(orbit, hostPosKm) {
  const w = orbit.omega_deg * DEG, W = orbit.node_deg * DEG, i = orbit.i_deg * DEG;
  const P = [Math.cos(w) * Math.cos(W) - Math.sin(w) * Math.sin(W) * Math.cos(i), Math.cos(w) * Math.sin(W) + Math.sin(w) * Math.cos(W) * Math.cos(i), Math.sin(w) * Math.sin(i)];
  const Qv = [-Math.sin(w) * Math.cos(W) - Math.cos(w) * Math.sin(W) * Math.cos(i), -Math.sin(w) * Math.sin(W) + Math.cos(w) * Math.cos(W) * Math.cos(i), Math.cos(w) * Math.sin(i)];
  // (north, east, away) components
  const n = [P[1] * Qv[2] - P[2] * Qv[1], P[2] * Qv[0] - P[0] * Qv[2], P[0] * Qv[1] - P[1] * Qv[0]];
  const b = skyBasis(hostPosKm);
  const v = [0, 1, 2].map((k) => n[0] * b.north[k] + n[1] * b.east[k] + n[2] * b.away[k]);
  const l = Math.hypot(...v);
  return { x: v[0] / l, y: v[1] / l, z: v[2] / l };
}

/** The companion's place in km, sun-inertial, at `tMs`, from its host's place `hostPosKm`. Pure. */
export function placeKm(row, hostPosKm, tMs) {
  const b = skyBasis(hostPosKm);
  let n, e, d;
  if (row.anchor) {
    // A WIDE PAIR (40 Eridani): the white dwarf's measured offset from the host at an epoch (Gaia DR3, `anchor`), moved since then
    // by its share of its own orbit with its partner. The orbit is the partner's round the white dwarf (`orbit_of: partner`), so the
    // white dwarf moves the other way, by the partner's mass over the pair's: B(t) = B(epoch) + mC / (mB + mC) (rel(epoch) - rel(t)).
    // The pair's place relative to the host is held where Gaia measured it (no orbit of the pair round the host exists).
    const auPerArcsec = 1000 / row.orbit.plx_mas;
    const k = row.partner_mass_suns / (row.mass_suns + row.partner_mass_suns);
    const r0 = relativeOrbit(row.orbit, row.anchor.epoch_yr), rt = relativeOrbit(row.orbit, yearOf(tMs));
    n = row.anchor.north_arcsec * auPerArcsec + k * (r0.north - rt.north);
    e = row.anchor.east_arcsec * auPerArcsec + k * (r0.east - rt.east);
    d = k * (r0.depth - rt.depth);
  } else {
    const rel = relativeOrbit(row.orbit, yearOf(tMs));
    n = rel.north; e = rel.east; d = rel.depth;
  }
  const k = (i) => (n * b.north[i] + e * b.east[i] + d * b.away[i]) * AU_KM;
  return { x: hostPosKm.x + k(0), y: hostPosKm.y + k(1), z: hostPosKm.z + k(2) };
}

/** A wide pair's partner (40 Eridani C) in km, sun-inertial: the white dwarf's place plus the orbit of the partner round it. Pure. */
export function partnerKm(row, hostPosKm, tMs) {
  const p = placeKm(row, hostPosKm, tMs);
  const b = skyBasis(hostPosKm);
  const rel = relativeOrbit(row.orbit, yearOf(tMs));
  const k = (i) => (rel.north * b.north[i] + rel.east * b.east[i] + rel.depth * b.away[i]) * AU_KM;
  return { x: p.x + k(0), y: p.y + k(1), z: p.z + k(2) };
}

/**
 * CLOSE PAIRS (the stars-next package, Algol): a companion close enough to its host that both are drawn as discs together
 * (`pair_disc: true` in its row). Filled by companionRecords(): host id -> { host, companion, hostPhys, compPhys }, and the
 * companion's id -> the same. scene/stardisc.js reads it to draw the partner of the selected star, the nearer of the two over the
 * farther, so an eclipse is what it is: one star passing in front of the other, from wherever it is seen.
 */
export const CLOSE_PAIRS = new Map();

/** Absolute visual magnitude from radius and temperature: L = R^2 (T / 5 772)^4, M_bol = 4.74 - 2.5 log L, minus the BC. Pure. */
export function absMagOf(radiusSuns, teffK) {
  const L = radiusSuns * radiusSuns * Math.pow(teffK / 5772, 4);
  return 4.74 - 2.5 * Math.log10(L) - bolometricCorrection(teffK);
}

/**
 * One star record per row whose host is among `hostById` (a Map of the named stars' records by id), at its place at `tMs`.
 * `words(id)` gives the card's line for it in the page's language (copy/en.stars.js `companions`), or null. Pure.
 */
export function companionRecords(rows, hostById, tMs, words = () => null) {
  const out = [];
  for (const row of rows || []) {
    const host = hostById.get(`hip-${row.host_hip}`);
    if (!host || !host.pos || !row.orbit) continue;
    const pos = placeKm(row, host.pos, tMs);
    const distLy = Math.hypot(pos.x, pos.y, pos.z) / LY_KM;
    const absMag = absMagOf(row.radius_suns, row.teff_k);
    const w = words(row.id);
    const rec = {
      id: row.id,
      name: row.name,
      klass: 'star',
      layer: 'stars',
      propagator: 'static',
      frame: host.frame || 'sun-inertial',
      pos,
      cls: 'measured',
      meta: {
        basis: 'theory', // placed by its published orbit round its host (ui/cardfacts.js basisOf, public #1720), not a catalogue's place
        starIndex: -1,
        spect: row.spect,
        distLy: Math.round(distLy * 100) / 100,
        // a star hidden inside its own disc (beta Lyrae's gainer) has no magnitude of its own: what we see is the pair's, on the host's card
        mag: row.in_disc ? null : Math.round((absMag + 5 * Math.log10((distLy / 3.26156) / 10)) * 100) / 100,
        noPoint: !!row.in_disc,
        absMag,
        measuredRadiusSuns: row.radius_suns,
        measuredTeffK: row.teff_k,
        widthSource: row.source,
        companionOf: host.id,
        why: w || null,
        whySource: row.source,
        aliases: [],
        named: true,
        cite: row.source,
        // The place again at another instant (scene/stars3d.js rebuild, on a stage change): the orbit moves it.
        placeAt: (t) => placeKm(row, host.pos, t),
        partnerAt: row.anchor ? (t) => partnerKm(row, host.pos, t) : null,
        orbit: row.orbit,
        radiusKm: row.radius_suns * SUN_RADIUS_KM,
      },
    };
    out.push(rec);
    if (row.pair_disc && row.host_radius_suns > 0 && row.host_teff_k > 0) {
      const pair = {
        host, companion: rec,
        hostPhys: { radiusKm: row.host_radius_suns * SUN_RADIUS_KM, teffK: row.host_teff_k, how: 'measured' },
        compPhys: { radiusKm: row.radius_suns * SUN_RADIUS_KM, teffK: row.teff_k, how: 'measured' },
      };
      // beta Lyrae: the gainer inside its opaque disc, in the orbit's plane, with the host's temperature as the light's reference
      if (row.accretion_disc && row.accretion_disc.outer_radius_suns > 0) {
        pair.compPhys.accretion = { ...row.accretion_disc, normal: orbitNormal(row.orbit, host.pos), refTeffK: row.host_teff_k };
      }
      CLOSE_PAIRS.set(host.id, pair);
      CLOSE_PAIRS.set(rec.id, pair);
    }
  }
  return out;
}
