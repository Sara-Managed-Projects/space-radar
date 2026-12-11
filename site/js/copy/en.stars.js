// The words of release 2.0.0 batch f3-stars: the sky of another millennium (ui/deeptime.js, forge #141), the
// variable stars' light curves (ui/varcurve.js, forge #142) and the turning black holes (ui/holespin.js, forge #149).
// ADDED TO THE SAME `COPY` OBJECT as copy/en.later.js's sections, and imported by those modules only: nothing reads
// them before the sky's controls, a star's card or a black hole's card is opened, so a first visit does not fetch them.
import { COPY } from './en.js';
import { HOOK } from './lang.js';
const KEYS_BEFORE = HOOK.localise ? new Set(Object.keys(COPY)) : null;

Object.assign(COPY, {
  // ui/deeptime.js: the sky's deep-time row and its readout.
  deepTime: {
    title: 'Deep time',
    back: '−{n} years',
    on: '+{n} years',
    backTitle: 'Go {n} years back, keeping the date and the hour',
    onTitle: 'Go {n} years on, keeping the date and the hour',
    presetsLabel: 'Other pole stars',
    presets: { thuban: 'Thuban, 2800 BC', vega: 'Vega, AD 13 700', far: 'AD 50 000' },
    presetTitles: {
      thuban: 'When the pyramids were built, Thuban in Draco was the pole star',
      vega: 'About AD 13 700 the pole comes within 6.5° of Vega',
      far: 'The sky fifty thousand years from now',
    },
    yearAd: 'AD {n}',
    yearBc: '{n} BC',
    moved: 'The sky of {year}: every star moved by its own measured motion.',
    far: 'No Moon or planets are drawn this far from now, and the Sun is where the calendar puts it.',
    pole: 'Pole star: {name}, {deg}° from the pole.',
    noPole: 'No bright star marks the pole: the nearest, {name}, is {deg}° away.',
    unnamed: 'a star of magnitude {mag}',
    honest: 'The motions are measured (Hipparcos and Gaia, through HYG); carrying them in straight lines for millennia is modelled. The turning of the Earth’s axis: Vondrák, Capitaine and Wallace 2011.',
  },

  // ui/varcurve.js: a variable star's light curve on its card.
  variables: {
    label: 'How its light changes',
    types: {
      eclipse: 'An eclipsing pair: two stars that pass in front of each other.',
      binary: 'A close pair pulled out of round, so its light never stays still.',
      pulse: 'A pulsating star: it swells and shrinks.',
      sine: 'A small, fast pulsating star.',
      sr: 'A semi-regular giant: its period and range are measured, but not where in its cycle it is, so the curve is a sketch.',
      irregular: 'An irregular variable: no clock can say how bright it is, so the sky keeps the catalogue’s brightness.',
    },
    periodDays: 'Period {n} days.',
    periodYears: 'Period {n} years.',
    aria: 'Light curve of {name}, from magnitude {bright} to {faint}; now {now}.',
    now: 'now',
    nowLine: 'Now magnitude {mag} ({band}); it ranges from {bright} to {faint}.',
    range: 'It ranges from magnitude {bright} to {faint} ({band}).',
    far: 'Its curve is not carried more than {years} years from now; it ranges from magnitude {bright} to {faint} ({band}).',
    nextMin: 'Next minimum: {when}',
    measured: 'Measured: the dated magnitudes of the Great Dimming. Elements: {cite}.',
    modelled: 'Modelled: the shape is drawn from the catalogue’s period, epoch and range ({cite}).',
    notes: {
      'alf-ori': 'In 2019 and 2020 it faded to magnitude 1.6, the Great Dimming: a cloud of dust it had thrown off hid part of it. The 6.4 years above is its long, slow cycle; the pulse most observers know is about 400 days.',
      'omi-cet': 'Mira’s maxima come weeks early or late from one cycle to the next, so these dates can be out by that much.',
      'bet-lyr': 'Its period grows by 19 seconds a year; the curve follows the quadratic ephemeris of Harmanec and Scholz (1993).',
      'bet-per': 'Algol’s eclipses keep to the minute: it fades for about ten hours every 2.87 days.',
      'eps-aur': 'Eclipsed for nearly two years every 27 years by a dark disc round its companion; the last eclipse ran from 2009 to 2011.',
      'eta-car': 'In its Great Eruption of the 1840s it became the second-brightest star in the sky.',
      't-crb': 'A recurrent nova: it flared to magnitude 2 in 1866 and in 1946.',
    },
  },

  // ui/holespin.js: the spin a black hole is drawn with.
  blackHoleSpin: {
    spin: 'Drawn turning, with spin a = {a}: the shadow has the shape a turning hole casts (Bardeen 1973), pushed away from the side that comes towards us. {why} The light round it is still traced without spin, so the shape is modelled.',
    spinWhy: {
      'm87-star': 'The spin is chosen: the best-fitting models of EHT 2019 paper V turn at 0.94.',
      'sgr-a-star': 'The spin is chosen: EHT 2022 paper V favours 0.5 to 0.94.',
    },
  },
  // data/starrotators.js: a star measured to be flattened by its spin (Vega, Altair, Regulus, Rasalhague), on its card.
  // scene/companions.js: the white dwarfs that circle bright stars, one line each on their card (registry/star-companions.yaml).
  companions: {
    'sirius-b': 'A white dwarf the size of the Earth with the mass of the Sun, circling Sirius every 50 years. Its place is the measured orbit; its depth is not measured.',
    'procyon-b': 'A cool white dwarf circling Procyon every 41 years: 0.6 Suns in a ball a little larger than the Earth. Its depth along our line of sight is not measured.',
    '40-eri-b': 'A white dwarf and its red dwarf partner, circling each other every 230 years, 415 au from 40 Eridani A. Their depth along our line of sight is not measured.',
    'algol-b': 'A cool subgiant circling Algol A every 2.87 days at 0.06 au: when it passes in front, Algol dims by a magnitude for hours. The eclipse is drawn as it happens.',
    'bet-lyr-gainer': 'A hot star hidden in the gas it pulls off its partner: an opaque disc 60 Suns wide. Its size is measured; the star inside and the disc\'s light are modelled.',
  },
  // scene/stardisc.js: a Be star's disc (registry/be-discs.yaml), on its card.
  beDisc: {
    row: 'Disc',
    value: 'Measured by interferometry: its size and tilt; its glow is drawn',
  },
  // scene/stardisc.js: Betelgeuse's Great Dimming, the veil drawn over its southern half in 2019-20, on its card.
  dimmingVeil: {
    row: "Great Dimming",
    value: "In 2019–20 a dust cloud darkened its southern half (VLT/SPHERE, Montargès et al. 2021); drawn as a veil, its shape illustrative",
  },
  rotators: {
    widthEq: 'Width across the equator',
    widthPole: 'Width pole to pole',
    spin: 'Spin',
    spinShape: 'Flattened by fast spin: poles about {pole} K, equator about {eq} K (a model fitted to telescope images)',
  },
  // scene/starsurface.js: a star drawn close up has cells, spots and a corona drawn by its kind; nobody has photographed them.
  starSurface: {
    row: 'Surface',
    value: 'Illustrative: drawn by its kind, from its temperature and size',
  },
});

// The sections this file added, in the visitor's language when a translation has them (copy/lang.js, as en.later.js does).
if (HOOK.localise) HOOK.localise({ COPY }, Object.keys(COPY).filter((k) => !KEYS_BEFORE.has(k)));
