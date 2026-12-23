// The words of the modules that load after the first screen (2026-10-06, internal #405).
//
// WHY A SECOND FILE. copy/en.js is in the boot graph: the chrome needs its words for the first
// frame. But 45 kB of it was read only by modules a first visit does not fetch -- the card
// (ui/cards.js), the Tonight tab, the debris view, the Sources sheet's sound rows, the keys hint,
// the share and photo sheets -- and every first visit downloaded it all the same. Those sections
// live here, in the order they had there, and are ADDED TO THE SAME `COPY` OBJECT when this file is
// evaluated: a reader still writes `COPY.templates`, and nothing about a key's name has changed.
//
// THE RULE, AND WHAT HOLDS IT. A module that reads a section defined here imports this file
// (`import '../copy/en.later.js';`) beside copy/en.js, so the section is there before the module's
// own code runs. No module in the boot graph may import it. tests/test_boot_diet.mjs checks both,
// and that no section is defined twice; scripts/check_copy.py and tests/test_chrome_copy.mjs read
// this file with the other. A section moves here only when nothing at boot reads it.
import { COPY } from './en.js';
// Four sections ui/cardfacts.js reads (the light embed's tag lines load it without the card): their
// own file, so the embed does not fetch the other 40 kB of this one (internal #429, #553).
import './en.facts.js';
// 0077 W1-e: begin
import { HOOK } from './lang.js';
const KEYS_BEFORE = HOOK.localise ? new Set(Object.keys(COPY)) : null;
// 0077 W1-e: end

