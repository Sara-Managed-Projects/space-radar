// GENERATED from registry/deepsky-heroes/ngc4565.yaml by scripts/gen_deepsky_heroes_js.py. Do not edit.
// A deep-sky hero's authored profile (internal spec 0075, design section 3): read by
// scene/deep/heroes.js when the hero comes near, never at boot.
export const HERO = {
  "id": "ngc4565",
  "record": "dso-needle-galaxy",
  "stage": "ds-batch-b",
  "shipped": true,
  "children": [],
  "levels": {
    "2": "the photograph's light as soft points at a modelled depth",
    "3": "the same; the camera may fly through it"
  },
  "frame": {
    "units_ly": 100,
    "distance_ly": 45580000,
    "ra_deg": 189.0865,
    "dec_deg": 25.9877,
    "axes": "x west, y north, z toward the Sun; the nucleus at the origin"
  },
  "layers": [
    {
      "part": "light",
      "kind": "points",
      "what": "each point's place on the sky, colour and light, read off the photograph with its foreground stars taken out",
      "file": "site/data/deep/pn-ngc4565.bin",
      "made_by": "scripts/build_deep_photogalaxy.py",
      "source": "https://noirlab.edu/public/images/noao-n4565hugo/"
    },
    {
      "part": "depth",
      "kind": "model",
      "what": "Modelled by Space Radar, not measured: a thin exponential disc inclined 87.5 degrees, its line of nodes at 135 degrees, the north-east side near, with a flattened bulge; its two spiral arms are ours",
      "source": "Wu, H. et al. 2002, Intermediate-Band Surface Photometry of the Edge-on Galaxy NGC 4565, AJ 123, 1364 (https://arxiv.org/abs/astro-ph/0111433); Zschaechner, L. K. et al. 2012, HALOGAS: H I Observations and Modeling of the Nearby Edge-on Spiral Galaxy NGC 4565, ApJ 760, 37 (https://arxiv.org/abs/1210.0609)"
    }
  ],
  "colours": {
    "mode": "enhanced",
    "lines": {},
    "note": "The photograph's own colours, its makers' choice. The Measured look shows grey"
  },
  "drawn": [
    "photograph",
    "reconstruction"
  ],
  "sources": [
    "Wu, H. et al. 2002, Intermediate-Band Surface Photometry of the Edge-on Galaxy NGC 4565, AJ 123, 1364 (https://arxiv.org/abs/astro-ph/0111433)",
    "Zschaechner, L. K. et al. 2012, HALOGAS: H I Observations and Modeling of the Nearby Edge-on Spiral Galaxy NGC 4565, ApJ 760, 37 (https://arxiv.org/abs/1210.0609)"
  ],
  "review": {
    "data_vs_model": "From the photograph: places on the sky, colours, light. Modelled: every depth (a thin exponential disc inclined 87.5 degrees, its line of nodes at 135 degrees, the north-east side near, with a flattened bulge; its two spiral arms are ours)",
    "geometry": "Modelled: a thin exponential disc inclined 87.5 degrees, its line of nodes at 135 degrees, the north-east side near, with a flattened bulge; its two spiral arms are ours",
    "colours": "The photograph's own colours, its makers' choice. The Measured look shows grey",
    "distance": "45.6 million ly, the record's: the middle of its two published distances",
    "credits": "CREDITS.md, Galaxies and the Bullet Cluster from photographs (2026-11-30)",
    "by": "Space Radar maintainers",
    "date": "2026-11-30",
    "astronomer": "not yet; the card says so"
  },
  "credits": [
    "The photograph the light is read from: KPNO/NOIRLab/NSF/AURA/Bruce Hugo and Leslie Gaul/Adam Block (CC BY 4.0), https://noirlab.edu/public/images/noao-n4565hugo/; stars removed and depth modelled by Space Radar"
  ]
};
