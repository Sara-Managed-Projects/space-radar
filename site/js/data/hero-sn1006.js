// GENERATED from registry/deepsky-heroes/sn1006.yaml by scripts/gen_deepsky_heroes_js.py. Do not edit.
// A deep-sky hero's authored profile (internal spec 0075, design section 3): read by
// scene/deep/heroes.js when the hero comes near, never at boot.
export const HERO = {
  "id": "sn1006",
  "record": "dso-sn-1006",
  "stage": "ds-batch-a",
  "shipped": true,
  "children": [],
  "levels": {
    "2": "the photograph's light as soft points at a modelled depth",
    "3": "the same; the camera may fly through it"
  },
  "frame": {
    "units_ly": 1,
    "distance_ly": 7080,
    "ra_deg": 225.7083,
    "dec_deg": -41.9333,
    "axes": "x west, y north, z toward the Sun; the remnant's centre at the origin"
  },
  "layers": [
    {
      "part": "light",
      "kind": "points",
      "what": "each point's place on the sky, colour and light, read off the photograph with its stars taken out",
      "file": "site/data/deep/pn-sn1006.bin",
      "made_by": "scripts/build_deep_photo_a.py",
      "source": "https://chandra.harvard.edu/photo/2013/sn1006/"
    },
    {
      "part": "depth",
      "kind": "model",
      "what": "Modelled by Space Radar, not fitted to spectra: a round hollow shell, its outline the photograph's",
      "source": "Winkler, P. F., Gupta, G. & Long, K. S. 2003, The SN 1006 Remnant, ApJ 585, 324 (https://arxiv.org/abs/astro-ph/0208415): the distance and a nearly complete shell (the abstract)"
    }
  ],
  "colours": {
    "mode": "enhanced",
    "lines": {},
    "note": "X-ray energies shown as red, green and blue. The Measured look shows grey"
  },
  "drawn": [
    "photograph",
    "reconstruction"
  ],
  "sources": [
    "Winkler, P. F., Gupta, G. & Long, K. S. 2003, The SN 1006 Remnant, ApJ 585, 324 (https://arxiv.org/abs/astro-ph/0208415): the distance and a nearly complete shell (the abstract)"
  ],
  "review": {
    "data_vs_model": "From the photograph: places on the sky, colours, light. Modelled: every depth (a round hollow shell, its outline the photograph's)",
    "geometry": "Modelled: a round hollow shell, its outline the photograph's",
    "colours": "X-ray energies shown as red, green and blue. The Measured look shows grey",
    "distance": "7 080 ly, the middle of the record's 2.17 +/- 0.08 kpc (Winkler, Gupta & Long 2003)",
    "credits": "CREDITS.md, Supernova remnants, a bubble and a cold outflow from photographs (2026-11-30)",
    "by": "Space Radar maintainers",
    "date": "2026-11-30",
    "astronomer": "not yet; the card says so"
  },
  "credits": [
    "The photograph the light is read from: NASA/CXC/Middlebury College/F. Winkler (public domain), https://chandra.harvard.edu/photo/2013/sn1006/; stars removed and depth modelled by Space Radar"
  ]
};
