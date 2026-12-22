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
];
