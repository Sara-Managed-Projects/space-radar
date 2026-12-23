// GENERATED from registry/geo-buses.yaml by scripts/gen_geo_buses_js.py. Do not edit.
//
// `python3 scripts/gen_geo_buses_js.py --check` fails CI if this file and the YAML disagree, so an edit here is an edit that will be
// reverted. A satellite is in this table only when a source names its bus (the YAML cites each one); every other geostationary satellite
// keeps the SSL-1300 stand-in in scene/realmodels.js, and its card says the shape is a stand-in.

/** Catalogue numbers by bus, one key a drawn bus and `bus:source` for a held one (registry/geo-buses.yaml). */
export const GEO_BUS_NORADS = {
"a2100": [
25924,
32767,
37207,
37776,
38332
],
"a2100ax": [
26554,
26580,
27632,
28446,
28935,
29045,
29055,
29272,
31306,
32299,
32708,
35755,
38331
],
"alphabus": [
39215
],
"amos-4000": [
39237,
64784
],
"amos:gcat": [
32794
],
"arsat-3k": [
40272,
40941
],
"boeing-601": [
26857,
27718,
27954,
34941
],
"boeing-601:gcat": [
22787,
23467,
25967,
28117
],
"boeing-702": [
27445,
28378,
32729,
36131,
38098,
38749,
39476,
40384,
40882,
41380,
42698,
42740,
42818,
42950,
43633,
44479,
44868,
65588
],
"boeing-702:gcat": [
37218,
40946
],
"boeing-702sp": [
40424,
40425,
41588,
41589,
42709,
53960,
53961
],
"dfh-3": [
41034,
41869,
42662,
49011,
55239
],
"dfh-4": [
37677,
38014,
38352,
39157,
39481,
40982,
41021,
41238,
43039,
43450,
43920,
44067,
45863,
49062,
49125,
49505,
52255,
53813,
54230,
55686,
58253,
59069,
59915,
60327,
61503,
63075,
64470
],
"dfh-4:gcat": [
41194,
41725,
46916,
47321,
53100,
63361,
63662
],
"dfh-5:gcat": [
44910
],
"ds2000": [
33274,
37606,
39522,
40984,
43271,
43700,
61733
],
"ds2000:gcat": [
47202
],
"ekspress-1000": [
37951,
38977,
38978,
39612,
39613,
39728,
40895,
45985,
45986,
50001,
50002,
54033
],
"ekspress-2000": [
39487,
39727,
40277,
40345,
41121,
42907,
43432,
43867,
44457
],
"ekspress-other:gcat": [
37749
],
"eurostar-e3000": [
28358,
28868,
29270,
30794,
31102,
32294,
33055,
33373,
33436,
33459,
35942,
36581,
36592,
36745,
37258,
37393,
37775,
37810,
37816,
38245,
38778,
39020,
39034,
39172,
39285,
39617,
39773,
40147,
40364,
40505,
40663,
41029,
41036,
41191,
41310,
41945,
42432,
42741,
42967,
43175,
43488,
44333,
44800,
45920,
47306,
50212,
52904,
57214,
62006
],
"eurostar-e3000:gcat": [
50319
],
"eurostar-neo": [
54048,
54225,
56757,
59346,
62852
],
"eurostar-neo:gcat": [
62483
],
"eurostar-other": [
26107,
27811,
29526
],
"geostar-1:gcat": [
41744,
51280,
51281,
52940
],
"geostar-2": [
29495,
32253,
32388,
32487,
33749,
35362,
35756,
36106,
36397,
36516,
37265,
37392,
37748,
37809,
37834,
38741,
38867,
38991,
39035,
39079,
39460,
39500,
39616,
40664,
41552,
44624,
46114,
54026,
54027
],
"geostar-3": [
43174,
43272,
55970,
55971,
60422,
60423
],
"geostar-3:gcat": [
44625,
46113
],
"i-1k": [
47256
],
"i-2k": [
37237,
39234,
39498,
42695,
43864,
44035
],
"i-2k:gcat": [
40880
],
"i-2k:wikipedia": [
100607
],
"i-3k": [
37605,
38779,
40332,
41028,
41793,
42747,
42815,
43698,
45026,
52903
],
"i-4k": [
62028,
66311
],
"i-6k": [
43824
],
"lm2100": [
44034,
44186,
45245
],
"navigator": [
47719,
58584
],
"smallgeo": [
41942,
44475,
57213
],
"spacebus-4000": [
28526,
28924,
29349,
36101,
37836,
38107,
38992,
39017,
39022,
39163,
40617,
40875,
42692,
42814,
44307
],
"spacebus-4000b": [
31307,
32768,
33056,
35943,
36033,
36582,
36830,
36831,
39509,
41944,
42691,
42984,
43463,
44801,
52817,
52933,
58995,
61910
],
"spacebus-neo": [
45027,
49332,
49333,
53765,
54259,
55508,
57045,
60086
],
"ssl-1300": [
26900,
27380,
27426,
27438,
27513,
27831,
28184,
28659,
28702,
28786,
28945,
29236,
29494,
32763,
32951,
33207,
33376,
34111,
35493,
35496,
35696,
35873,
36032,
36097,
36499,
36792,
37185,
37238,
37264,
37826,
37843,
37933,
38087,
38342,
38356,
38551,
38652,
38740,
39008,
39078,
39122,
39127,
39233,
39360,
39508,
40107,
40141,
40146,
40271,
40333,
40613,
40733,
40874,
40940,
41382,
41471,
41581,
41591,
41592,
41729,
41747,
41794,
41893,
41903,
41904,
42070,
42749,
42801,
42934,
42942,
42951,
43228,
43562,
43587,
43611,
43632,
44048,
44334,
44476,
46112,
47240,
48838,
49055,
54243,
54244,
54741,
54742,
56174,
57479,
57493,
62259,
64290,
68126,
69728
],
"ssl-500": [
58698
],
"star-1": [
26720
],
"turksat-6": [
60233
],
"yamal": [
28089
]
};

