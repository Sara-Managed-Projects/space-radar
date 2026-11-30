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
    "2": "structure: the pole-on prolate inner bubble, equatorial parka-hood ring of radial streamers, outer envelope and 190 km/s bipolar jets",
    "3": "close-up: the same; turning the camera reveals the deep pole-on elongation hidden in 2D sky views"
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
      "part": "axis",
      "kind": "orientation",
      "what": "the symmetry axis viewed nearly pole-on, inclined only 9 degrees from our line of sight at position angle 20 degrees",
      "pa_deg": 20,
      "incl_deg": 9,
      "near": "south-southwest",
      "age_yr": 2800,
      "epoch": 2012.0,
      "source": "Garcia-Diaz, Lopez, Steffen & Richer 2012, ApJ 761, 172"
    },
    {
      "part": "inner_bubble",
      "kind": "shell",
      "what": "the prolate inner elliptical bubble ('the face'), 12.5 by 5.5 arcseconds, expanding at 115 km/s along the poles and 55 km/s at the waist",
      "semi_axis_arcsec": 12.5,
      "semi_across_arcsec": 5.5,
      "color": "#6ee7ff",
      "speed_kms": {
        "pole": 115,
        "waist": 55
      },
      "source": "Garcia-Diaz, Lopez, Steffen & Richer 2012, ApJ 761, 172"
    },
    {
      "part": "hood_ring",
      "kind": "ring",
      "what": "the equatorial 'parka hood' ring of radial comet-like streamers and dense inner heads, 10.5 to 24.0 arcseconds, expanding at 24 km/s",
      "inner_arcsec": 10.5,
      "outer_arcsec": 24.0,
      "thickness_arcsec": 4.5,
      "rays": 36,
      "color_head": "#ffd27d",
      "color_tail": "#e07b4f",
      "speed_kms": 24,
      "source": "O'Dell et al. 2002, AJ 123, 3329; Garcia-Diaz et al. 2012, ApJ 761, 172"
    },
    {
      "part": "outer_envelope",
      "kind": "shell",
      "what": "the outer oblate disk envelope enclosing the inner bubble, 20.0 by 23.0 arcseconds",
      "semi_axis_arcsec": 20.0,
      "semi_across_arcsec": 23.0,
      "color": "#4da3d9",
      "speed_kms": 35,
      "source": "Garcia-Diaz et al. 2012, ApJ 761, 172"
    },
    {
      "part": "jets",
      "kind": "knots",
      "what": "fast collimated bipolar jets tilted 4 degrees from the main axis, expanding at 190 km/s",
      "tilt_deg": 4.0,
      "from_arcsec": 6.0,
      "to_arcsec": 18.0,
      "color": "#a8f5ff",
      "speed_kms": 190,
      "source": "Garcia-Diaz et al. 2012, ApJ 761, 172"
    }
  ],
  "colours": {
    "mode": "enhanced",
    "lines": {},
    "note": "ILLUSTRATIVE. Cyan-blue for the high-excitation prolate inner bubble and polar jets, amber-gold to orange for the low-ionization radial comet-like streamers in the equatorial ring. The Measured look shows grey"
  },
  "drawn": [
    "reconstruction",
    "model"
  ],
  "sources": [
    "Garcia-Diaz, Ma. T., Lopez, J. A., Steffen, W. & Richer, M. G. 2012, A Detailed Morpho-Kinematic Model of the Eskimo, NGC 2392: Unraveling the Structure of a Double-Shell Planetary Nebula Seen Nearly Pole-On, ApJ 761, 172 (https://arxiv.org/abs/1211.0332)",
    "O'Dell, C. R., Balick, B., Hajian, A. R., Henney, W. J. & Burkert, A. 2002, Knots in Nearby Planetary Nebulae, AJ 123, 3329"
  ],
  "review": {
    "data_vs_model": "Measured: the pole-on 9-degree inclination at PA 20 degrees, the 2.2:1 prolate inner bubble expanding at 115 km/s along the poles, the 24 km/s equatorial ring of radial comet-like streamers from 10.5 to 24 arcseconds, and the 190 km/s bipolar jets (Garcia-Diaz et al. 2012; O'Dell et al. 2002). Modelled: the 36 seeded radial streamer rays and point distribution. Illustrative: the colours",
    "geometry": "A prolate inner ellipsoid 12.5 by 5.5 arcseconds aligned 9 degrees from the line of sight, surrounded by an equatorial ring of 36 radial comet-like streamers from 10.5 to 24.0 arcseconds, an outer envelope 20 by 23 arcseconds, and bipolar jets",
    "colours": "Illustrative, declared on the card; the Measured look shows the shapes in grey",
    "distance": "6 520 ly, the record's distance from Gaia EDR3",
    "credits": "CREDITS.md, Morpho-kinematic planetary nebulae and Wolf-Rayet bubbles (2026-11-30); the card's rows name the papers and that no astronomer has reviewed the drawing",
    "by": "Space Radar maintainers",
    "date": "2026-11-30",
    "astronomer": "not yet; the card says so"
  },
  "credits": [
    "The Eskimo Nebula's pole-on 3D model, equatorial streamer ring and bipolar jets: Garcia-Diaz, Lopez, Steffen & Richer 2012 (ApJ 761, 172) and O'Dell et al. 2002 (AJ 123, 3329); drawn by Space Radar"
  ]
};
