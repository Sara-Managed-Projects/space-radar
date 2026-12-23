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
  ['centispace-1', 'a CentiSpace navigation satellite', 'dimensions', 1, 'xo4 7t5 1 7a 1'],
  // the second pass: 28 CentiSpace
  ['centispace-2', 'a CentiSpace navigation satellite', 'dimensions', 1, '1ca8 1 1 1 1 1 1 1 1 1 4g5 1 1 1 1 1 1 1 1 1 xz 1 1 1 1 1 1 1c'],
  // the second pass: 25 Tianqi (50 kg series); redrawn 22 Dec 2026 as our own form from GCAT's figures (no open picture), so generic
  ['tianqi', 'a Tianqi IoT satellite', 'dimensions', 1, '11d6 786 1 1 1 1mq 1 1 1 zn 1 1 1 wf 1 1 1 1ay 1 1 1 2mv 1 1 1'],
  // the second pass: 5 Jilin-1 Shipin; the twentieth adds LINGQIAO VIDEO A and B (2015), GCAT's Jilin-1 Shipin 1 and 2: JL-1 bus, 95 kg,
  // 1.5 m by 1.0 m, as Shipin 4
  ['jilin1-shipin', 'Jilin-1 Shipin', 'dimensions', 0, 'vlr 1 1la 1 1 3r 1'],
  // the third pass: 4 SuperView Neo-1
  ['superview-neo1', 'a SuperView optical satellite', 'dimensions', 1, '14dc 2 8c3 1'],
  // the third pass: 6 SuperView Neo-2 (radar)
  ['superview-neo2', 'a SuperView radar satellite', 'dimensions', 1, '14zs 2 6wl 1 4ux 1'],
  // the third pass: 2 SuperView Neo-3
  ['superview-neo3', 'a SuperView optical satellite', 'dimensions', 1, '19x2 2uq'],
  // the third pass: 4 PIESAT (master)
  ['piesat-1a', 'a PIESAT radar satellite', 'dimensions', 1, '17bt 4es cw tn4'],
  // the third pass: 12 PIESAT (auxiliary)
  ['piesat-1b', 'a PIESAT radar satellite', 'dimensions', 1, '17bu 1 1 4eq 1 1 cu 1 1 tn2 1 1'],
  // the third pass: 9 Jilin-1 Gaofen-03
  ['jilin1-gf03', 'Jilin-1 Gaofen-03', 'dimensions', 0, 'y6w 1nm 60h 1 1 2 by 1 3 1 2 2 1'], // with Tianfu Dongpo 08/09/10 (models-families-10)
  // the third pass: 4 Jilin-1 Gaofen-02
  ['jilin1-gf02', 'Jilin-1 Gaofen-02', 'dimensions', 0, 'yjt 1n 3es 2a'],
  // the third pass: 3 Jilin-1 Kuanfu-01
  ['jilin1-kuanfu01', 'a Jilin-1 wide-swath imager', 'dimensions', 1, 'yqg 32r 2nk'],
  // the third pass: 7 Jilin-1 Kuanfu-02; and 2025-226A, which GCAT names Jixing Kuanfu-02B 07 (CGSTL, JL-1 bus)
  ['jilin1-kuanfu02', 'Jilin-1 Kuanfu-02', 'dimensions', 0, '18io 2p1 1 1 1 1 1 3ns'],
  // models-families-routes: end
  // models/cn-gov (familyroutes): begin -- Chinese government, science and experimental families (registry/models.yaml rows of the same ids)
  // GCAT bus FY-4 (maker SISE/SAST) for all three. The TJS craft GCAT marks 'FY-4?' are not here: McDowell's own doubt
  ['fengyun-4', 'Fengyun-4', 'dimensions', 0, 'wbe 5ce e86'],
  // GCAT S49008 FY-3 bus by SISE/SAST; NSMC and CMA show FY-3E with WindRAD's gabled radar and no MWRI reflector, so it looks different from 3F/3H and from 3A-3D
  ['fengyun-3e', 'Fengyun-3E', 'renders', 0, '11tc'],
  // GCAT S57490, S65815 FY-3 bus by SISE/SAST; NSMC's FY-3F photograph and renders of FY-3F and FY-3H show the same gold layout with the MWRI-2 reflector above the top end
  ['fengyun-3fh', 'Fengyun-3F / 3H', 'renders', 0, '18cy 6f9'],
  // GCAT S56232 SAST-3000 bus, 3850 kg, 5.2 m; NSMC's FY-3G page lists the rain radar PMR and its pictures show two wings, a different craft from the FY-3 series
  ['fengyun-3g', 'Fengyun-3G', 'renders', 0, '17e0'],
  // GCAT S31113 CAST-968; Wikipedia's Haiyang: HY-1A and 1B carry COCTS and CZI on the CAST968 bus, HY-1A with two solar arrays; HY-1C/1D look different
  ['haiyang-1b', 'Haiyang-1B', 'renders', 0, 'o09'],
  // GCAT S43609 and S45721 give both DFHZ, CAST-968, 442 kg; Wikipedia's Haiyang gives both the same five instruments (and HY-1D the CAST2000 bus); one form for both
  ['haiyang-1c', 'Haiyang-1C / 1D', 'renders', 0, 'xnd 1mo'],
  // Wikipedia's Haiyang gives HY-2A and 2B the same instruments, the microwave radiometer among them; GCAT CAST-968? and 1500 kg for both; ONE wing as the 1:3 model shows
  ['haiyang-2a', 'Haiyang-2A / 2B', 'dimensions', 0, 't5h 4j6'],
  // GCAT S46469, S48621, S69737 (SISE, CAST-968?, 1500 kg); Wikipedia's Haiyang: 2C and 2D at 66 deg, 2E launched 1 Jul 2026 (UTC) into 99.3 deg; drawn as one design with two wings and no radiometer drum, which no open source supports: Wikipedia and Xinhua's HY-2E report list a microwave radiometer
  ['haiyang-2c', 'Haiyang-2C / 2D / 2E', 'renders', 0, 'zut 1ns gak'],
  // GCAT S58349 (DFHS, CAST-968?, 1500 kg); only one object; its bus is not published in an open source (Wikipedia's Haiyang lists SAR, the launch report names ocean-colour imagers)
  ['haiyang-3a', 'Haiyang-3A', 'renders', 0, '190t'],
  // GCAT S61936 (CAST, CAST-968?, 1500 kg); Xinhua: a synthetic aperture radiometer and active/passive sensors; the shape from a render no longer cited (no open page with it was found); only one object
  ['haiyang-4', 'Haiyang-4', 'renders', 0, '1bsg'],
  // models-milcom-7: CBAS (GCAT 3 200 kg, 7.0 m, span 35 m; maker and bus undisclosed): USA 283 and USA 342. No picture of either is public, so
  // the file is a generic geostationary relay at GCAT's size (registry kind: illustrative, origin: built) and the card says so
  ['cbas', 'a geostationary military relay', 'form', 1, 'xfv 978'],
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
  // models-families-7: begin -- forge #174. Every GEESAT-n nn of the catalogue of 2026-12-21: one file for all six batches (Geespace; the later batches about 130 kg, CircleID)
  ['geesat', 'GeeSAT', 'dimensions', 0, '14q9 1 1 1 1 1 1 1 1 4ps 1 1 1 1 1 1 1 1 1 1 1m8 1 1 1 1 1 1 1 1 1 35v 1 1 1 1 1 1 1 1 1 1 bp 1 1 1 1 1 1 1 1 1 1 49 1 1 1 1 1 1 1 1 1 1'],
  // models-families-7: end
  // Wikipedia's Tianlian names every Tianlian I on the DFH-3 bus; GCAT S41869, S49011 CAST DFH-3, 'Box + 2 Pan + Dish'
  ['tianlian-1', 'Tianlian 1', 'renders', 0, 'wb1 5ie'],
  // Wikipedia's Tianlian names Tianlian II on the DFH-4 bus; GCAT CAST DFH-4 for 01-05 (06 not yet in GCAT)
  ['tianlian-2', 'Tianlian 2', 'renders', 0, 'y0c 4kp 2dz 7x1 8d s5a'],
  // GCAT S44910 CAST DFH-5; CAST: the DFH-5 platform's first flight
  ['shijian-20', 'Shijian-20 (DFH-5)', 'renders', 0, 'yni'],
  // GCAT S41838 CAST 'DFH-4?' 3,000 kg; no picture of the craft followed: generic
  ['shijian-17', 'a CAST geostationary technology satellite', 'dimensions', 1, 'wa6'],
  // GCAT S40892, S44637, S50574 CAST 'DFH-4?' 4,000 kg 'Box+ 2 panels +dish'; no picture: generic
  ['tjs-qianshao-3', 'a CAST geostationary satellite with a large dish', 'dimensions', 1, 'vjw 2w1 4kx'],
  // GCAT SISE 4,000 kg 'Box+ 2 panels' for TJS 2, 5, 6, 13; no picture: generic
  ['tjs-sast-5000', 'a SAST geostationary test satellite', 'dimensions', 1, 'wc7 2d7 217 b8v'],
  // GCAT S62485 (SAST?, bus SJ21); Xinhua: refuelling and life-extension servicing; drawn after SAST's exhibition model of its refuelling vehicle (Global Times, 2021)
  ['shijian-25', 'Shijian-25', 'renders', 0, '1c7p'],
  // its own photograph in orbit (Maxar, 3 Jun 2025); GCAT S64199 HARB/DFH
  ['shijian-26', 'Shijian-26', 'dimensions', 0, '1djb'],
  // GCAT S33051 THALES Spacebus 4000C1; no picture of the craft followed: generic, on the bus family's layout
  ['zhongxing-9', 'a Spacebus 4000 Ku broadcast satellite', 'dimensions', 1, 'pi3'],
  // models/cn-gov (familyroutes): end
  // models-milcom-6: GCAT and the Space Force fact sheet: Milstar Block I (Lockheed Martin); USA 115 is Milstar-1 2 (DFS-2), the only Block I left in the catalogue copy
  ['milstar-1', 'Milstar Block I', 'dimensions', 0, 'iao'],
  // models-milcom-6: Block II (the MDR payload): USA 157, 164, 169 are Milstar-2 2, 3, 4 (GCAT; the catalogue names say so)
  ['milstar-2', 'Milstar Block II', 'dimensions', 0, 'km3 cl f3'],
  // models-milcom-6: GCAT DSCS III B13, B11, A3, B6 (one design, drawn alike: the flown craft all wear the white lens shields)
  ['dscs-3', 'DSCS III', 'dimensions', 0, 'jaz 178 v0 54'],
  // models-milcom-6: GCAT: GSSAP 4, 5, 6 (Orbital ATK / Northrop Grumman GEOStar-1); 41745 is USA 271, 51280/51281 USA 324/325
  ['gssap', 'GSSAP', 'renders', 0, 'w7l 7cv 1'],
  // models-milcom-6: Telesat's Phase 1 LEO test satellite (SSTL-42), CelesTrak 'LEO 1 (LEO VANTAGE 1)'
  ['telesat-leo-vantage-1', 'Telesat LEO Vantage 1', 'dimensions', 0, 'x9l'],
  // models-milcom-6: Telesat LEO 3 (SFL DEFIANT, 2023), CelesTrak 'LEO 3'
  ['telesat-leo-3', 'Telesat LEO 3', 'dimensions', 0, '18a8'],
  // models-milcom-6: Impulse Space Mira, the fixed-array form: CelesTrak 'LEO EXPRESS 1' and '2' (Impulse's mission pages)
  ['impulse-mira', 'Impulse Space Mira', 'dimensions', 0, '18zh 3dg'],
  // models-milcom-6: Impulse Space Mira, the upgraded form with deployable wings: 'LEO EXPRESS 3' and '4' (Impulse's upgrade page)
  ['impulse-mira-2', 'Impulse Space Mira (upgraded)', 'renders', 0, '1fgf qkc'],
  // GCAT maker SAST or SISE (TJS-3 CAST), 3,000-6,000 kg, 5.0 x 2.5 m (4.0 m for TJS-22, SJ-31), 20-30 m span; no picture of any
  ['sast-geo-form', 'a SAST geostationary satellite (SAST-5000 class)', 'form', 1, 'xuq 41l 5z 6ui 3js 9t 6o 3j b4 2d6 8o 1hp 9b 2w'],
  // GCAT S55131 'CAST?' 'DFH-4E?' 5,000 kg; S66549 CAST 'SJ28' 4,000 kg; both 5.0 x 2.5 m, span 30 m; no picture
  ['cast-geo-form', 'a CAST geostationary satellite (DFH-4 size class)', 'form', 1, '16jf 8t6'],
  // GCAT CAST, 10,000-12,000 kg, 7.0 x 4.0 m (TJS-11/20/23/25 bus 'TJS11'; Yaogan-41 'YG41'); body after the clean-room photo of Shijian-20
  ['cast-heavy-form', 'a CAST heavy geostationary satellite', 'dimensions', 1, '197a c6 5hu u4 1qg'],
  // GCAT S67403 SECM 1,000 kg 1.0 x 1.5 m span 5 m; no picture
  ['secm-small-form', 'a small SECM satellite of about 1 t', 'form', 1, '1g0b'],
  // GCAT bus CAST-2000? maker DFHZ; the series is one design (only 1-04 is in this group); no picture of the craft followed: generic, on the CAST2000 layout
  ['tianhui-1', 'a Tianhui-1 mapping satellite', 'dimensions', 1, '11uh'],
  // GCAT: maker SAST, bus CAST-2000?, 1,000 kg for both pairs
  ['tianhui-2-form', 'a Tianhui-2 radar satellite', 'form', 1, 'y3z 2 3r2 1'],
  // GCAT bus CAST-2000 (Yaogan 4, 7) or CAST-2000? (Yaogan 2, 11, 24, 30-01, all Shijian 11, Tianhui 6A/6B, Tianhui 7)
  ['cast2000-form', 'a CAST2000 satellite', 'form', 1, 'oaq 1ic 21e m tb fp z 13x bq hp p o wb 155 g0 9hu 3 8ud 4u 4s'],
  // GCAT bus JB-5 maker SAST for both; Wikipedia: JB-5 radar
  ['yaogan-jb5-form', 'a JB-5 radar satellite', 'form', 1, 'owx 3i9'],
  // GCAT bus JB-9 maker SAST; Wikipedia: Yaogan 8, 15, 19 electro-optical
  ['yaogan-jb9-form', 'a JB-9 optical satellite', 'form', 1, 'rvd 1q1 tc o1 gr'],
  // GCAT bus JB-9 maker SAST; Wikipedia: Yaogan 29 and 33 radar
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
  // RussianSpaceWeb and Wikipedia 'Ekspress-103' (Ekspress-1000N, 2 280 kg): three reflectors, against its twin Ekspress 80's two
  ['ekspress-103', 'Ekspress 103', 'dimensions', 0, 'zhd'],
  // Wikipedia 'Ekspress-AT1', RussianSpaceWeb: AT1 Ekspress-1000NTB, AT2 Ekspress-1000K; the maker's renders of both show one look
  ['ekspress-at', 'Ekspress-AT', 'dimensions', 0, 'ukc 1'],
  // RussianSpaceWeb and Wikipedia 'Ekspress-AM8' (Ekspress-1000NTB), and a Commons photograph: three reflectors and a dish on a truss tower
  ['ekspress-am8', 'Ekspress-AM8', 'dimensions', 0, 'vjz'],
  // Wikipedia 'Ekspress AM5' and RussianSpaceWeb: Ekspress-2000 with an MDA payload; Commons photographs
  ['ekspress-2000', 'Ekspress-AM5', 'dimensions', 0, 'ugv'],
  // RussianSpaceWeb 'Ekspress-AM6' (EUTELSAT 53A): AM5's bus with a second steerable Ku dish and 88 m2 of arrays
  ['ekspress-am6', 'Ekspress-AM6 (Eutelsat 53A)', 'dimensions', 0, 'v2t'],
  // ESA 'EUTELSAT QUANTUM': SSTL GMP-T platform, Airbus ELSA+ payload; ESA/Airbus photographs
  ['eutelsat-quantum', 'EUTELSAT QUANTUM', 'dimensions', 0, '11uo'],
  // models-families-8: begin -- forge #174, the families' eighth pass; each number checked against its CelesTrak name in the catalogue of 2026-12-22
  // Airbus's four CO3D stereo imagers, launched together on 26 July 2025 (CNES: about 250 kg each)
  ['co3d', 'CO3D', 'dimensions', 0, '1e2s 1 1 1'],
  // SSTL's three DMC3-FM1 to FM3, launched together on 2015-032 (SSTL: SSTL-300S1, 440 kg)
  // and SSTL S1-4 (NORAD 43618, 2018), SSTL's own SSTL-300S1 imager on the same platform (SSTL's DMC3 page)
  ['dmc3', 'DMC3 (TripleSat)', 'dimensions', 0, 'vez 1 1 28l'],
  // KARI's twins with the AEISS-C imager (KARI's photographs, KOGL Type 1); CAS500-3 and -4 carry other payloads and have files of their own
  ['cas500-1', 'CAS500-1 and -2', 'dimensions', 0, '10zg g9l'],
  // KARI's CAS500-3 on the same bus with a payload of its own (science instruments)
  ['cas500-3', 'CAS500-3', 'dimensions', 0, '1ffj'],
  // KARI's CAS500-4, a wide-area imager, on the same bus with a payload of its own
  ['cas500-4', 'CAS500-4', 'dimensions', 0, '1hwt'],
  // every GLOBAL-31 and later in the catalogue of 2026-12-22: BlackSky's third generation (BlackSky: 35 cm, SWIR); Gen-2 keeps blacksky-gen2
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
  ['gaofen-12-form', 'a Chinese radar imaging satellite (Gaofen-12)', 'form', 1, 'yfi 5h 2ik 3q9 3nq 30t'], // with GAOFEN-12 03 (52912; GCAT S52912 the same bus and size, models/named-1)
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
  // GCAT bus JB-8 (Yaogan 9-25, maker CAST) and JB-8B (Yaogan 31, maker DFHZ), all 500 kg
  ['yaogan-jb8-form', 'a JB-8 ocean-surveillance satellite', 'form', 1, 's3h 1 1 204 1 1 6a 1 1 o4 1 1 6b 1 1 29j 1 1 3a7 1 3 4b 2 2 4f 2 1'],
  // GCAT maker SECM for all Yaogan 30-02..30-11 triplets (35 deg), GCAT's Chuangxin-5
  ['yaogan-cx5-form', 'a CX-5 satellite', 'form', 1, 'x4x 1 1 29 1 1 1f 1 1 2f 1 1 zh 1 1 s1 1 1 11d 1 1 18u 1 1 c3 1 2 4j 2 1'],
  // GCAT bus JB-10 / JB-11 maker CAST; Wikipedia: Yaogan 12, 14, 21 electro-optical
  ['yaogan-phoenix-eye-2-form', 'a Phoenix-Eye-2 optical satellite', 'form', 1, 't83 am 1ge 63 ig'],
  // Yaogan 35, 36 and 39 objects whose GCAT maker is DFHZ (CAST's DFH Satellite Co.), each about 300 kg, 'Box + 2 Pan'; Wikipedia lists these 35-degree triplets as ELINT, makers CAST/SAST
  ['yaogan-cast-trio-form', 'a CAST Yaogan triplet member of about 300 kg', 'form', 1, '123y 3 2pm bf 5o 2 2 6i 1 2 50 2r 1 95 2 ac 4 232 4 7j 4 4b 4 2o 4 47 4 bg 2'],
  // Yaogan 35, 36 and 39 objects whose GCAT maker is SAST, and every Yaogan 43 (GCAT maker SAST for all), each about 300 kg, 'Box + 2 Pan'; Wikipedia lists the Yaogan 43 groups at 35 deg, makers CAST, SAST and others
  ['yaogan-sast-trio-form', 'a SAST Yaogan triplet or group member of about 300 kg', 'form', 1, '1554 hf 2q 97 ac 236 7m 4h 2r 4b bj 1gs 1 1 1 1 1 1 1 1 db 1 1 1 1 1 ij 1 1'],
  // GCAT gives every Yaogan 32 (maker SECM?) and Yaogan 34 (DFHZ/SAST) the same 500 kg and 'Box + 2 Pan'
  ['yaogan-500kg-form', 'a Yaogan satellite of about 500 kg', 'form', 1, 'xoa 1 3mh sz 1 230 1o5 1h0'],
  // GCAT: maker DFHZ, bus YG40, 500 kg, 2.0 x 1.5 m, 4.0 m span for 40-01..40-03; Wikipedia's Yaogan lists 40-04 (24 Sep 2026, ELINT, CAST, CZ-6A) like the others; 100823-100825 are named YAOGAN-40 04A-C by CelesTrak
  ['yaogan-40-form', 'a Yaogan-40 group satellite', 'form', 1, '18me 2 1 4p1 1 1 195 1 1 r7w 1 1'],
  // GCAT: Yaogan 47 1,500 kg, 3.0 x 2.0 m, 12 m span; Yaogan 50-01/02 1,500 kg, 4.0 x 2.0 m, 10 m span; Wikipedia 'SAR (presumed)' for both; 101149, 101520, 101715 named YAOGAN-50 03/04/05 by CelesTrak, Wikipedia lists 50-03 and 50-04 in 50-01's orbit
  ['yaogan-radar-1500kg-form', 'a Yaogan radar-class satellite of about 1,500 kg', 'form', 1, '1fos cd l7 pfd ab 5f'],
  // GCAT: Yaogan 37 (DFHZ, 1,000 kg) and Yaogan 42-01/02 (SAST, 1,500 kg), all 2.5 x 2.5 m, 5 m span, 'Box + 2 Pan'; Wikipedia: roles unknown for both
  ['yaogan-1t-form', 'a Yaogan satellite of 1,000 to 1,500 kg', 'form', 1, '16mk 37b 4i'],
  // GCAT: Yaogan 45 (SAST, bus FY-4?, 5,000 kg) and Yaogan 46 (CAST, YG46, 4,000 kg), both 5.0 x 2.5 m, 30 m span; Wikipedia: both CZ-7A from Wenchang, ~7,500 km, 20 deg, role unknown
  ['yaogan-meo-form', 'a Yaogan satellite of 4 to 5 tonnes in a 7,500 km orbit', 'form', 1, '1el7 ku'],
  // GCAT bus Tianmu, maker TIANMU for all twenty; Shenzhen Daily: the constellation built by Shenzhen MagicCube; 2023-003C and 2023-003E: GCAT names them Tianmu-1 qixiang xingzou 01 and 02, maker TIANMU, the Tianmu bus
  ['tianmu-1-form', 'a GNSS radio-occultation smallsat of about 50 kg', 'form', 1, '16jj 2 n8 1 1 1 13j 1 1 1 yj 1 1 1 c 1 1 1 11 1 1 1'],
  // GCAT bus YH-2 maker DFHS for all twelve; no picture of the craft followed: generic
  ['yunhai-2', 'a GNSS radio-occultation smallsat of about 100 kg', 'dimensions', 1, 'xvp 1 1 1 1 2 but 1 1 1 1 1'],
  // GCAT bus NX-1 maker DFHZ for all ten; drawn after Xinhua's stills of the craft (2019)
  ['ningxia-1', 'Ningxia-1 (Zhongzi)', 'dimensions', 0, 'yjv 1 1 1 1 39n 1 1 1 1'],
  // GCAT bus YY-1 maker CGSTL for all, including 2024-105E (GCAT's Zhangjiang Gaoke and Yunyao-1 26, both YY-1, 50 kg); no picture: generic
  ['yunyao-1', 'a GNSS radio-occultation weather smallsat of about 50 kg', 'dimensions', 1, '19c6 1 1 w7 2 2n3 1 1 1 1 1'],
  // GCAT 2025-103E = Beiyou-2/Tianyi-45, 2025-103F = Beiyou-3/Tianyi-46; Spacety's note: twin craft with the same payloads, photographed side by side
  ['tianyi-45-bupt', 'Tianyi-45 / Tianyi-46 (BUPT-2, BUPT-3)', 'dimensions', 0, '1df8 1'],
  // GCAT: 2B and 2C both ZJUNI, 30 kg, 0.3 m (2A has another maker and size, held); no picture: generic
  ['tianping-2-zju', 'a 30 kg calibration microsatellite', 'dimensions', 1, '148r 1'],
  // GCAT 2025-103A = Dizhi-1 / Tianyi-29; one-off craft
  ['tianyi-29-dizhi', 'Tianyi-29 (Dizhi-1)', 'dimensions', 0, '1df4'],
  // GCAT 2025-103B = Nankeda-1 / Tianyi-34 (12 m span = the electric-field antenna); one-off craft
  ['tianyi-34-sustech', 'Tianyi-34 (SUSTech-1)', 'dimensions', 0, '1df5'],
  // GCAT bus 'Yunhai-1' by SAST, 800 kg, 2.0 x 1.5 m for all four; Xinhua (via CGTN): SAST-built, for the atmospheric, marine and space environment; no picture of any of them found
  ['yunhai-1-form', 'a SAST 800 kg environment satellite (Yunhai-1 form)', 'form', 1, 'wap 22q 776 38k'],
  // GCAT S54235 and S59343: SAST, SAST-3000, 1500 kg, 2.0 x 1.5 m; no picture found
  ['yunhai-3-form', 'a SAST-3000 satellite (Yunhai-3 form)', 'form', 1, '15uj 3xw'],
  // GCAT 2025-103C = Nanchang hangkong 1 / Tianyi-35; one-off craft
  ['tianyi-35-nchu', 'Tianyi-35 (NCHU-1)', 'dimensions', 0, '1df6'],
  // GCAT 2025-103D = Nanchang hangkong 2 / Tianyi-42 (300 kg ?); Spacety: TY42 = Shenqi-2, the C-band SAR craft
  ['tianyi-42-shenqi', 'Tianyi-42 (Shenqi-2)', 'dimensions', 0, '1df7'],
  // GCAT: the SAST craft of each SJ-6 pair, bus FY-1?, 1,000 kg; no picture followed: generic
  ['shijian-6-large', 'a SAST space-environment satellite of about 1 t', 'dimensions', 1, 'lx9 uc 30f 2gk g7 9v2'],
  // GCAT: the DFH craft of each SJ-6 pair, bus CAST-968, 350 kg; no picture followed: generic
  ['shijian-6-small', 'a CAST968 space-environment microsatellite', 'dimensions', 1, 'lxa uc 30f 2wr'],
  // GCAT 2005-024A SAST FY-1? 1,000 kg; no picture of the craft followed: generic
  ['shijian-7', 'a SAST experimental satellite of about 1 t', 'dimensions', 1, 'm69'],
  // the one craft of the render; GCAT 2004-012A DFH/HARB bus SY 204 kg
  ['shiyan-1', 'Shiyan-1 (Tansuo-1)', 'renders', 0, 'lrw'],
  // GCAT: SY-3 and SY-4 both HARB bus SY, 200-237 kg; no picture followed: generic
  ['shiyan-3', 'a Harbin experimental imaging microsatellite', 'dimensions', 1, 'psp 3gy'],
  // GCAT: all SECM bus 'CX', 88-100 kg, 0.5 m box; no picture of the craft followed: generic
  ['chuangxin-1', 'a store-and-forward microsatellite', 'dimensions', 1, 'lne 45c 3gw zj ps'],
  // GCAT 2012-056A SAST CAST-2000 800 kg; no picture of the craft followed: generic
  ['shijian-9a', 'a CAST2000 technology satellite', 'dimensions', 1, 'tzg'],
  // GCAT 2012-056B DFHZ CAST-100 260 kg; no picture of the craft followed: generic
  ['shijian-9b', 'a CAST-100 technology microsatellite', 'dimensions', 1, 'tzh'],
  // the one craft; GCAT 2013-068A 'CAST-3000?' 700 kg; drawn after CASC's render (2013)
  ['shiyan-5', 'Shiyan-5 (Tansuo-5)', 'renders', 0, 'ufz'],
  // GCAT: both SISE bus SJ-16 2,000 kg; no picture of the craft followed: generic
  ['shijian-16', 'a SISE space-environment satellite', 'dimensions', 1, 'uda 1r8'],
  // GCAT: all three DFHS bus SW6; no picture of the craft followed: generic
  ['shiyan-6', 'a Shiyan-6 experimental satellite', 'dimensions', 1, 'xq7 1no 1ru'],
  // the one craft of the image
  ['shiyan-33', 'Shiyan-33', 'dimensions', 0, '1gs5'],
  // no picture of any; all LEO test craft of 300-1000 kg listed as box + 2 panels with 1.0-2.5 m bodies and 2.5-5 m spans (GCAT); makers SAST, CAST/DFH, CAS Microsat, SECM (GCAT)
  ['cn-leo-test-sat-form', 'a Chinese experimental satellite of 300 to 1,000 kg', 'form', 1, 'u94 2 8ao vo 5nf 1 1 26 xz 4q3 1 2l go 1 1 188 1 pob'],
  // no picture of any; GCAT gives all five 2.5 m long, 2.5 m across, 5.0 m span, 'Box + 2 Pan' (500-2000 kg)
  ['cn-leo-large-test-sat-form', 'a large Chinese experimental satellite', 'form', 1, '15ty dh 1 7r9 d5'],
  // no picture of any; all large high-orbit (GEO / HEO) test craft listed as box + 2 panels, 1150-5000 kg (GCAT)
  ['cn-high-orbit-test-sat-form', 'a Chinese high-orbit experimental satellite', 'form', 1, '10x7 133 tj 1 3ik 86o'],
  // no picture of any; GCAT gives all ~100 kg, 1.0 m long, 0.5 m across, 2.0 m span
  ['cn-microsat-100kg-form', 'a Chinese experimental microsatellite of about 100 kg', 'form', 1, '15ci 82 oc ut wy'],
  // no picture of any; GCAT gives all 80 kg, 1.5/1.5 m, 8.0 m span, 'Box+panels'
  ['cn-smallsat-80kg-widewing-form', 'a Chinese experimental smallsat of about 80 kg', 'form', 1, '1996 1 1 5ym 1'],
  // one launch of six identical-listed craft: GCAT CAST bus SW27 300 kg 0.3/3.0/10.0 m 'Box+pan'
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
  // Tianfu Dongpo 08/09/10 (CGSTL): GCAT (2026-12-20) gives them as Jilin-1 GaoFen 03D-44/45/46 on the JL-1 bus, 42 kg, launched with 03D-47..50;
  // and JILIN-1 GAOFEN 3F (46458), which GCAT gives as Jilin-1 GaoFen 03B-05 (JL-1 bus, 42 kg): both on the jilin1-gf03 row near the top (merge train batch 8)
  // models-families-10: end
  // models-families-11: begin
  // Jilin-1 Optical-A (JILIN-1, 2015) and the eight Gaofen-07 (JILIN GAOFEN OBJECT A-H, 2026; GCAT: GF07A/B/C): no picture, so forms
  ['jilin1-gxa', 'a Jilin-1 Optical-A satellite', 'form', 1, 'vlt'],
  ['jilin1-gf07', 'a Jilin-1 Gaofen-07 satellite', 'form', 1, '1h03 1 1 1 1 1 1 1'],
  // models-families-11: end
  // models-families-12: begin -- forge #174, the families' twelfth pass
  // ISRO's XPoSat (2024, IMS-2 bus) and EOS-08 (2024, IMS-1 bus)
  ['xposat', 'XPoSat', 'dimensions', 0, '19ae'],
  ['eos08', 'EOS-08', 'dimensions', 0, '1ana'],
  // models-families-12: end
  // models-families-13: begin -- forge #174, the families' thirteenth pass
  // ESA's and EUMETSAT's Arctic Weather Satellite (OHB Sweden's InnoSat, 2024)
  ['aws', 'Arctic Weather Satellite', 'renders', 0, '1apr'],
  // NSPO's FORMOSAT-5 (2017)
  ['formosat5', 'FORMOSAT-5', 'renders', 0, 'x48'],
  // Planet's EDDA-1 (2026): GCAT gives it Planet's Pelican bus, the platform planet-pelican.glb draws
  // collection D6: end
  // smallsat-2 (2026-12-22): small-satellite families, built in tools/smallsat-builder; each number checked against its name in the catalogue copy of 2026-12-21 and GCAT
  // GCAT: maker ARGOT, bus HAWK, 'Box+2 pan', 65 kg for every IRIDE-MS2-HEO
  ['iride-hawk', "IRIDE HEO (Argotec HAWK)", 'dimensions', 0, '1cdl 1fz 1 2 5 6 3 2 3e2 1 1 1 1 1 1'],
  // GCAT: maker OHBI, bus Eaglet, 'Box+2 pan', 25 kg for every IRIDE-MS1-EAGLET
  ['iride-eaglet', "IRIDE Eaglet II", 'dimensions', 0, '1fgn 1 1 1 1 1 1 1 1ch 2 1 1 1 1 8 1 p1e 6 2 2 1 4 1 1'],
  // GCAT gives every one of these bus ARROW, 150 kg, 1.3 x 1.0 m, span 5.0 m, 'Trapezoid+2 pan'; drawn as the EarthDaily craft, eight of the ten (YAM-8 and -9 carry other payloads on the same bus)
  ['yam-arrow', "YAM (Airbus Arrow bus)", 'dimensions', 0, '1ct2 10u 1mq 1rt 1 1 4 6 5 oc'],
  // GCAT: 87-91 kg, about 1 m, LeoStella's bus with Loft's hub, as Hydrosat's and Loft Orbital's renders show; YAM-3 (48915) is left out because the sources disagree on its bus
  ['yam-leostella', "YAM (LeoStella bus)", 'dimensions', 0, '16hw 34i 12a'],
  // GCAT 2026-004, bus 'Kepler Gen2B', built by Kepler, 300 kg, 1.0 x 1.5 m, span 6.0 m; the ten of one design in Kepler's photographs
  ['kepler-aether', "Kepler AETHER (tranche 1)", 'dimensions', 0, '1fzi 1 1 1 1 1 1 1 1 1'],
  // GCAT: maker KEPLER/UTIAS SFL, bus Aether, 'Box + 2 pan', 125 kg, 0.5 m, span 2.0 m: an earlier, different craft from AETHER-3 to -12
  ['kepler-aether-2', "Kepler AETHER-2 (pathfinder)", 'dimensions', 0, '18zf'],
  // SpaceQuest's 25 cm cubes; SpaceQuest and Wikipedia show AprizeSat 3 to 10 as one design; GCAT 11-14 kg. AprizeSat 1 and 2 (2004) are left out: no picture of them
  ['aprizesat', "AprizeSat", 'dimensions', 0, 'lau 6 ky 6 5n4 2 1mi 1 193 9 gh 1'],
  // the ten Lockheed Martin Tranche 0 Transport Layer satellites on Terran Orbital buses, launched together on 2 Sep 2023 (2023-133); GCAT 300 kg, 1.0 m
  ['sda-t0-lockheed', "SDA Tranche 0 Transport (Lockheed Martin)", 'renders', 0, '18kc 2 3 2 1 1 1 1 1 1'],
  // KAIST SaTReC's ~100 kg optical microsatellites of one design; GCAT 100 kg, 1.0 m, 'Box+Cyl+ 4 pan' for all seven
  ['neonsat', "NEONSAT", 'dimensions', 0, '19z7 66z pq5 6 1 1 5'],
  // KACST's 12 kg store-and-forward cubes, 2 on Dnepr in 2004 and 5 in 2007, one design in KACST's photographs; GCAT 'Box', about 0.2 m
  ['saudicomsat', "SaudiComsat", 'dimensions', 0, 'lw1 1 24d 2 3 1 2'],
  // the one SaudiSat 1C, KACST's 10 kg amateur-radio cube of 2002
  ['saudisat-1c', "SaudiSat 1C (SO-50)", 'dimensions', 0, 'lav'],
  // HEAD Aerospace's first AIS satellite (2017-072B), built by SAST with HEAD; the operator's own specification table gives its size
  ['head-1', "HEAD-1", 'dimensions', 0, 'x6r'],
  // PlanetiQ's first-generation radio-occultation microsatellites on Blue Canyon's XSat bus; GNOMES-10 and -11 are a later, different design and are left out
  ['gnomes', "GNOMES", 'dimensions', 0, 'zp6 4jo 4v4 1mo'],
  // smallsat-5 (2026-12-22): illustrative forms (generic): four craft with no photograph to match (made 'form'), then nine generic forms by GCAT shape and size (no made: the kind of thing)
  // the nine York-built Tranche 0 Transport Layer satellites on the S-CLASS bus (2023-050 and 2023-133); GCAT 300 kg, 1.0 m; no deployed picture of the craft is public
  ['sda-t0-york', "an SDA Tranche 0 Transport satellite by York", 'form', 1, '17c2 1 1 1 1 1 1 1 189'],
  // KACST's 425 kg Earth-observation pair of 2018 (2018-102); GCAT 425 kg, 2.0 x 1.0 m, span 2.0 m, 'Box'; our own form, drawn without any picture of the craft
  ['saudisat-5', "a SaudiSat 5", 'form', 1, 'xtj 2'],
  // PlanetiQ's second-generation radio-occultation craft on a Muon Space bus (October 2026); no sizes are published, so the scale is ours
  ['gnomes-v2', "a second-generation GNOMES", 'form', 1, '25ux 66'],
  // the US Naval Research Laboratory's 14-inch (0.356 m) calibration spheres of 1964-67: GCAT bus 'NRL 14"' (OPS 5712 P/L 160 and SURCAL 159 with GCAT's '?'; GCAT gives P/L 160 0.5 m); NSSDCA: 14-inch spheres, 1 to 10 kg; Zimmer et al. (AMOS 2018): Calsphere 2 is a 0.355 m bare aluminium sphere, still shiny. No photograph of a Calsphere is public, and the finish of Tempsat 1, SURCAL 159 and P/L 160 is not published
  ['nrl-calsphere', "a 14-inch NRL calibration sphere", 'form', 1, 'p0 2 gy 10i 1a'],
  // NSSDCA describes Calsphere 4A (1965-065H) as 'a white, 14-inch diameter sphere', 2 kg; GCAT bus 'NRL 14"', 'Sphere'. No photograph
  ['nrl-calsphere-white', "a white 14-inch NRL calibration sphere", 'form', 1, '168'],
  // GCAT (satcat of 2026-12-20) gives each of these payloads the shape 'Box' and a larger of length and diameter under 0.45 m; LEO (over 6 revs a day); no family model, CubeSat form or picture-built model reaches it
  ['smallsat-box-s', "a small box-shaped satellite", null, 1, 'ku4 50f 3cm yq 98 gl 2r t4 h5 1ya 1ol 9l6 10n 16h 24o j 23g 21x g 1 n9q mc 16 3'],
  // GCAT (satcat of 2026-12-20) gives each of these payloads the shape 'Box' and a larger of length and diameter 0.45 to 1.2 m; LEO (over 6 revs a day); no family model, CubeSat form or picture-built model reaches it
  ['smallsat-box-m', "a box-shaped microsatellite", null, 1, 'ksu ol 1fu 5xb b6 1ps jk tp 3go 2ep 1 2 1 1 2p1 19 zs mq z3 hq 7 15z 2 9r w 3u 26 13r a fq 17f k 1gc 7 1cp 5 c6 97 52 3s ts 1 13f 13 nil e3 r 54 89'],
  // GCAT (satcat of 2026-12-20) gives each of these payloads the shape 'Box' and a larger of length and diameter 1.2 to 3 m; LEO (over 6 revs a day); no family model, CubeSat form or picture-built model reaches it
  ['smallsat-box-l', "a box-shaped satellite", null, 1, '1950 1qe 1 dq 1 i4 2 2 2 2 2 mx 1 1 1 fj 1 1 1 1 1 1oy rc7 ab 30'],
  // GCAT (satcat of 2026-12-20) gives each of these payloads the shape 'Box + 2 pan' and a larger of length and diameter under 0.45 m; LEO (over 6 revs a day); no family model, CubeSat form or picture-built model reaches it
  ['smallsat-box2pan-s', "a small box-shaped satellite with two solar panels", null, 1, '1eeh rhb'],
  // GCAT (satcat of 2026-12-20) gives each of these payloads the shape 'Box + 2 pan' and a larger of length and diameter 0.45 to 1.2 m; LEO (over 6 revs a day); no family model, CubeSat form or picture-built model reaches it
  ['smallsat-box2pan-m', "a box-shaped microsatellite with two solar panels", null, 1, 'm8a 5kr 11k qe 13o 1 6r 4 vz 1ad nf 41h 3xw 3ar n5 2p9 1x 3 6 e9 11x kb 1 2 2g0 9 e7 dp aw d 7 nx2 l 5 5h 3 c8'],
  // GCAT (satcat of 2026-12-20) gives each of these payloads the shape 'Box + 2 pan' and a larger of length and diameter 1.2 to 3 m; LEO (over 6 revs a day); no family model, CubeSat form or picture-built model reaches it
  ['smallsat-box2pan-l', "a box-shaped satellite with two solar panels", null, 1, 's8c 1d7m es 3 1 1'],
  // GCAT (satcat of 2026-12-20) gives each of these payloads the shape 'Box + 3 pan' or 'Box + 4 pan' and a larger of length and diameter under 0.45 m; LEO (over 6 revs a day); no family model, CubeSat form or picture-built model reaches it
  ['smallsat-box4pan-s', "a small box-shaped satellite with four solar panels", null, 1, 'uvg'],
  // GCAT (satcat of 2026-12-20) gives each of these payloads the shape 'Box + 3 pan' or 'Box + 4 pan' and a larger of length and diameter 0.45 to 1.2 m; LEO (over 6 revs a day); no family model, CubeSat form or picture-built model reaches it
  ['smallsat-box4pan-m', "a box-shaped microsatellite with four solar panels", null, 1, 'y7p hat 1'],
  // GCAT (satcat of 2026-12-20) gives each of these payloads the shape 'Cyl' and a larger of length and diameter 0.5 to 1.5 m; LEO (over 6 revs a day); no family model, CubeSat form or picture-built model reaches it
  ['smallsat-cyl-m', "a cylindrical microsatellite", null, 1, 'rj5 2 86a 1ac 8mn 4 2ib nm'],
  // smallsat-6 (2026-12-22): more small-satellite families, built in tools/smallsat-builder; each number checked against its name in the catalogue copy of 2026-12-21 and GCAT
  // NASA/SwRI PUNCH (2025-047), the three Wide Field Imager observatories; GCAT: maker SWRI, bus Punch, 64 kg, 1.0 m, 'Box+panel'; identical craft
  ['punch-wfi', "PUNCH Wide Field Imager", 'dimensions', 0, '1cqz 1 1'],
  // NASA/SwRI PUNCH (2025-047), the Narrow Field Imager observatory: the same bus as the WFIs with a coronagraph in place of the corral
  ['punch-nfi', "PUNCH Narrow Field Imager", 'dimensions', 0, '1cqy'],
  // GCAT: owner XONA, maker ASPLB (Aerospacelab), bus Pulsar, 149 kg for every one; Xona says four of its 2026 craft are built on the Pulsar-0 bus from Aerospacelab. Xona's in-house PTS-1 and PTS-2 (bus 'Pulsar T') are a different machine and are left out
  ['xona-pulsar', "Xona Pulsar (Aerospacelab bus)", 'renders', 0, '1dst s7u 1 1 1'],
  // GCAT: owner ORBSK, maker ADIG (Astro Digital), bus Corvus-XL, 85 kg for each; one design
  ['orbital-sidekick-ghost', "Orbital Sidekick GHOSt", 'renders', 0, '17y6 1oc 3'],
  // GCAT: maker VNIIEMI, bus Ionosfera-M, 430 kg, 'Box+antennae' for all four; one design in the photographs of both launch campaigns
  ['ionosfera-m', "Ionosfera-M", 'dimensions', 0, '1bmv 1 2f8 1'],
  // GCAT: owner BAEG/INSBAE, maker INSBAE (In-Space Missions), bus P10, 140 kg, 'Trunc pyramid' for each; the three RF craft of BAE's Azalea cluster (Transporter-15), identical in every render
  ['bae-azalea', "BAE Systems Azalea", 'renders', 0, '1fgh 1j 1'],
  // GCAT: owner ASAL, bus Myriade (AstroSat-100), 116-117 kg, 'Box + Pan'; one design with the NAOMI imager. ALSAT-1B (SSTL) and ALSAT-3A/3B (CAST) are different craft
  ['alsat-2', "AlSat-2 (AstroSat-100)", 'dimensions', 0, 'se6 3uk'],
  // GCAT: owner ASAL, maker SSTL, bus SSTL-100, 103 kg, 'Box + Ant'; built by SSTL with ASAL engineers
  ['alsat-1b', "AlSat-1B", 'dimensions', 0, 'w8p'],
  // UTIAS Space Flight Laboratory's formation-flying pair on its Generic Nanosatellite Bus; GCAT: 7 kg, 0.2 m, 'Box+antennae'; identical craft
  ['canx-gnb', "CanX-4 and CanX-5 (SFL GNB)", 'dimensions', 0, 'uwn 1'],
  // Skykraft's space-based air traffic management satellites (2023-001, 2025-154); GCAT names each, maker Skykraft; the Block II form is matched to the operator's labelled diagram and renders, and the 2025 craft are assumed to share it (only a stowed picture of them exists)
  ['skykraft', "Skykraft air-traffic satellite", 'renders', 0, '16ha 7 7kj o 1 1 95'],
  // Lynk Global's satellite-to-phone towers; GCAT gives all six the 'Lynk Shannon' bus, 1.0 x 1.0 x 0.15 m, 'Box', 80-85 kg; towers 3 and 4 are matched to Lynk's flight photograph, the later four share the filed form factor (no picture of them)
  ['lynk-tower', "Lynk Tower", 'dimensions', 0, '16gq c 357 2 7mh 1'],
  // TU Berlin's formation of four identical nanosatellites on its TUBiX10 bus (2018-014); GCAT: 0.24 m cube, 8 kg, 'Box'
  ['tu-berlin-s-net', "S-NET (TU Berlin)", 'dimensions', 0, 'xbm 1 1 1'],
  // Norway's NorSat-1 (2017-042), built by UTIAS Space Flight Laboratory: AIS, the CLARA radiometer and four Langmuir probes
  ['norsat-1', "NorSat-1", 'dimensions', 0, 'x1m'],
  // Norway's NorSat-2 (2017-042), built by UTIAS Space Flight Laboratory, carrying the large crossed VDES Yagi
  ['norsat-2', "NorSat-2", 'dimensions', 0, 'x1o'],
  // Norway's NorSat-3 (2021), built by UTIAS Space Flight Laboratory, carrying a navigation-radar detector on a large flat antenna plate; no flight photograph was found
  ['norsat-3', "NorSat-3", 'renders', 0, '118w'],
  // Norway's NorSat-4 (2025) on SFL's 35 kg DEFIANT bus, carrying a ship-tracking camera
  ['norsat-4', "NorSat-4", 'dimensions', 0, '1cdq'],
  // KACST's SaudiSat 2 (2004-025); GCAT: bus Saudisat, 35 kg, 0.5 x 0.3 m, 'Box'
  ['saudisat-2', "SaudiSat 2", 'dimensions', 0, 'lw3'],
  // KACST's SaudiSat 3 (2007-012); GCAT: bus Saudisat, 'Box'
  ['saudisat-3', "SaudiSat 3", 'dimensions', 0, 'o0e'],
  // KACST's SaudiSat 4 (2014-033), which carried NASA Ames' UV-LED charge-management experiment; GCAT: bus Saudisat, 100 kg, 'Box'
  ['saudisat-4', "SaudiSat 4", 'dimensions', 0, 'uvk'],
  // Egypt's EgyptSat-A (2019-008), built by RKK Energia on its 559GK bus (GCAT's row for it repeats EgyptSat-1's; the sizes are GCAT's for EgyptSat-2, the same 559GK design)
  ['egyptsat-a', "EgyptSat-A", 'renders', 0, 'xzj'],
  // Egypt's MisrSat-2 (2023), built with China (GCAT maker NCSC/DFHZ, bus 'CAST-2000?', 'Box + 2 Pan', span 4.0 m)
  ['misrsat-2', "MisrSat-2", 'renders', 0, '194x'],
  // KLEO Connect's Ka-band test pairs built by the CAS Innovation Academy for Microsatellites (GCAT owner KLEO/YUANX, bus KLA, 1.0 x 0.5 m, span 3.0 m, 'Box+pan'); matched to the builder's concept picture of KL-Beta, and KL-Alpha drawn the same (same bus and sizes in GCAT, no picture of it)
  ['kleo-connect', "KLEO Connect test satellite (KLA bus)", 'renders', 0, 'yk1 1 3ap 1'],
  // NearSpace Launch's 0.5U Dream Big ThinSat kits (2026-067); GCAT: bus 'Thinsat 0.5U', 0.5 kg, 0.05 x 0.1 m, span 0.3 m, 'Box+2 pan'; TRANSPORTER-16 OBJECT Y is GCAT's DB-BECON-2-VU by its launch piece
  ['nsl-thinsat-half', "NSL ThinSat (0.5U Dream Big)", 'renders', 0, '1gt2 5 2 a 4 7'],
  // SatVu's thermal-imaging satellites built by SSTL on its Carbonite platform (GCAT bus DarkCarb, 130 kg, 'Box+cone+1 pan?'); matched to SSTL's photographs and render of HotSat-1, which SSTL and ESA give the same design
  ['satvu-hotsat', "SatVu HotSat", 'dimensions', 0, '1gtt p1n'],
  // SSTL and Oxford Space Systems' X-band radar demonstrator on the Carbonite platform with a 3 m Wrapped Rib reflector (2026); GCAT 100 kg, 0.7 x 0.7 m, 'Box+Dish'
  ['sstl-carbsar', "SSTL CarbSAR", 'dimensions', 0, '1g05'],
  // the Canadian Space Agency's CASSIOPE (2013), carrying e-POP (now ESA's Swarm-Echo); GCAT MAC-200 bus, 481 kg, 'Hex prism+antennae'
  ['cassiope', "CASSIOPE", 'dimensions', 0, 'uap'],
  // the Canadian Space Agency's asteroid and space-surveillance microsatellite (2013), on a MOST-type bus; GCAT 74 kg, 'Box + 1 pan'
  ['neossat', "NEOSSat", 'dimensions', 0, 'u5t'],
  // exactEarth's AIS satellite on SSTL's SSTL-100 platform (2012); GCAT 95 kg, 0.6 x 0.6 m, 'Box+ 1 pan'
  ['exactview-1', "exactView-1", 'dimensions', 0, 'tv9'],
  // KAIST SaTReC's NEXTSat-1 (2018); GCAT 100 kg, 0.92 x 0.6 m, span 2.0 m
  ['nextsat-1', "NEXTSat-1", 'dimensions', 0, 'xsz'],
  // KAIST SaTReC's small X-band radar satellite (2023, Nuri); GCAT 180 kg, span 5.2 m; no photograph, matched to KAIST's drawing and render
  ['nextsat-2', "NEXTSat-2", 'renders', 0, '17s7'],
  // TUBITAK UZAY's Earth-observation microsatellite (2011); GCAT MS-100 bus, 95 kg, 0.6 m, 'Box + Ant'
  ['rasat', "RASAT", 'dimensions', 0, 't5r'],
  // JAXA's extreme-ultraviolet planetary telescope (2013) on NEC's NEXTAR bus; GCAT 340 kg, 4.0 x 1.0 m, span 6.0 m
  ['hisaki', "Hisaki (SPRINT-A)", 'dimensions', 0, 'uad'],
  // the Japan Amateur Radio League's 26-face amateur satellite of 1996; GCAT 50 kg, 'Poly + Ant'
  ['jas-2', "JAS-2 (Fuji-OSCAR 29)", 'renders', 0, 'iqe'],
  // Kyutech's space-weather microsatellite (2018, with GOSAT-2); GCAT 22.3 kg, 0.5 m polyhedron
  ['ten-koh', "Ten-Koh", 'dimensions', 0, 'xp9'],
  // Tohoku and Hokkaido Universities' 50 cm microsatellite (2014, with ALOS-2); GCAT 43 kg, 0.5 m
  ['rising-2', "RISING-2", 'dimensions', 0, 'uop'],
  // the University of Surrey's second satellite (1984), still in orbit; GCAT 60 kg, 0.6 x 0.4 m, span 6.5 m, 'Box + Ant'
  ['uosat-2', "UoSAT-2 (UoSAT-OSCAR 11)", 'dimensions', 0, 'bel'],
  // the US Naval Academy's 10-inch amateur satellite (2001); GCAT 10 kg, 'Box + Ant'
  ['pcsat', "PCSat (Navy-OSCAR 44)", 'dimensions', 0, 'ks3'],
  // INTA's two 14-face nanosatellites (2004, 2009); GCAT 20 and 22 kg, 0.5 m, 'Poly'
  ['inta-nanosat', "INTA Nanosat", 'dimensions', 0, 'lzh 5js'],
  // TU Berlin's TUBiX20 technology satellite (2017); GCAT 18 kg, octagonal cylinder
  ['technosat', "TechnoSat", 'renders', 0, 'x1p'],
  // AMSAT's 23 cm Microsat cubes of 1990 and 1993 (GCAT bus Microsat, 10 to 12 kg); the catalogue names 22826 ITAMSAT, where GCAT puts ITAMSAT at 22827 and Healthsat 2 at 22826: the catalogue's name is the one shown
  ['amsat-microsat', "AMSAT Microsat", 'dimensions', 0, 'fru 1u7 1'],
  // NASA/JPL and the University of Wisconsin's two identical 6U CubeSats (2024, Electron) on Blue Canyon buses, each carrying a TIRS thermal-infrared spectrometer; GCAT's 'Box+sail, 12.7 m' for them is ACS3's data and was not used
  ['prefire', "PREFIRE", 'dimensions', 0, '1a7d 2c'],
  // CU Boulder LASP's second Miniature X-ray Solar Spectrometer, a 3U CubeSat (2018, SSO-A)
  ['minxss-2', "MinXSS-2", 'dimensions', 0, 'xri'],
  // Kagawa University's tethered pair (2009, H-IIA), drawn docked as it flew: the tether only ever came out a few centimetres to tens of centimetres
  ['stars-kukai', "STARS (KUKAI), docked", 'dimensions', 0, 'pui'],
  // Shizuoka University's tethered debris-capture demonstrator (2026), drawn as the docked pair launched; whether the halves have split in orbit is not published
  ['stars-x', "STARS-X, docked", 'renders', 0, '1hmm'],
  // Skybox Imaging's first two SkySats (Dnepr, 2013 and 2014): shorter than the C series, no propulsion band, three stacked cell panels a face; the C series keeps skysat.glb
  ['skysat-ab', "SkySat-A and -B", 'dimensions', 0, 'uey i6'],
  // Azista BST Aerospace's first satellite, 'ABA First Runner' (Transporter-8, June 2023, on Exolaunch's CarboNIX); 80 kg
  ['afr-1', "ABA First Runner", 'dimensions', 0, '17yc'],
  // Meridian Space's first communications payload on a Kongsberg NanoAvionics MP42 bus (Transporter-18, 2026); GCAT's 'Disk + 2 pan' size does not fit the flight photograph, which was followed; unrelated to the Russian Meridian
  ['meridian-fcl', "Meridian Space First Customer Link", 'dimensions', 0, '25un'],
  // Orbitworks' (Marlan Space and Loft Orbital) first UAE-built commercial satellite on the Longbow bus (Transporter-18, 2026); no dimensions published
  ['altair-1', "Orbitworks Altair-1", 'renders', 0, '25up'],
  // MIT Lincoln Laboratory's 1.1 m hollow aluminium radar calibration spheres (1965 and 1971, the second ejected from OV1-21); GCAT bus LCS, 'Sphere', 34-38 kg
  ['lincoln-calibration-sphere', "Lincoln Calibration Sphere", 'dimensions', 0, '11t 345'],
  // Polar Orbiting Passive Atmospheric Calibration Spheres, launched 2013 with CASSIOPE; GCAT bus POPACS, 'Sphere', 0.1 m; POPACS 1 has re-entered
  ['popacs', "POPACS", 'dimensions', 0, 'uat 1'],
  // Russia's laser-ranging sphere of 2003 (2003-042F) by IPIE: 60 corner cubes in a brass body; GCAT 'Sphere'
  ['larets', "LARETS", 'dimensions', 0, 'lk8'],
  // smallsat-12 (2026-12-22): illustrative small-satellite forms, built in tools/smallsat-builder; each number checked against its name in the catalogue copy of 2026-12-21 and GCAT
  // E-Space's five Calistus satellites (2025-185, Electron); GCAT: owner and maker ESPACE, bus Calistus, 30 kg, 0.6 x 0.4 m, span 2.0 m, 'Box+ pan'; no public picture of the craft, so the kind, not any one craft
  ['espace-calistus', "an E-Space Calistus satellite", 'form', 1, '1edt 1 1 2 1'],
  // NearSpace Launch's RAPSat-1A slice (2025-052), GCAT's payload for that launch piece: bus 'Thinsat', 3.2 kg, 0.03 x 0.3 m, 'Box'; no picture of it, so drawn as the kind from NSL's sister slices
  ['nsl-thinsat', "a ThinSat slice", 'form', 1, '1csc'],
  // Planet's EDDA-1 (2026): GCAT gives it Planet's Pelican bus, the platform planet-pelican.glb draws; and PELICAN-12 (2026), a Pelican
  ['planet-pelican', 'Planet Pelican', 'dimensions', 0, '1h95 orz'],
  // models-families-13: end
  // models-families-14: begin -- forge #174, the families' fourteenth pass
  // DLR's Eu:CROPIS (2018), the spinning biology satellite
  ['eucropis', 'Eu:CROPIS', 'dimensions', 0, 'xsv'],
  // Planet's Tanager-1 (2024), the hyperspectral satellite with Carbon Mapper and NASA JPL, and Tanager-2 (2026), the second of the same
  // design (Planet Labs' Wikipedia page: the Tanager and Pelican satellites share one modular bus); the name is the design's
  ['tanager1', 'Planet Tanager', 'dimensions', 0, '1aor v5n'],
  // SSTL's TechDemoSat-1 (2014)
  ['tds1', 'TechDemoSat-1', 'dimensions', 0, 'ux8'],
  // models-families-14: end
  // models-families-15: begin -- forge #174, the families' fifteenth pass
  // MBRSC's Etihad-SAT (2025), the UAE's first radar satellite, with Satrec Initiative
  ['etihadsat', 'Etihad-SAT', 'dimensions', 0, '1csa'],
  // SUPARCO's PakTES-1A (2018): no usable picture, so an illustrative form at GCAT's size
  ['paktes1a', 'a PakTES-1A satellite', 'form', 1, 'xl5'],
  // SSTL's and Ghalam's KazSTSat (2018): no usable picture, so an illustrative form at GCAT's size
  ['kazstsat', 'a KazSTSat satellite', 'form', 1, 'xs7'],
  // ESA's ESEO (2018): no usable picture reachable, so an illustrative form at GCAT's size
  ['eseo', 'an ESEO satellite', 'form', 1, 'xsg'],
  // models-families-15: end
  // smallsat-14 (2026-12-22): more illustrative small-satellite forms, built in tools/smallsat-builder; each number checked against its name in the catalogue copy of 2026-12-21 and GCAT
  // Fortastra's twin Watchdog V0 rendezvous craft (Transporter-18, 2026); GCAT: 25 kg, hexagonal cylinder 0.4 x 0.2 m, span 1.0 m; no usable picture of the flight craft, so the kind, not the craft
  ['radix', "a hexagonal rendezvous smallsat", 'form', 1, '25vw 1'],
  // Ethiopia's first satellite (2019, Long March 4B), built with Chinese partners; GCAT: 70 kg, 0.5 x 0.3 m, span 0.5 m, 'Box + 2 pan'; no picture of the craft found, so the kind, not the craft
  ['etrss-1', "a small Earth-observation box", 'form', 1, 'ymo'],
  // Pakistan's PRSC-EO1 (January 2025, Long March 2D); the catalogue names 62725 PRSC-EO1, GCAT puts it at 62726: the catalogue's name is the one shown; GCAT: 500 kg, 2.0 x 1.5 m, span 8.0 m; no picture of the craft found, so the kind, not the craft
  // collection D7: end
  // models-families-16: begin -- forge #174, the families' sixteenth pass
  // TASA's FORMOSAT-8A (2025), the first of Taiwan's FORMOSAT-8 constellation
  ['formosat8a', 'FORMOSAT-8A', 'dimensions', 0, '1ffu'],
  // ABAE's VRSS-1 'Francisco de Miranda' (2012), on CAST's CAST-2000 bus
  ['vrss1', 'VRSS-1', 'dimensions', 0, 'txa'],
  // models-families-16: end
  // models-families-17: begin -- forge #174, the families' seventeenth pass
  // MBRSC's MBZ-SAT (2025), the UAE's high-resolution imaging satellite
  ['mbzsat', 'MBZ-SAT', 'renders', 0, '1cbm'],
  // models-families-17: end
  // models-families-18: begin -- forge #174, the families' eighteenth pass
  // GeoEye-1 (2008), on General Dynamics' SA-200HP bus
  ['geoeye1', 'GeoEye-1', 'renders', 0, 'ppv'],
  // Canada's Sapphire (2013): no usable picture, so an illustrative form at GCAT's size
  ['sapphire', 'a Sapphire satellite', 'form', 1, 'u5s'],
  // KARI's STSAT-3 (2013): no usable picture, so an illustrative form at GCAT's size
  ['stsat3', 'an STSAT-3 satellite', 'form', 1, 'uf2'],
  // LAPAN's LAPAN-A3 (2016): no usable picture, so an illustrative form at GCAT's size
  ['lapana3', 'a LAPAN-A3 satellite', 'form', 1, 'w3n'],
  // Stuttgart's Flying Laptop (2017): no usable picture, so an illustrative form at GCAT's size
  ['flp', 'a Flying Laptop satellite', 'form', 1, 'x1r'],
  // TASA's FORMOSAT-7R / TRITON (2023): no usable picture, so an illustrative form at GCAT's size
  ['formosat7r', 'a FORMOSAT-7R satellite', 'form', 1, '18rl'],
  // models-families-18: end
  ['prsc-eo1', "an Earth-observation satellite with two wings", 'form', 1, '1ced 3vj u7'],
  // smallsat-15 (2026-12-22): small satellites from Chinese launches, built in tools/smallsat-builder; each number checked against its name in the catalogue copy of 2026-12-21 and GCAT
  // the first 12 satellites of the Three-Body Computing Constellation (ADA Space with Zhejiang Lab, Long March 2D, 14 May 2025); ten are of this type and two are a larger type, and no public source says which letters those two are, so all twelve wear this file
  ['ada-computing', "ADA Space computing satellite", 'dimensions', 0, '1dda 1 1 1 1 1 1 1 1 1 1 1'],
  // MinoSpace's Yizheng-1, 72 kg, sub-metre imager (2019, Long March 4B); GCAT gives 44881 to TianQin-1 and Yizheng-1 to an unnumbered piece: the catalogue's name is the one shown
  ['tianyan-01', "Tianyan-01 (Yizheng-1)", 'renders', 0, 'ymp'],
  // MinoSpace's StarTime-8, a 10 kg 6U imager (2019, Long March 4B)
  ['tianyan-02', "Tianyan-02 (StarTime-8)", 'renders', 0, 'ymq'],
  // a 100 kg imager launched in March 2025 (GCAT owner TLCJ/ZZQY, 'Box + 2 pan?'); no picture of the craft found, so the kind, not the craft, drawn in the maker's current MN50 form
  ['tianyan-23', "a 100 kg Earth-imaging microsatellite", 'form', 1, '1crt'],
  // Sun Yat-sen University's TianQin-1 gravitational-wave technology test satellite, about 103 kg, carrying CAMSAT's CAS-6 amateur payload (2019, Long March 4B)
  ['tianqin-1', "TianQin-1 (CAS-6)", 'dimensions', 0, 'ymn'],
  // Harbin Institute of Technology's 19 kg amateur and education satellite (August 2026, Long March 6C)
  ['by70-4', "BY70-4", 'dimensions', 0, '25it'],
  // the Bufeng-1 sea-surface wind pair (2019, Long March 11 from the sea); no picture of the craft found, so the kind, not the craft
  ['bufeng-1', "a small GNSS-reflectometry wind satellite", 'form', 1, 'y6u 1'],
  // CETC's Zhongdian Wangtong 1B / Tianxiang 2 Ka-band test satellite (2019, Long March 11 from the sea); no picture of the craft found, so the kind, not the craft
  ['wt-1b', "a box-shaped communications test microsatellite", 'form', 1, 'y70'],
  // the Shuntian test satellite (2019, Long March 4B); no picture of the craft found, so the kind, not the craft
  ['shuntian', "a box-shaped microsatellite with body-mounted cells", 'form', 1, 'ymu'],
  // the Weilai-1R satellite (2019, Long March 4B); no picture of the craft found, so the kind, not the craft
  ['weilai-1r', "a box-shaped microsatellite with two solar wings", 'form', 1, 'yms'],
  // ADA Space's Xingshidai 20 (February 2024, Jielong-3); no picture of the craft found, so the kind, not the craft
  ['xingshidai-20', "a small box satellite with three solar panels", 'form', 1, '19gm'],
  // the Jing'an Dream Star student satellite (August 2026, Long March 6C); about 350 mm, about 50 kg; no picture of the craft found, so the kind, not the craft
  ['jamx01', "a cube-shaped student microsatellite with two solar wings", 'form', 1, '25iu'],
  // models-families-19: begin -- forge #174, the families' nineteenth pass
  // Satellogic's NUSAT-56, -57 and -64 (2026) and TSAT-1A (2024, Satellogic's NewSat Mark V for Urugus, GCAT's 'Newsat V' bus): Satellogic
  // flies one form factor, the one satellogic-newsat.glb draws (its registry row)
  ['satellogic-newsat', 'Satellogic NewSat', 'dimensions', 0, '19v6 vzi b 5c'],
  // ESA's FLEX (2026), the FLuorescence EXplorer on Thales Alenia Space's Myriade bus: no published size, so an illustrative form laid
  // out after ESA's rendering
  ['flex', 'a FLEX satellite', 'form', 1, '25ox'],
  // Satrec Initiative's SpaceEye-T1 (2025): no usable picture, so an illustrative form at GCAT's size
  ['spaceeyet', 'a SpaceEye-T satellite', 'form', 1, '1csd'],
  // smallsat-16 (2026-12-22): more small satellites from the free pool, built in tools/smallsat-builder; each number checked against its name in the catalogue copy of 2026-12-21 and GCAT
  // NRL's PL153, a 27 inch Block III POPPY electronic-intelligence satellite of POPPY 5 (1967); GCAT bus NRL MULTI, 77 kg; no photograph of PL153 itself, so it is drawn to the Block III photographs
  ['poppy-block3', "NRL POPPY Block III", 'dimensions', 0, '27u'],
  // Iran's Sina-1, built by Polyot (2005, Kosmos-3M); no picture of the craft found, so the kind, not the craft
  ['sinah-1', "a box-shaped Earth-observation microsatellite with two solar wings", 'form', 1, 'mal'],
  // Chile's SSOT / FASat-Charlie on Astrium's AstroSat-100 (2011, Soyuz); the body and NAOMI telescope follow the CC0 integration photograph, but no picture of the deployed craft was found, so the wings are ours
  ['ssot', "an AstroSat-100 Earth-imaging microsatellite", 'form', 1, 'tbv'],
  // EOS Data Analytics' first imaging satellite on Dragonfly Aerospace's bus (January 2023, Transporter-6), 178 kg
  ['eos-sat-1', "EOS SAT-1", 'dimensions', 0, '16h9'],
  // Space-Pi's school-built OrbiCraft-Pro 3U with a small telescope (2023, Soyuz)
  ['umka-1', "UmKA-1", 'dimensions', 0, '1844'],
  // Inversion Space's Ray return-capsule demonstrator (January 2025, Transporter-12), 44 kg
  ['inversion-ray', "Inversion Space Ray", 'dimensions', 0, '1cbn'],
  // Xona Space's two in-house Pulsar test satellites (2026); no picture of the craft found, so the kind, not the craft beyond a factory photograph of the flat body
  ['xona-pts', "a flat-panel LEO navigation test satellite with two solar wings", 'form', 1, '2612 b'],
  // UTIAS Space Flight Laboratory's 3U CanX-2 (2008, PSLV)
  ['canx-2', "CanX-2", 'dimensions', 0, 'pau'],
  // Ecuador's EXA 1U CubeSats (2013), with their long wings; Krysaor is drawn as Pegaso's twin on EXA's word
  ['nee-pegaso', "NEE-01 Pegaso", 'dimensions', 0, 'u7j 82'],
  // Georgia Tech's twin 1.5U laser-ranging CubeSats (2018, SSO-A)
  ['range-cubesat', "RANGE CubeSat", 'renders', 0, 'xrx'],
  // Tyvak International's 6U ELO Alpha for Eutelsat (2020, Vega VV16/18)
  ['elo-alpha', "ELO Alpha", 'dimensions', 0, '118v'],
  // the US Army SMDC's SNaP-3 (2015, Atlas V); no picture of the craft found, so the kind, not the craft
  ['snap-3', "an SMDC SNaP-3 3U CubeSat", 'form', 1, 'vm7'],
  // the US Space Force STP-27RM Monolith built by SDL (2021, Electron); no picture of the craft found, so the kind, not the craft
  ['monolith', "a 12U CubeSat with a deployed sensor on a truss", 'form', 1, '11uk'],
  // the Long March 11 Y2 fourth stage (2016) with CAMSAT's CAS-2T and KCHT's KS-1Q, which never separated from it; no picture of the craft found, so the kind, not the craft
  ['cz11-stage4-cas2t', "a Long March 11 fourth stage with two attached CubeSats", 'form', 1, 'waf'],
  // Apogeo Space's 0.3U PicoSats for its IoT constellation (2023, 2024)
  ['apogeo-pico', "Apogeo Space PicoSat", 'dimensions', 0, '1906 1pg'],
  // BME's 3P PocketQube HUNITY (2025)
  ['hunity', "HUNITY", 'dimensions', 0, '1ffy'],
  // the Portland State Aerospace Society's 1.5U OreSat0.5 (2024)
  ['oresat0-5', "OreSat0.5", 'dimensions', 0, '1ap9'],
  // KAIST's 3U Hall-thruster demonstrator (2025, Nuri); GCAT may swap it with Sejong-4 on the same launch: the catalogue's name is the one shown
  ['k-hero', "K-HERO", 'dimensions', 0, '1ffo'],
  // AAC SpaceQuest's 4U Sedna AIS satellites (Sedna-2, January 2025, Transporter-12)
  ['sedna', "AAC SpaceQuest Sedna", 'dimensions', 0, '1cq9'],
  // NASA Johnson's R5-S10 6U XL inspection CubeSat (2026)
  ['r5-s10', "NASA R5-S10", 'dimensions', 0, '25s1'],
  // UNSW Canberra and DSTG's 6U Buccaneer Main Mission for over-the-horizon radar calibration (2025)
  ['buccaneer-mm', "Buccaneer Main Mission", 'dimensions', 0, '1cst'],
  // Science Tokyo's 3U deployable-membrane demonstrator (2026)
  ['origamisat-2', "OrigamiSat-2", 'renders', 0, '1h2z'],
  // LusoSpace's 8U Lusiada VDES satellites on AAC's platform (Torga is Lusiada-7, 2026); the deployed VDES antenna is our guess, as no picture of it is public
  ['lusiada', "LusoSpace Lusiada", 'dimensions', 0, '25s2'],
  // Daejeon's 16U-class, about 23.6 kg satellite (2026); GCAT may swap pieces on this launch: the catalogue's name is the one shown
  ['daejeonsat-1', "DaejeonSat-1", 'dimensions', 0, '25wn'],
  // models-families-20: begin -- forge #174, the families' twentieth pass: numbers onto files that draw their design or their kind
  // Roscosmos's Kanopus-V-IK (2017), the infrared craft of the Kanopus-V series on the same VNIIEM bus (GCAT: 'Kanopus', as Kanopus-V 3 to 6);
  // its cameras differ (registry row kanopus-v), so it wears the series' file as the kind of thing (generic), not as its own
  ['kanopus-v', 'a Kanopus-V series satellite', 'dimensions', 1, 'x1l'],
  // JAY-C, JAY-D1, JAY-D2 (2025; GCAT: UTIAS, SFL's 'Defiant' bus, 35 kg): the HawkEye 360 DEFIANT shape under a name that does not claim the
  // operator (defiant-bus.glb, a copy of hawkeye360-defiant.glb), as the kind of thing
  ['defiant-bus', "a craft on SFL's DEFIANT bus", 'dimensions', 1, '1ccp 3 1'],
  // EMISAT (2019; GCAT: ISRO, SSB-2 bus, 436 kg, the size of HySIS): HySIS's shape under a name that does not claim the mission (ims2-bus.glb,
  // a copy of hysis.glb), as the kind of thing
  ['ims2-bus', "a satellite on ISRO's IMS-2 bus", 'renders', 1, 'y0e'],
  // models-families-20: end
  // models/layers-17: begin -- the layers lead's leftovers on the stations and visual layers (registry/models.yaml rows of the same ids); each number
  // checked against its name in CelesTrak's stations and visual files of 2026-12-22 and in GCAT
  // AST SpaceMobile's Block 1 BlueBirds SPACEMOBILE-001 to -005 (2024-163; GCAT: 1 500 kg, the BlueWalker 3 design): the 693 sq ft array
  ['bluebird-block1', 'BlueBird Block 1', 'dimensions', 0, '1b3p 1 1 1 1'],
  // the Block 2 BlueBirds SPACEMOBILE-006 and -008 to -013 (GCAT 'BB Block-2', 5 850 kg), and by name any later SPACEMOBILE- craft: AST launches
  // only Block 2 from BlueBird 6 on, and the five Block 1 numbers above keep their own row
  ['bluebird-block2', 'BlueBird Block 2', 'renders', 0, '1fvk 1th 1 1 nnd 1 1', 'SPACEMOBILE-'],
  // ALOS (DAICHI) (2006), JAXA's: its own file, off the radar blade it wore as the kind of thing (scene/realmodels.js no longer routes 28931)
  ['alos', 'ALOS (DAICHI)', 'dimensions', 0, 'mbn'],
  // (KORONAS-FOTON's layers-17 row is dropped in merge train batch 13: main's big-5 build to the Commons rendering keeps the number.)
  // the two CubeSats of the stations layer that the operators have photographed: DUPLEX (6U, NASA's photograph) and KNACKSAT-2 (3U, KMUTNB's),
  // off the 6U and 3U forms they wore (data/cubesats.js keeps their rows; a FAMILIES number wins)
  ['duplex', 'DUPLEX', 'dimensions', 0, '1fmi'],
  ['knacksat-2', 'KNACKSAT-2', 'dimensions', 0, '1g83'],
  // models/layers-17: end
  // models/named-1: begin -- the last named satellites without a file of their own (the final gap pass of 2026-12-22); each row's registry entry cites its sources
  // ISRO's Cartosat-3 (IRS-2 bus, 1 625 kg), to ISRO's own drawing of it deployed (URSC, GODL-India); not the Cartosat-2 craft, which look different
  ['cartosat-3', 'Cartosat-3', 'dimensions', 0, 'ykk'],
  // MDA's CHORUS-C (GCAT bus 'Radarsat', 2 200 kg), to MDA's renderings; CHORUS-X (ICEYE) is another craft and keeps its own route
  ['chorus-c', 'CHORUS-C', 'renders', 0, '26dl'],
  // Hongqing's Honghu-03 test satellite (GCAT bus 'HQ', 500 kg), to the rendering published with its launch report; Honghu-1 and -2 (50 kg) are other craft
  ['honghu-3', 'Honghu-03', 'renders', 0, '25g2'],
  // Zhiwei's Haidian-1, DEAR-6 and DEAR-11 joined (about 1 400 kg), to Zhiwei's photograph of the stack
  ['haidian-1', 'Haidian-1 (DEAR-6 and DEAR-11)', 'dimensions', 0, '26d1'],
  // OHB Sweden's GMS-T on its InnoSat platform (50 kg), to the picture in OHB Sweden's InnoSat data sheet
  ['gms-t', 'GMS-T', 'renders', 0, '10j6'],
  // Xiguang-4 01 (GCAT 200 kg, 3.0 m, 7.0 m span): no picture of the craft, so GCAT's size with an imaging smallsat's layout, the kind and not the craft
  ['xiguang-4', 'a sub-metre imaging satellite with three cameras', 'dimensions', 1, '261i'],
  // TJS-27A (CAST) and TJS-27B (SAST): GCAT gives both 4.0 m, 2.0 m and 10 m; nothing of either is public, so one form for both
  ['tjs-27-form', 'a Chinese communications test satellite', 'form', 1, '25am 2'],
  // models/named-1: end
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
  // models-families-13: end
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
  // the small solid motors GCAT names Star 13A, the Vanguard kick motor, the Qaem-100, Chollima-1 and Hyunmoo SLV upper stages and a
  // CANYON apogee motor (the Waxwing has its own file since layers-20; the Star 24, 26B and 27 have their own files since collection D9, and the SVM, MAGE 1, FG-36, KM, Rubis and other
  // named motors have rows of their own there): the kind of thing
  ['kick-small-form', 'a small solid kick motor', '', 1, 'c 4 1xt 9o 1xy 7qj x5v 2s 8t 1ql', 1],
  // the large liquid stages GCAT names (the SLS ICPS, the Long March 10B second stage) are on rows of their own in collection D10
  // CZ-12B R/B that GCAT names CZ-12B Stage 2
  ['liquid-medium-form', 'a Long March 12B second stage (form; its size is not published)', 'form', 1, '1hhr', 1],
  // the medium liquid stages GCAT names (H-I Stage 2, Zhuque-2E and Long March 6C Stage 2) are on rows of their own in collection D10, the
  // Lijian-2 second stage in collection D8
  // the small liquid stages GCAT names (Falcon 1 Stage 2, Long March 6 Stage 3, Volga) are on rows of their own in collection D10
  // the bodies GCAT names a payload, subsatellite, attached experiment, piece of debris or a spurious or unidentified entry: the kind of thing
  ['small-piece-form', 'a small object catalogued as a rocket body', '', 1, 'bu 8d 1qc 196 5h 4sk lu 3y6 p20 7b2 204 1ff 96 26g', 1],
  // SL-12 R/B(AUX MOTOR) that GCAT names SOZ
  ['soz-motor-form', 'a Proton Blok D/DM ullage motor (SOZ; form, its size is GCAT\'s)', 'form', 1, '3p1 1 20i vu 3wm 1 ik 1 95 1 cd 1 5v 1 1x 3 ag 1 1m 1 in 1 1hk 1 m2 1 a5 2 62 2t 69 1 f8 1 al 1 5r 6 nc 114 1 19u 1 2re 7z 1 l4 2 206 1 39 1 rd 1 2f 1 21e 1 82 1 kg 1', 1],
  // DELTA 1 R/B and R/B(2), N-1 R/B and DELTA 2 R/B(2) that GCAT names Star 37D, 37C, 37N or 37FM
  ['star37-form', 'a Star 37 motor (form; this variant\'s size is not published)', 'form', 1, '2k3 q0 1b 1k n em tu pj 14g 9y 1il 1jo mm 99u 31 dr lf', 1],
  // YZ-1, YZ-1S and YZ-2 R/B that GCAT names Yuanzheng
  ['yz-form', 'a Yuanzheng upper stage (form; its size is not published)', 'form', 1, 'vfz fp ek 2h tu 2y 2t 12 9c l k p 1m n8 6z 1z an2 1ae nv 454', 1],
  // models-families-19: end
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
  // collection D10 (models/layers-19, 22 Dec 2026): begin -- the same form; the liquid upper stages that still wore the D7 size-class forms
  // (liquid-small-form, liquid-medium-form, liquid-large-form): on files of their own where the stage's size is published in an open source
  // (tools/stage-builder/stages_d10.py: the SLS ICPS and the H-I second stage built from dimensions; the Long March 6 third stage and the
  // Volga as forms at their published size, no open picture of either being public), and on the form under a card that names the stage
  // where its size is not published. Lists from CelesTrak's satellite catalogue of 20 Dec 2026, each number matched to its stage by GCAT
  // (satcat.tsv of 2026-12-22). tests/test_stages_d10.mjs holds them, and no number is on two lists.
  // SLS R/B 54258 that GCAT names ICPS 01 (bus ICPS, RL10B-2; in solar orbit by GCAT, CelesTrak still lists it), with its Orion stage adapter
  ['icps', 'an SLS upper stage (ICPS) with its Orion stage adapter', 'dimensions', 0, '15v6', 1],
  // H-1 R/B 20491 that GCAT names H-I-21F Stage 2 (LE-5; 10.3 m by 2.5 m)
  ['h1-stage2', 'an H-I second stage', 'dimensions', 0, 'ft7', 1],
  // CZ-6 R/B that GCAT names CZ-6 Yn Stage 3 (bus CZ-6 Stage 3): 0.786 m by 2.25 m published, no open picture
  ['cz6-stage3-form', 'a Long March 6 third stage (form at its published size; no picture of it is public)', 'form', 1, 'yk0 39r 12', 1],
  // VOLGA R/B that GCAT names Volga 14S46 No. 9 and No. 10 (bus Volga): 1.025 m by 2.72 m published, no open picture
  ['volga-form', 'a Soyuz-2.1v Volga upper stage (form at its published size; no open picture of it)', 'form', 1, '1cjd 4ij', 1],
  // CZ-10B R/B 69974 that GCAT names CZ-10B Stage 2 (GCAT's 20 m is flagged uncertain; only the 5 m width is published)
  ['liquid-large-form', 'a Long March 10B second stage (form; its size is not published)', 'form', 1, '1hzq', 1],
  // ZHUQUE-2E R/B 69537 that GCAT names Zhuque-2E Y6 Stage 2 (bus ZQ-2 St 2): built at GCAT's 12.0 m by 3.4 m (layers-20, 23 Dec 2026),
  // laid out from the Commons rendering and LandSpace's photographs; the other Zhuque-2E second stages GCAT lists have re-entered
  ['zq2e-stage2', "a Zhuque-2E second stage (built at GCAT's size; its own length is not published)", 'dimensions', 0, '1hnl', 1],
  // CZ-6C R/B that GCAT names CZ-6C Yn Stage 2 (only its 2.9 m width is published; GCAT's 8.0 m is flagged uncertain)
  ['liquid-medium-form', 'a Long March 6C second stage (form; its length is not published)', 'form', 1, '25iw ta', 1],
  // FALCON 1 R/B 35579 that GCAT names Falcon 1 F005 Stage 2 (only the vehicle's 1.7 m width is published; GCAT's 4.5 m is flagged uncertain)
  ['liquid-small-form', 'a Falcon 1 second stage (form; its length is not published)', 'form', 1, 'rgb', 1],
  // BLACK ARROW R/B 5581 that GCAT names Waxwing R-3 (bus Waxwing), the third stage that put Prospero in orbit: 1.22 m by 0.69 m published
  // (layers-20, 23 Dec 2026)
  ['waxwing', 'a Waxwing motor, the Black Arrow third stage', 'dimensions', 0, '4b1', 1],
  // collection D10: end
];

