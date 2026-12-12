// data/deepcraft.later.js -- the later craft of the deep-space layer (four of 2026-12-02, and BepiColombo's two orbiters of 2026-12-12)
// whose rows load with the layer, not with the boot (2026-12-02, internal #112). They are rows of data/sample.js's PLANET_ORBITERS (construction D)
// and OSCULATING_CRAFT (construction C), written in the same shape and measured the same way (that file's
// comments say how); they live here because data/sample.js is in the light embed's graph and their words
// put its first visit over registry/budgets.yaml embed_first_visit_bytes. Importing this module adds them
// to those tables (addDeepSpaceRows); data/layers.js imports it before the deep-space layer builds its
// records, and tests/test_boot_diet.mjs holds it out of the light embed's graph.
import { addDeepSpaceRows } from './sample.js';

// Hera at the Didymos system (2026-12-12). JPL Horizons -91 relative to the Didymos system barycentre (CENTER='500@20065803',
// "Didymos (system barycenter) (20065803) {source: Hera_latest}"), ecliptic J2000, km and km/s, read 2026-12-12 through the API
// (EPHEM_TYPE=VECTORS, VEC_TABLE=2, TIME_TYPE=TDB): seventeen states six-hourly from 2026-12-12 00:00 TDB (2461386.5) to 2026-12-16
// 00:00 TDB; the first column is hours after the first. Header (read 2026-12-12): revised 2026-11-03, "Post-launch tracking-data
// based trajectory through 2026-Nov-01. Prediction thereafter", file hera_fsp_000106_241007_270113_v01, to 2027-Jan-13. So every
// state here is a PREDICTION made before Hera reached the pair on 11 November: JPL has no solution fitted to Hera's tracking at
// the asteroids. Over these four days the range is 28 to 33 km and the speed 12.5 to 13.8 cm/s.
// GM of Didymos 3.51278E-08 km^3/s^2: the "GM_Didy" line of Horizons' header for 920065803 (the primary alone, from the DART
// post-impact reconstruction; Dimorphos adds about one per cent and changes nothing below).
// ESA (11 November 2026, https://www.esa.int/articles/about-us/directorates/operations/space-safety/hera/hera-spacecraft-in-rectangular-orbit-around-target-asteroids,
// read 2026-12-12): Hera flies "rectangular orbits", nearly straight legs of three and four days 25 to 30 km from the pair, turned
// through 90 degrees by its thrusters at each corner, at about 12 cm/s round the common centre; it was to move closer in December
// for the detailed characterisation phase (hyperbolic arcs from about 20 km), later with two CubeSats.
// MEASURED 2026-12-12 against 33 three-hourly states of -91 over the same four days (propagate/orbiter.js twoBody): carrying the
// 00:00 state on by Didymos's pull alone is 1.8 km out at +3 h, 4.4 at +6 h, 7.1 at +9 h, 9.8 at +12 h, 21 at +1 day, 42 at +2 days
// and 84 at +4 days (a manoeuvre falls in the first three hours: the speed hardly changes, the heading turns); carried from the 03:00
// state, after it, 0.01 km at +3 h, 0.02 at +6 h, 0.03 at +9 h, 0.09 at +12 h, 0.5 at +1 day, 2.6 at +2 days and 12 at +4 days
// (+93 h). The same from any state: Didymos's pull is a few 1e-11 km/s^2 at 30 km, and what the point mass leaves out (sunlight
// on the craft is the likely largest: NOT checked) bends the legs by more than that over days.
// `arc`: from the six-hourly states, the arcs reach the three-hourly ones within 0.9 km at the manoeuvre and 0.02 km elsewhere
// (12 to 16 December only, 16 midpoints).
// The map's Didymos is on its own orbit (propagate/frames.js DIDYMOS_ELEMENTS): 7 990 km from Horizons' system barycentre on
// 12 December 2026 (measured), and Hera is placed relative to it, so they never part on the map. The heliocentric stand-in this
// replaces (osculating elements of 22 September, JPL's file ended 4 November) was 1.27 million km from JPL's Hera that day (measured).
const HERA_STATES_H = [
  [0, -20.378, -17.212, 17.767, 1.9909e-5, -1.3623e-4, 6.0731e-6],
  [6, -21.363, -16.240, 16.371, -5.8264e-5, 8.1662e-5, -7.9488e-5],
  [12, -22.608, -14.445, 14.636, -5.5756e-5, 8.4976e-5, -8.1121e-5],
  [18, -23.762, -12.610, 12.871, -5.2330e-5, 8.5063e-5, -8.2488e-5],
  [24, -24.863, -10.732, 11.065, -4.8298e-5, 8.8910e-5, -8.4559e-5],
  [30, -25.850, -8.807, 9.220, -4.4137e-5, 8.9624e-5, -8.6486e-5],
  [36, -26.747, -6.820, 7.325, -3.7553e-5, 9.3798e-5, -8.8777e-5],
  [42, -27.484, -4.788, 5.389, -3.1461e-5, 9.4881e-5, -9.0601e-5],
  [48, -28.071, -2.695, 3.416, -2.1838e-5, 9.7882e-5, -9.1763e-5],
  [54, -28.457, -0.594, 1.433, -1.4620e-5, 9.7474e-5, -9.1830e-5],
  [60, -28.671, 1.528, -0.543, -4.9120e-6, 9.7718e-5, -9.0808e-5],
  [66, -28.717, 3.610, -2.488, 1.9739e-7, 9.6181e-5, -8.9443e-5],
  [72, -28.631, 5.687, -4.403, 7.6344e-6, 9.4941e-5, -8.7659e-5],
  [78, -28.435, 7.713, -6.280, 1.0497e-5, 9.3929e-5, -8.6357e-5],
  [84, -28.142, 9.736, -8.130, 1.6212e-5, 9.2304e-5, -8.4808e-5],
  [90, -27.776, 11.715, -9.951, 1.8114e-5, 9.2147e-5, -8.3971e-5],
  [96, -27.326, 13.697, -11.752, 2.2744e-5, 9.0432e-5, -8.2772e-5],
];
const HERA_T0 = Date.UTC(2026, 11, 12) - 69184; // 00:00 TDB on the UTC clock, as the BepiColombo rows

