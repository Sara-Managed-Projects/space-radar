// GENERATED from registry/systems-generated.yaml by scripts/gen_systems_more_js.py. Do not edit.
//
// `python3 scripts/gen_systems_more_js.py --check` fails CI if this file and the YAML disagree. The
// YAML is generated too (scripts/build-systems.py, from the NASA Exoplanet Archive's table): to
// change a number, pull the table again; to change which stars are here, edit
// registry/systems-list.yaml.
//
// NOT ON THE FIRST VISIT: main.js loads this with the exoplanet table.

/** Which stars have a stage of their own, and which records are their planets. */
export const SYSTEM_INDEX = [
{
"id": "proxima-cen",
"stage": "system-proxima-cen",
"host": "Proxima Cen",
"display": "Proxima Centauri",
"aliases": [],
"hostId": "star-proxima-cen",
"hostSky": {
"raDeg": 217.3934657,
"decDeg": -62.6761821,
"distPc": 1.30119,
"spect": "M5.5 V"
},
"star": {
"radiusSuns": 0.141,
"teffK": 2900.0,
"massSuns": 0.1221,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/Proxima%20Cen (read 2026-11-04)"
},
"why": "temperate",
"planets": [
{
"id": "exo-proxima-cen-d"
},
{
"id": "exo-proxima-cen-b"
}
]
},
{
"id": "lhs-1140",
"stage": "system-lhs-1140",
"host": "LHS 1140",
"display": "LHS 1140",
"aliases": [
"Gliese 3053"
],
"hostId": "star-lhs-1140",
"hostSky": {
"raDeg": 11.248632,
"decDeg": -15.2741085,
"distPc": 14.9861,
"spect": "M4.5 V"
},
"star": {
"radiusSuns": 0.2159,
"teffK": 3096.0,
"massSuns": 0.1844,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/LHS%201140 (read 2026-11-04)"
},
"why": "temperate",
"planets": [
{
"id": "exo-lhs-1140-c"
},
{
"id": "exo-lhs-1140-b"
}
]
},
{
"id": "kepler-186",
"stage": "system-kepler-186",
"host": "Kepler-186",
"display": "Kepler-186",
"aliases": [],
"hostId": "star-kepler-186",
"hostSky": {
"raDeg": 298.652736,
"decDeg": 43.9549884,
"distPc": 177.594,
"spect": "M1"
},
"star": {
"radiusSuns": 0.472,
"teffK": 3788.0,
"massSuns": 0.478,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/Kepler-186 (read 2026-11-04)"
},
"why": "temperate",
"planets": [
{
"id": "exo-kepler-186-b"
},
{
"id": "exo-kepler-186-c"
},
{
"id": "exo-kepler-186-d"
},
{
"id": "exo-kepler-186-e"
},
{
"id": "exo-kepler-186-f"
}
]
},
{
"id": "kepler-452",
"stage": "system-kepler-452",
"host": "Kepler-452",
"display": "Kepler-452",
"aliases": [
"KOI-7016"
],
"hostId": "star-kepler-452",
"hostSky": {
"raDeg": 296.003752,
"decDeg": 44.2775861,
"distPc": 551.727,
"spect": "G2"
},
"star": {
"radiusSuns": 1.11,
"teffK": 5757.0,
"massSuns": 1.037,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/Kepler-452 (read 2026-11-04)"
},
"why": "temperate",
"planets": [
{
"id": "exo-kepler-452-b"
}
]
},
{
"id": "kepler-62",
"stage": "system-kepler-62",
"host": "Kepler-62",
"display": "Kepler-62",
"aliases": [],
"hostId": "star-kepler-62",
"hostSky": {
"raDeg": 283.2125621,
"decDeg": 45.3496992,
"distPc": 300.874,
"spect": "K2 V"
},
"star": {
"radiusSuns": 0.64,
"teffK": 4925.0,
"massSuns": 0.69,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/Kepler-62 (read 2026-11-04)"
},
"why": "temperate",
"planets": [
{
"id": "exo-kepler-62-b"
},
{
"id": "exo-kepler-62-c"
},
{
"id": "exo-kepler-62-d"
},
{
"id": "exo-kepler-62-e"
},
{
"id": "exo-kepler-62-f"
}
]
},
{
"id": "kepler-442",
"stage": "system-kepler-442",
"host": "Kepler-442",
"display": "Kepler-442",
"aliases": [],
"hostId": "star-kepler-442",
"hostSky": {
"raDeg": 285.3666029,
"decDeg": 39.2800704,
"distPc": 365.965,
"spect": null
},
"star": {
"radiusSuns": 0.598,
"teffK": 4402.0,
"massSuns": 0.609,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/Kepler-442 (read 2026-11-04)"
},
"why": "temperate",
"planets": [
{
"id": "exo-kepler-442-b"
}
]
},
{
"id": "kepler-22",
"stage": "system-kepler-22",
"host": "Kepler-22",
"display": "Kepler-22",
"aliases": [],
"hostId": "star-kepler-22",
"hostSky": {
"raDeg": 289.2172051,
"decDeg": 47.8841427,
"distPc": 194.642,
"spect": "G5 V"
},
"star": {
"radiusSuns": 0.869,
"teffK": 5596.0,
"massSuns": 0.857,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/Kepler-22 (read 2026-11-04)"
},
"why": "temperate",
"planets": [
{
"id": "exo-kepler-22-b"
}
]
},
{
"id": "kepler-69",
"stage": "system-kepler-69",
"host": "Kepler-69",
"display": "Kepler-69",
"aliases": [],
"hostId": "star-kepler-69",
"hostSky": {
"raDeg": 293.2609013,
"decDeg": 44.8688656,
"distPc": 730.625,
"spect": "G4 V"
},
"star": {
"radiusSuns": 0.93,
"teffK": 5638.0,
"massSuns": 0.866,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/Kepler-69 (read 2026-11-04)"
},
"why": "temperate",
"planets": [
{
"id": "exo-kepler-69-b"
},
{
"id": "exo-kepler-69-c"
}
]
},
{
"id": "toi-700",
"stage": "system-toi-700",
"host": "TOI-700",
"display": "TOI-700",
"aliases": [],
"hostId": "star-toi-700",
"hostSky": {
"raDeg": 97.0957165,
"decDeg": -65.5786149,
"distPc": 31.1265,
"spect": "M2.5 V"
},
"star": {
"radiusSuns": 0.4104,
"teffK": 3459.0,
"massSuns": 0.417,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/TOI-700 (read 2026-11-04)"
},
"why": "temperate",
"planets": [
{
"id": "exo-toi-700-b"
},
{
"id": "exo-toi-700-c"
},
{
"id": "exo-toi-700-e"
},
{
"id": "exo-toi-700-d"
}
]
},
{
"id": "toi-715",
"stage": "system-toi-715",
"host": "TOI-715",
"display": "TOI-715",
"aliases": [
"TIC 271971130"
],
"hostId": "star-toi-715",
"hostSky": {
"raDeg": 113.8523276,
"decDeg": -73.5774089,
"distPc": 42.4048,
"spect": "M4"
},
"star": {
"radiusSuns": 0.24,
"teffK": 3075.0,
"massSuns": 0.225,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/TOI-715 (read 2026-11-04)"
},
"why": "temperate",
"planets": [
{
"id": "exo-toi-715-b"
}
]
},
{
"id": "teegardens-star",
"stage": "system-teegardens-star",
"host": "Teegarden's Star",
"display": "Teegarden's Star",
"aliases": [],
"hostId": "star-teegardens-star",
"hostSky": {
"raDeg": 43.2691449,
"decDeg": 16.8649024,
"distPc": 3.83078,
"spect": "M7.0 V"
},
"star": {
"radiusSuns": 0.12,
"teffK": 3034.0,
"massSuns": 0.097,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/Teegarden%27s%20Star (read 2026-11-04)"
},
"why": "temperate",
"planets": [
{
"id": "exo-teegarden-s-star-b"
},
{
"id": "exo-teegarden-s-star-c"
},
{
"id": "exo-teegarden-s-star-d"
}
]
},
{
"id": "gliese-12",
"stage": "system-gliese-12",
"host": "Gliese 12",
"display": "Gliese 12",
"aliases": [
"GJ 12"
],
"hostId": "star-gliese-12",
"hostSky": {
"raDeg": 3.9579137,
"decDeg": 13.5576175,
"distPc": 12.21,
"spect": "M4 V"
},
"star": {
"radiusSuns": 0.265,
"teffK": 3328.0,
"massSuns": 0.255,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/Gliese%2012 (read 2026-11-04)"
},
"why": "temperate",
"planets": [
{
"id": "exo-gliese-12-b"
}
]
},
{
"id": "k2-18",
"stage": "system-k2-18",
"host": "K2-18",
"display": "K2-18",
"aliases": [
"EPIC 201912552"
],
"hostId": "star-k2-18",
"hostSky": {
"raDeg": 172.560141,
"decDeg": 7.5878315,
"distPc": 38.0266,
"spect": "M2.5 V"
},
"star": {
"radiusSuns": 0.411,
"teffK": 3457.0,
"massSuns": 0.359,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/K2-18 (read 2026-11-04)"
},
"why": "temperate",
"planets": [
{
"id": "exo-k2-18-c"
},
{
"id": "exo-k2-18-b"
}
]
},
{
"id": "l-98-59",
"stage": "system-l-98-59",
"host": "L 98-59",
"display": "L 98-59",
"aliases": [],
"hostId": "star-l-98-59",
"hostSky": {
"raDeg": 124.5328604,
"decDeg": -68.3144658,
"distPc": 10.6194,
"spect": "M3 V"
},
"star": {
"radiusSuns": 0.3155,
"teffK": 3415.0,
"massSuns": 0.2923,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/L%2098-59 (read 2026-11-04)"
},
"why": "temperate",
"planets": [
{
"id": "exo-l-98-59-b"
},
{
"id": "exo-l-98-59-c"
},
{
"id": "exo-l-98-59-d"
},
{
"id": "exo-l-98-59-e"
},
{
"id": "exo-l-98-59-f"
}
]
},
{
"id": "gj-1132",
"stage": "system-gj-1132",
"host": "GJ 1132",
"display": "GJ 1132",
"aliases": [
"Gliese 1132"
],
"hostId": "star-gj-1132",
"hostSky": {
"raDeg": 153.7090696,
"decDeg": -47.1549358,
"distPc": 12.613,
"spect": "M4.5 V"
},
"star": {
"radiusSuns": 0.2211,
"teffK": 3090.0,
"massSuns": 0.181,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/GJ%201132 (read 2026-11-04)"
},
"why": "extreme",
"planets": [
{
"id": "exo-gj-1132-b"
},
{
"id": "exo-gj-1132-c"
}
]
},
{
"id": "gj-1214",
"stage": "system-gj-1214",
"host": "GJ 1214",
"display": "GJ 1214",
"aliases": [
"Gliese 1214"
],
"hostId": "star-gj-1214",
"hostSky": {
"raDeg": 258.8313991,
"decDeg": 4.9606795,
"distPc": 14.6427,
"spect": "M4 V"
},
"star": {
"radiusSuns": 0.2162,
"teffK": 3101.0,
"massSuns": 0.182,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/GJ%201214 (read 2026-11-04)"
},
"why": "extreme",
"planets": [
{
"id": "exo-gj-1214-b"
}
]
},
{
"id": "ross-128",
"stage": "system-ross-128",
"host": "Ross 128",
"display": "Ross 128",
"aliases": [
"FI Vir",
"Gliese 447"
],
"hostId": "star-ross-128",
"hostSky": {
"raDeg": 176.9376036,
"decDeg": 0.7992898,
"distPc": 3.37454,
"spect": "M4"
},
"star": {
"radiusSuns": 0.1967,
"teffK": 3192.0,
"massSuns": 0.168,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/Ross%20128 (read 2026-11-04)"
},
"why": "temperate",
"planets": [
{
"id": "exo-ross-128-b"
}
]
},
{
"id": "wolf-1069",
"stage": "system-wolf-1069",
"host": "Wolf 1069",
"display": "Wolf 1069",
"aliases": [
"Gliese 1253"
],
"hostId": "star-wolf-1069",
"hostSky": {
"raDeg": 306.5242477,
"decDeg": 58.5753044,
"distPc": 9.58341,
"spect": "M5.0 V"
},
"star": {
"radiusSuns": 0.1813,
"teffK": 3158.0,
"massSuns": 0.167,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/Wolf%201069 (read 2026-11-04)"
},
"why": "temperate",
"planets": [
{
"id": "exo-wolf-1069-b"
}
]
},
{
"id": "gj-667-c",
"stage": "system-gj-667-c",
"host": "GJ 667 C",
"display": "GJ 667 C",
"aliases": [
"Gliese 667 C"
],
"hostId": "star-gj-667-c",
"hostSky": {
"raDeg": 259.7510609,
"decDeg": -34.9977651,
"distPc": 7.24396,
"spect": "M1.5 V"
},
"star": {
"radiusSuns": null,
"teffK": 3350.0,
"massSuns": 0.33,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/GJ%20667%20C (read 2026-11-04)"
},
"why": "temperate",
"planets": [
{
"id": "exo-gj-667-c-b"
},
{
"id": "exo-gj-667-c-c"
},
{
"id": "exo-gj-667-c-f"
},
{
"id": "exo-gj-667-c-e"
},
{
"id": "exo-gj-667-c-g"
}
]
},
{
"id": "55-cnc",
"stage": "system-55-cnc",
"host": "55 Cnc",
"display": "55 Cancri",
"aliases": [
"Copernicus"
],
"hostId": "star-55-cnc",
"hostSky": {
"raDeg": 133.1468373,
"decDeg": 28.3298154,
"distPc": 12.5855,
"spect": "G8 V"
},
"star": {
"radiusSuns": 0.98,
"teffK": 5198.0,
"massSuns": 1.015,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/55%20Cnc (read 2026-11-04)"
},
"why": "extreme",
"planets": [
{
"id": "exo-55-cnc-e"
},
{
"id": "exo-55-cnc-b"
},
{
"id": "exo-55-cnc-c"
},
{
"id": "exo-55-cnc-f"
},
{
"id": "exo-55-cnc-d"
}
]
},
{
"id": "wasp-12",
"stage": "system-wasp-12",
"host": "WASP-12",
"display": "WASP-12",
"aliases": [],
"hostId": "star-wasp-12",
"hostSky": {
"raDeg": 97.636645,
"decDeg": 29.6722662,
"distPc": 427.246,
"spect": null
},
"star": {
"radiusSuns": 1.69,
"teffK": 6265.0,
"massSuns": 1.325,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/WASP-12 (read 2026-11-04)"
},
"why": "extreme",
"planets": [
{
"id": "exo-wasp-12-b"
}
]
},
{
"id": "wasp-121",
"stage": "system-wasp-121",
"host": "WASP-121",
"display": "WASP-121",
"aliases": [],
"hostId": "star-wasp-121",
"hostSky": {
"raDeg": 107.6002312,
"decDeg": -39.0972705,
"distPc": 269.898,
"spect": "F6 V"
},
"star": {
"radiusSuns": 1.461,
"teffK": 6628.0,
"massSuns": 1.33,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/WASP-121 (read 2026-11-04)"
},
"why": "extreme",
"planets": [
{
"id": "exo-wasp-121-b"
}
]
},
{
"id": "hd-189733",
"stage": "system-hd-189733",
"host": "HD 189733",
"display": "HD 189733",
"aliases": [],
"hostId": "star-hd-189733",
"hostSky": {
"raDeg": 300.1821223,
"decDeg": 22.7097759,
"distPc": 19.7638,
"spect": "K2 V"
},
"star": {
"radiusSuns": 0.75,
"teffK": 5052.0,
"massSuns": 0.79,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/HD%20189733 (read 2026-11-04)"
},
"why": "extreme",
"planets": [
{
"id": "exo-hd-189733-b"
}
]
},
{
"id": "hd-209458",
"stage": "system-hd-209458",
"host": "HD 209458",
"display": "HD 209458",
"aliases": [],
"hostId": "star-hd-209458",
"hostSky": {
"raDeg": 330.7950219,
"decDeg": 18.8842419,
"distPc": 48.3016,
"spect": "G0 V"
},
"star": {
"radiusSuns": 1.19,
"teffK": 6091.0,
"massSuns": 1.069175,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/HD%20209458 (read 2026-11-04)"
},
"why": "extreme",
"planets": [
{
"id": "exo-hd-209458-b"
}
]
},
{
"id": "51-peg",
"stage": "system-51-peg",
"host": "51 Peg",
"display": "51 Pegasi",
"aliases": [
"Helvetios"
],
"hostId": "star-51-peg",
"hostSky": {
"raDeg": 344.3675399,
"decDeg": 20.7690958,
"distPc": 15.4614,
"spect": "G5V"
},
"star": {
"radiusSuns": 1.19,
"teffK": 5761.0,
"massSuns": 1.07,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/51%20Peg (read 2026-11-04)"
},
"why": "extreme",
"planets": [
{
"id": "exo-51-peg-b"
}
]
},
{
"id": "kepler-16",
"stage": "system-kepler-16",
"host": "Kepler-16",
"display": "Kepler-16",
"aliases": [],
"hostId": "star-kepler-16",
"hostSky": {
"raDeg": 289.0758307,
"decDeg": 51.757229,
"distPc": 75.0852,
"spect": null
},
"star": {
"radiusSuns": 0.6489,
"teffK": 4450.0,
"massSuns": 0.6897,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/Kepler-16 (read 2026-11-04)"
},
"why": "extreme",
"planets": [
{
"id": "exo-kepler-16-b"
}
],
"binary": true
},
{
"id": "kelt-9",
"stage": "system-kelt-9",
"host": "KELT-9",
"display": "KELT-9",
"aliases": [],
"hostId": "star-kelt-9",
"hostSky": {
"raDeg": 307.8598998,
"decDeg": 39.9389161,
"distPc": 204.455,
"spect": "A"
},
"star": {
"radiusSuns": 2.418,
"teffK": 9270.0,
"massSuns": 2.32,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/KELT-9 (read 2026-11-04)"
},
"why": "extreme",
"planets": [
{
"id": "exo-kelt-9-b"
}
]
},
{
"id": "toi-849",
"stage": "system-toi-849",
"host": "TOI-849",
"display": "TOI-849",
"aliases": [],
"hostId": "star-toi-849",
"hostSky": {
"raDeg": 28.7157956,
"decDeg": -29.4217086,
"distPc": 225.734,
"spect": "G"
},
"star": {
"radiusSuns": 0.97,
"teffK": 5257.0,
"massSuns": 0.97,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/TOI-849 (read 2026-11-04)"
},
"why": "extreme",
"planets": [
{
"id": "exo-toi-849-b"
}
]
},
{
"id": "psr-b1257-12",
"stage": "system-psr-b1257-12",
"host": "PSR B1257+12",
"display": "PSR B1257+12",
"aliases": [
"Lich"
],
"hostId": "star-psr-b1257-12",
"hostSky": {
"raDeg": 195.0149029,
"decDeg": 12.6823534,
"distPc": 600.0,
"spect": null
},
"star": {
"radiusSuns": null,
"teffK": null,
"massSuns": 1.4,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/PSR%20B1257%2B12 (read 2026-11-04)"
},
"why": "extreme",
"planets": [
{
"id": "exo-psr-b1257-12-b"
},
{
"id": "exo-psr-b1257-12-c"
},
{
"id": "exo-psr-b1257-12-d"
}
]
},
{
"id": "hr-8799",
"stage": "system-hr-8799",
"host": "HR 8799",
"display": "HR 8799",
"aliases": [],
"hostId": "star-hr-8799",
"hostSky": {
"raDeg": 346.8701486,
"decDeg": 21.1340376,
"distPc": 41.2441,
"spect": "A5 V"
},
"star": {
"radiusSuns": 1.49338,
"teffK": 7204.58,
"massSuns": 1.5,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/HR%208799 (read 2026-11-04)"
},
"why": "extreme",
"planets": [
{
"id": "exo-hr-8799-e"
},
{
"id": "exo-hr-8799-d"
},
{
"id": "exo-hr-8799-c"
},
{
"id": "exo-hr-8799-b"
}
]
},
{
"id": "beta-pictoris",
"stage": "system-beta-pictoris",
"host": "bet Pic",
"display": "Beta Pictoris",
"aliases": [
"bet Pic"
],
"hostId": "star-beta-pictoris",
"hostSky": {
"raDeg": 86.8212337,
"decDeg": -51.066148,
"distPc": 19.7442,
"spect": "A6 V"
},
"star": {
"radiusSuns": 1.54416,
"teffK": 8038.68,
"massSuns": 1.75,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/bet%20Pic (read 2026-11-04)"
},
"why": "extreme",
"planets": [
{
"id": "exo-bet-pic-c"
},
{
"id": "exo-bet-pic-b"
},
{
"id": "exo-bet-pic-d"
}
]
},
{
"id": "kepler-90",
"stage": "system-kepler-90",
"host": "KOI-351",
"display": "Kepler-90",
"aliases": [
"KOI-351"
],
"hostId": "star-kepler-90",
"hostSky": {
"raDeg": 284.4334642,
"decDeg": 49.3051239,
"distPc": 848.254,
"spect": null
},
"star": {
"radiusSuns": 1.2,
"teffK": 6080.0,
"massSuns": 1.108,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/KOI-351 (read 2026-11-04)"
},
"why": "extreme",
"planets": [
{
"id": "exo-koi-351-b"
},
{
"id": "exo-koi-351-c"
},
{
"id": "exo-kepler-90-i"
},
{
"id": "exo-koi-351-d"
},
{
"id": "exo-koi-351-e"
},
{
"id": "exo-koi-351-f"
},
{
"id": "exo-koi-351-g"
},
{
"id": "exo-koi-351-h"
}
]
},
{
"id": "k2-138",
"stage": "system-k2-138",
"host": "K2-138",
"display": "K2-138",
"aliases": [],
"hostId": "star-k2-138",
"hostSky": {
"raDeg": 348.9490311,
"decDeg": -10.8497391,
"distPc": 202.585,
"spect": "G8 V"
},
"star": {
"radiusSuns": 0.863,
"teffK": 5356.3,
"massSuns": 0.935,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/K2-138 (read 2026-11-04)"
},
"why": "extreme",
"planets": [
{
"id": "exo-k2-138-b"
},
{
"id": "exo-k2-138-c"
},
{
"id": "exo-k2-138-d"
},
{
"id": "exo-k2-138-e"
},
{
"id": "exo-k2-138-f"
},
{
"id": "exo-k2-138-g"
}
]
},
{
"id": "kepler-11",
"stage": "system-kepler-11",
"host": "Kepler-11",
"display": "Kepler-11",
"aliases": [],
"hostId": "star-kepler-11",
"hostSky": {
"raDeg": 297.1150949,
"decDeg": 41.9091092,
"distPc": 646.346,
"spect": null
},
"star": {
"radiusSuns": 1.065,
"teffK": 5663.0,
"massSuns": 0.961,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/Kepler-11 (read 2026-11-04)"
},
"why": "extreme",
"planets": [
{
"id": "exo-kepler-11-b"
},
{
"id": "exo-kepler-11-c"
},
{
"id": "exo-kepler-11-d"
},
{
"id": "exo-kepler-11-e"
},
{
"id": "exo-kepler-11-f"
},
{
"id": "exo-kepler-11-g"
}
]
},
{
"id": "hd-10180",
"stage": "system-hd-10180",
"host": "HD 10180",
"display": "HD 10180",
"aliases": [],
"hostId": "star-hd-10180",
"hostSky": {
"raDeg": 24.4731133,
"decDeg": -60.5114881,
"distPc": 38.9607,
"spect": "G1 V"
},
"star": {
"radiusSuns": 1.109,
"teffK": 5911.0,
"massSuns": 1.06,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/HD%2010180 (read 2026-11-04)"
},
"why": "extreme",
"planets": [
{
"id": "exo-hd-10180-c"
},
{
"id": "exo-hd-10180-d"
},
{
"id": "exo-hd-10180-e"
},
{
"id": "exo-hd-10180-f"
},
{
"id": "exo-hd-10180-g"
},
{
"id": "exo-hd-10180-h"
}
]
},
{
"id": "kepler-1649",
"stage": "system-kepler-1649",
"host": "Kepler-1649",
"display": "Kepler-1649",
"aliases": [],
"hostId": "star-kepler-1649",
"hostSky": {
"raDeg": 292.5029676,
"decDeg": 41.8299933,
"distPc": 92.1913,
"spect": null
},
"star": {
"radiusSuns": 0.2317,
"teffK": 3240.0,
"massSuns": 0.1977,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/Kepler-1649 (read 2026-11-04)"
},
"why": "temperate",
"planets": [
{
"id": "exo-kepler-1649-b"
},
{
"id": "exo-kepler-1649-c"
}
]
},
{
"id": "kepler-1647",
"stage": "system-kepler-1647",
"host": "Kepler-1647",
"display": "Kepler-1647",
"aliases": [],
"hostId": "star-kepler-1647",
"hostSky": {
"raDeg": 298.150057,
"decDeg": 40.6561751,
"distPc": 1212.45,
"spect": null
},
"star": {
"radiusSuns": 1.7903,
"teffK": 6210.0,
"massSuns": 1.2207,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/Kepler-1647 (read 2026-11-04)"
},
"why": "extreme",
"planets": [
{
"id": "exo-kepler-1647-b"
}
],
"binary": true
},
{
"id": "wasp-17",
"stage": "system-wasp-17",
"host": "WASP-17",
"display": "WASP-17",
"aliases": [],
"hostId": "star-wasp-17",
"hostSky": {
"raDeg": 239.9622479,
"decDeg": -28.0617941,
"distPc": 405.908,
"spect": "F4"
},
"star": {
"radiusSuns": 1.49,
"teffK": 6550.0,
"massSuns": 1.306,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/WASP-17 (read 2026-11-04)"
},
"why": "extreme",
"planets": [
{
"id": "exo-wasp-17-b"
}
]
},
{
"id": "wasp-39",
"stage": "system-wasp-39",
"host": "WASP-39",
"display": "WASP-39",
"aliases": [],
"hostId": "star-wasp-39",
"hostSky": {
"raDeg": 217.3266477,
"decDeg": -3.4444994,
"distPc": 213.982,
"spect": null
},
"star": {
"radiusSuns": 0.939,
"teffK": 5485.0,
"massSuns": 0.913,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/WASP-39 (read 2026-11-04)"
},
"why": "extreme",
"planets": [
{
"id": "exo-wasp-39-b"
}
]
},
{
"id": "51-eri",
"stage": "system-51-eri",
"host": "51 Eri",
"display": "51 Eridani",
"aliases": [
"51 Eri"
],
"hostId": "star-51-eri",
"hostSky": {
"raDeg": 69.4007424,
"decDeg": -2.4738245,
"distPc": 29.7575,
"spect": "F0 IV"
},
"star": {
"radiusSuns": 1.45,
"teffK": 7422.0,
"massSuns": 1.75,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/51%20Eri (read 2026-11-04)"
},
"why": "extreme",
"planets": [
{
"id": "exo-51-eri-b"
}
]
},
{
"id": "pds-70",
"stage": "system-pds-70",
"host": "PDS 70",
"display": "PDS 70",
"aliases": [],
"hostId": "star-pds-70",
"hostSky": {
"raDeg": 212.0421402,
"decDeg": -41.3980405,
"distPc": 113.064,
"spect": "K7"
},
"star": {
"radiusSuns": 1.26,
"teffK": 4109.0,
"massSuns": 0.76,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/PDS%2070 (read 2026-11-04)"
},
"why": "extreme",
"planets": [
{
"id": "exo-pds-70-b"
},
{
"id": "exo-pds-70-c"
}
]
},
{
"id": "af-lep",
"stage": "system-af-lep",
"host": "AF Lep",
"display": "AF Leporis",
"aliases": [
"AF Lep"
],
"hostId": "star-af-lep",
"hostSky": {
"raDeg": 81.7699216,
"decDeg": -11.9011752,
"distPc": 26.8564,
"spect": "F8"
},
"star": {
"radiusSuns": 1.25,
"teffK": 6140.0,
"massSuns": 1.218,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/AF%20Lep (read 2026-11-04)"
},
"why": "extreme",
"planets": [
{
"id": "exo-af-lep-b"
}
]
},
{
"id": "barnards-star",
"stage": "system-barnards-star",
"host": "Barnard's star",
"display": "Barnard's Star",
"aliases": [],
"hostId": "star-barnards-star",
"hostSky": {
"raDeg": 269.4486144,
"decDeg": 4.7379808,
"distPc": 1.82655,
"spect": "M3.5-4 V"
},
"star": {
"radiusSuns": 0.185,
"teffK": 3195.0,
"massSuns": 0.162,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/Barnard%27s%20star (read 2026-11-04)"
},
"why": "extreme",
"planets": [
{
"id": "exo-barnard-d"
},
{
"id": "exo-barnard-b"
},
{
"id": "exo-barnard-c"
},
{
"id": "exo-barnard-e"
}
]
},
{
"id": "tau-ceti",
"stage": "system-tau-ceti",
"host": "tau Cet",
"display": "Tau Ceti",
"aliases": [
"tau Cet"
],
"hostId": "star-tau-ceti",
"hostSky": {
"raDeg": 26.0093029,
"decDeg": -15.9337987,
"distPc": 3.60304,
"spect": "G8.5V"
},
"star": {
"radiusSuns": 0.83,
"teffK": 5310.0,
"massSuns": 0.783,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/tau%20Cet (read 2026-11-04)"
},
"why": "extreme",
"planets": [
{
"id": "exo-tau-cet-g"
},
{
"id": "exo-tau-cet-h"
},
{
"id": "exo-tau-cet-f"
}
]
},
{
"id": "epsilon-eridani",
"stage": "system-epsilon-eridani",
"host": "eps Eri",
"display": "Epsilon Eridani",
"aliases": [
"eps Eri"
],
"hostId": "star-epsilon-eridani",
"hostSky": {
"raDeg": 53.2284306,
"decDeg": -9.4581715,
"distPc": 3.2026,
"spect": "K2 V"
},
"star": {
"radiusSuns": 0.759106,
"teffK": 5020.38,
"massSuns": 0.82,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/eps%20Eri (read 2026-11-04)"
},
"why": "extreme",
"planets": [
{
"id": "exo-eps-eri-b"
}
]
},
{
"id": "gj-887",
"stage": "system-gj-887",
"host": "GJ 887",
"display": "Gliese 887",
"aliases": [
"Gliese 887"
],
"hostId": "star-gj-887",
"hostSky": {
"raDeg": 346.5027573,
"decDeg": -35.8473489,
"distPc": 3.28679,
"spect": "M1 V"
},
"star": {
"radiusSuns": 0.468,
"teffK": 3688.0,
"massSuns": 0.495,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/GJ%20887 (read 2026-11-04)"
},
"why": "temperate",
"planets": [
{
"id": "exo-gj-887-e"
},
{
"id": "exo-gj-887-b"
},
{
"id": "exo-gj-887-c"
},
{
"id": "exo-gj-887-d"
}
]
},
{
"id": "gj-581",
"stage": "system-gj-581",
"host": "GJ 581",
"display": "Gliese 581",
"aliases": [
"Gliese 581"
],
"hostId": "star-gj-581",
"hostSky": {
"raDeg": 229.8564725,
"decDeg": -7.7226935,
"distPc": 6.2981,
"spect": "M3.0 V"
},
"star": {
"radiusSuns": 0.302,
"teffK": 3500.0,
"massSuns": 0.295,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/GJ%20581 (read 2026-11-04)"
},
"why": "extreme",
"planets": [
{
"id": "exo-gj-581-e"
},
{
"id": "exo-gj-581-b"
},
{
"id": "exo-gj-581-c"
}
]
},
{
"id": "gj-876",
"stage": "system-gj-876",
"host": "GJ 876",
"display": "Gliese 876",
"aliases": [
"Gliese 876"
],
"hostId": "star-gj-876",
"hostSky": {
"raDeg": 343.3239737,
"decDeg": -14.2665958,
"distPc": 4.67517,
"spect": "M2.5V"
},
"star": {
"radiusSuns": 0.3,
"teffK": 3293.74,
"massSuns": 0.32,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/GJ%20876 (read 2026-11-04)"
},
"why": "temperate",
"planets": [
{
"id": "exo-gj-876-d"
},
{
"id": "exo-gj-876-c"
},
{
"id": "exo-gj-876-b"
},
{
"id": "exo-gj-876-e"
}
]
},
{
"id": "gj-273",
"stage": "system-gj-273",
"host": "GJ 273",
"display": "Luyten's Star",
"aliases": [
"Gliese 273"
],
"hostId": "star-gj-273",
"hostSky": {
"raDeg": 111.852091,
"decDeg": 5.225807,
"distPc": 5.921535,
"spect": "M3.5"
},
"star": {
"radiusSuns": 0.293,
"teffK": 3382.0,
"massSuns": 0.29,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/GJ%20273 (read 2026-11-04)"
},
"why": "temperate",
"planets": [
{
"id": "exo-gj-273-c"
},
{
"id": "exo-gj-273-b"
}
]
},
{
"id": "gj-1061",
"stage": "system-gj-1061",
"host": "GJ 1061",
"display": "GJ 1061",
"aliases": [
"Gliese 1061"
],
"hostId": "star-gj-1061",
"hostSky": {
"raDeg": 54.0032486,
"decDeg": -44.5143104,
"distPc": 3.67278,
"spect": "M5.5 V"
},
"star": {
"radiusSuns": 0.156,
"teffK": 2953.0,
"massSuns": 0.12,
"source": "https://exoplanetarchive.ipac.caltech.edu/overview/GJ%201061 (read 2026-11-04)"
},
"why": "temperate",
"planets": [
{
"id": "exo-gj-1061-b"
},
{
"id": "exo-gj-1061-c"
},
{
"id": "exo-gj-1061-d"
}
]
}
];
