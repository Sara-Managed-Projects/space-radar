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
    "2": "structure: the prolate inner shell, outer barrel envelope, equatorial ring, polar jets and terminal ansae as soft points",
    "3": "close-up: the same; the camera may inspect the ansae and nested shells in 3D"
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
      "part": "axis",
      "kind": "orientation",
      "what": "the nebula's major symmetry axis at position angle 79 degrees, inclined 64 degrees from our line of sight (east-northeast tip tilted toward us)",
      "pa_deg": 79,
      "incl_deg": 64,
      "near": "east-northeast",
      "age_yr": 1800,
      "epoch": 2004.0,
      "source": "Sabbadin et al. 2004, A&A 416, 955; Steffen et al. 2009, RMxAA 45, 143"
    },
    {
      "part": "inner_shell",
      "kind": "shell",
      "what": "the prolate inner main rim, 13.5 by 6.0 arcseconds, expanding at 32 km/s at the poles and 21 km/s at the waist",
      "semi_axis_arcsec": 13.5,
      "semi_across_arcsec": 6.0,
      "color": "#6ef2d8",
      "speed_kms": {
        "pole": 32,
        "waist": 21
      },
      "source": "Sabbadin et al. 2004, A&A 416, 955; Steffen et al. 2009, RMxAA 45, 143"
    },
    {
      "part": "outer_shell",
      "kind": "shell",
      "what": "the outer barrel envelope surrounding the bright inner rim, 16.0 by 13.0 arcseconds",
      "semi_axis_arcsec": 16.0,
      "semi_across_arcsec": 13.0,
      "color": "#4ca6ff",
      "speed_kms": 28,
      "source": "Sabbadin et al. 2004, A&A 416, 955"
    },
    {
      "part": "equatorial_ring",
      "kind": "ring",
      "what": "the equatorial ring belt, 8.5 arcseconds in radius, expanding at 20 km/s",
      "radius_arcsec": 8.5,
      "tube_arcsec": 1.8,
      "color": "#98ffd6",
      "speed_kms": 20,
      "source": "Sabbadin et al. 2004, A&A 416, 955"
    },
    {
      "part": "jets",
      "kind": "knots",
      "what": "collimated polar jet streams connecting the prolate tips to the ansae, 13.5 to 21.5 arcseconds",
      "from_arcsec": 13.5,
      "to_arcsec": 21.5,
      "color": "#ffd180",
      "speed_kms": 55,
      "source": "Steffen et al. 2009, RMxAA 45, 143"
    },
    {
      "part": "ansae",
      "kind": "knots",
      "what": "the two terminal low-ionization ansae ('handles') at 23.5 arcseconds along the major axis, expanding at 60 km/s",
      "at_arcsec": 23.5,
      "radius_arcsec": 1.8,
      "color": "#ff9e66",
      "speed_kms": 60,
      "source": "Sabbadin et al. 2004, A&A 416, 955; Steffen et al. 2009, RMxAA 45, 143"
    }
  ],
  "colours": {
    "mode": "enhanced",
    "lines": {},
    "note": "ILLUSTRATIVE. Doubly ionized oxygen in teal-green for the inner rim, blue for the outer barrel, warm amber-orange for the low-ionization polar jets and ansae. The Measured look shows grey"
  },
  "drawn": [
    "reconstruction",
    "model"
  ],
  "sources": [
    "Sabbadin, F., Turatto, M., Cappellaro, E., Benetti, S. & Ragazzoni, R. 2004, The 3-D ionization structure and evolution of NGC 7009 (the Saturn Nebula), A&A 416, 955 (https://arxiv.org/abs/astro-ph/0312174)",
    "Steffen, W., Espindola, M., Koning, N. & Kwok, S. 2009, The 3D velocity field of the planetary nebula NGC 7009, RMxAA 45, 143 (https://arxiv.org/abs/0905.2148)"
  ],
  "review": {
    "data_vs_model": "Measured: the major axis position angle (79 degrees) and inclination (64 degrees from our line of sight), the prolate inner rim (13.5 by 6 arcseconds), outer barrel (16 by 13 arcseconds), equatorial ring, polar jets and terminal ansae at 23.5 arcseconds, and their expansion speeds (Sabbadin et al. 2004; Steffen et al. 2009). Modelled: the seeded scatter of soft points on each shell. Illustrative: the colours",
    "geometry": "A prolate inner ellipsoid 13.5 by 6.0 arcseconds inside a barrel outer shell 16.0 by 13.0 arcseconds, an equatorial torus of radius 8.5 arcseconds, two polar jet streams from 13.5 to 21.5 arcseconds, and two ansae knots at 23.5 arcseconds",
    "colours": "Illustrative, declared on the card; the Measured look shows the shapes in grey",
    "distance": "3 000 ly, the midpoint of the record's 2 000 to 4 000 ly range",
    "credits": "CREDITS.md, Morpho-kinematic planetary nebulae and Wolf-Rayet bubbles (2026-11-30); the card's rows name the papers and that no astronomer has reviewed the drawing",
    "by": "Space Radar maintainers",
    "date": "2026-11-30",
    "astronomer": "not yet; the card says so"
  },
  "credits": [
    "The Saturn Nebula's 3D shells, jets and ansae: Sabbadin et al. 2004 (A&A 416, 955) and Steffen et al. 2009 (RMxAA 45, 143); drawn by Space Radar"
  ]
};