export const PLANET_ORBITERS_LATER = [
  // Three added 2026-12-02 (internal #112). Same queries as data/sample.js PLANET_ORBITERS, fetched 2026-12-02; each
  // header was read that day (harvest/lists/horizons-ids.yaml has what each said).
  {
    id: 'deep-tgo',
    name: 'ExoMars Trace Gas Orbiter',
    launched: '2016-03-14',
    klass: 'probe',
    horizonsId: -143,
    world: 'mars',
    aliases: ['TGO', 'ExoMars'],
    // Horizons -143 header (revised 2026-01-13): launched 2016-03-14 09:31 UTC from Baikonur, Mars
    // arrival 2016-10-19; the mission's aim is "to search for evidence of methane and other trace
    // atmospheric gases"; it carries NASA's Electra UHF relay radios.
    note: 'ESA’s orbiter sniffs the air of Mars for methane and other trace gases, and relays ' +
      'what NASA’s rovers send home.',
    rKm: [1021.062, -3337.372, -1456.642],
    vKmS: [-0.959045, 1.066009, -3.048918],
    periodMin: 118.1,
    // 3 756..3 813 km from Mars's centre; 99.5 degrees to the ecliptic (the header: a 74 degree
    // orbit to Mars's equator, so not over the poles).
    orbit: 'circles Mars every 118 minutes, about 365 to 425 km up',
    // 484 km at a day, 966 at two, 3 284 at a week, 5 883 at two weeks; the ring is 7 600 km across,
    // so from about twelve days on the error is more than a quarter-lap.
    drift: 'Checked against JPL’s own forecast, the dot is about 500 km from it after a day, and ' +
      'after two weeks where it is on that ring is not known.',
    // 68 km (2026-09-30 07:30 TDB).
    arc: 'within about 70 km of JPL’s own track',
    // The header: "data-fit through 2025-Jun-21, short-term predicts, then reference trajectory
    // after 2025-Oct-21", and a long-term predict from ESA from 2025-06-21 to 2039. So even JPL's
    // place for it is a forecast, and the card says so.
    forecast: 'JPL’s positions for it are ESA’s long-term forecast from tracking that ends in June ' +
      '2025, so where it is on that ring is itself a forecast.',
  },
  {
    id: 'deep-chandrayaan-2',
    name: 'Chandrayaan-2 orbiter',
    launched: '2019-07-22',
    klass: 'probe',
    horizonsId: -152,
    world: 'moon',
    aliases: ['Chandrayaan-2'],
    // Horizons -152 header (revised 2026-11-20): ISRO's, launched 2019-07-22 09:13 UTC on a GSLV-MK3,
    // "a 100-km circular polar orbit"; the lander Vikram separated on 2019-09-02 and "landing failed,
    // lander & rover were lost". Its trajectory is fit to tracking through 2026-11-18.
    note: 'India’s orbiter has mapped the Moon from a polar orbit since 2019, though the Vikram ' +
      'lander it carried there was lost on landing.',
    rKm: [290.759, -926.647, -1544.302],
    vKmS: [0.366184, -1.340682, 0.880864],
    periodMin: 117.8,
    // 1 812..1 865 km from the Moon's centre; 91 degrees to the ecliptic.
    orbit: 'circles the Moon over the poles every 118 minutes, about 75 to 130 km up',
    // 66 km at a day, 672 at a week, 1 254 at two weeks, 3 560 at three (the ring is 3 700 km across).
    drift: 'Checked against JPL’s own forecast, the dot stays within 100 km of it for a day, and ' +
      'is about 1 300 km off after two weeks.',
    // 26 km (2026-10-08 02:20 TDB).
    arc: 'within about 30 km of JPL’s own track',
  },
  {
    id: 'deep-danuri',
    name: 'Danuri (KPLO)',
    launched: '2022-08-04',
    klass: 'probe',
    horizonsId: -155,
    world: 'moon',
    aliases: ['KPLO', 'Korea Pathfinder Lunar Orbiter'],
    // Horizons -155 header (revised 2026-11-20): "South Korea's first lunar mission", KARI's,
    // launched 2022-08-04 23:08 UTC on a Falcon 9, at the Moon since 2022-12-16; NASA's ShadowCam
    // "will study permanently shadowed regions". Tracking data through 2026-11-19.
    note: 'South Korea’s first Moon mission, it carries NASA’s ShadowCam to look into the ' +
      'craters near the poles where the Sun never shines.',
    rKm: [38.04, -92.658, -1788.641],
    vKmS: [1.047186, -1.320356, 0.091061],
    periodMin: 120.7,
    // 1 784..1 953 km from the Moon's centre; 89 degrees to the ecliptic.
    orbit: 'circles the Moon over the poles every 121 minutes, about 45 to 215 km up',
    // 96 km at a day, 660 at a week, 1 321 at two weeks, 2 636 at 30 days.
    drift: 'Checked against JPL’s own forecast, the dot stays within 100 km of it for a day, and ' +
      'is about 1 300 km off after two weeks.',
    // 6 km (2026-10-05 13:30 TDB).
    arc: 'within about 7 km of JPL’s own track',
  },
  // BepiColombo's two orbiters, 2026-12-12: they replace the one cruise-era row of OSCULATING_CRAFT (a heliocentric ellipse from
  // 22 September elements) that data/sample.js held until then. State of JPL Horizons -121 relative to Mercury (COMMAND='-121',
  // CENTER='500@199', ecliptic J2000, km and km/s, 2461386.5 JDTDB = 2026-12-12 00:00 TDB), read 2026-12-12 through the API
  // (EPHEM_TYPE=VECTORS, VEC_TABLE=2, TLIST for the checks below). Header: "MPO-BepiColombo", revised 2026-12-08, "Trajectory for
  // MPO from ESA. Data fit through 2026-Dec-07, prediction thereafter", file bc_mpo_fcp_00250_20181020_20270411_v01. -122 to -124 do
  // not exist and Mio has no record. Elements of that state with GM 22 031.868551 (data/sample.js WORLD_GM): a 8 553.4 km, e 0.6458,
  // i 96.19 degrees to the ecliptic, period 558.1 minutes (9.30 hours), 590 km up at the lowest and 11 637 at the highest over
  // Mercury's 2 439.4 km (2 439.7 in propagate/frames.js: 0.3 km less up, no change to the words).
  // ESA (10 December 2026, read 2026-12-12): insertion 21 Nov 18:24 UTC ended early at about 77 % of the planned delta-v, into a
  // 75-hour orbit (not the planned 58); trim burns, the last on 7 December; separation 9 Dec 23:47 CET at 8 847 km from Mercury's
  // surface; MPO goes to its 480 x 1 500 km science orbit over three months (expected March 2027), science from April 2027.
  // The 75-hour orbit is the one of 21 November, NOT this one; ESA does not print the period of the separation orbit.
  // CHECKED 2026-12-12 against seven more Horizons states of -121 (three-hourly through 12 December, then 14, 16 and 20 December):
  // the two-body arc from the 12 Dec state is 0 km out at +3 h, 2 at +6 h, 12 at +9 h, 2 at +12 h, 5 at +1 day, 4 077 at +2 days,
  // 10 070 at +4 days (a quarter of the orbit round: the place is lost) and 1 014 at +8 days (by chance, the orbit comes round again).
  // `arc`: from the 00:00, 06:00 and 12:00 states, the arcs reach the 03:00 and 09:00 states within 0.8 km (12 December only;
  // NOT measured at ten-minute steps, nor over a month).
  {
    id: 'deep-bepicolombo',
    name: 'BepiColombo MPO',
    launched: '2018-10-20',
    klass: 'probe',
    horizonsId: -121,
    world: 'mercury',
    aliases: ['BepiColombo', 'MPO', 'Mercury Planetary Orbiter'],
    note: 'ESA’s orbiter entered Mercury orbit on 21 November 2026, trimmed its orbit by 7 December, ' +
      'and separated from JAXA’s Mio on 9 December.',
    rKm: [487.028, -309.716, 4990.075],
    vKmS: [-0.314115, -2.1204, 1.265392],
    periodMin: 558.1,
    epochMs: Date.UTC(2026, 11, 12) - 69184,
    epochWords: '12 December 2026',
    orbit: 'swings round Mercury every 558 minutes (9.3 hours), from about 590 km up out to 11 640 km',
    drift: 'Checked against JPL’s copy of that trajectory, the dot stays within about 15 km of it for a day, is ' +
      'about 4 000 km off after two days, and after four days where it is on that orbit is not known.',
    arc: 'within about 2 km of JPL’s own track',
    forecast: 'JPL’s positions for it are ESA’s trajectory, fitted to tracking through 7 December 2026 and a ' +
      'prediction after; MPO moves to its 480 x 1 500 km science orbit over three months, expected by about ' +
      'March 2027, and the orbit drawn will then be wrong.',
  },
  {
    id: 'deep-mio',
    name: 'Mio (BepiColombo)',
    launched: '2018-10-20',
    klass: 'probe',
    horizonsId: null,
    world: 'mercury',
    aliases: ['MMO', 'Mercury Magnetospheric Orbiter', 'BepiColombo Mio'],
    note: 'JAXA’s orbiter, built to study Mercury’s magnetic field and the solar wind round it, ' +
      'separated from MPO on 9 December 2026.',
    rKm: [487.028, -309.716, 4990.075],
    vKmS: [-0.314115, -2.1204, 1.265392],
    periodMin: 558.1,
    epochMs: Date.UTC(2026, 11, 12) - 69184,
    epochWords: '12 December 2026',
    orbit: 'swings round Mercury every 558 minutes (9.3 hours), from about 590 km up out to 11 640 km',
    // No Horizons record, so no `arc`, `drift` measured against one, or snapshot: `why` is written whole.
    drift: '',
    why: 'No separate JPL record exists for Mio; it separated from MPO on 9 December 2026 into the same orbit ' +
      '(about 590 x 11 640 km, 9.3 h) and the map draws it on MPO’s state until JAXA/ESA publish its own. ' +
      'That state is JPL Horizons’ place for MPO relative to Mercury on 12 December 2026, carried round ' +
      'Mercury by its pull alone. Mio is only near MPO for a short while after the separation, so its place ' +
      'along the orbit is a stand-in too. MPO is due to leave this orbit by about March 2027, and JAXA has not ' +
      'published Mio’s own.',
  },
  // Hera (2026-12-12): see HERA_STATES_H above. A row with `samples` is drawn from them, not from one state, and held for
  // `extrapolateMs` after the last (data/sample.js sampleDeepSpace): a craft that turns a corner every three or four days has
  // no orbit for two-body motion to repeat.
  {
    id: 'deep-hera',
    name: 'Hera',
    launched: '2024-10-07',
    klass: 'probe',
    horizonsId: -91,
    world: 'didymos',
    note: 'ESA’s follow-up to NASA’s DART impact, it reached the asteroid pair Didymos and ' +
      'Dimorphos on 11 November 2026 to measure the crater DART left.',
    samples: HERA_STATES_H.map(([h, x, y, z, vx, vy, vz]) => ({ tMs: HERA_T0 + h * 3600e3, rKm: [x, y, z], vKmS: [vx, vy, vz] })),
    // Held where the last state puts it for SEVEN days after 16 December 2026 (to 23 December), then not drawn: the harvester
    // (horizons-deep-space, daily, this row's 500@20065803 window of 45 days either side) replaces these states with JPL's own, so
    // a stand-in that outlives its data is a harvest that has stalled, and shows nothing rather than a stale dot.
    holdAfter: true,
    extrapolateMs: 7 * 24 * 3600 * 1000,
    epochMs: HERA_T0,
    epochWords: '12 December 2026',
    orbit: 'flies straight legs 25 to 30 km from the pair',
    drift: 'Checked against JPL’s own trajectory, a dot carried on from one of its states is within 1 km of it for a day and 3 km for two when no ' +
      'turn falls between, but a turn puts it 20 km out within a day.',
    arc: 'within about 1 km of JPL’s own track (measured over 12 to 16 December 2026 only)',
    forecast: 'JPL’s positions for it are a prediction made before it arrived, so its real turns and ESA’s closer orbit are not in them.',
    // The card's honesty line: short, for a phone. The method is in `sourceNote`, under "Sources for this record" (ui/cards.js).
    why: 'Hera reached the asteroid pair Didymos and Dimorphos on 11 November 2026 and flies straight legs 25 to 30 km from them (ESA). ' +
      'This dot is JPL’s prediction, not tracking, so it can be off by tens of km once Hera turns or changes orbit. ' +
      'If our data goes stale, it is hidden after 7 days.',
    sourceNote: 'Position: JPL Horizons -91 relative to the Didymos system barycentre (centre 500@20065803), six-hourly states for 12 to 16 December ' +
      '2026, read 12 December 2026. JPL’s file was revised 3 November 2026 and fitted to tracking through 1 November; what comes after is the ' +
      'project’s prediction, not tracking at the asteroids. Between states the dot is carried by Didymos’s pull alone (GM 3.51278e-8 km³/s², ' +
      'from the GM_Didy line of Horizons’ header for Didymos, the primary alone), which stays within about 1 km of JPL’s own track (measured ' +
      'over 12 to 16 December only). Carried on from one state instead, a two-body dot is within 1 km of JPL for a day and 3 km for two when ' +
      'no turn falls between, 20 km out within a day of a turn and 84 km at four days; so after 16 December the dot is held where the last state ' +
      'puts it, for seven days, then not drawn, and held it is up to about 65 km from Hera if Hera is still on this orbit (28 to 33 km out, ' +
      'on either side of the pair). ESA, 11 November 2026: straight legs of three and four days, turned through 90 degrees at each corner, ' +
      'about 12 cm/s; it planned to move closer in December. The map’s Didymos is on JPL’s orbit 240 elements, about 8 000 km (7 990 measured) ' +
      'from Horizons’ barycentre on 12 December 2026, and Hera moves with it.',
    snapshotSourceNote: 'Position: JPL Horizons -91 relative to the Didymos system barycentre (centre 500@20065803), six-hourly, fetched daily by our ' +
      'scheduled job. JPL’s file was revised 3 November 2026 and fitted to tracking through 1 November; what comes after is the project’s ' +
      'prediction, not tracking at the asteroids. Between states the dot is carried by Didymos’s pull alone (GM 3.51278e-8 km³/s², from the ' +
      'GM_Didy line of Horizons’ header for Didymos, the primary alone), which stays within about 1 km of JPL’s own track (measured over ' +
      '12 to 16 December 2026 only). ESA, 11 November 2026: straight legs of three and four days, turned through 90 degrees at each corner, ' +
      'about 12 cm/s; it planned to move closer in December. The map’s Didymos is on JPL’s orbit 240 elements, about 8 000 km (7 990 measured) ' +
      'from Horizons’ barycentre on 12 December 2026, and Hera moves with it.',
  },
];

