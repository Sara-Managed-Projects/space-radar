// GENERATED from registry/deepsky-heroes/cartwheel.yaml by scripts/gen_deepsky_heroes_js.py. Do not edit.
// A deep-sky hero's authored profile (internal spec 0075, design section 3): read by
// scene/deep/heroes.js when the hero comes near, never at boot.
export const HERO = {
  "id": "cartwheel",
  "record": "dso-cartwheel-galaxy",
  "stage": "ds-batch-b",
  "shipped": true,
  "children": [],
  "levels": {
    "2": "the photograph's light as soft points at a modelled depth",
    "3": "the same; the camera may fly through it"
  },
  "frame": {
    "units_ly": 100,
    "distance_ly": 431200000,
    "ra_deg": 9.421403,
    "dec_deg": -33.716309,
    "axes": "x west, y north, z toward the Sun; the nucleus at the origin"
  },
  "layers": [
    {
      "part": "light",
      "kind": "points",
      "what": "each point's place on the sky, colour and light, read off the photograph with its foreground stars taken out",
      "file": "site/data/deep/pn-cartwheel.bin",
      "made_by": "scripts/build_deep_photogalaxy.py",
      "source": "https://esawebb.org/images/weic2211a/"
    },
    {
      "part": "depth",
      "kind": "model",
      "what": "Modelled by Space Radar, not measured: a thin disc inclined 41 degrees, its line of nodes at 123 degrees (read off the photograph), the north-east side near, and a small round heart",
      "source": "Vorobyov, E. I. & Bizyaev, D. 2003, Propagation velocities of gas rings in collisional ring galaxies, A&A 400, 81 (https://arxiv.org/abs/astro-ph/0301525), which gives the 41 degrees of Higdon 1996 and the southern part as the far side"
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
    "Vorobyov, E. I. & Bizyaev, D. 2003, Propagation velocities of gas rings in collisional ring galaxies, A&A 400, 81 (https://arxiv.org/abs/astro-ph/0301525), which gives the 41 degrees of Higdon 1996 and the southern part as the far side"
  ],
  "review": {
    "data_vs_model": "From the photograph: places on the sky, colours, light. Modelled: every depth (a thin disc inclined 41 degrees, its line of nodes at 123 degrees (read off the photograph), the north-east side near, and a small round heart)",
    "geometry": "Modelled: a thin disc inclined 41 degrees, its line of nodes at 123 degrees (read off the photograph), the north-east side near, and a small round heart",
    "colours": "The photograph's own colours, its makers' choice. The Measured look shows grey",
    "distance": "About 431 million ly, the record's: 132.2 Mpc from the redshift 0.030187 (NED, as the Wikipedia page gives it). The 500 million ly of the page's lead is a round number (the page cites Moore's Data Book for it), 16 per cent farther",
    "credits": "CREDITS.md, Galaxies and the Bullet Cluster from photographs (2026-11-30)",
    "by": "Space Radar maintainers",
    "date": "2026-11-30",
    "astronomer": "not yet; the card says so"
  },
  "credits": [
    "The photograph the light is read from: NASA, ESA, CSA, STScI (public domain), https://esawebb.org/images/weic2211a/; stars removed and depth modelled by Space Radar"
  ]
};
