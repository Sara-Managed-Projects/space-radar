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
  ['kosmos-2589', 'a Russian military satellite (Kosmos-2589)', 'form', 1, '1dqr'],
  ['kosmos-2590', 'a small Russian satellite (Kosmos-2590)', 'form', 1, '1dsf'],
  ['mozhaets-6', 'a small military-academy satellite (Mozhaets-6)', 'form', 1, '1elx'],
  ['wfov', 'WFOV (USA 332)', 'dimensions', 0, '14uk'],
  // rumil-1 (2026-12-22): Russian military and government craft in low orbit; Kondor-FKA and Persona built to pictures, the rest forms
  ['ru-msat-500', 'a Russian military small satellite', 'form', 1, '15r1 3pw ng 133 1bu 1 1 x3 wk 1 1 1 1us 1 1 1 1 1 1 1 1 ts 4 1 3 1 1 1q 1 1 1'],
  ['nivelir', 'a Russian inspector satellite (Nivelir)', 'form', 1, 'vaj 2zh fl7'],
  ['yubileiny', 'a Russian university satellite (Yubileiny)', 'form', 1, 'pfd'],
  ['strela-3', 'a Russian military communications satellite (Strela-3)', 'form', 1, 'so1'],
  ['strela-1m', 'a Russian amateur radio satellite (Strela-1M class)', 'form', 1, 'i33 3h0'],
  ['skrl-756', 'a radar calibration sphere (SKRL-756)', 'form', 1, 'ugy 1'],
  ['marafon', 'a Russian Internet-of-Things satellite (Marafon-IoT)', 'form', 1, '19kw 6b5 2'],
  ['dx-1', 'a Russian demonstration microsatellite (DX1)', 'form', 1, 'ux3'],
  ['kosmos-2523', 'a small Russian military satellite (Kosmos-2523)', 'form', 1, 'x62'],
  ['kosmos-2566', 'a small Russian military satellite', 'form', 1, '15yn 2x9'],
  ['mka-pn1', 'a Russian small satellite (MKA-PN1)', 'form', 1, 'tvb'],
  ['rassvet-2', 'a Russian broadband test satellite (Rassvet-2)', 'form', 1, '1a4j 1 1'],
  ['kondor-fka', 'Kondor-FKA', 'dimensions', 0, '17sk 45i'],
  ['persona', 'Persona', 'dimensions', 0, 'u89 16a'],
  // usmil-1 (2026-12-22): US military and government craft; DMSP 5D-3, SPHEREx, Coriolis and TacSat-4 built to pictures, the rest forms
  ['noss-3', 'a US naval ocean surveillance satellite (NOSS)', 'form', 1, 'ifp'],
  ['nro-t2', 'a US reconnaissance satellite (USA 81)', 'form', 1, 'gxp'],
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
  ['plasma-a', 'a Soviet reactor test satellite (Plasma-A)', 'form', 1, 'e17'],
  ['auos', 'a Yuzhnoye AUOS research satellite (Intercosmos)', 'form', 1, 'fmt 17a'],
  ['okean-oe', 'a Soviet Okean ocean-observation satellite', 'form', 1, 'gid'],
  ['oko', 'a Soviet Oko early-warning satellite', 'form', 1, 'fxz'],
  ['okean-o', 'Okean-O', 'dimensions', 0, 'jyc'],
  ['helios-1', 'Helios 1', 'dimensions', 0, 'k1l'],
];
