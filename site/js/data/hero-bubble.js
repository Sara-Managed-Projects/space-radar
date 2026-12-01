// GENERATED from registry/deepsky-heroes/bubble.yaml by scripts/gen_deepsky_heroes_js.py. Do not edit.
// A deep-sky hero's authored profile (internal spec 0075, design section 3): read by
// scene/deep/heroes.js when the hero comes near, never at boot.
export const HERO = {
  "id": "bubble",
  "record": "dso-bubble-nebula",
  "stage": "ds-batch-a",
  "shipped": true,
  "children": [],
  "levels": {
    "2": "the photograph's light as soft points at a modelled depth",
    "3": "the same; the camera may fly through it"
  },
  "frame": {
    "units_ly": 1,
    "distance_ly": 9050,
    "ra_deg": 350.1723,
    "dec_deg": 61.1804,
    "axes": "x west, y north, z toward the Sun; the bubble's middle at the origin"
  },
  "layers": [
    {
      "part": "light",
      "kind": "points",
      "what": "each point's place on the sky, colour and light, read off the photograph with its stars taken out",
      "file": "site/data/deep/pn-bubble.bin",
      "made_by": "scripts/build_deep_photo_a.py",
      "source": "https://esahubble.org/images/heic1608a/"
    },
    {
      "part": "depth",
      "kind": "model",
      "what": "Modelled by Space Radar, not fitted to spectra: a round hollow bubble, the orange finger of cloud on its near side, the cloud around it a thick sheet curving back",
      "source": "Toala, J. A. et al. 2020, The Bubble Nebula NGC 7635: testing the wind-blown bubble theory (https://arxiv.org/abs/2003.06371): nested shells (the abstract); Green, S. et al. 2019 (https://arxiv.org/abs/1903.05505): simulations that match an apparently spherical bubble (the abstract)"
    }
  ],
  "colours": {
    "mode": "enhanced",
    "lines": {},
    "note": "The photograph's: narrow-band light of oxygen, hydrogen and nitrogen in colours its makers gave them. The Measured look shows grey"
  },
  "drawn": [
    "photograph",
    "reconstruction"
  ],
  "sources": [
    "Toala, J. A. et al. 2020, The Bubble Nebula NGC 7635: testing the wind-blown bubble theory (https://arxiv.org/abs/2003.06371): nested shells (the abstract)",
    "Green, S. et al. 2019 (https://arxiv.org/abs/1903.05505): simulations that match an apparently spherical bubble (the abstract)"
  ],
  "review": {
    "data_vs_model": "From the photograph: places on the sky, colours, light. Modelled: every depth (a round hollow bubble, the orange finger of cloud on its near side, the cloud around it a thick sheet curving back)",
    "geometry": "Modelled: a round hollow bubble, the orange finger of cloud on its near side, the cloud around it a thick sheet curving back",
    "colours": "The photograph's: narrow-band light of oxygen, hydrogen and nitrogen in colours its makers gave them. The Measured look shows grey",
    "distance": "9 050 ly, the middle of the record's 7 100 to 11 000 ly",
    "credits": "CREDITS.md, Supernova remnants, a bubble and a cold outflow from photographs (2026-11-30)",
    "by": "Space Radar maintainers",
    "date": "2026-11-30",
    "astronomer": "not yet; the card says so"
  },
  "credits": [
    "The photograph the light is read from: NASA, ESA, Hubble Heritage Team (public domain), https://esahubble.org/images/heic1608a/; stars removed and depth modelled by Space Radar"
  ]
};