Object.assign(COPY, {
  // Jupiter's storms (2026-10-12, spec 0073 req 4; registry/weather.yaml jupiter-eddies, -ovals,
  // -polar-cyclones, -depth), two sentences added to the world's weather line (COPY.weather.worlds,
  // in copy/en.js) where they are worn; scene/weather/index.js reads them. `turning` is said only
  // where things turn (not where less motion is asked for); `poles` wherever the cap is drawn.
  // Here and not beside the line they extend, so a first visit does not carry them.
  weatherStorms: {
    turning: {
      jupiter: 'Seen close, small eddies roll where the measured winds shear and in the Great Red Spot’s wake, and Oval BA and three white ovals turn. Where the shear is, is measured; each eddy is generated, finer than the map: illustrative.',
    },
    poles: {
      jupiter: 'The cyclones round each pole are modelled from Juno’s observations of 2017, eight round one in the north and five in the south: a reconstruction, not a photograph. The darker deck in the gaps is illustrative.',
    },
  },

  // The giants' close-range cloud detail (scene/weather/worldweather.js WX_DETAIL; registry/weather.yaml
  // kind cloud-detail), one sentence for the four of them, after the storms' on the weather line.
  weatherDetail: 'Closer than the map is sharp, a fine streaky cloud texture is generated to carry the picture: it moves with the measured winds and keeps the map’s own colours, and not one streak of it is a real cloud. Illustrative.',

  // Saturn's polar vortex (2026-10-12, spec 0073 requirement 5): a sentence added to its weather
  // line where the vortex can be drawn. The eye's size and the wall's speed are Cassini's (NASA,
  // PIA14944); the spiral is ours, and the card says so.
  weatherVortex: {
    turning: {
      saturn: 'Seen close, a small cyclone turns inside the hexagon: its eye is 2\u202F000 km across and its wall goes round at 150 metres a second, as Cassini measured in 2012. The spiral drawn round it is illustrative, and nothing is watching it now.',
    },
    still: {
      saturn: 'Seen close, a small cyclone sits inside the hexagon: its eye is 2\u202F000 km across, as Cassini measured in 2012, when its wall went round at 150 metres a second. The spiral drawn round it is illustrative, and nothing is watching it now.',
    },
  },

  // What the Sun is doing, on its card under the spots' line (scene/sun.js, data/sunactivity.js; spec
  // 0073 requirement 2). Each line says what was measured and by whom, and what is only drawn.
  sunAlive: {
    prominences: '{n} prominences stand on its edge, at the active regions NOAA lists within fifteen degrees of the limb. The places are measured; the shapes, heights and motion are illustrative.',
    prominencesOne: 'One prominence stands on its edge, at an active region NOAA lists within fifteen degrees of the limb. The place is measured; the shape, height and motion are illustrative.',
    // {cls} "M2.3"; {region} NOAA's number; {time} "02:02"; {date} "2026-10-12".
    flare: 'A class {cls} flare is showing at region {region}: it peaked at {time} UTC on {date}, by NOAA’s event list. Its time, class, region and fading are measured; how bright it is drawn is illustrative.',
    // {speed} km/s, a whole number.
    cme: 'A coronal mass ejection that left at {time} UTC on {date} at {speed} km/s is drawn as a coronagraph shows one: a bright loop moving outward, a darker hollow behind it and a bright core. Its start, direction, width and speed are from NASA’s DONKI catalogue; the cloud keeps that speed, which real ones do not, and its look is illustrative.',
  },

  // A star system from the NASA Exoplanet Archive's table, drawn at its own scale (internal #466;
  // scene/systemextras.js draws the labels, ui/systemcard.js prints the rows). The rule every line
  // here keeps: a number the table measured is given plainly; a number the Archive estimated, or
  // this map computed, says so in the same breath; what nobody measured is said to be unmeasured.
  starSystem: {
    // Drawn IN the scene, on the band and on the dashed rings.
    zoneLabel: 'Habitable zone, computed',
    orbitOf: {
      mercury: 'Mercury’s orbit, for scale',
      earth: 'Earth’s orbit, for scale',
      jupiter: 'Jupiter’s orbit, for scale',
      neptune: 'Neptune’s orbit, for scale',
    },
    rows: {
      known: 'What is known',
      orbit: 'Distance from its star',
      temperature: 'Temperature, computed',
      zone: 'Habitable zone, computed',
      starTemperature: 'Surface temperature',
      starWidth: 'Width',
      starGlow: 'Glow',
      planetMark: 'Drawn',
      orbitAroundA: 'Orbit round A',
      starMass: 'Mass',
      planets: 'Planets drawn',
      stars: 'Stars in the system',
      companion: 'Second sun',
    },
    // "Nobody has seen its surface. Its size and year are measured."
    unseen: 'Nobody has seen its surface.',
    measuredOne: 'Its {what} is measured.',
    measuredMany: 'Its {what} are measured.',
    estimatedOne: 'Its {what} is an estimate.',
    estimatedMany: 'Its {what} are estimates.',
    unmeasuredOne: 'Its {what} is not measured.',
    and: ' and ',
    what: { size: 'size', year: 'year', mass: 'mass', least: 'least possible mass' },
    au: '{n} AU',
    auComputed: '{n} AU, computed from its year and its star’s mass',
    auYearComputed: '{n} AU; its year, about {y} years, is worked out from that and its star’s mass', // 0079 a13
    earthsEstimated: '{n}× Earth’s width, the archive’s estimate from its mass',
    massEstimated: '{n}× Earth, the archive’s estimate from its size',
    massLeast: 'At least {n}× Earth',
    // The Archive's mass column also holds LIMITS (pl_bmasselim): "HD 10180 g, 3 375 Earths" is the most it can
    // weigh, not what it weighs (review 2026-11-16). A limit is worded as one, on the system's card; the plain card's words are copy/en.facts.js deepFacts.lessThan.
    massLimit: 'Less than {n}× Earth: an upper limit, not a measurement',
    massLimitKnown: 'Its mass is known only as an upper limit.',
    sizeDefault: 'Not measured: drawn the size of the Earth',
    // {pct}: the share of light the planet is taken to reflect, from the generated data.
    temperature: '{k} K ({c} °C), if it reflects {pct} % of its light as the Earth does',
    zone: {
      inside: 'Inside it',
      edge: 'At its edge: inside the wider limits only',
      hotter: 'Closer to the star than it',
      colder: 'Further from the star than it',
    },
    zoneNone: {
      'too-hot': 'Not computed: the formula does not cover a star this hot',
      'too-cool': 'Not computed: the formula does not cover a star this cool',
      'no-temperature': 'Not computed: the star’s temperature is not measured',
      'no-luminosity': 'Not computed: the star’s brightness is not measured',
      twoStars: 'Not computed: it orbits two stars and the catalogue describes one',
    },
    zoneRange: '{a} to {b} AU from the star (Kopparapu et al. 2014)',
    // The two things a visitor lays over a system's view on demand (internal #280), on the card of
    // its star and of each planet: the row's title, the two buttons, and the line under them.
    overlay: {
      title: 'Lay over the map',
      zone: 'Habitable zone',
      orbits: 'Our planets’ orbits',
      zoneTitle: 'Where liquid water could last on a planet’s surface, computed from the star’s temperature and brightness',
      orbitsTitle: 'The orbits of planets of our own Solar System, drawn round this star for scale',
      note: {
        none: 'Nothing is laid over the system.',
        zone: 'The green band is the habitable zone, computed (Kopparapu et al. 2014), not observed.',
        orbits: 'The dashed rings are orbits from our own Solar System, for scale. Nothing here follows them.',
        both: 'The green band is the habitable zone, computed; the dashed rings are our own planets’ orbits, for scale.',
      },
    },
    kelvin: '{n} K',
    notMeasured: 'Not measured',
    starPoint: 'Not measured: drawn as a point of light',
    starWhite: 'Not measured: drawn white',
    // The star is a point at whole-system scale (true size); its glow has a floor so its colour can be seen.
    starGlowValue: 'Drawn wider than the star, in its colour, so it can be seen from far out',
    // A planet at whole-system scale: a dot over its true-size disc (scene/systems.js MARK_PX, public #1713).
    planetMarkValue: 'Its disc at its true size; from far out, a dot marks where it is',
    orbitAroundAValue: 'Every {days} days, {a} AU apart on average, eccentricity {e}',
    companionSee: 'Too faint for the eye, and too close to its other star for any single telescope to show the two apart; the pair is known from their eclipses.',
    starsOne: '{n} in the catalogue; one is drawn',
    // A circumbinary system with a typed row for its pair (registry/systems-binaries.yaml, internal #475).
    starsBoth: 'Two, both drawn',
    companionValue: '{width} wide, {mass} heavy, {k} K{derived}',
    companionDerived: ' (a model value; its colour is illustrative)',
    zoneBoth: '{a} to {b} AU, both suns’ light summed',
    pairLine: 'The two suns circle each other every {days} days, {a} AU apart on average, on the orbit the papers measured; the planet goes round both. Their positions are computed from that orbit; the plane they are drawn in, the planets’ plane, is the one the sky view uses.',
    // The card's drawing line on the system's stage. {date} the day the table was read.
    line: 'Sizes and years from the NASA Exoplanet Archive, read {date}. The orbits are drawn as circles{computed}; the colours{phase} and the tilt of the orbits are illustrative{defaults}.',
    lineComputed: ', {n} of them sized from the year and the star’s mass',
    lineDefaults: '; a planet with no measured size is drawn the size of the Earth',
  },
  // scene/shells.js (internal #306): two distances drawn as wire spheres on the ladder's rungs.
  // Each label says what the sphere is and how far, in words the scene can carry on one line.
  shells: {
    radio: 'Radio from Earth has reached {n} light-years',
  },

  // A landing site's door to its measured ground (ui/cards.js, scene/groundstage.js openGround; 2.0.1). `noDrive` is on
  // the cards of the rovers on the Moon, which have no measured ground here.
  groundDoor: {
    stand: 'Stand here',
    drive: 'Stand here and drive',
    standTitle: 'Stand on the measured ground at {name}',
    driveTitle: 'Stand on the measured ground at {name} and drive the rover',
    noDrive: 'This rover cannot be driven here: its ground is not measured in the app yet. Curiosity, Perseverance, Zhurong and Opportunity can, from their own cards.',
  },

  // The flood light on a model's card (ui/cards.js floodControls, scene/models.js setFloodLight;
  // internal #272). `note` is the honesty line and is on screen for as long as the lamp is.
  flood: {
    on: 'Light it',
    off: 'Real light',
    title: 'Light the model evenly, so it can be seen in shadow. Not the real light.',
    note: 'Our lamp, not the real light.',
  },

  // The frame kept round a followed world (scene/frame.js, internal #668): pressed, the camera turns with the ground.
  // The drawn model's credit and its open sources, under the card's "Sources for this record" (ui/modelcredits.js; the
  // owner's licence rule of 22 Dec 2026). Here, not in copy/en.js, so a first visit does not carry them.
  modelCredits: {
    line: 'Model: {credit} · {licence}',
    sources: 'Open pictures and pages it was drawn from or compared with:',
  },

  frame: {
    label: 'Turn with it',
    title: 'Pressed, the camera turns with this world, so the same ground stays in view. Not pressed, the camera holds still against the stars.',
  },

  // A craft drawn from its own path file (propagate/ephemeris.js, ui/missions.js; internal #277).
  // {km} is the bound tests/test_ephemerides.mjs holds the file to against JPL's positions.
  ephemeris: {
    drawn: 'Drawn from JPL Horizons, interpolated: within about {km} km of JPL’s own track.',
    note: 'The map holds its path for that day, from JPL Horizons, good to about {km} km.',
    noteLate: 'JPL’s track of it begins {n} minutes after this moment, and the clock goes there. Good to about {km} km.',
    noteDay: 'NASA’s page gives the day. The clock goes to {time} UTC, the closest pass in JPL’s track that day, good to about {km} km.',
    failed: 'Its path for that day did not load, so the clock stays where it is. Choose it again to retry.',
    // 0077 W1-d: begin (public #493) the days the path covers, and the clock outside them
    span: 'JPL’s path for it runs from {from} to {to}.',
    before: 'The clock is before that, so the map has no position for it.',
    after: 'The clock is after that, so the map has no position for it.',
    go: 'Go to nearest available date',
    goBefore: 'Move the clock to {date}, where JPL’s path for it begins',
    goAfter: 'Move the clock to {date}, where JPL’s path for it ends',
    // 0077 W1-d: end
  },

  // The service worker's one line (ui/offline.js): a newer build is installed and waiting.
  offline: {
    updateReady: 'A newer version is ready',
    reload: 'Reload',
  },
  // "Keep for offline" on a trip's intro (ui/keeptrip.js, internal #551): one action that fetches the
  // trip's voice, models, maps and music so the service worker has them. Live data is not kept.
  keepTrip: {
    keep: 'Keep for offline',
    keepTitle: 'Save this trip’s voice, models and maps on this device so it plays with no connection',
    keeping: 'Keeping {done} of {total}',
    kept: 'Kept for offline',
    keptTitle: 'Kept on this device. Press to fetch it again.',
    keptNote: '{n} files, {size}, saved on this device. Live data (weather, storms, satellites) is not kept.',
    again: 'Try again',
    failedNote: 'Kept {done} of {total} files. Check the connection and try again.',
  },
  // ui/autopilot.js (spec 0036): a screen that plays the trips on its own. The mark is the only
  // chrome besides the captions; the gate is the one question it ever asks.
  autopilot: {
    mark: 'spaceradar.ai',
    gateTitle: 'Press any key to start with sound',
    gateTitleTouch: 'Touch the screen to start with sound',
    gateNote: 'With nobody here it starts silent, with captions, in {n} seconds.',
    upNext: 'Next trip',
    shape: '{n} stops · {m} min',
    take: 'Take the controls',
    takeTitle: 'Stop the trips and move the map yourself',
  },

  // ui/drift.js (spec 0071): the camera wanders from one thing to the next. The bar is the only
  // chrome, and it goes when the pointer is still.
  drift: {
    name: 'Drift',
    pause: 'Pause (Space)',
    resume: 'Go on (Space)',
    next: 'Next place (N)',
    options: 'Options',
    optionsTitle: 'What to travel through, what to show and the pace',
    leave: 'Stop drifting (Escape)',
    through: 'Travel through',
    cats: { craft: 'Spacecraft', worlds: 'Worlds', small: 'Small bodies', stars: 'Stars', deep: 'Deep sky' },
    show: 'Show',
    real: 'Real models',
    realTitle: 'Only things with a real model, map or photograph',
    names: 'Names',
    namesTitle: 'The name and numbers beside each place',
    bare: 'Only space',
    bareTitle: 'Nothing but the sky and the things in it: no names, marks, lines or panels',
    pace: 'Pace',
    paces: { calm: 'Calm', steady: 'Steady', brisk: 'Brisk' },
    // Said once, when the row starts it.
    hint: 'Drifting. Drag the map to take the controls',
    nothing: 'Nothing to drift through with these choices',
    notFromGround: 'The drift starts from space, not from the ground',
  },

  // ui/onboarding.js (internal spec 0074): the tour's caption and the first visit's line. A step's
  // own two lines are not here: they are registry/onboarding.yaml's, as a trip stop's are its
  // registry's, because the trips' voice is rendered from them.
  tour: {
    label: 'The tour',
    micro: 'Tour',
    count: '{n} / {of}',
    next: 'Next',
    nextTitle: 'The next step (N)',
    done: 'Done',
    doneTitle: 'End the tour',
    skip: 'Skip',
    skipTitle: 'Leave the tour (Escape)',
    voice: 'Voice',
    // The voice is synthetic and the app says so (spec 0069).
    voiceTitle: 'Read each step aloud, in a synthetic voice',
    // In place of the ask, once the thing asked for was done and the step waits.
    waited: 'Have a look, then go on.',
    invite: 'First time here: take the tour',
    inviteTitle: 'Eight steps round the map',
  },

  // The toast after the app has moved the view for you (ui/camundo.js, internal #274).
  undo: {
    moved: 'Moved to {name}',
    movedNowhere: 'The view moved',
    // A storm or a launch pad on the night side: the camera stands back to the whole Earth.
    night: 'Night at {name}: the wide view',
    back: 'Back to where you were',
    done: 'Back where you were',
  },

  // What a search row says under the name, and the rows that are not objects (ui/searchrows.js).
  searchRows: {
    kinds: {
      sun: 'Star', planet: 'Planet', moon: 'Moon', station: 'Space station', satellite: 'Satellite', telescope: 'Space telescope',
      probe: 'Spacecraft', rocket: 'Rocket', launch: 'Launch', debris: 'Debris', asteroid: 'Asteroid', comet: 'Comet', site: 'Place', landing: 'Landing site',
      star: 'Star', exoplanet: 'Planet of another star', dso: 'Deep-sky object', storm: 'Tropical cyclone', oddity: 'Oddity',
      earthevent: 'Event on Earth',
      blackhole: 'Black hole', pulsar: 'Pulsar', magnetar: 'Magnetar',
      quasar: 'Quasar', // 0076 W4-b
      galaxy: 'Galaxy', cluster: 'Cluster of galaxies', browndwarf: 'Brown dwarf', whitedwarf: 'White dwarf', // 0079 r15-a45
    },
    upNow: 'up now, {compass}',
    lowNow: 'low in the {compass} now',
    downNow: 'below your horizon now',
    trip: 'Trip',
    // An IAU figure (Orion), as opposed to a constellation of satellites (the 'group' row below).
    starPattern: 'Constellation of stars',
    // A pattern that is part of a figure ("Big Dipper"): {name} is the figure's name.
    asterism: 'Star pattern in {name}',
    // One of Find's nine constellations of satellites ("Kuiper"), by name: pressing it opens Find on it.
    fleet: 'Satellite constellation · press to light it on the globe',
    mission: 'Mission',
    eventName: '{mission}: {title}',
    event: 'Mission event · {date}',
    eventNoDate: 'Mission event',
    // One row for a constellation's satellites; {n} is how many the map holds.
    group: 'Constellation · {n} satellites on the map · press to list them',
    nearMe: 'Near me tonight',
    nearMeSub: 'What is up in your sky',
    // The star of your year (ui/yourstar.js, forge internal #545): the row, and the words it is found by, in this language.
    yourStar: 'The star of your year',
    yourStarSub: 'Whose light left it when you were born',
    yourStarWords: 'birthday born birth year my star star of my year star of your year how old age light years',
    // A question in plain words (ui/ask.js, forge internal #555): the row that says what was understood, and the words
    // each piece is found by in this language (English is always read as well). `|` separates the words of one piece.
    ask: 'Understood: {what}',
    askSub: 'Press to light it on the map',
    askJoin: ' · ',
    askGroups: { starlink: 'Starlink', oneweb: 'OneWeb', kuiper: 'Kuiper', qianfan: 'Qianfan', gps: 'GPS', glonass: 'GLONASS', galileo: 'Galileo', beidou: 'BeiDou', iridium: 'Iridium', stations: 'crewed stations', debris: 'debris', geo: 'the geostationary ring', sats: 'satellites' },
    askPlace: 'over {place}',
    askOwner: 'from {owner}',
    askToday: 'launched today',
    askDays: 'launched in the last {n} days',
    askYear: 'launched in {year}',
    askWords: {
      over: 'over|above|in', from: 'from|of', launched: 'launched|launch|new', today: 'today', week: 'this week|week',
      month: 'this month|month', year: 'this year',
      groups: { stations: 'stations|space stations', debris: 'debris|space junk', geo: 'geostationary|geo', sats: 'satellites|satellite' },
    },
  },

  // A launch within a day (ui/countdown.js). The states are Launch Library's own status field;
  // it has no "scrubbed", so neither does this.
  countdown: {
    go: 'Go for launch',
    tbc: 'Time to be confirmed',
    tbd: 'Time not settled',
    hold: 'On hold: the count is paused',
    inFlight: 'In flight',
    success: 'Launched',
    deployed: 'Payload deployed',
    failure: 'The launch failed',
    partial: 'A partial failure',
    byPlan: 'By the plan. No newer word',
    byPlanClimbing: 'By the plan, climbing. No newer word',
    // {age} is ageInWords: "an hour ago".
    age: 'read {age}',
  },

  // The home's dated cards (ui/today.js): generated from what is loaded, never typed.
  today: {
    title: 'Today',
    moonTitle: '{phase} Moon',
    moonLine: '{pct} % lit · {next} on {date}',
    moonNext: ['new Moon', 'first quarter', 'full Moon', 'last quarter'],
    approachLine: '{value} · {detail}',
    launchedKicker: 'Last 30 days',
    launched: '{n} new objects in orbit',
    launchedLine: 'Newest: {name}',
    debris: 'Debris, by the numbers',
    debrisClose: 'Close the debris view',
    debrisTitle: 'Counts everything tracked in orbit. Reads the whole catalogue, about 1.5 MB',
  },

  // The home's first line (ui/sentence.js): ONE sentence that is true now, made of one or two of
  // these clauses. Each clause starts in lower case (the sentence capitalises its first) and is
  // filled from loaded data only; `sources` names where each one's data came from, for the tooltip.
  sentence: {
    one: '{a}.',
    two: '{a}, and {b}.',
    title: 'From {sources}. Press to go there',
    // How a crewed station is said inside a sentence, by the record its elements load as.
    names: { 'sat-25544': 'the ISS', 'sat-48274': 'Tiangong' },
    pass: '{name} passes over you {when}',
    // "Is due to": a launch time is a plan, and the sentence must stay true if it slips.
    launch: '{name} is due to launch {when}',
    showerToday: 'the {name} peak today',
    showerTomorrow: 'the {name} peak tomorrow',
    moonName: 'The Moon',
    // By Astronomy Engine's quarter number: only the new and the full Moon are counted down to.
    moonPhases: ['new', '', 'full', ''],
    moonToday: 'the Moon is {phase} today',
    moonOne: 'the Moon is one day from {phase}',
    moonDays: 'the Moon is {n} days from {phase}',
    moonLit: 'the Moon is {pct} % lit',
    crew: '{n} people are in orbit right now',
    crewOne: 'one person is in orbit right now',
    storms: '{n} storms are turning',
    stormOne: 'one storm is turning',
    approach: '{name} passes Earth {when}',
    launched: '{n} new objects reached orbit in 30 days',
    // 0077 W1-d: begin (public #503) the last clause, when no source answered: the clock's own date
    dateToday: 'today is {date}',
    dateClock: 'the clock is set to {date}',
    // 0077 W1-d: end
    sources: {
      pass: 'CelesTrak elements',
      launch: 'Launch Library 2',
      shower: 'the IMO shower calendar',
      moon: 'Astronomy Engine',
      crew: 'Launch Library 2',
      storms: 'GDACS',
      approach: 'NASA JPL',
      launched: 'CelesTrak',
      clock: 'your device’s clock', // 0077 W1-d
    },
  },

  // The wonder of the day (ui/today.js; the choice is ui/passport.js wonderOfTheDay): one line
  // over the dated cards, an event inside 30 days or else a famous thing whose turn the day is.
  wonder: {
    kicker: 'Wonder of the day',
    label: 'Wonder of the day: {title}',
  },

  // This week's story out of the catalogue (ui/story.js, public #450). Every {…} is computed from
  // the element sets loaded; `rule` is the question that was asked of them, printed under the answer.
  // "Our catalogue" is those sets and no more: Vanguard 1 is older than any active satellite, and
  // a title that said "the oldest thing in orbit" of a list it is not in would be a typed claim.
  story: {
    kicker: 'This week’s story · week {week}',
    label: 'This week’s story: {title}',
    ruleTitle: 'How it was worked out: {rule}',
    lowest: {
      title: 'Lowest in our catalogue: {name}',
      line: 'Never above {apogee} km, down to {perigee} km, a lap in {min} min.',
      rule: 'Lowest highest point of {n} element sets under 7 days old',
    },
    farthest: {
      title: 'Farthest out in our catalogue: {name}',
      line: 'Out to {apogee} km, back to {perigee} km, one lap in {lap}.',
      hours: '{n} hours',
      days: '{n} days',
      rule: 'Highest point of {n} element sets under 7 days old',
    },
    busiest: {
      title: 'Busiest height we hold: {lo} to {hi} km',
      line: '{n} of the {total} objects we hold fly there: {pct} in 100.',
      rule: 'Fullest {band} km of mean height in {n} sets under 7 days old',
    },
    oldest: {
      title: 'Oldest launch in our catalogue: {name}',
      line: 'Launched in {year}, {years} years up, a lap in {min} min.',
      rule: 'Earliest launch year of {n} element sets under 7 days old',
    },
  },

  // "Just happened" (internal #134): one row at the head of Coming up. {age} is ageInWords.
  happened: {
    flown: 'Lifted off {age}',
    lost: 'Launch failed {age}',
  },

  // The passport (ui/passport.js, spec 0041): where you have been, kept in this browser only.
  passport: {
    title: 'Passport',
    openTitle: 'Where you have been, kept in this browser only',
    // The row at the home's foot: "12 places · 3 of 25 trips".
    summary: '{places} · {n} of {total} trips',
    places: '{n} places',
    placeOne: '{n} place',
    // Said once, in the view: what this is and where it lives.
    kept: 'Kept in this browser only, never sent.',
    notKept: 'This browser keeps nothing, so nothing is here.',
    placesTitle: 'Places you opened',
    tripsTitle: 'Trips finished',
    outOf: '{n} of {total}',
    barLabel: '{n} of {total} trips finished',
    placeTitle: 'Go to {name}',
    noPlaces: 'No places yet. Open one on the map.',
    noTrips: 'No trips finished yet.',
    // Seen with your own eyes (public #395): a tick set on a card, the visitor's own word.
    seenTitle: 'Seen with your own eyes',
    // "Spotted", not "Seen it": the card's row above has "See it" (when and where to look), one letter away (internal #445).
    noSeen: 'Nothing ticked yet. A card has a Spotted button.',
    seenIt: 'Spotted',
    // The name of the card's quiet row (ui/cardextras.js skyControls), for a screen reader.
    toolsLabel: 'More for this object',
    seenOn: 'Seen {date}',
    seenTitleOff: 'Tick when you have seen it with your own eyes',
    seenTitleOn: 'Ticked as seen. Press to take the tick back',
    seenNotKept: 'This browser keeps nothing, so the tick will not stay',
    // The card's reminder for the thing's next dated event (data/ics.js): one calendar file.
    remind: 'Remind me',
    remindTitle: 'Downloads a calendar file with a reminder: {title}',
    forget: 'Forget me',
    forgetConfirm: 'Yes, forget',
    forgetTitle: 'Clears your passport, hearts, scores, path ticks and sound',
    forgotten: 'Forgotten. This browser holds nothing now.',
    // The end card's stamp: "Trip 7 of 25 · 7 October 2026". {date} is the visitor's own day.
    stamp: 'Trip {n} of {total} · {date}',
    // Under it, the places (public #240): "41 places opened so far", the Passport view's own count.
    stampPlaces: '{places} opened so far',
    // A trip card's line for a trip left in the last 24 hours.
    resume: 'Continue from stop {n}',
  },

  // The account slot of the tool rail (ui/platformtrack.js): drawn only where the Space Radar platform has loaded and said
  // who is here, never on a copy of the map run from a folder. {name} is the nickname the visitor chose.
  account: {
    signIn: 'Sign in',
    open: 'Your account',
    openNamed: 'Your account, {name}',
  },

  // The Sources sheet's last section (ui/status.js; spec 0041 task 4, internal #437): what the site
  // keeps in this browser, in the place that already says where everything comes from. Each line
  // is held to the code by tests/test_passport.mjs and tests/test_place_privacy.mjs.
  kept: {
    title: 'What this site keeps on your device',
    lines: [
      'Your passport: places opened, trips finished, things ticked as seen.',
      'Your hearts: the things you keep as favourites.',
      'Your score on each trip’s three questions, and the learning-path steps you marked as done.',
      'Your sound and voice choice, and how you left the panels.',
      'A copy of the data it last read, so the map opens without a connection.',
      'While a screen plays on its own, a short log of its trips, for this tab only.',
    ],
    place: 'Your place is rounded to a tenth of a degree and held only while this page is open.',
    none: 'None of this is sent anywhere. The map needs no account, and analytics runs only if you say yes. Forget me, in the Passport, clears the passport, the hearts, the scores, the path ticks and the sound choice.',
  },

  // Which commit this site was built from (public #291; ui/status.js `builtFrom`): one line at the
  // foot of the Sources sheet, a link to that commit on GitHub. Read from /build.json when the sheet
  // opens (scripts/build_info.py writes it at deploy); a copy run from a folder has none, and then
  // there is no line. {sha} is seven characters in the line and the whole commit in the address;
  // {date} is the day of the build, UTC, "12 October 2026".
  buildInfo: {
    line: 'Built from {sha}, {date}',
    title: 'The commit this site was built from, on GitHub',
    href: 'https://github.com/Sara-Managed-Projects/space-radar/commit/{sha}',
  },

  // "Is this what space looks like?" (internal #250, spec 0067 task 4): the honest answer, once, in
  // the Sources sheet, which is the app's About. Three kinds of picture, and what each is. A
  // nebula's own card says how ITS colours were made (COPY.exposure); this is the general case.
  // Held to the code by tests/test_small_issues.mjs: every nebula row is a licensed photograph, a
  // world's map is a file of registry/models.yaml, an exoplanet's face says "Artist's impression".
  realLook: {
    title: 'Is this what space looks like?',
    lead: 'Where things are, and how they move, is measured or computed. How they look comes from three kinds of picture.',
    kinds: [
      ['A 3D model', 'The nebulae and galaxies are 3D models built from published measurements, their light taken from telescope photographs (long exposures); one without a model yet is a soft glow of its size. To the eye the same gas is a faint grey glow. A card can show the photograph beside its model.'], // 0078 r14-neb-b
      ['A map on a model', 'Planets and moons are globes wearing maps made from spacecraft pictures, some of them smoothed by an artist. Spacecraft are 3D models: NASA\u2019s published files where they exist, and our own builds from published measurements and pictures. Each card says which. The light on them is computed for the moment shown.'],
      ['An artist\u2019s impression', 'Nobody has seen the surface of a planet of another star. Those faces are imagined from a measured size and temperature, and their cards say so.'],
    ],
    foot: 'Sizes and distances are sometimes changed so that a thing can be seen at all. Where they are, the card or the picture says so.',
  },

  // Debris as a problem (ui/debris.js; the counting is data/satcat.js). Its sentences are filled
  // from CelesTrak's catalogue: none of the numbers is written here.
  debris: {
    title: 'Debris in orbit',
    reading: 'Reading the catalogue, about 1.5 MB',
    failed: 'The catalogue could not be read.',
    retry: 'Try again',
    empty: 'The catalogue lists nothing in orbit.',
    lead: '{gone} of the {total} things tracked in orbit no longer work.',
    kinds: { debris: 'pieces of debris', rocket: 'spent rocket bodies', dead: 'dead satellites', working: 'working satellites' },
    bandsTitle: 'By height',
    bands: {
      low: 'Under 600 km',
      crowded: '600 to 1 000 km',
      upper: '1 000 to 2 000 km',
      medium: '2 000 to 34 000 km',
      geo: 'Around 36 000 km',
      beyond: 'Beyond 37 600 km',
      stretched: 'Stretched orbits',
    },
    bandAria: '{band}: {total} in all. {debris} debris, {rocket} rocket bodies, {dead} dead satellites, {working} working.',
    show: 'Show on the map',
    hide: 'Hide from the map',
    showTitle: 'Every piece of debris and spent rocket, coloured by kind',
    drawn: '{n} dots: grey is debris, yellow a spent rocket. Each is at its real height and tilt, at a made-up place on its orbit.',
    storiesTitle: 'From the catalogue',
    oneObject: 'One object',
    objects: '{n} objects',
    oneLaunch: 'one launch',
    launches: '{n} launches',
    oneThing: 'One thing',
    things: '{n} things',
    storyLaunched: '{objects} from {launches} joined the catalogue in the week to {date}.',
    storyCameDown: '{things} came down in that week.',
    storyCameDownBiggest: '{things} came down in that week, the largest of them {name}.',
    storyCloud: 'The biggest cloud of debris is from {name}: {pieces} pieces still in orbit.',
    storyClouds: 'The biggest clouds of debris: {name}, {pieces} pieces still up; then {name2}, {pieces2}, and {name3}, {pieces3}.',
    storyOldest: 'The oldest thing still in orbit is {name}, launched in {year}: {years} years of laps.',
    // "From about 10 cm": NASA's Orbital Debris Program Office FAQ, read 2026-10-06 ("Large orbital
    // debris (> 10 cm) is tracked routinely by the U.S. Space Surveillance Network"),
    // https://orbitaldebris.jsc.nasa.gov/faq/. No other number in these sentences is written here.
    // What is too small to track: ESA's modelled counts (ui/debris.js ESA_MODEL carries the numbers,
    // the page and the day it was read). {mid} and {small} are millions.
    untracked: 'Too small to track, by ESA’s model: about {mid} million pieces of 1 to 10 cm and {small} million of 1 mm to 1 cm, as of {when}. An estimate, not a count.',
    untrackedSource: 'ESA space environment statistics',
    honesty: 'Counted from CelesTrak’s catalogue as read on {date}: what radar can track, from about 10 cm across. Smaller pieces are far more numerous and are in no catalogue. Where a dot is along its orbit is illustrative.',
    // 1.7.6 (A9): said only when the harvester's tiles were found; the lines above stay for when they were not.
    drawnPlaced: '{n} dots: grey is debris, yellow a spent rocket. {placed} are where their own element sets put them; the other {rest} are at their real height and tilt, at a made-up place on the orbit.',
    honestyPlaced: 'Counted from CelesTrak’s catalogue as read on {date}: what radar can track, from about 10 cm across. Smaller pieces are far more numerous and are in no catalogue. Places come from CelesTrak’s element sets of {built}; a dot with no published element set is at a made-up place on its orbit, and its card says so.',
  },

  // The card's badge for the far-bodies layer, whose records are filed under the asteroid and comet
  // classes for their glyph and model (ui/cards.js klassLabel).
  klassFar: {
    dwarf: 'Dwarf planet',
    interstellar: 'Interstellar object',
  },

  moments: {
    title: 'What are you here for',
    wonder: {
      id: 'wonder',
      label: 'Wonder',
      hint: 'Fly around and tap anything.',
    },
    now: {
      id: 'now',
      label: 'Now',
      hint: 'What is above your head this minute.',
    },
    next: {
      id: 'next',
      label: 'Next',
      hint: 'What is coming, and when.',
    },
  },

  // Sound (spec 0035): off until the visitor turns it on, and remembered once they have. The words
  // say the state, not the action, on the toggle ("Sound: off"), and the action on the mute in the
  // bars ("Mute"), because a bar button is pressed mid-trip by somebody who already hears it.
  audio: {
    on: 'Sound: on',
    off: 'Sound: off',
    toggleTitle: 'Music and sounds. Off until you turn it on; remembered on this device.',
    mute: 'Mute',
    unmute: 'Sound',
    muteTitle: 'Turn the music and sounds off',
    unmuteTitle: 'Turn the music and sounds on',
    panelTitle: 'Sound',
    panelNote: 'A quiet score for the map and its trips. Nothing is downloaded until you turn it on.',
    creditsLine: 'Music and sounds: {credits}',
    // Spec 0069 task 5. The registry's own line (registry/narration.yaml `voice.credit`, carried
    // by CREDITS.md section 9b): tests/test_narration.mjs holds the three to one string.
    narrationCredit: 'Narration: a synthetic voice, Kokoro-82M (af_heart), Apache-2.0',
  },

  // 0077 W1-f: begin
  // A far dwarf planet's drawing (scene/dwarfs.js, ui/cards.js dwarfDrawingLine; internal #865).
  // {bv}, {vr}: its colour indices; {albedo}: its geometric albedo; {a} {b} {c}: Haumea's axes, km.
  dwarfLook: {
    colour: 'Drawn in the colour its light measures (B\u2212V {bv}, V\u2212R {vr}), as bright as its surface reflects (albedo {albedo}) on a scale squeezed so the darkest of these worlds still shows.',
    colourRed: 'Drawn in the colour its light measures (B\u2212V {bv}, V\u2212R {vr}), one of the reddest things in the Solar System, as bright as its surface reflects (albedo {albedo}) on a scale squeezed so the darkest of these worlds still shows.',
    shapeEgg: 'Its shape is the egg its light curve and a 2017 stellar occultation measured, {a} \u00d7 {b} \u00d7 {c} km.',
    shapeMeasured: 'Its shape is the one stellar occultations measured.',
    shapeUnknown: 'Its shape has never been measured, so it is drawn round.',
    ring: 'Its ring is at its measured distance, width and opacity; how the ring is tilted on the sky is not drawn.',
    faintRings: 'Its two rings, found in 2023, are too faint to see at their real opacity, so they are not drawn.',
    surface: 'No telescope has resolved its surface: nothing on it is drawn, and it is drawn still, not turning.',
    source: 'Numbers: {src}.',
  },
  // 0077 W1-f: end

  // A world with a second face on its card (scene/worlds.js `faces`, 2026-10-06, public #417).
  // Venus: NASA's Magellan page, read 2026-10-06, has the radar mapping begin on 15 September 1990
  // and "finished coverage at 98%" in September 1992.
  worldFace: {
    // 0077 W1-f: begin
    // Titan (scene/worlds.js TITAN_RADAR; registry/textures.yaml titan-radar). Cassini's RADAR swaths
    // through flyby T104 (January 2015); the mosaic covers 0.61 of the sphere (scripts/build_titan_maps.py).
    titan: {
      title: 'Titan, two ways',
      modes: { own: 'Infrared', radar: 'Radar' },
      notes: {
        own: 'Titan\u2019s ground as Cassini\u2019s camera saw it through the haze in near-infrared light (938 nm), in the haze\u2019s orange. The seas in the north are darkened along the outlines Cassini\u2019s radar drew, and from close, where the Sun is mirrored in them, they glint: where the glint falls is worked out; its size and brightness are illustrative.',
        radar: 'Strips of Titan\u2019s ground as Cassini\u2019s radar saw it through the haze, 2004 to 2015: bright is rough ground or ground tilted toward the radar, dark is smooth, and the seas of liquid methane and ethane are black. The grey is ours: radar has no colour. The radar saw 61 % of Titan; between its strips the infrared map shows through, dimmed, in orange. USGS Astrogeology and NASA/JPL-Caltech, public domain.',
      },
    },
    // 0077 W1-f: end
    venus: {
      title: 'Venus, two ways',
      modes: { own: 'Clouds', surface: 'Ground' },
      notes: {
        own: 'The cloud tops, which is all an eye or a telescope ever sees of Venus.',
        surface: 'The ground under the clouds, mapped by radar from orbit by NASA\u2019s Magellan between 1990 and 1992. Bright is rough ground and dark is smooth. The orange is added, and the strips Magellan missed are filled in from their edges. It is lit by the Sun as if the clouds were not there: its mountains and scarps from Magellan\u2019s altimeter, drawn six times taller, cast their shadows. It does not move with the clouds.',
      },
    },
    // 2026-10-07: the four giants' second face, Hubble's yearly OPAL maps (registry/textures.yaml
    // `<id>-hubble`; the dates are the FITS headers' DATE-OBS and the READMEs', read 2026-10-07 at
    // https://archive.stsci.edu/hlsp/opal). A giant has no surface: the map is one day's clouds.
    // What Hubble could not see from the Earth is said, because it is filled and not measured. The
    // credit is in the note because CC BY 4.0 asks for it beside the picture.
    jupiter: {
      title: 'Jupiter, two ways',
      modes: { own: 'Artist\u2019s map', hubble: 'As Hubble saw it' },
      notes: {
        own: 'An artist\u2019s map, made from spacecraft pictures and smoothed (Solar System Scope). It is the picture most people know.',
        hubble: 'Jupiter as Hubble mapped it on 11 December 2025. The bands are where they were that day, and no cloud is where it is today. The colours are Hubble\u2019s red, green and violet filters, a little yellower than an eye would see. NASA, ESA, A.A. Simon, M.H. Wong (OPAL), CC BY 4.0, adapted.',
      },
    },
    saturn: {
      title: 'Saturn, two ways',
      modes: { own: 'Artist\u2019s map', hubble: 'As Hubble saw it' },
      notes: {
        own: 'An artist\u2019s map, made from spacecraft pictures and smoothed (Solar System Scope). It is the picture most people know.',
        hubble: 'Saturn as Hubble mapped it on 29 August 2025, in its red, green and violet filters, a little yellower than an eye would see. The strip at the equator that the rings hid that day is filled in from the clouds either side of it. NASA, ESA, A.A. Simon, M.H. Wong (OPAL), CC BY 4.0, adapted.',
      },
    },
    uranus: {
      title: 'Uranus, two ways',
      modes: { own: 'Artist\u2019s map', hubble: 'As Hubble saw it' },
      notes: {
        own: 'An artist\u2019s map, made from spacecraft pictures and smoothed (Solar System Scope). It is the picture most people know.',
        hubble: 'Uranus as Hubble mapped it on 23 October 2025. The planet lies on its side with its north pole toward us, so Hubble saw only the northern half; the southern half is given the colour of the equator, not guessed. NASA, ESA, A.A. Simon, M.H. Wong (OPAL), CC BY 4.0, adapted.',
      },
    },
    neptune: {
      title: 'Neptune, two ways',
      modes: { own: 'Artist\u2019s map', hubble: 'As Hubble saw it' },
      notes: {
        own: 'An artist\u2019s map, made from spacecraft pictures and smoothed (Solar System Scope). It is the picture most people know.',
        hubble: 'Neptune as Hubble mapped it on 24 August 2025: paler than the famous pictures. The far north was out of Hubble\u2019s sight and is given the colour of the last clouds it saw, not guessed. NASA, ESA, A.A. Simon, M.H. Wong (OPAL), CC BY 4.0, adapted.',
      },
    },
  },

  // Spec 0067: the shutter. The gas clouds in space pictures are real and faint; a photograph's
  // colour is minutes of collected light, and sometimes single gases mapped to colours an eye would
  // not see. The control's line says which exposure is on; the card's lines say how this object's
  // picture was made (`colours` in registry/nebulae.yaml picks the sentence, `filters` fills it).
  exposure: {
    panelTitle: 'Exposure',
    modes: { eye: 'Eye', camera: 'Camera', deep: 'Deep' },
    notes: {
      eye: 'What you would see from a dark place: faint and grey.',
      camera: 'A long exposure: minutes of light, as a camera keeps it.',
      deep: 'An observatory\u2019s stretch: the faintest gas lifted.',
    },
    real: 'The gas is real, and faint: to the eye at a telescope it is a grey glow, because the night eye sees no colour. The map draws it as a 3D model; the photograph the slider shows is a long exposure.', // 0078 r14-neb-b
    colours: {
      broadband: 'It was taken through broad colour filters ({filters}), so the colours are close to what a far more sensitive eye would see.',
      mixed: 'It was taken through broad colour filters with a narrow one for glowing hydrogen added ({filters}), so the red gas is stronger here than an eye would find it.',
      narrowband: 'Its colours are mapped: each one is the light of a single gas through a narrow filter ({filters}), chosen to show the structure, not what an eye would see.',
      // Webb's pictures (2026-10-06): light no eye sees at all, so every colour is a choice.
      infrared: 'It was taken in infrared light, which no eye can see ({filters}), so every colour here is chosen: it shows what is there, not what an eye would see.',
      unstated: 'Its archive does not say which filters were used, so we do not say whether these are the colours an eye would see.',
    },
    part: 'It shows {part}, not the whole of it.',
    // 0078 r14-neb-b: under "Compare with the photograph", the one place the photograph is shown.
    creditLead: 'Picture: ',
    creditTail: ' \u00b7 {licence}, edges faded and sky darkened by us',
  },

  // Measured or Film (spec 0073 requirement 8; scene/exposure.js createDrawn, ui/exposure.js lookPanel):
  // two words in a row beside Exposure. No line under the row: each word's tooltip says what it does,
  // in under 60 characters. The postcard's word is COPY.print.look (copy/en.js).
  look: {
    panelTitle: 'Look',
    modes: { measured: 'Measured', film: 'Film' },
    titles: {
      measured: 'Only what is measured or modelled, at true rate',
      film: 'Adds generated detail and illustrative weather',
    },
  },
  // What a world's card says about the look, at the end of its weather line (scene/weather/index.js),
  // only on a world the look changes; and the sentences of that line that differ under Measured,
  // because what they describe in Film is not drawn (registry/weather.yaml `measured: hidden`).
  lookSaid: {
    measured: 'Measured look: nothing generated or illustrative is drawn on it.',
    film: 'Film look: generated detail and illustrative weather are drawn.',
    worlds: {
      saturn: 'Weather: the bands move at the wind speeds Cassini measured. Modelled motion, not today’s clouds.',
    },
    also: {
      venus: 'Lightning on Venus has been reported and is still debated; none is drawn.',
    },
    turning: {
      jupiter: 'Seen close, Oval BA and three white ovals turn where the map has them.',
    },
    poles: {
      jupiter: 'The cyclones round each pole are modelled from Juno’s observations of 2017, eight round one in the north and five in the south: a reconstruction, not a photograph.',
    },
    // The Sun's card (ui/cards.js sunLine), while its detail is drawn.
    sun: {
      measured: 'Measured look: the generated grain is off, and the corona and the prominences are held still.',
      film: 'Film look: the grain is generated, and the corona and the prominences move as drawn, not as measured.',
    },
  },

  // The sky in other light (registry/otherlight.yaml, scene/otherlight.js): the chooser in What to
  // show. Each note is the honest line: which light, and that its colours are not an eye's.
  otherLight: {
    panelTitle: 'Other light',
    bands: { visible: 'Visible', nearinfrared: 'Near infrared', infrared: 'Mid infrared', microwave: 'Microwave', gamma: 'Gamma rays' },
    notes: {
      visible: 'The sky as eyes and cameras see it.',
      nearinfrared: 'Near infrared, false colour: starlight through the dust.',
      infrared: 'Mid infrared, false colour: warm dust and cool stars.',
      microwave: 'Microwaves, as brightness: the Galaxy over the oldest light.',
      gamma: 'Gamma rays, false colour: pulsars, blazars, cosmic-ray glow.',
    },
    // What the survey's own composite shows as red, green and blue (the buttons' tooltips).
    colours: {
      nearinfrared: 'Red is 2.2 µm, green 1.7 µm, blue 1.2 µm (2MASS)',
      infrared: 'Red is 22 µm, green 4.6 µm, blue 3.4 µm (WISE)',
      microwave: 'One band, 94 GHz, drawn as brightness (WMAP)',
      gamma: 'Red is 0.3 to 1 GeV, green 1 to 3, blue above 3 (Fermi)',
    },
    mixLabel: 'From the visible sky to {band}',
    mixLabelFrom: 'From {from} to {band}',
    mixValue: '{pct} % {band}',
    // Forge #565: the slider can start from a second band instead of the visible sky.
    fromLabel: 'From',
    fromGroup: 'The light the slider starts from',
    blink: 'Blink',
    blinkTitle: 'Jump to the other end of the slider',
    // Why two lights show different skies: a pair's own sentence (key "<from>_<to>", either order), or the general one.
    whyPair: { nearinfrared_infrared: 'Near infrared sees past the dust; mid infrared sees it glow.' },
    whyAny: 'Two lights, one sky: each shows what the other hides.',
    loading: 'Fetching the picture of the whole sky.',
    failed: 'That picture did not arrive. The sky is as it was.',
    creditLead: 'Survey: ',
    creditAnd: ' and ',
    creditTail: '. Tiles: CDS, Strasbourg.',
  },

  // Earth data overlays (registry/overlays.yaml, scene/earthoverlay.js): one measured map over the
  // globe, with its legend, the day it is of and whose data it is.
  overlay: {
    panelTitle: 'Earth data',
    // ui/overlaykey.js: the key in the sidebar while a map is over the globe.
    keyTitle: 'On the globe now',
    keyOff: 'Take it off',
    keyOffTitle: 'Show the Earth as it is',
    none: 'None',
    loading: 'Asking NASA for the picture.',
    failed: 'That picture did not arrive. The globe is as it was.',
    noEarth: 'Shown on the Earth, when it is in view.',
    // {what} is the registry row's own sentence; {date} "3 October 2026" or "June 2026".
    line: '{what} {dated} {made} {credit}',
    dated: { daily: 'The picture is of {date}.', monthly: 'The picture is the mean of {date}.' },
    made: {
      measured: 'Measured from orbit; clear where nothing was seen.',
      analysed: 'Measured, with the gaps filled in.',
      modelled: 'A weather model fed with measurements, not a direct picture.',
    },
    credit: 'Data: {credit}, through NASA GIBS. A map of data, not a photograph.',
    // The wind (scene/wind.js, data/wind.js): NOAA's forecast model, drawn as moving streaks.
    wind: {
      title: 'Wind',
      loading: 'Asking for the wind field.',
      failed: 'The wind field did not arrive. The globe is as it was.',
      what: 'The wind ten metres above the ground; colour is its speed.',
      dated: 'The forecast is for {date}, {time} UTC.',
      mean: 'About {mean} m/s on average, up to {max}.',
      sped: 'The streaks move {n} hours of wind in a second.',
      spedDay: 'The streaks move a day of wind in a second.',
      still: 'Each streak is a piece of the flow, standing still.',
      credit: 'Data: {credit}. A weather model, not a measurement.',
    },
    // The sea's currents (scene/currents.js, data/currents.js): streaks that follow the surface current,
    // coloured by the sea's temperature. Two datasets and two days, so the sentence dates each.
    currents: {
      title: 'Ocean currents',
      loading: 'Asking for the ocean currents.',
      failed: 'Today’s ocean currents are not here. The globe is as it was.',
      what: 'Currents at the sea’s surface; colour is the water’s temperature.',
      dated: 'Worked out from the height of the sea that satellites measured on {date}: the steady flow, with no tides or wind drift, least sure on the equator.',
      tempDated: 'Temperature measured on {date}, gaps filled.',
      tempMissing: 'A grey streak is water with no temperature in the data.',
      sped: 'The streaks move {n} days of drift in a second; a long streak is fast water.',
      spedHours: 'The streaks move {n} hours of drift in a second; a long streak is fast water.',
      still: 'Each streak is a piece of the flow, standing still; a long one is fast water.',
      credit: 'Data: {credit}.',
    },
    legendAria: '{title}, from {low} to {high} {unit}',
    legendHigh: '{high} {unit}',
  },

  // Constellation figures that draw themselves (scene/figures3d.js): the line under a stop.
  figures: {
    line: 'The figures are a tradition, drawn by us; the stars at their corners are at their measured distances.',
    lineSky: 'The figures are a tradition, drawn by us, over the stars as they are seen from Earth.',
    ecliptic: 'The dashed line is the ecliptic, the Sun\u2019s path through the year.',
    // A corner star's own distance label where the figure is seen from the side (scene/figures3d.js, internal #387).
    distance: '{n} ly',
    namedDistance: '{name}, {n} ly',
  },

  // Colour keys (spec 0026 req 11).
  colourKey: {
    title: 'Colour by',
    unknown: 'not known for these',
    scope: 'Counting what is drawn from here, on the layers that are on.',
    // "What it is": a dot is drawn in its LAYER's colour (a rocket body on "Bright enough to see"
    // is sky blue), so the class rows are counts, and the layer swatches above are the key.
    byLayer: 'Shape is what it is; colour is its layer.',
    // Two shapes that are not classes (scene/glyphatlas.js glyphFor), counted out of the rows above.
    crewed: 'of those, built to carry a crew',
    swarm: 'of those, in a big constellation',
  },

  // The card's trajectory chart (spec 0026 req 14).
  trajectory: {
    label: 'Its path, the next lap and a half',
    ariaLabel: 'Height over time, and the ground track on a flat map',
    km: '{n} km',
    now: 'now',
    laps: '1½ laps later',
    north: 'N',
    south: 'S',
    note: 'Worked out from the same elements as the dot; the map is the ground directly below it.',
  },

  // Spec 0048: the next ninety minutes of an Earth orbiter, in time (sky/timefacts.js). Every
  // number here is worked out from the same elements as the dot, and the orbit count says it is
  // inferred because it carries a catalogue count forward.
  timeFacts: {
    label: 'The next 90 minutes',
    barLabel: 'Sunlight and shadow over the next 90 minutes: {parts}',
    barSunlit: '{mins} min in sunlight',
    barShadow: '{mins} min in Earth’s shadow',
    now: 'now',
    end: '+90 min',
    // Counting down in the clock's own time: at 1x that is yours; scrubbed, it is the time shown.
    entersShadowIn: 'Enters Earth’s shadow in {mins}',
    entersSunlightIn: 'Comes out into sunlight in {mins}',
    // Faster than a minute a second, a countdown is a blur; the clock time of the event is not.
    entersShadowAt: 'Enters Earth’s shadow at {time}',
    entersSunlightAt: 'Comes out into sunlight at {time}',
    allSunlit: 'In sunlight for all of the next 90 minutes',
    allShadow: 'In Earth’s shadow for all of the next 90 minutes',
    minutes: '{n} min',
    underAMinute: 'under a minute',
    // A lap runs from one northbound equator crossing to the next (sky/timefacts.js).
    lapIn: 'Completes this lap in {mmss}',
    lapAt: 'Completes this lap at {time}',
    orbit: 'Orbit {n} since launch',
    orbitNote: 'Inferred: the catalogue’s count at the elements’ epoch, plus the laps since.',
    // The year from the international designator ("1998-067A"); the day comes with SATCAT (task 2).
    launched: 'Launched in {year}',
    // The bar's own two lines on the card view (spec 0061 §4, row D): the light now on the left, the
    // next change on the right, and under the bar where the lap ends. Short, because they sit beside
    // a bar 320 px wide; the full sentences above stay in "Its path".
    nowSunlit: 'In sunlight',
    nowShadow: 'In Earth’s shadow',
    shadowIn: 'shadow in {mins}',
    sunlightIn: 'sunlight in {mins}',
    shadowAt: 'shadow at {time}',
    sunlightAt: 'sunlight at {time}',
    lapEndsIn: 'lap ends in {mmss}',
    lapEndsAt: 'lap ends at {time}',
  },

  // A launch's satellites as one thing (spec 0026 req 17).
  train: {
    label: 'In a train',
    oneOf: 'One of {n} launched together ({designator}).',
    youLead: 'This one leads.',
    leads: '{name} leads; this one is {position} in the line.',
    stillRaising: 'Still climbing as one line, about {alt} km up — the string of lights people report.',
    spreadOut: 'Spread out now, about {alt} km up; no longer a line in the sky.',
  },

  // Things that ride on other things. Two rows in registry/oddities.yaml are `attached`: they
  // are not objects in space, they are parts of objects in space, so they have no dot of their
  // own and are reached from the carrier's card instead. These two blocks are the two ends of
  // that link -- "also aboard" on the spacecraft, "riding on" on the part.
  aboard: {
    label: 'Also aboard',
    openTitle: 'Open the card for this',
    // Said once, on the carrier's card, because it is true of every row in the list and the
    // alternative is a visitor wondering why they cannot tap the thing they can see.
    note: 'These have no dot of their own. They are exactly where this spacecraft is, because they are bolted to it.',
    backTitle: 'Open the card for the spacecraft carrying this',
  },

  // The myth block. On this subject the debunk is reliably the better story: Alan Shepard's golf
  // shot was 40 yards and not 200, the Roadster never goes near the asteroid belt, and the
  // tardigrades on the Moon are dehydrated tuns in epoxy. Every correction in the registry
  // carries a source, because a debunk with no source is a rumour going the other way.
  myth: {
    label: 'Often said',
    line: '{claim} — {correction}',
    // For a myth that is not settled. The Beatles story is disputed by the man who produced the
    // Golden Record; saying "wrong" would be making the same mistake in the other direction.
    contested: 'Often said, and genuinely disputed: {claim} — {correction}',
  },

  source: {
    prefix: 'Source',
    unknown: 'Source not recorded',
    fetched: 'read {age}',
    // A rover that still drives (Curiosity, Perseverance): the waypoint of NASA's mission map its marker stands at
    // (ui/cards.js positionAsOfLine; the sol and the day are registry/sites.yaml's, refreshed each month).
    waypoint: 'Position: NASA’s waypoint for sol {sol} ({date})',
  },

  // Photo mode (public #288, ui/photomode.js): Share's "Photo mode". Everything off the screen, a
  // frame in one of four shapes, and the picture saved through the postcard's own path.
  photo: {
    title: 'Compose a picture',
    barLabel: 'Picture',
    shapesLabel: 'Shape',
    shapes: { '16:9': '16:9', '1:1': '1:1', '4:5': '4:5', '9:16': '9:16' },
    shapeTitle: 'Frame the picture at {shape}',
    caption: 'Caption',
    captionTitle: 'The strip with the name, the date and the address',
    save: 'Save picture',
    saveTitle: 'Save what is inside the frame as a JPEG',
    saveTitlePng: 'Save what is inside the frame as a PNG',
    timeLabel: 'Time',
    earlier: 'Earlier',
    later: 'Later',
    timeTitle: '{dir} by {unit}, as the time pill steps',
    lens: 'Lens',
    lensValue: '{n}°',
    lensTitle: 'Field of view, {n} degrees. Narrow is a long lens; wide takes in more',
    png: 'PNG',
    pngTitle: 'Save without loss, as a larger file',
    share: 'Share',
    shareTitle: 'Hand the picture to this device’s share sheet',
    sharedSaved: 'This device would not share it. Picture saved instead',
    done: 'Leave photo mode',
    making: 'Making the picture',
    saved: 'Picture saved',
    failed: 'The picture could not be made just now',
    // The strip's last line: a composed picture travels without the card that says how it was drawn.
    honesty: 'Drawn from measured positions, not a photograph',
  },

  // Spec 0051: what you can see tonight (sky/tonight.js tonightWords). The place is a guess from the
  // device's time zone unless the visitor set one, and says so; the Tonight tab (spec 0061) shows it.
  tonight: {
    title: 'Tonight',
    // One line each in the sidebar (spec 0061 req 11).
    placeGuess: 'Near {place}, guessed from your time zone',
    placeSet: 'From {place}',
    // The browser gave the coordinates and no name: the place is the visitor's own, and "near"
    // because the app keeps it only to a tenth of a degree, about 11 km (spec 0051 req 3).
    placeMine: 'From near your place',
    placeShared: 'From {place}, shared with you',
    noPlace: 'Set where you are to see what passes over.',
    coords: '{lat}, {lon}',
    working: 'Working out tonight’s passes…',
    // "International Space Station · 21:03 · from SW to NE, about five fists above the horizon at
    // its highest (52°) · 5 min": direction and fist words are the card's own (copy/en.js above).
    passLine: '{name} · {time} · from {from} to {to}, {fists} at its highest ({deg}°) · {mins} min',
    startsIn: 'Starts in {countdown}',
    // Scrubbed, a countdown from a clock that is not now would count to nothing: the clock time.
    startsAt: 'Starts at {time}',
    upNow: 'Up now, look {dir}',
    showMe: 'Show me',
    showMeTitle: 'Open the sky from your place, facing where it rises',
    guessCaveat: 'A guessed place: set your town for real times.',
    // After the name of a pass that has no words of its own (sky/gloss.js): what it is and when it went up.
    satLaunched: 'a satellite launched in {year}',
    rocketLaunched: 'a spent rocket stage launched in {year}',
    // The place button while the place is a guess (ui/tonight.js): it opens the city box and goes to its field.
    setPlace: 'Set your place',
    // THE PASS AS DRAWN (spec 0061 task 5, ui/tonight.js): the name, three numbers with their
    // units under them, and the way it goes. passLine above stays the whole account: the block's
    // accessible name and a list row's tooltip.
    unitRises: 'rises',
    unitHigh: 'at its highest',
    unitLong: 'min in view',
    degrees: '{deg}°',
    path: 'From {from} to {to}',
    rowDetail: '{time} · {deg} up · {mins} min',
    // Nothing tonight: the empty line, and the next one on a line of its own.
    nothingTonight: 'Nothing bright passes over tonight.',
    nextPass: 'Next: {when} · {name}',
    nothingAtAll: 'Nothing bright passes over for three days.',
    darkFrom: 'Dark from {time}',
    darkUntil: 'Dark until {time}',
    darkNow: 'Dark now',
    neverDark: 'It does not get dark tonight',
    moonRises: 'Moon {pct} %, rises {time}',
    moonUp: 'Moon {pct} %, up now',
    moonDown: 'Moon {pct} %, below the horizon',
    more: 'More passes',
    fewer: 'Fewer passes',
    arcLabel: 'Its path across the sky: rises in the {from}, highest {deg}° up, sets in the {to}',
    // The arc's compass letters (ui/skyarc.js), as the trajectory chart spells its N and S.
    cardinals: { N: 'N', E: 'E', S: 'S', W: 'W' },
    // TONIGHT'S BEST (internal #358, sky/tonightbest.js): one ranked list, one line a row. A pass
    // is its three moments in one mono line (pub #448): appears, highest, gone.
    best: {
      title: 'Tonight’s best',
      nothing: 'Nothing stands out tonight.',
      rowTitle: 'Show it on the sky',
      passLine: '{t0} {d0} · {t1} {deg}° {d1} · {t2} {d2}',
      // Brightness, at the right of a row's name: lower is brighter, and a dash is "not known".
      mag: 'mag {mag}',
      passAria: '{name}: appears {t0} {d0}, highest {t1} at {deg}° {d1}, gone {t2} {d2}, magnitude {mag}.',
      fades: 'It fades into the Earth’s shadow before it sets.',
      appears: 'It comes out of the Earth’s shadow part-way up.',
      notVisible: 'Not visible: the sky is bright or it is in shadow.',
      rocket: 'Rocket body · {name}',
      debris: 'Debris · {name}',
      planetLine: 'best {time} · {deg}° up, {dir}',
      moonTitle: 'Moon · {phase} · {pct} %',
      moonSets: 'sets {time}',
      moonRises: 'rises {time}',
      moonAllNight: 'up all night',
      phases: {
        new: 'new', waxingCrescent: 'waxing crescent', firstQuarter: 'first quarter', waxingGibbous: 'waxing gibbous',
        full: 'full', waningGibbous: 'waning gibbous', lastQuarter: 'last quarter', waningCrescent: 'waning crescent',
      },
      showerLine: 'up to {zhr} an hour · best {time}, {dir}',
      // A nebula, a cluster or a galaxy the site has a photograph of (sky/tonightbest.js deepSkyTonight).
      dsoLine: 'best {time} · {deg}° up, {dir} · {how}',
      dsoNeeds: { eye: 'by eye', binoculars: 'binoculars' },
      // "My view faces west" (internal #300): the list limited to a window's part of the sky.
      view: 'My view',
      viewHeight: 'How high it must be',
      facings: { any: 'All round', n: 'North', e: 'East', s: 'South', w: 'West' },
      facingTitles: { any: 'The whole sky', n: 'Only what is best in the north', e: 'Only what is best in the east', s: 'Only what is best in the south', w: 'Only what is best in the west' },
      heights: { 0: 'Any height', 15: 'Above 15°', 30: 'Above 30°' },
      viewNothing: 'Nothing passes through that part of the sky tonight.',
      darkHours: 'Dark {from} to {to}',
      moonless: 'no Moon, a dark night',
      moonBright: 'Moon {pct} % hides faint stars',
      moonFaint: 'Moon {pct} %, little light',
      neverDark: 'It does not get dark tonight.',
      // The three names drawn on a pass's arc across the sky.
      markEnds: '{time} {dir}',
      markPeak: '{time} {deg}°',
      honesty: 'Computed for your place. Brightness is an estimate.',
    },
    // THE SKY'S CONTROLS (internal #351, #356, #357; pub #454), in the Tonight view: the field of
    // view, what is drawn over the stars, how dark the visitor's own sky is, and red light.
    settings: 'More sky settings',
    skybar: {
      title: 'The sky',
      field: 'Field of view',
      fields: { eye: 'Eye', binoculars: 'Binoculars', telescope: 'Telescope' },
      fieldNotes: {
        eye: 'As wide as you see. Scroll or pinch to zoom.',
        binoculars: 'A 7° field: fainter stars come out.',
        telescope: 'A 1° field: planets become discs.',
      },
      // The Telescope button with a planet in the middle keeps the view on it (sky/skyview.js follow()).
      following: 'Following {name}. Drag the sky to let go.',
      followSet: '{name} has set, so the view let go.',
      show: 'Lines and names',
      toggles: { figures: 'Figures', names: 'Names', art: 'Pictures', bounds: 'Borders', sunPath: 'Sun’s path', equator: 'Equator', grid: 'Grid', starGrid: 'Star grid', meteors: 'Meteors', trails: 'Trails', seeThrough: 'See-through ground' },
      toggleTitles: {
        seeThrough: 'Draw the land see-through, to find what is under the horizon',
        figures: 'The constellation figures',
        names: 'Names of constellations and bright stars',
        sunPath: 'The path the Sun, the Moon and the planets keep to',
        equator: 'The sky’s equator, above the Earth’s',
        grid: 'Height and direction, with the north-south line',
        starGrid: 'The grid the stars are mapped on',
        art: 'The western figures as drawings, by Johan Meuris',
        bounds: 'The official borders of the 88 constellations',
        meteors: 'Streaks from the showers active tonight, at tonight’s rate',
        trails: 'Each bright star’s last hour, as a long exposure',
      },
      // The sky's own time (check 15): the night's three moments, and a strip to drag.
      time: 'Time in the sky',
      timeNow: 'Now',
      timeNowTitle: 'Back to the present',
      timeDusk: 'Dusk',
      timeMidnight: 'Midnight',
      timeDawn: 'Dawn',
      timeTitles: { dusk: 'The end of civil twilight this evening', midnight: 'The middle of the night', dawn: 'The start of civil twilight in the morning' },
      timeStrip: 'Drag to turn the sky',
      // Where the night's moments are on the strip (internal #447): HUD units over a tick.
      timeTicks: { dusk: 'Dusk', midnight: 'Mid', dawn: 'Dawn' },
      timeStripAria: 'The sky’s time: drag, or use the arrow keys, ten minutes a step',
      timeAt: '{time} · {phase}',
      timePhases: { day: 'day', golden: 'low Sun', civil: 'civil twilight', nautical: 'nautical twilight', astronomical: 'last twilight', night: 'night' },
      timeFar: 'No satellites this far from today: their orbits go stale.',
      // The eyepiece (internal #351): three round fields through a telescope.
      eyepiece: 'Eyepiece',
      eyepieces: { low: 'Low · 1°', medium: 'Medium · 30′', high: 'High · 12′' },
      eyepieceTitles: { low: 'A one-degree field: two full Moons wide', medium: 'Half a degree: the whole Moon', high: 'A fifth of a degree: planets as discs' },
      // What is at the centre (internal #418): the tag without a pointer.
      centre: 'What is at the centre',
      centreTitle: 'Name what the middle of the view is on; Enter opens its card',
      // Which constellation a tap fell in (sky/constellation.js), and after a thing's own words.
      con: { kind: 'constellation', label: '{name}, a constellation.', inside: 'in {name}' },
      // The land under the sky (sky/landscape.js): which of three was drawn, and why.
      landscape: {
        city: 'Skyline: a city’s, drawn. Not your street.',
        hills: 'Skyline: hills, drawn. Not your own.',
        coast: 'Sea to the {dir}, from the water map. Land drawn.',
        real: 'Skyline: the real ground, from {what}. Not buildings or trees.',
      },
      artWesternOnly: 'Pictures belong to the western figures',
      // Whose sky (internal #355). Each note says whose reading the figures are and under which
      // licence; registry/skycultures.yaml has the full credit, CREDITS.md repeats it.
      culture: 'Whose sky',
      cultures: { western: 'Western', chinese: 'Chinese', maori: 'Māori', hawaiian: 'Hawaiian', samoan: 'Samoan', tongan: 'Tongan', norse: 'Norse', boorong: 'Boorong' },
      cultureNotes: {
        western: 'The 88 constellations astronomers agreed on in 1922.',
        chinese: 'About 300 small asterisms. One reading of a living sky.',
        maori: 'Six figures. Names differ between iwi; the sky is living.',
        hawaiian: 'A navigator’s star lines, still used to steer by.',
        samoan: 'Fourteen figures of Samoan lore. A living tradition.',
        tongan: 'Star paths and figures of Tonga. A living tradition.',
        norse: 'Six figures, one reconstruction of the Norse sky.',
        boorong: 'A Boorong family’s sky, as told in 1857. Still living.',
      },
      // Whose work each is, and its licence: owed in full, so these run longer than a line of chrome.
      cultureCredits: {
        western: 'Pictures: Johan Meuris, for Stellarium, Free Art License. Carina, Puppis and Vela share one drawing; Serpens has none.',
        chinese: 'Figures: Sun Shuwei and Karrie Berglund, for Stellarium, CC BY-SA 4.0. A documented reconstruction.',
        maori: 'Figures: Dan Smale, for Stellarium, CC BY-SA 4.0. A documented reconstruction.',
        hawaiian: 'Figures: after Nainoa Thompson, by Kamehameha Schools Kapālama, for Stellarium, CC BY-SA 4.0.',
        samoan: 'Figures: Jake Fitisemanu with Samoan custodians, for Stellarium, CC BY-SA 4.0. A documented reconstruction.',
        tongan: 'Figures: Dan Smale, for Stellarium, CC BY-SA 4.0. A documented reconstruction from limited sources.',
        norse: 'Figures: Jonas Persson, for Stellarium, CC BY-SA 4.0. A reconstruction, not a record.',
        boorong: 'Figures: John Morieson and Alex Cherney, for Stellarium, CC BY-SA 4.0. One reading of a living sky.',
      },
      // Meteors (internal #352): {n} is sky/meteors.js visibleRate() for this sky, rounded.
      meteorNote: '{name}: about {n} an hour in this sky.',
      meteorFew: '{name}: under one an hour in this sky.',
      meteorDown: '{name}: the radiant is down, no streaks.',
      meteorHonest: 'Tonight’s rate is a model. Streaks are illustrative.',
      meteorSporadic: 'No shower tonight. Antihelion source: {n} an hour.',
      darkness: 'Your sky',
      darknessModes: { city: 'City', town: 'Town', dark: 'Dark place' },
      // Auto reads the kind of sky off NASA's map of the Earth's night lights at the place
      // (sky/skyglow.js): an estimate, said as one, and any of the three overrules it.
      darknessAuto: 'Auto',
      darknessAutoTitle: 'Read the kind of sky from the night lights at your place',
      darknessBy: {
        place: 'Estimated from NASA’s map of night lights at your place.',
        reading: 'Reading the night lights at your place.',
        unread: 'The night-lights map could not be read: pick your sky.',
        trip: 'Held by this stop of the trip.',
      },
      darknessNotes: {
        city: 'City: stars to magnitude 4, no Milky Way.',
        town: 'Town edge: stars to magnitude 5.3.',
        dark: 'Dark place: stars to 6.5 and the Milky Way.',
      },
      // Point your phone (internal #450; sky/pointing.js). Phones and tablets only. The sensor is
      // asked for on the press, never before. {name} is a bright thing that is up; {n} is degrees.
      point: {
        row: 'Point your phone',
        on: 'Point your phone',
        title: 'Hold the phone up: the view turns with it',
        note: 'Hold the phone up to the sky and turn. The view follows.',
        noPlace: 'Needs your place, to know which way is north.',
        // The refusal, calm, with how to turn it on; dragging still works.
        denied: 'The phone refused its motion sensor. Dragging still works.',
        deniedHow: 'To allow it: reload, then choose Allow when asked.',
        none: 'No motion sensor answered here. Dragging still works.',
        unsupported: 'This browser gives no motion sensor. Dragging still works.',
        lineUpWith: 'Sky off? Drag until {name} lines up.',
        lineUpPlain: 'Sky off? Drag until a bright star lines up.',
        lined: 'Lined up by hand, {n}° from the compass.',
        reset: 'Undo line-up',
        resetTitle: 'Go back to the compass’s own north',
        accuracy: 'The compass says it is good to about {n}°.',
        relative: 'No compass here. Drag the sky to line it up.',
        declination: 'True north: compass corrected {n}° {dir}.',
        east: 'east',
        west: 'west',
        honest: 'North is the phone’s compass. Metal nearby bends it.',
      },
      red: 'Red light',
      redTitle: 'Turn the page red to keep your eyes used to the dark',
      honesty: 'Stars measured, planets computed, air modelled, land drawn.',
    },
  },

  // The three questions at the end of a trip (forge #566, ui/tripquiz.js): each answered by one of the trip's own
  // stops. Which answer is right, and the card words it rests on, are registry/trip-quizzes.yaml
  // (tests/test_trip_quiz.py holds them together); {answer} is the right answer, {title} a stop's title.
  // The end card's button (ui/tripframe.js, forge #566); the questions themselves are copy/en.tripquiz.js, fetched with the quiz.
  tripQuiz: {
    "open": "Three questions",
    "openTitle": "Three questions about this trip, each answered by one of its stops"
  },

  // The controls hint (spec 0068 task 2, ui/keyhint.js): once per visitor, bottom-right. Each
  // keycap is a key the app really answers (tests/test_keyhint.mjs holds them to the code); what a
  // row does is one or two words, how else to do it one word under it.
  keyHint: {
    title: 'Controls',
    titleTouch: 'Gestures',
    label: 'Keys that move the view',
    labelTouch: 'Gestures that move the view',
    close: 'Close',
    closeTitle: 'Close (Escape)',
    does: {
      turn: 'Turn',
      zoom: 'Closer, farther',
      pan: 'Move sideways',
      pick: 'Choose a thing',
      search: 'Search',
      hide: 'Hide all',
      show: 'What to show',
      share: 'Share',
      esc: 'Close',
      // `?` and the trip's keys (public #315): shown when every key is asked for.
      keys: 'All keys',
      tripPlay: 'Play, pause',
      tripStep: 'Back, next',
      tripCard: 'Hide card',
      tripReplay: 'Replay',
      tripSound: 'Sound',
      tripLeave: 'Leave',
    },
    how: {
      drag: 'Drag',
      wheel: 'Scroll',
      pinch: 'Pinch',
      two: 'Two fingers',
      tap: 'Tap',
    },
    caps: {
      up: '↑',
      left: '←',
      down: '↓',
      right: '→',
      w: 'W',
      s: 'S',
      plus: '+',
      minus: '−',
      slash: '/',
      pgUp: 'PgUp',
      pgDn: 'PgDn',
      h: 'H',
      l: 'L',
      p: 'P',
      esc: 'Esc',
      help: '?',
      space: 'Space',
      c: 'C',
      r: 'R',
      m: 'M',
    },
    labelAll: 'Keyboard shortcuts',
    tripTitle: 'In a trip',
  },

  // The film (spec 0070, ui/rendermode.js): title card, lower third, end card, thumbnail.
  render: {
    eyebrow: 'Space Radar · a trip',
    site: 'spaceradar.ai',
    fly: 'Fly it yourself',
    music: 'Music: John Bartmann, CC0. Full credits at spaceradar.ai.',
  },

  glossary: {
    title: 'Words on this page',
    hint: 'Tap a term for a plain sentence.',
  },

  templates: {
    // A wildfire, a volcano or an iceberg's first sentence (data/eonet.js): what, and as of when.
    earthevent: {
      lead: {
        wildfire: '{name} is a fire that was here at its last report, {date}',
        volcano: '{name} has been erupting since {date}',
        iceberg: '{name} was here at its last report, {date}',
        // research train (ops): the Earth events list reads EONET's storms and floods too (data/eonet.js)
        storm: '{name} is a severe storm whose centre was here at its last report, {date}',
        flood: '{name} is a flood reported here, last on {date}',
      },
      size: 'about {n} km² at that report',
    },
    // A tropical cyclone's first sentence (2026-09-28). "whose centre was here" and not "is here":
    // the point is the latest advisory's, and the card's honesty line says how old that is.
    storm: {
      lead: '{name} is {a} {status} whose centre was here {ago}',
      leadUnknown: '{name} is a tropical cyclone whose centre was here {ago}',
      // The clock in the six hours before the advisory: "was here in 2 hours" read as nonsense.
      leadBefore: '{name} is {a} {status} whose centre reaches here {ago}',
      leadBeforeUnknown: '{name} is a tropical cyclone whose centre reaches here {ago}',
      wind: 'the strongest winds on its track, forecast included, reach {n} km/h',
      statuses: {
        hurricane: 'hurricane',
        typhoon: 'typhoon',
        cyclone: 'tropical cyclone',
        storm: 'tropical storm',
        depression: 'tropical depression',
      },
    },
    exotic: {
      leadBlackhole: '{name} is a black hole {dist} light-years away',
      leadPulsar: '{name} is a pulsar {dist} light-years away',
      leadMagnetar: '{name} is a magnetar {dist} light-years away',
      leadQuasar: '{name} is a quasar {dist} light-years away', // 0076 W4-b
      leadStar: '{name} is a star {dist} light-years away',
      leadRange: '{name} is {a} {kind} somewhere between {lo} and {hi} light-years away',
      mass: 'weighing {n} Suns',
      massRange: 'weighing between {lo} and {hi} Suns',
      massMillions: 'weighing {n} million Suns',
      massBillions: 'weighing {n} billion Suns',
      spins: 'turning {n} times a second',
      spinsSlow: 'turning once every {n} seconds',
      kinds: { blackhole: 'black hole', pulsar: 'pulsar', magnetar: 'magnetar', star: 'star', quasar: 'quasar', galaxy: 'galaxy', cluster: 'cluster of galaxies', browndwarf: 'brown dwarf', whitedwarf: 'white dwarf' }, // 0076 W4-b: quasar; 0079 r15-a45: galaxy, cluster, brown dwarf, white dwarf
      // 0079 r15-a45: begin
      leadGalaxy: '{name} is a galaxy {dist} light-years away, where it is now',
      leadCluster: '{name} is a cluster of galaxies {dist} light-years away, where it is now',
      leadBrowndwarf: '{name} is a brown dwarf {dist} light-years away',
      leadWhitedwarf: '{name} is a white dwarf {dist} light-years away',
      // 0079 r15-a45: end
    },
    dso: {
      leadHome: '{name} is the galaxy we live in; its centre is about {dist} light-years away',
      lead: '{name} is {a} {type} {dist} light-years away',
      leadRange: '{name} is {a} {type} somewhere between {lo} and {hi} light-years away',
      leadUntyped: '{name} is {dist} light-years away',
      size: 'about {n} light-years across',
      // A participle, so it hangs off the sentence: "..., the light you see left it 2.54 million
      // years ago" was a second sentence joined with a comma.
      seenAs: 'seen as it was {n} years ago',
      seenAsMillions: 'seen as it was {n} million years ago',
      constellation: 'in {con}',
      // OpenNGC type codes -> words, for the sentence. The card's row prints the source's own words.
      kinds: { galaxy: 'galaxy', nebula: 'nebula', cluster: 'star cluster', other: 'deep-sky object' },
    },
    exoplanet: {
      lead: '{name} is a planet around the star {host}, {dist} light-years away',
      leadNoHost: '{name} is a planet around another star, {dist} light-years away',
      size: 'about {n} times as wide as Earth',
      sizeSmaller: 'about {n} of Earth’s width',
      mass: '{n} times Earth’s mass',
      year: 'its year lasts {n} days',
      yearHours: 'its year lasts {n} hours',
      found: 'found in {year} by the {method} method',
      foundYear: 'found in {year}',
      asOf: 'from a copy of the catalogue as of {date}',
    },
    star: {
      lead: '{name} is a star {dist} light-years away',
      // The colour goes in the lead: "Proxima Centauri is a star 4.23 light-years away, one of the
      // nearest there are, a red star, the light you see left it 4 years ago" said "star" twice
      // and ran two sentences together with a comma (read on a trip card, 2026-09-22).
      // {a} is article(colour): "an orange star". A literal 'a' printed "Arcturus is ... a orange star".
      leadColour: '{name} is {a} {colour} star {dist} light-years away',
      near: 'one of the nearest there are',
      seenAs: 'seen as it was {n} years ago',
      seenAsMonths: 'seen as it was {n} months ago',
      luminosity: 'shining {n} times as bright as the Sun in visible light', // V band only: not the star's whole output (review 2026-11-16)
      dimmer: 'shining at {n} of the Sun’s brightness',
      // Spectral class letter -> the colour a person would see. The letters are the physics; the
      // words are what the eye reports, and they are the whole reason to print the class at all.
      colours: { O: 'blue', B: 'blue-white', A: 'white', F: 'yellow-white', G: 'yellow', K: 'orange', M: 'red' },
    },
    station: {
      lead: '{name} is a crewed space station circling Earth',
      whyPass: 'crossing your sky at {time}',
      crew: 'with {crew} people aboard',
      altitude: '{alt} km up',
      speed: 'going round once every {period} minutes',
    },
    satellite: {
      lead: '{name} is a satellite going round the Earth',
      // {kind} is the model route's own name for the type -- "a Dragon spacecraft", "a Starlink V2
      // Mini", "a GLONASS navigation satellite" -- where the route knows one.
      leadKind: '{name} is {kind} going round the Earth',
      // Within DOCKED_KM of a crewed station, right now: measured 2026-09-22, the vehicles at the ISS
      // and Tiangong sit 0.00 to 0.43 km from them and everything else is over 1 600 km away.
      leadDocked: '{name} is {kind} docked at the {station}',
      aSpacecraft: 'a spacecraft',
      // A route for one named telescope (Hubble, Chandra, TESS) carries a proper name, not a type;
      // its class says what it is.
      aTelescope: 'a space telescope',
      whyLaunchedDays: 'launched {n} days ago',
      whyLaunchedYear: 'launched in {year}',
      operator: 'flown by {operator}',
      purpose: '{purpose}',
      altitude: '{alt} km up',
      whyPass: 'crossing your sky at {time}',
    },
    debris: {
      lead: '{name} is a tracked piece of debris',
      origin: 'left over from {origin}',
      brokeUp: 'which broke up in {year}',
      decay: 'expected to fall back into the atmosphere around {date}',
      altitude: '{alt} km up',
      burnsUp: 'almost all of it burns up on the way down',
    },
    rocket: {
      lead: '{name} is a rocket launch',
      leadWithPad: '{name} is a rocket launch from {pad}',
      // A rocket BODY in orbit is catalogued as klass rocket too -- SL-8 R/B, ATLAS CENTAUR 2 -- and
      // the card called a 1970s upper stage "a rocket launch". Spent stages are among the brightest
      // things in the visual layer, so it was one of the commonest cards to be wrong.
      leadStage: '{name} is a spent rocket stage going round the Earth',
      stageLaunched: 'launched in {year}',
      whyCountdown: 'lifting off {when}',
      whyFlown: 'which lifted off {when}',
      destination: 'heading for {destination}',
      missionType: 'a {missionType} mission',
      illustrative: 'the track drawn here is a sketch of the climb, not a measured path',
    },
    probe: {
      lead: '{name} is a spacecraft out in the solar system',
      // A craft round another world (#215): "out in the solar system" was all its card said of
      // where it is, while the rows under it read "In orbit round: Mars" (2026-09-22).
      leadOrbits: '{name} is a spacecraft circling {world}',
      destination: 'on its way to {destination}',
      lightTime: 'far enough that a radio message takes {mins} minutes each way',
      // Under a minute, seconds: LRO's card said "0.022 minutes each way" (2026-09-22).
      lightTimeSeconds: 'near enough that a radio message takes {secs} seconds each way',
      // Past two hours, hours: "1431 minutes each way" was Voyager 1, a day away (2026-09-22).
      lightTimeHours: 'far enough that a radio message takes {hours} hours each way',
      distanceSun: '{au} astronomical units from the Sun',
      // A mission that is over (review of 11 Dec 2026): what it was, in the past tense, with the day it ended.
      // `was` is the row's own words (data/sample.js `endedWas`), with the day already in them.
      leadPastWas: '{name} was a spacecraft that {was}',
      leadPast: '{name} was a spacecraft that flew from {year} until {date}',
      leadPastNoYear: '{name} was a spacecraft until {date}',
      endedWas: {
        'deep-maven': 'circled Mars from September 2014 until contact was lost on {lost}; NASA ended the mission on {date}',
        'deep-cassini': 'went round Saturn from 2004 until {date}',
        'deep-galileo': 'went round Jupiter from 1995 until {date}',
        'deep-messenger': 'went round Mercury from March 2011 until {date}',
        'deep-mars-2020': 'carried the Perseverance rover from Florida to Mars, from 2020 until it reached Mars on {date}',
        'deep-dawn': 'orbited the asteroid Vesta and then the dwarf planet Ceres until it fell silent on {date}',
        'deep-clementine': 'orbited the Moon from February 1994 until it left lunar orbit on {date}',
      },
      milestone: 'with {milestone} due on {date}',
    },
    telescope: {
      lead: '{name} is a space telescope',
      // A telescope whose mission is over: the same three forms as the probe's.
      leadPastWas: '{name} was a space telescope that {was}',
      leadPast: '{name} was a space telescope that worked from {year} until {date}',
      leadPastNoYear: '{name} was a space telescope until {date}',
      endedWas: {
        'deep-gaia': 'measured the positions and motions of about two billion stars until it was moved onto a disposal orbit on {date}',
        'deep-spitzer': 'worked in infrared light from 2003 until it was decommissioned on {date}',
        'deep-kepler': 'found more than 2 600 planets round other stars until its fuel ran out on {date}',
      },
      observing: 'pointed at {target} this week',
      station: 'parked at {station}',
      altitude: '{alt} km up',
      sees: 'it sees in {band}',
    },
    asteroid: {
      lead: '{name} is a near-Earth object on its own orbit around the Sun',
      // Ceres, Vesta and Pallas are in the layer too, and each carries `neo: false`: perihelia of
      // 2.1 to 2.5 au, nowhere near Earth. The card called all of them near-Earth objects.
      leadMainBelt: '{name} is an asteroid in the main belt, between Mars and Jupiter',
      leadBeyond: '{name} is a small body beyond Neptune, on its own orbit around the Sun', // 0079 B1: Arrokoth, which the main-belt sentence below would put 40 au in
      // The far-bodies layer (2026-09-22). Its first sentence has to be true of a world 95 au out,
      // and "a near-Earth object" or "in the main belt" is true of none of them but Ceres. Which
      // of these a card uses is decided from the record's own perihelion and aphelion
      // (ui/cards.js farRegion), never from a label somebody typed.
      leadDwarf: '{name} is a dwarf planet on its own orbit around the Sun',
      leadDwarfBelt: '{name} is a dwarf planet in the asteroid belt, between Mars and Jupiter',
      leadDwarfBeyond: '{name} is a dwarf planet beyond Neptune',
      leadDwarfFarBeyond: '{name} is a dwarf planet far beyond Neptune',
      // 'Oumuamua: not bound to the Sun (e 1.20). Which way it is going is the clock's to say --
      // a visitor can wind the app back to before 9 September 2017.
      leadInterstellarOut: '{name} came from another star and is on its way out of the Solar System',
      leadInterstellarIn: '{name} came from another star and is falling in towards the Sun',
      distanceSun: '{au} astronomical units from the Sun',
      whyApproach: "passing Earth on {date} at {ld}× the Moon's distance",
      size: '{size}',
      // Only written when a named source says so (spec 0013 requirement 6).
      willNotHit: 'it will not hit Earth',
    },
    comet: {
      lead: '{name} is a comet on a long loop around the Sun',
      // A periodic comet -- 123P, Halley's -- comes back every few years or decades. "A long loop"
      // was right only for the C/ comets, and the card said it of 123P/West-Hartley, period 7.6 years.
      leadPeriodic: '{name} is a comet that comes round the Sun every {n} years',
      // 2I/Borisov (e 3.36): "a long loop around the Sun" would be the one thing it is not.
      leadInterstellarOut: '{name} is a comet from another star, on its way out of the Solar System',
      leadInterstellarIn: '{name} is a comet from another star, falling in towards the Sun',
      whyPerihelion: 'closest to the Sun on {date}',
      nakedEye: 'bright enough to find without a telescope',
      faint: 'too faint to see without a telescope',
      distanceSun: '{au} astronomical units out',
    },
    // The one plain sentence for an oddity is the registry row's own `fact:`, capped at the
    // card's 160 characters where it is WRITTEN (scripts/check_registry.py) rather than truncated
    // here where it is read. `fallback` is for a row with no fact, which the validator refuses --
    // it exists so the card degrades to a true sentence rather than to an empty one.
    oddity: {
      lead: '{fact}',
      fallback: '{name} is one of the odd things people have sent off the planet',
    },
    site: {
      lead: '{name} is a place on the ground that works with spacecraft',
      leadKind: '{name} is {a} {kind}', // {a}: "an observatory"
      where: 'in {where}',
      whyDsn: 'talking to {spacecraft} right now',
      whyLaunch: 'with {launch} due {when}',
      mpc: 'its Minor Planet Center code is {code}', // 0079 a6
      closed: 'closed in {year}', // 0079 a6
      kinds: {
        pad: 'launch pad',
        dish: 'radio dish',
        observatory: 'observatory',
        tracking: 'tracking station',
        'launch-site': 'launch site', // 0079 a6
        'landing-site': 'landing site', // 0079 a6
      },
    },
    // 0079 a6: begin -- an IAU established meteor shower (ui/cards.js TEMPLATES.shower)
    shower: {
      lead: '{name} is a meteor shower',
      peak: 'peaking around {date}',
      speed: 'with meteors that hit the air at {n} km a second',
      parent: 'from the dust of {parent}',
    },
    // 0079 a6: end
    world: {
      lead: '{name} is a world in the solar system',
      leadMoon: '{name} is the Earth’s own moon',
      // The worlds layer holds the Sun too, and "The Sun is a world in the solar system" is wrong.
      leadSun: '{name} is the star at the centre of the solar system',
      // The Moon's distance in kilometres: the comparison chooser picks "x the Moon's distance" for
      // anything in lunar range, and printed "The Moon ... 1.02x the Moon's distance" about itself.
      distanceKm: '{n} km away',
      whyPhase: '{phase} tonight',
      whyRise: 'rising from where you are at {time}',
      distance: '{distance}',
      diameter: 'about {n} km across',
      // What a world IS, where "a world in the solar system" says too little. Only the worlds that
      // came with sourced facts carry a line (registry/worlds.yaml `facts.what` names the page each
      // was read from); the rest keep `lead`. Short on purpose: the distance and the size have to
      // fit after it inside the card's 160 characters.
      leadWhat: '{name} is {what}',
      what: {
        // The planets (internal #302), each from its NASA Science page (registry/worlds.yaml `facts.what`).
        earth: 'the third planet from the Sun, the one world we know has life',
        mercury: 'the smallest planet, and the closest to the Sun',
        venus: 'the second planet from the Sun, nearly Earth’s size',
        mars: 'the fourth planet from the Sun, a cold desert world',
        jupiter: 'the fifth planet from the Sun, and the biggest of all',
        saturn: 'the sixth planet from the Sun, famous for its rings',
        uranus: 'the seventh planet from the Sun, tipped on its side',
        neptune: 'the eighth planet from the Sun, and the farthest',
        pluto: 'a dwarf planet beyond Neptune, counted as the ninth planet until 2006',
        io: 'one of Jupiter’s four big moons, and the most volcanic world in the solar system',
        europa: 'one of Jupiter’s four big moons, with a salt-water ocean under its ice',
        ganymede: 'Jupiter’s biggest moon and the biggest in the solar system, larger than Mercury',
        callisto: 'one of Jupiter’s four big moons, and the most heavily cratered object in the solar system',
        // Six more (2026-09-22), each from its NASA Science page (registry/worlds.yaml `facts.what`;
        // Titan's landing from `facts.landing`).
        titan: 'Saturn’s biggest moon, under thick orange haze, with methane lakes; Huygens landed there in 2005',
        enceladus: 'a small icy moon of Saturn whose geysers spray the ocean under its ice out into space',
        triton: 'Neptune’s biggest moon; it orbits backwards and is probably a captured Kuiper Belt object',
        charon: 'Pluto’s biggest moon, half Pluto’s size; the two always turn the same faces to each other',
        phobos: 'the larger of Mars’s two moons, a lumpy rock spiralling in towards Mars by 1.8 m a century',
        deimos: 'the smaller of Mars’s two moons, a small lumpy rock covered in craters',
        // Ten more (2026-09-22), each from its NASA Science page or its Wikipedia article, as
        // registry/worlds.yaml `facts.what` records. Short, because the distance and the size have
        // to fit after it: Titania's leaves 60 characters spare at the widest the distance gets.
        mimas: 'Saturn’s innermost round moon, marked by a crater a third as wide as the moon itself',
        tethys: 'Saturn’s fifth largest moon, almost pure water ice, split by a chasm and a huge crater',
        dione: 'an icy moon of Saturn whose trailing side is laced with a network of bright ice cliffs',
        rhea: 'Saturn’s second largest moon, a frozen dirty snowball of ice and rock',
        iapetus: 'Saturn’s third largest moon: one side as dark as coal, the other ten times brighter',
        miranda: 'the smallest of Uranus’s five big moons, with canyons up to 12 times the Grand Canyon’s depth',
        ariel: 'the brightest and youngest-looking of Uranus’s five big moons, cut across by fault valleys',
        umbriel: 'the darkest of Uranus’s big moons, reflecting about a sixth of the light that reaches it',
        titania: 'Uranus’s largest moon, neutral grey, split by fault valleys nearly 1 600 km long',
        oberon: 'Uranus’s second largest moon, dark, cratered, and carrying a mountain 6 km high',
      },
    },
  },
});

