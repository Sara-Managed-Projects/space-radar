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
// A NAME PREFIX AND A LAUNCH LIST (models-megacon-4, optional sixth and seventh fields). [..., numbers, 'KUIPER-'] also routes a satellite
// whose catalogue name starts with the prefix, so a constellation launched every few weeks wears its file with no new number here;
// [..., numbers, 'HULIANWANG DIGUI', '2024-240 2025-030'] holds the prefix to those COSPAR launches (one name, several makers). A prefix
// is written so it matches no other craft: 'KUIPER-' and not 'KUIPER', which the 2023 prototypes KUIPERSAT-1 and -2 would also match.
//
// HONEST ROUTING. A family's file goes only to the numbers listed under it, each checked against its name in the catalogue copy of
// 2026-12-21 and, for the split of a name that covers several kinds of craft (Yaogan), against the bus or maker that J. McDowell's GCAT
// (satcat.tsv of 2026-12-20, CC BY 4.0) and the pages cited in each family's registry row give. The comment above each row says why.
// tests/test_family_routes.mjs holds all of this.
export const FAMILIES = [
  // models-families-routes: begin
  // The families' first to third passes (forge #174), moved here from scene/realmodels.js's FAM blocks (2026-12-22): each number checked against
  // its CelesTrak name when its pass was made; the registry row of each file says which names it covers.
  // the first pass: 42 HawkEye 360 (DEFIANT bus)
  ['hawkeye360-defiant', 'HawkEye 360 (DEFIANT bus)', 'dimensions', 0, '10ni 3 3 13j h 9 2xh 2 1 1zb 2 1 o0 2 7 2i3 2 1 2 1 1 ua 5 u 1e4 2 1 1q7 1 1 24x 1 3 sw 5 7 p7j 1 1 n 1 1'],
  // the first pass: 5 GRUS-1
  ['grus-1', 'GRUS-1', 'dimensions', 0, 'xv6 34b 1 1 1'],
  // the first pass: 8 GRUS-3
  ['grus-3', 'GRUS-3', 'dimensions', 0, '1dtv 437 7 6 3 4 k 1'],
  // the first pass: 8 ORBCOMM OG2
  ['orbcomm-og2', 'ORBCOMM OG2', 'dimensions', 0, 'uxi ug 1 1 1 2 1 1'],
  // the second pass: 6 ORBCOMM OG1
  ['orbcomm-og1', 'ORBCOMM OG1', 'dimensions', 0, 'jdq 15 74 1 1t dx'],
  // the second pass: 22 ION Satellite Carrier
  ['ion-scv', 'ION Satellite Carrier', 'dimensions', 0, '10nk 2ox 1d4 1rm 9 vg l9 11b 4p 1mg 1l3 2 go 10j u 1mj m9 qg 141 ny9 2 6'],
  // the second pass: 5 CentiSpace-1 (test satellite)
  ['centispace-1', 'CentiSpace-1 (test satellite)', 'dimensions', 0, 'xo4 7t5 1 7a 1'],
  // the second pass: 28 CentiSpace
  ['centispace-2', 'CentiSpace', 'dimensions', 0, '1ca8 1 1 1 1 1 1 1 1 1 4g5 1 1 1 1 1 1 1 1 1 xz 1 1 1 1 1 1 1c'],
  // the second pass: 25 Tianqi (50 kg series)
  ['tianqi', 'Tianqi (50 kg series)', 'dimensions', 0, '11d6 786 1 1 1 1mq 1 1 1 zn 1 1 1 wf 1 1 1 1ay 1 1 1 2mv 1 1 1'],
  // the second pass: 5 Jilin-1 Shipin
  ['jilin1-shipin', 'Jilin-1 Shipin', 'dimensions', 0, 'x72 1 1 3r 1'],
  // the third pass: 4 SuperView Neo-1
  ['superview-neo1', 'SuperView Neo-1', 'dimensions', 0, '14dc 2 8c3 1'],
  // the third pass: 6 SuperView Neo-2 (radar)
  ['superview-neo2', 'SuperView Neo-2 (radar)', 'dimensions', 0, '14zs 2 6wl 1 4ux 1'],
  // the third pass: 2 SuperView Neo-3
  ['superview-neo3', 'SuperView Neo-3', 'dimensions', 0, '19x2 2uq'],
  // the third pass: 4 PIESAT (master)
  ['piesat-1a', 'PIESAT (master)', 'dimensions', 0, '17bt 4es cw tn4'],
  // the third pass: 12 PIESAT (auxiliary)
  ['piesat-1b', 'PIESAT (auxiliary)', 'dimensions', 0, '17bu 1 1 4eq 1 1 cu 1 1 tn2 1 1'],
  // the third pass: 9 Jilin-1 Gaofen-03
  ['jilin1-gf03', 'Jilin-1 Gaofen-03', 'dimensions', 0, 'y6w 7o3 1 1 2 by 1 3 1 2 2 1'], // with Tianfu Dongpo 08/09/10 (models-families-10)
  // the third pass: 4 Jilin-1 Gaofen-02
  ['jilin1-gf02', 'Jilin-1 Gaofen-02', 'dimensions', 0, 'yjt 1n 3es 2a'],
  // the third pass: 3 Jilin-1 Kuanfu-01
  ['jilin1-kuanfu01', 'Jilin-1 Kuanfu-01', 'dimensions', 0, 'yqg 32r 2nk'],
  // the third pass: 7 Jilin-1 Kuanfu-02
  ['jilin1-kuanfu02', 'Jilin-1 Kuanfu-02', 'dimensions', 0, '18io 2p1 1 1 1 1 1'],
  // models-families-routes: end
  // models/cn-gov (familyroutes): begin -- Chinese government, science and experimental families (registry/models.yaml rows of the same ids)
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
  // models-milcom-7: CBAS (Boeing 702SP; GCAT 3 200 kg, 7.0 m, span 35 m): USA 283 and USA 342. No picture of either is public, so the file is
  // the 702SP family's form at GCAT's size (registry kind: illustrative, origin: built) and the card says so
  ['cbas', 'a 702SP-family relay', 'form', 1, 'xfv 978'],
  // models-milcom-7: ESPASat 1 and 2 (Orbital ATK, about 100 kg, 0.7 x 0.6 m; GCAT): USA 285 and USA 286, off the EAGLE ESPA ring of AFSPC-11.
  // No picture is public: a form factor at the published size (kind: illustrative, origin: built)
  ['espasat', 'an ESPA-class free-flyer', 'form', 1, 'xit 1'],
  // models-milcom-2: GCAT bus 'Tselina-D' (maker YUZH) for each: COSMOS 1536, 1743, 1933, 1953, 1975, 2058, 2151, 2221, 2228, 2242; Yuzhnoye's own AUOS-family bus, not KAUR-1
  ['tselina-d', 'Tselina-D', 'dimensions', 0, 'bcb 1k4 1q7 70 a3 os ql mm 1e 9g'],
  // models-milcom-2: GCAT bus 'KAUR-1 11F627', payload 'Parus No. 203, 204, 207': COSMOS 2407, 2414, 2463
  ['parus', 'Parus', 'dimensions', 0, 'lwc 3x 666'],
  // models-milcom-2: GCAT bus 'Bars', payload 'Bars-M No. 1L-6L': COSMOS 2503, 2515, 2556, 2567, 2573, 2579
  ['bars-m', 'Bars-M', 'dimensions', 0, 'v6s r2 8qf 2ip 218 2ek'],
  // models-milcom-2: GCAT bus '14F142 EKS' (Tundra-V / Kupol): COSMOS 2510, 2518, 2541, 2546, 2552, 2563
  ['eks-tundra', 'EKS Tundra', 'renders', 0, 'vns 1av 1ex tc 307 3n4'],
  // models-milcom-2: GCAT bus 'Yantar-Lotos', payload 'Lotos-S No. 801' and 'Lotos-S1 No. 802-809': COSMOS 2455, 2502, 2524, 2528, 2549, 2554, 2565, 2570, 2580
  ['lotos-s', 'Lotos-S', 'renders', 0, 'run 3af 22a hd 301 3lc 1oj 2wn 350'],
  // models-milcom-2: GCAT bus 'Pion-NKS', payload 'Pion-NKS No. 901': COSMOS 2550, the only one
  ['pion-nks', 'Pion-NKS', 'renders', 0, '11pd'],
  // models-milcom-2: GCAT payload 'Blagovest No. 11L-14L' (maker RESH, bus 'Ekspress-2000?'): COSMOS 2520, 2526, 2533, 2539
  ['blagovest', 'Blagovest', 'renders', 0, 'x3v el c3 ge'],
  // models-milcom-2: GCAT bus 'Geo-IK-2 14F31', payload 'Musson-2 No. 12L, 13L': COSMOS 2517, 2540
  ['geo-ik-2', 'Geo-IK-2', 'renders', 0, 'w2z 29m'],
  // models-megacon-4 (internal #75, #886): every Amazon Leo (Kuiper) production craft, KUIPER-n; the 427 numbers of the catalogue of 2026-12-21
  // and, by the prefix, every KUIPER-n launched after it. Built from Amazon's renders and arXiv:2601.07708 (registry row kuiper)
  ['kuiper', 'an Amazon Leo (Kuiper) satellite', 'renders', 1, '1d64 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 ku 1 1 1 1 1 1 1 1 1 1 1 2 1 1 1 1 1 1 1 1 1 1 1 1 1 82 1 1 1 1 2 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 85 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 gv 1 1 1 1 1 1 1 1 1 1 1 1 1 3 1 1 1 1 1 2 1 1 1 4f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 wb 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 gt 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 lm 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 7b 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 r 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 8t 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 89 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 3s 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 ofo 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1', 'KUIPER-'],
  // models-megacon-4 (internal #58): every Qianfan (Thousand Sails) craft, QIANFAN-n and the QIANFAN n OBJECT x records of the same launches; the 275
  // numbers of the catalogue of 2026-12-21 and, by the prefix, every QIANFAN-n launched after it (registry row qianfan)
  ['qianfan', 'a Qianfan (Thousand Sails) satellite', 'renders', 1, '1al7 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 w4 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 il 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 eq 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 9x 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 27d 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1zu 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 bo 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 e 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 5o 1 1k 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 2 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 am 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 v 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 ns9 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 2 fd 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1', 'QIANFAN-'],
  // models-families-7: begin -- forge #174. Every GEESAT-n nn of the catalogue of 2026-12-21: Gunter's Space Page gives one specification (Geespace, 130 kg, two arrays) for all six batches
  ['geesat', 'GeeSAT', 'dimensions', 0, '14q9 1 1 1 1 1 1 1 1 4ps 1 1 1 1 1 1 1 1 1 1 1m8 1 1 1 1 1 1 1 1 1 35v 1 1 1 1 1 1 1 1 1 1 bp 1 1 1 1 1 1 1 1 1 1 49 1 1 1 1 1 1 1 1 1 1'],
  // models-families-7: end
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
  // models/cn-gov (familyroutes): end
  // models-milcom-6: GCAT and the Space Force fact sheet: Milstar Block I (Lockheed Martin); USA 115 is Milstar-1 2 (DFS-2), the only Block I left in the catalogue copy
  ['milstar-1', 'Milstar Block I', 'dimensions', 0, 'iao'],
  // models-milcom-6: Block II (the MDR payload): USA 157, 164, 169 are Milstar-2 2, 3, 4 (GCAT; the catalogue names say so)
  ['milstar-2', 'Milstar Block II', 'dimensions', 0, 'km3 cl f3'],
  // models-milcom-6: GCAT DSCS III B13, B11, A3, B6 (one design, drawn alike: the flown craft all wear the white lens shields)
  ['dscs-3', 'DSCS III', 'dimensions', 0, 'jaz 178 v0 54'],
  // models-milcom-6: GCAT and Gunter: GSSAP 4, 5, 6 (Orbital ATK / Northrop Grumman GEOStar-1); 41745 is USA 271, 51280/51281 USA 324/325
  ['gssap', 'GSSAP', 'renders', 0, 'w7l 7cv 1'],
  // models-milcom-6: Telesat's Phase 1 LEO test satellite (SSTL-42), CelesTrak 'LEO 1 (LEO VANTAGE 1)'
  ['telesat-leo-vantage-1', 'Telesat LEO Vantage 1', 'dimensions', 0, 'x9l'],
  // models-milcom-6: Telesat LEO 3 (SFL DEFIANT, 2023), CelesTrak 'LEO 3'
  ['telesat-leo-3', 'Telesat LEO 3', 'dimensions', 0, '18a8'],
  // models-milcom-6: Impulse Space Mira, the fixed-array form: CelesTrak 'LEO EXPRESS 1' and '2' (Impulse's mission pages)
  ['impulse-mira', 'Impulse Space Mira', 'dimensions', 0, '18zh 3dg'],
  // models-milcom-6: Impulse Space Mira, the upgraded form with deployable wings: 'LEO EXPRESS 3' and '4' (Impulse's upgrade page; Gunter lists 3 and 4 together)
  ['impulse-mira-2', 'Impulse Space Mira (upgraded)', 'renders', 0, '1fgf qkc'],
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
  ['cast2000-form', 'a CAST2000 satellite', 'form', 1, 'oaq 1ic 21e m tb fp z 13x bq hp p o wb 155 g0 9hu 3 8ud 4u 4s'],
  // GCAT bus JB-5 maker SAST for both; Gunter yaogan-1.htm: Yaogan 1, 3, 10 = JB-5 1, 2, 3 (Yaogan 1 broke up in 2010, not in the catalogue)
  ['yaogan-jb5-form', 'a JB-5 radar satellite', 'form', 1, 'owx 3i9'],
  // GCAT bus JB-9 maker SAST; Gunter yaogan-8.htm: Yaogan 8, 15, 19, 22, 27 = JB-9 1 to 5, optical, 1,040 kg
  ['yaogan-jb9-form', 'a JB-9 optical satellite', 'form', 1, 'rvd 1q1 tc o1 gr'],
  // Gunter yaogan-29.htm: Yaogan 29, 33-01R, 33-02, 33-03, 33-04 one radar type by SAST, 1,040 kg, 'a different design' from JB-5; GCAT puts them under JB-9 with the optical Yaogan 8 series
  ['yaogan-29-form', 'a Yaogan-29-class radar satellite', 'form', 1, 'vny 4u0 4xo 35v 4h'],
  // models/cn-gov (familyroutes): end
  // models-milcom-1: begin -- the military and government families' first pass (registry/models.yaml rows of the same ids)
  // SDA Tranche 1 Transport Layer by York Space Systems (LX-CLASS bus): CelesTrak's PRAETORIAN SDA_6nn (2025-203) and SDA_5nn (2026-163); GCAT maker York
  ['sda-t1tl-york', 'SDA Tranche 1 Transport Layer (York)', 'dimensions', 0, '1el9 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 qlm 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1'],
  // the same layer by Lockheed Martin on a Terran Orbital bus: SDA_1664 to SDA_1684 (2025-230); GCAT maker LMSSD/TERRAN
  ['sda-t1tl-lockheed', 'SDA Tranche 1 Transport Layer (Lockheed Martin)', 'renders', 0, '1ewm 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1'],
  // the same layer by Northrop Grumman: SDA-NG-T1TL-401 to 421 (2026-231)
  ['sda-t1tl-northrop', 'SDA Tranche 1 Transport Layer (Northrop Grumman)', 'renders', 0, '25x3 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1'],
  // Maxar's six WorldView Legion imagers (2024-081, 2024-146, 2025-025)
  ['worldview-legion', 'WorldView Legion', 'dimensions', 0, '1a09 1 my 1 1vz 1'],
  // GCAT's Strela-3 rows (14F13/17F13): COSMOS 2385 to 2481; the Strela-3M (Rodnik-S) rows are under gonets-m
  ['strela-3', 'Strela-3', 'dimensions', 0, 'kvk 1 bb 1 b7 1 fa 1 3hy 1 1 1ym 2 19x 17w'],
  // Bureau 1440's Rassvet-3 broadband craft: every RASSVET-3 in the catalogue copy (2026-061, 2026-165, 2026-275)
  ['rassvet-3', 'Rassvet-3', 'renders', 0, '1gqw 1 1 2 1 1 1 1 1 1 1 1 1 1 1 ogt 1 1 1 1 1 1 1 1 1 1 1 1 1 1 14k 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1'],
  // the eight MDA / Rocket Lab replenishment craft launched together on 2026-08-16 (2026-185)
  ['globalstar-3', 'Globalstar replenishment (MDA)', 'renders', 0, '25et 1 1 1 1 1 1 1'],
  // the three first-generation (LS-400) craft still listed: GLOBALSTAR M066, M069, M072, the 2007 spares
  ['globalstar-1', 'Globalstar first generation', 'dimensions', 0, 'od1 1 j7'],
  // GCAT's Rodnik-S (Strela-3M, the military twin of Gonets-M on the same bus), and COSMOS 2467, a Gonets-M under a COSMOS name: the kind of thing
  ['gonets-m', 'a Gonets-M', 'dimensions', 1, 'mb0 6d0 2 1gv 1 1 bs 1 1 7o 1 1 w5 1 1 26l 1 1 f2n 1 1 2l9 1 1'],
  // models-milcom-1: end
  // models-milcom-9: begin -- Ekspress-MD2, KazSat-2 and Ekspress-AM44, illustrative forms at GCAT's sizes (registry/models.yaml rows of the same ids)
  // models-milcom-9: Yakhta bus (Khrunichev): Ekspress-MD2 (GCAT bus 'Kazsat', 1140 kg, 3.0 x 2.0 m, span 7 m, 'Box + 2 Pan') and KazSat-2 (registry/geo-buses.yaml 'Yakhta modified', by Wikidata and Wikipedia). A form at MD2's GCAT size (kind: illustrative)
  ['ekspress-md2', 'a Yakhta-bus communications satellite', 'form', 1, 't4l ro'],
  // models-milcom-9: Ekspress-AM44: GCAT bus Ekspress-2000, Wikipedia MSS-2500-GSO (rev 1252404564); geo-buses.yaml drops it for the disagreement. The MSS-2500-GSO form at GCAT's 6.0 m and 27 m span (kind: illustrative); the card's name says the sources disagree
  ['ekspress-am44', 'an MSS-2500-GSO-bus satellite (sources disagree on its bus)', 'form', 1, 'px7'],
  // models-milcom-9: end
  // models-milcom-8: begin -- the military catalogue's unpictured craft, illustrative forms at GCAT's sizes (registry/models.yaml rows of the same ids)
  // models-milcom-8: Persona (GCAT bus Persona-1, TsSKB-Progress, 7 t, 6.3 x 2.7 m): COSMOS 2486 and 2506. No picture is public: a form at GCAT's size (kind: illustrative)
  // models-milcom-8: COSMOS 2523 (GCAT 'Naprazheniye No. 1?', 47 kg, 0.4 x 0.2 m box), released from COSMOS 2521. No picture: a form at GCAT's size (kind: illustrative)
  ['naprazheniye', 'a small released inspector craft', 'form', 1, 'x62'],
  // models-milcom-8: the Lotos subsatellites (GCAT 'Lotos subsat 1/2', about 10 kg, 0.3 x 0.2 m): COSMOS 2566 and 2571. No picture: a form at GCAT's size (kind: illustrative)
  ['lotos-subsat', 'a Lotos subsatellite', 'form', 1, '15yn 2x9'],
  // models-milcom-8: 2026-023 B to J (GCAT 'RU UNK A1' to 'A8', maker unknown, about 500 kg, 3.0 x 1.3 m, 'Cyl + 2 Pan?'): COSMOS 2601 to 2608. A form at GCAT's size (kind: illustrative)
  ['ru-unk-a', 'an unidentified Russian satellite', 'form', 1, '1g7v 1 1 1 1 1 1 1'],
  // models-milcom-8: 2026-083 (GCAT 'Unk 1' to 'Unk 6', maker unknown, 6.3 x 2.7 m, 'Cyl + 2 Pan'): COSMOS 2609 to 2614. A form at GCAT's size (kind: illustrative)
  ['ru-unk-b', 'an unidentified Russian satellite', 'form', 1, '1h1u 4 1 3 1 1'],
  // models-milcom-8: USA 81 (GCAT 'P-11 No. 5105', LMSC/Motorola, 'Cyl + Ant', span 10 m?). No picture: a form at GCAT's size (kind: illustrative)
  ['usa-p11', 'a P-11-class subsatellite', 'form', 1, 'gxp'],
  // models-milcom-8: USA 119 (GCAT 'SLDCOM 4', bus 'NOSS B', 3 t, 3.0 x 4.0 m 'Cyl'). No picture: a form at GCAT's size (kind: illustrative)
  ['usa-sldcom', 'an SLDCOM-class satellite', 'form', 1, 'ifp'],
  // models-milcom-8: end
  // models-milcom-3: begin -- the military families' second COSMOS pass, by catalogue number from GCAT, never by a COSMOS name word (registry/models.yaml rows of the same ids)
  // VNIIEM's EMKA (GCAT): the EMKA craft COSMOS 2561, 2575, 2581-2583, 2600, and in the family's heritage form the OO-MKA craft COSMOS 2591-2594 and 2615-2618, whose own look is not published
  ['emka', 'an EMKA-family small imaging satellite', 'renders', 1, '15r1 3pw 32d 1 1 1tn 1 1 1 1us w0 1 1 1'],
  // COSMOS 1867, Plazma-A, the TOPAZ reactor test craft (GCAT)
  ['plazma-a', 'Plazma-A, the TOPAZ reactor test craft', 'dimensions', 0, 'e17'],
  // COSMOS 2084, an Oko (US-K) missile-warning satellite (GCAT)
  ['oko-us-k', 'Oko (US-K), a missile-warning satellite', 'dimensions', 0, 'fxz'],
  // the Nivelir inspectors COSMOS 2504 and 2538 (GCAT 14F150); no picture is public (kind: illustrative)
  ['nivelir', 'an illustrative Nivelir inspector', 'form', 1, 'vaj 2zh fl7'],
  // the SKRL-756 calibration spheres COSMOS 2493 and 2494 (kind: illustrative)
  ['skrl-756', 'an illustrative SKRL-756 calibration sphere', 'form', 1, 'ugy 1'],
  // Nivelir-L on the Karat-200 bus, COSMOS 2576 and 2588 (kind: illustrative)
  ['karat-200', 'an illustrative Nivelir-L inspector on the Karat-200 bus', 'form', 1, '1a4d 3c2'],
  // 14F166A, COSMOS 2589 (kind: illustrative)
  ['ru-14f166', 'an illustrative 14F166A craft', 'form', 1, '1dqr'],
  // the subsatellite of 14F166A, COSMOS 2590 (kind: illustrative)
  ['ru-14f166-ss', 'an illustrative subsatellite of 14F166A', 'form', 1, '1dsf'],
  // Garpun (14F136), COSMOS 2513 (kind: illustrative)
  ['garpun', 'an illustrative Garpun data-relay satellite', 'form', 1, 'vq9'],
  // models-milcom-3: end
  // models-milcom-4 (21 Dec 2026): the Ekspress and EUTELSAT QUANTUM geostationary satellites, each number checked against its name and bus.
  // The ekspress-1000 and ekspress-2000 rows of registry/geo-buses.yaml stay held: the maker shows several layouts on each bus.
  // GCAT and Wikidata: Ekspress-1000N for Ekspress 80 (45986), Ekspress-1000 for AMU-3/AMU-7 (50002, 50001); ISS Reshetnev's render of 80 and RSCC's drawings of AMU3/AMU7 show the same two-reflector layout
  ['ekspress-1000n', 'Ekspress-1000N (Ekspress 80, AMU-3, AMU-7)', 'dimensions', 0, 'zhe 33j 1'],
  // Gunter 'Ekspress 103' (Ekspress-1000N, 2 280 kg); its render shows three reflectors, against its twin Ekspress 80's two
  ['ekspress-103', 'Ekspress 103', 'dimensions', 0, 'zhd'],
  // Gunter 'Ekspress-AT1', RussianSpaceWeb: AT1 Ekspress-1000NTB, AT2 Ekspress-1000K; the maker's renders of both show one look
  ['ekspress-at', 'Ekspress-AT', 'dimensions', 0, 'ukc 1'],
  // Gunter 'Ekspress-AM8' (Ekspress-1000NTB), its render and photographs: three reflectors and a dish on a truss tower
  ['ekspress-am8', 'Ekspress-AM8', 'dimensions', 0, 'vjz'],
  // Gunter 'Ekspress-AM5' and RussianSpaceWeb: Ekspress-2000 with an MDA payload; the maker's renders
  ['ekspress-2000', 'Ekspress-AM5', 'dimensions', 0, 'ugv'],
  // RussianSpaceWeb 'Ekspress-AM6' (EUTELSAT 53A): AM5's bus with a second steerable Ku dish and 88 m2 of arrays
  ['ekspress-am6', 'Ekspress-AM6 (Eutelsat 53A)', 'dimensions', 0, 'v2t'],
  // ESA and Gunter 'EUTELSAT QUANTUM': SSTL GMP-T platform, Airbus ELSA+ payload; ESA/Airbus photographs
  ['eutelsat-quantum', 'EUTELSAT QUANTUM', 'dimensions', 0, '11uo'],
  // models-families-8: begin -- forge #174, the families' eighth pass; each number checked against its CelesTrak name in the catalogue of 2026-12-22
  // Airbus's four CO3D stereo imagers, launched together on 2025-156 (Gunter co3d.htm: S250 bus, about 300 kg, two arrays)
  ['co3d', 'CO3D', 'dimensions', 0, '1e2s 1 1 1'],
  // SSTL's three DMC3-FM1 to FM3, launched together on 2015-032 (Gunter uk-dmc-3.htm: SSTL-300 S1, 447 kg)
  // and SSTL S1-4 (NORAD 43618, 2018), SSTL's own SSTL-300S1 imager on the same platform (SSTL's DMC3 page)
  ['dmc3', 'DMC3 (TripleSat)', 'dimensions', 0, 'vez 1 1 28l'],
  // KARI's twins with the AEISS-C imager (Gunter cas500-1.htm: about 500 kg, four arrays); CAS500-3 and -4 carry other payloads and have files of their own
  ['cas500-1', 'CAS500-1 and -2', 'dimensions', 0, '10zg g9l'],
  // KARI's CAS500-3 on the same bus with a payload of its own (Gunter cas500-3.htm)
  ['cas500-3', 'CAS500-3', 'dimensions', 0, '1ffj'],
  // KARI's CAS500-4, the agricultural imager, on the same bus with a payload of its own (Gunter cas500-4.htm)
  ['cas500-4', 'CAS500-4', 'dimensions', 0, '1hwt'],
  // every GLOBAL-31 and later in the catalogue of 2026-12-22: BlackSky's third generation (Gunter blacksky-global-g3.htm: 138 kg, 35 cm); Gen-2 keeps blacksky-gen2
  ['blacksky-gen3', 'BlackSky Gen-3', 'dimensions', 0, '1cmr xg 1sj 16w p54 ro'],
  // models-families-8: end
  // models-milcom-5: begin -- Eutelsat's Spacebus 4000C, Spacebus NEO and Eurostar Neo craft, each its own build from the makers' renders and
  // published sizes (tools/flatbox-builder/). Each number checked against its name in the catalogue; registry/geo-buses.yaml draws the
  // Spacebus NEO and Eurostar Neo families' other members with two of these files as the kind of thing, and keeps the Spacebus 4000C held.
  // 38992 EUTELSAT 21B, 39163 EUTELSAT 7B, 40875 EUTELSAT 8 WEST B: Spacebus 4000C with straight four-panel wings
  ['spacebus-4000c-straight', 'Spacebus 4000C (straight wings)', 'renders', 0, 'u34 4r 1bk'],
  // 28924 EUTELSAT 174A (ex W3A), 37836 EUTELSAT 16A (ex W3C): Spacebus 4000C with cross-shaped wings
  ['spacebus-4000c-cross', 'Spacebus 4000C (cross-shaped wings)', 'renders', 0, 'mbg 6vk'],
  // 36101 EUTELSAT 36B (ex W7): Spacebus 4000C4, the longer wings
  ['spacebus-4000c-cross7', 'Spacebus 4000C4 (Eutelsat 36B)', 'renders', 0, 'rut'],
  // 45027 EUTELSAT KONNECT: the first Spacebus NEO (NEO-100)
  ['spacebus-neo-100', 'Spacebus NEO-100 (Eutelsat Konnect)', 'renders', 0, 'yqr'],
  // 53765 EUTELSAT KONNECT VHTS: Spacebus NEO-200, four large reflectors and the central feed array
  ['spacebus-neo-200-vhts', 'Spacebus NEO-200 (Eutelsat Konnect VHTS)', 'renders', 0, '15hh'],
  // 54259 EUTELSAT 10B: Spacebus NEO-200, Ku/Ka, three smaller reflectors
  ['spacebus-neo-200-ku', 'Spacebus NEO-200 (Eutelsat 10B)', 'renders', 0, '15v7'],
  // 54048 EUTELSAT HOTBIRD 13F, 54225 EUTELSAT HOTBIRD 13G: Eurostar Neo, one design
  ['eurostar-neo-hotbird', 'Eurostar Neo (Hotbird 13F and 13G)', 'renders', 0, '15pc 4x'],
  // 59346 EUTELSAT 36D: Eurostar Neo with its own taller body and antenna farm
  ['eurostar-neo-36d', 'Eurostar Neo (Eutelsat 36D)', 'renders', 0, '19si'],
  // models-milcom-5: end
  // models-families-9: begin -- forge #174, the families' ninth pass; each number checked against its CelesTrak name in the catalogue of 2026-12-22
  // DUBAISAT-2 and DEIMOS-2: Wikipedia says Deimos-2 is built on the DubaiSat-2 platform (SI-300)
  ['si-300', 'Satrec SI-300 (DubaiSat-2, Deimos-2)', 'dimensions', 0, 'uez gi'],
  // DUBAISAT-1: SI-200 (Wikipedia); Deimos-1 next to it in the catalogue is an SSTL craft and looks different
  ['dubaisat-1', 'DubaiSat-1', 'dimensions', 0, 'rj6'],
  // KHALIFASAT: MBRSC's own build (mbrsc.ae)
  ['khalifasat', 'KhalifaSat', 'dimensions', 0, 'xp8'],
  // GOKTURK 2: TÜBİTAK UZAY and TUSAŞ (Wikipedia); Göktürk-1A next to it is a different, Italian-built craft
  ['gokturk-2', 'Göktürk-2', 'dimensions', 0, 'u46'],
  // THEOS-2 (T2V): GISTDA's AstroBus-S imager (Wikipedia); THEOS (2008) and the SSTL-built THEOS-2A small satellite are different craft
  ['theos-2', 'THEOS-2', 'dimensions', 0, '18rk'],
  // TELEOS-2: ST Engineering's SAR satellite (ISRO, ST Engineering); TeLEOS-1 is an optical craft and looks different
  ['teleos-2', 'TeLEOS-2', 'renders', 0, '17g6'],
  // PERUSAT 1: CONIDA's AstroBus-S imager (Airbus)
  ['perusat-1', 'PerúSAT-1', 'renders', 0, 'w8a'],
  // KAZEOSAT 1: Airbus's AstroSat-250 imager (formerly DZZ-HR); KazEOSat 2 is an SSTL craft and looks different
  ['kazeosat-1', 'KazEOSat-1', 'renders', 0, 'unn'],
  // NIGERIASAT-2: SSTL-300 (SSTL); NigeriaSat-X beside it is an SSTL-100 and looks different
  ['nigeriasat-2', 'NigeriaSat-2', 'dimensions', 0, 't5p'],
  // KAZEOSAT 2: SSTL's KazMRES (SSTL), not KazEOSat 1's Airbus build
  ['kazeosat-2', 'KazEOSat-2', 'dimensions', 0, 'uve'],
  // PLEIADES NEO 3 and 4 (Airbus, 2021): not the older Pleiades 1A/1B pair; Neo 5 and 6 were lost at launch
  ['pleiades-neo', 'Pléiades Neo', 'renders', 0, '118s ma'],
  // ENMAP (DLR; OHB, 2022)
  ['enmap', 'EnMAP', 'dimensions', 0, '148v'],
  // THEOS (2008): no usable picture, so an illustrative form at its published size (Wikipedia)
  ['theos', 'a THEOS satellite', 'form', 1, 'pro'],
  // models-families-9: end
  // models/highorbit (2026-12-22): the high-orbit long tail, each family checked by name against the catalogue copy of 2026-12-21 and by bus against GCAT
  // (satcat.tsv of 2026-12-20). GCAT 'AS4000', INMARSAT III F-1/F-2/F-3/F-5: built to Lockheed Martin's render (tools/bus-builder/inmarsat3.py)
  ['inmarsat-3', 'Inmarsat-3', 'dimensions', 0, 'ie7 d0 a7 db'],
  // GCAT 'HS-601', UHF F/O F2, F4, F10, F11 (geo-buses.yaml stand_in rows): built to Hughes's renders, the UHF lattice and EHF dishes (ufo.py)
  ['ufo', 'UHF Follow-On (UFO)', 'dimensions', 0, 'hkz iw 1xg 1nq'],
  // GCAT 'Geostar-3', MEV-1 and MEV-2: servicing vehicles, no communications payload (geo-buses.yaml stand_in rows): built to Northrop Grumman's renders (mev.py)
  ['mev', 'Mission Extension Vehicle (MEV)', 'dimensions', 0, 'yfl 15c'],
  // GCAT bus 'Meridian' (ISS Reshetnev), Meridian No. 17L to Meridian-M No. 21L, Molniya-type orbits
  ['meridian', 'a Meridian communications satellite', 'form', 1, 'v3c 37h m9 5bf coa'],
  // GCAT bus 'MicroGEO' (maker Astranis): Arcturus, UtilitySat, NuView Alpha and Bravo, Agila: built to Astranis's renders (microgeo.py)
  ['astranis-microgeo', 'Astranis MicroGEO', 'dimensions', 0, '17hv 4oz 1 1 1'],
  // highorbit-6 (2026-12-22): one-off high-orbit science, amateur and naval craft, each built to its agency's or maker's pictures at GCAT's sizes (tools/bus-builder on scifam.py), made 'dimensions'
  // GCAT bus 'Wind', shape 'Cyl + Ant': NASA's POLAR (1996-013A)
  ['nasa-polar', 'POLAR', 'dimensions', 0, 'id6'],
  // GCAT bus 'LM100', shape 'Oct Cyl + 4 Ant': NASA's IMAGE (2000-017A)
  ['nasa-image', 'IMAGE', 'dimensions', 0, 'k5d'],
  // GCAT bus 'SPRINT-B', shape 'Box+4 pan+6 ant': JAXA's Arase (2016-080A)
  ['arase', 'Arase (ERG)', 'dimensions', 0, 'wbs'],
  // GCAT bus 'AMSAT Phase 3', shape 'Star': AO-10 (1983-058B)
  ['ao10', 'AMSAT-OSCAR 10 (Phase 3B)', 'dimensions', 0, 'awh'],
  // GCAT bus 'FLTSATCOM', shape 'Hex Cyl + Dish + 2 Pan': FLTSATCOM 8 (1989-077A)
  ['fltsatcom', 'FLTSATCOM 8', 'dimensions', 0, 'fml'],
  // GCAT shape 'Box + 2 panels': ESA and CAS's SMILE (2026-109A)
  ['smile', 'SMILE', 'dimensions', 0, '1hc3'],
  // highorbit-7 (2026-12-22): the giant-reflector craft that wore their bus's file without the reflector (geo-buses.yaml stand_in rows), now drawn with it
  ['morelos-3', 'Morelos 3 (MEXSAT-2)', 'dimensions', 0, 'vle'],
  ['inmarsat-6', 'Inmarsat-6 F1', 'dimensions', 0, '12tr'],
  ['gsat-6', 'GSAT-6', 'dimensions', 0, 'vjk'],
  ['eos-05', 'EOS-05 (GISAT-1A)', 'dimensions', 0, '25mn'],
  ['skyterra-1', 'a Boeing 702 Geomobile satellite (SkyTerra 1)', 'form', 1, 'spu'],
  ['tiantong-1', 'a DFH-4 mobile satellite with a large S-band reflector (Tiantong-1)', 'form', 1, 'w71 407 b9'],
  // highorbit-9 (2026-12-22): the high-orbit craft with no family and no usable picture, as illustrative forms at GCAT's sizes
  ['raduga-1m', 'Raduga-1M', 'dimensions', 0, 'udr'],
  ['olymp-k-2', 'a Russian relay and inspection satellite (Luch-5X, Olymp-K 2)', 'form', 1, '1735'],
  ['skif-d', 'a small broadband demonstrator (Skif-D)', 'form', 1, '15s9'],
  ['dummy-sat', 'a mass simulator flown on a rocket test (Dummy Sat)', 'form', 1, '19w7'],
  ['les-5', 'LES-5', 'dimensions', 0, '27m'],
  ['s5-podsat', 'a small GEO experiment (S5)', 'form', 1, 'y01'],
  ['dsx', 'DSX', 'dimensions', 0, 'y7s'],
  ['stpsat-6', 'STPSat-6', 'dimensions', 0, '12ft'],
  ['ldpe', 'a propulsive ESPA ring carrying payloads (LDPE)', 'form', 1, '15u3'],
  ['nts-3', 'NTS-3', 'dimensions', 0, '1ea0'],
  ['jam-e-jam-1', 'a small communications satellite (Jam-e Jam 1)', 'form', 1, '1ga5'],
  ['ludi-tance-4', 'a geosynchronous radar satellite with a large mesh antenna (Ludi Tance-4)', 'form', 1, '18go'],
  ['cn-geo-sast', 'a large Chinese geostationary satellite', 'form', 1, '1afn bv 1d4 1aw'],
  ['tjs-21', 'a Chinese communications test satellite with a large deck dish (TJS-21)', 'form', 1, '1fdm'],
  ['zhihui-tianwang', 'a Chinese GEO communications satellite (Zhihui Tianwang)', 'form', 1, '1a2h 1'],
  // highorbit-10 (2026-12-22): the high-orbit craft still generic after highorbit-9; WFOV built to its photograph, the rest forms
  ['tianlian-3', 'a Chinese data relay satellite with two large dishes (Tianlian-3)', 'form', 1, '25ak'],
  ['mozhaets-6', 'a small military-academy satellite (Mozhaets-6)', 'form', 1, '1elx'],
  ['wfov', 'WFOV (USA 332)', 'dimensions', 0, '14uk'],
  // rumil-1 (2026-12-22): Russian military and government craft in low orbit; Kondor-FKA and Persona built to pictures, the rest forms
  ['ru-msat-500', 'a Russian military small satellite', 'form', 1, '1b7g'],
  ['yubileiny', 'a Russian university satellite (Yubileiny)', 'form', 1, 'pfd'],
  ['strela-1m', 'a Russian amateur radio satellite (Strela-1M class)', 'form', 1, 'i33 3h0'],
  ['marafon', 'a Russian Internet-of-Things satellite (Marafon-IoT)', 'form', 1, '19kw 6b5 2'],
  ['dx-1', 'a Russian demonstration microsatellite (DX1)', 'form', 1, 'ux3'],
  ['mka-pn1', 'a Russian small satellite (MKA-PN1)', 'form', 1, 'tvb'],
  ['rassvet-2', 'a Russian broadband test satellite (Rassvet-2)', 'form', 1, '1a4j 1 1'],
  ['kondor-fka', 'Kondor-FKA', 'dimensions', 0, '17sk 45i'],
  ['persona', 'Persona', 'dimensions', 0, 'u89 16a'],
  // usmil-1 (2026-12-22): US military and government craft; DMSP 5D-3, SPHEREx, Coriolis and TacSat-4 built to pictures, the rest forms
  ['wsf-m', 'a US Space Force weather satellite (WSF-M)', 'form', 1, '19w9'],
  ['sbss', 'a US space surveillance satellite (SBSS)', 'form', 1, 'sog'],
  ['sda-tracking-t0', 'a US missile-tracking demonstration satellite', 'form', 1, '19hn 1 1 1 1 1'],
  ['starshield-bb', 'a US Space Development Agency demonstration satellite', 'form', 1, '17ca 1 182 3'],
  ['blackjack-aces', 'a DARPA Blackjack demonstration satellite', 'form', 1, '17xy 5 1'],
  ['dmsp-5d3', 'DMSP Block 5D-3', 'dimensions', 0, 'lna 14s 4yl'],
  ['spherex', 'SPHEREx', 'dimensions', 0, '1cr2'],
  ['coriolis', 'Coriolis', 'dimensions', 0, 'lbs'],
  ['tacsat-4', 'TacSat-4', 'dimensions', 0, 't6i'],
  // usmil-2 (2026-12-22): more US military and government craft; FASTSAT, Pandora and FORTE built to pictures, the rest forms
  ['ors-5', 'a US space-surveillance satellite (ORS-5)', 'form', 1, 'x49'],
  ['stpsat-5', 'a US Space Test Program satellite (STPSat-5)', 'form', 1, 'xrm'],
  ['stpsat-7', 'a US Space Test Program satellite (STPSat-7)', 'form', 1, '1gye'],
  ['falconsat-6', 'a US Air Force Academy satellite (FalconSAT-6)', 'form', 1, 'xt3'],
  ['falconsat-10', 'a US Air Force Academy satellite (FalconSAT-10)', 'form', 1, '18z7'],
  ['npsat1', 'a US Naval Postgraduate School satellite (NPSAT1)', 'form', 1, 'y7o'],
  ['prox-1', 'a Georgia Tech proximity-operations satellite (Prox-1)', 'form', 1, 'y7n'],
  ['hisat', 'a NovaWurks HiSat cell satellite', 'form', 1, 'xt7 g8s'],
  ['podsat', 'a DARPA small satellite (PODSAT)', 'form', 1, 'xct'],
  ['pext', 'a US polar experiment satellite (PEXT)', 'form', 1, '1e22'],
  ['york-s-class', 'a US Space Development Agency demonstration satellite (T1DES)', 'form', 1, '1dsu'],
  ['photon-puma', 'a Rocket Lab Photon satellite (Victus Haze)', 'form', 1, '1hqm'],
  ['fastsat', 'FASTSAT', 'dimensions', 0, 'sq1'],
  ['pandora', 'Pandora', 'dimensions', 0, '1g03'],
  ['forte', 'FORTE', 'dimensions', 0, 'j88'],
  // old-1 (2026-12-22): craft launched before 2000; Okean-O and Helios 1 built to pictures, the rest forms
  ['scd', 'a Brazilian SCD data-collection satellite', 'form', 1, 'hcq 2bq'],
  ['techsat', 'an Israeli university small satellite (TechSat)', 'form', 1, 'jlh'],
  ['dlr-tubsat', 'a Berlin university small satellite (DLR-TUBSAT)', 'form', 1, 'jvh'],
  ['astex', 'a US Space Test Program experiment carrier (ASTEX)', 'form', 1, '4ag'],
  ['auos', 'a Yuzhnoye AUOS research satellite (Intercosmos)', 'form', 1, 'fmt 17a'],
  ['okean-oe', 'a Soviet Okean ocean-observation satellite', 'form', 1, 'gid'],
  // transfer-1 (2026-12-22): transfer vehicles and hosted buses; DiskSat built to pictures, the rest forms
  ['vigoride', 'a Momentus Vigoride orbital service vehicle', 'form', 1, '14pk 1rs acp'],
  ['sherpa-fx', 'a Spaceflight Sherpa free-flying carrier', 'form', 1, '10n2 14w 2xp'],
  ['sherpa-ltc', 'a Spaceflight Sherpa-LTC carrier with chemical propulsion', 'form', 1, '15h6'],
  ['corvus-xl', 'a small satellite on the Corvus-XL bus (Astro Digital)', 'form', 1, '11qj 1 17 akx 1h5 36'],
  ['corvus-micro', 'a small satellite on the Corvus-Micro bus (Astro Digital)', 'form', 1, '1csf 1 2db 2s1 5'],
  ['launcher-orbiter', 'a Launcher Orbiter transfer vehicle', 'form', 1, '17y8'],
  ['mp42', 'a small satellite on the MP42 bus (NanoAvionics)', 'form', 1, '18zb 3tp zq s 1 2z5 gb'],
  ['otter-pup', 'a docking demonstrator (Starfish Space Otter Pup)', 'form', 1, '1dsp'],
  ['argonaut', 'a water-propelled transfer vehicle (Argo Space Argonaut)', 'form', 1, '1hxb'],
  ['disksat', 'DiskSat', 'dimensions', 0, '1fv7 1 1 1'],
  // big-1 (2026-12-22): craft of 200 kg and more still generic; all forms
  ['hlw-jss', 'a Chinese satellite-internet test satellite', 'form', 1, '187c 1 12y 1 1 3nk 1 1 1oq 1 1 1 2d7 40 1 1 1 di 1 1 1'],
  ['gaofen-12-form', 'a Chinese radar imaging satellite (Gaofen-12)', 'form', 1, 'yfi 5h 2ik 7dz 30t'],
  ['korsat', 'a South Korean military reconnaissance satellite (KORSAT)', 'form', 1, '193z rh 299 yt 21z'],
  ['aerospacelab-vsp', 'a small satellite on the VSP bus (Aerospacelab)', 'form', 1, '19mc b 1 1 5vv'],
  ['jackal', 'a Jackal autonomous orbital vehicle (True Anomaly)', 'form', 1, '19mf 7 2i4 54a'],
  ['apex-aries', 'a satellite on the Aries bus (Apex)', 'dimensions', 1, '19mh 8am'],
  // big-3 (2026-12-22): craft of 200 kg and more still generic, no picture found; forms
  ['gaofen-5-01a', 'a Chinese hyperspectral satellite (Gaofen-5 01A)', 'form', 1, '165s'],
  ['prc-spaceplane', 'a Chinese reusable test spacecraft', 'form', 1, '1g89'],
  ['malligyong-1', 'a North Korean reconnaissance satellite (Malligyong-1)', 'form', 1, '1928'],
  // big-4 (2026-12-22): craft of 200 kg and more, built to their operators' pictures
  ['gosat-gw', 'GOSAT-GW (IBUKI GW)', 'dimensions', 0, '1dx2'],
  ['apex-nova', 'NOVA-1 (Apex Nova)', 'dimensions', 0, '1hy9'],
  // big-5 (2026-12-22): craft of 200 kg and more, built to their operators' or public pictures
  ['sar-lupe', 'SAR-Lupe 2', 'dimensions', 0, 'oj9'],
  ['asnaro-2', 'ASNARO-2', 'dimensions', 0, 'xao'],
  ['imece', 'IMECE', 'dimensions', 0, '17ci'],
  ['koronas-foton', 'Koronas-Foton', 'dimensions', 0, 'puo'],
  ['kompsat-7', 'KOMPSAT-7 (Arirang-7)', 'dimensions', 0, '1fk4'],
  ['obzor-r', 'Obzor-R 1', 'dimensions', 0, '1fvm'],
  // big-6 (2026-12-22): craft of 200 kg and more, built to their makers' or public pictures
  ['lucas', 'LUCAS (JDRS-1)', 'dimensions', 0, '10f6'],
  ['gokturk-1', 'Gokturk-1A', 'dimensions', 0, 'wb7'],
  ['eros-c3', 'EROS C3', 'renders', 0, '16cg'],
  ['asnaro-1', 'ASNARO', 'dimensions', 0, 'v3e'],
  ['naos', 'NAOS (LUXEOSys)', 'dimensions', 0, '1eed'],
  // big-8 (2026-12-22): craft of 200 kg and more, built to their makers' renderings
  ['amos-3', 'AMOS-3', 'dimensions', 0, 'pay'],
  ['thuraya-4', 'Thuraya 4-NGS', 'dimensions', 0, '1c7n'],
  // big-7 (2026-12-22): craft of 200 kg and more, built to launch-agency, operator and news pictures
  ['ds-eo', 'DS-EO', 'dimensions', 0, '14uf'],
  ['ds-sar', 'DS-SAR', 'dimensions', 0, '18cp'],
  ['khayyam', 'Khayyam', 'dimensions', 0, '156i'],
  ['arab-satellite-813', 'The Arab Satellite 813', 'dimensions', 0, '1foy'],
  // big-7 (2026-12-22): craft of 200 kg and more with no picture this project may use; forms
  ['gravitas', 'a large commercial demonstration satellite (Gravitas)', 'form', 1, '1gun'],
  ['prsc-s1', 'a Pakistani radar satellite (PRSC-S1)', 'form', 1, '1e73'],
  ['astrosat-1000', 'an Astrosat-1000 imaging satellite', 'form', 1, 'x6l js 2ph'],
  ['aist-2t', 'a Russian AIST-2T stereo imaging satellite', 'form', 1, '1fw5 1'],
  // big-2 (2026-12-22): CHASE to its overview paper's pictures (replaces the chase-form route)
  ['chase', 'CHASE (Xihe)', 'dimensions', 0, '121w'],
  ['okean-o', 'Okean-O', 'dimensions', 0, 'jyc'],
  ['helios-1', 'Helios 1', 'dimensions', 0, 'k1l'],
  // models-families-10: begin -- forge #174, the families' tenth pass; each number checked against its CelesTrak name in the catalogue of 2026-12-22
  // PRISMA (ASI; OHB Italia, 2019)
  ['prisma', 'PRISMA', 'renders', 0, 'y08'],
  // GOSAT-2 "IBUKI-2" (JAXA; Mitsubishi Electric, 2018): not the 2009 GOSAT
  ['gosat-2', 'GOSAT-2', 'dimensions', 0, 'xp4'],
  // ARIRANG-2 (KOMPSAT-2) (KARI; EADS Astrium, 2006): not KOMPSAT-3's bus
  ['kompsat-2', 'KOMPSAT-2', 'dimensions', 0, 'ml0'],
  // SARAL, SCATSAT 1 and HYSIS (ISRO's IMS-2 bus): each its own payload, so each its own file
  ['saral', 'SARAL', 'renders', 0, 'u5q'],
  ['scatsat-1', 'SCATSAT-1', 'renders', 0, 'w8u'],
  ['hysis', 'HySIS', 'renders', 0, 'xqf'],
  // EOS-04 (ISRO's RISAT-1A, 2022)
  ['eos-04', 'EOS-04', 'renders', 0, '13uw'],
  // Oceansat-2 (ISRO, 2009)
  ['oceansat-2', 'Oceansat-2', 'renders', 0, 'rq3'],
  // Cartosat-1 (IRS-P5, 2005)
  ['cartosat-1', 'Cartosat-1', 'renders', 0, 'm3t'],
  // Muon Space's Condor-M: FireSat (the protoflight and the first three) and SNC's Vindlér 2.0, each its own payload
  ['firesat', 'FireSat', 'renders', 0, '1ct4 53t d 4'],
  // MuSat-2 and MuSat-3 / VanZyl-2: GCAT gives both as Muon-built on Muon's bus (67 kg, 130 kg); no picture used, so a form
  ['muon-sat', 'a Muon satellite', 'form', 1, '19ln 482'],
  ['vindler', 'Vindlér 2.0', 'renders', 0, '1guc 2 2'],
  // Tianfu Dongpo 08/09/10 (CGSTL), GCAT's Jilin-1 GaoFen 03D-44/45/46 on the JL-1 bus, are in the jilin1-gf03 row above (models-families-10)
  // models-families-10: end
  // collection D5: end
  // GCAT bus JB-8 (Yaogan 9-25, maker CAST) and JB-8B (Yaogan 31, maker DFHZ), all 500 kg; Gunter yaogan-9.htm lists Yaogan 9, 16, 17, 20, 25, 31 on one page
  ['yaogan-jb8-form', 'a JB-8 ocean-surveillance satellite', 'form', 1, 's3h 1 1 204 1 1 6a 1 1 o4 1 1 6b 1 1 29j 1 1 3a7 1 3 4b 2 2 4f 2 1'],
  // GCAT maker SECM for all Yaogan 30-02..30-11 triplets (35 deg); Gunter yaogan-30-01.htm: one series 'CX 5', CAS small satellite centre (Gunter's 30-01..30-10 numbering = CelesTrak 30 02..30 11)
  ['yaogan-cx5-form', 'a CX-5 satellite', 'form', 1, 'x4x 1 1 29 1 1 1f 1 1 2f 1 1 zh 1 1 s1 1 1 11d 1 1 18u 1 1 c3 1 2 4j 2 1'],
  // Gunter: Yaogan 12, 21 (JB-10) and 14, 28 (JB-11) on the 'Phoenix-Eye-2 bus', CAST; GCAT JB-10/JB-11 maker CAST 2,700-3,000 kg; Yaogan 26 (GCAT JB-13?, Gunter JB-12, no bus named) a 3 t CAST optical craft of the same orbit class
  ['yaogan-phoenix-eye-2-form', 'a Phoenix-Eye-2 optical satellite', 'form', 1, 't83 am 1ge 63 ig'],
  // Yaogan 35, 36 and 39 objects whose GCAT maker is DFHZ (CAST's DFH Satellite Co.), each about 300 kg, 'Box + 2 Pan'; Wikipedia lists these 35-degree triplets as ELINT, makers CAST/SAST
  ['yaogan-cast-trio-form', 'a CAST Yaogan triplet member of about 300 kg', 'form', 1, '123y 3 2pm bf 5o 2 2 6i 1 2 50 2r 1 95 2 ac 4 232 4 7j 4 4b 4 2o 4 47 4 bg 2'],
  // Yaogan 35, 36 and 39 objects whose GCAT maker is SAST, and every Yaogan 43 (GCAT maker SAST for all), each about 300 kg, 'Box + 2 Pan'; Gunter gives Yaogan 43 about 300 kg
  ['yaogan-sast-trio-form', 'a SAST Yaogan triplet or group member of about 300 kg', 'form', 1, '1554 hf 2q 97 ac 236 7m 4h 2r 4b bj 1gs 1 1 1 1 1 1 1 1 db 1 1 1 1 1 ij 1 1'],
  // GCAT gives every Yaogan 32 (maker SECM?) and Yaogan 34 (DFHZ/SAST) the same 500 kg and 'Box + 2 Pan'; Gunter: Yaogan 34 optical, about 500 kg; 2023-048A: GCAT names it Yaogan 34-04, SAST, 500 kg, Box + 2 Pan, like the other Yaogan 34s
  ['yaogan-500kg-form', 'a Yaogan satellite of about 500 kg', 'form', 1, 'xoa 1 3mh sz 1 230 1o5 1h0'],
  // GCAT: maker DFHZ, bus YG40, 500 kg, 2.0 x 1.5 m, 4.0 m span for 40-01..40-03; Gunter lists 40-04 (24 Sep 2026, 2026-222) as the same series; 100823-100825 are named YAOGAN-40 04A-C by CelesTrak
  ['yaogan-40-form', 'a Yaogan-40 group satellite', 'form', 1, '18me 2 1 4p1 1 1 195 1 1 r7w 1 1'],
  // GCAT: Yaogan 47 1,500 kg, 3.0 x 2.0 m, 12 m span; Yaogan 50-01/02 1,500 kg, 4.0 x 2.0 m, 10 m span; Wikipedia 'SAR (presumed)' for both; 101149, 101520, 101715 named YAOGAN-50 03/04/05 by CelesTrak, Gunter lists 50-03 and 50-04 as the same series
  ['yaogan-radar-1500kg-form', 'a Yaogan radar-class satellite of about 1,500 kg', 'form', 1, '1fos cd l7 pfd ab 5f'],
  // GCAT: Yaogan 37 (DFHZ, 1,000 kg) and Yaogan 42-01/02 (SAST, 1,500 kg), all 2.5 x 2.5 m, 5 m span, 'Box + 2 Pan'; Gunter: 42 likely Earth observation, 37 unknown purpose
  ['yaogan-1t-form', 'a Yaogan satellite of 1,000 to 1,500 kg', 'form', 1, '16mk 37b 4i'],
  // GCAT: Yaogan 45 (SAST, bus FY-4?, 5,000 kg) and Yaogan 46 (CAST, YG46, 4,000 kg), both 5.0 x 2.5 m, 30 m span; Wikipedia/Gunter: both CZ-7A, ~7,500 km, 20 deg, role unknown
  ['yaogan-meo-form', 'a Yaogan satellite of 4 to 5 tonnes in a 7,500 km orbit', 'form', 1, '1el7 ku'],
  // GCAT bus Tianmu, maker TIANMU for all twenty; Gunter tianmu-1.htm lists 01-22 as one constellation by one contractor (Shenzhen Mofang); 2023-003C and 2023-003E: GCAT names them Tianmu-1 qixiang xingzou 01 and 02, maker TIANMU, the Tianmu bus
  ['tianmu-1-form', 'a GNSS radio-occultation smallsat of about 50 kg', 'form', 1, '16jj 2 n8 1 1 1 13j 1 1 1 yj 1 1 1 c 1 1 1 11 1 1 1'],
  // GCAT bus YH-2 for all twelve; Gunter yunhai-2.htm: identical satellites, two clusters of six
  ['yunhai-2', 'Yunhai-2', 'renders', 0, 'xvp 1 1 1 1 2 but 1 1 1 1 1'],
  // GCAT bus NX-1 maker DFHZ for all ten; Gunter zhongzi.htm lists 1-01..1-05 and 2-01..2-05 as one series by DFH Satellite Co.
  ['ningxia-1', 'Ningxia-1 (Zhongzi)', 'dimensions', 0, 'yjv 1 1 1 1 39n 1 1 1 1'],
  // GCAT bus YY-1 for all nine; Gunter yunyao-1-18.htm lists the whole Yunyao-1 series as one design
  ['yunyao-1', 'Yunyao-1', 'dimensions', 0, '19c6 1 1 3jc 1 1 1 1 1'],
  // GCAT 2025-103E = Beiyou-2/Tianyi-45, 2025-103F = Beiyou-3/Tianyi-46; Spacety's note: twin craft with the same payloads, photographed side by side
  ['tianyi-45-bupt', 'Tianyi-45 / Tianyi-46 (BUPT-2, BUPT-3)', 'dimensions', 0, '1df8 1'],
  // GCAT: 2B and 2C both made by Zhejiang University (ZJUNI), 30 kg, 0.3 m, same row values; 2A has another maker and size (held)
  ['tianping-2-zju', 'Tianping-2B / Tianping-2C', 'renders', 0, '148r 1'],
  // GCAT 2025-103A = Dizhi-1 / Tianyi-29; one-off craft
  ['tianyi-29-dizhi', 'Tianyi-29 (Dizhi-1)', 'dimensions', 0, '1df4'],
  // GCAT 2025-103B = Nankeda-1 / Tianyi-34 (12 m span = the electric-field antenna); one-off craft
  ['tianyi-34-sustech', 'Tianyi-34 (SUSTech-1)', 'dimensions', 0, '1df5'],
  // GCAT bus 'Yunhai-1' by SAST, 800 kg, 2.0 x 1.5 m for all four; Gunter lists 01-04 as one series; no picture of any of them found (Gunter's image is commented out on its page)
  ['yunhai-1-form', 'a SAST 800 kg environment satellite (Yunhai-1 form)', 'form', 1, 'wap 22q 776 38k'],
  // GCAT S54235 and S59343: SAST, SAST-3000, 1500 kg, 2.0 x 1.5 m; no picture found
  ['yunhai-3-form', 'a SAST-3000 satellite (Yunhai-3 form)', 'form', 1, '15uj 3xw'],
  // GCAT 2025-103C = Nanchang hangkong 1 / Tianyi-35; one-off craft
  ['tianyi-35-nchu', 'Tianyi-35 (NCHU-1)', 'dimensions', 0, '1df6'],
  // GCAT 2025-103D = Nanchang hangkong 2 / Tianyi-42 (300 kg ?); Spacety: TY42 = Shenqi-2, the C-band SAR craft
  ['tianyi-42-shenqi', 'Tianyi-42 (Shenqi-2)', 'dimensions', 0, '1df7'],
  // GCAT: the COSPAR 'A' craft of each SJ-6 pair (2004-035A, 2006-046A, 2008-053A, 2010-051A, 2021-122A) are SAST, bus 'FY-1?', 1000 kg, 1.4/1.4/8.6 m; Gunter sj-6.htm gives the 1000 kg craft the FY-1 bus (it labels them 'B', same COSPAR ids). SJ-12 (36596, 2010-027A) has the identical GCAT entry (SAST, FY-1?, 1000 kg, 1.4/1.4/8.6 m) and is routed on that entry only.
  ['shijian-6-large', 'Shijian-6 (large craft of the pair)', 'renders', 0, 'lx9 uc 30f 2gk g7 9v2'],
  // GCAT: 2004-035B, 2006-046B, 2008-053B, 2010-051B are DFH/DFHZ, bus CAST-968, 350 kg, 1.0/1.0/4.0 m; Gunter sj-6.htm: CAST968 platform for the 350 kg craft.
  ['shijian-6-small', 'Shijian-6 (small CAST968 craft of the pair)', 'renders', 0, 'lxa uc 30f 2wr'],
  // the one craft of the render; GCAT 2005-024A SAST FY-1? 1000 kg 1.4/1.4/8.6 m
  ['shijian-7', 'Shijian-7', 'renders', 0, 'm69'],
  // the one craft of the render; GCAT 2004-012A DFH/HARB bus SY 204 kg
  ['shiyan-1', 'Shiyan-1 (Tansuo-1)', 'renders', 0, 'lrw'],
  // Gunter sy-3.htm treats SY-3 and SY-4 as one design (2 fixed arrays, 204 kg); GCAT both HARB bus SY 200-237 kg 1.0/1.0/3.0 m
  ['shiyan-3', 'Shiyan-3 / Shiyan-4', 'renders', 0, 'psp 3gy'],
  // GCAT: all SECM bus 'CX', 88-100 kg, 0.5 m box; Gunter cx-1.htm and cx-3.htm describe CX-1 and CX-3 in the same words (CAS store-and-forward mini comsat)
  ['chuangxin-1', 'Chuangxin-1 (CX-1)', 'dimensions', 0, 'lne 45c 3gw zj ps'],
  // the one craft; Gunter sj-9a.htm CAST-2000, ~790 kg; GCAT 2012-056A SAST CAST-2000 800 kg
  ['shijian-9a', 'Shijian-9A', 'renders', 0, 'tzg'],
  // the one craft; Gunter sj-9b.htm CAST-100 260 kg LWIR camera; GCAT 2012-056B DFHZ CAST-100
  ['shijian-9b', 'Shijian-9B', 'renders', 0, 'tzh'],
  // the one craft; Gunter sy-5.htm CAST1000 700 kg one array; GCAT 2013-068A 'CAST-3000?' 700 kg 'Box + 1 Pan'
  ['shiyan-5', 'Shiyan-5 (Tansuo-5)', 'renders', 0, 'ufz'],
  // GCAT: both SISE bus SJ-16 2000 kg 4.0/2.0/10.0 m; Gunter sj-16.htm one page for 16-01 and 16-02
  ['shijian-16', 'Shijian-16', 'renders', 0, 'uda 1r8'],
  // GCAT: all three DFHS (CAS Microsat) bus SW6; Gunter sy-6.htm one series page
  ['shiyan-6', 'Shiyan-6', 'renders', 0, 'xq7 1no 1ru'],
  // the one craft of the image
  ['shiyan-33', 'Shiyan-33', 'dimensions', 0, '1gs5'],
  // no picture of any; all LEO test craft of 300-1000 kg listed as box + 2 panels with 1.0-2.5 m bodies and 2.5-5 m spans (GCAT); makers SAST, CAST/DFH, CAS Microsat (GCAT, Gunter)
  ['cn-leo-test-sat-form', 'a Chinese experimental satellite of 300 to 1,000 kg', 'form', 1, 'u94 2 8ao vo 5nf 1 1 26 xz 4q3 1 2l go 1 1 188 1 pob'],
  // no picture of any; GCAT gives all five 2.5 m long, 2.5 m across, 5.0 m span, 'Box + 2 Pan' (500-2000 kg)
  ['cn-leo-large-test-sat-form', 'a large Chinese experimental satellite', 'form', 1, '15ty dh 1 7r9 d5'],
  // no picture of any; all large high-orbit (GEO / HEO) test craft listed as box + 2 panels, 1150-5000 kg (GCAT, Gunter)
  ['cn-high-orbit-test-sat-form', 'a Chinese high-orbit experimental satellite', 'form', 1, '10x7 133 tj 1 3ik 86o'],
  // no picture of any; GCAT gives all ~100 kg, 1.0 m long, 0.5 m across, 2.0 m span
  ['cn-microsat-100kg-form', 'a Chinese experimental microsatellite of about 100 kg', 'form', 1, '15ci 82 oc ut wy'],
  // no picture of any; GCAT gives all 80 kg, 1.5/1.5 m, 8.0 m span, 'Box+panels'
  ['cn-smallsat-80kg-widewing-form', 'a Chinese experimental smallsat of about 80 kg', 'form', 1, '1996 1 1 5ym 1'],
  // one launch of six identical-listed craft: GCAT CAST bus SW27 300 kg 0.3/3.0/10.0 m 'Box+pan'; Gunter sy-27.htm one page
  ['shiyan-27-form', 'a Shiyan-27 group satellite', 'form', 1, '1d2n 1 1 1 1 1'],
  // no picture of either from a usable source; the pair, same maker, bus and size (GCAT)
  ['hj-1-form', 'an HJ-1 environment satellite', 'form', 1, 'ppk 1'],
  // the optical pair of CAST's render
  ['hj-2ab', 'HJ-2A / HJ-2B', 'renders', 0, 'zv2 1'],
  // no picture of either from a usable source; the S-band radar pair (CAST, China Daily)
  ['hj-2-sar-form', 'an HJ-2E / HJ-2F radar satellite', 'form', 1, '15oz 2os'],
  // no picture of any from a usable source; one CAST series (GCAT: same maker, bus, size)
  ['zy-3-form', 'a Ziyuan-3 stereo mapping satellite', 'form', 1, 'w2c 3dr gco'],
  // the one craft of CAST's render
  ['zy-1-02c', 'Ziyuan-1 02C', 'renders', 0, 'tcm'],
  // the one craft of CAST's render
  ['zy-1-02d', 'Ziyuan-1 02D', 'renders', 0, 'ycw'],
  // the one craft of CAST's render
  ['zy-1-02e', 'Ziyuan-1 02E', 'renders', 0, '12xt'],
  // the one craft
  ['aso-s', 'ASO-S (Kuafu-1)', 'dimensions', 0, '15ot'],
  // no deployed picture from a usable source; OVS-2 and OVS-3 (GCAT: the 2019 group's 03E) share the OVS-1 bus and size
  ['zhuhai-1-ovs-form', 'a Zhuhai-1 video satellite', 'form', 1, 'xio uj'],
  // no deployed picture from a usable source; the OHS craft of 2018 and 2019 share the OHS-1 bus and size (GCAT)
  ['zhuhai-1-ohs-form', 'a Zhuhai-1 hyperspectral satellite', 'form', 1, 'xip uf 2'],
  // no picture from a usable source; the pair share bus and size (GCAT)
  ['xingyun-2-form', 'a Xingyun-2 IoT test satellite', 'form', 1, 'z6q 1'],
  // no picture from a usable source
  ['hongyan-1-form', 'a Hongyan constellation test satellite', 'form', 1, 'xvu'],
  // no picture from a usable source; the pair share maker and size (GCAT)
  ['guangchuan-form', 'a Guangchuan laser-relay satellite', 'form', 1, '1bxb 1'],
  // no picture from a usable source; the five share bus and size (GCAT)
  ['head-3-form', 'a HEAD-3 AIS satellite', 'form', 1, '18gq 1 1 1 1'],
  // the one craft
  ['luojia-1', 'Luojia-1 01', 'renders', 0, 'xjx'],
  // no picture from a usable source
  ['taijing-2-form', 'a MinoSpace MN50 optical satellite', 'form', 1, '19dw'],
  // no picture from a usable source; 2025-108B: GCAT names it Taijing-3 04, MN200 bus, 350 kg, like 58822
  ['taijing-3-form', 'a MinoSpace MN200 optical satellite', 'form', 1, '19dy 42a'],
  // no picture from a usable source
  ['taijing-4-form', 'a MinoSpace radar satellite', 'form', 1, '19dz'],
  // no picture from a usable source
  ['tiankun-2-form', 'a CASIC Tiankun small satellite', 'form', 1, '148m'],
  // no picture from a usable source
  ['pujiang-2-form', 'a SAST remote-sensing satellite', 'form', 1, '148n'],
  // no picture from a usable source; GCAT names this number Jinan Kechuang, the ZX-2A craft
  ['zhixing-2a-form', 'a Zhixing 50 kg cube satellite', 'form', 1, '19gq'],
  // no picture from a usable source; GCAT: Hope-OSCAR-68, XW-1
  ['xw-1-form', 'an amateur radio microsatellite', 'form', 1, 'rve'],
  // the one craft
  ['xw-3', 'XW-3 (CAS-9)', 'renders', 0, '12xu'],
  // the one craft
  ['cfosat', 'CFOSAT', 'renders', 0, 'xou'],
  // no picture from a usable source; the four share bus and size (GCAT)
  ['lkw-form', 'an LKW land-survey satellite', 'form', 1, 'x7e 1a 1u 2i'],
  // no picture from a usable source; GCAT names 2024-094A to D Beijing-3C 01 to 04, one bus and size
  ['beijing-3c-form', 'a Beijing-3C imaging satellite', 'form', 1, '1a59 1 1 1'],
  // no picture from a usable source; the four share bus and size (GCAT)
  ['tianhui-5-form', 'a Tianhui-5 mapping satellite', 'form', 1, '18wn 2 1ju 1'],
  // no picture from a usable source; the pair share bus and size (GCAT)
  ['tianhui-4-form', 'a Tianhui-4 satellite', 'form', 1, '130s 1'],
  // no picture from a usable source; the five share bus and size (GCAT)
  ['gjz-form', 'a HIT flat-bus laser satellite', 'form', 1, '1c2a 1 1 1 1'],
  // no picture from a usable source; GCAT gives all five the same 300 kg, 2.5 / 0.8 / 2.5 m, Box + 2 Pan
  ['cn-flat-test-sat-form', 'a flat communication test satellite', 'form', 1, '11w8 2 2s3 7b0 1'],
  // no picture from a usable source; the four share bus and size (GCAT)
  ['tianping-3-form', 'a Tianping-3 calibration satellite', 'form', 1, '1bji 1 1 1eg'],
  // no picture from a usable source; GCAT gives the three one maker and size
  ['spark-form', 'an SECM 2016 small imaging satellite', 'form', 1, 'wbv 1 1'],
  // no picture from a usable source; the pair share bus and size (GCAT)
  ['lt-1-sar-form', 'an L-band radar satellite', 'form', 1, '13kk ey'],
  // no picture from a usable source; GCAT gives Daqi-1 and Daqi-2 one bus and size
  ['daqi-form', 'an atmospheric-monitoring satellite', 'form', 1, '14bl cqf'],
  // no picture from a usable source; the pair share bus and size (GCAT)
  ['chutian-2-form', 'a CASIC Chutian small satellite', 'form', 1, '1f8p 1'],
  // no picture from a usable source; the pair share bus and size (GCAT)
  ['xingchi-1-form', 'a MinoSpace MN35 small satellite', 'form', 1, '194w 2'],
  // no picture from a usable source; the pair share maker and size (GCAT)
  ['jiaotong-vdes-form', 'a maritime VHF data-exchange satellite', 'form', 1, '1fmp 1'],
  // no picture from a usable source; the pair share bus and size (GCAT)
  ['aomen-kexue-1-form', 'a geomagnetic survey satellite', 'form', 1, '17rv 1'],
  // no picture from a usable source
  ['zy-2c-form', 'a CAST ZY-2 imaging satellite', 'form', 1, 'lyu'],
  // no picture from a usable source
  ['tansat-form', 'a carbon-dioxide monitoring satellite', 'form', 1, 'wbu'],
  // no picture from a usable source
  ['sdgsat-1-form', 'a CAS Earth-science satellite', 'form', 1, '123v'],
  // no picture from a usable source
  ['hongyun-1-form', 'a broadband test satellite', 'form', 1, 'xun'],
  // no picture from a usable source
  ['taiji-1-form', 'a gravitational-wave technology test satellite', 'form', 1, 'yco'],
  // no picture from a usable source
  ['yinhe-1-form', 'a broadband test satellite', 'form', 1, 'yqo'],
  // no picture from a usable source
  // no picture from a usable source
  ['haishao-1-form', 'an ocean-observation satellite', 'form', 1, '1bzi'],
  // no picture from a usable source
  ['goumang-form', 'a carbon-monitoring satellite', 'form', 1, '155u'],
  // no picture from a usable source
  ['beijing-3b-form', 'a large commercial imaging satellite', 'form', 1, '15cj'],
  // no picture from a usable source; GCAT gives all six 2.5 to 11 kg boxes of 0.1 to 0.3 m with no wings
  ['cn-pico-box-form', 'a Chinese picosatellite', 'form', 1, 'soe 1 2vx 1qt 32 33s'],
  // no picture from a usable source; GCAT gives all five about 50 kg, 0.5 m long, 0.3 to 0.5 m across, about 1 m span; PAYLOAD B (2021-076): GCAT gives a 50 kg CAST test satellite, 0.5 / 0.5 / 1.0 m, Box + 2 Pan
  ['cn-smallsat-50kg-form', 'a 50 kg Chinese smallsat', 'form', 1, '11w9 7aa v8 1 4tv 1'],
  // no picture from a usable source
  ['beijing-1-form', 'a DMC microsatellite', 'form', 1, 'mai'],
  // no picture from a usable source
  ['longjiang-3-form', 'a HIT small satellite', 'form', 1, '17vu'],
  // no picture from a usable source
  ['qiankun-1-form', 'a flat-box small satellite', 'form', 1, '18b2'],
  // no picture from a usable source
  ['dear-5-form', 'a 300 kg commercial satellite', 'form', 1, '1fr2'],
  // no picture from a usable source; YUXING-3 06 (2026-052): GCAT gives a 50 kg MOFANG YX3 box (its 1.5 / 1.0 / 1.5 m reads as a placeholder for a 50 kg craft), so it takes this 40 to 50 kg cube form
  ['shikongxing-form', 'a 40 kg cube satellite', 'form', 1, '1epc 1x3'],
  // no picture from a usable source
  ['naxing-3-form', 'a university nanosatellite', 'form', 1, '1ab1'],
  // no picture from a usable source; GCAT names 2021-091D JTSY
  ['jtsy-form', 'a 100 kg test satellite', 'form', 1, '121y'],
  // no picture from a usable source; GCAT names 2023-189A Tianyan-16
  ['tianyan-16-form', 'an MN50-bus satellite', 'form', 1, '1952'],
  // no picture from a usable source
  ['lingqiao-form', 'a university communications test satellite', 'form', 1, 'uyw'],
  // no picture from a usable source
  ['bnu-1-form', 'a 16 kg university smallsat', 'form', 1, 'ycx'],
  // no picture from a usable source
  ['taurus-1-form', 'a 3U cubesat with a drag sail', 'form', 1, 'ycy'],
  // no picture from a usable source
  ['beijing-3-form', 'a large commercial imaging satellite', 'form', 1, '11or'],
  // no picture from a usable source
  ['tianping-2a-form', 'a calibration smallsat', 'form', 1, '148p'],
  // no picture from a usable source
  ['xingyun-vdes-form', 'a maritime data satellite', 'form', 1, '164c'],
  // no picture from a usable source
  ['enshi-form', 'a 10 kg cubesat', 'form', 1, '1e4i'],
  // no picture from a usable source
  ['yinhe-8-form', 'a flat-panel broadband test satellite', 'form', 1, '18b4'],
  // no picture from a usable source
  ['hongkou-fuxing-form', 'a 100 kg broadband smallsat', 'form', 1, '18b6'],
  // no picture from a usable source
  ['cx-26-form', 'a 10 tonne satellite of unstated role', 'form', 1, '1hzo'],
  // no picture from a usable source; GCAT names 68412 on the IMICAS Qingzhou bus (its catalogue name is XINZHENGCHENG-01)
  ['qingzhou-proto-form', 'a cargo-spacecraft prototype', 'form', 1, '1gsc'],
  // no picture from a usable source
  ['xzc-01-form', 'a 100 kg drum-shaped test satellite', 'form', 1, '1gse'],
  // no picture from a usable source; GCAT does not name its maker
  ['tianshi-01-form', 'a 100 kg box satellite', 'form', 1, '1gsf'],
  // no picture from a usable source; GCAT names 2024-110A TEE-01B, CGSTL, JL1GF4 bus
  ['tee-01b-form', 'a 112 kg test satellite', 'form', 1, '1ab0'],
  // no picture from a usable source; GCAT names them Qianfan DTC 01 (SECM) and Zhongguo Yidong 02 (GalaxySpace), both 300 kg, 0.3 / 3.0 / 10 m, Box+pan
  ['dtc-test-form', 'a direct-to-cell test satellite', 'form', 1, '1hls 1'],
  // no picture from a usable source; GCAT names 2023-005C the Apstar 6E PKM, CAST YT-PKM
  ['yt-pkm-form', 'a kick stage', 'form', 1, '16s7'],
  // the public catalogue names say only that these objects belong to a Yaogan launch; GCAT has no entry for them, so the form makes no claim on maker, size or role
  ['yaogan-military-form', 'a Chinese military satellite', 'form', 1, '261r 1 1 1 1 2 3i 1 1 6d 1 1 3d 1 1 1 1 1'],
  // models/cn-gov (familyroutes): end
];

