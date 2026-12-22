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
  // and JILIN-1 GAOFEN 3F (46458), which GCAT gives as Jilin-1 GaoFen 03B-05 (JL-1 bus, 42 kg)
  ['jilin1-gf03', 'Jilin-1 Gaofen-03', 'dimensions', 0, 'zui 6cj 1 3'],
  // models-families-10: end
  // models-families-11: begin
  // Jilin-1 Optical-A (JILIN-1, 2015) and the eight Gaofen-07 (JILIN GAOFEN OBJECT A-H, 2026; GCAT: GF07A/B/C): no picture, so forms
  ['jilin1-gxa', 'a Jilin-1 Optical-A satellite', 'form', 1, 'vlt'],
  ['jilin1-gf07', 'a Jilin-1 Gaofen-07 satellite', 'form', 1, '1h03 1 1 1 1 1 1 1'],
  // SSTL-300S1: DMC3 / TripleSat FM1-3 and SSTL S1-4 (SSTL: the same platform)
  ['dmc3', 'DMC3 / TripleSat', 'renders', 0, 'vez 1 1 28l'],
  // KARI's CAS500-1, -2 and -4 (CAS500-3 carries science payloads: not routed)
  ['cas500', 'CAS500', 'renders', 0, '10zg g9l ns'],
  // CNES and Airbus's CO3D 1-4
  ['co3d', 'CO3D', 'renders', 0, '1e2s 1 1 1'],
  // models-families-11: end
];
