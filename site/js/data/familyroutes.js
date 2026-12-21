// data/familyroutes.js -- satellite families routed BY CATALOGUE NUMBER, loaded after the boot graph (models/cn-gov, 21 Dec 2026).
//
// WHY A TABLE OF ITS OWN. Hundreds of numbers (the Chinese government, science and experimental families: Yaogan, Shiyan, Shijian,
// TJS, Fengyun, Haiyang, Tianlian...) as one line each in scene/realmodels.js would be tens of kilobytes in every first visit, and the
// boot graph has a byte budget (registry/budgets.yaml deployed_boot_js_bytes). Like data/geobuses.js and data/cubesats.js, this table
// comes with scene/sourcedtables.js, which ui/cards.js and scene/models.js import, so no card and no model shape is drawn without it.
// scene/sourcedtables.js copies every number into REAL_MODELS.norad, after the routes that realmodels.js itself names (a number that
// already has a route keeps it).
//
// HONEST ROUTING. A family's file goes only to the numbers listed under it, each checked against its name in the catalogue copy of
// 2026-12-21 and, for the split of a name that covers several kinds of craft (Yaogan), against the bus or maker that J. McDowell's
// GCAT (satcat.tsv of 2026-12-20, CC BY 4.0) and the pages cited in each family's registry row give. `generic: true` makes the card say
// "drawn as {name} -- the kind of thing, not this exact one": the file is the bus family's form, not this satellite's own payload.
// `made` picks the card's sentence and must agree with the row's `honesty:` in registry/models.yaml (tests/test_real_models.mjs).
//
// Each key is the registry/models.yaml id of the file; tests/test_family_routes.mjs checks every number, file and row.
export const FAMILY_FILES = {
  'fengyun-4': { file: 'fengyun-4.glb', name: 'Fengyun-4', made: 'dimensions' },
  'fengyun-3e': { file: 'fengyun-3e.glb', name: 'Fengyun-3E', made: 'renders' },
  'fengyun-3fh': { file: 'fengyun-3fh.glb', name: 'Fengyun-3F / 3H', made: 'renders' },
  'fengyun-3g': { file: 'fengyun-3g.glb', name: 'Fengyun-3G', made: 'renders' },
  'haiyang-1b': { file: 'haiyang-1b.glb', name: 'Haiyang-1B', made: 'renders' },
  'haiyang-1c': { file: 'haiyang-1c.glb', name: 'Haiyang-1C / 1D', made: 'renders' },
  'haiyang-2a': { file: 'haiyang-2a.glb', name: 'Haiyang-2A / 2B', made: 'dimensions' },
  'haiyang-2c': { file: 'haiyang-2c.glb', name: 'Haiyang-2C / 2D / 2E', made: 'renders' },
  'haiyang-3a': { file: 'haiyang-3a.glb', name: 'Haiyang-3A', made: 'renders' },
  'haiyang-4': { file: 'haiyang-4.glb', name: 'Haiyang-4', made: 'renders' },
  'tianlian-1': { file: 'tianlian-1.glb', name: 'Tianlian 1', made: 'renders' },
  'tianlian-2': { file: 'tianlian-2.glb', name: 'Tianlian 2', made: 'renders' },
  'shijian-20': { file: 'shijian-20.glb', name: 'Shijian-20 (DFH-5)', made: 'renders' },
  'shijian-17': { file: 'shijian-17.glb', name: 'Shijian-17', made: 'renders' },
  'tjs-qianshao-3': { file: 'tjs-qianshao-3.glb', name: 'TJS-1, 4 and 9', made: 'renders' },
  'tjs-sast-5000': { file: 'tjs-sast-5000.glb', name: 'TJS-2, 5, 6 and 13', made: 'renders' },
  'shijian-25': { file: 'shijian-25.glb', name: 'Shijian-25', made: 'renders' },
  'shijian-26': { file: 'shijian-26.glb', name: 'Shijian-26', made: 'dimensions' },
  'zhongxing-9': { file: 'zhongxing-9.glb', name: 'Zhongxing-9 (ChinaSat 9)', made: 'renders' },
  'sast-geo-form': { file: 'sast-geo-form.glb', name: 'a SAST geostationary satellite (SAST-5000 class)', made: 'form', generic: true },
  'cast-geo-form': { file: 'cast-geo-form.glb', name: 'a CAST geostationary satellite (DFH-4 size class)', made: 'form', generic: true },
  'cast-heavy-form': { file: 'cast-heavy-form.glb', name: 'a CAST geostationary satellite of 10-12 t', made: 'form', generic: true },
  'secm-small-form': { file: 'secm-small-form.glb', name: 'a small SECM satellite of about 1 t', made: 'form', generic: true },
  'tianhui-1': { file: 'tianhui-1.glb', name: 'Tianhui-1', made: 'renders' },
  'tianhui-2-form': { file: 'tianhui-2-form.glb', name: 'a Tianhui-2 radar satellite', made: 'form', generic: true },
  'cast2000-form': { file: 'cast2000-form.glb', name: 'a CAST2000 satellite', made: 'form', generic: true },
  'yaogan-jb5-form': { file: 'yaogan-jb5-form.glb', name: 'a JB-5 radar satellite', made: 'form', generic: true },
  'yaogan-jb9-form': { file: 'yaogan-jb9-form.glb', name: 'a JB-9 optical satellite', made: 'form', generic: true },
  'yaogan-29-form': { file: 'yaogan-29-form.glb', name: 'a Yaogan-29-class radar satellite', made: 'form', generic: true },
  'yaogan-jb8-form': { file: 'yaogan-jb8-form.glb', name: 'a JB-8 ocean-surveillance satellite', made: 'form', generic: true },
  'yaogan-cx5-form': { file: 'yaogan-cx5-form.glb', name: 'a CX-5 satellite', made: 'form', generic: true },
  'yaogan-phoenix-eye-2-form': { file: 'yaogan-phoenix-eye-2-form.glb', name: 'a Phoenix-Eye-2 optical satellite', made: 'form', generic: true },
  'yaogan-cast-trio-form': { file: 'yaogan-cast-trio-form.glb', name: 'a CAST Yaogan triplet member of about 300 kg', made: 'form', generic: true },
  'yaogan-sast-trio-form': { file: 'yaogan-sast-trio-form.glb', name: 'a SAST Yaogan triplet or group member of about 300 kg', made: 'form', generic: true },
  'yaogan-500kg-form': { file: 'yaogan-500kg-form.glb', name: 'a Yaogan satellite of about 500 kg', made: 'form', generic: true },
  'yaogan-40-form': { file: 'yaogan-40-form.glb', name: 'a Yaogan-40 group satellite', made: 'form', generic: true },
  'yaogan-radar-1500kg-form': { file: 'yaogan-radar-1500kg-form.glb', name: 'a Yaogan radar-class satellite of about 1,500 kg', made: 'form', generic: true },
  'yaogan-1t-form': { file: 'yaogan-1t-form.glb', name: 'a Yaogan satellite of 1,000 to 1,500 kg', made: 'form', generic: true },
  'yaogan-meo-form': { file: 'yaogan-meo-form.glb', name: 'a Yaogan satellite of 4 to 5 tonnes in a 7,500 km orbit', made: 'form', generic: true },
};

