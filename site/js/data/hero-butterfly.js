// GENERATED from registry/deepsky-heroes/butterfly.yaml by scripts/gen_deepsky_heroes_js.py. Do not edit.
// A deep-sky hero's authored profile (internal spec 0075, design section 3): read by
// scene/deep/heroes.js when the hero comes near, never at boot.
export const HERO = {
  "id": "butterfly",
  "record": "dso-butterfly-nebula",
  "stage": "ds-batch-1",
  "shipped": true,
  "children": [],
  "levels": {
    "2": "the photograph's light as soft points at a modelled depth",
    "3": "the same; the camera may fly through it"
  },
  "frame": {
    "units_ly": 1,
    "distance_ly": 3816,
    "ra_deg": 258.4342,
    "dec_deg": -37.1044,
    "axes": "x west, y north, z toward the Sun; the hidden central white dwarf at the origin"
  },
  "layers": [
    {
      "part": "light",
      "kind": "points",
      "what": "each point's place on the sky, colour and light, read off the photograph with its stars taken out",
      "file": "site/data/deep/pn-butterfly.bin",
      "made_by": "scripts/build_deep_photopn.py",
      "source": "https://esahubble.org/images/heic0910h/"
    },
    {
      "part": "depth",
      "kind": "model",
      "what": "Modelled by Space Radar, not fitted to spectra: two open lobes whose walls widen from the waist, their axis 12.8 degrees off the plane of the sky",
      "axis_pa_deg": 276.0,
      "source": "Szyszka, C., Zijlstra, A. A. & Walsh, J. R. 2011, The expansion proper motions of the planetary nebula NGC 6302 from Hubble Space Telescope imaging, MNRAS 416, 715 (https://arxiv.org/abs/1105.3381); Meaburn, J., Lopez, J. A., Steffen, W., Graham, M. F. & Holloway, A. J. 2005, The Hubble-Type Outflows from the High-Excitation, Polypolar Planetary Nebula NGC 6302, AJ 130, 2303 (https://arxiv.org/abs/astro-ph/0507675); Peretto, N. et al. 2007, The massive expanding molecular torus in the planetary nebula NGC 6302, A&A 473, 207 (https://arxiv.org/abs/0706.2383)"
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
    "Szyszka, C., Zijlstra, A. A. & Walsh, J. R. 2011, The expansion proper motions of the planetary nebula NGC 6302 from Hubble Space Telescope imaging, MNRAS 416, 715 (https://arxiv.org/abs/1105.3381)",
    "Meaburn, J., Lopez, J. A., Steffen, W., Graham, M. F. & Holloway, A. J. 2005, The Hubble-Type Outflows from the High-Excitation, Polypolar Planetary Nebula NGC 6302, AJ 130, 2303 (https://arxiv.org/abs/astro-ph/0507675)",
    "Meaburn, J., Lloyd, M., Vaytet, N. M. H. & Lopez, J. A. 2008 (the paper Szyszka et al. 2011 cite as Meaburn et al. 2008), Hubble-type outflows of the high-excitation, poly-polar planetary nebula NGC 6302, from expansion proper motions (https://arxiv.org/abs/0711.4359)",
    "Peretto, N. et al. 2007, The massive expanding molecular torus in the planetary nebula NGC 6302, A&A 473, 207 (https://arxiv.org/abs/0706.2383)"
  ],
  "review": {
    "data_vs_model": "From the photograph: places on the sky, colours, light. Modelled: every depth (two open lobes whose walls widen from the waist, their axis 12.8 degrees off the plane of the sky)",
    "geometry": "Modelled: two open lobes whose walls widen from the waist, their axis 12.8 degrees off the plane of the sky",
    "colours": "The photograph's own colours, its makers' choice. The Measured look shows grey",
    "distance": "3 800 ly, the record's: 1.17 +/- 0.14 kpc from the expansion proper motions of fifteen knots (Meaburn, Lloyd, Vaytet & Lopez, arXiv:0711.4359). A later value from the same group than the 1.04 +/- 0.16 kpc (3 400 ly) of Meaburn et al. 2005",
    "credits": "CREDITS.md, Planetary nebulae and a wind bubble from photographs (2026-11-30)",
    "by": "Space Radar maintainers",
    "date": "2026-11-30",
    "astronomer": "not yet; the card says so"
  },
  "credits": [
    "The photograph the light is read from: NASA, ESA and the Hubble SM4 ERO Team (public domain), https://esahubble.org/images/heic0910h/; stars removed and depth modelled by Space Radar"
  ]
};
