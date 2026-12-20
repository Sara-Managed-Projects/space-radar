# Changelog

What changed for a visitor, a teacher running a copy, or a contributor. The format is
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and versions follow
[Semantic Versioning](https://semver.org/spec/v2.0.0.html); [docs/RELEASING.md](docs/RELEASING.md)
says what counts as major, minor and patch here.

The project was built in the open for a month before it had releases. The `0.x` entries below are
milestones on `main`, summarised from about three hundred merged pull requests; they were never
tagged, and their dates are the day the last change in each landed.

## [Unreleased]

## [3.0.1] - 2026-12-15

A patch release: about 150 changes since 3.0.0, mostly corrections, accuracy checks and drawing
improvements, and one removal while a data-licence question is settled.

### Added
- Stars close up look like their kind: granulation, spots, rims and coronae; far stars glow as a point-spread function and keep their colour. (#1578, #1579, #1580)
- Binary and variable stars on their measured orbits and light curves: Sirius B, Procyon B, 40 Eridani B, Algol, beta Lyrae, Betelgeuse's Great Dimming and Mira; Be stars' discs and pulsar beams. (#1583–#1591)
- Comets drawn with coma, jets and dust and ion tails, and nuclei of Halley, Tempel 1, Hartley 2 and Wild 2; asteroids without a shape of their own drawn as one of six imaged kinds, with craters and boulders. (#1559, #1560, #1582, #1624, #1631)
- New spacecraft models: Iridium NEXT, Capella, ALOS-4, Gaofen-3, Gonets-M, Starling, TDRS by generation, SLS with Orion, Solar Orbiter and Mars 2020 in cruise, and the standard 3U CubeSat for Flock and Lemur. (#1561–#1576)
- Five ended missions on the map (MESSENGER, Ulysses, Deep Space 1, LADEE, Clementine); debris fragments and spent stages drawn as real kinds of piece at true proportions. (#1575, #1612, #1622, #1669)
- Moon shadows and eclipses across the Solar System, earthshine on the Moon at night, and the Sun's glare fading as it goes behind a world. (#1696, #1701, #1702, #1710, #1719)
- Planets round other stars marked at whole-system scale, a binary's second star with its own card, and both suns drawn on their orbit. (#1713, #1714, #1715, #1718)
- A close approach opened from a link shows both objects at closest approach with the miss distance, and places an object the map does not otherwise draw. (#1716, #1727)
- First visit: the next ISS pass you can see, with Remind me. (#1659, #1677, #1688)
- Ursids 2026 event page; GCAT's deep-space launches in the launch archive; albums for every drawn category. (#1645, #1653, #1679, #1683, #1686, #1691, #1692)

### Changed
- One set of headline numbers (`scripts/count_facts.py headline()`, written out as `docs/HEADLINE_FACTS.md`): each is a defined sentence with its source file, and the README and the home page's description quote it. The README said "more than 340" models and 106 Lab simulators; it now says 357 models (221 built by us, 18 more of our own shapes, 118 agency files), 107 simulators, 439 smaller moons beside the 21, 25 full trajectories, 6 423 exoplanets, and every tracked piece of debris with its day. The debris count is a new dated block in `registry/seo-facts.yaml` (`debris_counts`).
- BepiColombo is drawn in Mercury orbit, as two craft: MPO (`deep-bepicolombo`, on ESA's trajectory in JPL Horizons -121, relative to Mercury) and Mio (`deep-mio`, which JPL has no record of, drawn on MPO's orbit of 12 December). MPO's card says its orbit is ESA's trajectory, a prediction after 7 December, and that it leaves it by about March 2027; Mio's says no JPL record exists for it.
- Hera is drawn at the Didymos system (`deep-hera`, JPL Horizons -91 relative to the system barycentre, 20065803), not on a heliocentric stand-in that was 1.27 million km out: JPL's six-hourly states for 12 to 16 December 2026, held where the last puts it to 15 April 2027. JPL's file is a prediction made before Hera arrived on 11 November (fitted through 1 November), the card says so, and says that Hera turns a corner every three or four days, which a two-body orbit does not follow (a turn puts the dot 20 km out within a day). Didymos itself is drawn on its own orbit, 8 000 km from JPL's.
- Ground sites at their real size, and met close from their own side; a long hop from a tap or search is paced by distance, and a hand's turn slows low over a world. (#1690, #1698, #1705, #1711, #1725)
- Faster start: lighter boot graph and earlier preload on phones, and tonight's pages no longer load three.js. (#1611, #1618, #1620, #1709)
- Translations: Russian and Ukrainian use the polite form throughout, numbers use the language's decimal sign, machine translations say so, and the Moments speak four more languages. (#1647, #1660, #1661, #1662, #1665, #1684)
- Own 3D models are offered under MIT or CC BY 4.0; agencies' files keep their terms. Exports and postcards carry the data's credit. (#1614, #1704)
- The position tag says where each position comes from: calculated from its orbit, JPL Horizons, a published landing site, or a catalogue. (#1721)

### Fixed
- Accuracy passes over cards, trips, the Lab, moons, launches, sky events and deep-sky objects: dozens of figures and wordings re-checked against their sources. (#1600–#1608, #1634–#1658, #1666, #1681)
- Phone layout: nothing covers the side column, the time bar's buttons or the floating controls; comparison tables read as blocks; no text under 14 px on touch screens. (#1598, #1619, #1621, #1670, #1685, #1717, #1724)
- English works again from the map and every page; Remind me on the first pass no longer leads to a 404. (#1596, #1688)
- Calendar files escape a semicolon in titles and descriptions. (#1672)
- Stale ISS elements and the Starlink schedule say they are stale. (#1604)
- Security: no auto-merge for fork pull requests, `?end=` kept to this site, Wikipedia links checked. (#1595)

### Removed
- The layers built from ESA's Gaia mission data (the open-cluster catalogue, the member stars of open and globular clusters, the local 3D dust map and the Magellanic Clouds' star counts) are temporarily withheld: they are off in the app, and their data is left out of the site and of this download while a data-licence question is settled. (#1700, #1728)

## [3.0.0] - 2026-12-09

A major release by size: about 120 changes to the map since 2.0.1, plus the sites and services around it (accounts, the wiki, hello, the Christmas tree and the MCP server, built in the project's internal repository). Nothing breaks: shared links made by 2.0.1 (tours included), the saved-data format (`/data/v1/`, `schema: 1`) and every registry row still work. The sections below list the map's own changes; the highlights also name the new sites.

### Highlights

- **One Space Radar account for every site, with Pro and Ultra.** Sign in with a code sent by email, keep favourites and a
  passport of stamps, and unlock the paid tools: timelapse, 4K recording, posters, the tour builder, saved drifts, offline packs,
  reminders and sky alerts. (internal 578, #580, #585, #611, #616, #624, #748; #1472, #1484, #1485)
- **The Space Christmas Tree** at tree.spaceradar.ai: decorate a fir with planets, spacecraft and nebulae, add a greeting and
  send it. The map links to it from 12 December to 7 January. (internal 845, #847, #850, #856; #1550)
- **Live operations and new catalogues on the map.** The state of space in numbers, re-entries and close calls, who the Deep Space
  Network is talking to, Earth events, every orbital launch since 1957, a sky calendar and eclipse checker, a near-Earth asteroid
  table and an exoplanet explorer. (#1474, #1477, #1478, #1533)
- **The cosmic web and more than twenty objects in 3D.** 479 408 DESI galaxies out to 12 billion light-years, and nebulae, supernova
  remnants and galaxies rebuilt in three dimensions from their photographs and published models. (#1517, #1443, #1449, #1459,
  #1487, #1491, #1493, #1501)
- **A wiki in eleven languages** at wiki.spaceradar.ai, and a language menu in the map itself. (internal 749, #782 to #797; #1443)
- **Space Radar for any AI.** A free, read-only MCP server and JSON API at mcp.spaceradar.ai, and an animated Ask guide on every
  site. (internal 659, #660, #693; #1489)
- **Your own tours.** Tours keep their camera right when shared, gain playback settings, and get a "Your tours" page and public tour
  pages. (internal 756; #1524)
- **Athena (IM-2) on the Moon,** lying on its side at Mons Mouton, with landers that cast shadows and are lit by our lamp.
  (#1527, #1544, #1546, #1547)

### Added

- **Antares measured; Alderamin and Caph drawn flattened; Gravity-2 drawn.** Antares's card and disc take a measured width,
  682 +/- 116 solar radii and 3 660 K, from its VLTI/AMBER angular diameter (Ohnaka et al. 2013) and the Hipparcos parallax.
  Alderamin and Caph join the famous stars as fast spinners drawn as flattened, gravity-darkened discs, from the CHARA
  imaging papers (Zhao et al. 2009, Che et al. 2011). Orienspace's Gravity-2 has a rocket row from the operator's own figures
  (70 m, 4.2 m core, 5.2 m fairing). Forge internal #51, #53 and #276.

- **Compare dates on an Earth event.** The event's card and the Earth events pane have a "Compare dates" button: the event's place, about 445 km
  across, in NASA GIBS's daily true-colour photograph (VIIRS on NOAA-20) on the day before NASA's first report and on the newest
  whole day, either day changeable from 2018-01-05 on, with the map's one compare slider between them, the first day on the left (the deep-sky card's
  photograph slider, now `ui/swipe.js`). Each side is dated and credited; clouds are real and said to be; a day with no
  photograph is said in words. Fetched on the first press, never at boot (forge #563).
- **The cosmic web, as DESI saw it.** Out past 150 million light-years on the Local Group's stage, 479 408 galaxies of DESI Data
  Release 1 (CC BY 4.0), a random sample of its bright and luminous red galaxies that is denser near us (up to 43 % within 1.4 billion
  light-years, about 3 % far out), each at the comoving distance of its redshift in the map's one cosmology, out to 12 billion
  light-years, as soft points that build up where galaxies crowd, fade with their distance from the camera, and never add up to
  white. The survey's outline is a thin line at its far edge, and a line at the corner says whose the galaxies are, that they
  cover 29 % of the sky, and that the rest was not observed; the three are always drawn together (`tests/test_desi.mjs`). A new
  far place, "The cosmic web", flies out to see the survey's northern wedge from outside. Fetched only out there, the near detail
  only near it: up to 2.9 MB on a desktop, 1.5 MB on a phone. Forge internal #21.

- **Space Radar for any AI.** https://mcp.spaceradar.ai is a free, read-only MCP server and JSON API over the published pages:
  any assistant that speaks MCP or calls functions can use them, with sources and no account. The map's `llms.txt` and the
  sitemap index name it.

- **Gaia DR4's day, 2 December 2026.** From 24 November the top bar's chip counts to it in days ("Gaia DR4 · in 8 days"; ESA
  gives the day and no hour) when no launch is inside a day, and opens Gaia's card, where a section says what DR4 is, that
  nothing on the map changes on the day, what we will look at after, and where Gaia itself is now. Coming up has its row and a
  calendar file for the whole day. The date is a row of `registry/events.yaml` (`data-release`) with ESA's page and the day
  it was read.
- **Space weather on the Earth's and the Sun's cards.** NOAA's Kp measured now (from our saved copy first, NOAA's own file
  when there is none), its forecast for the next three days with the G scale, kept apart and labelled, what a storm does to
  satellites, navigation, radio and the aurora in NOAA's own scale, and one button for the aurora layer.
- **The station's live camera.** The ISS card has a Live camera row: one press opens NASA's live video beside the map, played
  by YouTube in its privacy-enhanced mode. Nothing of YouTube's loads before the press, and the row says the picture is often
  dark or a test card and whether the station is in sunlight now.
- **A day card at the head of Today.** This day in space from the missions' dated events, the latitude where the Sun is
  overhead and the days to the next solstice or equinox, the Moon and the planets clear of the Sun's glare; each opens the map
  there, and Share is the share sheet's own.
- **The star of your year.** Type a birthday (and, if you like, a town) and the map finds the named star whose distance in
  light-years is your age: the light you see from it tonight left it when you were born. The card says how sure that day is
  (Gaia's parallax error where the record has one, else Hipparcos's precision, and says which), and under four years old it
  says the truth: no star is that close yet, and the light that left Proxima Centauri on your birthday lands on a date it
  names. Beside it, the sky on that day: the Moon's phase and the planets in the evening sky. The card is drawn in three
  shapes (wide, square, story) to download or share, with a link `#born=1990-06-12`; "Fly to the star" and "See that night"
  open it in the map. Nothing is stored or sent: the date stays in the page and its hash, the town never leaves it. Find it in
  the search ("birthday", "my star") in eleven languages (forge internal #545).
- **An Embed tab on every Share.** The share sheet has two tabs, Share and Embed. Embed shows the code for the view on screen
  (an object, a trip or the map), at three sizes, with the embed page's credit line under it unless unticked, a Copy button
  and a Preview; the embed itself (`?embed=1`) is the one already documented in `docs/EMBEDDING.md`. A read-only JSON API and
  white-label classroom embeds are specified, not built: `specs/embed-api-and-white-label.md` (forge internal #554).
- **Satellite networks one tap away, and questions in plain words.** The Earth tab starts with a row of chips (Starlink,
  OneWeb, GPS, GLONASS, Galileo, BeiDou, Iridium, Kuiper, Qianfan, the stations, debris, the geostationary ring), each with how
  many of it the map holds now once the catalogue is loaded, never a guessed number; a tap lights it on the globe, and Clear
  puts every dot back. The search understands short questions, read in the page with no service: "starlink over Spain",
  "satellites launched this week", "chinese satellites", "satellites from India launched in 2020", "debris over Japan", and
  says what it understood ("Understood: Starlink · over Spain") before it lights the group and turns the globe. Find gained a
  `d` token for days since launch (`#find=sats_d-7`) (forge internal #555).
- **The Solar System in your street, a Lab simulator.** Pick the space you have (a football for the Sun, a room, a football
  pitch, your street) or type the metres from the Sun to Neptune, from 1 m to 10 km, and every world's size and distance
  comes out at that one scale, in walking order, from NASA's fact sheets. A sheet to print on A4 draws each world at its true
  size with a 100 mm control line that shows whether the printer scaled the page, and the address keeps the scale
  (`/lab/solar-system-in-your-street/index.html#neptune=105m`). In all eleven languages.

- **Pictures and news on a card.** A new row, "Pictures and news", gathers what the project already holds about an object:
  the photographs our registries credit (the nebulae's ESA/Hubble, ESA/Webb, ESO and NOIRLab pictures and the two Event Horizon
  Telescope images, each with its credit and CC BY 4.0 under it), the Journal's posts tagged with it, our long reads, the
  agency's own page for a mission, and links to search NASA's Image and Video Library (and ESA/Hubble and ESA/Webb for deep
  space). Nothing is fetched from anybody else: the archives are plain links. An object we hold nothing about says so and still
  offers the archives. The row's code and data load only when it is first opened (`scripts/gen_media.py`, forge internal #556).
- **Live operations** (research train "ops"; forge #558, #561, #562, #563). A new view of the sidebar, opened from the Live
  rows of the Earth and Planets tabs or a link (`#ops=state`, `#ops=reentry`, `#ops=dsn`, `#ops=events:volcano`), with four tabs:
  - **State of Space.** Objects in Earth orbit, satellites and those still working, spent stages, debris tracked, Starlink,
    owners, orbital launches this year, craft beyond Earth orbit, what came down in 30 days, people on the space stations and
    craft talking to the Deep Space Network now. Every number names its source and its date and ticks up once when shown (not
    under reduced motion). The catalogue's numbers are counted by our harvester from its copy of CelesTrak's catalogue
    (`harvest/stateofspace.py`); a finished quarter is frozen in the repository as dated JSON (`site/data/state-of-space/`,
    `scripts/state_of_space.py`), the first being 2026 Q3, counted back and labelled so, with sparklines of every quarter since
    2016 and a cite-this line. A page, `/state-of-space/`, carries the frozen quarter with its sources and a Dataset entry.
  - **Re-entries and close calls.** What the catalogue records as come down in the last 30 days, the lowest whole orbits still
    up (no date is predicted: the public windows need a Space-Track account), and the week's closest approaches from
    CelesTrak's SOCRATES Plus, labelled as CelesTrak's, with chips for debris, rocket stages and two working satellites. A page,
    `/close-calls/`, says where these come from and tells the three breakups people name.
  - **Who is talking to whom.** NASA's DSN Now as a list by complex (Goldstone, Madrid, Canberra): each craft, its dishes,
    whether it is sending or hearing us, and the one-way light time from the feed's own range; a button draws a line from each
    complex to every craft the map shows.
  - **Earth events.** NASA EONET's open fires, severe storms, volcanoes and floods, newest first, with a chip for each kind. A row
    flies the globe to the place, switches on the layer that marks it and lays NASA GIBS's rain map for a storm or a flood (no
    daily map of fire or ash is in the registry, and the row says so).
- **A Moment, "2009: Iridium 33 and Kosmos 2251"** (`#moment=iridium-cosmos-2009`, forge #561): the first accidental collision of
  two whole satellites, from a quarter of an hour before to today's catalogue, with captions in eleven languages. Iridium 33
  wears the app's own Iridium shape; both debris clouds start at the point of the collision. Moments can now draw a procedural
  shape (`shape`) and start a debris cloud in a given plane (`nodeDeg`, `argLatDeg`).
- **Lab: Light time to the spacecraft** (forge #562): the one-way light time of a command to the Moon, Mars, Juno, New Horizons and
  both Voyagers on 24 November 2026, ticking as it travels (JPL Horizons).
- **Two new feeds, saved by the harvester:** `celestrak-socrates` (the first 400 kB of SOCRATES Plus once a day, by an HTTP Range
  request; never asked for by a visitor's browser) and `eonet-storms-floods`; and two summaries counted from the catalogue's copy,
  `state-of-space` and `reentry-watch` (`harvest/publish.py` rule 6). They are published once the harvester is redeployed.
- **Every orbital launch since 1957.** The Earth tab has a new door, "Every launch since 1957": a table of all 7 223 orbital
  launch attempts in GCAT (Jonathan McDowell's General Catalog of Artificial Space Objects, CC BY 4.0), with the date, the
  rocket, the launch site, the payload and the outcome, sorted on any column and filtered by outcome, decade or year, the launch
  site's country and words. Choosing a row flies the globe to its launch site. "Replay" plays the years on the globe, each launch
  an arc rising from its site (illustrative, and the page says how it is drawn); the slider steps through the years, and under
  reduced motion it is the only control. A link opens a year: `#cat=launches:1969`. The data is our weekly saved copy of GCAT's
  launch list (`gcat-launches`), or the copy bundled with the map when there is none. New pages: /launches/ (year by year, the
  countries, the most flown rockets, the latest launches) and one page for every year since 1957.


- **A sky calendar, and "will I see it" for the eclipse of 2 August 2027.** The Tonight tab has two new doors under
  Catalogues. The sky calendar shows the dated events of the /events/ pages (eclipses, meteor showers, full Moons, planets
  close together, solstices, mission days) and the launches the map holds, one month at a time in UTC, with a chip per kind;
  a row opens the map at that moment, "Add to calendar" saves one .ics, and each chip has its own feed to subscribe to
  (new: `planets.ics`, `seasons.ics`, `missions.ics` beside the old ones). The eclipse checker takes a town by name, from the
  map's cities and 587 Natural Earth places that see the eclipse, or your location when you ask, and says whether it is
  total, partial or missed, how much of the Sun is covered, the four contacts and the maximum in UTC and your time, how long
  totality lasts and how high the Sun stands, worked out in the page from NASA's Besselian elements. Nothing you type or
  share leaves the page. Links: `#cat=calendar`, `#cat=calendar:2027-08`, `#cat=eclipse`, `#cat=eclipse:Luxor`. The eclipse's
  page has a table of twenty places too.


- **Near-Earth asteroids, as a table.** A catalogue on the Planets tab lists 4 421 of the 43 166 known near-Earth asteroids:
  every potentially hazardous one, every one about a kilometre across or larger, and every one passing within 0.05 AU of the
  Earth in the next ten years. Sort by size (measured, or a range estimated from brightness), next pass and its distance in
  lunar distances, orbit class, MOID, or delta-v (Shoemaker and Helin's estimate of how cheap a rock is to reach); filter by
  hazard, size, passing close, orbit class or name. A row flies to the asteroid and draws its orbit, and `#cat=asteroids:2024 YR4`
  opens it. The passes are read from a weekly saved copy of CNEOS's list, with the list bundled with the map as the fallback.
  A switch adds the brightest numbered asteroids as points, 25 000 at a time up to 99 940 of 895 910, coloured near-Earth,
  main belt, Trojans and beyond (forge #560).


- **The exoplanet explorer.** Under Stars, "Exoplanet explorer" plots every confirmed planet around another star by any two
  of eleven numbers (year length, size, mass, distance, year found, the star's temperature, size and mass, the orbit's size,
  the starlight it gets and its temperature), each axis linear or log, coloured by how it was found. The habitable zone is
  shaded when starlight is on an axis (Kopparapu et al. 2014), a count line says how many planets have no value or cannot
  sit on a log scale, and a tap on a dot opens the planet's card and flies there, into its drawn system when the map has
  one. Four views in one tap, a link that keeps the axes (`#cat=exoplanets:insol,starTeff`), and a way to the Lab's
  habitable-zone simulator. Data: the NASA Exoplanet Archive's composite table, the four extra columns fetched only when
  the explorer opens (240 kB).

- **A language menu.** The tool rail has a language button (a row of More on a phone) that lists the eleven languages by
  their own names. Choosing one loads the same view again in that language (the selection, the clock, the stage and the
  camera are kept) and the choice is remembered in the browser, so English stays English on a browser set to German.
- **The names of things in every language.** In a translated app the search now knows that language's names: "Luna",
  "Marte", "Sol", "Tierra", "Vía Láctea", "Estación Espacial Internacional" and their equivalents in the other nine
  languages find the Moon, Mars, the Sun, the Earth, the Milky Way and the station, with or without article and accents
  ("Júpiter" and "jupiter" alike); cards, labels and search rows are titled in the language, with the English name still
  found; and all 40 layer names in What to show are translated.

- **A constellation seen from the side.** Orion, the Big Dipper, Cassiopeia, the Southern Cross, Scorpius and Leo (and any of
  the 88 figures, by its code) can be left behind: the camera starts at the Sun, where the lines fall on the figure as we see
  it, and swings up to a quarter turn round it while the figure comes apart, each corner star at its measured distance with
  the distance written beside it. A slider is the swing, "Fly out" plays it in twenty seconds, and under reduced motion the
  button goes there at once. Open it from a figure's story card in the sky ("See it from the side"), from the search ("Orion
  from the side", "Big Dipper") or with a link, `#figure=orion`. The stars' places are measured (HYG: Hipparcos and Gaia);
  the lines are a tradition, and the panel says so in eleven languages.
- **Fast-spinning stars are drawn flattened.** Vega, Altair, Regulus and Rasalhague, which interferometers have measured to bulge
  at the equator, are drawn as flattened discs, turned as their spin axis is in the sky (the paper's inclination and position
  angle), and darker and redder at the equator than at the poles (gravity darkening). Their cards now give the width across the
  equator and from pole to pole, and a Spin line says the temperatures are a model fitted to the images. Widths and angles are each
  paper's (Monnier 2012, Bouchaud 2019, Che 2011, Zhao 2009); between the pole and the equator the shape is a spheroid, up to 4 %
  of the radius off the papers' Roche surfaces (Regulus, the fastest). Regulus's and Rasalhague's widths now come from those
  imaging papers (4.21 and 2.871 Suns across the equator). Achernar, Alderamin and Caph are not drawn this way yet.
- **More sky events, with calendar files.** `/events/` now has a page for every full Moon to May 2028 (its computed time and
  distance, and the traditional name), three lunar eclipses, two close meetings of planets (Venus with Saturn and with Mars),
  and five more meteor showers of 2027. Each event page has an "Add to your calendar" file with a reminder the day before, and
  there are feeds a calendar can subscribe to (`/events/sky-events.ics`, `showers.ics`, `eclipses.ics`, `moons.ics`, `sky.ics`);
  every entry links back to its page and to the map at that moment.
- **Every Messier object and every named moon has a page.** The 110 Messier objects, named or not, and the 148 moons of Jupiter,
  Saturn, Uranus, Neptune and Pluto that have a name of their own (not a provisional designation) now have their own `/o/` page,
  in all eleven languages.
- **A link-in-bio page** (`/links/`): the latest Instagram posts, each opening the simulator it showed, tagged with the post.
- **The journal lists on the static pages update without a map deploy.** They read the journal's slim `feed-lite.json` in the
  browser and keep the list built into the page when it cannot.
- **A gap in the pages in other languages is now a failure.** CI refuses a language that publishes fewer pages than the English
  sitemap holds (it had been a number nobody read), and builds the deploy's variant of the pages too (with the saved copies' index),
  which had left the ISS page out of every language.
- **Event pages carry an image and a free offer in their Event markup**, as Google's Event result recommends.
- **Potentially hazardous asteroids, a layer of 2 552** (internal #37, the first consumer of the asteroid catalogue stage). In What to show, under the Solar
  System, tick "Hazardous asteroids": every asteroid the JPL Small-Body Database flags (an orbit within 0.05 au of the Earth's, a rock
  of about 140 metres or more), each where it is today on JPL's orbit. The card names the closest the two orbits come, the rock's own absolute magnitude, and
  says that the name is a definition and not a forecast. The file (`site/data/pha.json`, 145 kB gzipped, from `scripts/gen_pha.py`) is fetched when the box is ticked,
  not in the first minute. Two-body motion from one epoch is measured against Horizons for 40 of them: the median miss is 0.0001 au five months out and 0.0004 au a
  year out, the worst 0.0044 au (`tests/test_pha.mjs`). The Minor Planet Center's file was read and not used (no licence stated); the other minor planets, the
  near-Earth asteroids that are not on this list and DAMIT's shapes are still to do.

- **Free email updates.** An envelope button on the map's rail opens a short form; every page's footer, the about and
  teachers pages, and the row under Coming up carry the same form. Pick any of Space Radar news, the Journal, Space games
  and Sky alerts (none is ticked for you). Nothing is sent until the address is confirmed. Every email has a one-click
  unsubscribe. There are no tracking pixels and no rewritten links.
- **A privacy page** (`/privacy/`). It says what the email updates keep, how to leave, and what the hosting's access logs
  hold (kept 30 days, private, never linked to a subscription). There are no cookies and no analytics.
- **Games.** A link at the top of the map's panel, with a slow glow that stops under reduced motion, and in every page's
  header, goes to the new catalog at games.spaceradar.ai.
- **`llms.txt` and `llms-full.txt`** for the main site, generated from the sitemap. `robots.txt` welcomes the same search
  and AI crawlers the journal does.

### Changed

- **Lab filters now match the models site.** The Lab's list filters by age, curriculum and words, and jumps to a topic, in
  the models catalog's rows: a key on the left, orbit pills on the right (a round icon disc with a dashed ring, the label in
  the condensed caps, the count a plain number), each topic in its own tint with its own icon, the ages with a dot, the
  curriculum and the words in the same capsule with an icon. The pill and the field are in the control set
  (`.ui-orbit`, `.ui-field`, `docs/UI_COMPONENTS.md`, the specimen), with the family tints in `tokens.css` (`--tint-*`).
  The filters behave as before, with the same links (`#band=`, `#code=`, `#q=`) and counts; a topic's count no longer
  switches its name back to English on a translated page.
- **The Hazardous asteroids layer has its name and sentence in all eleven languages.** They sit in `copy/en.js` (`controls.layerName`, `controls.layerSentence`) like the layers' other words, and the What to show row reads them.
- **Landing-site ground draws far fewer triangles.** The measured terrain of Hadley, Jezero, Gale and the other ground stops is
  cut into blocks that grow coarser with distance and are thrown out when out of view, so a stop draws about 60 000 to
  85 000 triangles a frame (it was 410 000 and more at Hadley), on a phone as on a desktop. Heights are only subsampled
  from the measured posts and blocks are stitched so no crack opens; the skyline and shadows look the same. The 2.0.1
  budget row for ground stops is gone: they meet the map's `triangles_per_stop`.
- **Cards and Tonight say what they mean.** A star's class is read in words ("A0V, white mid-life star") with the catalogue's suffixes
  dropped; a planet's year in days also gives Earth years; the Sun's light time and the width and mass numbers say what they measure.
  A card's "How we know" badge splits Place from Picture ("Place: Measured, Picture: Illustrative"), and the card words are the
  Accuracy page's three: Measured, Modelled, Illustrative. The Venus card no longer says rise times are "not in this version yet",
  the Planets tab's Size slider reads
  "Extra size: none" beside the badge that says planets are drawn larger, and its list says its distances are from Earth now.
  Tonight's best leaves out a satellite with no known brightness, names an unfamiliar satellite in a few words ("Biomass, a European
  forest-mapping satellite"), tells a visitor with a guessed place to set a town, and keeps its sky settings behind "More sky
  settings". The launch chip's label says "Rocket launch" and where from.

- **The map's controls share one set, in the journal's design.** Every button, segmented choice, select, radio, box,
  slider, close button and panel header in the app comes from `site/css/controls.css`: rounded pills, a blue wash for what
  is chosen, a blue focus ring, and one ember button for the main action of each panel. 77 one-off control classes and the
  ember corner brackets are gone. Selects look the same on a phone as on a desktop. `docs/UI_COMPONENTS.md` shows each one,
  and `tests/test_controls.mjs` refuses a new one-off.
- **Games is on the rail,** an icon like the others with a slow breathing glow that stops under reduced motion and pauses on
  a clear screen and in trips. The panel's header no longer wraps, and the launch countdown has no browser tooltip.
- **Every static page is drawn in the journal's design** (blog.spaceradar.ai). They share one header (Map, Journal, Games,
  Lab, Subscribe, and the map button) and one footer with a Sites column. The page is 1240 px wide with a reading column,
  links are blue, and there is one ember action per page. The tokens are `site/css/tokens.css`, the same file the
  journal's kit uses. The Lab's simulators keep their own pages for now.
- `deployed_boot_js_bytes` is 1 963 000 B. The envelope button, the Games link and their words add about 1.3 kB to the
  boot graph; the form itself loads on the first press.

### Fixed

- **Weather is drawn again on the live site.** Lightning on the Earth's night side, the moving air of Jupiter, Saturn and
  Venus, Mars's season and the faint rings were missing for every visitor: the deploy strips shader comments and indentation,
  and two shader patches looked for a comment and for indented lines. They now look for lines of code, and a test runs every
  shader patch against the tree a deploy builds.
- **Pages in the ten other languages load their scripts.** The subscribe form, the journal strip and the embed generator on
  `/es/`, `/fr/` and the rest asked for files under `/<lang>/js/`, which do not exist. The check of the built pages now holds
  every script, stylesheet, icon and picture address of every page, in every language, to a file of the build.
- **A visit under `/es/`, `/fr/` and the other languages stays there.** The first selection used to rewrite the address to the English root, so a
  reload, the copied address and Share lost the language.
- **Swift is described as it is: gone.** NASA's Swift observatory ended its science on 23 October 2026 and re-entered the
  atmosphere on 4 November 2026 (NASA's Swift pages; CelesTrak's catalogue). Its page said "is a space telescope going round
  the Earth" and offered to show it live; it now says what it was, in the past tense, with its dates and no live button, and
  the satellite is in no list the map draws. A scheduled check holds the hand-kept list of working satellites to CelesTrak's
  catalogue, so the next one that leaves orbit is found.
- **One count of moons.** The Compare view said 95, 274 and 28 moons for Jupiter, Saturn and Uranus (NASA's fact sheets, years
  behind); it now says 115, 293 and 29, JPL's list of known moons (read 16 November 2026), the same moons the map holds, and a
  test fails when the two counts differ.
- **Sedna's page gives one lap, not two.** Its text said "about 11 400 years" and its Key facts "12 679 years" (the orbit
  about the Sun alone, which is not the lap in the long run). Key facts now give about 11 400 years and a far point of about
  937 AU, from JPL Horizons' orbit about the Solar System's centre of mass, and the width as the range the card gives (648 to
  1 220 km). A check over every object page holds a lap or a width in its text to its Key facts.
- **Leonids 2026.** The index said "the night of 16 to 17 November"; the peak is 17 November at about 23:45 UT (IMO Meteor
  Shower Calendar 2026), the night of 17 to 18 November. The summary, the Moon's phase and the link into the map now use that
  moment. The Geminids 2026 page said "13 to 14 December" for a maximum centred on 14 December, 14h UT, and is corrected too.
- **A rover or lander on another world is met the same way from anywhere.** Chosen while the camera was far out in the
  Solar System (beside Voyager 1, say), Perseverance was met 26 million km short of Mars, a full-size rover beside a dot
  of a planet. The arrival is now solved again when the camera gets there, so it ends about 470 km from the rover with
  Mars filling the view, as it does from the Earth.
- **A card is titled by the object's own name.** 149 satellites in 17 families shared a title, because the name of the model they
  are drawn with replaced the catalogue's: GOES 14 to 19 were all "GOES weather satellite", eight TDRS, 25 Kinéis, LAGEOS 1 and 2.
  The title and the label are now the object's name ("GOES 18", "TDRS 13", "LAGEOS 2") and the family's name is in the card's
  "drawn as" line. Nauka and Poisk are titled "Nauka, an ISS module" and "Poisk, an ISS module".
- **Thirteen craft that had no shape, or the generic one, are drawn with a model that was already in the library.** The ISS
  modules Unity, Zvezda and Destiny (three generic stations sat at the ISS) are drawn as the station they are part of; Luna 20
  wears Luna 16's descent stage and Surveyor 5, 6 and 7 the Surveyor files, with what differs said on the card; Luna 23 and 24,
  WorldView-1 and -2 and BlueWalker 3 wear a stand-in the card calls "the kind of thing, not this exact one". GOES and TDRS, each
  one NASA file worn by craft of different generations, now say so too.
- **Spacecraft drawn from published models point the way their kind of craft does.** 99 model files from other hands (every NASA
  file, the ISS and all the far probes among them) flew at a fixed angle picked from the object's id. Thirty of them now follow a
  simple rule, stated in the code and on the card: the ISS keeps the same side down and the same end forward; Terra, Aqua,
  Landsat 8 and the Mars Reconnaissance Orbiter look down with their wings turned to the Sun; GOES and TDRS look at the Earth
  with their wings north and south; Hubble, Chandra, Kepler, Spitzer and Roman turn their cells to the Sun and look at one place
  in the sky, as do Mars Odyssey, MAVEN, the Lunar Reconnaissance Orbiter and OSIRIS-APEX; Webb turns its sunshield, Parker its
  heat shield and SOHO, SDO and STEREO their faces to the Sun; Voyager 1 and 2, Cassini and Galileo point their dish at the Earth;
  Pioneer 10 and 11 and Juno turn about it.
  Every geostationary satellite keeps its wings north and south through the seasons, a probe on its way points its dish at the
  Earth (it pointed at the middle of the view), and a craft in orbit round Mars or the Moon looks down at that world from any
  view. The card's Sources section says "which way it points is modelled, not measured" and which rule. A model whose axes are
  not on record yet keeps its fixed angle and its card says nothing of which way it points.
- **Deep-space craft no longer freeze, jump or vanish when the clock leaves the saved month.** The saved table of JPL's
  tracks covered a day back and thirty ahead, and outside it the map held the first or last place for a week: two days back
  JWST was drawn 3.0 million km from Earth against 1.66 million real, and after a week every craft was gone (a review of
  positions, 2026-11-16). The table now runs 120 days either side of the day it is saved (daily steps, six-hourly for Parker,
  Solar Orbiter, JUICE, Europa Clipper, BepiColombo, Psyche and OSIRIS-APEX, which bend in hours; 45 days for the craft round
  Mars, Jupiter and the Moon), and outside it a craft is not drawn: its card says JPL's path for it runs from this day to that,
  that the clock is outside it, and how to go to the nearest day. Solar Orbiter is asked of Horizons (-144) instead of drawn
  97.6 million km off its place. The harvester's list and `run.py` change (a row may carry its own `step` and `window`), so the
  harvester needs a redeploy before the longer tables arrive. The close-approach asteroids and the comets are asked of SBDB at
  full precision (`full-prec=1`): three of the four checked objects pass Earth within 1 % and 1.4 h of JPL's close-approach table.
- **A 3D model is one thing to click, small icons over the Earth are easier to hit, and a flight no longer carries its
  subject along at full size.** A spacecraft drawn as a model answers to a click or a tap anywhere on it (its panels, its
  trusses), also in front of a planet; it answered only at its centre point. Over the Earth an icon is hit anywhere on the
  icon as it is drawn, with a margin for a finger, and where icons crowd the one under the pointer is taken instead of the
  Earth; a click between icons is still the Earth. A quick tap on a slow phone is no longer read as a long press. And
  while the camera flies to something (the drift, a search, a link, "Fly to it", a trip), its model is drawn at the size
  it will have on arrival, seen from the real distance: a rover on the Moon grows as the camera closes in, where it was
  drawn 260 px tall from the first frame.
- **Words on the Planets tab that could not be read.** "Our planets side by side" printed the names and distances of
  Mercury, Venus, the Earth and Mars over one another (at Jupiter's scale they are a few pixels wide and stood 12 px
  apart): each planet now has a slot as wide as its name, the row wraps instead of overprinting, the type is 13 px and a
  distance reads "0.387 AU". With the Size slider up, a planet's name was printed across its own bright disc once you
  zoomed in: it now sits above the disc, beside or below it when there is no room, and on a dark plate when the disc
  fills the view; a name that crosses the Sun, another planet or the Earth's clouds has the same plate, and no name
  hangs half off the top of the window. On a phone the scale badge no longer lies over the sheet when it is pulled to
  full height (which is how the Size slider is reached). Two guards for narrower screens and longer languages: the
  badge's lines wrap where they would have ended in an ellipsis, and a number in a card's Compare table cannot break
  between two digits.
- **Links by catalogue number open the right object.** `#at=m31`, `#at=m42`, `#at=ngc224`, `#at=andromeda` and the same ids in an
  embed said "That object is not on this map", and `#at=m1` opened M10. A link's id is now read by one resolver: the record id, a
  Messier, NGC or HIP designation, a NORAD number, an international designator, a page's slug or a name, exact match first. An
  embed whose id the map does not have says so in one line.
- **Search knows more ways of naming things.** "hubble space telescope", "M 31" with a space, "IC 434", "Kuiper" (the satellite
  constellation) and "big dipper" find something, and "M1" lists the Crab Nebula first.
- **A satellite's card is honest when the clock moves.** Before the date of its orbital elements the card says how far back the
  position was worked ("worked back 5 days from its elements", not "elements 0 minutes old"); on a date the elements cannot
  answer for it says so in one line in place of three dashes, the badge reads "Not placed" and today's crew is not listed.
- **Small ones.** A link's date outside 1700 to 2200 is held to the nearest date the map shows, and says so; `#rate=` alone
  applies in a running tab; a link's error note goes after a few seconds and when the next link is opened; leaving a Moment
  while it loads no longer throws; the model viewer says when the browser cannot draw 3D or the catalog did not arrive; the
  daily challenge says when its data failed and offers to try again; Tonight's headline pass says what an unfamiliar satellite is.
- **Sixteen moons are drawn from 1950 to 2100, not only from 2000 to 2050.** Phobos, Deimos, Saturn's seven, Uranus's five,
  Triton and Charon had no position outside 2000 to 2050, so Titan was missing when Voyager 1 passed Saturn (12 November 1980),
  Miranda at Uranus (1986), Triton at Neptune (1989) and Phobos in November 1971. Each is now placed over 1950 to 2100 and
  checked against JPL Horizons there: within 0.6 % of its orbit at worst (Titan 521 km, Miranda 96, Triton 16 and Phobos
  4.8 km from Horizons at those four flybys). Seven of them (Phobos, Deimos, Mimas, Enceladus, Iapetus, Miranda, Ariel) carry a
  few numbers fitted for the outer years; inside 2000 to 2050 every position is exactly what it was. Before 1950 and after 2100
  they are still not drawn. `site/js/propagate/moons.js` grows by about 0.8 kB in the boot graph.


- **A data review's faults, corrected at their sources (16 November 2026).** "People in space" on the Right now panel counted
  from a list frozen on the crews of mid-2024 (9 on the ISS); it now reads Launch Library 2's own headcount, the list the
  station card already used, and that frozen source is retired. The harvester refuses a body whose newest date is too old
  instead of stamping it fresh, and keeps saying so when a spacecraft's saved path is shorter than asked. An exoplanet mass the
  NASA Exoplanet Archive gives only as an upper limit (225 planets: HD 10180 g, 51 Eri b, Kepler-22 b, Kepler-62 b to f) is worded
  "less than", never "measured", on cards and pages. Numbers carry the figures their measurement supports: star distances past
  100 light-years to two figures, a star's light against the Sun's said as visible light, no padded zeros on masses, periods and
  sizes, exoplanet widths to three figures, a small body's year to one decimal under ten. One way of grouping digits on every
  search page. One value per quantity: Venus's temperature and pressure, the Earth's width, Eris's year, the Crab's distance,
  M87's, the Milky Way's width, the parsec. M66 has a page of its own (M65 and M66 no longer share the group's name), and M40 and
  M73 say they are chance alignments. Status lines brought up to date from the agencies' pages: MAVEN, Hera, Tiangong, Juno,
  MetOp-C, Lucy, XMM-Newton, JUICE's flyby, 2I/Borisov's date, the four GOES pages. The Perseids and Lyrids come from Perseus and
  Lyra; the Southern Delta Aquariids' comet is 96P/Machholz (suspected). Eclipse times are rounded to the minute, full-Moon pages
  mention a penumbral eclipse the same night, and "Planets tonight" gives each time its own date.

- **Curiosity and Perseverance are drawn where they are, not where they landed.** Their markers stood on their landing
  sites, 14.3 km and 12.2 km from the rovers (a review of positions, 2026-11-16). Each now stands at the latest waypoint of
  NASA's mission map, and its card's Sources say which: "Position: NASA's waypoint for sol 5073 (13 November 2026)". A monthly
  job reads the two waypoints again and opens a pull request when a rover has moved. The landing places are markers of their
  own, Bradbury Landing and Octavia E. Butler Landing; the ground you can stand and drive on there, the replay of Curiosity's
  landing and Perseverance's landing, first flight and first rock core are still shown at the landing place. Perseverance's
  card no longer says it is in a crater: it climbed up and over Jezero's western rim (NASA's mission updates).
- **The card's region badge follows the standard bounds.** Icarus at 1.76 AU read "Outer solar system" because the inner Solar System ended at Mars's aphelion; it now runs to the frost line (4.95 AU, Jupiter's perihelion), the main belt is the 2.06 to 3.27 AU between Jupiter's 4:1 and 2:1 gaps, and an orbit that strays out of it (a Hungaria, a Hilda, Encke's comet) is not headed "Asteroid belt".
- **Links and first screens that opened empty.** A shared link to Andromeda, and "Fly to it" on any galaxy, cluster or
  nebula, now stops near enough to see the object (it was a whole unit away, a million light-years on the Local Group's
  rung). A landing-site link opened at lunar night now opens at the next morning there and says so. Search no longer
  keeps the last thing you flew to in its box after you go elsewhere. The frame-rate guard no longer counts time it did
  not measure (a hidden tab, a stage change), and a visit it did trip has a "Reload at full quality" button in the quality
  row. On a phone the first-visit welcome comes up sooner.
- **Sky and stage drawing.** The Moon in a daytime sky is laid over the blue and is faint when it is a thin crescent, not a
  blazing glare (the planets-as-lights layer no longer draws on top of the ground sky). Constellation names in the sky view
  are in the body face with a clean dark edge. A star drawn as a disc hides the names of what lies behind it. A star's disc
  darkens toward its edge by its own temperature and colour (a modelled grey atmosphere, as the Sun's), where every star used
  the Sun's law. Star colours come from a colorimetric black-body table (`registry/blackbody.yaml`, with its source and
  error) where they came from a curve fit made for photo sliders. On the star map famous and bright stars are named before
  brown and white dwarfs. From outside, the Milky Way is no longer covered by its pulsar, X-ray-binary and planet-host marks
  (they come back as the camera comes within 65 000 light-years), the Kepler field's planet hosts thin out with distance on
  the stellar rung, and the far-away stars are soft 3 px lights, not hard squares. Andromeda's model has a warm bulge, blue-white
  arms and a gentler dust, and is not blown out to white. TRAPPIST-1 e, and the other mild planets of red dwarfs, are drawn
  as mostly rock, since whether they have air or seas is not known. A warm-up that a quick stage change interrupted no longer
  throws a page error.

### Not yet

- Up close, the measured rapid rotators (Vega, Altair, Regulus, Alderamin, Caph) read as grey discs: they are drawn faithfully
  from their papers' pole and equator temperatures, and a softer display is planned. (internal 821)
- On a few fast machines the quality guard may still step down for the rest of a visit; 3.0.0 ignores the loading frames after a
  jump or a tab return, and "Reload at full quality" is the way back. (#1545; internal 265)
- Achernar keeps its 2003 size (12.0 solar radii) until the 2014 interferometry paper is read in full. (internal 276)
- launches.spaceradar.ai is built but on hold until the launch data's rights are clear. (internal 680, #684)
- Written answers for Pro and Ultra are built but switched off. (internal 775, #779)

## [2.0.1] - 2026-11-09

A patch for nine things: four that a visitor of the live 2.0.0 found, three found while it was being deployed and its zip checked, and two the release's own checks found. No shared link, saved data copy or registry row changes.

### Fixed

- **The trips on other worlds have their card again, and end with a way home.** On a stop that stands on the ground or under another
  world's sky ("Walk the landing sites", "Skies of other worlds", forge #146 and #147) `css/ground.css` hid the sidebar and the card with
  the rest of the map's chrome, so a stop showed only the player bar, and the end of the trip left a bare sky: the end card (Keep flying,
  Replay, Share) lives in the sidebar too. In a trip they now stay; outside one they still step aside for the ground's own card.
- **"Replay this moment" and "Light it" are one row of the card's own tiles.** A landing site's card (Curiosity's, among others) had
  an outlined half-width "Replay this moment" between the four actions and a full-width grey "Light it" under it. Both, and "Look
  inside" on a world's card, are now tiles of the quiet row straight under the four actions, in their wash and height (docs/ui-guide.md
  §3.10 5a); a row of more than three tiles is two to a line.
- **Artemis II's rocket is one stack.** The Moment drew Orion at 22.1 m, 11 % larger than its file (NASA's own model, 19.88 m from the
  engine bell to the abort tower's tip), and stood the bell, not the service module's base, on the adapter: the capsule and its tower
  floated 1.4 m above the upper stage. Orion is now at the file's scale, the same as the Space Launch System's, with its base on the
  Orion stage adapter; its engine's flame starts at the bell and its parachutes and re-entry glow moved with it.
  `tests/test_moment_stories.mjs` reads both models' heights from the files and holds the stack to them. This was so since 1.6.0.
- **How to drive a rover is said where it can be seen.** A landing site with measured ground opened only from a link or a trip, so its
  card now has the door: "Stand here", and at Curiosity, Perseverance, Zhurong and Opportunity "Stand here and drive". Driving starts
  with a short how-to in the middle of the screen (the keys with a mouse, the round pad on a touch screen, which drives as it walks),
  the keys line and the pad's label say driving while driving, the ground's card says the rover can be driven, and a trip's stop at a
  rover has a "Drive the rover" button that leaves the trip there and drives. The Lunokhods and Yutu cannot be driven (their ground is
  not measured in the app), and their cards now say so and name the four that can. In all eleven languages, machine-drafted as before.

- **Probes and telescopes are drawn from JPL's vectors again, not their stand-ins.** The harvester saves JPL Horizons' replies as one object,
  each craft's Horizons id mapped to its reply's text, and the parser reads exactly that; but `site/js/data/sources.js` declared the source as
  plain text, so `wrongShape()` refused every saved copy as "no text in it", and the "Probes and telescopes" layer showed its 39 bundled
  stand-ins only. This had been so since 1.9.0 at least. The source is now `kind: 'json'`, and `tests/test_read_order.mjs` reads the saved copy
  through the real module and parser (Voyager 1 comes out **measured**) and holds every saved-copy fixture to its own source's kind.
- **The time pill takes no tap while the share sheet is open.** The sheet is modal, but a mark on the time tape could peek out
  beside it as a 17 px target (on 9 November, the new Moon's): the pill is now inert while the sheet is up, and as it was after.
- **The heard card clips and the Fengyun-1C Moment's sounds are deployed with their indexes.** `scripts/deploy.sh` uploaded the clips under
  `audio/` by type (Opus, AAC, captions) and never the two `index.json` files beside them, `audio/cards/en/index.json` (the list
  `ui/wikicard.js` reads before it plays a clip) and `audio/moments/fengyun-1c/index.json`. On 2.0.0's deploy they were uploaded by hand.
  They now go up with the app, as JSON with the app's revalidate header, and each is invalidated by name; an `--assets-only` deploy still
  stores nothing the edge keeps for a year. `tests/test_edge_cache.mjs` counts twenty-three revalidated uploads and checks both files.
- **The release zip's size, as it is.** `docs/RELEASING.md` said about 100 MB, 40 MB of it narration and music; the 2.0.0 zip is 173 MB, and
  241 MB unpacked, of which about 66 MB is narration, card voices and music and 33 MB the 3D star layer's stars.
- **"Under Titan's haze" is day, with the horizon in view.** The stop had no time of its own, so it kept the last stop's clock (Phobos
  over Jezero, 2 April 2022), when it is night at Huygens: a black sky over a black plain. It now has its own instant, with the Sun
  about 69 degrees up there, and looks 10 degrees up instead of 35, so the plain and the horizon are in the frame. Its words are
  unchanged and still true (the haze hides the stars and Saturn, which is below the horizon at Huygens anyway).

### Changed

- **A budget of its own for a stop on another world's ground.** Those stops draw one measured terrain model at true scale, up to
  412 689 triangles a frame (Hadley); the map's `triangles_per_stop` is 100 000. 2.0.0 shipped them unmeasured, because its pull
  request's trips walk (screens.yml) was skipped. `registry/budgets.yaml` now has `triangles_per_ground_stop` (455 000, about 10 % over
  the most measured), and `tools/trips-cost.probe.js` and `tools/walk.probe.js` hold such a stop to it.

### Not yet

- The ground stops' terrain is to be decimated or given levels of detail, under 100 000 triangles on a phone and at tier 0, and then
  the ground's row comes down to the map's: forge #193 (milestone 2.1.0).
- A stray piece of NASA's left-booster mesh in `site/models/sls-block1.glb` reaches 17 m out and shows as a small dash beside the
  boosters on Artemis II's pad; the stack itself no longer depends on it (above). The file is to be baked again without it.

## [2.0.0] - 2026-11-08

2.0.0 is the release of the competitor review. On 7 November 2026 four products were read side by side with Space Radar (SpaceEngine, Solar System Scope, Cosmoscope and CosmosMap), and each place where one of them did something better, or something we did not do at all, became an issue on the project's own forge (#140 to #170). Twenty-eight of those features are built here: millions of stars, the inside of the worlds, the ground at eight landing sites, the sky from six other worlds, spinning black holes against the EHT's pictures, stars that move over deep time and stars that vary, stories for every sky culture, a flight editor, video, a dome and a headset, a gamepad, the Lab by age and curriculum, daily challenges, paper models, an asset pack and a page for creators. Beside them, the 3D models that were already started are finished or held for a stated reason, and the small fixes on the forge are done. The issues live on the forge now, not on GitHub, so each item names its issue as "(forge #N)"; this release has no pull-request links. New strings are machine-drafted in the ten other languages, as before.

**Why 2.0.0.** [docs/RELEASING.md](docs/RELEASING.md) keeps MAJOR for an old shared link, an old saved data copy or an existing registry row that stops working, so each was checked against 1.9.0 (main 7e4f2ace). **Shared links: nothing breaks.** The format is still `v=1`; thirteen URL keys are added (`find`, `owner`, `operator`, `debris`, `constellation`, `cut`, `size`, `dist`, `path`, `proj`, `play`, `ground`, `sky`), all before `cam`, which stays last, and none was read before; no key was removed or renamed. Every 1.9.0 trip keeps its stops in the same order, so `#trip=…&stop=N` lands where it did: two trips are new, and Out past Jupiter's eleventh stop comes after its tenth. **Saved data copies: nothing breaks.** `/data/v1/`, `schema: 1`, `scripts/save_offline_data.py` and the harvester are unchanged. **Registry rows: two row formats became stricter, and a 1.9.0 row of either kind is refused by its check.** A shower in `registry/showers.yaml` must now carry `peaks`, its peak date year by year, with a `peaks_from` line for each year (forge #90); a 1.9.0 row without it fails `scripts/check_registry.py` ("peaks must map a year ("2027") to that year's `MM-DD`"). A craft in `registry/ephemerides.yaml` whose path ends less than 60 days after the day of the check must say `ended:` (forge #87); a 1.9.0 row for a finished mission, Cassini's as it stood, fails `scripts/build_ephemerides.py --check` and so `tests/test_ephemerides.py`. The app still reads both old rows as before; only the checks refuse them. So by the project's own rule this is a major release for those two files, and for nothing a visitor or a teacher's copy holds: every 1.x link and every saved copy of the data still works. A fork with showers or finished missions of its own adds `peaks:` and `peaks_from:`, or `ended:`, to them. The release is also the largest so far, but the number is not only for its size.

Not in 2.0.0: narration in other languages (forge #162) waits for a native speaker's review; app stores (forge #167) and a public ideas board (forge #169) are the maintainer's decisions; the 3D models nobody had started go to 2.1.0.

### Find

#### Added

- **Find: ask by property, get a sortable table.** A new sidebar view (the phone's sheet, at half) asks for stars within N light-years; planets by radius, mass, temperature,
  starlight, the habitable zone and "rocky"; satellites by owner, operator, height and launch year; comets by perihelion year. "Rocky planets in the habitable zone within 50
  light-years" finds 11. Every column sorts, a row flies there, and `#find=exo_ly50_hz_rocky` keeps the question. Radius, mass, period and star are the NASA Exoplanet Archive's
  (**measured**); outside the 50 generated systems a planet's orbit comes through a star mass estimated from its light, marked * and **modelled**; the zone is Kopparapu et al. 2014
  and "rocky" 1.6 Earth radii or less (Rogers 2015). "Side by side" draws a system's bodies at their true relative sizes, and search returns families ("Saturn" lists its moons).
  (forge #150)
- **Spacecraft by country and by operator, with flags.** Find's By country tab counts what each owner in CelesTrak's satellite catalogue has in orbit (106 on 2026-11-05); a tap
  lights its satellites on the globe and lists its payloads with no public path and why. `#owner=IND` and `#operator=spacex` are the links. Owners are CelesTrak's documented codes
  (`CIS` is the Soviet Union and Russia, and the row says so); operators are the catalogue's organisation codes plus companies matched by satellite names, marked "by name". 103
  public-domain flags from Wikimedia Commons, each source in `site/images/flags/sources.json`. The Sun–Earth L1 and L2 points and Earth–Moon L2 are places too, and
  `/country/<iso>/` is a page per country (101 and an index). (forge #152)
- **One tap per named breakup, and the cloud spreading.** Fengyun-1C, Cosmos 1408, Iridium 33 and Cosmos 2251 are chips in Find; each lights its fragments, says when and why from
  NASA's Orbital Debris Quarterly News, and counts what is still up (Fengyun-1C: 2 310 of 3 531). "At the event" to "Today" draws the pieces where a **modelled** spread puts them:
  each starts at one point on today's orbit and moves under two-body motion and J2's drift. Nine constellations light up by their operators' names (`#constellation=kuiper`).
  (forge #153)
- **"2007: Fengyun-1C" is a narrated Moment** (`#moment=fengyun-1c`): four minutes from before the test to today's catalogue, the strike at 22:26:10 UTC (CelesTrak's analysis), the
  surviving pieces stringing into a ring within days and a shell by 2013. Seven chapters in the trips' voice, heard by the trips' recogniser at 0 to 5.8 % word error; every count
  said is measured and names its ODQN issue or the catalogue of 2026-11-07. (forge #153)
- **Type a date and go there.** A calendar button in the time pill opens a dialog: the browser's date field (UTC) and a line that reads "20 July 1969", "JD 2440423.5", "in 3 days"
  or "next total eclipse", from 1700 to 2200, with how good each layer is at that date and the dated events of 21 missions. Focus stays in the dialog and Escape returns it. Past a
  week from now satellites fade, and the pill says their orbits are measured for now, not for 1969. (forge #154)

#### Changed

- **The Earth, Planets and Stars tabs carry a short Find section**, loaded after the first visit; Find's chart writes AU as the rest of the map does. (forge #150, #152)

#### Fixed

- **A row brought into view in By country no longer stops under the sticky tabs** on a desktop (84 px under them before). (forge #152)

#### Not yet

- **Find searches the 3 390 named stars**, not HYG's or AT-HYG's unnamed ones; while a group is lit, the map's few fixed labels stay; the free-text date line knows English words
  only. (forge #150, #152, #154)
- **The Fengyun-1C cloud is today's survivors on today's orbits**: the 1 221 fallen pieces are not drawn, drag since 2007 is not modelled, the plane's angle at the event is
  illustrative, and the voice is English only; the foot line says so. (forge #153)

### Other worlds' skies and the orrery

#### Added

- **Size and Distance sliders in the Planets tab, from true scale to a classroom orrery.** Size runs from ×1 to ×2 000 and Distance from true to logarithmic, by touch, keyboard and
  screen reader. The arithmetic is one tested module (`scene/orrery.js`): the log map is fixed at 50 AU, so nothing past Pluto moves; no world passes another; **moons stay outside
  their planets at every setting** (`tests/test_orrery.mjs`). The badge's factor is computed from what is drawn. `#size=2000&dist=log` is the classroom view; a trip draws
  everything true. (forge #145)
- **The sky from the Moon, Mars, Titan, Europa, Proxima b and TRAPPIST-1 e.** `#sky=mars:jezero`, `#sky=europa:10,200` or `#sky=titan` stands the visitor there and looks up,
  through the IAU WGCCRE 2015 elements (Archinal et al. 2018); local solar time at Gale and Jezero agrees with Mars24 to 8 seconds from 2012 to 2030. Each sky has its own pole
  star, the Sun at true size, the planets at their magnitudes (Mallama and Hilton 2018, **modelled**), the Earth with its phase from the Moon, Saturn hanging still over Titan.
  Mars's colours are **measured** from Spirit's and Curiosity's pictures; Titan's orange is **illustrative**. Proxima b and TRAPPIST-1 e are **modelled**: tidally locked, on
  circular orbits whose orientation is assumed. The list gives rise and set and the next crossings of the Sun by Phobos or Deimos: from Jezero in April 2022, when Perseverance
  filmed one (PIA25179), it finds crossings of 34 to 35 seconds. (forge #147)
- **A trip, "Skies of other worlds"**, seven stops from the Earth over Hadley to TRAPPIST-1 e. A stop can say `stand: {sky: …}`, and `scripts/check_registry.py` refuses one that
  names no world it can stand on. (forge #147)

#### Not yet

- **Craft orbiting a planet are not moved out with it when sizes are enlarged**: at ×2 000 a craft in low orbit is inside the enlarged disc. Moons are placed; craft are not.
  (forge #145)
- **The other 49 systems' skies, the Earth's map on its disc and Titan's refraction are not drawn**, and the stage opens from links and trips only. (forge #147)

### Stars over deep time and variable stars

#### Added

- **The stars move when the clock goes far, and the Earth's axis turns.** The sky view's Deep time row takes the clock 100 000 years either way. Past 50 years from now every star
  to magnitude 7, every fast star and every star within 6.2 pc is carried along its space motion in a straight line: the Plough bends, and Barnard's Star passes 3.77 light-years
  from the Sun about the year 11 700 (literature: 3.75, about 11 800). The motions are **measured** (HYG v4.4's Hipparcos and Gaia proper motions, radial velocities and distances);
  carrying them for millennia is **modelled**, and the readout says so. Past 2 500 years the sky uses the long-term precession of Vondrák, Capitaine & Wallace 2011, and the pole
  star is named (Thuban 0.10° from the pole in 2800 BC). (forge #141)
- **The 3D map and the orbital view's stars move too**, on the GPU: each star carries its motion a year once, and the shader draws it at `position + motion × years`. When the clock
  stands still the moved places are written back, so a tap finds a star where it is drawn. For a selected star the line under the time bar gives its **modelled** distance then, and
  that its card gives today's. (forge #141)
- **Fifty-eight famous variable stars change brightness with the clock**, in the sky view, the 3D map and the orbital sky: Algol dims for ten hours every 2.87 days, Mira swings
  from 2 to 10 over 332 days, Betelgeuse on 2020-02-15 is at 1.6. The elements are the GCVS 5.1 (Samus et al. 2017), and for eight eclipsing stars Kreiner's linear elements (2004),
  because the GCVS's put Algol's 2026 minima 2.8 hours early. Betelgeuse's dimming is dated magnitudes (**measured**); the other curves' shapes are **modelled** from period, epoch,
  range and rise time. Each card has a light curve with the clock's point on it. Nothing flickers. (forge #142)
- **"Algol at minimum" in Coming up and in Tonight**, for the bright eclipsing stars (Algol, lambda Tauri, delta Librae, V Puppis) when the Sun is 12° down and the star 15° up, and
  the bright Miras near maximum. A minimum is measured minima carried forward, right to about a quarter of an hour; a Mira's maximum is modelled and can be weeks out; each row says
  which. (forge #142)

#### Fixed

- **The map no longer stops at AD 50 000.** Outside its table (years 0 to 4000) Astronomy Engine reaches Pluto by stepping a simulation on every call, and the map asked every
  frame: 115 000 steps a call at AD 50 000, where no frame ended. Outside those years Pluto and its moons are not drawn, and the time bar says why; `tests/test_farclock.mjs` times
  every other world there. (forge #141)
- **The finder in Coming up fetches nothing again**: the variable stars' rows are loaded once by the page and handed to the worker. (forge #142)

#### Not yet

- **Pluto is hidden outside the years 0 to 4000.** Beyond ±1 000 years the faint stars that cannot be moved, the star tiles, the constellation pictures, the Moon and the planets
  are not drawn in the far sky. (forge #141)
- **AT-HYG's 2.4 million stars are not moved over deep time**: the far-time view is HYG's alone, and says so. A selected star's label and disc stay at today's place, and a star's
  brightness far from now is the catalogue's. (forge #140, #141, #142)

### Black holes against the EHT

#### Added

- **M87\* and Sagittarius A\* are drawn spinning.** The shadow has the outline a spinning hole casts (Bardeen 1973, `scene/kerrshadow.js`), recomputed for the angle the camera
  sees; the traced picture is bent to fit it, which is **modelled**, since the light round it is still traced without spin. The spins are **chosen**: 0.94 for M87\* and 0.5 for
  Sagittarius A\*, from the ranges EHT 2019 and 2022 paper V favour. (forge #149)
- **Seen from Earth, and Compare with the EHT picture.** One button stands the camera on the line from the hole to the Sun, north up and east to the left, as an EHT picture is
  printed; the other also shows the EHT's pictures in the card (M87\* of 2017 and of 2018 April 21, EHT Collaboration 2024, CC BY 4.0; Sagittarius A\* of 2017), with credit and a
  paragraph on what is matched and what is approximated. (forge #149)
- **The disks turned to match, and measured.** Where each ring is brightest and how lopsided it is were **measured** in linear brightness on both pictures. M87\*: our brightest
  point is at about 206°, inside the EHT's 173° (2017) to 216° (2018); our bright side is 2.45 times the faint one (2.1 blurred to the EHT's 20 µas beam), just under the EHT's 2.7
  (2017) to 4.2 (2018), and closest to 2017. It keeps its measured 17° tilt and jet angle (Walker et al. 2018). Sagittarius A\* is now seen 30° from its axis (EHT 2022's best-bet
  models; it was 48°), turning clockwise as GRAVITY's flares do; where its axis points is **chosen** so its bright side falls where the EHT's does, and the card says so. A quality
  fallback steps the trace down a tier when frames run over 34 ms. (forge #149)

#### Not yet

- **Sagittarius A\* is drawn too lopsided**: about 5 times brighter on one side (4.5 at the EHT's blur) against their 1.7, because at 30° circular orbits beam the near side far
  more than the EHT's night-long average shows. The card says so. (forge #149)
- **The light is traced round a thin disc and a hole that does not spin**, not the EHT's hot, thick flow; M87\*'s jet does not turn with the 2018 ring and our bright spot does not
  wander. No phone frame time was measured: the laptop's load measured the machine, not the trace. (forge #149)

### Cards: look inside, Wikipedia, read aloud

#### Added

- **Look inside: sixteen worlds open to their layers.** A button on the card of the planets, the Moon, Pluto, Io, Europa, Ganymede, Enceladus, Titan and the Sun takes a quarter of
  the world away and draws its layers at the depths a published model gives, with a panel of each layer, how it is known (measured, modelled or inferred) and its source, and a
  depth probe for pressure, temperature and density. Cited row by row in `registry/interiors.yaml`: PREM for the Earth, InSight with the 2023 revision for Mars, GRAIL and Apollo
  seismometers for the Moon, Juno's dilute core, Cassini's gravity and ring seismology, helioseismology, and the missions' gravity for the moons. **Estimated:** Venus, Uranus and
  Neptune, and every temperature, which the panel says. `#cut=mars` opens a world from a link. (forge #144)
- **A Wikipedia lead and photograph on cards without words of our own**, set as a quotation: "From Wikipedia", "quoted, not checked by us", the day read, its CC BY-SA 4.0 credit
  and a link. Pictures only from Commons under a free licence. **Our own words win**: a card with a written line or registry photograph gets none. The article is found by curated
  sources and Wikidata, never guessed from a name; 99 English articles and 45 to 91 per other language are baked, and any other card asks Wikipedia only when opened, with no cookie
  or referrer. (forge #151)
- **Read aloud**: a button reads the card one sentence at a time, with the sentence shown, in the device's own voice; nothing is recorded or sent. (forge #151)
- **68 of the 99 baked English cards are read in the trips' own voice**, rendered offline by the trips' pipeline (`scripts/narrate-cards.py`: Kokoro `af_heart`, −16 LUFS, captions)
  and heard by its recogniser (mean word error 1.3 %, worst 5.7 %). A clip plays only when its text hashes to the lead shown; else the device reads. CC BY-SA 4.0 like the text, 19
  144 kB, under a new budget. (forge #151)

#### Not yet

- **31 of the 99 baked cards keep the device's voice**: the listening check refused them (4 over 8 % word error, 27 with a word blamed on the voice). Nobody but a machine has heard
  the 68 clips, and the ten other languages keep device speech. The baked articles are refreshed by hand, not by the harvester. (forge #151)
- **The cutaway's wedge turns about the world's own axis**, so from over a pole it is a notch, and the layers are spherical shells. (forge #144)

### Make your own: flight paths, video, the dome and paper models

#### Added

- **Plan a camera flight and share it as a link.** Share → Flight path keeps views (the selection, the camera's pose, the clock and its rate), each flight 1 to 60 s with an ease; a
  slider scrubs it, Play flies it, and reduced motion cuts. Copy link puts the path in `#path=`, deflated (152 characters for three keys); Save trip draft writes a
  `registry/tours.yaml` entry the validator accepts. The flights between keys are **modelled** camera moves, and the panel says so. (forge #155)
- **Record a video of any view, flight path or trip**: 16:9, square or 9:16 at 1080 px (720 on a phone), with credit, the instant in UTC and an end card linking the exact view.
  Live with MediaRecorder and the trip's sound, or frame by frame with WebCodecs into a WebM written by hand (`ui/webm.js`). Measured in headless Chrome: 150 frames of VP9, 885 558
  B, read back at 1080 × 1080. (forge #156)
- **Dome, 360 and skybox.** `#proj=dome`, `#proj=dome,30` and `#proj=360` on any link, or Share → Dome and 360: a 180-degree dome master or a 2:1 equirectangular frame, saved up to
  8192 px, or a six-face skybox. `tools/render-trip.mjs --proj=dome,30` films a trip for a dome; `docs/PLANETARIUMS.md` says how. (forge #157)
- **Paper models to print, at `/print/`**: a twelve-gore paper globe of every world with a real map (31, plus Venus under its clouds), each with the map's credit word for word, the
  true scale, the share of the world mapped and a QR code to it in the 3D map (our own encoder, read back by macOS's reader); every licence checked first, and non-commercial,
  no-derivatives and share-alike maps refused. Phobos and Vesta are wrapped on a sphere (**modelled**), and say so. A Moon-phase wheel, a distance-ladder strip, and **a fold-up
  James Webb Space Telescope** at 1 : 250, cited to NASA's and STScI's pages, with the shield's ends, the secondary's distance and the bus **estimated** off NASA's public-domain 3D
  model, as the sheet says. (forge #161)

#### Not yet

- **No phone, Safari or Firefox was used**, only headless Chrome. **WebM is recorded first**: in headless Chrome MediaRecorder took MP4 and returned empty files, so MP4 is used
  only where WebM is not offered (Safari), and an empty clip says so. Frame by frame is silent. (forge #156)
- **`render-trip.mjs --proj` was not run end to end** (no ffmpeg here), no 360 metadata is written, and no planetarium has tried it. (forge #157)

### The Lab and daily challenges

#### Added

- **Every Lab simulator tagged by age and curriculum.** `registry/lab-levels.yaml` gives each an age band and the statements it shows in NGSS, England's KS3, GCSE physics (AQA
  8463) and the IB Physics guide for 2025, each code with its statement and the document read on 2026-11-07; a tag says a simulator shows an idea, not that it covers a statement.
  `/lab/` filters by age, code and words and keeps the choice in the address (`/lab/#band=11-14&q=gravity`). Each simulator links to where its idea is in the 3D map, held by
  `tests/test_lab_levels.py`. /teachers/ lists the Lab by age. (forge #159)
- **Fifteen new simulators; the Lab has 105.** Gravitational Wave Chirp (GW150914), Sound Waves in the Baby Universe (Planck 2018's sound horizon, 144.3 against 144.4 Mpc), Every
  Galaxy Moves Away, a Spacetime Diagram, Orbits Near a Black Hole, Frame Dragging by a Spinning Black Hole, Starlight Bends Past the Sun, The Shadow of M87's Black Hole (42.2 µas
  against 42 ± 3) and Orbit and Escape on Other Worlds, the Hulse–Taylor pulsar's decay; and five on real data: Kepler's light curve of TrES-2, 740 JLA supernovae on a Hubble
  diagram, COBE FIRAS's 43 points (least χ² at 2.725 K), Keck velocities of 51 Pegasi and 2 362 HYG stars within 25 pc. Each carries its sources with the day read, a worked check
  and an honesty line; new source rows in `registry/asset_sources.yaml` and CREDITS.md. (forge #159)
- **Three one-minute daily challenges on the real map**: `#play=find-earth`, `#play=which-world` and `#play=guess-distance`. The UTC day seeds every pick, so everyone has the same
  puzzle; the result is a plain-text grid that fits X's 280 characters in all 11 languages; the last 60 days and a streak stay in `localStorage`. Keys A-D, a dialog with a live
  region, and cuts under reduced motion. (forge #160)

#### Fixed

- **"Which world is this?" no longer shows the answer behind it**: the scene is hidden while that challenge is up. (forge #160)

#### Not yet

- **Find Earth for a screen-reader player** is the clue and the answers; the scene is not described. The Lab's pages are English. (forge #159, #160)

### Standing on the Moon and Mars

#### Added

- **Stand and walk at eight landing sites, on the ground as it was measured.** `#ground=apollo-11`, `apollo-15`, `apollo-17`, `change-4`, `gale`, `jezero`, `utopia` and
  `opportunity`: the visitor stands 1.7 m up near the lander and walks by touch joystick or keys. The heights are stereo terrain models, **measured**, at true vertical scale: LROC
  NAC DTMs on the Moon (2 or 5 m a post) and HiRISE DTMs on Mars (1 m), 2 km round the lander, then SLDEM2015 or MOLA out to 30 km. The ground's brightness is the orbiter's own
  picture, on Mars times the ground's measured colour from Spirit's panorama. **No boulder or crater is invented**, and the stage says so. Each site is under 2 MB, fetched on
  arrival; every source is public domain, with a licence row. (forge #146)
- **The lander or rover at its imaged coordinates, and a rover to drive.** The LM descent stage, Chang'e 4, Curiosity, Perseverance and Zhurong stand at their coordinates (which
  way each faces is **illustrative**, and said); "Drive the rover" runs at about 95 times real speed, which the stage says. The Sun follows the app's clock, with shadows, a far
  skyline and Mars's dust as a **modelled** haze. (forge #146)
- **A trip, "Walk the landing sites"**, one stop on each ground; a stop can say `stand: {ground: …}`. Phones get folded panels and a lighter mesh, and everything loads only on a
  `#ground=` or `#sky=` link. (forge #146)

#### Not yet

- **Opportunity stands where it stopped in 2018**, on Endeavour's rim, not at Eagle crater, which has no HiRISE model; the stage says so. The orthoimages keep the orbiter's
  shadows; no frame rate was measured on a real phone. (forge #146)

### VR and the gamepad

#### Added

- **Fly with a gamepad.** An Xbox or PlayStation pad on the W3C standard layout: the sticks turn, fly and slide, the triggers set the speed, A chooses, X goes, B goes back, Y shows
  the controls, and the D-pad steps along the distance ladder. A test reads the keyboard's rates out of `scene/camera.js`, so pad and keys cannot drift apart. Ship physics, off by
  default, uses chosen numbers. (forge #164)
- **Headset mode (WebXR `immersive-vr`), no PC and no app.** Only where the browser can open an immersive session, a headset button opens a comfort note first (jumps, 30° turns, a
  level horizon, sit down, the seizure warning) and then draws the ground sky, the ladder and the Moments; every move is a cut, and the director's camera is taken only as a cut.
  Head movement is a true metre on the ground and a twentieth of the target's distance in space (**illustrative**). Over the 72 Hz budget the headset draws less, twice at most, and
  says so. Nothing of it loads before it is needed. (forge #158)

#### Not yet

- **Not run on a real headset or pad.** The session is tested against a mocked `navigator.xr`, the 72 fps target on Quest 3 is unmeasured, and the pad pictures drive a fake pad in
  headless Chrome. In the headset the card's facts are not drawn. (forge #158, #164)

### Reach: the asset pack, creators, comparisons, ambient sound and the first load

#### Added

- **A free pack of what Space Radar made itself, at /assets/**: 203 glTF spacecraft models and 10 baked maps (counted by `scripts/asset_pack.py`), each with its size, credit line,
  how it was made and a link to where the app serves it. **The licence follows the inputs**: a model is CC BY 4.0 only when its row says the shape is ours and no picture is in the
  file, a map CC0 only when every input is; a non-commercial, no-derivatives or share-alike input refuses the file. Other makers' files are listed by maker, never as ours.
  (forge #165)
- **/creators/: use the footage, commercial work included, with the credit "Space Radar (spaceradar.ai)"**, and the exceptions read from every licence line of the registries (Gaia
  DR3's CC BY-NC 3.0 IGO, four VizieR catalogues for scientific use, SDO's non-commercial terms), with a media kit and a clip job for release day (`scripts/creator_clips.py`).
  (forge #166)
- **Five fair comparisons**: /spaceengine-alternative-mac/, /spaceengine-in-the-browser/, /space-simulator-on-phone/, /solar-system-scope-alternative/ and
  /live-satellite-tracker-3d/. Each first says **what the other product does that Space Radar does not, or does more deeply**, takes every claim about it from the competitor review
  and its own pages, linked and dated, and reads our counts at build time. No logo or screenshot of theirs, and no "best", "better" or "worse" (a test refuses them). (forge #168)
- **The score follows the climb, and six real recordings are heard where they were made.** With sound on, the four CC0 beds already licensed become six rooms up the ladder. At
  Saturn, Jupiter, Mars, the Sun and the stars a panel offers Cassini's radio, Juno at Ganymede, Voyager 1's plasma waves, InSight's meteoroid strike and wind, and Perseverance
  under a dust devil, each saying "Real data, turned into sound" or "Real sound, from a microphone" with its NASA credit (public domain); nothing plays or loads before a press.
  (forge #163)
- **The first load, measured and written down** (`docs/FIRST_LOAD.md`, `registry/first-load.yaml`): a 390 × 844 phone on emulated Slow 4G with a 4× slower CPU, **measured**
  2026-11-07: the live site 1 922 875 B in 157 requests, first frame 8.4 s. Cosmoscope's about 36 MB and Solar System Scope's about 24 MB are **cited**, not measured again; the
  page says we make more requests than Cosmoscope. New budgets for requests and the phone's first frame, each 10 % above the measure. (forge #170)

#### Changed

- **The first frame stayed inside its budget**: every feature above loads on first use, and the deployed boot graph (`scripts/check_built_tree.mjs`) was 1 959 072 B of 1 960 000 at
  the last feature merge. (forge #170)

#### Not yet

- **The 4K clips are not made** (the job is written, not run), the pack's maps are the shipped 2K or 1K files, and the sound was checked in headless Chrome, not listened to.
  (forge #163, #165, #166)

### Sky cultures and the heliosphere

#### Added

- **Every figure of every sky culture has its story.** Tap the sky from the ground and the tag names the constellation, or another people's figure whose lines pass nearest; press
  it for the story. 474 figures in eight cultures, 468 told. **Cited:** each culture's own Stellarium description at the pinned commit (CC BY-SA 4.0 by its licence section),
  shipped as it stands with its credit; where a description says nothing of a figure, `registry/skystories.yaml` quotes it or adds **a short summary in our own words, marked as
  ours, with its source** (Elsdon Best 1922, the Prose Edda, Collocott 1922, Stanbridge 1857). Every card says the story is **illustrative**. Cultures whose licence does not allow
  it are not drawn. (forge #143)
- **Pictures for three more skies**: 38 Māori, Hawaiian and Boorong illustrations from Stellarium (the Hawaiian ones by Kealoha Kaneakua), CC BY-SA 4.0, 248 kB in all; the Pictures
  toggle follows the culture. (forge #143)
- **The heliosphere, from 50 AU out.** The termination shock, heliopause and bow wave as translucent shells, the IBEX ribbon, the four Voyager crossings with their dates, and the
  Sun's way through the local gas. **Modelled**: published shapes (Parker 1961, Wilkin 1996) about IBEX's upwind direction (McComas et al. 2015), scaled through the **measured**
  crossings (Voyager 1 at 94.0 and 121.6 AU, Voyager 2 at 83.7 and 119.0 AU, from the JPL Horizons tracks); the ribbon's 160 AU and the bow wave's distance are **illustrative**. A
  ladder rung between Neptune and Proxima flies there, and Out past Jupiter gains an eleventh stop, the Sun from 300 AU. (forge #148)

#### Not yet

- **Six figures say no story is recorded** rather than being given one; Chinese, Samoan, Tongan and Norse keep their lines without pictures; the stories stay in English, with no
  licensed translation. (forge #143)
- **The heliopause is drawn to 120° from the nose and faded**, not answering whether it is long or split; on a phone at the trip stop the bow wave's name is often left out.
  (forge #148)

### Millions of stars

#### Added

- **2.4 million more stars on the 3D map, fetched round the camera.** Beside HYG's 109 389, the **2 411 200 stars of AT-HYG v4.0** (David Nash, CC BY-SA 4.0; Tycho-2's places and
  brightnesses, Gaia DR3's distances) that HYG does not have, less 1 994 that are HYG's stars under another number. `scripts/build-stars3d-tiles.py` cuts them into an octree of 1
  089 nodes in forge #36's tile format, 13 bytes a star (direction to 13″, distance to 0.02 %); 24.6 MB gzipped, loaded after the first frame by node in a worker, into one draw
  call with HYG's own shader, so a star of one magnitude is the same light in either catalogue. (forge #140)
- **The quality tier picks the star tier, in WebGL everywhere**: HYG only on Low, the frame latch and data-saver; a phone up to 40 nodes (about 330 000 stars); 128 or 256 above.
  **Measured** on a laptop GPU, phone profile: 2.6 → 4.2 ms a frame; the frame latch falls back to HYG where frames slow. (forge #140)
- **A fuller sky to magnitude 11.5.** AT-HYG draws four magnitudes past the eye's limit, as a soft field, so from out on the ladder the Milky Way's band is there. A tapped star's
  card gives its Tycho-2 number, whose distance it carries, and an error that is **modelled** from each mission's typical one, and past 3 kpc says the distance is a guess.
  (forge #140)

#### Not yet

- **No Gaia DR3 tier.** ESA's page, read 2026-11-08, gives Gaia data's licence as CC BY-NC 3.0 IGO; a non-commercial cut cannot go into a share-alike file, so nothing was
  downloaded and the tier is held. (forge #140)
- **AT-HYG is drawn at today's date only**, not moved over deep time, and not on a world stage; the screen says both. 73 AT-HYG stars still lie within 20″ of a HYG star.
  (forge #140, #141)

### 3D models

#### Added

- **A geostationary satellite's card names its true bus, and nine bus families have models of their own.** `registry/geo-buses.yaml` names the bus of 363 of the 466 geostationary
  satellites that all wore one SSL-1300, by catalogue number, each cited to Wikidata, Wikipedia, Gunter's Space Page or McDowell's GCAT; 94 are SSL-1300s and keep NASA's model.
  Drawn, each to its own layout in `tools/bus-builder/`: Eurostar E3000 (47), Boeing 702HP/MP (18), 702SP (7), A2100AX (11), Spacebus 4000B (18), GEOStar-2 (27), DFH-4 (13), ISRO
  I-3K (10) and I-2K (6). The two ISRO buses are **drawn from ISRO's clean-room photographs**; **the other seven are built from published dimensions and the makers' renders**, with
  no free photograph of their flight hardware, and their card says "shape built from published dimensions and the maker’s renders; details estimated". (forge #117)
- **CubeSats are drawn as the form a source names, at the standard's size**: 576 catalogue numbers from GCAT as 1U to 12U, with or without panels, from `tools/cubesat-builder/`;
  the card says "the kind of thing, not this exact one". (forge #118)
- **Vostok's Blok E, Kinéis and QPS-SAR have models of their own.** Blok E (11 objects) from the Russian cutaway drawing and museum photographs (forge #60); Kinéis (25) from the
  operator's FCC filing and CC BY-SA photographs of the 1:1 models (forge #128, #174); QPS-SAR (12) from iQPS's presentations and eoPortal (forge #174). Each registry row says what
  is ours.

#### Changed

- **The Starlink V2 Mini class shape has the filing's 4.1 m array width** (it was 3.85 m). (forge #74, #129)
- **Satellites with a model of their own, by the app's `realModelFor()` over the CelesTrak copy of 2026-11-05 (17 001 objects), counting only files of the object's real type: 3 419
  (20.1 %) before, 4 294 (25.3 %) after.** The registry holds 311 real models.

#### Not yet

- **Held, each for a stated reason, and moved to 2.1.0**: Starlink V2 Mini (forge #74, #129), Amazon Kuiper (#75), Qianfan (#58), Iridium NEXT (#72) and Guowang (#173), with no
  size and photograph of the craft; the DS2000, the Spacebus 4000C and the A2100A (#117), whose renders disagree; Flock's and Lemur's panels (#118); seven spent stages (#59, #61 to
  #64 and two more), with no free photograph; ORBCOMM OG2 (#57), BlueBird (#68), the later HawkEye 360 and Jilin-1 (#128) and the other mid-size families of #174.
- **Seven bus families come from the makers' renders, not photographs.** **No model has been seen by a person who knows the craft**; the contact sheets are the first look.

### Small fixes and accessibility

#### Added

- **The sky calendar runs to December 2028**, with the 2028 showers and eclipses and five solstice pages; each shower's peak is given year by year, from the IMO calendars for 2026
  and 2027 and **computed** from solar longitude for 2028, whose calendar was not published on 2026-11-08. The mailer now sends each year's own date. (forge #90)
- **The tests fail 60 days before an operating craft's path ends**, and every finished mission says `ended:`. (forge #87)

#### Changed

- **JWST's and Juno's paths run on again** (they had stopped in October and August): JPL Horizons, read 2026-11-07, takes JWST to 2031-11-01 and Juno to 2027-01-20, and the card
  says which part is a plan. (forge #87)
- **The exoplanets take the newer of the packed copy and the harvester's snapshot**, and the card says which. (forge #88)
- **The satellite pages' fallback counts are written from the harvester's index**, not typed, and refused when over 45 days old. (forge #89)
- **No page links a pull request GitHub no longer shows**, and every page says an issue form needs "a free GitHub account". (forge #91)
- **The readable page lists all 33 trips**, and the tour registry covers the new features.

#### Fixed

- **What to show, read by a screen reader**: Shift+Tab from its first control returns to the button, Tab from its last closes it and moves on, the button names the panel
  (`aria-controls`), and "No layer by that name." is announced. This was a pass of the code in headless Chrome, **not a test with a person using a screen reader**. (forge #49)
- **Global key listeners leave text fields alone.** `ui/play.js`, `ui/skystory.js` and `scene/groundstage.js` now ask the search's `isTypingIn` before taking a key, so Escape in
  the search no longer closes a challenge or vanishes into the sky story.
- **Phone tap targets are 44 px**: the time pill's calendar button (it was 36 px), Find's sort headings, rows and links, and three small close buttons (`css/find.css`,
  `css/ui.css`).
- **On a phone the "Satellites could not be read" note no longer covers the scale rail or the countdown chip.** German and seven other languages translate the catalogue's type
  words, and the Moment clock's units are translated.
- **The Earth view no longer prints Uranus and its moons along its top**; the ground sky's Milky Way keeps its band (the shader cut it with linear values on an sRGB map); boot's
  own long frames no longer trip the frame latch for good. (forge #13, #14)
- **Zhurong has its phone pictures**, and the country index has a share picture. (forge #32)
- **`BUILD` in `site/js/ui/urlstate.js` says 2.0.0.** It had said 1.4.0 since that release, because 1.5.0 to 1.9.0 did not bump it, so their shared links carry `build=1.4.0`; the
  app reads none of it.
- **Correction to the 1.9.0 notes: Haumea's ring is drawn**, and has been since 1.3.0. 1.9.0 said the rings of Chariklo, Haumea and Quaoar "were not started"; `scene/dwarfs.js`
  draws Haumea's at 2 287 km, 70 km wide (Ortiz et al. 2017), held by `tests/test_outer_worlds.mjs`. Quaoar's two rings are named on its card and not drawn, and Chariklo is not on
  the map. (forge #116)

#### Not yet

- **An issue form without a GitHub account** needs a mailbox or a public tracker the project does not have. (forge #91)
- **The ISS reel's end card** is in the internal repository, and **the night lights at 900 km** were seen only in headless Chrome. (forge #13)
- **The boot's long tasks** need a CPU-profile pass of their own. (forge #14)
- **Zhurong's card distance and the launch chip run off the edge on a 390 px phone.** Seen in the look runs, not fixed.
- **"Offline" can take 6 to 12 seconds to show** on a slow device, because it waits for the first free moment after the app starts (it took 25 seconds or more before).

### Found in the final look run

The whole app was looked at on a desktop and a phone-sized window before release, in English, German and Arabic, with the network on and off. These were fixed:

#### Fixed

- **Cards in German, French, Portuguese, Russian and Ukrainian showed wrong numbers.** Jupiter's card said "5 von der Sonne" for 5,32 AE: the card, the tag readout and the
  check that decides when a tag speaks again read only "." as a decimal point and cut the rest at the comma. All three read either now, and a test runs Jupiter's card in every language.
- **The time pill is whole on a phone.** Up to 480 px its words take two lines, and away from now the readout has its own row, so the date, the time, "UTC" and "in 3 days" all show,
  in Arabic too. The buttons stay 44 px.
- **The ground and a world's sky show only the ground's own overlays.** Going down from the Planets tab had left the scale rail, the size badge and "Heliopause (modelled)" over Mars,
  Titan and the Moon. A test now checks every floating overlay the code makes against the list the ground hides or keeps.
- **The deep-time note is readable**, on solid glass above the labels; on a phone it is three lines under Back, and a tap shows the rest. **Upcoming launches leave the globe** when
  the clock is more than a year from now.
- **The app says "Offline" when it starts with no network.** The service worker took an answer from the browser's own cache as proof of a network and said "online"; it now asks the
  server itself, and the page asks the worker at start. The release's offline probe called an audio method that does not exist, so its trip ran silent; it calls the right one.
- **Arabic in the spaced monospace styles is joined again**: letters the mono font lacks use the sans font, and nothing is letter-spaced in Arabic.
- **The last English in German and Arabic is translated**: the 74 mission event titles in "Go to a date", "Sun" in the card breadcrumb and the note on a planet drawn in its true
  direction, machine-drafted in all ten languages.
- **"2007: Fengyun-1C" is listed once** in "Go to a date", not twice.
- **With another culture's sky chosen, a tap where it draws no figure says so** and offers the nearest of its figures, instead of quietly opening the Western one.
- **Titan's sky opens on Saturn**, and its rises and sets are worked out when the place is opened with the panel already showing; a step that fails no longer stalls the list.
- **Barnard's Star gives the same card by either path.** Reached by flying to its system it was the Exoplanet Archive's host record (5.96 ly, no magnitude, a position 165″ off);
  it is now matched to the catalogue star, so the card and the deep-time distance line agree.
- **Smaller:** the flight editor ends above the time pill; the date dialog is a bottom sheet on a phone; an hour label gives way to "now" on the time tape; Leave and the keys hint on
  the ground sit on glass; the heliosphere legend and Find's country chip step clear of other controls; Tonight's buttons and the Algol line wrap instead of clipping; Look inside opens
  below the line under the search on a phone; a storm reads "Tropical Cyclone 02", not GDACS's season id; the comparison pages count active satellites; a failed load of the deep-time
  stars is tried once more.

## [1.9.0] - 2026-11-05

1.9.0 works through the issues that were still open when GitHub removed the project's issue tracker; they were recovered from local copies, and each part below names the issue it answers. Every model was compared, side by side, with photographs or agency drawings of the real craft before it was taken; the ones that did not pass are listed under "Not yet" with the reason.

### Earth-science and astronomy satellites: AstroSat, GOSAT, MicroCarb

#### Added

- **AstroSat, GOSAT and MicroCarb have a model of their own.** Each was the generic satellite or the generic telescope tube; each is now built in code from published
  dimensions and from pictures read for the layout, by name, and its card says "shape built from published dimensions and pictures; details simplified". **AstroSat**
  (`astrosat.glb`, 118 kB, NORAD 40930): ISRO's page gives the cuboid bus (1.96 by 1.75 by 1.30 m) and the two wings of two 1.4 by 1.8 m panels, eoPortal the instruments' sizes;
  the gold bus carries on its deck three LAXPC units, two gold UVIT tubes, the SXT tube with its vaned door, the CZTI slab and grid box and two upright SSM plates, with the
  star-sensor hood, the angled instrument box, the radiator tiles, the adapter ring and thrusters, and four panels 8.5 m tip to tip. It is read off ISRO's CAD view and eleven
  clean-room photographs, which Wikimedia Commons carries under GODL-India. **GOSAT (Ibuki)** (`gosat.glb`, 133 kB, NORAD 33492): JAXA's 3.7 by 1.8 by 2.0 m body without its
  adapter and 13.7 m from paddle tip to tip; two gold boxes, the TANSO-FTS hood, the CAI, the radiators and antennas on the Earth face and two three-section paddles on A-frame
  trusses, read off JAXA's illustrations and four photographs of its Tsukuba exhibit. **MicroCarb** (`microcarb.glb`, 159 kB, NORAD 64899): eoPortal's 0.6 by 0.8 by 1.0 m on a Myriade
  Evolutions platform, with the PAS610 ring, the antennas, the silver optical housing with the oval baffle of the cold radiator, the star tracker and a notched two-panel array,
  read off CNES's drawings of its four faces and its artwork. Each is 17 000 to 19 000 triangles, loaded only when its craft is selected. Routed by number: GOSAT-2 and
  GOSAT-GW are other buses and keep what they had. The sources, what was cited and what was estimated are in `registry/models.yaml` and `CREDITS.md` §3aa. (Public #970, #959 and #961.)

#### Changed

- **AstroSat flies with its instruments looking away from the Earth and its cells toward the Sun**, as the other telescopes do: ISRO's CAD shows the panels flat beside the stack, and
  here they are turned 90 degrees about their drive, as the real drive turns them. (Public #970.)

#### Not yet

- **CFOSAT (public #960), FLEX (public #962) and Capella's Acadia craft (public #982) are not built.** All three are in orbit and in the catalogue (CFOSAT 43662; FLEX 100689, launched
  15 September 2026 on Vega-C with Sentinel-3C; Capella-11 and eight more, 57693 to 68485). CFOSAT: eoPortal's two pictures are CNES artist's views and a CAD drawing, its body is 1.4 by 1.4 by 1.2 m
  on one page and 1.5 m a side on another, and no photograph of the craft was found, so the rotating SWIM and SCAT antennas could not be placed. FLEX: eoPortal gives 1.5 by 4.9 by 1.6 m
  and 400 kg but not FLORIS's size or place, and the only pictures are ESA's and Thales Alenia Space's artist's views. Capella's Acadia: no page found gives the bus or the wrapped-rib reflector's
  diameter (the FCC's 8 m2 is for the earlier design), and no picture was found. They stay held rather than guessed.
- **No model has been seen by a person who knows the craft.** MicroCarb's array is an ESTIMATE (the page gives no size) and its deployed pose is not the CAD's stowed one; GOSAT's zenith
  side and Sun-side end are guesses and the blanket of the three models is drawn as quilted patches, not crumpled foil; AstroSat's instruments' places on the deck are read off one CAD view.

### Radar and weather satellites: RADARSAT-2, RCM, COSMO-SkyMed, Elektro-L

#### Added

- **RADARSAT-2 and the three RADARSAT Constellation Mission satellites each have a model of their own, and the two are separate files (public #981).** Each wore the generic radar
  blade. RADARSAT-2 is now a gold bus 3.7 m high standing on the back of its 15 m antenna of four sub-array panels, with two three-panel wings along the antenna's axis on open triangular
  yokes and stays running from the bus to the antenna. The RCM is a box bus standing on the 6.88 m antenna's two deployed halves, with struts to each half, four AIS whips, one solar array that
  leans from the side of the bus and the small keep-alive array. Both are built in code from eoPortal's numbers (the bus, the antenna, the arrays, the counts of fittings) and from MDA's and
  the CSA's drawings, read for the layout; those pictures are not free and are not in the files. Where eoPortal gives two RCM antenna sizes (6.88 m by 1.375 m and 6.75 m by 1.38 m) the
  file is built to the first; the bus's size is not given for the RCM and was read off the drawings.
- **COSMO-SkyMed and its second generation each have a model of their own, and the two are separate files (public #980).** The four first-generation satellites and CSG-1, -2 and -3 wore
  the radar blade. The first generation is a gold box bus with the 5.7 m by 1.4 m antenna of forty tiles on its Earth end and two four-panel arrays of 18.3 m2 in all; the second is a taller
  bus with a payload module, a ring antenna, a bronze-faced antenna of ten macro-tiles and arrays on hexagon-cut frames. The antenna sizes, the tile counts and the 18.3 m2 are cited; no
  page gives either bus, or the second generation's arrays, in metres, so those were read off ASI's and TAS-I's drawings by the cited 5.7 m, and the registry rows say so.
- **Elektro-L 2 to 5 have a model of their own (public #997).** They wore the generic geostationary bus. The file is an eight-sided black body under a white Earth deck that carries the
  two black scanner units, the data-collection helix, a white disc antenna and two black dishes, with the series' one solar wing of three panels. The one cited size is the wing's 8.17 m2
  (Russian Wikipedia); every other size was read off three CC BY-SA photographs of a 1:5 model by the width of that wing, and the row says so.

#### Changed

- **Eleven radar satellites and four weather satellites no longer say "the kind of thing".** Their cards name the craft and say "shape built from published dimensions and pictures;
  details simplified"; the blade and the geostationary bus remain what is drawn while a file loads.

#### Not yet

- **Fengyun-4 (public #996) is held.** A museum mock-up photograph (CC0), a CC BY 4.0 rendering and two CMA illustrations show its layout well, but no page opened (eoPortal, Gunter's page,
  NSMC's FY-4B page, Chinese press) gives its size in metres, only its mass (about 5.3 t); a size from an aggregator with no source would be a guess. Fengyun-3 is already shipped as `fengyun-3.glb`.
- **The RCM's bus, COSMO-SkyMed's bus, arms and wings, and the second generation's bus and arrays are read off drawings, not cited**, and Elektro-L's body, dishes and units are read
  off photographs of a model by the cited array area. Elektro-L's infobox lengths (5.5 m by 2.5 m) are given for no stated axis and are not used.
- **Each craft's antenna looks straight down as drawn.** The real radar craft look to one side (RADARSAT-2 by rolling the craft); the app does not draw that, and the geostationary wing turns once a day.

### Broadband satellites: OneWeb

#### Added

- **OneWeb's first generation has a model of its own.** Every ONEWEB name (651 in the issue's feed) now wears `oneweb.glb` (41 kB, 3 492 triangles, 14 colours): eoPortal's 1 by 1 by 1.3 m
  box in gold foil with a pale radiator panel on each side, a black Earth deck with a bay of two ribbed Ku horn arrays and two Ka gateway dishes on gimbal arms, the Hall thruster
  plate and two star trackers on the back, and two single-panel wings on thin booms, laid out from Airbus's representation and the factory and payload-adapter photographs on
  eoPortal (looked at only). No logo or lettering is drawn. (Public #1001.)
- **`tools/comms-builder/`** builds the file in code (`GLTFKIT=<dir> tools/comms-builder/build.sh`), and `tools/shape-sheet.html` takes `rot=` and `tilt=` to read one file from four sides.

#### Not yet

- **The wings of OneWeb are an estimate.** eoPortal prints no array size; the single 1.2 by 1.6 m panel and its 0.85 m boom are read off Airbus's render against the 1 m bus, and so are the dishes (0.38 m).
  The issue asked that a part with no primary number be left out; a OneWeb without wings is not one, so they are kept and the registry row says they are ours.
- **Iridium NEXT (public #991) is held.** A model was built and taken out again: its body proportions do not match the craft (the real body is a long trapezoidal prism with a large flat L-band array face and the wings on long arms; the model was a short box),
  and no clear photographs of the flight craft were found, only Thales Alenia Space's render and Iridium's picture of the stack in the fairing. The procedural Iridium stays, and `tools/comms-builder/iridium.py` is kept as a draft that ships nothing.
- **Starlink V2 Mini (public #999) is held.** The sizes (a 4.1 m bus, two 4.1 by 12.8 m arrays) are McDowell's table of SpaceX's October 2022 filing; the filing itself was not opened. The only layout
  found is a figure in Kandula et al. (arXiv 2506.19092) that shows the arrays held off the chassis on pantographs and off-pointed by 45 degrees, which is an operating attitude, not a design; SpaceX's own
  photographs could not be fetched. The 2024 launches also include direct-to-cell craft with another antenna that the name only marks as [DTC], and 2023 flew both designs. The build stays.
- **Amazon Kuiper (public #1002) is held**: no page opened gives the production satellite's size (the Wikipedia article, Gunter's page and the trackers give a mass, or numbers that disagree) and no photograph of it was found.
- **AST SpaceMobile BlueBird (public #943) is held**: Block 1 (64 m2, about 1 500 kg) and Block 2 (223 m2, 6 100 kg) differ threefold, no page gives an array's width and length, the bus or where the solar cells are, and
  the only picture found is a render of Block 1. SPACEMOBILE-001 to 005 are Block 1 and 006 onward Block 2; a file would need one for each.
- **No model has been seen by a person who knows the craft**; the pictures in the pull request are the first look.

### Historic probes: Venera 9 and 10

#### Added

- **The Venera 9 and Venera 10 landers have a model, and the two sites are drawn and not only marked.** Each was a mark on Venus with a card saying nothing stood there to draw.
  `venera-9.glb` (214 kB, 24 936 triangles) is built in code (`tools/venera-builder`) for the twins' one design, as the 1:1 replica in the Tsiolkovsky Museum, Kaluga, stands:
  a polished steel ball about a metre across in riveted panels with eighteen straps, its cream upper shell with the angular instrument boxes, the two round gauge eyes, the two
  bent pipes, eighteen steel legs, the hollow landing ring with its rivets and holes, a 2.2 m drag plate with its two camera heads, and the cylinder with its copper-brown ribs
  and spiral of cream band. **Cited:** the ball "roughly one meter" across with an 80 cm pressure vessel, eighteen legs, a hollow metal ring, the 2.4 m entry shell (Schroeder,
  Bayandor and Samareh, NASA NTRS 20170002533) and the 660 kg (Wikipedia, "Venera 9"). **Estimated:** every other size, read off Stolbovsky's and DonSimon's photographs
  (CC BY 4.0) with the ball's metre as the ruler and the 2.4 m shell as the check, to about ten per cent; the cylinder is drawn as the replicas show it, and what it was on the
  real craft is not given by the pages read. The ring is drawn whole; the real one was partly crushed on touchdown. No lettering is drawn. The sites are rows of
  `registry/landing-sites-1-5.yaml` with a new `model:` field, and the landing-sites layer now draws a record that has one (`scene/heroes.js`, `main.js`); Venus joins the
  worlds cut finely enough for a lander to stand on its ground (`SITE_BODIES`). The other fifteen Venus sites stay marks. (Internal #1076.)

#### Changed

- **The landers' registry file says which Venus sites are drawn** (`registry/missions-landers.yaml` header, `tools/README.md`): "a Venus lander is a mark", with the two exceptions.

#### Not yet

- **Venera 11 to 14 and VEGA 1 and 2.** One photograph of the Venera 13 and VEGA lander's own shape was found (Emerezhko's of a replica, CC BY-SA); the NASM's VEGA is shown with its lander inside the entry shell. One picture is not enough to build from, so they stay marks.
- **Magellan.** NASA's own model exists (3D Resources, `3D Models/Magellan`, public domain), but nothing in the app draws a craft in orbit at Venus: Horizons has no Magellan record, so there is no path and no mission card to carry it, and the orbit's plane is in no source we read. NAIF keeps a Magellan kernel area (`pub/naif/MGN/kernels/`); it was not opened. Held, not built.
- **Giotto, Ranger, Mariner 4 and 10, Vega as a flyby, Luna 9 and 13.** Each has no path in Horizons or no place on a card, and none has several clear free photographs read this time. Mariner 2 and the Galileo probe shipped in 1.7.2.
- **Tianwen-2 and MMX (internal #1077).** Their cards are places with no coordinate, so nothing can be drawn there. MMX has a Horizons record (-239); a live path for it is a harvest feature of its own and not a model. JAXA's printable 1:48 MMX model (STL, simplified, its terms are those of JAXA's usage policy, not read) is the one agency file; no dimensions or licensed photographs of Tianwen-2 were found.
- **No model has been seen by a person who knows the craft**; the contact sheet (the builder's own renderer against the replica's photographs) is the first look. **No picture of the Venera 9 site in the app itself was taken**: the render queue did not reach it, so the drawing of the model on Venus (its scale on the ground, the fine cut of Venus's sphere) has been checked by the tests and not by eye. The cylinder's band is denser and the steel less bright than the replica's.
- **The cream slats of the crown are drawn closer than on the replica**, which shows wider dark gaps and the copper bars behind them.

### Eleven small moons of Saturn in their measured shapes

#### Added

- **Eleven of Saturn's small moons are drawn in their Cassini shapes.** Pan, Daphnis, Atlas, Prometheus, Pandora, Epimetheus, Janus, Telesto, Calypso, Helene and Hyperion were
  dots and a generic rock; selected and near, each is now the plate model Thomas, Joseph and Ansty built from Cassini's pictures and delivered to the Planetary Data System
  (Saturn Small Moon Shape Models V1.0, doi:10.26033/ewy3-jy61), thinned from 27 000 to 29 000 plates to 16 000 triangles (about 75 to 80 kB a file, loaded only when the moon is
  selected, `moon-<name>.glb`). The volume of each is within 0.02 % of the source's and its extent within a few metres; the models' own uncertainty is, in the dataset's
  words, typically well under half a kilometre, and the card says that any part Cassini did not see is the fit's. Each is matched by name on the moons layer (klass `moon`), so
  Pan is the moon and nothing else with the word in its name. Nine turn about the pole and at the rate NAIF's `pck00011.tpc` (the IAU's 2009 constants) gives them, which
  keeps one face to Saturn; the card says which side faces the camera at a moment is that formula's and not a prediction (the shape file does not say that its axes follow the
  IAU's prime meridian, the libration terms of Janus and Epimetheus and the precession of the poles are left out). **Hyperion and Daphnis are not turned**: Hyperion tumbles
  chaotically and neither is in the constants file, and the card says so. The grey of each is its geometric albedo (Verbiscer et al. 2007 and 2018, 0.44 for Hyperion and
  0.71 to 1.67 for the others, which is white ice) through the rule the small bodies of 1.5.0 use, read from the moons' Wikipedia infoboxes on 2026-11-05 and not from
  the papers. The sources, what was cited and what was estimated are in `registry/models.yaml` and `CREDITS.md`. (Internal #1066.)
- **What the files hold, and what they do not.** Looked at beside Cassini photographs (`looks/smallbodies/moon-<name>.png`, each moon's photograph and the file from four sides in a
  plain lit grey, drawn by `tools/moon-sheet.html`): Pan's equatorial ridge, Atlas's saucer, Prometheus's elongated body and Epimetheus's rounded one with its flat end are
  recognisable. The sources are global shapes: the craters of Hyperion, Epimetheus and Janus are not in them, only the large hollows and swells. (A first version of the files drew streaks and half of its normals faced into
  their triangles, `tests/test_contract.mjs`: the generator numbered the triangles twice; fixed, and the sheets re-made.) The sheets are not the app's frames: the app's page would not boot in a headless Chrome in 50 minutes on a machine at a load of 500 to 900, so **the app's
  own picture of a moon was not looked at, and the probe below was written and never run.**
- **A look probe for them, `r190-moons`,** and `scripts/gen_smallmoon_shapes.mjs` with `scripts/fetch-small-moon-sources.sh`, which make and fetch the files. The generator is
  Node and uses meshoptimizer; the Python stack of `scripts/gen_smallbody_shapes.py` (xatlas) was not at hand, so these files carry no baked normal map. (Internal #1066.)

#### Changed

- **The registry now lists the Small Bodies Node's own OBJ copies** (`https://sbn.psi.edu/pds/shape-models/files/`) as a source beside the two archive hosts. (Internal #1066.)

#### Not yet

- **Halley, Gaspra, Ida with Dactyl, and Mathilde stay as they were** (internal #1065). Their shapes (Stooke's and Thomas's sets) are published only on sbnarchive.psi.edu, which
  answers every request from the build machine with a Cloudflare bot challenge (HTTP 403, `cf-mitigated: challenge`); that is bot detection and it was not worked around. The
  SBN's page of shape models and the University of Maryland mirror do not hold them, NASA 3D Resources has none of them, and DAMIT's models are convex, which would draw Ida
  without its waist. Nothing was built from a guess.
- **Dinkinesh and Selam stay as they were** (internal #1065). Lucy's SPICE bundle at NAIF holds only Donaldjohanson's shape kernel, and no published shape of either was found
  (Preusker et al. 2024 describe one for Dinkinesh at a conference; it is not in the archives read).
- **Amalthea, Thebe, Deimos, Proteus, Larissa and the Pluto system's small moons** (internal #1066): the Thomas models of the first five are on sbnarchive.psi.edu, as above;
  Nix, Hydra, Kerberos and Styx have no published shape model. **Phoebe**: the Gaskell model is 123 MB on the Node's host and was not fetched for this batch.
- **About 54 radar shapes** (internal #1065): five (Bacchus, Castalia, 1998 KY26, 1998 ML14, 2001 SN263) have OBJ copies on sbn.psi.edu and were not built here, since each needs a
  record with elements held to JPL Horizons.
- **Rings of Chariklo, Haumea and Quaoar** (internal #1066) were not started. Jupiter's, Uranus's and Neptune's rings are already drawn (release 1.3.0, W2-b); the ring renderer
  (`scene/worlds.js`, `scene/ringgrains.js`) reads a `look.ring` row of `registry/worlds.yaml`, and none of these three is a row of `registry/worlds.yaml`, so there is no
  renderer to feed without a new one.

### Data rows: Moon landing sites, stars, rockets, events and search names

#### Added

- **Seven more places on the Moon.** NASA's NSSDCA table of what lies on the Moon (the `nssdc-lunar` reference, read again 2026-11-05) gives a date and a position for each:
  **Luna 13** (24 December 1966), **Surveyor 5** (11 September 1967, Mare Tranquillitatis), **Surveyor 6** (10 November 1967, Sinus Medii), **Surveyor 7**
  (10 January 1968, on the rim of Tycho), **Luna 20** (21 February 1972, the Apollonius highlands), **Luna 23** (6 November 1974) and **Luna 24** (18 August 1976), both in Mare Crisium.
  Positions are the table's own digits. Regions and sentences are from NSSDCA's Surveyor pages and Wikipedia's articles for the Luna missions (NSSDCA's pages for the Luna craft would
  not load on the day), each address in a comment above its row. The generated list drops the seven NSSDCA rows they replace, and Luna 18's impact site with them, because it lies
  1 km from Luna 20 (1.8.0's 2 km rule). The README says 31 places on the Moon. **Luna 9 keeps its generated row**: NASA says the lander is
  probably 10 km or more from the reported position, so it gets no lander shape, and a hand-kept row without one would be drawn as a launch pad; the
  generated row keeps its mission card and events as in 1.8.0. (Public #758, #759, #761, #763, #765, #767, #769; #756 stays as it was.)
- **A rocket row for Hyperbola-3.** 69.6 m, a 4.2 m body under a 5.2 m fairing, two stages, no strap-ons, nine engines. No one page gives all of it, so the row cites three,
  each read: Launch Library 2 (height, diameter), Next Spaceflight (fairing, boosters) and Wikipedia's i-Space article (the nine Focus-2 engines). The height is not agreed (Wikipedia
  69 m, the other two 69.6 m) and the note on the row says so. (Public #843.)
- **Two fact sheets, UY Scuti and WOH G64**, from their Wikipedia infoboxes (read 2026-11-05): position, distance with its error, the radius in the sentence (909 and 1 540 Suns),
  and for WOH G64 its 20 Suns. Both stars vary and neither page gives a mean magnitude, so `vmag` is the brightest figure the page gives (8.29 and 17.7) and a comment on each row says
  so. (Public #790, #793.)
- **Three famous stars: Kochab, Rasalhague and Alioth**, each with one sentence from its Wikipedia page (read 2026-11-05). (Public #823, #825, #827.)
- **Three search names.** "GS 2023+338" finds V404 Cygni, "Tonantzintla 618" finds TON 618 and "EPIC 201912552" finds the K2-18 system. (Public #784, #786, #801.)
- **Two events.** New Horizons crossing the orbit of Saturn on 8 June 2008 is a stop on its timeline (NSSDCA's page for the mission). The Ursids 2027 have a sky-event page: maximum on
  23 December at 04h UT, from the IMO Meteor Shower Calendar 2027. (Public #880, #883.)

#### Changed

- **The Hubble OPAL licence sentence is quoted.** MAST's page now says "These HLSP data products are licensed for use under CC BY 4.0." (read 2026-11-05). The asset-source row
  that held NOAA and STScI together is split in two so each has its own `licence_read`; NOAA's row is as it was. (Public #863.)
- **The ten exoplanet rows were compared with the NASA Exoplanet Archive**, live, on 2026-11-05: TRAPPIST-1 b to h, Proxima Cen b and d, Kepler-452 b, all 13 columns. Every value
  equals the Archive's to the digits the file keeps; nothing was changed, and the read is recorded in `registry/systems.yaml`. (Public #547.)
- **The Moon landings trip was read against its sources.** Two figures changed: **Apollo 17's rover drove about 36 km** (NSSDCA's own page on the rover says 35.9 km; the mission
  page the card quoted says 30 km) and **neither Apollo 11 astronaut went farther than about 50 m from the lander** (NASA says the rim of Little West Crater was the farthest point;
  LROC measures its trail at about 50 m east of the lander; NSSDCA's 100 m is an upper bound). The last card now says the map marks 26 of the 28 landings, not 19, because of the
  seven new rows above; it is still not Luna 9, which is a row but not a place to draw a lander. The spoken clips of those three cards (`moon-landings/apollo-11`, `apollo-17`, `whole-moon`) say the old words until they are rendered again (`scripts/narrate.py`, then `scripts/listen_check.py --write`). (Public #553.)
- **The positions of Launch Complex 39A and 39B have an agency reading beside them.** The National Park Service's National Register forms for the two pads give each one's boundary
  in UTM; converted, each row's point lies inside its pad's boundary (about 900 m across), 195 m north of its centre. That confirms the ground, not the point to 50 m; no number was
  changed. NASA's own pad pages give no position. (Public #644, #646.)

#### Not yet

- **Antares has no measured radius.** The papers read (Ohnaka et al. 2013, Montarges et al. 2017) give an angular diameter, or a radius (680 Suns) with no error bar; a radius
  worked out from a diameter and a distance is not written down. (Public #635.)
- **Gravity-2 has no row.** No page read gives the strap-on boosters' number or diameter, and the height is 60 m on one page and 70 m on others. (Public #845.)
- **Regulus and Canopus already had their measured radii** (1.8.0: McAlister et al. 2005, Domiciano de Souza et al. 2021); nothing was added. (Public #828, #830.)
- **Luna 9 is not drawn.** NASA's table says its position comes from a Soviet newspaper report and the lander is probably 10 km or more from it; the row is a coordinate only.
  Wikipedia mentions a 2026 candidate site (7.03 N, 64.33 W); the paper was not read.
- **Luna 13's position is a published estimate** (note c of the table: Siddiqi, Ulivi and Harland), not an LROC image of the lander.

### The Lab: eight simulators

#### Added

- **Eight new Lab simulators**, each one HTML file under `site/lab/<name>/` with no library and no network request, a dated "Sources" comment, an honesty line, a Pause button and a time slider and a value slider that work by touch and keyboard (public #583 to #590). The Lab lists 84 simulators.
  - **Kepler's Third Law Race** (`keplers-third-law-race`, public #583): the eight planets on circular orbits, radii on a square-root scale, each turning at its true relative speed under a time-lapse slider, with a table of a, P and P²/a³. Cited: JPL "Approximate Positions of the Planets" Table 1 (a) and the NASA Planetary Fact Sheet's "Orbital Period (days)" divided by 365.2. All eight ratios lie between 0.986 (Neptune, 163.7 yr against 164.9 from the rule) and 1.001, within the 1.5% the issue asks for.
  - **Sunshine by Planet** (`sunshine-by-planet`, public #584): eight bars to scale, a slider picks a planet and the caption says how many times weaker (or stronger) its sunlight is than Earth's. Cited: NASA fact sheets for Earth 1361.0, Mercury 9082.7, Venus 2601.3, Mars 586.2 and Neptune 1.508 W/m². Computed by the inverse-square rule from the fact sheet's distances: Jupiter 50.3, Saturn 14.9 and Uranus 3.7 W/m². Earth over Neptune reads 902.5.
  - **Escape Velocity Ladder** (`escape-velocity-ladder`, public #585): shots straight up at 8, 10, 11 and 11.2 km/s and one of the visitor's own, height on a log scale with the Moon's distance marked. Cited: GM 398600.436 km³/s² (JPL), radius 6378 km and the Moon's 384,400 km (NASA). 8 km/s peaks 13,070 km from Earth's centre (6,692 km up); 11.2 km/s is above the 11.18 km/s escape speed and the caption says the ball never returns.
  - **Sun and Moon Look the Same Size** (`sun-and-moon-look-the-same-size`, public #586): both discs at their true angular sizes (Sun 0.2664°, Moon 0.2740° at perigee 363,300 km, 0.2455° at apogee 405,500 km), the Moon on top, a slider for its distance, and the caption names a total or an annular eclipse. The sizes match at 373,600 km. Cited: NASA Moon, Sun and Earth fact sheets.
  - **Parallax Thumb Trick** (`parallax-thumb-trick`, public #587): a nearby star shifts between January and July against fixed far stars; a slider sets its distance in light-years and the caption gives the real angle. Proxima Centauri (4.2465 ly, 1.3020 pc) reads 0.768 arcsec, a shift of 1.54 arcsec. Cited: Wikipedia "Parsec", "Light-year" (63,241.077 au) and "Proxima Centauri". The angle in the picture is exaggerated, which the honesty line says.
  - **Why GEO Stays Put** (`why-geo-stays-put`, public #588): Earth from above the pole at scale with a satellite whose altitude a slider sets (200 to 60,000 km) and a dot on the ground beneath it. At 35,786 km they stay together; at 400 km the period reads 1 h 33 min (92.6 min), 15.5 laps a day. Cited: Wikipedia "Geostationary orbit" (mu 398600.4418, one sidereal day 86164.09 s) and NASA's equatorial radius 6378.137 km.
  - **Star Colour Is Temperature** (`star-colour-is-temperature`, public #589): a colour swatch and a temperature slider from 2,300 K to 40,000 K, with the peak wavelength by Wien's law (NIST constant; the Sun at 5772 K reads 502 nm), the spectral class and a marker for the Sun. The colour is Planck's law integrated against the Wyman, Sloan and Shirley fit of the CIE 1931 curves (Wikipedia), converted to sRGB; the honesty line says it is a blackbody model.
  - **The Moon Drifts Away** (`the-moon-drifts-away`, public #590): Earth and the Moon at true relative distance with a slider from now to 1.4 billion years ahead; distance (409,100 km at 650 million years, 437,600 km at 1.4 billion), the Moon's width against the Sun's, and the length of the day (28.3 h and 33.3 h). Rates held constant (3.8 cm and 24 µs a year), as the honesty line says. Cited: Wikipedia "Orbit of the Moon" and "Solar eclipse".
- **The Lab's list** (`site/lab/index.html`) is regenerated with the eight.

#### Not yet

- Estimated, not cited: the pace of the ball in the escape-velocity picture (eased, not to time), and the time-lapse rates of the orbit pictures.
- The issues' own arithmetic differs from the pages' in three places, and the pages follow the arithmetic: Saturn's sunlight is 14.9 W/m², not 14.8; a 10 km/s shot peaks 31,900 km from the centre, not 31,896; an 11 km/s shot peaks 199,680 km, not 199,597 (shown to the nearest 10 km).
- Lab pages stay English-only, as the existing 76 are; no string of the app changes.

### The Lab: six more simulators

#### Added

- **Six new Lab simulators**, each one HTML file under `site/lab/<name>/` with no library and no network request, a dated "Sources" comment (read 2026-11-05), an honesty line, a Pause button, a time slider and a value slider that work by touch and keyboard (public #591 to #594, #596 and #597).
  - **Twin Clock Time Dilation** (`twin-clock-time-dilation`, public #591): two clock faces, one at home and one on a ship, a slider for the ship's speed from 0 to 0.99 of light speed, and a caption saying how much older the home twin is. gamma = 1 / sqrt(1 - beta^2): 2.294 at 0.9, 7.089 at 0.99, so the ship's clock reads 1.00 year when the home clock reads 7.09. The home clock runs for gamma years (at least 3). Cited: Wikipedia "Time dilation" (the Lorentz factor) and NIST CODATA (c, which cancels). Acceleration and the turn-round are left out, as the honesty line says.
  - **Big Stars Burn Fast** (`big-stars-burn-fast`, public #592): six fuel bars for 0.5, 1, 2, 5, 10 and 25 Suns on a logarithmic age axis, each emptying as a clock passes its lifetime: 3.2 million years, 31.6 million, 179 million, 1.77 billion, 10 billion and 56.6 billion. Cited: Wikipedia "Main sequence" (tau = 10^10 yr x (M/Msun)^-2.5) and "Stellar evolution" (about 10 billion years for a Sun-like star). The honesty line calls it a rough law.
  - **Squeeze Earth Into a Marble** (`squeeze-earth-into-a-marble`, public #593): a slider squeezes the Earth by 10^x, a log-scale disc beside a true-scale disc (below 16 mm) and a log ruler from 1 mm to 6,371 km with the black-hole radius marked for Earth (8.87 mm, 17.7 mm across) and the Sun (2.95 km). The ratio reads 7.18 x 10^8. Cited: JPL "Astrodynamic Parameters" (GM of Earth and Sun, c) and the NASA Earth fact sheet (6371 km). The page says it is hypothetical and that 8.87 mm is a radius.
  - **Habitable Zone Slider** (`habitable-zone-slider`, public #594): the star's power from 0.0001 to 100 times the Sun's on a log slider, the green zone on a log ruler, with Venus, Earth and Mars marked (too hot, in the zone, too cold) and, below 0.01 Sun, the seven TRAPPIST-1 planets. Edges 0.99 and 1.67 au x sqrt(power); at TRAPPIST-1's 5.66e-4 the zone is 0.024 to 0.040 au, with planets e and f inside and d and g outside. The slider snaps to TRAPPIST-1's power within 0.04 of a power of ten. Cited: Wikipedia "Circumstellar habitable zone" (Kopparapu et al. 2013) and "TRAPPIST-1", the NASA Planetary Fact Sheet. The honesty line states the simple rule.
  - **Olympus Mons vs Everest** (`olympus-mons-vs-everest`, public #596): Olympus Mons (21.287 km), Everest (8.849 km) and Mauna Kea (4.207 km) on one vertical scale, a slider for a comparison line, the ratio 2.4. Cited: the three Wikipedia pages. The honesty line names the zero-level caveat (sea level against a datum) and that widths are not to scale.
  - **Hohmann Transfer Hop** (`hohmann-transfer-hop`, public #597): the space station's orbit (6,771 km) to a target orbit set by a slider up to 42,164 km, the transfer ellipse drawn with Kepler's equation, two burn marks lighting in turn. At geostationary: 2.40 and 1.46 km/s (3.86 total) and 5.29 hours. Cited: NASA Earth fact sheet (GM 398,600; 6371 km), Wikipedia "International Space Station", "Geostationary orbit" and "Hohmann transfer orbit". The honesty line says the burns are instant.
- **The Lab's list** (`site/lab/index.html`) is regenerated with the six; it will conflict with batch H1's and is regenerated at merge.

#### Changed

- The Olympus Mons lesson on the card reads "about 2.4 times as tall as Mount Everest", not "about two and a half times", so the card and the page's ratio agree (21.287 / 8.84886 = 2.406).

#### Not yet

- Estimated, not cited: the time-lapse pace of the clocks and the transfer, the mountains' outlines (widths are not to scale), the star's colour and size in the Habitable Zone picture, and the picture sizes of the squeezed Earth on the log scale.
- The Habitable Zone issue says Mars falls outside the Sun's zone; its own edges (0.99 to 1.67 AU) put Mars (1.524 AU) inside, so the page follows the numbers and labels Mars "in the zone". The Lab page's distances are written AU.
- Issue #595 is not part of this batch.
- Lab pages stay English-only, as the existing ones are; no string of the app changes.

### Small fixes: command-line help, copy templates, comments and tests

#### Added

- **Every command-line tool in `scripts/` and `tools/` now answers `--help` with a usage line and exits 0, and names a missing file instead of a traceback** (public #1230,
  #754). Before, 32 Python and 6 node tools read their arguments by position or by flag and never said "usage": run with `--help`, a build tool simply started its work and wrote its
  files. The Python tools call one shared function (`scripts/_cli.py`, `usage_if_asked`) first thing, which prints the tool's own docstring; the node tools print a usage line.
  `scripts/build-stars3d.py` answers `--help` and `-h`, and a path that is not a file ends in `build-stars3d: no such file: <path>` and exit 2; `build-dso.py`,
  `build-exoplanets.py` (also a missing `--keep` value and a date that is not a date), `exopack.py` and `fetch-sbdb-rows.mjs` do the same for their own arguments.
  `tests/test_cli_usage.mjs` now runs every tool that calls `usage_if_asked` with `--help`, and `tests/cli_usage_gaps.txt` is empty.
- **`tools/cdp.mjs --forced-colors`** makes the page see `forced-colors: active`, as `--reduced-motion` does for motion.
- **Two tests.** `tests/test_notify.py` pins `split_token` (the round trip, the 64-character signature, a token with no dots or two parts, the extra dots kept in the signature,
  an email part that is not UTF-8) and `tests/test_contributor_docs.py` pins `kinds_of` (a registry file, a docs file, the table's order, generated files, no paths)
  (public #856, #862). Both files already had their `ci.yml` step.

#### Changed

- **Keyboard focus is visible in Windows high contrast** (public #651). With `forced-colors: active` emulated in Chrome 156, a focused button showed nothing: the four corner
  brackets are gradient backgrounds that the browser replaces, and the focus ring is off. A `@media (forced-colors: active)` block at the end of `site/css/ui.css` gives the same
  selectors, and the search list's active option, a 2 px `Highlight` outline.
- **Two lines of copy are templates or whole sentences, in all eleven languages** (public #685, #686). The opening shot's tooltip is `From {source}` (was the word "From", a
  space and a name); the star-system honesty line is two whole sentences, `systemLine` and `systemLineGuessed`, chosen in `ui/cards.js`, instead of one with a `{phase}` hole.
  What a visitor reads is word for word what it was. The other languages' lines were made from the old ones by the same substitution, so they read as before too.
  `systemPhaseUnknown` stays for the generated systems' line.
- **The offline steps list's indent is 24 px, on the 4 px grid** (public #701); the sheet is now `site/css/static.css`.
- **A failing `build_ephemerides.py` says which segment and why** (public #755): the segment's centre, and either the largest offset (at least 2**32 s) or offsets that are
  not whole seconds.
- **Comments only** (public #787, #791, #802): `isEmbed` has a JSDoc comment; three comments no longer point at `docs/research`, which was never in the repository; the unused
  `flush` is gone from `tests/test_audio.mjs`.

#### Not yet

- Contributors' issues P#702, P#841, P#844 and P#860 are not touched here.

## [1.8.0] - 2026-11-04

1.8.0 gathers fifteen batches that were planned as releases 1.7.10 to 1.7.24 and never shipped on their own, plus its own navigation-satellite models. Each part below is one batch.

### Navigation satellites, PAZ and MetOp

#### Added

- **Four more navigation satellites and the three Galileo In-Orbit Validation craft have a model of their own.** Each was the generic navigation box; each is now built in code
  from published dimensions and from pictures read for the layout, by name, and its card says "shape built from published dimensions and pictures; details simplified". The
  Cabinet Office of Japan's satellite-information documents give the Michibiki craft's wings, body, height, antenna-cover areas and the reflectors' angles; EUSPA's metadata gives
  the Galileo box. **QZS-1R and QZS-6** (`qzs-1r.glb`, 72 kB): the Michibiki bus with a flat octagonal L-band antenna where QZS-2 and QZS-4 have a cone, 8.271 m wings and a
  2.359 m body (QZS-6's three small extra antennas are not drawn). **QZS-3** (`qzs-3.glb`, 78 kB): the same bus with its 9.1 m2 oval reflector hung from the bottom of one face and
  a 0.8 m2 one near the top of the other, 7.0 m deep (the Cabinet Office's drawing: 7.1 m). **QZS-7** (`qzs-7.glb`, 79 kB): two reflectors set by the document's own normals.
  **Galileo IOV, GSAT0101 to GSAT0103** (`galileo-iov.glb`, 46 kB): a slab 2.611 by 1.149 by 1.149 m with a hexagonal array of cups on its largest face, the 84-cube
  retroreflector at EUSPA's place, a lattice-framed dish and two 5.0 by 1.082 m arrays, 13 m tip to tip. Each is 7 400 to 17 400 triangles, loaded only when its craft is
  selected. The sources, what was cited and what was estimated are in `registry/models.yaml` and `CREDITS.md` §3z. (Internal #751.)
- **PAZ wears TerraSAR-X's model.** eoPortal says PAZ is built on TerraSAR-X's platform and DLR calls the three satellites almost identical; PAZ (NORAD 43215) now has the
  six-sided body, the 4.8 m radar antenna and the boom of `terrasar-x.glb` and not the generic radar blade. (Internal #753.)
- **The `model` look probe has an eighth place, on the side away from the Sun.** TerraSAR-X's radar antenna looks that way and the other seven places never saw it; the
  eighth, and the close-up sheet's fifth picture, stand there under the craft's horizon with the card's lamp on for that picture only, and the picture's line says it is the
  lamp that lights it. (Internal #753.)

#### Changed

- **NavIC's first-generation wings are no longer an estimate.** URSC's page of IRNSS-1A gives one panel of 2.15 by 1.8 m a side and a 1.1 m dual-helix antenna; `irnss.glb`
  is rebuilt with them (7.6 m tip to tip; the 0.9 m arm between body and panel is still ours). (Internal #751.)
- **MetOp's wing is now cited.** ESA's page says eight hinged panels of 1 m by 5 m, which is what the file already drew from a NASA picture; the registry row now says so.
  (Internal #753.)

#### Not yet

- **How MetOp's 20 degree solar-array cant lies to its arm, and which way the body lies to its track, are on no page found**: the file does not draw the cant. NavIC's arm
  between body and panel and NVS-01's bus are not found either.
- **The reflectors of QZS-3 and QZS-7 are drawn solid and their sizes are read off the Cabinet Office's figures**; the real ones are a mesh. QZS-6's small extra antennas are not drawn.
- **No model has been seen by a person who knows the craft**; the pictures in the pull request are the first look.

### Tests, part one (planned as 1.7.10)

#### Added

- **Seventeen new tests for small functions that had none**, each in its own file and its own CI step (public #619 to #628, #704, #712, #720, #728, #735, #742, #749, #757):
  `hermite` and `sampled` (`tests/test_propagate_sampled.mjs`), `staticPos` (`test_propagate_static.mjs`), the Kepler solvers (`test_kepler.mjs`), `editDistance`
  (`test_edit_distance.mjs`), `launchAzimuth` (`test_launch_azimuth.mjs`), `decimalYear` (`test_decimal_year.mjs`), `latText` and `lonText` (`test_card_latlon.mjs`),
  the exoplanet face's `starRgb`, `habitableFlux` and `radiusFromMass` (`test_exoface_helpers.mjs`), `bisect` (`test_bisect.mjs`), `typeWords`
  (`test_type_words.mjs`), `degWords` (`test_live_degwords.mjs`), `orbitsEarth` (`test_shadow_orbits_earth.mjs`), `placeLabel` (`test_live_placelabel.mjs`),
  `groundRelativeAzimuth` (`test_ascent_ground_azimuth.mjs`), `normaliseFixed` (`test_fixed_normalise.mjs`), `sphericalToBodyFixed`
  (`test_frames_spherical_to_bodyfixed.mjs`) and `bodyFixedToSpherical` (`test_frames_bodyfixed_to_spherical.mjs`). Each pins the values the code returns today, edge
  cases included.
- **Edge cases added to nine existing tests**: the azimuth wrap and the refused spellings of `parseCam`, the poles and the date line in `parsePlaceValue`, both ends
  of the ellipse band in `ellipseRatio`, one case per spelling of `splitCometName`, five more year ends in `isoWeek`, the ends of the `countBrighter` search, an
  empty `closestWords`, two close marks, a tie and a short reach in `nearestMark`, and an empty address in `subscribePayload` (public #707, #715, #723, #731, #738,
  #745, #752, #764, #623).

#### Changed

- **Three tests stop holding numbers that move.** `tests/test_starsnotable.mjs` asks for at least ten measured stellar radii instead of exactly eleven (public #617);
  `tests/test_seo_pages.py` asks for the events index to link every event and at least six, instead of exactly six (public #618); and `tests/test_readme_facts.py`
  also holds the star count `docs/RUN_LOCALLY.md` quotes to the registry, as it already did for the trips in `CONTRIBUTING.md` and `docs/TRANSLATING.md` (public #629).
  No behaviour of the app changes.

### Tests, part two (planned as 1.7.11)

#### Added

- **Tests II: twenty-three small functions have a test of their own, and five more get the edge cases they lacked** (public #770, #777, #783, #789, #794, #800, #804, #809, #811, #813, #815,
  #818, #820, #822, #824, #826, #829, #831, #833, #835, #837, #839, #846, #848, #850, #852, #854, #858). One new file per function in the style of `tests/test_colorkeys.mjs`, each with its step in
  `.github/workflows/ci.yml`: `equatorialToEcliptic`, `radecToVec`, `parseFrame` and `isPlanetMoon` (propagate/frames.js); `qMul`, `qRotate` and `qSlerp` (sky/pointing.js);
  `glowOfLights`, `samePassKey` and `nextLightChange` (sky/); `leadingDigit`, `kickerDate`, `shortUtcDate`, `stopBudgetMs`, `worldOfTarget`, `eventSizeText`, `splitReadout` and `ageParts`
  (ui/); `span0Of`, `bytesFor`, `fitDistanceUnits`, `starRadiusKm` and `planetRadiusKm` (scene/). The window of `activeShowers` and the span of `trackTimes` and `tickTimes` are
  now passed in tests/test_radiants.mjs and tests/test_groundtrack.mjs; `with_params` and `expand_url` (harvest) are in tests/test_harvest.py, `ledger_key_shower` (notify) in
  tests/test_notify.py. No behaviour changes. One finding: `equatorialToEcliptic` takes its obliquity from astronomy-engine's matrix, about 2e-7 in a sine away from the 23.4392911 degrees
  the issue quotes, so its test compares the tilted axes to 1e-6.

### Docs (planned as 1.7.12)

#### Changed

- **Comments and guides now point at things that exist.** No behaviour changes, except the one search word below. Comments that named a test that was never there now name the one that
  holds the code (`ui/camundo.js`, `ui/photomode.js`, `sky/skybodies.js`, `scripts/minify_site.py`, `scripts/seo_dates.py`; public #708, #716, #732, #739, #746); `registry/sky-events.yaml`
  names `scripts/seo_facts.mjs`, the script that does the work (public #607); `registry/showers.yaml` points at `notify/` (public #753); five comments no longer point at
  `docs/data-sources.md` and `scene/wind.js` at `docs/inspirations.md`, which are not in the repository (public #652, #766); the landing-sites check and `registry/sites.yaml` no longer count the
  uncited rows (public #606); `docs/ARCHITECTURE.md` says what the module contract covers (public #653).
- **Search calls a storm what its card calls it.** The kind on a storm's row in search is "Tropical cyclone", not "Tropical storm" (public #682).
- **JSDoc on nine small functions**: `clipKey`, `plural`, `saffirSimpson`, `shouldSaveData`, `dirOf`, `angleBetween`, `tileUrl`, `seedOf` and `phaseRayleigh`, each with an example that was run
  (public #706, #714, #722, #730, #737, #744, #751, #762, #774).

#### Added

- **`docs/FAQ.md`**: three answers, each checked against the app. Live or a snapshot (the time the elements were issued against the time the position is computed for, with the
  station as the worked case, read from CelesTrak on the day); how to leave a trip (Escape or Leave); why distances and sizes are not to scale (public #1013, #1015, #1017).
- **`docs/RUN_LOCALLY.md`** shows what "Address already in use" prints, from a real run, and what to do (public #1014).
- **`tools/README.md`** has the "How long it takes" section of the trip-video guide, and one command each for `cdp.mjs` and `sheet-png.mjs`; **`CONTRIBUTING.md`** shows how to run one Python
  test (public #609, #711, #719, #727).

### Code hygiene (planned as 1.7.13)

#### Changed

- **Every generator answers `--help`.** `python3 scripts/gen_aliases_js.py --help` (41 generators in all: the 34 that share `scripts/_genmirror.py`, and `gen_rockets_js.py`, `gen_sources_json.py`,
  `gen_modulepreload.py`, `gen_home_seo.py`, `gen_contributors.py`, `build-skystars.py`, `build-galaxy.py`) prints a usage and exits 0 instead of rewriting a tracked file, and a mistyped flag
  (`--chek`) prints `unknown option` and the usage on stderr and exits 2. `--check` and the no-argument run are as before. 37 lines leave `tests/cli_usage_gaps.txt`;
  `tests/test_generator_help.mjs` holds it.
- `scripts/build-galaxy.py` has a `--check` (CI runs it), so `site/data/galaxy.bin` can no longer drift from the script.
- Error messages say what was found and what to do: `build-skystars.py` (the path, the four bytes it found, how to make the right file), `build-skycultures.py`'s boundary reader (the bytes found; the
  leftover count), `build-exoplanets.py` (which file lacks columns, `pull with --pull`), `build-moon-shapes.py` (how many grid points are empty and where the first is), `bake-own-colours.mjs` (the
  file and the likely causes) and `scripts/_png_text.mjs` (the first eight bytes; the length).

#### Removed

- Names nothing used: `TICK_PX` (`ui/hud.js`), `sunDirection` (`propagate/body.js`), `subSolarPoint` (`scene/earth.js`), `loadedCount` (`scene/realmodels.js`), `systemById` (`scene/systems.js`),
  `ascentPath` (`propagate/ascent.js`), `disposeGlyphAtlas` (`scene/glyphatlas.js`) and `setNavigator` in `tests/test_share.mjs`.
- Three strings nothing read, in English and in every translation: `card.oftenSaidLabel`, `card.notApplicable` and `tonight.skybar.timeNoNight`.

#### Fixed

- The comment that describes `ctx.setStage` sits above it again (it had been left above the colour key).
- `resetPlaces()` in `sky/overplace.js` has a test (`tests/test_overplace.mjs`): forget, a failed load that leaves nothing behind, a load that builds the places anew.

### Data rows (planned as 1.7.14)

#### Added

- **Three more places a machine hit the Moon.** Hakuto-R Mission 1 (25 April 2023), Luna 25 (19 August 2023) and Hakuto-R Mission 2 (5 June 2025) join Beresheet as coordinates on the
  Moon list, not records: position and UTC date from NASA's NSSDCA table, a sentence from the LROC or NASA page about each. The README now says twenty-four places on the Moon.
- **Five links to the publisher's own pages.** The cards of Perseverance (Jezero), Curiosity (Gale), SOHO, Voyager 1 and Voyager 2 link to NASA's raw-image pages, SOHO's real-time
  images and "Where are Voyager 1 and 2 now?". Each row says the day it was opened and what was on the page.
- **More names that find things.** "North star" finds Polaris, "dog star" Sirius and "starlink train" the Starlink satellites; "Statio Cognitum" finds the Apollo 12 site, "Statio
  Tianchuan" Chang'e 5, "Mons Latreille" Blue Ghost 1 and "Tidbinbilla" the Canberra dish DSS-43; "FI Vir", "Gliese 447", "Gliese 1253", "Gliese 3053" and "TIC 271971130" find
  Ross 128, Wolf 1069, LHS 1140 and TOI-715. Each name was read on a public page that day.

#### Changed

- **The /sources/ page says when eight sources' terms were last read** (Launch Library 2, the NASA Exoplanet Archive, DSN Now, GDACS, Wikidata and the two SWPC sources, 4 November 2026).
  The Exoplanet Archive line now says what its acknowledgement page asks (a standard acknowledgement and a citation of Christiansen et al. 2025) and that 10.26133/NEA13 is the table's DOI.
- **Open Notify's terms address works.** `https://open-notify.org/` still answers with a certificate for another host, so the row points at the project's GitHub repository, whose LICENSE
  file is the GPL-3.0 for the code; the line still says no licence is stated for the data.

### Rockets, mission events and the 2027 meteor showers (planned as 1.7.15)

#### Added

- **Nine launchers that were drawn as "a small commercial launcher" or as the generic rocket now have a row of their own, each from one page
  read on 2026-11-04.** Orbex Prime (19 m, 1.45 m), Skyrora XL (22.7 m, 2.2 m), RFA One (30 m, 2 m), Latitude's Zephyr (30 m, 2 m), Nebula-1
  (30.2 m, a 3.35 m first stage under a 2.25 m second), Maia (50 m, 3.5 m), Miura 5 (35.7 m, 2.0 m), Epsilon S (27.2 m, 2.5 m) and SSLV (34 m,
  2 m). A fairing diameter, a livery or a leg count that the page does not give is left out. Epsilon S and SSLV count one first-stage solid
  motor, which their infoboxes name without a count, and say `inferred`; Miura 5 uses five engines (its page contradicts itself, and
  a second page says five) and says where the heights differ. The last-resort row no longer lists the four small launchers among those with no
  source. `tests/test_contract.mjs` asks for a made-up Orbex vehicle to show a launch drawn by provider, since Orbex Prime has its own row now.
- **Nine events on the NEAR Shoemaker, Stardust and Deep Impact timelines**, each with the date (and time, where the page gives one) read on the
  NSSDCA page the mission cites: NEAR past Mathilde (27 June 1997, 12:56 UT), its Earth swingby (23 January 1998, 07:23 UT) and its first pass of
  Eros (23 December 1998, 18:41 UT); Stardust past Earth on 15 January 2001 and 14 January 2009; Deep Impact past Earth and the Moon on 31 December
  2007, 29 December 2008 and 27 June 2010. The Eros orbit insertion now carries its time, 14 February 2000, 15:33 UT. The Stardust and Deep
  Impact Earth flybys name no world: their path files hold no Earth-centred window on those days.
- **Six more sky-event pages for 2027: the Lyrids (23 April), Eta Aquariids (6 May), Perseids (13 August), Orionids (22 October), Leonids (18
  November) and Geminids (14 December).** Each has the day and hour of the maximum from the International Meteor Organization's 2027 calendar,
  the Moon's lit fraction computed for that hour, and a link into the sky then. `tests/test_seo_pages.py` now asks for at least six events
  instead of exactly six.

### Spacing, focus and reduced motion (planned as 1.7.16)

#### Changed

- **Thirteen spacing values moved onto the 4 px grid.** The loading screen's orbit sits 24 px above the title (was 22), the dot before a
  label's name is 4 px from it (5), the copied-link toast is padded 8 px above and below (10), the on-map tag is padded 4 px at the foot (5)
  with 8 px between its glyph and its name (6) and 4 px either side of the dot between its readouts (6), the off-screen chevron's gap is 4 px
  (6) and its padding 4 12 4 8 (3 10 3 6; it is still 28 px tall), and the Explore panel's collapse button is nudged up 4 px (6). The count of
  off-grid values the guide-rails test holds went from 17 to 5.
- **The loading screen's three lines and the far-places rows' spoken names are in `copy/en.js`**, where a translator finds them: `app.bootSky`,
  `bootEarth` and `bootCatalogues`, and `ladder.rowName` and `rowNameLoading` as templates (the two drafts that had the old
  `ladder.notLoaded` carry the same words in the new keys). The words and what is read aloud are unchanged.
- **The postcard reads its colours from the page's tokens.** `ui/printcompose.js` no longer writes the palette again as canvas literals: it
  takes them from `pageColours()` in `ui/postcard.js` (now exported, with `ember` and `glass` added; the palette's own values are the fallback
  when there is no page). The printed postcard is the same.
- **The press page's two borders say `var(--sr-line)`**, not a fallback hex that never applied, and the accuracy page's "measured" and
  "modelled" badges take two named tokens (`--sr-badge-measured`, `--sr-badge-modelled`) in `css/static.css` instead of two hex colours in a rule.

#### Fixed

- **A trip card no longer says nobody has travelled further than the Moon.** In "From your roof to the edge" the Moon's card now says only a few
  people have gone further, swinging round the far side of the Moon, as the Artemis II card does; the source (NASA's page on Artemis II passing
  Apollo 13's record) is in the trip's facts comment.
- **The long-press chooser is a list of buttons.** Its `listbox` and `option` roles are gone, so a screen reader meets the buttons inside it.
- **The timeline and the Tonight sky-time strip show a keyboard focus ring** (ember, drawn inside their box, which clips what is outside it).
- **With reduced motion the phone's first-visit key hint no longer slides** behind the sheet: it jumps with it, as the sheet does.
- **The press page's link preview says its size and what the picture shows** (`og:image:width`, `og:image:height`, `og:image:alt`), as the embed
  page's does.
- **The glossary has the four eclipse words** (umbra, penumbra, totality, annular) the registry had and the app lacked.

### Famous stars and measured radii (planned as 1.7.17)

#### Added

- **Eleven more famous stars have a line of their own: Alnilam, Alnitak and Mintaka (Orion's Belt), Bellatrix and Saiph (Orion), Dubhe, Sadr, Alphard, Hamal, Shaula and Mirfak.**
  Each is a row in `registry/stars-notable.yaml` with one sentence of at most 160 characters, every claim read on the Wikipedia page the row cites
  on 2026-11-04, and no distance or magnitude (the card prints those from the catalogue). Regulus, Canopus, Kochab, Rasalhague and Alioth are not here.
- **Seven famous stars carry a measured radius, so their cards say "measured" instead of "estimated": Vega, Altair, Aldebaran, Pollux, Fomalhaut, Polaris and Tau Ceti.**
  Each row cites the arXiv page of the paper and quotes the sentence the number was taken from: Vega's and Altair's are equatorial radii (both spin fast), Polaris's is
  a mean (it pulses), and Pollux's is the radius Hatzes et al. derive from an interferometric diameter of Nordgren et al. Fomalhaut also carries the paper's temperature. Antares has no
  radius with an error bar in any paper read, so it keeps the colour-index estimate.
- **Two more fact sheets among the extremes: VY Canis Majoris and R136a1.** Positions, distances, masses and magnitudes are the Wikipedia infobox values read on 2026-11-04;
  VY Canis Majoris pulses between magnitude 6.5 and 9.6 and the row keeps the infobox's V magnitude of 7.95, and R136a1's distance is the Large Magellanic Cloud's, as its article says.
  The fact-sheet count in `tests/test_exotics.mjs` and `tests/test_a45.mjs` is now 25, and the measured-radius count in `tests/test_starsnotable.mjs` is 18.

### Star-brightness and deep-space checks (planned as 1.7.18)

#### Added

- **The boot timeline is also run as a phone.** The CI screenshots job (`screens.yml`) already wrote `boot-timeline.json` for a desktop window; it
  now boots the same tree a second time at 390 by 844 with touch (`scripts/boot-timeline.mjs --mobile`) and uploads `boot-timeline-phone.json` beside
  it: first paint, the main module, layers ready, every long task and the total blocking time. It still only reports; the two budget rows are not
  gated until someone has read the first runner numbers. (internal #528)
- **Tests that hold the stars' order.** `tests/test_star_magnitude.mjs` holds, on the real `stars3d.bin` and the real functions, that a brighter
  nearby star is never drawn smaller or fainter (the sky's curve and the 3D draw's, whose arithmetic it pins), that the catalogue's apparent
  magnitude agrees with its absolute magnitude and distance for the 921 drawn stars within 100 ly, that on the stellar rung doubling the
  distance costs 5 log10 2 magnitudes, that the Eye, Camera and Deep exposures only ever let more stars through, and that a cooler star
  (higher B-V) is never bluer in the colour its sprite is given. `magToSize` and `magToAlpha` in `scene/starfield.js` are exported for it; nothing
  else about them changed. (internal #818)
- **A reduced-motion regression for the deep sky.** `tests/test_deep_reduced_motion.mjs` runs the real deep-sky coordinator with the real Helix
  hero and an LMC holder for ten simulated minutes: with the preference off the gas's time uniform moves (the control), with it on it stays at 0.
  It also fails if a file in `scene/deep/` gains a time uniform without reading `reduced`, and holds that the camera rig's constant drift refuses
  with 'reduced-motion' and leaves the camera where it was. (internal #836)
- **A gate on drawing the cosmic web.** `tests/test_cosmic_web_gate.mjs` holds that, while nothing draws it, the class says so and credits no
  survey; and that the day a renderer is listed under COSMIC_WEB the class note must say what DESI DR1 is and is not (its licence, the part of the
  sky it covers as a footprint, that the rest was not observed), name the observed and the simulated styles apart with a legend, and that
  `CREDITS.md` carries the survey. (internal #826, #828)

#### Not yet

- **No DESI wedge and no simulated filaments are drawn.** The gate above is the check; the data, the renderer and the looks at 1600 and 390 are
  still to build, so internal #826 and #828 stay open.

### Cache, phone menu and sitemap checks (planned as 1.7.19)

#### Changed

- **The astronomical unit is written AU everywhere a visitor reads a distance** (public #1234). After #1217 made the star-system cards say AU,
  the sentence under an object ("is 2.31 AU (346 million km) from the Earth right now"), the object and star-system pages a search engine
  reads, the sample cards (Gonggong, 3I/ATLAS, Lucy), the oddities, the Helix, Dumbbell and Ring Nebula cards and four Lab pages still said
  "au". A test now reads the files a visitor sees and refuses "au", "a.u." and "AUs". Other languages keep their own abbreviation.
- **A way to report a wrong phrase in a translation** (public #1269). The French, German, Portuguese and the other drafts have no native
  reader yet; `.github/ISSUE_TEMPLATE/mistranslation.yml` is a form for one wrong phrase (language, what it says, what a person would
  say, where), linked from the README, CONTRIBUTING and docs/TRANSLATING.md. The aurora-forecast link on the Earth card was opened again
  (NOAA SWPC's page for the OVATION model, which is the model the in-app aurora layer draws too) and its record in `registry/links.yaml`
  says so (public #1232).

#### Fixed

- **A reply of the wrong shape no longer replaces the data the browser holds, and a read of our own saved files can no longer hang** (public #1304).
  A publisher's error page that is valid JSON (`{"error": "rate limited"}`), a number, a string, or rows without the fields the parser reads
  used to be kept as the new copy of a feed; now each json feed is checked against the least its consumer needs (`shape` in
  `site/js/data/sources.js`: the CelesTrak feeds, Launch Library, the people in space, GDACS, EONET, JPL's tables, the Kp forecast; the
  others must at least be an object or a list) before it can replace the copy, from the publisher and from our own saved file. The manifest,
  a saved file and its column twin are read within 20 seconds, as a publisher's reply already was; before, a hung one held the page until
  the browser gave up and the publisher behind it was not asked.

#### Added

- **Five new checks, no change to what a visitor sees** (public #1271, #1304, #1322, #555). Every trip of `registry/tours.yaml` is its own URL
  in `sitemap.xml`, once, with a page of its own H1 and description. A read of the hourly copy that never answers, comes back empty, is cut off
  or is not data, or is data of the wrong shape, leaves the copy the browser holds as it was, with its own time, marked old, with the reason, from the publisher and from our
  own file (`tests/test_cache_keeps_last_good.mjs`). `scripts/check-phone-menu.mjs` opens a moon, a landing site and a long name at 320 and
  390 px with a trail behind them and checks that no breadcrumb overlaps the More button, none is cut at the side, and the menu opens and
  closes; it runs in the `ui` job of `screens.yml`. docs/RELEASING.md says how to run the Rich Results Test and the Schema Markup Validator
  against the live pages after a deploy (a person runs them; no account or key is made for it).

### Looks: far worlds, Spirit, the phone toast, offline maps (planned as 1.7.20)

#### Fixed

- **"Keep for offline" keeps the sharper maps a trip may ask for later.** The list was built for the texture tier the device was at when the
  button was pressed, so a trip kept on a device that was promoted a few seconds afterwards still asked for 4 k maps the cache did not hold,
  and the Earth's and the Milky Way's own maps were in no trip's list at all. It now takes the highest tier the visit may reach (the device's
  ceiling while Auto still promotes, the chosen quality's own tier otherwise) and the maps the page fetches whatever the stop (the Earth's day
  for the clock's month, night, water and relief, and the Milky Way). `keptTier()` in `ui/keeptrip.js`, held by `tests/test_keeptrip.mjs` for
  `moon-landings`. (internal #564)
- **Spirit's line on Mars can be seen from where its site is arrived at.** The fade of a traverse (whole inside 120 km, none past 320 km) left
  Spirit's 7.07 km line at 0.3 % from the 309 km the arrival pose stands from it, and a thin gold line on Mars's rust ground was lost even
  where it was drawn. A line shorter than 15 km now has the fade's distances stretched by 15 km over its length (at most 2.5 times) and its
  ribbon widened up to 2.2 times, with a dark rim, as it shrinks on the screen; the Moon's two lines and Opportunity's are as they were, a
  phone (no tiles) still draws none, and a world still has one mesh a line. (internal #992)
- **The undo toast no longer lies across the sheet's tabs on a phone.** With the sheet full at 390 by 844 "Moved to Planets, Back to where you
  were" stood under the top bar, over the Earth, Planets, Stars and Tonight row; it now stands at the foot of the screen. (internal #569)

#### Changed

- **Worlds too small to show a facet are drawn with a 16 by 12 sphere.** Thirty-one worlds of 6 016 triangles each were 190 000 of the
  triangles of every deep stop, where each is a dot under two pixels wide; below 0.4 % of half the view's height (a disc 1.8 px in radius at 900
  px) a world now wears a sphere whose facets sag 0.04 px, and the 64 by 48 one again from there up. The most a stop of the two trips to the edge
  draws fell from 254 694 to 84 774 triangles at 1600 by 900 (from 254 310 to 84 390 at 390 by 844), with the stops looking the same. The row
  `triangles_per_stop` goes from 270 100 to 100 000. (internal #994)

#### Added

- **Three look probes.** `r1720-mars` (Spirit's and Opportunity's traverses from the app's arrival pose and three heights, each with the line
  and the rover hidden), `r1720-tris` (a census of the triangles of a trip's stops by group, beside the renderer's own count) and `r1720-owed`
  (the sunspot close-up, the 'Following Saturn' line, Earth events from the copy, the dark-sky stop, names in the Earth frame and the undo toast
  over the sheet's tabs), in `tests/probes/look/`, documented in `tools/README.md`. (internal #565, #566, #569, #992, #994)

### Proof: GPU frame time and hero checks (planned as 1.7.21)

#### Added

- **Proof tools for the deep-space heroes, for contributors and reviewers; nothing a visitor sees changes.** `sr.perf.stats()` carries `gpuTime`, the GPU's own
  time for the frame's `render()` from a timer query (`EXT_disjoint_timer_query_webgl2`, one query in flight, read a frame or more later; it says
  `supported: false` and why where the browser has none, as headless Chrome on SwiftShader usually does). It draws nothing and holds no render target, so a
  deep-space effect's cost is the difference of `gpuTime.p50Ms` between its BEFORE and AFTER pictures. `sr.perf.whenIdle()` is the asset-idle signal a
  probe awaits before a picture: it names what the scene still waits for (the slider's photographs, the deep sky's heroes, the sharper maps being swapped in,
  map tiles in flight or wanted). `tools/hero-clips.mjs` films a 5 to 10 second clip of a hero's arrival on `render-trip.mjs`'s film clock (pictures, a row a
  frame, and the pops, flickers and jumps found; `ffmpeg` joins them only if it is on the PATH). `tests/test_hero_cycles.mjs` visits every shipped hero ten
  times through the real coordinator and checks that each departure gives the scene graph back, and the `hero-cycles` look probe does the same on a real GL
  with `renderer.info.memory`. The heroes probe writes the GPU time and the idle answer beside each picture. (internal #832, #834, #779)

#### Changed

- **Under `?look=1` the drift's walk, its dwell times and the meteors draw from a fixed seed**, as the wind, the currents and the weather's flashes already did,
  so two runs of a tool photograph the same. The seed moved from `scene/wind.js` to `scene/lookrandom.js`, which the wind still re-exports; a visitor's
  `Math.random` is unchanged. (internal #779)

### Apollo 11: the Eagle has landed (planned as 1.7.22)

#### Added

- **The Apollo 11 Moment plays the landing call.** With sound on, "Houston, Tranquility Base here. The Eagle has landed." is heard at 102:45:40,
  the second of the "landed" caption: NASA's recording (the Wikimedia Commons file "Apollo 11 Eagle Has Landed.mp3", public domain), a 24 kB
  mono AAC cut by `ffmpeg` from the 5.4-second MP3 and fetched only when the Moment reaches that second. Its credit is in `CREDITS.md` section 9,
  `registry/audio.yaml` and the Moment's own sources, in all ten languages. The 1202 alarms and the launch stay captions: Commons holds no
  recording of either, and the Apollo Flight Journal's audio files did not load.

### Craft: PSLV PS4 and BeiDou-3 (planned as 1.7.23)

#### Added

- **The PSLV fourth stage and BeiDou-3's IGSO and GEO craft have models of their own, from a second hunt for sources over the 14 craft held back since 1.4.0.** Of the 14 (public #996, #1095, #1120,
  #1144, #1153, #1157, #1158, #1159, #1161, #1162, #1163, #1168, #1170 and #1171), two had a source that was not there before; the other twelve still have none and each issue says what was searched
  and found. No agency publishes a mesh of any of them (`scripts/check-model-sources.py` and NASA's 3D Resources index: none), so both are built in code from published dimensions and pictures read
  for the layout; no mesh and no picture is in a file.
  - **PSLV R/B** (`pslv-ps4.glb`, 94 kB, 12 800 triangles; also PSLV R/B(1)): the 1.4.0 build of this stage was held because ISRO's photographs seemed to disagree on where its platform sits. They do not:
    the gold barrel and the big dark nozzle of that build are the THIRD stage (its Kevlar case; 'PS3' is written on the nozzle), which hangs under the fourth in five ISRO photographs on Commons
    (GODL-India, 2008 to 2023). The model is rebuilt as the stage that stands on it: the black ribbed skirt, the white ring 2.8 m across, the open ring of struts with four gold helium spheres, the
    equipment platform with its black and gold boxes and harness, and the 1.34 m stainless tank with its domed top and adapter ring, with the two 7.4 kN engines under it. Tank width and length are
    the numbers 1.4.0 quoted from ISRO's mission brief; the skirt, ring and struts are read off the photographs against the 2.0 m third stage and the PSLV's 2.8 m diameter; the engines are in no picture.
  - **BeiDou-3 IGSO** (`beidou-3-igso.glb`, 110 kB, 13 806 triangles): CAST's DFH-3B bus as the China Satellite Navigation Office's metadata gives it, 2.098 x 2.358 m across and 3.602 m long with 17.7 m2
    of cells a wing, as an open-access paper quotes it with CSNO's own rendering of the craft on orbit (CC BY 4.0): a gold box with a round array on its Earth deck, a white panel on its Sun face, a
    hexagonal lattice reflector on a boom and two white dishes, all four looking at the Earth, and two wings of three panels. The three IGSO craft (BEIDOU-3 IGSO-1 to -3) wear it as themselves; the four
    geostationary craft (G1 to G4) have the same bus size in Springer's table but no layout was opened, so they wear it as "the kind of thing". BeiDou-2's craft are another bus (DFH-3A) and keep what they had.
    The sources, what was cited and what was estimated are in `registry/models.yaml` and `CREDITS.md` 3y and 3z.

#### Not yet

- **Twelve of the 14 held craft stay held**: Fengyun-3 and -4 (one mockup photograph and a rendering of each, no layout or, for -4, size), DMSP Block 5D-3 and Milstar (paintings only; the satellite is in
  its shipping container in every photograph), Oceansat-2 (no picture of the satellite), ORBCOMM OG2 and Qianfan (no picture of either), and the Zenit-2, Blok E, Tsyklon-3, Blok DM, Long March 4 and
  Breeze-M stages (no photograph of flight hardware). Public #1172, the tracker for the second hundred, stays open for them.
- **BeiDou-3's hexagonal reflector and dishes are drawn at the sizes the paper assumes** (a hexagon of side 2.358 m, dishes 1.0 m across): CSNO does not publish them, and the museum mockups agree. Where the
  Earth is, the reflector boom and the dishes' places are read off one rendering and two mockups. The PSLV skirt's height and whether it stays with the stage in orbit are not stated by any page opened.
  No model has been seen by a person who knows the craft; the pictures in the pull request are the first look.

### Exoplanets, orbits and star radii (planned as 1.7.24)

#### Added

- **Eight more nearby stars with planets can be flown into: Barnard's Star, Tau Ceti, Epsilon Eridani, Gliese 887, Gliese 581, Gliese 876, Luyten's Star and GJ 1061.**
  They are hosts in `registry/systems-list.yaml`, so every number is the NASA Exoplanet Archive's, read on 2026-11-04 (the list is a choice, not data); there are now 50
  generated systems and 127 planets beside TRAPPIST-1. Gliese 887, Gliese 876, Luyten's Star and GJ 1061 sit in "Planets near the habitable zone" because a planet
  lies inside or at the edge of the band the build computes; the other four have none there, and the card says nothing about habitability for them.
- **Six more famous stars carry a measured radius: Canopus, Achernar, Regulus, Algol, Castor and Upsilon Andromedae.** Each row cites the arXiv page of the paper, read on
  2026-11-04, and quotes the sentence or table row the number was taken from: Canopus 73.2 ± 3.9 (Domiciano de Souza et al. 2021), Achernar's equatorial 12.0 ± 0.4
  (2003), Regulus's equatorial 4.16 ± 0.08 (McAlister et al. 2005), Algol A 2.73 ± 0.20 (Baron et al. 2012), Castor Aa 2.089 ± 0.005 (Torres et al. 2022) and
  Upsilon Andromedae 1.70 ± 0.02 (Ligi et al. 2012). Achernar and Regulus spin fast and are flattened, so the equatorial radius is the one drawn, as for Vega and Altair.
  Antares and Spica were read and not used: the paper read gives Antares a radius of 680 Suns with no error bar, and Spica's radii come from spectroscopic modelling, not a
  diameter. No paper with a radius and its error was found for the other stars still on the colour-index estimate.
  `CREDITS.md` §3d-4 lists the papers.

#### Changed

- **A planet's orbit takes one paper's numbers when the composite table disagrees with itself.** The Archive's composite table fills each column from whichever paper had it, so
  a planet's distance, period and star's mass can come from three papers that disagree (25 of 99 orbits did on 2026-10-08). `scripts/build-exoplanets.py` now also pulls the
  Archive's `ps` table for the listed hosts into `registry/systems-sets.csv` (the Kepler pipeline's KOI tables left out: they are catalogues), and
  `scripts/build-systems.py` picks the star's mass with which most planets keep a distance the Archive gives within Kepler's 5 %, then the newest paper's set for each planet that
  needs one; the paper is named (`a_ref`, and `mass_ref` for a star). The idea in internal #474 was to read `default_flag = 1`; measured 2026-11-04, none of the 26 planets that
  failed the check passes on its default row, and other papers' rows pass for 23 of them. Orbits computed from the period fall from 26 to 7. WASP-17 b is at 0.0515 au around a
  1.31-Sun star (the composite row had 2.28), HD 209458, GJ 1132, Beta Pictoris, Kepler-69, Kepler-90 and PDS 70 change star mass the same way, each with its paper named.
  The weekly refresh workflow commits the new file with the others.

#### Not changed

- **Standard magnitudes of satellites: nothing adopted** (internal #391). GCAT is CC BY 4.0 (redistribution allowed with a citation) but has no magnitude column; SatNOGS DB
  data is CC BY-SA 4.0, its public satellite record has no magnitude, and its optical observations need an account. `CREDITS.md` §3d-5 holds the sentences read.

## [1.7.9] - 2026-11-03

### Added

- **Curiosity's entry, descent and landing, 6 August 2012, as a Moment: the seven minutes.** From 30 seconds before the Martian air to the descent
  stage's crash, on JPL's own clock (entry at 05:10:45.7 UTC, the parachute at 05:15:04.9, the heat shield at 05:15:24.6, the rover let go of
  the stage at 05:17:38.6, touchdown at 05:17:57.3, 431.6 s after the entry; the signal reached the Earth 13 min 48 s later). The heights
  and speeds are NASA's press kit's typical case: the entry at 131 km over the landing site's ground at 5.9 km/s, the parachute at 11 km and 405
  m/s, the heat shield off at 8 km and 125 m/s, the back shell off at 1.6 km and 80 m/s with the eight landing engines lit, the rover let go at about 20
  m, 7.6 m of bridle, touchdown at about 0.75 m/s, the stage coming down some 650 m away. Between them the path is ours and says so: a point mass
  on a round Mars that the generator searches (an entry angle and a lift) until it is at the published height and speed at the published second
  (it finds 15.2 degrees, the figure the mission reports, and a peak deceleration of 9.7 g at 85 s, where the press kit has about +90 s); the
  heading is ours; the back shell's drift, the heat shield's fall and the stage's flyaway are illustrative. The closing caption quotes "Touchdown
  confirmed. We're safe on Mars!" (Allen Chen, JPL). No sound plays (no recording of the room has a clear free licence).
- **New Horizons at Pluto, 14 July 2015, as a Moment: from six hours out to forty minutes after.** The path is JPL Horizons' (the repository's
  own file of it, which follows JPL's track to a few kilometres), turned into Pluto's frame: 12 488 km over the surface at 13.78 km/s, the
  approach over the lit side, the craft over the night side from the pass, Pluto a crescent as it looks back, Charon about 14 minutes after Pluto
  and 29 000 km away. T-0 is the second Horizons has the craft nearest Pluto, 11:48:29 UT (read again through Horizons' API on 3 November: its range
  rate changes sign between 11:48 and 11:49); NASA's timetable has the closest approach at 11:49:57 UTC, 88 seconds later, and the captions give both and
  say the two are not reconciled. Charon is drawn above longitude 0 on Pluto's equator at 19 591 km (the two keep one face to each other): ours. The
  "phone home" signal at 00:53 UTC on 15 July closes it. Pluto's thin haze is not drawn: only the planet's rim glows.
- **Another world for the Moments engine.** A moment may say `world: "mars"` or `"pluto"`: `moments/trajectory.js` `setWorld` turns the radius, the
  pull, the rotation and the scale height the paths and the falling parts read into that world's, and `moments/world.js` gives the frame (the
  pole and the prime meridian from astronomy-engine's `RotationAxis`, the IAU report's elements) and the Sun seen from it. The stage draws that
  world's map, a butterscotch sky and rust-and-pebble ground on Mars (the Sun is 36 degrees up at touchdown, mid-afternoon at Gale as the press kit
  says), no sky and a blue rim on Pluto, and Charon in the Moon's place. A vectors path may be in `world` frame; a vehicle may say `marker: false`;
  the new effect `tether` draws a cord from each of several points on one vehicle to the matching points on another (Curiosity's bridle). docs/MOMENTS.md.
- **The aeroshell and the descent stage of the Mars Science Laboratory, built from NASA's numbers and photographs** (`msl-entry`: the 4.5 m heat
  shield of charcoal tiles and the white back shell with its plugs, hatch and parachute canister, 6 236 triangles; `msl-descent-stage`: the beam frame
  with six gold tanks, four pods of two landing engines, the mast and the rover's struts, 7 798 triangles), in `tools/msl-builder/` on the Vostok builder's
  part library. NASA publishes no model of either (NASA 3D Resources and science.nasa.gov, read 3 November: the rover and InSight's cruise stage and lander
  only); the rover is NASA's own Curiosity model, as before. Each row says what was cited and what was read off a photograph (no drawing with dimensions
  of the back shell or the stage was found: illustrative to about ten per cent).
- **Both are on the shelf**, with "Replay this moment" on Gale crater's card (Curiosity), on Pluto's and Charon's and on New Horizons'; the card words are in
  es, fr, de and pt (machine-drafted) and in English in the six newer languages. The shelf's note no longer counts the stories.
- Two look probes, `moments-curiosity` and `moments-newhorizons`.
- **Their shelf pictures**: the sky crane lowering the rover (second 420) and the probe passing a lit Pluto (second -12), rendered by the app with `tools/moment-pictures.probe.js`.

### Changed

- The foot line of a Moment names what it draws on a Mars moment (`groundNoteMars`), and the "drawn" sentence names parachutes and the glow of an entry.

### Not done

- **The cruise stage** (let go ten minutes before the entry, so it is before the first frame), **the two tungsten ballast drops and the back shell's thruster
  firings** are in the captions and not drawn. The rover is drawn with its wheels down all the way (NASA's model is one pose: the real wheels folded until
  just before touchdown). The parachute is a drawn canopy of 16 m on lines of 50 m, not NASA's colours or its gores' pattern.
- **The 88 seconds** between Horizons' and NASA's times for New Horizons' closest approach are not explained here.
- **Words**: the two stories' words are English until a translator has them; only the shelf's cards are translated.
## [1.7.8] - 2026-11-03

### Added

- **Four Earth-observation and navigation satellites have a model of their own: Pleiades 1A and 1B, SPOT 6 and 7, the SkySat C series and
  BeiDou-3 MEO.** Each was the generic satellite shape; each is now built in code from published dimensions and from pictures read for the
  layout, by NORAD number, and its card says "shape built from published dimensions and pictures; details simplified". No agency publishes a
  mesh of any of them (NASA's 3D Resources has none, and Airbus, CNES and Planet publish none), so no mesh and no picture is in a file.
  **Pleiades** (`pleiades.glb`, 146 kB): the gold-blanketed hexagonal bus with the white baffle and bore of the 65 cm telescope on its Earth
  face, three star trackers, the X-band horn and the three 2.3 by 1.0 m arrays at 120 degrees (Pleiades Neo is another bus and keeps the
  generic shape). **SPOT 6 and 7** (`spot67.glb`, 104 kB): the gold box with the two NAOMI telescope baffles side by side on the Earth face,
  the propulsion dome, the Isoflux dish and three flat panels standing off the body. **SkySat C series** (`skysat.glb`, 105 kB): the 60 by 60 by
  95 cm cuboid with cells on its four side faces, the aperture ring and secondary mirror, the cover that opens out as a flap carrying the dish,
  the thruster band; the prototypes SkySat-A and B are shorter and keep the generic shape. **BeiDou-3 MEO** (`beidou-3-meo.glb`, 91 kB): CAST's
  type, a box with the round L-band array, the retroreflector and the inter-satellite-link array on its Earth block and two wings 15.5 m across;
  the 12 craft confirmed as CAST's wear it as themselves and the other 16 wear it as "the kind of thing" (SECM built a smaller type). Each is 9 700
  to 17 300 triangles, loaded only when its craft is selected. The sources, what was cited and what was estimated are in `registry/models.yaml`
  and `CREDITS.md` §3u to §3x.

### Not yet

- **Sizes and panel layouts are partly estimates, and the rows say which**: Pleiades' bus (eoPortal gives the arrays and the telescope, not the
  bus), how SPOT's three panels stand, the SkySat flap and dish, and the BeiDou wing panels. Cell grids are coarse. No model has been seen by a
  person who knows the craft; the pictures in the pull request are the first look.
- **Pleiades Neo and the radar pair (COSMO-SkyMed, RADARSAT-2) are not built in this release.**
## [1.7.7] - 2026-11-03

### Added

- **Moments: Hubble's release from Discovery and the first Falcon 9 landing.** Two new stories on the Moments shelf, each on its own mission clock with the published times and every
  other number marked as ours.
  - *Hubble's release* (STS-31, 25 April 1990): Discovery in a 613 km orbit with its bay open; the Canadarm snares the telescope's grapple fixture, lifts it out of its berth, and the
    arrays unroll (the first comes out whole; the second stops part-way, is freed hours later, and finishes), the antenna booms spring out, the arm swings the telescope upright over
    the bay, and at 19:38 UTC the end effector lets go. Discovery's thruster pulses take it backwards. The release, and the launch it counts from, are the published clock (Jonathan's
    Space Report no. 36, America Space, NASA's press kit and archive page); the clocks of the grapple, the lift, the unrolling, the stop and the freeing, where over the Earth the shuttle
    is (chosen to be in sunlight) and the arm's joints are ours, and the Moment says so. The arm holds the telescope at every second (a test checks the end effector against the grapple
    fixture to 0.2 m). New models built in code from published dimensions: the telescope as it was in 1990 (aperture door shut, the golden-yellow first arrays and the antenna booms as
    parts), the Canadarm with the telescope's berth. Replay on the card of Launch Complex 39B and of the Hubble Space Telescope.
  - *The first Falcon 9 landing* (flight 20, ORBCOMM OG2 Mission 2, lift-off 01:29:00 UTC on 22 December 2015): from Space Launch Complex 40 to Landing Zone 1, with the event times of
    SpaceX's press kit and of the reconstruction of the webcast (main engine cut-off at T+2:23 at 75 km and 1.67 km/s, separation, the second stage and the fairing, the boostback from
    T+3:47, the entry burn from T+8:01 to T+8:21, the landing burn from T+9:11, touchdown at T+9:44, 01:38:44 UTC). The first stage is flown between those by a point-mass simulation
    (a boostback found by search, a landing burn that is a guidance to rest on the pad at the published second); its heights and speeds, the length of the boostback and the clocks of
    the grid fins and landing legs are ours and said so. A night launch, so the rocket is drawn in a lamp of ours. New models: the first stage (nine engines, four legs and four grid
    fins as parts) and the second stage with its two fairing halves. New places: SpaceX's pad (Space Launch Complex 40) and Landing Zone 1, each with the Replay row, and the zone drawn
    as the 86 m round pad with its X.
  - **The Falcon 9 replay is reusable** (internal #867): `tools/moments-build/falcon9-flight.mjs` makes a whole Falcon 9 launch and landing from a flight record (the pad, the landing
    place, the published event times, MECO's height and speed); another flight is a record, its words and a test block (docs/MOMENTS.md, "A Falcon 9 flight").
- **The Moments engine moves parts and riders.** A part event `pose` (keyframes that scale, turn and move a part about a point: arrays unrolling, an arm bending, grid fins and legs
  swinging out), `rideOn.keys` (a rider moving about its host: the telescope on the arm), a shot's `lookAt` (a point in the vehicle's own axes) and a moment's `floodlit` (a lamp on the
  vehicle at every height, a little lift on the ground, for a flight in the dark); site/js/moments/pose.js, tested without a browser. The ground can be a round landing pad
  (`ground.pad: "landing"`).

### Changed

- **The Moments shelf looks and behaves like the trips.** A picture under every Moment card, the story's own frame at its most telling second (`site/images/moments/<id>.webp`, 640 x 360, within the
  trip pictures' budget), fetched lazily and only after the first visit has settled, as the trips' are (`ui/trippics.js` now serves both; the card's hue is the fallback tint). The shelf shows four
  Moments, then "All {n} moments" / "Fewer moments" on the same button as the trips (Spanish, French, German and Portuguese translated; the other languages show it in English). Each shelf
  row names its picture second (`picture` in `site/js/moments/shelf.js`); a story added later is rendered by `tools/moment-pictures.probe.js` and `scripts/build_trip_thumbs.py --moments`,
  and `build_trip_thumbs.py --check` refuses a shelf story without its picture.
- The STS-1 Moment's open bay no longer shows the DFI pallet in every flight: it is a part of its own in `shuttle-orbiter.glb`, shown with STS-1's open doors and left out of STS-31's.
- The shelf's note no longer counts the missions.
## [1.7.6] - 2026-11-03

### Added

- **Debris and spent rocket bodies placed by their own element sets** (A9, internal #1069). The debris view drew every piece at a made-up
  place along its orbit's real height and tilt, because SATCAT gives an orbit's shape and not where on it a piece is. CelesTrak does publish
  element sets for most of them (`gp.php?NAME=DEB` and `NAME=R/B`: 10 245 and 2 192 answers on 2026-11-03), so 12 403 of the layer's
  14 603 dots now sit where SGP4 puts them, as the active satellites do, `measured` within seven days of the element set's epoch and `inferred`
  after it. The other 2 200 have no published element set and stay illustrative, and the view's lines say how many are which. The tiles are
  built once a day by the harvester, 905 kB for the set (608 kB of tiles; gzip 580 kB with the pick index and the names) against the 6.8 MB
  catalogue the view already reads, and are fetched only when the debris layer loads (`harvest/tracked.py`, `site/js/data/tracked.js`,
  `tests/test_tracked.mjs`). The elements keep SGP4's own precision: 142 real element sets, propagated from CelesTrak's numbers and from the
  tile's, agree to under 0.3 m for a week. Not here: the working payloads are drawn from the active catalogue as before, and the dead ones
  have no public query that selects them by type, so "all 34 800" is not reached; decayed objects are not in any GP answer.
- **A1 tiles: streamed point-cloud tile sets** (internal #1059), the base the asteroids, the events and the structure catalogues sit on. A set
  is a catalogue cut by rank (brightness or size) into levels and by band or HEALPix cell into tiles of quantised columns, with a pick index
  from catalogue id to tile and row and a names file (`harvest/tilepack.py`, `site/js/data/tilecloud.js`; the format is in the first lines of
  the first). The page fetches `set.json` and then the tiles a view asks for, level 0 first; **under the frame latch only level 0 is drawn,
  and on a connection that saves data none**. A tile carries its set's build stamp, so a CDN that still holds yesterday's tile costs one
  refetch and never a wrong picture. `tests/test_tilecloud.py` and `tests/test_tilecloud.mjs` hold the two halves to the same bytes,
  and the HEALPix cells to `sky/startiles.js`.
- **The harvester's daily slow-job queue** (`harvest/slowjobs.py`). After the hourly sources, jobs that cut a catalogue into tiles run when
  their set is a day old, oldest first, while the run has time (a job is not started without 100 s left); the last good set stays when a build
  fails or has under 80 % of the last one's objects; `set.json` is written last. `python3 -m harvest --dest DIR --slow-only [ID]` runs it by
  hand, `--with-slow-jobs` adds it to a run (the Lambda always does, and `scripts/refresh-snapshots.sh` asks for it; without the flag a run in
  which nothing is due still touches no network). CelesTrak is asked once a day for each of the two queries, never retried
  and not asked the second after a non-200 answer, as its usage policy asks (CREDITS.md 4.1).
- A look probe, `r177-tracked`, and the `look` workflow's step that serves it the tracked set.

### Changed

- The debris view says how many of the dots are where their element sets put them, and its closing line says the places are illustrative
  only for those that have none (the two lines are in all ten languages).

### Not done

- **A12 surface names** (internal #1072) is not started. The source is settled (the USGS Gazetteer's point files, public domain, with each
  feature's centre, diameter and type: Mars 2 052 names, read 2026-11-03), and what is missing is a name overlay: `ui/labels.js` is capped at
  eight names by the design rule, so a name-by-zoom layer needs a design of its own against the UI guide.
- **A2 planetary nebulae** (internal #1060) stays at OpenNGC's 130. HASH, the source the issue names, is behind a registration and states no
  licence for reuse (`scripts/build_deep_catalogue.py` records this), so it cannot be redistributed. Wikidata (CC0) has 10 793 items of the class
  but most are bulk imports with no name, and no source was chosen for them.
- Not touched: A7 asteroids, A10 events, A11 structure (all three can now be built on the tiles), pass brightness (#391), star radii (#412),
  star-system orbits (#474), more star systems (P#556).
## [1.7.5] - 2026-11-03

### Added

- **Four astronomy satellites have a model of their own: CHEOPS, Insight-HXMT, SVOM and the Einstein Probe.** Each was the generic
  space telescope or the plain satellite shape; each is now built in code from published dimensions and from pictures read for the layout,
  by NORAD number, and its card says "shape built from published dimensions and pictures; details simplified". No agency publishes a mesh
  of any of them (NASA's 3D Resources and science.nasa.gov/3d-resources have none; ESA's terms forbid derivatives), so no mesh and no picture
  is in a file. **CHEOPS** (`cheops.glb`, 114 kB): the hexagonal platform on its launcher ring, the 30 cm telescope behind its black baffle
  with the copper cover, two star-tracker heads, the instrument radiators, and the three-panel Sun shield with its blue cells wrapped round the
  back, at ESA's 1.55 by 1.49 by 1.4 m. **Insight-HXMT** (`hxmt.glb`, 158 kB): the gold platform, the 18 HE detector modules with their slat
  collimators, the three LE and three ME boxes, the star trackers, the sun-shielding board and two three-panel wings. **SVOM** (`svom.glb`,
  151 kB): the gold-blanketed body with ECLAIRs' coded mask, the MXT, the visible telescope, the three GRM heads tilted 30 degrees, the
  adapter ring and two wings. **Einstein Probe** (`einstein-probe.glb`, 113 kB): the twelve lobster-eye WXT modules fanned round the two FXT
  cylinders on the gold payload cabin, the bus and two three-panel wings. Each is 12 000 to 19 000 triangles, loaded only when its craft is selected.
  The sources, what was cited and what was estimated are in `registry/models.yaml` and `CREDITS.md` §3q to §3t.

### Not yet

- **The solar arrays of Insight-HXMT, SVOM and the Einstein Probe are estimates** (no page opened gives their span), and every array's cell
  grid is coarse (the bake keeps the colour of nothing smaller than about 10 cm on a craft this size); the rows say so. CHEOPS' telescope looks along
  the Sun shield's normal, so in the app it looks sideways, not away from the Earth.
- **The optical Earth-observation group** (Pleiades, SPOT, SkySat, BeiDou-3 MEO) is the next craft batch; the radar pair after it.

## [1.7.4] - 2026-11-03

### Added

- **Six small checks in CI** (`.github/workflows/ci.yml`, the `rails` job, each in under a minute and with nothing to install): `tests/test_lint.mjs`
  (a name that an import, const, let, function or class declares and its file never mentions again; 14 such names in the shipped code are gone,
  36 in build scripts and tests are listed as known and may only shrink), `tests/test_cli_usage.mjs` (36 command-line tools answer `--help`
  with a usage line and exit 0; 75 tools that read their arguments by position and say nothing are listed in `tests/cli_usage_gaps.txt`, and a
  new one fails), `tests/test_nobuild_launch.mjs` (starts the README's own `python3 -m http.server --directory site` and follows every module on the
  way to the first frame: 125 files, all 200, all JavaScript, nothing built), `tests/test_nowebgl.mjs` (calls the real `createRenderer()` with a
  canvas that refuses WebGL 2 and holds the readable page with all 31 trips), `tests/test_reduced_motion_trips.mjs` (runs the outer-solar-system
  and a-year-in-a-minute trips end to end under `prefers-reduced-motion`: no flight, no veil, the clock held still on every timed stop, and
  leaving puts it back) and `tests/test_baselines.mjs` (the deep-space baseline probe's blocks and poses all name a real scene group).
  The baselines test does not compare pictures: none is kept in the repository to compare with.
- The release zip check refuses a manifest icon that is missing, empty or outside `site/`, and compares the zip's four brand icons to the tree
  (public #1277). Every card sentence is held to 160 characters, and nine that were over are shortened (public #1286).

### Changed

- **Shader text is stripped of its comments and indentation in every served build** (internal #531). `scripts/minify_site.py` did it only when
  asked; it is now the default, with `--no-shaders` or `SR_STRIP_SHADERS=0` as the way back. 185 shader templates in 58 files go from 283 187 B to
  196 885 B of text before compression, and the boot graph of the built tree from 1 950 547 B to 1 920 102 B (30 445 B); no line holding a `${` is touched, and each template is checked to say the same GLSL.
- The README says "more than 240 spacecraft and shape models" where it said 70 (the registry holds 246), and a test now keeps the claim current.

### Not yet

- **Content-hashed file names (internal #517) and a trimmed upcoming-launches file (internal #524)** are not done: the first rewrites every path in
  the generated mirrors and wants its own browser walk, the second needs the harvester deployed and an answer on Launch Library's terms (internal #370).
- **The AVIF decision (internal #530)** is written on the issue; the maps are still WebP.

## [1.7.3] - 2026-11-03

### Added

- **Dated events for forty craft that came down on Venus, the Moon and Mars.** The cards of Venera 7 to 14 and VEGA 1 and 2 on Venus; Ranger
  7, 8 and 9 and Surveyor 1 to 7 (the signal that stopped on Surveyor 4, the hop of Surveyor 6); Luna 9, 13, 16, 20, 23 and 24, Lunokhod 1 and
  2 and Chang'e 3, 4, 5 and 6 on the Moon; Viking 1 and 2, Mars Pathfinder, Spirit, Opportunity, Phoenix, InSight and Zhurong on Mars. Each
  has three to five events (the launch, the orbit, the landing or impact, the first picture, the last signal), each with its date and, where
  the page gives one, its UTC minute, and Prev and Next move the clock to the ones that happened at the site. A launch or a flight is told
  without moving the clock. `#event=venera-13.landing` is a link. The craft are read on NASA NSSDCA's pages where they answer and on
  Wikipedia (CC BY-SA 4.0) where they do not (the Soviet and Chinese craft), and each mission says which. 135 events in a file of 50 kB that
  loads only when the card of a lander, an impact site or a landing site asks (`registry/missions-landers.yaml`,
  `site/js/data/missions-landers.js`, `scripts/gen_missions_landers_js.py`, `tests/test_missions_landers.mjs`).
- A look probe, `landers`, for Venus, the Moon, Mars and the ground patch near and far.

### Changed

- **The ground patch under a lander fades out as the camera pulls away** (public #267). A model is drawn at a steady size on the screen, so the
  patch was as wide on the screen far out as near, and from far out it showed as a grey plate on a shrinking Moon. It is now whole at the arrival
  distance and gone by the layer's nearKm, on a smoothstep. Its soft edge was also being turned opaque by the model's fade-in (the
  material was set not transparent once the fade finished, so the vertex alpha was ignored); it stays transparent now.

### Not done

- **Magellan** is not on Venus: NASA's model exists, but no page read (NSSDCA, the PDS mission catalogue, the Explorer's Guide) gives the
  orientation of its orbit (the ascending node), so a polar orbit drawn from published elements would have an invented plane, and its
  orbit changed when it braked in the air in 1993 (to 197 by 540 km, 94 minutes).
- **No lander model is new.** NASA 3D Resources and NASA Science publish the Viking lander, the Mars Exploration Rover and InSight (already
  on the map); they publish no Surveyor, Pathfinder, Sojourner or Phoenix (read 2026-11-03), which keep the models built from NASA's
  dimensions and photographs in 1.5.0. No free photograph or drawing of a Venera lander was found to build one from, so the Venus sites
  stay marks, and say so.
## [1.7.2] - 2026-11-03

### Added

- **Voskhod 2, 18 to 19 March 1965, as a Moment: the first spacewalk.** Lift-off from Site 1 at 07:00:00 UTC, the Volga inflatable
  airlock, Leonov's twelve minutes outside from 08:34:51 to 08:47:00 at the end of his 5.35 m umbilical in the Berkut suit that ballooned
  on him, his coming back in head first, the airlock let go; then, on 19 March, the automatic landing that did not take its orders, the call
  for the manual descent at 07:16 UT, retrofire by hand 46 seconds late, and the landing at 09:02:17 UT near 59.57 N 55.47 E in the taiga
  north-east of Perm, 386 km from the field. Every published time is the sources' (Wikipedia, "Voskhod 2" and "Voskhod (rocket)"; Sven
  Grahn's account, which cites General Kamanin's diary) and each caption says what is ours: when the airlock was inflated, where and when the
  manual burn was, the entry's heights, Leonov's pose (read off a frame of the film). The rocket drawn is the Vostok-K's, said in the first
  caption; the real third stage differed. No recording plays: the Soviet-era audio has no clear free licence on any page found, and the
  file says so. New models: the Voskhod 3KD spacecraft with the airlock folded and out, its umbilical and the spare retro rocket, and Leonov in
  his suit, built from the published numbers and photographs (none exists under a free licence).
- **STS-1, 12 to 14 April 1981, as a Moment: Columbia's first flight.** Lift-off from Launch Complex 39A at 12:00:04 UTC on a white external
  tank (STS-1 and STS-2 flew it painted), Max Q at 56 s, the boosters let go at 2 min 12 s at 53 km, main engine cut-off at 8 min 34 s,
  the tank 18 s later, the burns to 246 and then 274 km, the bay doors opening, the 160-second deorbit burn over the southern Indian Ocean,
  entry with its 21 minutes of blackout, the coast at Big Sur at Mach 7, the heading-alignment turn, and the touchdown at Edwards on the
  lakebed runway 23 at 18:20:57 UTC (54 h 20 m 53 s), every time the published one (Wikipedia, "STS-1", from NASA's mission documents).
  The stack is NASA's own public-domain models in parts (two boosters, the tank, and Columbia with her doors and gear), rebuilt by
  `scripts/shuttle/build-sts1.mjs`. The reconstruction's own errors are said: the entry interface comes out over the western Pacific
  where the report says the eastern, and the orbit's node and clock are nudged a few degrees and minutes over the 54 hours to meet the field.
  No recording plays: NASA's air-to-ground audio of the mission is on Wikimedia Commons as hundreds of unlabelled clips, only the first day, and
  nothing says which holds which line.
- **Columbia's bay is open from T+1:30**, with the radiator tubes on the inner faces of the doors, the sill longerons and the DFI pallet (the only thing STS-1 carried), added to the orbiter model as a part (`scripts/shuttle/add-bay-detail.mjs`); the entry's glow is a layer under the orbiter's belly, not the capsule's dome.
- **Both are on the shelf**, with "Replay this moment" on Baikonur Site 1 (now three stories, Vostok 1 first) and Launch Complex 39A (Apollo
  11, Apollo 13 and STS-1), on two new places on the map, the Voskhod 2 landing site in the taiga and Edwards' lakebed runway 23, and on the
  cards of a Voskhod rocket or spacecraft and of the Space Shuttle or Columbia.
- **The engine learned a little**: a vehicle can be tilted (`pitchDeg`, `rollDeg` in its phases, keyframed: an orbiter's 40 degrees nose-high
  entry), turned on its host (`rideOn.spin`), keep its file's own axis (`keepXZ`: a craft with an airlock to one side), and a ground can be a dry
  lakebed with a runway painted on it. docs/MOMENTS.md has the fields.

### Changed

- **Sputnik 1's pad is lit.** It was a night launch and the rocket was a silhouette under its own exhaust. A night pad (the Sun down, the camera
  in the air) now gets a lamp on the models and a little light on the ground, the same lamp the model cards offer, weaker; the first caption says
  it is ours.
- **Every small vehicle has the same floor on the screen.** The ringed marker, which marks a vehicle too small to see, now comes on below 40 px
  instead of 7, is 44 px across and has a dark ring round the gold one, so Sputnik 1 over the Earth is no longer a speck.
- **The words of Apollo 13 and Sputnik 1 in Spanish, French, German and Portuguese**, machine-drafted like the rest of those files and not yet
  read by a native speaker; the radio lines stay as they were said. Voskhod 2 and STS-1 are English only for now.

## [1.7.1] - 2026-11-03

### Added

- **Mariner 2 and the Galileo probe are on the map, each where JPL Horizons puts it, with a model built from NASA's own numbers.** Mariner 2
  is drawn from its launch on 27 August 1962 to the end of JPL's path on 31 December 1962, past Venus on 14 December at 34 773 km; the Galileo
  probe from its release on 13 July 1995 to its entry into Jupiter's atmosphere on 7 December. Each has a mission card with dated events that
  move the clock, and a path file of about 2 to 4 kB that loads when its card opens, never at boot. The models (hexagonal base, pyramid mast,
  two unequal wings, the high-gain antenna and the louvers of Mariner 2; the heat shield, bolted ring and covers of the probe's aeroshell) are
  built in code from NSSDCA's and Horizons' dimensions and NASA's drawings and photographs, and the card says "shape built from published
  dimensions and pictures; details simplified". Mariner 2's high-gain antenna size and the closed aeroshell's aft-cover colour are estimates, said so in `registry/models.yaml`.

### Not yet

- **Venera, Vega, Mariner 4 and 10, Ranger, Giotto, Magellan, Tianwen-2 and MMX** are still without a model on the map. Horizons holds no
  path for any of them but MMX, and none of the Soviet craft has a free photograph or drawing to build from; NASA's Magellan model exists and is
  waiting for a place to draw it.
## [1.7.0] - 2026-11-03

### Added

- **Apollo 13, 11 to 17 April 1970, as a Moment.** Lift-off, the second stage's centre engine cutting off early, translunar injection, the
  tank that burst at 55:54:53 and blew the panel off bay 4 of the service module, the lunar module as the lifeboat, the descent engine's
  two burns, the far side of the Moon 254 km below, the service module let go and photographed, the lunar module let go, entry and
  splashdown in sight of USS Iwo Jima, every time the Mission Report's (NASA MSC-02680). Odyssey's service module is drawn with its panel
  coming off as a part event, the bay behind it (shelf, tanks, torn Mylar) built from NASA's photograph AS13-59-8500, and the service
  module kept in view as a vehicle of its own when it is let go. The path to the Moon is integrated from the Report's own state at
  injection, with a trim of 27.7 m/s on its speed that puts the pericentre where the Report puts it; the story says so.
- **The real radio.** "Okay, Houston, we've had a problem here" and "Houston, we've had a problem", NASA's recording from Wikimedia
  Commons (public domain), cut into two clips of 13 kB and 8 kB and played at 55:55:20 and 55:55:42, fetched only when the story gets
  there.
- **Sputnik 1, 4 October 1957, as a Moment.** The 8K71PS from Site 1, the strap-ons at 116 s, the core stage's cut-off at 295.4 s,
  PS-1 let go 19.9 s later with its cone falling away and its four whips out, and one lap of the 223 by 950 km orbit, with NASA's recording
  of the beep (public domain, from Wikimedia Commons). PS-1 and the head of its rocket are a new model built from the published
  dimensions (`sputnik-1.glb`, 26 kB); the rocket is the Vostok launcher's model with its third stage and shroud put away.
- **"Replay this moment" has a row for each story.** Launch Complex 39A and the Saturn V, the Apollo command and service module and lunar
  module cards offer Apollo 11 and Apollo 13; Baikonur Site 1 and the R-7 card offer Vostok 1 and Sputnik 1.

### Changed

- **`apollo-csm.glb`** is two parts richer (the bay-4 panel and the torn foil; 98 to 136 kB, loaded only inside a Moment); with the panel on
  and the foil hidden the module is the 1.5.0 one, and Apollo 11 hides the foil.
- The Moments shelf says five missions.

### Not in this release

- Voskhod 2 and STS-1, and the Apollo 13 and Sputnik 1 words in Spanish, French, German and Portuguese (the shelf cards are translated, the
  stories are in English).
## [1.6.3] - 2026-11-03

### Added

- **Six more languages, drafted: Russian, Ukrainian, Chinese (Simplified), Hindi, Hebrew and Arabic** (`?lang=ru`, `uk`, `zh`, `hi`, `he`, `ar`;
  public #529 to #534). Every string of the interface, the cards, the glossary and the Moments is there, drafted by a program from the English and
  **not yet read by a native speaker**: each file says so, the page offers none of them from a browser's language, and there is no language picker. They
  load only when asked for; a first visit in English fetches none of it.
- **Hebrew and Arabic read right to left.** `<html dir="rtl">`, and a stylesheet (`css/rtl.css`) that only those two languages fetch: the sidebar on
  the right, the tool rail on the left, margins, rules and aligned text turned round, and the globe moved into the middle of what the sidebar leaves.
  Numbers, the clock and the time tape stay left to right.
- **Chinese is ready for Traditional characters later**: Simplified is `zh` (`<html lang="zh-Hans">`); adding `zh-Hant.js` and one row makes the page read
  `zh-TW`, `zh-HK` and `zh-Hant` as that file. The mainland-only terms to change are listed in `docs/zh-hant-terms.txt`.
- **A progress badge per language in the README**, written from the same counts as the table in `docs/TRANSLATING.md` (`node scripts/check-translation.mjs
  --write-doc`; `--check-doc` fails in CI when either is stale). `scripts/translation-flat.mjs` works a translation in small pieces.
- **A check on a real page that a failing language leaves English** (public #1265): the language file refused, the file broken, and one key missing, each
  booted in a browser by `scripts/check-language-fallback.mjs` in the `screens` job, on a desktop and on a phone.

### Changed

- **Spanish, French, German and Portuguese are complete.** The sections 1.3.0 and 1.5.0 left in English (`r13Deep`, `compare`, `passportKinds`,
  `photoCompare`, `entrances`, and the card, drawing, class and template strings) are drafted, and the allowed-gaps lists in
  `tests/test_language_loader.mjs` are empty: a stage that adds an English string must now add its four drafts.
- A language file that fails to load puts `<html lang>` back to `en` and takes `dir` off, so a refused Hebrew file is not English read right to left.

## [1.6.2] - 2026-11-03

### Added

- **Gagarin's Start and the field Vostok 1 came down in are places on the map.** Baikonur Site 1 is a pad with a card, and the
  Vostok 1 landing site near Smelovka a named place on the ground, each with the position and the page it was read from
  (Wikipedia's article on Vostok 1, read 3 November 2026), and each carries "Replay this moment" for the Gagarin story.
- **"Replay this moment" on the cards of the craft the stories fly**: the Space Launch System, the Saturn V, the Apollo
  command and service module and lunar module, Orion, and the R-7 of Vostok, found by the words a record carries and never by a
  guess (a Soyuz-2 or a nebula named Orion does not get one).
- **The Moments in Spanish, French, German and Portuguese**: the player, the shelf and the words of the three stories, drafted by a
  program from the English like the rest of those files and not yet read by a native speaker. Armstrong's words stay as he said them.
- **A trip, "Two pads at Kennedy, two ages of rockets"**: five launch mornings on pads 39A and 39B (Apollo 8, 11 and 17, STS-31 and
  STS-116), the vehicle drawn on its pad on each, with its voice and its pictures (public #548).

### Changed

- The onboarding row for Moments names the doors a newcomer finds after the first two minutes: the shelf and the Replay row on pads,
  landing sites and craft.
- A place's card, where nothing is drawn but a mark, no longer says the position is from the IAU gazetteer: it says it is placed from
  the cited reference, which is true of the Moon's craters and of the field near Smelovka.

### Fixed

- On a phone the player no longer hides the scale rail's Back button under its title card; the rail is out of the way while a
  moment plays, like the rest of the map's own controls. The player was checked at 390 px: no control clipped, covered or
  overlapping, the chapters list scrolls above the strip, nothing wider than the window.
- The glow of an entry no longer ends in a faint band round the capsule's rim: its wake now starts from nothing there.

## [1.6.1] - 2026-11-03

### Changed
- The static pages (object pages, long reads, events, Teachers, Starlink, satellites, planets tonight, Accuracy, Sources, Press, Embed, the Lab index, trip pages and the 404) are in the blog's design: a sticky header with the mark, a Blog link and the "Open the 3D map" button, the deep-space ground, a reading column, rounded cards and figures, a darker footer. They share one stylesheet, `css/static.css`, and use the map's own faces: Inter for text, Barlow Semi Condensed for headings and labels, JetBrains Mono for numbers.
- Trip pages (`/t/`), which had no styling, now use the same design.

### Added
- A "From the blog" list on the long reads, Teachers, Starlink, satellites, planets tonight, events, Accuracy and About pages, built from a committed snapshot of the blog's feed (`registry/blog-feed.json`, refreshed by `scripts/refresh_blog_feed.py`, which a deploy runs when it is online).

## [1.6.0] - 2026-11-02

### Added

- **Moments: three missions replayed in 3D on their own clock.** Apollo 11 (16 to 24 July 1969), Artemis II (1 to 10 April 2026)
  and Vostok 1 (12 April 1961) each play from the pad to the sea with the real event times on a mission clock, a director's
  camera that cuts and chases, and the time compression printed on screen at every second. Take the camera at any second by
  dragging; Director gives it back. Open one from the new Moments shelf under the trips on the Earth pane, from "Replay this
  moment" on the card of Launch Complex 39A, 39B or the Apollo 11 landing site, or by a link: `#moment=<id>` or, at a second,
  `#moment=<id>&t=<seconds>` (the Share button in the player copies it).
- **Apollo 11**: the Saturn V from Launch Complex 39A through staging, the parking orbit, the burn for the Moon, the three days
  out, lunar orbit, Eagle's descent to Tranquility Base on the Moon's own ground, Armstrong's first words (the NASA recording,
  fetched only when it plays, sound on), the ascent, the rendezvous, the burn home, the entry and splashdown near the USS Hornet.
- **Artemis II**: the Space Launch System and Orion from pad 39B, boosters away, the high Earth orbit, the burn for the Moon, the
  far side at 6 545 km, and the splashdown off San Diego. Where the flight reports give a time it says "Flown"; where only
  the flight plan does it says "Planned", in the caption on screen.
- **Vostok 1**: Gagarin from Baikonur's Site 1 once round the Earth: the strap-ons and shroud at their seconds, retrofire over the
  west coast of Africa, the wires that held the instrument module, the entry, the ejection at 7 km and the two parachutes, to
  a field near Smelovka. The radio words are captions: no Soviet-era recording with a clear licence was found.
- Every path says what it is: reconstructed from the published events (two-body arcs and a hyperbola, never tracking data) or
  illustrative, in the line at the foot, with the sources. A craft too small to see at the scale of the Earth and the Moon is
  a marked dot. Moments are fetched only when opened: a first visit loads none of it.


### Fixed

- Pluto and Charon are round again, with smooth relief, when you fly close to them from the Solar
  System view: on real graphics cards the worlds' vertices were placed with too little precision
  that far from the Sun, and each ball drew as stair-stepped slabs. The same drawing code now
  places every world, ring, moon and haze shell relative to the camera.
- With the sidebar folded, the "where you are" bar at the top left no longer covers the round
  menu button: it starts beside it, and the scale badge with it.
- `tools/cdp.mjs`: a failed `cdpShot` / `cdpCast` / `cdpInput` step now rejects in the page with
  its reason, and a Chrome that dies mid-run ends the run with the reason, instead of both waiting
  forever.

## [1.5.6] - 2026-11-02

### Added
- A Blog button in the tool rail, after the tour: the Space Radar Journal at https://blog.spaceradar.ai, with long reads about what is in the sky and how the map is made. On a phone it is a row of the More menu.

### Changed
- The three long reads of 1.5 now live on the blog. Their pages here stay and name the blog's copy as the one to index.

## [1.5.5] - 2026-11-02

### Fixed
- In the star view a click on one of the thousands of unnamed stars opens its card and leaves the camera where it is; "Fly to it" on the card goes there. Before, a click on what looked like dark sky could fly you to a faint star you had not seen.

## [1.5.4] - 2026-11-02

### Fixed
- A click on the Earth at the home view opens the Earth. Thousands of satellite dots lie over it there, and a click still found one; where several dots crowd a click on a world, the world is what was meant. A satellite on its own over a world is still taken.

## [1.5.3] - 2026-11-02

### Fixed
- A click on the Earth, or any world, opens that world. A satellite dot over it is taken only when the click is on the dot itself.
- A click that only comes near a star or a dot opens its card and leaves the camera where it is. The camera flies only for a click right on the dot, or for a choice from the list. Before, a click on dark sky between dense stars could fly you thousands of light-years to a faint star.

## [1.5.2] - 2026-11-02

### Fixed
- A click now does what you meant. A click near a far star or galaxy opens its card and leaves you where you are; "Fly to it" on the card makes the journey. A click on empty space only clears the selection.
- A click on a planet opens that planet, not a star behind it. Marks behind a world can no longer be clicked, and a satellite in front of one still can.
- Things that are not drawn can no longer be clicked: faint stars, hidden comets and faded galaxies.
- A mouse click counts however long it is held, and the reach of a click fits a mouse or a finger. Lifting a finger after a pinch is never a tap.
- Where two marks sit too close to tell apart, a small list asks which one.

### Added
- With a mouse, the name of what a click would open shows at the pointer.

## [1.5.1] - 2026-10-29

Fixes for what 1.5.0 showed on real screens. Pluto and Charon are round again: far from the map's centre the
graphics card's 32-bit arithmetic snapped their surfaces into slabs, and every world now places its surface
relative to the camera (Titan's haze edge and the deep clouds are smooth too). The comets no longer pile into
a band through the Sun: the chosen comet and a few famous ones show their orbits, the rest are quiet points.
The Hubble Ultra Deep Field's galaxies are drawn only near their own line of sight instead of as a ray from the
Sun, the Milky Way's cluster symbols appear only where the view reaches them, exoplanets are plain green
discs, and the breadcrumbs no longer sit on the menu handle.

## [1.5.0] - 2026-10-29

The map now holds the deep sky, the comets, the stars, the moons and the sites it lacked, and it can replay a
mission. Every known NGC and IC object, Harris's globular clusters, Green's supernova remnants and the open
clusters are there, with every comet on its orbit and its tail. Stars the catalogue has no distance for are
drawn as directions. Pulsars, magnetars, quasars, the whole Local Group and 6 423 exoplanets (on by
default) join them. Every moon of the planets and of the asteroids and far worlds is a layer of its own.
Eleven small bodies have the shape a spacecraft or a radar saw. And a new kind of tour, a Moment, plays a
mission on one clock in 3D; it ships with its engine, a Saturn V demonstration and the vehicles of Vostok 1,
Apollo and Artemis II taken apart into their parts. It is a minor release: everything new is added, and
the 1.0.0 promises hold. A shared link (`v=1`, with `build=1.5.0` beside it), the saved-data format
(`/data/v1/`) and the registry row formats all still work.

Counted on release day with `python3 scripts/count_facts.py`: 30 trips and 227 stops, 109 389 stars (and
10 224 more with a direction and no distance), 43 star systems (40 in 1.4.0, three directly imaged ones
more), 21 moons with their own world (20 with a map) and 934 more in two layers, 21 landing sites on the
Moon and 12 on Mars, 243 models of spacecraft and small bodies (225 in 1.4.0, 18 more), 39 layers (29), 16
sources and 33 feeds (as they were), and 326 test files (315). 1 048 records with a class, a source and a
credit (1 011) in 40 classes (40).

### Added
- **Moments** ([#1305]): `#moment=<id>&t=<s>` replays a mission from launch to landing on one clock, with
  the pace and the compression printed on screen (`×1`, `×27.5`), the mission clock (`T−00:00:08`), chapters,
  seven kinds of shot, flames, steam, separations, parachutes and entry plasma. A visitor can take the
  camera at any time. Nothing of it loads until the link is opened. The one Moment that ships is a Saturn V
  demonstration whose heights are approximate; Vostok 1, Apollo 11 and Artemis II are not written yet.
- **Vostok** ([#1313]): the R-7 launcher with its four strap-ons, the Vostok 3KA, the ejection seat with
  its pilot and the parachutes, built here from published dimensions and museum photographs.
- **Apollo** ([#1307]): the Saturn V in eleven parts in flight order (NASA's own model, cut at its ring
  edges), the Lunar Module in two stages, and the Command and Service Module from NASA's model.
- **Artemis** ([#1314]): SLS Block 1 and Orion with its European Service Module, each in named parts;
  the core barrel, boosters and adapter skins on NASA's hardware are drawn here, and the model's credit says so.
- **The deep sky and the comets** ([#1308]): about 19 500 more NGC, IC, globular-cluster, remnant and
  open-cluster objects, fetched when the deep sky is entered, and every comet on its orbit with a tail.
- **Every moon** ([#1310]): 439 moons of Jupiter, Saturn, Uranus, Neptune and Pluto on their orbits for 1
  January 2026, 495 companions of asteroids and far worlds, the nine moons of dwarf planets JPL's tables
  lack, and five dwarf-planet candidates. Both layers are off until asked for.
- **Stars and what lies beyond** ([#1312]): the IAU's approved star names, 10 224 stars with a direction and
  no distance (a card says "Not measured"), 4 383 pulsars, 78 magnetars, black holes and dead stars, the
  Local Group's 85 dwarfs, named clusters, the farthest galaxies and 1 006 quasars.
- **The small complete lists** ([#1311]): the IAU's 172 established meteor showers, 3 850 observatories,
  111 launch sites, 105 landing and impact sites, and Tianwen-2 and MMX as landings to come.
- **6 423 exoplanets, on by default** ([#1311]): one 133 kB file in place of a table, drawn from the ladder's
  rungs as before. 51 Eridani, PDS 70 and AF Leporis are star systems you can fly into.
- **Eleven real shapes** ([#1309]): 67P/Churyumov-Gerasimenko, Lutetia, Steins, Donaldjohanson and
  Arrokoth from the missions that imaged them, and Toutatis, Geographos, Kleopatra, Mithra, Golevka and 1996
  HW1 from radar. Each card says what was imaged, what is fitted and what is not turned.

### Changed
- **The exoplanet layer starts on** ([#1311]); it is still loaded after the first screen.
- **A star with no distance shows no distance** ([#1312]): its card has no "— light-years away" among
  the big numbers.
- **Budgets were raised** where the data above arrives after the first visit (`after_first_visit_bytes`,
  `deployed_boot_js_bytes`), each with its reason in `registry/budgets.yaml`.

### Not yet
- The Moments of Vostok 1, Apollo 11 and Artemis II themselves, and the places to open them from.
- The Rosetta shapes of 67P, Lutetia and Steins state no licence in their datasets; the owner has still to decide
  whether to keep them. About 54 more radar shapes, Halley, Gaspra, Ida and Mathilde wait on a server that
  refused our build machine.
- The moons' orbits are for 1 January 2026 carried on by a mean period, and the places of 392 are inferred;
  the card says which. The 677 companions in Johnston's Archive are not used: it asks for permission first.
- Artemis's markings, the Apollo parachutes and the Lunar Module's folded legs are not drawn.
- The member galaxies of Virgo and the other clusters are drawn but cannot be selected.
- The Milky Way from inside is still the NASA SVS photo map.

### For contributors
- How the release was assembled: stages `r15-c1`, `r15-c2`, `r15-c3`, `r15-c4`, `r15-b1`, `r15-a3`,
  `r15-a45`, `r15-a2` and `r15-a6` reached `main` as one integration pull request, with their own pull
  requests [#1305], [#1313], [#1307], [#1314], [#1309], [#1310], [#1312], [#1308] and [#1311].
- A registry row may now list `stations:` (where a payload model of another file stands in a stack) and
  name its `subparts:` in `attach:`; `scripts/check_registry.py` holds both.

## [1.4.0] - 2026-10-27

The page keeps its own copy of the data, the nebulae are drawn in 3D and sixty more craft have shapes of
their own. An hourly job now saves a copy of what the page reads on our own storage, and the page reads that copy
first, then the original source, then the browser's own cache. Eight emission nebulae (the Lagoon, Trifid,
Eagle, Omega, Rosette, California, North America and Cat's Paw) are walls of glowing gas with dust in front
and stars among them, where there was a photograph. And sixty models of spacecraft and rocket stages are
added, each the agency's own or built here from cited metres and photographs. It is a minor release:
everything new is added, and the 1.0.0 promises hold. A shared link (`v=1`, with `build=1.4.0` beside it),
the saved-data format (`/data/v1/`) and the registry row formats all still work.

Counted on release day with `python3 scripts/count_facts.py`: 30 trips and 227 stops, 109 389 stars, 40
star systems, 30 nebula and galaxy pictures (kept for the card's comparison slider and for the bakes of
the heroes; none is drawn in the scene any more), 21 moons (20 with a map), 21 landing sites on the Moon
and 12 on Mars, 225 models of spacecraft and small bodies (165 in 1.3.0, 60 more), 29 layers, 16 sources
(14 in 1.3.0) and 33 feeds (31), and 315 test files (306 in 1.3.0, 9 more). 33 deep-sky heroes (19 in
1.3.0, 14 more), 1 011 records with a class, a source and a credit (936 in 1.3.0, 75 more) in 40
classes (40). The trips, stars, star systems, moons, layers and landing sites are as they were in 1.3.0.

### Added
- **An hourly copy of the data, on our own storage** ([#1289]): a scheduled job saves what the page reads
  every hour, and the page reads our copy first, the original source second and the browser's cache when
  both fail. Nothing new is counted or sent.
- **Eight emission nebulae in 3D** ([#1288]): the Lagoon (M8), the Trifid (M20), the Eagle (M16) and its
  Pillars, the Omega (M17), the Rosette, the California, the North America with the Pelican, and
  Cat's Paw, each as walls of glowing gas with dust lanes in front and stars among them, in the way the
  LMC, SMC and Orion heroes are drawn.
- **Four landers** ([#1291]): Luna 16, Mars Pathfinder with Sojourner, Phoenix and Mars 3, built here from
  cited metres and photographs and standing on their landing sites.
- **Six communications craft** ([#1290]): Thuraya-2 and -3, Inmarsat-4, ViaSat-3, O3b, Globalstar second
  generation and O3b mPOWER. ViaSat-3 is drawn as designed: no free picture shows how the first one's
  reflector lies, and the card says so.
- **Six military and small craft** ([#1294]): WGS, AEHF, MUOS, SBIRS GEO and AMSAT-OSCAR 7, built from the
  pictures and numbers the services and makers released, and SWAS from NASA's own model.
- **Ten weather craft** ([#1295]): Meteosat-11, Fengyun-2H, Meteosat-12 (MTG-I1), MTG-S1, INSAT-3D,
  GEO-KOMPSAT-2A and 2B, Meteor-M No.2-4, Midori II and Resurs-DK 1.
- **Seven commercial Earth imagers** ([#1296]): WorldView-3, BlackSky Global Gen-2, Satellogic NewSat,
  Planet Pelican, the HawkEye 360 Pathfinder block, GHGSat-C and Gaofen-1.
- **Ten national Earth-observation craft** ([#1300]): CBERS-4 and 4A, Amazonia-1, KOMPSAT-3 and 3A,
  KOMPSAT-5, Cartosat-2, Resourcesat-2 and 2A, EOS-06, Kanopus-V and Resurs-P.
- **Eleven science craft** ([#1297]): GCOM-W, GCOM-C, DAMPE, CSES, SCISAT-1, the two PROBA-3 craft,
  PROBA-V, FORMOSAT-7, OAO-2 and OAO-3.
- **Six spent rocket stages** ([#1292]): the second stages of the Kosmos-3M, Delta II, Atlas V (Centaur),
  Falcon 9 and H-IIA, and the Centaur D, each in its own shape.
- **Pluto looks like Pluto again** ([#1301]): the map is in natural colour from New Horizons' measured red and
  blue (strengthened, and the card says so), the south that New Horizons never imaged is modelled and
  labelled so, the relief comes from New Horizons' heights at twice the vertical, a thin blue haze ring
  shows against the Sun, and arrival is framed on the heart when it is lit. Charon has Mordor's red cap
  and its seams are fixed.
- **No photographs of nebulae or galaxies in the scene** ([#1298]): each object is a 3D reconstruction, or a
  soft glow of its catalogue size until it has one. A card that had a photograph still offers "Compare
  with the photograph".
- **Six more 3D heroes** ([#1298]): the Dumbbell (M27), the Southern Ring, the Pleiades' nebulosity, the
  Southern Pinwheel (M83), NGC 1300 and Centaurus A, each drawn from its own published numbers and
  labelled as a reconstruction (Centaurus A's jets are an illustration in false colour).
- **Black holes in 3D** ([#1293]): Sagittarius A*, M87* and Cygnus X-1 are drawn as black holes, with the
  shadow sized to the Event Horizon Telescope measurements, a sharp photon ring, a Doppler-brightened disc,
  the lensed far side of the disc, M87*'s faint jet and counter-jet, and Cygnus X-1's companion star. The
  EHT photographs stay on the cards, and the black-holes trip is narrated again with the new words.

### Changed
- **The Sombrero, the Antennae and M81 are revised** ([#1298]) to sit with the new heroes.
- **The ground sky draws glows instead of photographs** ([#1298]): a deep-sky object seen from the ground
  is a soft glow of its catalogue size.
- **"Through a telescope" is narrated again** ([#1298]) with words that no longer speak of photographs.

### Not yet
- The Milky Way from inside is still the NASA SVS photo map; the 3D band moves to 1.5.0.

### For contributors
- How the release was assembled: stages `r14-data`, `r14-neb-a`, `r14-m1` to `r14-m8`, `r14-pluto`, `r14-mw-bh` and `r14-neb-b` reached `main` as
  one integration pull request, with their own pull requests [#1288], [#1289], [#1290], [#1291], [#1292],
  [#1293], [#1294], [#1295], [#1296], [#1297], [#1298], [#1300] and [#1301].

## [1.3.0] - 2026-10-21

Craft that look like themselves, and more ways in. Thirty-four new models of spacecraft, landers, rovers
and small bodies, each the agency's own or built here from cited metres and photographs, and every model
whose file carries them now keeps its own materials: gold and silver foil, white cloth, bare metal and
cells under glass. Webb and Hubble are in true materials, the Carina Nebula, M51, M81, M101, the
Sombrero and the Antennae are drawn from their own numbers, the Hubble Ultra Deep Field is drawn in depth, and the Small Magellanic Cloud ships with the
Bridge and the Stream. The Moon has its named places and China's landers, Mars has Spirit's and
Opportunity's tracks, Titan has its radar map, its seas and Huygens. A first visit offers three ways in,
a card can compare two worlds, What to show can keep only what is measured, and the page can be read in
four more languages, drafted and marked so. It is a minor release: everything new is added, and the
1.0.0 promises hold. A shared link (`v=1`, with `build=1.3.0` beside it), the saved-data format
(`/data/v1/`) and the registry row formats all still work; the new fields (`look:` on a model row,
`class: feature` on a site row) are optional, and no row a fork wrote against needs a change.

Counted on release day with `python3 scripts/count_facts.py`: 30 trips and 227 stops, 109 389
stars, 40 star systems, 30 nebula and galaxy photographs, 21 moons (20 with a map), 21 landing
sites on the Moon (20 in 1.2.0) and 12 on Mars, 165 models of spacecraft and small bodies (131 in
1.2.0, 34 more), 29 layers, 14 sources and 31 feeds, and 306 test files (290 in 1.2.0, 16 more).
19 deep-sky heroes (12 in 1.2.0), 936 records with a class, a source and a credit (890 in 1.2.0, 46
more) in 40 classes (38). The trips, stars, star systems, photographs, moons, layers, sources and feeds
are as they were in 1.2.0.

### Added
- **Spacecraft in their own materials** ([#1251]). On tier 1 and up, a model whose file carries real
  materials is drawn physically based: gold and silver blanket as crinkled foil, white beta cloth matt,
  cells under glass with their grid, nozzles and struts bare metal, lit by the same Sun. A phone keeps
  the flat look. `look: pbr | toon` on a model's row says which a file wears.
- **Webb and Hubble in true materials** ([#1262]): Webb re-baked from NASA's larger file with its
  mirror segments in gold metal, and Hubble rebuilt here at flagship detail in aluminised foil.
- **Crewed craft and NASA flagships** ([#1248]): Tiangong (the core and a lab module), the Shenzhou
  orbital module flying alone, THEMIS (NASA's own model), and New Horizons rebuilt from NASA's parts.
- **Deep-space craft** ([#1249]): Mars Express, Gaia, Hayabusa2 and Hope, built from published
  dimensions, where they were the generic probe.
- **Earth explorers** ([#1261]): EarthCARE, Biomass, Swarm (A, B and C) and MetOp-SG A1.
- **NASA science craft** ([#1262]): IRIS, TIMED, the two TRACERS, SERT 2 still joined to its Agena
  stage, and ISIS 1. Booms too long for the frame are drawn short, and the card says so.
- **The Moon's landers as they came to rest** ([#1246], [#1251], [#1260]): Vikram with its ramp down,
  Odysseus on its side, Blue Ghost, Surveyor 1 and 3, SLIM on its nose, the Chang'e 3 to 6 landers,
  Yutu beside its lander (a site of its own), and Lunokhod 1 and 2. **Zhurong** on Mars, wings spread.
  Every one is built here from cited metres and photographs and its card says "shape built from
  published dimensions and pictures". Yutu-2 has no site, because nobody publishes where it is now.
- **Small bodies in their real shapes** ([#1259]): Ryugu, Itokawa, and Didymos with Dimorphos, from
  their missions' shape models, each turning about its measured pole at its measured rate; Dimorphos
  orbits at its post-impact period. Ryugu and Itokawa are now always on the asteroids layer.
- **The Moon's named places** ([#1259]): Copernicus, Tycho, Shackleton and the south pole are places
  you can fly to, framed by their size. **Spirit's and Opportunity's tracks** (7.07 and 45.10 km) are
  drawn on Mars from the PDS Analyst's Notebook, and **Huygens** sits on Titan in its locked frame.
- **Titan by radar** ([#1245]): a Radar face from Cassini's swaths, the northern seas with a sun glint
  (the glint's shape is illustrative), and the detached haze at 500 km. Close to Saturn's ring plane its
  particles are drawn as lit balls of ice from the measured size distribution. Eris, Haumea (with its
  ring), Makemake, Sedna, Gonggong, Quaoar and Orcus each have their measured colour and shape.
- **Carina in 3D** ([#1252]): the photograph on our line of sight, and turned, a bipolar cavity with
  the dark lane in front, Eta Carinae and fourteen O and Wolf-Rayet stars at SIMBAD's places.
- **Galaxies from their own numbers** ([#1258]): M51 with NGC 5195 behind it, M81, M101, the Sombrero
  and the Antennae with their tidal tails, from published tilt, bulge, disc and pitch. **The Hubble
  Ultra Deep Field in depth**: 7 607 JADES galaxies, each at the distance of its redshift. **The Small
  Magellanic Cloud ships**, with the Magellanic Bridge and Stream at a modelled distance, labelled so.
- **WD J1330+6435, the first star confirmed to look green** ([#1240]): a white dwarf 281.6 light-years
  away whose sodium- and calcium-rich atmosphere takes out the yellow and red, on the exotics layer.
- **Three ways in** ([#1257]): a first visit offers Tonight, Explore and Guided trip side by side.
- **Compare two worlds** ([#1253]): a world's card opens a second world beside it at one scale, and a
  comparison lab; the passport notes what you have opened by kind (never a score); a deep-sky card with
  a reconstruction has a slider to the photograph.
- **How we know, as a filter** ([#1257]): What to show can keep only what is measured, by the four
  classes every card already uses, each with its count.
- **Arrival views and photo presets** ([#1257]) in the share sheet: two authored views of each planet,
  and Science, Cinematic and Telescope frames.
- **Four more languages, drafted** ([#1247], [#1254]): a language loader (`?lang=`) and Spanish,
  French, German and Brazilian Portuguese. All four are machine-drafted, say so, and show only with
  `?lang=` until a native reader has read them.
- **Radio ping-pong with Mars** ([#1216]), a Lab page: move the Earth–Mars distance and see the
  one-way and round-trip delay of a radio signal.

### Changed
- **Every deep-space hero says what it is** ([#1252]): each card names what is drawn in the honesty
  classes and where it comes from; the Tarantula and M43 had no sentence and now have one.
- **The Carina Nebula is 7 665 light-years away** ([#1252]), from the Homunculus's expansion
  parallax and Gaia, not 8 500 from an infobox.
- Cassini's card says which days JPL's path for it covers, and what is drawn outside them ([#1244]).
- Tonight's place controls share one look and are 44 px tall on a phone ([#1244]).

### Fixed
- The home's one true sentence is never blank ([#1244]).
- The trip camera keeps the station in sight, and the tape's new-Moon mark no longer hides under Now
  ([#1244]).
- Search finds a satellite by a legacy five-digit number, an Alpha-5 code or a nine-digit number, and
  no passing prompt takes a keystroke from it ([#1253]).
- A link with both `go=` and `at=`, or `imagine=` and `at=`, opens one place, not two ([#1257]).

### For contributors
- Thanks to @msuneelkrishna2006-blip for the radio ping-pong simulator ([#1216]).
- `scripts/check.sh` runs every check on macOS and never says PASS after a FAIL ([#1255]);
  `scripts/verify-deploy.sh` passes on a clean deploy ([#1257]).
- `docs/TRANSLATING.md` says how a language is drafted, reviewed and shown ([#1247]).
- The `model` look probe photographs a four-angle close-up sheet ([#1248]).
- How the release was assembled: waves 1 to 3 reached `main` as [#1250], [#1256] and [#1263].

## [1.2.0] - 2026-10-20

Deep space, finished, and the reason for every card. Orion and the Ring Nebula are drawn in 3D, the
Veil is a shell and three dust clouds are sheets, globular clusters are stars you can fly
into, and at the horizon the map shows WMAP's picture of the oldest light. Every card now says how we
know what it shows. The Moon has shadows from its own heights,
the giants have the rings they really have, three moons have plumes, and two new trips fly across the
Local Group and out to the edge. A card says where it is and Back walks your own path; typing "galaxies"
lists them; the map reads without WebGL, has a Motion switch, and a shared link carries its release.
It is a minor release: everything new is added, and the 1.0.0 promises hold. A shared link (`v=1`; the new
`build=` beside it is read and nothing acts on it), the saved-data format (`/data/v1/`) and the
registry row formats all still work, and no registry row that a fork wrote against needs a change.

Counted on release day with `python3 scripts/count_facts.py`: 30 trips and 227 stops, 109 389
stars, 40 star systems, 30 nebula and galaxy photographs, 21 moons (20 with a map), 20 landing
sites on the Moon and 12 on Mars, 131 spacecraft models (126 in 1.1.0), 29 layers, 14 sources and
31 feeds, and 290 test files. 12 deep-sky heroes, 890 records with a class, a source and a credit.

### Added
- **Orion and the Trapezium in 3D** (internal spec 0076, [#1195]). The photograph on our line of
  sight, and turned away from it a blister of lit gas on a reconstructed ionisation front, the dark
  cloud behind it, the Veil's Dark Bay in front, and the Trapezium's stars at SIMBAD's places as
  sharp points.
- **The cosmic microwave background at the horizon** ([#1192]). Past 30 billion light-years, and
  from just outside the horizon, WMAP's nine-year map of the oldest light is painted inside the
  horizon sphere with a colour scale in microkelvin. It says in words that where the map is put is an
  illustration, and a screen reader is given the same words. The ladder ends on an Edge rung.
- **How we know, on every card** ([#1193]). A last row that says what is drawn and how it is known:
  the photograph's telescope, camera, date and filters, the four position classes, the drawn
  classes and the two looks, and the glossary terms the card uses (five new). The HUD tag follows
  what is actually drawing, so a Helix seen on our line says "photograph". The Milky Way's card
  says what is measured and what is inferred.
- **The Sun's face of the day** ([#1194]). Close up, the half of the Sun facing the Earth wears
  SDO's newest 171 Å picture, dated and credited, turned with the Sun since it was taken; the far
  side is drawn in the picture's own false colour. It is a browse picture and the card says so.
  Coronal loops are in the code and off for this release.
- **The Moon at a low Sun** ([#1208]). Shadows are cast by the Moon's own LOLA heights where the Sun
  is low and the ground is near enough to resolve them (a crater under about two kilometres casts
  none, and the card says so), and the Apollo 15 and 17 rover traverses are drawn on the ground as
  Phil Stooke traced them. Only documented paths are drawn.
- **The ISS at sunrise** ([#1208]): the reddened light on the station at orbital sunrise.
- **Uranus's dark rings** ([#1202]): the rings keep the radii and widths of the fact sheet and are
  now as dark as their particles, a thirtieth of the clouds, not pale grey.
- **Jupiter's faint ring** ([#1202]): the halo and the main ring, from NASA's fact sheet, show from
  the night side and under the Deep exposure. The gossamer rings are left out.
- **The Great Red Spot at its dated place** ([#1202]): placed where JUPOS measured it, with the
  date on Jupiter's card.
- **Plumes where they were seen** ([#1205]): Pele, Tvashtar, Prometheus and Pillan on Io with five
  night-side hot spots, the tiger-stripe jets of Enceladus, and Triton's two dark geysers with their
  clouds carried west. Each is a row that names the craft and the date that saw it; the card says
  they may not be erupting now.
- **Two trips** ([#1200]): *Across the Local Group* and *Out to the edge of the universe we can see*, with voice,
  captions, a share page and an offline copy.
- **Globular clusters you can fly into** ([#1211]): all 33 are drawn as stars from Harris's core
  and tidal radii, and 36 open clusters, the Pleiades and the Beehive among them, show 23 685 of their Gaia
  members.
- **The Ring Nebula in 3D** ([#1213]): the ring, the gas along its axis and its halo, lit by
  Hubble's photograph, which is what you see from our side.
- **Remnants and dust** ([#1215]): the Veil as a shell, and the Horsehead, M78 and the Iris as
  sheets that dim and redden what is behind them and never glow. The Crab and the Coalsack were
  built too but held back: the Crab read as a pale egg from inside, and the Coalsack was too faint
  and too slow on a phone. They return when that is fixed.
- **Where you are, and the way back** ([#1212]): every card has a line of its parents (*Sun ›
  Jupiter › Europa*) whose parts fly there, a Back that walks your own last 20 steps in this
  session only, and a scale rail that marks the rung you are on.
- **Search by kind** ([#1210]): typing "galaxies", "nebulae" or "moons of Saturn" lists the records
  of that kind, grouped by class, with a toggle for those drawn in 3D.
- **Deep space made consistent** ([#1237]): Andromeda's companions M32 and M110 are points drawn by
  M31's hero, a member of a tilted disc sits in its plane (the Tarantula in the LMC's), the 800
  local-volume galaxies can be tapped and have cards, and a trip's intro warms the heroes it is
  about to visit.
- **Galaxy clusters and quasars** ([#1238]): Virgo, Coma, Fornax and Perseus as swarms of their own
  3 596 galaxies, and the quasars 3C 273 and 3C 279 as bright points at their distances in the
  map's one cosmology.
- **Readable without WebGL** ([#1239]): with no JavaScript, or no WebGL 2, the page says what Space
  Radar is, why the map cannot run, and lists all 30 trips; it is not a blank screen.
- **A Motion switch** ([#1239]) in What to show: Off is what `prefers-reduced-motion` is, with flights
  that arrive at once, trips paced by the reader and the deep sky's gas held still. A polite line
  tells a screen reader the stage, the selection and the trip.
- **Full share links** ([#1239]): a link that names a view carries `v=1` and `build=<release>`.
- **Five more spacecraft models** ([#1236]): Psyche, Lucy, JUICE, Hera and BepiColombo (as its
  cruise stack), built here from published dimensions and labelled so. 131 in all.
- **Lab simulators** have canonical addresses, Open Graph and LearningResource markup, written at build
  time ([#1214]).

### Changed
- **The four hero models are now ten**, and every one says on its card that it has not yet been
  reviewed by an astronomer: the Helix, the LMC, Andromeda and Triangulum of 1.1.0, plus Orion, the
  Ring, the Veil, the Horsehead, M78 and the Iris.
- **Every record on the map has a class, a source and a credit, and CI checks all four**
  ([#1201]). 890 records are sorted into 38 visual classes (and four of the house's); the generated
  [docs/COVERAGE.md](docs/COVERAGE.md) lists each, and a record drawn as an illustration may not
  describe itself with the words of a measurement. Asset rows in `registry/asset_sources.yaml` say
  what a visitor has of each offline.
- Star-system cards write "AU" the same way everywhere ([#1217]).
- The Earth's card links to an aurora forecast ([#1218]).

### Fixed
- **Gaia's licence is stated as ESA states it**, CC BY-NC 3.0 IGO, not CC BY-SA ([#1207]).
- **Nine places that cited no source now cite one**, and two were in the wrong place: Madrid's
  DSS-63 dish moves 21 km north (its latitude was 40.2414 and is 40.4312) and Chang'e 4 about 400 m
  ([#1201]).

### For contributors
- `BUILD` in `site/js/ui/urlstate.js` is the release a shared link was made by; a release bumps it
  with the changelog, and `docs/RELEASING.md` now says so.
- Thanks to @SwatiManjari for a doc comment on `isCompact` ([#1197]), and to @cc0006-coder for
  removing unused code in eight files ([#1219], [#1220], [#1221], [#1222], [#1223], [#1224],
  [#1225], [#1226]), a usage message for `tools/serve.py` ([#1227]), a `--help` for
  `gen_trip_pages.py` ([#1228]), and the AU and aurora-forecast changes above ([#1217], [#1218]).
- A first outside pull request is thanked by name when it merges, with three good first issues
  ([#1209]).
- Catalogue coverage runs in CI: `tests/test_coverage.py` and `scripts/check_registry.py` hold the
  class, source, credit and honesty words of every record ([#1201]); `tests/test_readme_facts.py`
  holds CONTRIBUTING and TRANSLATING to `count_facts.py`.
- Tools: a baseline gallery and per-scene numbers for the heroes (`sr.perf` under `?look=1`)
  ([#1196]); a look probe for `r12-access` and axe-core in the look job ([#1239]).
- How the release was assembled: waves 1 to 4 reached `main` as [#1198], [#1235] and [#1241].

## [1.1.0] - 2026-10-15

Deep space, rebuilt. The Helix, the Large Magellanic Cloud with the Tarantula inside it, Andromeda
and Triangulum are now drawn from what astronomers have measured of their shape, the map has one
cosmology from the Local Group out to the edge, and two new trips fly into it. Around that: a tour
of the map, a Drift that is paced for the eye and can show only space, a calmer card, Venus, Uranus
and Neptune redrawn, 54 more spacecraft models, and catalogue numbers of 100 000 and up. It is a
minor release: everything new is added, and the 1.0.0 promises hold. A shared link (`v=1`), the
saved-data format (`/data/v1/`) and the registry row formats from 1.0.0 all still work; the new
registry fields are optional, and a row written with `dist_kly` is read as before.

Counted on release day with `python3 scripts/count_facts.py`: 28 trips and 215 stops, 109 389
stars, 40 star systems, 30 nebula and galaxy photographs, 21 moons (20 with a map), 20 landing
sites on the Moon and 12 on Mars, 126 spacecraft models (72 in 1.0.0), 29 layers, and 13
publishers' data through 30 feeds.

### Added
- **Deep space rebuilt** (internal spec 0075, [#1178], [#1183], [#1185]). Every deep-sky object
  now has a parent, a distance with the method that found it, a way it is turned and a kind, and the
  map uses them:
  - **The Helix Nebula** is the photograph on our line of sight and, turned away from it, the disc
    and ring at their published tilts, 655 light-years away by Gaia's parallax.
  - **The Large Magellanic Cloud, with the Tarantula inside it.** The Cloud is a disc seen at its
    measured angles, 161 740 light-years away by eclipsing binaries, with the Small Cloud beside it.
    The Tarantula sits at its parent's distance, with its ionisation front, backlit clouds and R136
    as a tight cluster of resolved stars.
  - **Andromeda and Triangulum** are drawn from their own structure; close up, Andromeda is no
    longer a copy of the Milky Way.
  - **One cosmology**, Planck 2018, for every distance beyond the Local Group. Redshifts become
    distances in it, never a redshift times a constant. The observable universe's horizon is drawn
    at 46.2 billion light-years, and the map ends at 50 Gly, where it used to run to 169.
  - **The local volume**: 800 nearby galaxies from the Updated Nearby Galaxy Catalog, at their
    measured distances.
  - **Parents on cards and labels**: a card says what a thing is inside ("Inside the Large
    Magellanic Cloud"), a child is reached through its parent, and there is a way back. A child is
    named only when its parent is big enough on screen, so names no longer overlap.
  - **A mark per kind** on the sky: a galaxy's ellipse turned to its position angle, a ring, a
    cloud, a cluster's three dots.
  - **Nothing vanishes up close**: a nebula or galaxy keeps a body of its own as the photograph
    fades out, instead of disappearing as you fly in.
  - **The four hero models (the Helix, the LMC, Andromeda and Triangulum) are labelled** on their cards as not yet reviewed by an astronomer, and
    each says whether what you see is a photograph, a reconstruction, a model or an illustration.
- **Two trips into deep space**: *Into the Helix* (4 stops) and *Inside a neighbouring galaxy*
  (6 stops, from the Milky Way to the LMC, the Tarantula and R136 and back out), with the trips'
  voice, captions, a share page and an offline copy ([#1184]).
- **A tour of the map**: a question mark in the tool rail rings the real controls one at a time
  (nine steps in all, the last of them Drift), with a hand-drawn arrow and one sentence each, read
  aloud if you press Voice. A first visit gets an arrow at it for a few seconds. It never starts by
  itself, and a phone gets its own placement ([#1071], [#1176]).
- **Only space** in Drift: hides every label, dot, orbit line and tag so only the sky and its
  objects remain; `#drift=worlds,bare` in the address. It also hides the maps, aurora, lightning
  and eclipse shadows laid on the Earth ([#1070], [#1176]).
- **Venus, Uranus and Neptune redrawn** ([#1177]): Venus has the radar ground in relief, with
  slopes and shadows from USGS's Magellan heights, and its ultraviolet bands; Uranus wears Hubble's
  measured polar cap; Neptune has cirrus streaks, the Adams ring's arcs and a Great Dark Spot of
  1989 that is labelled as illustrative and taken out under Measured.
- **54 more spacecraft models, in eleven batches** ([#1054], [#1057], [#1061], [#1062], [#1063],
  [#1068], [#1069], [#1072], [#1074], [#1175], [#1186]): 54 new `.glb` files, 126 in all, where
  1.0.0 had 72, and four existing rows adjusted for the craft they stand for. They include XRISM, NuSTAR, Seasat, NOAA-21, the
  Soyuz, Progress, both Dragons, Shenzhou and Tianzhou, SWOT, NISAR, PACE, the first Starlinks, GPS
  by block, Galileo, MetOp, Envisat, the Sentinels, GLONASS, Europa Clipper and Curiosity. Some are the
  agency's own published model, the rest are built from published dimensions; [CREDITS.md](CREDITS.md)
  says which.
- Every page's footer links the Lab's 75 simulators, so they can be found without a sitemap
  ([#1052]).
- The README shows the latest release next to the licence badge ([#1066]).

### Changed
- **Drift's long flights are paced by what the eye sees.** A hop to Mars, Saturn or another star
  takes as long as its distance needs: the picture's scale changes at no more than one e-fold a
  second inside the Solar System, a third of what it was, and a flight between stars no longer ends in a jump. Short
  hops, round the Earth, are unchanged. A long flight now bends round the Earth rather than
  through it ([#1070], [#1176]).
- **The card's quiet row**: Light it and Seen it are one row of equal tiles under the actions, not
  two stray buttons ([#1073]).
- **Tonight's place box and Use my location share one line** ([#1073]).
- **TON 618 stands where it is now**: 18.3 billion light-years, from its redshift in the map's one
  cosmology. Its light left 10.8 billion years ago, which is what the card and the M87 trip's last
  card used to call its distance ([#1183]).
- **Neptune's card says what its spot is.** It said no spot was drawn while the map carried
  Voyager's 1989 one ([#1177]).
- On a phone the tour's captions are centred and stay clear of What to show and of the open sheet
  ([#1176]).

### Fixed
- **Fly to it, Follow and Ride along work from the ground.** They moved the camera and the sky view
  put it back every frame, so nothing happened. They now leave the ground first, and a toast says
  so ([#1073]).
- **A selected object no longer shakes**: four separate causes, from a dot placed ten times a
  second to the ground being entered on the Sun's stage, are fixed and held to a quarter of a pixel
  by a test ([#1073]).
- **Catalogue numbers of 100 000 and up are real.** The five-digit catalogue ran out in July, and
  every object catalogued since then was treated as not yet catalogued. One helper now reads five
  digits, Alpha-5 and nine digits ([#1173]).
- Kepler-16, a pair of stars, is followed, bracketed and labelled at the star, not at the point
  between the two ([#1176]).
- Venus's ground face no longer turns with the cloud deck ([#1177]).

### For contributors
- Thanks to @AnushreeKasturi for a test of which exoplanet rows belong to a star ([#905]), and to
  @Fire162 for removing five copy strings nothing used ([#1055], [#1056], [#1058], [#1059],
  [#1060]).
- A look probe for deep space photographs the baseline scenes of spec 0075 ([#1174]).
- The first-task picker leaves out issues reserved for a maintainers' batch ([#1065]).
- A pull request that changes what the tour points at must keep `registry/onboarding.yaml` current,
  and two tests say what was forgotten ([#1071]).

## [1.0.0] - 2026-10-13

The first release, and the first zip: the whole site with a saved copy of the data, so a classroom
copy starts with the network off ([docs/RUN_LOCALLY.md](docs/RUN_LOCALLY.md)). It is 1.0.0 because
three things are now promises: a shared link (`v=1`), the saved-data format (`/data/v1/`) and the
registry row formats keep working until a 2.0.0 ([docs/RELEASING.md](docs/RELEASING.md)).

Counted on release day with `python3 scripts/count_facts.py`: 26 trips and 205 stops, 109 389
stars, 40 star systems, 30 nebula and galaxy photographs, 21 moons (20 with a map), 20 landing
sites on the Moon and 12 on Mars, 72 spacecraft models, 29 layers, and 13 publishers' data
through 30 feeds.

The section below was written as the work landed, so some of its numbers are the day's own.

Five days, about fifty pull requests: the planetarium grew from nine trips to twenty-six, learned to
look up from the ground, learned to work with no network, and then, between 6 and 8 October, got
flybys that move the clock, forty star systems to fly into, a screen that plays on its own and the
Earth's air.

### Added
- **Sixteen new trips, 25 in all** (195 stops, 65 minutes of narration; a 26th and 205 stops by 8 October, see below): the constellations and
  the living Earth ([#465]); tonight from your street, why the Moon changes shape, the Sun today,
  the planets tonight and where we have driven on Mars ([#473]); the life of a star, black holes,
  through a telescope, a dark sky, asteroids that come close, satellites and junk, comets and
  meteors, the birth of the Solar System and back to the Moon ([#478]).
- **Present mode** for a classroom or a dome: a trip's words set large, no panels, a clicker's
  keys, and autoplay; after a trip ends you can keep flying from where it left you ([#473]).
- **The sky from the ground**: zoom, the air, constellation figures and grids,
  tonight's best passes and planets, and a red night mode ([#469]).
- **The nebulae from your own sky**: the 27 photographs show in the sky from the ground, at their
  true places and sizes, as faint as your sky, the Moon and the shutter make them ([#476]).
- **Other light**: the whole sky in infrared (WISE), microwaves (WMAP) or gamma rays (Fermi), in
  orbit and from the ground, false colour and labelled so ([#476]).
- **Stars are places**: fly to a star and it is a disc of its own size and colour; its card says
  the width is an estimate ([#476]).
- **Earth data overlays**: seven maps of measured data from NASA GIBS on the globe (sea
  temperature, sea ice, chlorophyll, vegetation, rain, aerosols, water vapour), each with its key,
  its date and its source ([#465]).
- **Maps for 20 moons**: every moon but Deimos now wears a public-domain map, and Phobos and
  Deimos have their measured shapes; flying to a world arrives on its lit face ([#464]).
- **The Earth, the Moon and Mars close up**: Blue Marble tiles for the Earth, shaded relief on the
  Moon and Mars, and the Sun as a star with today's numbered sunspot groups ([#474]).
- **Spacecraft in their own colours**: eight new NASA models (54 in all) and 24 rebuilt, lit by
  the world they are beside, with a contact shadow on the ground ([#466]).
- **The time scrubber**: a tape you drag, with steps of a minute, an hour or a day; **mission
  timelines** for eight missions; dated Today cards; an undo toast; and the debris in orbit, by the
  numbers ([#477]).
- **Share, embed, photo mode**: a share sheet made for a phone, one live object or one trip as an
  `<iframe>` ([docs/EMBEDDING.md](docs/EMBEDDING.md)), a photo mode with a frame and a caption, a
  page for every object, and a press page ([#475]).
- **Works with no network after one visit**: a service worker keeps the app, and the maps, models
  and sounds you have used; the status line says "Offline: showing saved copies from …" with the
  age of the oldest copy. Switch it off with `?sw=0`. No push notifications ([#467]).
- **Installable**, with a web manifest and home-screen icons; and a copy served from any folder,
  such as `http://server/space-radar/`, finds its saved data ([#467]).
- **Ready for contributors and classrooms**: a new README, [CONTRIBUTING.md](CONTRIBUTING.md), a
  code of conduct, a security policy, issue and pull-request templates, a one-page
  [design bar](docs/DESIGN_PRINCIPLES.md), [docs/RUN_LOCALLY.md](docs/RUN_LOCALLY.md) with
  `scripts/save_offline_data.py`, this changelog and a release workflow that publishes a zip that
  runs offline ([#463]).
- `scripts/test.sh` runs everything CI runs with one command ([#463]); `scripts/test.sh --quick`
  runs only the checks that touch the files you changed ([#467]).
- `tests/test_credits.py`: every data source and model in the registries must be credited ([#463]).
- The interface's rules are held by tests in CI ([#462]).

### Changed
- **A first visit is a third smaller**: 3.8 MB where it was 5.8 MB, counted uncompressed. The card,
  the trips, the spacecraft shapes and the deep-sky table are fetched when they are first wanted,
  and a deploy uploads the code without its comments (`scripts/minify_site.py`; the source in git
  and a local copy are unchanged, and there is still nothing to build to run it) ([#480]).
- **And half a megabyte lighter again**: 3.3 MB where it was 3.9 MB. The astronomy library is
  uploaded without its documentation (its licence stays), the cloud layer is the same picture at a
  lower WebP quality, and the byte gate no longer depends on how fast the machine that measures
  it is. An embedded frame of the Moon is 2.2 MB where it was 2.5 MB.
- Names and titles are set in the sans faces everywhere; the serif is gone ([#462]).
- The sky from the ground reads a small star file of its own instead of the 2.6 MB
  three-dimensional catalogue ([#476]).
- The giant planets are drawn with their flattened shape, and their rings were reworked ([#474]).
- The email subscription row is offered only where a subscription service is configured ([#462]).
- The refusals test takes minutes, not an hour ([#467]).
- [CREDITS.md](CREDITS.md) opens with a summary table and credits nine data sources the registry
  used and the file did not name ([#463]); README screenshots live under `assets/screenshots/`.

### Fixed
- Twelve trip stops on the Moon that stood on a black disc are shown in daylight, and the dark
  planets (Saturn, Jupiter, TRAPPIST-1's seven) are lit from the front ([#473]).
- A postcard's link now opens the sky at the exposure the picture was taken at ([#462]).
- Labels keep off the window's edge and rise above their own model; on a small phone the trip
  toolbar keeps the Voice button ([#462]).

### Added, 6 to 8 October ([#481] to [#519])
- **The sky from the ground, rounds two to four.** Constellation pictures and borders (the 85
  figures of Stellarium's modern sky culture, Free Art License), other peoples' skies, meteors and
  satellites in the air ([#481]); the sky's colour worked out from scattering, the land, 435 000
  more stars, time, and the deep sky tonight ([#497]); **Point your phone** at the sky, stars before
  lines, and rises and sets on the planets' cards ([#500]).
- **A flyby moves the clock.** Each craft has a small file of its own path from JPL Horizons;
  54 of 67 dated events set the clock and frame the craft with the world it passed. Cassini,
  Galileo, the Pioneers, and Apophis in 2029 ([#483]).
- **One continuous flight from the Earth to the edge**, and a light embed that boots a world or a
  crewed station in about 2.2 MB ([#486]).
- **Finding things and coming back**: ground arrivals that are pictures, search rows that say what a
  thing is, calendar files and the launch countdown ([#487]).
- **More models**: the ISS from NASA's full model and seven more NASA spacecraft ([#488]); craft
  nobody has published a mesh of, rebuilt from published dimensions, and models that go dark in a
  world's shadow ([#485]); four more NASA probes, MAVEN, Saturn V and the Shuttle on their pads,
  a shape per navigation constellation, and Surveyor ([#513]).
- **Worlds**: the giants from Hubble's 2025 maps as a second face ("As Hubble saw it"), Ceres and
  Vesta mapped on their shapes, Titan without seams ([#490]); Pluto and Charon in colour, Mercury,
  Venus's ground ([#484]); the eclipse's edges and path, Venus's haze, Saturn's bands, Mercury's
  relief, stars that glow and a pulsar's pulse ([#510]); the Earth's relief, air and storm tops, and
  dust, lightning and clouds on the other worlds ([#517]).
- **Forty star systems to fly into**, generated from the Archive's table, each with a computed
  habitable zone and cards that say what is measured ([#512]); a drawn, labelled **artist's
  impression** of a planet nobody has seen, and `#imagine=N` ([#514]).
- **A passport and one true sentence** on the home ([#491]); a share picture for every trip ([#495]).
- **The long tail** ([#496]): Earth events (fires, volcanoes, icebergs from NASA's EONET), the wind
  from NOAA's GFS, step by event on the clock, search icons and the photo mode's lens.
- **A screen that plays on its own**: reels of trips, a watchdog and kiosk manners ([#498]).
- **Trips, round five** ([#505]): flights that land on time, Just watch, one flight home.
- **Cards and live facts** ([#506]): a distance that ticks, a six-year curve, who is aboard, what
  just happened, the oldest things up there.
- **The public finishers** ([#509], [#516]): a scale badge and True size, a launch chip, Return to
  base, `?` for the keys, Andromeda's companions, a calm deep sky, the opening shot, Remind me and
  Seen it, and this week's story.
- **A new mark** for the tab, the home screen and the press kit ([#499]).
- **The narration, heard by a machine**: `scripts/listen_check.py` runs a speech-to-text round trip
  over every clip and a guard refuses a clip nothing has listened to; titles are said in one pass
  with the next sentence, and all 205 clips were rendered again ([#492], [#504]).

### Changed, 6 to 8 October
- **A first visit is 3.34 MB** where it was 3.86 MB (counted uncompressed, on a phone), then
  tightened again with WebP maps, GPU memory released for maps not on screen, and tighter budgets
  ([#494], [#511]). SGP4 for a big catalogue runs in a worker ([#507]).
- A regression walk of the whole product, `tools/walk.mjs`, found nine things where features meet;
  they are fixed ([#482]). A polish sweep ([#508]) put place-setting inside the Tonight view and
  made trips start at once.

### Fixed, 6 to 8 October
- **A privacy fix**: the browser's coordinates were handed to the app at full precision; the app now
  keeps 0.1 degrees (about 11 km) as the plan always said ([#489]).
- Search option rows are 48 px on a phone and never shrink ([#519]).

### Added, 12 and 13 October ([#1009] to [#1042])
- **Drift**: the camera wanders from one thing to the next with no route and no end, a few places
  in one neighbourhood and then the next one out, so it never jumps from the Earth to a galaxy.
  The first row of Just watch, or `#drift=1`; choose what to travel through, real models only,
  names on or off, three paces ([#1009], [#1031]).
- **Planets and moons shine by their real brightness** when they are small on screen: Venus
  outshines Sirius, and the Earth is a blue star from Mars ([#1010]).
- **The Sun, alive**: granules that are born and fade, loops on the limb at NOAA's active regions,
  flares NOAA reports and coronal mass ejections from NASA's list ([#1012], [#1034]).
- **Jupiter's weather**: eddies at the belt edges, turning ovals, the polar cyclones Juno found,
  and cloud detail close up, on Saturn, Uranus and Neptune too ([#1018], [#1032]).
- **Saturn's rings in fine**: Cassini's measured profile, with the Encke, Keeler, Huygens, Maxwell
  and Colombo gaps where they are, and the vortex inside the hexagon ([#1030]).
- **Mars has relief**: slopes and cast shadows from the laser altimeter's heights; Olympus Mons
  and Valles Marineris at a low Sun ([#1037]).
- **Ocean currents** under Earth data: streaks that follow the surface current, coloured by the
  water's temperature, from NOAA ([#1011], [#1031]).
- **The Earth's clouds stand up** from low orbit: tops lean toward you, throw longer shadows and
  keep the last light ([#1040]).
- **Two settings** in What to show: Quality (Auto, Low, Medium, High, Ultra) and the look,
  Measured or Film; Measured hides everything generated ([#1029]).
- **Cygnus from photographs**: the first craft whose shape was generated from NASA's pictures and
  cleaned by hand; its card says so ([#1036]).
- **The site says what it is**: `build.json` names the commit it was built from, the Sources sheet
  shows it, and a check opens an issue when the site or a dataset is a day behind ([#1028]).

### Changed, 12 and 13 October
- **The trips have a new voice** (Kokoro `af_heart`): sentences carried in one breath, pauses
  that vary, a natural pace; 59 minutes where there were 66 ([#1042]).
- **Pluto wears NASA's own colour map**, and Pluto and Charon no longer end on a hard line where
  nobody imaged them ([#1021], [#1033]).
- **The open sea reads as water**: the close-up Earth no longer shows the sea floor's survey
  tracks ([#1041]).
- "Sources" now counts publishers and "feeds" counts what is read from them, everywhere ([#1028]).

### For contributors, 12 and 13 October
- **A look from a machine that has time**: the `look` workflow photographs any branch in a real
  browser on a GitHub runner and fails on a page error ([#1024]).
- **A pull request that changes what is drawn shows a picture**, and a check holds it ([#1038]).

## [0.5.0] - 2026-10-04

The planetarium release: a new interface, a voice, and real pictures of the sky.

### Added
- **Narrated trips**: every stop of every guided trip can be read aloud, with captions. The voice
  is synthetic and says so.
- **Photographs of 27 nebulae and galaxies** on the sky, from ESA/Hubble, ESO and NOIRLab, with an
  exposure control: Eye, Camera, Deep.
- **The Moon and Mars get sharper as you come close**: map tiles from NASA Solar System Treks.
- **Weather on other worlds**: lightning on Earth, moving cloud bands on the giants, Mars's seasons.
- **The aurora** on the night side, from NOAA's forecast; who is aboard the ISS and Tiangong.
- **Tonight**: what crosses your sky in the next hours, worked out in the background.
- A share sheet with a postcard, a link and text; an email-only subscription for launches and
  meteor showers; trip cards with pictures; a controls hint shown once.
- Pages for search engines built from the cards' own words; a tool that renders a trip as a video.

### Changed
- **One sidebar, one tool rail, one time pill**: the whole desktop interface was rebuilt, and the
  phone got a single sheet with three heights.
- The object card leads with three numbers and four actions.
- "What to show" is grouped under four headings with counts and a filter.
- Comets come from JPL's Small-Body Database instead of the Minor Planet Center.
- A first visit is back under 5.6 MB.

### Fixed
- An object of no known kind is no longer called a satellite.
- Orbiters are no longer drawn a third the size of Mars on the solar-system view.
- Models no longer balloon as a trip leaves a stop.

## [0.4.0] - 2026-09-30

Light, air and the live Earth.

### Added
- **Today's clouds** on the Earth from NASA GIBS, and the tropical storms turning now from GDACS.
- **Atmospheres** on Earth, Mars, Venus and Titan; physically lit planets; Saturn's rings lit from
  both sides, with the planet's shadow on them.
- **Track an object**: brackets and a tag on the selection, its ground track on the globe, ride
  along, the next ninety minutes of sunlight and shadow on the card.
- "Below it now": the country or sea under any Earth orbiter, with no network call.
- One control (or the H key) hides every panel; the screen as a printable postcard.
- Sharper maps on capable devices (a 4k tier); self-hosted typefaces.

### Changed
- Byte budgets are written down in `registry/budgets.yaml` and held by tests.
- The saved copy of a source is drawn at once and refreshed behind itself; a failed refresh keeps
  the last good copy instead of publishing an empty one.

### Fixed
- The visitor's city is guessed from their own UTC offset; deep links resolve names and catalogue
  numbers; labels never sit under a panel; counts agree across the whole panel.

## [0.3.0] - 2026-09-26

Beyond the Earth.

### Added
- **Twenty-one more worlds** you can search, fly to and read: Pluto, Jupiter's and Saturn's big
  moons, Phobos and Deimos, Titan, Triton, Charon, Uranus's five; eight dwarf planets and the two
  interstellar visitors, each where JPL's orbit puts it today.
- **Six new trips**: where we have landed on the Moon, out past Jupiter, from your ground to the
  space station, a year in a minute, chasing the solar eclipse, and travel to exoplanets
  (TRAPPIST-1 at its own scale).
- Eclipses computed in the browser, with the Moon's shadow drawn on the Earth.
- **Deep links**: a trip at a stop, an object, a time and a place in the address, and a share page
  with a picture for every trip.
- **Sound**, off until you turn it on: four public-domain music beds and three stings.
- Twenty-one more landing sites and ten more deep-space craft, each with a cited source.

### Fixed
- Dozens of cards corrected to say only what is true: JWST's distance, Ceres's class, Tiangong's
  name, spent rocket stages that were listed as launches.
- A first visit on a phone became 730 kB lighter.

## [0.2.0] - 2026-09-12

Honest shapes and an honest sky.

### Added
- **The scale ladder**: 119 614 stars in three dimensions, the Milky Way, deep-sky objects, Local
  Group galaxies, black holes and pulsars with sourced fact sheets, every confirmed exoplanet.
- **Shapes for the long tail**: procedural models for Starlink, OneWeb, navigation satellites,
  radar imagers and about fifty launch vehicles, each checked against a triangle budget.
- Labels over the scene, colour keys, sunlit-or-shadow on every dot, one lap of orbit for the
  selection, a trajectory chart, one line of space weather, a "Coming up" list.
- A data-saver mode and a frame-rate guard that lowers detail on slow devices.

### Changed
- A 3D model that ships must have a registry row, a licence and a credit; CI refuses one without.

### Fixed
- Rockets point where they are going (they had been drawn 87.5 degrees out); Tiangong's solar
  arrays are attached; Terra is no longer a flat cut-out; the Milky Way no longer paints over the
  Earth.

## [0.1.0] - 2026-09-07

The first public map.

### Added
- Every tracked satellite at its real position, worked out in the browser with SGP4 from
  CelesTrak's elements; upcoming launches; the Deep Space Network's live links; asteroids and
  comets on their orbits; pads, dishes and observatories on the ground.
- The Sun, Moon and planets computed with no network call.
- Guided trips; "the odd things we sent"; search with fly-to; NASA 3D models loaded as you approach.
- A registry of YAML files as the architecture, with generated mirrors and a validator in CI.
- No server, no database, no build step.

[Unreleased]: https://github.com/Sara-Managed-Projects/space-radar/compare/v3.0.1...HEAD
[3.0.1]: https://github.com/Sara-Managed-Projects/space-radar/compare/v3.0.0...v3.0.1
[3.0.0]: https://github.com/Sara-Managed-Projects/space-radar/compare/v2.0.1...v3.0.0
[2.0.1]: https://github.com/Sara-Managed-Projects/space-radar/compare/v2.0.0...v2.0.1
[2.0.0]: https://github.com/Sara-Managed-Projects/space-radar/compare/v1.9.0...v2.0.0
[1.9.0]: https://github.com/Sara-Managed-Projects/space-radar/releases/tag/v1.9.0
[1.8.0]: https://github.com/Sara-Managed-Projects/space-radar/releases/tag/v1.8.0
[1.7.9]: https://github.com/Sara-Managed-Projects/space-radar/releases/tag/v1.7.9
[1.7.8]: https://github.com/Sara-Managed-Projects/space-radar/releases/tag/v1.7.8
[1.7.7]: https://github.com/Sara-Managed-Projects/space-radar/releases/tag/v1.7.7
[1.7.6]: https://github.com/Sara-Managed-Projects/space-radar/releases/tag/v1.7.6
[1.7.5]: https://github.com/Sara-Managed-Projects/space-radar/releases/tag/v1.7.5
[1.7.4]: https://github.com/Sara-Managed-Projects/space-radar/releases/tag/v1.7.4
[1.7.3]: https://github.com/Sara-Managed-Projects/space-radar/releases/tag/v1.7.3
[1.7.2]: https://github.com/Sara-Managed-Projects/space-radar/releases/tag/v1.7.2
[1.7.1]: https://github.com/Sara-Managed-Projects/space-radar/releases/tag/v1.7.1
[1.7.0]: https://github.com/Sara-Managed-Projects/space-radar/releases/tag/v1.7.0
[1.6.3]: https://github.com/Sara-Managed-Projects/space-radar/releases/tag/v1.6.3
[1.6.2]: https://github.com/Sara-Managed-Projects/space-radar/releases/tag/v1.6.2
[1.6.1]: https://github.com/Sara-Managed-Projects/space-radar/releases/tag/v1.6.1
[1.6.0]: https://github.com/Sara-Managed-Projects/space-radar/releases/tag/v1.6.0
[1.5.0]: https://github.com/Sara-Managed-Projects/space-radar/releases/tag/v1.5.0
[1.4.0]: https://github.com/Sara-Managed-Projects/space-radar/releases/tag/v1.4.0
[1.3.0]: https://github.com/Sara-Managed-Projects/space-radar/releases/tag/v1.3.0
[1.2.0]: https://github.com/Sara-Managed-Projects/space-radar/releases/tag/v1.2.0
[1.1.0]: https://github.com/Sara-Managed-Projects/space-radar/releases/tag/v1.1.0
[1.0.0]: https://github.com/Sara-Managed-Projects/space-radar/releases/tag/v1.0.0
[#462]: https://github.com/Sara-Managed-Projects/space-radar/pull/462
[#463]: https://github.com/Sara-Managed-Projects/space-radar/pull/463
[#464]: https://github.com/Sara-Managed-Projects/space-radar/pull/464
[#465]: https://github.com/Sara-Managed-Projects/space-radar/pull/465
[#466]: https://github.com/Sara-Managed-Projects/space-radar/pull/466
[#467]: https://github.com/Sara-Managed-Projects/space-radar/pull/467
[#469]: https://github.com/Sara-Managed-Projects/space-radar/pull/469
[#473]: https://github.com/Sara-Managed-Projects/space-radar/pull/473
[#474]: https://github.com/Sara-Managed-Projects/space-radar/pull/474
[#475]: https://github.com/Sara-Managed-Projects/space-radar/pull/475
[#476]: https://github.com/Sara-Managed-Projects/space-radar/pull/476
[#477]: https://github.com/Sara-Managed-Projects/space-radar/pull/477
[#478]: https://github.com/Sara-Managed-Projects/space-radar/pull/478
[#480]: https://github.com/Sara-Managed-Projects/space-radar/pull/480
[#481]: https://github.com/Sara-Managed-Projects/space-radar/pull/481
[#482]: https://github.com/Sara-Managed-Projects/space-radar/pull/482
[#483]: https://github.com/Sara-Managed-Projects/space-radar/pull/483
[#484]: https://github.com/Sara-Managed-Projects/space-radar/pull/484
[#485]: https://github.com/Sara-Managed-Projects/space-radar/pull/485
[#486]: https://github.com/Sara-Managed-Projects/space-radar/pull/486
[#487]: https://github.com/Sara-Managed-Projects/space-radar/pull/487
[#488]: https://github.com/Sara-Managed-Projects/space-radar/pull/488
[#489]: https://github.com/Sara-Managed-Projects/space-radar/pull/489
[#490]: https://github.com/Sara-Managed-Projects/space-radar/pull/490
[#491]: https://github.com/Sara-Managed-Projects/space-radar/pull/491
[#492]: https://github.com/Sara-Managed-Projects/space-radar/pull/492
[#494]: https://github.com/Sara-Managed-Projects/space-radar/pull/494
[#495]: https://github.com/Sara-Managed-Projects/space-radar/pull/495
[#496]: https://github.com/Sara-Managed-Projects/space-radar/pull/496
[#497]: https://github.com/Sara-Managed-Projects/space-radar/pull/497
[#498]: https://github.com/Sara-Managed-Projects/space-radar/pull/498
[#499]: https://github.com/Sara-Managed-Projects/space-radar/pull/499
[#500]: https://github.com/Sara-Managed-Projects/space-radar/pull/500
[#504]: https://github.com/Sara-Managed-Projects/space-radar/pull/504
[#505]: https://github.com/Sara-Managed-Projects/space-radar/pull/505
[#506]: https://github.com/Sara-Managed-Projects/space-radar/pull/506
[#507]: https://github.com/Sara-Managed-Projects/space-radar/pull/507
[#508]: https://github.com/Sara-Managed-Projects/space-radar/pull/508
[#509]: https://github.com/Sara-Managed-Projects/space-radar/pull/509
[#510]: https://github.com/Sara-Managed-Projects/space-radar/pull/510
[#511]: https://github.com/Sara-Managed-Projects/space-radar/pull/511
[#512]: https://github.com/Sara-Managed-Projects/space-radar/pull/512
[#513]: https://github.com/Sara-Managed-Projects/space-radar/pull/513
[#514]: https://github.com/Sara-Managed-Projects/space-radar/pull/514
[#516]: https://github.com/Sara-Managed-Projects/space-radar/pull/516
[#517]: https://github.com/Sara-Managed-Projects/space-radar/pull/517
[#519]: https://github.com/Sara-Managed-Projects/space-radar/pull/519
[#905]: https://github.com/Sara-Managed-Projects/space-radar/pull/905
[#1009]: https://github.com/Sara-Managed-Projects/space-radar/pull/1009
[#1010]: https://github.com/Sara-Managed-Projects/space-radar/pull/1010
[#1011]: https://github.com/Sara-Managed-Projects/space-radar/pull/1011
[#1012]: https://github.com/Sara-Managed-Projects/space-radar/pull/1012
[#1018]: https://github.com/Sara-Managed-Projects/space-radar/pull/1018
[#1021]: https://github.com/Sara-Managed-Projects/space-radar/pull/1021
[#1024]: https://github.com/Sara-Managed-Projects/space-radar/pull/1024
[#1028]: https://github.com/Sara-Managed-Projects/space-radar/pull/1028
[#1029]: https://github.com/Sara-Managed-Projects/space-radar/pull/1029
[#1030]: https://github.com/Sara-Managed-Projects/space-radar/pull/1030
[#1031]: https://github.com/Sara-Managed-Projects/space-radar/pull/1031
[#1032]: https://github.com/Sara-Managed-Projects/space-radar/pull/1032
[#1033]: https://github.com/Sara-Managed-Projects/space-radar/pull/1033
[#1034]: https://github.com/Sara-Managed-Projects/space-radar/pull/1034
[#1036]: https://github.com/Sara-Managed-Projects/space-radar/pull/1036
[#1037]: https://github.com/Sara-Managed-Projects/space-radar/pull/1037
[#1038]: https://github.com/Sara-Managed-Projects/space-radar/pull/1038
[#1040]: https://github.com/Sara-Managed-Projects/space-radar/pull/1040
[#1041]: https://github.com/Sara-Managed-Projects/space-radar/pull/1041
[#1042]: https://github.com/Sara-Managed-Projects/space-radar/pull/1042
[#1052]: https://github.com/Sara-Managed-Projects/space-radar/pull/1052
[#1054]: https://github.com/Sara-Managed-Projects/space-radar/pull/1054
[#1055]: https://github.com/Sara-Managed-Projects/space-radar/pull/1055
[#1056]: https://github.com/Sara-Managed-Projects/space-radar/pull/1056
[#1057]: https://github.com/Sara-Managed-Projects/space-radar/pull/1057
[#1058]: https://github.com/Sara-Managed-Projects/space-radar/pull/1058
[#1059]: https://github.com/Sara-Managed-Projects/space-radar/pull/1059
[#1060]: https://github.com/Sara-Managed-Projects/space-radar/pull/1060
[#1061]: https://github.com/Sara-Managed-Projects/space-radar/pull/1061
[#1062]: https://github.com/Sara-Managed-Projects/space-radar/pull/1062
[#1063]: https://github.com/Sara-Managed-Projects/space-radar/pull/1063
[#1065]: https://github.com/Sara-Managed-Projects/space-radar/pull/1065
[#1066]: https://github.com/Sara-Managed-Projects/space-radar/pull/1066
[#1068]: https://github.com/Sara-Managed-Projects/space-radar/pull/1068
[#1069]: https://github.com/Sara-Managed-Projects/space-radar/pull/1069
[#1070]: https://github.com/Sara-Managed-Projects/space-radar/pull/1070
[#1071]: https://github.com/Sara-Managed-Projects/space-radar/pull/1071
[#1072]: https://github.com/Sara-Managed-Projects/space-radar/pull/1072
[#1073]: https://github.com/Sara-Managed-Projects/space-radar/pull/1073
[#1074]: https://github.com/Sara-Managed-Projects/space-radar/pull/1074
[#1173]: https://github.com/Sara-Managed-Projects/space-radar/pull/1173
[#1174]: https://github.com/Sara-Managed-Projects/space-radar/pull/1174
[#1175]: https://github.com/Sara-Managed-Projects/space-radar/pull/1175
[#1176]: https://github.com/Sara-Managed-Projects/space-radar/pull/1176
[#1177]: https://github.com/Sara-Managed-Projects/space-radar/pull/1177
[#1178]: https://github.com/Sara-Managed-Projects/space-radar/pull/1178
[#1183]: https://github.com/Sara-Managed-Projects/space-radar/pull/1183
[#1184]: https://github.com/Sara-Managed-Projects/space-radar/pull/1184
[#1185]: https://github.com/Sara-Managed-Projects/space-radar/pull/1185
[#1186]: https://github.com/Sara-Managed-Projects/space-radar/pull/1186
[#1192]: https://github.com/Sara-Managed-Projects/space-radar/pull/1192
[#1193]: https://github.com/Sara-Managed-Projects/space-radar/pull/1193
[#1194]: https://github.com/Sara-Managed-Projects/space-radar/pull/1194
[#1195]: https://github.com/Sara-Managed-Projects/space-radar/pull/1195
[#1196]: https://github.com/Sara-Managed-Projects/space-radar/pull/1196
[#1197]: https://github.com/Sara-Managed-Projects/space-radar/pull/1197
[#1198]: https://github.com/Sara-Managed-Projects/space-radar/pull/1198
[#1200]: https://github.com/Sara-Managed-Projects/space-radar/pull/1200
[#1201]: https://github.com/Sara-Managed-Projects/space-radar/pull/1201
[#1202]: https://github.com/Sara-Managed-Projects/space-radar/pull/1202
[#1205]: https://github.com/Sara-Managed-Projects/space-radar/pull/1205
[#1207]: https://github.com/Sara-Managed-Projects/space-radar/pull/1207
[#1208]: https://github.com/Sara-Managed-Projects/space-radar/pull/1208
[#1209]: https://github.com/Sara-Managed-Projects/space-radar/pull/1209
[#1210]: https://github.com/Sara-Managed-Projects/space-radar/pull/1210
[#1211]: https://github.com/Sara-Managed-Projects/space-radar/pull/1211
[#1212]: https://github.com/Sara-Managed-Projects/space-radar/pull/1212
[#1213]: https://github.com/Sara-Managed-Projects/space-radar/pull/1213
[#1214]: https://github.com/Sara-Managed-Projects/space-radar/pull/1214
[#1215]: https://github.com/Sara-Managed-Projects/space-radar/pull/1215
[#1216]: https://github.com/Sara-Managed-Projects/space-radar/pull/1216
[#1217]: https://github.com/Sara-Managed-Projects/space-radar/pull/1217
[#1218]: https://github.com/Sara-Managed-Projects/space-radar/pull/1218
[#1219]: https://github.com/Sara-Managed-Projects/space-radar/pull/1219
[#1220]: https://github.com/Sara-Managed-Projects/space-radar/pull/1220
[#1221]: https://github.com/Sara-Managed-Projects/space-radar/pull/1221
[#1222]: https://github.com/Sara-Managed-Projects/space-radar/pull/1222
[#1223]: https://github.com/Sara-Managed-Projects/space-radar/pull/1223
[#1224]: https://github.com/Sara-Managed-Projects/space-radar/pull/1224
[#1225]: https://github.com/Sara-Managed-Projects/space-radar/pull/1225
[#1226]: https://github.com/Sara-Managed-Projects/space-radar/pull/1226
[#1227]: https://github.com/Sara-Managed-Projects/space-radar/pull/1227
[#1228]: https://github.com/Sara-Managed-Projects/space-radar/pull/1228
[#1235]: https://github.com/Sara-Managed-Projects/space-radar/pull/1235
[#1236]: https://github.com/Sara-Managed-Projects/space-radar/pull/1236
[#1237]: https://github.com/Sara-Managed-Projects/space-radar/pull/1237
[#1238]: https://github.com/Sara-Managed-Projects/space-radar/pull/1238
[#1239]: https://github.com/Sara-Managed-Projects/space-radar/pull/1239
[#1240]: https://github.com/Sara-Managed-Projects/space-radar/pull/1240
[#1241]: https://github.com/Sara-Managed-Projects/space-radar/pull/1241
[#1244]: https://github.com/Sara-Managed-Projects/space-radar/pull/1244
[#1245]: https://github.com/Sara-Managed-Projects/space-radar/pull/1245
[#1246]: https://github.com/Sara-Managed-Projects/space-radar/pull/1246
[#1247]: https://github.com/Sara-Managed-Projects/space-radar/pull/1247
[#1248]: https://github.com/Sara-Managed-Projects/space-radar/pull/1248
[#1249]: https://github.com/Sara-Managed-Projects/space-radar/pull/1249
[#1250]: https://github.com/Sara-Managed-Projects/space-radar/pull/1250
[#1251]: https://github.com/Sara-Managed-Projects/space-radar/pull/1251
[#1252]: https://github.com/Sara-Managed-Projects/space-radar/pull/1252
[#1253]: https://github.com/Sara-Managed-Projects/space-radar/pull/1253
[#1254]: https://github.com/Sara-Managed-Projects/space-radar/pull/1254
[#1255]: https://github.com/Sara-Managed-Projects/space-radar/pull/1255
[#1256]: https://github.com/Sara-Managed-Projects/space-radar/pull/1256
[#1257]: https://github.com/Sara-Managed-Projects/space-radar/pull/1257
[#1258]: https://github.com/Sara-Managed-Projects/space-radar/pull/1258
[#1259]: https://github.com/Sara-Managed-Projects/space-radar/pull/1259
[#1260]: https://github.com/Sara-Managed-Projects/space-radar/pull/1260
[#1261]: https://github.com/Sara-Managed-Projects/space-radar/pull/1261
[#1262]: https://github.com/Sara-Managed-Projects/space-radar/pull/1262
[#1263]: https://github.com/Sara-Managed-Projects/space-radar/pull/1263
[#1288]: https://github.com/Sara-Managed-Projects/space-radar/pull/1288
[#1289]: https://github.com/Sara-Managed-Projects/space-radar/pull/1289
[#1290]: https://github.com/Sara-Managed-Projects/space-radar/pull/1290
[#1291]: https://github.com/Sara-Managed-Projects/space-radar/pull/1291
[#1292]: https://github.com/Sara-Managed-Projects/space-radar/pull/1292
[#1293]: https://github.com/Sara-Managed-Projects/space-radar/pull/1293
[#1294]: https://github.com/Sara-Managed-Projects/space-radar/pull/1294
[#1295]: https://github.com/Sara-Managed-Projects/space-radar/pull/1295
[#1296]: https://github.com/Sara-Managed-Projects/space-radar/pull/1296
[#1297]: https://github.com/Sara-Managed-Projects/space-radar/pull/1297
[#1298]: https://github.com/Sara-Managed-Projects/space-radar/pull/1298
[#1300]: https://github.com/Sara-Managed-Projects/space-radar/pull/1300
[#1301]: https://github.com/Sara-Managed-Projects/space-radar/pull/1301
[#1305]: https://github.com/Sara-Managed-Projects/space-radar/pull/1305
[#1307]: https://github.com/Sara-Managed-Projects/space-radar/pull/1307
[#1308]: https://github.com/Sara-Managed-Projects/space-radar/pull/1308
[#1309]: https://github.com/Sara-Managed-Projects/space-radar/pull/1309
[#1310]: https://github.com/Sara-Managed-Projects/space-radar/pull/1310
[#1311]: https://github.com/Sara-Managed-Projects/space-radar/pull/1311
[#1312]: https://github.com/Sara-Managed-Projects/space-radar/pull/1312
[#1313]: https://github.com/Sara-Managed-Projects/space-radar/pull/1313
[#1314]: https://github.com/Sara-Managed-Projects/space-radar/pull/1314