// collection D3 (models/layers-1, 21 Dec 2026): SPENT STAGES BY CATALOGUE NUMBER, the same form with a sixth field, 1: the route is a rocket
// stage (build 'stage', klass rocket) in the app's axes. Each list is every rocket body of that name in orbit in CelesTrak's satellite
// catalogue of 20 Dec 2026 (decayed objects left out) that the stage's row in registry/models.yaml describes; tests/test_stages_d3.mjs holds
// them. ONE NAME, TWO STAGES: ARIANE 5 R/B and DELTA 4 R/B are split by flight, and a number on neither list keeps the generic stage.
export const STAGES = [
  // ARIANE 5 R/B launched from 16 Nov 2005 (the first ECA in service), less the storable EPS stages of the GS flights (21 Dec 2005, 21 Dec 2007, 12 Feb 2009) and of the ES flights (ATV, Galileo), which keep the generic stage
  ['ariane5-esca', 'an Ariane 5 ESC-A upper stage', 'dimensions', 0, 'maw 18 61 32 67 44 vx e9 jt 6h 15 d6 80 2r 3c 56 151 mq 57 2i 2j cq 4j 2e ag 1m 3k 5x 4q y ei 64 59 12 5x 17 18 3u h 7n 30 eq 3h 1p 7t 1e 1x 3y 1u 2g 7r 22 5u 4c 1a 32 15 kr 1d 22 3s 68 2q a0 k 4r e6 3y 91 6b 63 o4 29q 7p vd 1vu nw r7 13s sv', 1],
  // DELTA 4 R/B of the Medium and Medium+(4,2) flights (Wikipedia 'Delta Cryogenic Second Stage' and the lists of Delta IV launches)
  ['dcss-4m', 'a Delta IV second stage (4 m)', 'dimensions', 0, 'l9f 3t 54 zk 2m 4te pk 4u wg u0 jg 5s a0 c1 xn', 1],
  // DELTA 4 R/B and DELTA 4H R/B of the Heavy and Medium+(5,x) flights (the same lists)
  ['dcss-5m', 'a Delta IV second stage (5 m)', 'dimensions', 0, 'm0y 2vy xf 20q v8 na cq hs 1v4 4d1 7ly 1te', 1],
  // CZ-3A, CZ-3B and CZ-3C R/B, the H-18 third stage; one launched after this catalogue copy keeps the generic stage until the table is refreshed
  ['cz3-stage3', 'a Long March 3B third stage', 'dimensions', 0, 'jlp 368 7ft 8d 17f fp tw cf 3t b6 5h 6f 3k gf s4 1k 2ob 299 2nb 6a i4 1m4 bh ni 1wb 33 ge 7y 4j 3u ev 7l 1y0 pku', 1],
  ['cz3-stage3', 'a Long March 3A third stage', 'dimensions', 0, 'kcv 31h 2f8 30x ih 1se tn 1l5', 1],
  ['cz3-stage3', 'a Long March 3C third stage', 'dimensions', 0, 'qu4 15w on 1df 290 1jp 9x gef', 1],
  // SL-6 R/B(2): the Molniya's fourth stage
  ['molniya-blok-l', 'a Molniya fourth stage (Blok L, ML or 2BL)', 'dimensions', 0, '1c8 7d 3l 37w tr 74 4r 62 1gv 4o 1u c 8u cw 3j 3 lc 15 l 4x 69 21 88 43 35 24 1n f 27 3l g8 f 86 gt 2q 5o 3h 1b 2d 2c 8e 95 10 28 60 3n 8x 3y 2d 1u 1x 39 lh gm 4z 1u gw 1i 58 b ej 7e 1v 18 bf 26 6e kw b 1d 2b bo 5s 6t au 1m i3 d0 13 t3 5f 2hc 2no 3g2', 1],
  // IUS R/B(1)
  ['ius-stage1', 'an Inertial Upper Stage first stage', 'dimensions', 0, 'as3 17p fy 2nb bp 2q 80 dj 2g jp 4m e5 v6 4x v9 pw 5h dm ek zi', 1],
  // IUS R/B(2) and TITAN 34D IUS R/B(2)
  ['ius-stage2', 'an Inertial Upper Stage second stage', 'dimensions', 0, 'aiz 93 17r fy 2nb a3 1m 2q 6f 1l dj 2g jp 4m e5 v6 4x v9 pw 5h dm ek zi', 1],
  // TITAN 3A, 3C and 34D TRANSTAGE R/B
  ['titan-transtage', 'a Titan III Transtage', 'dimensions', 0, 'rt 9y e0 9z c6 32 2q bs 3w 78 7c is fx ao 7d v6 9o x4 6j 4n q1 43 q4 5p 81 3g 1r 8t bz fl 4d 184 72 ej 2ey p6 dp 66 mzn', 1],
  // BLOCK DM-SL R/B: Sea Launch's Blok DM, drawn as Proton's (its name says so)
  ['blok-dm', "a Blok DM-SL upper stage (Sea Launch's Blok DM, drawn as Proton's)", 'dimensions', 0, 'jsu 7o ea 7l 11 j0 ak t 2q 55 6b 7a i 73 10 32 5b 35 4r 284 f7 74 4p 13u 100 1bi f0 ax 7j kx v6 33c 71m 14x 9gb', 1],
  // BREEZE-KM R/B: Rockot's Briz-KM, drawn as the Briz-M's core, the same central block (its name says so)
  ['breezem-core', "a Briz-KM upper stage (drawn as the Briz-M's core, the same central block)", 'dimensions', 0, 'tw1 8z 5c 6i 7q 8c do a7 bh 6s 12m d0 8s l8', 1],
  // collection D4 (models/layers-5, 22 Dec 2026): begin -- the same form; lists from CelesTrak's satellite catalogue of 20 Dec 2026, decayed objects left out; tests/test_stages_d4.mjs holds them
  // ELECTRON KICK STAGE R/B: Electron's kick stage, Curie engine (the Photon-based stages fly under other names)
  ['electron-kick', 'an Electron kick stage', 'dimensions', 0, 'yfw uc 18z 4fx 6y im 5o 1ao 159 8d ol 8y 90 1v 8a dr 9b me nw 8x eh 7r 2r 1h 111 bt 53 ip g6 rw 18z el nkd 8v 55 2b bw 3k 3n 4i', 1],
  // ARIANE 5 R/B of the G, G+, GS and ES flights: every ARIANE 5 R/B in orbit that is not on the ESC-A list above, the storable EPS stage in its equipment bay
  ['ariane5-eps', 'an Ariane 5 EPS storable upper stage with its equipment bay', 'dimensions', 0, 'k1y 3c aq 38 31 ii 23 1c 5q 38 36 68 5t 3c 80 2r r 2ok 11x 699 x8 e5', 1],
  // PEGASUS R/B, the one rocket body of each flight in orbit: the Orion 38 third stage with its avionics section (PEGASUS R/B(2) and HAPS R/B keep the generic stage: which stage each is was not settled)
  ['pegasus-stage3', 'a Pegasus third stage (Orion 38)', 'dimensions', 0, 'hcr 44 cz ca 7f d3 hn g9 1j mm 57 mh 7t 3o 23 v8 1si 5fy nb 46v jf0', 1],
  // CZ-6A R/B: the Long March 6A second stage
  ['cz6a-stage2', 'a Long March 6A second stage', 'dimensions', 0, '148o 1lw 2rv 4 a5 vs o6 53 wl ij fq ma 8t a6 ip 7k 8s 7l 6d p7 d8 l7 cw by 8l bm nfb i3 8y ab 5f', 1],
  // CZ-8A R/B: the 3.35 m Long March 8A second stage
  ['cz8a-stage2', 'a Long March 8A second stage', 'dimensions', 0, '1clg 1lk 7a j6 pk 8x 5j ja 1c2 new gc ay 6f', 1],
  // CZ-8 R/B: the Long March 8 flies the Long March 3A/3B/3C third stage as its second stage (Wikipedia 'Long March 8'), so it wears that stage's file
  ['cz3-stage3', 'a Long March 8 second stage (the Long March 3B third stage it reuses)', 'dimensions', 0, '19ql 30c 485 d0 89', 1],
  // THOR ABLESTAR R/B: the Able-Star second stage
  ['thor-ablestar', 'a Thor Able-Star second stage (Able-Star)', 'dimensions', 0, '1b c 1n 2e 6r 66 y 5a 1o d7 28', 1],
  // collection D4: end
  // collection D5 (models/layers-6, 22 Dec 2026): begin -- the same form; lists from CelesTrak's satellite catalogue of 20 Dec 2026, decayed objects left out, each number
  // matched to its stage by GCAT (satcat.tsv of 2026-12-20: Name, PLName, Bus); tests/test_stages_d5.mjs holds them, and no number is on two lists
  // DELTA 2 R/B(2) and DELTA 2 R/B(2) [PAM-D] that GCAT names 'Star 48B': the Delta II third stage (the four Star 37FM flights keep the generic stage)
  ['star48b-pamd', 'a Delta II third stage (Star 48B, PAM-D)', 'dimensions', 0, 'gy6 2d 1b 27 kq 2n hb 3l g 2l lf j 3x 92 68 58 p x 1pq m f2 3i 9y a8 24o 6u 1n7', 1],
  // DELTA 1 R/B and R/B(1), THOR DELTA 1 R/B, that GCAT names 'Delta SSPU DSV-3P-4' (bus Delta/TR-201): the Delta-P second stage of the 2000 and 3000 series
  ['delta-p-stage', 'a Delta-P second stage (TR-201)', 'dimensions', 0, '5vk 3b 5v v1 k3 7o 2a 47 5f r 57 2h 1r 2q iy yt op 7l 19 100', 1],
  // DELTA 1 R/B and R/B(1) that GCAT names 'Delta SSPS AJ10-118K': the Delta K, the stage the Delta II flies as its second stage, so it wears that file
  ['delta2-stage', "a Delta 3920 / 5920 second stage (Delta K, drawn as the Delta II's)", 'dimensions', 0, 'bqa 3y9', 1],
  // DELTA 1 R/B and R/B(2) that GCAT names Altair X-248 or Altair 2 X-258: the third stage of the Thor-Delta and Delta A to E
  ['altair-x258', 'an Altair third stage (Thor-Delta)', 'dimensions', 0, '1e 83 4u 1o 4j 3g 39 9f 37 88 72 35 9g 69 2p', 1],
  // DELTA 1 R/B, R/B(2) and THOR DELTA 1 R/B that GCAT names FW4D: the FW-4D third stage
  ['fw4d', 'an FW-4D third stage (Delta)', 'dimensions', 0, '1qs 3y 6p ax 1m g0 2p 117', 1],
  // DELTA 1 R/B(2) and R/B(3) that GCAT names Star 37E: the TE-M-364-4 third stage (the Star 37C, 37D and 37N ones keep the generic stage)
  ['star37e', 'a Star 37E third stage (Delta)', 'dimensions', 0, '69y 42n 1dt 5g 1o1', 1],
  // CZ-12 R/B: the Long March 12 second stage (CZ-12B R/B, another rocket, keeps the generic stage)
  ['cz12-stage2', 'a Long March 12 second stage', 'dimensions', 0, '1bzf 29c 10a hz cv 1ky nr4 9y 77 9n 9o', 1],
];
