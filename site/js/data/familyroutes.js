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
  // GCAT gives every Yaogan 32 (maker SECM?) and Yaogan 34 (DFHZ/SAST) the same 500 kg and 'Box + 2 Pan'; Gunter: Yaogan 34 optical, about 500 kg; 2023-048A: GCAT names it Yaogan 34-04, SAST, 500 kg, Box + 2 Pan, like the other Yaogan 34s
  ['yaogan-500kg-form', 'a Yaogan satellite of about 500 kg', 'form', 1, 'xoa 1 3mh sz 1 230 1o5 1h0'],
  // GCAT: maker DFHZ, bus YG40, 500 kg, 2.0 x 1.5 m, 4.0 m span for 40-01..40-03; Gunter lists 40-04 (24 Sep 2026, 2026-222) as the same series; 100823-100825 are named YAOGAN-40 04A-C by CelesTrak
  ['yaogan-40-form', 'a Yaogan-40 group satellite', 'form', 1, '18me 2 1 4p1 1 1 195 1 1 r7w 1 1'],
  // GCAT: Yaogan 47 1,500 kg, 3.0 x 2.0 m, 12 m span; Yaogan 50-01/02 1,500 kg, 4.0 x 2.0 m, 10 m span; Wikipedia 'SAR (presumed)' for both; 101149, 101520, 101715 named YAOGAN-50 03/04/05 by CelesTrak, Gunter lists 50-03 and 50-04 as the same series
  ['yaogan-radar-1500kg-form', 'a Yaogan radar-class satellite of about 1,500 kg', 'form', 1, '1fos cd l7 pfd ab 5f'],
  // GCAT: Yaogan 37 (DFHZ, 1,000 kg) and Yaogan 42-01/02 (SAST, 1,500 kg), all 2.5 x 2.5 m, 5 m span, 'Box + 2 Pan'; Gunter: 42 likely Earth observation, 37 unknown purpose
  ['yaogan-1t-form', 'a Yaogan satellite of 1,000 to 1,500 kg', 'form', 1, '16mk 37b 4i'],
  // GCAT: Yaogan 45 (SAST, bus FY-4?, 5,000 kg) and Yaogan 46 (CAST, YG46, 4,000 kg), both 5.0 x 2.5 m, 30 m span; Wikipedia/Gunter: both CZ-7A, ~7,500 km, 20 deg, role unknown
  ['yaogan-meo-form', 'a Yaogan satellite of 4 to 5 tonnes in a 7,500 km orbit', 'form', 1, '1el7 ku'],
  // GCAT bus Tianmu, maker TIANMU for all twenty; Gunter tianmu-1.htm lists 01-22 as one constellation by one contractor (Shenzhen Mofang); 2023-003C and 2023-003E: GCAT names them Tianmu-1 qixiang xingzou 01 and 02, maker TIANMU, the Tianmu bus
  ['tianmu-1-form', 'a GNSS radio-occultation smallsat of about 50 kg', 'form', 1, '16jj 2 n8 1 1 1 13j 1 1 1 yj 1 1 1 c 1 1 1 11 1 1 1'],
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
  ['chase-form', 'a solar-observing satellite', 'form', 1, '121w'],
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
];
