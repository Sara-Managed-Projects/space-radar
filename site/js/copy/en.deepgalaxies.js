// The words of the galaxies and the Bullet Cluster read off their photographs (scene/deep/photogalaxy.js, 2026-11-30).
// Added to the same `COPY` object and imported by that lazy module only, as copy/en.deepdata.js is. Drafted in every language.
import { COPY } from './en.js';
import { HOOK } from './lang.js';
const KEYS_BEFORE = HOOK.localise ? new Set(Object.keys(COPY)) : null;

Object.assign(COPY, {
  "deepPhotoGalaxies": {
    "card": {
      "m82": "Drawn from a real photograph: its light, its colours and its places on the sky are the photograph’s. How deep it goes is Space Radar’s model. Not yet reviewed by an astronomer.",
      "cartwheel": "Drawn from a real photograph: its light, its colours and its places on the sky are the photograph’s. How deep it goes is Space Radar’s model. Not yet reviewed by an astronomer.",
      "hoag": "Drawn from a real photograph: its light, its colours and its places on the sky are the photograph’s. How deep it goes is Space Radar’s model. Not yet reviewed by an astronomer.",
      "ngc4565": "Drawn from a real photograph: its light, its colours and its places on the sky are the photograph’s. How deep it goes is Space Radar’s model. Not yet reviewed by an astronomer.",
      "bullet-cluster": "Drawn from a real photograph: its light, its colours and its places on the sky are the photograph’s. How deep it goes is Space Radar’s model. Not yet reviewed by an astronomer."
    },
    "rows": {
      "dso-m82": [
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
          "NASA, ESA and the Hubble Heritage Team (STScI/AURA) · public domain"
        ],
        [
          "Review",
          "This drawing has not yet been reviewed by an astronomer."
        ]
      ],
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
      ]
    }
  },
});

// The sections this file added, in the visitor's language when a translation has them (copy/lang.js, as en.later.js does).
if (HOOK.localise) HOOK.localise({ COPY }, Object.keys(COPY).filter((k) => !KEYS_BEFORE.has(k)));
