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
  ['jilin1-gf03', 'Jilin-1 Gaofen-03', 'dimensions', 0, 'y6w 7o3 1 1 2 c3 2 2 1'],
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
  // Tianfu Dongpo 08/09/10 (CGSTL): GCAT (2026-12-20) gives them as Jilin-1 GaoFen 03D-44/45/46 on the JL-1 bus, 42 kg, launched with 03D-47..50
  ['jilin1-gf03', 'Jilin-1 Gaofen-03D (Tianfu Dongpo)', 'dimensions', 0, '1671 1 3'],
  // models-families-10: end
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
];
