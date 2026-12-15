// The sections of the words that ui/cardfacts.js reads (internal #429; `truth`, internal spec 0076 W1-c).
//
// WHY A THIRD FILE. The light embed prints a tag line from the card's facts, and cardfacts.js used to
// import all of copy/en.later.js (45 kB) for these four sections. They live here and are ADDED TO THE
// SAME `COPY` OBJECT; copy/en.later.js imports this file, so a module that imports that one still
// finds them, and ui/cardfacts.js imports only this. Same rule as en.later.js: no module in the boot
// graph may import it (tests/test_boot_diet.mjs).
import { COPY } from './en.js';
// 0077 W1-e: begin
import { HOOK } from './lang.js';
const KEYS_BEFORE = HOOK.localise ? new Set(Object.keys(COPY)) : null;
// 0077 W1-e: end

Object.assign(COPY, {
  klass: {
    station: 'Station',
    satellite: 'Satellite',
    debris: 'Debris',
    rocket: 'Rocket',
    probe: 'Probe',
    telescope: 'Telescope',
    asteroid: 'Asteroid',
    comet: 'Comet',
    site: 'Ground site',
    world: 'World',
    star: 'Star',
    exoplanet: 'Planet of another star',
    dso: 'Deep-sky object',
    exotic: 'Extreme object',
    storm: 'Tropical cyclone',
    // A wildfire, an erupting volcano or an iceberg from NASA's EONET (data/eonet.js).
    earthevent: 'Event on Earth',
    // Not a physical class -- a curatorial one. A golf ball, a car and a photograph have nothing
    // in common except that somebody sent them and nobody had to.
    oddity: 'Oddity',
    shower: 'Meteor shower', // 0079 a6
    unknown: 'Object',
  },

  // Spec 0013 requirement 4, and spec 0001 principle 2 made visible.
  cls: {
    // An asteroid or comet on its two-body ellipse while within 0.05 au of the Earth (ui/cards.js nearEarthOnEllipse).
    nearEarthApprox: 'This close to the Earth its place is approximate: the orbit drawn is round the Sun alone and leaves out the Earth’s pull.',
    label: 'How we know where it is',
    measured: 'measured position',
    companionOrbit: 'position from its orbit round A',
    // Where a position of the measured class comes from (ui/cardfacts.js basisOf, public #1720): none is a live
    // measurement. The theory or catalogue behind each is named in the card's sources, not here.
    basisTheory: 'position calculated from its orbit',
    basisComputed: 'position calculated',
    basisFitted: 'position calculated from its fitted orbit',
    basisHorizons: 'position from NASA JPL Horizons',
    basisLanding: 'at its published landing site',
    basisCoordinates: 'at its published coordinates',
    basisCatalogue: 'catalogued position',
    inferred: 'position propagated from elements {n} {unit} old',
    // The clock stands BEFORE the elements' own date: the position is worked backwards from them.
    inferredBefore: 'position worked back {n} {unit} from its elements',
    // A satellite on a date further from its elements than they can answer for: nothing is drawn.
    noPositionForDate: 'no position is drawn for this date',
    inferredUnknownAge: 'position propagated from elements of unknown age',
    // For a record with NO elements at all: a surface object drawn at a surveyed point near it.
    // "Position propagated from elements of unknown age" was printed under Alan Shepard's golf
    // balls, which have no elements and were never propagated from anything.
    inferredNoElements: 'position worked out rather than measured',
    // A storm's centre is measured, at one moment; this is the half of the line that says which.
    stormAdvisory: 'its centre at the {time} UTC advisory, {ago}; a storm moves, so it has moved since',
    // With the advisory's date, when the clock stands on another UTC day (public #330).
    stormAdvisoryDated: 'its centre at the {time} UTC advisory of {date}, {ago}; a storm moves, so it has moved since',
    illustrative: 'drawn to show where it goes; the real track is not public',
    // A dot of the "All tracked debris" layer: its orbit's height and tilt are the catalogue's.
    placeIllustrative: 'its real orbit, from CelesTrak’s catalogue, at a made-up place along it; we hold no current elements for it',
    sample: 'bundled sample data, not a live position',
    // spec 0026 req 15: a fresh launch the public catalogue has not numbered yet.
    provisional: 'not yet in the public catalogue — these are the operator’s own elements, published through CelesTrak; a permanent number comes when Space-Track lists it',
    unknown: 'we cannot say how this position was worked out',
    // A record with no position at all -- not a failed calculation, an absent fact. It reads
    // where the class line reads for everything else, so the card never has an empty honesty slot.
    unplaced: 'nobody knows where this is, so nothing is drawn for it',
    // 0079 a6: begin -- the small lists (data/smalllists.js sets meta.clsLine to one of these keys)
    shower: 'a direction in the sky: the median of the IAU’s published solutions for this shower',
    noPlace: 'no place is drawn for it: the body it is on is not a world in this app',
    approxPlace: 'placed from published coordinates, good to about {n} degrees',
    // 0079 a6: end
    // The ADDITION to the inferred line, for a set of elements whose last observation is much
    // older than the epoch they are integrated from. The Roadster's elements are stated at a 2026
    // epoch and rest on 374 photographs that stopped in March 2018.
    inferredArc: 'the last time anybody saw it was {date}, and {caveat}',
    // Two numbers for two things. "The golf balls are at the Apollo 14 site (+/- 0.4 m)" is
    // false; this is the sentence that is true.
    precisionSplit:
      "{anchorName} is measured to {anchorM} m; this was {how} and is placed to within {objectM} m",
    precisionSplitUnknown:
      '{anchorName} is measured to {anchorM} m; this object itself has never been surveyed',
    // The THIRD case, and the golf balls are the reason. Somebody did find them -- Saunders, in
    // enhanced film -- and nobody published how closely. "never been surveyed" throws away the
    // finding; a metre figure invents the error bar. This says both halves and neither more.
    precisionSplitHowOnly:
      '{anchorName} is measured to {anchorM} m; this object was {how}, and nobody has published '
      + 'how closely',
    precisionOwn: 'located to within {objectM} m, {how}',
    // For a thing that is bolted to another thing. It has no position of its own and never will:
    // the class line above already printed the CARRIER's class, because the carrier's fields are
    // what was propagated. This says whose position that was, so the card is never surer of
    // itself than the spacecraft it is riding on.
    aboard: 'this is {carrier}’s own position, because the object is bolted to the outside of it and goes where it goes',
    how: {
      surveyed: 'surveyed from orbit',
      photogrammetric: 'found in photographs',
      orbital_imaging: 'found in orbital images',
      unsurveyed: 'never surveyed',
      map_reference: 'taken from a map',
    },
    hourWord: 'hour',
    hoursWord: 'hours',
    dayWord: 'day',
    daysWord: 'days',
    minuteWord: 'minute',
    minutesWord: 'minutes',
    yearWord: 'year',
    yearsWord: 'years',
  },

  unplaced: {
    why: '{whyUnknown}',
    // 0079 r15-a45: begin -- a star the catalogue has a direction and a brightness for and no distance (scene/unplaced.js), and the IAU's name for a star
    noDistanceRow: 'Not measured: the catalogue has no parallax for it',
    iauApproved: '{name}, approved on {date}',
    // 0079 r15-a45: end
  },

  // ------------------------------------------------------------------------------------
  // The ten class templates. Each is a lead plus optional clauses; cards.js adds clauses
  // in order while the sentence stays under 160 characters, and never invents a number.
  // The "why now" clause is first in every list, per spec 0013's template table.
  // ------------------------------------------------------------------------------------
  // The card of a wildfire, a volcano or an iceberg (ui/cards.js; data/eonet.js says what each
  // field is). Nothing here is a number: the dates, the size and the names are EONET's.
  earthEvent: {
    kinds: { wildfire: 'Fire', volcano: 'Erupting volcano', iceberg: 'Iceberg', storm: 'Severe storm', flood: 'Flood' }, // storm, flood: research train (ops), the Earth events list
    rows: { kind: 'What it is', reported: 'Last report', since: 'Erupting since', first: 'First reported', size: 'Size', where: 'Where', by: 'Reported by' },
    sizeValue: '{n} km²',
    sizeSmall: 'under 1 km²',
    // {agencies} are the ids EONET gives its sources (IRWIN, GDACS, SIVolcano, NATICE).
    by: '{agencies}, through NASA EONET',
    sky: 'It is on the ground. From orbit a fire is a plume of smoke, a volcano a column of ash, an iceberg a white slab on dark water.',
    drawn: 'drawn as a mark at its last reported place; its extent on the ground is not drawn',
    // The honesty line: what the point is, whose it is, and the publisher's own caveat in plain words.
    honesty: 'One point from NASA’s EONET, last reported {date} and read {read}. For looking, not an official record of where or when.',
  },

  // DEEP SPACE ON THE CARD AND THE TAG (internal spec 0075 tasks 2 and 6), read by ui/cardfacts.js:
  // how a distance was found, and what kind of thing is drawn. Here and not in copy/en.later.js
  // because the tag's line (ui/hud.js through ui/cardfacts.js) is printed without the card.
  deepFacts: {
    // A row of the card, under the distance.
    methodRow: 'Distance found by',
    // A far record's distance, comoving, from its redshift (spec 0075 stage e, ui/cardfacts.js exotics).
    billionLightYears: '{n} billion light-years',
    // A number a catalogue gives only as a LIMIT (the NASA Exoplanet Archive's pl_bmasselim / pl_radelim), around the value's own words:
    // "Less than 3 375× Earth". Here, where ui/cardfacts.js can read them without the card's later words (review 2026-11-16).
    lessThan: 'Less than {v}',
    moreThan: 'More than {v}',
    methods: {
      parallax: 'parallax: the shift of its star against the far sky',
      'eclipsing-binary': 'eclipsing binary stars in it',
      cepheid: 'Cepheid variable stars in it',
      TRGB: 'the brightest red giants in it',
      'standard-candle': 'stars or explosions of known brightness',
      redshift: 'its redshift, through a cosmology',
      kinematic: 'how fast it moves with the galaxy’s rotation',
      'assumed-member-of-parent': 'none of its own: it is placed at its galaxy’s distance',
    },
    // The tag's suffix and the honesty line's names for what is drawn (data/deepsky.js DRAWN_CLASSES).
    drawnTag: {
      reconstruction: '· reconstructed',
      model: '· model',
      photograph: '· photograph',
      catalogue: '· catalogue',
      illustration: '· illustration',
    },
    drawnWords: {
      reconstruction: 'a 3D reconstruction from a published study',
      model: 'a model of its kind, not its own stars',
      photograph: 'a real photograph, from our side',
      catalogue: 'catalogue positions',
      illustration: 'an illustrative glow and mark of its kind',
    },
    // The honesty line's second half: {drawn} is one or two of drawnWords, joined.
    drawnLine: 'What is drawn: {drawn}.',
    drawnJoin: '; elsewhere, ',
    // A record whose drawing is not one of the five classes' plain cases says it in its own words
    // (internal spec 0076 W1-c). The Milky Way (internal #918): nobody has seen it from outside, so the
    // line says which part of the picture is measured and which is inferred. ui/cardfacts.js honestyClause.
    records: {
      'dso-milky-way': {
        drawn: 'an illustration built on measurements',
        split: 'Measured: the stars within a few thousand light-years (Gaia), the bar’s angle, the directions along the arms and the nearer arms (Reid et al. 2019). Inferred: the far side beyond the centre, hidden by dust; its arms are the near ones carried round. Four stellar streams (Sagittarius, Orphan-Chenab, GD-1, Palomar 5) are drawn from the galstreams library (Mateu 2023): where each lies on the sky is measured, and so is its distance except GD-1’s, which is assumed; the ribbon of stars about each line is illustrative.',
      },
      'dso-local-bubble': {
        drawn: "dust points sampled from a measured map",
        split: "Measured: where the dust is and how dense, in 8 parsec cells, from the starlight of Gaia (Edenhofer and others, 2024), and with it the hollow round the Sun: no dust within 40 parsecs and a wall at 170 parsecs on average, about 35 thick (O’Neill and others, 2024). Modelled: each point is a random draw from that density, not a grain or a cloud, and the dust does not yet dim the stars behind it. Illustrative: the warm colour, since dust is dark against the stars. Not measured here: the gas inside the hollow, its age and how it formed. The paper gives no centre; this record stands at the middle the points show, to about 10 parsecs. Not yet reviewed by an astronomer.",
      },
    },
  },

  // THE LEGEND'S ROW (internal spec 0076 W1-c): "How we know", the last row that opens in place on a card,
  // straight above the honesty line it explains (ui/cardfacts.js truthRow). Its hint is this card's own
  // word: what draws now for a deep-sky object, else how its position is known. The legend itself is
  // ui/truthlegend.js, fetched when the row opens, and its words are copy/en.later.js r12Truth.
  truth: {
    label: 'How we know',
    hints: {
      measured: 'Measured', inferred: 'Modelled', illustrative: 'Illustrative', sample: 'Sample',
      unknown: 'Not known', unplaced: 'Not placed',
      reconstruction: 'Reconstructed', model: 'Of its kind', photograph: 'Photograph', catalogue: 'Catalogue', illustration: 'Illustrative',
      // A position of the measured class, in the same words as the tag (ui/cardfacts.js basisOf, PLACE_HINT; public #1720).
      placeElements: 'Propagated from elements', placeTheory: 'Calculated from its orbit', placeComputed: 'Calculated',
      placeFitted: 'Calculated from its fitted orbit', placeHorizons: 'NASA JPL Horizons', placeLanding: 'Published landing site',
      placeCoordinates: 'Published coordinates', placeCatalogue: 'Catalogued', placeDirection: 'Direction in the sky',
    },
    // The badge says both halves (ui/cardfacts.js truthHint, internal #298): "Place: Measured · Picture: Illustrative".
    placeWord: 'Place: {word}',
    pictureWord: 'Picture: {word}',
    loading: 'Opening the legend.',
    failed: 'The legend did not load. The line below says it in short.',
  },
});

// b200-s1-fixes: begin -- forge #88: an exoplanet card says which list it came from
COPY.truth.exoPacked = 'our packed copy of {date}';
COPY.truth.exoLive = 'the Archive’s list, read on {date}';
// b200-s1-fixes: end
// 0077 W1-e: begin
// The sections this file added, in the visitor's language (copy/lang.js says how; public #524).
if (HOOK.localise) HOOK.localise({ COPY }, Object.keys(COPY).filter((k) => !KEYS_BEFORE.has(k)));
// 0077 W1-e: end