/** The name a card prints for each bus. */
export const GEO_BUS_LABELS = {
"ssl-1300": "SSL-1300",
"eurostar-e3000": "Airbus Eurostar E3000",
"spacebus-4000": "Thales Alenia Space Spacebus 3000/4000",
"spacebus-4000b": "Thales Alenia Space Spacebus 4000B / 3000B",
"boeing-702": "Boeing 702",
"boeing-702sp": "Boeing 702SP",
"a2100ax": "Lockheed Martin A2100AX",
"geostar-2": "Northrop Grumman GEOStar-2",
"dfh-4": "CAST DFH-4",
"a2100": "Lockheed Martin A2100",
"lm2100": "Lockheed Martin LM 2100",
"ds2000": "Mitsubishi Electric DS2000",
"i-3k": "ISRO I-3K",
"i-2k": "ISRO I-2K",
"spacebus-neo": "Thales Alenia Space Spacebus NEO",
"eurostar-neo": "Airbus Eurostar Neo",
"ekspress-1000": "ISS Reshetnev Ekspress-1000",
"ekspress-2000": "ISS Reshetnev Ekspress-2000",
"boeing-601": "Boeing 601",
"geostar-3": "Northrop Grumman GEOStar-3",
"dfh-3": "CAST DFH-3",
"smallgeo": "OHB SmallGEO (Luxor)",
"amos": "IAI AMOS",
"amos-4000": "IAI AMOS-4000",
"alphabus": "Alphabus",
"navigator": "NPO Lavochkin Navigator",
"arsat-3k": "INVAP ARSAT-3K",
"turksat-6": "TUSAS Turksat 6",
"yamal": "RKK Energia Yamal",
"ssl-500": "Maxar (SSL) 500",
"star-1": "Orbital Sciences STAR-1",
"geostar-1": "GEOStar-1",
"eurostar-other": "Airbus Eurostar 2000+",
"ekspress-other": "ISS Reshetnev (Ekspress)",
"i-1k": "ISRO I-1K",
"i-4k": "ISRO I-4K",
"i-6k": "ISRO I-6K",
"dfh-5": "CAST DFH-5"
};

