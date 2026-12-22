// GENERATED from registry/rockets.yaml by scripts/gen_rockets_js.py. Do not edit.
//
// `python3 scripts/gen_rockets_js.py --check` fails CI if this file and the YAML disagree, so an
// edit here is an edit that will be reverted. Change the YAML.
//
// A row is a SILHOUETTE and never a photograph, and it carries its own provenance: `stands_for`
// says whether the drawing is that vehicle or its family, and the card prints that verbatim.
// The matching chain that turns a launch into one of these rows is hand-written next door in
// data/rocketmatch.js.

/** When registry/rockets.yaml was last measured against the live LL2 feed. */
export const ROCKETS_OBSERVED_ON = "2026-09-07";

/** Every drawable launch vehicle, most specific match first. */
export const ROCKETS = [
  {
    "id": "falcon-9",
    "display": "Falcon 9 Block 5",
    "match": {
      "full_name": [
        "Falcon 9 Block 5"
      ],
      "family": [
        "Falcon 9"
      ]
    },
    "stands_for": "variant",
    "height_m": 70.0,
    "core_dia_m": 3.66,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 5.2,
      "len_m": 13.2
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 9,
      "pattern": "octaweb"
    },
    "stage1_len_m": 41.2,
    "recovery": {
      "legs": 4,
      "grid_fins": 4
    },
    "livery": {
      "body": "#EEF2F7",
      "interstage": "#1B1D21",
      "class": "measured"
    },
    "class": "measured",
    "model": "falcon9-launch",
    "model_names": [
      "Falcon 9 Block 5"
    ]
  },
  {
    "id": "falcon-heavy",
    "display": "Falcon Heavy",
    "match": {
      "full_name": [
        "Falcon Heavy"
      ]
    },
    "stands_for": "variant",
    "height_m": 70.0,
    "core_dia_m": 3.66,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 5.2,
      "len_m": 13.2
    },
    "boosters": {
      "shape": "liquid_core_clone",
      "count": 2,
      "dia_m": 3.66
    },
    "engines": {
      "count": 9,
      "pattern": "octaweb"
    },
    "livery": {
      "body": "#EEF2F7",
      "interstage": "#1B1D21",
      "class": "measured"
    },
    "class": "measured",
    "model": "falcon-heavy-launch",
    "model_names": [
      "Falcon Heavy"
    ]
  },
  {
    "id": "ariane-62",
    "display": "Ariane 62",
    "match": {
      "full_name": [
        "Ariane 62"
      ]
    },
    "stands_for": "variant",
    "height_m": 63.0,
    "core_dia_m": 5.4,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 5.4
    },
    "boosters": {
      "shape": "solid_fat",
      "count": 2,
      "dia_m": 3.4,
      "len_m": 13.5
    },
    "engines": {
      "count": 1,
      "pattern": "single"
    },
    "livery": {
      "body": "#F4F6F8",
      "boosters": "unknown",
      "class": "measured"
    },
    "class": "measured",
    "model": "ariane-62-launch",
    "model_names": [
      "Ariane 62"
    ]
  },
  {
    "id": "ariane-62-block-2",
    "display": "Ariane 62 Block 2",
    "match": {
      "full_name": [
        "Ariane 62 Block 2"
      ]
    },
    "stands_for": "variant",
    "height_m": 63.0,
    "core_dia_m": 5.4,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 5.4
    },
    "boosters": {
      "shape": "solid_fat",
      "count": 2,
      "dia_m": 3.4,
      "len_m": 14.5
    },
    "engines": {
      "count": 1,
      "pattern": "single"
    },
    "livery": {
      "body": "#F4F6F8",
      "boosters": "unknown",
      "class": "measured"
    },
    "class": "measured",
    "model": "ariane-62-block-2-launch",
    "model_names": [
      "Ariane 62 Block 2"
    ]
  },
  {
    "id": "ariane-64",
    "display": "Ariane 64",
    "match": {
      "full_name": [
        "Ariane 64"
      ]
    },
    "stands_for": "variant",
    "height_m": 63.0,
    "core_dia_m": 5.4,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 5.4
    },
    "boosters": {
      "shape": "solid_fat",
      "count": 4,
      "dia_m": 3.4,
      "len_m": 13.5
    },
    "engines": {
      "count": 1,
      "pattern": "single"
    },
    "livery": {
      "body": "#F4F6F8",
      "boosters": "unknown",
      "class": "measured"
    },
    "class": "measured",
    "model": "ariane-64-launch",
    "model_names": [
      "Ariane 64"
    ]
  },
  {
    "id": "ariane-64-block-2",
    "display": "Ariane 64 Block 2",
    "match": {
      "full_name": [
        "Ariane 64 Block 2"
      ]
    },
    "stands_for": "variant",
    "height_m": 63.0,
    "core_dia_m": 5.4,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 5.4
    },
    "boosters": {
      "shape": "solid_fat",
      "count": 4,
      "dia_m": 3.4,
      "len_m": 14.5
    },
    "engines": {
      "count": 1,
      "pattern": "single"
    },
    "livery": {
      "body": "#F4F6F8",
      "boosters": "unknown",
      "class": "measured"
    },
    "class": "measured",
    "model": "ariane-64-block-2-launch",
    "model_names": [
      "Ariane 64 Block 2"
    ]
  },
  {
    "id": "ariane-6",
    "display": "an Ariane 6",
    "match": {
      "family": [
        "Ariane 6",
        "Ariane"
      ]
    },
    "stands_for": "family",
    "height_m": 63.0,
    "core_dia_m": 5.4,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 5.4
    },
    "boosters": {
      "shape": "solid_fat",
      "count": 2,
      "dia_m": 3.4,
      "len_m": 13.5
    },
    "engines": {
      "count": 1,
      "pattern": "single"
    },
    "livery": {
      "body": "#F4F6F8",
      "boosters": "unknown",
      "class": "measured"
    },
    "class": "measured",
    "model_as": "ariane-62"
  },
  {
    "id": "electron",
    "display": "Electron",
    "match": {
      "full_name": [
        "Electron"
      ]
    },
    "stands_for": "variant",
    "height_m": 18.0,
    "core_dia_m": 1.2,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 1.2,
      "len_m": 2.5
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 9,
      "pattern": "octaweb"
    },
    "stage1_len_m": 12.1,
    "livery": {
      "body": "#22262B",
      "class": "inferred"
    },
    "class": "measured",
    "model": "electron-launch",
    "model_names": [
      "Electron"
    ]
  },
  {
    "id": "neutron",
    "display": "Neutron",
    "match": {
      "full_name": [
        "Neutron"
      ]
    },
    "stands_for": "variant",
    "height_m": 42.8,
    "core_dia_m": 7.0,
    "taper": "tapered",
    "top": {
      "kind": "fairing"
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 9,
      "pattern": "unknown"
    },
    "livery": {
      "body": "#22262B",
      "class": "inferred"
    },
    "disputed_height": "Wikipedia 42.8 m; Rocket Lab quotes 40 m of length for the tapered composite structure",
    "class": "measured",
    "model": "neutron-launch",
    "model_names": [
      "Neutron"
    ]
  },
  {
    "id": "spectrum",
    "display": "Spectrum",
    "match": {
      "full_name": [
        "Spectrum"
      ]
    },
    "stands_for": "variant",
    "height_m": 28.0,
    "core_dia_m": 2.0,
    "taper": "tube",
    "top": {
      "kind": "fairing"
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 9,
      "pattern": "unknown"
    },
    "livery": {
      "body": "#26323B",
      "class": "measured"
    },
    "class": "measured",
    "model": "spectrum-launch",
    "model_names": [
      "Spectrum"
    ]
  },
  {
    "id": "starship",
    "display": "a Starship",
    "match": {
      "full_name": [
        "Starship",
        "Starship V3"
      ],
      "family": [
        "Starship"
      ]
    },
    "stands_for": "family",
    "height_m": 124.4,
    "core_dia_m": 9.0,
    "taper": "tube",
    "top": {
      "kind": "integrated_ship"
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 33,
      "pattern": "dense_ring"
    },
    "livery": {
      "body": "#C6CBD1",
      "class": "measured"
    },
    "class": "measured",
    "model": "starship-launch",
    "model_names": [
      "Starship V3"
    ]
  },
  {
    "id": "soyuz-2",
    "display": "a Soyuz-2",
    "match": {
      "family": [
        "Soyuz 2",
        "Soyuz"
      ]
    },
    "stands_for": "family",
    "height_m": 46.3,
    "core_dia_m": 2.95,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 4.11,
      "len_m": 11.4
    },
    "boosters": {
      "shape": "liquid_conical",
      "count": 4,
      "dia_m": 2.68,
      "len_m": 19.6
    },
    "engines": {
      "count": 4,
      "pattern": "quad"
    },
    "livery": {
      "body": "#9AA3AD",
      "nose": "#EEF2F7",
      "tail": "#D2743A",
      "class": "measured"
    },
    "class": "measured",
    "model_as": "soyuz-2-1b-fregat"
  },
  {
    "id": "soyuz-2-1b-fregat",
    "display": "Soyuz-2.1 with Fregat",
    "match": {
      "full_name": [
        "Soyuz 2.1b Fregat-M",
        "Soyuz 2.1a Fregat-M",
        "Soyuz 2.1b Fregat"
      ]
    },
    "stands_for": "variant",
    "height_m": 46.3,
    "core_dia_m": 2.95,
    "taper": "tube",
    "top": {
      "kind": "fairing"
    },
    "boosters": {
      "shape": "liquid_conical",
      "count": 4,
      "dia_m": 2.68,
      "len_m": 19.6
    },
    "engines": {
      "count": 4,
      "pattern": "quad"
    },
    "livery": {
      "body": "#9AA3AD",
      "nose": "#EEF2F7",
      "tail": "#D2743A",
      "class": "measured"
    },
    "class": "measured",
    "model": "soyuz-2-fregat-launch",
    "model_names": [
      "Soyuz 2.1b Fregat-M",
      "Soyuz 2.1a Fregat-M",
      "Soyuz 2.1b Fregat"
    ]
  },
  {
    "id": "vulcan",
    "display": "a Vulcan Centaur",
    "match": {
      "family": [
        "Vulcan"
      ]
    },
    "stands_for": "family",
    "height_m": 61.6,
    "core_dia_m": 5.4,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 5.4
    },
    "boosters": {
      "shape": "solid_slim",
      "count": 2,
      "dia_m": 1.6,
      "len_m": 21.9
    },
    "engines": {
      "count": 2,
      "pattern": "twin"
    },
    "livery": "unknown",
    "class": "measured",
    "model_as": "vulcan-vc2s"
  },
  {
    "id": "vulcan-vc2s",
    "display": "Vulcan VC2S",
    "match": {
      "full_name": [
        "Vulcan VC2S"
      ]
    },
    "stands_for": "variant",
    "height_m": 61.6,
    "core_dia_m": 5.4,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 5.4
    },
    "boosters": {
      "shape": "solid_slim",
      "count": 2,
      "dia_m": 1.6,
      "len_m": 21.9
    },
    "engines": {
      "count": 2,
      "pattern": "twin"
    },
    "livery": "unknown",
    "class": "measured",
    "model": "vulcan-vc2s-launch",
    "model_names": [
      "Vulcan VC2S"
    ]
  },
  {
    "id": "vulcan-vc4s",
    "display": "Vulcan VC4S",
    "match": {
      "full_name": [
        "Vulcan VC4S"
      ]
    },
    "stands_for": "variant",
    "height_m": 61.6,
    "core_dia_m": 5.4,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 5.4
    },
    "boosters": {
      "shape": "solid_slim",
      "count": 4,
      "dia_m": 1.6,
      "len_m": 21.9
    },
    "engines": {
      "count": 2,
      "pattern": "twin"
    },
    "livery": "unknown",
    "class": "measured",
    "model": "vulcan-vc4s-launch",
    "model_names": [
      "Vulcan VC4S"
    ]
  },
  {
    "id": "vulcan-vc4l",
    "display": "Vulcan VC4L",
    "match": {
      "full_name": [
        "Vulcan VC4L"
      ]
    },
    "stands_for": "variant",
    "height_m": 67.3,
    "core_dia_m": 5.4,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 5.4,
      "len_m": 21.3
    },
    "boosters": {
      "shape": "solid_slim",
      "count": 4,
      "dia_m": 1.6,
      "len_m": 21.9
    },
    "engines": {
      "count": 2,
      "pattern": "twin"
    },
    "livery": "unknown",
    "class": "measured",
    "model": "vulcan-vc4l-launch",
    "model_names": [
      "Vulcan VC4L"
    ]
  },
  {
    "id": "vulcan-vc6l",
    "display": "Vulcan VC6L",
    "match": {
      "full_name": [
        "Vulcan VC6L"
      ]
    },
    "stands_for": "variant",
    "height_m": 67.3,
    "core_dia_m": 5.4,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 5.4,
      "len_m": 21.3
    },
    "boosters": {
      "shape": "solid_slim",
      "count": 6,
      "dia_m": 1.6,
      "len_m": 21.9
    },
    "engines": {
      "count": 2,
      "pattern": "twin"
    },
    "livery": "unknown",
    "class": "measured",
    "model": "vulcan-vc6l-launch",
    "model_names": [
      "Vulcan VC6L"
    ]
  },
  {
    "id": "vega-c",
    "display": "Vega-C",
    "match": {
      "full_name": [
        "Vega-C",
        "Vega-C Block 2"
      ]
    },
    "stands_for": "variant",
    "height_m": 34.8,
    "core_dia_m": 3.4,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 3.3
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 1,
      "pattern": "single"
    },
    "livery": {
      "body": "#EEF0F1",
      "class": "measured"
    },
    "class": "measured",
    "model": "vega-c-launch",
    "model_names": [
      "Vega-C",
      "Vega-C Block 2"
    ]
  },
  {
    "id": "vega",
    "display": "a Vega",
    "match": {
      "family": [
        "Vega"
      ]
    },
    "stands_for": "family",
    "height_m": 34.8,
    "core_dia_m": 3.4,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 3.3
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 1,
      "pattern": "single"
    },
    "livery": "unknown",
    "class": "measured",
    "model_as": "vega-c"
  },
  {
    "id": "atlas-v-551",
    "display": "Atlas V 551",
    "match": {
      "full_name": [
        "Atlas V 551"
      ]
    },
    "stands_for": "variant",
    "height_m": 59.7,
    "core_dia_m": 3.81,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 5.4,
      "len_m": 26.5
    },
    "boosters": {
      "shape": "solid_slim",
      "count": 5,
      "dia_m": 1.6,
      "len_m": 20.1
    },
    "engines": {
      "count": 2,
      "pattern": "twin"
    },
    "livery": {
      "body": "#C4A68B",
      "boosters": "#EEF0F1",
      "class": "measured"
    },
    "class": "measured",
    "model": "atlas-v-551-launch",
    "model_names": [
      "Atlas V 551"
    ]
  },
  {
    "id": "atlas-v",
    "display": "Atlas V N22",
    "match": {
      "full_name": [
        "Atlas V N22"
      ],
      "family": [
        "Atlas V",
        "Atlas"
      ]
    },
    "stands_for": "variant",
    "height_m": 52.4,
    "core_dia_m": 3.8,
    "taper": "tube",
    "top": {
      "kind": "capsule",
      "dia_m": 4.56
    },
    "boosters": {
      "shape": "solid_slim",
      "count": 2,
      "dia_m": 1.6,
      "len_m": 17.0
    },
    "engines": {
      "count": 2,
      "pattern": "twin"
    },
    "livery": {
      "body": "#C4A68B",
      "boosters": "#EEF0F1",
      "class": "measured"
    },
    "class": "measured",
    "model": "atlas-v-n22-launch",
    "model_names": [
      "Atlas V N22"
    ]
  },
  {
    "id": "h3",
    "display": "an H3",
    "match": {
      "family": [
        "H3"
      ]
    },
    "stands_for": "family",
    "height_m": 63.0,
    "core_dia_m": 5.27,
    "taper": "tube",
    "top": {
      "kind": "fairing"
    },
    "boosters": {
      "shape": "solid_slim",
      "count": 2,
      "dia_m": 2.5,
      "len_m": 14.6
    },
    "engines": {
      "count": 2,
      "pattern": "twin"
    },
    "livery": {
      "body": "#D2743A",
      "boosters": "#EEF2F7",
      "class": "measured"
    },
    "class": "measured",
    "model_as": "h3-22"
  },
  {
    "id": "h3-24",
    "display": "H3-24",
    "match": {
      "full_name": [
        "H3-24"
      ]
    },
    "stands_for": "variant",
    "height_m": 63.0,
    "core_dia_m": 5.27,
    "taper": "tube",
    "top": {
      "kind": "fairing"
    },
    "boosters": {
      "shape": "solid_slim",
      "count": 4,
      "dia_m": 2.5,
      "len_m": 14.6
    },
    "engines": {
      "count": 2,
      "pattern": "twin"
    },
    "livery": {
      "body": "#D2743A",
      "boosters": "#EEF2F7",
      "class": "measured"
    },
    "class": "measured",
    "model": "h3-24-launch",
    "model_names": [
      "H3-24"
    ]
  },
  {
    "id": "h3-22",
    "display": "H3-22",
    "match": {
      "full_name": [
        "H3-22"
      ]
    },
    "stands_for": "variant",
    "height_m": 57.0,
    "core_dia_m": 5.27,
    "taper": "tube",
    "top": {
      "kind": "fairing"
    },
    "boosters": {
      "shape": "solid_slim",
      "count": 2,
      "dia_m": 2.5,
      "len_m": 15.0
    },
    "engines": {
      "count": 2,
      "pattern": "twin"
    },
    "livery": {
      "body": "#D2743A",
      "boosters": "#EEF2F7",
      "class": "measured"
    },
    "class": "measured",
    "model": "h3-22-launch",
    "model_names": [
      "H3-22"
    ]
  },
  {
    "id": "h3-30",
    "display": "H3-30",
    "match": {
      "full_name": [
        "H3-30"
      ]
    },
    "stands_for": "variant",
    "height_m": 57.0,
    "core_dia_m": 5.27,
    "taper": "tube",
    "top": {
      "kind": "fairing"
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 3,
      "pattern": "unknown"
    },
    "livery": {
      "body": "#D2743A",
      "class": "measured"
    },
    "class": "measured",
    "model": "h3-30-launch",
    "model_names": [
      "H3-30"
    ]
  },
  {
    "id": "sls",
    "display": "the Space Launch System",
    "match": {
      "family": [
        "Space Launch System"
      ]
    },
    "stands_for": "family",
    "height_m": 98.0,
    "core_dia_m": 8.4,
    "taper": "tube",
    "top": {
      "kind": "capsule_tower",
      "dia_m": 5.0
    },
    "boosters": {
      "shape": "solid_fat",
      "count": 2,
      "dia_m": 3.7,
      "len_m": 54.0
    },
    "engines": {
      "count": 4,
      "pattern": "quad"
    },
    "livery": {
      "body": "#D2743A",
      "boosters": "#EEF2F7",
      "class": "measured"
    },
    "class": "measured",
    "model": "sls-launch"
  },
  {
    "id": "new-glenn",
    "display": "New Glenn",
    "match": {
      "full_name": [
        "New Glenn"
      ],
      "family": [
        "New Glenn"
      ]
    },
    "stands_for": "variant",
    "height_m": 98.0,
    "core_dia_m": 7.0,
    "taper": "tube",
    "top": {
      "kind": "fairing"
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 7,
      "pattern": "unknown"
    },
    "livery": "unknown",
    "class": "measured",
    "model": "new-glenn-launch",
    "model_names": [
      "New Glenn"
    ]
  },
  {
    "id": "firefly-alpha",
    "display": "Firefly Alpha Block 2",
    "match": {
      "full_name": [
        "Firefly Alpha Block 2"
      ]
    },
    "stands_for": "variant",
    "height_m": 31.7,
    "core_dia_m": 2.2,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 2.2,
      "len_m": 5.0
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 4,
      "pattern": "quad"
    },
    "livery": {
      "body": "#EEF2F7",
      "class": "measured"
    },
    "class": "measured",
    "model": "firefly-alpha-launch",
    "model_names": [
      "Firefly Alpha Block 2"
    ]
  },
  {
    "id": "terran-r",
    "display": "Terran R",
    "match": {
      "full_name": [
        "Terran R"
      ],
      "family": [
        "Terran"
      ]
    },
    "stands_for": "variant",
    "height_m": 87.0,
    "core_dia_m": 5.4,
    "taper": "tube",
    "top": {
      "kind": "fairing"
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 13,
      "pattern": "unknown"
    },
    "livery": {
      "body": "#B8BFC4",
      "class": "measured"
    },
    "class": "measured",
    "model": "terran-r-launch",
    "model_names": [
      "Terran R"
    ]
  },
  {
    "id": "pslv-xl",
    "display": "PSLV XL",
    "match": {
      "full_name": [
        "PSLV XL",
        "PSLV-XL"
      ]
    },
    "stands_for": "variant",
    "height_m": 44.0,
    "core_dia_m": 2.8,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 3.2
    },
    "boosters": {
      "shape": "solid_slim",
      "count": 6,
      "dia_m": 1.0,
      "len_m": 13.5
    },
    "engines": {
      "count": 1,
      "pattern": "single"
    },
    "livery": {
      "body": "#EEF0F1",
      "class": "measured"
    },
    "class": "measured",
    "model": "pslv-xl-launch",
    "model_names": [
      "PSLV XL",
      "PSLV-XL"
    ]
  },
  {
    "id": "pslv",
    "display": "a PSLV",
    "match": {
      "family": [
        "PSLV"
      ]
    },
    "stands_for": "family",
    "height_m": 44.0,
    "core_dia_m": 2.8,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 3.2
    },
    "boosters": {
      "shape": "solid_slim",
      "count": 6,
      "dia_m": 1.0,
      "len_m": 12.0
    },
    "engines": {
      "count": 1,
      "pattern": "single"
    },
    "livery": "unknown",
    "class": "measured",
    "model_as": "pslv-xl"
  },
  {
    "id": "pslv-ca",
    "display": "PSLV-CA",
    "match": {
      "full_name": [
        "PSLV-CA"
      ]
    },
    "stands_for": "variant",
    "height_m": 44.0,
    "core_dia_m": 2.8,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 3.2
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 1,
      "pattern": "single"
    },
    "livery": {
      "body": "#EEF0F1",
      "class": "measured"
    },
    "class": "measured",
    "model": "pslv-ca-launch",
    "model_names": [
      "PSLV-CA"
    ]
  },
  {
    "id": "gslv-mk2",
    "display": "GSLV Mk II",
    "match": {
      "full_name": [
        "GSLV Mk. II"
      ]
    },
    "stands_for": "variant",
    "height_m": 49.13,
    "core_dia_m": 2.8,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 3.4
    },
    "boosters": {
      "shape": "liquid_cylindrical",
      "count": 4,
      "dia_m": 2.1
    },
    "engines": {
      "count": 1,
      "pattern": "single"
    },
    "livery": {
      "body": "#EEF0F1",
      "class": "measured"
    },
    "class": "measured",
    "model": "gslv-mk2-launch",
    "model_names": [
      "GSLV Mk. II"
    ]
  },
  {
    "id": "lvm3",
    "display": "LVM3",
    "match": {
      "full_name": [
        "Launch Vehicle Mark-3 (GSLV Mk III)"
      ]
    },
    "stands_for": "variant",
    "height_m": 43.43,
    "core_dia_m": 4.0,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 5.0,
      "len_m": 10.75
    },
    "boosters": {
      "shape": "solid_fat",
      "count": 2,
      "dia_m": 3.2,
      "len_m": 25.0
    },
    "engines": {
      "count": 2,
      "pattern": "twin"
    },
    "livery": {
      "body": "#EEF0F1",
      "class": "measured"
    },
    "class": "measured",
    "model": "lvm3-launch",
    "model_names": [
      "Launch Vehicle Mark-3 (GSLV Mk III)"
    ]
  },
  {
    "id": "long-march-2d",
    "display": "Long March 2D",
    "match": {
      "full_name": [
        "Long March 2D/YZ-3",
        "Long March 2D"
      ]
    },
    "stands_for": "variant",
    "height_m": 41.056,
    "core_dia_m": 3.35,
    "taper": "tube",
    "top": {
      "kind": "fairing"
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 4,
      "pattern": "unknown"
    },
    "stage1_len_m": 27.91,
    "livery": "unknown",
    "class": "measured",
    "model": "long-march-2d-launch",
    "model_names": [
      "Long March 2D"
    ]
  },
  {
    "id": "long-march-2c",
    "display": "Long March 2C",
    "match": {
      "full_name": [
        "Long March 2C"
      ]
    },
    "stands_for": "variant",
    "height_m": 42.0,
    "core_dia_m": 3.35,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 3.35
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 4,
      "pattern": "quad"
    },
    "stage1_len_m": 25.72,
    "livery": {
      "body": "#EEF0F1",
      "class": "measured"
    },
    "class": "measured",
    "model": "long-march-2c-launch",
    "model_names": [
      "Long March 2C"
    ]
  },
  {
    "id": "long-march-3b",
    "display": "Long March 3B/E",
    "match": {
      "full_name": [
        "Long March 3B/E"
      ]
    },
    "stands_for": "variant",
    "height_m": 56.3,
    "core_dia_m": 3.35,
    "taper": "tube",
    "top": {
      "kind": "fairing"
    },
    "boosters": {
      "shape": "liquid_conical",
      "count": 4,
      "dia_m": 2.25,
      "len_m": 16.1
    },
    "engines": {
      "count": 4,
      "pattern": "quad"
    },
    "stage1_len_m": 24.76,
    "livery": {
      "body": "#EEF0F1",
      "class": "measured"
    },
    "class": "measured",
    "model": "long-march-3b-launch",
    "model_names": [
      "Long March 3B/E"
    ]
  },
  {
    "id": "long-march-4b",
    "display": "Long March 4B",
    "match": {
      "full_name": [
        "Long March 4B"
      ]
    },
    "stands_for": "variant",
    "height_m": 44.1,
    "core_dia_m": 3.35,
    "taper": "tube",
    "top": {
      "kind": "fairing"
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 4,
      "pattern": "quad"
    },
    "stage1_len_m": 27.91,
    "livery": {
      "body": "#EEF0F1",
      "class": "measured"
    },
    "class": "measured",
    "model": "long-march-4b-launch",
    "model_names": [
      "Long March 4B"
    ]
  },
  {
    "id": "long-march-6a",
    "display": "Long March 6A",
    "match": {
      "full_name": [
        "Long March 6A"
      ]
    },
    "stands_for": "variant",
    "height_m": 50.0,
    "core_dia_m": 3.35,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 4.2
    },
    "boosters": {
      "shape": "solid_slim",
      "count": 4,
      "dia_m": 2.0,
      "len_m": 15.1
    },
    "engines": {
      "count": 2,
      "pattern": "twin"
    },
    "stage1_len_m": 30.5,
    "livery": {
      "body": "#EEF0F1",
      "class": "measured"
    },
    "class": "measured",
    "model": "long-march-6a-launch",
    "model_names": [
      "Long March 6A"
    ]
  },
  {
    "id": "long-march-6c",
    "display": "Long March 6C",
    "match": {
      "full_name": [
        "Long March 6C"
      ]
    },
    "stands_for": "variant",
    "height_m": 43.0,
    "core_dia_m": 3.35,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 3.35
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 2,
      "pattern": "twin"
    },
    "livery": {
      "body": "#EEF0F1",
      "class": "measured"
    },
    "class": "measured",
    "model": "long-march-6c-launch",
    "model_names": [
      "Long March 6C"
    ]
  },
  {
    "id": "long-march-12",
    "display": "Long March 12",
    "match": {
      "full_name": [
        "Long March 12"
      ]
    },
    "stands_for": "variant",
    "height_m": 62.0,
    "core_dia_m": 3.8,
    "taper": "hammerhead",
    "top": {
      "kind": "fairing",
      "dia_m": 5.2
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 4,
      "pattern": "quad"
    },
    "livery": {
      "body": "#EEF0F1",
      "class": "measured"
    },
    "class": "measured",
    "model": "long-march-12-launch",
    "model_names": [
      "Long March 12"
    ]
  },
  {
    "id": "long-march-2f",
    "display": "Long March 2F",
    "match": {
      "full_name": [
        "Long March 2F/G"
      ]
    },
    "stands_for": "variant",
    "height_m": 58.34,
    "core_dia_m": 3.35,
    "taper": "tube",
    "top": {
      "kind": "capsule_tower"
    },
    "boosters": {
      "shape": "liquid_cylindrical",
      "count": 4,
      "dia_m": 2.25,
      "len_m": 15.33
    },
    "engines": {
      "count": 4,
      "pattern": "quad"
    },
    "livery": {
      "body": "#EEF0F1",
      "class": "measured"
    },
    "class": "measured",
    "model": "long-march-2f-launch",
    "model_names": [
      "Long March 2F/G"
    ]
  },
  {
    "id": "long-march-5",
    "display": "Long March 5",
    "match": {
      "full_name": [
        "Long March 5"
      ]
    },
    "stands_for": "variant",
    "height_m": 56.97,
    "core_dia_m": 5.0,
    "taper": "tube",
    "top": {
      "kind": "fairing"
    },
    "boosters": {
      "shape": "liquid_cylindrical",
      "count": 4,
      "dia_m": 3.35,
      "len_m": 27.6
    },
    "engines": {
      "count": 2,
      "pattern": "twin"
    },
    "stage1_len_m": 33.16,
    "livery": "unknown",
    "class": "measured",
    "model": "long-march-5-launch",
    "model_names": [
      "Long March 5"
    ]
  },
  {
    "id": "long-march-5b",
    "display": "Long March 5B",
    "match": {
      "full_name": [
        "Long March 5B"
      ]
    },
    "stands_for": "variant",
    "height_m": 53.66,
    "core_dia_m": 5.0,
    "taper": "tube",
    "top": {
      "kind": "fairing"
    },
    "boosters": {
      "shape": "liquid_cylindrical",
      "count": 4,
      "dia_m": 3.35,
      "len_m": 27.6
    },
    "engines": {
      "count": 2,
      "pattern": "twin"
    },
    "livery": {
      "body": "#EEF0F1",
      "boosters": "#EEF0F1",
      "class": "measured"
    },
    "class": "measured",
    "model": "long-march-5b-launch",
    "model_names": [
      "Long March 5B"
    ]
  },
  {
    "id": "long-march-8a",
    "display": "Long March 8A",
    "match": {
      "full_name": [
        "Long March 8A"
      ],
      "family": [
        "Long March 8"
      ]
    },
    "stands_for": "variant",
    "height_m": 50.5,
    "core_dia_m": 3.35,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 5.2
    },
    "boosters": {
      "shape": "liquid_cylindrical",
      "count": 2,
      "dia_m": 2.25,
      "len_m": 26.9
    },
    "engines": {
      "count": 2,
      "pattern": "twin"
    },
    "livery": {
      "body": "#EEF0F1",
      "class": "measured"
    },
    "class": "measured",
    "model": "long-march-8a-launch",
    "model_names": [
      "Long March 8A"
    ]
  },
  {
    "id": "long-march-10",
    "display": "Long March 10",
    "match": {
      "full_name": [
        "Long March 10"
      ]
    },
    "stands_for": "variant",
    "height_m": 92.5,
    "core_dia_m": 5.0,
    "taper": "tube",
    "top": {
      "kind": "capsule_tower",
      "dia_m": 5.0
    },
    "boosters": {
      "shape": "liquid_core_clone",
      "count": 2,
      "dia_m": 5.0
    },
    "engines": {
      "count": 7,
      "pattern": "unknown"
    },
    "livery": {
      "body": "#EEF0F1",
      "class": "measured"
    },
    "class": "measured",
    "model": "long-march-10-launch",
    "model_names": [
      "Long March 10"
    ]
  },
  {
    "id": "long-march-12a",
    "display": "Long March 12A",
    "match": {
      "full_name": [
        "Long March 12A"
      ],
      "family": [
        "Long March 12"
      ]
    },
    "stands_for": "variant",
    "height_m": 69.0,
    "core_dia_m": 3.8,
    "taper": "hammerhead",
    "top": {
      "kind": "fairing",
      "dia_m": 4.2
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 7,
      "pattern": "unknown"
    },
    "livery": {
      "body": "#EEF0F1",
      "class": "measured"
    },
    "disputed_height": "Wikipedia about 69 m with the 4.2 m fairing; SpaceNews 70.4 m",
    "class": "measured",
    "model": "long-march-12a-launch",
    "model_names": [
      "Long March 12A"
    ]
  },
  {
    "id": "nuri",
    "display": "Nuri",
    "match": {
      "full_name": [
        "KSLV-2 Nuri"
      ],
      "family": [
        "KSLV"
      ]
    },
    "stands_for": "variant",
    "height_m": 47.2,
    "core_dia_m": 3.5,
    "taper": "stepped",
    "sections": [
      {
        "dia_m": 3.5
      },
      {
        "dia_m": 2.6
      }
    ],
    "top": {
      "kind": "fairing"
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 4,
      "pattern": "unknown"
    },
    "livery": {
      "body": "#EEF0F1",
      "class": "measured"
    },
    "class": "measured",
    "model": "nuri-launch",
    "model_names": [
      "KSLV-2 Nuri"
    ]
  },
  {
    "id": "themis",
    "display": "the Themis demonstrator",
    "match": {
      "full_name": [
        "Themis Demonstrator"
      ]
    },
    "stands_for": "variant",
    "height_m": 28.0,
    "core_dia_m": 3.5,
    "taper": "tube",
    "top": {
      "kind": "none"
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 1,
      "pattern": "single"
    },
    "livery": {
      "body": "#C4C8CC",
      "class": "measured"
    },
    "disputed_height": "ESA 28 m; ArianeGroup 30 m standing on its legs",
    "class": "measured",
    "model": "themis-launch",
    "model_names": [
      "Themis Demonstrator"
    ]
  },
  {
    "id": "hanbit-nano",
    "display": "HANBIT-Nano",
    "match": {
      "full_name": [
        "HANBIT-Nano"
      ],
      "family": [
        "HANBIT"
      ]
    },
    "stands_for": "variant",
    "height_m": 21.8,
    "core_dia_m": 1.4,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 1.4
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 1,
      "pattern": "single"
    },
    "livery": {
      "body": "#E8EAEC",
      "class": "measured"
    },
    "class": "measured",
    "model": "hanbit-nano-launch",
    "model_names": [
      "HANBIT-Nano"
    ]
  },
  {
    "id": "angara-12",
    "display": "Angara 1.2",
    "match": {
      "full_name": [
        "Angara 1.2"
      ],
      "family": [
        "Angara 1.2",
        "Angara"
      ]
    },
    "stands_for": "variant",
    "height_m": 41.5,
    "core_dia_m": 2.9,
    "taper": "tube",
    "top": {
      "kind": "fairing"
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 1,
      "pattern": "single"
    },
    "livery": {
      "body": "#EEF0F1",
      "class": "measured"
    },
    "class": "measured",
    "model": "angara-12-launch",
    "model_names": [
      "Angara 1.2"
    ]
  },
  {
    "id": "minotaur-iv",
    "display": "Minotaur IV",
    "match": {
      "full_name": [
        "Minotaur IV"
      ],
      "family": [
        "Minotaur"
      ]
    },
    "stands_for": "variant",
    "height_m": 23.88,
    "core_dia_m": 2.34,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 2.34
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 1,
      "pattern": "single"
    },
    "livery": {
      "body": "#EEF0F1",
      "class": "measured"
    },
    "class": "measured",
    "model": "minotaur-iv-launch",
    "model_names": [
      "Minotaur IV"
    ]
  },
  {
    "id": "delta-iv-heavy",
    "display": "Delta IV Heavy",
    "match": {
      "full_name": [
        "Delta IV Heavy"
      ]
    },
    "stands_for": "variant",
    "height_m": 70.7,
    "core_dia_m": 5.1,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 5.0,
      "len_m": 12.0
    },
    "boosters": {
      "shape": "liquid_core_clone",
      "count": 2,
      "dia_m": 5.1,
      "len_m": 40.8
    },
    "engines": {
      "count": 1,
      "pattern": "single"
    },
    "livery": {
      "body": "#C96A2E",
      "class": "measured"
    },
    "class": "measured",
    "model": "delta-iv-heavy-launch",
    "model_names": [
      "Delta IV Heavy"
    ]
  },
  {
    "id": "proton-m",
    "display": "Proton-M",
    "match": {
      "full_name": [
        "Proton-M"
      ]
    },
    "stands_for": "variant",
    "height_m": 58.2,
    "core_dia_m": 4.1,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 4.35
    },
    "boosters": {
      "shape": "flared_base",
      "count": 6,
      "dia_m": 1.65
    },
    "engines": {
      "count": 6,
      "pattern": "ring"
    },
    "livery": {
      "body": "#C3C8CE",
      "class": "measured"
    },
    "class": "inferred",
    "model": "proton-m-launch",
    "model_names": [
      "Proton-M"
    ]
  },
  {
    "id": "angara-a5",
    "display": "Angara A5",
    "match": {
      "full_name": [
        "Angara A5"
      ]
    },
    "stands_for": "variant",
    "height_m": 55.4,
    "core_dia_m": 2.9,
    "taper": "tube",
    "top": {
      "kind": "fairing"
    },
    "boosters": {
      "shape": "liquid_core_clone",
      "count": 4,
      "dia_m": 2.9
    },
    "engines": {
      "count": 1,
      "pattern": "single"
    },
    "livery": {
      "body": "#EEF0F1",
      "class": "measured"
    },
    "class": "measured",
    "model": "angara-a5-launch",
    "model_names": [
      "Angara A5"
    ]
  },
  {
    "id": "kuaizhou-11",
    "display": "Kuaizhou-11",
    "match": {
      "full_name": [
        "Kuaizhou 11",
        "Kuaizhou-11"
      ]
    },
    "stands_for": "variant",
    "height_m": 25.0,
    "core_dia_m": 2.2,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 2.2
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 1,
      "pattern": "single"
    },
    "livery": {
      "body": "#EEF0F1",
      "class": "measured"
    },
    "class": "measured",
    "model": "kuaizhou-11-launch",
    "model_names": [
      "Kuaizhou 11",
      "Kuaizhou-11"
    ]
  },
  {
    "id": "ceres-1",
    "display": "Ceres-1",
    "match": {
      "full_name": [
        "Ceres-1"
      ]
    },
    "stands_for": "variant",
    "height_m": 20.0,
    "core_dia_m": 1.4,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 1.4
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 1,
      "pattern": "single"
    },
    "livery": {
      "body": "#EEF0F1",
      "class": "measured"
    },
    "disputed_height": "Wikipedia Ceres-1's infobox 20 m; its lead and the Galactic Energy article about 19 m",
    "class": "measured",
    "model": "ceres-1-launch",
    "model_names": [
      "Ceres-1"
    ]
  },
  {
    "id": "zhuque-2",
    "display": "Zhuque-2",
    "match": {
      "full_name": [
        "Zhuque-2"
      ]
    },
    "stands_for": "variant",
    "height_m": 49.5,
    "core_dia_m": 3.35,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 3.35
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 4,
      "pattern": "unknown"
    },
    "livery": {
      "body": "#EEF0F1",
      "class": "measured"
    },
    "class": "measured",
    "model": "zhuque-2-launch",
    "model_names": [
      "Zhuque-2"
    ]
  },
  {
    "id": "zhuque-2e",
    "display": "Zhuque-2E",
    "match": {
      "full_name": [
        "Zhuque-2E"
      ]
    },
    "stands_for": "variant",
    "height_m": 55.9,
    "core_dia_m": 3.35,
    "taper": "hammerhead",
    "top": {
      "kind": "fairing",
      "dia_m": 4.2
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 4,
      "pattern": "unknown"
    },
    "livery": {
      "body": "#EEF0F1",
      "class": "measured"
    },
    "class": "measured",
    "model": "zhuque-2e-launch",
    "model_names": [
      "Zhuque-2E"
    ]
  },
  {
    "id": "gravity-1",
    "display": "Gravity-1",
    "match": {
      "full_name": [
        "Gravity-1"
      ]
    },
    "stands_for": "variant",
    "height_m": 29.4,
    "core_dia_m": 2.65,
    "taper": "hammerhead",
    "top": {
      "kind": "fairing",
      "dia_m": 4.2
    },
    "boosters": {
      "shape": "solid_clustered",
      "count": 4,
      "dia_m": 1.4
    },
    "engines": {
      "count": 1,
      "pattern": "single"
    },
    "livery": {
      "body": "#EEF0F1",
      "class": "measured"
    },
    "class": "inferred",
    "model": "gravity-1-launch",
    "model_names": [
      "Gravity-1"
    ]
  },
  {
    "id": "gravity-2",
    "display": "Gravity-2",
    "match": {
      "full_name": [
        "Gravity-2"
      ]
    },
    "stands_for": "variant",
    "height_m": 70,
    "core_dia_m": 4.2,
    "taper": "hammerhead",
    "top": {
      "kind": "fairing",
      "dia_m": 5.2
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 9,
      "pattern": "unknown"
    },
    "livery": {
      "body": "#EEF0F1",
      "class": "measured"
    },
    "class": "measured",
    "model": "gravity-2-launch",
    "model_names": [
      "Gravity-2"
    ]
  },
  {
    "id": "kinetica-1",
    "display": "Kinetica-1",
    "match": {
      "full_name": [
        "Kinetica-1"
      ]
    },
    "stands_for": "variant",
    "height_m": 29.7,
    "core_dia_m": 2.65,
    "taper": "tube",
    "top": {
      "kind": "fairing"
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 1,
      "pattern": "single"
    },
    "livery": {
      "body": "#EEF0F1",
      "class": "measured"
    },
    "class": "measured",
    "model": "kinetica-1-launch",
    "model_names": [
      "Kinetica-1"
    ]
  },
  {
    "id": "kuaizhou-1a",
    "display": "Kuaizhou-1A",
    "match": {
      "full_name": [
        "Kuaizhou-1A",
        "Kuaizhou 1A"
      ]
    },
    "stands_for": "variant",
    "height_m": 19.4,
    "core_dia_m": 1.4,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 1.4
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 1,
      "pattern": "single"
    },
    "livery": {
      "body": "#EEF0F1",
      "class": "measured"
    },
    "class": "measured",
    "model": "kuaizhou-1a-launch",
    "model_names": [
      "Kuaizhou-1A",
      "Kuaizhou 1A"
    ]
  },
  {
    "id": "minotaur-i",
    "display": "Minotaur I",
    "match": {
      "full_name": [
        "Minotaur I"
      ]
    },
    "stands_for": "variant",
    "height_m": 19.21,
    "core_dia_m": 1.67,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 1.67
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 1,
      "pattern": "single"
    },
    "livery": {
      "body": "#6F7458",
      "class": "measured"
    },
    "class": "measured",
    "model": "minotaur-i-launch",
    "model_names": [
      "Minotaur I"
    ]
  },
  {
    "id": "orbex-prime",
    "display": "Orbex Prime",
    "match": {
      "full_name": [
        "Orbex Prime"
      ]
    },
    "stands_for": "variant",
    "height_m": 19.0,
    "core_dia_m": 1.45,
    "taper": "tube",
    "top": {
      "kind": "fairing"
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 6,
      "pattern": "unknown"
    },
    "livery": {
      "body": "#141414",
      "class": "measured"
    },
    "class": "measured",
    "model": "orbex-prime-launch",
    "model_names": [
      "Orbex Prime"
    ]
  },
  {
    "id": "skyrora-xl",
    "display": "Skyrora XL",
    "match": {
      "full_name": [
        "Skyrora XL"
      ]
    },
    "stands_for": "variant",
    "height_m": 22.7,
    "core_dia_m": 2.2,
    "taper": "tube",
    "top": {
      "kind": "fairing"
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 9,
      "pattern": "unknown"
    },
    "livery": {
      "body": "#E6EEF5",
      "class": "measured"
    },
    "class": "measured",
    "model": "skyrora-xl-launch",
    "model_names": [
      "Skyrora XL"
    ]
  },
  {
    "id": "rfa-one",
    "display": "RFA One",
    "match": {
      "full_name": [
        "RFA One"
      ]
    },
    "stands_for": "variant",
    "height_m": 30.0,
    "core_dia_m": 2.0,
    "taper": "tube",
    "top": {
      "kind": "fairing"
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 9,
      "pattern": "unknown"
    },
    "livery": {
      "body": "#B5ACA5",
      "class": "measured"
    },
    "class": "measured",
    "model": "rfa-one-launch",
    "model_names": [
      "RFA One"
    ]
  },
  {
    "id": "latitude-zephyr",
    "display": "Zephyr",
    "match": {
      "full_name": [
        "Zéphyr"
      ]
    },
    "stands_for": "variant",
    "height_m": 30.0,
    "core_dia_m": 2.0,
    "taper": "tube",
    "top": {
      "kind": "fairing"
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 7,
      "pattern": "unknown"
    },
    "livery": {
      "body": "#5A1424",
      "class": "measured"
    },
    "class": "measured",
    "model": "latitude-zephyr-launch",
    "model_names": [
      "Zéphyr"
    ]
  },
  {
    "id": "nebula-1",
    "display": "Nebula-1",
    "match": {
      "full_name": [
        "Nebula-1"
      ]
    },
    "stands_for": "variant",
    "height_m": 30.2,
    "core_dia_m": 3.35,
    "taper": "stepped",
    "sections": [
      {
        "dia_m": 3.35
      },
      {
        "dia_m": 2.25
      }
    ],
    "top": {
      "kind": "fairing"
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 9,
      "pattern": "unknown"
    },
    "livery": {
      "body": "#EEF0F1",
      "class": "measured"
    },
    "class": "measured",
    "model": "nebula-1-launch",
    "model_names": [
      "Nebula-1"
    ]
  },
  {
    "id": "maia",
    "display": "Maia",
    "match": {
      "full_name": [
        "Maia"
      ]
    },
    "stands_for": "variant",
    "height_m": 50.0,
    "core_dia_m": 3.5,
    "taper": "tube",
    "top": {
      "kind": "fairing"
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 3,
      "pattern": "unknown"
    },
    "livery": {
      "body": "#FFFFFF",
      "class": "measured"
    },
    "class": "measured",
    "model": "maia-launch",
    "model_names": [
      "Maia"
    ]
  },
  {
    "id": "miura-5",
    "display": "Miura 5",
    "match": {
      "full_name": [
        "Miura 5"
      ]
    },
    "stands_for": "variant",
    "height_m": 35.7,
    "core_dia_m": 2.0,
    "taper": "tube",
    "top": {
      "kind": "fairing"
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 5,
      "pattern": "unknown"
    },
    "stage1_len_m": 26.3,
    "livery": {
      "body": "#F4F4F2",
      "class": "measured"
    },
    "class": "measured",
    "model": "miura-5-launch",
    "model_names": [
      "Miura 5"
    ]
  },
  {
    "id": "epsilon-s",
    "display": "Epsilon S",
    "match": {
      "full_name": [
        "Epsilon S"
      ]
    },
    "stands_for": "variant",
    "height_m": 27.2,
    "core_dia_m": 2.5,
    "taper": "tube",
    "top": {
      "kind": "fairing"
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 1,
      "pattern": "single"
    },
    "livery": {
      "body": "#EEF0F1",
      "class": "measured"
    },
    "class": "inferred",
    "model": "epsilon-s-launch",
    "model_names": [
      "Epsilon S"
    ]
  },
  {
    "id": "sslv",
    "display": "SSLV",
    "match": {
      "full_name": [
        "SSLV"
      ]
    },
    "stands_for": "variant",
    "height_m": 34.0,
    "core_dia_m": 2.0,
    "taper": "tube",
    "top": {
      "kind": "fairing"
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 1,
      "pattern": "single"
    },
    "stage1_len_m": 22.5,
    "livery": {
      "body": "#EEF0F1",
      "class": "measured"
    },
    "class": "inferred",
    "model": "sslv-launch",
    "model_names": [
      "SSLV"
    ]
  },
  {
    "id": "hyperbola-3",
    "display": "Hyperbola-3",
    "match": {
      "full_name": [
        "Hyperbola-3"
      ]
    },
    "stands_for": "variant",
    "height_m": 77.8,
    "core_dia_m": 4.2,
    "taper": "hammerhead",
    "top": {
      "kind": "fairing",
      "dia_m": 5.2
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 9,
      "pattern": "unknown"
    },
    "livery": {
      "body": "#D9DADC",
      "class": "measured"
    },
    "disputed_height": "i-Space's own Products page, read 2026-12-22: 77.8 m; Launch Library 2 and Next Spaceflight 69.6 m; Wikipedia 69 m",
    "class": "measured",
    "model": "hyperbola-3-launch",
    "model_names": [
      "Hyperbola-3"
    ]
  },
  {
    "id": "eris-block-1",
    "display": "Eris Block 1",
    "match": {
      "full_name": [
        "Eris Block 1"
      ]
    },
    "stands_for": "variant",
    "height_m": 25.0,
    "core_dia_m": 2.0,
    "taper": "stepped",
    "sections": [
      {
        "dia_m": 2.0
      },
      {
        "dia_m": 1.5
      }
    ],
    "top": {
      "kind": "fairing",
      "dia_m": 1.5
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 4,
      "pattern": "quad"
    },
    "livery": {
      "body": "#ECEBE8",
      "class": "measured"
    },
    "class": "measured",
    "model": "eris-block-1-launch",
    "model_names": [
      "Eris Block 1"
    ]
  },
  {
    "id": "zero",
    "display": "ZERO",
    "match": {
      "full_name": [
        "ZERO"
      ]
    },
    "stands_for": "variant",
    "height_m": 32.0,
    "core_dia_m": 2.3,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 2.3,
      "len_m": 5.0
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 9,
      "pattern": "ring"
    },
    "livery": {
      "body": "#C9CBD1",
      "class": "measured"
    },
    "class": "measured",
    "model": "zero-launch",
    "model_names": [
      "ZERO"
    ]
  },
  {
    "id": "stoke-nova",
    "display": "Nova",
    "match": {
      "full_name": [
        "Nova"
      ]
    },
    "stands_for": "variant",
    "height_m": 40.2,
    "core_dia_m": 3.81,
    "taper": "tapered",
    "top": {
      "kind": "fairing"
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 7,
      "pattern": "ring"
    },
    "livery": {
      "body": "#B4B8BC",
      "class": "measured"
    },
    "class": "measured",
    "model": "stoke-nova-launch",
    "model_names": [
      "Nova"
    ]
  },
  {
    "id": "long-march-10a",
    "display": "Long March 10A",
    "match": {
      "full_name": [
        "Long March 10A"
      ]
    },
    "stands_for": "variant",
    "height_m": 67.4,
    "core_dia_m": 5.0,
    "taper": "tube",
    "top": {
      "kind": "capsule_tower"
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 7,
      "pattern": "ring"
    },
    "livery": {
      "body": "#EEEEEE",
      "class": "measured"
    },
    "class": "measured",
    "model": "long-march-10a-launch",
    "model_names": [
      "Long March 10A"
    ]
  },
  {
    "id": "astra-rocket-4",
    "display": "Astra Rocket 4",
    "match": {
      "full_name": [
        "Astra Rocket 4"
      ]
    },
    "stands_for": "variant",
    "height_m": 18.9,
    "core_dia_m": 1.8,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 1.7
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 2,
      "pattern": "twin"
    },
    "livery": {
      "body": "#B1AEA8",
      "class": "measured"
    },
    "class": "measured",
    "model": "astra-rocket-4-launch",
    "model_names": [
      "Astra Rocket 4"
    ]
  },
  {
    "id": "gaganyaan-tv-d1",
    "display": "the Gaganyaan abort-test booster",
    "match": {
      "full_name": [
        "Gaganyaan Abort Test Booster"
      ]
    },
    "stands_for": "variant",
    "height_m": 34.954,
    "core_dia_m": 2.1,
    "taper": "tube",
    "top": {
      "kind": "capsule_tower",
      "dia_m": 4.05
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 1,
      "pattern": "single"
    },
    "livery": {
      "body": "#E8E5DE",
      "class": "measured"
    },
    "class": "measured",
    "model": "gaganyaan-tv-d1-launch",
    "model_names": [
      "Gaganyaan Abort Test Booster"
    ]
  },
  {
    "id": "callisto",
    "display": "Callisto",
    "match": {
      "full_name": [
        "Callisto"
      ]
    },
    "stands_for": "variant",
    "height_m": 13.5,
    "core_dia_m": 1.1,
    "taper": "tube",
    "top": {
      "kind": "none"
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 1,
      "pattern": "single"
    },
    "livery": {
      "body": "#EDEDED",
      "class": "measured"
    },
    "class": "measured",
    "model": "callisto-launch",
    "model_names": [
      "Callisto"
    ]
  },
  {
    "id": "hyimpulse-sl1",
    "display": "SL1",
    "match": {
      "full_name": [
        "SL1"
      ]
    },
    "stands_for": "variant",
    "height_m": 33.0,
    "core_dia_m": 2.2,
    "taper": "tube",
    "top": {
      "kind": "fairing"
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 8,
      "pattern": "unknown"
    },
    "livery": {
      "body": "#EFEFEF",
      "class": "measured"
    },
    "class": "measured",
    "model": "hyimpulse-sl1-launch",
    "model_names": [
      "SL1"
    ]
  },
  {
    "id": "smart-dragon-3",
    "display": "Smart Dragon 3",
    "match": {
      "full_name": [
        "Smart Dragon 3"
      ],
      "family": [
        "Smart Dragon"
      ]
    },
    "stands_for": "variant",
    "height_m": 31.0,
    "core_dia_m": 2.65,
    "taper": "hammerhead",
    "top": {
      "kind": "fairing",
      "dia_m": 3.35
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 1,
      "pattern": "single"
    },
    "livery": {
      "body": "#EEF0F1",
      "class": "measured"
    },
    "class": "measured",
    "model": "jielong-3-launch",
    "model_names": [
      "Smart Dragon 3"
    ]
  },
  {
    "id": "kairos",
    "display": "KAIROS",
    "match": {
      "full_name": [
        "Kii-based Advanced & Instant ROcket System"
      ]
    },
    "stands_for": "variant",
    "height_m": 18.0,
    "core_dia_m": 1.35,
    "taper": "hammerhead",
    "top": {
      "kind": "fairing",
      "dia_m": 1.5
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 1,
      "pattern": "single"
    },
    "livery": {
      "body": "#EEF0F1",
      "class": "measured"
    },
    "class": "measured",
    "model": "kairos-launch",
    "model_names": [
      "Kii-based Advanced & Instant ROcket System"
    ]
  },
  {
    "id": "small-commercial-orbital",
    "display": "a small commercial launcher",
    "match": {
      "provider": [
        "Orbex",
        "Skyrora",
        "HyImpulse",
        "Latitude",
        "Gilmour Space Technologies",
        "Rocket Factory Augsburg",
        "Interstellar Technologies",
        "Agency for Defense Development"
      ]
    },
    "stands_for": "family",
    "height_m": 20.0,
    "core_dia_m": 1.5,
    "taper": "tube",
    "top": {
      "kind": "fairing",
      "dia_m": 1.5
    },
    "boosters": {
      "shape": "none",
      "count": 0
    },
    "engines": {
      "count": 1,
      "pattern": "unknown"
    },
    "livery": "unknown",
    "class": "inferred",
    "model": "small-launcher-form-launch"
  }
];
