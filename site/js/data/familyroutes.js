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
  ['cast2000-form', 'a CAST2000 satellite', 'form', 1, 'oaq 1ic 21e m tb fp z 13x bq hp p o wb b2z 3 8ud'],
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
  ['strela-3', 'Strela-3', 'dimensions', 0, 'kvk 1 bb 1 b7 1 fa 1 3hy 1 1 1ym 2 2ht'],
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
  ['persona', 'a Persona-class reconnaissance satellite', 'form', 1, 'u89 16a'],
  // models-milcom-8: COSMOS 2523 (GCAT 'Naprazheniye No. 1?', 47 kg, 0.4 x 0.2 m box), released from COSMOS 2521. No picture: a form at GCAT's size (kind: illustrative)
  ['naprazheniye', 'a small released inspector craft', 'form', 1, 'x62'],
  // models-milcom-8: the Lotos subsatellites (GCAT 'Lotos subsat 1/2', about 10 kg, 0.3 x 0.2 m): COSMOS 2566 and 2571. No picture: a form at GCAT's size (kind: illustrative)
  ['lotos-subsat', 'a Lotos subsatellite', 'form', 1, '15yn 2x9'],
  // models-milcom-8: Mozhaets-6 (GCAT: NPO PM, about 20 kg, 0.3 x 0.1 m, bus 'Cubesat?'): COSMOS 2595. No picture: a form at GCAT's size (kind: illustrative)
  ['mozhaets-6', 'a Mozhaets training satellite', 'form', 1, '1elx'],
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
  ['nivelir', 'an illustrative Nivelir inspector', 'form', 1, 'vaj 2zh'],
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
  ['dmc3', 'DMC3 (TripleSat)', 'dimensions', 0, 'vez 1 1'],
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
  // GCAT gives every Yaogan 32 (maker SECM?) and Yaogan 34 (DFHZ/SAST) the same 500 kg and 'Box + 2 Pan'; Gunter: Yaogan 34 optical, about 500 kg
  ['yaogan-500kg-form', 'a Yaogan satellite of about 500 kg', 'form', 1, 'xoa 1 3mh sz 1 230 1o5'],
  // GCAT: maker DFHZ, bus YG40, 500 kg, 2.0 x 1.5 m, 4.0 m span for 40-01..40-03; Gunter lists 40-04 (24 Sep 2026, 2026-222) as the same series; 100823-100825 are named YAOGAN-40 04A-C by CelesTrak
  ['yaogan-40-form', 'a Yaogan-40 group satellite', 'form', 1, '18me 2 1 4p1 1 1 195 1 1 r7w 1 1'],
  // GCAT: Yaogan 47 1,500 kg, 3.0 x 2.0 m, 12 m span; Yaogan 50-01/02 1,500 kg, 4.0 x 2.0 m, 10 m span; Wikipedia 'SAR (presumed)' for both; 101149, 101520, 101715 named YAOGAN-50 03/04/05 by CelesTrak, Gunter lists 50-03 and 50-04 as the same series
  ['yaogan-radar-1500kg-form', 'a Yaogan radar-class satellite of about 1,500 kg', 'form', 1, '1fos cd l7 pfd ab 5f'],
  // GCAT: Yaogan 37 (DFHZ, 1,000 kg) and Yaogan 42-01/02 (SAST, 1,500 kg), all 2.5 x 2.5 m, 5 m span, 'Box + 2 Pan'; Gunter: 42 likely Earth observation, 37 unknown purpose
  ['yaogan-1t-form', 'a Yaogan satellite of 1,000 to 1,500 kg', 'form', 1, '16mk 37b 4i'],
  // GCAT: Yaogan 45 (SAST, bus FY-4?, 5,000 kg) and Yaogan 46 (CAST, YG46, 4,000 kg), both 5.0 x 2.5 m, 30 m span; Wikipedia/Gunter: both CZ-7A, ~7,500 km, 20 deg, role unknown
  ['yaogan-meo-form', 'a Yaogan satellite of 4 to 5 tonnes in a 7,500 km orbit', 'form', 1, '1el7 ku'],
  // GCAT bus Tianmu, maker TIANMU for all twenty; Gunter tianmu-1.htm lists 01-22 as one constellation by one contractor (Shenzhen Mofang)
  ['tianmu-1-form', 'a GNSS radio-occultation smallsat of about 50 kg', 'form', 1, '176t 1 1 1 13j 1 1 1 yj 1 1 1 c 1 1 1 11 1 1 1'],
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
  // no picture from a usable source
  ['taijing-3-form', 'a MinoSpace MN200 optical satellite', 'form', 1, '19dy'],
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
  // collection D5: end
  // collection D6 (models/layers-8, 22 Dec 2026): begin -- the same form; the `visual` layer's rocket bodies that wore the generic stage and their siblings;
  // lists from CelesTrak's satellite catalogue of 20 Dec 2026 (decayed objects left out, and the numbers GCAT has reentered), each number matched to its
  // stage by GCAT (satcat.tsv of 2026-12-20: Name, PLName, Bus); tests/test_stages_d6.mjs holds them, and no number is on two lists
  // ARIANE 40, 42L, 42P, 44L, 44LP, 44P R/B and their '+' and '+3' forms, and IDEFIX & ARIANE 42P R/B (the stage that carried the IDEFIX microsatellites), that GCAT names Ariane H10, H10+ or H10-3: the Ariane 4 third stage with its equipment bay (the Ariane 2 and 3 H10 under another equipment bay, and the H8 of Ariane 1, keep the generic stage)
  ['ariane4-h10', 'an Ariane 4 third stage (H10) with its equipment bay', 'dimensions', 0, 'f6x dd 42 3j 7m e2 ar 39 2g 7c g0 1y 2x 2b 5y 1e o 9d n 1b t y g t g y 29 j 2c jk 6m a9 jy 39 5n 59 2 2t 2x 5p b2 3f 52', 1],
  // ATLAS AGENA D R/B, ATLAS AGENA R/B, THOR AGENA D R/B, THORAD AGENA D R/B, TITAN 34B AGENA D R/B, TITAN 34B AGENA R/B and TITAN 34B R/B that GCAT names Agena D (the Agena B, a payload GCAT finds under THOR AGENA D R/B and an apogee motor under ATLAS AGENA R/B(2) keep the generic stage)
  ['agena-d', 'an Agena D upper stage', 'dimensions', 0, 'kd 2a 3j 8f oz 33 3w by l 1q rc 7f 5s 40 f3 hd hr 122 7o p8 b3 13e 131 9s 1ds rh 8w 1ig 7xi 1 1', 1],
  // TITAN 4B R/B that GCAT names 'Titan 4B-nn Stage 2': the Titan IV core's second stage (GCAT has the TITAN 4 and 4A R/B second stages reentered)
  ['titan4-stage2', 'a Titan IV core second stage', 'dimensions', 0, 'kfe 1od', 1],
  // TITAN 4, 401 and 4B CENTAUR R/B that GCAT names Centaur T: the Titan IV Centaur
  ['centaur-t', 'a Titan IV Centaur upper stage (Centaur T)', 'dimensions', 0, 'hql 76 8x 16 2v 100 94 c ag rj cl f3 6a', 1],
  // GSLV R/B that GCAT names CUS15: the GSLV Mk II cryogenic upper stage
  ['gslv-cus', 'a GSLV Mk II cryogenic upper stage (CUS)', 'dimensions', 0, '17so 1pz 2z8 1p7 rfm h9', 1],
  // GSLV R/B and LVM3 R/B that GCAT names C25: the LVM3 cryogenic upper stage (the GSLV R/B of LVM3-M2 flies under the GSLV name)
  ['lvm3-c25', 'an LVM3 cryogenic upper stage (C25)', 'dimensions', 0, '15s5 a3g', 1],
  // SL-4 R/B that GCAT names Soyuz-U Blok-I: the Soyuz-U third stage with the RD-0110
  ['soyuz-blok-i', 'a Soyuz-U third stage (Blok I, RD-0110)', 'dimensions', 0, 'um7', 1],
  // SL-4 R/B that GCAT names Soyuz-2-1b Blok-I: the Soyuz-2.1b third stage with the RD-0124
  ['soyuz2-blok-i', 'a Soyuz-2.1b third stage (Blok I, RD-0124)', 'dimensions', 0, '1h1t', 1],
  // MINOTAUR R/B and MINOTAUR 1 R/B that GCAT names Orion 38 (Minotaur I stage 4): Pegasus's Orion 38 third stage, which the Minotaur I flies as its fourth (the Minotaur IV's, on its 2.3 m guidance ring, keep the generic stage)
  ['pegasus-stage3', 'a Minotaur I fourth stage (Orion 38, drawn as the Pegasus third stage it reuses)', 'dimensions', 0, 'k42 1zf 6qg 8v0', 1],
  // TAURUS R/B that GCAT names Orion 38 (Taurus stage 4, 1.0 m across): Pegasus's Orion 38 third stage, which the Taurus flies as its fourth (Taurus 3's, 1.6 m across in GCAT, keeps the generic stage)
  ['pegasus-stage3', 'a Taurus fourth stage (Orion 38, drawn as the Pegasus third stage it reuses)', 'dimensions', 0, 'k53 1ns', 1],
  // APEX R/B, which GCAT names Pegasus F07 Stage 3: a Pegasus third stage under another name
  ['pegasus-stage3', 'a Pegasus third stage (Orion 38, catalogued as APEX R/B)', 'dimensions', 0, 'hwe', 1],
  // SL-6 R/B that GCAT names Blok-2BL: a Molniya fourth stage under the R/B name of another stage
  ['molniya-blok-l', 'a Molniya fourth stage (Blok 2BL)', 'dimensions', 0, 'ibt', 1],
  // collection D6: end
  // collection D7 (models/layers-10, 22 Dec 2026): begin -- the same form; every rocket body in orbit that still wore the generic stage after D6.
  // Lists from CelesTrak's satellite catalogue of 20 Dec 2026 (decayed objects left out), each number matched to its stage by GCAT (satcat.tsv
  // and satcat100k.tsv of 2026-12-22: Name, PLName, Bus). Rows on a form file (registry kind illustrative) are generic: made 'form' where
  // no picture or size of that stage is published, no `made` (no sentence) where pictures exist but nothing here is built to them.
  // tests/test_stages_d7.mjs holds them, and no number is on two lists.
  // ARIANE 1 R/B that GCAT names Ariane H8
  ['ariane1-h8', 'an Ariane 1 third stage (H8) with its equipment bay', 'dimensions', 0, 'c90 kj', 1],
  // ARIANE 2 and 3 R/B that GCAT names Ariane H10 (S/N T13-T27)
  ['ariane23-h10', 'an Ariane 2 or 3 third stage (H10) with its equipment bay', 'dimensions', 0, 'bvg 4u uf 1rs 4p dw 47 43', 1],
  // ATLAS AGENA B R/B and THOR AGENA B R/B that GCAT names Agena B 6nnn
  ['agena-b', 'an Agena B upper stage', 'dimensions', 0, '66 1o 2l 1t 8d 2u 6s 5v e5 a7', 1],
  // MINOTAUR 4 R/B that GCAT names GCA/Orion 38 (2.3-2.4 m across)
  ['minotaur4-stage4', 'a Minotaur IV fourth stage (Orion 38 in its guidance skirt)', 'dimensions', 0, 'sq4 6o9 do9 3vt', 1],
  // TITAN 3E CENTAUR R/B and R/B(1) that GCAT names Centaur D-1T
  ['centaur-d1t', 'a Titan IIIE Centaur upper stage (Centaur D-1T)', 'dimensions', 0, '69b 4h 8n 1ax 1e', 1],
  // ATLAS 2, 2A and 2AS CENTAUR R/B (and their (1) forms, ATLAS 2A R/B) that GCAT names Centaur II or IIA
  ['centaur-2', 'an Atlas II Centaur upper stage (Centaur II or IIA)', 'dimensions', 0, 'gto 1a8 3e 13 2q 35 3k jn 7a 5w 9t cy 2d j 8t 6v 66 1c 17 vv 1n', 1],
  // SATURN 5 R/B that GCAT names Saturn S-IVB-50n
  ['s-ivb', 'a Saturn V third stage (S-IVB) with its instrument unit', 'dimensions', 0, '2sr 3z 4t 2p 56', 1],
  // ATLAS AGENA D R/B and ATLAS AGENA R/B(1) that GCAT names Agena D
  ['agena-d', 'an Agena D upper stage', 'dimensions', 0, '7q9 do 7r', 1],
  // SCOUT A, A-1 and X-4 R/B that GCAT names Altair 2 X-258
  ['altair-x258', 'a Scout fourth stage (Altair 2, X-258)', 'dimensions', 0, 'k1 2g 1q 10 q bt al 24 1e 2g 4n 1o 6h 9i 1k 4c 4q 12a 1uj', 1],
  // SCOUT G-1, B-1, D-1 and ATLAS 28E R/B that GCAT names Star 20 (Altair III): the Altair 2's successor; the kind of thing
  ['altair-x258', 'a Scout fourth stage (Star 20, Altair III)', 'dimensions', 1, '6u5 18h 2ul 1dj vh zw jp 9p vq qt wj', 1],
  // the Atlas D, OV1 and Scout X-1 bodies that GCAT names Altair X-248 or X-258: the kind of thing
  ['altair-x258', 'an Altair motor', 'dimensions', 1, '2a 16m e3 1 5o 85 1', 1],
  // ARIANE 44P R/B that GCAT names Ariane H10-3
  ['ariane4-h10', 'an Ariane 4 third stage (H10) with its equipment bay', 'dimensions', 0, 'jn9', 1],
  // ATLAS 3B CENTAUR R/B that GCAT names Centaur IIIB SEC: the Atlas V Centaur's parent; the kind of thing
  ['atlas5-centaur', 'an Atlas IIIB Centaur upper stage (Centaur III, drawn as the Atlas V Centaur that grew from it)', 'dimensions', 1, 'm0q', 1],
  // ATLAS V CENTAUR R/B that GCAT names Centaur AV-057
  ['atlas5-centaur', 'an Atlas V Centaur upper stage', 'dimensions', 0, 'vw1', 1],
  // SL-12 R/B that GCAT names 11S824F (Blok D): the Blok DM's forerunner; the kind of thing
  ['blok-dm', 'a Blok D upper stage', 'dimensions', 1, 'evm', 1],
  // SL-23 R/B that GCAT names Blok DM-SLB: Land Launch's Blok DM, the Sea Launch Blok DM-SL's twin (bus Blok DM2, engine 11D58M), drawn as Proton's
  // as the DM-SL is (collection D9)
  ['blok-dm', "a Blok DM-SLB upper stage (Land Launch's Blok DM, drawn as Proton's)", 'dimensions', 0, 'pib t9 yr 1wo 12z', 1],
  // SL-19 R/B that GCAT names Briz-K/Naryad-V: the Breeze-KM's forerunner; the kind of thing
  ['breezem-core', 'a Breeze-K upper stage (drawn as the Breeze-KM that followed it)', 'dimensions', 1, 'i34', 1],
  // SL-19 R/B that GCAT names Briz-KM 14S45
  ['breezem-core', 'a Breeze-KM upper stage (Rokot)', 'dimensions', 0, 'lnh xk 4t4 ey fa fq 5s', 1],
  // ATLAS 1 CENTAUR R/B that GCAT names Centaur I: the Centaur D-1A family, 0.9 m shorter than the Centaur II; the kind of thing
  ['centaur-d', 'an Atlas I Centaur upper stage (Centaur I, drawn as the Centaur D-1A it grew from)', 'dimensions', 1, 'fzd x6', 1],
  // TITAN 4A CENTAUR R/B that GCAT names Centaur TC-16
  ['centaur-t', 'a Titan IV Centaur upper stage (Centaur T)', 'dimensions', 0, 'jbf', 1],
  // CZ-7A R/B that GCAT names CZ-7A Stage 3 (bus CZ-3A Stage 3)
  ['cz3-stage3', 'a Long March 7A third stage (the Long March 3A third stage)', 'dimensions', 0, '16jg 6w3 2i0 pd2', 1],
  // CZ-4 R/B that GCAT names CZ-4 Stage 3
  ['cz4-stage3', 'a Long March 4 third stage', 'dimensions', 0, 'f0s 10r', 1],
  // DELTA 4 R/B(2) that GCAT names DCSS-5
  ['dcss-5m', 'a Delta IV 5 m upper stage', 'dimensions', 0, 'xmx', 1],
  // LUNAR PHOTON (the R/B of Electron 27) that GCAT names Electron Kick Stage
  ['electron-kick', 'an Electron kick stage', 'dimensions', 0, '14tw', 1],
  // FALCON HEAVY R/B that GCAT names Falcon Heavy-nnn Stage 2 (bus F9St2)
  ['falcon9-stage2', 'a Falcon Heavy second stage (the Falcon 9 second stage)', 'dimensions', 0, 'y7t 7mc t0 us ur fu 1lw 126 5p6 oev', 1],
  // SL-26 R/B that GCAT names Fregat 14S44
  ['fregat', 'a Fregat upper stage', 'dimensions', 0, 'spp', 1],
  // SCOUT B, B-1, D-1, THOR ALTAIR and OV1 R/B that GCAT names FW4S: the FW-4D's sibling; the kind of thing
  ['fw4d', 'an FW-4S motor', 'dimensions', 1, '17z hb qz z 3l di 18r km t4', 1],
  // TOS R/B that GCAT names TOS (Orbus 21): the Transfer Orbit Stage, whose motor is the IUS first stage's; its own structure is not published,
  // so it wears the IUS first stage as the kind of thing (collection D9)
  ['ius-stage1', 'a Transfer Orbit Stage (TOS; drawn as the IUS first stage, the same Orbus 21 motor)', 'dimensions', 1, 'h2y ib', 1],
  // TITAN 3 R/B(2) that GCAT names Orbus 21S: the Commercial Titan III's perigee stage, the kind of thing (collection D9)
  ['ius-stage1', 'a Commercial Titan III perigee stage (Orbus 21S; drawn as the IUS first stage)', 'dimensions', 1, 'fy5', 1],
  // MINOTAUR R/B that GCAT names Minotaur IV ISA (Orion 38, 1.0 m across, no guidance skirt): the kind of thing
  ['pegasus-stage3', 'a Minotaur IV Orion 38 with its interstage adapter (drawn as the Pegasus third stage it reuses)', 'dimensions', 1, 'x4d', 1],
  // TAURUS R/B that GCAT names Taurus 1 Stage 4 (Orion 38, 1.0 m across)
  ['pegasus-stage3', 'a Taurus fourth stage (Orion 38, drawn as the Pegasus third stage it reuses)', 'dimensions', 0, 'hrs', 1],
  // IRS-P2 R/B that GCAT names PS4
  ['pslv-ps4', 'a PSLV fourth stage (PS4)', 'dimensions', 0, 'hzw', 1],
  // FREGAT R/B that GCAT names Soyuz-2-1b Blok-I
  ['soyuz2-blok-i', 'a Soyuz-2.1b third stage (Blok I, RD-0124)', 'dimensions', 0, '26di', 1],
  // the Titan IIIE, Atlas F and N-II bodies that GCAT names Star 37E: the Delta's Star 37E third stage; the kind of thing
  ['star37e', 'a Star 37E motor', 'dimensions', 1, '5u9 s7 1ax 1e fv 6w fn u2', 1],
  // THORAD DELTA 1 R/B(2) that GCAT names Star 37E S/N 40029
  ['star37e', 'a Star 37E third stage (Delta)', 'dimensions', 0, '776', 1],
  // MARS ODYSSEY R/B [PAM-D] that GCAT names Star 48B: the Delta II third stage
  ['star48b-pamd', 'a Delta II third stage (Star 48B, PAM-D)', 'dimensions', 0, 'kmn', 1],
  // the PAM-D, PAM-S, Atlas E, Atlas V and Delta IV bodies that GCAT names Star 48, Star 48B or Star 48BV: the Delta II PAM-D's motor; the kind of thing
  ['star48b-pamd', 'a Star 48 motor (PAM-D)', 'dimensions', 1, 'aje 8 d1 1 1i 9a k1 1 q 37 75 58 4 1 4f b 3m 4c 1 3g6 29 5o 2u 26 4l 5tc bbc', 1],
  // TITAN 4, 4A and 4B R/B that GCAT names LR91AJ11A 45K-n or Titan 4 Stage 2 (GCAT has several of them reentered; CelesTrak still lists them in orbit)
  ['titan4-stage2', 'a Titan IV core second stage', 'dimensions', 0, 'fhf fz vi d8 ww 85 61 kf 2om ka', 1],
  // TITAN 34D R/B, R/B(1) and TITAN 2 R/B that GCAT names a Titan 34D or Titan 23G second stage (LR91): the kind of thing
  ['titan4-stage2', 'a Titan second stage', 'dimensions', 1, 'f0j 2 4l 9r 6s 1c1', 1],
  // the bodies GCAT names the multi-satellite dispenser's plume shield (MSD-PS), an SSU cover, the SPELDA, an Ariane 6 payload adapter, a Scout adapter and an SJ-23 adapter: the kind of thing
  ['adapter-form', 'a dispenser, adapter or shield', '', 1, '15q 5n9 1at xt 1mp 7r 1wv 132 798 lfm 3wj', 1],
  // THOR BURNER 2 R/B and ATLAS F BURNER 2 R/B that GCAT names Burner II (Star 37B)
  ['burner2-form', 'a Burner II upper stage (form; its size is not published)', 'form', 1, '1va 8v 5j 19 7y 6z em 7w 51 c9 z4', 1],
  // DELTA 1 R/B, THORAD DELTA 1 R/B and N-2 R/B that GCAT names DSV-3E, DSV-3N, DSV-3P or AJ10-118FJ (Ablestar line)
  ['delta-dsv3-form', 'a Delta second stage of the DSV-3 generation (form; its size is not published)', 'form', 1, '2ky 7i jm 1e5 32 1x h3 gz 7po', 1],
  // SL-24 R/B, SS-18 R/B and DNEPR 1 R/B that GCAT names Dnepr Stage 3 or DS (bus 15A18-BR)
  ['dnepr-stage3-form', 'a Dnepr third stage (form; its size is not published)', 'form', 1, 'jtr nr tg l1 cc 1s8 g0 190 26 1rn mt 2p 20u mr 74 6m', 1],
  // PEGASUS R/B(2) and HAPS R/B that GCAT names HAPS
  ['haps-form', 'a Pegasus HAPS stage (form; its size is not published)', 'form', 1, 'jnw 929', 1],
  // IABS R/B and ATLAS 2 CENTAUR R/B(2) that GCAT names IABS
  ['iabs-form', 'a DSCS III apogee boost stage (IABS)', '', 1, 'gvp 3q k7 4y kc 125 sp ej v0 54', 1],
  // TAURUS R/B that GCAT names Taurus 3 Stage 4 (Orion 38, 1.6 m across)
  ['kick-large-form', 'a Taurus fourth stage (Orion 38 on its 1.6 m structure; form, its size is not published)', 'form', 1, 'jo2', 1],
  // the large solid motors GCAT names a TJS-19 apogee motor (64094), and ZK-1A R/B 66053, which this GCAT copy does not have yet (the Leasat
  // PKM, FG-46, KM-V, M-40, MAGE 1S, Start and the Chinese solid launchers' upper stages have rows of their own in collection D9): the kind of thing
  ['kick-large-form', 'a large solid kick motor or upper stage', '', 1, '1dge 1if', 1],
  // the small solid motors GCAT names Star 13A, Waxwing, the Vanguard kick motor, the Qaem-100, Chollima-1 and Hyunmoo SLV upper stages and a
  // CANYON apogee motor (the Star 24, 26B and 27 have their own files since collection D9, and the SVM, MAGE 1, FG-36, KM, Rubis and other
  // named motors have rows of their own there): the kind of thing
  ['kick-small-form', 'a small solid kick motor', '', 1, 'c 4 1xt 9o 1xy 56 7ld x5v 2s 8t 1ql', 1],
  // the large liquid stages GCAT names the SLS ICPS and Long March 10B Stage 2 (the Long March 5 and H3 second stages, the Centaur V and the
  // Ariane 6 ULPM have their own files since collection D8): the kind of thing
  ['liquid-large-form', 'a large liquid upper stage', '', 1, '15v6 c4k', 1],
  // CZ-12B R/B that GCAT names CZ-12B Stage 2
  ['liquid-medium-form', 'a Long March 12B second stage (form; its size is not published)', 'form', 1, '1hhr', 1],
  // the medium liquid stages GCAT names H-I Stage 2 (LE-5), Zhuque-2E and Long March 6C Stage 2 (the Lijian-2 second stage has its own row
  // in collection D8): the kind of thing
  ['liquid-medium-form', 'a medium liquid upper stage', '', 1, 'ft7 11ue nvb ta', 1],
  // the small liquid stages GCAT names Falcon 1 Stage 2, Long March 6 Stage 3 and Volga (the Electron and Firefly Alpha second stages, the KSLV-II
  // third stage and the AVUM have their own files since collection D8): the kind of thing
  ['liquid-small-form', 'a small liquid upper stage', '', 1, 'rgb 73p 39r 12 aok 4ij', 1],
  // the bodies GCAT names a payload, subsatellite, attached experiment, piece of debris or a spurious or unidentified entry: the kind of thing
  ['small-piece-form', 'a small object catalogued as a rocket body', '', 1, 'bu 8d 1qc 196 5h 4sk lu 3y6 p20 7b2 204 1ff 96 26g', 1],
  // SL-12 R/B(AUX MOTOR) that GCAT names SOZ
  ['soz-motor-form', 'a Proton Blok D/DM ullage motor (SOZ; form, its size is GCAT\'s)', 'form', 1, '3p1 1 20i vu 3wm 1 ik 1 95 1 cd 1 5v 1 1x 3 ag 1 1m 1 in 1 1hk 1 m2 1 a5 2 62 2t 69 1 f8 1 al 1 5r 6 nc 114 1 19u 1 2re 7z 1 l4 2 206 1 39 1 rd 1 2f 1 21e 1 82 1 kg 1', 1],
  // DELTA 1 R/B and R/B(2), N-1 R/B and DELTA 2 R/B(2) that GCAT names Star 37D, 37C, 37N or 37FM
  ['star37-form', 'a Star 37 motor (form; this variant\'s size is not published)', 'form', 1, '2k3 q0 1b 1k n em tu pj 14g 9y 1il 1jo mm 99u 31 dr lf', 1],
  // YZ-1, YZ-1S and YZ-2 R/B that GCAT names Yuanzheng
  ['yz-form', 'a Yuanzheng upper stage (form; its size is not published)', 'form', 1, 'vfz fp ek 2h tu 2y 2t 12 9c l k p 1m n8 6z 1z an2 1ae nv 454', 1],
  // collection D7: end
  // collection D8 (models/layers-13, 22 Dec 2026): begin -- the same form; the liquid upper stages that wore the D7 size-class forms
  // (liquid-small-form, liquid-large-form) on their own files, built from published dimensions (tools/stage-builder/stages_d8.py), and the
  // Lijian-2 R/B on a row of its own. Lists from CelesTrak's satellite catalogue of 20 Dec 2026, each number matched to its stage by GCAT
  // (satcat.tsv and satcat100k.tsv of 2026-12-22). tests/test_stages_d8.mjs holds them, and no number is on two lists.
  // VULCAN CENTAUR R/B that GCAT names Centaur V-001, -003 and -005 (bus Centaur V; V-001 is in solar orbit by GCAT, CelesTrak still lists it)
  ['centaur-v', 'a Vulcan upper stage (Centaur V)', 'dimensions', 0, '19c0 4y2 208', 1],
  // ARIANE 6 R/B that GCAT names Ariane 60nn ULPM (bus ULPM)
  ['ariane6-ulpm', 'an Ariane 6 upper stage (ULPM)', 'dimensions', 0, '1ftl pqy', 1],
  // H3 R/B that GCAT names H3 Fn Stage 2 (F10's is in solar orbit by GCAT, CelesTrak still lists it)
  ['h3-stage2', 'an H3 second stage', 'dimensions', 0, '1cil suq nb', 1],
  // CZ-5 R/B that GCAT names CZ-5 Yn Stage 2 (bus CZ-5 H5-2; Y4's, of Tianwen-1, is in solar orbit by GCAT, CelesTrak still lists it)
  ['cz5-stage2', 'a Long March 5 second stage', 'dimensions', 0, 'zg0 9rb c6 6by', 1],
  // ELECTRON R/B that GCAT names Electron nn Stage 2 (bus Electron St2)
  ['electron-stage2', 'an Electron second stage', 'dimensions', 0, '264q 3k 85', 1],
  // FIREFLY ALPHA R/B that GCAT names Alpha FLTA00n Stage 2 (bus Firefly A2)
  ['firefly-alpha-stage2', 'a Firefly Alpha second stage', 'dimensions', 0, '1agi 63y', 1],
  // KSLV-II R/B that GCAT names KSLV-II No. n Stage 3
  ['nuri-stage3', 'a Nuri third stage (KSLV-II)', 'dimensions', 0, '14tc 2z2 7nd qgy', 1],
  // AVUM R/B that GCAT names Vega AVUM VVnn (bus AVUM)
  ['vega-avum', 'a Vega fourth stage (AVUM)', 'dimensions', 0, 'vei 6rl', 1],
  // LIJIAN-2 R/B 101282, which GCAT names Lijian-2 Stage 2 (piece 2026-248B, type R2) in a 529 x 790 km orbit: the second stage, 3.35 m across
  // with one YF-102V (Wikipedia 'Kinetica-2'), whose length is not published. GCAT's 26 m, 3.4 m and 17 t and its bus 'LK-2 S1' are the
  // first stage's entry; a first stage cannot reach orbit, so the medium liquid form, 3.35 m across, stands in for the second stage
  ['liquid-medium-form', 'a Lijian-2 second stage (form; its size is not published)', 'form', 1, '265e', 1],
  // collection D8: end
  // collection D9 (models/layers-15, 22 Dec 2026): begin -- the same form; the kick and apogee motors that wore the D7 size-class forms
  // (kick-small-form, kick-large-form), on their own files where the motor's size is published (tools/stage-builder/stages_d9.py: the Star 24,
  // 26B, 27, 63D and 63F from Northrop Grumman's catalogue), or on the form under a card that names the motor; and three rocket bodies that
  // wore a near relative's file (the Long March 3 H-8, the H-II and Long March 2F second stages) on files of their own. Lists from CelesTrak's
  // satellite catalogue of 20 Dec 2026, each number matched to its stage by GCAT (satcat.tsv of 2026-12-20). tests/test_stages_d9.mjs holds
  // them, and no number is on two lists.
  // GOES 4 to 7, HIMAWARI 1, 3, 4 and 5 and NTS 2 AKM that GCAT names Star 27 (TE-M-616)
  ['star27', 'a Star 27 apogee motor', 'dimensions', 0, '98i 1mb 4tk 1i5 yy 278 1nk 3ux kf4', 1],
  // ATLAS 41E R/B 15596 that GCAT names OIS (bus Star 27): the Atlas E orbit-insertion stage round a Star 27; its structure is not published
  ['star27', 'an Atlas E orbit-insertion stage (OIS; drawn as its Star 27 motor)', 'dimensions', 1, 'c18', 1],
  // PEGASUS R/B(2) 33404 that GCAT names the IBEX kick motor (Star 27H, 1.219 m long against the Star 27's 1.237 m)
  ['star27', 'an IBEX kick motor (Star 27H, drawn as the Star 27)', 'dimensions', 1, 'prw', 1],
  // NTS 1 AKM and LAGEOS 1 AKM that GCAT names Star 24 (TE-M-604)
  ['star24', 'a Star 24 apogee motor', 'dimensions', 0, '6mv 67', 1],
  // THOR BURNER 2 and 2A R/B that GCAT names Burner IIA No. n, motor Star 26B: the Burner IIA's second stage; its structure round the motor is not published
  ['star26b', 'a Burner IIA second stage (its Star 26B motor)', 'dimensions', 0, '4ac 9o ac e8 bz 5d b9', 1],
  // SATCOM K1 and K2 R/B [PAM-D2] and SKYNET 4A R/B [PAM-D2] that GCAT names Star 63D (PAM-D2)
  ['star63d', 'a PAM-D2 stage (Star 63D)', 'dimensions', 0, 'ckn 58 30x', 1],
  // OPTUS B1 R/B(STAR 63F) and OPTUS B3 PKM that GCAT names Star 63F
  ['star63f', 'a Star 63F perigee motor (Optus B)', 'dimensions', 0, 'h1l vo', 1],
  // CZ-3 R/B that GCAT names CZ-3 Yn Stage 3 (bus CZ-3 Stage 3, 2.3 m across): the first Long March 3's H-8, narrower than the H-18
  ['cz3-h8', 'a Long March 3 third stage (H-8)', 'dimensions', 0, 'bhw 198 31m 2d', 1],
  // H-2 R/B and R/B(2) that GCAT names H-II-nF Stage 2 (LE-5A, 11.0 m by 4.0 m)
  ['h2-stage2', 'an H-II second stage', 'dimensions', 0, 'hqc f3 l0', 1],
  // CZ-2F R/B that GCAT names CZ-2F Tn Stage 2 (15.5 m by 3.3 m)
  ['cz2f-stage2', 'a Long March 2F second stage', 'dimensions', 0, '1g8a', 1],
  // GOES 1 to 3 and SMS 1 and 2 AKM that GCAT names SVM-5
  ['kick-small-form', 'an SVM-5 apogee motor (GOES, SMS)', '', 1, '7pq 8c1 2 y 3j', 1],
  // METEOSAT-1 AKM that GCAT names SVM-6A
  ['kick-small-form', 'an SVM-6 apogee motor (Meteosat 1)', '', 1, 'aqb', 1],
  // METEOSAT 2 to 7 AKM that GCAT names Mage 1
  ['kick-small-form', 'a MAGE 1 apogee motor (Meteosat)', '', 1, 'g1s 11 tn xq 1q3 dvg', 1],
  // FENGYUN 2A to 2H AKM that GCAT names FG-36 AKM (Shanxi AKM)
  ['kick-small-form', 'a Fengyun-2 apogee motor (FG-36)', '', 1, 'jrf nl 1kf vz 2y7 3jz 1rt 2ew', 1],
  // ATS 5 AKM that GCAT names JPL SR-28-3
  ['kick-small-form', 'an ATS-5 apogee motor (JPL SR-28-3)', '', 1, 'g8s', 1],
  // SCATHA AKM that GCAT names FW-5
  ['kick-small-form', 'a SCATHA apogee motor (FW-5)', '', 1, 'mdk', 1],
  // SOLRAD 11A/B PKM and AKM that GCAT names Star 17A and Star 17
  ['kick-small-form', 'a SOLRAD 11 kick motor (Star 17 or 17A)', '', 1, '6r4 1', 1],
  // M-3H R/B and M-3S2 R/B(2) that GCAT names KM-B, KM-P or KM-M
  ['kick-small-form', 'an M-3 kick motor (KM)', '', 1, '8ic 3f9 e0 3gi', 1],
  // DIAMANT R/B and DIAMANT B-P4 R/B that GCAT names Diamant Stage 3 (P064 or P.068, Rubis)
  ['kick-small-form', 'a Diamant third stage (Rubis)', '', 1, '1e5 5w i6 b 3tx', 1],
  // LEASAT 1, 3, 4 and 5 PKM and USA 40, 67 and 89 R/B that GCAT names Leasat PKM or USA nn PKM (TU-882)
  ['kick-large-form', 'a Leasat perigee kick motor', '', 1, 'bvi gz 6c 36b 1v fd 177', 1],
  // ASIASAT 2 PKM and ECHOSTAR 1 PKM that GCAT names EPKM (FG-46)
  ['kick-large-form', 'a Long March 2E perigee kick motor (EPKM, FG-46)', '', 1, 'ib1 v', 1],
  // EPSILON R/B that GCAT names Epsilon n Stage 3 (KM-V2b, KM-V2c)
  ['kick-large-form', 'an Epsilon third stage (KM-V2)', '', 1, 'uaf 21e', 1],
  // M-V R/B(2) and M-V-5 R/B that GCAT names KM-V1 or KM-V2
  ['kick-large-form', 'an M-V kick stage (KM-V)', '', 1, 'jl8 1va', 1],
  // M-4S R/B that GCAT names M-4S-n Stage 4 (M-40)
  ['kick-large-form', 'an M-4S fourth stage (M-40)', '', 1, '3ye ac', 1],
  // LAGEOS 2 AKM (MAGE 1S) that GCAT names the Lageos Apogee Stage (MAGE 1SC/LAS)
  ['kick-large-form', 'a LAGEOS 2 apogee stage (MAGE 1S)', '', 1, 'h4l', 1],
  // SL-18 R/B that GCAT names Start-1 Stage 4
  ['kick-large-form', 'a Start fourth stage', '', 1, 'heq 371', 1],
  // CZ-11 R/B that GCAT names CZ-11 Yn Stage 4 (bus CZ-11-4); only the vehicle's width is published
  ['kick-large-form', 'a Long March 11 fourth stage (form; its length is not published)', 'form', 1, 'xax jr', 1],
  // JIELONG-3 R/B that GCAT names Jielong-3 Yn Stage 4; only the vehicle's width is published
  ['kick-large-form', 'a Jielong-3 fourth stage (form; its length is not published)', 'form', 1, '1957 7uv', 1],
  // LIJIAN-1 R/B that GCAT names Lijian-1 Yn Stage 4 (ZK-1A Stage 4); only the vehicle's width is published
  ['kick-large-form', 'a Lijian-1 fourth stage (form; its length is not published)', 'form', 1, '1dgd 1se 22r p1g 3t', 1],
  // KZ-11 R/B that GCAT names KZ-11 Y7 Stage 3; only the vehicle's width is published
  ['kick-large-form', 'a Kuaizhou-11 third stage (form; its length is not published)', 'form', 1, '1gml', 1],
  // YINLI-1 R/B and GRAVITY-1 R/B that GCAT names YL-1 Yn Stage 3; only the vehicle's width is published
  ['kick-large-form', 'a Gravity-1 third stage (form; its length is not published)', 'form', 1, '259m fw', 1],
  // collection D9: end
];
