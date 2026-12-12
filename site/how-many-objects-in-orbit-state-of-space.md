# How Many Objects Are in Orbit? State of Space, Counted and Dated

> On 24 November 2026 the public catalogue held 35 269 objects in Earth orbit: 20 412 satellites, 2 307 spent rocket stages and 12 542 pieces of debris. Here is how Space Radar counts them, why every number carries a date, and what the close-call list can and cannot tell you.

By Space Radar. Published 2026-11-27. Category: Earth & Orbit. Tags: space debris, satellites, State of Space, CelesTrak, close approaches, Iridium 33. 9 min read.
Canonical: http://127.0.0.1:8177/how-many-objects-in-orbit-state-of-space/

On 24 November 2026 the public satellite catalogue held **35 269 objects in Earth orbit**: 20 412 satellites, 2 307 spent rocket stages, 12 542 pieces of debris and 8 things nobody has yet named. Of the satellites, 17 455 were still working, and 11 199 of them were Starlinks. Those are the numbers Space Radar's new State of Space panel showed that day, each with the name of its source and the date it was counted.

We have written before about [why the sky above the weather is crowded](https://blog.spaceradar.ai/how-many-satellites-in-orbit/), and about [the 2007 test that filled one orbit with debris](https://blog.spaceradar.ai/fengyun-1c-anti-satellite-test-debris-cloud/). This piece is about something duller and, we think, more useful: how you count what is up there, and how you make the count honest enough to quote.

## One catalogue, read once a day

Every count comes from one public list: the satellite catalogue (SATCAT) that CelesTrak publishes from the US Space Force's tracking data. It has one row for every catalogued object, including everything that has already fallen back: 71 424 rows on the day we read it. Space Radar's harvester fetches it once a day, keeps a copy, and counts. Nothing is typed in by hand, and nothing is estimated.

The rules are short, and they use CelesTrak's own columns, so anyone can repeat them:

- **In Earth orbit:** the row says it is in orbit, round the Earth, and gives no date for its coming down.
- **The kinds:** payload (a satellite), rocket body, debris or unknown, as the catalogue labels it.
- **Working:** CelesTrak flags it operational, partly working, a backup, a spare or on an extended mission. The other 2 957 satellites carry no such flag.
- **A launch:** one international designator, such as 2026-233. The catalogue gives one to every launch that reached orbit, so a failure does not count.
- **Beyond Earth:** a satellite in orbit round anything else: the Sun, the Moon, Mars, a Lagrange point.

The code that does this is [harvest/stateofspace.py](https://github.com/Sara-Managed-Projects/space-radar/blob/main/harvest/stateofspace.py), under the MIT licence. The same function writes the live numbers and the frozen ones, so the two can never be counted in different ways.

- **35 269** objects in Earth orbit, 24 November 2026
- **17 455** satellites still working
- **260** orbital launches in 2026 so far
- **165** craft in orbit beyond the Earth

Two numbers in the panel come from elsewhere, and say so. The people on the space stations are Launch Library 2's count (ten on 25 November). The craft talking to the Deep Space Network come from NASA's own live feed, DSN Now, which we will write about tomorrow.

**Fly there in the 3D map:** [Open State of Space on the map](https://www.spaceradar.ai/#ops=state). The live numbers, each with its source and date.

## Whose satellites they are

The catalogue also says who owns each satellite, and 106 countries and organisations owned at least one on 24 November. The United States had 13 969 of the 20 412, about two in three, most of them Starlinks. Next came China with 1 707, Russia and the former Soviet Union with 1 688 (the catalogue keeps them under one code, CIS) and the United Kingdom with 726. Find goes further, [country by country](https://blog.spaceradar.ai/find-satellites-by-country-and-exoplanets-by-size/).

Beyond the Earth the catalogue counted 165 craft, 65 of them still working: 90 round the Sun, 28 round the Moon, 16 round Mars and the rest at Lagrange points and other planets. That list includes probes that went silent decades ago and are still, in the catalogue's sense, in orbit.

## Why the past has to be counted back carefully

A number with no date goes stale the day after it is written. So the panel dates every figure, and a finished quarter is frozen: written once into a dated file in the repository and never changed again. The first frozen quarter is 2026 Q3, the state of things on 30 September 2026, and it has its own page, [State of Space, 2026 Q3](https://www.spaceradar.ai/state-of-space/).

![The State of Space page for 2026 Q3: a table of nine numbers on 30 September 2026, from 34 913 objects in Earth orbit to 114 that came down in the 30 days before, each with the source CelesTrak SATCAT and the date](/media/how-many-objects-in-orbit-state-of-space/state-of-space-page.jpg)
*The frozen quarter. Working satellites and people in space are missing on purpose: neither can be counted back from today's catalogue.*

There was no copy of the catalogue saved on 30 September, so that quarter was counted back from the catalogue of 23 November. That sounds easy and has one trap. When a satellite breaks up, its pieces are catalogued over the following weeks and years, but each piece carries its parent's launch date. Count naively and the debris of a 2021 breakup appears in your 2015 numbers.

The fix uses the order of the catalogue. Numbers are handed out in sequence, and a new satellite gets its number within days of launch. So for any past day we take the highest number given to anything launched in the 30 days before it, and count only objects whose number is no higher: things that had been launched, had not come down, and had already been catalogued by then. Which satellites were working on that day cannot be counted back at all, so the frozen quarter leaves that number out rather than guess it.

## Ten years, a point a quarter

Counted back the same way, the quarters since 2016 make three small lines in the panel and on the page. They are the clearest picture we know of what has changed:

- **Satellites in Earth orbit:** 4 064 at the end of March 2016, 20 077 at the end of September 2026. Almost five times as many.
- **Debris tracked:** 11 373, then 12 527. It moved far less: new breakups add pieces, and the air slowly brings the lower ones down.
- **Orbital launches:** 22 in the first quarter of 2016 and 77 in the third quarter of 2026. Added up by year, 83 in 2016 and 315 in 2025.

![The lower part of the State of Space panel: the satellites by owner, then three sparklines since 2016 for satellites in orbit, debris tracked and launches a quarter, ending at 20 077, 12 527 and 77, with a Cite this button](/media/how-many-objects-in-orbit-state-of-space/since-2016-sparklines.jpg)
*The sparklines and the Cite this button. A sparkline shows the shape; the numbers at the ends are the ones to quote.*

There is a Cite this button under them, because these numbers get used in school projects and articles. It copies one line: the panel, the quarter, the day it was frozen, the address and the data source. A citation that names a frozen quarter will still say the same thing in five years.

## Close calls: CelesTrak's numbers, not ours

The second tab, Close calls, has three lists. The first is the week's closest approaches between objects, from CelesTrak's SOCRATES Plus, which screens the working satellites against the whole catalogue and lists passes closer than 5 km. We rank them by CelesTrak's own maximum probability of a collision and label every figure as theirs. Space Radar computes no probability of its own, and the list says so.

That probability needs reading with care. It assumes nobody steers, and many working satellites do: a pair of Starlinks with a high chance usually means one of them will move aside. One more quirk: CelesTrak's list includes spacecraft that are docked. A Soyuz parked at the space station shows as a pass 6 metres apart at a relative speed of zero, with the highest chance there is. Those rows are not near misses.

The other two lists are what the catalogue records as having come down in the last 30 days (82 objects in the 30 days to 24 November; 14 of the latest 25 were Starlinks) and the lowest whole orbits still up, under 350 km, where the air brings things down within weeks to months. On 24 November there were 422 of those. The list gives no re-entry date. The public windows come from the US Space Force through Space-Track.org, whose account agreement limits passing them on, so we do not show them; the [close calls page](https://www.spaceradar.ai/close-calls/) explains the rest.

**Fly there in the 3D map:** [Close calls and re-entries](https://www.spaceradar.ai/#ops=reentry). CelesTrak's close approaches, the latest re-entries and the lowest orbits.

## 2009: the first collision of two whole satellites

The same tab opens a new Moment, a replay on one clock. At 16:55:59 UTC on 10 February 2009, about 789 km above the Taymyr Peninsula in Siberia, the working phone satellite Iridium 33 and the dead Russian Kosmos 2251 met almost at right angles, closing at about 11.7 km/s. CelesTrak's screening that day had predicted a miss of 584 metres, and it was not the closest pass on its list.

![The Moment 2009: Iridium 33 and Kosmos 2251, eleven hours after the collision: two thin rings of dots round the Earth, one pale blue and one orange, crossing above the Arctic, with the caption Two clouds, not one, and a long note under the player on what is reconstructed and what is illustrative](/media/how-many-objects-in-orbit-state-of-space/iridium-kosmos-two-rings.jpg)
*Eleven hours on: two rings, because each satellite's pieces stay near its own orbit. The note under the player says what is measured and what is modelled.*

The Moment then follows the two clouds for seventeen years: a ring within hours, a fan within months as the Earth's bulge turns each orbit's plane, and today's survivors. The counts are measured. CelesTrak's catalogue holds 656 pieces of Iridium 33 and 1 714 of Kosmos 2251, and 115 and 604 of them were still in orbit on 23 November 2026.

> **What is ours in the Moment.** Sources name only the Taymyr Peninsula, so the exact point of the collision, 72.5° N 97.9° E, is one we chose, and the Moment says so. The two paths are circles at the published height and tilt through that point, and the spreading clouds are a model run backwards from today's orbits. Iridium 33 wears the Iridium family's shape; Kosmos 2251 is a plain mark.

That is the whole idea of the panel. A number should say where it came from and when it was true, and a picture should say which parts are measured and which are drawn. If you quote us, quote the date too.

**Fly there in the 3D map:** [Watch Iridium 33 and Kosmos 2251](https://www.spaceradar.ai/#moment=iridium-cosmos-2009). The 2009 collision and the two clouds over seventeen years. Free, in your browser.

## Questions people ask

### How many objects are in Earth orbit right now?

On 24 November 2026 CelesTrak's public satellite catalogue listed 35 269 objects in Earth orbit: 20 412 satellites, 2 307 spent rocket stages, 12 542 pieces of debris and 8 of unknown kind. These are the objects big enough to be tracked from the ground, roughly 10 cm and larger. Space Radar's State of Space panel shows the latest count with its date.

### How many satellites are still working?

Of the 20 412 satellites in Earth orbit on 24 November 2026, 17 455 were flagged by CelesTrak as working: operational, partly working, a backup, a spare or on an extended mission. Starlink alone had 11 199 satellites up.

### How many orbital launches have there been in 2026?

Counted from the catalogue, 260 launches reached orbit in 2026 up to 24 November. The catalogue gives one international designator to each launch that reached orbit, so a launch that failed is not in this count.

### Does Space Radar predict collisions or re-entries?

No. The close-approach list is CelesTrak's SOCRATES Plus, ranked by CelesTrak's own maximum probability and labelled as theirs. The re-entry list shows what the catalogue says came down in the last 30 days and the lowest orbits still up, with no predicted date.

## Sources

1. [CelesTrak satellite catalogue (SATCAT)](https://celestrak.org/satcat/search.php)
2. [SATCAT format documentation](https://celestrak.org/satcat/satcat-format.php)
3. [harvest/stateofspace.py, the counting code](https://github.com/Sara-Managed-Projects/space-radar/blob/main/harvest/stateofspace.py)
4. [State of Space, 2026 Q3](https://www.spaceradar.ai/state-of-space/)
5. [Close calls and re-entries](https://www.spaceradar.ai/close-calls/)
6. [SOCRATES Plus](https://celestrak.org/SOCRATES/)
7. [Iridium 33/Cosmos 2251 Collision](https://celestrak.org/events/collision/)
8. [Orbital Debris Quarterly News 13(2), April 2009](https://orbitaldebris.jsc.nasa.gov/quarterly-news/pdfs/odqnv13i2.pdf)
9. [2009 satellite collision](https://en.wikipedia.org/wiki/2009_satellite_collision)
10. [Launch Library 2](https://thespacedevs.com/llapi)
