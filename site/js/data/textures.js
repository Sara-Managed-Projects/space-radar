// GENERATED from registry/textures.yaml by scripts/gen_textures_js.py. Do not edit.
//
// `python3 scripts/gen_textures_js.py --check` fails CI if this file and the YAML disagree, so an
// edit here is an edit that will be reverted. Change the YAML.

/** Every map the scene can wear, a file per device tier (scene/quality.js, scene/texturetiers.js). */
export const TEXTURES = [
  {
    "id": "earth-realistic",
    "world": "earth",
    "slot": "day",
    "when": "idle",
    "files": [
      {
        "tier": -1,
        "file": "textures/embed/earth_day.webp",
        "px": [
          1024,
          512
        ],
        "bytes": 47682,
        "format": "rgb",
        "credit": "Planet textures: Solar System Scope (solarsystemscope.com), CC BY 4.0"
      },
      {
        "tier": 0,
        "file": "textures/2k_earth_daymap.webp",
        "px": [
          2048,
          1024
        ],
        "bytes": 148312,
        "format": "rgb",
        "credit": "Planet textures: Solar System Scope (solarsystemscope.com), CC BY 4.0"
      },
      {
        "tier": 1,
        "file": "textures/4k/earth_day_{mm}.webp",
        "px": [
          4096,
          2048
        ],
        "bytes": [
          587366,
          589298,
          584612,
          575956,
          573982,
          585684,
          577510,
          571606,
          586856,
          580030,
          585554,
          587964
        ],
        "format": "rgb",
        "monthly": true,
        "credit": "Earth by day (4k): Blue Marble Next Generation, NASA Earth Observatory"
      }
    ]
  },
  {
    "id": "earth-night",
    "world": "earth",
    "slot": "night",
    "when": "idle",
    "files": [
      {
        "tier": -1,
        "file": "textures/embed/earth_night.webp",
        "px": [
          1024,
          512
        ],
        "bytes": 10994,
        "format": "rgb",
        "credit": "Planet textures: Solar System Scope (solarsystemscope.com), CC BY 4.0"
      },
      {
        "tier": 0,
        "file": "textures/2k_earth_nightmap.webp",
        "px": [
          2048,
          1024
        ],
        "bytes": 84590,
        "format": "rgb",
        "credit": "Planet textures: Solar System Scope (solarsystemscope.com), CC BY 4.0"
      },
      {
        "tier": 1,
        "file": "textures/4k/earth_night.webp",
        "px": [
          4096,
          2048
        ],
        "bytes": 232346,
        "format": "mono",
        "credit": "Earth at night (4k): Black Marble 2016, NASA Earth Observatory"
      }
    ]
  },
  {
    "id": "earth-water",
    "world": "earth",
    "slot": "water",
    "when": "idle",
    "files": [
      {
        "tier": 1,
        "file": "textures/4k/earth_water.webp",
        "px": [
          4096,
          2048
        ],
        "bytes": 253660,
        "format": "mono",
        "credit": "Earth water mask (4k): Solar System Scope (solarsystemscope.com), CC BY 4.0"
      }
    ]
  },
  {
    "id": "earth-relief",
    "world": "earth",
    "slot": "relief",
    "when": "idle",
    "files": [
      {
        "tier": 1,
        "file": "textures/1k_earth_relief.webp",
        "px": [
          1024,
          512
        ],
        "bytes": 95330,
        "format": "mono",
        "credit": "Earth relief: NOAA National Centers for Environmental Information, ETOPO 2022 Global Relief Model (doi:10.25921/fd45-gt74), CC0"
      },
      {
        "tier": 2,
        "file": "textures/2k_earth_relief.webp",
        "px": [
          2048,
          1024
        ],
        "bytes": 316318,
        "format": "mono",
        "credit": "Earth relief: NOAA National Centers for Environmental Information, ETOPO 2022 Global Relief Model (doi:10.25921/fd45-gt74), CC0"
      }
    ]
  },
  {
    "id": "earth-clouds",
    "world": "earth",
    "slot": "clouds",
    "when": "boot",
    "files": [
      {
        "tier": 0,
        "file": "textures/2k_earth_clouds.webp",
        "px": [
          2048,
          1024
        ],
        "bytes": 282674,
        "format": "mono",
        "credit": "Planet textures: Solar System Scope (solarsystemscope.com), CC BY 4.0"
      }
    ]
  },
  {
    "id": "starfield",
    "world": "sky",
    "slot": "map",
    "when": "idle",
    "files": [
      {
        "tier": 0,
        "file": "textures/2k_stars_milky_way.webp",
        "px": [
          2048,
          1024
        ],
        "bytes": 20810,
        "format": "rgb",
        "credit": "Milky Way: NASA/Goddard Space Flight Center Scientific Visualization Studio, Gaia DR2: ESA/Gaia/DPAC"
      },
      {
        "tier": 1,
        "file": "textures/4k/milky_way.webp",
        "px": [
          4096,
          2048
        ],
        "bytes": 111648,
        "format": "rgb",
        "credit": "Milky Way (4k): NASA/Goddard Space Flight Center Scientific Visualization Studio, Gaia DR2: ESA/Gaia/DPAC"
      }
    ]
  },
  {
    "id": "moon",
    "world": "moon",
    "slot": "map",
    "when": "near",
    "files": [
      {
        "tier": -1,
        "file": "textures/embed/moon.webp",
        "px": [
          1024,
          512
        ],
        "bytes": 80854,
        "format": "rgb",
        "credit": "Planet textures: Solar System Scope (solarsystemscope.com), CC BY 4.0"
      },
      {
        "tier": 0,
        "file": "textures/2k_moon.webp",
        "px": [
          2048,
          1024
        ],
        "bytes": 640218,
        "format": "rgb",
        "credit": "Planet textures: Solar System Scope (solarsystemscope.com), CC BY 4.0"
      },
      {
        "tier": 1,
        "file": "textures/4k/moon.webp",
        "px": [
          4096,
          2048
        ],
        "bytes": 1744972,
        "format": "rgb",
        "credit": "Planet textures: Solar System Scope (solarsystemscope.com), CC BY 4.0"
      }
    ]
  },
  {
    "id": "mercury",
    "world": "mercury",
    "slot": "map",
    "when": "near",
    "files": [
      {
        "tier": 0,
        "file": "textures/2k_mercury_messenger.webp",
        "px": [
          2048,
          1024
        ],
        "bytes": 560552,
        "format": "rgb",
        "credit": "Mercury map: USGS Astrogeology Science Center and NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington (MESSENGER MDIS), public domain"
      },
      {
        "tier": 1,
        "file": "textures/4k/mercury.webp",
        "px": [
          4096,
          2048
        ],
        "bytes": 1277368,
        "format": "rgb",
        "credit": "Mercury map: USGS Astrogeology Science Center and NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington (MESSENGER MDIS), public domain"
      }
    ]
  },
  {
    "id": "mercury-relief",
    "world": "mercury",
    "slot": "relief",
    "when": "asked",
    "files": [
      {
        "tier": 0,
        "file": "textures/2k_mercury_relief.webp",
        "px": [
          2048,
          1024
        ],
        "bytes": 250278,
        "format": "mono",
        "credit": "Mercury relief: USGS Astrogeology Science Center, MESSENGER global digital elevation model (Becker et al. 2016; NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington), public domain, local relief only"
      }
    ]
  },
  {
    "id": "mars",
    "world": "mars",
    "slot": "map",
    "when": "near",
    "files": [
      {
        "tier": 0,
        "file": "textures/2k_mars.webp",
        "px": [
          2048,
          1024
        ],
        "bytes": 487924,
        "format": "rgb",
        "credit": "Planet textures: Solar System Scope (solarsystemscope.com), CC BY 4.0"
      },
      {
        "tier": 1,
        "file": "textures/4k/mars.webp",
        "px": [
          4096,
          2048
        ],
        "bytes": 817910,
        "format": "rgb",
        "credit": "Planet textures: Solar System Scope (solarsystemscope.com), CC BY 4.0"
      }
    ]
  },
  {
    "id": "mars-relief",
    "world": "mars",
    "slot": "relief",
    "when": "asked",
    "files": [
      {
        "tier": 0,
        "file": "textures/2k_mars_relief.webp",
        "px": [
          1536,
          768
        ],
        "bytes": 76364,
        "format": "mono",
        "credit": "Mars relief and heights: Mars Orbiter Laser Altimeter gridded topography (MGS MOLA MEGDR, 16 pixels per degree; D.E. Smith et al., NASA Goddard Space Flight Center), NASA Planetary Data System Geosciences Node, public domain, resampled"
      }
    ]
  },
  {
    "id": "mars-height",
    "world": "mars",
    "slot": "relief",
    "when": "asked",
    "files": [
      {
        "tier": 0,
        "file": "textures/1k_mars_height.webp",
        "px": [
          1024,
          512
        ],
        "bytes": 58264,
        "format": "mono",
        "credit": "Mars relief and heights: Mars Orbiter Laser Altimeter gridded topography (MGS MOLA MEGDR, 16 pixels per degree; D.E. Smith et al., NASA Goddard Space Flight Center), NASA Planetary Data System Geosciences Node, public domain, resampled"
      }
    ]
  },
  {
    "id": "jupiter",
    "world": "jupiter",
    "slot": "map",
    "when": "near",
    "files": [
      {
        "tier": 0,
        "file": "textures/2k_jupiter.webp",
        "px": [
          2048,
          1024
        ],
        "bytes": 234614,
        "format": "rgb",
        "credit": "Planet textures: Solar System Scope (solarsystemscope.com), CC BY 4.0"
      },
      {
        "tier": 1,
        "file": "textures/4k/jupiter.webp",
        "px": [
          4096,
          2048
        ],
        "bytes": 351130,
        "format": "rgb",
        "credit": "Planet textures: Solar System Scope (solarsystemscope.com), CC BY 4.0"
      }
    ]
  },
  {
    "id": "jupiter-hubble",
    "world": "jupiter",
    "slot": "surface",
    "when": "asked",
    "files": [
      {
        "tier": 0,
        "file": "textures/2k_jupiter_opal_2025.webp",
        "px": [
          2048,
          1024
        ],
        "bytes": 63500,
        "format": "rgb",
        "credit": "Giant planet maps: NASA, ESA, A.A. Simon, M.H. Wong (Hubble OPAL programme, doi:10.17909/T9G593), CC BY 4.0, adapted"
      }
    ]
  },
  {
    "id": "sun",
    "world": "sun",
    "slot": "map",
    "when": "boot",
    "files": [
      {
        "tier": 0,
        "file": "textures/2k_sun.webp",
        "px": [
          2048,
          1024
        ],
        "bytes": 21802,
        "format": "rgb",
        "credit": "Planet textures: Solar System Scope (solarsystemscope.com), CC BY 4.0"
      }
    ]
  },
  {
    "id": "venus",
    "world": "venus",
    "slot": "map",
    "when": "boot",
    "files": [
      {
        "tier": 0,
        "file": "textures/2k_venus_atmosphere.webp",
        "px": [
          2048,
          1024
        ],
        "bytes": 37444,
        "format": "rgb",
        "credit": "Planet textures: Solar System Scope (solarsystemscope.com), CC BY 4.0"
      }
    ]
  },
  {
    "id": "venus-surface",
    "world": "venus",
    "slot": "surface",
    "when": "asked",
    "files": [
      {
        "tier": 0,
        "file": "textures/2k_venus_radar.webp",
        "px": [
          2048,
          1024
        ],
        "bytes": 192918,
        "format": "mono",
        "credit": "Venus surface map: USGS Astrogeology Science Center and NASA/JPL-Caltech (Magellan radar, C3-MIDR mosaic), public domain"
      }
    ]
  },
  {
    "id": "venus-relief",
    "world": "venus",
    "slot": "relief",
    "when": "asked",
    "files": [
      {
        "tier": 0,
        "file": "textures/2k_venus_relief.webp",
        "px": [
          2048,
          1024
        ],
        "bytes": 129422,
        "format": "mono",
        "credit": "Venus relief: USGS Astrogeology Science Center and NASA/JPL-Caltech (Magellan radar altimeter, global topography 4641 m), public domain, local relief only"
      }
    ]
  },
  {
    "id": "saturn",
    "world": "saturn",
    "slot": "map",
    "when": "boot",
    "files": [
      {
        "tier": 0,
        "file": "textures/2k_saturn.webp",
        "px": [
          2048,
          1024
        ],
        "bytes": 18270,
        "format": "rgb",
        "credit": "Planet textures: Solar System Scope (solarsystemscope.com), CC BY 4.0"
      }
    ]
  },
  {
    "id": "saturn-hubble",
    "world": "saturn",
    "slot": "surface",
    "when": "asked",
    "files": [
      {
        "tier": 0,
        "file": "textures/2k_saturn_opal_2025.webp",
        "px": [
          2048,
          1024
        ],
        "bytes": 21186,
        "format": "rgb",
        "credit": "Giant planet maps: NASA, ESA, A.A. Simon, M.H. Wong (Hubble OPAL programme, doi:10.17909/T9G593), CC BY 4.0, adapted"
      }
    ]
  },
  {
    "id": "saturn-ring",
    "world": "saturn",
    "slot": "ring",
    "when": "asked",
    "files": [
      {
        "tier": 0,
        "file": "textures/2k_saturn_ring_alpha.png",
        "px": [
          2048,
          125
        ],
        "bytes": 12119,
        "format": "rgba",
        "credit": "Planet textures: Solar System Scope (solarsystemscope.com), CC BY 4.0"
      }
    ]
  },
  {
    "id": "saturn-ring-fine",
    "world": "saturn",
    "slot": "ring",
    "when": "asked",
    "files": [
      {
        "tier": 0,
        "file": "textures/8k_saturn_ring_fine.png",
        "px": [
          8192,
          1
        ],
        "bytes": 5061,
        "format": "mono",
        "credit": "Saturn's fine ring structure: Cassini UVIS stellar occultation of Beta Centauri, orbit 77, 2008 (Colwell et al. 2010; NASA Planetary Data System, Ring-Moon Systems Node, data set CO-SR-UVIS-HSP-2/4-OCC-V3.0), public domain, as the measured optical depth over its own neighbourhood's"
      }
    ]
  },
  {
    "id": "uranus",
    "world": "uranus",
    "slot": "map",
    "when": "boot",
    "files": [
      {
        "tier": 0,
        "file": "textures/2k_uranus.webp",
        "px": [
          2048,
          1024
        ],
        "bytes": 5548,
        "format": "rgb",
        "credit": "Planet textures: Solar System Scope (solarsystemscope.com), CC BY 4.0"
      }
    ]
  },
  {
    "id": "uranus-hubble",
    "world": "uranus",
    "slot": "surface",
    "when": "asked",
    "files": [
      {
        "tier": 0,
        "file": "textures/1k_uranus_opal_2025.webp",
        "px": [
          1024,
          512
        ],
        "bytes": 3552,
        "format": "rgb",
        "credit": "Giant planet maps: NASA, ESA, A.A. Simon, M.H. Wong (Hubble OPAL programme, doi:10.17909/T9G593), CC BY 4.0, adapted"
      }
    ]
  },
  {
    "id": "neptune",
    "world": "neptune",
    "slot": "map",
    "when": "boot",
    "files": [
      {
        "tier": 0,
        "file": "textures/2k_neptune.webp",
        "px": [
          2048,
          1024
        ],
        "bytes": 8728,
        "format": "rgb",
        "credit": "Planet textures: Solar System Scope (solarsystemscope.com), CC BY 4.0"
      }
    ]
  },
  {
    "id": "neptune-hubble",
    "world": "neptune",
    "slot": "surface",
    "when": "asked",
    "files": [
      {
        "tier": 0,
        "file": "textures/1k_neptune_opal_2025.webp",
        "px": [
          1024,
          512
        ],
        "bytes": 4766,
        "format": "rgb",
        "credit": "Giant planet maps: NASA, ESA, A.A. Simon, M.H. Wong (Hubble OPAL programme, doi:10.17909/T9G593), CC BY 4.0, adapted"
      }
    ]
  },
  {
    "id": "io",
    "world": "io",
    "slot": "map",
    "when": "boot",
    "coverage": 1.0,
    "files": [
      {
        "tier": 0,
        "file": "textures/2k_io_usgs.webp",
        "px": [
          2048,
          1024
        ],
        "bytes": 178088,
        "format": "rgb",
        "credit": "Io map: USGS Astrogeology Science Center (Galileo SSI and Voyager), public domain"
      }
    ]
  },
  {
    "id": "europa",
    "world": "europa",
    "slot": "map",
    "when": "boot",
    "coverage": 0.995,
    "files": [
      {
        "tier": 0,
        "file": "textures/2k_europa_usgs.webp",
        "px": [
          2048,
          1024
        ],
        "bytes": 210708,
        "format": "rgb",
        "credit": "Europa map: USGS Astrogeology Science Center (Voyager and Galileo SSI), public domain"
      }
    ]
  },
  {
    "id": "ganymede",
    "world": "ganymede",
    "slot": "map",
    "when": "boot",
    "coverage": 0.996,
    "files": [
      {
        "tier": 0,
        "file": "textures/2k_ganymede_usgs.webp",
        "px": [
          2048,
          1024
        ],
        "bytes": 220436,
        "format": "rgb",
        "credit": "Ganymede map: USGS Astrogeology Science Center (Voyager and Galileo SSI), public domain"
      }
    ]
  },
  {
    "id": "callisto",
    "world": "callisto",
    "slot": "map",
    "when": "boot",
    "coverage": 0.991,
    "files": [
      {
        "tier": 0,
        "file": "textures/2k_callisto_usgs.webp",
        "px": [
          2048,
          1024
        ],
        "bytes": 212040,
        "format": "rgb",
        "credit": "Callisto map: USGS Astrogeology Science Center (Voyager and Galileo SSI), public domain"
      }
    ]
  },
  {
    "id": "enceladus",
    "world": "enceladus",
    "slot": "map",
    "when": "boot",
    "coverage": 1.0,
    "files": [
      {
        "tier": 0,
        "file": "textures/2k_enceladus_cassini.webp",
        "px": [
          1536,
          768
        ],
        "bytes": 227872,
        "format": "rgb",
        "credit": "Enceladus map: NASA/JPL-Caltech/Space Science Institute/Lunar and Planetary Institute, public domain"
      }
    ]
  },
  {
    "id": "mimas",
    "world": "mimas",
    "slot": "map",
    "when": "boot",
    "coverage": 1.0,
    "files": [
      {
        "tier": 0,
        "file": "textures/2k_mimas_cassini.webp",
        "px": [
          1792,
          896
        ],
        "bytes": 231248,
        "format": "rgb",
        "credit": "Mimas map: NASA/JPL-Caltech/Space Science Institute/Lunar and Planetary Institute (Cassini, PIA18437), public domain"
      }
    ]
  },
  {
    "id": "tethys",
    "world": "tethys",
    "slot": "map",
    "when": "boot",
    "coverage": 1.0,
    "files": [
      {
        "tier": 0,
        "file": "textures/2k_tethys_cassini.webp",
        "px": [
          1536,
          768
        ],
        "bytes": 221400,
        "format": "rgb",
        "credit": "Tethys map: NASA/JPL-Caltech/Space Science Institute/Lunar and Planetary Institute (Cassini, PIA18439), public domain"
      }
    ]
  },
  {
    "id": "dione",
    "world": "dione",
    "slot": "map",
    "when": "boot",
    "coverage": 1.0,
    "files": [
      {
        "tier": 0,
        "file": "textures/2k_dione_cassini.webp",
        "px": [
          1792,
          896
        ],
        "bytes": 232500,
        "format": "rgb",
        "credit": "Dione map: NASA/JPL-Caltech/Space Science Institute/Lunar and Planetary Institute (Cassini, PIA18434), public domain"
      }
    ]
  },
  {
    "id": "rhea",
    "world": "rhea",
    "slot": "map",
    "when": "boot",
    "coverage": 1.0,
    "files": [
      {
        "tier": 0,
        "file": "textures/2k_rhea_cassini.webp",
        "px": [
          1536,
          768
        ],
        "bytes": 230008,
        "format": "rgb",
        "credit": "Rhea map: NASA/JPL-Caltech/Space Science Institute/Lunar and Planetary Institute (Cassini, PIA18438), public domain"
      }
    ]
  },
  {
    "id": "iapetus",
    "world": "iapetus",
    "slot": "map",
    "when": "boot",
    "coverage": 1.0,
    "files": [
      {
        "tier": 0,
        "file": "textures/2k_iapetus_cassini.webp",
        "px": [
          2048,
          1024
        ],
        "bytes": 226040,
        "format": "rgb",
        "credit": "Iapetus map: NASA/JPL-Caltech/Space Science Institute/Lunar and Planetary Institute (Cassini, PIA18436), public domain"
      }
    ]
  },
  {
    "id": "titan",
    "world": "titan",
    "slot": "map",
    "when": "boot",
    "coverage": 1.0,
    "files": [
      {
        "tier": 0,
        "file": "textures/2k_titan_cassini_2018.webp",
        "px": [
          2048,
          1024
        ],
        "bytes": 43396,
        "format": "rgb",
        "credit": "Titan map: NASA/JPL-Caltech/Univ. Arizona (Cassini ISS, 938 nm, PIA22770), public domain"
      }
    ]
  },
  {
    "id": "titan-radar",
    "world": "titan",
    "slot": "surface",
    "when": "asked",
    "files": [
      {
        "tier": 0,
        "file": "textures/2k_titan_radar.webp",
        "px": [
          2048,
          1024
        ],
        "bytes": 445294,
        "format": "rgba",
        "credit": "Titan radar map: USGS Astrogeology Science Center and NASA/JPL-Caltech (Cassini RADAR, SAR and HiSAR mosaic through flyby T104), public domain"
      }
    ]
  },
  {
    "id": "titan-lakes",
    "world": "titan",
    "slot": "water",
    "when": "asked",
    "files": [
      {
        "tier": 1,
        "file": "textures/titan_lakes.webp",
        "px": [
          2048,
          1024
        ],
        "bytes": 16626,
        "format": "mono",
        "credit": "Titan seas: outlined from the same Cassini RADAR mosaic (USGS Astrogeology Science Center and NASA/JPL-Caltech), public domain"
      }
    ]
  },
  {
    "id": "ceres",
    "world": "ceres",
    "slot": "map",
    "when": "boot",
    "coverage": 0.996,
    "files": [
      {
        "tier": 0,
        "file": "textures/2k_ceres_dawn.webp",
        "px": [
          1536,
          768
        ],
        "bytes": 227830,
        "format": "rgb",
        "credit": "Ceres map: NASA/JPL-Caltech/UCLA/MPS/DLR/IDA (Dawn Framing Camera, global mosaic by DLR), hosted by USGS Astrogeology Science Center"
      }
    ]
  },
  {
    "id": "vesta",
    "world": "vesta",
    "slot": "map",
    "when": "boot",
    "coverage": 1.0,
    "files": [
      {
        "tier": 0,
        "file": "textures/2k_vesta_dawn.webp",
        "px": [
          2048,
          1024
        ],
        "bytes": 230890,
        "format": "rgb",
        "credit": "Vesta map and shape: NASA/JPL-Caltech/UCLA/MPS/DLR/IDA (Dawn Framing Camera, HAMO mosaic and stereo height model by DLR), hosted by USGS Astrogeology Science Center"
      }
    ]
  },
  {
    "id": "triton",
    "world": "triton",
    "slot": "map",
    "when": "boot",
    "coverage": 0.669,
    "files": [
      {
        "tier": 0,
        "file": "textures/2k_triton_voyager.webp",
        "px": [
          2048,
          1024
        ],
        "bytes": 80414,
        "format": "rgb",
        "credit": "Triton map: USGS Astrogeology Science Center and NASA/JPL-Caltech/Lunar and Planetary Institute (Voyager 2, P. Schenk, PIA18668), public domain"
      }
    ]
  },
  {
    "id": "miranda",
    "world": "miranda",
    "slot": "map",
    "when": "boot",
    "coverage": 0.394,
    "files": [
      {
        "tier": 0,
        "file": "textures/1k_miranda_voyager.webp",
        "px": [
          1440,
          720
        ],
        "bytes": 49792,
        "format": "rgb",
        "credit": "Miranda map: NASA/JPL-Caltech/USGS (Voyager 2), public domain"
      }
    ]
  },
  {
    "id": "ariel",
    "world": "ariel",
    "slot": "map",
    "when": "boot",
    "coverage": 0.337,
    "files": [
      {
        "tier": 0,
        "file": "textures/1k_ariel_voyager.webp",
        "px": [
          1440,
          720
        ],
        "bytes": 28216,
        "format": "rgb",
        "credit": "Ariel map: NASA/JPL-Caltech/USGS (Voyager 2), public domain"
      }
    ]
  },
  {
    "id": "umbriel",
    "world": "umbriel",
    "slot": "map",
    "when": "boot",
    "coverage": 0.369,
    "files": [
      {
        "tier": 0,
        "file": "textures/1k_umbriel_voyager.webp",
        "px": [
          1440,
          720
        ],
        "bytes": 12276,
        "format": "rgb",
        "credit": "Umbriel map: NASA/JPL-Caltech/USGS (Voyager 2), public domain"
      }
    ]
  },
  {
    "id": "titania",
    "world": "titania",
    "slot": "map",
    "when": "boot",
    "coverage": 0.318,
    "files": [
      {
        "tier": 0,
        "file": "textures/1k_titania_voyager.webp",
        "px": [
          1440,
          720
        ],
        "bytes": 27046,
        "format": "rgb",
        "credit": "Titania map: NASA/JPL-Caltech/USGS (Voyager 2), public domain"
      }
    ]
  },
  {
    "id": "oberon",
    "world": "oberon",
    "slot": "map",
    "when": "boot",
    "coverage": 0.34,
    "files": [
      {
        "tier": 0,
        "file": "textures/1k_oberon_voyager.webp",
        "px": [
          1440,
          720
        ],
        "bytes": 28288,
        "format": "rgb",
        "credit": "Oberon map: NASA/JPL-Caltech/USGS (Voyager 2), public domain"
      }
    ]
  },
  {
    "id": "pluto",
    "world": "pluto",
    "slot": "map",
    "when": "boot",
    "coverage": 0.778,
    "files": [
      {
        "tier": 0,
        "file": "textures/2k_pluto_nh_colour.webp",
        "px": [
          2048,
          1024
        ],
        "bytes": 92826,
        "format": "rgb",
        "credit": "Pluto map: NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute (New Horizons global colour map, Photojournal PIA11707, in natural colour from the New Horizons MVIC colour mosaic, NASA Planetary Data System), public domain"
      }
    ]
  },
  {
    "id": "pluto-relief",
    "world": "pluto",
    "slot": "relief",
    "when": "asked",
    "files": [
      {
        "tier": 0,
        "file": "textures/2k_pluto_relief.webp",
        "px": [
          1536,
          768
        ],
        "bytes": 65906,
        "format": "mono",
        "credit": "Pluto relief: USGS Astrogeology Science Center, New Horizons global digital elevation model (P. Schenk et al.; NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute), public domain, local relief only"
      }
    ]
  },
  {
    "id": "charon",
    "world": "charon",
    "slot": "map",
    "when": "boot",
    "coverage": 0.734,
    "files": [
      {
        "tier": 0,
        "file": "textures/2k_charon_nh_colour.webp",
        "px": [
          2048,
          1024
        ],
        "bytes": 90834,
        "format": "rgb",
        "credit": "Charon map: NASA/JHUAPL/SwRI (New Horizons MVIC colour mosaic, NASA Planetary Data System) and USGS Astrogeology Science Center (LORRI mosaic), public domain"
      }
    ]
  },
  {
    "id": "phobos",
    "world": "phobos",
    "slot": "map",
    "when": "boot",
    "coverage": 1.0,
    "files": [
      {
        "tier": 0,
        "file": "textures/2k_phobos_viking.webp",
        "px": [
          2048,
          1024
        ],
        "bytes": 189854,
        "format": "rgb",
        "credit": "Phobos map: USGS Astrogeology Science Center (Viking Orbiter mosaic, control by P. Stooke), public domain"
      }
    ]
  }
];
