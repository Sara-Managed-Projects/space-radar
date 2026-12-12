# Who Is Talking to Whom: the Deep Space Network, Live, and Light Time

> Three groups of giant dishes, in California, Spain and Australia, keep in touch with almost every spacecraft beyond the Moon. Space Radar now shows which dish is talking to which craft, draws the lines on the map, and says how long each message takes to get there.

By Space Radar. Published 2026-11-28. Category: Missions & Spacecraft. Tags: Deep Space Network, light time, New Horizons, Mars, NASA, spacecraft. 7 min read.
Canonical: http://127.0.0.1:8177/deep-space-network-who-is-talking-light-time/

Almost every spacecraft beyond the Moon talks to Earth through one network: NASA's Deep Space Network, three groups of big radio dishes at Goldstone in California, near Madrid in Spain and near Canberra in Australia. At five past five in the morning, UTC, on 25 November 2026, those dishes were in touch with nine craft, from two around the Moon to New Horizons, whose radio signal took **9 hours and 16 minutes** to arrive. Space Radar now shows that live: who is talking to whom, a line on the map for each contact, and how long each message is on its way.

## Three complexes, a third of the world apart

The three sites are spaced [about 120 degrees apart in longitude](https://www.nasa.gov/directorates/somd/space-communications-navigation-program/what-is-the-deep-space-network/), NASA explains, so that as the Earth turns a distant craft never sets for all of them at once: before it drops below one site's horizon, the next has it. Each site has at least four antennas, and each has one giant, a dish 70 metres across.

NASA publishes what the dishes are doing, minute by minute, on a page called [DSN Now](https://eyes.nasa.gov/dsn/dsn.html), from a small data file behind it. For every dish it lists the target, whether a signal is going up to the craft, coming down from it, or both, the radio band, the data rate and the distance. Space Radar reads that file every five minutes, keeps a copy, and turns it into the Deep Space tab of a new sidebar view, Live operations.

**Fly there in the 3D map:** [Who is talking to whom, now](https://www.spaceradar.ai/#ops=dsn). The Deep Space Network's contacts, by complex, with the light time to each craft.

## One morning's contacts

This is what the tab listed at about 05:05 UTC on 25 November 2026. The times are one way, at the speed of light.

| Complex | Craft | Dish | One way |
|---|---|---|---|
| Goldstone | Korea Pathfinder Lunar Orbiter | DSS23 | 1.2 s |
| Goldstone | Lunar Reconnaissance Orbiter | DSS24 | 1.2 s |
| Goldstone | MMS 4 | DSS26 | 0.6 s |
| Madrid | Mars Odyssey | DSS56, DSS54 | 10 min 14 s |
| Madrid | Mars Reconnaissance Orbiter | DSS56 | 10 min 14 s |
| Madrid | Trace Gas Orbiter | DSS63 | 10 min 14 s |
| Madrid | STEREO-A | DSS65 | 9 min 34 s |
| Canberra | New Horizons | DSS43 | 9 h 16 min |
| Canberra | Parker Solar Probe | DSS35 | 7 min 24 s |

A few things stand out. One Madrid dish, DSS56, was serving several Mars craft at once. The same 70-metre dish at Canberra, DSS43, that NASA pictures on its overview page was listening to New Horizons. Some dishes had no craft at all: in the same feed three were listed for engineering work, one for maintenance, and two were pointed at test targets. The tab leaves those out, because they are not contacts.

The data rates tell their own story. In our copy of 04:38 UTC, the Mars Reconnaissance Orbiter was sending 3 million bits a second through Madrid. New Horizons was sending 793.6 bits a second through Canberra, from more than 66 times the Earth's distance from the Sun.

## How the light time is worked out

There is nothing clever in it, and that is the point. The feed gives each target's range in kilometres. Divide by the speed of light, 299 792.458 km/s, and you have the one-way light time. For the Mars orbiters, 184 000 000 km ÷ 299 792.458 km/s = 613.8 seconds, or 10 minutes 14 seconds. When a range is missing, the map uses half the round-trip time the feed also gives.

One honest wrinkle: the feed rounds its ranges to three figures. All three Mars craft show exactly 184 000 000 km, and New Horizons shows 10 000 000 000 km. That is why the map says 9 h 16 min while JPL Horizons, with New Horizons 66.806 astronomical units away on 24 November, works out 555.6 minutes, which is 9 h 15 min 36 s. The difference is under a tenth of a per cent. The number is the DSN's, not ours, and we have left it as they give it.

## Lines on the map

A button above the list, Lines on the map, draws a straight line from each complex, on the turning Earth, to wherever the map puts the craft it is talking to. On the Earth view the far end would be out of the picture anyway, so each line stops about 40 000 km out, roughly six Earth radii, but points the true way. Zoom out to the Solar System and the lines reach the craft themselves: a short one to Mars, and one long thread out past Neptune and Pluto to New Horizons.

![The Earth in Space Radar with the Deep Space Network panel open and Lines on the map pressed: thin straight lines leave the globe from California, Spain and Australia towards the craft in contact](/media/deep-space-network-who-is-talking-light-time/dsn-lines-earth.jpg)
*The lines on the Earth view: each one leaves its complex and points the way the dish points. The list below names each craft and its light time.*

A line is drawn only to a craft the map itself shows, which needs the Probes and telescopes layer on. The Korea Pathfinder Lunar Orbiter, MMS 4 and the Trace Gas Orbiter were in contact that morning but have no path on the map yet, so the list names them and marks them “not on this map” instead of drawing a line to a guess. And a line is a direction, not a moving signal: the list says how long the light takes; the line just shows where it goes.

**Fly there in the 3D map:** [Find New Horizons](https://www.spaceradar.ai/#at=deep-new-horizons). The farthest craft the dishes were talking to that morning, 9 hours of light away.

## Waiting for the answer

Light time is why a spacecraft far away has to look after itself. Anyone on Earth who asks a Mars orbiter a question waits more than 20 minutes for the reply. Nobody can steer New Horizons in real time: anything it is told arrives more than nine hours later, and the answer as long again. Voyager 1 [passed one light-day from Earth](https://science.nasa.gov/mission/voyager/where-are-voyager-1-and-voyager-2-now/) on 18 November 2026, 25.902 billion km away; we told its story in [where is Voyager 1 now](https://blog.spaceradar.ai/where-is-voyager-1-now/).

To feel the difference, the Lab has a new simulator, [Light Time to the Spacecraft](https://www.spaceradar.ai/lab/light-time-to-the-spacecraft/). Pick a target, from the Moon to Voyager 1, and watch a command leave the dish and cross the gap, sped up to ten seconds, with the real one-way times underneath: 1.3 seconds to the Moon, about 10 minutes to Mars, 42 minutes to Juno at Jupiter, 9 hours 15 minutes to New Horizons, 20 hours 6 minutes to Voyager 2 and 24 hours to Voyager 1, from JPL Horizons on 24 November 2026.

![The Lab simulator Light Time to the Spacecraft: a command shown as an orange dot halfway between the Earth and Voyager 1, labelled 13 h 55 min to go, left 10 h 5 min ago, above bars of one-way light time for the Moon, Mars, Juno, New Horizons, Voyager 2 and Voyager 1](/media/deep-space-network-who-is-talking-light-time/light-time-lab.jpg)
*The Lab's light-time simulator, halfway to Voyager 1. The times are real for 24 November 2026; the sizes and distances are not to scale, and the page says so.*

> **What the feed is, and is not.** DSN Now is a public page, not an official data service. It states no terms of use and makes no promise to keep its format, so Space Radar names it on every row, keeps a copy, and says when that copy is more than 30 minutes old: by then a contact in the list may already have ended. Every contact, range and data rate in this article is from the feed on 25 November 2026.

**Fly there in the 3D map:** [Open the Deep Space Network on the map](https://www.spaceradar.ai/#ops=dsn). Press Lines on the map, then zoom out to the Solar System. Free, in your browser.

## Questions people ask

### What is the Deep Space Network?

NASA's Deep Space Network is three groups of large radio dishes, at Goldstone in California, near Madrid in Spain and near Canberra in Australia, about 120 degrees apart in longitude. As the Earth turns, at least one of them can see a distant spacecraft, so missions can stay in touch all day. Each site has one dish 70 metres across and several smaller ones.

### How long does a signal take to reach New Horizons?

About 9 hours and 16 minutes one way in late November 2026. JPL Horizons put New Horizons 66.8 astronomical units from the Earth on 24 November 2026, which light crosses in 555.6 minutes. A command and its answer take more than 18 hours.

### How long does a message take to reach Mars?

It depends on where the two planets are. On 25 November 2026 NASA's DSN feed gave the range to the Mars orbiters as 184 million km, about 10 minutes 14 seconds one way at the speed of light, so a question and its answer take more than 20 minutes.

### Can I see which spacecraft the DSN is talking to right now?

Yes. NASA's DSN Now page shows it, and Space Radar's Deep Space tab under Live operations lists the same contacts by complex, with the one-way light time to each craft and a button that draws a line on the map from each complex to the craft it hears.

## Sources

1. [What is the Deep Space Network?](https://www.nasa.gov/directorates/somd/space-communications-navigation-program/what-is-the-deep-space-network/)
2. [DSN Now](https://eyes.nasa.gov/dsn/dsn.html)
3. [JPL Horizons](https://ssd.jpl.nasa.gov/horizons/)
4. [Astrodynamic parameters](https://ssd.jpl.nasa.gov/astro_par.html)
5. [Where are Voyager 1 and Voyager 2 now?](https://science.nasa.gov/mission/voyager/where-are-voyager-1-and-voyager-2-now/)
6. [NASA Moon Fact Sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html)
7. [Light Time to the Spacecraft](https://www.spaceradar.ai/lab/light-time-to-the-spacecraft/)
