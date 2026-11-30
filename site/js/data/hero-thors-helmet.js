// GENERATED from registry/deepsky-heroes/thors-helmet.yaml by scripts/gen_deepsky_heroes_js.py. Do not edit.
// A deep-sky hero's authored profile (internal spec 0075, design section 3): read by
// scene/deep/heroes.js when the hero comes near, never at boot.
export const HERO = {
  "id": "thors-helmet",
  "record": "dso-thors-helmet",
  "stage": "ds-batch-1",
  "shipped": true,
  "children": [],
  "levels": {
    "2": "the photograph's light as soft points at a modelled depth",
    "3": "the same; the camera may fly through it"
  },
  "frame": {
    "units_ly": 1,
    "distance_ly": 11960,
    "ra_deg": 109.625,
    "dec_deg": -13.23,
    "axes": "x west, y north, z toward the Sun; Wolf-Rayet star WR 7 at the origin"
  },
  "layers": [
    {
      "part": "light",
      "kind": "points",
      "what": "each point's place on the sky, colour and light, read off the photograph with its stars taken out",
      "file": "site/data/deep/pn-thors-helmet.bin",
      "made_by": "scripts/build_deep_photopn.py",
      "source": "https://noirlab.edu/public/images/noaoann10014a/"
    },
    {
      "part": "depth",
      "kind": "model",
      "what": "Modelled by Space Radar, not fitted to spectra: a round bubble, with the wings and the cloud as a curved sheet about it",
      "axis_pa_deg": 345.0,
      "source": "Cappa, C. E., Goss, W. M., Niemela, V. S. & Ostrov, P. G. 1999, A Study of Neutral and Ionized Gas in the Environment of the Wolf-Rayet Bubble NGC 2359, AJ 118, 948; Toala, J. A., Guerrero, M. A., Ramos-Larios, G. & Guzman, V. 2015, WISE observations of Wolf-Rayet nebulae, A&A 578, A66 (https://arxiv.org/abs/1504.01518)"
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
    "Cappa, C. E., Goss, W. M., Niemela, V. S. & Ostrov, P. G. 1999, A Study of Neutral and Ionized Gas in the Environment of the Wolf-Rayet Bubble NGC 2359, AJ 118, 948",
    "Toala, J. A., Guerrero, M. A., Ramos-Larios, G. & Guzman, V. 2015, WISE observations of Wolf-Rayet nebulae, A&A 578, A66 (https://arxiv.org/abs/1504.01518)"
  ],
  "review": {
    "data_vs_model": "From the photograph: places on the sky, colours, light. Modelled: every depth (a round bubble, with the wings and the cloud as a curved sheet about it)",
    "geometry": "Modelled: a round bubble, with the wings and the cloud as a curved sheet about it",
    "colours": "The photograph's own colours, its makers' choice. The Measured look shows grey",
    "distance": "11 960 ly, the record's distance",
    "credits": "CREDITS.md, Planetary nebulae and a wind bubble from photographs (2026-11-30)",
    "by": "Space Radar maintainers",
    "date": "2026-11-30",
    "astronomer": "not yet; the card says so"
  },
  "credits": [
    "The photograph the light is read from: SSRO/PROMPT/CTIO and NOIRLab/NSF/AURA (CC BY 4.0), https://noirlab.edu/public/images/noaoann10014a/; stars removed and depth modelled by Space Radar"
  ]
};
