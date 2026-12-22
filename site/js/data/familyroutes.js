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
];
