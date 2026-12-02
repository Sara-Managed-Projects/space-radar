// data/wikititles.js -- the English Wikipedia article for the things people share most.
//
// Read by ui/sharesheet.js on the first Share and by ui/wikicard.js when a card's About it opens: never at boot.
//
// Contract: WIKI_TITLES {record id: title}; wikiTitleOf(record) -> the English article's title, or null.
//
// WHY A TABLE. The share sheet quotes a short "About it" from the record's Wikipedia summary
// (spec 0061 task 8), and only a record that names its article can have one. The stars, the
// exotics and the hand-kept deep-sky rows carry the article in their own source lines
// (ui/sharesheet.js wikiTitleOf reads them first); the worlds, the craft and the satellites cite
// JPL, NASA and CelesTrak instead, and they are what people share. A name is not a title: "Juno"
// is a goddess, "Swift" a bird and "Mercury" an element, so the titles are written down here,
// each checked by hand against the REST summary on 2026-10-01 (type "standard", the right thing).
// A record that is neither here nor in its own source lines gets no excerpt, which is honest.
//
// Keys are record ids (data/layers.js, scene/worlds.js, data/parsers.js `sat-<norad>`).

export const WIKI_TITLES = {
  // the worlds
  sun: 'Sun',
  mercury: 'Mercury_(planet)',
  venus: 'Venus',
  earth: 'Earth',
  moon: 'Moon',
  mars: 'Mars',
  jupiter: 'Jupiter',
  saturn: 'Saturn',
  uranus: 'Uranus',
  neptune: 'Neptune',
  pluto: 'Pluto',
  io: 'Io_(moon)',
  europa: 'Europa_(moon)',
  ganymede: 'Ganymede_(moon)',
  callisto: 'Callisto_(moon)',
  enceladus: 'Enceladus',
  titan: 'Titan_(moon)',
  triton: 'Triton_(moon)',
  charon: 'Charon_(moon)',
  phobos: 'Phobos_(moon)',
  deimos: 'Deimos_(moon)',
  tethys: 'Tethys_(moon)',
  dione: 'Dione_(moon)',
  rhea: 'Rhea_(moon)',
  mimas: 'Mimas_(moon)',
  iapetus: 'Iapetus_(moon)',
  ariel: 'Ariel_(moon)',
  miranda: 'Miranda_(moon)',
  titania: 'Titania_(moon)',
  oberon: 'Oberon_(moon)',
  umbriel: 'Umbriel_(moon)',
  // the craft beyond Earth
  'deep-jwst': 'James_Webb_Space_Telescope',
  'deep-euclid': 'Euclid_(spacecraft)',
  'deep-soho': 'Solar_and_Heliospheric_Observatory',
  'deep-mro': 'Mars_Reconnaissance_Orbiter',
  'deep-mars-express': 'Mars_Express',
  'deep-hope': 'Emirates_Mars_Mission',
  'deep-juno': 'Juno_(spacecraft)',
  'deep-lro': 'Lunar_Reconnaissance_Orbiter',
  // 2026-12-02 (internal #112): each checked against the REST summary that day (type "standard", the craft).
  'deep-tgo': 'Trace_Gas_Orbiter',
  'deep-chandrayaan-2': 'Chandrayaan-2',
  'deep-danuri': 'Danuri',
  'deep-mmx': 'Martian_Moons_eXploration',
  'deep-voyager-1': 'Voyager_1',
  'deep-voyager-2': 'Voyager_2',
  'deep-new-horizons': 'New_Horizons',
  'deep-parker': 'Parker_Solar_Probe',
  'deep-solar-orbiter': 'Solar_Orbiter',
  'deep-psyche': 'Psyche_(spacecraft)',
  'deep-lucy': 'Lucy_(spacecraft)',
  'deep-europa-clipper': 'Europa_Clipper',
  'deep-juice': 'Jupiter_Icy_Moons_Explorer',
  'deep-bepicolombo': 'BepiColombo',
  'deep-hera': 'Hera_(space_mission)',
  'deep-osiris-apex': 'OSIRIS-REx',
  'deep-hayabusa2': 'Hayabusa2',
  'deep-stereo-a': 'STEREO',
  'deep-gaia': 'Gaia_(spacecraft)',
  // the stations and the satellites worth knowing (data/layers.js NOTABLE)
  'sat-25544': 'International_Space_Station',
  'sat-48274': 'Tiangong_space_station',
  'sat-20580': 'Hubble_Space_Telescope',
  'sat-25867': 'Chandra_X-ray_Observatory',
  'sat-25989': 'XMM-Newton',
  'sat-43435': 'Transiting_Exoplanet_Survey_Satellite',
  'sat-28485': 'Neil_Gehrels_Swift_Observatory',
  'sat-38358': 'NuSTAR',
  'sat-25994': 'Terra_(satellite)',
  'sat-27424': 'Aqua_(satellite)',
  'sat-28376': 'Aura_(satellite)',
  'sat-37849': 'Suomi_NPP',
  'sat-43013': 'NOAA-20',
  'sat-54234': 'NOAA-21',
  'sat-39084': 'Landsat_8',
  'sat-49260': 'Landsat_9',
  'sat-39634': 'Sentinel-1A',
  'sat-46984': 'Sentinel-6_Michael_Freilich',
  'sat-41240': 'Jason-3',
  'sat-43613': 'ICESat-2',
  'sat-40376': 'Soil_Moisture_Active_Passive',
  'sat-41866': 'GOES-16',
  'sat-43226': 'GOES-17',
  'sat-51850': 'GOES-18',
  'sat-60133': 'GOES-19',
  'sat-32060': 'WorldView-1',
  'sat-35946': 'WorldView-2',
  // dwarf planets, visitors and named asteroids
  'dwarf-ceres': 'Ceres_(dwarf_planet)',
  'dwarf-eris': 'Eris_(dwarf_planet)',
  'dwarf-haumea': 'Haumea',
  'dwarf-makemake': 'Makemake',
  'dwarf-sedna': 'Sedna_(dwarf_planet)',
  'dwarf-gonggong': 'Gonggong_(dwarf_planet)',
  'dwarf-quaoar': 'Quaoar',
  'dwarf-orcus': 'Orcus_(dwarf_planet)',
  'interstellar-1i': '1I/ʻOumuamua',
  'interstellar-2i': '2I/Borisov',
  'interstellar-3i': '3I/ATLAS', // 0079 a6
  'asteroid-99942': '99942_Apophis',
  'asteroid-101955': '101955_Bennu',
  'asteroid-433': '433_Eros',
  'asteroid-162173': '162173_Ryugu',
  'asteroid-4': '4_Vesta',
  'asteroid-65803': '65803_Didymos',
  'asteroid-25143': '25143_Itokawa',
  'asteroid-2': '2_Pallas',
  'asteroid-3200': '3200_Phaethon',
  // 0079 B1: begin -- the small bodies drawn in their measured shapes, each title resolved to a standard article on 2026-10-29
  'asteroid-21': '21_Lutetia',
  'asteroid-2867': '2867_Šteins',
  'asteroid-52246': '52246_Donaldjohanson',
  'asteroid-4179': '4179_Toutatis',
  'asteroid-1620': '1620_Geographos',
  'asteroid-216': '216_Kleopatra',
  'asteroid-4486': '4486_Mithra',
  'asteroid-6489': '6489_Golevka',
  'asteroid-8567': '(8567)_1996_HW1',
  'asteroid-486958': '486958_Arrokoth',
  'comet-67P': '67P/Churyumov–Gerasimenko',
  // 0079 B1: end
  'tesla-roadster': "Elon_Musk's_Tesla_Roadster",
  // the Messier objects whose own source line is the list their distance was read from (internal
  // #202): each title is what en.wikipedia.org's API resolves 'Messier N' to, read 2026-10-08 (41
  // titles, none a disambiguation page)
  'dso-milky-way': 'Milky_Way',
  'dso-m4': 'Messier_4',
  'dso-m5': 'Messier_5',
  'dso-m6': 'Butterfly_Cluster',
  'dso-m7': 'Messier_7',
  'dso-m8': 'Lagoon_Nebula',
  'dso-m11': 'Wild_Duck_Cluster',
  'dso-m13': 'Messier_13',
  'dso-m15': 'Messier_15',
  'dso-m16': 'Eagle_Nebula',
  'dso-m17': 'Omega_Nebula',
  'dso-m18': 'Messier_18',
  'dso-m21': 'Messier_21',
  'dso-m22': 'Messier_22',
  'dso-m24': 'Small_Sagittarius_Star_Cloud',
  'dso-m27': 'Dumbbell_Nebula',
  'dso-m29': 'Messier_29',
  'dso-m30': 'Messier_30',
  'dso-m31': 'Andromeda_Galaxy',
  'dso-m33': 'Triangulum_Galaxy',
  'dso-m34': 'Messier_34',
  'dso-m35': 'Messier_35',
  'dso-m36': 'Messier_36',
  'dso-m37': 'Messier_37',
  'dso-m38': 'Messier_38',
  'dso-m39': 'Messier_39',
  'dso-m40': 'Winnecke_4',
  'dso-m41': 'Messier_41',
  'dso-m42': 'Orion_Nebula',
  'dso-m44': 'Beehive_Cluster',
  'dso-m45': 'Pleiades',
  'dso-m50': 'Messier_50',
  'dso-m52': 'Messier_52',
  'dso-m55': 'Messier_55',
  'dso-m62': 'Messier_62',
  'dso-m67': 'Messier_67',
  'dso-m71': 'Messier_71',
  'dso-m81': 'Messier_81',
  'dso-m83': 'Messier_83',
  'dso-m93': 'Messier_93',
  'dso-m101': 'Pinwheel_Galaxy',
};

