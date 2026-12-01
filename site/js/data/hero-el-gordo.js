// GENERATED from registry/deepsky-heroes/el-gordo.yaml by scripts/gen_deepsky_heroes_js.py. Do not edit.
// A deep-sky hero's authored profile (internal spec 0075, design section 3): read by
// scene/deep/heroes.js when the hero comes near, never at boot.
export const HERO = {
  "id": "el-gordo",
  "record": "exotic-cl-el-gordo",
  "stage": "ds-batch-c",
  "shipped": true,
  "children": [],
  "levels": {
    "2": "the object, as its layers say",
    "3": "the same; the camera may fly through it"
  },
  "frame": {
    "units_ly": 1,
    "distance_ly": 5337000000,
    "ra_deg": 15.7188,
    "dec_deg": -49.2494,
    "axes": "x west, y north, z toward the Sun; the Webb picture's middle at the origin"
  },
  "layers": [
    {
      "part": "light",
      "kind": "points",
      "what": "each galaxy point's place on the sky, colour and light, read off Webb's picture",
      "file": "site/data/deep/pn-el-gordo.bin",
      "made_by": "scripts/build_deep_photo_c.py",
      "source": "https://esawebb.org/images/elgordo1/"
    },
    {
      "part": "gas",
      "kind": "volume",
      "what": "the hot gas: Chandra's picture on the sky, marched through a modelled depth",
      "file": "site/data/deep/pn-el-gordo-gas.bin",
      "made_by": "scripts/build_deep_photo_c.py",
      "source": "https://chandra.si.edu/photo/2012/elgordo/more.html"
    },
    {
      "part": "depth",
      "kind": "model",
      "what": "Modelled by Space Radar, not measured: the galaxies that are the cluster's chosen by colour and shape, each at a depth drawn at random inside its cluster; the gas as deep as it is wide, narrow at its head. Background galaxies and their lensed arcs, foreground galaxies, stars and the dark matter are not drawn. The drawing's origin is the Webb picture's middle, 48 arcseconds from the catalogue's place",
      "source": "Menanteau, F. et al. 2012, The Atacama Cosmology Telescope: ACT-CL J0102-4915 \"El Gordo,\" a Massive Merging Cluster at Redshift 0.87, ApJ 748, 7 (https://arxiv.org/abs/1109.0953): the X-ray gas a comet with two tails, the merger"
    }
  ],
  "colours": {
    "mode": "enhanced",
    "lines": {},
    "note": "Webb's colours, a little warmer. The gas is X-ray light, shown in blue: a false colour. The Measured look shows grey"
  },
  "drawn": [
    "photograph",
    "reconstruction"
  ],
  "sources": [
    "Menanteau, F. et al. 2012, The Atacama Cosmology Telescope: ACT-CL J0102-4915 \"El Gordo,\" a Massive Merging Cluster at Redshift 0.87, ApJ 748, 7 (https://arxiv.org/abs/1109.0953): the X-ray gas a comet with two tails, the merger"
  ],
  "review": {
    "data_vs_model": "From the pictures: places on the sky, colours, light. Modelled: every depth (the galaxies that are the cluster's chosen by colour and shape, each at a depth drawn at random inside its cluster; the gas as deep as it is wide, narrow at its head. Background galaxies and their lensed arcs, foreground galaxies, stars and the dark matter are not drawn. The drawing's origin is the Webb picture's middle, 48 arcseconds from the catalogue's place)",
    "geometry": "Modelled: the galaxies that are the cluster's chosen by colour and shape, each at a depth drawn at random inside its cluster; the gas as deep as it is wide, narrow at its head. Background galaxies and their lensed arcs, foreground galaxies, stars and the dark matter are not drawn. The drawing's origin is the Webb picture's middle, 48 arcseconds from the catalogue's place",
    "colours": "Webb's; the gas's blue is a false colour",
    "distance": "5.34 billion ly in the size of things (angular diameter distance at z 0.87); placed at the record, 9.98 billion ly (comoving)",
    "credits": "CREDITS.md, M82, El Gordo and the Radcliffe Wave (2026-12-01)",
    "by": "Space Radar maintainers",
    "date": "2026-12-01",
    "astronomer": "not yet; the card says so"
  },
  "credits": [
    "The photograph the light is read from: NASA, ESA, CSA, J. Diego, B. Frye, P. Kamieneski, T. Carleton, R. Windhorst, A. Pagan, J. Summers, J. D’Silva, A. Koekemoer, A. Robotham (CC BY 4.0), https://esawebb.org/images/elgordo1/; the stars, arcs and other galaxies removed, warmed and depth modelled by Space Radar",
    "The X-ray picture the gas is read from: NASA/CXC/Rutgers/J. Hughes et al. (NASA/SAO: no copyright claimed), https://chandra.si.edu/photo/2012/elgordo/more.html; recoloured and depth modelled by Space Radar"
  ]
};
