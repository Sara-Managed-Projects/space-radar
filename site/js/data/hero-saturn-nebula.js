// GENERATED from registry/deepsky-heroes/saturn-nebula.yaml by scripts/gen_deepsky_heroes_js.py. Do not edit.
// A deep-sky hero's authored profile (internal spec 0075, design section 3): read by
// scene/deep/heroes.js when the hero comes near, never at boot.
export const HERO = {
  "id": "saturn-nebula",
  "record": "dso-saturn-nebula",
  "stage": "ds-batch-1",
  "shipped": true,
  "children": [],
  "levels": {
    "2": "the photograph's light as soft points at a modelled depth",
    "3": "the same; the camera may fly through it"
  },
  "frame": {
    "units_ly": 1,
    "distance_ly": 3000,
    "ra_deg": 316.0453,
    "dec_deg": -11.3634,
    "axes": "x west, y north, z toward the Sun; the central star at the origin"
  },
  "layers": [
    {
      "part": "light",
      "kind": "points",
      "what": "each point's place on the sky, colour and light, read off the photograph with its stars taken out",
      "file": "site/data/deep/pn-saturn-nebula.bin",
      "made_by": "scripts/build_deep_photopn.py",
      "source": "https://commons.wikimedia.org/wiki/File:NGC_7009_%22Saturn_Nebula%22.jpg"
    },
    {
      "part": "depth",
      "kind": "model",
      "what": "Modelled by Space Radar, not fitted to spectra: a long inner shell inside a fatter outer one, with the streams and handles on the axis",
      "axis_pa_deg": 72.5,
      "source": "Sabbadin, F., Turatto, M., Cappellaro, E., Benetti, S. & Ragazzoni, R. 2004, The 3-D ionization structure and evolution of NGC 7009 (the Saturn Nebula), A&A 416, 955 (https://arxiv.org/abs/astro-ph/0312174); Steffen, W., Espindola, M., Koning, N. & Kwok, S. 2009, The 3D velocity field of the planetary nebula NGC 7009, RMxAA 45, 143 (https://arxiv.org/abs/0905.2148)"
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
    "Sabbadin, F., Turatto, M., Cappellaro, E., Benetti, S. & Ragazzoni, R. 2004, The 3-D ionization structure and evolution of NGC 7009 (the Saturn Nebula), A&A 416, 955 (https://arxiv.org/abs/astro-ph/0312174)",
    "Steffen, W., Espindola, M., Koning, N. & Kwok, S. 2009, The 3D velocity field of the planetary nebula NGC 7009, RMxAA 45, 143 (https://arxiv.org/abs/0905.2148)"
  ],
  "review": {
    "data_vs_model": "From the photograph: places on the sky, colours, light. Modelled: every depth (a long inner shell inside a fatter outer one, with the streams and handles on the axis)",
    "geometry": "Modelled: a long inner shell inside a fatter outer one, with the streams and handles on the axis",
    "colours": "The photograph's own colours, its makers' choice. The Measured look shows grey",
    "distance": "3 000 ly, the midpoint of the record's 2 000 to 4 000 ly range",
    "credits": "CREDITS.md, Planetary nebulae and a wind bubble from photographs (2026-11-30)",
    "by": "Space Radar maintainers",
    "date": "2026-11-30",
    "astronomer": "not yet; the card says so"
  },
  "credits": [
    "The photograph the light is read from: NASA/ESA Hubble data, processed by Judy Schmidt (CC BY 2.0), https://commons.wikimedia.org/wiki/File:NGC_7009_%22Saturn_Nebula%22.jpg; stars removed and depth modelled by Space Radar"
  ]
};
