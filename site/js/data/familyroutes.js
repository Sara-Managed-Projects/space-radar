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
};