// Cards and live facts (2026-10-08; internal #295, #296, #127, #133 to #136, #137): the numbers
// that move on an open card, the six-year distance curve, who is aboard a station, what just
// happened, the oldest things up, links out, and a place to keep or share.
Object.assign(COPY, {
  live: {
    label: 'From Earth now',
    km: 'km',
    light: 'Light takes',
    lightYears: 'light-years',
    noteFar: 'Worked out from the position drawn, to three figures. It does not tick.',
    note: 'Worked out from the orbit drawn. The last digits show it moving, not its place to a kilometre.',
    seconds: '{s} s',
    minSec: '{min} min {s} s',
    hourMinSec: '{h} h {min} min {s} s',
    sparkLabel: 'Distance from Earth',
    sparkAria: 'Distance from Earth from {from} to {to}. {closest}',
    sparkNow: 'now',
    closest: 'Closest: {date} · {dist}',
    closestAbout: 'Closest: about {date} · {dist}',
    // "13 Apr 2029": the button is one line of a 320 px card.
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    shortDate: '{day} {month} {year}',
    closestTitle: 'Set the clock to this closest approach',
    moonDistances: '{n} Moon distances',
    au: '{n} AU',
    sparkNote: 'Worked out from the orbit drawn, a point every six days.',
    sparkApprox: 'This close the date and distance are approximate: the Earth’s pull is left out.',
    upYears: 'Up for {n} years: launched {date}',
    upOneYear: 'Up for 1 year: launched {date}',
    upUnderAYear: 'Up for less than a year: launched {date}',
    upSinceYear: 'Launched in {year}: about {n} years up',
    upSinceYearNew: 'Launched in {year}',
    // Rises, highest and sets for a comet or an asteroid: the sentences are the planets' own
    // (COPY.sky.worldFrom, public #500); this is what the line is worked out from.
    smallBodyHonest: 'Worked out from its orbit for a sea-level horizon. Being up is not being bright enough to see: most need a telescope.',
  },
  crew: {
    label: 'People aboard',
    count: '{n} people aboard',
    countOne: '1 person aboard',
    hint: '{n} aboard',
    person: '{agency} · {days} days up',
    personNoAgency: '{days} days up',
    dockedLabel: 'Docked now, and since when',
    docked: '{port} · {date}',
    asOf: 'Read {age} from Launch Library 2 (The Space Devs).',
    stale: 'Read on {date}: more than two days old, so it may have changed.',
    joined: 'Names are the crews of the vehicles docked now.',
    unmatched: 'The names on file did not match this count, so none are shown.',
    // The clock is on another date: the list is today's and is not shown for it (ui/cardextras.js crewBlock).
    otherDate: 'The crew list is for today. The map is showing another date, so nobody is listed.',
    waiting: 'Reading the crew list.',
    none: 'No crew list for this station.',
  },
  happened7: {
    launchesFrom: 'from {place}',
    reached: 'reached orbit',
    failed: 'did not reach orbit',
    partial: 'reached orbit, but not the one planned',
    // The outcome first: the row is one line and its end is what gets cut.
    launchDetail: '{rocket}: {status}, {from}',
    launchDetailNoPlace: '{rocket}: {status}',
    cameDown: 'Came down on {date} (catalogue decay date)',
    debris: 'and {n} pieces of debris',
    debrisOne: 'and 1 piece of debris',
    showAll: 'Show all {n}',
    showFewer: 'Show fewer',
    asOf: 'Launches read {age} from Launch Library 2.',
    stale: 'Launches read on {date}: more than two days old.',
    none: 'Nothing on file for the last seven days.',
    waiting: 'Reading what happened.',
    decays: 'What came down',
    decaysTitle: 'Reads the whole catalogue, about 1.5 MB',
    decaysNone: 'Nothing whole came down in the last seven days.',
    decaysFailed: 'The catalogue could not be read.',
    flyTitle: 'Fly to where it launched from',
    ago: '{age}',
  },
  oldest: {
    label: 'Up the longest',
    row: '{years} years · launched {date}',
    note: 'Payloads and rocket bodies still in orbit, by launch date in the catalogue.',
    showTitle: 'Show it on the map',
  },
  links: {
    row: '{words} · {publisher}',
    title: 'Opens {publisher}’s own page in a new tab',
  },
  // The language menu (ui/languagepop.js): its links carry each language's own name, which is not translated.
  language: {
    title: 'Language',
    close: 'Close',
    listLabel: 'Languages',
    note: 'The page loads again in that language, on the same view. Every language but English is a machine translation checked against the English.',
    // The once-only line of a machine-translated language's first visit (ui/mtnote.js, in the scene's note), and its link.
    machineNote: 'Translated by machine from the English original.',
    machineEnglish: 'English original',
    machineEnglishTitle: 'Open this view in English',
  },
  // What to show remembers a visitor's choices (ui/showmemory.js); this row is there only while something is kept.
  showMemory: {
    note: 'What you choose here is kept in this browser.',
    reset: 'Reset choices',
    resetTitle: 'Put the layers, the colours and the data layer back as they started, and forget the choices',
  },
  placeKeep: {
    group: 'Where you are',
    change: 'Change place',
    changeTitle: 'A city, or where the browser says you are',
    remember: 'Remember this place',
    rememberTitle: 'Keeps it in this browser only, to the nearest 0.1°',
    forget: 'Forget this place',
    forgetTitle: 'Removes the place kept in this browser',
    kept: 'Kept in this browser only.',
    share: 'Share this place',
    shareTitle: 'Copies a link that carries this place to the nearest 0.1°',
    copied: 'Link copied. It carries this place to 0.1°.',
    copyFailed: 'The link could not be copied.',
  },

  // ui/scalebadge.js (public #296): how much wider than the planet its dot is, on the Planets
  // tab. {n} is computed from the dot's width and the camera; the True size line says what is lost.
  scale: {
    least: 'Planets drawn at least ×{n} larger',
    one: '{name} drawn ×{n} larger',
    title: 'The dots are wider than the planets. Press for true size.',
    trueLine: 'True size: {name} is {px} px wide here',
    trueTitle: 'The widest planet, with the dots put away. Press to draw them again.',
  },
  // ui/launchchip.js (public #289): the chip's tooltip ends with what a press does; the line on a
  // Starlink launch's card is the Coming up list's next train pass, in its words of time.
  launchChip: {
    opens: 'press for its card',
    // The chip's tooltip and label, first (ui/launchchip.js, internal #304): a rocket, then which.
    rocket: 'Rocket launch: {name}',
    train: 'New Starlink train of {n}, over you {when}',
  },
  // ui/welcome.js (public #241, #287): a first visit's three lines and two buttons, once.
  // H3 (ui/firstpass.js): under the welcome's lines, the next ISS pass from the visitor's place. The pass line itself is
  // the Tonight view's (COPY.tonight.passLine).
  firstPass: {
    title: 'Next pass you can see',
    remind: 'Remind me',
    remindTitle: 'A reminder by email or notification, 15 minutes before',
    show: 'Show me',
    showTitle: 'Opens Tonight, with the pass on the sky',
    notMine: 'Not my city',
    notMineTitle: 'Choose your town for its own times',
  },
  welcome: {
    label: 'First visit',
    title: 'First time here',
    // Each fits one line of the sidebar at 15 px (tests/test_chrome_copy.mjs holds the three).
    dots: 'Every dot is a real thing. Press one.',
    move: 'Drag to turn. Scroll to go closer.',
    moveTouch: 'Drag to turn. Pinch to go closer.',
    trips: 'A guided trip is one story in minutes.',
    trip: 'Guided trip',
    tripTitle: 'Starts the first trip on the list',
    look: 'Look around',
    lookTitle: 'Puts these lines away',
  },
  // ui/opening.js (public #287): over a first visit's opening shot. The buttons are welcome's.
  opening: {
    label: 'Opening',
    from: 'From {source}',
    wait: 'Getting the trip ready',
    skip: 'Any key or press skips this',
  },
  // ui/base.js (public #241): the house. `name` fills the undo toast, "Moved to base".
  base: {
    label: 'Return to base',
    title: 'Return to base: the Earth, now, nothing selected',
    name: 'base',
    trip: 'Leave the trip and return to base',
  },
  // scene/exoface.js and scene/exostage.js (internal plan 2026-10-08, #466 phase B): a drawn face
  // for a planet nobody has seen. The tag goes on the canvas wherever a face is drawn; the measured
  // line is generated from the planet's row; an invented world is never given a real planet's name.
  exoface: {
    tag: 'Artist’s impression',
    measured: 'Measured: {parts}.',
    estimated: 'Estimated: {parts}.',
    least: 'At least {n} Earth masses.',
    radius: '{n} Earth radii',
    mass: '{n} Earth masses',
    a: 'a',
    an: 'an',
    yearHours: '{a} {n}-hour year',
    yearDays: '{a} {n}-day year',
    yearYears: 'a lap of {n} years',
    join: ', ',
    missing: '—',
    surface: 'The surface is imagined.',
    clouds: 'The cloud tops are imagined.',
    nothingMeasured: 'Nothing here is measured.',
    whole: 'The whole world is imagined.',
    imaginedName: 'An imagined world no. {n}',
    another: 'Another world',
    back: 'Back to the map',
    stageLabel: 'An imagined world',
    why: 'Drawn as {cls}, {climate}: worked out, not seen.',
    whyGiant: 'Drawn as {cls}: worked out from its size, not seen.',
    cls: {
      rock: 'a rocky world',
      superEarth: 'a super-Earth',
      water: 'a water world',
      miniNeptune: 'a mini-Neptune',
      iceGiant: 'an ice giant',
      gasGiant: 'a gas giant',
    },
    climate: {
      lava: 'molten under its star',
      desert: 'hot and dry',
      temperate: 'mild enough for seas',
      snowball: 'frozen over',
      eyeball: 'one face always to its star',
    },
  },

  // DEEP SPACE (internal spec 0075, 2026-10-14). ONE BLOCK PER STAGE, created here by stage a so the
  // stages that run in parallel each fill their own and never edit the same lines (design section
  // 11, amendment of 2026-10-14): deep (a: the foundation), deepHelix (b), deepLmc (c), deepGalaxy
  // (d), deepCosmos (e). A stage writes only inside its own block.
  deep: {
    // The card's microlabel for a deep-sky object inside another (task 3): "Emission nebula · Inside
    // the Large Magellanic Cloud". `companion` for a galaxy beside a galaxy (M32 by Andromeda).
    inside: 'Inside the {parent}',
    companion: 'A companion of the {parent}',
    // Finer kinds for the microlabel, by OpenNGC type code; anything else keeps the plain kind.
    kinds: { HII: 'emission nebula', PN: 'planetary nebula', SNR: 'supernova remnant', RfN: 'reflection nebula', DrkN: 'dark nebula', GCl: 'globular cluster' },
    // The way back out (task 3): a child's card offers its parent.
    back: 'Back to the {parent}',
    backTitle: 'Fly out to the {parent} round it',
  },

  // b. The Helix (stage b, internal #787) writes only inside this block.
  deepHelix: {
    // The card's honesty line, after "What is drawn: …", once the hero is shipped (ui/cardfacts.js
    // honestyClause reads `card[heroId]`). The numbers are registry/deepsky-heroes/helix.yaml's.
    card: {
      helix: 'Its light is taken from ESO’s photograph, its shape from O’Dell, McCullough and Meixner (2004): an inner disc tilted 23° and an outer ring tilted 53°. The knots are placed at their measured distances. Not yet reviewed by an astronomer.',
    },
    // "How astronomers reconstructed its 3D form" (package section 5.1): two sentences, sourced, for
    // the trip "Into the Helix" (spec 0075 stage f) and a card disclosure when there is one.
    how: 'Hubble and telescopes on the ground show two ellipses, 499″ by 459″ and 742″ by 446″. Read as circles seen at a slant they are two rings tilted 23° and 53°, and the knots’ speeds toward and away from us say which side of each is nearer (O’Dell, McCullough and Meixner 2004).',
  },

  // c. The LMC and the Tarantula (stage c, internal #788) writes only inside this block.
  deepLmc: {
    // The hero's own source, after the honesty line (ui/cardfacts.js honestyClause, stage b's `card[heroId]` hook).
    card: {
      lmc: 'This model is built from its photograph and Gaia’s counts of its own stars, tilted as measured.',
    },
    // The distance caveats: rows under "Distance found by" on the card.
    rows: {
      'dso-lmc': [['Depth of its stars', 'Not measured star by star: at this distance a star’s parallax is too small. The model spreads its stars through the disc’s known thickness.'], ['Review', 'This model has not yet been reviewed by an astronomer.']],
      'dso-tarantula-nebula': [['Depth inside the LMC', 'Not measured: it is drawn at the LMC’s distance in its own direction. On the tilted disc it may lie about 2 000 light-years nearer.'], ['Review', 'This model has not yet been reviewed by an astronomer.']],
    },
  },

  // d. Andromeda and galaxy structure (stage d, internal #789) writes only inside this block.
  deepGalaxy: {},

  // e. Cosmic scale (stage e, internal #790) writes only inside this block.
  deepCosmos: {
    // scene/shells.js: the edge of the observable universe, two lines on the scene. {n} is
    // data/cosmology.js horizonLy() in billions (46), {age} the universe's age (13.8): the distance now
    // and the time the light took, side by side, so the one is never taken for the other (DS-D08).
    // Three lines, each short enough for a phone's width.
    horizon: 'The edge of the observable universe',
    horizonNow: 'About {n} billion light-years away now',
    horizonWhy: 'Its light set out {age} billion years ago; space has stretched since',
    // Past the horizon, to the map's edge at 50 billion light-years (DS-D09): what the band is.
    edge: '{n} billion light-years: past everything we can see',
    edgeWhy: 'The observable universe ends about {h} billion light-years away.',
    edgeNothing: 'Nothing measured lies out here: this band is an illustration.',
    // 0076 W1-b: the microwave map's words and scale (scene/shells.js cmbWords); {k} is computed there.
    cmbTitle: 'The oldest light, as our sky shows it',
    cmbWhen: 'It left about {k} years after the Big Bang',
    cmbPainted: 'Painted inside the sphere it left from: an illustration',
    cmbElse: 'Seen from anywhere else, the map differs',
    cmbCold: '−{n} µK',
    cmbMid: 'average {t} K',
    cmbWarm: '+{n} µK',
    cmbSay: 'Colour scale: blue up to {n} millionths of a degree colder than {t} kelvin, orange up to {n} warmer',
    cmbSource: 'WMAP nine-year map, NASA',
    // forge internal #21 (DS-D05): DESI DR1's galaxies, the survey line (ui/surveyline.js, filled by scene/deep/desi.js lineWords).
    // {k}: one galaxy drawn in k; {p}: the share of the sky inside the drawn footprint; {n}: points drawn; {sq}: square degrees.
    // The first three are what the eye reads (each 60 characters or fewer); desiSay is the one sentence a screen reader is given.
    desiTitle: 'DESI DR1 galaxies, 1 in {k} drawn · CC BY 4.0',
    desiSky: 'Only {p} % of the sky, in the outline; the rest not observed',
    desiKey: 'Blue: bright galaxies · orange: red ones, farther out',
    desiSay: 'Galaxies from DESI Data Release 1 (the Dark Energy Spectroscopic Instrument), CC BY 4.0: {n} points, 1 in {k} of its bright and luminous red galaxies with good redshifts, each at its comoving distance in Planck 2018. Blue-white points are the bright galaxies, orange the luminous red ones farther out: the colour marks the sample, not the galaxy. DESI observed about {sq} square degrees, {p} % of the sky, inside the drawn outline. Outside it nothing was observed, which does not mean empty.',
  },

  // RELEASE 1.2.0 wave 1 (internal spec 0076, design section 6): one empty block per stage, created by the lead
  // so the stages that run in parallel each fill their own. A stage writes only inside its own block.
  // 0076 W1-a (Orion)
  deepOrion: {
    // The hero's own source, after the honesty line (ui/cardfacts.js honestyClause reads `card[heroId]` from the
    // blocks it lists; until 'deepOrion' is among them the rows below carry the same news).
    card: {
      orion: 'A thin glowing layer of gas on the near face of a dark cloud, lit by the Trapezium stars. Its light is taken from ESO’s photograph and its shape is reconstructed after Wen and O’Dell (1995) and O’Dell (2001), with the Trapezium about 0.65 light-years in front of the layer. Not yet reviewed by an astronomer.',
    },
    // Rows under "Distance found by" on the card (ui/cardfacts.js, stage c's `rows` hook).
    rows: {
      'dso-m42': [
        ['Its shape in depth', 'Reconstructed. Near the Trapezium it is measured: the glowing layer lies about 0.65 light-years behind its brightest star. Farther out the depth follows the published picture of a bowl opening toward us, not a measurement.'],
        ['Behind it', 'The dark molecular cloud the nebula is carved from. Seen from behind, the nebula is hidden in it.'],
        ['Review', 'This model has not yet been reviewed by an astronomer.'],
      ],
      'dso-m43': [
        ['Its shape in depth', 'Reconstructed: a smaller hollow on the same cloud, lit by the star NU Orionis. Its depth is not measured.'],
        ['Review', 'This model has not yet been reviewed by an astronomer.'],
      ],
    },
    // "How astronomers reconstructed its 3D form": two sentences, sourced, for a card disclosure or a trip.
    how: 'The nebula’s glow comes from a thin layer where the light of the Trapezium’s brightest star eats into a dark cloud. Wen and O’Dell (1995) mapped how far that layer lies behind the star from how bright it is, since a nearer patch of it receives more light.',
  },
  // 0076 W1-c (the truth on every card)
  r12Truth: {
    // ui/truthlegend.js: the legend inside every card, under the row "How we know" (copy/en.facts.js
    // `truth`). Three groups, each a microlabel over the card's own rows: what this card is, the words
    // the app uses everywhere, and the terms this card's text uses. Only the existing honesty classes:
    // a position's (`cls`), the five drawn classes (data/deepsky.js DRAWN_CLASSES) and the two looks.
    here: 'On this card',
    words: 'The words, everywhere',
    terms: 'Words on this card',
    rows: {
      where: 'Where it is',
      drawnNow: 'Drawn now',
      drawn: 'What is drawn',
      photo: 'Photograph by',
      filters: 'Filters',
      colours: 'Colours',
      taken: 'Taken',
      released: 'Published',
      sky: 'Sky shown',
      survey: 'Survey by',
      look: 'Look',
    },
    // {a} to {b}: a span of years or months ("2004 to 2006"), from a registry's `taken: "A..B"`.
    span: '{a} to {b}',
    notPublished: 'Date not published',
    // How a position is known (the honesty line's first half: copy/en.facts.js cls).
    position: {
      measured: 'Worked out from a publisher’s data of a stated age',
      inferred: 'Modelled forward from older data, or from physics',
      illustrative: 'Drawn to show the idea, not measured',
      sample: 'Bundled sample data, not live',
    },
    // What is drawn (the honesty line's second half: copy/en.facts.js deepFacts.drawnWords).
    drawn: {
      photograph: 'Real light, photographed from our side',
      reconstruction: 'A 3D shape from a published study',
      model: 'A model of its kind, not its own stars',
      catalogue: 'Positions a survey measured',
      illustration: 'Drawn to show its kind, not it',
    },
    // How a photograph's colours were made (registry/nebulae.yaml `colours`), in two to four words.
    colours: {
      broadband: 'Broad colour filters',
      mixed: 'Colour filters and hydrogen',
      narrowband: 'Gases mapped to colours',
      unstated: 'Not stated',
    },
    falseColour: '{band}, false colour',
    // The deep sky's glossary terms (registry/glossary.yaml, word for word; tests/test_truthlegend.mjs).
    // `match`: other words on a card that send the reader to the term.
    glossary: [
      { term: 'parsec', match: ['kpc'], say: 'About 3.26 light-years: the distance from which the gap between the Earth and the Sun would look one arcsecond wide. Papers write pc, and kpc for a thousand.' },
      { term: 'million light-years', match: ['million years ago'], say: 'A million light-years, written Mly. Andromeda, the nearest big galaxy, is about 2.5 million away.' },
      { term: 'billion light-years', match: ['billion years ago'], say: 'A thousand million light-years, written Gly. The edge of what we can see is about 46 billion light-years away now.' },
      { term: 'lookback time', match: ['light left'], say: 'How long ago the light we see left something. From far galaxies it is billions of years: we see them as they were then.' },
      { term: 'comoving distance', match: ['comoving', 'billion light-years'], say: 'How far away something is now, counting how much space has stretched since its light left. Far out it is more than the light\'s travel time suggests.' },
    ],
    termLine: '{term}: {say}',
    // The two looks among the words, named so they are not taken for the position's "Measured".
    lookWord: '{mode} look',
  },
  // 0076 W1-d (the Sun's image of the day)
  // On the Sun's card under its spots' line while its detail is drawn (ui/cards.js sunImageLine; scene/sun.js,
  // scene/sunimage.js). {date} "2026-10-15", {time} "16:56" UTC, {wl} 171.
  r12Sun: {
    image: 'The half of the Sun that faced the Earth is the Solar Dynamics Observatory’s picture taken at {time} UTC on {date}, turned with the Sun since: extreme ultraviolet light at {wl} ångström from gas near a million degrees in the loops over the surface, in SDO’s false colour and drawn brighter. The far side, which it did not see, is drawn from a model in the same false colour, and the two are blended where they meet. It is a browse picture, not one for science. Courtesy of NASA/SDO and the AIA, EVE, and HMI science teams.',
    // The loops are OFF for release 1.2.0 (scene/sun.js LOOPS_ON): these two lines are said only when they are drawn.
    loops: 'The gold loops over {n} of today’s active regions are illustrative: their places are NOAA’s, their shapes, heights and number are not. Under Measured they are taken off.',
    loopsOne: 'The gold loops over one of today’s active regions are illustrative: the place is NOAA’s, the shapes, heights and number are not. Under Measured they are taken off.',
    none: 'No picture of today’s Sun could be read, so the whole disc is drawn.',
  },

  // RELEASE 1.2.0 wave 2 (internal spec 0076, design section 6): one empty block per stage, created by the lead
  // so the stages that run in parallel each fill their own. A stage writes only inside its own block.
  // 0076 W2-a (the nearby worlds' sites and traverses)
  // The Moon's card while its shadows are cast from heights (scene/tiles.js mosaics(), ui/cards.js mosaicLine).
  r12Nearby: {
    castShadows: 'Its shadows are cast by the ground’s own heights, from {title}, where the Sun stands now and at true scale: measured, one height every 670 m at best, so a crater under about two kilometres casts none.',
    // A modelled craft's card, under its light bar (ui/cards.js timeFactsSection; scene/airtint.js).
    sunriseModelled: 'Its colour at sunrise and sunset is modelled: sunlight reddened by the air it grazed, Rayleigh scattering only.',
  },
  // 0076 W2-b (the giants' rings and spots)
  r12Giants: {
    // Jupiter's weather line (scene/weather/index.js), after "no cloud is drawn where it is today".
    // {l2} where it is drawn now and {at} where it was measured, System II degrees; {date} "1 December
    // 2025"; {rate} the drift drawn and {lo}, {hi} the two measured, degrees a month; {pm} degrees.
    spot: 'Except one: the Great Red Spot is put at {l2}° System II longitude, carried from where the JUPOS team and the British Astronomical Association measured it on {date} ({at}°) at {rate}° a month, the middle of the two drifts they measured that year ({lo} and {hi}), so by now it may be {pm}° either side. The map is turned to put it there, and its other clouds go round with it.',
    // The drawing line on a giant's card (ui/cards.js), by the world's id: Uranus's rings at their own
    // darkness (scene/worlds.js URANUS_RINGS), Jupiter's faint ring (scene/weather/worldweather.js
    // GIANT_RINGS). Every number is the one drawn: tests/test_giants.mjs holds them together.
    rings: {
      uranus: 'its rings are at their measured distances and as dark as they are: their particles reflect about 1.5 % of the light, a thirtieth of what its clouds do, so in front of the planet they are dark threads; they are drawn 10 times wider than they are so that they show, and the Deep exposure lifts them 4 times, as a long exposure does',
      jupiter: 'its faint ring is at the distances and optical depths NASA’s fact sheet gives: the halo and the main ring, dust and dark grains that stop a few millionths of the light; the two fainter gossamer rings beyond them are not drawn. From the Sun’s side it is almost nothing; with the Sun behind it the dust throws light forward and it shows, as it did to Galileo and New Horizons from the night side. To show at all it is drawn 8 000 times brighter than it is under the Camera exposure and 40 000 times under Deep; under Eye it is not drawn, which is how it would look, and nor is it on the lowest quality. The halo is some 10 000 km thick and is drawn flat, no brighter than its thickness allows; how the halo fades inward and the main ring deepens toward its sharp outer edge, how much of the light is the dust’s, how far forward it throws it, the ring’s reddish colour and the brightest it is drawn are illustrative',
    },
  },
  // 0076 W2-c (plumes)
  r12Plumes: {
    // THE PLUMES' LINE ON A MOON'S CARD (scene/plumes.js lineFor): what is drawn, seen when and by what,
    // then what of it is measured, the motion, and the review. registry/plumes.yaml holds the sources.
    line: 'Plumes drawn as they were seen: {list}.',
    item: '{name}, about {km} km high ({by}, {when})',
    jets: 'the jets of the four tiger stripes, at least {km} km high ({by}, {when})',
    truth: 'Their places and heights are measured; the grains’ arcs are a model, and their light is stretched so they can be seen. They may not be erupting now.',
    stripes: 'The stripes are drawn straight from the gazetteer’s centres and lengths, and the places of the 101 jets along them are a model.',
    column: 'They are dark columns that the wind carried west at their tops; how wide a column is, is not known and is drawn narrow.',
    hot: 'The orange points on the night side are hot spots where lava glows ({list}): their places are measured, their brightness is not.',
    film: 'Under Film the grains fly their arcs {k} times faster than the clock.',
    still: 'They are held still, as under Measured or reduced motion.',
    review: 'Not yet reviewed by an astronomer.',
    span: '{a} to {b}',
  },

  // RELEASE 1.2.0 wave 3 (internal spec 0076, design section 6): one empty block per stage, created by the lead
  // so the stages that run in parallel each fill their own. A stage writes only inside its own block.
  // 0076 W3-a (star clusters as stars)
  r12Clusters: {
    // ui/cardfacts.js reads `rows[record.id]` (stage c's hook, `meta.heroCopy`): scene/deep/globular.js fills them from
    // the templates below once its catalogue numbers have loaded, with the numbers it draws.
    rows: {},
    templates: {
      starsLabel: 'Its stars',
      lightLabel: 'Their light',
      depthLabel: 'Their depth',
      reviewLabel: 'Review',
      globularStars: 'A model of its kind, not its own stars: {n} stars brighter than the turn-off, placed by King’s profile with Harris’s core radius ({rc} light-years) and tidal radius ({rt}). Their number, brightness and colours are a model.',
      globularLight: 'Together about {pct}% of the cluster’s light (absolute magnitude {mv}); the faint stars no point stands for are the glow. Drawn to magnitude 10, as a camera’s exposure shows it.',
      globularReal: 'Its own stars: the {n} brightest of the {of} members Gaia measured (Vasiliev and Baumgardt 2021, membership probability of at least {p}, inside the tidal radius), drawn to magnitude 10 as a camera’s exposure shows them. Measured: their places on the sky, their brightness and colour. Gaia cannot separate the crowded centre, so stars are missing there; the glow stands for them.',
      globularRealDepth: 'Modelled: how far each star lies in front of or behind the cluster’s centre. Gaia cannot measure that at this distance, so it is drawn from King’s profile with Harris’s core radius ({rc} light-years) and tidal radius ({rt}). Absolute brightness uses the map’s distance and Harris’s reddening; the colours are approximate.',
      openStars: '{n} members from Gaia (Hunt and Reffert 2023, {name}), each with a membership probability of at least {p}, inside its tidal radius. Drawn to magnitude 10, as a camera’s exposure shows them.',
      openStarsHyg: '{n} members from Gaia (Hunt and Reffert 2023, {name}), each with a membership probability of at least {p}, inside its tidal radius; {h} brighter ones are the map’s own catalogue stars. Drawn to magnitude 10, as a camera’s exposure shows them.',
      openDepthSome: '{m} are placed by their own parallax; the other {k} at the cluster’s distance, their depth inside it modelled.',
      openDepthNone: 'Their directions are measured; their depth inside the cluster is modelled, since at this distance one star’s parallax is not precise enough.',
      review: 'This model has not yet been reviewed by an astronomer.',
    },
  },
  // 0079 r15-a45: begin
  // Stage A4 and A5 of release 1.5.0 (data/a45.js, scene/unplaced.js): the words that the catalogues' rows are given when they are made.
  a45: {
    farNote: 'how far it is now ({how}), from its redshift of {z} in the Planck 2018 cosmology',
    comoving: 'comoving distance',
    // by ATNF's distance method (scripts/gen_a45_data.py: 0 parallax, 1 association, 2 dispersion measure)
    pulsarDistance: [
      'from the pulsar\u2019s own parallax',
      'the distance of the globular cluster, supernova remnant or other object it belongs to',
      'a model\u2019s estimate from the radio signal (the YMW16 model of the Galaxy\u2019s free electrons), not a measurement: it can be well off',
    ],
    // The "drawn as" line of the far things the exotics' card now serves (ui/cards.js).
    shape: {
      galaxy: 'a mark at the distance its redshift gives; a galaxy this far is a few pixels across at most, so its shape is not drawn',
      browndwarf: 'a ring at its measured distance; a brown dwarf is a point at this scale and gives out almost no visible light',
      whitedwarf: 'a ring at its measured distance; the white dwarf itself is a point at this scale',
      cluster: 'a mark at the cluster\u2019s X-ray centre; the member galaxies are drawn only for Virgo, Coma, Fornax and Perseus (the Local Group stage)',
    },
    quasarZ7: 'A quasar seen as it was about {age} million years after the Big Bang: one of the {n} known beyond redshift 7.',
    // A star the Hipparcos-based catalogue (HYG) has a direction and a brightness for and no distance (scene/unplaced.js).
    unplaced: {
      unnamed: 'HYG star {id}',
      lead: '{name} is a star in the direction you are looking; nobody has measured how far away it is',
      leadColour: '{name} is {a} {colour} star in the direction you are looking; nobody has measured how far away it is',
      note: 'Drawn on the sky and nowhere in space, because a place needs a distance.',
      cite: 'HYG Stellar Database v4.4 (CC BY-SA 4.0): direction and magnitude only',
    },
  },
  // 0079 r15-a45: end
  // 0076 W4-b (galaxy clusters and quasars; scene/deep/galclusters.js)
  r12Far: {
    // A quasar's card: its "drawn as" line (`shape`, read by ui/cards.js) and what is added to it (a record's `departure`). {size} arcseconds, {ly} light-years.
    quasar: {
      shape: 'a bright point where its redshift puts it, with a ring marking the place; its disc and its jet are far too small to draw',
      host: 'Its host galaxy is drawn faint and round at the angular size the source gives, {size} arcseconds across seen from here; in truth that is about {ly} light-years. Its flattening and its tilt are not drawn.',
      point: 'The source gives no size for its host galaxy, so none is drawn.',
    },
    // A cluster, in four lines (layer.describe(id)): who its members are, how far, how deep, how wide.
    cluster: {
      members: '{n} member galaxies from {catalogue}; {own} of them stand at distances measured one by one.',
      membersNoOwn: '{n} member galaxies from {catalogue}.',
      distanceSbf: 'The cluster is {mpc} megaparsecs ({mly} million light-years) away, a mean of distances found from surface brightness fluctuations.',
      distanceZ: 'The cluster is {mly} million light-years away: the mean redshift of its members ({z}), carried to a comoving distance in the map’s one cosmology.',
      depthMeasured: 'A galaxy with no distance of its own is spread in depth by the cluster’s measured scatter, {rms} megaparsecs; that placement is a model.',
      depthModelled: 'No galaxy here has a distance of its own, so they are spread in depth as widely as they are across the sky, as if the cluster were round; that placement is a model.',
      size: 'Each galaxy is as wide as its catalogue half-light radius says, drawn as a round, centrally bright shape; its flattening and its tilt are not drawn.',
    },
  },
  // 0076 W3-b (the Ring Nebula)
  deepRing: {
    // The hero's own source, after the honesty line (ui/cardfacts.js honestyClause reads `card[heroId]`). The
    // numbers are registry/deepsky-heroes/m57.yaml's.
    card: {
      m57: 'Its light is taken from Hubble’s photograph, its shape from O’Dell, Ferland, Henney and Peimbert (2013): a thick ring tilted 13.5°, seen almost along its axis, the bluer gas of its middle drawn reaching toward and away from us. Its colours are the photograph’s, taken through narrow filters. Not yet reviewed by an astronomer.',
      // 0078 r14-neb-b: begin
      m27: 'Its light is taken from NOIRLab’s photograph, shown in its gases’ own hues; its shape is a reconstruction: the bright waist a thick ring seen nearly edge on, the fainter ears its lobes, after the shells’ speeds Meaburn and others (2005) measured. Not yet reviewed by an astronomer.',
      'southern-ring': 'Its light is taken from Webb’s infrared photograph; its shape follows Kastner and others (2024) and De Marco and others (2022): a ring seen nearly along its axis, a bubble through it and a molecular halo round both. Not yet reviewed by an astronomer.',
      // 0078 r14-neb-b: end
    },
    // Rows under "Distance found by" on the card (ui/cardfacts.js, the `rows` hook).
    rows: {
      'dso-m57': [
        ['Its distance', 'Parallax (Gaia DR3) of its central star, Gaia DR3 2090486618786534784: 1.270 ± 0.044 milliarcseconds, about 2 570 light-years (2 480 to 2 660).'],
        ['Its shape in depth', 'Reconstructed. The ring’s size on the sky, the tilt of its long axis and which end is nearer are measured. Its thickness and the form of the gas through its middle are not: they are drawn as an illustration.'],
        ['Review', 'This model has not yet been reviewed by an astronomer.'],
      ],
      // 0078 r14-neb-b: begin
      'dso-m27': [
        ['Its shape in depth', 'Reconstructed. Its size, its angle on the sky and the speeds of its shells are measured; that the waist is a ring nearly edge on, and how its ears reach toward and away from us, is the usual reading of a nebula of this look, drawn as an illustration.'],
        ['Its colours', 'Its gases’ own hues, from the photograph’s narrow filters: oxygen teal, hydrogen and sulphur red. How strongly each is shown is our choice.'],
        ['Review', 'This model has not yet been reviewed by an astronomer.'],
      ],
      'dso-southern-ring-nebula': [
        ['Its shape in depth', 'Reconstructed. That its bright ring is seen 15 to 30° from its axis is measured (Kastner and others, 2024); which side is nearer, the ring’s thickness and the bubble’s length are illustrative.'],
        ['Its colours', 'Infrared light no eye can see, given colours by Webb’s image makers.'],
        ['Review', 'This model has not yet been reviewed by an astronomer.'],
      ],
      // 0078 r14-neb-b: end
    },
    // "How astronomers reconstructed its 3D form": two sentences, sourced, for a card disclosure or a trip.
    how: 'Hubble’s pictures in single colours of light, with the gas’s speeds measured across the nebula, show a thick ring nearly face on: its long axis is tilted 13.5°, its north-eastern end nearer to us. Faster gas fills its middle and stretches toward and away from us along our line of sight (O’Dell, Ferland, Henney and Peimbert 2013).',
  },
  // 0076 W3-c (remnants and dust)
  r12Dust: {
    // The hero's own source, after the honesty line (ui/cardfacts.js honestyClause reads `card[heroId]` from the
    // blocks it lists; until 'r12Dust' is among them the rows below carry the same news).
    card: {
      crab: 'A cage of filaments round the glow of the pulsar’s wind, on the outline Martin, Milisavljevic and Drissen measured (2021). Each filament’s place is modelled, and the colours follow Hubble’s false-colour picture. Not yet reviewed by an astronomer.', // the 2026-11-16 review: its own model (scene/deep/crab.js)
      veil: 'Its light is taken from NOIRLab’s photograph, in false colour, carried on a thin sphere 37 parsecs across (Fesen and others, 2018): the filaments are its rim seen edge on. Not yet reviewed by an astronomer.',
      horsehead: 'Its darkness is read from NOIRLab’s photograph: dust in front of the glowing gas of IC 434, which absorbs and reddens what is behind it and gives off no light. Not yet reviewed by an astronomer.',
      coalsack: 'Its darkness is read from the Milky Way around it: a cloud of dust about 590 light-years away that dims and reddens the stars behind it. Its outline is measured, its depth is modelled. Not yet reviewed by an astronomer.',
      m78: 'Its light is NOIRLab’s photograph: dust scattering the blue light of the star in front of it, on the face of a dark cloud. Its depth is reconstructed. Not yet reviewed by an astronomer.',
      iris: 'Its light is NOIRLab’s photograph: dust scattering the light of the young star HD 200775 in a hollow of its cloud. Its depth is reconstructed. Not yet reviewed by an astronomer.',
      m45: 'Its light is NOIRLab’s photograph: a cloud of dust drifting through the cluster, just in front of its stars, scattering their blue light (Ritchey and others, 2006). Its depth is reconstructed. Not yet reviewed by an astronomer.', // 0078 r14-neb-b
    },
    // Rows under "Distance found by" on the card (ui/cardfacts.js, stage c's `rows` hook), keyed by record.
    rows: {
      'dso-m1': [
        ['Its shape', 'A measured outline with modelled filaments. No gas lies more than 2 parsecs from the centre along the pulsar’s axis and none within half a parsec; the waist is pinched and two lobes stand out (Martin and others, 2021). The filaments form a honeycomb of the measured size, but where each one is drawn is modelled.'],
        ['The pulsar’s wind', 'Measured rings, modelled jets. Two X-ray rings circle the pulsar, the inner one a light-year across, tilted 63 degrees from our line of sight. Gas leaves them at half the speed of light, so the side moving toward the viewer is brighter (Ng and Romani, 2004 and 2008). The jets’ length is modelled.'],
        ['Its colours', 'Illustrative. The filaments and the glow take their colours from Hubble’s false-colour picture at the same place on the sky. The pulsar’s wind is X-ray light, which no eye can see, drawn violet-blue.'],
        ['On the clock', 'The star was seen to explode in 1054, and the cloud grows about a tenth of a per cent a year (measured). The model grows with the app’s clock from 1054; how the growth changed over the centuries is modelled.'],
        ['Review', 'This model has not yet been reviewed by an astronomer.'],
      ],
      'dso-veil-nebula': [
        ['Its shape in depth', 'Reconstructed: a sphere 37 parsecs across, the size and distance Fesen and others (2018) measured. The shell’s thickness is illustrative.'],
        ['Its colours', 'False colour: the photograph’s narrow filters for oxygen, sulphur and hydrogen, mapped to colours by the picture’s maker.'],
        ['Review', 'This model has not yet been reviewed by an astronomer.'],
      ],
      'dso-horsehead-nebula': [
        ['Its shape in depth', 'Reconstructed. The dust is in front of the glowing gas of IC 434, as observed; how far in front, and how thick it is, are illustrative.'],
        ['What the dust does', 'It only absorbs: the stars and the glow behind it are dimmed, and more in blue than in red, so they look redder. It gives off no light of its own.'],
        ['Review', 'This model has not yet been reviewed by an astronomer.'],
      ],
      'dso-coalsack': [
        ['Its outline and depth', 'The outline is measured on the map of the Milky Way drawn here (NASA, from Gaia’s star counts): one dark region about 7 by 4 degrees. Darker patches near it are other clouds and are left out. The depth is modelled: a thin, lumpy sheet at one distance.'],
        ['How dark it is', 'Read from how much darker the Milky Way is here than at the same distance from its middle line nearby. That is an estimate and lower than infrared maps give, because stars in front of the cloud add their light.'],
        ['What the dust does', 'It only absorbs: the stars behind it are dimmed and reddened. Stars in front of it are not. Part of the darkness to the north-east is a second cloud far behind, drawn here at the near distance.'],
        ['Review', 'This model has not yet been reviewed by an astronomer.'],
      ],
      'dso-m78': [
        ['Its shape in depth', 'Reconstructed: the lit dust as a sheet with its star in front and a dark cloud behind. The depths are illustrative.'],
        ['From another side', 'Modelled: dust scatters more light forward than sideways, so from another side the same dust looks brighter or fainter.'],
        ['Review', 'This model has not yet been reviewed by an astronomer.'],
      ],
      'dso-iris-nebula': [
        ['Its shape in depth', 'Reconstructed: the lit walls as a sheet with the star in front and a dark cloud behind. The depths are illustrative.'],
        ['From another side', 'Modelled: dust scatters more light forward than sideways, so from another side the same dust looks brighter or fainter.'],
        ['Review', 'This model has not yet been reviewed by an astronomer.'],
      ],
      // 0078 r14-neb-b: begin
      'dso-m45': [
        ['Its shape in depth', 'Reconstructed. The gas is in front of the stars, as their light shows; how far in front and how thick the dust is are illustrative, and the stars’ own depths inside the cluster are a fixed model, not measured.'],
        ['What the dust does', 'It scatters the stars’ light, the blue most, so it glows blue round the brightest of them, Merope and Maia most of all. It is a passing cloud, not what the stars were born from.'],
        ['Review', 'This model has not yet been reviewed by an astronomer.'],
      ],
      // 0078 r14-neb-b: end
    },
    // "How astronomers reconstructed its 3D form": two sentences, sourced, for a card disclosure or a trip.
    how: 'A remnant’s gas flies outward at a steady speed, so its speed toward or away from us says how far in front of or behind the centre it is. Martin, Milisavljevic and Drissen (2021) turned 310 000 spectra of the Crab into its shape that way.',
  },
  // 0076 W3-d (where you are, and the way back)
  r12Navigate: {
    // ui/cards.js: where a thing is, outermost first ("Milky Way › Helix Nebula"), its parents buttons
    // that fly out to them, and the way out to the nearest one (internal #883).
    chainLabel: 'Where it is',
    chainTitle: 'Fly to {name}',
    milkyWay: 'Milky Way',
    outside: 'Outside the Milky Way',
    // A parent said with "the": "Back to the Sun", but "Back to Jupiter".
    the: ['Sun', 'Moon', 'Milky Way'],
    theWord: 'the',
    backParent: 'Back to {parent}',
    backParentTitle: 'Fly out to {parent}',
    // The legend's door from a line that is not the card's foot (internal #908): a trip's truth line,
    // a star system's drawing line. It opens the card's row "How we know".
    legendTitle: 'Open the legend: what each of these words means',
    // ui/scalerail.js: the rung of the ladder the camera is on, Back along the visitor's own path, and
    // the note at each join, once a visit, with the far side's distance from registry/ladder.yaml.
    label: 'Where you are',
    title: 'Where the camera is on the ladder, from the Earth out to the Local Group',
    back: 'Back',
    backTo: 'Back to {name}',
    sep: '›',
    rungs: { earth: 'Earth', sun: 'Solar System', stellar: 'Nearby stars', galaxy: 'Milky Way', 'local-group': 'Local Group' },
    // The last rung's word when the place shown is past the Local Group itself (M82, a cluster of galaxies): the map has no
    // rung beyond it, and "Local Group" alone there said a place 11.5 million light-years out was in it (ui/scalerail.js rungAt).
    beyond: 'Past the Local Group',
    notes: {
      sun: 'Sped up: the Sun is {distance} away',
      stellar: 'Sped up: the nearest star is {distance} away',
      galaxy: 'Sped up: our galaxy’s centre is {distance} away',
      'local-group': 'Sped up: Andromeda is {distance} away',
    },
  },
  // 0076 W3-e (search by kind)
  r12Search: {
    // A group's microlabel over its rows (ui/searchrows.js kindHits): the class in four words at most,
    // then how many of it the map holds. A class with no line here uses its registry title.
    group: '{label} · {n}',
    groups: {
      SUN: 'The Sun', ROCKY_PLANET: 'Rocky planets', GAS_GIANT: 'Gas giants', ICE_GIANT: 'Ice giants', RINGS: 'Rings',
      VOLCANIC_MOON: 'Volcanic moon', ICY_MOON: 'Icy moons', TITAN: 'Moon with an atmosphere', AIRLESS_MOON: 'Airless moons',
      DWARF_PLANET: 'Dwarf planets', ASTEROID: 'Asteroids', COMET: 'Comets', ARTIFICIAL_SATELLITE: 'Satellites',
      LAUNCH_AND_ROCKET: 'Launches and rockets', SPACE_PROBE: 'Space probes', LANDING_SITE: 'Landing sites',
      EXOPLANET: 'Exoplanets', STAR: 'Stars', BINARY_AND_MULTIPLE: 'Binary and multiple stars', COMPACT_REMNANT: 'Dead stars',
      BLACK_HOLE: 'Black holes', OPEN_CLUSTER: 'Open clusters', GLOBULAR_CLUSTER: 'Globular clusters',
      EMISSION_NEBULA: 'Emission nebulae', PLANETARY_NEBULA: 'Planetary nebulae', DARK_NEBULA: 'Dark nebulae',
      REFLECTION_NEBULA: 'Reflection nebulae', SUPERNOVA_REMNANT: 'Supernova remnants', GALAXY_SPIRAL: 'Spiral galaxies',
      GALAXY_IRREGULAR: 'Irregular galaxies', GALAXY_ELLIPTICAL: 'Elliptical galaxies', GALAXY_INTERACTION: 'Interacting galaxies',
      AGN_QUASAR: 'Quasars', GALAXY_GROUP: 'Galaxy groups', GROUND_SITE: 'Ground stations', ODDITY: 'Oddities',
    },
    // Rows of a 3D-model listing whose class the registry does not give (a satellite only on a mixed layer).
    other: 'Other things',
    // A kind query's other matches: records whose name holds the word but are not of the kind.
    byName: 'By name',
    // "Moons of Saturn": the microlabel says whose ({label} arrives lower-cased: "Saturn’s icy moons").
    of: '{world}’s {label}',
    // The toggle under the results (aria-pressed). Two words; the tooltip says what counts.
    only: '3D models',
    onlyTitle: 'List only what is drawn from a 3D model: a real model or a reconstruction',
    // What a row of a 3D listing says it is drawn from, after its kind.
    real: 'real 3D model',
    rebuilt: '3D reconstruction',
    // The toggle is on and nothing of these has a model.
    noneWithModel: 'None of these has a 3D model.',
    // A kind word typed before the classes have arrived (one small file, fetched then).
    counting: 'counting…',
  },
});

