// GENERATED from registry/visual-classes.yaml and the registries it classifies, by
// scripts/gen_visual_classes_js.py. Do not edit: change the YAML and run the script.
//
// `python3 scripts/gen_visual_classes_js.py --check` fails CI when this file and the registries disagree.
// One class a record (scripts/coverage.py refuses a record no class takes, or two take). `honesty` is
// the class's default; a record's own drawn class still wins on its card. Not loaded at boot.

/** The 38 classes of the package and the house's four, each with its members by record set. */
export const VISUAL_CLASSES = [
{
"id": "SUN",
"title": "The Sun",
"honesty": "modelled",
"album": [
"sun"
],
"members": {
"worlds": [
"sun"
]
}
},
{
"id": "ROCKY_PLANET",
"title": "Rocky planets",
"honesty": "measured",
"album": [
"earth",
"mars",
"venus"
],
"members": {
"worlds": [
"earth",
"mercury",
"venus",
"mars"
],
"weather": [
"venus-superrotation",
"mars-season",
"venus-y"
]
}
},
{
"id": "GAS_GIANT",
"title": "Gas giants",
"honesty": "measured",
"album": [
"jupiter",
"saturn"
],
"members": {
"worlds": [
"jupiter",
"saturn"
],
"weather": [
"jupiter-bands",
"jupiter-eddies",
"jupiter-ovals",
"jupiter-polar-cyclones",
"jupiter-depth",
"jupiter-detail",
"saturn-detail",
"saturn-bands",
"saturn-hexagon",
"saturn-polar-vortex",
"jupiter-lightning",
"saturn-lightning"
]
}
},
{
"id": "ICE_GIANT",
"title": "Uranus and Neptune",
"honesty": "measured",
"album": [
"uranus",
"neptune"
],
"members": {
"worlds": [
"uranus",
"neptune"
],
"weather": [
"uranus-detail",
"neptune-detail",
"neptune-cirrus",
"uranus-drift",
"neptune-drift"
]
}
},
{
"id": "RINGS",
"title": "Planetary rings",
"honesty": "modelled",
"album": [
{
"id": "saturn-ring",
"select": "saturn"
}
],
"members": {
"rings": [
"saturn-ring"
]
}
},
{
"id": "VOLCANIC_MOON",
"title": "Io",
"honesty": "measured",
"album": [
"io"
],
"members": {
"worlds": [
"io"
]
}
},
{
"id": "ICY_MOON",
"title": "Icy moons",
"honesty": "measured",
"album": [
"europa",
"enceladus"
],
"members": {
"worlds": [
"europa",
"ganymede",
"callisto",
"enceladus",
"triton",
"charon",
"mimas",
"tethys",
"dione",
"rhea",
"iapetus",
"miranda",
"ariel",
"umbriel",
"titania",
"oberon"
],
"real_models": [
"moon-pan",
"moon-daphnis",
"moon-atlas",
"moon-prometheus",
"moon-pandora",
"moon-epimetheus",
"moon-janus",
"moon-telesto",
"moon-calypso",
"moon-helene",
"moon-hyperion",
"moon-phoebe"
]
}
},
{
"id": "TITAN",
"title": "Titan",
"honesty": "measured",
"album": [
"titan"
],
"members": {
"worlds": [
"titan"
],
"weather": [
"titan-clouds"
]
}
},
{
"id": "AIRLESS_MOON",
"title": "The Moon, Phobos and Deimos",
"honesty": "measured",
"album": [
"moon",
"phobos"
],
"members": {
"worlds": [
"moon",
"phobos",
"deimos"
],
"sites": [
"octavia-e-butler-landing",
"bradbury-landing",
"vostok-1-landing",
"voskhod-2-landing",
"edwards-afb-runway-23",
"falcon-lz-1",
"copernicus",
"tycho",
"shackleton",
"moon-south-pole"
]
}
},
{
"id": "DWARF_PLANET",
"title": "Dwarf planets",
"honesty": "measured",
"album": [
"pluto",
"dwarf-ceres"
],
"members": {
"worlds": [
"pluto"
],
"small_bodies": [
"dwarf-ceres",
"dwarf-eris",
"dwarf-haumea",
"dwarf-makemake",
"dwarf-sedna",
"dwarf-gonggong",
"dwarf-quaoar",
"dwarf-orcus"
]
}
},
{
"id": "ASTEROID",
"title": "Asteroids",
"honesty": "modelled",
"album": [
"asteroid-101955"
],
"members": {
"real_models": [
"asteroid-bennu",
"asteroid-vesta",
"asteroid-eros",
"dwarf-ceres",
"asteroid-ryugu",
"asteroid-itokawa",
"asteroid-didymos",
"asteroid-lutetia",
"asteroid-steins",
"asteroid-donaldjohanson",
"asteroid-arrokoth",
"asteroid-toutatis",
"asteroid-geographos",
"asteroid-kleopatra",
"asteroid-mithra",
"asteroid-golevka",
"asteroid-1996hw1",
"asteroid-pallas",
"asteroid-phaethon",
"asteroid-apophis",
"smallbody-spinning-top",
"smallbody-contact-binary",
"smallbody-elongated",
"smallbody-cratered",
"smallbody-diamond",
"smallbody-wedge"
],
"model_kinds": [
"asteroid-generic"
],
"small_bodies": [
"asteroid-99942",
"asteroid-101955",
"asteroid-433",
"asteroid-162173",
"asteroid-4",
"asteroid-65803",
"asteroid-25143",
"asteroid-2",
"asteroid-3200",
"interstellar-1i",
"interstellar-2i",
"interstellar-3i"
],
"layers": [
"asteroids"
]
}
},
{
"id": "COMET",
"title": "Comets",
"honesty": "modelled",
"album": [
"comet-67P",
"comet-1P"
],
"members": {
"real_models": [
"comet-67p",
"comet-9p-tempel1",
"comet-103p-hartley2",
"comet-81p-wild2",
"comet-nuclei"
],
"model_kinds": [
"comet-generic"
],
"small_bodies": [
"comet-1P",
"comet-67P"
],
"layers": [
"comets"
]
}
},
{
"id": "ARTIFICIAL_SATELLITE",
"title": "Satellites, stations and debris",
"honesty": "measured",
"album": [
{
"id": "sat-25544",
"name": "International Space Station"
},
{
"id": "sat-20580",
"name": "Hubble Space Telescope"
}
],
"members": {
"real_models": [
"poes",
"sentinel6",
"icesat2",
"jason",
"oco2",
"cloudsat",
"calipso",
"tselina2",
"seastar",
"cygnss",
"icon",
"hinode",
"gpm",
"fermi",
"tdrs-gen1",
"tdrs-gen2",
"soho",
"iss",
"landsat",
"bus-ssl1300",
"dscovr",
"mms",
"sdo",
"suomi",
"tess",
"hubble",
"chandra",
"swift",
"goes",
"terra",
"aqua",
"aura",
"grace",
"jwst",
"landsat8",
"spitzer",
"kepler",
"roman",
"hubble-sts31",
"msl-entry",
"msl-descent-stage",
"radarsat1",
"cygnus",
"nustar",
"xrism",
"noaa21",
"seasat",
"hitomi",
"lageos",
"ajisai",
"soyuz-ms",
"progress-ms",
"dragon-crew",
"dragon-cargo",
"shenzhou",
"tianzhou",
"starlette",
"lares",
"lares2",
"etalon",
"westpac",
"swot",
"nisar",
"ixpe",
"pace",
"starlink-v1",
"starlink-v2mini",
"umbra",
"iceye",
"gps-iir",
"gps-iif",
"gps-iii",
"galileo-foc",
"galileo-iov",
"michibiki",
"qzs-1r",
"qzs-3",
"qzs-7",
"irnss",
"saocom",
"strix",
"terrasar-x",
"xmm-newton",
"metop",
"envisat",
"ers-1",
"sentinel-1",
"sentinel-2",
"sentinel-3",
"sentinel-5p",
"cryosat-2",
"smos",
"alos-2",
"alos-4",
"glonass-m",
"glonass-k",
"fengyun-3",
"himawari",
"gcom-w",
"gcom-c",
"dampe",
"cses",
"scisat",
"proba-3-csc",
"proba-3-osc",
"proba-v",
"formosat-7",
"oao-2",
"oao-3",
"smap",
"jason-3",
"sorce",
"euclid",
"themis",
"tiangong",
"wentian",
"mengtian",
"shenzhou-orbital",
"gaia",
"earthcare",
"biomass",
"swarm",
"metop-sg-a",
"iris",
"timed",
"sert-2",
"isis-1",
"tracers",
"thuraya",
"inmarsat-4",
"viasat-3",
"o3b",
"globalstar-2",
"iridium-next",
"oneweb",
"o3b-mpower",
"wgs",
"aehf",
"muos",
"sbirs-geo",
"ao-7",
"swas",
"meteosat-msg",
"fengyun-2",
"mtg-i",
"mtg-s",
"insat-3d",
"gk2a",
"gk2b",
"meteor-m2",
"midori-2",
"resurs-dk1",
"worldview-3",
"blacksky-gen2",
"satellogic-newsat",
"planet-pelican",
"hawkeye360-block1",
"ghgsat-c",
"gaofen-1",
"cbers-4",
"cbers-4a",
"amazonia-1",
"kompsat-3",
"kompsat-5",
"cartosat-2",
"resourcesat-2",
"eos-06",
"kanopus-v",
"resurs-p",
"vostok-3ka",
"vostok-seat",
"vostok-chutes",
"voskhod-3kd",
"leonov-eva",
"sputnik-1",
"pleiades",
"spot-6-7",
"skysat",
"beidou-3-meo",
"beidou-3-igso",
"cheops",
"hxmt",
"svom",
"einstein-probe",
"radarsat-2",
"rcm",
"cosmo-skymed",
"csg",
"elektro-l",
"astrosat",
"gosat",
"microcarb",
"cubesat-1u",
"cubesat-2u",
"cubesat-3u",
"cubesat-3u-wings",
"cubesat-6u",
"cubesat-6u-wings",
"starling",
"capella-acadia",
"gaofen-3",
"gonets-m",
"cubesat-12u",
"cubesat-12u-wings",
"cubesat-0-5u",
"cubesat-1-5u",
"cubesat-1p",
"cubesat-1p-ant",
"cubesat-1-5p",
"cubesat-3p-wings",
"cubesat-4u",
"cubesat-8u",
"cubesat-8u-wings",
"cubesat-16u",
"cubesat-16u-wings",
"cubesat-12u-1pan",
"cubesat-12u-4pan",
"cubesat-12u-sail",
"cubesat-16u-4pan",
"cubesat-1u-sail",
"cubesat-2u-boom",
"cubesat-3u-1pan",
"cubesat-3u-4pan",
"cubesat-3u-boom",
"cubesat-4u-boom",
"cubesat-6u-1pan",
"cubesat-6u-3pan",
"cubesat-6u-4pan",
"cubesat-8u-1pan",
"cubesat-8u-4pan",
"kineis",
"qps-sar",
"hawkeye360-defiant",
"grus-1",
"grus-3",
"orbcomm-og2",
"geesat",
"co3d",
"dmc3",
"cas500-1",
"cas500-3",
"cas500-4",
"blacksky-gen3",
"si-300",
"dubaisat-1",
"khalifasat",
"gokturk-2",
"theos-2",
"teleos-2",
"perusat-1",
"kazeosat-1",
"nigeriasat-2",
"kazeosat-2",
"pleiades-neo",
"enmap",
"prisma",
"gosat-2",
"kompsat-2",
"saral",
"scatsat-1",
"hysis",
"eos-04",
"oceansat-2",
"cartosat-1",
"firesat",
"vindler",
"muon-sat",
"jilin1-gxa",
"jilin1-gf07",
"theos",
"xposat",
"eos08",
"aws",
"formosat5",
"eucropis",
"tanager1",
"tds1",
"etihadsat",
"paktes1a",
"kazstsat",
"eseo",
"formosat8a",
"vrss1",
"mbzsat",
"geoeye1",
"sapphire",
"stsat3",
"lapana3",
"flp",
"formosat7r",
"superview-neo1",
"superview-neo2",
"superview-neo3",
"piesat-1a",
"piesat-1b",
"jilin1-gf03",
"jilin1-gf02",
"jilin1-kuanfu01",
"jilin1-kuanfu02",
"gaofen-1b",
"gaofen-5",
"gaofen-7",
"gaofen-9",
"gaofen-11",
"gaofen-13",
"gaofen-14",
"gaofen-2",
"gaofen-4",
"gaofen-6",
"gaofen-8",
"gaofen-dm",
"superview-1",
"jilin1-shipin03",
"jilin1-guangpu",
"tianqi-8",
"tianqi-6",
"orbcomm-og1",
"ion-scv",
"centispace-1",
"centispace-2",
"tianqi",
"jilin1-shipin",
"kuiper",
"qianfan",
"guowang-cast",
"guowang-secm",
"guowang-galaxy",
"ekspress-md2",
"ekspress-am44",
"persona",
"naprazheniye",
"lotos-subsat",
"mozhaets-6",
"ru-unk-a",
"ru-unk-b",
"usa-p11",
"usa-sldcom",
"bus-eurostar-e3000",
"bus-boeing-702",
"bus-boeing-702sp",
"bus-a2100ax",
"bus-spacebus-4000b",
"bus-geostar-2",
"bus-dfh-4",
"bus-i-3k",
"bus-i-2k",
"debris-mli-gold",
"debris-mli-silver",
"debris-solar-shard",
"debris-honeycomb",
"debris-cfrp-plate",
"debris-strut",
"debris-box-chunk",
"debris-boom",
"debris-tank-skin",
"debris-dome-piece",
"debris-nozzle-shard",
"tselina-d",
"parus",
"bars-m",
"eks-tundra",
"lotos-s",
"pion-nks",
"blagovest",
"geo-ik-2",
"milstar-1",
"milstar-2",
"dscs-3",
"gssap",
"telesat-leo-vantage-1",
"telesat-leo-3",
"impulse-mira",
"impulse-mira-2",
"ekspress-1000n",
"ekspress-103",
"ekspress-at",
"ekspress-am8",
"ekspress-2000",
"ekspress-am6",
"eutelsat-quantum",
"spacebus-4000c-straight",
"spacebus-4000c-cross",
"spacebus-4000c-cross7",
"spacebus-neo-100",
"spacebus-neo-200-vhts",
"spacebus-neo-200-ku",
"eurostar-neo-hotbird",
"eurostar-neo-36d",
"fengyun-4",
"fengyun-3e",
"fengyun-3fh",
"fengyun-3g",
"haiyang-1b",
"haiyang-1c",
"haiyang-2a",
"haiyang-2c",
"haiyang-3a",
"haiyang-4",
"tianlian-1",
"tianlian-2",
"shijian-20",
"shijian-17",
"tjs-qianshao-3",
"tjs-sast-5000",
"shijian-25",
"shijian-26",
"zhongxing-9",
"sast-geo-form",
"cast-geo-form",
"cast-heavy-form",
"secm-small-form",
"tianhui-1",
"tianhui-2-form",
"cast2000-form",
"yaogan-jb5-form",
"yaogan-jb9-form",
"yaogan-29-form",
"yaogan-jb8-form",
"yaogan-cx5-form",
"yaogan-phoenix-eye-2-form",
"yaogan-cast-trio-form",
"yaogan-sast-trio-form",
"yaogan-500kg-form",
"yaogan-40-form",
"yaogan-radar-1500kg-form",
"yaogan-1t-form",
"yaogan-meo-form",
"tianmu-1-form",
"yunhai-2",
"ningxia-1",
"yunyao-1",
"tianyi-45-bupt",
"tianping-2-zju",
"tianyi-29-dizhi",
"tianyi-34-sustech",
"yunhai-1-form",
"yunhai-3-form",
"tianyi-35-nchu",
"tianyi-42-shenqi",
"shijian-6-large",
"shijian-6-small",
"shijian-7",
"shiyan-1",
"shiyan-3",
"chuangxin-1",
"shijian-9a",
"shijian-9b",
"shiyan-5",
"shijian-16",
"shiyan-6",
"shiyan-33",
"cn-leo-test-sat-form",
"cn-leo-large-test-sat-form",
"cn-high-orbit-test-sat-form",
"cn-microsat-100kg-form",
"cn-smallsat-80kg-widewing-form",
"shiyan-27-form",
"hj-1-form",
"hj-2ab",
"hj-2-sar-form",
"zy-3-form",
"zy-1-02c",
"zy-1-02d",
"zy-1-02e",
"aso-s",
"zhuhai-1-ovs-form",
"zhuhai-1-ohs-form",
"xingyun-2-form",
"hongyan-1-form",
"guangchuan-form",
"head-3-form",
"luojia-1",
"taijing-2-form",
"taijing-3-form",
"taijing-4-form",
"tiankun-2-form",
"pujiang-2-form",
"zhixing-2a-form",
"xw-1-form",
"xw-3",
"cfosat",
"lkw-form",
"beijing-3c-form",
"tianhui-5-form",
"tianhui-4-form",
"gjz-form",
"cn-flat-test-sat-form",
"tianping-3-form",
"spark-form",
"lt-1-sar-form",
"daqi-form",
"chutian-2-form",
"xingchi-1-form",
"jiaotong-vdes-form",
"aomen-kexue-1-form",
"iride-hawk",
"iride-eaglet",
"yam-arrow",
"yam-leostella",
"kepler-aether",
"kepler-aether-2",
"aprizesat",
"sda-t0-lockheed",
"neonsat",
"saudicomsat",
"saudisat-1c",
"head-1",
"gnomes",
"head-wn100",
"sda-t0-york",
"saudisat-5",
"gnomes-v2",
"nrl-calsphere",
"nrl-calsphere-white",
"smallsat-box-s",
"smallsat-box-m",
"smallsat-box-l",
"smallsat-box2pan-s",
"smallsat-box2pan-m",
"smallsat-box2pan-l",
"smallsat-box4pan-s",
"smallsat-box4pan-m",
"smallsat-cyl-m",
"punch-wfi",
"punch-nfi",
"xona-pulsar",
"orbital-sidekick-ghost",
"ionosfera-m",
"bae-azalea",
"alsat-2",
"alsat-1b",
"canx-gnb",
"lincoln-calibration-sphere",
"popacs",
"larets",
"skykraft",
"lynk-tower",
"tu-berlin-s-net",
"norsat-1",
"norsat-2",
"norsat-3",
"norsat-4",
"saudisat-2",
"saudisat-3",
"saudisat-4",
"egyptsat-a",
"misrsat-2",
"kleo-connect",
"nsl-thinsat-half",
"satvu-hotsat",
"sstl-carbsar",
"cassiope",
"neossat",
"exactview-1",
"nextsat-1",
"nextsat-2",
"rasat",
"hisaki",
"jas-2",
"ten-koh",
"rising-2",
"uosat-2",
"pcsat",
"inta-nanosat",
"technosat",
"amsat-microsat",
"espace-calistus",
"nsl-thinsat",
"prefire",
"minxss-2",
"stars-kukai",
"stars-x",
"skysat-ab",
"afr-1",
"meridian-fcl",
"altair-1",
"radix",
"etrss-1",
"prsc-eo1",
"cbas",
"espasat",
"sda-t1tl-york",
"sda-t1tl-lockheed",
"sda-t1tl-northrop",
"worldview-legion",
"strela-3",
"rassvet-3",
"globalstar-3",
"globalstar-1",
"emka",
"plazma-a",
"oko-us-k",
"nivelir",
"skrl-756",
"karat-200",
"ru-14f166",
"ru-14f166-ss",
"garpun"
],
"model_kinds": [
"satellite-iridium",
"satellite-spacemobile",
"satellite-solarsail",
"satellite-sphere",
"satellite-navigation",
"satellite-cubesat",
"satellite-cubesat-6u",
"satellite-cubesat-1u",
"satellite-cubesat-2u",
"satellite-navigation-gps-iif",
"satellite-navigation-gps-iii",
"satellite-navigation-glonass-m",
"satellite-navigation-glonass-k",
"satellite-navigation-beidou-meo",
"satellite-oneweb",
"satellite-starlink-v1",
"satellite-starlink-v2",
"satellite-radar",
"satellite-radar-mesh",
"satellite-generic",
"satellite-comms",
"station-soyuz",
"station-progress",
"station-cygnus",
"station-tiangong",
"station-tiangong-module",
"station-shenzhou",
"station-tianzhou",
"station-dragon",
"station-dragon-cargo",
"station-generic",
"debris-shard",
"telescope-gaia",
"telescope-generic",
"telescope-jwst",
"satellite-space-telescope"
],
"reentries": [
"reentry-tiangong-1",
"reentry-cz-5b-y2",
"reentry-skylab"
],
"layers": [
"stations",
"notable",
"starlink-trains",
"just-launched",
"active",
"geo-ring",
"debris-notable",
"debris-field",
"visual",
"reentries"
]
}
},
{
"id": "LAUNCH_AND_ROCKET",
"title": "Launches and rockets",
"honesty": "illustrative",
"album": [
{
"id": "saturn-v-lc-39a",
"name": "Launch Complex 39A the day before Apollo 8 launched: the Saturn V at its real 111 m. The pad and the ground are drawn, not photographed.",
"ground": {
"liftoff": true
}
},
{
"id": "spacex-slc-40",
"name": "Space Launch Complex 40 at Cape Canaveral, with no rocket on it: the crew access tower, the transporter-erector lowered on its rails, the four lightning towers and the flame trench, built from the tower's published height and photographs (layers-9). The ground is drawn.",
"ground": {}
}
],
"members": {
"sites": [
"saturn-v-lc-39a",
"shuttle-lc-39b",
"baikonur-site-1",
"spacex-slc-40"
],
"real_models": [
"saturn-v",
"shuttle-stack",
"shuttle-sts-stack",
"shuttle-orbiter",
"shuttle-rms",
"delta2-stage",
"atlas5-centaur",
"centaur-d",
"falcon9-stage2",
"falcon9-stage1",
"falcon9-upper",
"h2a-stage2",
"pslv-ps4",
"kosmos3m-stage2",
"zenit2-stage2",
"tsyklon3-stage3",
"cz2c-stage2",
"cz2d-stage2",
"fregat",
"cz4-stage3",
"blok-dm",
"breezem-core",
"ariane5-esca",
"molniya-blok-l",
"ius-stage1",
"ius-stage2",
"titan-transtage",
"dcss-4m",
"dcss-5m",
"cz3-stage3",
"electron-kick",
"ariane5-eps",
"pegasus-stage3",
"cz6a-stage2",
"cz8a-stage2",
"thor-ablestar",
"star48b-pamd",
"delta-p-stage",
"altair-x258",
"fw4d",
"star37e",
"cz12-stage2",
"ariane4-h10",
"agena-d",
"titan4-stage2",
"centaur-t",
"gslv-cus",
"lvm3-c25",
"soyuz-blok-i",
"soyuz2-blok-i",
"ariane1-h8",
"ariane23-h10",
"agena-b",
"minotaur4-stage4",
"centaur-d1t",
"centaur-2",
"s-ivb",
"soz-motor-form",
"dnepr-stage3-form",
"yz-form",
"burner2-form",
"star37-form",
"delta-dsv3-form",
"haps-form",
"kick-small-form",
"kick-large-form",
"liquid-small-form",
"liquid-medium-form",
"liquid-large-form",
"iabs-form",
"adapter-form",
"small-piece-form",
"r7-8k72k",
"sls-block1",
"vostok-blok-e",
"sls-launch",
"falcon9-launch",
"falcon-heavy-launch",
"starship-launch",
"new-glenn-launch",
"long-march-5-launch",
"electron-launch",
"long-march-2c-launch",
"long-march-2d-launch",
"long-march-3b-launch",
"ariane-62-launch",
"ariane-64-launch",
"vulcan-vc2s-launch",
"vulcan-vc4s-launch",
"h3-22-launch",
"h3-30-launch",
"soyuz-2-fregat-launch",
"vulcan-vc4l-launch",
"ariane-62-block-2-launch",
"ariane-64-block-2-launch",
"h3-24-launch",
"long-march-4b-launch",
"long-march-2f-launch",
"long-march-6a-launch",
"long-march-6c-launch",
"long-march-8a-launch",
"long-march-12-launch"
],
"model_kinds": [
"rocket-upper-stage",
"rocket-spent-stage",
"pad-generic"
],
"rockets": [
"falcon-9",
"falcon-heavy",
"ariane-62",
"ariane-62-block-2",
"ariane-64",
"ariane-64-block-2",
"ariane-6",
"electron",
"neutron",
"spectrum",
"starship",
"soyuz-2",
"soyuz-2-1b-fregat",
"vulcan",
"vulcan-vc2s",
"vulcan-vc4s",
"vulcan-vc4l",
"vulcan-vc6l",
"vega-c",
"vega",
"atlas-v",
"h3",
"h3-24",
"h3-22",
"h3-30",
"sls",
"new-glenn",
"firefly-alpha",
"terran-r",
"pslv",
"pslv-ca",
"gslv-mk2",
"lvm3",
"long-march-2d",
"long-march-2c",
"long-march-3b",
"long-march-4b",
"long-march-6a",
"long-march-6c",
"long-march-12",
"long-march-2f",
"long-march-5",
"long-march-5b",
"long-march-8a",
"long-march-10",
"long-march-12a",
"nuri",
"themis",
"hanbit-nano",
"angara-12",
"minotaur-iv",
"delta-iv-heavy",
"proton-m",
"angara-a5",
"zhuque-2e",
"gravity-1",
"gravity-2",
"kinetica-1",
"kuaizhou-1a",
"minotaur-i",
"orbex-prime",
"skyrora-xl",
"rfa-one",
"latitude-zephyr",
"nebula-1",
"maia",
"miura-5",
"epsilon-s",
"sslv",
"hyperbola-3",
"small-commercial-orbital"
],
"layers": [
"launches",
"ground-sites"
]
}
},
{
"id": "SPACE_PROBE",
"title": "Space probes",
"honesty": "measured",
"album": [
"deep-juno",
"deep-voyager-1"
],
"members": {
"real_models": [
"mro",
"parker",
"juno",
"voyager",
"cassini",
"galileo",
"pioneer",
"lro",
"osiris-rex",
"stereo",
"dawn",
"odyssey",
"rosetta",
"near",
"messenger",
"ulysses",
"deep-space-1",
"ladee",
"clementine",
"mars-global-surveyor",
"magellan",
"solar-orbiter",
"mars-2020-cruise",
"stardust",
"deep-impact",
"maven",
"new-horizons",
"europa-clipper",
"psyche",
"juice",
"bepicolombo-mpo",
"bepicolombo-mio",
"hera",
"tgo",
"chandrayaan2-orbiter",
"danuri",
"mmx",
"lucy",
"mars-express",
"hayabusa2",
"hope",
"orion-esm",
"mariner-2",
"galileo-probe"
],
"model_kinds": [
"probe-generic",
"probe-new-horizons",
"probe-mars-2020-cruise",
"probe-solar-orbiter"
],
"probes": [
"deep-jwst",
"deep-soho",
"deep-roman",
"deep-euclid",
"deep-mro",
"deep-mars-express",
"deep-mars-odyssey",
"deep-hope",
"deep-juno",
"deep-lro",
"deep-voyager-1",
"deep-voyager-2",
"deep-new-horizons",
"deep-pioneer-10",
"deep-pioneer-11",
"deep-maven",
"deep-cassini",
"deep-galileo",
"deep-mars-2020",
"deep-dawn",
"deep-rosetta",
"deep-near",
"deep-stardust",
"deep-deep-impact",
"deep-messenger",
"deep-ulysses",
"deep-deep-space-1",
"deep-ladee",
"deep-clementine",
"deep-mariner-2",
"deep-galileo-probe",
"deep-mars-global-surveyor",
"deep-magellan",
"deep-parker",
"deep-solar-orbiter",
"deep-psyche",
"deep-lucy",
"deep-europa-clipper",
"deep-juice",
"deep-osiris-apex",
"deep-hayabusa2",
"deep-stereo-a",
"deep-gaia",
"deep-spitzer",
"deep-kepler",
"deep-tgo",
"deep-chandrayaan-2",
"deep-danuri",
"deep-bepicolombo",
"deep-mio",
"deep-hera",
"deep-mmx"
],
"layers": [
"deep-space"
]
}
},
{
"id": "LANDING_SITE",
"title": "Landing sites on other worlds",
"honesty": "measured",
"album": [
"apollo-11"
],
"members": {
"sites": [
"apollo-11",
"apollo-14",
"apollo-16",
"apollo-17",
"change-4",
"beresheet",
"hakuto-r-1",
"luna-25",
"hakuto-r-2",
"surveyor-1",
"luna-13",
"surveyor-3",
"surveyor-5",
"surveyor-6",
"surveyor-7",
"apollo-12",
"luna-16",
"lunokhod-1",
"apollo-15",
"luna-20",
"lunokhod-2",
"luna-23",
"luna-24",
"change-3",
"yutu",
"change-5",
"chandrayaan-3",
"slim",
"im-1",
"im-2",
"change-6",
"blue-ghost-1",
"jezero",
"ingenuity",
"gale",
"elysium",
"utopia",
"viking-1",
"viking-2",
"mars-pathfinder",
"spirit",
"opportunity",
"phoenix",
"mars-3",
"huygens"
],
"real_models": [
"dsn70",
"lunar-module",
"apollo-csm",
"perseverance",
"pad",
"dsn34",
"mer",
"insight",
"viking-lander",
"ingenuity",
"curiosity",
"vikram",
"odysseus",
"blue-ghost",
"surveyor",
"surveyor-3",
"slim",
"zhurong",
"change-3",
"change-4",
"yutu",
"change-5",
"lunokhod-1",
"lunokhod-2",
"luna-16",
"mars-3",
"venera-9",
"huygens",
"luna-9",
"luna-13",
"luna-24",
"luna-23",
"venera-7",
"venera-13",
"vega",
"beagle-2",
"luna-17",
"pioneer-venus-small",
"baikonur-site-1",
"slc-40",
"phoenix",
"pathfinder"
],
"model_kinds": [
"site-surveyor",
"rover-generic",
"lander-generic"
]
}
},
{
"id": "EXOPLANET",
"title": "Exoplanets and their systems",
"honesty": "modelled",
"album": [
{
"id": "system-trappist-1",
"select": "stage:system-trappist-1"
}
],
"members": {
"systems": [
"system-trappist-1",
"system-proxima-cen",
"system-lhs-1140",
"system-kepler-186",
"system-kepler-452",
"system-kepler-62",
"system-kepler-442",
"system-kepler-22",
"system-kepler-69",
"system-toi-700",
"system-toi-715",
"system-teegardens-star",
"system-gliese-12",
"system-k2-18",
"system-l-98-59",
"system-gj-1132",
"system-gj-1214",
"system-ross-128",
"system-wolf-1069",
"system-gj-667-c",
"system-55-cnc",
"system-wasp-12",
"system-wasp-121",
"system-hd-189733",
"system-hd-209458",
"system-51-peg",
"system-kelt-9",
"system-toi-849",
"system-psr-b1257-12",
"system-hr-8799",
"system-beta-pictoris",
"system-kepler-90",
"system-k2-138",
"system-kepler-11",
"system-hd-10180",
"system-kepler-1649",
"system-wasp-17",
"system-wasp-39",
"system-51-eri",
"system-pds-70",
"system-af-lep",
"system-barnards-star",
"system-tau-ceti",
"system-epsilon-eridani",
"system-gj-887",
"system-gj-581",
"system-gj-876",
"system-gj-273",
"system-gj-1061"
],
"planets": [
"exo-trappist-1-b",
"exo-trappist-1-c",
"exo-trappist-1-d",
"exo-trappist-1-e",
"exo-trappist-1-f",
"exo-trappist-1-g",
"exo-trappist-1-h",
"exo-proxima-cen-d",
"exo-proxima-cen-b",
"exo-lhs-1140-c",
"exo-lhs-1140-b",
"exo-kepler-186-b",
"exo-kepler-186-c",
"exo-kepler-186-d",
"exo-kepler-186-e",
"exo-kepler-186-f",
"exo-kepler-452-b",
"exo-kepler-62-b",
"exo-kepler-62-c",
"exo-kepler-62-d",
"exo-kepler-62-e",
"exo-kepler-62-f",
"exo-kepler-442-b",
"exo-kepler-22-b",
"exo-kepler-69-b",
"exo-kepler-69-c",
"exo-toi-700-b",
"exo-toi-700-c",
"exo-toi-700-e",
"exo-toi-700-d",
"exo-toi-715-b",
"exo-teegarden-s-star-b",
"exo-teegarden-s-star-c",
"exo-teegarden-s-star-d",
"exo-gliese-12-b",
"exo-k2-18-c",
"exo-k2-18-b",
"exo-l-98-59-b",
"exo-l-98-59-c",
"exo-l-98-59-d",
"exo-l-98-59-e",
"exo-l-98-59-f",
"exo-gj-1132-b",
"exo-gj-1132-c",
"exo-gj-1214-b",
"exo-ross-128-b",
"exo-wolf-1069-b",
"exo-gj-667-c-b",
"exo-gj-667-c-c",
"exo-gj-667-c-f",
"exo-gj-667-c-e",
"exo-gj-667-c-g",
"exo-55-cnc-e",
"exo-55-cnc-b",
"exo-55-cnc-c",
"exo-55-cnc-f",
"exo-55-cnc-d",
"exo-wasp-12-b",
"exo-wasp-121-b",
"exo-hd-189733-b",
"exo-hd-209458-b",
"exo-51-peg-b",
"exo-kepler-16-b",
"exo-kelt-9-b",
"exo-toi-849-b",
"exo-psr-b1257-12-b",
"exo-psr-b1257-12-c",
"exo-psr-b1257-12-d",
"exo-hr-8799-e",
"exo-hr-8799-d",
"exo-hr-8799-c",
"exo-hr-8799-b",
"exo-bet-pic-c",
"exo-bet-pic-b",
"exo-bet-pic-d",
"exo-koi-351-b",
"exo-koi-351-c",
"exo-kepler-90-i",
"exo-koi-351-d",
"exo-koi-351-e",
"exo-koi-351-f",
"exo-koi-351-g",
"exo-koi-351-h",
"exo-k2-138-b",
"exo-k2-138-c",
"exo-k2-138-d",
"exo-k2-138-e",
"exo-k2-138-f",
"exo-k2-138-g",
"exo-kepler-11-b",
"exo-kepler-11-c",
"exo-kepler-11-d",
"exo-kepler-11-e",
"exo-kepler-11-f",
"exo-kepler-11-g",
"exo-hd-10180-c",
"exo-hd-10180-d",
"exo-hd-10180-e",
"exo-hd-10180-f",
"exo-hd-10180-g",
"exo-hd-10180-h",
"exo-kepler-1649-b",
"exo-kepler-1649-c",
"exo-kepler-1647-b",
"exo-wasp-17-b",
"exo-wasp-39-b",
"exo-51-eri-b",
"exo-pds-70-b",
"exo-pds-70-c",
"exo-af-lep-b",
"exo-barnard-d",
"exo-barnard-b",
"exo-barnard-c",
"exo-barnard-e",
"exo-tau-cet-g",
"exo-tau-cet-h",
"exo-tau-cet-f",
"exo-eps-eri-b",
"exo-gj-887-e",
"exo-gj-887-b",
"exo-gj-887-c",
"exo-gj-887-d",
"exo-gj-581-e",
"exo-gj-581-b",
"exo-gj-581-c",
"exo-gj-876-d",
"exo-gj-876-c",
"exo-gj-876-b",
"exo-gj-876-e",
"exo-gj-273-c",
"exo-gj-273-b",
"exo-gj-1061-b",
"exo-gj-1061-c",
"exo-gj-1061-d"
],
"layers": [
"exoplanets",
"systems"
]
}
},
{
"id": "STAR",
"title": "Stars",
"honesty": "measured",
"album": [
"exotic-betelgeuse",
"exotic-eta-carinae"
],
"members": {
"exotics": [
"exotic-eta-carinae",
"exotic-wd-j1330-6435",
"exotic-betelgeuse",
"exotic-vy-canis-majoris",
"exotic-r136a1",
"exotic-uy-scuti",
"exotic-woh-g64"
],
"stars_notable": [
"hip-70890",
"hip-71683",
"hip-71681",
"hip-87937",
"Wolf 359",
"hip-32349",
"hip-16537",
"hip-104214",
"hip-37279",
"hip-8102",
"hip-24186",
"hip-3829",
"hip-30438",
"hip-69673",
"hip-91262",
"hip-24608",
"hip-24436",
"hip-7588",
"hip-97649",
"hip-21421",
"hip-65474",
"hip-80763",
"hip-37826",
"hip-113368",
"hip-102098",
"hip-49669",
"hip-60718",
"hip-36850",
"hip-11767",
"hip-68756",
"hip-116727",
"hip-105199",
"hip-10826",
"hip-14576",
"hip-110991",
"hip-23416",
"hip-65378",
"hip-95947",
"hip-79672",
"hip-113357",
"hip-7513",
"hip-27321",
"hip-26311",
"hip-54061",
"hip-26727",
"hip-25930",
"hip-25336",
"hip-27366",
"hip-100453",
"hip-46390",
"hip-9884",
"hip-85927",
"hip-15863",
"hip-72607",
"hip-86032",
"hip-746",
"hip-62956"
],
"catalogues": [
"stars3d"
],
"layers": [
"stars"
]
}
},
{
"id": "BINARY_AND_MULTIPLE",
"title": "Binary and multiple stars",
"honesty": "modelled",
"album": [
{
"id": "system-kepler-16",
"name": "Kepler-16: two suns on their own orbit, and Kepler-16 b round both.",
"view": {
"stage": "system-kepler-16",
"around": "exo-kepler-16-b",
"au": 2,
"tilt": 55,
"labels": true,
"stars": true
}
}
],
"members": {
"systems": [
"system-kepler-16",
"system-kepler-1647"
]
}
},
{
"id": "COMPACT_REMNANT",
"title": "Pulsars, magnetars and white dwarfs",
"honesty": "illustrative",
"album": [
"exotic-crab-pulsar",
"exotic-vela-pulsar"
],
"members": {
"exotics": [
"exotic-crab-pulsar",
"exotic-vela-pulsar",
"exotic-psr-b1919-21",
"exotic-sgr-1806-20",
"exotic-geminga",
"exotic-psr-j1748-2446ad",
"exotic-hulse-taylor",
"exotic-psr-j1614-2230",
"exotic-psr-j0348-0432"
]
}
},
{
"id": "BLACK_HOLE",
"title": "Black holes",
"honesty": "illustrative",
"album": [
"exotic-sgr-a-star",
"exotic-m87-star"
],
"members": {
"exotics": [
"exotic-sgr-a-star",
"exotic-m87-star",
"exotic-cygnus-x-1",
"exotic-gaia-bh1",
"exotic-gaia-bh3",
"exotic-v404-cygni",
"exotic-ss-433",
"exotic-grs-1915-105"
]
}
},
{
"id": "OPEN_CLUSTER",
"title": "Open clusters",
"honesty": "illustrative",
"album": [
"dso-m7",
"dso-m11"
],
"members": {
"dso": [
"dso-m6",
"dso-m7",
"dso-m11",
"dso-m18",
"dso-m21",
"dso-m23",
"dso-m24",
"dso-m25",
"dso-m26",
"dso-m29",
"dso-m34",
"dso-m35",
"dso-m36",
"dso-m37",
"dso-m38",
"dso-m39",
"dso-m40",
"dso-m41",
"dso-m44",
"dso-m45",
"dso-m46",
"dso-m47",
"dso-m48",
"dso-m50",
"dso-m52",
"dso-m67",
"dso-m73",
"dso-m93",
"dso-m103",
"dso-double-cluster",
"dso-hyades",
"dso-jewel-box",
"dso-ngc-2244",
"dso-ngc-3532",
"dso-ic-2602",
"dso-ngc-6231",
"dso-owl-cluster",
"dso-carolines-rose"
]
}
},
{
"id": "GLOBULAR_CLUSTER",
"title": "Globular clusters",
"honesty": "illustrative",
"album": [
"dso-m13",
"dso-m4"
],
"members": {
"dso": [
"dso-m2",
"dso-m3",
"dso-m4",
"dso-m5",
"dso-m9",
"dso-m10",
"dso-m12",
"dso-m13",
"dso-m14",
"dso-m15",
"dso-m19",
"dso-m22",
"dso-m28",
"dso-m30",
"dso-m53",
"dso-m54",
"dso-m55",
"dso-m56",
"dso-m62",
"dso-m68",
"dso-m69",
"dso-m70",
"dso-m71",
"dso-m72",
"dso-m75",
"dso-m79",
"dso-m80",
"dso-m92",
"dso-m107",
"dso-omega-centauri",
"dso-47-tucanae",
"dso-ngc-2419",
"dso-ngc-6397"
]
}
},
{
"id": "EMISSION_NEBULA",
"title": "Emission nebulae (H II regions)",
"honesty": "measured",
"album": [
"dso-m42",
"dso-carina-nebula"
],
"members": {
"dso": [
"dso-m8",
"dso-m16",
"dso-m17",
"dso-m20",
"dso-m42",
"dso-m43",
"dso-carina-nebula",
"dso-rosette-nebula",
"dso-north-america-nebula",
"dso-tarantula-nebula",
"dso-bubble-nebula",
"dso-flame-nebula",
"dso-thors-helmet",
"dso-christmas-tree-cluster",
"dso-heart-nebula",
"dso-soul-nebula",
"dso-cocoon-nebula",
"dso-cats-paw-nebula",
"dso-war-and-peace-nebula",
"dso-wizard-nebula",
"dso-pacman-nebula",
"dso-crescent-nebula",
"dso-california-nebula"
],
"photographs": [
"dso-m42",
"dso-california-nebula",
"dso-rosette-nebula",
"dso-m8",
"dso-m20",
"dso-m16",
"dso-m17",
"dso-cats-paw-nebula",
"dso-carina-nebula",
"dso-north-america-nebula",
"dso-tarantula-nebula"
],
"heroes": [
"dso-bubble-nebula",
"dso-california-nebula",
"dso-carina-nebula",
"dso-cats-paw-nebula",
"dso-m16",
"dso-m17",
"dso-m20",
"dso-m8",
"dso-north-america-nebula",
"dso-m42",
"dso-rosette-nebula",
"dso-thors-helmet"
]
}
},
{
"id": "PLANETARY_NEBULA",
"title": "Planetary nebulae",
"honesty": "measured",
"album": [
"dso-m57",
"dso-m27"
],
"members": {
"dso": [
"dso-m27",
"dso-m57",
"dso-m76",
"dso-m97",
"dso-helix-nebula",
"dso-cats-eye-nebula",
"dso-boomerang-nebula",
"dso-eskimo-nebula",
"dso-saturn-nebula",
"dso-butterfly-nebula",
"dso-ghost-of-jupiter",
"dso-blue-snowball",
"dso-skull-nebula",
"dso-blinking-planetary",
"dso-southern-ring-nebula",
"dso-ngc-7027"
],
"photographs": [
"dso-helix-nebula",
"dso-m27",
"dso-m57",
"dso-southern-ring-nebula"
],
"heroes": [
"dso-boomerang-nebula",
"dso-butterfly-nebula",
"dso-cats-eye-nebula",
"dso-eskimo-nebula",
"dso-helix-nebula",
"dso-m27",
"dso-m57",
"dso-saturn-nebula",
"dso-southern-ring-nebula"
]
}
},
{
"id": "DARK_NEBULA",
"title": "Dark nebulae",
"honesty": "measured",
"album": [
"dso-horsehead-nebula",
"dso-coalsack"
],
"members": {
"dso": [
"dso-coalsack",
"dso-horsehead-nebula"
],
"photographs": [
"dso-horsehead-nebula"
],
"heroes": [
"dso-coalsack",
"dso-horsehead-nebula"
]
}
},
{
"id": "REFLECTION_NEBULA",
"title": "Reflection nebulae",
"honesty": "illustrative",
"album": [
"dso-m45",
"dso-m78"
],
"members": {
"dso": [
"dso-m78",
"dso-homunculus-nebula",
"dso-v838-monocerotis",
"dso-iris-nebula"
],
"photographs": [
"dso-m45"
],
"heroes": [
"dso-homunculus-nebula",
"dso-iris-nebula",
"dso-m45",
"dso-m78",
"dso-v838-monocerotis"
]
}
},
{
"id": "SUPERNOVA_REMNANT",
"title": "Supernova remnants",
"honesty": "measured",
"album": [
"dso-m1",
"dso-cassiopeia-a"
],
"members": {
"dso": [
"dso-m1",
"dso-veil-nebula",
"dso-cassiopeia-a",
"dso-sn-1987a",
"dso-vela-pulsar-wind-nebula",
"dso-ic-443",
"dso-tycho-remnant",
"dso-sn-1006"
],
"photographs": [
"dso-m1",
"dso-veil-nebula"
],
"heroes": [
"dso-cassiopeia-a",
"dso-m1",
"dso-ic-443",
"dso-sn-1006",
"dso-sn-1987a",
"dso-tycho-remnant",
"dso-veil-nebula",
"dso-vela-pulsar-wind-nebula"
]
}
},
{
"id": "GALAXY_SPIRAL",
"title": "Spiral galaxies, the Milky Way among them",
"honesty": "illustrative",
"album": [
"dso-m31",
"dso-m51"
],
"members": {
"dso": [
"dso-m31",
"dso-m33",
"dso-m51",
"dso-m58",
"dso-m61",
"dso-m63",
"dso-m64",
"dso-m65",
"dso-m66",
"dso-m74",
"dso-m77",
"dso-m81",
"dso-m82",
"dso-m83",
"dso-m88",
"dso-m90",
"dso-m91",
"dso-m94",
"dso-m95",
"dso-m96",
"dso-m98",
"dso-m99",
"dso-m100",
"dso-m101",
"dso-m104",
"dso-m106",
"dso-m108",
"dso-m109",
"dso-ngc-253",
"dso-ngc-891",
"dso-ngc-7331",
"dso-needle-galaxy",
"dso-cartwheel-galaxy",
"dso-hoags-object",
"dso-whale-galaxy",
"dso-ngc-2403",
"dso-fireworks-galaxy",
"dso-ngc-300",
"dso-ngc-1300",
"dso-hamburger-galaxy"
],
"photographs": [
"dso-m31",
"dso-m33",
"dso-m83",
"dso-m104",
"dso-m51",
"dso-m101",
"dso-m81",
"dso-ngc-1300"
],
"heroes": [
"dso-cartwheel-galaxy",
"dso-hoags-object",
"dso-m101",
"dso-m104",
"dso-m31",
"dso-m33",
"dso-m51",
"dso-m81",
"dso-m82",
"dso-m83",
"dso-ngc-1300",
"dso-needle-galaxy"
],
"model_kinds": [
"galaxy-model"
],
"layers": [
"galaxy"
]
}
},
{
"id": "GALAXY_IRREGULAR",
"title": "Irregular galaxies",
"honesty": "illustrative",
"album": [
"dso-lmc",
"dso-smc"
],
"members": {
"dso": [
"dso-lmc",
"dso-smc",
"dso-ngc-6822",
"dso-ic-10",
"dso-ic-1613",
"dso-wlm",
"dso-sextans-a",
"dso-sextans-b",
"dso-leo-a",
"dso-pegasus-dwarf",
"dso-phoenix-dwarf",
"dso-aquarius-dwarf",
"dso-sagdig",
"dso-ngc-3109",
"dso-ngc-55"
],
"photographs": [
"dso-lmc",
"dso-smc"
],
"heroes": [
"dso-lmc",
"dso-smc"
]
}
},
{
"id": "GALAXY_ELLIPTICAL",
"title": "Elliptical and lenticular galaxies",
"honesty": "illustrative",
"album": [
"dso-centaurus-a",
"dso-m87"
],
"members": {
"dso": [
"dso-m32",
"dso-m49",
"dso-m59",
"dso-m60",
"dso-m84",
"dso-m85",
"dso-m86",
"dso-m87",
"dso-m89",
"dso-m102",
"dso-m105",
"dso-m110",
"dso-fornax-dwarf",
"dso-sculptor-dwarf",
"dso-carina-dwarf",
"dso-draco-dwarf",
"dso-ursa-minor-dwarf",
"dso-sextans-dwarf",
"dso-leo-i",
"dso-leo-ii",
"dso-sagittarius-dwarf",
"dso-ngc-147",
"dso-ngc-185",
"dso-tucana-dwarf",
"dso-cetus-dwarf",
"dso-antlia-dwarf",
"dso-andromeda-ii",
"dso-andromeda-i",
"dso-andromeda-iii",
"dso-ursa-major-ii",
"dso-segue-1",
"dso-leo-t",
"dso-bootes-i",
"dso-canes-venatici-i",
"dso-ursa-major-i",
"dso-reticulum-ii",
"dso-leo-iv",
"dso-willman-1",
"dso-pisces-ii",
"dso-centaurus-a"
],
"photographs": [
"dso-centaurus-a"
],
"heroes": [
"dso-centaurus-a"
]
}
},
{
"id": "GALAXY_INTERACTION",
"title": "Interacting galaxies",
"honesty": "illustrative",
"album": [
"dso-antennae-galaxies"
],
"members": {
"dso": [
"dso-antennae-galaxies"
],
"heroes": [
"dso-antennae-galaxies"
]
}
},
{
"id": "AGN_QUASAR",
"title": "Quasars and active nuclei",
"honesty": "illustrative",
"album": [
"exotic-3c-273"
],
"members": {
"exotics": [
"exotic-ton-618",
"exotic-3c-273",
"exotic-3c-279"
]
}
},
{
"id": "GALAXY_GROUP",
"title": "Galaxy groups and the local volume",
"honesty": "measured",
"album": [
{
"id": "localvolume",
"name": "The Local Group from 14 million light-years: the Milky Way's and Andromeda's swarms of dwarf galaxies, named.",
"view": {
"stage": "local-group",
"around": "sun",
"mly": 14,
"offset": [
0.2,
0.9,
0.35
],
"labels": true
}
}
],
"members": {
"catalogues": [
"localvolume"
]
}
},
{
"id": "GALAXY_CLUSTER",
"title": "Galaxy clusters",
"honesty": "modelled",
"members": {}
},
{
"id": "LOCAL_DUST",
"title": "The Sun's neighbourhood in dust (the Local Bubble)",
"honesty": "modelled",
"house": true,
"album": [
"dso-radcliffe-wave"
],
"members": {
"dso": [
"dso-local-bubble",
"dso-radcliffe-wave"
],
"heroes": [
"exotic-cl-bullet-cluster",
"exotic-cl-el-gordo",
"dso-radcliffe-wave"
]
}
},
{
"id": "COSMIC_WEB",
"title": "The cosmic web",
"honesty": "measured",
"album": [
{
"id": "cosmic-web",
"name": "DESI's galaxies as the survey sees them: two cones out from the Sun. The walls and gaps inside are the web; the cones' edges are where the survey stops looking.",
"view": {
"stage": "local-group",
"around": "radec:185,32,2.2",
"gly": 8,
"offset": [
0.9,
0.35,
0.25
]
}
}
],
"members": {
"catalogues": [
"cosmic-web"
]
}
},
{
"id": "CMB_AND_HORIZON",
"title": "The microwave background and the horizon",
"honesty": "measured",
"album": [
{
"id": "cmb",
"view": {
"stage": "local-group",
"around": "sun",
"gly": 120
}
}
],
"members": {
"catalogues": [
"cmb",
"edge"
]
}
},
{
"id": "HELIOSPHERE",
"title": "The heliosphere",
"honesty": "modelled",
"house": true,
"album": [
{
"id": "heliosphere",
"view": {
"stage": "sun",
"around": "sun",
"au": 400,
"layer": "deep-space"
}
}
],
"members": {
"catalogues": [
"heliosphere"
]
}
},
{
"id": "SPECTRAL_SKY",
"title": "The sky in other light",
"honesty": "measured",
"album": [
"infrared"
],
"members": {
"other_light": [
"nearinfrared",
"infrared",
"microwave",
"gamma"
]
}
},
{
"id": "EARTH_LIVE",
"title": "The Earth's live data",
"honesty": "measured",
"house": true,
"album": [
{
"id": "aurora",
"select": "layer:aurora"
}
],
"members": {
"weather": [
"earth-lightning",
"earth-events"
],
"layers": [
"storms",
"aurora",
"lightning",
"earth-events"
]
}
},
{
"id": "GROUND_SITE",
"title": "Ground stations on the Earth",
"honesty": "measured",
"house": true,
"album": [
{
"id": "dss-14",
"name": "Goldstone's DSS-14 in the Mojave: the 70-metre dish at its real size. The desert round it is drawn, not photographed.",
"ground": {}
}
],
"members": {
"sites": [
"dss-14",
"dss-25",
"dss-43",
"dss-63"
],
"model_kinds": [
"dish-generic",
"dome-generic"
]
}
},
{
"id": "ODDITY",
"title": "Oddities",
"honesty": "modelled",
"house": true,
"album": [
"tesla-roadster"
],
"members": {
"model_kinds": [
"oddity-generic"
],
"oddities": [
"tesla-roadster",
"shepard-golf-balls",
"duke-family-photo",
"beresheet-lunar-library",
"voyager-golden-record",
"juno-lego-figures",
"rotj-lightsaber",
"bean-astronaut-pin"
],
"layers": [
"oddities"
]
}
},
{
"id": "MIXED_LAYER",
"title": "Layers that draw several classes",
"honesty": "measured",
"house": true,
"album": [
{
"id": "launch-sites",
"select": "layer:launch-sites"
}
],
"members": {
"layers": [
"worlds",
"deep-sky",
"exotics",
"extremes-more",
"pulsars",
"beyond-more",
"quasars",
"far-bodies",
"moons",
"companions",
"pha",
"hand-kept-sites",
"observatories",
"launch-sites",
"landing-sites",
"meteor-showers"
]
}
}
];
