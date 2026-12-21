// data/familyroutes.js -- satellite families routed BY CATALOGUE NUMBER, fetched when first wanted (models/cn-gov, 21 Dec 2026).
//
// WHY A TABLE OF ITS OWN, AND WHY IT COMES SO LATE. Hundreds of numbers (the Chinese government, science and experimental families:
// Yaogan, Shiyan, Shijian, TJS, Fengyun, Haiyang, Tianlian...) as rows of scene/realmodels.js would be in every first visit, and both the
// first visit and its first minute have a byte budget (registry/budgets.yaml) with almost no room. So this table is fetched by
// scene/realmodels.js wantFamilyRoutes() when the first hero without a file of its own is drawn close up or the first card opens, and
// never at boot or in the idle warm-up. Until then such a number keeps the shape it had; then its file swaps in as any file does.
//
// THE FORM. One row a family: [id, the card's name, made, generic, numbers]. The file is `${id}.glb` and the route is a satellite in the
// app's axes; `made` picks the card's sentence (COPY.drawing.objectMade); generic 1 makes the card say "drawn as <name>, the kind of thing,
// not this exact one" (the name then starts with "a" or "an"). The numbers are the catalogue numbers in ascending order, each written as
// its step from the one before in base 36, space-separated (scene/realmodels.js unpackNorads): about three characters a satellite. A
// number that realmodels.js routes itself keeps its own route.
//
// HONEST ROUTING. A family's file goes only to the numbers listed under it, each checked against its name in the catalogue copy of
// 2026-12-21 and, for the split of a name that covers several kinds of craft (Yaogan), against the bus or maker that J. McDowell's GCAT
// (satcat.tsv of 2026-12-20, CC BY 4.0) and the pages cited in each family's registry row give. The comment above each row says why.
// tests/test_family_routes.mjs holds all of this.
export const FAMILIES = [
  // GCAT bus FY-4 (maker SISE/SAST) for all three; Gunter fy-4.htm: SAST-5000 bus. The TJS craft GCAT marks 'FY-4?' are not here: McDowell's own doubt
  ['fengyun-4', 'Fengyun-4', 'dimensions', 0, 'wbe 5ce e86'],
  // GCAT S49008 FY-3 bus by SISE/SAST; NSMC and CMA show FY-3E with WindRAD's gabled radar and no MWRI reflector, so it looks different from 3F/3H and from 3A-3D
  ['fengyun-3e', 'Fengyun-3E', 'renders', 0, '11tc'],
  // GCAT S57490, S65815 FY-3 bus by SISE/SAST; NSMC's FY-3F photograph and renders of FY-3F and FY-3H show the same gold layout with the MWRI-2 reflector above the top end
  ['fengyun-3fh', 'Fengyun-3F / 3H', 'renders', 0, '18cy 6f9'],
  // GCAT S56232 SAST-3000 bus, 3850 kg, 5.2 m; Gunter 'Feng Yun 3G, 3I' a different craft from the FY-3 series (two arrays, rain radar)
  ['fengyun-3g', 'Fengyun-3G', 'renders', 0, '17e0'],
  // GCAT S31113 CAST-968; Gunter 'HY 1A, 1B' (CAST968 box with twin wings); HY-1C/1D are a different bus (CAST2000) and look different
  ['haiyang-1b', 'Haiyang-1B', 'renders', 0, 'o09'],
  // Gunter 'HY 1C, 1D' one design on the CAST-2000 bus (GCAT says CAST-968 for both); one render for both
  ['haiyang-1c', 'Haiyang-1C / 1D', 'renders', 0, 'xnd 1mo'],
  // Gunter 'HY 2A, 2B' one design with the microwave radiometer and ONE array; eoPortal CAST968 platform; GCAT CAST-968? for both
  ['haiyang-2a', 'Haiyang-2A / 2B', 'dimensions', 0, 't5h 4j6'],
  // Gunter 'HY 2C, ..., 2G' lists HY-2C, 2D and 2E (launched 2026-07-01) as one modified design without the radiometer and with two arrays; HY-2E's 99.3 deg orbit matches eoPortal's plan for 2E-2H
  ['haiyang-2c', 'Haiyang-2C / 2D / 2E', 'renders', 0, 'zut 1ns gak'],
  // Gunter 'HY 3A, 3B' (CAST2000 bus, W-SAR) with CAST's render; GCAT CAST-968?; only one object
  ['haiyang-3a', 'Haiyang-3A', 'renders', 0, '190t'],
  // Gunter 'HY 4A' with its render; GCAT CAST-968?; only one object
  ['haiyang-4', 'Haiyang-4', 'renders', 0, '1bsg'],
  // Gunter tl-1 lists Tianlian-1 01 to 05 as one DFH-3 series (2016-072A, 2021-063A); GCAT S41869, S49011 CAST DFH-3, 'Box + 2 Pan + Dish'
  ['tianlian-1', 'Tianlian 1', 'renders', 0, 'wb1 5ie'],
  // Gunter tl-2 lists Tianlian-2 01 to 06 as one DFH-4 series (2019-017A, 2021-124A, 2022-078A, 2025-062A, 2025-084A, 2026-169A); GCAT CAST DFH-4 for 01-05 (06 not yet in GCAT)
  ['tianlian-2', 'Tianlian 2', 'renders', 0, 'y0c 4kp 2dz 7x1 8d s5a'],
  // Gunter sj-20 'Configuration: DFH-5 Bus'; GCAT S44910 CAST DFH-5
  ['shijian-20', 'Shijian-20 (DFH-5)', 'renders', 0, 'yni'],
  // its own render (Gunter sj-17, DFH-4S bus); GCAT S41838 CAST
  ['shijian-17', 'Shijian-17', 'renders', 0, 'wa6'],
  // Gunter tjs-1 lists TJS 1, 4, 9 as one CAST series; GCAT S40892, S44637, S50574 CAST 'DFH-4?' 4,000 kg 'Box+ 2 panels +dish'
  ['tjs-qianshao-3', 'TJS-1, 4 and 9', 'renders', 0, 'vjw 2w1 4kx'],
  // Gunter tjs-2 lists TJS 2, 5, 6, 13 as one SAST series ('SAST-5000 ?'); GCAT SISE for all (bus FY-4? for 2/5/6, TJS13 for 13)
  ['tjs-sast-5000', 'TJS-2, 5, 6 and 13', 'renders', 0, 'wc7 2d7 217 b8v'],
  // its own Gunter page (sj-25, SAST, docking and refuelling), illustrated by SAST's exhibition model of the refuelling vehicle; GCAT S62485
  ['shijian-25', 'Shijian-25', 'renders', 0, '1c7p'],
  // its own photograph in orbit (Gunter sj-26); GCAT S64199 HARB/DFH
  ['shijian-26', 'Shijian-26', 'dimensions', 0, '1djb'],
  // its own render on Gunter zx-9 (Spacebus-4000C2); GCAT S33051 THALES Spacebus 4000C1
  ['zhongxing-9', 'Zhongxing-9 (ChinaSat 9)', 'renders', 0, 'pi3'],
  // GCAT maker SAST or SISE (TJS-3 CAST, but Gunter tjs-3 'Configuration: SAST-5000'), 3,000-6,000 kg, 5.0 x 2.5 m (4.0 m for TJS-22, SJ-31), 20-30 m span; no picture of any
  ['sast-geo-form', 'a SAST geostationary satellite (SAST-5000 class)', 'form', 1, 'xuq 41l 5z 6ui 3js 9t 6o 3j b4 2d6 8o 1hp 9b 2w'],
  // GCAT S55131 'CAST?' 'DFH-4E?' 5,000 kg; S66549 CAST 'SJ28' 4,000 kg; both 5.0 x 2.5 m, span 30 m; no picture
  ['cast-geo-form', 'a CAST geostationary satellite (DFH-4 size class)', 'form', 1, '16jf 8t6'],
  // GCAT CAST, 10,000-12,000 kg, 7.0 x 4.0 m (TJS-11/20/23/25 bus 'TJS11'; Yaogan-41 'YG41'); Gunter tjs-11 one series; no picture
  ['cast-heavy-form', 'a CAST geostationary satellite of 10-12 t', 'form', 1, '197a c6 5hu u4 1qg'],
  // GCAT S67403 SECM 1,000 kg 1.0 x 1.5 m span 5 m; no picture
  ['secm-small-form', 'a small SECM satellite of about 1 t', 'form', 1, '1g0b'],
  // GCAT bus CAST-2000? maker DFHZ; Gunter tianhui-1.htm lists Tianhui 1-01 to 1-04 as one design (only 1-04 is in this group)
  ['tianhui-1', 'Tianhui-1', 'renders', 0, '11uh'],
  // Gunter tianhui-2.htm: two identical X-band InSAR satellites per group (2-01, 2-02); GCAT same maker/bus/mass for all four
  ['tianhui-2-form', 'a Tianhui-2 radar satellite', 'form', 1, 'y3z 2 3r2 1'],
  // GCAT bus CAST-2000 (Yaogan 4, 7) or CAST-2000? (Yaogan 2, 11, 24, 30-01, all Shijian 11, Tianhui 6A/6B, Tianhui 7); Gunter yaogan-2.htm: JB-6 series 'CAST2000 bus ?'
  ['cast2000-form', 'a CAST2000 satellite', 'form', 1, 'oaq 1ic 21e m tb fp z 13x bq hp p o wb b2z 3 8ud'],
  // GCAT bus JB-5 maker SAST for both; Gunter yaogan-1.htm: Yaogan 1, 3, 10 = JB-5 1, 2, 3 (Yaogan 1 broke up in 2010, not in the catalogue)
  ['yaogan-jb5-form', 'a JB-5 radar satellite', 'form', 1, 'owx 3i9'],
  // GCAT bus JB-9 maker SAST; Gunter yaogan-8.htm: Yaogan 8, 15, 19, 22, 27 = JB-9 1 to 5, optical, 1,040 kg
  ['yaogan-jb9-form', 'a JB-9 optical satellite', 'form', 1, 'rvd 1q1 tc o1 gr'],
  // Gunter yaogan-29.htm: Yaogan 29, 33-01R, 33-02, 33-03, 33-04 one radar type by SAST, 1,040 kg, 'a different design' from JB-5; GCAT puts them under JB-9 with the optical Yaogan 8 series
  ['yaogan-29-form', 'a Yaogan-29-class radar satellite', 'form', 1, 'vny 4u0 4xo 35v 4h'],
];
