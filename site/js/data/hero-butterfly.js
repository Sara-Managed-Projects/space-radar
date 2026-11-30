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
    "2": "structure: the bipolar Hubble-flow wings, inner ionized walls, equatorial dust torus and corner jets as soft points",
    "3": "close-up: the same; the camera may fly through the bipolar lobes and around the equatorial waist"
  },
  "frame": {
    "units_ly": 1,
    "distance_ly": 3400,
    "ra_deg": 258.4342,
    "dec_deg": -37.1044,
    "axes": "x west, y north, z toward the Sun; the hidden central white dwarf at the origin"
  },
  "layers": [
    {
      "part": "axis",
      "kind": "orientation",
      "what": "the bipolar symmetry axis at position angle 295 degrees (north-west lobe), tilted 12.8 degrees to the plane of the sky (77.2 degrees from the line of sight)",
      "pa_deg": 295,
      "incl_deg": 77.2,
      "near": "north-west",
      "age_yr": 2200,
      "epoch": 2009.5,
      "source": "Meaburn et al. 2005, AJ 130, 2303; Szyszka, Zijlstra & Walsh 2011, MNRAS 416, 715"
    },
    {
      "part": "wings",
      "kind": "shell",
      "what": "wide Hubble-flow bipolar wings reaching 90 arcseconds each way from the waist, expanding at 263 km/s in the main lobes and up to 600 km/s at the north-west tips",
      "length_arcsec": 90.0,
      "waist_arcsec": 4.5,
      "max_width_arcsec": 44.0,
      "opening_deg": 64.0,
      "color_inner": "#ffb066",
      "color_outer": "#d95b72",
      "speed_kms": {
        "main": 263,
        "tip": 600
      },
      "source": "Szyszka, Zijlstra & Walsh 2011, MNRAS 416, 715; Meaburn et al. 2005, AJ 130, 2303"
    },
    {
      "part": "inner_walls",
      "kind": "shell",
      "what": "high-excitation ionized inner cavity walls out to 48 arcseconds",
      "length_arcsec": 48.0,
      "width_arcsec": 22.0,
      "speed_kms": 160,
      "color": "#8ce8ff",
      "source": "Meaburn et al. 2005, AJ 130, 2303"
    },
    {
      "part": "torus",
      "kind": "ring",
      "what": "dense equatorial dust and CO molecular torus pinching the waist, 9 arcseconds in radius, expanding at 8 km/s",
      "radius_arcsec": 9.0,
      "tube_arcsec": 2.8,
      "speed_kms": 8,
      "color": "#6b3e2e",
      "source": "Peretto et al. 2007, A&A 473, 207"
    },
    {
      "part": "jet_knots",
      "kind": "knots",
      "what": "fast outer corner jet knots reaching over 500 to 600 km/s",
      "from_arcsec": 52.0,
      "to_arcsec": 96.0,
      "flare_deg": 26.0,
      "speed_kms": 540,
      "color": "#ffd68a",
      "source": "Szyszka, Zijlstra & Walsh 2011, MNRAS 416, 715"
    }
  ],
  "colours": {
    "mode": "enhanced",
    "lines": {},
    "note": "ILLUSTRATIVE. Hubble WFC3 false colour: amber-rose for the nitrogen and hydrogen wings, pale cyan for the high-excitation inner cavity walls, warm gold for the fast outer knots. The Measured look shows grey"
  },
  "drawn": [
    "reconstruction",
    "model"
  ],
  "sources": [
    "Szyszka, C., Zijlstra, A. A. & Walsh, J. R. 2011, The expansion proper motions of the planetary nebula NGC 6302 from Hubble Space Telescope imaging, MNRAS 416, 715 (https://arxiv.org/abs/1105.2823)",
    "Meaburn, J., Lopez, J. A., Steffen, W., Graham, M. F. & Holloway, A. J. 2005, The Hubble-Type Outflows from the High-Excitation, Polypolar Planetary Nebula NGC 6302, AJ 130, 2303 (https://arxiv.org/abs/astro-ph/0507675)",
    "Peretto, N. et al. 2007, The massive expanding molecular torus in the planetary nebula NGC 6302, A&A 473, 207 (https://arxiv.org/abs/0706.2383)"
  ],
  "review": {
    "data_vs_model": "Measured: the bipolar axis position angle (295 degrees) and inclination (12.8 degrees to the sky plane), the Hubble-flow wing reach (90 arcseconds each way) and expansion speeds (263 km/s main lobes, 600 km/s tips), the 2 200-year kinematic age, the 1.04 kpc expansion distance, and the 8 km/s equatorial torus (Szyszka et al. 2011; Meaburn et al. 2005; Peretto et al. 2007). Modelled: the seeded point distribution on the wing cavities and torus. Illustrative: the colours",
    "geometry": "Two flattened wide-angle bipolar wing cavities reaching 90 arcseconds from the waist, nested inner ionized cavity ridges, an equatorial torus of radius 9 arcseconds, and fast corner jet knots",
    "colours": "Illustrative, declared on the card; the Measured look shows the shapes in grey",
    "distance": "3 400 ly, the record's: 1.04 +/- 0.16 kpc from HST expansion parallax (Szyszka, Zijlstra & Walsh 2011)",
    "credits": "CREDITS.md, Morpho-kinematic planetary nebulae and Wolf-Rayet bubbles (2026-11-30); the card's rows name the papers and that no astronomer has reviewed the drawing",
    "by": "Space Radar maintainers",
    "date": "2026-11-30",
    "astronomer": "not yet; the card says so"
  },
  "credits": [
    "The Butterfly Nebula's bipolar wings, torus and expansion speeds: Szyszka, Zijlstra & Walsh 2011 (MNRAS 416, 715), Meaburn et al. 2005 (AJ 130, 2303) and Peretto et al. 2007 (A&A 473, 207); drawn by Space Radar"
  ]
};
