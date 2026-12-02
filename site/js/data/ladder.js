// GENERATED from registry/ladder.yaml by scripts/gen_ladder_js.py. Do not edit.
//
// `python3 scripts/gen_ladder_js.py --check` fails CI if this file and the YAML disagree, so an
// edit here is an edit that will be reverted. Change the YAML.

/** The breadcrumb: places in order of distance, each a world or a record the app has. */
export const LADDER_RUNGS = [
  {
    "id": "moon",
    "label": "The Moon",
    "target": {
      "world": "moon"
    },
    "distance": "384 400 km",
    "why": "The only other world people have stood on. Light takes 1.3 seconds."
  },
  {
    "id": "sun",
    "label": "The Sun",
    "target": {
      "world": "sun"
    },
    "distance": "150 million km",
    "why": "Eight light-minutes. Everything on the Earth stage is lit from here."
  },
  {
    "id": "neptune",
    "label": "Neptune",
    "target": {
      "world": "neptune"
    },
    "distance": "4.5 billion km",
    "why": "Four light-hours. The last planet, and the edge of the map's true-scale Solar System."
  },
  {
    "id": "heliosphere",
    "label": "The heliosphere",
    "target": {
      "place": "heliosphere"
    },
    "distance": "18 billion km",
    "why": "Seventeen light-hours. Where the Sun's wind meets the gas between the stars. Shape modelled."
  },
  {
    "id": "proxima",
    "label": "Proxima Centauri",
    "target": {
      "record": "hip-70890"
    },
    "layer": "stars",
    "distance": "4.2 light-years",
    "why": "The nearest star to the Sun. Voyager 1, the fastest thing we have sent out of the Solar System, would take seventy-five thousand years."
  },
  {
    "id": "pleiades",
    "label": "The Pleiades",
    "target": {
      "record": "dso-m45"
    },
    "layer": "deep-sky",
    "distance": "about 425 light-years",
    "why": "A cluster you can see with your eyes on winter evenings. Its light left around the year 1600."
  },
  {
    "id": "galactic-centre",
    "label": "Sagittarius A*",
    "target": {
      "record": "exotic-sgr-a-star"
    },
    "layer": "exotics",
    "distance": "27 000 light-years",
    "why": "The black hole our whole galaxy turns around. Its light left when people were painting caves."
  },
  {
    "id": "andromeda",
    "label": "The Andromeda Galaxy",
    "target": {
      "record": "dso-m31"
    },
    "layer": "deep-sky",
    "distance": "2.5 million light-years",
    "why": "The nearest big galaxy, and the farthest thing most people have seen with their own eyes."
  },
  {
    "id": "m87",
    "label": "M87's black hole",
    "target": {
      "record": "exotic-m87-star"
    },
    "layer": "exotics",
    "distance": "53 million light-years",
    "why": "The first black hole ever photographed. A few places on the map are farther still."
  },
  {
    "id": "cosmic-web",
    "label": "The cosmic web",
    "target": {
      "place": "cosmic-web"
    },
    "distance": "out to 12 billion light-years",
    "why": "DESI's first year of galaxies: walls and filaments round empty voids, in the 29 % of the sky it observed."
  },
  {
    "id": "edge",
    "label": "The edge of the observable universe",
    "target": {
      "place": "horizon"
    },
    "distance": "46 billion light-years",
    "why": "The farthest place whose light has had time to reach us, 13.8 billion years on its way. The microwave background left from just inside it, about 370 000 years after the Big Bang: the last rung."
  }
];

/** How much of the known sky this map draws, with sources. */
export const WE_SHOW = [
  {
    "what": "stars drawn",
    "n": 109389,
    "of": "1.8 billion in Gaia's catalogue; a few hundred billion in the Milky Way",
    "source": "HYG v4.4 with a measured distance; Gaia DR3 count; Wikipedia 'Milky Way' 100-400 billion"
  },
  {
    "what": "planets around other stars",
    "n": 6347,
    "of": "every confirmed one, as of the catalogue copy's date",
    "source": "NASA Exoplanet Archive pscomppars",
    "layer": "exoplanets"
  },
  {
    "what": "nebulae, clusters and galaxies placed",
    "n": 209,
    "of": "13 372 in OpenNGC that have no measured distance written down; the rest of the Local Group is in the next row",
    "source": "OpenNGC; Wikipedia Messier distances",
    "layer": "deep-sky"
  },
  {
    "what": "nearby galaxies drawn as points; the fainter grey-blue ones have only a range of distance, not a measured one",
    "n": 800,
    "of": "the 869 of the Updated Nearby Galaxy Catalog, all within about 36 million light-years; the Milky Way and the 68 in the row above are not drawn twice. Billions more lie farther out and are not drawn",
    "source": "Karachentsev, Makarov & Kaisina 2013, AJ 145, 101 (VizieR J/AJ/145/101)"
  },
  {
    "what": "black holes, pulsars, a magnetar and two doomed stars with a fact sheet",
    "n": 20,
    "of": "dozens known; a hand-kept list",
    "source": "registry/exotics.yaml",
    "layer": "exotics"
  }
];
