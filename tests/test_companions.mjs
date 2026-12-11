// tests/test_companions.mjs -- the white dwarfs that circle bright stars (scene/companions.js, registry/star-companions.yaml).
// Holds the orbit to the papers' elements (closure after a period, the separation's range, Sirius B in 2000 against the
// published ephemeris), the depth's sign convention, the brightness from radius and temperature against the measured absolute
// magnitudes, the records (at their host, measured width and temperature, the card's line), and the wiring.
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const C = await import(join(ROOT, 'site/js/scene/companions.js'));
const { STAR_COMPANIONS } = await import(join(ROOT, 'site/js/data/starcompanions.js'));
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };
const AU_KM = 149597870.7, LY_KM = 9.4607304725808e12;
const sep = (o, row) => Math.hypot(o.north, o.east) * row.orbit.plx_mas / 1000; // arcsec
const pa = (o) => ((Math.atan2(o.east, o.north) * 180) / Math.PI + 360) % 360;

const byId = Object.fromEntries(STAR_COMPANIONS.map((r) => [r.id, r]));
check(byId['sirius-b'] && byId['procyon-b'], 'Sirius B and Procyon B are rows');
for (const row of STAR_COMPANIONS) {
  const o = row.orbit;
  // a period that grows (beta Lyrae's quadratic ephemeris): the period at the test's epoch, p0 + 2 q E
  const Q = o.quadratic;
  const dt0 = 2451545.0 + 10.3 * 365.25 - (Q ? Q.t0_jd : 0);
  const E0 = Q ? (2 * dt0) / (Q.p0_d + Math.sqrt(Q.p0_d * Q.p0_d + 4 * Q.q_d * dt0)) : 0;
  const per = Q ? (Q.p0_d + Q.q_d * (2 * E0 + 1)) / 365.25 : o.period_yr; // T(E0 + 1) - T(E0)
  const a = C.relativeOrbit(o, 2010.3), b = C.relativeOrbit(o, 2010.3 + per);
  check(Math.hypot(a.north - b.north, a.east - b.east, a.depth - b.depth) < 1e-6, `${row.id}: back where it was after one period`);
  let lo = 1e9, hi = 0;
  for (let y = 2000; y < 2000 + o.period_yr; y += o.period_yr / 400) { const r = C.relativeOrbit(o, y); const d = Math.hypot(r.north, r.east, r.depth) * o.plx_mas / 1000; lo = Math.min(lo, d); hi = Math.max(hi, d); }
  check(Math.abs(lo - o.a_arcsec * (1 - o.e)) < 0.01 * o.a_arcsec && Math.abs(hi - o.a_arcsec * (1 + o.e)) < 0.01 * o.a_arcsec, `${row.id}: the true distance runs a(1-e) to a(1+e) (${lo.toFixed(3)} to ${hi.toFixed(3)} arcsec)`);
  const peri = C.relativeOrbit(o, o.periastron_yr);
  check(Math.abs(Math.hypot(peri.north, peri.east, peri.depth) * o.plx_mas / 1000 - o.a_arcsec * (1 - o.e)) < 1e-6, `${row.id}: at periastron on its date`);
  check(row.source && /arXiv/.test(row.source) && row.radius_suns > 0 && row.teff_k > 0, `${row.id}: a cited paper, a radius and a temperature`);
}
// Sirius B on 2000.0: 4.6 arcsec at position angle 151 (the Sixth Orbit Catalog's ephemeris of the 2017 orbit, which this is)
{ const r = byId['sirius-b']; const o = C.relativeOrbit(r.orbit, 2000.0); check(Math.abs(sep(o, r) - 4.5) < 0.2 && Math.abs(pa(o) - 151) < 2, `Sirius B in 2000: ${sep(o, r).toFixed(2)} arcsec at ${pa(o).toFixed(1)} degrees`); }
// the brightness: the measured absolute magnitudes (Sirius B M_V 11.18, Procyon B 13.0) from radius and temperature alone
check(Math.abs(C.absMagOf(0.008098, 25369) - 11.18) < 0.15, `Sirius B M_V ${C.absMagOf(0.008098, 25369).toFixed(2)} (11.18)`);
check(Math.abs(C.absMagOf(0.01232, 7740) - 13.0) < 0.15, `Procyon B M_V ${C.absMagOf(0.01232, 7740).toFixed(2)} (13.0)`);
// the sky basis: north, east and away are a right-handed set (east = north x away... as seen from inside the sphere)
{ const b = C.skyBasis({ x: 0.3, y: -0.5, z: 0.8 }); const dot = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2]; check(Math.abs(dot(b.north, b.east)) < 1e-12 && Math.abs(dot(b.north, b.away)) < 1e-12 && Math.abs(dot(b.east, b.away)) < 1e-12, 'north, east and the line of sight are square to each other'); }
// 40 Eridani B: at Gaia's offset from A on the Gaia epoch (83.3 arcsec at 102.2 degrees), then moving by C's share of the B-C orbit
{
  const r = byId['40-eri-b'];
  check(r && r.anchor && r.partner_mass_suns > 0, '40 Eri B: a wide pair, anchored on Gaia, its partner\'s mass');
  if (r) {
    const LY = 9.4607304725808e12;
    const host = { x: 16.26 * LY, y: 0, z: 0 };
    const at = (y) => C.placeKm(r, host, Date.UTC(2000, 0, 1, 12) + (y - 2000) * 365.25 * 86400000);
    const b = C.skyBasis(host);
    const off = (p) => { const d = [p.x - host.x, p.y - host.y, p.z - host.z].map((v) => v / AU_KM); return { n: d[0] * b.north[0] + d[1] * b.north[1] + d[2] * b.north[2], e: d[0] * b.east[0] + d[1] * b.east[1] + d[2] * b.east[2] }; };
    const o = off(at(r.anchor.epoch_yr));
    const sepAs = Math.hypot(o.n, o.e) * r.orbit.plx_mas / 1000, paDeg = ((Math.atan2(o.e, o.n) * 180) / Math.PI + 360) % 360;
    check(Math.abs(sepAs - 83.33) < 0.05 && Math.abs(paDeg - 102.2) < 0.1, `40 Eri B on 2016.0 at Gaia's offset from A: ${sepAs.toFixed(2)} arcsec at ${paDeg.toFixed(1)} degrees`);
    // over a quarter of the orbit it moves by C's share (0.26) of C's motion round it, the other way
    const y1 = 2016 + r.orbit.period_yr / 4;
    const d0 = C.relativeOrbit(r.orbit, 2016), d1 = C.relativeOrbit(r.orbit, y1), o1 = off(at(y1));
    const k = r.partner_mass_suns / (r.mass_suns + r.partner_mass_suns);
    check(Math.abs((o1.n - o.n) + k * (d1.north - d0.north)) < 1e-6 && Math.abs((o1.e - o.e) + k * (d1.east - d0.east)) < 1e-6, '40 Eri B moves the other way to C, by C\'s share of the pair\'s mass');
    check(Math.abs(C.absMagOf(r.radius_suns, r.teff_k) - 11.01) < 0.15, `40 Eri B M_V ${C.absMagOf(r.radius_suns, r.teff_k).toFixed(2)} (11.01)`);
  }
}
// Algol: B in front of A at a primary minimum (Kreiner 2004 via data/variables.json), so the eclipse is where the light curve has it
{
  const r = byId['algol-b'];
  check(r && r.pair_disc && r.host_radius_suns > 0 && r.host_teff_k === 12550 && r.teff_k === 4900, 'Algol B: a close pair drawn as two discs, with Kolbas et al. 2015\'s radii and temperatures');
  if (r) {
    const V = JSON.parse(readFileSync(join(ROOT, 'site/data/variables.json'), 'utf8')).rows.find((x) => x.name === 'Algol');
    const minYr = 2000 + (V.linear.epochJd - 2451545.0) / 365.25;
    check(Math.abs(minYr - r.orbit.periastron_yr) < 1e-5, 'the orbit\'s epoch is the light curve\'s primary minimum');
    const P = r.orbit.period_yr, n = Math.round((2026.95 - minYr) / P);
    const at = C.relativeOrbit(r.orbit, minYr + n * P);
    const sepRs = Math.hypot(at.north, at.east) * 215.032, depthAu = at.depth;
    check(depthAu < 0 && sepRs < 2.87 + 3.43, `at a primary minimum in 2026 B is nearer us than A (depth ${depthAu.toFixed(4)} au) and overlaps it on the sky (${sepRs.toFixed(2)} solar radii apart, the radii sum 6.30)`);
    const half = C.relativeOrbit(r.orbit, minYr + (n + 0.5) * P);
    check(half.depth > 0, 'half a period later it is behind A: the secondary eclipse');
  }
}
// beta Lyrae: the gainer and its disc in front of the donor at the light curve's primary minima (its quadratic ephemeris, the
// same numbers as data/variables.json), behind at the secondary; the period grows (a linear ephemeris would be 65 days off by now)
{
  const r = byId['bet-lyr-gainer'];
  check(r && r.pair_disc && r.in_disc && r.accretion_disc && r.accretion_disc.outer_radius_suns === 30 && r.accretion_disc.half_thickness_suns === 6.5, 'beta Lyrae: a close pair, the gainer hidden in its disc (Mourard et al. 2018: 30 Suns out, 6.5 thick)');
  if (r) {
    const V = JSON.parse(readFileSync(join(ROOT, 'site/data/variables.json'), 'utf8')).rows.find((x) => x.hip === 92420);
    const q = r.orbit.quadratic;
    check(V && V.quadratic && V.quadratic.t0 === q.t0_jd && V.quadratic.p0 === q.p0_d && V.quadratic.q === q.q_d, 'the orbit runs on the light curve\'s own quadratic ephemeris');
    const yrOfJd = (jd) => 2000 + (jd - 2451545.0) / 365.25;
    const E = 4115; // a primary minimum in 2026
    const tMin = q.t0_jd + q.p0_d * E + q.q_d * E * E;
    check(yrOfJd(tMin) > 2026 && yrOfJd(tMin) < 2027.2, `cycle ${E} falls in 2026 (${yrOfJd(tMin).toFixed(3)})`);
    const at = C.relativeOrbit(r.orbit, yrOfJd(tMin));
    const sepRs = Math.hypot(at.north, at.east) * 215.032;
    check(at.depth < 0 && sepRs < 30 + 14.1, `at a primary minimum in 2026 the gainer's disc is in front of the donor (depth ${at.depth.toFixed(4)} au, ${sepRs.toFixed(2)} Suns apart on the sky)`);
    const lin = C.relativeOrbit({ ...r.orbit, quadratic: undefined }, yrOfJd(tMin));
    check(Math.hypot(lin.north - at.north, lin.east - at.east, lin.depth - at.depth) > 0.1, 'a linear ephemeris would put it elsewhere: the quadratic term is used');
    const half = C.relativeOrbit(r.orbit, yrOfJd(q.t0_jd + q.p0_d * (E + 0.5) + q.q_d * (E + 0.5) * (E + 0.5)));
    check(half.depth > 0, 'half a cycle later it is behind the donor: the secondary minimum');
    const sepAu = Math.hypot(half.north, half.east, half.depth);
    check(Math.abs(sepAu * 215.032 - 58.31) < 0.05, `the two are 58.3 Suns apart (a sin i 58.19 at i 93.66): ${(sepAu * 215.032).toFixed(2)}`);
    // the disc's plane is the orbit's: square to the separation at every phase
    const host = { x: 0.2 * LY_KM, y: 900 * LY_KM, z: 500 * LY_KM };
    const n = C.orbitNormal(r.orbit, host);
    const b = C.skyBasis(host);
    for (const o of [at, half, C.relativeOrbit(r.orbit, 2026.3)]) {
      const v = [0, 1, 2].map((k) => o.north * b.north[k] + o.east * b.east[k] + o.depth * b.away[k]);
      check(Math.abs(v[0] * n.x + v[1] * n.y + v[2] * n.z) < 1e-9 * Math.hypot(...v) + 1e-12, 'the orbit\'s normal is square to the separation');
    }
    // seen nearly edge-on (i 93.66): the normal is 3.66 degrees from the plane of the sky
    const away = b.away;
    check(Math.abs(Math.abs(n.x * away[0] + n.y * away[1] + n.z * away[2]) - Math.cos(93.66 * Math.PI / 180) * -1) < 1e-6 || Math.abs(Math.abs(n.x * away[0] + n.y * away[1] + n.z * away[2]) - Math.abs(Math.cos(93.66 * Math.PI / 180))) < 1e-6, 'the disc is seen 3.66 degrees from edge-on');
    const recs = C.companionRecords([r], new Map([['hip-92420', { id: 'hip-92420', frame: 'sun-inertial', pos: host }]]), Date.UTC(2026, 5, 1));
    check(recs.length === 1 && recs[0].meta.mag === null && recs[0].meta.noPoint === true, 'the hidden gainer has no point and no magnitude of its own (its light is the catalogue row\'s)');
    const pair = C.CLOSE_PAIRS.get('bet-lyr-gainer');
    check(pair && pair.compPhys.accretion && pair.compPhys.accretion.refTeffK === 14334 && Math.abs(Math.hypot(pair.compPhys.accretion.normal.x, pair.compPhys.accretion.normal.y, pair.compPhys.accretion.normal.z) - 1) < 1e-9, 'the pair carries the disc, its unit normal and the donor\'s temperature as the light\'s reference');
  }
}
// records
{
  const sirius = { id: 'hip-32349', frame: 'sun-inertial', pos: { x: -1.6 * LY_KM, y: 8.1 * LY_KM, z: -2.5 * LY_KM } };
  const recs = C.companionRecords(STAR_COMPANIONS, new Map([[sirius.id, sirius]]), Date.UTC(2026, 11, 10), (id) => `line ${id}`);
  check(recs.length === 1 && recs[0].id === 'sirius-b' && recs[0].klass === 'star', 'a companion whose host is not here is skipped; Sirius B is a star record');
  const r = recs[0];
  const dAu = Math.hypot(r.pos.x - sirius.pos.x, r.pos.y - sirius.pos.y, r.pos.z - sirius.pos.z) / AU_KM;
  check(dAu > 5 && dAu < 32, `Sirius B is ${dAu.toFixed(1)} au from Sirius A (8 to 31 au on this orbit)`);
  check(r.meta.measuredRadiusSuns === 0.008098 && r.meta.measuredTeffK === 25369 && r.meta.why === 'line sirius-b' && r.meta.companionOf === 'hip-32349' && r.meta.starIndex === -1, 'the measured width and temperature, the card\'s line, its host');
  const later = r.meta.placeAt(Date.UTC(2036, 0, 1));
  check(Math.hypot(later.x - r.pos.x, later.y - r.pos.y, later.z - r.pos.z) / AU_KM > 1, 'ten years on it has moved along its orbit');
}
// wiring and words
{
  const names = readFileSync(join(ROOT, 'site/js/scene/starnames.js'), 'utf8');
  check(/import\('\.\/companions\.js'\)/.test(names) && /import\('\.\.\/data\/starcompanions\.js'\)/.test(names), 'scene/starnames.js fetches the companions with the names (never at boot)');
  const s3 = readFileSync(join(ROOT, 'site/js/scene/stars3d.js'), 'utf8');
  check(/stars3d:companions/.test(s3) && /placeCompanions\(\);\n\s+applyVisibility\(\);\n\s+if \(bad\)/.test(s3), 'scene/stars3d.js draws them as points and places them on every rebuild');
  const { COPY } = await import(join(ROOT, 'site/js/copy/en.js'));
  await import(join(ROOT, 'site/js/copy/en.stars.js'));
  for (const row of STAR_COMPANIONS) { const w = COPY.companions && COPY.companions[row.id]; check(w && w.length <= 160, `${row.id}: a card line of at most 160 characters (${w ? w.length : 'none'})`); }
}

if (problems.length) { console.error('companions FAILED:\n  - ' + problems.join('\n  - ')); process.exit(1); }
console.log(`companions ok: ${STAR_COMPANIONS.length} companions on their papers' orbits (closed after a period, a(1-e) to a(1+e), Sirius B in 2000 at the published place), M_V from radius and temperature within 0.15, records at their hosts, drawn and placed`);