export const OSCULATING_CRAFT_LATER = [
  // Added 2026-12-02 (internal #112). Horizons -239 header (revised 2026-11-10): JAXA's Martian Moons
  // eXploration, launched 2026-10-19 19:41:03 UTC on an H3 from Tanegashima; Mars arrival August 2027,
  // a quasi-satellite orbit round Phobos, "collecting and returning at least 10 grams of surface
  // material from Phobos to Earth", home in 2031. Tracking through 2026-11-09, JAXA's prediction after,
  // and the file ends 2026-12-21. It is cruising round the Sun now, so it is on its own path like the OSCULATING_CRAFT
  // rows of data/sample.js, not round Mars; the elements are for 1 DECEMBER (before 19 October there was no MMX).
  {
    id: 'deep-mmx',
    name: 'MMX (Martian Moons eXploration)',
    launched: '2026-10-19',
    klass: 'probe',
    horizonsId: -239,
    aliases: ['MMX', 'Martian Moons eXploration'],
    note: 'JAXA’s craft left Earth in October 2026 for Mars, where it will land on the moon Phobos ' +
      'and bring at least 10 grams of it home in 2031.',
    destination: 'Mars’s moon Phobos',
    epochMs: Date.UTC(2026, 11, 1),
    epochWords: '1 December 2026',
    aAu: 1.269759, e: 0.22032, iDeg: 0.5477, nodeDeg: 25.6145, argpDeg: 15.0764, maDeg: 19.9444,
    // Coasting: 304 km at 5 days, 1 146 at 10, 4 136 at 20 (2026-12-21, where JPL's file ends).
    // Backwards it is Earth's pull that the two-body orbit lacks: 21 818 km on 2026-11-01.
    drift: 'Checked against JPL’s own forecast, it stays within 5 000 km to 21 December 2026, ' +
      'where that forecast ends.',
  },
];

addDeepSpaceRows({ orbiters: PLANET_ORBITERS_LATER, osculating: OSCULATING_CRAFT_LATER });
