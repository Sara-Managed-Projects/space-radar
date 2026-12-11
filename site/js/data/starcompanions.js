// GENERATED from registry/star-companions.yaml by scripts/gen_star_companions_js.py. Do not edit.
//
// `python3 scripts/gen_star_companions_js.py --check` fails CI if this file and the YAML disagree. Fetched by scene/starnames.js
// with the named stars (never at boot); scene/companions.js turns each row into a star record at its place on its orbit.

/** The companions that circle bright stars (white dwarfs, and the close pairs drawn as two discs): each one's relative orbit as its paper gives it. */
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
  },
  {
    "id": "bet-lyr-gainer",
    "name": "β Lyrae gainer",
    "host_hip": 92420,
    "spect": "B0.5 V",
    "radius_suns": 6.0,
    "teff_k": 30000,
    "mass_suns": 13.048,
    "host_mass_suns": 2.91,
    "host_radius_suns": 14.1,
    "host_teff_k": 14334,
    "pair_disc": true,
    "in_disc": true,
    "accretion_disc": {
      "outer_radius_suns": 30.0,
      "half_thickness_suns": 6.5,
      "inner_radius_suns": 8.7,
      "t_inner_k": 30345,
      "t_slope": -0.73
    },
    "orbit": {
      "period_yr": 0.035356003,
      "a_arcsec": 0.00084818,
      "e": 0,
      "i_deg": 93.66,
      "node_deg": 254.12,
      "omega_deg": 270,
      "periastron_yr": 1881.459181,
      "plx_mas": 3.12793,
      "quadratic": {
        "t0_jd": 2408247.966,
        "p0_d": 12.91378,
        "q_d": 3.87196e-06
      }
    },
    "source": "Mourard et al. 2018, A&A 618, A112 (arXiv:1807.04789): the orbit from CHARA, NPOI and VEGA interferometry (best 'nebula' model, Table 9: i 93.66 deg, Omega 254.12 deg, d 319.7 pc; a sin i 58.19 Suns, e 0, gainer radius 6.0 Suns fixed, Table 7), the disc's size (section 7: outer radius 30.0 +/- 1.0, semi-thickness 6.5 +/- 1.0 Suns); Brož et al. 2021, A&A 645, A51 (arXiv:2010.05541): the gainer's temperature 30 000 K and mass 13.048 Suns (fixed inputs), the donor's polar temperature 14 334 K and radius about 14.1 Suns (fitted), the disc's temperature law (30 345 K at 8.7 Suns, slope -0.73); the ephemeris: Harmanec & Scholz 1993, A&A 279, 131, as data/variables.json's light curve (read 2026-12-11)"
  }
];