// 0076 W4-c (readable without motion, and for a screen reader; internal #912, #836)
Object.assign(COPY, {
  r12Access: {
    // ui/whattoshow.js: the Motion row, in the shape of the Quality row. Off is what prefers-reduced-motion is.
    motion: {
      panelTitle: 'Motion',
      choices: { on: 'On', off: 'Off' },
      titles: {
        on: 'Flights glide and trips move on by themselves, as the map is made to',
        off: 'Every flight is an instant move, nothing moves that is not measured to, and a trip waits for Next',
      },
      device: 'Your device asks for less motion, so it is off.',
    },
    // ui/scenesummary.js: one polite line for a screen reader, said when the stage, the selection, the
    // look or a trip's stop changes. It names what is on screen and never a number it has not measured.
    summary: {
      label: 'What is on screen',
      stage: 'Looking at {stage}.',
      selected: '{name} is selected, {kind}.',
      nothing: 'Nothing is selected.',
      trip: 'Trip stop {n} of {count}: {title}.',
      tripIntro: 'The trip {title} is open.',
      measured: 'Drawn as measured.',
    },
  },
});

// 0077 W2-e: begin
// The card's source sentence for a record a hero draws as its child (public #1187: ui/cardfacts.js honestyClause reads
// `card[recordId]`). The words of release 1.3.0's own heroes, Carina and the SMC, are in copy/en.deepheroes.js, which
// their modules import: they are read only near them, and the first minute's bytes are budgeted (budgets.yaml).
Object.assign(COPY, {
  // (public #1187) The source sentence of a record a hero draws as its child: ui/cardfacts.js honestyClause reads it by
  // the record's id once the hero has drawn it (until then the card says what is drawn for it without a hero).
  r13Deep: {
    card: {
      'dso-tarantula-nebula': 'Its light near our line is Webb’s photograph; its gas is a model of a cavity round the cluster R136 inside a shell of glowing gas confined by molecular clouds, after Pellegrini, Baldwin and Ferland (2011). Not yet reviewed by an astronomer.',
      'dso-m43': 'Its light is taken from ESO’s photograph, its shape reconstructed as a smaller hollow on the same dark cloud as the Orion Nebula, lit by the star NU Orionis. Not yet reviewed by an astronomer.',
      // 0077 W3-f: begin (the galaxies drawn by scene/deep/spiral.js from their own numbers)
      'dso-m51': 'Built from its published tilt and structure: a two-armed spiral seen nearly face on, its companion NGC 5195 behind the end of its northern arm, and the arm that reaches it; the depths are a model. Not yet reviewed by an astronomer.',
      'dso-m81': 'Built from its published tilt and structure: a large old bulge, two tightly wound arms with dust on their inner edges. Not yet reviewed by an astronomer.',
      'dso-m101': 'Built from its published tilt and structure: a large disc seen nearly face on, many arms and its giant star-forming regions where the sky puts them. Not yet reviewed by an astronomer.',
      'dso-m104': 'Built from its published tilt and structure: a huge round bulge and a thin disc seen almost edge on, its ring of dust in front. Not yet reviewed by an astronomer.',
      'dso-antennae-galaxies': 'Two colliding galaxies where the sky puts them, and their two tidal tails; how far each part is in front or behind is a model after the simulations of the collision. Not yet reviewed by an astronomer.',
      // 0077 W3-f: end
      // 0078 r14-neb-b: begin
      'dso-m83': 'Built from its published tilt and structure: a barred spiral seen nearly face on, its arms rich in young stars and glowing hydrogen. Not yet reviewed by an astronomer.',
      'dso-ngc-1300': 'Built from its published structure: a long bar with dust lanes on its leading edges and two arms from its ends, their shape matched to Hubble’s photograph. Not yet reviewed by an astronomer.',
      'dso-centaurus-a': 'Built from published numbers: a giant elliptical galaxy crossed by a warped disc of dust and young stars, after a model fitted to Spitzer’s images; its two jets are drawn in false colour, because they shine in X-rays and radio waves, not in visible light. Not yet reviewed by an astronomer.',
      // 0078 r14-neb-b: end
    },
  },
});
// 0077 W2-e: end

