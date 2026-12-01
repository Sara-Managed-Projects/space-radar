// The words of the galaxies, the Bullet Cluster, El Gordo (and the Radcliffe Wave) read off their photographs (scene/deep/photogalaxy.js, 2026-11-30).
// Added to the same `COPY` object and imported by that lazy module only, as copy/en.deepdata.js is. Drafted in every language.
import { COPY } from './en.js';
import { HOOK } from './lang.js';
const KEYS_BEFORE = HOOK.localise ? new Set(Object.keys(COPY)) : null;

Object.assign(COPY, {
  "deepPhotoGalaxies": {
    "card": {
      "cartwheel": "Drawn from a real photograph: its light, its colours and its places on the sky are the photograph’s. How deep it goes is Space Radar’s model. Not yet reviewed by an astronomer.",
      "hoag": "Drawn from a real photograph: its light, its colours and its places on the sky are the photograph’s. How deep it goes is Space Radar’s model. Not yet reviewed by an astronomer.",
      "ngc4565": "Drawn from a real photograph: its light, its colours and its places on the sky are the photograph’s. How deep it goes is Space Radar’s model. Not yet reviewed by an astronomer.",
      "bullet-cluster": "Drawn from a real photograph: its light, its colours and its places on the sky are the photograph’s. How deep it goes is Space Radar’s model. Not yet reviewed by an astronomer.",
      "m82": "Drawn from two real photographs, Hubble’s and Webb’s. Off Earth’s view the disc and how deep the wind goes are Space Radar’s model. Not yet reviewed by an astronomer.",
      "el-gordo": "Drawn from Webb’s photograph of its galaxies and Chandra’s X-ray picture of its gas. How deep it goes is Space Radar’s model. Not yet reviewed by an astronomer.",
      "radcliffe-wave": "Drawn from measured places of clouds and young clusters. The gas between them and the colours are Space Radar’s illustration. Not yet reviewed by an astronomer."
    },
    "rows": {
      "dso-cartwheel-galaxy": [
        [
          "The light",
          "From the photograph, with its stars taken out: every point’s place on the sky, colour and brightness."
        ],
        [
          "The depth",
          "Modelled. A photograph has no depth: Space Radar placed the points on a shape suggested by published studies. Turned away from Earth’s view, it is our best picture, not a measurement."
        ],
        [
          "The photograph",
          "NASA, ESA, CSA, STScI · public domain"
        ],
        [
          "Review",
          "This drawing has not yet been reviewed by an astronomer."
        ]
      ],
      "dso-hoags-object": [
        [
          "The light",
          "From the photograph, with its stars taken out: every point’s place on the sky, colour and brightness."
        ],
        [
          "The depth",
          "Modelled. A photograph has no depth: Space Radar placed the points on a shape suggested by published studies. Turned away from Earth’s view, it is our best picture, not a measurement."
        ],
        [
          "The photograph",
          "NASA and The Hubble Heritage Team (STScI/AURA) · public domain"
        ],
        [
          "Review",
          "This drawing has not yet been reviewed by an astronomer."
        ]
      ],
      "dso-needle-galaxy": [
        [
          "The light",
          "From the photograph, with its stars taken out: every point’s place on the sky, colour and brightness."
        ],
        [
          "The depth",
          "Modelled. A photograph has no depth: Space Radar placed the points on a shape suggested by published studies. Turned away from Earth’s view, it is our best picture, not a measurement."
        ],
        [
          "The photograph",
          "KPNO/NOIRLab/NSF/AURA/Bruce Hugo and Leslie Gaul/Adam Block · CC BY 4.0"
        ],
        [
          "Review",
          "This drawing has not yet been reviewed by an astronomer."
        ]
      ],
      "exotic-cl-bullet-cluster": [
        [
          "The light",
          "From the photograph, with its stars taken out: every point’s place on the sky, colour and brightness."
        ],
        [
          "The depth",
          "Modelled. A photograph has no depth: Space Radar placed the points on a shape suggested by published studies. Turned away from Earth’s view, it is our best picture, not a measurement."
        ],
        [
          "The gas",
          "From Chandra’s X-ray picture. X-rays have no colour for the eye: the pink is a false colour."
        ],
        [
          "Dark matter",
          "Not drawn. It gives no light: astronomers infer it from how it bends the light of galaxies behind."
        ],
        [
          "The photograph",
          "NASA, ESA, CSA, STScI, J. Jee, S. Cha, K. Finner · CC BY 4.0; NASA/CXC/CfA/M. Markevitch et al."
        ],
        [
          "Review",
          "This drawing has not yet been reviewed by an astronomer."
        ]
      ],
      "dso-m82": [
        [
          "The light",
          "Measured: on Earth’s line of sight, every point’s place, colour and brightness is the photographs’, with the bright stars taken out."
        ],
        [
          "The wind",
          "Gas and dust blown out of the core. Hubble’s hydrogen light and Webb’s infrared glow of dust, drawn together in red: a false colour."
        ],
        [
          "The depth",
          "Modelled. The wind’s threads lie on a hollow double cone, and off Earth’s view the disc is a model with the published tilt, bar and arms. Its dust lanes and knots are ours, after Hubble’s picture."
        ],
        [
          "The photograph",
          "NASA, ESA and The Hubble Heritage Team (STScI/AURA) · public domain; NASA, ESA, CSA, A. Smercina (STScI), T. Williams (University of Manchester), A. Pagan (STScI) · CC BY 4.0"
        ],
        [
          "Review",
          "This drawing has not yet been reviewed by an astronomer."
        ]
      ],
      "exotic-cl-el-gordo": [
        [
          "The light",
          "Measured: the place, colour and brightness of the galaxies, from Webb’s picture, made a little warmer. Which belong to the cluster is judged by colour and shape, not by a redshift each."
        ],
        [
          "The depth",
          "Modelled: every galaxy stands at a depth drawn at random inside its cluster, and the gas is as deep as it is wide."
        ],
        [
          "The gas",
          "From Chandra’s X-ray picture, shaped like a comet. X-rays have no colour for the eye: the blue is a false colour."
        ],
        [
          "Not drawn",
          "The red arcs in Webb’s picture are galaxies far behind, bent by the cluster’s gravity. They are left out, as are the stars and the galaxies in front. Nor is the dark matter drawn: it gives no light."
        ],
        [
          "The photograph",
          "NASA, ESA, CSA, J. Diego, B. Frye, P. Kamieneski, T. Carleton, R. Windhorst, A. Pagan, J. Summers, J. D’Silva, A. Koekemoer, A. Robotham · CC BY 4.0; NASA/CXC/Rutgers/J. Hughes et al."
        ],
        [
          "Review",
          "This drawing has not yet been reviewed by an astronomer."
        ]
      ],
      "dso-radcliffe-wave": [
        [
          "Measured",
          "128 sightlines to clouds, 54 to the thin gas between them and 89 young star clusters, each at the distance its stars give (Zucker and others 2020; Alves and others 2020; Konietzka and others 2024)."
        ],
        [
          "Modelled",
          "The curve the gas follows is the published best fit: about 9 000 light-years long, rising and dipping some 500 light-years through the Milky Way’s plane."
        ],
        [
          "Illustration",
          "Every strand of gas along that curve, how thick it looks, and the colours: warm for the clouds, blue for thin gas. It is not a photograph, and the eye would see almost none of it."
        ],
        [
          "Beside it",
          "The dust round the Sun comes from another map of the same clouds (Edenhofer and others 2024), on the same axes."
        ],
        [
          "Review",
          "This drawing has not yet been reviewed by an astronomer."
        ]
      ]
    }
  },
});

// The sections this file added, in the visitor's language when a translation has them (copy/lang.js, as en.later.js does).
if (HOOK.localise) HOOK.localise({ COPY }, Object.keys(COPY).filter((k) => !KEYS_BEFORE.has(k)));
