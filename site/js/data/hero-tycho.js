// GENERATED from registry/deepsky-heroes/tycho.yaml by scripts/gen_deepsky_heroes_js.py. Do not edit.
// A deep-sky hero's authored profile (internal spec 0075, design section 3): read by
// scene/deep/heroes.js when the hero comes near, never at boot.
export const HERO = {
  "id": "tycho",
  "record": "dso-tycho-remnant",
  "stage": "ds-batch-a",
  "shipped": true,
  "children": [],
  "levels": {
    "2": "the photograph's light as soft points at a modelled depth",
    "3": "the same; the camera may fly through it"
  },
  "frame": {
    "units_ly": 1,
    "distance_ly": 8900,
    "ra_deg": 6.328,
    "dec_deg": 64.134,
    "axes": "x west, y north, z toward the Sun; the centre the debris flies out from at the origin"
  },
  "layers": [
    {
      "part": "light",
      "kind": "points",
      "what": "each point's place on the sky, colour and light, read off the photograph with its stars taken out",
      "file": "site/data/deep/pn-tycho.bin",
      "made_by": "scripts/build_deep_photo_a.py",
      "source": "https://chandra.harvard.edu/photo/2011/tycho2/"
    },
    {
      "part": "depth",
      "kind": "model",
      "what": "Modelled by Space Radar, not fitted to spectra: a thick hollow shell, its outline the photograph's, its north lit a little more on the near side and its south on the far",
      "source": "Millard, M. J. et al. 2022, The 3-D X-ray Ejecta Structure of Tycho's Supernova Remnant (https://arxiv.org/abs/2209.01632): the centre; knots coming toward us more in the north, going away more in the south (the abstract); Godinaud, L. et al. 2023 (https://arxiv.org/abs/2309.01621): the same asymmetry over the whole remnant (the abstract)"
    }
  ],
  "colours": {
    "mode": "enhanced",
    "lines": {},
    "note": "X-ray energies shown as colours: red 1.6 to 2.0 keV, green 2.2 to 2.6, blue 4 to 6. The Measured look shows grey"
  },
  "drawn": [
    "photograph",
    "reconstruction"
  ],
  "sources": [
    "Millard, M. J. et al. 2022, The 3-D X-ray Ejecta Structure of Tycho's Supernova Remnant (https://arxiv.org/abs/2209.01632): the centre; knots coming toward us more in the north, going away more in the south (the abstract)",
    "Godinaud, L. et al. 2023 (https://arxiv.org/abs/2309.01621): the same asymmetry over the whole remnant (the abstract)"
  ],
  "review": {
    "data_vs_model": "From the photograph: places on the sky, colours, light. Modelled: every depth (a thick hollow shell, its outline the photograph's, its north lit a little more on the near side and its south on the far)",
    "geometry": "Modelled: a thick hollow shell, its outline the photograph's, its north lit a little more on the near side and its south on the far",
    "colours": "X-ray energies shown as colours: red 1.6 to 2.0 keV, green 2.2 to 2.6, blue 4 to 6. The Measured look shows grey",
    "distance": "8 900 ly, the middle of the record's 8 000 to 9 800 ly",
    "credits": "CREDITS.md, Supernova remnants, a bubble and a cold outflow from photographs (2026-11-30)",
    "by": "Space Radar maintainers",
    "date": "2026-11-30",
    "astronomer": "not yet; the card says so"
  },
  "credits": [
    "The photograph the light is read from: NASA/CXC/Chinese Academy of Sciences/F. Lu et al. (public domain), https://chandra.harvard.edu/photo/2011/tycho2/; stars removed and depth modelled by Space Radar"
  ]
};
