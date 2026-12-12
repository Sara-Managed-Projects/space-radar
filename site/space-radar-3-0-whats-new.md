# Space Radar 3.0: What’s New in the Free 3D Map of Space

> Find the star of your birth year, follow 2 552 hazardous asteroids and every launch since Sputnik, fly out to half a million galaxies, and watch the Deep Space Network at work. Plus one account for every Space Radar site, a door for your AI, and what is still missing.

By Space Radar. Published 2026-12-09. Category: How It's Built. Tags: Space Radar, release 3.0, 3D map of space, open source, astronomy app, MCP. 22 min read.
Canonical: http://127.0.0.1:8177/space-radar-3-0-whats-new/

Type your birthday into Space Radar and it finds a named star exactly as many light-years away as you are years old. The light reaching your eyes from it tonight set off around the day you were born. That is the friendliest of about 120 changes in **Space Radar 3.0.0**, released on 9 December 2026. The free, open-source 3D map of space now also shows 2 552 potentially hazardous asteroids, every orbital launch since 1957, the Deep Space Network’s conversations as they happen and almost half a million galaxies of the cosmic web. Around the map there is now one account for every Space Radar site, a way to plug the map into your own AI assistant, and two optional paid plans. Free stays the whole map.

Below, the release is grouped by what you might want to do: look up tonight, follow asteroids and rockets, fly into deep space, watch live operations, teach, or build on it. Each section links to the pull requests on GitHub, so you can see exactly what shipped. Nothing breaks: every link made with 2.0.1, tours included, still opens. At the end is an honest list of what is not there yet.

- **~120** changes to the map since 2.0.1, in 115 merged pull requests
- **479 408** galaxies from DESI’s first data release, out to 12 billion light-years
- **7 223** orbital launch attempts since Sputnik, in one sortable table
- **11** languages for the map, its pages and the new wiki

## Look up tonight (and on your birthday)