export const FAMILY_NORADS = {
  // GCAT bus FY-4 (maker SISE/SAST) for all three; Gunter fy-4.htm: SAST-5000 bus. The TJS craft GCAT marks 'FY-4?' are not here: McDowell's own doubt
  'fengyun-4': [41882, 48808, 67246],
  // GCAT S49008 FY-3 bus by SISE/SAST; NSMC and CMA show FY-3E with WindRAD's gabled radar and no MWRI reflector, so it looks different from 3F/3H and from 3A-3D
  'fengyun-3e': [49008],
  // GCAT S57490, S65815 FY-3 bus by SISE/SAST; NSMC's FY-3F photograph and renders of FY-3F and FY-3H show the same gold layout with the MWRI-2 reflector above the top end
  'fengyun-3fh': [57490, 65815],
  // GCAT S56232 SAST-3000 bus, 3850 kg, 5.2 m; Gunter 'Feng Yun 3G, 3I' a different craft from the FY-3 series (two arrays, rain radar)
  'fengyun-3g': [56232],
  // GCAT S31113 CAST-968; Gunter 'HY 1A, 1B' (CAST968 box with twin wings); HY-1C/1D are a different bus (CAST2000) and look different
  'haiyang-1b': [31113],
  // Gunter 'HY 1C, 1D' one design on the CAST-2000 bus (GCAT says CAST-968 for both); one render for both
  'haiyang-1c': [43609, 45721],
  // Gunter 'HY 2A, 2B' one design with the microwave radiometer and ONE array; eoPortal CAST968 platform; GCAT CAST-968? for both
  'haiyang-2a': [37781, 43655],
  // Gunter 'HY 2C, ..., 2G' lists HY-2C, 2D and 2E (launched 2026-07-01) as one modified design without the radiometer and with two arrays; HY-2E's 99.3 deg orbit matches eoPortal's plan for 2E-2H
  'haiyang-2c': [46469, 48621, 69737],
  // Gunter 'HY 3A, 3B' (CAST2000 bus, W-SAR) with CAST's render; GCAT CAST-968?; only one object
  'haiyang-3a': [58349],
  // Gunter 'HY 4A' with its render; GCAT CAST-968?; only one object
  'haiyang-4': [61936],
  // Gunter tl-1 lists Tianlian-1 01 to 05 as one DFH-3 series (2016-072A, 2021-063A); GCAT S41869, S49011 CAST DFH-3, 'Box + 2 Pan + Dish'
  'tianlian-1': [41869, 49011],
  // Gunter tl-2 lists Tianlian-2 01 to 06 as one DFH-4 series (2019-017A, 2021-124A, 2022-078A, 2025-062A, 2025-084A, 2026-169A); GCAT CAST DFH-4 for 01-05 (06 not yet in GCAT)
  'tianlian-2': [44076, 50005, 53100, 63361, 63662, 100140],
  // Gunter sj-20 'Configuration: DFH-5 Bus'; GCAT S44910 CAST DFH-5
  'shijian-20': [44910],
  // its own render (Gunter sj-17, DFH-4S bus); GCAT S41838 CAST
  'shijian-17': [41838],
  // Gunter tjs-1 lists TJS 1, 4, 9 as one CAST series; GCAT S40892, S44637, S50574 CAST 'DFH-4?' 4,000 kg 'Box+ 2 panels +dish'
  'tjs-qianshao-3': [40892, 44637, 50574],
  // Gunter tjs-2 lists TJS 2, 5, 6, 13 as one SAST series ('SAST-5000 ?'); GCAT SISE for all (bus FY-4? for 2/5/6, TJS13 for 13)
  'tjs-sast-5000': [41911, 44978, 47613, 62188],
  // its own Gunter page (sj-25, SAST, docking and refuelling), illustrated by SAST's exhibition model of the refuelling vehicle; GCAT S62485
  'shijian-25': [62485],
  // its own photograph in orbit (Gunter sj-26); GCAT S64199 HARB/DFH
  'shijian-26': [64199],
  // its own render on Gunter zx-9 (Spacebus-4000C2); GCAT S33051 THALES Spacebus 4000C1
  'zhongxing-9': [33051],
  // GCAT maker SAST or SISE (TJS-3 CAST, but Gunter tjs-3 'Configuration: SAST-5000'), 3,000-6,000 kg, 5.0 x 2.5 m (4.0 m for TJS-22, SJ-31), 20-30 m span; no picture of any
  'sast-geo-form': [43874, 49115, 58204, 62804, 63157, 63397, 63524, 63924, 66990, 69235, 69674, 49330, 67302, 69570],
  // GCAT S55131 'CAST?' 'DFH-4E?' 5,000 kg; S66549 CAST 'SJ28' 4,000 kg; both 5.0 x 2.5 m, span 30 m; no picture
  'cast-geo-form': [55131, 66549],
  // GCAT CAST, 10,000-12,000 kg, 7.0 x 4.0 m (TJS-11/20/23/25 bus 'TJS11'; Yaogan-41 'YG41'); Gunter tjs-11 one series; no picture
  'cast-heavy-form': [59020, 66142, 67226, 69474, 58582],
  // GCAT S67403 SECM 1,000 kg 1.0 x 1.5 m span 5 m; no picture
  'secm-small-form': [67403],
  // GCAT bus CAST-2000? maker DFHZ; Gunter tianhui-1.htm lists Tianhui 1-01 to 1-04 as one design (only 1-04 is in this group)
  'tianhui-1': [49049],
  // Gunter tianhui-2.htm: two identical X-band InSAR satellites per group (2-01, 2-02); GCAT same maker/bus/mass for all four
  'tianhui-2-form': [44207, 44209, 49071, 49072],
  // GCAT bus CAST-2000 (Yaogan 4, 7) or CAST-2000? (Yaogan 2, 11, 24, 30-01, all Shijian 11, Tianhui 6A/6B, Tianhui 7); Gunter yaogan-2.htm: JB-6 series 'CAST2000 bus ?'
  'cast2000-form': [31490, 33446, 36110, 37165, 40310, 41473, 36088, 37730, 37765, 39202, 39624, 40261, 40286, 55836, 55839, 67300],
  // GCAT bus JB-5 maker SAST for both; Gunter yaogan-1.htm: Yaogan 1, 3, 10 = JB-5 1, 2, 3 (Yaogan 1 broke up in 2010, not in the catalogue)
  'yaogan-jb5-form': [32289, 36834],
  // GCAT bus JB-9 maker SAST; Gunter yaogan-8.htm: Yaogan 8, 15, 19, 22, 27 = JB-9 1 to 5, optical, 1,040 kg
  'yaogan-jb9-form': [36121, 38354, 39410, 40275, 40878],
  // Gunter yaogan-29.htm: Yaogan 29, 33-01R, 33-02, 33-03, 33-04 one radar type by SAST, 1,040 kg, 'a different design' from JB-5; GCAT puts them under JB-9 with the optical Yaogan 8 series
  'yaogan-29-form': [41038, 47302, 53698, 57797, 57958],
  // GCAT bus JB-8 (Yaogan 9-25, maker CAST) and JB-8B (Yaogan 31, maker DFHZ), all 500 kg; Gunter yaogan-9.htm lists Yaogan 9, 16, 17, 20, 25, 31 on one page
  'yaogan-jb8-form': [36413, 36414, 36415, 39011, 39012, 39013, 39239, 39240, 39241, 40109, 40110, 40111, 40338, 40339, 40340, 43275, 43276, 43277, 47532, 47533, 47536, 47691, 47693, 47695, 47854, 47856, 47857],
  // GCAT maker SECM for all Yaogan 30-02..30-11 triplets (35 deg); Gunter yaogan-30-01.htm: one series 'CX 5', CAS small satellite centre (Gunter's 30-01..30-10 numbering = CelesTrak 30 02..30 11)
  'yaogan-cx5-form': [42945, 42946, 42947, 43028, 43029, 43030, 43081, 43082, 43083, 43170, 43171, 43172, 44449, 44450, 44451, 45460, 45461, 45462, 46807, 46808, 46809, 48423, 48424, 48425, 48860, 48861, 48863, 49026, 49028, 49029],
  // Gunter: Yaogan 12, 21 (JB-10) and 14, 28 (JB-11) on the 'Phoenix-Eye-2 bus', CAST; GCAT JB-10/JB-11 maker CAST 2,700-3,000 kg; Yaogan 26 (GCAT JB-13?, Gunter JB-12, no bus named) a 3 t CAST optical craft of the same orbit class
  'yaogan-phoenix-eye-2-form': [37875, 40143, 38257, 41026, 40362],
  // Yaogan 35, 36 and 39 objects whose GCAT maker is DFHZ (CAST's DFH Satellite Co.), each about 300 kg, 'Box + 2 Pan'; Wikipedia lists these 35-degree triplets as ELINT, makers CAST/SAST
  'yaogan-cast-trio-form': [49390, 49393, 52907, 53318, 53522, 53524, 53526, 53760, 53761, 53763, 53943, 54042, 54043, 54372, 54374, 54746, 54750, 57452, 57456, 57727, 57731, 57886, 57890, 57986, 57990, 58141, 58145, 58557, 58559],
  // Yaogan 35, 36 and 39 objects whose GCAT maker is SAST, and every Yaogan 43 (GCAT maker SAST for all), each about 300 kg, 'Box + 2 Pan'; Gunter gives Yaogan 43 about 300 kg
  'yaogan-sast-trio-form': [53320, 53947, 54045, 54376, 54748, 57454, 57728, 57889, 57988, 58143, 58558, 60458, 60459, 60460, 60461, 60462, 60463, 60464, 60465, 60466, 60945, 60946, 60947, 60948, 60949, 60950, 61617, 61618, 61619],
  // GCAT gives every Yaogan 32 (maker SECM?) and Yaogan 34 (DFHZ/SAST) the same 500 kg and 'Box + 2 Pan'; Gunter: Yaogan 34 optical, about 500 kg
  'yaogan-500kg-form': [43642, 43643, 49383, 49384, 48340, 52084, 54249],
  // GCAT: maker DFHZ, bus YG40, 500 kg, 2.0 x 1.5 m, 4.0 m span for 40-01..40-03; Gunter lists 40-04 (24 Sep 2026, 2026-222) as the same series; 100823-100825 are named YAOGAN-40 04A-C by CelesTrak
  'yaogan-40-form': [57830, 57832, 57833, 63918, 63919, 63920, 65545, 65546, 65547, 100823, 100824, 100825],
  // GCAT: Yaogan 47 1,500 kg, 3.0 x 2.0 m, 12 m span; Yaogan 50-01/02 1,500 kg, 4.0 x 2.0 m, 10 m span; Wikipedia 'SAR (presumed)' for both; 101149, 101520, 101715 named YAOGAN-50 03/04/05 by CelesTrak, Gunter lists 50-03 and 50-04 as the same series
  'yaogan-radar-1500kg-form': [66988, 67433, 68196, 101149, 101520, 101715],
  // GCAT: Yaogan 37 (DFHZ, 1,000 kg) and Yaogan 42-01/02 (SAST, 1,500 kg), all 2.5 x 2.5 m, 5 m span, 'Box + 2 Pan'; Gunter: 42 likely Earth observation, 37 unknown purpose
  'yaogan-1t-form': [55244, 59395, 59557],
  // GCAT: Yaogan 45 (SAST, bus FY-4?, 5,000 kg) and Yaogan 46 (CAST, YG46, 4,000 kg), both 5.0 x 2.5 m, 30 m span; Wikipedia/Gunter: both CZ-7A, ~7,500 km, 20 deg, role unknown
  'yaogan-meo-form': [65563, 66313],
};
