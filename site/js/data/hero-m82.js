// GENERATED from registry/deepsky-heroes/m82.yaml by scripts/gen_deepsky_heroes_js.py. Do not edit.
// A deep-sky hero's authored profile (internal spec 0075, design section 3): read by
// scene/deep/heroes.js when the hero comes near, never at boot.
export const HERO = {
  "id": "m82",
  "record": "dso-m82",
  "stage": "ds-batch-c",
  "shipped": true,
  "children": [],
  "levels": {
    "2": "the object, as its layers say",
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
      "what": "each point's place on the sky, colour and light: the disc from Hubble's picture, the wind from Hubble's and Webb's on the same frame, in red",
      "file": "site/data/deep/pn-m82.bin",
      "made_by": "scripts/build_deep_photo_c.py",
      "source": "https://esahubble.org/images/heic0604a/ and https://esawebb.org/images/weic2612e/"
    },
    {
      "part": "depth",
      "kind": "model",
      "what": "Modelled by Space Radar, not measured: a disc at the 80 degrees the papers adopt, its line of nodes at 65 degrees, the north-west side near, with a bar and two arms of pitch 14 degrees (their phase is ours); the wind on a hollow double cone along its poles, its strands ours; off our line the disc is a marched volume whose dust lanes and knots are ours",
      "source": "Leroy, A. K. et al. 2015, The Multi-Phase Cold Fountain in M82 Revealed by a Wide, Sensitive Map of the Molecular Interstellar Medium, ApJ 814, 83 (https://arxiv.org/abs/1509.02932); Mayya, Y. D., Carrasco, L. & Luna, A. 2005, The Discovery of Spiral Arms in the Starburst Galaxy M82, ApJ 628, L33 (https://arxiv.org/abs/astro-ph/0506275)"
    }
  ],
  "colours": {
    "mode": "enhanced",
    "lines": {},
    "note": "Hubble's colours; the wind in red, a false colour (Hubble's hydrogen light with Webb's infrared). The Measured look shows grey"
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
    "data_vs_model": "From the photographs: places on the sky, colours, light. Modelled: every depth (a disc at the 80 degrees the papers adopt, its line of nodes at 65 degrees, the north-west side near, with a bar and two arms of pitch 14 degrees (their phase is ours); the wind on a hollow double cone along its poles, its strands ours; off our line the disc is a marched volume whose dust lanes and knots are ours)",
    "geometry": "Modelled: a disc at the 80 degrees the papers adopt, its line of nodes at 65 degrees, the north-west side near, with a bar and two arms of pitch 14 degrees (their phase is ours); the wind on a hollow double cone along its poles, its strands ours; off our line the disc is a marched volume whose dust lanes and knots are ours",
    "colours": "Hubble's; the wind's red is a false colour",
    "distance": "11.5 million ly, the record's (the Messier table)",
    "credits": "CREDITS.md, M82, El Gordo and the Radcliffe Wave (2026-12-01)",
    "by": "Space Radar maintainers",
    "date": "2026-12-01",
    "astronomer": "not yet; the card says so"
  },
  "credits": [
    "The photograph the light is read from: NASA, ESA and The Hubble Heritage Team (STScI/AURA) (public domain), https://esahubble.org/images/heic0604a/; bright stars removed and depth modelled by Space Radar",
    "The picture the wind is also read from: NASA, ESA, CSA, A. Smercina (STScI), T. Williams (University of Manchester), image processing A. Pagan (STScI) (CC BY 4.0), https://esawebb.org/images/weic2612e/; recoloured and depth modelled by Space Radar"
  ]
};
