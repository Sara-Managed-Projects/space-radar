// GENERATED from registry/deepsky-heroes/eskimo.yaml by scripts/gen_deepsky_heroes_js.py. Do not edit.
// A deep-sky hero's authored profile (internal spec 0075, design section 3): read by
// scene/deep/heroes.js when the hero comes near, never at boot.
export const HERO = {
  "id": "eskimo",
  "record": "dso-eskimo-nebula",
  "stage": "ds-batch-1",
  "shipped": true,
  "children": [],
  "levels": {
    "2": "the photograph's light as soft points at a modelled depth",
    "3": "the same; the camera may fly through it"
  },
  "frame": {
    "units_ly": 1,
    "distance_ly": 6520,
    "ra_deg": 112.2949,
    "dec_deg": 20.9118,
    "axes": "x west, y north, z toward the Sun; the central star at the origin"
  },
  "layers": [
    {
      "part": "light",
      "kind": "points",
      "what": "each point's place on the sky, colour and light, read off the photograph with its stars taken out",
      "file": "site/data/deep/pn-eskimo.bin",
      "made_by": "scripts/build_deep_photopn.py",
      "source": "https://esahubble.org/images/heic9910a/"
    },
    {
      "part": "depth",
      "kind": "model",
      "what": "Modelled by Space Radar, not fitted to spectra: a long bubble seen almost along its axis, inside a thick disc of streamers",
      "axis_pa_deg": 20.0,
      "source": "Garcia-Diaz, Ma. T., Lopez, J. A., Steffen, W. & Richer, M. G. 2012, A Detailed Morpho-Kinematic Model of the Eskimo, NGC 2392: Unraveling the Structure of a Double-Shell Planetary Nebula Seen Nearly Pole-On, ApJ 761, 172 (https://arxiv.org/abs/1211.0332); O'Dell, C. R., Balick, B., Hajian, A. R., Henney, W. J. & Burkert, A. 2002, Knots in Nearby Planetary Nebulae, AJ 123, 3329"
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
    "Garcia-Diaz, Ma. T., Lopez, J. A., Steffen, W. & Richer, M. G. 2012, A Detailed Morpho-Kinematic Model of the Eskimo, NGC 2392: Unraveling the Structure of a Double-Shell Planetary Nebula Seen Nearly Pole-On, ApJ 761, 172 (https://arxiv.org/abs/1211.0332)",
    "O'Dell, C. R., Balick, B., Hajian, A. R., Henney, W. J. & Burkert, A. 2002, Knots in Nearby Planetary Nebulae, AJ 123, 3329"
  ],
  "review": {
    "data_vs_model": "From the photograph: places on the sky, colours, light. Modelled: every depth (a long bubble seen almost along its axis, inside a thick disc of streamers)",
    "geometry": "Modelled: a long bubble seen almost along its axis, inside a thick disc of streamers",
    "colours": "The photograph's own colours, its makers' choice. The Measured look shows grey",
    "distance": "6 520 ly, the record's distance from Gaia EDR3",
    "credits": "CREDITS.md, Planetary nebulae and a wind bubble from photographs (2026-11-30)",
    "by": "Space Radar maintainers",
    "date": "2026-11-30",
    "astronomer": "not yet; the card says so"
  },
  "credits": [
    "The photograph the light is read from: NASA, ESA, Andrew Fruchter (STScI), and the ERO team (STScI + ST-ECF) (public domain), https://esahubble.org/images/heic9910a/; stars removed and depth modelled by Space Radar"
  ]
};