/** Each drawn family's file, name and `made` (scene/realmodels.js adds the rest of the route). */
export const GEO_BUS_DRAWN = {
"eurostar-e3000": {
"file": "bus-eurostar-e3000.glb",
"name": "an Airbus Eurostar E3000 satellite",
"made": "renders"
},
"spacebus-4000": {
"file": "bus-spacebus-4000c.glb",
"name": "a Thales Alenia Space Spacebus 4000C satellite"
},
"spacebus-4000b": {
"file": "bus-spacebus-4000b.glb",
"name": "a Thales Alenia Space Spacebus 4000B satellite",
"made": "renders"
},
"boeing-702": {
"file": "bus-boeing-702.glb",
"name": "a Boeing 702HP or 702MP satellite",
"made": "renders"
},
"boeing-702sp": {
"file": "bus-boeing-702sp.glb",
"name": "a Boeing 702SP satellite",
"made": "renders"
},
"a2100ax": {
"file": "bus-a2100ax.glb",
"name": "a Lockheed Martin A2100AX satellite",
"made": "dimensions"
},
"geostar-2": {
"file": "bus-geostar-2.glb",
"name": "a GEOStar-2 satellite",
"made": "renders"
},
"dfh-4": {
"file": "bus-dfh-4.glb",
"name": "a CAST DFH-4 satellite",
"made": "renders"
},
"a2100": {
"file": "bus-a2100a.glb",
"name": "a Lockheed Martin A2100 satellite"
},
"lm2100": {
"file": "bus-lm2100.glb",
"name": "a Lockheed Martin LM 2100 satellite"
},
"ds2000": {
"file": "bus-ds2000.glb",
"name": "a Mitsubishi DS2000 satellite"
},
"i-3k": {
"file": "bus-i-3k.glb",
"name": "an ISRO I-3K satellite",
"made": "dimensions"
},
"i-2k": {
"file": "bus-i-2k.glb",
"name": "an ISRO I-2K satellite",
"made": "dimensions"
},
"spacebus-neo": {
"file": "spacebus-neo-200-ku.glb",
"name": "a Thales Alenia Space Spacebus NEO satellite",
"made": "renders"
},
"eurostar-neo": {
"file": "eurostar-neo-hotbird.glb",
"name": "an Airbus Eurostar Neo satellite",
"made": "renders"
},
"ekspress-1000": {
"file": "bus-ekspress-1000.glb",
"name": "an ISS Reshetnev Ekspress-1000 satellite"
},
"ekspress-2000": {
"file": "bus-ekspress-2000.glb",
"name": "an ISS Reshetnev Ekspress-2000 satellite"
},
"boeing-601": {
"file": "bus-boeing-601.glb",
"name": "a Boeing 601 satellite"
},
"geostar-3": {
"file": "bus-geostar-3.glb",
"name": "a GEOStar-3 satellite"
},
"dfh-3": {
"file": "bus-dfh-3.glb",
"name": "a CAST DFH-3 satellite"
},
"smallgeo": {
"file": "bus-smallgeo.glb",
"name": "an OHB SmallGEO (Luxor) satellite"
},
"amos-4000": {
"file": "bus-amos-4000.glb",
"name": "an IAI AMOS-4000 satellite"
},
"alphabus": {
"file": "bus-alphabus.glb",
"name": "a Thales Alenia Space and Airbus Alphabus satellite"
},
"navigator": {
"file": "navigator-arktika-m.glb",
"name": "an NPO Lavochkin Navigator satellite"
},
"arsat-3k": {
"file": "bus-arsat-3k.glb",
"name": "an INVAP ARSAT-3K satellite"
},
"turksat-6": {
"file": "bus-turksat-6.glb",
"name": "a Turksat 6 satellite"
},
"yamal": {
"file": "bus-yamal-200.glb",
"name": "an RKK Energia Yamal satellite"
},
"ssl-500": {
"file": "bus-ssl-500.glb",
"name": "a Maxar (SSL) 500 satellite"
},
"star-1": {
"file": "bus-star-1.glb",
"name": "an Orbital STAR-1 satellite"
},
"eurostar-other": {
"file": "bus-eurostar-2000-plus.glb",
"name": "an Airbus Eurostar 2000+ satellite"
},
"i-1k": {
"file": "bus-i-1k.glb",
"name": "an ISRO I-1K satellite"
},
"i-4k": {
"file": "bus-i-4k.glb",
"name": "an ISRO I-4K satellite"
},
"i-6k": {
"file": "bus-i-6k.glb",
"name": "an ISRO I-6K satellite"
}
};