// layers-12: begin -- LAUNCH LIBRARY'S PADS WITH A FILE OF THEIR OWN (layer ground-sites; data/parsers.js names each `pad-ll2-<LL2 id>`). They
// were all the generic launch platform (scene/realmodels.js bySiteClass.pad). Here and not in realmodels.js for the first visit's bytes, as
// the families are; scene/heroes.js holds a Launch Library pad's file until this table is in, so the platform never shows first and swaps.
// [file (`${id}.glb`, as a family row names it), LL2 pad id, the pad's own title (realmodels.js routeTitle), the card's name (what the file is and how it differs), spanM (the file's
// largest side, metres: scene/heroes.js draws it at that size), arrive spans, how it is made (layers-21: `made`, and `generic` where a pad wears
// another's file or a form as the kind of thing)]. A file built here from published dimensions is registry/models.yaml kind built-from-dimensions
// (the card's `made: 'dimensions'` sentence); a form is kind illustrative (`made: 'form'`, always generic). Each id is checked against its pad's name
// in Launch Library's upcoming list of 2026-12-22 (tests/test_pads_l12.mjs).
const D = { made: 'dimensions' }, G = { made: 'dimensions', generic: true }, F = { made: 'form', generic: true };
export const PADS = [
  // 'Launch Complex 39A', Kennedy Space Center (registry/models.yaml `lc-39a`)
  ['lc-39a', 87, 'Launch Complex 39A, Kennedy Space Center', 'LC-39A as it stands today, no rocket on it, its crew access arm gone (removed in 2026), no erector, ramp or hangar drawn', 222, 1.6, D],
  // 'Space Launch Complex 40', Cape Canaveral: the file layers-9 built for the hand-kept SLC-40 row (`spacex-slc-40`), the same pad
  ['slc-40', 80, 'Space Launch Complex 40', 'SLC-40, no rocket on it, its erector lowered, no hangar drawn', 246, 1.6, D],
  // 'Space Launch Complex 41', Cape Canaveral (`slc-41`)
  ['slc-41', 29, 'Space Launch Complex 41', 'SLC-41 between launches, no rocket or launch platform on it (they wait in the VIF), no tanks or water tower drawn', 252, 1.6, D],
  // 'Space Launch Complex 4E', Vandenberg (`slc-4e`)
  ['slc-4e', 16, 'Space Launch Complex 4E', 'SLC-4E, no rocket on it, its erector lowered, no hangar drawn', 132, 2, D],
  // 'Ariane Launch Area 4', Kourou (`ela-4`)
  ['ela-4', 67, 'Ariane Launch Area 4 (ELA-4)', 'ELA-4, no rocket on it, its mobile gantry rolled back, its flame trenches drawn shallow', 230, 1.6, D],
  // '31/6', Baikonur: drawn with Gagarin's Start's file (`baikonur-site-1`). Site 31/6 was built in 1958 to 1960 as the R-7's second launch
  // complex, on 'the experience gained during the construction of Site 1/5', with 'The flame trench ... scaled down' (Wikipedia, 'Baikonur
  // Cosmodrome Site 31', read 2026-12-22): the same kind of R-7 launch system, not this pad's own pit and service platform. The name says so.
  ['baikonur-site-1', 20, 'Baikonur Site 31/6', "Gagarin's Start (Site 1), the R-7 pad Site 31/6 was built after: its own smaller pit and service platform are not drawn", 288, 1.4, D],
  // layers-21 (2026-12-23): the other twenty pads Launch Library's upcoming list named on 2026-12-22, each checked against its name there
  // (tests/test_pads_l21.mjs). Sixteen files of their own built from published dimensions and pictures (tools/pad-builder/, registry/models.yaml)
  ['lc-39a-starship', 203, 'Launch Complex 39A Starship pad, Kennedy Space Center', "LC-39A's Starship pad, no rocket on it, its catch arms parked low; no catch tower, deluge pond or tank farms drawn beyond four tanks", 160, 1.6, D],
  ['slc-2w', 39, 'Space Launch Complex 2W, Vandenberg', 'SLC-2W as Firefly uses it, no rocket on it, its erector lowered; no integration building drawn', 127, 1.8, D],
  ['lc-36', 121, 'Launch Complex 36, Cape Canaveral', 'LC-36 as it stood after its May 2026 explosion, no rocket and no erector on it, one of its two lightning towers left; the rebuilt pad is not drawn', 322, 1.4, D],
  ['ela-1', 34, 'Vega Launch Area (ELA-1), Kourou', 'ELA-1, no rocket on it, its mobile gantry rolled back; no water tower drawn', 129, 1.6, D],
  ['mahia-lc-1b', 185, 'Rocket Lab Launch Complex 1, Pad B', 'Pad B of Launch Complex 1, no rocket on it, its strongback lowered; no hangar drawn', 44, 2, D],
  ['xichang-lc-3', 66, 'Launch Complex 3, Xichang', 'Xichang LC-3, no rocket on it, its swing platforms folded back; no umbilical arms drawn', 100, 1.6, D],
  ['jiuquan-la-94', 22, 'Launch Area 94 (SLS-2), Jiuquan', 'Jiuquan LA-94, no rocket on it, its swing platforms folded back; no umbilical arms drawn', 100, 1.6, D],
  ['jiuquan-lm-12', 247, 'Long March 12 pad, Jiuquan', 'the Long March 12 pad at Jiuquan, no rocket or erector on it; no propellant shed or flare stack drawn', 130, 1.6, D],
  ['haiyang-ship', 89, 'Haiyang sea launch: the ship Dong Fang Hang Tian Gang', 'the launch ship Dong Fang Hang Tian Gang above its waterline, no rocket on its deck; its deck shelter not drawn', 163, 1.6, D],
  ['wenchang-clc-2', 219, 'Commercial Pad 2, Wenchang', 'Pad No. 2 of the Hainan commercial launch site, no rocket or erector on it; no pipe runs drawn', 150, 1.6, D],
  ['tanegashima-lp-2', 209, 'Yoshinobu Launch Pad 2, Tanegashima', 'LP-2, no rocket on it, its mobile launcher back in the assembly building; no assembly building drawn', 103, 1.6, D],
  ['uchinoura-mu', 47, 'Mu Center, Uchinoura', "the Mu Center, no rocket on it, its launcher swung in and the tower's doors shut; no control centre drawn", 137, 1.6, D],
  ['kii', 220, 'Space One Launch Pad, Spaceport Kii', "Space One's pad, no rocket on it, its service tower over the stand; no motor store or command building drawn", 141, 1.6, D],
  ['sdsc-flp', 50, 'First Launch Pad, Sriharikota', 'the First Launch Pad, no rocket on it, its service tower rolled back; no integration facility drawn', 180, 1.6, D],
  ['sdsc-slp', 82, 'Second Launch Pad, Sriharikota', 'the Second Launch Pad, no rocket and no launch pedestal on it; no assembly buildings drawn', 171, 1.6, D],
  ['bowen-eris', 238, 'Eris Pad, Bowen Orbital Spaceport', 'the Eris pad, no rocket on it, its transporter-erector back in the assembly building; no assembly building drawn', 81, 1.8, D],
  // Launch Library's 'Unknown Pad' rows: the pad is not named, so each wears the kind of thing and says so (generic). Mahia's is Pad B's file (Pad A
  // is 'basically a replica'); Plesetsk's Soyuz flights wear Gagarin's Start, an R-7 pad of the same kind; Cape Canaveral's (Falcon 9 flights) and
  // Wallops's (a small rocket) are forms (tools/pad-builder/padform.py, registry kind illustrative)
  ['mahia-lc-1b', 210, 'Rocket Lab Launch Complex 1, Mahia', 'Pad B of Launch Complex 1, no rocket on it, its strongback lowered (Launch Library does not say which pad; Pad A is its near copy)', 44, 2, G],
  ['baikonur-site-1', 48, 'A Soyuz pad at Plesetsk', "Gagarin's Start at Baikonur, an R-7 pad of the kind Plesetsk's Soyuz pads are, no rocket on it (Launch Library does not say which pad; theirs are not drawn)", 288, 1.4, G],
  ['cape-pad-form', 72, 'A Falcon 9 pad at Cape Canaveral', 'a Falcon 9 pad at Cape Canaveral, no rocket on it (Launch Library does not say which pad, so neither SLC-40 nor LC-39A is drawn)', 135, 1.6, F],
  ['wallops-pad-form', 177, 'A small-rocket pad at Wallops', 'a small-rocket pad at Wallops, no rocket on it (Launch Library does not say which pad, so none is drawn)', 51, 1.8, F],
];
// layers-12: end