// 0077 W2-d: begin (Compare and the comparison lab, the passport's kinds and notes, the photograph slider)
Object.assign(COPY, {
  // ui/compare.js (internal i#885, i#909). Fetched when a world card's Compare row is opened. The numbers are
  // NASA's Planetary Fact Sheets (registry/compare.yaml); the words that say how a thing is drawn are here.
  compare: {
    row: 'Compare',
    hint: 'to scale',
    missing: '—',
    none: 'None',
    yes: 'Yes',
    no: 'No',
    range: '{a} to {b}',
    numUnit: '{num} {unit}',
    modeLabel: 'View',
    modes: { pair: 'Side by side', lab: 'All worlds' },
    withLabel: 'Compare with',
    scaleLabel: 'Scale',
    scales: { true: 'To scale', same: 'Same width' },
    propLabel: 'Order all worlds by',
    props: { across: 'Width', mass: 'Mass', gravity: 'Gravity', temp: 'Temperature', spin: 'Length of a turn', year: 'Length of a year', dist: 'Distance from the Sun', moons: 'Number of moons' },
    names: {
      sun: 'The Sun', mercury: 'Mercury', venus: 'Venus', earth: 'Earth', moon: 'The Moon', mars: 'Mars',
      jupiter: 'Jupiter', saturn: 'Saturn', uranus: 'Uranus', neptune: 'Neptune', pluto: 'Pluto',
    },
    the: { sun: 'the Sun', moon: 'the Moon' },
    wider: '{big} is {n} times as wide as {small}.',
    same: '{a} and {b} are about the same width.',
    figure: '{a} and {b}, drawn {how}.',
    figureTrue: 'to one scale',
    figureSame: 'at the same width, not to scale',
    tableLabel: '{a} beside {b}',
    rows: {
      across: 'Across', mass: 'Mass', gravity: 'Gravity', temp: 'Temperature', spin: 'One turn takes',
      year: 'One year there', dist: 'From the Sun', air: 'Atmosphere', pressure: 'Air pressure', moons: 'Moons', rings: 'Rings',
    },
    units: { km: 'km', earthOne: 'Earth', earths: 'Earths', g: 'm/s²', c: '°C', hours: 'hours', days: 'days', years: 'years', au: 'AU', bar: 'bar', microbar: 'µbar' },
    notes: {
      average: 'average',
      flattened: 'on average; it is flattened',
      range: 'its range',
      bar1: 'at the 1 bar level',
      edge: 'at the visible edge',
      photosphere: 'the visible surface',
      retro: 'turning backwards',
      // The sheet's 609.12 hours is the turn at 16° latitude; its own formula, 14.37 - 2.33 sin²L - 1.56 sin⁴L degrees a day, gives 25.1 days at the equator and 34.4 at the poles (internal #295).
      sunSpin: 'at 16° latitude; the equator takes about 25 days, the poles about 34',
      withEarth: 'with the Earth',
      exosphere: 'a thin exosphere',
      photosphereAir: 'in the photosphere, by number of atoms',
      airVolume: 'by volume',
    },
    air: { part: '{share}% {gas}', join: ', ', almostNone: 'Almost none', noSurface: 'No surface' },
    gas: { hydrogen: 'hydrogen', helium: 'helium', methane: 'methane', nitrogen: 'nitrogen', oxygen: 'oxygen', argon: 'argon', 'carbon dioxide': 'carbon dioxide' },
    source: 'NASA’s Planetary Fact Sheets, read {date}.',
    giantNote: 'A giant has no surface: its gravity and temperature are at the 1 bar level.',
    moonsNote: 'Moon counts are JPL’s list of known moons, read {date}; they grow as new ones are confirmed.',
    spinNote: 'The Sun does not turn as one body: the sheet’s value is at 16° latitude, and the equator turns faster than the poles.',
    drawnTrue: 'Drawn to one scale from each mean radius, not photographs.',
    drawnSame: 'Same width, so not to scale. Rings keep their share of it.',
    tiny: '{name} is under a pixel here and is drawn as a dot.',
    ringsDrawn: 'Rings are tilted for the picture; their radii are NASA’s.',
    labLog: 'Bars are logarithmic, so small values stay visible.',
    labLinear: 'Bars are in proportion to the count.',
    labTitle: 'Compare with {name}',
    thisCard: 'The world on this card',
  },

  // ui/passportkinds.js (internal i#911, SR-PLAN-144): the passport's second page. Never a score.
  passportKinds: {
    kindsTitle: 'Opened, by kind',
    noKinds: 'Nothing to count by kind yet.',
    kinds: {
      worlds: 'Planets, moons and the Sun',
      stations: 'Space stations',
      satellites: 'Satellites and their rockets',
      spacecraft: 'Probes and space telescopes',
      small: 'Comets and asteroids',
      stars: 'Stars',
      exoplanets: 'Planets of other stars',
      deep: 'Nebulae, galaxies and the deep sky',
      earth: 'Places and weather on Earth',
    },
    notedTitle: 'Noted',
    noNoted: 'Nothing noted yet. Open a place on the map.',
    notedFine: 'The day a note was first seen to hold in this browser. Kept here, never ranked or sent.',
    noted: {
      first: { name: 'A first place', said: 'You opened a place on the map.' },
      planets: { name: 'All eight planets', said: 'You opened every planet, Mercury to Neptune.' },
      station: { name: 'A space station', said: 'You opened a station in orbit.' },
      craft: { name: 'A craft out there', said: 'You opened a probe or a space telescope.' },
      small: { name: 'A comet or an asteroid', said: 'You opened a small body of the Solar System.' },
      star: { name: 'A star', said: 'You opened a star beyond the Sun.' },
      exoplanet: { name: 'Another star’s planet', said: 'You opened a planet that circles another star.' },
      deep: { name: 'The deep sky', said: 'You opened a nebula, a galaxy or a cluster.' },
      trip: { name: 'A trip to its end', said: 'You finished a guided trip.' },
      eyes: { name: 'Seen with your own eyes', said: 'You ticked something as seen.' },
      every: { name: 'One of every kind', said: 'You opened at least one thing of each kind above.' },
    },
  },

  // ui/photocompare.js (internal i#776, spec 0075 requirement 14): a row in a deep-sky card's photograph block.
  photoCompare: {
    title: 'Compare with the photograph',
    reconstruction: 'Reconstruction',
    photograph: 'Photograph',
    valueText: '{n}% photograph',
    flying: 'Moving to where the photograph was taken from.',
    note: 'The map draws a 3D model. The photograph is shown only here: flat and facing the Sun, so turn away and it fades.', // 0078 r14-neb-b
  },
  // ui/cards.js (forge #563): an Earth event's card opens the events pane's "Compare dates" (ui/eventcompare.js) in place.
  eventCompareCard: {
    open: 'Compare dates',
    openTitle: 'This place in NASA’s daily photographs on two days',
  },
});
// 0077 W2-d: end

