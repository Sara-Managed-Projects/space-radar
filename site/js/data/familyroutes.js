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
  // models-megacon-4 (internal #75, #886): every Amazon Leo (Kuiper) production craft, KUIPER-n; the 427 numbers of the catalogue of 2026-12-21
  // and, by the prefix, every KUIPER-n launched after it. Built from Amazon's renders and arXiv:2601.07708 (registry row kuiper)
  ['kuiper', 'an Amazon Leo (Kuiper) satellite', 'renders', 1, '1d64 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 ku 1 1 1 1 1 1 1 1 1 1 1 2 1 1 1 1 1 1 1 1 1 1 1 1 1 82 1 1 1 1 2 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 85 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 gv 1 1 1 1 1 1 1 1 1 1 1 1 1 3 1 1 1 1 1 2 1 1 1 4f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 wb 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 gt 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 lm 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 7b 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 r 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 8t 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 89 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 3s 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 ofo 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1', 'KUIPER-'],
  // models-megacon-4 (internal #58): every Qianfan (Thousand Sails) craft, QIANFAN-n and the QIANFAN n OBJECT x records of the same launches; the 275
  // numbers of the catalogue of 2026-12-21 and, by the prefix, every QIANFAN-n launched after it (registry row qianfan)
  ['qianfan', 'a Qianfan (Thousand Sails) satellite', 'renders', 1, '1al7 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 w4 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 il 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 eq 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 9x 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 27d 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1zu 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 bo 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 e 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 5o 1 1k 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 2 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 am 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 v 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 ns9 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 2 fd 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1', 'QIANFAN-'],
];
