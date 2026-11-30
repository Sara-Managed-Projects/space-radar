// The words of the deep-space objects built from published 3D data (the deep-space review of 2026-11-16): the
// Homunculus Nebula round Eta Carinae (scene/deep/homunculus.js), Cassiopeia A (scene/deep/casa.js), SN 1987A's rings
// (scene/deep/sn1987a.js), the Vela pulsar wind nebula (scene/deep/vela.js) and the Cat's Eye (scene/deep/catseye.js).
// ADDED TO THE SAME `COPY` OBJECT as copy/en.later.js's sections, and imported by those lazy modules only: a first visit
// does not fetch them. ui/cardfacts.js honestyClause reads `card[heroId]` from the hero's own block, and its rows from
// `COPY[heroCopy].rows[recordId]` once the hero has drawn. Drafted in every language (copy/<code>.js).
import { COPY } from './en.js';
import { HOOK } from './lang.js';
const KEYS_BEFORE = HOOK.localise ? new Set(Object.keys(COPY)) : null;

Object.assign(COPY, {
  deepHomunculus: {
    // The hero's own source, after the honesty line.
    card: {
      homunculus: 'Its shape is a published 3D model, built from the measured speed of every part of the nebula (Steffen and others, 2014), turned and sized by Smith’s measurements (2006). Its brightness and mottling are illustrative. Model: NASA’s Goddard Space Flight Center/Ed Campion & UNAM/W. Steffen, from ESO. Not yet reviewed by an astronomer.',
    },
    // Rows under "Distance found by" on the card (ui/cardfacts.js, stage c's `rows` hook).
    rows: {
      'dso-homunculus-nebula': [
        ['Its shape', 'Measured. A 3D model built from the Doppler shift of its hydrogen gas, read along 92 strips across the nebula with ESO’s Very Large Telescope (Steffen and others, 2014). The hole at each pole, the trench round it and the two bumps near the waist are in the data.'],
        ['Its tilt and size', 'Measured. The far lobe points north-west, 41° away from our line of sight; the near one points at us by as much. In 2005 each pole was 21 690 times the Earth–Sun distance from the star (Smith, 2006).'],
        ['It grows', 'Every part has flown straight out at its own speed since the eruption of the 1840s, so its size follows the clock’s date. Before the eruption it is not drawn.'],
        ['Its surface', 'Illustrative. The brightness and the mottling stand for dust lit from inside by the star; the model holds only the shape. The Measured look takes the mottling off.'],
        ['3D model', 'NASA’s Goddard Space Flight Center/Ed Campion & UNAM/W. Steffen, from ESO (CC BY 4.0). No point of it was moved.'],
        ['Review', 'This drawing has not yet been reviewed by an astronomer.'],
      ],
    },
    // "How astronomers reconstructed its 3D form": two sentences, sourced, for a card disclosure or a trip.
    how: 'Gas coming toward us shifts its light to the blue and gas going away to the red, and the Homunculus has expanded evenly since the 1840s, so a point’s speed along our line also says how far in front of the star or behind it that point is. Astronomers read the speed of its hydrogen along 92 strips across the nebula and built its shape from that (Steffen and others, 2014).',
  },
  deepSn1987a: {
    // The hero's own source, after the honesty line.
    card: {
      sn1987a: 'The rings are drawn at the sizes and tilts astronomers measured from the light echoes of the explosion and the rings’ own motion (Sugerman and others, 2005; Panagia, 2003; Tziamtzis and others, 2011). The points that mark them and the colours are illustrative. Not yet reviewed by an astronomer.',
    },
    // Rows under "Distance found by" on the card (ui/cardfacts.js, stage c's `rows` hook).
    rows: {
      'dso-sn-1987a': [
        ['Equatorial ring', 'Measured. About 0.8 arcseconds in radius, which at 51.4 thousand parsecs is about two-thirds of a light-year, tilted 43° from face-on with its north edge nearest us (Panagia, 2003; Sugerman and others, 2005).'],
        ['Outer rings', 'Measured. Two larger rings, about 1.4 and 1.6 light-years in radius, one on each side of the star’s plane, tilted about 45° and 38° (Sugerman and others, 2005; Tziamtzis and others, 2011). The southern one is not exactly an ellipse.'],
        ['How far away', 'The delay of the inner ring’s glow after the explosion gives its true size; its size on the sky then gives the distance to the supernova: 51.4 ± 1.2 thousand parsecs (Panagia, 2003).'],
        ['Not drawn', 'The ring’s bright knots, the debris inside it, the larger nebulae farther out, and the ring’s slow growth (about 10 km/s).'],
        ['Points and colours', 'Illustrative. Each ring is drawn as a plane ellipse of points; the warm and pale-blue colours only tell the rings apart.'],
        ['Review', 'This drawing has not yet been reviewed by an astronomer.'],
      ],
    },
    // "How astronomers placed the rings": sourced, for a card disclosure or a trip.
    how: 'The explosion’s flash lit the rings, and its glow reached us later from the ring’s far side than from its near side. That delay gives the ring’s real size, and the size it covers on the sky gives the distance. The outer rings are placed from echoes of the flash off nearby gas (Sugerman and others, 2005).',
  },
  deepCasA: {
    // The hero's own source, after the honesty line.
    card: {
      casa: 'Each point is a place where that gas was measured: its speed toward or away from us gives its depth (DeLaney and others, 2010). The colours are a legend, not what an eye would see. Model: NASA/CXC/MIT/T. Delaney and others. Not yet reviewed by an astronomer.',
    },
    // Rows under "Distance found by" on the card (ui/cardfacts.js, stage c's `rows` hook).
    rows: {
      'dso-cassiopeia-a': [
        ['Green', 'Iron, seen in X-rays by the Chandra telescope. Measured places.'],
        ['Yellow', 'Argon and silicon, seen in X-rays and in infrared light, with the two jets and the outer knots seen in visible light. Measured places.'],
        ['Red', 'Cold silicon in the middle, seen in infrared light by the Spitzer telescope: debris the inward shock has not yet heated. Measured places.'],
        ['Blue shell', 'The outer blast wave, 153 arcseconds from the centre. Modelled: a plain sphere of the measured size, a stand-in for the real filaments, as in Chandra’s own model.'],
        ['White point', 'The neutron star the explosion left. Its place on the sky is measured; its depth is not.'],
        ['How its depth is known', 'The debris has flown straight out from one point since the explosion, so gas moving toward us is in front of that point and gas moving away is behind it: every 1 000 km/s is 22 arcseconds of depth.'],
        ['It grows', 'On the clock, each part at its own measured rate: 0.3 % a year for the free debris, 0.2 % for the slowed X-ray gas, about 4 900 km/s for the blast wave. Before 1671 it is not drawn.'],
        ['Brightness', 'Not in the model. Every point of one colour is equally bright, and its size is the sharpness of the data, not the size of a clump.'],
        ['3D model', 'NASA/CXC/MIT/T. Delaney and others, from the Chandra X-ray Center’s files. Thinned to 24 219 points.'],
        ['Review', 'This drawing has not yet been reviewed by an astronomer.'],
      ],
    },
    // "How astronomers reconstructed its 3D form": two sentences, sourced, for a card disclosure or a trip.
    how: 'Each chemical element glows at its own colours, and gas moving toward us or away shifts them, so a telescope that splits the light finds how fast each patch of iron, silicon or argon moves along our line. Because all of it left one point about 350 years ago, that speed is also a distance in front of that point or behind it: Chandra’s X-rays and Spitzer’s infrared light together gave the first 3D map of an exploded star (DeLaney and others, 2010).',
  },
  deepVela: {
    // The hero's own source, after the honesty line.
    card: {
      vela: 'Two rings of X-ray light and a pair of jets, drawn from the geometry fitted to Chandra’s picture (Ng and Romani, 2004 and 2008). The jets’ length and which end of the axis is nearer are modelled; the colour is illustrative. Not yet reviewed by an astronomer.',
    },
    rows: {
      'dso-vela-pulsar-wind-nebula': [
        ['The two rings', 'Measured. Fitted to Chandra’s X-ray picture: each ring 21.25 arcseconds in radius, the spin axis tilted 63.6° from our line of sight and at position angle 130.6° on the sky, the rings 11.61 arcseconds apart as we see them (Ng and Romani, 2004, 2008).'],
        ['Why one side is brighter', 'Measured. The flow along each ring moves at 0.44 of the speed of light, which brightens the side coming toward the camera; the pattern changes as the view turns.'],
        ['The jets', 'Their speed is measured (0.45 of light’s). Their length and brightness are modelled: the real jet bends and changes from year to year.'],
        ['Which end is near', 'Modelled. The papers do not say which end of the axis points toward us.'],
        ['Colour', 'Illustrative. X-rays are not light an eye sees; they are drawn violet-blue.'],
        ['Review', 'This drawing has not yet been reviewed by an astronomer.'],
      ],
    },
  },
  deepCatsEye: {
    // The hero's own source, after the honesty line.
    card: {
      catseye: 'Its parts, angles and speeds come from a published 3D model (Clairmont, Steffen and Koning, 2022); the sizes are read off Hubble’s picture. The colours are illustrative. Not yet reviewed by an astronomer.',
    },
    rows: {
      'dso-cats-eye-nebula': [
        ['Its parts', 'Measured. An egg-shaped inner shell inside an outer shell of two round lobes, a ring round the waist, two clumps on the axis and two jets: a model fitted to Hubble’s picture and five maps of the gas’s speed (Clairmont and others, 2022).'],
        ['The two partial rings', 'Measured. Each is the base of a cone 38° from the axis, leaning 17°, open over 300° of its turn: the trace of a jet that wobbled and never finished one circle. Where each gap lies is modelled.'],
        ['Speeds', 'Measured. Everything moves straight out: the outer shell at 25 to 33.5 km/s, the waist ring at 24, the clumps at 44, the jets at 72. The model’s age is 2 136 years, at 4 272 light-years (Gaia).'],
        ['Sizes and axis', 'Read off Hubble’s picture by Space Radar, to about a tenth: the paper shows its model in pictures, not in a table.'],
        ['Tilt', 'Modelled. The paper says only that the axis is slightly tilted; it is drawn 80° from our line of sight, the north end toward us.'],
        ['Colour', 'Illustrative. Hubble’s false colour, which the model does not have. The Measured look shows grey.'],
        ['Review', 'This drawing has not yet been reviewed by an astronomer.'],
      ],
    },
  },
  deepV838: {
    // The hero's own source, after the honesty line.
    card: {
      v838: 'Light from the star’s 2002 outburst, scattered by the dust round it, drawn on the surface the light-echo papers describe (Sparks and others, 2008; Bond and others, 2003). The dust is modelled; the colours are illustrative. Not yet reviewed by an astronomer.',
    },
    rows: {
      'dso-v838-monocerotis': [
        ['The echo', 'Physics. The dust lit now lies on a paraboloid about the star: its distance from the star less its distance toward us along the line of sight is the speed of light times the time since the outburst reached us (Sparks and others, 2008). The rings seem to grow faster than light because that surface moves, not the dust (Bond and others, 2003).'],
        ['The time', 'Measured. The outburst began in early January 2002; time is counted from its mean date, 9 March 2002, and the light curve ran from 36 days before it to 61 days after (Sparks and others, 2008). On the clock the echo grows from then; before it there is none, and after mid-2008 it is held, because the modelled dust ends there.'],
        ['The distance', 'Measured. 6.1 ± 0.6 kiloparsecs, about 19 900 light-years, from the ring of polarised light the echo makes (Sparks and others, 2008). The main doubt is systematic.'],
        ['The dust', 'Modelled. The papers say the dust is clumpy and give no depth for any part of it. It is drawn as seven shells of clumps round an empty middle 0.15 parsecs wide (measured), out to 2 parsecs, the farthest dust seen (Bond and others, 2003). Where a ring is lit, and how brightly, is modelled; that a ring of its size is lit on that date is physics.'],
        ['Colour and brightness', 'Illustrative. The early light was bluer than the late (Sparks and others, 2008); it runs from blue to red here, and the brightness is a plain window.'],
        ['Hubble’s pictures', 'Not shipped: they are at ESA/Hubble, heic0304a (NASA, ESA and H.E. Bond (STScI), March 2003) and heic0503a (NASA, ESA and the Hubble Heritage Team (AURA/STScI), February 2005), CC BY 4.0.'],
        ['Review', 'This drawing has not yet been reviewed by an astronomer.'],
      ],
    },
  },
  deepButterfly: {
    card: {
      butterfly: 'Its bipolar wings, dark equatorial torus and fast corner jets are drawn from published 3D morpho-kinematic and expansion-parallax studies (Szyszka, Zijlstra and Walsh, 2011; Meaburn and others, 2005; Peretto and others, 2007). The colours are illustrative. Not yet reviewed by an astronomer.',
    },
    rows: {
      'dso-butterfly-nebula': [
        ['The bipolar wings', 'Measured. Two wide Hubble-flow lobes spanning about 3 arcminutes along position angle 295°, tilted 12.8° to the plane of the sky with the north-west wing tipped toward us (Meaburn and others, 2005; Szyszka and others, 2011).'],
        ['Speeds and age', 'Measured. Ballistic expansion from an eruption about 2 200 years ago: 263 km/s in the main wings and over 500 to 600 km/s at the outer north-west tips, giving an expansion distance of 1.04 ± 0.16 kiloparsecs, about 3 400 light-years (Szyszka and others, 2011).'],
        ['Equatorial dust torus', 'Measured. A dense molecular and dust belt about 9 arcseconds in radius expanding at 8 km/s pinches the waist and hides one of the galaxy’s hottest white dwarfs, above 220 000 K (Peretto and others, 2007).'],
        ['It grows', 'Every part expands in proportion to its distance from the hidden star on the clock’s date, pausing when reduced motion is requested.'],
        ['Colour', 'Illustrative. Hubble’s false colour for nitrogen, hydrogen and ionized iron; the Measured look shows grey.'],
        ['Review', 'This drawing has not yet been reviewed by an astronomer.'],
      ],
    },
    how: 'Comparing Hubble images taken a decade apart with high-resolution echelle spectra shows every knot in the Butterfly’s wings flying straight out at a speed proportional to its distance from the central waist, fixing both its 3 400-light-year distance and its 3D tilt (Szyszka and others, 2011; Meaburn and others, 2005).',
  },
  deepSaturnNebula: {
    card: {
      'saturn-nebula': 'Its inner prolate rim, outer barrel shell, equatorial ring, polar jets and terminal ansae come from 3D tomographic and morpho-kinematic reconstructions (Sabbadin and others, 2004; Steffen and others, 2009). The colours are illustrative. Not yet reviewed by an astronomer.',
    },
    rows: {
      'dso-saturn-nebula': [
        ['Shells and tilt', 'Measured. A prolate inner shell (13.5 by 6 arcseconds) nested inside an outer barrel envelope and an equatorial ring, with the major axis at position angle 79° and tilted 64° from our line of sight (Sabbadin and others, 2004; Steffen and others, 2009).'],
        ['Polar jets and ansae', 'Measured. Two collimated polar streams end in bright low-ionization knots (the handles, or ansae) 23.5 arcseconds each side of the star, moving out at about 55 to 60 km/s (Steffen and others, 2009).'],
        ['It grows', 'The shells and ansae expand homologously on the app clock from the 1 800-year kinematic age.'],
        ['Colour', 'Illustrative. Doubly ionized oxygen in teal-green and low-ionization nitrogen in warm orange at the ansae; the Measured look shows grey.'],
        ['Review', 'This drawing has not yet been reviewed by an astronomer.'],
      ],
    },
    how: 'Long-slit echelle spectroscopy across twelve position angles mapped the Doppler speed of every ion in NGC 7009, allowing astronomers to slice the nebula tomographically into its inner prolate rim, outer barrel and polar ansae (Sabbadin and others, 2004; Steffen and others, 2009).',
  },
  deepEskimo: {
    card: {
      eskimo: 'Its pole-on inner prolate bubble, equatorial ring of radial comet-like streamers and fast bipolar jets are drawn from the published 3D morpho-kinematic model (García-Díaz, López, Steffen and Richer, 2012). The colours are illustrative. Not yet reviewed by an astronomer.',
    },
    rows: {
      'dso-eskimo-nebula': [
        ['Seen nearly pole-on', 'Measured. What looks like a face in a fur hood in 2D is in 3D a prolate inner ellipsoid tilted only 9° from our line of sight along position angle 20°, expanding at 115 km/s toward and away from us (García-Díaz and others, 2012).'],
        ['The parka hood ring', 'Measured. An equatorial disk from 10.5 to 24 arcseconds in radius made of dense knots and radially streaming comet-like tails expanding at 24 km/s in the symmetry plane (O’Dell and others, 2002; García-Díaz and others, 2012).'],
        ['Bipolar jets', 'Measured. Collimated polar jets moving at 190 km/s along an axis tilted by about 4° from the main prolate bubble (García-Díaz and others, 2012).'],
        ['Colour', 'Illustrative. High-excitation inner gas in cyan-blue and low-ionization radial streamers in amber-gold; the Measured look shows grey.'],
        ['Review', 'This drawing has not yet been reviewed by an astronomer.'],
      ],
    },
    how: 'Because the Eskimo Nebula is seen almost straight down its polar axis, its true 3D shape was hidden until Doppler velocity slices separated the fast 115 km/s pole-on inner ellipsoid from the slow 24 km/s equatorial ring of radial streamers around it (García-Díaz and others, 2012).',
  },
  deepThorsHelmet: {
    card: {
      'thors-helmet': 'Its Wolf-Rayet wind-blown bubble, compressed south-east shock rim and curved blowout horns are drawn from kinematic radio, optical and infrared studies around WR 7 (Cappa and others, 1999; Toalá and others, 2015). The colours are illustrative. Not yet reviewed by an astronomer.',
    },
    rows: {
      'dso-thors-helmet': [
        ['Wind-blown bubble', 'Measured. A spherical shell 2.2 arcminutes in radius swept up by the 1 600 km/s stellar wind of the central Wolf-Rayet star WR 7 (HD 56925) and expanding at about 26 km/s (Cappa and others, 1999).'],
        ['Shock rim and horns', 'Measured. On the south-east side the bubble compresses against a dense molecular cloud; toward the lower-density north-east and north-west cavities the hot bubble vents into two curved wing-like horns reaching 4.5 arcminutes out (Cappa and others, 1999; Toalá and others, 2015).'],
        ['Colour', 'Illustrative. Doubly ionized oxygen emission in blue-teal; the Measured look shows grey.'],
        ['Review', 'This drawing has not yet been reviewed by an astronomer.'],
      ],
    },
    how: 'Radio 21-cm line maps and optical emission-line kinematics around Wolf-Rayet star WR 7 trace both the 26 km/s expanding spherical wind bubble and the density gradient where the shell stalls against a molecular cloud on one side while blowing out into two curved horns on the other (Cappa and others, 1999; Toalá and others, 2015).',
  },
});

// The sections this file added, in the visitor's language when a translation has them (copy/lang.js, as en.later.js does).
if (HOOK.localise) HOOK.localise({ COPY }, Object.keys(COPY).filter((k) => !KEYS_BEFORE.has(k)));
