// GENERATED from registry/be-discs.yaml by scripts/gen_be_discs_js.py. Do not edit.
//
// `--check` fails CI if this file and the YAML disagree. Fetched by scene/stardisc.js the first time a star is chosen; not at boot.

/** The Be stars' discs by Hipparcos number: size over the star's radius, major-axis position angle, inclination, band, source. */
export const BE_DISCS = {
  "4427": {
    "name": "gamma Cassiopeiae",
    "disc_hwhm_stars": 2.77,
    "major_pa_deg": 38.2,
    "inclination_deg": 43.8,
    "band": "K",
    "source": "Touhami et al. 2013, ApJ 768, 128 (arXiv:1302.6135), Table 7, CHARA K band: disc FWHM 1.236 +/- 0.063 mas, axis ratio 0.722, major-axis PA 38.2 +/- 5.0 deg, star's angular diameter 0.446 mas; the half width over the star's radius is 1.236 / 0.446 = 2.77, the inclination of a thin disc arccos(0.722) = 43.8 deg (Stee et al. 2012 find 42 +/- 4 deg in hydrogen-alpha) (read 2026-12-11)"
  },
  "26451": {
    "name": "zeta Tauri",
    "disc_hwhm_stars": 4.02,
    "major_pa_deg": 125.4,
    "inclination_deg": 81.5,
    "band": "K",
    "source": "Touhami et al. 2013, ApJ 768, 128 (arXiv:1302.6135), Table 7, CHARA K band: disc FWHM 1.790 +/- 0.073 mas, axis ratio 0.148, major-axis PA 125.4 +/- 1.3 deg, star's angular diameter 0.445 mas; half width over radius 1.790 / 0.445 = 4.02, inclination of a thin disc arccos(0.148) = 81.5 deg (Carciofi et al. 2009 model it nearly edge-on) (read 2026-12-11)"
  },
  "78401": {
    "name": "delta Scorpii",
    "disc_hwhm_stars": 9.1,
    "major_pa_deg": -12,
    "inclination_deg": 30,
    "band": "H-alpha",
    "source": "Meilland et al. 2011, A&A 532, A80 (arXiv:1106.1746): hydrogen-alpha disc 4.8 +/- 1.5 mas across, major axis at PA -12 +/- 7 deg, inclination 30 deg (from the binary's orbit), star 8.5 R_sun at 150 pc, so 0.527 mas across; half width over radius 4.8 / 0.527 = 9.1 (read 2026-12-11)"
  }
};
