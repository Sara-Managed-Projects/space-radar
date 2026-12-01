// GENERATED from registry/deepsky-heroes/hoag.yaml by scripts/gen_deepsky_heroes_js.py. Do not edit.
// A deep-sky hero's authored profile (internal spec 0075, design section 3): read by
// scene/deep/heroes.js when the hero comes near, never at boot.
export const HERO = {
  "id": "hoag",
  "record": "dso-hoags-object",
  "stage": "ds-batch-b",
  "shipped": true,
  "children": [],
  "levels": {
    "2": "the photograph's light as soft points at a modelled depth",
    "3": "the same; the camera may fly through it"
  },
  "frame": {
    "units_ly": 100,
    "distance_ly": 594300000,
    "ra_deg": 229.310029,
    "dec_deg": 21.585516,
    "axes": "x west, y north, z toward the Sun; the nucleus at the origin"
  },
  "layers": [
    {
      "part": "light",
      "kind": "points",
      "what": "each point's place on the sky, colour and light, read off the photograph with its foreground stars taken out",
      "file": "site/data/deep/pn-hoag.bin",
      "made_by": "scripts/build_deep_photogalaxy.py",
      "source": "https://esahubble.org/images/opo0221a/"
    },
    {
      "part": "depth",
      "kind": "model",
      "what": "Modelled by Space Radar, not measured: a thin ring inclined 18 degrees, its line of nodes at 43 degrees (which side is near is assumed), round a ball of stars",
      "source": "Finkelman, I. et al. 2011, Hoag's Object: evidence for cold accretion onto an elliptical galaxy, MNRAS 418, 1834 (https://arxiv.org/abs/1108.3079)"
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
    "Finkelman, I. et al. 2011, Hoag's Object: evidence for cold accretion onto an elliptical galaxy, MNRAS 418, 1834 (https://arxiv.org/abs/1108.3079)"
  ],
  "review": {
    "data_vs_model": "From the photograph: places on the sky, colours, light. Modelled: every depth (a thin ring inclined 18 degrees, its line of nodes at 43 degrees (which side is near is assumed), round a ball of stars)",
    "geometry": "Modelled: a thin ring inclined 18 degrees, its line of nodes at 43 degrees (which side is near is assumed), round a ball of stars",
    "colours": "The photograph's own colours, its makers' choice. The Measured look shows grey",
    "distance": "594 million ly, the record's: comoving, from its redshift",
    "credits": "CREDITS.md, Galaxies and the Bullet Cluster from photographs (2026-11-30)",
    "by": "Space Radar maintainers",
    "date": "2026-11-30",
    "astronomer": "not yet; the card says so"
  },
  "credits": [
    "The photograph the light is read from: NASA and The Hubble Heritage Team (STScI/AURA) (public domain), https://esahubble.org/images/opo0221a/; stars removed and depth modelled by Space Radar"
  ]
};
