# Gaia DR4 on 2 December 2026: What the New Star Catalogue Holds

> On Wednesday 2 December, ESA publishes Gaia's fourth data release: five and a half years of measurements of about 2.8 billion sources, most of them stars. Here is what is in it, why the raw measurements are the big news, and what it does and does not change on Space Radar's map.

By Space Radar. Published 2026-11-30. Category: Stars & Galaxies. Tags: Gaia, Gaia DR4, ESA, star catalogue, Milky Way, astrometry. 5 min read.
Canonical: http://127.0.0.1:8177/gaia-dr4-release-day/

On Wednesday 2 December 2026 the European Space Agency publishes Gaia Data Release 4, or DR4. It is built from 66 months of observations by the Gaia space telescope, from 25 July 2014 to 20 January 2020, and it covers about 2.8 billion sources, most of them stars of our own galaxy. The biggest change is not the number of stars. It is that, for the first time, the release includes the individual measurements behind every average.

ESA's [release page](https://www.cosmos.esa.int/web/gaia/release) gives the date and no time of day. The data will come from the Gaia ESA Archive and from partner data centres in France, Italy, Germany and the United States.

## What Gaia was

Gaia was launched in December 2013 and spent more than a decade spinning slowly near the L2 point, 1.5 million kilometres from Earth on the side away from the Sun. Its two telescopes swept the whole sky again and again, timing when each star crossed its cameras. From those crossings come a star's position, its tiny yearly wobble as the Earth goes round the Sun (the parallax, which gives the distance), its motion across the sky, its brightness and colour, and for the brighter stars a spectrum and a speed towards or away from us.

The spacecraft itself is retired. ESA [switched it off on 27 March 2025](https://www.esa.int/Enabling_Support/Operations/Farewell_Gaia!_Spacecraft_operations_come_to_an_end), after its thrusters had moved it away from L2 onto a retirement orbit around the Sun. The catalogues are still being made on the ground. DR4 is the first of two more; the last, from all 10.5 years of data, is planned for no earlier than the end of 2030.

## What is in DR4

ESA's [DR4 page](https://www.cosmos.esa.int/web/gaia/dr4) lists the tables. The whole release is about 400 terabytes, and most of that is the raw, per-crossing data rather than the summary catalogue.

- **2.8 billion** sources in the release
- **66 months** of observations, 2014 to 2020
- **129.6 billion** rows of positions, one per crossing
- **400 TB** in all, most of it epoch data

- **The main catalogue.** About 2 billion sources in the `gaia_source` table, chosen for good positions, motions and brightness: the table most people will query first.
- **Every crossing.** Epoch astrometry (where a source was at each crossing, about 129.6 billion rows) and epoch photometry (how bright it was each time, about 121.8 billion rows). Until now Gaia released these only for selected stars.
- **Spectra.** About 6.9 billion single spectra from the radial-velocity instrument, and about 250 million averaged ones.
- **Planets and pairs.** A catalogue of exoplanet candidates, found from the wobble a planet gives its star, and millions of orbits of binary stars (the two-body orbit table alone has about 5.9 million rows).

Why the raw measurements matter: an average position and a single straight-line motion hide anything that does not move in a straight line. A star tugged round by an unseen partner, whether a planet, a dim star or a black hole, traces a small loop. With every crossing published, anyone can look for those loops and test the pipeline's answers, rather than take them on trust.

> **What is not known yet.** ESA says the final contents are fixed only after validation, so the counts above are the planned ones from the DR4 page, read on 24 November 2026. Final figures arrive with the release documentation on the day.

## What it means for Space Radar's map

Space Radar draws about 2.5 million stars in 3D, each where its distance puts it: 109 389 from the HYG catalogue and 2.4 million fainter ones from [AT-HYG](https://codeberg.org/astronexus/athyg), which is built from the Hipparcos, Tycho-2 and Gaia catalogues. Most of those distances are Gaia DR3's, released on 13 June 2022, as AT-HYG carries them.

So we will say it plainly: **nothing on the map changes on 2 December.** A new catalogue is not usable the moment it is published. It needs reading, cross-matching to the stars we already draw, and its terms of use checked. When a refreshed star set exists and has been checked, the map's sources list will say which release each distance comes from, as it does today.

What the map does have is the spacecraft. Gaia is drawn where it is now, on its orbit round the Sun, from JPL Horizons. Until release day the map also carries a small countdown to DR4; press it for where Gaia is, what the release holds and what we will update afterwards.

## How to follow the release

- ESA's [DR4 page](https://www.cosmos.esa.int/web/gaia/dr4) links the data model, which can already be downloaded, and on the day the documentation and the archive.
- The Gaia ESA Archive takes queries in ADQL, a form of SQL for the sky; the partner data centres serve all or part of the data too.
- Some code and tools will be published on the day as well, ESA says, along with auxiliary data.

> **How this article was checked.** Every figure for DR4 is from ESA's release and DR4 pages, and the retirement date from ESA's operations article, all read on 24 November 2026. The figures for Space Radar's stars are from its own source records. If ESA changes the plan before the day, this page will be updated.

**Fly there in the 3D map:** [Find Gaia on the map](https://www.spaceradar.ai/#at=deep-gaia). Where the retired spacecraft is right now, on its orbit round the Sun.

## Questions people ask

### When is Gaia DR4 released?

ESA's Gaia release page gives Wednesday 2 December 2026 for Gaia Data Release 4. It does not give a time of day. The data will be served by the Gaia ESA Archive and by partner data centres.

### How many stars are in Gaia DR4?

ESA's DR4 page counts about 2.8 billion sources in total. Its main table, gaia_source, holds about 2 billion of them, chosen for good positions, motions and brightness. Most of them are stars of our galaxy.

### What is new in Gaia DR4 compared with DR3?

It is built from 66 months of observations, from 25 July 2014 to 20 January 2020, the whole nominal mission. For the first time a Gaia release includes the individual measurements behind the averages for every source: positions at each transit, brightness at each transit and spectra from each scan. It also has a catalogue of exoplanet candidates and millions of orbits of binary stars.

### Is the Gaia spacecraft still working?

No. ESA switched Gaia off on 27 March 2025, after moving it away from the L2 point onto a retirement orbit around the Sun. The work on the ground goes on: DR4 is the first of two further releases, and the last, covering all 10.5 years of data, is planned no earlier than the end of 2030.

### Does Space Radar use Gaia data?

Yes, indirectly. Space Radar draws about 2.5 million stars in 3D from the HYG and AT-HYG catalogues, and most of their distances are Gaia DR3's as AT-HYG carries them. Nothing on the map changes on 2 December; any update from DR4 comes later, once the data can be used and its terms have been read.

## Sources

1. [Gaia data releases](https://www.cosmos.esa.int/web/gaia/release)
2. [Gaia Data Release 4 (DR4)](https://www.cosmos.esa.int/web/gaia/dr4)
3. [Farewell Gaia! Spacecraft operations come to an end](https://www.esa.int/Enabling_Support/Operations/Farewell_Gaia!_Spacecraft_operations_come_to_an_end)
4. [AT-HYG: the Augmented Tycho-HYG star catalogue, v4.0](https://codeberg.org/astronexus/athyg)
5. [JPL Horizons, Gaia (-139479)](https://ssd.jpl.nasa.gov/horizons/)
