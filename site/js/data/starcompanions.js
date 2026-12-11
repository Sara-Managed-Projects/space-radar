// GENERATED from registry/star-companions.yaml by scripts/gen_star_companions_js.py. Do not edit.
//
// `python3 scripts/gen_star_companions_js.py --check` fails CI if this file and the YAML disagree. Fetched by scene/starnames.js
// with the named stars (never at boot); scene/companions.js turns each row into a star record at its place on its orbit.

/** The white dwarfs that circle bright stars: each one's relative visual orbit as its paper gives it. */
export const STAR_COMPANIONS = [
  {
    "id": "sirius-b",
    "name": "Sirius B",
    "host_hip": 32349,
    "spect": "DA",
    "radius_suns": 0.008098,
    "teff_k": 25369,
    "mass_suns": 1.018,
    "host_mass_suns": 2.063,
    "orbit": {
      "period_yr": 50.1284,
      "a_arcsec": 7.4957,
      "e": 0.59142,
      "i_deg": 136.336,
      "node_deg": 45.4,
      "omega_deg": 149.161,
      "periastron_yr": 1994.5715,
      "plx_mas": 378.9
    },
    "source": "Bond et al. 2017, ApJ 840, 70 (arXiv:1703.10625): orbit Table 4 (J2000); parallax section VI.1 and Table 5 (weighted mean 378.9 +/- 1.4 mas); masses section VI.2, Table 6; Sirius B's Teff, radius section VIII (read 2026-12-10)"
  },
  {
    "id": "procyon-b",
    "name": "Procyon B",
    "host_hip": 37279,
    "spect": "D",
    "radius_suns": 0.01232,
    "teff_k": 7740,
    "mass_suns": 0.592,
    "host_mass_suns": 1.478,
    "orbit": {
      "period_yr": 40.84,
      "a_arcsec": 4.3075,
      "e": 0.39785,
      "i_deg": 31.408,
      "node_deg": 100.683,
      "omega_deg": 89.23,
      "periastron_yr": 1968.076,
      "plx_mas": 285.0
    },
    "source": "Bond et al. 2015, ApJ 813, 106 (arXiv:1510.00485): orbit Table 8; parallax section V.1 and Table 9 (weighted mean 285.0 +/- 0.7 mas); masses abstract and Table 10; Procyon B's radius and Teff section VIII.1 (read 2026-12-10)"
  },
  {
    "id": "40-eri-b",
    "name": "40 Eridani B",
    "host_hip": 19849,
    "spect": "D",
    "radius_suns": 0.01308,
    "teff_k": 17200,
    "mass_suns": 0.575,
    "partner_mass_suns": 0.2041,
    "anchor": {
      "epoch_yr": 2016.0,
      "north_arcsec": -17.548,
      "east_arcsec": 81.469
    },
    "orbit": {
      "period_yr": 230.09,
      "a_arcsec": 6.931,
      "e": 0.43,
      "i_deg": 107.53,
      "node_deg": 151.44,
      "omega_deg": 318.2,
      "periastron_yr": 1847.6,
      "plx_mas": 200.62
    },
    "source": "Mason, Hartkopf & Miles 2017 (arXiv:1707.03635): the B-C orbit Table 4 (equinox 2000), masses B 0.575 and C 0.2041 Suns (abstract, section III), parallax 200.62 mas (van Leeuwen 2007, their Table 4); 40 Eri B's Teff 17 200 K and radius 0.01308 Suns: Bond et al. 2017 (arXiv:1709.00478), section IV and Table 1; the place of B from A: Gaia DR3 (read 2026-12-11)"
  },
  {
    "id": "algol-b",
    "name": "Algol B",
    "host_hip": 14576,
    "spect": "K IV",
    "radius_suns": 3.43,
    "teff_k": 4900,
    "mass_suns": 0.77,
    "host_mass_suns": 3.39,
    "host_radius_suns": 2.87,
    "host_teff_k": 12550,
    "pair_disc": true,
    "orbit": {
      "period_yr": 0.007850316,
      "a_arcsec": 0.00215,
      "e": 0,
      "i_deg": 98.7,
      "node_deg": 43.43,
      "omega_deg": 270,
      "periastron_yr": 2002.615058,
      "plx_mas": 34.7
    },
    "source": "Baron et al. 2012, ApJ 752, 20 (arXiv:1205.0754): the A-B orbit Table 6 (P 2.867328 d, a 2.15 mas, e 0, i 98.70 deg, Omega 43.43 deg; parallax 34.7 mas); Kolbas et al. 2015, MNRAS 451, 4150 (arXiv:1506.01254), Table 5: Teff A 12 550 +/- 120 K, B 4 900 +/- 300 K, radii A 2.87, B 3.43 Suns, masses A 3.39, B 0.770 Suns; the time of primary minimum: Kreiner 2004, Acta Astron. 54, 207 (read 2026-12-11)"
  }
];
