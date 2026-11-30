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
    "2": "structure: the spherical Wolf-Rayet wind bubble, compressed south-east molecular shock rim and two curved blowout horns",
    "3": "close-up: the same; the camera may fly around the wind-blown cavity and curved helmet wings"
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
      "part": "axis",
      "kind": "orientation",
      "what": "the blowout symmetry axis between the two curved horns at position angle 345 degrees, tilted 78 degrees from our line of sight",
      "pa_deg": 345,
      "incl_deg": 78,
      "near": "north-northwest",
      "age_yr": 140000,
      "epoch": 2015.0,
      "source": "Cappa, Goss, Niemela & Ostrov 1999, AJ 118, 948; Toala et al. 2015, A&A 578, A66"
    },
    {
      "part": "main_bubble",
      "kind": "shell",
      "what": "the central spherical wind-blown bubble around Wolf-Rayet star WR 7, 132 arcseconds (2.2 arcminutes) in radius, expanding at 26 km/s",
      "radius_arcsec": 132.0,
      "color": "#4ad8e8",
      "speed_kms": 26,
      "source": "Cappa, Goss, Niemela & Ostrov 1999, AJ 118, 948"
    },
    {
      "part": "shock_rim",
      "kind": "shell",
      "what": "the bright compressed south-east bow shock rim where the bubble impacts a dense molecular cloud",
      "pa_deg": 145,
      "span_deg": 130,
      "radius_arcsec": 128.0,
      "color": "#9ef7ff",
      "source": "Cappa et al. 1999, AJ 118, 948; Toala et al. 2015, A&A 578, A66"
    },
    {
      "part": "horns",
      "kind": "shell",
      "what": "two curved blowout horns venting into lower-density north-east and north-west cavities out to 270 arcseconds (4.5 arcminutes)",
      "from_arcsec": 115.0,
      "to_arcsec": 270.0,
      "width_arcsec": 48.0,
      "curve_deg": 34.0,
      "color": "#3aa6ff",
      "speed_kms": 45,
      "source": "Cappa et al. 1999, AJ 118, 948; Toala et al. 2015, A&A 578, A66"
    },
    {
      "part": "outer_veil",
      "kind": "shell",
      "what": "diffuse outer photoionized filamentary veil surrounding the main bubble out to 240 arcseconds",
      "radius_arcsec": 240.0,
      "color": "#6b7cff",
      "source": "Toala et al. 2015, A&A 578, A66"
    }
  ],
  "colours": {
    "mode": "enhanced",
    "lines": {},
    "note": "ILLUSTRATIVE. Doubly ionized oxygen [O III] emission in bright teal-blue for the wind bubble, compressed rim and curved blowout horns. The Measured look shows grey"
  },
  "drawn": [
    "reconstruction",
    "model"
  ],
  "sources": [
    "Cappa, C. E., Goss, W. M., Niemela, V. S. & Ostrov, P. G. 1999, A Study of Neutral and Ionized Gas in the Environment of the Wolf-Rayet Bubble NGC 2359, AJ 118, 948",
    "Toala, J. A., Guerrero, M. A., Ramos-Larios, G. & Guzman, V. 2015, WISE observations of Wolf-Rayet nebulae, A&A 578, A66 (https://arxiv.org/abs/1504.01518)"
  ],
  "review": {
    "data_vs_model": "Measured: the 2.2-arcminute spherical wind-blown bubble around WR 7 (HD 56925), its ~26 km/s expansion speed, the south-east molecular cloud compression zone, and the ~4.5-arcminute reach of the two blowout horns (Cappa et al. 1999; Toala et al. 2015). Modelled: the 3D curvature of the two blowout horns and the seeded point cloud. Illustrative: the colours",
    "geometry": "A central spherical shell of radius 132 arcseconds, a compressed south-east shock cap of 130-degree span, two curved tubular blowout horns reaching 270 arcseconds, and a diffuse outer veil",
    "colours": "Illustrative, declared on the card; the Measured look shows the shapes in grey",
    "distance": "11 960 ly, the record's distance",
    "credits": "CREDITS.md, Morpho-kinematic planetary nebulae and Wolf-Rayet bubbles (2026-11-30); the card's rows name the papers and that no astronomer has reviewed the drawing",
    "by": "Space Radar maintainers",
    "date": "2026-11-30",
    "astronomer": "not yet; the card says so"
  },
  "credits": [
    "Thor's Helmet (NGC 2359) Wolf-Rayet wind bubble, shock rim and blowout horns: Cappa, Goss, Niemela & Ostrov 1999 (AJ 118, 948) and Toala et al. 2015 (A&A 578, A66); drawn by Space Radar"
  ]
};
