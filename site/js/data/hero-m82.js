// GENERATED from registry/deepsky-heroes/m82.yaml by scripts/gen_deepsky_heroes_js.py. Do not edit.
// A deep-sky hero's authored profile (internal spec 0075, design section 3): read by
// scene/deep/heroes.js when the hero comes near, never at boot.
export const HERO = {
  "id": "m82",
  "record": "dso-m82",
  "stage": "ds-batch-b",
  "shipped": true,
  "children": [],
  "levels": {
    "2": "the photograph's light as soft points at a modelled depth",
    "3": "the same; the camera may fly through it"
  },
  "frame": {
    "units_ly": 100,
    "distance_ly": 11500000,
    "ra_deg": 148.9697,
    "dec_deg": 69.6794,
    "axes": "x west, y north, z toward the Sun; the nucleus at the origin"
  },
  "layers": [
    {
      "part": "light",
      "kind": "points",
      "what": "each point's place on the sky, colour and light, read off the photograph with its foreground stars taken out",
      "file": "site/data/deep/pn-m82.bin",
      "made_by": "scripts/build_deep_photogalaxy.py",
      "source": "https://esahubble.org/images/heic0604a/"
    },
    {
      "part": "depth",
      "kind": "model",
      "what": "Modelled by Space Radar, not measured: a thick disc at the 80 degrees the papers adopt, its line of nodes at 65 degrees, the north-west side near; the red filaments off it on a hollow double cone along its poles; two spiral arms of pitch 14 degrees, their phase ours",
      "source": "Leroy, A. K. et al. 2015, The Multi-Phase Cold Fountain in M82 Revealed by a Wide, Sensitive Map of the Molecular Interstellar Medium, ApJ 814, 83 (https://arxiv.org/abs/1509.02932); Mayya, Y. D., Carrasco, L. & Luna, A. 2005, The Discovery of Spiral Arms in the Starburst Galaxy M82, ApJ 628, L33 (https://arxiv.org/abs/astro-ph/0506275)"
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
    "Leroy, A. K. et al. 2015, The Multi-Phase Cold Fountain in M82 Revealed by a Wide, Sensitive Map of the Molecular Interstellar Medium, ApJ 814, 83 (https://arxiv.org/abs/1509.02932)",
    "Mayya, Y. D., Carrasco, L. & Luna, A. 2005, The Discovery of Spiral Arms in the Starburst Galaxy M82, ApJ 628, L33 (https://arxiv.org/abs/astro-ph/0506275)"
  ],
  "review": {
    "data_vs_model": "From the photograph: places on the sky, colours, light. Modelled: every depth (a thick disc at the 80 degrees the papers adopt, its line of nodes at 65 degrees, the north-west side near; the red filaments off it on a hollow double cone along its poles; two spiral arms of pitch 14 degrees, their phase ours)",
    "geometry": "Modelled: a thick disc at the 80 degrees the papers adopt, its line of nodes at 65 degrees, the north-west side near; the red filaments off it on a hollow double cone along its poles; two spiral arms of pitch 14 degrees, their phase ours",
    "colours": "The photograph's own colours, its makers' choice. The Measured look shows grey",
    "distance": "11.5 million ly, the record's (the Messier table)",
    "credits": "CREDITS.md, Galaxies and the Bullet Cluster from photographs (2026-11-30)",
    "by": "Space Radar maintainers",
    "date": "2026-11-30",
    "astronomer": "not yet; the card says so"
  },
  "credits": [
    "The photograph the light is read from: NASA, ESA and the Hubble Heritage Team (STScI/AURA) (public domain), https://esahubble.org/images/heic0604a/; stars removed and depth modelled by Space Radar"
  ]
};