/** The article named in a source line, `https://en.wikipedia.org/wiki/<title>`, or null. */
function titleFromUrl(text) {
  const m = /https?:\/\/en\.wikipedia\.org\/wiki\/([^\s,;]+)/.exec(String(text || ''));
  if (!m) return null;
  let title = m[1];
  // "(read 2026-09-22)" follows the URL; a title's own brackets are balanced, a trailing one is not.
  while (title.endsWith(')') && (title.match(/\(/g) || []).length < (title.match(/\)/g) || []).length) title = title.slice(0, -1);
  try { title = decodeURIComponent(title); } catch { /* already plain */ }
  title = title.replace(/ /g, '_').replace(/#.*$/, '');
  // A list is a source for a number, not an article about the thing ("List_of_Messier_objects").
  return title && !/^List_of_/i.test(title) ? title : null;
}

/**
 * The record's English Wikipedia article: the hand table above first, then the
 * record's own source lines, the ones scripts/object_pages.mjs reads for its sameAs. Null when it
 * names none: the sheet then has no excerpt and the card no block, rather than a guess from the name.
 */
export function wikiTitleOf(record) {
  if (!record) return null;
  const id = String(record.id || '');
  if (Object.prototype.hasOwnProperty.call(WIKI_TITLES, id)) return WIKI_TITLES[id];
  const md = record.meta || {};
  for (const key of ['wikipedia', 'wiki', 'whySource', 'source', 'cite']) {
    const title = titleFromUrl(md[key]);
    if (title) return title;
  }
  return null;
}