**The star of your year.** Give the map a date, and if you like a town, and it names the star whose distance in light-years matches your age. The card is careful about how sure it can be: a star 40 light-years away is rarely known to the day, so it gives the range from Gaia’s or Hipparcos’s measurement error and says which one it used. Beside it is the sky of that day, the Moon’s phase and the planets in the evening. Under four years old, the card tells the truth: no star is that close yet, and it names the date when the light that left Proxima Centauri on your birthday will arrive. The card comes in wide, square and story shapes to download or share. Try an example birthday: [https://www.spaceradar.ai/#born=1990-06-12](https://www.spaceradar.ai/#born=1990-06-12). The date stays in the page and its address; nothing is stored or sent. ([#1475](https://github.com/Sara-Managed-Projects/space-radar/pull/1475)) We wrote the whole story in [the star of your birth year](https://blog.spaceradar.ai/star-of-your-birth-year-light-years/).

**A sky calendar, and “will I see it?” for 2 August 2027.** The Tonight tab has a month-by-month calendar of eclipses, meteor showers, full Moons, planets meeting, solstices and launches. Any row opens the map at that moment, and any event goes into your own calendar as an .ics file or a feed you subscribe to. Next to it is a checker for the total solar eclipse of 2 August 2027. Type a town (the map knows its own cities plus 587 places along the eclipse’s path) and it says whether you get totality, a partial eclipse or nothing, how much of the Sun is covered, the four contact times in UTC and your time, and how high the Sun stands. It is worked out in the page from NASA’s Besselian elements, and nothing you type leaves it. Luxor, for example, gets 6 minutes 21 seconds of totality: [https://www.spaceradar.ai/#cat=eclipse:Luxor](https://www.spaceradar.ai/#cat=eclipse:Luxor). ([#1478](https://github.com/Sara-Managed-Projects/space-radar/pull/1478)) More in [will I see the 2027 eclipse?](https://blog.spaceradar.ai/eclipse-2027-will-i-see-it-checker/)

![The eclipse checker in Space Radar’s side panel showing Luxor, Egypt: total, 6 min 21 s of darkness, with begin, totality and end times in UTC and local time, next to a globe with the Moon’s shadow track crossing North Africa and Arabia](/media/space-radar-3-0-whats-new/eclipse-checker-luxor.jpg)
*Luxor on 2 August 2027: total, 6 min 21 s, with the Sun 82 degrees up at maximum. The pale band on the globe is the path of totality.*

The sky events pages at [/events/](https://www.spaceradar.ai/events/) grew too: every full Moon to May 2028 with its traditional name, three lunar eclipses, Venus meeting Saturn and Mars, and five more meteor showers of 2027, each with a calendar file that reminds you the day before. ([#1412](https://github.com/Sara-Managed-Projects/space-radar/pull/1412))

Three smaller things for watching the sky. The Earth’s and the Sun’s cards now carry NOAA’s Kp index, the measure of geomagnetic storms, with its three-day forecast and a button for the aurora layer. The space station’s card has a Live camera row: one press opens NASA’s live video in YouTube’s privacy-enhanced player, and nothing from YouTube loads before that press (the row warns you the picture is often dark). And a day card at the top of Today says what happened in space on this date and where the Moon and planets are. ([#1474](https://github.com/Sara-Managed-Projects/space-radar/pull/1474))

Our favourite small one: **constellations from the side.** Open Orion, the Big Dipper, Cassiopeia, the Southern Cross, Scorpius, Leo or any of the 88 figures, and the camera swings up to a quarter turn round it. The familiar shape comes apart, because its stars are at very different distances, and each one is labelled with its distance. [https://www.spaceradar.ai/#figure=orion](https://www.spaceradar.ai/#figure=orion) ([#1452](https://github.com/Sara-Managed-Projects/space-radar/pull/1452))

## Asteroids and launches

**2 552 potentially hazardous asteroids.** Tick “Hazardous asteroids” in What to show and every asteroid that JPL’s Small-Body Database flags appears where it is today: rocks of about 140 metres or more whose orbits come within 0.05 au (about 7.5 million km) of the Earth’s. Each card gives the closest the two orbits come and says plainly that “potentially hazardous” is a definition, not a forecast. We checked the motion against JPL Horizons for 40 of them: the median miss is 0.0001 au five months out and 0.0004 au a year out. The file is 145 kB and loads only when you tick the box. ([#1413](https://github.com/Sara-Managed-Projects/space-radar/pull/1413), [#1415](https://github.com/Sara-Managed-Projects/space-radar/pull/1415))

![The inner Solar System in Space Radar seen nearly edge-on, with the planets’ orbits as thin lines and a thick swarm of orange dots, the potentially hazardous asteroids, crowded around the orbits of Mercury, Venus, Earth and Mars](/media/space-radar-3-0-whats-new/hazardous-asteroids.jpg)
*The hazardous asteroids layer, seen from the side. They cluster in the plane of the planets, near the Earth’s orbit, because that is how they were chosen.*

**Near-Earth asteroids as a table.** A new catalogue lists 4 421 of the 43 166 known near-Earth asteroids: every hazardous one, every one about a kilometre across or larger, and every one passing within 0.05 au in the next ten years. Sort by size, by the next close pass (in lunar distances), by MOID or by delta-v, a rough measure of how cheap a rock would be to reach. A row flies to the asteroid and draws its orbit; [https://www.spaceradar.ai/#cat=asteroids:2024%20YR4](https://www.spaceradar.ai/#cat=asteroids:2024%20YR4) opens the one that made headlines in early 2025. A switch adds the brightest numbered asteroids as points, up to 99 940 of the 895 910 known. ([#1478](https://github.com/Sara-Managed-Projects/space-radar/pull/1478))

**Every orbital launch since 1957.** All 7 223 launch attempts from Jonathan McDowell’s General Catalog of Artificial Space Objects (GCAT, CC BY 4.0) are in one table, sortable by date, rocket, site, payload or outcome. Press Replay and the years play on the globe, each launch an arc rising from its pad, from the space race of the 1960s to the launch boom of the 2020s. [https://www.spaceradar.ai/#cat=launches:1969](https://www.spaceradar.ai/#cat=launches:1969) opens the year of Apollo 11, and there is a page for every year at [/launches/](https://www.spaceradar.ai/launches/). ([#1478](https://github.com/Sara-Managed-Projects/space-radar/pull/1478)) The long version: [every orbital launch since 1957](https://blog.spaceradar.ai/every-orbital-launch-since-1957/).

The Earth tab also starts with a row of chips for the big satellite networks (Starlink, OneWeb, GPS, Galileo, BeiDou, Kuiper, Qianfan, the stations, debris and more), each with the count the map holds right now. Search now understands short questions, worked out in the page with no service behind it: “starlink over Spain”, “satellites launched this week”, “debris over Japan”. ([#1475](https://github.com/Sara-Managed-Projects/space-radar/pull/1475))

## Deep sky in 3D

**The cosmic web.** Fly out past 150 million light-years and 479 408 galaxies from DESI’s first data release appear, each placed at the distance its redshift gives, out to 12 billion light-years. Where galaxies crowd, their light adds up into clumps and walls, and the voids between stay dark. A new far place, “The cosmic web”, flies you out to see the survey’s northern wedge from outside. A line in the corner says whose galaxies these are and that DESI covered 29 % of the sky; the rest is empty because it was not observed, not because nothing is there. The data loads only out there: up to 2.9 MB on a desktop and 1.5 MB on a phone. ([#1517](https://github.com/Sara-Managed-Projects/space-radar/pull/1517), [#1523](https://github.com/Sara-Managed-Projects/space-radar/pull/1523))

![A wide fan of pale blue points opening upward from a single point, with a smaller fan pointing down beneath it: DESI’s galaxies seen from outside, with Space Radar’s side panel on the left listing far places](/media/space-radar-3-0-whats-new/cosmic-web-desi.jpg)
*Arriving at “The cosmic web”. The two fans are the parts of the sky DESI observed, north and south; the dark between them was not surveyed.*

**More than twenty objects rebuilt in three dimensions.** A photograph is flat, but a galaxy or a nebula is not. For this release we read shapes off real photographs and published models and rebuilt them as clouds of points you can fly round: the Butterfly, Saturn and Eskimo nebulae and Thor’s Helmet; the Cartwheel Galaxy, Hoag’s Object, the Needle Galaxy and the Bullet Cluster; the supernova remnants IC 443, Tycho and SN 1006, the Boomerang and the Bubble; and M82 with its galactic wind, El Gordo and the Radcliffe Wave, joining Cassiopeia A, the Homunculus, the Crab and SN 1987A. Each card says the shape is reconstructed, and what was assumed: the Cartwheel is a thin disc tilted 41 degrees, read off the Webb picture, and in the Bullet Cluster the dark matter is inferred, not seen, so it is not drawn. ([#1487](https://github.com/Sara-Managed-Projects/space-radar/pull/1487), [#1491](https://github.com/Sara-Managed-Projects/space-radar/pull/1491), [#1493](https://github.com/Sara-Managed-Projects/space-radar/pull/1493), [#1501](https://github.com/Sara-Managed-Projects/space-radar/pull/1501)) Try [https://www.spaceradar.ai/#at=m82](https://www.spaceradar.ai/#at=m82).

![Three views side by side: on the left the James Webb Space Telescope’s photograph of the Cartwheel Galaxy, a pink and blue ring round a bright core; in the middle Space Radar’s 3D version seen face-on, closely matching it; on the right the same 3D galaxy turned 85 degrees, a thin glowing sliver](/media/space-radar-3-0-whats-new/cartwheel-3d.jpg)
*The Cartwheel Galaxy: Webb’s photograph (left), Space Radar’s reconstruction on arrival (middle) and turned 85 degrees (right), where it shows it is a thin disc.*

**Stars that are not round.** Vega, Altair, Regulus, Rasalhague, Alderamin and Caph spin so fast that they bulge at the equator, and interferometers have measured it. They are now drawn flattened, turned the way their spin axis points, and darker at the equator than at the poles. Regulus is 4.21 Suns wide across its equator. Antares has a measured width too: 682 ± 116 times the Sun’s radius. ([#1416](https://github.com/Sara-Managed-Projects/space-radar/pull/1416), [#1543](https://github.com/Sara-Managed-Projects/space-radar/pull/1543))

**The exoplanet explorer** plots every confirmed planet around another star against any two of eleven numbers, from year length to the starlight it receives. When starlight is on an axis, the habitable zone is shaded (Kopparapu et al. 2014). Four views are one tap away, plus “New this month” for planets the NASA Exoplanet Archive added in the last 30 days, and a tap on a dot flies to that planet. [https://www.spaceradar.ai/#cat=exoplanets:insol,starTeff](https://www.spaceradar.ai/#cat=exoplanets:insol,starTeff) ([#1478](https://github.com/Sara-Managed-Projects/space-radar/pull/1478), [#1533](https://github.com/Sara-Managed-Projects/space-radar/pull/1533))

**Closer to home.** Intuitive Machines’ Athena lander (IM-2) is on the Moon as it ended up in March 2025: lying on its side in a crater near Mons Mouton, close to the south pole. The Moon trip now counts 27 landings, and landers cast shadows. Sixteen moons, from Phobos to Titan and Triton, are now drawn from 1950 to 2100 instead of 2000 to 2050, so Titan is there when Voyager 1 flies past Saturn in November 1980, within 521 km of where JPL Horizons puts it. And Curiosity and Perseverance now stand where NASA last reported them, 14.3 km and 12.2 km from where they landed. ([#1527](https://github.com/Sara-Managed-Projects/space-radar/pull/1527), [#1544](https://github.com/Sara-Managed-Projects/space-radar/pull/1544), [#1546](https://github.com/Sara-Managed-Projects/space-radar/pull/1546), [#1547](https://github.com/Sara-Managed-Projects/space-radar/pull/1547))

![Space Radar’s card for Athena (IM-2) near Mons Mouton on the Moon, 394 476 km from Earth, beside a 3D model of the Nova-C lander lying on its side against a dark sky](/media/space-radar-3-0-whats-new/athena-im2-moon.jpg)
*Athena (IM-2), drawn lying on its side as it came to rest near Mons Mouton, 394 476 km from Earth at that moment.*

## Live operations

A new view of the side panel shows what is happening in space now, in four tabs, each with its sources and dates:

- **State of Space.** Objects in Earth orbit, working satellites, spent stages, tracked debris, Starlink, launches this year, people on the stations and craft talking to Earth. Finished quarters are frozen as dated files with sparklines back to 2016, and [/state-of-space/](https://www.spaceradar.ai/state-of-space/) is a page you can cite. [https://www.spaceradar.ai/#ops=state](https://www.spaceradar.ai/#ops=state)
- **Re-entries and close calls.** What came down in the last 30 days, the lowest orbits still up, and the week’s closest approaches from CelesTrak’s SOCRATES Plus. The [/close-calls/](https://www.spaceradar.ai/close-calls/) page explains where the numbers come from.
- **Who is talking to whom.** NASA’s DSN Now feed as a list by complex (Goldstone, Madrid, Canberra): which spacecraft, which dishes, sending or receiving, and the one-way light time. A button draws a line from each complex to every craft it is talking to. [https://www.spaceradar.ai/#ops=dsn](https://www.spaceradar.ai/#ops=dsn)
- **Earth events.** NASA EONET’s open wildfires, severe storms, volcanoes and floods, newest first. A row flies the globe to the place and switches on the layer that marks it.

([#1477](https://github.com/Sara-Managed-Projects/space-radar/pull/1477)) We wrote about two of these at length: [how many objects are in orbit](https://blog.spaceradar.ai/how-many-objects-in-orbit-state-of-space/) and [who the Deep Space Network is talking to](https://blog.spaceradar.ai/deep-space-network-who-is-talking-light-time/).

![The Solar System in Space Radar with thin lines running from Earth out to spacecraft, one long line reaching past Neptune’s orbit, and a side panel listing Deep Space Network contacts such as Mars Reconnaissance Orbiter at 10 min 14 s and New Horizons at 9 h 16 min of light time](/media/space-radar-3-0-whats-new/dsn-who-is-talking.jpg)
*Who the Deep Space Network was talking to at 05:07 UTC on 25 November 2026. The long line is to New Horizons: a signal takes 9 hours 16 minutes to reach it.*

**Compare dates on an Earth event.** Pick a fire, storm or flood and press Compare dates: you get the place, about 445 km across, in NASA’s daily true-colour satellite photograph on two days, with a slider between them. It opens on the day before NASA first reported the event and the newest whole day, and either can be any day from 5 January 2018. The clouds are real, and the panel says so. ([#1529](https://github.com/Sara-Managed-Projects/space-radar/pull/1529))

![Space Radar’s Earth view at night with a wildfire marker in Alabama, and a side panel titled This place on two days showing two satellite photographs of the same area side by side with a slider: on 24 November 2026 thick cloud, on 2 December 2026 clear ground](/media/space-radar-3-0-whats-new/earth-events-compare-dates.jpg)
*The Dugger wildfire in Cleburne County, Alabama: 24 November against 2 December 2026, the same 445 km square from orbit.*

There is also a new narrated Moment: the 2009 collision of Iridium 33 and Kosmos 2251, the first accidental crash between two whole satellites, from fifteen minutes before to today’s debris. [https://www.spaceradar.ai/#moment=iridium-cosmos-2009](https://www.spaceradar.ai/#moment=iridium-cosmos-2009)

## Learn and teach

**The Solar System in your street** is a new Lab simulator for classrooms and walks. Tell it the space you have, from 1 metre to 10 km (a room, a football pitch, your street), and it gives every world’s size and distance at that one scale, in walking order. A printable A4 sheet draws each world at its true size, with a 100 mm line so you can check the printer did not shrink the page. The address keeps the scale: [a 105-metre Solar System](https://www.spaceradar.ai/lab/solar-system-in-your-street/index.html#neptune=105m). ([#1475](https://github.com/Sara-Managed-Projects/space-radar/pull/1475)) A second new simulator lets a command travel at the speed of light to the Moon, Mars, Juno, New Horizons and both Voyagers.

For teachers who build their own pages, every Share sheet now has an **Embed** tab with the code for the view on screen, at three sizes, with a preview. Object cards gained a **Pictures and news** row that gathers the credited photographs we hold, our Journal posts about the object and links to search NASA’s and ESA’s archives. All 110 Messier objects and the 148 named moons of the outer planets and Pluto have pages of their own in eleven languages ([#1412](https://github.com/Sara-Managed-Projects/space-radar/pull/1412)).

Two quieter changes matter for families. **Free email updates**: pick from Space Radar news, the Journal, Space games and sky alerts, nothing is ticked for you, nothing is sent until you confirm, there are no tracking pixels, and every email has a one-click unsubscribe. And a [privacy page](https://www.spaceradar.ai/privacy/) says what we keep. The map itself has no cookies and no analytics. ([#1392](https://github.com/Sara-Managed-Projects/space-radar/pull/1392))

## For developers and AI

Space Radar is MIT-licensed on [GitHub](https://github.com/Sara-Managed-Projects/space-radar), and 3.0.0 opens it up in four ways.

**Plug it into your own AI.** [mcp.spaceradar.ai](https://mcp.spaceradar.ai/) is a free, read-only MCP server: no key, no account. It runs no language model itself. Your assistant, Claude, ChatGPT or any other that speaks MCP, does the talking, and the server hands it sourced facts: objects and comparisons, trips, Lab simulators, Journal articles, 3D models, videos, games, sky events, space weather, the wiki, and satellite positions worked out with SGP4 from CelesTrak’s elements. Tonight’s sky and pass predictions need your location, so they run only in the local version on your own computer. The index is rebuilt daily. ([#1489](https://github.com/Sara-Managed-Projects/space-radar/pull/1489)) The steps for each assistant are in [connect your AI to space data](https://blog.spaceradar.ai/connect-your-ai-to-space-data-mcp-server/).

```text
https://mcp.spaceradar.ai/mcp
```

**Ask Space Radar**, the guide on every site, answers questions from a public index that downloads into your browser. No model runs and your words are not sent anywhere. Read [how it works without an AI model](https://blog.spaceradar.ai/ask-space-radar-guide-without-an-ai-model/).

**Build on the map.** A plugin API exposes hooks for the camera, the clock, the recorder, terrain and the horizon ([#1484](https://github.com/Sara-Managed-Projects/space-radar/pull/1484), [#1485](https://github.com/Sara-Managed-Projects/space-radar/pull/1485), [#1524](https://github.com/Sara-Managed-Projects/space-radar/pull/1524)). Any view can be embedded with `?embed=1`, and the map publishes [llms.txt](https://www.spaceradar.ai/llms.txt) and `llms-full.txt` so crawlers and assistants can read every page as plain text.

**Under the hood.** Every control in the app now comes from one shared set: 77 one-off control classes are gone and a test refuses new ones ([#1395](https://github.com/Sara-Managed-Projects/space-radar/pull/1395)); the set is documented in [UI_COMPONENTS.md](https://github.com/Sara-Managed-Projects/space-radar/blob/main/docs/UI_COMPONENTS.md). The static pages moved to the Journal’s design ([#1392](https://github.com/Sara-Managed-Projects/space-radar/pull/1392)). Landing-site terrain now draws 60 000 to 85 000 triangles a frame, down from more than 410 000 at Hadley, so phones can stand on the Moon too ([#1411](https://github.com/Sara-Managed-Projects/space-radar/pull/1411)). Lightning, Jupiter’s moving clouds and Mars’s seasons had silently gone missing in production because the deploy stripped shader comments; they are back, with a test. The saved-data format (`/data/v1/`) is unchanged. The full list is in the [3.0.0 changelog](https://github.com/Sara-Managed-Projects/space-radar/blob/v3.0.0/CHANGELOG.md) and the [release](https://github.com/Sara-Managed-Projects/space-radar/releases/tag/v3.0.0).

## One account across every site, and the plans

The map needs no account and never will. If you want one, [account.spaceradar.ai](https://account.spaceradar.ai/) is a single sign-in for the map, the Journal, video, games and models, by a code or a link sent to your email, with no password (accounts are for ages 16 and over). It keeps a passport of stamps for the things you have seen, badges, and favourites across every site. You can download your data, delete the account, or sign out everywhere at once. Read more in [one sign-in, passport stamps and badges](https://blog.spaceradar.ai/one-sign-in-passport-stamps-and-badges/).

![Two facing pages of a dark blue passport book: on the left a satellite stamp dated 14 Nov 26 with a list of four satellites opened, on the right a rocket stamp dated 16 Nov 26 listing two launches](/media/space-radar-3-0-whats-new/passport-spacecraft-pages.jpg)
*Two pages of the passport from a test account: one stamp per kind, with every satellite or launch you opened listed under it.*

**Free stays the whole map.** Every object, every trip, Drift, every Lab simulator, a 40-stamp passport, every badge, favourites, the Ask guide and the MCP server cost nothing. The paid plans add extras for people who want more, and help keep the project running:

| Plan | Price | What it adds |
|---|---|---|
| Free | $0 | The whole map, every trip, Drift and Lab simulator, a 40-stamp passport, every badge, favourites, the Ask guide, MCP |
| Pro | $5 a month or $40 a year | Unlimited stamps and a supporter patch, 4K recording with no corner mark, saved Drift settings, a personal dashboard, email and push reminders, timelapse export, landing-site tools, every wallpaper in every size, high-resolution print posters, offline packs |
| Ultra | $10 a month or $80 a year | Everything in Pro, plus the trip builder and follow-me sessions, Lab exports, your name in the credits, and sky alerts for eclipses, meteor showers, station passes and aurora |
| Wallpapers | $9 once | Every animated wallpaper loop, every size up to 8K and portrait; included in Pro and Ultra |

A few extras on the [plans page](https://account.spaceradar.ai/plan/) are marked “soon”: early access to new trips and written AI answers for Pro, and narrated trips in your language for Ultra. They are not in the plans yet, and each joins at no extra cost the day it ships.

## The other Space Radar sites

Space Radar is no longer one page. Every site shares a header, a design and the account above.

### The Journal

[blog.spaceradar.ai](https://blog.spaceradar.ai/), where you are reading this, has close to 60 long reads: how the map is built, how to see things in the sky, missions told on one clock, and the episode notes for the cartoons. A weekly digest goes out by email on Mondays for anyone who subscribes.

### Models

[models.spaceradar.ai](https://models.spaceradar.ai/) has 204 3D models of real spacecraft that the team built from published dimensions and photographs: 131 satellites, 18 landers and rovers, 17 stations and crewed craft, 15 telescopes, 12 deep-space probes and 11 rockets and stages. Turn any of them in the browser, place it in your room in augmented reality on a phone, see it on the live map, or download the glTF under the MIT licence. More in [free 3D spacecraft models](https://blog.spaceradar.ai/free-3d-spacecraft-models-download/).

### Video and the cartoons

[video.spaceradar.ai](https://video.spaceradar.ai/) has two narrated films made on the map, “From the Moon to Voyager 1” and “Travel to exoplanets”, and three cartoon series for children, drawn in code rather than generated: **Pip & the Little Sky** for ages 3 to 5 (eight episodes), **Orbit Crew** for 6 to 8 (four) and **The Signal Atlas** for 9 to 12 (four). Every episode page is up now; the YouTube releases continue into January. Meet the crew in [Orbit Crew, a space cartoon for kids](https://blog.spaceradar.ai/orbit-crew-space-cartoon-for-kids/).

![The home page of Space Radar Models, headed 3D models of real spacecraft, with a search box and four model renders: a descent stage, a lander frame on legs, a heat shield and the Hubble Space Telescope](/media/space-radar-3-0-whats-new/models-catalog.jpg)
*models.spaceradar.ai when it had 203 models; it has 204 today.*

![A cartoon frame: Captain Ada in an orange suit leans in surprise beside a satellite dish model while the yellow robot BEEP floats by a window full of stars, under the words It went silent!](/media/space-radar-3-0-whats-new/orbit-crew.jpg)
*Orbit Crew, Episode 0: the satellite that stopped talking.*

### Games

[games.spaceradar.ai](https://games.spaceradar.ai/) opens with **MarsVale**, one shared Mars colony in 3D that grows as people comment on Instagram (@mars_vale): free, in the browser, at [marsvale.spaceradar.ai](https://marsvale.spaceradar.ai/). **Space Station Mayhem**, a zero-gravity workplace comedy, is coming to Steam with no release date yet. More in [MarsVale and space games](https://blog.spaceradar.ai/marsvale-mars-colony-game-and-space-games/).

### Wallpapers

[wallpaper.spaceradar.ai](https://wallpaper.spaceradar.ai/) has twelve slow, seamless animated loops filmed on the map, from Earth at night to the Milky Way seen from outside. Three are free at 1080p; the rest are the $9 pack, or part of Pro and Ultra.

### The wiki

[wiki.spaceradar.ai](https://wiki.spaceradar.ai/) explains every feature step by step, on a computer and on a phone, in all eleven languages: the map, the sky, trips, deep space, creating things, the account, AI and the other sites.

### The Space Christmas Tree

And for December: [tree.spaceradar.ai](https://tree.spaceradar.ai/). Decorate a 3D fir with the same spacecraft models the map uses, planets in real spacecraft maps, a black hole or a galaxy; choose lights, a star, an aurora and a carol; and send it as a link that plays in any browser. Friends can hang a wish on it, sealed until Christmas. Decorating and sharing are free; saving trees takes the account (3 on Free, 25 on Pro, 100 on Ultra). The map links to the tree from 12 December to 7 January, and a daily advent ornament is planned from 12 December. ([#1550](https://github.com/Sara-Managed-Projects/space-radar/pull/1550))

![A 3D Christmas tree under a purple and green aurora, hung with glowing lights and glass baubles, with a star on top, the space station and the Moon circling it on thin orbit lines](/media/space-radar-3-0-whats-new/space-tree.jpg)
*New with 3.0.0: the Space Christmas Tree, where the ornaments in orbit are the same spacecraft models the map uses.*

## What is not there yet

- Up close, the fast-spinning stars read as plain grey discs. They are drawn faithfully from their papers’ pole and equator temperatures, and a softer look is planned.
- On a few fast machines the quality guard can still step down for the rest of a visit. “Reload at full quality” in the quality row is the way back.
- Achernar keeps its 2003 size until we have read the 2014 interferometry paper in full.
- Written AI answers for Pro and Ultra are built but not switched on. Early access to new trips and narrated trips in your language are still being built.
- Re-entry dates are not predicted: the public prediction windows need a Space-Track account.
- Sixteen moons are now drawn from 1950 to 2100, but not before or after.
- A read-only embed API and white-label classroom embeds are written up as a specification, not built.
- The wiki still describes version 2.0.1 in places, and is catching up with this release.
- Space Station Mayhem has no release date yet.

If something is wrong, tell us on [GitHub](https://github.com/Sara-Managed-Projects/space-radar/issues). Otherwise, pick a constellation you know, and watch it come apart.

**Fly there in the 3D map:** [See Orion from the side](https://www.spaceradar.ai/#figure=orion). The camera swings a quarter turn round Orion and each star moves to its measured distance. Free, in your browser, no account.

## Questions people ask

### Is Space Radar still free?

Yes. The whole map, every object, trip, Drift and Lab simulator, stays free with no account. Pro ($5 a month or $40 a year) and Ultra ($10 a month or $80 a year) only add extras such as 4K recording, timelapse export, posters, reminders and sky alerts.

### What is the biggest change in Space Radar 3.0.0?

By size, the new catalogues and live views: 2 552 hazardous asteroids, a table of near-Earth asteroids, every orbital launch since 1957, the cosmic web from DESI and a live operations panel. Around the map, 3.0.0 adds one account for every Space Radar site and an MCP server for AI assistants.

### How does the star of your year work?

Light travels one light-year in a year, so a star 35 light-years away is seen by light that left it 35 years ago. Type a birthday and the map finds a named star at the distance that matches your age, says how sure that distance is, and shows the sky on that day. The date is not stored or sent.

### Can I use Space Radar with ChatGPT or Claude?

Yes. Add https://mcp.spaceradar.ai/mcp as an MCP server in your assistant. It is free, read-only and needs no key or account. Your assistant does the talking; the server supplies sourced facts about objects, trips, events, space weather and satellite positions.

### Do I need an account?

No. The map works without one. An account at account.spaceradar.ai keeps a passport of stamps, badges and favourites across every Space Radar site, and is needed for the paid plans and for saving Christmas trees. Sign-in is by an email code or link, with no password.

### Did my old Space Radar links break?

No. Links made with version 2.0.1, tours included, still open, and the saved-data format is unchanged.

## Sources

1. [Space Radar 3.0.0 changelog](https://github.com/Sara-Managed-Projects/space-radar/blob/v3.0.0/CHANGELOG.md)
2. [Space Radar 3.0.0 release](https://github.com/Sara-Managed-Projects/space-radar/releases/tag/v3.0.0)
3. [DESI Data Release 1](https://data.desi.lbl.gov/doc/releases/dr1/)
4. [General Catalog of Artificial Space Objects (GCAT)](https://planet4589.org/space/gcat/)
5. [Close approaches to the Earth](https://cneos.jpl.nasa.gov/ca/)
6. [NASA Exoplanet Archive](https://exoplanetarchive.ipac.caltech.edu/)
7. [DSN Now](https://eyes.nasa.gov/apps/dsn-now/dsn.html)
8. [Earth Observatory Natural Event Tracker (EONET)](https://eonet.gsfc.nasa.gov/)
9. [Global Imagery Browse Services (GIBS)](https://nasa-gibs.github.io/gibs-api-docs/)
10. [Planetary K-index](https://www.swpc.noaa.gov/products/planetary-k-index)
11. [The Cartwheel Galaxy (weic2211a)](https://esawebb.org/images/weic2211a/)
