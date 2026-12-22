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
  // smallsat-2 (2026-12-22): small-satellite families, built in tools/smallsat-builder; each number checked against its name in the catalogue copy of 2026-12-21 and GCAT
  // GCAT: maker ARGOT, bus HAWK, 'Box+2 pan', 65 kg for every IRIDE-MS2-HEO
  ['iride-hawk', "IRIDE HEO (Argotec HAWK)", 'dimensions', 0, '1cdl 1fz 1 2 5 6 3 2 3e2 1 1 1 1 1 1'],
  // GCAT: maker OHBI, bus Eaglet, 'Box+2 pan', 25 kg for every IRIDE-MS1-EAGLET
  ['iride-eaglet', "IRIDE Eaglet II", 'dimensions', 0, '1fgn 1 1 1 1 1 1 1 1ch 2 1 1 1 1 8 1 p1e 6 2 2 1 4 1 1'],
  // GCAT gives every one of these bus ARROW, 150 kg, 1.3 x 1.0 m, span 5.0 m, 'Trapezoid+2 pan'; drawn as the EarthDaily craft, eight of the ten (YAM-8 and -9 carry other payloads on the same bus)
  ['yam-arrow', "YAM (Airbus Arrow bus)", 'dimensions', 0, '1ct2 10u 1mq 1rt 1 1 4 6 5 oc'],
  // GCAT: 87-91 kg, about 1 m, LeoStella's bus with Loft's hub, as Gunter's Space Page and the photograph of YAM-7 show; YAM-3 (48915) is left out because the sources disagree on its bus
  ['yam-leostella', "YAM (LeoStella bus)", 'dimensions', 0, '16hw 34i 12a'],
  // GCAT 2026-004, bus 'Kepler Gen2B', built by Kepler, 300 kg, 1.0 x 1.5 m, span 6.0 m; the ten of one design in Kepler's photographs
  ['kepler-aether', "Kepler AETHER (tranche 1)", 'dimensions', 0, '1fzi 1 1 1 1 1 1 1 1 1'],
  // GCAT: maker KEPLER/UTIAS SFL, bus Aether, 'Box + 2 pan', 125 kg, 0.5 m, span 2.0 m: an earlier, different craft from AETHER-3 to -12
  ['kepler-aether-2', "Kepler AETHER-2 (pathfinder)", 'dimensions', 0, '18zf'],
  // SpaceQuest's 25 cm cubes; eoPortal and SpaceQuest show AprizeSat 3 to 10 as one design; GCAT 11-14 kg. AprizeSat 1 and 2 (2004) are left out: no picture of them
  ['aprizesat', "AprizeSat", 'dimensions', 0, 'rj8 2 1mi 1 193 9 gh 1'],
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
  // HEAD Aerospace's five VDES/AIS microsatellites of 2023-121 on IMICAS's WN100 bus; GCAT 40 kg, 'Box + 2 Pan'; no picture of the craft or the bus is public
  ['head-wn100', "a HEAD-3 satellite (WN100 bus)", 'form', 1, '18gq 1 1 1 1'],
  // the nine York-built Tranche 0 Transport Layer satellites on the S-CLASS bus (2023-050 and 2023-133); GCAT 300 kg, 1.0 m; no deployed picture of the craft is public
  ['sda-t0-york', "an SDA Tranche 0 Transport satellite by York", 'form', 1, '17c2 1 1 1 1 1 1 1 189'],
  // KACST's 425 kg Earth-observation pair of 2018 (2018-102); only one operator render from one side is public
  ['saudisat-5', "a SaudiSat 5", 'form', 1, 'xtj 2'],
  // PlanetiQ's second-generation radio-occultation craft on a Muon Space bus (October 2026); no sizes are published, so the scale is ours
  ['gnomes-v2', "a second-generation GNOMES", 'form', 1, '25ux 66'],
  // the US Naval Research Laboratory's 14-inch (0.356 m) calibration spheres of 1964-67: GCAT bus 'NRL 14"' (OPS 5712 P/L 160 and SURCAL 159 with GCAT's '?'; GCAT gives P/L 160 0.5 m); NSSDCA: 14-inch spheres, 1 to 10 kg; Zimmer et al. (AMOS 2018): Calsphere 2 is a 0.355 m bare aluminium sphere, still shiny. No photograph of a Calsphere is public, and the finish of Tempsat 1, SURCAL 159 and P/L 160 is not published
  ['nrl-calsphere', "a 14-inch NRL calibration sphere", 'form', 1, 'p0 2 gy 10i 1a'],
  // NSSDCA describes Calsphere 4A (1965-065H) as 'a white, 14-inch diameter sphere', 2 kg; GCAT bus 'NRL 14"', 'Sphere'. No photograph
  ['nrl-calsphere-white', "a white 14-inch NRL calibration sphere", 'form', 1, '168'],
  // GCAT (satcat of 2026-12-20) gives each of these payloads the shape 'Box' and a larger of length and diameter under 0.45 m; LEO (over 6 revs a day); no family model, CubeSat form or picture-built model reaches it
  ['smallsat-box-s', "a small box-shaped satellite", null, 1, 'jvh yn 50f 3cm yq 98 gl 1f 1c t4 h5 145 u5 1ol 9l6 10n 16h 24o j 23g 1u6 7r g 1 n9q mc 16 3'],
  // GCAT (satcat of 2026-12-20) gives each of these payloads the shape 'Box' and a larger of length and diameter 0.45 to 1.2 m; LEO (over 6 revs a day); no family model, CubeSat form or picture-built model reaches it
  ['smallsat-box-m', "a box-shaped microsatellite", null, 1, 'jlh 17d ol 1fu 5xb b6 102 pq 1q hu ol 54 1jg 9 r 1w8 2ep 1 2 1 1 2p1 19 zs mq z3 hq 7 116 31 1s 2 9r w 3u 26 7 r 9j ta a fq 17f k 9 fr 1 10b 7 v 36 18o 4 1 c6 97 4w 2 4 3s ts 1 9 136 l 5 d nil dt a 1 q 4m i 89'],
  // GCAT (satcat of 2026-12-20) gives each of these payloads the shape 'Box' and a larger of length and diameter 1.2 to 3 m; LEO (over 6 revs a day); no family model, CubeSat form or picture-built model reaches it
  ['smallsat-box-l', "a box-shaped satellite", null, 1, '1950 76 1 1 1j6 1 dq 1 i4 2 2 2 2 2 mx 1 1 1 fj 1 1 1 1 1 1c 1 1 1 1 1 1nh rc7 ab 30'],
  // GCAT (satcat of 2026-12-20) gives each of these payloads the shape 'Box + 2 pan' and a larger of length and diameter under 0.45 m; LEO (over 6 revs a day); no family model, CubeSat form or picture-built model reaches it
  ['smallsat-box2pan-s', "a small box-shaped satellite with two solar panels", null, 1, '1ccp 3 1 g7 zq s 1 ky rhb'],
  // GCAT (satcat of 2026-12-20) gives each of these payloads the shape 'Box + 2 pan' and a larger of length and diameter 0.45 to 1.2 m; LEO (over 6 revs a day); no family model, CubeSat form or picture-built model reaches it
  ['smallsat-box2pan-m', "a box-shaped microsatellite with two solar panels", null, 1, 'm8a 5kr 11k qe u3 9l 1 6r 4 vz 1a3 6 4 nf 41h 2yt gy i5 sp 2hz 3 my 3 2 2 3 1 1 1 hu 1 1 ip 2h 1ez 72 1x 3 6 e9 3 u zl 5 v f cz 7c 1 2 142 1a4 1o 2 2 2 9 e7 1 1 dn aa 6 7 1 3 5 d 7 6 nww l 5 5h 3 c8'],
  // GCAT (satcat of 2026-12-20) gives each of these payloads the shape 'Box + 2 pan' and a larger of length and diameter 1.2 to 3 m; LEO (over 6 revs a day); no family model, CubeSat form or picture-built model reaches it
  ['smallsat-box2pan-l', "a box-shaped satellite with two solar panels", null, 1, 'm3t 5ma i9 1oy 8g 234 wc g0 59 9z 9s6 k5 xp 1ed 19b 3hs gb 1 64 4s nl ei o6t 8z 5h c 3 1 1 69'],
  // GCAT (satcat of 2026-12-20) gives each of these payloads the shape 'Box + 3 pan' or 'Box + 4 pan' and a larger of length and diameter under 0.45 m; LEO (over 6 revs a day); no family model, CubeSat form or picture-built model reaches it
  ['smallsat-box4pan-s', "a small box-shaped satellite with four solar panels", null, 1, 'uvg'],
  // GCAT (satcat of 2026-12-20) gives each of these payloads the shape 'Box + 3 pan' or 'Box + 4 pan' and a larger of length and diameter 0.45 to 1.2 m; LEO (over 6 revs a day); no family model, CubeSat form or picture-built model reaches it
  ['smallsat-box4pan-m', "a box-shaped microsatellite with four solar panels", null, 1, 'tvb 4ce fud 1gg 1'],
  // GCAT (satcat of 2026-12-20) gives each of these payloads the shape 'Cyl' and a larger of length and diameter 0.5 to 1.5 m; LEO (over 6 revs a day); no family model, CubeSat form or picture-built model reaches it
  ['smallsat-cyl-m', "a cylindrical microsatellite", null, 1, 'hcq 2bq 5qx 23s 2 69o et 1ht xl cr s5 2xp rj 2h2 1o8 4 2ib nm 12q 6s 1t8 1 1 1'],
  // smallsat-12 (2026-12-22): illustrative small-satellite forms, built in tools/smallsat-builder; each number checked against its name in the catalogue copy of 2026-12-21 and GCAT
  // E-Space's five Calistus satellites (2025-185, Electron); GCAT: owner and maker ESPACE, bus Calistus, 30 kg, 0.6 x 0.4 m, span 2.0 m, 'Box+ pan'; no public picture of the craft, so the kind, not any one craft
  ['espace-calistus', "an E-Space Calistus satellite", 'form', 1, '1edt 1 1 2 1'],
  // NearSpace Launch's RAPSat-1A slice (2025-052), GCAT's payload for that launch piece: bus 'Thinsat', 3.2 kg, 0.03 x 0.3 m, 'Box'; no picture of it, so drawn as the kind from NSL's sister slices
  ['nsl-thinsat', "a ThinSat slice", 'form', 1, '1csc'],
  // smallsat-14 (2026-12-22): more illustrative small-satellite forms, built in tools/smallsat-builder; each number checked against its name in the catalogue copy of 2026-12-21 and GCAT
  // Fortastra's twin Watchdog V0 rendezvous craft (Transporter-18, 2026); GCAT: 25 kg, hexagonal cylinder 0.4 x 0.2 m, span 1.0 m; no usable picture of the flight craft, so the kind, not the craft
  ['radix', "a hexagonal rendezvous smallsat", 'form', 1, '25vw 1'],
  // Ethiopia's first satellite (2019, Long March 4B), built with Chinese partners; GCAT: 70 kg, 0.5 x 0.3 m, span 0.5 m, 'Box + 2 pan'; no picture of the craft found, so the kind, not the craft
  ['etrss-1', "a small Earth-observation box", 'form', 1, 'ymo'],
  // Pakistan's PRSC-EO1 (January 2025, Long March 2D); the catalogue names 62725 PRSC-EO1, GCAT puts it at 62726: the catalogue's name is the one shown; GCAT: 500 kg, 2.0 x 1.5 m, span 8.0 m; no picture of the craft found, so the kind, not the craft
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
];
