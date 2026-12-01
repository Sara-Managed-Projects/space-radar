// GENERATED from registry/deepsky-heroes/radcliffe-wave.yaml by scripts/gen_deepsky_heroes_js.py. Do not edit.
// A deep-sky hero's authored profile (internal spec 0075, design section 3): read by
// scene/deep/heroes.js when the hero comes near, never at boot.
export const HERO = {
  "id": "radcliffe-wave",
  "record": "dso-radcliffe-wave",
  "stage": "ds-batch-c",
  "shipped": true,
  "children": [],
  "levels": {
    "2": "the object, as its layers say",
    "3": "the same; the camera may fly through it"
  },
  "frame": {
    "units_ly": 1,
    "distance_ly": 1417,
    "ra_deg": 42.7026,
    "dec_deg": 50.4168,
    "axes": "heliocentric Galactic parsecs in the file; turned to the sky frame by site/js/scene/deep/radcliffe.js"
  },
  "layers": [
    {
      "part": "places",
      "kind": "catalogue",
      "what": "128 cloud sightlines and 54 connections within 120 pc of the best fit, 89 young clusters, the best fit curve",
      "file": "site/data/deep/radcliffe.json",
      "made_by": "scripts/build_deep_radcliffe.py",
      "source": "Konietzka, R. et al. 2024, The Radcliffe Wave is oscillating, Nature 628, 62 (https://arxiv.org/abs/2402.12596): the best fit, the young clusters (Harvard Dataverse 10.7910/DVN/F98QHY and XSCB9N, CC0 1.0); Alves, J. et al. 2020, A Galactic-scale gas wave in the solar neighbourhood, Nature 578, 237 (https://arxiv.org/abs/2001.08748): the connections (10.7910/DVN/K16GQX, CC0 1.0); Zucker, C. et al. 2020, A compendium of distances to molecular clouds in the Star Formation Handbook, A&A 633, A51 (https://arxiv.org/abs/2001.00591): the clouds (10.7910/DVN/07L7YZ, CC0 1.0)"
    },
    {
      "part": "gas",
      "kind": "illustration",
      "what": "soft points in strands along the curve and round each measured place: their paths, number and width are ours",
      "source": "illustration, seeded; the scatter about the curve after the papers"
    }
  ],
  "colours": {
    "mode": "enhanced",
    "lines": {},
    "note": "Illustrative: warm for the clouds, blue for the thin gas. The Measured look shows grey; nothing under the Eye exposure, as the local dust"
  },
  "drawn": [
    "catalogue",
    "illustration"
  ],
  "sources": [
    "Konietzka, R. et al. 2024, The Radcliffe Wave is oscillating, Nature 628, 62 (https://arxiv.org/abs/2402.12596): the best fit, the young clusters (Harvard Dataverse 10.7910/DVN/F98QHY and XSCB9N, CC0 1.0)",
    "Alves, J. et al. 2020, A Galactic-scale gas wave in the solar neighbourhood, Nature 578, 237 (https://arxiv.org/abs/2001.08748): the connections (10.7910/DVN/K16GQX, CC0 1.0)",
    "Zucker, C. et al. 2020, A compendium of distances to molecular clouds in the Star Formation Handbook, A&A 633, A51 (https://arxiv.org/abs/2001.00591): the clouds (10.7910/DVN/07L7YZ, CC0 1.0)"
  ],
  "review": {
    "data_vs_model": "Measured: the places. Modelled: the curve (published). Illustration: the gas between, the colours",
    "geometry": "Measured places, nothing moved; the same axes and rotation as site/js/scene/deep/localdust.js",
    "colours": "Illustrative",
    "distance": "1 417 ly to the middle of the best fit's extents",
    "credits": "CREDITS.md, M82, El Gordo and the Radcliffe Wave (2026-12-01)",
    "by": "Space Radar maintainers",
    "date": "2026-12-01",
    "astronomer": "not yet; the card says so"
  },
  "credits": [
    "The Radcliffe Wave: places from Konietzka et al. 2024, Alves et al. 2020 and Zucker et al. 2020 (Harvard Dataverse, CC0 1.0); the gas between them drawn by Space Radar"
  ]
};
