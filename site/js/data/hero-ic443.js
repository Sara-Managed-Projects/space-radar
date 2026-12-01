// GENERATED from registry/deepsky-heroes/ic443.yaml by scripts/gen_deepsky_heroes_js.py. Do not edit.
// A deep-sky hero's authored profile (internal spec 0075, design section 3): read by
// scene/deep/heroes.js when the hero comes near, never at boot.
export const HERO = {
  "id": "ic443",
  "record": "dso-ic-443",
  "stage": "ds-batch-a",
  "shipped": true,
  "children": [],
  "levels": {
    "2": "the photograph's light as soft points at a modelled depth",
    "3": "the same; the camera may fly through it"
  },
  "frame": {
    "units_ly": 1,
    "distance_ly": 5385,
    "ra_deg": 94.1974,
    "dec_deg": 22.4636,
    "axes": "x west, y north, z toward the Sun; the middle of the remnant's outline at the origin"
  },
  "layers": [
    {
      "part": "light",
      "kind": "points",
      "what": "each point's place on the sky, colour and light, read off the photograph with its stars taken out",
      "file": "site/data/deep/pn-ic443.bin",
      "made_by": "scripts/build_deep_photo_a.py",
      "source": "https://commons.wikimedia.org/wiki/File:IC_443_(51138147265).jpg"
    },
    {
      "part": "depth",
      "kind": "model",
      "what": "Modelled by Space Radar, not fitted to spectra: a hollow shell of uneven radius, its outline the photograph's",
      "source": "Ustamujic, S. et al. 2021, Modeling the mixed-morphology supernova remnant IC 443 (https://arxiv.org/abs/2012.08017): a blast wave between a molecular and an atomic cloud (the abstract); Li, J., Jiang, B. & Zhao, H. 2022 (https://arxiv.org/abs/2202.05174): the distance"
    }
  ],
  "colours": {
    "mode": "enhanced",
    "lines": {},
    "note": "The photograph's: narrow-band light of three gases in colours its maker gave them. The Measured look shows grey"
  },
  "drawn": [
    "photograph",
    "reconstruction"
  ],
  "sources": [
    "Ustamujic, S. et al. 2021, Modeling the mixed-morphology supernova remnant IC 443 (https://arxiv.org/abs/2012.08017): a blast wave between a molecular and an atomic cloud (the abstract)",
    "Li, J., Jiang, B. & Zhao, H. 2022 (https://arxiv.org/abs/2202.05174): the distance"
  ],
  "review": {
    "data_vs_model": "From the photograph: places on the sky, colours, light. Modelled: every depth (a hollow shell of uneven radius, its outline the photograph's)",
    "geometry": "Modelled: a hollow shell of uneven radius, its outline the photograph's",
    "colours": "The photograph's: narrow-band light of three gases in colours its maker gave them. The Measured look shows grey",
    "distance": "5 385 ly, the middle of the record's 1.4 to 1.9 kpc (Li, Jiang & Zhao 2022)",
    "credits": "CREDITS.md, Supernova remnants, a bubble and a cold outflow from photographs (2026-11-30)",
    "by": "Space Radar maintainers",
    "date": "2026-11-30",
    "astronomer": "not yet; the card says so"
  },
  "credits": [
    "The photograph the light is read from: Carsten Frenzl (CC BY 2.0), https://commons.wikimedia.org/wiki/File:IC_443_(51138147265).jpg; stars removed and depth modelled by Space Radar"
  ]
};