// 0077 W3-e: begin
Object.assign(COPY, {
  // ui/welcome.js (internal i#878, SR-PLAN-077): the three ways into the map on a first visit. Each name is one word or
  // two; the title says what it does. Nothing is hidden by choosing: every tab, the rail and the search stay.
  entrances: {
    label: 'Three ways in',
    tonight: 'Tonight',
    tonightTitle: 'What is overhead tonight, from your place',
    explore: 'Explore',
    exploreTitle: 'Look around the whole map',
    trip: 'Guided trip', // two words: the guide's limit for a button (the issue's "Take a trip" is three)
    tripTitle: 'Starts the first guided trip on the list',
  },
});
// 0077 W3-e: end

// b200-f2-worlds: begin (forge #144, #145, #148)
Object.assign(COPY, {
  // ui/orrery.js and ui/scalebadge.js viewWords (forge #145): the Planets tab's Size and Distance sliders.
  orrery: {
    title: 'Size and distance',
    size: 'Extra size',
    sizeTrue: 'none',
    sizeValue: '×{n}',
    sizeTitle: 'How much larger the worlds are drawn on top of the larger-than-life dots they already are, from none to ×{max}',
    dist: 'Distance',
    distTrue: 'true',
    distLog: 'logarithmic',
    distSome: '{p}% of the way to logarithmic',
    distTitle: 'How far the distances from the Sun are squeezed, from true to logarithmic. Directions stay measured.',
    presets: 'Ready-made views',
    presetTrue: 'True scale',
    presetTrueTitle: 'Every world at its true size and its true distance',
    presetClass: 'Classroom',
    presetClassTitle: 'Worlds ×{n} and logarithmic distances, like an orrery',
    held: 'A trip draws everything true. The sliders come back when it ends.',
    note: 'Where each world is in the sky is always measured. The badge says how much larger it is drawn.',
    // A world's card note, built from the numbers it was drawn with.
    noteSize: '{name} is drawn ×{n} larger than it is, by the Size slider.',
    noteDist: 'It is drawn {drawn} AU from the Sun, where it is {au} AU, in its true direction (the Distance slider).',
    noteMoon: 'It is drawn {n} times as far from {parent} as it is, in its true direction, so it stays outside the enlarged planet.',
    noteSun: 'The Sun is drawn ×{n} larger than it is, by the Size slider, and kept clear of Mercury.',
    // The badge's second line (ui/scalebadge.js).
    badgeSun: 'Sun ×{n}',
    badgeLog: 'log distances',
    badgeSome: 'distances {p}% to log',
    badgeJoin: ' · ',
    badgeTitle: 'The Size and Distance sliders in the Planets tab draw this view.',
  },
  // ui/cutaway.js (forge #144): Look inside, the layers and the depth probe.
  cutaway: {
    button: 'Look inside',
    buttonTitle: 'Open {name} to its layers, at the depths the measurements give',
    title: 'Inside {name}',
    close: 'Close the cutaway',
    model: 'Layers from {model}.',
    source: 'Source',
    layers: 'Layers, from the surface down',
    depthRange: '{top}–{bottom} km',
    toCentre: '{top} km to the centre',
    cls: { measured: 'measured', modelled: 'modelled', inferred: 'inferred' },
    clsTitle: '{cls}: {source}',
    probe: 'Depth',
    probeTitle: 'Slide down from the surface to the centre',
    depth: '{km} km down',
    atCentre: 'the centre',
    layer: 'Layer',
    pressure: 'Pressure',
    temperature: 'Temperature',
    density: 'Density',
    valueCls: '{value} ({cls})',
    note: 'Depths are the sources’; the colours are chosen. Between a layer’s top and bottom the probe reads in between.',
    unknown: 'There is no cutaway of that world yet.',
    units: {
      gpa: '{n} GPa',
      mpa: '{n} MPa',
      kpa: '{n} kPa',
      millionGpa: '{n} million GPa',
      k: '{n} K',
      millionK: '{n} million K',
      rho: '{n} g/cm³',
    },
    kinds: {
      crust: 'Crust',
      mantle: 'Mantle',
      'upper-mantle': 'Upper mantle',
      'lower-mantle': 'Lower mantle',
      'outer-core': 'Liquid outer core',
      'inner-core': 'Solid inner core',
      'liquid-core': 'Liquid core',
      'iron-core': 'Iron core',
      'molten-silicate': 'Molten rock layer',
      'partial-melt': 'Partly molten layer',
      'ice-shell': 'Ice shell',
      ocean: 'Ocean',
      'hp-ice': 'High-pressure ice',
      'rock-mantle': 'Rock mantle',
      'rock-core': 'Rock core',
      'hydrated-core': 'Rock and ice core',
      molecular: 'Hydrogen and helium',
      metallic: 'Metallic hydrogen',
      'dilute-core': 'Dilute core',
      'ice-mantle': 'Water, ammonia and methane',
      convective: 'Convection zone',
      radiative: 'Radiative zone',
      'solar-core': 'Core',
    },
  },
  // scene/heliosphere.js (forge #148): the bubble the solar wind blows, from 50 AU out.
  helio: {
    chip: 'Heliosphere · modelled',
    chipTitle: 'What the bubble round the Solar System is drawn from',
    legendTitle: 'The heliosphere',
    rowTs: 'Termination shock, where the solar wind slows below the speed of sound. Modelled shape through the two crossings: Voyager 1 at {a} AU, Voyager 2 at {b} AU (measured).',
    rowHp: 'Heliopause, where the Sun’s wind meets the interstellar gas. Modelled shape (Parker 1961) through the crossings: Voyager 1 at {a} AU, Voyager 2 at {b} AU (measured).',
    rowBow: 'Bow wave, where the interstellar gas piles up ahead. Illustrative: twice the heliopause’s distance (McComas et al. 2012).',
    rowRibbon: 'IBEX ribbon, a bright band IBEX measured on the sky (Funsten et al. 2013). Its distance is not measured: drawn {au} AU out.',
    rowMotion: 'The Sun’s way through the local interstellar gas, {v} km/s (IBEX, McComas et al. 2015). The arrow is {years} years of it, {au} AU.',
    sources: 'Crossing places from the Voyagers’ JPL Horizons tracks on NASA’s crossing dates. Shapes: Parker 1961, Wilkin 1996, after Izmodenov & Alexashov 2015 and Opher et al. 2015.',
    crossing: '{craft}: {surface}, {au} AU, {date}',
    motion: 'The Sun’s way, {v} km/s',
    craft: { 'deep-voyager-1': 'Voyager 1', 'deep-voyager-2': 'Voyager 2' },
    surface: { ts: 'termination shock', hp: 'heliopause' },
    // On the surfaces themselves, so the word is in the picture as well as in the legend.
    surfaceLabel: { ts: 'Termination shock (modelled)', hp: 'Heliopause (modelled)', bow: 'Bow wave (illustrative)', ribbon: 'IBEX ribbon (measured on the sky)' },
    date: '{d} {m} {y}',
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  },
});
// b200-f2-worlds: end
// b200-c1-culture: begin (forge #143) -- a sky figure's story (ui/skystory.js, the sky's tag in sky/groundsky.js) and
// the pictures of the cultures beyond the western one (the Pictures toggle, ui/tonight.js).
Object.assign(COPY, {
  skyLore: {
    // The tag of a tap on another people's sky names their figure: {culture} is COPY.tonight.skybar.cultures.
    figure: 'a figure of the {culture} sky',
    figureLabel: '{name}, a figure of the {culture} sky. Press for its story.',
    openTitle: 'Press for its story',
    sub: 'The {culture} sky',
    close: 'Close the story',
    loading: 'Fetching the story…',
    failed: 'The story did not load. Try again in a moment.',
    // {credit} is the data file's, in English (it names the licence): a credit is owed as its authors wrote it.
    fromStellarium: 'From Stellarium’s description of this sky culture. {credit}.',
    ours: 'In our own words, after: {cite}.',
    honesty: 'Illustrative: one telling, as its source records it. Names and stories differ between peoples and tellers.',
    none: 'No story of this figure is recorded in the sources we may share. These are living traditions, so we say so rather than guess.',
    inEnglish: 'The story is in English, the language of its source: no licensed translation exists.',
    // The Pictures toggle, for the cultures that have pictures beside the western one.
    artTitles: {
      maori: 'The Māori figures as drawings, from Stellarium’s Māori sky culture, CC BY-SA 4.0',
      hawaiian: 'The Hawaiian star lines as drawings by Kealoha Kaneakua, for Stellarium, CC BY-SA 4.0',
      boorong: 'The Boorong figures as drawings, from Stellarium’s Boorong sky culture, CC BY-SA 4.0',
    },
    artNone: 'No drawings of this sky under a licence we may share: its figures keep their lines.',
  },
});
// b200-c1-culture: end
// b200-s4a-look: begin -- 2.0.0 look finding 10: a tap that no figure of another people's sky reaches says so and offers the
// nearest of theirs (sky/skyculture.js tapLore, ui/skystory.js), instead of opening the western story in its place.
Object.assign(COPY.skyLore, {
  notHereTitle: 'No {culture} figure here',
  notHere: 'No figure of the {culture} sky is drawn where you pressed. The nearest is {name}, {deg}° away.',
  notHereNone: 'No figure of the {culture} sky is drawn where you pressed.',
  nearest: 'The story of {name}',
});
// b200-s4a-look: end
// 0077 W1-e: begin
// The sections this file added, in the visitor's language (copy/lang.js says how; public #524). 1.6.3: asked at the END of the file: wave 2's Compare,
// passport and photograph sections are added above, and were never put into a language while this call sat before them.
// The sentence under a layer's name, by registry id (data/layers.js `sentence` is the English fallback). Here, not beside controls.layerName
// in copy/en.js: nothing at boot reads it. 2552 is grouped with U+202F where a language groups four digits.
Object.assign(COPY, {
  layerSentence: { pha: 'The 2 557 asteroids whose orbits come within 0.05 AU of the Earth’s and that are bigger than about 140 metres, each placed where it is today from JPL’s orbit of 9 June 2026. A name for a size and an orbit, not a forecast.' },
});

