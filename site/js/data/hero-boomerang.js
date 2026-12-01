// GENERATED from registry/deepsky-heroes/boomerang.yaml by scripts/gen_deepsky_heroes_js.py. Do not edit.
// A deep-sky hero's authored profile (internal spec 0075, design section 3): read by
// scene/deep/heroes.js when the hero comes near, never at boot.
export const HERO = {
  "id": "boomerang",
  "record": "dso-boomerang-nebula",
  "stage": "ds-batch-a",
  "shipped": true,
  "children": [],
  "levels": {
    "2": "the photograph's light as soft points at a modelled depth",
    "3": "the same; the camera may fly through it"
  },
  "frame": {
    "units_ly": 1,
    "distance_ly": 5000,
    "ra_deg": 191.192,
    "dec_deg": -54.52,
    "axes": "x west, y north, z toward the Sun; the central star at the origin"
  },
  "layers": [
    {
      "part": "light",
      "kind": "points",
      "what": "each point's place on the sky, colour and light, read off the photograph with its stars taken out",
      "file": "site/data/deep/pn-boomerang.bin",
      "made_by": "scripts/build_deep_photo_a.py",
      "source": "https://esahubble.org/images/heic0301a/"
    },
    {
      "part": "depth",
      "kind": "model",
      "what": "Modelled by Space Radar, not fitted to spectra: two open hollow cones about an axis in the plane of the sky",
      "source": "Sahai, R. et al. 2013, ALMA Observations of the Coldest Place in the Universe (https://arxiv.org/abs/1308.4360): an hourglass whose lobes are hollow cavities with dense walls, inside a rounder cold outflow (the abstract); Sahai, R., Vlemmings, W. H. T. & Nyman, L-A. 2017 (https://arxiv.org/abs/1703.06929): the same shape, resolved (the abstract)"
    }
  ],
  "colours": {
    "mode": "enhanced",
    "lines": {},
    "note": "The photograph's: one filter's light, tinted blue by its makers. The Measured look shows grey"
  },
  "drawn": [
    "photograph",
    "reconstruction"
  ],
  "sources": [
    "Sahai, R. et al. 2013, ALMA Observations of the Coldest Place in the Universe (https://arxiv.org/abs/1308.4360): an hourglass whose lobes are hollow cavities with dense walls, inside a rounder cold outflow (the abstract)",
    "Sahai, R., Vlemmings, W. H. T. & Nyman, L-A. 2017 (https://arxiv.org/abs/1703.06929): the same shape, resolved (the abstract)"
  ],
  "review": {
    "data_vs_model": "From the photograph: places on the sky, colours, light. Modelled: every depth (two open hollow cones about an axis in the plane of the sky)",
    "geometry": "Modelled: two open hollow cones about an axis in the plane of the sky",
    "colours": "The photograph's: one filter's light, tinted blue by its makers. The Measured look shows grey",
    "distance": "5 000 ly, the record's",
    "credits": "CREDITS.md, Supernova remnants, a bubble and a cold outflow from photographs (2026-11-30)",
    "by": "Space Radar maintainers",
    "date": "2026-11-30",
    "astronomer": "not yet; the card says so"
  },
  "credits": [
    "The photograph the light is read from: European Space Agency, NASA (public domain), https://esahubble.org/images/heic0301a/; stars removed and depth modelled by Space Radar"
  ]
};
