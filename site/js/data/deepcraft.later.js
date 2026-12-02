// data/deepcraft.later.js -- four craft of the deep-space layer whose rows load with the layer, not with
// the boot (2026-12-02, internal #112). They are rows of data/sample.js's PLANET_ORBITERS (construction D)
// and OSCULATING_CRAFT (construction C), written in the same shape and measured the same way (that file's
// comments say how); they live here because data/sample.js is in the light embed's graph and their words
// put its first visit over registry/budgets.yaml embed_first_visit_bytes. Importing this module adds them
// to those tables (addDeepSpaceRows); data/layers.js imports it before the deep-space layer builds its
// records, and tests/test_boot_diet.mjs holds it out of the light embed's graph.
import { addDeepSpaceRows } from './sample.js';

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
