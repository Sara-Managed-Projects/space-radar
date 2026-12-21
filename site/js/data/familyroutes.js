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
};
