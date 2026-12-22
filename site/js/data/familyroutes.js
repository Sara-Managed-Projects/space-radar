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
];