// A card's Pictures and news (forge internal #556): the row's name and what it says while ui/cardmedia.js loads. The rest
// of its words are copy/en.media.js, fetched with that module.
Object.assign(COPY, {
  mediaRow: {
    row: 'Pictures and news',
    loading: 'Gathering what we hold…',
    failed: 'The list did not load. Close this row and open it again.',
  },
});

// models/layers-3: what of a small body's shape was measured, for the shapes routed from data/smallshapes.js (realmodels.js `seen`):
// the same kind of sentence as COPY.drawing.objectSeen in copy/en.js, kept here because only the card (ui/cards.js) reads it.
Object.assign(COPY, {
  objectSeenLater: {
    // the licence rule (22 Dec 2026): Lutetia from DAMIT's model (Carry et al. 2010), 67P as an illustrative form of ours
    lutetiaAo: 'the shape is built from pictures taken from Earth with adaptive optics and fitted to its changes in brightness, before Rosetta flew past: its outline is measured, its finer detail is not',
    form67p: 'drawn as a comet nucleus, the kind of thing, not this exact one: two lobes of the sizes ESA published, about 4.1 and 2.6 km long, joined by a neck; the shape is ours',
    phoebe: 'the shape is built from Cassini’s pictures of its flyby in June 2004; this version of it, thinned here, shows features of a few kilometres and nothing finer, and any part Cassini did not see is the fit’s, not photographed',
    pallas: 'the shape is built from pictures taken from Earth by the Very Large Telescope’s adaptive optics and fitted to its changes in brightness: its big craters are seen, its finer detail is not',
    convex: 'the shape is fitted to its changes in brightness as it turns, not photographed: a convex fit, so any hollow it has is not drawn, scaled to its measured size',
    // models/layers-11
    apophis: 'the shape is fitted to its changes in brightness, not photographed: a convex fit, so any hollow it has is not drawn. Apophis tumbles, with two periods of about 27.4 and 262 hours; it is drawn still here, in its model’s own axes',
    halley: 'drawn as a comet nucleus, the kind of thing, not this exact one: its proportions are Halley’s, about 15 by 8 by 8 km, and its shape is ours. Halley’s own shape, mapped from the Giotto and Vega pictures of 1986, is not drawn here',
    // models/layers-14: a minor moon at its published three axes, and ʻOumuamua (data/smallaxes.js)
    axes: 'its measured size and proportions, its three axes as published; the surface is ours, and so is the way it faces',
    axesProlate: 'its measured size and proportions: its length and width as published, its depth taken as its width, as the measurement did; the surface is ours, and so is the way it faces',
    axesLobes: 'its measured size and proportions, and the two lobes New Horizons saw, in their sizes; the surface is ours, and so are where the lobes meet and the way it faces',
    oumuamua: 'drawn as a long, thin rock six times as long as it is wide: the shape is inferred from how its light rose and fell as it turned, not seen. It may be a flat disc instead, and it is somewhere between 100 and 1000 m long; the surface is ours',
  },
});

// A launch on its pad at night (public #1745): added to the card's sitePlace line (copy/en.js drawing) by ui/cards.js sitePlaceLine.
// Here and not beside that line, so a first visit does not carry it.
Object.assign(COPY, {
  padDrawing: {
    padNight: 'at night it is in the dark, so Fly to it shows the whole Earth, not the rocket close up. A real pad is floodlit; Light it shows the model with our lamp',
  },
});

if (HOOK.localise) HOOK.localise({ COPY }, Object.keys(COPY).filter((k) => !KEYS_BEFORE.has(k)));
// 0077 W1-e: end
