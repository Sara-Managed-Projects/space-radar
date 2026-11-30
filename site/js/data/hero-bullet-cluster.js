// GENERATED from registry/deepsky-heroes/bullet-cluster.yaml by scripts/gen_deepsky_heroes_js.py. Do not edit.
// A deep-sky hero's authored profile (internal spec 0075, design section 3): read by
// scene/deep/heroes.js when the hero comes near, never at boot.
export const HERO = {
  "id": "bullet-cluster",
  "record": "exotic-cl-bullet-cluster",
  "stage": "ds-batch-b",
  "shipped": true,
  "children": [],
  "levels": {
    "2": "the photograph's light as soft points at a modelled depth",
    "3": "the same; the camera may fly through it"
  },
  "frame": {
    "units_ly": 1,
    "distance_ly": 3067700000,
    "ra_deg": 104.6296,
    "dec_deg": -55.9469,
    "axes": "x west, y north, z toward the Sun; the catalogue's place at the origin"
  },
  "layers": [
    {
      "part": "light",
      "kind": "points",
      "what": "each point's place on the sky, colour and light, read off the photograph with its foreground stars taken out",
      "file": "site/data/deep/pn-bullet-cluster.bin",
      "made_by": "scripts/build_deep_photogalaxy.py",
      "source": "https://esawebb.org/images/bullet-cluster/"
    },
    {
      "part": "depth",
      "kind": "model",
      "what": "Modelled by Space Radar, not measured: two clusters side by side in the plane of the sky, every galaxy at a depth drawn at random inside its cluster; the gas a ball and a cone; the dark matter is not drawn",
      "source": "Markevitch, M. et al. 2004, Direct constraints on the dark matter self-interaction cross-section from the merging galaxy cluster 1E0657-56, ApJ 606, 819 (https://arxiv.org/abs/astro-ph/0309303): the merger nearly in the plane of the sky, the gas behind the galaxies"
    }
  ],
  "colours": {
    "mode": "enhanced",
    "lines": {},
    "note": "The photograph's own colours, its makers' choice. The Measured look shows grey. The gas is X-ray light, shown in pink: a false colour"
  },
  "drawn": [
    "photograph",
    "reconstruction"
  ],
  "sources": [
    "Markevitch, M. et al. 2004, Direct constraints on the dark matter self-interaction cross-section from the merging galaxy cluster 1E0657-56, ApJ 606, 819 (https://arxiv.org/abs/astro-ph/0309303): the merger nearly in the plane of the sky, the gas behind the galaxies"
  ],
  "review": {
    "data_vs_model": "From the photograph: places on the sky, colours, light. Modelled: every depth (two clusters side by side in the plane of the sky, every galaxy at a depth drawn at random inside its cluster; the gas a ball and a cone; the dark matter is not drawn)",
    "geometry": "Modelled: two clusters side by side in the plane of the sky, every galaxy at a depth drawn at random inside its cluster; the gas a ball and a cone; the dark matter is not drawn",
    "colours": "The photograph's own colours, its makers' choice. The Measured look shows grey. The gas is X-ray light, shown in pink: a false colour",
    "distance": "3.98 billion ly, the record's: comoving, from its redshift 0.2965. Sizes are at its angular-diameter distance, 3.07 billion ly (Planck 2018 cosmology)",
    "credits": "CREDITS.md, Galaxies and the Bullet Cluster from photographs (2026-11-30)",
    "by": "Space Radar maintainers",
    "date": "2026-11-30",
    "astronomer": "not yet; the card says so"
  },
  "credits": [
    "The photograph the light is read from: NASA, ESA, CSA, STScI, J. Jee, S. Cha, K. Finner (CC BY 4.0), https://esawebb.org/images/bullet-cluster/; stars removed and depth modelled by Space Radar",
    "The X-ray picture the gas is read from: NASA/CXC/CfA/M. Markevitch et al. (NASA/SAO: no copyright claimed), https://chandra.si.edu/photo/2008/bullet/more.html; recoloured, point sources removed and depth modelled by Space Radar"
  ]
};
