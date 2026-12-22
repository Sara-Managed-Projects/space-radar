# Credits

Space Radar's own code is MIT ([LICENSE](LICENSE)). Everything else in this repository, and every
API the app calls from your browser, belongs to someone else. This file says who, under what terms,
and what you have to keep if you redistribute it.

**How this was checked.** Every version below was measured from the file in the tree — hashed and
byte-compared against the published upstream artifact — and every licence was read from the
upstream `LICENSE` file or the publisher's own terms page, not recalled. Where a claim could *not*
be verified that way, it says so in plain words. Checked 2026-09-07.

---

## At a glance

Every row is a section below, with the licence text read from its publisher, what was changed, and
the credit line to keep. `tests/test_credits.py` and `scripts/check_registry.py` refuse a data
source, 3D model, texture, picture, tile set, sound or font that ships without its line here.

| What | From | Licence or terms | Section |
|---|---|---|---|
| Rendering, orbits, astronomy | three.js, satellite.js, astronomy-engine | MIT | [1](#1-code-libraries) |
| Icons | Lucide (nine, inlined) | ISC, MIT | [1](#1-code-libraries) |
| Planet, moon and sky maps | Solar System Scope; NASA, USGS and mission teams | CC BY 4.0; public domain | [2](#2-textures) |
| Stars and constellations | d3-celestial; HYG v4.4 | BSD-3-Clause; CC BY-SA 4.0 | [3](#3-star-and-constellation-data), [3c](#3c-stars-in-three-dimensions--hyg-cc-by-sa-40) |
| Fainter stars, which constellation, meteor activity | AT-HYG v4.0; CDS VI/42; the IMO's 2027 calendar | CC BY-SA 4.0; a catalogue; facts, cited | [3j](#3j-the-sky-from-the-ground-round-three--at-hyg-cds-vi42-the-imos-working-list-and-a-model-of-the-air) |
| Magnetic declination, for "Point your phone" | World Magnetic Model 2025 (NOAA NCEI, BGS) | public domain (US government) | [3k](#3k-point-your-phone--the-world-magnetic-model-2025-noaa-ncei-and-the-british-geological-survey-public-domain) |
| Deep-sky objects | OpenNGC; Wikipedia for distances | CC BY-SA 4.0; facts, cited per row | [3d](#3d-deep-sky-objects--openngc-cc-by-sa-40-and-the-distances-wikipedias-editors-collected) |
| The cosmic web: 274 342 galaxies and the survey's footprint | DESI Data Release 1 (DESI Collaboration et al. 2026) | CC BY 4.0 | [3l-2](#3l-2-the-cosmic-web--desi-data-release-1-cc-by-40-read-2026-12-02) |
| Stars with names and with no distance, pulsars, magnetars, black holes, white and brown dwarfs, the Local Group, clusters, quasars | IAU WGSN; HYG; ATNF; McGill; BlackCAT; Local Volume Database; MCXC; Million Quasars | CC BY; CC BY-SA 4.0; cited catalogues; CC0 | [3n](#3n-stars-and-beyond-the-milky-way-the-compact-catalogues-of-release-150-stages-a4-and-a5) | <!-- 0079 r15-a45 -->
| The Milky Way | our illustration, from Reid et al. 2019 | measurements, cited | [3e](#3e-the-milky-way-model--an-illustration-built-from-published-measurements) |
| Our own 3D models (built from dimensions, generated then repaired, illustrative) | Space Radar | MIT or CC BY 4.0, at your choice; agencies' files keep their own terms | [3b-0](#3b-0-the-licence-of-our-own-3d-models--mit-or-cc-by-40-2026-12-13) |
| 3D spacecraft models | NASA 3D Resources | public domain (NASA media guidelines) | [3b](#3b-3d-models--nasa-public-domain) |
| The Cygnus cargo ship's shape | generated from a NASA photograph with TRELLIS (Microsoft Research), cleaned by us | public domain; MIT; ours | [3b-2](#3b-2-a-model-made-from-photographs--cygnus-2026-10-12) |
| The shapes of XRISM, Seasat and NuSTAR | Seasat generated from a JPL artist's concept with TRELLIS (Microsoft Research) and repaired by us; NuSTAR built by us from published dimensions; XRISM was generated the same way and was rebuilt in code from published dimensions on 2026-11-17 (internal #402) | public domain; MIT; ours | [3b-3](#3b-3-four-models-made-here--xrism-noaa-21-seasat-nustar-2026-10-13) |
| The shapes of LAGEOS, Ajisai, the Soyuz, NOAA-21 and Hitomi | four built by us in code from published dimensions; Hitomi was XRISM's generated body with its own optical bench built by us, and since 2026-11-17 is built in code throughout (internal #402) | public domain; MIT; ours | [3b-4](#3b-4-five-more-made-here--lageos-ajisai-soyuz-ms-noaa-21-rebuilt-hitomi-2026-10-13) |
| The shapes of the Progress, both Dragons, Shenzhou, Tianzhou, and five more laser-ranging balls | built by us in code from published dimensions | public domain where a picture was used; ours | [3b-5](#3b-5-ten-more-built-from-dimensions--progress-ms-crew-and-cargo-dragon-shenzhou-tianzhou-and-five-laser-ranging-balls-2026-10-13) |
| The shapes of SWOT, NISAR, IXPE and PACE | SWOT is JPL's own published model; the other three built by us in code from published dimensions | public domain; ours | [3b-6](#3b-6-four-nasa-craft--swot-from-jpls-own-model-nisar-ixpe-and-pace-built-from-dimensions-2026-10-13) |
| The shapes of the first Starlink generation, Umbra and ICEYE | built by us in code from published dimensions | ours; one render compared with is CC BY 4.0 | [3b-7](#3b-7-three-commercial-craft-built-from-dimensions--the-first-starlink-generation-umbra-iceye-2026-10-13) |
| The shapes of GPS Block IIR, IIF and III, Galileo, Michibiki, NavIC and SAOCOM | built by us in code from published dimensions | public domain, GODL-India or CC BY 4.0 where a picture was used; ours | [3b-8](#3b-8-seven-more-built-from-dimensions--gps-by-block-galileo-michibiki-navic-saocom-2026-10-13) |
| The shapes of MetOp, XMM-Newton, TerraSAR-X and TanDEM-X, and StriX | built by us in code from published dimensions | public domain, CC BY 3.0 or CC0 where a picture was used; ours | [3b-9](#3b-9-four-more-built-from-dimensions--metop-xmm-newton-terrasar-x-strix-2026-10-13) |
| The shapes of Envisat, ERS-1 and Sentinel-1, -2 and -3 | built by us in code from published dimensions | public domain, CC BY 2.0 or CC BY 4.0 where a picture was used; ours | [3b-10](#3b-10-five-european-earth-observation-craft-built-from-dimensions--envisat-ers-1-sentinel-1-sentinel-2-sentinel-3-2026-10-14) |
| The shapes of Sentinel-5P, CryoSat-2, SMOS and ALOS-2 | built by us in code from published dimensions | public domain, CC BY 2.0 or CC BY 3.0 where a picture was used; ours | [3b-11](#3b-11-four-earth-observation-craft-built-from-dimensions--sentinel-5p-cryosat-2-smos-alos-2-2026-10-14) |
| The shapes of GLONASS-M and GLONASS-K, Fengyun-3 and Himawari-8 and -9 | built by us in code from published dimensions | CC0 or CC BY 2.0 where a picture was used; ours | [3b-12](#3b-12-four-weather-and-navigation-craft-built-from-dimensions--glonass-m-glonass-k-fengyun-3-himawari-2026-10-14) |
| The shapes of RADARSAT-2, the RCM, COSMO-SkyMed (both generations) and Elektro-L | built by us in code from published dimensions | CC BY-SA where a photograph was used; ours | [3aa](#3aa-radar-and-weather-craft-built-from-dimensions-and-pictures--radarsat-2-the-rcm-cosmo-skymed-in-two-generations-and-elektro-l-release-190) |
| The shapes of GCOM-W, GCOM-C, DAMPE, CSES, SCISAT-1, PROBA-3, PROBA-V, FORMOSAT-7, OAO-2 and OAO-3 | built by us in code from published dimensions | CC0 or public domain where a picture was used; ours | [3b-17](#3b-17-release-140-science-craft-built-from-dimensions--gcom-w-gcom-c-dampe-cses-scisat-1-proba-3-proba-v-formosat-7-oao-2-and-oao-3-2026-10-27) |  <!-- 0078 r14-m7 -->
| The shapes of Europa Clipper, SMAP, Jason-3, Curiosity and SORCE | NASA's and JPL's own published models | public domain (NASA media guidelines) | [3b-13](#3b-13-five-agencies-own-models--europa-clipper-smap-jason-3-curiosity-sorce-2026-10-15) |
| The shapes of Psyche, Lucy, JUICE, BepiColombo's two orbiters (MPO and Mio) and Hera | built by us in code from published dimensions | public domain or CC BY 4.0 where a picture was used; ours | [3b-14](#3b-14-five-deep-space-probes-built-from-dimensions--psyche-lucy-juice-bepicolombo-hera-2026-10-15) |
| The shapes of Tiangong and its two laboratories, and the Shenzhou orbital module | built by us in code from published dimensions | CC BY 4.0 or CC0 where a picture was used; ours | [3b-15](#3b-15-release-130-crewed-craft-and-nasa-flagships--tiangong-shenzhou-orbital-module-themis-new-horizons-2026-10-20) |  <!-- 0077 W1-a -->
<!-- 0077 W1-b: begin -->
| The shapes of Mars Express, Gaia, Hayabusa2 and Hope | built by us in code from published dimensions | public domain, CC BY 2.0 or CC BY 3.0 where a picture was used; ours | [3b-15](#3b-15-four-deep-space-craft-built-from-dimensions--mars-express-gaia-hayabusa2-hope-2026-10-20) |
<!-- 0077 W1-b: end -->
<!-- 0077 W1-c: begin -->
| The shapes of the Vikram, Odysseus and Blue Ghost landers, and Surveyor | built by us in code from published dimensions | GODL-India, public domain, CC0 or CC BY 4.0 where a picture was used; ours | [3b-15](#3b-15-three-modern-moon-landers-and-surveyor-built-from-dimensions--vikram-odysseus-blue-ghost-surveyor-2026-10-20) |
<!-- 0077 W1-c: end -->
<!-- 0077 W2-pbr: begin -->
| The shape of SLIM | built by us in code from published dimensions | CC BY 4.0 where a picture was used; ours | [3b-15](#3b-15-slim-built-from-dimensions-2026-10-20) |
<!-- 0077 W2-pbr: end -->
<!-- 0078 r14-m3: begin -->
| The shapes of WGS, AEHF, MUOS, SBIRS GEO and AMSAT-OSCAR 7, and SWAS | built by us in code from public US Air Force, Navy and AMSAT pictures and published dimensions; SWAS is NASA's own model | public domain for the pictures read off; AMSAT's looked at only; NASA's model free and without copyright; ours | [3b-16](#3b-16-release-140-stage-m3-five-military-and-amateur-craft-built-from-public-pictures-and-numbers-and-swas-from-nasas-own-model-2026-10-27) |
<!-- 0078 r14-m3: end -->
<!-- 0077 W3-b: begin -->
| The shapes of EarthCARE, Biomass, Swarm and MetOp-SG A1 | built by us in code from published dimensions | CC0, CC BY-SA 3.0 IGO or CC BY-SA 4.0 where a picture was compared; ours | [3b-15](#3b-15-four-esa-and-eumetsat-earth-explorers-built-from-dimensions--earthcare-biomass-swarm-metop-sg-a1-2026-10-20) |
| The shapes of WorldView-3, BlackSky Gen-2, Satellogic NewSat, Planet Pelican, HawkEye 360 Pathfinder, GHGSat-C and Gaofen-1 | built by us in code from published dimensions | CC BY-SA 4.0 where a Satellogic picture was compared; ours | [3b-17](#3b-17-release-140-seven-earth-imagers-built-from-dimensions--worldview-3-blacksky-gen-2-satellogic-newsat-planet-pelican-hawkeye-360-pathfinder-ghgsat-c-gaofen-1-2026-10-27) |  <!-- 0078 r14-m5 -->
<!-- 0077 W3-b: end -->
<!-- 0077 W3-c: begin -->
| The shapes of Zhurong, the Chang'e 3, 4, 5 and 6 landers, Yutu and Lunokhod 1 and 2 | built by us in code from published dimensions | CC0, CC BY 2.0 or CC BY 4.0 where a picture was used; ours | [3b-16](#3b-16-chinas-landers-and-rovers-and-the-lunokhods-built-from-dimensions--zhurong-change-3-and-4-yutu-change-5-and-6-lunokhod-1-and-2-2026-10-20) |
<!-- 0077 W3-c: end -->
<!-- 0078 r14-m2: begin -->
| The shapes of Thuraya-2 and -3, Inmarsat-4, ViaSat-3, O3b, Globalstar second generation, O3b mPOWER | built by us in code from published dimensions | published numbers (McDowell's GCAT, CC BY 4.0, and the makers' and operators' own pages) and artists' renders looked at only; CC0 where a photograph of a model was used; ours | numbers are facts; no picture is in the file; no logo or lettering |
<!-- 0078 r14-m2: end -->
| The shape of OneWeb (first generation) | built by us in code from published dimensions | published numbers (eoPortal) and pictures looked at only; ours | [3b-b190-comms](#3b-b190-comms-release-190-onewebs-first-generation-built-from-dimensions-2026-11-05) | <!-- 0080 b190-comms -->
| The shape of the Starlink V2 Mini | built by us in code from SpaceX's published dimensions | numbers from a public FCC filing; SpaceX's and HEO Robotics' pictures looked at only; ours | [3b-v2mini](#3b-v2mini-the-starlink-v2-mini-built-from-spacexs-published-dimensions-2026-12-02) |

<!-- 0078 r14-m8: begin -->
| The shapes of Luna 16's descent stage, Mars Pathfinder with Sojourner, Phoenix and the Mars 3 capsule | built by us in code from published dimensions | CC0, CC BY 2.0 or CC BY 4.0 or public domain where a picture was compared; ours | [3b-r14-m8](#3b-r14-m8-four-landers-built-from-dimensions--luna-16-mars-pathfinder-and-sojourner-phoenix-mars-3-2026-10-27) |
<!-- 0078 r14-m8: end -->
<!-- b190-probes: begin -->
| The shape of the Venera 9 and 10 landers | built by us in code from published dimensions | CC BY 4.0 where a picture was compared, public domain for two more; ours | [3b-b190-probes](#3b-b190-probes-the-venera-9-and-10-landers-built-from-dimensions-2026-11-05) |
<!-- b190-probes: end -->
<!-- layers-4: begin -->
| The shapes of Huygens on Titan, Luna 9 and 13, Luna 23 and 24, the Venera 7 and 13 landers, the VEGA landers and Beagle 2 | built by us in code from published dimensions | CC0, CC BY 4.0 or public domain where a picture was compared, share-alike pictures looked at only; ours | [3b-layers-4](#3b-layers-4-landers-and-probes-on-surfaces-built-from-dimensions--huygens-luna-9-13-23-and-24-venera-7-and-13-vega-beagle-2-2026-12-21) |
<!-- layers-4: end -->
<!-- layers-9: begin -->
| The shapes of the Luna 17 and 21 landing stages, the Pioneer Venus Day Probe, Gagarin's Start and Space Launch Complex 40 | built by us in code from published dimensions | public domain or CC0 where a picture was compared, share-alike pictures looked at only; ours | [3b-layers-9](#3b-layers-9-ground-objects-built-from-dimensions--the-luna-17-and-21-landing-stages-the-pioneer-venus-day-probe-gagarins-start-slc-40-2026-12-22) |
<!-- layers-9: end -->
<!-- layers-12: begin -->
| The shapes of four launch pads as they stand between launches: Launch Complex 39A, SLC-41, SLC-4E and ELA-4 | built by us in code from published dimensions | public domain where a picture was compared, share-alike pictures looked at only; ours | [3b-layers-12](#3b-layers-12-launch-pads-built-from-dimensions--lc-39a-slc-41-slc-4e-ela-4-2026-12-22) |
<!-- layers-12: end -->
<!-- 0077 W3-a: begin -->
| The shapes of IRIS, TIMED, TRACERS, SERT 2 on its Agena and ISIS 1, and Hubble rebuilt | built by us in code from published dimensions | public domain or CC0 where a picture was used, CC BY 4.0 for one paper's figures; ours | [3b-16](#3b-16-nasa-science-craft-built-from-dimensions--iris-timed-tracers-sert-2-isis-1-2026-10-20) |
| The shapes of ten national Earth-observation craft (CBERS-4 and 4A, Amazonia-1, KOMPSAT-3, 3A and 5, Cartosat-2, Resourcesat-2, EOS-06, Kanopus-V, Resurs-P) | built by us in code from published dimensions | public domain, CC0, KOGL Type 1, GODL-India or INPE's attribution licence where a picture was used; ours | [3b-17](#3b-17-ten-national-earth-observation-craft-built-from-dimensions--cbers-4-and-4a-amazonia-1-kompsat-3-and-3a-kompsat-5-cartosat-2-resourcesat-2-and-2a-eos-06-kanopus-v-resurs-p-2026-10-27) | <!-- 0078 r14-m6 -->
<!-- 0077 W3-a: end -->
<!-- 0078 r14-m1: begin -->
| The shapes of six spent rocket stages (Delta II and Falcon 9 second stages, Atlas V Centaur, Centaur D, H-IIA and Kosmos-3M second stages) | built by us in code from published dimensions | public domain, CC0, CC BY 2.0, 3.0 or 4.0 where a picture was used; share-alike pictures looked at only; ours | [3b-rocket-stages](#3b-rocket-stages-spent-rocket-stages-built-in-code-from-published-dimensions-2026-10-27) |
<!-- 0078 r14-m1: end -->
<!-- 0079 c2: begin -->
| The shapes of the R-7 8K72K launcher with its parts, the Vostok 3KA spacecraft, the Vostok ejection seat with its pilot and the Vostok parachutes | built by us in code from published dimensions | public domain, CC0, CC BY 4.0, CC BY 2.0 or CC BY-SA where a picture was looked at; ours | [3b-vostok](#3b-vostok-the-vostok-models-of-the-moments-built-in-code-from-published-dimensions-2026-10-29) |
<!-- 0079 c2: end -->

<!-- 0078 r14-m4: begin -->
| The shapes of Meteosat Second Generation, Meteosat Third Generation (imager and sounder), Fengyun-2, INSAT-3D, GEO-KOMPSAT-2A and 2B, Meteor-M No.2, Midori II and Resurs-DK 1 | built by us in code from published dimensions | CC0, public domain, CC BY-SA 2.0 de to 4.0 incl. 3.0 IGO and KOGL Type 1 where a picture was compared; ours | [3b-r14-m4](#3b-r14-m4-ten-weather-and-earth-observation-craft-built-from-dimensions-2026-10-27) |
<!-- 0078 r14-m4: end -->
| Black-hole photographs | Event Horizon Telescope | CC BY 4.0 | [3f](#3f-the-two-photographs--event-horizon-telescope-cc-by-40) |
| Nebula and galaxy photographs | ESA/Hubble, ESA/Webb, ESO, NOIRLab | CC BY 4.0 | [3g](#3g-the-photographs-of-the-nebulae-and-galaxies--esahubble-esawebb-eso-and-noirlab-cc-by-40) |
| The sky in other light | NASA's WISE, WMAP and Fermi, and 2MASS, as HiPS from CDS | NASA data, no copyright claimed; 2MASS: IRSA's CC0 and 2MASS's public-domain pictures; tiles ODbL 1.0 | [3h](#3h-the-sky-in-other-light--nasas-wise-wmap-and-fermi-through-cds-hips) |
| Constellation pictures, borders, other peoples' skies | Johan Meuris and the sky-culture authors, through Stellarium; CDS catalogue VI/49 | Free Art License 1.3; CC BY-SA 4.0; a public catalogue, cited | [3i](#3i-constellation-pictures-borders-and-other-peoples-skies--stellarium-and-cds) |
<!-- 0079 a3: begin -->
| Every moon, the moons of asteroids and far worlds, dwarf-planet candidates | NASA/JPL Solar System Dynamics, Horizons and Small-Body Database; the papers named on each card, read through Wikipedia | JPL: no licence text, NASA content generally not copyrighted in the United States; Wikipedia CC BY-SA 4.0; Johnston's Archive NOT used | [3o](#3o-every-moon--nasajpl-solar-system-dynamics-horizons-and-the-small-body-database-release-150) |
<!-- 0079 a3: end -->
| Satellites and their orbits | CelesTrak | free, with an enforced usage policy | [4.1](#41-celestrak--read-this-before-you-deploy-a-fork) |
| Flags beside the owners of satellites (Find, By country) | Wikimedia Commons, 103 files | public domain, per file | [3f-flags](#3f-flags-flags-of-the-countries-that-own-satellites--wikimedia-commons-public-domain-2026-11-07) | <!-- b200-f1-find -->
| The Wikipedia lead and photograph on a card with no words of its own | Wikipedia; Wikimedia Commons; Wikidata | CC BY-SA 4.0; each picture's own free licence; CC0 | [3f-wiki](#3f-wiki-the-cards-wikipedia-block--wikipedia-cc-by-sa-40-commons-wikidata-cc0-2026-11-07) | <!-- b200-f4-cards -->
| Twelve days of a star's light in the Lab (Find a Planet in Kepler Data) | NASA Kepler mission, through STScI MAST | public domain; MAST's acknowledgement carried | [3f-kepler](#3f-kepler-a-real-kepler-light-curve-in-the-lab--nasa-kepler-mission-through-mast-public-domain-2026-11-07) | <!-- b200-f6-learn -->
| Supernovae, the microwave background's spectrum and a star's wobble in the Lab | JLA (Betoule et al. 2014) and Keck HIRES (Butler et al. 2017) through CDS VizieR; COBE FIRAS through NASA LAMBDA | a catalogue, cited; NASA data, LAMBDA's acknowledgement carried | [3f-labdata](#3f-labdata-real-supernovae-the-cmb-spectrum-and-51-pegasi-in-the-lab--vizier-and-nasa-lambda-2026-11-07) | <!-- b200-c3-learn -->
| The fold-up JWST (/print/) | NASA (webb.nasa.gov) and STScI JWST User Documentation; NASA's 3D model of Webb as a size check | facts, cited; public domain | [3f-labdata](#3f-labdata-real-supernovae-the-cmb-spectrum-and-51-pegasi-in-the-lab--vizier-and-nasa-lambda-2026-11-07) | <!-- b200-c3-learn -->
| The ground at eight landing sites, and the skies of other worlds | NASA/GSFC/Arizona State University (LROC); NASA/JPL/University of Arizona (HiRISE); LOLA and SELENE (SLDEM2015); MOLA; LRO WAC and Viking MDIM 2.1 through NASA Solar System Treks; NASA/JPL pictures PIA07882 and PIA19400 for the Martian sky's colours | public domain | [3c-3](#3c-3-the-ground-at-the-landing-sites-and-the-skies-of-other-worlds-release-200-forge-146-147) | <!-- b200-f7-ground -->
| Stars in 3D beyond HYG: 2.4 million, fetched round the camera | AT-HYG v4.0 (David Nash), from Tycho-2, Hipparcos and Gaia DR3 | CC BY-SA 4.0 | [3c-5](#3c-5-millions-of-stars-in-3d--at-hyg-v40-cc-by-sa-40-release-200-forge-140) | <!-- b200-f10-stars3d -->
| Launches | The Space Devs, Launch Library 2 | free to 15 requests an hour; no published licence | [4.2](#42-the-space-devs--launch-library-2) |
| Deep-space positions, asteroids, comets, close approaches | NASA/JPL Horizons, Small-Body Database, CNEOS | see the section | [4.18](#418-the-sources-the-harvester-reads) |
| Space weather and the aurora | NOAA SWPC | public domain | [4.4](#44-noaa-swpc) |
| Exoplanets | NASA Exoplanet Archive | public; cite the DOI | [4.7](#47-nasa-exoplanet-archive--confirmed-planets) |
| Meteor showers, every observatory, launch sites, landing and impact sites | IAU Meteor Data Center; Wikidata; Minor Planet Center; NASA NSSDCA; Wikipedia | cite the MDC; CC0; MPC; public domain; CC BY-SA 4.0 | [4.24](#424-release-150-the-small-complete-lists-0079-a6-internal-1064-and-the-packed-exoplanets-0079-a13-internal-1073) | <!-- 0079 a6 -->
| Today's clouds | NASA GIBS (GOES, Himawari) | open; acknowledgement asked | [4.13](#413-nasa-gibs--todays-clouds-2026-09-28) |
| Storms, lightning | GDACS; NOAA nowCOAST | CC BY 4.0; public domain | [4.14](#414-gdacs--tropical-cyclones-2026-09-28), [4.17](#417-noaa-nowcoast--lightning-2026-10-03) |
| Fires, volcanoes and icebergs | NASA EONET | NASA service; its disclaimer | [4.20](#420-nasa-eonet--fires-volcanoes-and-icebergs-2026-10-07) |
| The wind | NOAA/NCEP GFS, through PacIOOS ERDDAP | free to use and redistribute | [4.21](#421-noaa-gfs-through-pacioos--the-wind-2026-10-07) |
| Ocean currents, and the sea temperature that colours them | NOAA CoastWatch (altimetry; Copernicus Sentinel, AVISO+); NOAA NCEI OISST v2.1 | free to use and redistribute; citation asked | [4.22](#422-noaa-coastwatch-and-noaa-oisst--ocean-currents-2026-10-12) |
| Moon and Mars close-up tiles and relief; the Earth close up | NASA Solar System Treks; USGS Astrogeology; NASA GIBS | NASA content; HRSC's share of Mars's relief CC BY-SA 3.0 IGO | [4.16](#416-nasa-solar-system-treks--the-moon-and-mars-close-up-2026-10-03) |
| Countries and seas | Natural Earth | public domain | [4.15](#415-natural-earth--the-country-or-sea-under-a-satellite-2026-09-29) |
| Dishes, observatories | NASA DSN Now; Wikidata | see the section; CC0 for Wikidata | [4.3](#43-nasa--dsn-now), [4.18](#418-the-sources-the-harvester-reads) |
| Music and sounds | John Bartmann (Free Music Archive); Freesound contributors | CC0 1.0 | [9](#9-audio--music-and-sounds) |
| The trips' voice | Kokoro-82M, a synthetic voice | Apache-2.0 | [9b](#9b-audio--the-trips-narration-a-synthetic-voice) |
| A NASA recording in the Apollo 11 Moment | NASA (Neil Armstrong's first words on the Moon, 1969) | Public domain (NASA) | [9](#9-audio--music-and-sounds) |
| The flight data of the Apollo 11 and Apollo 13 Moments | NASA, *Apollo by the Numbers* (SP-2000-4029) | numbers from a NASA History Series book (facts), credited | [3b-telemetry](#3b-telemetry-the-flight-data-of-the-moments--nasas-apollo-by-the-numbers-2026-11-24) |
| Typefaces | Inter, Barlow Semi Condensed, JetBrains Mono | SIL OFL 1.1 | [10](#10-fonts) |
| The GitHub mark | GitHub, Inc. | a trademark, used under GitHub's logo rules | [4.6](#46-third-party-trademarks-the-app-names-or-draws) |

---

## 1. Code libraries

All three are vendored in `site/vendor/`. There is no `package.json` and no build step: what is in
the tree is what the browser runs.

| Item | Version | Licence | Credit line | Link |
|---|---|---|---|---|
| three.js | 0.185.1 | MIT | © 2010–2026 three.js authors | <https://threejs.org> |
| three.js addons | r185 | MIT | GLTFLoader, BufferGeometryUtils, SkeletonUtils — vendored from the same release |
| meshopt decoder | r185 bundle | MIT | `meshopt_decoder.module.js`, © 2016-2024 Arseny Kapoulkine |
| three.js KTX2 loader | r185 | MIT | `vendor/basis/KTX2Loader.js`, `WorkerPool.js`, `ColorSpaces.js`, © 2010–2026 three.js authors | <https://github.com/mrdoob/three.js/tree/r185/examples/jsm> |
| ktx-parse | r185 bundle | MIT | `vendor/basis/ktx-parse.module.js`, © 2020 Don McCurdy | <https://github.com/donmccurdy/ktx-parse> |
| zstddec | r185 bundle | MIT, and BSD for the Zstandard it carries | `vendor/basis/zstddec.module.js`, © 2020 Don McCurdy; Zstandard © Meta Platforms, Inc. and affiliates | <https://github.com/donmccurdy/zstddec> |
| Basis Universal transcoder | r185 bundle | Apache-2.0 | `vendor/basis/basis_transcoder.js` and `.wasm`, © 2019–2026 Binomial LLC | <https://github.com/BinomialLLC/basis_universal> |
| satellite.js | 7.1.0 | MIT | © 2013 Shashwat Kandadai, UCSC Jack Baskin School of Engineering | <https://github.com/shashwatak/satellite-js> |
| astronomy-engine | 2.1.17–2.1.19 (see note) | MIT | © 2019–2023 Don Cross <cosinekitty@gmail.com> | <https://github.com/cosinekitty/astronomy> |
| Lucide icons (inlined; the list is below) | `main`, read 2026-10-01 to 2026-10-05 | ISC; the Feather-derived ones MIT | © Lucide Icons and Contributors; Feather © 2013-present Cole Bemis | <https://lucide.dev> |

MIT requires that its copyright notice **and** its permission notice travel with every copy. They
are reproduced in full in [§6](#6-full-licence-notices).

**three.js** — `site/vendor/three.core.min.js` and `site/vendor/three.module.min.js` are
byte-identical to `build/three.core.min.js` and `build/three.module.min.js` in the npm tarball
`three@0.185.1`. Unmodified. (The `@license` banner inside the files reads
`Copyright 2010-2026 Three.js Authors / SPDX-License-Identifier: MIT`; the repository's own LICENSE
spells the holder `three.js authors`, and that is the spelling used above.)

**The KTX2 loader and the Basis transcoder** (`site/vendor/basis/`, spec 0056 task 1, 2026-10-08).
Seven files from tag `r185` of <https://github.com/mrdoob/three.js>, under `examples/jsm/`, the
release the two three.js bundles are: `loaders/KTX2Loader.js` (36 535 B here), `utils/WorkerPool.js`
(3 110 B), `math/ColorSpaces.js` (4 307 B), `libs/ktx-parse.module.js` (19 932 B),
`libs/zstddec.module.js` (39 754 B), `libs/basis/basis_transcoder.js` (57 529 B) and
`libs/basis/basis_transcoder.wasm` (527 333 B). **Changed: import lines only.** There is no bundler
and no import map, so `'three'` became `'../three.module.min.js'` (in `KTX2Loader.js` and
`ColorSpaces.js`), the four relative imports of `KTX2Loader.js` became the same names beside it,
and its two `new URL('../libs/basis/basis_transcoder.*', import.meta.url)` became
`./basis_transcoder.*`. The other five files are byte-identical to the release, and
`tests/test_ktx2.mjs` holds them to their SHA-256. **Not on a first visit and not in the offline
shell:** `site/js/scene/ktx2.js` imports the loader the first time a map that has a `.ktx2` twin is
asked for, and no map ships one yet. Licences read on 2026-10-08: three.js's `LICENSE` at the tag
(MIT); `LICENSE` of ktx-parse and of zstddec (MIT, © 2020 Don McCurdy; zstddec's goes on to
reproduce Zstandard's BSD licence); `LICENSE` of Basis Universal (Apache License 2.0, "Copyright
2019-2026 Binomial LLC"), which three.js's own `libs/basis/README.md` names as the transcoder's.
The notices are in [§6](#6-full-licence-notices).

**satellite.js** — `site/vendor/satellite.esm.js` is byte-identical to
`https://cdn.jsdelivr.net/npm/satellite.js@7.1.0/+esm`, a jsDelivr-generated ESM bundle of
`satellite.js@7.1.0/dist/index.js`. **The vendored file carries no copyright notice** — its banner
is jsDelivr's build stamp only. Reproducing the notice in §6 is what makes shipping it compliant;
do not delete that section. satellite.js is itself a derivative of Brandon Rhodes' Python
[`sgp4`](https://pypi.org/project/sgp4/) (MIT), which is a port of the SGP4 reference C++ by David
Vallado et al. and of Spacetrack Report #3 (Hoots & Roehrich).

**astronomy-engine** — `site/vendor/astronomy.js` is byte-identical to `esm/astronomy.js` as
published in astronomy-engine **2.1.17, 2.1.18 and 2.1.19**; those three releases ship the identical
ESM build, so the file alone cannot distinguish them. The project's now-removed `docs/toolkit.md`
recorded 2.1.19. The copyright line above is the one **inside the shipped file**, which is the one
MIT obliges us to carry. Upstream's current `LICENSE` on `master` reads `2019-2025`; that is a later
edit to a file we do not ship, and does not change the notice attached to this copy.
Since 2026-10-07 a deploy uploads this file without its documentation comments
(`scripts/minify_site.py`); the licence header above is kept word for word, and the file in git is
still the published one.

**Lucide** — the app's one icon family, copied element for element from `icons/<name>.svg` on
Lucide's `main` branch (<https://github.com/lucide-icons/lucide>, read 2026-10-01 to 2026-10-03).
In `site/js/ui/cards.js` (`ICONS`, where `chevron` is Lucide's `chevron-right`): `x`, `crosshair`,
`orbit`, `camera`, `share`, `chevron-right`, `chevron-left`, `navigation`, `telescope`, `play`,
`pause`, `rotate-ccw`, `volume-2`, `volume-x`, `speech`, `panel-left-close`, `panel-left-open`,
`panel-bottom-close`, `panel-bottom-open`, `compass`, and for present mode (read 2026-10-06)
`presentation`, `maximize`, `minimize`, `timer`, `house`. In `site/js/ui/sharesheet.js`: `x`, `share`,
`copy`, `download`, `file-text` (its `file`), `mail`, `crop`, `code`, `chevron-down`. In
`site/js/ui/photomode.js`: `x`, `download`. In `site/js/ui/searchrows.js` (`ROW_ICONS`, from
`lucide-static` 0.544.0, read 2026-10-07): `satellite`, `rocket`, `globe`, `moon`, `star`, `sun`,
`sparkles`, `map-pin`, `tornado`, `flag`. In `site/js/ui/embed.js`: `external-link`. In
`site/js/ui/rail.js`: `share`, `ellipsis-vertical`, `eye-off`. In `site/js/ui/keyhint.js`: `move`,
`mouse`. In `site/js/ui/launchchip.js`: `rocket`, the same shapes as the search row's. In `site/js/ui/icons.js` for the
hidden panel's strip (read 2026-11-23): `search`, `earth`, `sparkles`, `moon`. On the Lab's list (`scripts/gen_lab_index.py`, 2026-11-24): `orbit`, `ruler`, `clock`, `rocket`, `star`, `eye`, `sun-moon`, `search` and `book-open` (orbit, rocket and star the same shapes as above); its ringed planet, black hole and galaxy are drawn in Lucide's style for that page and are this project's (MIT). The only change is the
stroke, 1.75 instead of Lucide's default 2, which `docs/ui-guide.md` §3.16 sets for every icon in
the app (`tests/test_a11y_static.mjs` holds it); Lucide draws at any stroke width by design. These
are on Lucide's own list of icons derived from Feather (its `LICENSE`, read 2026-10-05), which are
MIT, © Cole Bemis: `x`, `crosshair`, `chevron-right`, `chevron-left`, `navigation`, `share`,
`compass`, `copy`, `download`, `move`, `crop`, `code`, `chevron-down`, `external-link`, `search`, `moon`, and
`ellipsis-vertical` under its Feather name
`more-vertical`; the rest are ISC. Both notices are in [§6](#6-full-licence-notices).
`tests/test_a11y_static.mjs` refuses an `ICONS` name this paragraph does not list.

**axe-core, for a test only** — `tests/vendor/axe.min.js` is axe-core 4.10.3 (© 2015-2025 Deque
Systems, Inc., Mozilla Public License 2.0), the file `axe.min.js` of the npm package `axe-core@4.10.3`,
unmodified, copied 2026-10-08 (sha256 `880970c081707360e64f34cea25ff91892f5bc95675b0776925b9709dd8a68bb`).
It is not part of the site: nothing under `site/` loads it and a deploy does not upload `tests/`.
`tests/probes/axe-probe.js` is concatenated after it and run inside a headless browser by
`tools/cdp.mjs`, so the accessibility check loads no script from anybody's server. The file keeps
its own licence header, as the MPL asks; its source is <https://github.com/dequelabs/axe-core>.

## 2. Textures

**Two tiers since 2026-09-28.** `registry/textures.yaml` is the record of every map, with its file
per device tier, licence, credit and source; `scripts/check_registry.py` refuses a row missing any
of them and a file under `site/textures/` that no row names. The 14 files described next are tier 0,
the set every visitor boots with. The 4k tier under `site/textures/4k/` is described after them.

### Tier 0: the Solar System Scope 2k set

`site/textures/` holds **14** files at its top level (not 13). Every one of them carries a filename from the Solar
System Scope free texture pack, is 2048 × 1024 equirectangular (the pack's "2k" tier), and — for
twelve of the fourteen — an identical Adobe Photoshop CC (Windows) XMP fingerprint from the same
2015–2016 authoring session.

**Licence: CC BY 4.0.** Quoted exactly from <https://www.solarsystemscope.com/textures/>:

> Distributed under Attribution 4.0 International license:
> You may use, adapt, and share these textures for any purpose, even commercially.

and, on the same page, about provenance:

> Textures in this pack are based on NASA elevation and imagery data. Colors and shades of the
> textures are tuned accordng to true-color photos made by Messenger, Viking and Cassini
> spacecrafts, and, of course, the Hubble Space Telescope.

> Earth textures are the most precise part of the pack: They are a result of merging and adjusting
> large amount of geo-data, space photos and images from NASA's Blue Marble

The page states no specific wording for the credit. It links the licence deed at
<https://creativecommons.org/licenses/by/4.0/>, which requires the creator's name, a copyright
notice, a licence notice, a link to the material, and an indication of any changes. This project
satisfies that with:

> Planet and star textures © Solar System Scope (<https://www.solarsystemscope.com/textures/>),
> licensed CC BY 4.0 (<https://creativecommons.org/licenses/by/4.0/>). Used unmodified, except
> three files re-encoded from JPEG to WebP (quality 0.85) on 2026-09-21, same pixels in the same
> dimensions, to cut a first visit on a phone by about 730 kB: the night side, the cloud layer (as
> one grey channel, which is all the shader reads) and the Milky Way. The day side is deliberately
> still the original JPEG: the ocean mask is computed from its colour, and WebP's halved colour
> resolution moved 1.6 % of its pixels between sea and land.

| File | Used for | Licence | Source |
|---|---|---|---|
| `2k_sun.webp` | the Sun | CC BY 4.0 | Solar System Scope, adapted: its luminance pattern at 5 % of its strength on one pale white (2026-11-14, internal #280) |
| `2k_mercury_messenger.webp` | Mercury | Public domain | [USGS Astrogeology Science Center and NASA/JHUAPL/Carnegie Institution of Washington (MESSENGER MDIS three-colour mosaic)](https://planetarymaps.usgs.gov/mosaic/Mercury_MESSENGER_MDIS_Basemap_MD3Color_Mosaic_Global_665m.lbl), toned down |
| `2k_mercury_relief.webp` | Mercury (relief) | Public domain | [USGS Astrogeology Science Center, MESSENGER global digital elevation model (Becker et al. 2016)](https://astrogeology.usgs.gov/search/map/mercury_messenger_global_dem_665m), local relief only, one grey channel |
| `2k_pluto_relief.webp` | Pluto (relief) | Public domain | [USGS Astrogeology Science Center, New Horizons global digital elevation model (P. Schenk et al.)](https://astrogeology.usgs.gov/search/map/pluto_new_horizons_lorri_mvic_global_dem_300m), local relief only, one grey channel, on the encounter hemisphere (45 % of the sphere has heights) <!-- 0078 r14-pluto --> |
| `2k_venus_radar.webp` | Venus, the ground by radar (when asked for on its card) | Public domain | [USGS Astrogeology Science Center and NASA/JPL-Caltech (Magellan C3-MIDR mosaic)](https://planetarymaps.usgs.gov/mosaic/Venus_Magellan_C3-MDIR_Global_Mosaic_2025m.lbl), one grey channel (the orange is added when it is drawn) |
| `2k_venus_relief.webp` | Venus, the relief under the radar ground | Public domain | [USGS Astrogeology Science Center and NASA/JPL-Caltech (Magellan radar altimeter, Venus Magellan Global Topography 4641 m)](https://planetarymaps.usgs.gov/mosaic/Venus_Magellan_Topography_Global_4641m_v02.lbl), local relief only, one grey channel |
| `2k_venus_atmosphere.webp` | Venus | CC BY 4.0 | Solar System Scope |
| `2k_earth_daymap.webp` | Earth, day side | CC BY 4.0 | Solar System Scope |
| `2k_earth_nightmap.webp` | Earth, night side | CC BY 4.0 | Solar System Scope |
| `2k_earth_clouds.webp` | Earth cloud layer | CC BY 4.0 | Solar System Scope |
| `2k_moon.webp` | the Moon | CC BY 4.0 | Solar System Scope |
| `2k_mars.webp` | Mars | CC BY 4.0 | Solar System Scope |
| `2k_mars_relief.webp`, `1k_mars_height.webp` | Mars (relief, and the heights its shadows are cast from) | Public domain | [Mars Orbiter Laser Altimeter gridded topography, MGS MOLA MEGDR at 16 pixels per degree (D.E. Smith et al., NASA Goddard Space Flight Center), NASA Planetary Data System Geosciences Node](https://pds-geosciences.wustl.edu/mgs/mgs-m-mola-5-megdr-l3-v1/mgsl_300x/meg016/megt90n000eb.lbl), adapted: resampled to 1536 x 768 as local relief and to 1024 x 512 as heights from -8200 to 21300 m, one grey channel each |
| `2k_jupiter.webp` | Jupiter | CC BY 4.0 | Solar System Scope |
| `2k_jupiter_opal_2025.webp` | Jupiter, as Hubble saw it (when asked for on its card) | CC BY 4.0 | [NASA, ESA, A.A. Simon, M.H. Wong: Hubble OPAL programme, WFC3/UVIS, 11 December 2025](https://archive.stsci.edu/hlsp/opal/opal-jupiter-cycle-32), adapted: calibrated, gap-filled at the poles, resampled; 63 500 B |
| `2k_saturn.webp` | Saturn | CC BY 4.0 | Solar System Scope |
| `2k_saturn_opal_2025.webp` | Saturn, as Hubble saw it (when asked for on its card) | CC BY 4.0 | [NASA, ESA, A.A. Simon, M.H. Wong: Hubble OPAL programme, WFC3/UVIS, 29 August 2025](https://archive.stsci.edu/hlsp/opal/opal-saturn-cycle-32), adapted: calibrated, the strip the rings hid and the poles filled, resampled; 21 186 B |
| `2k_saturn_ring_alpha.png` | Saturn's rings | CC BY 4.0 | Solar System Scope |
| `8k_saturn_ring_fine.png` | Saturn's rings, their fine structure from close | Public domain | [Cassini UVIS stellar occultation of Beta Centauri, orbit 77, 2008 (Colwell et al. 2010), NASA Planetary Data System, Ring-Moon Systems Node](https://pds-rings.seti.org/holdings/volumes/COUVIS_8xxx/COUVIS_8001/data/UVIS_HSP_2008_202_BETCEN_I_TAU01KM.LBL), adapted: the measured optical depth over its own neighbourhood's, 8192 x 1, one grey channel |
| `2k_uranus.webp` | Uranus | CC BY 4.0 | Solar System Scope |
| `1k_uranus_opal_2025.webp` | Uranus, as Hubble saw it (when asked for on its card) | CC BY 4.0 | [NASA, ESA, A.A. Simon, M.H. Wong: Hubble OPAL programme, WFC3/UVIS, 23 October 2025](https://archive.stsci.edu/hlsp/opal/opal-uranus-cycle-33), adapted: calibrated, the unseen southern half filled with the equator's colour; 3 552 B |
| `2k_neptune.webp` | Neptune | CC BY 4.0 | Solar System Scope |
| `1k_neptune_opal_2025.webp` | Neptune, as Hubble saw it (when asked for on its card) | CC BY 4.0 | [NASA, ESA, A.A. Simon, M.H. Wong: Hubble OPAL programme, WFC3/UVIS, 24 August 2025](https://archive.stsci.edu/hlsp/opal/opal-neptune-cycle-32), adapted: calibrated, the unseen far north filled; 4 766 B |
| `2k_stars_milky_way.webp` | the Milky Way sky sphere | NASA SVS (credit requested) | NASA/Goddard Space Flight Center Scientific Visualization Studio; Gaia DR2: ESA/Gaia/DPAC. Since 2026-12-11 the 4k map box-filtered to 2k: the background without the Hipparcos and Tycho stars (it was Solar System Scope's painting, CC BY 4.0, whose baked stars sat beside the catalogue's; kept at `scripts/data/` as the build's level reference) |

**What could not be verified, stated plainly.** solarsystemscope.com answers HTTP 403 to scripted
downloads, so these files could not be byte-compared against the origin. Provenance rests on the
exact filename match to the published pack (all 14 appear on their download list as `2k_*.jpg`),
the matching 2048 × 1024 dimensions, and the shared XMP fingerprint of the JPEGs as they were
received. `2k_uranus.jpg` and `2k_neptune.jpg` carried no XMP block at all — the other twelve did —
so those two are the weakest links in the chain. If you want certainty, re-download the pack by
hand and diff.

**Adapted on 2026-10-08: nine of them re-encoded.** The Sun, Venus, the Earth by day, the Moon,
Mars, Jupiter, Saturn, Uranus and Neptune were shipped as the publisher's JPEGs (4 337 849 B in all)
until that day. They are now WebP files of the same 2048 × 1024 pixels (1 877 120 B), each at the
lowest quality whose luma SSIM against its JPEG is at least 0.98 (`scripts/build-textures.py
--webp-2k`; each file's quality and score are in `registry/textures.yaml`). No resampling, no
grading. The licence allows it and was read again on the publisher's page that day: *"Distributed
under Attribution 4.0 International license: You may use, adapt, and share these textures for any
purpose, even commercially."* The JPEGs are in this repository's history before that date.

**The four giants have a second face, Hubble's (2026-10-07).** They are met in the Solar System Scope maps
above; on the card, "As Hubble saw it" fetches and puts on the global maps of
the Outer Planet Atmospheres Legacy programme (OPAL; PI Amy Simon; Simon et al. 2015, Wong et al. 2020),
a High-Level Science Product at MAST, <https://archive.stsci.edu/hlsp/opal>, doi:10.17909/T9G593, read
2026-10-07. Licence: MAST's data-use page says "Some data products, such as high-level science products
(HLSPs) which are created by the community and are made available through MAST, are covered under a
Creative Commons Attribution license (CC BY 4.0)" (<https://archive.stsci.edu/publishing/data-use>), and
the 2025 FITS files of Jupiter and Uranus carry `LICENSE = 'CC BY 4.0'` and `LIC_ATTR = 'NASA, ESA, A.A.
Simon, M.H. Wong'` in their headers. The programme asks for this acknowledgement, given here in full:
"This work used data acquired from the NASA/ESA HST Space Telescope, associated with OPAL program (PI:
Simon, GO13937), and archived by the Space Telescope Science Institute, which is operated by the
Association of Universities for Research in Astronomy, Inc., under NASA contract NAS 5-26555. All maps
are available at http://dx.doi.org/10.17909/T9G593." **Changes made** (CC BY 4.0 asks that they be
said; `scripts/build-textures.py` GIANTS has the arithmetic): three filters' calibrated maps combined as
red, green and blue (631, 502 and 395 nm for Jupiter and Saturn; 657, 547 and 467 nm for Uranus and
Neptune) on one albedo scale; the latitudes Hubble could not see from the Earth, and the strip Saturn's
rings hid, filled from the rows beside them; rows resampled from planetographic to planetocentric
latitude; rolled half a turn; resized; WebP. Nothing by Björn Jónsson or any other author whose terms
forbid hosting is in them.

**Twenty moon and dwarf-planet maps are public domain (issue #262, 2026-09-28; issues #387 to #415,
2026-10-05).** Every world in `registry/worlds.yaml` that was one flat colour now wears a map, except
Deimos, for which no public-domain mosaic was found. They come from the USGS Astrogeology Science
Center's global mosaics (<https://planetarymaps.usgs.gov/mosaic/>; "USGS-authored or produced data
and information are considered to be in the U.S. Public Domain", usgs.gov, *Copyrights and
Credits*) and from NASA maps mirrored on Wikimedia Commons, where each file's page says public
domain. Public-domain works need no credit, but they get one anyway. `scripts/build-textures.py`
(`--only moons`) remakes every one of them but Triton's and Pluto's from its original, and every map
was changed. <!-- 0078 r14-pluto: begin -->(Pluto's and Charon's, since 2026-10-27, are made by
`scripts/build_pluto_map.py` in natural colour from the red and blue light New Horizons' colour camera
measured, Pluto's on NASA's own global map, Photojournal PIA11707, and their unphotographed south is
modelled, not plain: their rows say how, and so do their cards. The list below is about the others.)<!-- 0078 r14-pluto: end -->

- resized (the width is in `registry/textures.yaml`; no file is over 250 kB) and, where the original
  is centred on longitude 180, rolled half a turn so longitude 0, the side that faces the planet,
  is at the centre;
- **the black-and-white mosaics are tinted** with the world's flat colour, which is chosen from
  published descriptions: Europa, Ganymede, Callisto, Titan, the five moons of Uranus and Phobos.
  Only the pattern of light and dark is measured;
- **Cassini's colour maps** (Mimas, Enceladus, Tethys, Dione, Rhea, Iapetus; P. Schenk, LPI) are made
  from infrared, green and ultraviolet pictures and are far more colourful than the eye would see:
  35 % of their saturation is kept. Triton's is desaturated the same way. Io keeps USGS's colours;
- **Titan's** is Cassini's 938 nm map, made through the haze, at half its contrast. In visible light
  nobody has seen Titan's ground, and the card says so;
- the brightness is taken to the flat colour's luminance, so the light-to-dark order of the worlds
  still follows their measured albedos (the bright ice moons come out up to 11 % under it: the
  build prints the figure and `registry/textures.yaml` carries it under `make:`);
- **where nobody has looked, nothing is drawn.** The areas with no data in the original (the last
  column below is the share of the sphere that has data) are filled with the world's flat colour:
  the northern halves of Uranus's moons, which were in darkness when Voyager 2 passed in 1986, <!-- 0078 r14-pluto: begin -->and
  part of Triton. The card of each says so. (Pluto's and Charon's far south, dark in 2015, is modelled
  since 2026-10-27: a faint texture in the colours of the land above it, and their cards say so.)<!-- 0078 r14-pluto: end -->

| File | Used for | Licence | Source | Mapped |
|---|---|---|---|---|
| `2k_io_usgs.webp` | Io | Public domain | [USGS Astrogeology Science Center (Galileo SSI and Voyager)](https://planetarymaps.usgs.gov/mosaic/Io_GalileoSSI-Voyager_Global_Mosaic_ClrMerge_1km.lbl): Galileo SSI and Voyager colour mosaic | 100 % |
| `2k_europa_usgs.webp` | Europa | Public domain | [USGS Astrogeology Science Center (Voyager and Galileo SSI)](https://planetarymaps.usgs.gov/mosaic/Europa_Voyager_GalileoSSI_global_mosaic_500m.lbl): Voyager and Galileo SSI mosaic, greyscale | 100 % |
| `2k_ganymede_usgs.webp` | Ganymede | Public domain | [USGS Astrogeology Science Center (Voyager and Galileo SSI)](https://planetarymaps.usgs.gov/mosaic/Ganymede_Voyager_GalileoSSI_global_mosaic_1km.lbl): Voyager and Galileo SSI mosaic, greyscale | 100 % |
| `2k_callisto_usgs.webp` | Callisto | Public domain | [USGS Astrogeology Science Center (Voyager and Galileo SSI)](https://planetarymaps.usgs.gov/mosaic/Callisto_Voyager_GalileoSSI_global_mosaic_1km.lbl): Voyager and Galileo SSI mosaic, greyscale | 99 % |
| `2k_enceladus_cassini.webp` | Enceladus | Public domain | [NASA/JPL-Caltech/Space Science Institute/Lunar and Planetary Institute](https://commons.wikimedia.org/wiki/File:Enceladus_Color_Map.jpg): Cassini colour map (PIA18435; infrared, green, ultraviolet) | 100 % |
| `2k_mimas_cassini.webp` | Mimas | Public domain | [NASA/JPL-Caltech/Space Science Institute/Lunar and Planetary Institute (Cassini, PIA18437)](https://commons.wikimedia.org/wiki/File:Map_of_Mimas_colorized_2014-04_PIA18437.jpg): Cassini colour map (infrared, green, ultraviolet) | 100 % |
| `2k_tethys_cassini.webp` | Tethys | Public domain | [NASA/JPL-Caltech/Space Science Institute/Lunar and Planetary Institute (Cassini, PIA18439)](https://commons.wikimedia.org/wiki/File:Tethys_Color_Map.jpg): Cassini colour map (infrared, green, ultraviolet) | 100 % |
| `2k_dione_cassini.webp` | Dione | Public domain | [NASA/JPL-Caltech/Space Science Institute/Lunar and Planetary Institute (Cassini, PIA18434)](https://commons.wikimedia.org/wiki/File:Dione_Color_Map.jpg): Cassini colour map (infrared, green, ultraviolet) | 100 % |
| `2k_rhea_cassini.webp` | Rhea | Public domain | [NASA/JPL-Caltech/Space Science Institute/Lunar and Planetary Institute (Cassini, PIA18438)](https://commons.wikimedia.org/wiki/File:Rhea_Color_Map.jpg): Cassini colour map (infrared, green, ultraviolet) | 100 % |
| `2k_iapetus_cassini.webp` | Iapetus | Public domain | [NASA/JPL-Caltech/Space Science Institute/Lunar and Planetary Institute (Cassini, PIA18436)](https://commons.wikimedia.org/wiki/File:Iapetus_Color_Map.jpg): Cassini colour map (infrared, green, ultraviolet) | 100 % |
| `2k_titan_cassini_2018.webp` | Titan | Public domain | [NASA/JPL-Caltech/Univ. Arizona (Cassini ISS, 938 nm, PIA22770)](https://photojournal.jpl.nasa.gov/catalog/PIA22770): the 2018 global mosaic of 9 873 pictures, made without image seams (it replaces USGS's copy of the 2015 mosaic, PIA19658, whose seams showed); near-infrared, tinted, contrast halved; 43 396 B | 100 % |
| `2k_triton_voyager.webp` | Triton | Public domain | [USGS Astrogeology Science Center and NASA/JPL-Caltech/Lunar and Planetary Institute (Voyager 2, P. Schenk, PIA18668)](https://planetarymaps.usgs.gov/mosaic/Triton_Voyager2_ClrMosaic_GlobalFill_600m.lbl): Voyager 2 colour map (orange, green, blue), colour balanced and toned down; the north is unseen | 67 % |
| `2k_ceres_dawn.webp` | Ceres, on its shape model | NASA media guidelines (not subject to copyright in the US); made by DLR for the Dawn mission | [NASA/JPL-Caltech/UCLA/MPS/DLR/IDA, hosted by USGS Astrogeology](https://planetarymaps.usgs.gov/mosaic/Ceres_Dawn_FC_DLR_global_20ppd_Oct2015.lbl): Dawn Framing Camera global mosaic of 2015, black and white, tinted in a grey we chose, rolled half a turn; 227 830 B | 99.6 % |
| `2k_vesta_dawn.webp` | Vesta, on its shape model | NASA media guidelines (not subject to copyright in the US); made by DLR for the Dawn mission | [NASA/JPL-Caltech/UCLA/MPS/DLR/IDA, hosted by USGS Astrogeology](https://planetarymaps.usgs.gov/mosaic/Vesta_Dawn_FC_HAMO_Mosaic_Global_74ppd.lbl): Dawn Framing Camera HAMO mosaic of 2011 to 2012, black and white, tinted in a grey we chose; the far north was in winter shadow; 230 890 B | 100 % |
| `1k_miranda_voyager.webp` | Miranda | Public domain | [NASA/JPL-Caltech/USGS (Voyager 2)](https://commons.wikimedia.org/wiki/File:Miranda_map_JPL_USGS.jpg): Voyager 2 mosaic, greyscale; the north is unseen | 39 % |
| `1k_ariel_voyager.webp` | Ariel | Public domain | [NASA/JPL-Caltech/USGS (Voyager 2)](https://commons.wikimedia.org/wiki/File:Ariel_map_JPL_USGS.jpg): Voyager 2 mosaic, greyscale; the north is unseen | 34 % |
| `1k_umbriel_voyager.webp` | Umbriel | Public domain | [NASA/JPL-Caltech/USGS (Voyager 2)](https://commons.wikimedia.org/wiki/File:Umbriel_map_JPL_USGS.jpg): Voyager 2 mosaic, greyscale; the north is unseen | 37 % |
| `1k_titania_voyager.webp` | Titania | Public domain | [NASA/JPL-Caltech/USGS (Voyager 2)](https://commons.wikimedia.org/wiki/File:Titania_map_JPL_USGS.jpg): Voyager 2 mosaic, greyscale; the north is unseen | 32 % |
| `1k_oberon_voyager.webp` | Oberon | Public domain | [NASA/JPL-Caltech/USGS (Voyager 2)](https://commons.wikimedia.org/wiki/File:Oberon_map_JPL_USGS.jpg): Voyager 2 mosaic, greyscale; the north is unseen | 34 % |
| `2k_pluto_nh_colour.webp` | Pluto | Public domain | [NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute (New Horizons global colour map, Photojournal PIA11707)](https://science.nasa.gov/image-detail/amf-pia11707), recoloured with [the New Horizons MVIC colour mosaic (NASA Planetary Data System)](https://pds-smallbodies.astro.umd.edu/holdings/nh-p_psa-leisa_mvic-5-comp-v1.0/data/mosaic/nh_pluto_color_mosaic.lbl): NASA's map is the picture; its colours are taken to natural colour, red from the camera's red filter and blue from its blue one as the PDS mosaic measured them, green (it had no green filter) halfway between them, made 2.6 times as strong and the contrast 1.25 times, then matched shade by shade to NASA's colour picture of this face, PIA19952; the side photographed only from far off softened; the unimaged south modelled (`scripts/build_pluto_map.py`) | 78 % <!-- 0078 r14-pluto --> |
| `2k_charon_nh_colour.webp` | Charon | Public domain | [NASA/JHUAPL/SwRI (New Horizons MVIC colour mosaic, NASA Planetary Data System)](https://pds-smallbodies.astro.umd.edu/holdings/nh-p_psa-leisa_mvic-5-comp-v1.0/data/mosaic/nh_charon_color_mosaic.lbl) and [USGS Astrogeology Science Center (LORRI mosaic)](https://planetarymaps.usgs.gov/mosaic/Charon_NewHorizons_Global_Mosaic_300m_Jul2017_8bit.lbl): natural colour from the red and blue filters, green (it had no green filter) halfway between them, made 2.6 times as strong (Mordor Macula's red cap); the detail from the black-and-white mosaic, by its ratio to its own blur; the unimaged south modelled (`scripts/build_pluto_map.py`) | 73 % <!-- 0078 r14-pluto --> |
| `2k_phobos_viking.webp` | Phobos | Public domain | [USGS Astrogeology Science Center (Viking Orbiter mosaic, control by P. Stooke)](https://commons.wikimedia.org/wiki/File:Phobos_Viking_Mosaic_DLRcontrol_7200.jpg): Viking Orbiter mosaic, greyscale | 100 % |

**Beyond these twenty, no tier-0 texture comes from anywhere else.** In particular, `registry/models.yaml` claims
the night-side texture comes from NASA Earth Observatory's Night Lights and the starfield from NASA
SVS 4851. Neither is what shipped: `2k_earth_nightmap.webp` and `2k_stars_milky_way.webp` are Solar
System Scope files, by name, size and fingerprint. The registry is wrong and the table above is
right. See [§5](#5-corrections-to-registrymodelsyaml). (Since 2026-09-28 the 4k tier below does
carry a NASA night map and the SVS 4851 Milky Way. Since 2026-12-11 the 2k Milky Way is the SVS map too (the table above); the 2k night map is still Solar System Scope's.)

### Tier 1: the 4k set (`site/textures/4k/`, 2026-09-28)

Fetched only by a laptop or desktop, after the first frame, when the browser is idle
(`site/js/scene/texturetiers.js`); a phone never asks for them. Every file is rebuilt from its
original by `scripts/build-textures.py --originals DIR`; the originals are not committed.

| File | Used for | Source | Licence, quoted | Changes |
|---|---|---|---|---|
| `4k/earth_day_01.webp` … `4k/earth_day_12.webp` | Earth by day, the clock's month | Blue Marble: Next Generation, base map, 2004, 5400 × 2700 (<https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-map/>) | "Anyone using or republishing Blue Marble: Next Generation please credit “NASA Earth Observatory.”" | resampled to 4096 × 2048; colour-graded to the 2k Solar System Scope map (a 32-cube table per surface fitted on June), WebP 86 |
| `4k/earth_night.webp` | Earth's night lights | Black Marble 2016, greyscale, 13500 × 6750 (<https://science.nasa.gov/earth/earth-observatory/earth-at-night/maps/>) | NASA Images and Media Usage Guidelines: texture maps "generally are not subject to copyright in the United States" | resampled to 4096 × 2048, levels matched to the 2k map, one grey channel, WebP 80 |
| `4k/earth_water.webp` | the ocean glint's land/water mask | Solar System Scope `8k_earth_specular_map.tif` | CC BY 4.0, as tier 0 | box-filtered to 4096 × 2048, lossless WebP |
| `1k_earth_relief.webp`, `2k_earth_relief.webp` | the Earth's relief under a low Sun (tier 1, tier 2) | NOAA National Centers for Environmental Information, ETOPO 2022 15 Arc-Second Global Relief Model, the 60 arc-second ice-surface grid (<https://doi.org/10.25921/fd45-gt74>, read 2026-10-08) | CC0 1.0: "NOAA waives any potential copyright and related rights in these data worldwide through the Creative Commons Zero 1.0 Universal Public Domain Dedication" | heights above the sea only, area-averaged to 1024 × 512 and 2048 × 1024, one grey channel holding sqrt(height / 9000 m), lossless WebP; drawn five times steeper than the ground is |
| `4k/milky_way.webp` | the Milky Way sky sphere | NASA SVS Deep Star Maps 2020, `milkyway_2020_4k_gal.exr`, the background without the Hipparcos and Tycho stars (<https://svs.gsfc.nasa.gov/4851/>) | "Please give credit for this item to: NASA/Goddard Space Flight Center Scientific Visualization Studio. Gaia DR2: ESA/Gaia/DPAC." | flipped top to bottom, brightness matched to the 2k map, 60 % saturation, sRGB, WebP 90 |
| `4k/moon.webp`, `4k/mars.webp`, `4k/jupiter.webp` | those worlds, close up | Solar System Scope `8k_moon.jpg`, `8k_mars.jpg`, `8k_jupiter.jpg` (Jupiter's is 4096 wide) | CC BY 4.0, as tier 0 | resampled to 4096 × 2048, WebP (72 for the Moon, 84 otherwise) |
| `4k/mercury.webp` | Mercury, close up | USGS MESSENGER MDIS three-colour mosaic, 665 m (<https://planetarymaps.usgs.gov/mosaic/Mercury_MESSENGER_MDIS_Basemap_MD3Color_Mosaic_Global_665m.lbl>) | Public domain (USGS) | 4096 × 2048, 35 % of the saturation kept, WebP 40 |

**Credit lines printed in the app** (the Sources panel lists the ones in use on the device; each is
checked against this list by `scripts/check_registry.py`):

- Planet textures: Solar System Scope (solarsystemscope.com), CC BY 4.0
- Giant planet maps: NASA, ESA, A.A. Simon, M.H. Wong (Hubble OPAL programme, doi:10.17909/T9G593), CC BY 4.0, adapted
- Mercury map: USGS Astrogeology Science Center and NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington (MESSENGER MDIS), public domain
- Saturn's fine ring structure: Cassini UVIS stellar occultation of Beta Centauri, orbit 77, 2008 (Colwell et al. 2010; NASA Planetary Data System, Ring-Moon Systems Node, data set CO-SR-UVIS-HSP-2/4-OCC-V3.0), public domain, as the measured optical depth over its own neighbourhood's
- Mercury relief: USGS Astrogeology Science Center, MESSENGER global digital elevation model (Becker et al. 2016; NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington), public domain, local relief only
- Venus relief: USGS Astrogeology Science Center and NASA/JPL-Caltech (Magellan radar altimeter, global topography 4641 m), public domain, local relief only
- Venus surface map: USGS Astrogeology Science Center and NASA/JPL-Caltech (Magellan radar, C3-MIDR mosaic), public domain
- Mars relief and heights: Mars Orbiter Laser Altimeter gridded topography (MGS MOLA MEGDR, 16 pixels per degree; D.E. Smith et al., NASA Goddard Space Flight Center), NASA Planetary Data System Geosciences Node, public domain, resampled
- Earth by day (4k): Blue Marble Next Generation, NASA Earth Observatory
- Earth at night (4k): Black Marble 2016, NASA Earth Observatory
- Earth water mask (4k): Solar System Scope (solarsystemscope.com), CC BY 4.0
- Earth relief: NOAA National Centers for Environmental Information, ETOPO 2022 Global Relief Model (doi:10.25921/fd45-gt74), CC0
- Milky Way (4k): NASA/Goddard Space Flight Center Scientific Visualization Studio, Gaia DR2: ESA/Gaia/DPAC
- Milky Way: NASA/Goddard Space Flight Center Scientific Visualization Studio, Gaia DR2: ESA/Gaia/DPAC
- Io map: USGS Astrogeology Science Center (Galileo SSI and Voyager), public domain
- Europa map: USGS Astrogeology Science Center (Voyager and Galileo SSI), public domain
- Ganymede map: USGS Astrogeology Science Center (Voyager and Galileo SSI), public domain
- Callisto map: USGS Astrogeology Science Center (Voyager and Galileo SSI), public domain
- Enceladus map: NASA/JPL-Caltech/Space Science Institute/Lunar and Planetary Institute, public domain
- Mimas map: NASA/JPL-Caltech/Space Science Institute/Lunar and Planetary Institute (Cassini, PIA18437), public domain
- Tethys map: NASA/JPL-Caltech/Space Science Institute/Lunar and Planetary Institute (Cassini, PIA18439), public domain
- Dione map: NASA/JPL-Caltech/Space Science Institute/Lunar and Planetary Institute (Cassini, PIA18434), public domain
- Rhea map: NASA/JPL-Caltech/Space Science Institute/Lunar and Planetary Institute (Cassini, PIA18438), public domain
- Iapetus map: NASA/JPL-Caltech/Space Science Institute/Lunar and Planetary Institute (Cassini, PIA18436), public domain
- Titan map: NASA/JPL-Caltech/Univ. Arizona (Cassini ISS, 938 nm, PIA22770), public domain
<!-- 0077 W1-f: begin -->
- Titan radar map: USGS Astrogeology Science Center and NASA/JPL-Caltech (Cassini RADAR, SAR and HiSAR mosaic through flyby T104), public domain
- Titan seas: outlined from the same Cassini RADAR mosaic (USGS Astrogeology Science Center and NASA/JPL-Caltech), public domain
<!-- 0077 W1-f: end -->
- Triton map: USGS Astrogeology Science Center and NASA/JPL-Caltech/Lunar and Planetary Institute (Voyager 2, P. Schenk, PIA18668), public domain
- Ceres map: NASA/JPL-Caltech/UCLA/MPS/DLR/IDA (Dawn Framing Camera, global mosaic by DLR), hosted by USGS Astrogeology Science Center
- Vesta map and shape: NASA/JPL-Caltech/UCLA/MPS/DLR/IDA (Dawn Framing Camera, HAMO mosaic and stereo height model by DLR), hosted by USGS Astrogeology Science Center
- Miranda map: NASA/JPL-Caltech/USGS (Voyager 2), public domain
- Ariel map: NASA/JPL-Caltech/USGS (Voyager 2), public domain
- Umbriel map: NASA/JPL-Caltech/USGS (Voyager 2), public domain
- Titania map: NASA/JPL-Caltech/USGS (Voyager 2), public domain
- Oberon map: NASA/JPL-Caltech/USGS (Voyager 2), public domain
- Pluto map: NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute (New Horizons global colour map, Photojournal PIA11707, in natural colour from the New Horizons MVIC colour mosaic, NASA Planetary Data System), public domain <!-- 0078 r14-pluto -->
- Pluto relief: USGS Astrogeology Science Center, New Horizons global digital elevation model (P. Schenk et al.; NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute), public domain, local relief only <!-- 0078 r14-pluto -->
- Charon map: NASA/JHUAPL/SwRI (New Horizons MVIC colour mosaic, NASA Planetary Data System) and USGS Astrogeology Science Center (LORRI mosaic), public domain
- Phobos map: USGS Astrogeology Science Center (Viking Orbiter mosaic, control by P. Stooke), public domain

**Refused by name**, because their terms forbid hosting copies: Björn Jónsson's maps ("please do
not place a copy of the maps on your website") and Steve Albers' ("intended for personal
non-commercial use only").

## 3. Star and constellation data

`site/data/` carries three files, all derived from **d3-celestial** by Olaf Frohn.

| Item | File | Licence | Credit line | Link |
|---|---|---|---|---|
| Star catalogue (repacked) | `stars.bin` | BSD-3-Clause | Star data from d3-celestial, © 2015 Olaf Frohn | <https://github.com/ofrohn/d3-celestial> |
| Constellation lines | `constellations.lines.json` | BSD-3-Clause | Constellation lines from d3-celestial, © 2015 Olaf Frohn | <https://github.com/ofrohn/d3-celestial> |
| Constellation names | `constellation-names.json` | BSD-3-Clause | Constellation names and label positions from d3-celestial, © 2015 Olaf Frohn | <https://github.com/ofrohn/d3-celestial> |

`registry/models.yaml` (`data:`) carries the same three credits in the short form the app prints:
"Star catalogue: d3-celestial (Olaf Frohn)", "Constellation lines: d3-celestial (Olaf Frohn)" and
"Constellation names: d3-celestial (Olaf Frohn)".

Verified against upstream `master`:

- `constellations.lines.json` is **byte-identical** to `data/constellations.lines.json` — 89
  features, same MD5.
- `constellation-names.json` is a field extraction of `data/constellations.json`: the same 89 ids,
  the same names, and the `ra`/`dec` are that file's own label-position coordinates, re-keyed.
- `stars.bin` is 80 704 bytes = **5 044 records × 4 little-endian Float32** (`ra`, `dec`, `mag`,
  `bv`). `data/stars.6.json` upstream has exactly **5 044** features. Spot-checked: record 0 decodes
  to ra 101.287°, dec −16.716°, mag −1.44, B−V 0.009 — Sirius.

**`stars.bin` is a derivative work, and BSD-3-Clause is what governs it.** Re-encoding GeoJSON into
a packed Float32 binary changes the container, not the authorship: the selection and the values are
still Frohn's. BSD-3-Clause permits that redistribution ("in binary form") on three conditions, and
this repository meets them as follows:

1. **Source form** — `constellations.lines.json` and `constellation-names.json` are shipped as text
   and retain the notice by way of this file.
2. **Binary form** — `stars.bin` reproduces the copyright notice, the conditions and the disclaimer
   "in the documentation and/or other materials provided with the distribution". That is
   [§6](#6-full-licence-notices) of this file. **Deleting §6 would put the repository out of
   compliance**; nothing else in the tree carries the notice.
3. **No endorsement** — neither Olaf Frohn's name nor d3-celestial's is used to promote Space Radar.
   The mentions here are attribution, which clause 3 does not restrict.

**Upstream of upstream.** d3-celestial's own readme names the catalogues its data was built from.
Passing those along:

- Stars: *XHIP: An Extended Hipparcos Compilation*, Anderson E., Francis C. (2012), VizieR V/137D.
  Record ids are Hipparcos numbers.
- Constellation figures and label positions: the [IAU constellations
  page](https://www.iau.org/public/themes/constellations/), with line modifications and name
  positions by Olaf Frohn.
- All data converted to GeoJSON at epoch J2000.

## 3c. Stars in three dimensions — HYG, CC BY-SA 4.0

`site/data/stars3d.bin` and `site/data/stars3d.names.json` are repacked from the **HYG Stellar
Database v4.4** by David Nash (<https://codeberg.org/astronexus/hyg>; previously
<https://github.com/astronexus/HYG-Database>), licensed **CC BY-SA 4.0**. `scripts/build-stars3d.py`
is the repack and says exactly what was kept: 119 614 rows in, 109 389 stars with a measured distance
out, positions rotated from HYG's equatorial axes to the ecliptic axes this app's `sun-inertial`
frame uses and written in light-years; 10 224 rows with no measured distance are counted and not
drawn. Names (549 proper, Bayer and Flamsteed designations, Hipparcos numbers) and spectral types
are HYG's; the colour of each point is derived from its B−V index with the same two formulas the
sky sphere uses (§3).

| Item | File | Licence | Credit line | Link |
|---|---|---|---|---|
| Star positions, magnitudes, colours (repacked) | `stars3d.bin` | CC BY-SA 4.0 | Star data from the HYG Stellar Database v4.4, © David Nash | <https://codeberg.org/astronexus/hyg> |
| Star names and spectral types (extracted) | `stars3d.names.json` | CC BY-SA 4.0 | as above | as above |
| The 28 nearest rows on `/star-map/` (distance, direction turned to galactic axes) | built page | CC BY-SA 4.0 | as above, on the page | as above |

**ShareAlike.** The two files are derivative works and are themselves offered under CC BY-SA 4.0
(§6). Nothing else in the repository is affected: the licence attaches to the data files, not to the
code that reads them. HYG's own upstream: Hipparcos (ESA 1997), Yale Bright Star Catalog 5th ed.,
Gliese Catalog 3rd ed., and Gaia DR3 distances via the AT-HYG work.


## 3d. The sky from the ground — the same files, and three formulas

The sky view (`site/js/sky/groundsky.js`) ships no new source. Its stars are §3's `stars.bin` and
`skystars-1.bin`, `skystars-2.bin` and `skystars.names.json`, which `scripts/build-skystars.py`
cuts from §3c's `stars3d.bin` (HYG v4.4, CC BY-SA 4.0: the same stars, as a direction, a magnitude
and a colour each; the same licence); its nebulae and galaxies are soft glows of their catalogue size (no photographs since 1.4.0) <!-- 0078 r14-neb-b -->; its Milky Way, Moon, Mars, Jupiter and Saturn maps are
the textures already credited above; the positions, sizes and phases of the Sun, the Moon and the
planets, the Moon's libration and the tilt of Saturn's rings are computed by Astronomy Engine (MIT).
Refraction is Sæmundsson's formula (Sky & Telescope 72, 1986); air mass is Kasten and Young (Applied
Optics 28, 1989); a star's colour is §3's two formulas. The standard magnitudes of the two crewed
stations (ISS −1.8, Tiangong 0.0, at 1 000 km and half lit) are the "intrinsic brightness" on their
Heavens-Above pages (<https://www.heavens-above.com/SatInfo.aspx?satid=25544>, `satid=48274`), read
2026-10-05: two numbers, cited in `site/js/sky/tonightbest.js`; nothing is fetched from that site.
The skyline is generated, not a photograph of anywhere.

## 3d. Deep-sky objects — OpenNGC, CC BY-SA 4.0, and the distances Wikipedia's editors collected

`site/data/dso.json` is built by `scripts/build-dso.py` from two inputs:

| Item | Source | Licence | Credit line |
|---|---|---|---|
| Positions, types, sizes, magnitudes, Messier numbers, common names of 110 Messier objects | **OpenNGC** by Mattia Verga, `NGC.csv` + `addendum.csv` (<https://github.com/mattiaverga/OpenNGC>) | CC BY-SA 4.0 | Object data from OpenNGC, © Mattia Verga |
| Distances of the 110 Messier objects (`scripts/data/messier-distances.txt`) | the distance column of Wikipedia's *List of Messier objects*, read 2026-09-08 | facts; the page text is CC BY-SA 4.0 | Distances as compiled in Wikipedia's List of Messier objects |
| The 99 objects placed by hand (`registry/dso-hand.yaml`), from the Large Magellanic Cloud to the Antennae Galaxies | the infobox of the Wikipedia page each row names, read 2026-09-08 to 2026-09-22 | facts | as the row says |

**What OpenNGC does not have.** It carries **no distance column** (parallaxes and redshifts for a
few). A nebula in our galaxy and a galaxy fifty million light-years away cannot share an invented
shell, so the app places only the 209 objects whose distance a source wrote down; the rest of
OpenNGC's 13 372 real objects are not drawn as places, and `dso.json` says how many they are.

**ShareAlike.** `dso.json` is a derivative of OpenNGC and is offered under CC BY-SA 4.0 (§6).

**The ellipses (read 2026-10-09).** `dso.json` also carries OpenNGC's minor axis (`MinAx`) and position angle (`PosAng`) for the galaxies that have them, from the same `NGC.csv` and `addendum.csv` of the repository's `master` (last commit 2026-09-27; its README says "OpenNGC is released under CC-BY-SA-4.0 license"). A galaxy clearly longer than wide is drawn as the ellipse OpenNGC measures; the rest stay round.

## 3d-2. Measured star widths — Boyajian et al. 2012 (read 2026-10-09)

Proxima Centauri, Barnard's Star, Epsilon Eridani and 61 Cygni A carry an interferometric radius and temperature in `registry/stars-notable.yaml`, read from Table 6 of Boyajian et al. 2012, "Stellar Diameters and Temperatures. II. Main-Sequence K and M Stars", ApJ 757, 112 (<https://arxiv.org/abs/1208.2431>): radii 0.1410, 0.1869, 0.7350 and 0.6611 times the Sun's. Facts, cited per row; no text or figure is reproduced.

## 3d-3. Two suns — Sebastian et al. 2025, Kostov et al. 2016, Haghighipour and Kaltenegger 2013 (read 2026-10-09)

The masses, radii, temperatures and orbits of the pairs Kepler-16 and Kepler-1647 in `registry/systems-binaries.yaml` are facts read from <https://arxiv.org/abs/2505.19718> (Kepler-16: masses, orbit), <https://arxiv.org/abs/1512.00189> (Kepler-1647) and <https://arxiv.org/abs/1306.2890> (the companion's modelled temperature); each row quotes its sentence. No text or figure is reproduced.

## 3d-4. Six more measured star widths (read 2026-11-04)

Canopus, Achernar, Regulus, Algol, Castor and Upsilon Andromedae carry a measured radius in `registry/stars-notable.yaml`, each with the paper's own error and the sentence or table row it was taken from in the row's `physical_note`: Domiciano de Souza et al. 2021 (<https://arxiv.org/abs/2109.07153>, Canopus), Domiciano de Souza et al. 2003 (<https://arxiv.org/abs/astro-ph/0306277>, Achernar, equatorial), McAlister et al. 2005 (<https://arxiv.org/abs/astro-ph/0501261>, Regulus, equatorial), Baron et al. 2012 (<https://arxiv.org/abs/1205.0754>, Algol A), Torres et al. 2022 (<https://arxiv.org/abs/2210.16322>, Castor Aa) and Ligi et al. 2012 (<https://arxiv.org/abs/1208.3895>, Upsilon Andromedae). Facts, cited per row; no text or figure is reproduced.

## 3d-5. Standard magnitudes of satellites: GCAT and SatNOGS DB read, neither adopted (2026-11-04)

Pass brightness (`site/js/sky/tonightbest.js`) still has two standard magnitudes, the stations'. Two catalogues were read for a licence to ship more:

- **GCAT** (<https://planet4589.org/space/gcat/>, J. McDowell). The page says "GCAT is released under the Creative Commons CC-BY licence" and "You are free to use the data in GCAT as long as you include a citation to it"; its copyright notice reads "Licence: CC-BY-4.0 Creative Commons/Attribution" and "This data may be freely reproduced as long as you cite it". Redistribution is allowed with that credit. But the object catalogue has no magnitude: the header of `tsv/cat/satcat.tsv` (updated 2026 Nov 2) lists mass, length, diameter, span and shape, and neither column-description page (`web/cat/cols.html`, `pcols.html`) mentions a magnitude. A magnitude worked out from a size would be a guess, so nothing is taken from it.
- **SatNOGS DB** (<https://db.satnogs.org/about>). The page says "All data are public and freely distributed under the Creative Commons Atribution-Share Alike v4.0 license"; a file derived from it would have to be offered under CC BY-SA 4.0, as `dso.json` is (§3d). Its public `Satellite` record (<https://db.satnogs.org/api/schema/>) has no magnitude field, and the `optical-observations` endpoint answers a plain request with HTTP 401 ("Authentication credentials were not provided"), which needs an account; none was made.

The Mini-MegaTORTORA catalogue was not read in this batch, and McCants' `qs.mag` states no licence (internal #391).

## 3e. The Milky Way model — an illustration built from published measurements

`site/data/galaxy.bin` is generated by `scripts/build-galaxy.py` (seeded, reproducible) and is **not
data about the sky**: it is a point cloud shaped by these published numbers, and the app calls it an
illustration wherever it appears.

- **Reid, M. J. et al. 2019**, *Trigonometric Parallaxes of High-Mass Star Forming Regions: Our
  View of the Milky Way*, ApJ 885:131 (arXiv:1910.03357): R0 = 8.15 kpc, and Table 2's log-periodic
  spiral fits (kink azimuth and radius, pitch angles, width) for the 3-kpc, Norma–Outer,
  Scutum–Centaurus, Sagittarius–Carina, Local, Perseus and Outer arms. Arms are drawn brighter where
  measured and dimmer where continued past the measured azimuth range.
- Wikipedia, *Milky Way* (read 2026-09-08): stellar disc diameter 26.8 ± 1.1 kpc, thickness up to 1.35 kpc.
- Wikipedia, *Galactic Center* (read 2026-09-08): the bar's half-length (1–5 kpc) and angle (10–50°)
  are debated; the model takes 3 kpc and 30°, the middle of each range, and says so.
- The galactic frame is the IAU J2000 definition (centre RA 266.405°, Dec −28.936°; pole RA
  192.85948°, Dec 27.12825°).

The numbers are facts and carry no licence; the arrangement is this project's (MIT).

## 3b-0. The licence of our own 3D models — MIT or CC BY 4.0 (2026-12-13)

The models Space Radar made itself (built in code from published dimensions, generated from a public-domain
picture and then repaired, and the project's illustrative shapes; their rows in `registry/models.yaml` say
"this repository's licence") are offered under **the MIT License of this repository or CC BY 4.0, at the
user's choice**. `LICENSE-MODELS.md` states it. Before this date the models catalog said MIT and the assets
page said CC BY 4.0; both were offered in substance, and now both are offered in words. Credit: the line on
each model's page, "… 3D model by Space Radar (spaceradar.ai)".

**The agencies' files keep their own terms.** NASA 3D Resources, JPL, ESA, JAXA, the PDS shape models and the
other makers below are not relicensed by this: their sections here and their rows in the registry say what
applies. The `.glb` files carry no licence metadata; the registry row and this file are the record.

## 3b. 3D models — NASA, public domain

Sixty-three spacecraft, spacecraft-bus, antenna, rocket-stage and surface models ship in `site/models/`, all
from **NASA 3D Resources** (<https://github.com/nasa/NASA-3D-Resources>, mirrored from
<https://science.nasa.gov/3d-resources/>), 8.1 MB in total.

NASA's media usage guidelines: material created by NASA is generally **not protected by copyright**
and may be used without permission. The exceptions are the NASA insignia, logo and seal, which may
not be used to imply endorsement — **none of these models contains one**, and this project does not
use NASA branding anywhere. NASA does not endorse Space Radar.

This table is the same set of rows as `real_models:` in `registry/models.yaml`, and
`scripts/check_registry.py` refuses the tree if the two disagree in either direction — a shipped
file this file does not name, or a file named here that does not ship. It listed ten models and a
Kepler model that had been removed while nineteen shipped uncredited, which is the same defect as
the nineteen phantom rows in section 5 with the sign flipped, so the count is now checked rather
than counted by hand.

**Stations**

| file | NASA model | used for | size |
|---|---|---|---|
| `iss.glb` | International Space Station (ISS) (D) (IGOAL) | NORAD 25544 | 280 KB |

**Weather satellites**

| file | NASA model | used for | size |
|---|---|---|---|
| `poes.glb` | Polar Operational Environmental Satellite (POES) | NOAA 15, NOAA 18, NOAA 19 — the bus they share | 162 KB |

**Rocket bodies**

| file | NASA model | used for | size |
|---|---|---|---|

**Telescopes and observatories**

| file | NASA model | used for | size |
|---|---|---|---|
| `chandra.glb` | Chandra X-ray Observatory | NORAD 25867 (CXO) | 148 KB |
| `fermi.glb` | Fermi Gamma-ray Large Area Space Telescope | NORAD 33053 (FGRST (GLAST)) | 142 KB |
| `hinode.glb` | Hinode (Solar-B) | NORAD 29479 (HINODE (SOLAR-B)) | 103 KB |
| `hubble.glb` | rebuilt by us in code in release 1.3.0 (see [3b-16](#3b-16-nasa-science-craft-built-from-dimensions--iris-timed-tracers-sert-2-isis-1-2026-10-20)); NASA's Hubble Space Telescope (A) used for proportions only | NORAD 20580 | 408 KB | <!-- 0077 W3-a -->
| `kepler.glb` | Kepler (A) | Horizons -227 (Kepler) | 96 KB |
| `roman.glb` | Nancy Grace Roman Space Telescope (B) | Horizons -211 (Nancy Grace Roman Space Telescope) | 162 KB |
| `spitzer.glb` | Spitzer Space Telescope | Horizons -79 (Spitzer) | 166 KB |
| `sdo.glb` | Solar Dynamics Observatory | NORAD 36395 (SDO) | 113 KB |
| `soho.glb` | Solar and Heliospheric Observatory | Horizons -21 | 29 KB |
| `swift.glb` | Swift | NORAD 28485 (SWIFT) | 147 KB |
| `tess.glb` | Transiting Exoplanet Survey Satellite (TESS) (A) | NORAD 43435 (TESS) | 162 KB |
| `jwst.glb` | James Webb Space Telescope (A), re-baked with its mirror and sunshield in true materials (release 1.3.0, W3-a) | Horizons -170 (James Webb Space Telescope) | 476 KB | <!-- 0077 W3-a -->

**Satellites**

| file | NASA model | used for | size |
|---|---|---|---|
| `aqua.glb` | Aqua (B) | NORAD 27424 (AQUA) | 76 KB |
| `aura.glb` | Aura (A) | NORAD 28376 (AURA) | 22 KB |
| `bus-ssl1300.glb` | Space Systems Loral (SSL-1300) | DEFAULT for the geostationary ring -- several hundred unnamed commercial satellites | 82 KB |
| `calipso.glb` | Cloud-Aerosol Lidar and Infrared Pathfinder Satellite (CALIPSO) | catalogue name CALIPSO | 267 KB |
| `cloudsat.glb` | CloudSat (A) | catalogue name CLOUDSAT | 206 KB |
| `dscovr.glb` | Deep Space Climate Observatory (DSCOVR) (Triana) | catalogue names containing DSCOVR | 96 KB |
| `goes.glb` | Geostationary Operational Environmental Satellites | catalogue names containing GOES | 124 KB |
| `grace.glb` | Gravity Recovery and Climate Experiment (GRACE) (B) | NORAD 43476 and 43477 (GRACE-FO 1 and 2), drawn as their sister ship | 17 KB |
| `icesat2.glb` | Ice, Clouds, and Land Elevation Satellite-2 (ICESat-2) (A) | NORAD 43613 (ICESAT-2) | 290 KB |
| `jason.glb` | Ocean Surface Topography Mission (OSTM Jason-2) | NORAD 33105 (JASON-2 (OSTM)), the craft itself; until 2026-10-15 also Jason-3 as its sister ship, which now wears JPL's own model ([3b-13](#3b-13-five-agencies-own-models--europa-clipper-smap-jason-3-curiosity-sorce-2026-10-15)) | 123 KB |
| `landsat.glb` | Landsat 7 | NORAD 25682 (Landsat 7) | 69 KB |
| `landsat8.glb` | Landsat 8 | NORAD 39084, 49260 (Landsat 8, 9) | 177 KB |
| `mms.glb` | Magnetospheric Multiscale (MMS) (B) | NORAD 40482-40485 (MMS 1 to MMS 4) | 177 KB |
| `themis.glb` | Time History of Events and Macroscale Interactions During Substorms (THEMIS); its booms drawn shorter ([3b-15](#3b-15-release-130-crewed-craft-and-nasa-flagships--tiangong-shenzhou-orbital-module-themis-new-horizons-2026-10-20)) | NORAD 30580, 30797, 30798 (THEMIS A, D, E) | 105 KB |  <!-- 0077 W1-a -->
| `sentinel6.glb` | Jason Continuity of Service (Sentinel-6) | NORAD 46984 (SENTINEL-6A); and 66514 (SENTINEL-6B), its twin of the same design | 102 KB |
| `oco2.glb` | Orbiting Carbon Observatory (OCO) 2 | catalogue name OCO 2 | 189 KB |
| `suomi.glb` | Suomi National Polar-orbiting Partnership (Suomi NPP) | NORAD 37849 (SUOMI NPP) | 27 KB |
| `tdrs-gen1.glb` | Tracking and Data Relay Satellites (TDRS) (E) | TDRS 3, 5, 6, 7 (first generation) | 98 KB |
| `tdrs-gen2.glb` | Tracking and Data Relay Satellites (TDRS) (B) | TDRS 8 to 13 | 130 KB |
| `cygnss.glb` | Cyclone Global Navigation Satellite System (CYGNSS) | NORAD 41884-41891, the seven CYGNSS microsatellites still in the catalogue | 34 KB |
| `gpm.glb` | Global Precipitation Measurement | NORAD 39574 (GPM-CORE) | 162 KB |
| `icon.glb` | Ionospheric Connection Explorer (ICON) | NORAD 44628 (ICON) | 207 KB |
| `seastar.glb` | SeaStar | NORAD 24883 (ORBVIEW 2 (SEASTAR)) | 12 KB |
| `radarsat1.glb` | Radar Satellite-1 (RADARSAT-1), by NASA/Christopher R. Meaney | NORAD 23710 (RADARSAT-1); in no layer the app loads today | 57 KB |
| `terra.glb` | Terra | NORAD 25994 (TERRA) | 20 KB |
| `tselina2.glb` | Tselina-2 | the eighteen Tselina-2 ELINT satellites in the catalogue, by NORAD id | 113 KB |

**Probes**

| file | NASA model | used for | size |
|---|---|---|---|
| `cassini.glb` | Cassini-Huygens (A) | Horizons -82 (Cassini, 1997 to 2017) | 171 KB |
| `dawn.glb` | Dawn | Horizons -203 (Dawn, 2007 to 2018) | 116 KB |
| `maven.glb` | Mars Atmosphere and Volatile EvolutioN (MAVEN) (B) | Horizons -202 (MAVEN, on its last tracked orbit of Mars; no contact since 6 December 2025) | 179 KB |
| `odyssey.glb` | Mars Odyssey | Horizons -53 (Mars Odyssey) | 95 KB |
| `saturn-v.glb` | Saturn V (NASA/Michael D. Carbajal), cut into its eleven separable parts, with the J-2 engines and the launch escape tower added by Space Radar (public domain: "These assets are free and without copyright", NASA 3D Resources README, read 2026-10-28) | the Saturn V on Launch Complex 39A (`saturn-v-lc-39a`) and the stack of the Apollo 11 Moment | 182 KB | <!-- 0079 c3 -->
| `shuttle-stack.glb` | Space Shuttle (A) (NASA/Michael D. Carbajal): the orbiter on its tank and boosters | the Space Shuttle on Launch Complex 39B (`shuttle-lc-39b`) | 130 KB |
| `rosetta.glb` | Rosetta | Horizons -226 (Rosetta, 2004 to 2016) | 125 KB |
| `new-horizons.glb` | New Horizons: NASA's printable body and RTG parts (science.nasa.gov/3d-resources/new-horizons, read 2026-10-20; the page names no author), assembled by us; the dish, its tripod and feed rebuilt from NASA's own 1/12 drawings on the same page (readme.pdf), colours ours from NASA's photographs ([3b-15](#3b-15-release-130-crewed-craft-and-nasa-flagships--tiangong-shenzhou-orbital-module-themis-new-horizons-2026-10-20)) | Horizons -98 (New Horizons) | 151 KB |  <!-- 0077 W1-a -->
| `near.glb` | NEAR Shoemaker | Horizons -93 (NEAR Shoemaker, 1996 to 2001) | 88 KB |
| `messenger.glb` | MErcury Surface, Space ENvironment, GEochemistry, and Ranging (MESSENGER) | Horizons -236 (MESSENGER, 2004 to 2015) | 101 KB |
| `ulysses.glb` | Ulysses | Horizons -55 (Ulysses, 1990 to 2009) | 55 KB |
| `deep-space-1.glb` | Deep Space 1 | Horizons -30 (Deep Space 1, 1998 to 2001) | 124 KB |
| `ladee.glb` | Lunar Atmosphere and Dust Environment Explorer (LADEE) | Horizons -12 (LADEE, 2013 to 2014) | 121 KB |
| `clementine.glb` | Clementine | Horizons -40 (Clementine, 1994) | 85 KB |
| `mars-global-surveyor.glb` | Mars Global Surveyor | the card of Mars Global Surveyor (1996 to 2006), by name; not drawn on the map: JPL Horizons holds no path for it | 63 KB |
| `magellan.glb` | Magellan | the card of Magellan (1989 to 1994), by name; not drawn on the map: JPL Horizons holds no path for it | 79 KB |
| `solar-orbiter.glb` (26 KB) | Solar Orbiter: a dark box with a black heat shield, a dish, three-panel wings 18 m across, a boom and three antennas | ESA's factsheet (body 2.5 x 3.1 x 2.7 m, 18 m, six panels 2.1 x 1.2 m, 1800 kg) and a NASA/ULA photograph (public domain, looked at only); built from public references by Space Radar in Blender (tools/blender/solar_orbiter.py) | the numbers are facts; the photograph is looked at only and is not in the file |
| `mars-2020-cruise.glb` (30 KB) | Mars 2020 in cruise: the cruise stage's six solar sectors and hub, the backshell and the heat shield | NASA/JPL-Caltech's render of the cruise configuration (public domain, looked at only); built from public references by Space Radar in Blender (tools/blender/mars2020_cruise.py) | sizes other than the 4.5 m aeroshell are read off the render and are ours |
| `stardust.glb` | Stardust (NASA/Brian E. Kumanchik; NASA/Christian A. Lopez) | Horizons -29 (Stardust, 1999 to 2011) | 111 KB |
| `deep-impact.glb` | Deep Impact (EPOXI) (NASA/Brian E. Kumanchik; NASA/Christian A. Lopez) | Horizons -140 (Deep Impact, 2005 to 2013) | 73 KB |
| `galileo.glb` | Galileo | Horizons -77 (Galileo, 1989 to 2003) | 76 KB |
| `juno.glb` | Juno (B) | Horizons -61 | 146 KB |
| `lro.glb` | Lunar Reconnaissance Orbiter (A) | Horizons -85 | 187 KB |
| `mro.glb` | Mars Reconnaissance Orbiter (MRO) (C) | Horizons -74 | 121 KB |
| `osiris-rex.glb` | Origins, Spectral Interpretation, Resource Identification, and Security - Regolith Explorer (OSIRIS-REx) | Horizons -64 (OSIRIS-APEX, the same spacecraft on its second mission) | 171 KB |
| `parker.glb` | Parker Solar Probe | Horizons -96 | 180 KB |
| `pioneer.glb` | Pioneer 10 | Horizons -23 and -24 (Pioneer 10, and Pioneer 11, its sister craft) | 89 KB |
| `stereo.glb` | Solar TErrestrial RElations Observatory (STEREO) | Horizons -234 (STEREO-A) | 138 KB |
| `voyager.glb` | Voyager Probe (A) | Horizons -31, -32 | 143 KB |

**Small bodies**

| file | NASA model | used for | size |
|---|---|---|---|
| `asteroid-bennu.glb` | OSIRIS-REx Laser Altimeter global shape model v21 (Seabrook et al. 2022), data NASA/University of Arizona/CSA/York University/MDA, via NASA SVS 5069; simplified to 18 000 triangles with its relief baked; NASA media usage guidelines | 101955 Bennu | 655 KB |
| `asteroid-vesta.glb` | NOT from NASA 3D Resources since 2026-10-07: DLR's stereo height model of Vesta from Dawn's Framing Camera pictures (`Vesta_Dawn_HAMO_DTM_DLR_Global_48ppd`, hosted by USGS Astrogeology, <https://planetarymaps.usgs.gov/mosaic/Vesta_Dawn_HAMO_DTM_DLR_Global_48ppd.lbl>), credit NASA/JPL-Caltech/UCLA/MPS/DLR/IDA; thinned to 3 072 triangles and given texture coordinates by `scripts/shape-to-glb.py`, so that it can wear DLR's mosaic on the same grid of longitudes. Licence as the mosaic's (section 2): NASA's media guidelines; the height model was made at DLR | 4 Vesta | 50 KB |
| `asteroid-eros.glb` | Gaskell Eros Shape Model V1.1 (NASA PDS, not NASA 3D Resources): Gaskell, R. (2021), doi:10.26033/d0gq-9427. CC0 under NASA's science data policy | 433 Eros | 22 KB |
| `dwarf-ceres.glb` | Ceres SPC Shape Model Dataset V1.0 (NASA PDS, not NASA 3D Resources): Park, R.S. and Buccino, D.R. (2018), DAWN-A-FC2-5-CERESSHAPESPC-V1.0. CC0 under NASA's science data policy. Since 2026-10-07 with texture coordinates (longitude and latitude of each vertex), for the map in section 2 | 1 Ceres | 50 KB |
<!-- 0077 W3-d: begin -->
| `asteroid-ryugu.glb` | Hayabusa2's SPC shape model of Ryugu, `ryugu_shape_spc_49k_v20200323` (JAXA's PDS4 archive DARTS, Hayabusa2 SPICE bundle, doi:10.17597/isas.darts/hyb2-00600; Watanabe et al. 2019, Science 364, 268). ISAS Data Policy: open data "can be used free of charge, either for commercial or non-commercial purposes. They may be copied, forwarded or modified", credit "ISAS/JAXA" | 162173 Ryugu | 58 KB |
| `asteroid-itokawa.glb` | Gaskell Itokawa Shape Model V1.1 (NASA PDS Small Bodies Node): Gaskell, R. et al. (2021), doi:10.26033/3b2j-yy57, from Hayabusa's AMICA images. ISAS Data Policy (as for Ryugu), credit "ISAS/JAXA" | 25143 Itokawa | 58 KB |
| `asteroid-didymos.glb` | The DART team's shape models of Didymos (v003) and Dimorphos (v004): Daly, R.T. et al. (2023), DART Shapemodel Archive Bundle, NASA PDS Small Bodies Node, doi:10.26007/96fn-p578. CC0 under NASA's science data policy | 65803 Didymos and its moon Dimorphos | 61 KB |
<!-- 0077 W3-d: end -->
<!-- 0079 B1: begin -->
| `comet-67p.glb` | Shape model: Gaskell, R., Jorda, L., Capanna, C., Hviid, S. and Gutierrez, P., SPC SHAP5 cartesian plate model for comet 67P/C-G, RO-C-MULTI-5-67P-SHAPE-V2.0, NASA Planetary Data System and ESA Planetary Science Archive, 2017 (from Rosetta OSIRIS images). Source: https://pds-smallbodies.astro.umd.edu/holdings/ro-c-multi-5-67p-shape-v2.0/data/triplate/spc_lam_psi/shap5/cg_spc_shap5_199k_cart.wrl. Licence: No licence is stated. The dataset's AAREADME and catalog name none, and ESA's Planetary Science Archive (https://www.cosmos.esa.int/web/psa/psa-acknowledgement, read 2026-10-29) states acknowledgement terms only: "Please acknowledge the Principal Investigator(s) as well as the ESA Planetary Science Archive", and for the shape models it points to the product label's CITATION_DESC. NASA's science data licence (https://science.data.nasa.gov/about/license) puts CC0 on data from NASA-led missions and says of all other data that it is "provided as is"; Rosetta was ESA's. Used here with the label's own credit, as the data are published openly by NASA's PDS | 67P/Churyumov-Gerasimenko | 727 KB |
| `comet-9p-tempel1.glb` | Shape model: Farnham, T.L. and Thomas, P.C., Plate shape model of comet 9P/Tempel 1 v2.0, DIF-C-HRIV/ITS/MRI-5-TEMPEL1-SHAPE-V2.0, NASA Planetary Data System, 2013 (from Deep Impact and Stardust-NeXT images; Thomas et al. 2013, Icarus 222, 453). Source: https://pds-smallbodies.astro.umd.edu/holdings/dif-c-hriv_its_mri-5-tempel1-shape-v2.0/data/tempel1_2012_cart.wrl. Licence: CC0 by NASA policy (https://science.data.nasa.gov/about/license, read 2026-12-10): data from a NASA-led mission "are licensed as Creative Commons Zero" unless marked otherwise, and Deep Impact and Stardust-NeXT was NASA's and the dataset states no restriction | 9P/Tempel 1 | 189 KB |
| `comet-103p-hartley2.glb` | Shape model: Farnham, T.L. and Thomas, P.C., Plate shape model of comet 103P/Hartley 2 v1.0, DIF-C-HRIV/MRI-5-HARTLEY2-SHAPE-V1.0, NASA Planetary Data System, 2013 (from EPOXI images; Thomas et al. 2013, Icarus 222, 550). Source: https://pds-smallbodies.astro.umd.edu/holdings/dif-c-hriv_mri-5-hartley2-shape-v1.0/data/hartley2_2012_cart.wrl. Licence: CC0 by NASA policy (https://science.data.nasa.gov/about/license, read 2026-12-10): data from a NASA-led mission "are licensed as Creative Commons Zero" unless marked otherwise, and EPOXI (Deep Impact) was NASA's and the dataset states no restriction | 103P/Hartley 2 | 189 KB |
| `comet-81p-wild2.glb` | Shape model: Farnham, T.L., Duxbury, T. and Li, J.-Y., Shape models of comet Wild 2, SDU-C-NAVCAM-5-WILD2-SHAPE-MODEL-V2.1, NASA Planetary Data System, 2005 (from Stardust navigation camera images). Source: https://pds-smallbodies.astro.umd.edu/holdings/sdu-c-navcam-5-wild2-shape-model-v2.1/data/wild2_cart_full.tab. Licence: CC0 by NASA policy (https://science.data.nasa.gov/about/license, read 2026-12-10): data from a NASA-led mission "are licensed as Creative Commons Zero" unless marked otherwise, and Stardust was NASA's and the dataset states no restriction | 81P/Wild 2 | 207 KB |
| `asteroid-lutetia.glb` | Shape model: Jorda, L., Gaskell, R., Kaasalainen, M. and Carry, B.; Farnham, T.L. (2013), Plate shape model of asteroid 21 Lutetia V1.0, RO-A-OSINAC/OSIWAC-5-LUTETIA-SHAPE-V1.0, NASA Planetary Data System; Sierks et al. (2011), Science 334, 487 (Rosetta OSIRIS images). Source: https://pds-smallbodies.astro.umd.edu/holdings/ro-a-osinac_osiwac-5-lutetia-shape-v1.0/data/lutetia_098k_cart.wrl. Licence: No licence is stated. The dataset's AAREADME and catalog name none, and ESA's Planetary Science Archive (https://www.cosmos.esa.int/web/psa/psa-acknowledgement, read 2026-10-29) states acknowledgement terms only: "Please acknowledge the Principal Investigator(s) as well as the ESA Planetary Science Archive", and for the shape models it points to the product label's CITATION_DESC. NASA's science data licence (https://science.data.nasa.gov/about/license) puts CC0 on data from NASA-led missions and says of all other data that it is "provided as is"; Rosetta was ESA's. Used here with the label's own credit, as the data are published openly by NASA's PDS | 21 Lutetia | 216 KB |
| `asteroid-steins.glb` | Shape model: Farnham, T.L. and Jorda, L. (2013), Shape model of asteroid 2867 Steins, RO-A-OSINAC/OSIWAC-5-STEINS-SHAPE-V1.0, NASA Planetary Data System; Jorda et al. (2012), Icarus 221, 1089 (Rosetta OSIRIS images). Source: https://pds-smallbodies.astro.umd.edu/holdings/ro-a-osinac_osiwac-5-steins-shape-v1.0/data/steins_cart.wrl. Licence: No licence is stated. The dataset's AAREADME and catalog name none, and ESA's Planetary Science Archive (https://www.cosmos.esa.int/web/psa/psa-acknowledgement, read 2026-10-29) states acknowledgement terms only: "Please acknowledge the Principal Investigator(s) as well as the ESA Planetary Science Archive", and for the shape models it points to the product label's CITATION_DESC. NASA's science data licence (https://science.data.nasa.gov/about/license) puts CC0 on data from NASA-led missions and says of all other data that it is "provided as is"; Rosetta was ESA's. Used here with the label's own credit, as the data are published openly by NASA's PDS | 2867 Steins | 95 KB |
| `asteroid-donaldjohanson.glb` | Shape model: Lucy mission, DLR team (Preusker, Mottola et al.), SPICE DSK lcy_donj_k548_iso20m_v10 (stereophotogrammetry and contour fitting), NASA NAIF; Marchi et al. (2025), Science, in the kernel's own reference. Source: https://naif.jpl.nasa.gov/pub/naif/pds/pds4/lucy/lucy_spice/spice_kernels/dsk/lcy_donj_k548_iso20m_v10.bds. Licence: CC0 by NASA policy (https://science.data.nasa.gov/about/license, read 2026-10-29): data from a NASA-led mission "are licensed as Creative Commons Zero" unless marked otherwise, and Lucy was NASA's and the product states no restriction | 52246 Donaldjohanson | 160 KB |
| `asteroid-arrokoth.glb` | Shape model and albedo map: Porter, S. (2024), Arrokoth shape model (v1.0) with Gobat, C., Enke, B., Crombie, M.K., Keeney, B. and Parker, J.Wm., New Horizons LORRI data, NASA Planetary Data System. Source: https://pds-smallbodies.astro.umd.edu/holdings/pds4-nh_derived:arrokoth_shapemodel_porter2024-v1.0/arrokoth_porter_2024_v01.obj and albedo_arrokoth4_fp36h2_masked1.png. Licence: CC0 by NASA policy (https://science.data.nasa.gov/about/license, read 2026-10-29): data from a NASA-led mission "are licensed as Creative Commons Zero" unless marked otherwise, and New Horizons was NASA's and the product states no restriction | 486958 Arrokoth | 248 KB |
| `asteroid-toutatis.glb` | 3D model: NASA (NASA 3D Resources, 3D Printing collection), made from the Goldstone radar shape model (Hudson and Ostro). Source: https://github.com/nasa/NASA-3D-Resources. Licence: Public domain (NASA media usage guidelines) | 4179 Toutatis | 64 KB |
| `asteroid-geographos.glb` | 3D model: NASA (NASA 3D Resources, 3D Printing collection), made from the radar shape model (Hudson and Ostro). Source: https://github.com/nasa/NASA-3D-Resources. Licence: Public domain (NASA media usage guidelines) | 1620 Geographos | 51 KB |
| `asteroid-kleopatra.glb` | 3D model: NASA (NASA 3D Resources, 3D Printing collection), made from the radar shape model (Ostro et al. 2000). Source: https://github.com/nasa/NASA-3D-Resources. Licence: Public domain (NASA media usage guidelines) | 216 Kleopatra | 23 KB |
| `asteroid-mithra.glb` | 3D model: NASA (NASA 3D Resources, 3D Printing collection), made from the radar shape model. Source: https://github.com/nasa/NASA-3D-Resources. Licence: Public domain (NASA media usage guidelines) | 4486 Mithra | 33 KB |
| `asteroid-golevka.glb` | 3D model: NASA (NASA 3D Resources, 3D Printing collection), made from the radar shape model (Hudson et al. 2000). Source: https://github.com/nasa/NASA-3D-Resources. Licence: Public domain (NASA media usage guidelines) | 6489 Golevka | 24 KB |
| `asteroid-1996hw1.glb` | 3D model: NASA (NASA 3D Resources, 3D Printing collection), made from the radar shape model (Magri et al. 2011). Source: https://github.com/nasa/NASA-3D-Resources. Licence: Public domain (NASA media usage guidelines) | 8567 1996 HW1 | 16 KB |
<!-- 0079 B1: end -->
<!-- 0079 B2: begin -->
| `moon-pan.glb` | Shape model: Thomas, P., Joseph, J. and Ansty, T. (2018), Saturn Small Moon Shape Models V1.0, NASA Planetary Data System, doi:10.26033/ewy3-jy61, from Cassini ISS images. Source: https://sbn.psi.edu/pds/shape-models/ (the OBJ copy of the plate model). Licence: public domain (NASA PDS data; CC0 under NASA's science data policy) | Pan, Saturn | 76 KB |
| `moon-daphnis.glb` | Shape model: Thomas, P., Joseph, J. and Ansty, T. (2018), Saturn Small Moon Shape Models V1.0, NASA Planetary Data System, doi:10.26033/ewy3-jy61, from Cassini ISS images. Source: https://sbn.psi.edu/pds/shape-models/ (the OBJ copy of the plate model). Licence: public domain (NASA PDS data; CC0 under NASA's science data policy) | Daphnis, Saturn | 75 KB |
| `moon-atlas.glb` | Shape model: Thomas, P., Joseph, J. and Ansty, T. (2018), Saturn Small Moon Shape Models V1.0, NASA Planetary Data System, doi:10.26033/ewy3-jy61, from Cassini ISS images. Source: https://sbn.psi.edu/pds/shape-models/ (the OBJ copy of the plate model). Licence: public domain (NASA PDS data; CC0 under NASA's science data policy) | Atlas, Saturn | 74 KB |
| `moon-prometheus.glb` | Shape model: Thomas, P., Joseph, J. and Ansty, T. (2018), Saturn Small Moon Shape Models V1.0, NASA Planetary Data System, doi:10.26033/ewy3-jy61, from Cassini ISS images. Source: https://sbn.psi.edu/pds/shape-models/ (the OBJ copy of the plate model). Licence: public domain (NASA PDS data; CC0 under NASA's science data policy) | Prometheus, Saturn | 76 KB |
| `moon-pandora.glb` | Shape model: Thomas, P., Joseph, J. and Ansty, T. (2018), Saturn Small Moon Shape Models V1.0, NASA Planetary Data System, doi:10.26033/ewy3-jy61, from Cassini ISS images. Source: https://sbn.psi.edu/pds/shape-models/ (the OBJ copy of the plate model). Licence: public domain (NASA PDS data; CC0 under NASA's science data policy) | Pandora, Saturn | 76 KB |
| `moon-epimetheus.glb` | Shape model: Thomas, P., Joseph, J. and Ansty, T. (2018), Saturn Small Moon Shape Models V1.0, NASA Planetary Data System, doi:10.26033/ewy3-jy61, from Cassini ISS images. Source: https://sbn.psi.edu/pds/shape-models/ (the OBJ copy of the plate model). Licence: public domain (NASA PDS data; CC0 under NASA's science data policy) | Epimetheus, Saturn | 77 KB |
| `moon-janus.glb` | Shape model: Thomas, P., Joseph, J. and Ansty, T. (2018), Saturn Small Moon Shape Models V1.0, NASA Planetary Data System, doi:10.26033/ewy3-jy61, from Cassini ISS images. Source: https://sbn.psi.edu/pds/shape-models/ (the OBJ copy of the plate model). Licence: public domain (NASA PDS data; CC0 under NASA's science data policy) | Janus, Saturn | 78 KB |
| `moon-telesto.glb` | Shape model: Thomas, P., Joseph, J. and Ansty, T. (2018), Saturn Small Moon Shape Models V1.0, NASA Planetary Data System, doi:10.26033/ewy3-jy61, from Cassini ISS images. Source: https://sbn.psi.edu/pds/shape-models/ (the OBJ copy of the plate model). Licence: public domain (NASA PDS data; CC0 under NASA's science data policy) | Telesto, Saturn | 77 KB |
| `moon-calypso.glb` | Shape model: Thomas, P., Joseph, J. and Ansty, T. (2018), Saturn Small Moon Shape Models V1.0, NASA Planetary Data System, doi:10.26033/ewy3-jy61, from Cassini ISS images. Source: https://sbn.psi.edu/pds/shape-models/ (the OBJ copy of the plate model). Licence: public domain (NASA PDS data; CC0 under NASA's science data policy) | Calypso, Saturn | 77 KB |
| `moon-helene.glb` | Shape model: Thomas, P., Joseph, J. and Ansty, T. (2018), Saturn Small Moon Shape Models V1.0, NASA Planetary Data System, doi:10.26033/ewy3-jy61, from Cassini ISS images. Source: https://sbn.psi.edu/pds/shape-models/ (the OBJ copy of the plate model). Licence: public domain (NASA PDS data; CC0 under NASA's science data policy) | Helene, Saturn | 79 KB |
| `moon-hyperion.glb` | Shape model: Thomas, P., Joseph, J. and Ansty, T. (2018), Saturn Small Moon Shape Models V1.0, NASA Planetary Data System, doi:10.26033/ewy3-jy61, from Cassini ISS images. Source: https://sbn.psi.edu/pds/shape-models/ (the OBJ copy of the plate model). Licence: public domain (NASA PDS data; CC0 under NASA's science data policy) | Hyperion, Saturn | 79 KB |
<!-- 0079 B2: end -->
<!-- models/layers-3: begin -->
| `moon-phoebe.glb` | Shape model: Gaskell, R. W., Phoebe shape model (the 64q version), NASA Planetary Data System (Small Bodies Node), from Cassini ISS images of the June 2004 flyby. Source: https://sbn.psi.edu/pds/shape-models/ (the OBJ copy of the plate model). Licence: public domain (NASA PDS data; CC0 under NASA's science data policy) | Phoebe, Saturn | 100 KB |
| `asteroid-pallas.glb` | Shape model: Marsset, M. et al. (2020), The violent collisional history of aqueously evolved (2) Pallas, Nature Astronomy 4, 569-576, from VLT/SPHERE adaptive-optics images and light curves. Source: DAMIT (Durech, Sidorin and Kaasalainen 2010, A&A 513, A46), https://damit.cuni.cz/projects/damit/, asteroid model 4395. Licence: CC BY 4.0 | 2 Pallas | 18 KB |
| `asteroid-phaethon.glb` | Shape model: Hanus, J. et al. (2016), A&A 592, A34, and Hanus, J. et al. (2018), A&A 620, L8, a convex model from light curves. Source: DAMIT (Durech, Sidorin and Kaasalainen 2010, A&A 513, A46), https://damit.cuni.cz/projects/damit/, asteroid model 4394. Licence: CC BY 4.0 | 3200 Phaethon | 13 KB |
| `asteroid-apophis.glb` | Shape model: Durech, J. et al. (2026), The spin state of asteroid Apophis and a prediction of its change during the 2029 close encounter with Earth, A&A 709, A278, with the size from Broz, M. et al. (2026), A&A 708, A162: a convex tumbler model from light curves. Source: DAMIT (Durech, Sidorin and Kaasalainen 2010, A&A 513, A46), https://damit.cuni.cz/projects/damit/, tumbler model 6. Licence: CC BY 4.0 | 99942 Apophis | 10 KB |
<!-- models/layers-3: end -->

**The shapes of Phobos and Deimos** are not `.glb` files: `site/js/data/moonshapes.js` holds a radius
every 5 degrees for each, which `site/js/scene/moonshape.js` bends the moon's sphere to
(`scripts/build-moon-shapes.py`, 2026-10-05). Phobos: Gaskell, R.W. (2020), *Gaskell Phobos Shape
Model V1.0*, NASA Planetary Data System, the Q=64 vertex model, binned to the grid. Deimos: Thomas,
P.C. et al. (2021), *Small Body Optical Shape Models V1.0*, NASA Planetary Data System,
doi:10.26033/g5e0-kh52, which is already a 5 degree grid; its label does not say which way longitude
runs and it is taken as west, the convention of the paper it cites (Thomas 1993). Both are CC0 under
NASA's science data policy, as for Eros.

**Places on a surface**

| file | NASA model | used for | size |
|---|---|---|---|
| `dsn34.glb` | Deep Space Network 34-meter | the dss-25 antenna, which is 34 m and was wrongly drawn with the 70 m model | 151 KB |
| `dsn70.glb` | Deep Space Network 70-meter | DEFAULT for ground sites of class `dish` | 149 KB |
| `insight.glb` | InSight Cruise Lander | the InSight landing site at Elysium Planitia | 267 KB |
| `ingenuity.glb` | Ingenuity Mars Helicopter | the Ingenuity site at Valinor Hills | 86 KB |
| `lunar-module.glb` | Apollo Lunar Module (NASA), cut into its descent and ascent stages (public domain: "These assets are free and without copyright", NASA 3D Resources README, read 2026-10-28) | the Apollo 11, 12, 14, 15, 16 and 17 landing sites -- one vehicle design, six descent stages -- and the Apollo 11 Moment | 240 KB | <!-- 0079 c3 -->
| `apollo-csm.glb` | Apollo Soyuz (NASA 3D Resources, `3D Models/Apollo Soyuz`; NASA has no other Apollo command and service module): its CSM cut out and rescaled, then the high-gain antenna, the windows, the docking ring and probe, the SM's beams, radiators and fairing drawn by Space Radar from NASA's Apollo 9 and Apollo 17 photographs (public domain); and since 1.7.0 bay 4 of the SM (the outer panel as its own part, the shelf, tanks and torn Mylar behind it) drawn from NASA's Apollo 13 photograph AS13-59-8500 (public domain). The terms: "All of these assets are free to download and use" (science.nasa.gov/3d-resources, read 2026-10-28) | the Command and Service Module of the Apollo Moments (no object on the map wears it yet) | 136 KB | <!-- 0079 c3 -->
| `mer.glb` | Mars Exploration Rover - Opportunity (MER-B) | the Opportunity site, and the Spirit site as its twin | 38 KB |
| `pad.glb` | Mobile Launcher | DEFAULT for every launch pad -- 17 today, more with each Launch Library refresh | 74 KB |
| `perseverance.glb` | Mars 2020 Perseverance Rover | Jezero crater on Mars (until 2026-10-15 also Gale crater, as the kind of thing; Gale now wears NASA's own Curiosity, [3b-13](#3b-13-five-agencies-own-models--europa-clipper-smap-jason-3-curiosity-sorce-2026-10-15)) | 256 KB |
| `viking-lander.glb` | Viking Lander | the Viking 1 and Viking 2 landing sites | 163 KB |

**Credit line:** `3D model: NASA`

### What was changed

These are derivatives and say so, because a credit that implies an untouched file is a wrong
credit:

1. **Re-encoded from Draco to meshopt.** NASA ships them with
   `KHR_draco_mesh_compression`, which needs a ~300 KB WebAssembly decoder in the browser.
   Re-encoding to `EXT_meshopt_compression` needs a 29 KB one **and made the files smaller** —
   Hubble went from 1 655 KB to 163 KB. Done once with `@gltf-transform/cli`, never at runtime.
2. **Simplified**, at a 0.001 error tolerance, since these are CAD models with far more detail than
   an object a few hundred pixels across can show.
3. **Decimated**, for eleven of them, with `scripts/decimate-model.mjs`. Step 2 shrinks the *file*
   and often leaves the *triangles* alone: a CAD export carries a normal and up to four texture
   coordinate sets that differ on every hard edge, so `weld` cannot merge vertices and the
   simplifier has nothing to collapse. Until 2026-09-12 nothing measured the triangles, and
   `poes.glb` shipped 116 517 of them in 1 324 KB. Dropping the attributes this project never
   reads, welding on position, simplifying and recomputing normals took the set from 783 099
   triangles to 361 768. Each row says its own before and after, and
   `tests/test_contract.mjs` now measures every file against the `budget_tris` its row claims.
4. **Images removed** wherever step 3 ran. Dropping texture coordinates makes every texture in the
   file unsampleable, and the materials still pointed at them, so they still downloaded —
   `perseverance.glb` carried 700 KB of images that no pixel could read. 1 016 KB of them went.
5. **Retextured at runtime.** The original PBR materials are replaced with this project's toon
   material. The *geometry* is NASA's; the *look* is ours. That is the brief — cartoon objects on a
   realistic setting — and it is why a real Hubble still reads as part of the same drawn world.
   This is also what makes step 4 safe -- with one exception since 2026-09-20: a **palette
   strip**, four texels tall, which `gltf-transform palette` wrote and which holds nothing but the
   model's flat per-part colours, IS sampled, and those models are drawn in NASA's colours through
   the toon ramp rather than in one class colour. A strip that short cannot carry surface detail,
   so it is not the photoreal shading rule 5 rules out.
6. **Textures baked to flat colours**, for thirteen files, with `scripts/flatten-textures.mjs`.
   Ten carried their colours only as photographs -- 1024 and 2048 px pictures of foil and solar
   cells that every visitor downloaded and no pixel sampled. `tools/texture-colours.html` samples
   the texel under each triangle, weighted by area, which is what each material actually shows;
   that becomes the material's base colour and the images go. One sample was refused: GRACE's
   `underside.001` is a magenta UV-checker placeholder in NASA's file, and it is drawn in neutral
   silver instead. The other three had images no material referenced. The thirteen went from
   2 480 KB to 1 211 KB, and `tests/test_model_colour.mjs` fails if a shipped model carries an
   image that is not a palette strip.

7. **Rebuilt in their own colours**, for twenty-four files, with `scripts/bake-own-colours.mjs`
   (2026-10-05). Steps 3 to 6 threw the colour away whenever it lived in a texture, and the app
   then painted the whole spacecraft in one colour for its class: the Apollo lunar module was
   salmon and Voyager lavender. This pass starts again from NASA's file: it welds and decimates
   the geometry, then gives every surviving triangle the **flat** colour NASA's own material shows
   at that place (its stated base colour, times its texture averaged over a 48 px raster), and
   keeps at most fourteen colours per model. Two things are changed on purpose and are ours, not
   NASA's: the brightness of each colour is held between 12 % and 93 %, so a stated pure black
   does not draw as a hole in the sky and a pure white does not glare; and parts smaller than
   0.4 % of the model are dropped. The photographs, normal maps and metalness are still not
   shipped, and the toon shading of step 5 is unchanged — the colours are NASA's, the light is
   ours. Three of the twenty-four (`gpm.glb`, `icon.glb`, `tselina2.glb`) had a palette strip and
   no texture coordinates to read it with, so each was drawn in the strip's first colour; they are
   rebuilt the same way. `mms.glb` was not rebuilt then: NASA's (A) file states no colours at all.

8. **Twelve more, the same way** (2026-10-07): `iss.glb` from NASA's IGOAL model of the whole
   station, `hubble.glb`, `lunar-module.glb`, `galileo.glb` and `mms.glb` rebuilt, and `spitzer.glb`,
   `kepler.glb`, `roman.glb`, `dawn.glb`, `maven.glb`, `odyssey.glb` and `ingenuity.glb` new. Five
   of them depart from NASA's file on purpose, and each departure is ours, not NASA's:
   - `iss.glb` leaves out the nodes the file names details, handrails and payload sites (bolts,
     cables, grab bars), all but the radiators: 592 thousand of its 2.7 million triangles go into
     the bake.
   - `hubble.glb` is 1.5 times brighter than the average of NASA's textures, which are photographs
     of crinkled foil and average to dark grey.
   - `galileo.glb`: the material the file names `bus:black` is stated blue-violet in the file and
     is drawn charcoal.
   - `dawn.glb`: the cell face of the solar wings is an untextured light grey in the file and is
     drawn the dark blue of the cells in NASA's photographs.
   - `mms.glb` is NASA's (B) file, which has colours, with the outer lengths of its booms cut
     off so that the body can be seen.
   `maven.glb` was drawn nowhere until 2026-10-08. Since then it is drawn on MAVEN's last tracked
   orbit of Mars (JPL Horizons, 4 December 2025); its card says NASA has not heard from it since
   6 December 2025 and that where it is on that orbit is not known.

They are loaded **on demand**, one file per object, only when the camera is near it. Nobody downloads all 63; the largest single download is `icesat2.glb` at 290 KB.

## 3b-2. A model made from photographs — Cygnus (2026-10-12)

One model in `site/models/` is nobody's published mesh. No free model of Northrop Grumman's Cygnus
cargo ship exists, so `cygnus.glb` (141 KB, 12 000 triangles) was **generated from a NASA photograph
by an image-to-3D model and then cleaned, re-proportioned and coloured by this project**. The card
of a Cygnus says so: "shape built from photographs; proportions approximate".

| What | Whose | Licence | Where |
|---|---|---|---|
| The photograph the shape was generated from: "ISS-61 Cygnus NG-12 approaching the ISS (4)" | NASA | public domain | <https://commons.wikimedia.org/wiki/File:ISS-61_Cygnus_NG-12_approaching_the_ISS_(4).jpg> (read 2026-10-12) |
| Two photographs it was compared with, and corrected against: "ISS-47 Cygnus OA-6 approaching the ISS (1)", "ISS-55 Cygnus OA-9E approaching the ISS (6) (cropped)" | NASA | public domain | <https://commons.wikimedia.org/wiki/File:ISS-47_Cygnus_OA-6_approaching_the_ISS_(1).jpg>, <https://commons.wikimedia.org/wiki/File:ISS-55_Cygnus_OA-9E_approaching_the_ISS_(6)_(cropped).jpg> (read 2026-10-12) |
| The generator: TRELLIS, image-large weights | Microsoft Research | MIT (code and weights, each read on its own page 2026-10-12) | <https://github.com/microsoft/TRELLIS>, <https://huggingface.co/microsoft/TRELLIS-image-large> |
| The cleaning, the proportions, the colours | this project | this repository's licence | `registry/models.yaml`, row `cygnus`, `modified:` |

**Credit line:** `3D model: generated from a NASA photograph with TRELLIS (Microsoft Research, MIT), cleaned and coloured by Space Radar`

What that row's `modified:` says, in short, because a generated shape that reads as a photograph of
the truth would be a wrong credit: the generator drew the two solar arrays 74 degrees apart and one
of them cut off, so one was kept and **the other is its mirror image**; the hull was scaled to the
cited 6.39 m by 3.07 m, which changed its proportions by 31 %; the arrays were made round and 3.7 m
across; the colours are ours and the generator's texture is not used. The photographs are of an
Enhanced Cygnus; the longer Cygnus XL flying since 2025 wears the same shape as the kind of thing.
NASA's photographs carry no NASA insignia into the model, NASA and Northrop Grumman do not endorse
Space Radar, and "Cygnus" and "UltraFlex" are Northrop Grumman's names for their own products.
TRELLIS's MIT licence covers its software; it makes no claim on what the model outputs, and its
notice is not reproduced here because none of its software ships.

## 3b-3. Four models made here — XRISM, NOAA-21, Seasat, NuSTAR (2026-10-13)

Four more files in `site/models/` are nobody's published mesh. No model of these four craft was
found under terms that allow it to be redistributed (NASA's 3D Resources index and NASA Science's
3D pages were searched on 2026-10-13), so each was made here, and each card says how.

**Three were generated from an artist's render, and then repaired** (two still are: NOAA-21's
generated body was replaced the same day by a build from dimensions, section 3b-4). Nobody photographed Seasat,
XRISM or NOAA-21 in orbit; the clean picture of each is an agency's own render, and the card says
"shape built from an artist’s render; proportions approximate". The image-to-3D model drew the
bodies; it draws a solar wing as a dented slab and an antenna as a noodle, so **every wing, boom,
stick antenna and dish in these three files was cut out of the generated mesh and built again in
code**, flat and straight, at the cited size where one is cited. Each row's `modified:` in
`registry/models.yaml` lists what was cut, what was built, what is a mirror image, and what was
not fixed.

| File | What | Whose | Licence | Where |
|---|---|---|---|---|
| `xrism.glb` (72 KB, 9 068 triangles) | REBUILT IN CODE 2026-11-17 (internal #402, tools/xrism-builder) from the published envelope and panel sizes; the first file was generated from two frames of one turntable render, "XRISM 001" and "XRISM 004" (TRELLIS), and is replaced. The renders, with "XRISM 002", are looked at only | NASA's Goddard Space Flight Center Conceptual Image Lab | public domain | <https://commons.wikimedia.org/wiki/File:XRISM_001.png>, <https://commons.wikimedia.org/wiki/File:XRISM_004.png>, <https://commons.wikimedia.org/wiki/File:XRISM_002.png> (read 2026-10-13; from <https://svs.gsfc.nasa.gov/20374/>) |
| `seasat.glb` (66 KB, 8 468 triangles) | The trunk generated from the artist's concept "Seasat"; compared with "Seasat in orbit" | NASA/JPL | public domain | <https://commons.wikimedia.org/wiki/File:Seasat.jpg>, <https://commons.wikimedia.org/wiki/File:Seasat_in_orbit.jpg> (read 2026-10-13) |
| both | The generator: TRELLIS, image-large weights | Microsoft Research | MIT (code and weights, each read on its own page 2026-10-12) | <https://github.com/microsoft/TRELLIS>, <https://huggingface.co/microsoft/TRELLIS-image-large> |
| both | The cuts, the parts built in code, the proportions, the colours | this project | this repository's licence | `registry/models.yaml`, rows `xrism`, `seasat`, `modified:` |

**Credit lines:**
`3D model: generated from NASA Goddard renders of XRISM with TRELLIS (Microsoft Research, MIT), repaired and coloured by Space Radar`;
`3D model: generated from a NASA/JPL artist's concept of Seasat with TRELLIS (Microsoft Research, MIT), repaired and coloured by Space Radar`

**One was built from dimensions, with no generator.** NuSTAR is two small boxes ten metres apart
on a lattice mast, which no image-to-3D model can draw, and which a few cited metres describe
almost completely. `nustar.glb` (43 KB, 5 668 triangles) was written in code from them, with two
NASA/JPL-Caltech artist's concepts looked at for everything the metres do not say; its card says
"shape built from published dimensions and pictures; details simplified".

| What | Whose | Licence | Where |
|---|---|---|---|
| The two artist's concepts it was drawn from: "NuSTAR spacecraft model", "NuStar 2" (PIA15265) | NASA/JPL-Caltech | public domain | <https://commons.wikimedia.org/wiki/File:NuSTAR_spacecraft_model.png>, <https://commons.wikimedia.org/wiki/File:NuStar_2.jpg> (read 2026-10-13) |
| The shape | this project | this repository's licence | `registry/models.yaml`, row `nustar` |

**Credit line:** `3D model: built by Space Radar from published dimensions and NASA/JPL-Caltech artist's concepts of NuSTAR`

The renders carry no agency insignia into the models; NASA, NOAA, JPL, JAXA and the craft's
builders do not endorse Space Radar. TRELLIS's MIT licence covers its software and makes no claim
on what the model outputs; its notice is not reproduced here because none of its software ships.

## 3b-4. Five more made here — LAGEOS, Ajisai, Soyuz MS, NOAA-21 rebuilt, Hitomi (2026-10-13)

The second batch. No published mesh of any of these was found under terms that allow it to be
redistributed, so each was made here, and each card says how.

**Four were built from dimensions, with no generator**: written in code from cited metres, with
pictures looked at for what the metres do not say. Their cards say "shape built from published
dimensions and pictures; details simplified", and each row's `modified:` in `registry/models.yaml`
lists what is drawn differently from the craft.

| File | What | Pictures it was drawn from or compared with | Licence of the pictures |
|---|---|---|---|
| `lageos.glb` (50 KB) | LAGEOS 1 and 2: a 60 cm ball and 426 retroreflector faces, each ring at its published colatitude with its published count | "LAGEOS-NASA", "Sts052-80-030 lrg" (NASA photographs): <https://commons.wikimedia.org/wiki/File:LAGEOS-NASA.jpg>, <https://commons.wikimedia.org/wiki/File:Sts052-80-030_lrg.jpg> (read 2026-10-13) | public domain |
| `ajisai.glb` (92 KB) | Ajisai: a 2.15 m ball with 318 flat mirrors and 120 reflector panels of 1 436 cubes. **The counts are published; the placement is ours**, because nobody has published it | none ships and none was traced. JAXA's photograph on the ILRS mission page was looked at: <https://ilrs.gsfc.nasa.gov/missions/satellite_missions/current_missions/ajis_general.html> (read 2026-10-13) | **not free** ("Courtesy of JAXA"): looked at only |
| `soyuz-ms.glb` (59 KB) | The Soyuz: a hull turned on a lathe from its published lengths and diameters, wings, antennas | "Soyuz MS-19 Spacecraft departs the ISS (iss067e000259)" (a NASA photograph), "Soyuz-TM drawing" (NASA RP-1357), "Drawing-Soyuz-TMA-exp12" (NASA): <https://commons.wikimedia.org/wiki/File:Soyuz_MS-19_Spacecraft_departs_the_ISS_(iss067e000259).jpg>, <https://commons.wikimedia.org/wiki/File:Soyuz-TM_drawing.svg>, <https://commons.wikimedia.org/wiki/File:Drawing-Soyuz-TMA-exp12.png> (read 2026-10-13) | public domain |
| `noaa21.glb` (51 KB) | NOAA-21, **rebuilt**: a box bus with VIIRS, CrIS, ATMS and OMPS as boxes of their cited sizes where NOAA's drawing puts them. It replaces the body generated from NOAA's render earlier the same day | "JPSS-2 Blueprints", "NOAA-21 schematic diagram" (NOAA NESDIS), "Artist's rendering of NOAA-21" (NOAA): <https://www.nesdis.noaa.gov/s3/2022-09/JPSS-2_Blueprints.png>, <https://www.nesdis.noaa.gov/s3/2023-12/noaa-21-schematic-diagram.png>, <https://commons.wikimedia.org/wiki/File:Artist%27s_rendering_of_NOAA-21.png> (read 2026-10-13) | public domain (works of the United States government) |
| all four | The shapes | this project | this repository's licence: `registry/models.yaml`, rows `lageos`, `ajisai`, `soyuz-ms`, `noaa21` |

**Credit lines:**
`3D model: built by Space Radar from the published arrangement of LAGEOS's 426 retroreflectors and NASA photographs`;
`3D model: built by Space Radar from the published counts of Ajisai's mirrors and retroreflectors`;
`3D model: built by Space Radar from published dimensions, a NASA photograph and NASA drawings of the Soyuz`;
`3D model: built by Space Radar from published dimensions and NOAA's drawings and render of NOAA-21`

**Hitomi is built in code since 2026-11-17 (internal #402, tools/xrism-builder).** Hitomi (ASTRO-H) flew on the bus XRISM was later
built on. `hitomi.glb` (98 KB, 12 580 triangles) was the body TRELLIS generated from NASA Goddard's render **of
XRISM** (section 3b-3); that mesh is replaced by XRISM's bus built in code from the published panel sizes, with what only Hitomi had built from cited metres: the 6.4 m
extensible optical bench, the plate at its end with the two hard X-ray imagers, the two soft
gamma-ray detectors. No generated mesh is in the file now; the renders and drawings are looked at only. Hitomi broke apart in March 2016; the file is the craft as launched, and its
card says that what is tracked today is the main body.

| What | Whose | Licence | Where |
|---|---|---|---|
| The renders of XRISM the earlier, now replaced, body was generated from and the bus is now compared with: "XRISM 001", "XRISM 004" | NASA's Goddard Space Flight Center Conceptual Image Lab | public domain | <https://commons.wikimedia.org/wiki/File:XRISM_001.png>, <https://commons.wikimedia.org/wiki/File:XRISM_004.png> (read 2026-10-13) |
| The drawing and the labelled schematic of Hitomi its own parts were drawn from: "Hitomi", "Astro-H schema (en)" | NASA; NASA/HEASARC | public domain | <https://commons.wikimedia.org/wiki/File:Hitomi.png>, <https://commons.wikimedia.org/wiki/File:Astro-H_schema_(en).png> (read 2026-10-13) |
| The generator: TRELLIS, image-large weights | Microsoft Research | MIT (code and weights) | <https://github.com/microsoft/TRELLIS>, <https://huggingface.co/microsoft/TRELLIS-image-large> |
| The repairs, the parts built in code, the colours | this project | this repository's licence | `registry/models.yaml`, row `hitomi`, `modified:` |

**Credit line:** `3D model: built by Space Radar from published dimensions; compared with NASA's drawing and NASA/HEASARC's schematic of Hitomi (public domain)`

No agency insignia, flag or maker's mark is on any of the five; NASA, NOAA, JAXA, Roscosmos and
the craft's builders do not endorse Space Radar. "Soyuz" names the spacecraft and nothing here is
offered as its maker's.

## 3b-5. Ten more built from dimensions — Progress MS, Crew and Cargo Dragon, Shenzhou, Tianzhou, and five laser-ranging balls (2026-10-13)

The third batch. Every one was written in code from cited metres, with no generator and no
published mesh; the cards say "shape built from published dimensions and pictures; details
simplified", and each row's `dimensions:` in `registry/models.yaml` quotes the sentence each
number came from, with what is NOT cited named beside it.

**Five visiting vehicles**, each hull one profile turned on a lathe. Each card still says "the
kind of thing, not this exact one": a name in the catalogue matches every ship of its family.

| File | What | Pictures it was drawn from or compared with | Licence of the pictures |
|---|---|---|---|
| `progress-ms.glb` (64 KB) | The Progress cargo craft: the Soyuz's hull with a cargo module for its ball and the refuelling module for its bell; no periscope, no window | "The Progress 94 cargo spacecraft from Roscosmos (iss074e0395778)", "Progress MS-17 approaches the ISS (1)" (NASA photographs), "Progress drawing" (a NASA drawing): <https://commons.wikimedia.org/wiki/File:The_Progress_94_cargo_spacecraft_from_Roscosmos_(iss074e0395778).jpg>, <https://commons.wikimedia.org/wiki/File:Progress_MS-17_approaches_the_ISS_(1).jpg>, <https://commons.wikimedia.org/wiki/File:Progress_drawing.svg> (read 2026-10-13) | public domain |
| `dragon-crew.glb` (53 KB) | The Crew Dragon: a lathed capsule with its nose cone open, four engine pods, the trunk with cells on one half, four fins | "Iss058e027464 The uncrewed SpaceX Crew Dragon spacecraft on approach to the station's Harmony module", "The SpaceX Crew Dragon Endeavour departs the International Space Station 04", "The SpaceX Crew Dragon as it approached the International Space Station (iss063e021563)" (NASA photographs): <https://commons.wikimedia.org/wiki/File:Iss058e027464_The_uncrewed_SpaceX_Crew_Dragon_spacecraft_on_approach_to_the_station%27s_Harmony_module.jpg>, <https://commons.wikimedia.org/wiki/File:The_SpaceX_Crew_Dragon_Endeavour_departs_the_International_Space_Station_04.jpg>, <https://commons.wikimedia.org/wiki/File:The_SpaceX_Crew_Dragon_as_it_approached_the_International_Space_Station_(iss063e021563).jpg> (read 2026-10-13) | public domain |
| `dragon-cargo.glb` (46 KB) | The Cargo Dragon: the same capsule with a smooth hull, no windows, and two fins | "A SpaceX Dragon cargo spacecraft departs from the International Space Station (iss074e0723944)", "A SpaceX Dragon cargo spacecraft approaches the International Space Station (iss074e0590552)" (NASA photographs): <https://commons.wikimedia.org/wiki/File:A_SpaceX_Dragon_cargo_spacecraft_departs_from_the_International_Space_Station_(iss074e0723944).jpg>, <https://commons.wikimedia.org/wiki/File:A_SpaceX_Dragon_cargo_spacecraft_approaches_the_International_Space_Station_(iss074e0590552).jpg> (read 2026-10-13) | public domain |
| `shenzhou.glb` (66 KB) | Shenzhou, the generation that flies now: three modules and ONE pair of wings, on the service module | none ships and none was traced. One drawing was looked at for which part is where: "Shenzhou spacecraft vector diagram" (Ilya 'Yadra' Kharlamov, uploader): <https://commons.wikimedia.org/wiki/File:Shenzhou_spacecraft_vector_diagram.svg> (read 2026-10-13) | **CC BY-SA 4.0: looked at only.** CMSA's own pictures are not free |
| `tianzhou.glb` (47 KB) | Tianzhou: a 3.35 m cargo drum, a cone, a 2.8 m propulsion module with two wings of three panels | none ships and none was traced. One render was looked at for the layout and the colours: "Tianzhou Rendering" (Shujianyang): <https://commons.wikimedia.org/wiki/File:Tianzhou_Rendering.png> (read 2026-10-13) | **CC BY-SA 4.0: looked at only.** CMSA's own pictures are not free |

**Five laser-ranging balls**, each from what the International Laser Ranging Service's mission
page (NASA-hosted) says of it. No picture of any of them is free; each page's photograph was
looked at there and nothing of it ships.

| File | What | The page read | Its photograph |
|---|---|---|---|
| `starlette.glb` (47 KB) | Starlette and Stella: 24 cm, 60 retroreflectors, three on each of twenty triangular plates | <https://ilrs.gsfc.nasa.gov/missions/satellite_missions/current_missions/star_general.html> (read 2026-10-13) | **not free** ("Courtesy of CNES"): looked at only |
| `lares.glb` (32 KB) | LARES: 36.4 cm, 92 retroreflectors in the rows of the mission's own table | <https://ilrs.gsfc.nasa.gov/missions/satellite_missions/current_missions/lars_general.html>, <https://ilrs.gsfc.nasa.gov/docs/LARES_MSR_final_version_revCP.pdf> (read 2026-10-13) | **not free** ("Courtesy of ASI"): looked at only |
| `lares2.glb` (37 KB) | LARES-2: 42.4 cm, 303 retroreflectors. **The count is published; the placement is ours** | <https://ilrs.gsfc.nasa.gov/missions/satellite_missions/current_missions/lrs2_general.html> (read 2026-10-13) | no credit line: looked at only |
| `etalon.glb` (100 KB) | Etalon 1 and 2: 1.294 m, 2 146 retroreflectors in 306 arrays. **The counts are published; the placement is ours** | <https://ilrs.gsfc.nasa.gov/missions/satellite_missions/current_missions/eta1_general.html> (read 2026-10-13) | no credit line: looked at only |
| `westpac.glb` (40 KB) | WESTPAC: a ball under sixty baffle tubes, 245 mm over them | <https://ilrs.gsfc.nasa.gov/missions/satellite_missions/current_missions/west_general.html>, <https://ilrs.gsfc.nasa.gov/docs/Westpac_final.pdf> (read 2026-10-13) | **not free** ("Courtesy of EOS"): looked at only |
| all ten | The shapes | this project | this repository's licence: `registry/models.yaml`, rows `progress-ms`, `dragon-crew`, `dragon-cargo`, `shenzhou`, `tianzhou`, `starlette`, `lares`, `lares2`, `etalon`, `westpac` |

**Credit lines:**
`3D model: built by Space Radar from published dimensions, NASA photographs and a NASA drawing of the Progress`;
`3D model: built by Space Radar from published dimensions and NASA photographs of the Crew Dragon`;
`3D model: built by Space Radar from published dimensions and NASA photographs of the Cargo Dragon`;
`3D model: built by Space Radar from the published dimensions of the Shenzhou spacecraft`;
`3D model: built by Space Radar from the published dimensions of the Tianzhou cargo ship`;
`3D model: built by Space Radar from the published description of Starlette and Stella's 60 retroreflectors`;
`3D model: built by Space Radar from the published arrangement of LARES's 92 retroreflectors`;
`3D model: built by Space Radar from the published count and size of LARES-2's 303 retroreflectors`;
`3D model: built by Space Radar from the published counts of Etalon's 2 146 retroreflectors`;
`3D model: built by Space Radar from the published description of WESTPAC's 60 baffled retroreflectors`

**No logo, lettering, flag or insignia is on any of the ten.** "Dragon", "Crew Dragon" and
"SpaceX" are marks of Space Exploration Technologies Corp.; the photographs the two Dragons were
compared with show the maker's wordmark, NASA's insignia and a flag on the hull, and none of the
three is drawn. "Progress", "Shenzhou" and "Tianzhou" name the spacecraft. Nothing here is
offered as any maker's or agency's, and none of them endorses Space Radar.

The same day `soyuz-ms.glb` and `noaa21.glb` (section 3b-4) were baked again: the tool had kept one
part of each pair that shared a name, so the Soyuz had one of its two radiator bands and NOAA-21
one of its two side radiators. Nothing else about them changed.


## 3b-6. Four NASA craft — SWOT from JPL's own model; NISAR, IXPE and PACE built from dimensions (2026-10-13)

The fourth batch. For each craft an agency's own published model was looked for first (NASA's 3D
Resources on GitHub and on science.nasa.gov, and JPL's mission sites). One exists.

**SWOT is JPL's model.** `swot.glb` (112 KB, 14 807 triangles) is the "SWOT 3D Model" JPL
published on the mission's own site on 14 January 2020
(<https://swot.jpl.nasa.gov/resources/86/swot-3d-model/>, the glTF file, read 2026-10-13). The
page names no author and no contractor and states no terms of its own; its footer's policy is
JPL's (<https://www.jpl.nasa.gov/jpl-image-use-policy/>): "Unless otherwise noted, images and
video on JPL public web sites (public sites ending with a jpl.nasa.gov address) may be used for
any purpose without prior permission, subject to the special cases noted below." That sentence
names images and video; NASA's media usage guidelines
(<https://www.nasa.gov/nasa-brand-center/images-and-media/>) name models: "NASA content – images,
audio, video, and media files used in the rendition of 3-dimensional models, such as texture maps
and polygon data in any format – generally are not subject to copyright in the United States."
What we changed: a helper cube left out, the whole model turned to the app's axes and scaled as
one piece, flat colours baked from JPL's own materials, the cells' face given a blue of ours
(`registry/models.yaml`, row `swot`, has every step). The model shows the spacecraft as designed
in 2020; its proportions are JPL's and were not corrected to the craft as flown.

**Credit line:** `3D model: NASA/JPL-Caltech`

**NISAR, IXPE and PACE have no published model** and were written in code from cited metres, as
sections 3b-3 to 3b-5 describe; their cards say "shape built from published dimensions and
pictures; details simplified", and each row's `dimensions:` quotes the sentence each number came
from, with what is NOT cited named beside it.

| File | What | Pictures it was drawn from or compared with | Licence of the pictures |
|---|---|---|---|
| `nisar.glb` (76 KB) | NISAR: a 12 m mesh reflector drawn as a rim truss and a see-through net, never a filled disc, on a 9 m boom; bus, octagonal radar structure, two wings of three panels | "NISAR Spacecraft diagram", "NISAR Side NoTilt 2022", "NISAR in Orbit (Artist's Concept)" PIA26613 (NASA/JPL-Caltech): <https://commons.wikimedia.org/wiki/File:NISAR_Spacecraft_diagram.png>, <https://commons.wikimedia.org/wiki/File:NISAR_Side_NoTilt_2022.png>, <https://commons.wikimedia.org/wiki/File:NISAR_in_Orbit_(Artist%E2%80%99s_Concept)_(PIA26613).jpg> (read 2026-10-13) | public domain |
| `ixpe.glb` (50 KB) | IXPE: a hexagonal bus, three detector units, a 4 m lattice boom, the tip/tilt/rotate mechanism, three mirror modules with their shields, the fixed array of six strips | "IXPE spacecraft model", "IXPE artist rendition" (NASA): <https://commons.wikimedia.org/wiki/File:IXPE_spacecraft_model.png>, <https://commons.wikimedia.org/wiki/File:IXPE-artist-rendition.jpg> (read 2026-10-13) | public domain |
| `pace.glb` (44 KB) | PACE: a 1.5 x 1.5 x 3.2 m observatory, the Ocean Color Instrument with its Earth shield, the Ka-band dish, two polarimeters, one wing of three panels | NASA's labelled render of the Ocean Color Instrument, "Beauty Shot of the PACE Spacecraft", "PACE Observatory Diagram (Stowed Solar Panel)" (NASA): <https://pace.oceansciences.org/mission.htm>, <https://pace.oceansciences.org/gallery_more.cgi?id=1739>, <https://pace.oceansciences.org/gallery_more.htm?id=1554> (read 2026-10-13) | public domain |
| all three | The shapes | this project | this repository's licence: `registry/models.yaml`, rows `nisar`, `ixpe`, `pace` |

**Credit lines:**
`3D model: built by Space Radar from published dimensions and NASA/JPL-Caltech drawings and artist's concepts of NISAR`;
`3D model: built by Space Radar from published dimensions and NASA illustrations of IXPE`;
`3D model: built by Space Radar from published dimensions and NASA renders and drawings of PACE`

No logo, lettering, flag or insignia is on any of the four. NASA, JPL, ISRO and CNES do not
endorse Space Radar.

## 3b-7. Three commercial craft built from dimensions — the first Starlink generation, Umbra, ICEYE (2026-10-13)

The fifth batch. No agency or operator publishes a model of any of these under free terms, and no
image-to-3D model was used: each file was written in code from numbers in public filings, a
peer-reviewed paper and reference pages, each opened and quoted in its `registry/models.yaml`
row with what is NOT cited named beside it. Their cards say "shape built from published dimensions
and pictures; details simplified". A fourth file, of the Starlink V2 Mini, was built and
not shipped: in the app it was no better than the procedural shape.

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `starlink-v1.glb` (36 KB) | The first Starlink generation (v1.0, v1.5): a 2.8 x 1.3 m flat bus with ONE solar wing 2.8 x 8.1 m standing square to it | The sizes: SpaceX's FCC filing of October 2022 as tabulated by J. McDowell (<https://planet4589.org/astro/starsim/index.html>) and Fankhauser, Tyson and Askari, The Astronomical Journal 166:59, 2023 (arXiv:2305.11123). The layout: SpaceX's drawing in its letter to the FCC of 1 August 2022 (<https://www.planet4589.org/astro/starsim/docs/mitigation/spx2208a.pdf>), read and not reproduced. Compared with "Starlink 01", a render by Wikideas1 of a Sketchfab model (<https://commons.wikimedia.org/wiki/File:Starlink_01.webp>) (all read 2026-10-13) | numbers are facts; the render is CC BY 4.0 and is not in the file |
| `umbra.glb` (62 KB) | Umbra's radar satellite: a 58 x 58 x 19 cm bus behind a 3.8 m mesh umbrella drawn as ribs and a net, never a filled disc; the payload's column; two small solar arrays | Umbra Lab's Orbital Debris Assessment Report for Umbra SAR, a public filing with the FCC (<https://apps.fcc.gov/els/GetAtt.html?id=252268>): its numbers and its Figure 1, read and not reproduced; eoPortal (<https://www.eoportal.org/satellite-missions/umbra-sar>) (read 2026-10-13) | a public record, read; nothing of it is in the file |
| `iceye.glb` (23 KB) | ICEYE's radar satellite: a 3.2 x 0.4 m antenna of five panels, five solar panels in a row on its back, the bus behind the middle one | eoPortal (<https://www.eoportal.org/satellite-missions/iceye-constellation>, <https://www.eoportal.org/satellite-missions/iceye-x1>) and ESA (<https://earth.esa.int/eogateway/missions/iceye/description>) for the sizes. Two renders on Wikimedia Commons by Defensie Nederland, CC BY-SA 4.0 (<https://commons.wikimedia.org/wiki/File:ICEYE_SAR_satellite_Netherlands.png>, <https://commons.wikimedia.org/wiki/File:ICEYE_SAR_satellite_Netherlands_2.jpg>), were LOOKED AT for where the parts sit; nothing of them is reproduced or traced (read 2026-10-13) | numbers are facts; the share-alike pictures are not in the file |
| all three | The shapes | this project | this repository's licence: `registry/models.yaml`, rows `starlink-v1`, `umbra`, `iceye` |

**Credit lines:**
`3D model: built by Space Radar from published dimensions and public references; compared with a photograph by Blervis (Wikimedia Commons, CC0) and a render by Wikideas1 (Wikimedia Commons, CC BY 4.0)`;
`3D model: built by Space Radar from the dimensions and the drawing in Umbra's orbital debris report filed with the FCC`;
`3D model: built by Space Radar from published dimensions of the ICEYE satellites`

No logo and no lettering is on any of the three: the operators' names and marks are their
trademarks. Starlink is SpaceX's, Umbra is Umbra Lab's and ICEYE is ICEYE's; none of them
endorses Space Radar, and none of them made or approved this shape.


## 3b-8. Seven more built from dimensions — GPS by block, Galileo, Michibiki, NavIC, SAOCOM (2026-10-13)

The sixth batch: the navigation satellites and one radar satellite. No agency publishes a model of
any of these under terms this project can use (the survey of 2026-10-13 looked), and no
image-to-3D model was used: each file was written in code from numbers in agencies' own pages
and reference pages, each opened and quoted in its `registry/models.yaml` row with what is NOT
cited named beside it. Their cards say "shape built from published dimensions and pictures;
details simplified".

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `gps-iir.glb` (44 KB) | GPS Block IIR and IIR-M: a 2 m cube, eight helices in a circle round four on the Earth face, two lattice antennas on booms, two wings of two panels, 11.4 m tip to tip | eoPortal's table of the GPS blocks (<https://www.eoportal.org/satellite-missions/gps>); Lockheed Martin's slides on the IIR antenna panel, published by the US Coast Guard Navigation Center (<https://www.navcen.uscg.gov/sites/default/files/pdf/gps/GPS_Block_IIR_IIR_M_Antenna_Panel_Pattern_Marquis_Aug2015_revised.pdf>); the US government's painting "GPS-IIR" (<https://commons.wikimedia.org/wiki/File:GPS-IIR.jpg>) (all read 2026-10-13) | numbers are facts; the picture is in the public domain |
| `gps-iif.glb` (49 KB) | GPS Block IIF: a gold box, an eight-sided antenna plate with twelve helices in two circles, a boom with a canister, two wings of three panels, 13.11 m tip to tip | the same table; ESA's slides on the GPS antenna assembly (<https://files.igs.org/pub/resource/pubs/workshop/2012/Poland%202012%20-%20P09%20Dilssner%20PR4.pdf>); the US Air Force's painting "Navstar-2F" (<https://commons.wikimedia.org/wiki/File:Navstar-2F.jpg>) (read 2026-10-13) | numbers are facts; the picture is in the public domain |
| `gps-iii.glb` (52 KB) | GPS III: a tall dark body 3.4 m long, a pale antenna deck wider than it, a long mast, two wings of two broad panels, 15 m tip to tip | the same table; the US Air Force's render "GPS Block IIIA" (<https://commons.wikimedia.org/wiki/File:GPS_Block_IIIA.jpg>) (read 2026-10-13) | numbers are facts; the picture is in the public domain |
| `galileo-foc.glb` (46 KB) | Galileo, the Full Operational Capability craft: a black slab 2.53 x 1.2 x 1.1 m with its largest face and a 1.4 m antenna to the Earth, two arrays of 5.0 x 1.082 m, 14.67 m tip to tip | EUSPA's Galileo Satellite Metadata (<https://www.gsc-europa.eu/support-to-developers/galileo-satellite-metadata>); eoPortal (<https://www.eoportal.org/satellite-missions/galileo-foc>); ESA's page on the satellite's parts (<https://www.esa.int/Applications/Satellite_navigation/Galileo/Satellite_anatomy>), for words and numbers only. A visitor's photograph of a model, by Pouyana, CC BY-SA 3.0 (<https://commons.wikimedia.org/wiki/File:GalileoSatModel.jpg>), was LOOKED AT for where the antennas sit; nothing of it is reproduced or traced (read 2026-10-13) | numbers are facts; NO ESA PICTURE WAS USED; the share-alike picture is not in the file |
| `michibiki.glb` (57 KB) | QZSS Michibiki 2 and 4: a black body 2.4 m square, 6.2 m from nozzle to the top of the cone that covers its antenna, two wings of 8.3 m, 19 m tip to tip | the Cabinet Office of Japan's "QZS-2 Satellite Information" (<https://qzss.go.jp/en/technical/qzssinfo/khp0mf0000000wuf-att/spi-qzs2_c.pdf>): its numbers and its dimension drawing, read and not reproduced. Compared with the render "QZS-1R CG05" from the Quasi-Zenith Satellite System website (<https://commons.wikimedia.org/wiki/File:QZS-1R_CG05.png>) (read 2026-10-13) | numbers are facts; the render is CC BY 4.0 and is not in the file |
| `irnss.glb` (49 KB) | NavIC's first generation (IRNSS-1A to 1I): a 1.5 m cube, a 1.1 m round antenna plate and two red horns on a yellow Earth face, one 2.15 by 1.8 m panel a wing (URSC; the arm, and so the 7.6 m tip to tip, is ours) | ISRO's page of IRNSS-1A (<https://www.isro.gov.in/IRNSS_1A.html>) and eoPortal (<https://www.eoportal.org/satellite-missions/irnss>); ISRO's drawing "IRNSS Series 1" (<https://commons.wikimedia.org/wiki/File:IRNSS_Series_1.jpg>) (read 2026-10-13). The wings' size is our estimate | numbers are facts; the drawing is under the Government Open Data License - India |
| `saocom.glb` (58 KB) | SAOCOM 1A and 1B: a 10 m by 3.5 m radar antenna of seven panels, the bus lying across its back, a solar wing of three panels standing beside it | eoPortal (<https://www.eoportal.org/satellite-missions/saocom>) for CONAE's numbers; CONAE's render "SAOCOM 3D" (<https://commons.wikimedia.org/wiki/File:SAOCOM_3D.png>) (read 2026-10-13) | numbers are facts; the render is CC BY 4.0 and is not in the file |
| all seven | The shapes | this project | this repository's licence: `registry/models.yaml`, rows `gps-iir`, `gps-iif`, `gps-iii`, `galileo-foc`, `michibiki`, `irnss`, `saocom` |

**Credit lines:**
`3D model: built by Space Radar from published dimensions and a US government painting of a GPS Block IIR satellite`;
`3D model: built by Space Radar from published dimensions and public references (US Air Force and NASA paintings of a GPS Block IIF satellite, public domain)`;
`3D model: built by Space Radar from published dimensions and a US Air Force render of a GPS III satellite`;
`3D model: built by Space Radar from EUSPA's and ESA's published dimensions and public references (photographs of display models, looked at only)`;
`3D model: built by Space Radar from the dimensions in the Cabinet Office of Japan's QZS-2 satellite information; compared with a render from the Quasi-Zenith Satellite System website (CC BY 4.0)`;
`3D model: built by Space Radar from ISRO's published dimensions and drawing of the IRNSS-1 series (ISRO, GODL-India)`;
`3D model: built by Space Radar from published dimensions and CONAE's render of SAOCOM (CONAE, CC BY 4.0)`

No logo, lettering, flag or insignia is on any of the seven. The US Space Force, Lockheed Martin,
Boeing, the European Union, EUSPA, ESA, OHB, the Cabinet Office of Japan, ISRO, CONAE and INVAP
do not endorse Space Radar, and none of them made or approved this shape.


### The flat-box second pass (2026-12-20, internal #411 and #79)

Five of these files, and `glonass-k.glb` of section 3b-12 below, were rebuilt in code (`tools/flatbox-builder/`) to the level of the detailed builds: blankets drawn as
rumpled, taped sheets in the `foil` role (the one shared foil material of the physically based look), the Earth decks'
instruments, radiators, thrusters, star trackers, cable runs and varied true-colour materials. Every new picture was LOOKED AT
ONLY and the files were built from public references; no picture is in any file. Sizes as above.

| File | Pictures looked at in this pass | Terms |
|---|---|---|
| `starlink-v1.glb` | a photograph of a first-generation craft on show at the California Science Center, by Blervis (<https://commons.wikimedia.org/wiki/File:Starlink_v1.5_satellite_California_Science_Center.jpg>, CC0); the render "Starlink 02" by Wikideas1 (<https://commons.wikimedia.org/wiki/File:Starlink_02.webp>, CC BY 4.0); the Steward Observatory survey (arXiv:2311.14092) for its words on the Earth-side hardware (all read 2026-12-20) | the photograph is CC0 and the render CC BY 4.0; neither is in the file |
| `gps-iif.glb` | NASA's painting "GPS Satellite NASA art-iif" (<https://commons.wikimedia.org/wiki/File:GPS_Satellite_NASA_art-iif.jpg>) (read 2026-12-20) | public domain |
| `gps-iir.glb` | the US government's painting "GPS-IIRM" (<https://commons.wikimedia.org/wiki/File:GPS-IIRM.jpg>) (read 2026-12-20) | public domain |
| `gps-iii.glb` | NASA's photograph of the laser retroreflector arrays for GPS III SV9 and SV10 (<https://commons.wikimedia.org/wiki/File:Laser_Retroflector_Arrays,_for_GPS_III_SV9_and_SV10,_delivered_to_Lockheed_Martin_(070924-X-X1914-0003).jpg>) (read 2026-12-20) | public domain |
| `galileo-foc.glb` | a photograph of the maker's display model of an FOC craft at ILA 2018, by Matti Blume (<https://commons.wikimedia.org/wiki/File:ILA_2018,_Sch%C3%B6nefeld_(1X7A5241).jpg>, CC BY-SA 4.0) (read 2026-12-20) | share-alike: looked at only, not in the file |
| `glonass-k.glb` | photographs of the maker's full-size model at CeBIT 2011 by Jürgen Treutler (<https://commons.wikimedia.org/wiki/File:Russian_Navigation_Spacecraft_Glonass_K1_at_CeBIT.jpg>, CC BY-SA 2.0) and by MKonair (<https://commons.wikimedia.org/wiki/File:Glonass_K_model_at_Cebit_2011_Satellite,_sideview_1.jpg>, CC BY-SA 2.0) (read 2026-12-20) | share-alike: looked at only, not in the file |

### The flat-box third pass (2026-12-21, internal #411 and #79)

`sentinel-2.glb` and `sentinel-3.glb` of section 3b-10, `iceye.glb` and `himawari.glb` were rebuilt in code
(`tools/flatbox-builder/`) the same way as the second pass above: blankets drawn as rumpled, taped sheets in the `foil` role, the
instruments, radiators, antennas, thrusters, star trackers and cable runs, varied true-colour materials. Every new picture was
LOOKED AT ONLY and the files were built from public references; no picture is in any file. Sizes as in their sections.

| File | Pictures looked at in this pass | Terms |
|---|---|---|
| `sentinel-2.glb` | ESA's photograph "Sentinel-2 being put into a vertical position" (<https://commons.wikimedia.org/wiki/File:Sentinel-2_being_put_into_a_vertical_position_(17547861952).jpg>, CC BY-SA 2.0) and Rama's photograph of a display model (<https://commons.wikimedia.org/wiki/File:Sentinel_2-IMG_5873-black.jpg>, CC BY-SA 2.0 fr) (read 2026-12-21) | share-alike: looked at only, not in the file |
| `sentinel-3.glb` | Pline's photograph of a display model (<https://commons.wikimedia.org/wiki/File:Maquette_Sentinel_3_DSC_0047.JPG>, CC BY-SA 4.0) and ESA's render by J. Huart (<https://commons.wikimedia.org/wiki/File:Satellitte_Sentinel_3_inng%C3%A5r_i_GMES-programmet_(Foto-_ESA_-_J._Huart,_2008).jpg>, CC BY 2.0) (read 2026-12-21) | looked at only, not in the file |
| `iceye.glb` | the two renders by Defensie Nederland already named in its row (CC BY-SA 4.0) (read 2026-12-21) | share-alike: looked at only, not in the file |
| `himawari.glb` | JMA's artist's view of Himawari-8 and -9 (<https://www.data.jma.go.jp/mscweb/en/general/img/Himawari89.jpg>) and its labelled sketch (read 2026-12-21) | JMA's website terms: looked at only, not in the file |

### The families' twentieth pass (2026-12-22, forge #174)

Catalogue numbers routed from `site/js/data/familyroutes.js` onto files that draw their design or their kind, and two files for it, both
byte-for-byte copies of this project's own files under names that do not claim another operator or mission, so that craft on the
same bus can wear the shape as the kind of thing (generic).

| File | What | Figures from | Licence |
|---|---|---|---|
| `defiant-bus.glb` | a copy of `hawkeye360-defiant.glb` for craft on SFL's DEFIANT bus that are not HawkEye 360's (JAY-C, -D1, -D2) | as `hawkeye360-defiant.glb`; GCAT (bus, 35 kg; CC BY 4.0) | this repository's |
| `ims2-bus.glb` | a copy of `hysis.glb` for craft on ISRO's IMS-2 bus that are not HySIS (EMISAT) | as `hysis.glb`; GCAT (SSB-2 bus, 436 kg; CC BY 4.0) | this repository's |

### The families' second pass (2026-12-21, forge #174)

Six new files for families of the mid-size list that had no model of their own, built in code (`tools/flatbox-builder/`) from
published facts and the operators' renditions and photographs. Every picture was LOOKED AT ONLY; no picture is in any file. Where no
size is published the row says every size is ours; each card says "shape built from published dimensions and pictures; details
simplified".

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `orbcomm-og1.glb` | ORBCOMM's first generation: a 1 m gold disc, two round panels, a 2.6 m gateway boom | Microwave Journal's description (facts); ORBCOMM's rendering as Gunter's Space Page prints it (<https://space.skyrocket.de/doc_sdat/orbcomm.htm>), looked at only (read 2026-12-21) | the shape is this project's |
| `ion-scv.glb` | D-Orbit's ION Satellite Carrier: an aluminium box, two black cell panels, a dispenser bank, the separation ring | D-Orbit's renditions as eoPortal prints them (<https://www.eoportal.org/other-space-activities/d-orbit>), looked at only (read 2026-12-21) | the shape is this project's |
| `centispace-1.glb` | CentiSpace-1's test satellites on the WN-100 bus: a tall gold box, two short wings | Future Navigation's rendition as Gunter's Space Page prints it (<https://space.skyrocket.de/doc_sdat/centispace-1.htm>), looked at only (read 2026-12-21) | the shape is this project's |
| `centispace-2.glb` | CentiSpace's production satellites: a squat gold box, two long wings, a laser terminal | Future Navigation's rendition as Gunter's Space Page prints it (<https://space.skyrocket.de/doc_sdat/centispace-2.htm>), looked at only (read 2026-12-21) | the shape is this project's |
| `tianqi.glb` | Tianqi's 50 kg series: a gold box with red brackets, a frame box and a green cage, four flat panels | the photograph of Tianqi 11 as Gunter's Space Page prints it (<https://space.skyrocket.de/doc_sdat/tianqi-10.htm>), looked at only (read 2026-12-21) | the shape is this project's |
| `jilin1-shipin.glb` | Jilin-1 Shipin 04 to 08: a blue box with one face of cells, the telescope's broad barrel and a second one | Chang Guang's rendition as Gunter's Space Page prints it (<https://space.skyrocket.de/doc_sdat/jilin-1-shipin-04.htm>), looked at only (read 2026-12-21) | the shape is this project's |

**Credit line:**
`3D model: built by Space Radar from published facts and public references (renditions and photographs by ORBCOMM, D-Orbit, Future Navigation, Guodian Gaoke and Chang Guang, looked at only)`

### The flat-box fourth pass (2026-12-21, internal #411 and #79)

`pace.glb`, `eos-06.glb`, `kompsat-5.glb` and `irnss.glb` were rebuilt in code (`tools/flatbox-builder/`) the same way as the
second and third passes above: blankets drawn as rumpled, taped sheets in the `foil` role, the instruments, radiators, antennas,
thrusters, star trackers and cable runs, varied true-colour materials. Every new picture was LOOKED AT ONLY and the files were
built from public references; no picture is in any file. Sizes as in their sections.

| File | Pictures looked at in this pass | Terms |
|---|---|---|
| `pace.glb` | Goddard's photographs "GSFC 20231031 PACE 030757" (<https://commons.wikimedia.org/wiki/File:GSFC_20231031_PACE_030757.jpg>) and "030766" (<https://commons.wikimedia.org/wiki/File:GSFC_20231031_PACE_030766.jpg>), the photograph of the observatory on its payload adapter (<https://commons.wikimedia.org/wiki/File:PACE_Spacecraft_Processing_-_Mated_to_PAF,_Blankets_Removed_(GSFC_20240126_PACE_001894).jpg>) and NASA's drawing of the Ocean Color Instrument (<https://commons.wikimedia.org/wiki/File:PACE_Spacecraft_Oci_diagram_mar2018_toward.jpg>) (read 2026-12-21) | public domain |
| `eos-06.glb` | ISRO's photograph of the encapsulation (<https://commons.wikimedia.org/wiki/File:PSLV-C54,_EOS-6_(aka_Oceansat-3)_-_Encapsulation_01.webp>), with the render and photograph already in its row (read 2026-12-21) | GODL-India |
| `kompsat-5.glb` | the three pictures already in its row: KARI's painting (KOGL Type 1), ImpMK's photograph of the structural-thermal model (CC0) and Hunini's photograph of the Jeju model (CC BY-SA 3.0, looked at only) (read 2026-12-21) | as listed |
| `irnss.glb` | ISRO's drawing already in its row (GODL-India) (read 2026-12-21) | GODL-India |

### The families' first pass (2026-12-21, forge #174)

Four new files for four families of the mid-size list that had no model of their own, built in code (`tools/flatbox-builder/`)
from published sizes and public references. Every picture was LOOKED AT ONLY; no picture is in any file. Each row in
`registry/models.yaml` gives every number, where it was read and what is ours; each card says "shape built from published
dimensions and pictures; details simplified".

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `hawkeye360-defiant.glb` | HawkEye 360 clusters 2 to 16 on SFL's DEFIANT bus: a 0.32 x 0.32 x 0.40 m box, two hinged cell panels, a big round patch antenna, a long whip | SFL's DEFIANT data sheet (NASA Rapid IV catalogue, facts); SFL's and HawkEye 360's renderings (<https://sflmissions.com/wp-content/uploads/hawkeye360Constellation.webp>, <https://www.eoportal.org/satellite-missions/hawkeye-360>), looked at only (read 2026-12-21) | the shape is this project's |
| `grus-1.glb` | Axelspace's GRUS-1: a 600 x 600 x 800 mm aluminium box with cells on its four long faces and a black funnel | Axelspace's GRUS-1 mission sheet (<https://www.axelspace.com/assets/pdf/missions/grus1_en.pdf>, facts; its photograph looked at only) (read 2026-12-21) | the shape is this project's |
| `grus-3.glb` | Axelspace's GRUS-3 and GRUS-3α: a 960 x 780 x 1 260 mm box of the same kind | Axelspace's GRUS-3 and GRUS-3α sheets (<https://www.axelspace.com/assets/pdf/missions/grus-3_en.pdf>, <https://www.axelspace.com/assets/pdf/missions/grus-3%CE%B1_en.pdf>) and eoPortal's pictures (<https://www.eoportal.org/satellite-missions/grus-3>), looked at only (read 2026-12-21) | the shape is this project's |
| `orbcomm-og2.glb` | ORBCOMM Generation 2: a gold-foil body with a white radiator, one wing of three panels, a 3.2 m open lattice antenna boom | Wikipedia's OG2 infobox (facts); SNC's rendering as Gunter's Space Page prints it (<https://space.skyrocket.de/doc_sdat/orbcomm-2.htm>), looked at only (read 2026-12-21) | the shape is this project's |

**Credit line:**
`3D model: built by Space Radar from published dimensions (SFL's DEFIANT data sheet; Axelspace's mission sheets; ORBCOMM OG2's published mass and power); layout read from renderings and photographs that were looked at only (SFL, HawkEye 360, Axelspace, SNC)`

### The mega-constellations, first file: Amazon Leo (2026-12-21, internal #75, #886)

One new file for the 427 production satellites of Amazon Leo (Project Kuiper), built in code (`tools/flatbox-builder/kuiper.py`).
Amazon publishes no size and no picture of a deployed craft, so the file is built from Amazon's own renders of the stowed
satellites and the deployed layout a published brightness study drew from Amazon's images and videos; every size is ours.
Every picture was LOOKED AT ONLY; no picture is in any file. The card says "shape built from published dimensions and the
maker’s renders; details estimated".

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `kuiper.glb` | Amazon Leo's production satellite: a trapezoidal chassis with bright metal sides, three light tiled antenna panels unfolded into one Earth face, units and laser terminals on the sky face, one array of seven panels on a mast | Amazon's renders of the stacks on their dispensers (<https://www.aboutamazon.com/news/innovation-at-amazon/project-kuiper-satellite-rocket-launch-progress-updates>, <https://www.aboutamazon.com/news/innovation-at-amazon/project-kuiper-florida-satellite-facility>), looked at only; the layout in Figure 4 of Mallama, Cole and others, arXiv:2601.07708 (read); eoPortal's Project Kuiper page (words) (read 2026-12-21) | the shape is this project's |

**Credit line:**
`3D model: built by Space Radar from Amazon's renders of the stowed satellite and the deployed layout drawn in a published brightness study (built from public references); every size is ours`
### The families' eighth pass (2026-12-22, forge #174)

Six new files for four families that had no model, built in code (`tools/flatbox-builder/`) from published masses and the renditions
Gunter's Space Page prints. No dimensions are published, so every size is ours; each row in `registry/models.yaml` says so.
Every picture was LOOKED AT ONLY; no picture is in any file. They are routed by catalogue number from `site/js/data/familyroutes.js`.

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `co3d.glb` | CO3D 1 to 4 (Airbus): a box in black blanket, a cell face, a round aperture, two long dark panels | Airbus's rendition as Gunter's Space Page prints it (<https://space.skyrocket.de/doc_sdat/co3d.htm>), looked at only; about 300 kg | all rights reserved; looked at only |
| `dmc3.glb` | DMC3-FM1 to FM3 (SSTL, TripleSat): a six-sided bus with cells, the telescope's barrel in gold blanket | SSTL's rendition as Gunter's Space Page prints it (<https://space.skyrocket.de/doc_sdat/uk-dmc-3.htm>), looked at only; 447 kg | all rights reserved; looked at only |
| `cas500-1.glb` | CAS500-1 and -2 (KARI): a gold box, four white-backed panels, the imager's black barrel | KARI's rendition as Gunter's Space Page prints it (<https://space.skyrocket.de/doc_sdat/cas500-1.htm>), looked at only; about 500 kg | all rights reserved; looked at only |
| `cas500-3.glb` | CAS500-3 (KARI): the same bus, a black payload box with two apertures | KARI's rendition as Gunter's Space Page prints it (<https://space.skyrocket.de/doc_sdat/cas500-3.htm>), looked at only | all rights reserved; looked at only |
| `cas500-4.glb` | CAS500-4 (KARI): the same bus, a larger black payload box with one aperture | KARI's rendition as Gunter's Space Page prints it (<https://space.skyrocket.de/doc_sdat/cas500-4.htm>), looked at only | all rights reserved; looked at only |
| `blacksky-gen3.glb` | BlackSky Global 31 onward: a pale box, a gold sky end, the barrel in silver blanket, a hinged panel | BlackSky's rendition as Gunter's Space Page prints it (<https://space.skyrocket.de/doc_sdat/blacksky-global-g3.htm>), looked at only; 138 kg | all rights reserved; looked at only |

**Credit line:**
`3D model: built by Space Radar from public references (pictures as Gunter's Space Page prints them, looked at only; published masses)`
### The families' eleventh pass (2026-12-22, forge #174)

Illustrative forms (made 'form', generic) for craft with no usable picture, built in code (`tools/flatbox-builder/`) at the size GCAT
publishes; the parts are ours. Routed by catalogue number from `site/js/data/familyroutes.js`.

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `jilin1-gxa.glb` | an illustrative form of Jilin-1 Optical-A (CGSTL, 2015): a box at GCAT's size with cells and a telescope; not photo-matched | GCAT (J. McDowell, CC BY 4.0: 420 kg, 2.0 x 1.5 m); Wikipedia (Jilin-1) | facts |
| `jilin1-gf07.glb` | an illustrative form of the Jilin-1 Gaofen-07 satellites (CGSTL, 2026): a box at GCAT's size with cells and a camera; not photo-matched | GCAT (J. McDowell, CC BY 4.0: GF07A/B/C, 50 kg, 1.5 x 1.0 m) | facts |

### The families' tenth pass (2026-12-22, forge #174)

New files for craft that had no model of their own, built in code (`tools/flatbox-builder/`) from published figures; the makers' renders
and photographs were LOOKED AT ONLY for the layout, and no picture is in any file. Routed by catalogue number from
`site/js/data/familyroutes.js`.

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `prisma.glb` | PRISMA (ASI; OHB Italia): a long silver box, the instrument housing with its slanted front, one rigid panel on struts; only the overall size is published, so the details are estimated | Wikipedia <https://en.wikipedia.org/wiki/PRISMA_(spacecraft)> (830 kg; 1.75 x 1.54 x 3.4 m); ASI's render <https://www.asi.it/en/earth-science/prisma/>, looked at only | figures: facts; render all rights reserved, ASI, looked at only |
| `gosat-2.glb` | GOSAT-2 "IBUKI-2" (JAXA; Mitsubishi Electric): a long gold-blanket body, the FTS-2's box with its white mirror housing, two wings of three panels; built to JAXA's published size | JAXA <https://global.jaxa.jp/projects/sat/gosat2/> (1,800 kg; 5.3 x 2.0 x 2.8 m stowed, 16.5 m across; its renders looked at only) | figures: facts; renders all rights reserved, JAXA, looked at only |
| `kompsat-2.glb` | KOMPSAT-2 "Arirang-2" (KARI; EADS Astrium): a six-sided gold-framed body with cells on its faces, two wings of three panels, the camera at the Earth end; built to Wikipedia's published size | Wikipedia <https://en.wikipedia.org/wiki/KOMPSAT-2> (800 kg; 1.85 x 2.6 m, 6.8 m deployed); KARI's rendering on Wikimedia Commons (File:G_SA_KOMPSAT-2_01.jpg), looked at only | figures: facts; rendering KOGL Type 1, KARI, looked at only |
| `saral.glb` | SARAL (ISRO, CNES; IMS-2 bus): a gold-blanket box, AltiKa's tilted reflector, two wings; NO SIZE IS PUBLISHED, so every size is scaled by eye and the details are estimated | ISRO <https://www.isro.gov.in/SARAL.html> (407 kg); ISRO's PSLV-C20 gallery photographs, looked at only | figures: facts; photographs all rights reserved, ISRO, looked at only |
| `scatsat-1.glb` | SCATSAT-1 (ISRO; IMS-2 bus): the same box, the scatterometer's dark reflector on its spinning drive; NO SIZE IS PUBLISHED, so every size is scaled by eye and the details are estimated | ISRO <https://www.isro.gov.in/SCATSAT_1.html> (371 kg); ISRO's PSLV-C35 gallery photographs, looked at only | figures: facts; photographs all rights reserved, ISRO, looked at only |
| `hysis.glb` | HySIS (ISRO; IMS-2 bus): the same box in gold and copper blanket, the imager's two camera blocks; NO SIZE IS PUBLISHED, so every size is scaled by eye and the details are estimated | ISRO <https://www.isro.gov.in/HysIS.html> (about 380 kg); ISRO's PSLV-C43 gallery photographs, looked at only | figures: facts; photographs all rights reserved, ISRO, looked at only |
| `eos-04.glb` | EOS-04 (ISRO): a gold-blanket box, the SAR's three 2 m panels in a row, two wings; the antenna is built to its published 6 x 2 m, the body and wings scaled by eye, details estimated | Wikipedia <https://en.wikipedia.org/wiki/EOS-04> (1,710 kg; SAR 6 x 2 m); ISRO's drawing in its PSLV-C52 gallery, looked at only | figures: facts; drawing all rights reserved, ISRO, looked at only |
| `oceansat-2.glb` | Oceansat-2 (ISRO): a tall gold-blanket box, the scatterometer's reflector, the colour monitor's cameras, two wings; NO SIZE IS PUBLISHED, so every size is scaled by eye and the details are estimated | ISRO <https://www.isro.gov.in/Oceansat_2.html> (960 kg; 15 sq m of panels); ISRO's PSLV-C14 gallery photograph, looked at only | figures: facts; photograph all rights reserved, ISRO, looked at only |
| `cartosat-1.glb` | Cartosat-1 (IRS-P5; ISRO): a tall gold-blanket box, the twin PAN cameras leaning fore and aft, two wings; NO SIZE IS PUBLISHED, so every size is scaled by eye and the details are estimated | ISRO <https://www.isro.gov.in/CARTOSAT_1.html> (1,560 kg; 15 sq m array); the photographs and render in ISRO's PSLV-C6 brochure, looked at only | figures: facts; pictures all rights reserved, ISRO, looked at only |
| `firesat.glb` | FireSat (Muon Space for Earth Fire Alliance; Condor-M): a dark box, the infrared imager's gold block and teal lens, two wings of four panels; NO SIZE IS PUBLISHED, so every size is scaled by eye and the details are estimated | Muon Space <https://www.muonspace.com/muon-space-deploys-first-three-operational-firesat-satellites-for-earth-fire-alliance/>; its Condor-M render <https://www.muonspace.com/spacecraft/>, looked at only | facts; render all rights reserved, Muon Space, looked at only |
| `vindler.glb` | Vindlér 2.0 (SNC; built by Muon Space on Condor-M): the same bus in silver-white with red radio antennas; NO SIZE IS PUBLISHED, so every size is scaled by eye and the details are estimated | Muon Space <https://www.muonspace.com/vindler-launch/> (its clean-room photograph, looked at only); its Condor-M render, looked at only | facts; pictures all rights reserved, Muon Space, looked at only |
| `muon-sat.glb` | an illustrative form of a Muon Space satellite (MuSat-2, VanZyl-2): firesat.glb's Condor-M bus with a generic instrument; not photo-matched | GCAT (J. McDowell, CC BY 4.0: maker and bus Muon, 67 and 130 kg); Muon's Condor-M render, looked at only | facts; render all rights reserved, Muon Space, looked at only |
### The families' nineteenth pass (2026-12-22, forge #174)

Two new files for craft that had no model of their own, built in code (`tools/flatbox-builder/`); routed by catalogue number from
`site/js/data/familyroutes.js`. Both are illustrative forms (made 'form', generic: their cards say so). For FLEX no size is
published, so it is laid out after ESA's rendering, LOOKED AT ONLY; no picture is in any file. For SpaceEye-T1 no picture
from a source this project may use was found, so it is drawn at GCAT's size. The same pass routes four more numbers onto files that
draw their designs: PELICAN-12 onto `planet-pelican.glb`, TANAGER-2 onto `tanager1.glb`, and NUSAT-56, -57 and -64 and TSAT-1A onto
`satellogic-newsat.glb`.

| File | What | Figures from | Licence |
|---|---|---|---|
| `flex.glb` | an illustrative form of FLEX | Wikipedia's FLEX (satellite) (425 kg, Myriade bus); ESA's rendering on Wikimedia Commons (CC BY-SA 3.0 IGO), looked at only | this repository's |
| `spaceeyet.glb` | an illustrative form of SpaceEye-T1 | GCAT (700 kg, 3.5 m, 1.5 m, 8.0 m span; CC BY 4.0) | this repository's |

### The families' eighteenth pass (2026-12-22, forge #174)

Six new files for craft that had no model of their own, built in code (`tools/flatbox-builder/`); routed by catalogue number from
`site/js/data/familyroutes.js`. GeoEye-1 is built from its data sheet's figures with the data sheet's renderings LOOKED AT ONLY; no
picture is in any file. For Sapphire, STSAT-3, LAPAN-A3, the Flying Laptop and FORMOSAT-7R no picture from a source this project may
use was found, so they are illustrative forms at GCAT's size (made 'form', generic: their cards say so).

| File | What | Figures from | Licence |
|---|---|---|---|
| `geoeye1.glb` | GeoEye-1: a hexagonal silver housing round the telescope, a gold-blanket body, two wings | the GeoEye-1 data sheet (4186 lb, 4.34 m); GCAT (2.7 m, 5.0 m span; CC BY 4.0); the data sheet's renderings, looked at only | this repository's |
| `sapphire.glb` | an illustrative form of Sapphire | GCAT (148 kg, 0.5 m; CC BY 4.0) | this repository's |
| `stsat3.glb` | an illustrative form of STSAT-3 | GCAT (170 kg, 0.9 m, 0.6 m, 1.8 m span; CC BY 4.0) | this repository's |
| `lapana3.glb` | an illustrative form of LAPAN-A3 | GCAT (120 kg, 0.5 m; CC BY 4.0) | this repository's |
| `flp.glb` | an illustrative form of the Flying Laptop | GCAT (120 kg, 0.6 m, 2.1 m span; CC BY 4.0) | this repository's |
| `formosat7r.glb` | an illustrative form of FORMOSAT-7R / TRITON | GCAT (241 kg, 1.3 m, 1.0 m, 3.5 m span; CC BY 4.0) | this repository's |

### The families' seventeenth pass (2026-12-22, forge #174)

One new file for a craft that had no model of its own, built in code (`tools/flatbox-builder/`) from GCAT's size, with MBRSC's
rendering LOOKED AT ONLY for the layout; no picture is in the file. Routed by catalogue number from `site/js/data/familyroutes.js`.

| File | What | Figures from | Licence |
|---|---|---|---|
| `mbzsat.glb` | MBRSC's MBZ-SAT: a tall gold-blanket body, a hexagonal deck, four two-panel wings in an X | GCAT (750 kg, 3.0 m across, 5.0 m span; CC BY 4.0); MBRSC's rendering, looked at only | this repository's |

### The families' sixteenth pass (2026-12-22, forge #174)

Two new files for craft that had no model of their own, built in code (`tools/flatbox-builder/`) from GCAT's sizes, with the
pictures below LOOKED AT ONLY for the layout; no picture is in any file. Routed by catalogue number from `site/js/data/familyroutes.js`.

| File | What | Figures from | Licence |
|---|---|---|---|
| `formosat8a.glb` | TASA's FORMOSAT-8A: a gold box, a ring round the telescope's opening, two flat wings | GCAT (380 kg, 1.6 m, 1.2 m, 4.4 m span; CC BY 4.0); a picture of the spacecraft model by Tiouraren on Wikimedia Commons (CC BY-SA 4.0), looked at only | this repository's |
| `vrss1.glb` | ABAE's VRSS-1: a gold box, rod antennas, a camera ring, a wing of three panels each side | GCAT (880 kg, 1.9 m, 1.5 m, 4.0 m span; CC BY 4.0); a photograph of a display model by Cristóbal Alvarado Minic on Wikimedia Commons (CC BY 2.0), looked at only | this repository's |

### The families' fifteenth pass (2026-12-22, forge #174)

Four new files for craft that had no model of their own, built in code (`tools/flatbox-builder/`); routed by catalogue number from
`site/js/data/familyroutes.js`. Etihad-SAT is built from GCAT's size with MBRSC's photographs LOOKED AT ONLY; no picture is in any file.
For PakTES-1A, KazSTSat and ESEO no picture from a source this project may use could be reached, so they are illustrative forms at
GCAT's size (made 'form', generic: their cards say so).

| File | What | Figures from | Licence |
|---|---|---|---|
| `etihadsat.glb` | MBRSC's Etihad-SAT: a 5 m radar antenna, the bus behind it in copper-coloured blanket, one panel on a post | GCAT (220 kg, 1.0 m, 5.0 m span; CC BY 4.0); MBRSC's photographs, looked at only | this repository's |
| `paktes1a.glb` | an illustrative form of PakTES-1A: a gold-blanket box, an imager's barrel, a panel each side | GCAT (285 kg, 1.5 m, 1.9 m, 4.0 m span; CC BY 4.0) | this repository's |
| `kazstsat.glb` | an illustrative form of KazSTSat: a 0.5 m box with cells on its sides | GCAT (110 kg, 0.5 m; CC BY 4.0); SSTL's page (105 kg) | this repository's |
| `eseo.glb` | an illustrative form of ESEO: a box with cells on its sides and four whips | GCAT (120 kg, 0.7 x 0.6 x 0.6 m; CC BY 4.0) | this repository's |

### The families' fourteenth pass (2026-12-22, forge #174)

Two new files for craft that had no model of their own, built in code (`tools/flatbox-builder/`) from published sizes, with the
pictures below LOOKED AT ONLY for the layout; no picture is in any file. Routed by catalogue number from `site/js/data/familyroutes.js`.

| File | What | Figures from | Licence |
|---|---|---|---|
| `eucropis.glb` | DLR's Eu:CROPIS: a silver cylinder, a brushed end plate, four square panels in its plane | Wikipedia (1.0 m by 1.13 m, 2.88 m across, 250 kg); DLR's rendering on Wikimedia Commons (CC BY 3.0), looked at only | this repository's |
| `tanager1.glb` | Planet's Tanager-1: a tall box in silver blanket, five panels in one plane, the spectrometer at the Earth end | GCAT (2.3 m, 0.6 m, 3.0 m span; CC BY 4.0); Planet's photographs, looked at only | this repository's |
| `tds1.glb` | SSTL's TechDemoSat-1: a silver-framed box with side cells, a gold sky deck, the spiral GNSS-R antenna, a blanketed beam | GCAT (1.0 m by 1.0 m; CC BY 4.0); SSTL's photograph, looked at only | this repository's |

### The families' thirteenth pass (2026-12-22, forge #174)

Two new files for craft that had no model of their own, built in code (`tools/flatbox-builder/`) from published sizes, with the
renderings below LOOKED AT ONLY for the layout; no picture is in any file. EDDA-1 (GCAT: Planet's Pelican bus) wears `planet-pelican.glb`.
Routed by catalogue number from `site/js/data/familyroutes.js`.

| File | What | Figures from | Licence |
|---|---|---|---|
| `aws.glb` | ESA's Arctic Weather Satellite (OHB Sweden, InnoSat): a gold-blanket box, the radiometer's stepped housing and drum, one two-panel wing | Wikipedia (120 kg); GCAT (CC BY 4.0); ESA's rendering on Wikimedia Commons (CC BY-SA 3.0 IGO), looked at only | figures: facts; the shape is ours |
| `formosat5.glb` | NSPO's FORMOSAT-5: a gold-blanket octagonal prism, a dark rim at the Earth end, two square panels | Wikipedia (2.8 m by 1.6 m, 475 kg); GCAT (4.5 m span; CC BY 4.0); an artist's concept by Y.-C. Tsai on Wikimedia Commons (CC BY-SA 4.0), looked at only | figures: facts; the shape is ours |

### The families' twelfth pass (2026-12-22, forge #174)

Two new files for ISRO craft that had no model of their own, built in code (`tools/flatbox-builder/`) at the sizes GCAT publishes, with
ISRO's photographs and drawing LOOKED AT ONLY for the layout; no picture is in any file. Routed by catalogue number from
`site/js/data/familyroutes.js`.

| File | What | Figures from | Licence |
|---|---|---|---|
| `xposat.glb` | XPoSat (ISRO, IMS-2): a gold-blanket box, two one-panel wings, POLIX and XSPECT on the sky deck | GCAT (469 kg, 4.0 m span; CC BY 4.0); ISRO's XPoSat page and gallery photograph <https://www.isro.gov.in/XpoSat_Gallery.html>, looked at only | figures: facts; the shape is ours |
| `eos08.glb` | EOS-08 (ISRO, IMS-1): a copper-blanket box, the EOIR camera and GNSS-R antenna on its deck, two three-panel wings | GCAT (176 kg, 0.6 m box, 3.0 m span; CC BY 4.0); ISRO's EOS-08 page, drawing and photographs <https://www.isro.gov.in/EOS-08_Mission.html>, looked at only | figures: facts; the shape is ours |

### The families' ninth pass (2026-12-22, forge #174)

Thirteen new files for fifteen craft (one, THEOS, an illustrative form) that had no model of their own, built in code (`tools/flatbox-builder/`, the shared parts in
`satreci.py`) from figures Wikipedia and MBRSC publish (THEOS-2's photographs are Airbus's and TeLEOS-2's render ISRO's, looked at only). Two CAD renderings on Wikimedia Commons (CC BY-SA 3.0), a photograph of a full-size model there (CC BY-SA 4.0) and MBRSC's own
rendition were LOOKED AT ONLY for the layout; no picture is in any file. Routed by catalogue number from `site/js/data/familyroutes.js`.

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `si-300.glb` | DubaiSat-2 and Deimos-2 (Satrec SI-300): a six-sided silver body, four panels, the camera on struts with a baffle plate | Wikipedia (DubaiSat-2, Deimos-2): about 300 kg, 1,500 x 1,950 mm, four panels; EIAST's rendering <https://commons.wikimedia.org/wiki/File:DubaiSat-2.jpg>, looked at only | figures: facts; rendering CC BY-SA 3.0, Emirates Institution for Advanced Science and Technology, not copied |
| `dubaisat-1.glb` | DubaiSat-1 (Satrec SI-200): a six-sided silver body, three panels, a short camera | Wikipedia (DubaiSat-1): 190 kg, 1,200 x 1,200 mm, three panels; MBRSC's rendering <https://commons.wikimedia.org/wiki/File:DubaiSat-1.jpg>, looked at only | figures: facts; rendering CC BY-SA 3.0, Mohammed Bin Rashid Space Centre, not copied |
| `gokturk-2.glb` | Göktürk-2 (TÜBİTAK UZAY and TUSAŞ): a six-sided copper-blanket body, three black panels, the short wide camera barrel | Wikipedia (Göktürk-2): 400 kg, three panels; a photograph of a full-size model at IDEF 2015 <https://commons.wikimedia.org/wiki/File:TaiIDEF2015_(8).JPG>, looked at only | figures: facts; photograph CC BY-SA 4.0, CeeGee, not copied |
| `theos-2.glb` | THEOS-2 (GISTDA, Airbus AstroBus-S): a copper-blanket box, the round aperture, two panels | Wikipedia (THEOS-2): 1.2 m x 1.2 m x 1.8 m, about 455 kg; Airbus's press photographs <https://www.airbus.com/en/newsroom/press-releases/2023-10-theos-2-airbus-built-satellite-for-thailand-successfully-launched>, looked at only | figures: facts; photographs all rights reserved, Airbus, looked at only |
| `teleos-2.glb` | TeLEOS-2 (ST Engineering): a long gold-blanket box, a 3 m dish reflector, two zig-zag wings; NO SIZE IS PUBLISHED, so every size is ours | ISRO's PSLV-C55 brochure <https://www.isro.gov.in/media_isro/pdf/Missions/PSLVC55/PSLVC55TeLEOS.pdf> (741 kg; its render looked at only); ST Engineering's launch release (about 750 kg) | figures: facts; render all rights reserved, ISRO, looked at only |
| `perusat-1.glb` | PerúSAT-1 (CONIDA, Airbus AstroBus-S): a gold-over-silver blanket box, two panels, the imager; NO SIZE IS PUBLISHED, so every size is ours | Airbus's PerúSAT page <https://www.airbus.com/en/products-services/space/earth-observation/earth-observation-systems/perusat> (its render looked at only) and launch release (about 430 kg) | figures: facts; render all rights reserved, Airbus, looked at only |
| `kazeosat-1.glb` | KazEOSat-1 (Airbus AstroSat-250): a six-sided gold-blanket body, three panels on struts, the telescope and a small dish; NO SIZE IS PUBLISHED, so every size is ours | Airport Technology <https://www.airport-technology.com/projects/kazeosat-1-earth-observation-satellite/> (918 kg, 1.2 kW fixed array; Airbus's rendition looked at only) | figures: facts; rendition all rights reserved, Airbus, looked at only |
| `nigeriasat-2.glb` | NigeriaSat-2 (SSTL-300): a six-sided wingless body with cells on every side, the imager's aperture on a silver deck; NO SIZE IS PUBLISHED, so the size is scaled by eye from SSTL's photograph | SSTL <https://www.sstl.co.uk/space-portfolio/launched-missions/2010-2019/nigeriasat-2-launched-2011> (270 kg; its photograph looked at only) | figures: facts; photograph all rights reserved, SSTL, looked at only |
| `kazeosat-2.glb` | KazEOSat-2 (SSTL): a wingless box with body-mounted cells, two gold-wrapped cameras canted apart; NO SIZE IS PUBLISHED, so the size is scaled by eye from SSTL's photograph | SSTL <https://www.sstl.co.uk/space-portfolio/launched-missions/2010-2019/kazeosat-2-launched-2014> (180 kg; its photograph looked at only) | figures: facts; photograph all rights reserved, SSTL, looked at only |
| `pleiades-neo.glb` | Pléiades Neo 3 and 4 (Airbus): a gold-blanket box, the telescope's barrel, two octagonal fan wings; NO SIZE IS PUBLISHED, so every size is scaled by eye and the details are estimated | Airbus <https://www.airbus.com/en/newsroom/press-releases/2021-03-pleiades-neo-satellites-arrive-in-kourou-for-launch> (figures; its render and photographs looked at only) | figures: facts; render and photographs all rights reserved, Airbus, looked at only |
| `enmap.glb` | EnMAP (DLR; OHB): a long gold-blanket box under one body-fixed solar generator, the launch adapter ring on an end, the telescope assembly underneath; built to DLR's published 3.0 x 2.0 x 1.7 m | DLR <https://www.dlr.de/en/research-and-transfer/projects-and-missions/enmap/facts-and-figures> (figures; OHB's photograph and DLR's render looked at only) | figures: facts; photograph and render all rights reserved, OHB and DLR, looked at only |
| `theos.glb` | THEOS (GISTDA, EADS Astrium): an ILLUSTRATIVE FORM, a gold-blanket box at the published size, one two-panel wing, a telescope barrel | Wikipedia (THEOS (satellite)): 2.1 m x 2.1 m x 2.4 m, 715 kg; no picture was available | figures: facts; the shape is ours |
| `khalifasat.glb` | KhalifaSat (MBRSC): a six-sided gold-brown body, four blue panels spread flat, the camera in a sun shade | MBRSC (<https://www.mbrsc.ae/satellites>): 330 kg, 1.5 m x 2 m; MBRSC's rendition, looked at only | figures: facts; rendition all rights reserved, looked at only |

**Credit line:**
`3D model: built by Space Radar from public references (Wikipedia; MBRSC; renderings on Wikimedia Commons, looked at only)`

### The families' third pass (2026-12-21, forge #174)

Nine new files for SuperView Neo, PIESAT and the Jilin-1 Gaofen and Kuanfu families, built in code (`tools/flatbox-builder/`) from
published masses and the operators' renditions. No dimensions are published for any of them, so every size is ours; each row in
`registry/models.yaml` says so. Every picture was LOOKED AT ONLY; no picture is in any file. Each card says "shape built from
published dimensions and pictures; details simplified".

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `superview-neo1.glb` | China Siwei's SuperView Neo-1: a gold box, the telescope's gold barrel, two wings of two dark panels on struts | CAST's rendition as Gunter's Space Page prints it (<https://space.skyrocket.de/doc_sdat/siwei-gaojing-1.htm>), looked at only; 540 kg | ours; facts quoted |
| `superview-neo2.glb` | SuperView Neo-2, the radar craft: a long gold box on a flat radar antenna, one panel out of each end | CAST's rendition (<https://space.skyrocket.de/doc_sdat/siwei-gaojing-2.htm>), looked at only | ours; facts quoted |
| `superview-neo3.glb` | SuperView Neo-3: a gold box with the telescope's black hood, one wing of three panels on a truss | CAST's rendition (<https://space.skyrocket.de/doc_sdat/siwei-gaojing-3.htm>), looked at only | ours; facts quoted |
| `piesat-1a.glb` | PIESAT (Hongtu-1) master: a speckled box on a long X-band radar antenna, three panels a wing | GalaxySpace's rendition (<https://space.skyrocket.de/doc_sdat/piesat-1a.htm>), looked at only; about 320 kg | ours; facts quoted |
| `piesat-1b.glb` | PIESAT auxiliary craft: as the master, two panels a wing | GalaxySpace's rendition (<https://space.skyrocket.de/doc_sdat/piesat-1b.htm>), looked at only; about 270 kg | ours; facts quoted |
| `jilin1-gf03.glb` | Jilin-1 Gaofen-03 (3A and the 03D series): a gold-foil body, one panel on its face and one hinged out beside it | Chang Guang's rendition (<https://space.skyrocket.de/doc_sdat/jilin-1-gaofen-03a.htm>), looked at only; 42 kg | ours; facts quoted |
| `jilin1-gf02.glb` | Jilin-1 Gaofen-02: a tall gold body, a raised ring on the top deck, one long panel a side | Chang Guang's rendition (<https://space.skyrocket.de/doc_sdat/jilin-1-gaofen-02a.htm>), looked at only; 230 kg | ours; facts quoted |
| `jilin1-kuanfu01.glb` | Jilin-1 Kuanfu-01: a gold wedge body, a white band, four panels in an X round the top deck | Chang Guang's rendition (<https://space.skyrocket.de/doc_sdat/jilin-1-kuanfu-01.htm>), looked at only; about 1 250 kg | ours; facts quoted |
| `jilin1-kuanfu02.glb` | Jilin-1 Kuanfu-02A and 02B: a yellow body, a white top block, two flat wings of two panels | Chang Guang's rendition (<https://space.skyrocket.de/doc_sdat/jilin-1-kuanfu-02.htm>), looked at only; about 230 kg | ours; facts quoted |

**Credit line:**
`3D model: built by Space Radar from public references (the operators' renditions, looked at only; published masses)`
### The families' fourth pass (2026-12-21, forge #174)

Seven new files for the Gaofen (CHEOS) generations, built in code (`tools/flatbox-builder/`) from published masses and the renditions
Gunter's Space Page prints. No dimensions are published for any of them, so every size is ours; each row in `registry/models.yaml`
says so. Every picture was LOOKED AT ONLY; no picture is in any file.

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `gaofen-1b.glb` | Gaofen 1-02 to 04: a gold box, two black camera barrels, two wings of three panels | the rendition as Gunter's Space Page prints it (<https://space.skyrocket.de/doc_sdat/gf-1-02.htm>), looked at only; 805 kg | ours; facts quoted |
| `gaofen-5.glb` | Gaofen 5 and 5-02: a box crowded with instruments, one wing of four panels on a truss | the rendition as Gunter's Space Page prints it (<https://space.skyrocket.de/doc_sdat/gf-5.htm>), looked at only; 2 700 kg | ours; facts quoted |
| `gaofen-7.glb` | Gaofen 7: a big yellow-gold box, a camera module with two lenses, two wings of four dark panels | the rendition as Gunter's Space Page prints it (<https://space.skyrocket.de/doc_sdat/gf-7.htm>), looked at only; 2 400 kg | ours; facts quoted |
| `gaofen-9.glb` | Gaofen 9: a long pale-gold body, a white shroud ring, three single wings | the rendition as Gunter's Space Page prints it (<https://space.skyrocket.de/doc_sdat/gf-9.htm>), looked at only; about 1 700 kg | ours; facts quoted |
| `gaofen-11.glb` | Gaofen 11: a long grey column under a wider box, two square panels | the rendition as Gunter's Space Page prints it (<https://space.skyrocket.de/doc_sdat/gf-11.htm>), looked at only; 3 000 kg | ours; facts quoted |
| `gaofen-13.glb` | Gaofen 13 (geostationary): a long orange-gold octagonal column, two wings | the rendition as Gunter's Space Page prints it (<https://space.skyrocket.de/doc_sdat/gf-13.htm>), looked at only; 4 600 kg | ours; facts quoted |
| `gaofen-14.glb` | Gaofen 14: a gold octagonal column, four lenses, two long wings | the rendition as Gunter's Space Page prints it (<https://space.skyrocket.de/doc_sdat/gf-14.htm>), looked at only; about 6 500 kg | ours; facts quoted |

**Credit line:**
`3D model: built by Space Radar from public references (renditions as Gunter's Space Page prints them, looked at only; published masses)`
### The families' fifth pass (2026-12-21, forge #174)

Five new files for the Gaofen craft that fly one of a kind, built in code (`tools/flatbox-builder/`) from published masses and the
renditions, broadcast frames and one engineering drawing Gunter's Space Page prints. No dimensions are published, so every size is
ours; each row in `registry/models.yaml` says so. Every picture was LOOKED AT ONLY; no picture is in any file.

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `gaofen-2.glb` | Gaofen 2: a tall gold box, two camera barrels, four legs, two wings of two panels | the picture as Gunter's Space Page prints it (<https://space.skyrocket.de/doc_sdat/gf-2.htm>), looked at only; 2 100 kg | ours; facts quoted |
| `gaofen-4.glb` | Gaofen 4 (geostationary): a box in blue blanket, a long yellow-green telescope barrel, two wings of two panels | the picture as Gunter's Space Page prints it (<https://space.skyrocket.de/doc_sdat/gf-4.htm>), looked at only; 4 600 kg | ours; facts quoted |
| `gaofen-6.glb` | Gaofen 6: a gold box, a camera housing on the deck, two wings of three panels (from an engineering drawing; colours ours) | the picture as Gunter's Space Page prints it (<https://space.skyrocket.de/doc_sdat/gf-6.htm>), looked at only; 1 064 kg | ours; facts quoted |
| `gaofen-8.glb` | Gaofen 8: a yellow box, a grey telescope housing, a red-brown dish, two wings of three panels | the picture as Gunter's Space Page prints it (<https://space.skyrocket.de/doc_sdat/gf-8.htm>), looked at only; about 2 400 kg | ours; facts quoted |
| `gaofen-dm.glb` | Gaofen Duomo: a yellow-green box of units on a grey drum with three legs, two wings of three panels | the picture as Gunter's Space Page prints it (<https://space.skyrocket.de/doc_sdat/gf-dm.htm>), looked at only; about 2 400 kg | ours; facts quoted |
### The families' sixth pass (2026-12-21, forge #174)

Five new files for the single craft of the families that the earlier passes left out because they look different, built in code
(`tools/flatbox-builder/`) from published masses and the pictures Gunter's Space Page prints. No dimensions are published, so every
size is ours; each row in `registry/models.yaml` says so. Every picture was LOOKED AT ONLY; no picture is in any file.

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `superview-1.glb` | SuperView-1 03: a yellow-gold box, a black camera barrel, a white dome, two wings of two panels | CAST's rendition as Gunter's Space Page prints it (<https://space.skyrocket.de/doc_sdat/gaojing-1.htm>), looked at only; 560 kg | ours; facts quoted |
| `jilin1-shipin03.glb` | Jilin-1 Shipin-03: a white box, a face of cells with a narrow panel out each side, a ribbed camera barrel, a red dish | Chang Guang's rendition as Gunter's Space Page prints it (<https://space.skyrocket.de/doc_sdat/jilin-1-shipin-03.htm>), looked at only; 165 kg | ours; facts quoted |
| `jilin1-guangpu.glb` | Jilin-1 Guangpu-01 and 02 (JILIN-1 09, 10): a flat box under a deck of cells, two yellow camera housings | Chang Guang's rendition as Gunter's Space Page prints it (<https://space.skyrocket.de/doc_sdat/jilin-1-guanpu-01.htm>), looked at only; 95 kg | ours; facts quoted |
| `tianqi-8.glb` | Tianqi 14 and 15: a half-dark box, an amber deck, two square panels on arms | an engineering drawing as Gunter's Space Page prints it (<https://space.skyrocket.de/doc_sdat/tianqi-8.htm>), looked at only; about 50 kg | ours; facts quoted |
| `tianqi-6.glb` | Tianqi 6: an L of two gold boxes with green circuit-board cell panels | a photograph as Gunter's Space Page prints it (<https://space.skyrocket.de/doc_sdat/tianqi-6.htm>), looked at only; 50 kg | ours; facts quoted |

**Credit line:**
`3D model: built by Space Radar from public references (pictures as Gunter's Space Page prints them, looked at only; published masses)`

### The mega-constellations, second file: Qianfan (2026-12-21, internal #58)

One new file for the 275 satellites of Qianfan (Thousand Sails), built in code (`tools/flatbox-builder/qianfan.py`). No size and
no photograph is published: the layout is read off two frames of the maker's animation as Chinese television showed it (reprinted
in a brightness study), the rest from published words; every size is ours. Every picture was LOOKED AT ONLY; no picture is in any
file. The card says "shape built from published dimensions and the maker’s renders; details estimated".

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `qianfan.glb` | Qianfan's flat-panel satellite: a long white plate with gold-wrapped units, two gimballed dishes at one end, one wing of four dark panels at the other | Figure 5 of Mallama and others, arXiv:2409.20432 (two frames of the television animation), looked at only, and its words; China in Space's report of the eighth group and Wikipedia's Qianfan page (words) (read 2026-12-21) | the shape is this project's |

**Credit line:**
`3D model: built by Space Radar from the maker's animation shown on Chinese television and published words (built from public references); every size is ours`

### The mega-constellations, third to fifth files: Guowang by maker, illustrative (2026-12-21, internal #173)

Three new files for the satellites of Guowang (China SatNet; HULIANWANG DIGUI in the catalogue), built in code
(`tools/flatbox-builder/guowang_cast.py`, `guowang_secm.py`, `guowang_galaxy.py`, sharing `guowang.py`). NOBODY HAS PUBLISHED A
PICTURE, A DRAWING OR A SIZE OF ANY GUOWANG SATELLITE, so these are ILLUSTRATIVE FORM-FACTOR shapes (`kind: illustrative`): the kind
of satellite each maker builds, picked by launch from Gunter's Space Page's list of which maker's type each launch carried. The card
says "the kind of thing, not this exact one". No picture was used.

| File | What | What it was drawn from | Terms |
|---|---|---|---|
| `guowang-cast.glb` | Type 1 (CAST): a box with phased-array faces and two wings of three panels | Gunter's Space Page hwd-01 (the launches, the maker); a tracking site's unsourced 'a box-shaped body with two deployable solar panels', about 3 m by 1 m and 10 m across (KeepTrack) | ours, MIT; words read |
| `guowang-secm.glb` | Type 2 (SECM): a flat plate with units on its Earth face and one wing of five panels | Gunter's Space Page hwd-04; the form of SECM's Qianfan plate (`qianfan.glb` above), larger | ours, MIT; words read |
| `guowang-galaxy.glb` | Type 3 (Galaxy Space): a flat plate with a phased-array face and one thin flexible wing of 9 x 2.5 m | Gunter's Space Page hwd-07; Xinhua (2022-12-23) on Galaxy Space's stackable flat satellites with flexible wings, and Xinhua via People's Daily (2023-07-24) on its Lingxi-03's wing | ours, MIT; words read |

**Credit line:**
`Shapes are ours and illustrative: the kind of satellite each Guowang maker builds (built from public references); not these craft's look, which nobody has shown`

### Ekspress-MD2, KazSat-2 and Ekspress-AM44: illustrative geostationary forms (models/milcom-9, 2026-12-22)

Two new files at J. McDowell's GCAT sizes and outline (satcat.tsv of 2026-12-20, CC BY 4.0) and the published accounts of their buses, built in code
(`tools/flatbox-builder/ekspress_md2.py` and `ekspress_am44.py`, sharing `geo_forms.py`). They are ILLUSTRATIVE FORM-FACTOR shapes (`kind: illustrative`): the card says "the kind of thing,
### The military catalogue's unpictured craft: illustrative forms (models/milcom-8, 2026-12-22)

Eight new files for craft of which nothing is published but J. McDowell's GCAT sizes and outline (satcat.tsv of 2026-12-20, CC BY 4.0), built in code
(`tools/flatbox-builder/`, sharing `milcom_forms.py`). These are ILLUSTRATIVE FORM-FACTOR shapes (`kind: illustrative`): the card says "the kind of thing,
not this exact one". No picture was used, because none is public.

| File | What | What it was drawn from | Terms |
|---|---|---|---|
| `ekspress-md2.glb` (24 KB) | Ekspress-MD2 and KazSat-2 (illustrative, Yakhta bus): KazSat-2 (2011, Kazakhstan; GCAT and Wikipedia: Yakhta modified, the same bus) and Ekspress-MD2, the small Russian geostationary communications satellite on Khrunichev's Yakhta bus left in a useless orbit by its Briz-M's failure in August 2012, a stand-in | GCAT's size and mass for Ekspress-MD2 and the published account of the Yakhta bus it shares with KazSat-2; no picture was used; built from public references by Space Radar in code (tools/flatbox-builder/ekspress_md2.py) | illustrative |
| `ekspress-am44.glb` (34 KB) | Ekspress-AM44 (illustrative; its bus is disputed): Ekspress-AM44 (2009), a Russian geostationary communications satellite, a stand-in | GCAT's size and mass for Ekspress-AM44 and Wikipedia's MSS-2500-GSO bus; GCAT names a different bus, Ekspress-2000, so the sources disagree; no picture was used; built from public references by Space Radar in code (tools/flatbox-builder/ekspress_am44.py) | illustrative |

**Credit line:**
`Shapes are ours and illustrative, at GCAT's published sizes (built from public references); not these craft's look, which we have not drawn from any picture; for Ekspress-AM44 the sources disagree on the bus`
| `naprazheniye.glb` (10 KB) | Naprazheniye (illustrative): COSMOS 2523, the small craft released in 2017 from COSMOS 2521 (itself released from COSMOS 2519), a stand-in | GCAT's size and mass for COSMOS 2523; no picture of it is public; built from public references by Space Radar in code (tools/flatbox-builder/naprazheniye.py) | illustrative |
| `lotos-subsat.glb` (7 KB) | Lotos subsatellite (illustrative): the two Lotos subsatellites COSMOS 2566 and COSMOS 2571, launched with the Lotos-S1 satellites COSMOS 2565 and 2570, a stand-in | GCAT's size and mass for the two Lotos subsatellites; no picture of either is public; built from public references by Space Radar in code (tools/flatbox-builder/lotos_subsat.py) | illustrative |
| `mozhaets-6.glb` (7 KB) | Mozhaets-6 (illustrative): COSMOS 2595 (Mozhaets-6), the Mozhaisky Military Space Academy's small training satellite, a stand-in | GCAT's size and mass for Mozhaets-6; no picture of the flight craft is public; built from public references by Space Radar in code (tools/flatbox-builder/mozhaets_6.py) | illustrative |
| `ru-unk-a.glb` (11 KB) | Unidentified Russian craft of 2026-023 (illustrative): the eight unidentified Russian craft of launch 2026-023, COSMOS 2601 to 2608, a stand-in | GCAT's uncertain size and mass for the eight craft of 2026-023; nothing else about them is published; built from public references by Space Radar in code (tools/flatbox-builder/ru_unk_a.py) | illustrative |
| `ru-unk-b.glb` (13 KB) | Unidentified Russian craft of 2026-083 (illustrative): the six unidentified Russian craft of launch 2026-083, COSMOS 2609 to 2614, a stand-in | GCAT's size for the six craft of 2026-083; nothing else about them is published; built from public references by Space Radar in code (tools/flatbox-builder/ru_unk_b.py) | illustrative |
| `usa-p11.glb` (8 KB) | P-11 subsatellite (illustrative): USA 81 (1992), a US signals-intelligence subsatellite of the P-11 series, a stand-in | GCAT's uncertain size for USA 81; no picture of it is public; built from public references by Space Radar in code (tools/flatbox-builder/usa_p11.py) | illustrative |
| `usa-sldcom.glb` (7 KB) | SLDCOM (illustrative): USA 119 (1996), the craft GCAT calls SLDCOM 4, launched with a NOSS pair, a stand-in | GCAT's uncertain size for USA 119; no picture of it is public; built from public references by Space Radar in code (tools/flatbox-builder/usa_sldcom.py) | illustrative |

**Credit line:**
`Shapes are ours and illustrative, at GCAT's published sizes (built from public references); not these craft's look, which nobody has shown`
### The families' seventh pass (2026-12-22, forge #174)

One new file for a constellation that had no model, built in code (`tools/flatbox-builder/`) from published masses and the
renditions Gunter's Space Page prints. No dimensions are published, so every size is ours; each row in `registry/models.yaml` says so.
Every picture was LOOKED AT ONLY; no picture is in any file. It is routed by catalogue number from `site/js/data/familyroutes.js`.

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `geesat.glb` | GeeSAT (Geely), 63 craft: a gold-foil box, two wings of three blue panels, a pale round plate on the Earth face | Geespace's rendition as Gunter's Space Page prints it (<https://space.skyrocket.de/doc_sdat/geesat-1.htm>), looked at only; 130 kg | ours; facts quoted |

**Credit line:**
`3D model: built by Space Radar from public references (pictures as Gunter's Space Page prints them, looked at only; published masses)`

## 3b-9. Four more built from dimensions — MetOp, XMM-Newton, TerraSAR-X, StriX (2026-10-13)

The seventh batch: two European craft that had no shape of their own, and two radar satellites
that wore a blade that is not theirs. No agency publishes a model of any of these under terms
this project can use: ESA's own model of XMM-Newton exists (scifleet.esa.int) and ESA's terms
forbid derivative works, so it was not downloaded, and no ESA or EUMETSAT picture was used
either. No image-to-3D model was used: each file was written in code from numbers in reference
pages and agencies' own pages, each opened and quoted in its `registry/models.yaml` row with what
is NOT cited named beside it. Their cards say "shape built from published dimensions and
pictures; details simplified".

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `metop.glb` (45 KB) | MetOp-B and MetOp-C: a gold body 6.3 m long and 2.5 m square, instruments on the Earth face, ASCAT's two 3 m antenna arms in a V, one wing beyond the service module, 17.6 m from end to tip | eoPortal (<https://www.eoportal.org/satellite-missions/metop>); ESA's page "About ASCAT" (<https://www.esa.int/Applications/Observing_the_Earth/Meteorological_missions/MetOp/About_ASCAT>) and ESA Bulletin 127 (<https://www.esa.int/esapub/bulletin/bulletin127/bul127b_edwards.pdf>), for words and numbers only; NASA's picture of a model, "MetOp-A & -B spacecraft model" (<https://commons.wikimedia.org/wiki/File:MetOp-A_%26_-B_spacecraft_model.png>) (all read 2026-10-13). The wing's own length and the instruments' sizes are ours | numbers are facts; the picture is in the public domain; NO ESA OR EUMETSAT PICTURE WAS USED |
| `xmm-newton.glb` (44 KB) | XMM-Newton: an eight-sided service module with three 70 cm mirror modules, a 6.8 m black tube, the focal plane with white radiators, two fixed wings of three panels, 16 m tip to tip | eoPortal (<https://www.eoportal.org/satellite-missions/xmm-newton>); NASA's Scientific Visualization Studio's render "XMM-Newton spacecraft animations (SVS20399 - XMM Beauty Still)" (<https://commons.wikimedia.org/wiki/File:XMM-Newton_spacecraft_animations_(SVS20399_-_XMM_Beauty_Still).jpg>) (read 2026-10-13). The tube's and the service module's widths and the focal-plane end are ours | numbers are facts; the render is in the public domain; NEITHER ESA'S MODEL NOR ANY ESA PICTURE WAS USED |
| `terrasar-x.glb` (52 KB) | TerraSAR-X and TanDEM-X: a six-sided body 5 m long with no wings, the 4.8 m radar antenna on one face 33.8 degrees off the nadir, the solar array fixed on the opposite face, a 3.3 m boom toward the Earth | eoPortal (<https://www.eoportal.org/satellite-missions/terrasar-x>, <https://www.eoportal.org/satellite-missions/tandem-x>) for DLR's numbers; DLR's render "TerraSAR-X and TanDEM-X satellites in formation flight over Europa" (<https://commons.wikimedia.org/wiki/File:TerraSAR-X_and_TanDEM-X_satellites_in_formation_flight_over_Europa.jpg>) (read 2026-10-13) | numbers are facts; the render is CC BY 3.0 and is not in the file |
| `strix.glb` (26 KB) | StriX: a 5 m by 0.8 m radar antenna of seven panels, the bus behind the middle one, solar cells in orange frames on the back of the other six | eoPortal (<https://www.eoportal.org/satellite-missions/strix>) for Synspective's numbers; a photograph of Synspective's 1/6 model by Blervis, "StriX Satellite Model" (<https://commons.wikimedia.org/wiki/File:StriX_Satellite_Model.jpg>) (read 2026-10-13). The antenna's Earth side is ours: no free picture shows it | numbers are facts; the photograph is CC0 and is not in the file |
| all four | The shapes | this project | this repository's licence: `registry/models.yaml`, rows `metop`, `xmm-newton`, `terrasar-x`, `strix` |

**Credit lines:**
`3D model: built by Space Radar from published dimensions and NASA's picture of a model of MetOp (NASA, public domain)`;
`3D model: built by Space Radar from published dimensions and a NASA render of XMM-Newton (NASA's Scientific Visualization Studio, public domain)`;
`3D model: built by Space Radar from published dimensions and DLR's render of TerraSAR-X and TanDEM-X (DLR, CC BY 3.0)`;
`3D model: built by Space Radar from published dimensions and a photograph of Synspective's model of StriX by Blervis (CC0)`

No logo, lettering, flag or insignia is on any of the four. EUMETSAT, ESA, Airbus, NASA, DLR and
Synspective do not endorse Space Radar, and none of them made or approved this shape.

## 3b-10. Five European Earth-observation craft built from dimensions — Envisat, ERS-1, Sentinel-1, Sentinel-2, Sentinel-3 (2026-10-14)

The eighth batch. ESA publishes pictures of all five and models of some, and ESA's terms do not
allow derivative works, so **no ESA picture and no ESA model is in a file, on a sheet or derived from**:
ESA's and eoPortal's pages were read for words and numbers only. The layouts were read off
pictures that are free: two visitors' own photographs of full-size models, given to the public
domain; DLR's photographs of scale models at a show (CC BY 2.0); a Commons contributor's own
drawing (CC BY 4.0). Six more pictures were looked at only and are in no file and on no sheet
(five share-alike, one of them ESA's own photograph of Sentinel-2, looked at for the colour of
its blankets; one with no named author); each row in `registry/models.yaml` names them so. No image-to-3D model was
used: each file was written in code from numbers, each opened and quoted in its row with what is
NOT cited named beside it. Their cards say "shape built from published dimensions and pictures;
details simplified", and the two craft that no longer work say so in a sentence of their own.

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `envisat.glb` (60 KB) | Envisat: a gold body 10.5 m long with its instruments on the Earth face, the 10 m by 1.3 m ASAR antenna across it, the Ka-band dish on a 2 m mast, one wing 14 m by 5 m beyond the service module, 26 m from end to tip | eoPortal (<https://www.eoportal.org/satellite-missions/envisat>); a photograph of the full-size model by abrev, "Envisatmod" (<https://commons.wikimedia.org/wiki/File:Envisatmod.jpg>) (read 2026-10-14). The body's width and the instruments' places are ours | numbers are facts; the photograph is in the public domain and is not in the file; NO ESA PICTURE OR MODEL WAS USED |
| `ers-1.glb` (44 KB) | ERS-1: a gold payload module and a silver platform, the 10 m by 1 m radar antenna across the far end, the wind scatterometer's three antennas, the altimeter's 1.2 m dish, one solar array of two panels (11.7 m by 2.4 m) across the end of an arm | eoPortal (<https://www.eoportal.org/satellite-missions/ers-1>); a photograph of the full-size model by abrev, "Ers1mod" (<https://commons.wikimedia.org/wiki/File:Ers1mod.jpg>); looked at only, a photograph by Pline (<https://commons.wikimedia.org/wiki/File:Maquette-ERS-1.jpg>, CC BY-SA 3.0) and a small picture of the craft in orbit that names no author (<https://commons.wikimedia.org/wiki/File:Ers-1.gif>) (read 2026-10-14). The platform's size and the arm's length are ours | numbers are facts; the photograph drawn from is in the public domain and is not in the file; NO ESA PICTURE WAS USED |
| `sentinel-1.glb` (43 KB) | Sentinel-1: a gold bus 3.4 m long, the 12.3 m by 0.821 m radar antenna of fourteen tiles on its Earth face, two wings of five panels square to it, 21 m tip to tip | eoPortal (<https://www.eoportal.org/satellite-missions/copernicus-sentinel-1>) and ESA's facts page (<https://www.esa.int/Applications/Observing_the_Earth/Copernicus/Sentinel-1/Facts_and_figures>), for words and numbers only; DLR's photographs of a scale model (<https://commons.wikimedia.org/wiki/File:Sentinel-1_model_(7628591172).jpg>, <https://commons.wikimedia.org/wiki/File:Sentinel-1_scale_model_(7628218618)_(2).jpg>); looked at only, a photograph by Rama (<https://commons.wikimedia.org/wiki/File:Sentinel_1-IMG_5874-white.jpg>, CC BY-SA 2.0 fr) (read 2026-10-14). The wings' width is ours | numbers are facts; DLR's photographs are CC BY 2.0 and are not in the file; NO ESA PICTURE WAS USED |
| `sentinel-2.glb` (41 KB) | Sentinel-2: a gold body 3.4 m long, 1.8 m wide and 2.35 m high, the multispectral instrument at one end with its opening on the Earth face, one wing of three panels | ESA's facts page (<https://www.esa.int/Applications/Observing_the_Earth/Copernicus/Sentinel-2/Facts_and_figures>), for words and numbers only, and eoPortal (<https://www.eoportal.org/satellite-missions/copernicus-sentinel-2>); DLR's photograph of models at a show (<https://commons.wikimedia.org/wiki/File:Sentinel-2,_TanDEM-X_und_TerraSAR-X_-_Sentinel-2,_TanDEM-X_and_TerraSAR-X_(14051016907).jpg>); looked at only, a photograph by Rama (<https://commons.wikimedia.org/wiki/File:Sentinel_2-IMG_5873-white_(crop).jpg>, CC BY-SA 2.0 fr) and ESA's photograph of the craft at Kourou (<https://commons.wikimedia.org/wiki/File:Sentinel-2A_satellite_-_CSG_-_Carefully_aligning_the_satellite_to_the_adapter.jpg>, CC BY-SA 2.0), the second for the gold of the blankets and nothing else (read 2026-10-14). How the body divides and what stands where on it are ours | numbers are facts; DLR's photograph is CC BY 2.0 and is not in the file; NO ESA PICTURE IS IN THE FILE OR WAS DERIVED FROM |
| `sentinel-3.glb` (47 KB) | Sentinel-3: a black body 3.9 by 2.2 by 2.21 m; on its Earth face the altimeter's 1.2 m dish, the radiometer's two curved openings, the colour camera's five lenses, a gold 60 cm reflector; one wing of three panels | eoPortal (<https://www.eoportal.org/satellite-missions/copernicus-sentinel-3>) and ESA's facts page (<https://www.esa.int/Applications/Observing_the_Earth/Copernicus/Sentinel-3/Facts_and_figures>), for words and numbers only; a drawing by SkywalkerPL, "Sentinel-3 spacecraft model" (<https://commons.wikimedia.org/wiki/File:Sentinel-3_spacecraft_model.svg>); looked at only, a photograph by Neq00 (<https://commons.wikimedia.org/wiki/File:EUMETSAT_%E2%80%93_Model_of_Sentinel-3.jpg>, CC BY-SA 4.0) (read 2026-10-14). The instruments' housings are ours | numbers are facts; the drawing is CC BY 4.0 and is not in the file; NO ESA PICTURE WAS USED |
| all five craft (six files) | The shapes | this project | this repository's licence: `registry/models.yaml`, rows `envisat`, `ers-1`, `sentinel-1`, `sentinel-2`, `sentinel-3` |

**Credit lines:**
`3D model: built by Space Radar from published dimensions and a photograph of the full-size model of Envisat by abrev (public domain)`;
`3D model: built by Space Radar from published dimensions and a photograph of the full-size model of ERS by abrev (public domain)`;
`3D model: built by Space Radar from published dimensions and DLR's photographs of a model of Sentinel-1 (DLR German Aerospace Center, CC BY 2.0)`;
`3D model: built by Space Radar from published dimensions and DLR's photograph of a model of Sentinel-2 (DLR German Aerospace Center, CC BY 2.0)`;
`3D model: built by Space Radar from published dimensions and a drawing of Sentinel-3 by SkywalkerPL (CC BY 4.0)`

No logo, lettering, flag or insignia is on any of the five. ESA, the European Union, EUMETSAT,
Airbus, Thales Alenia Space and DLR do not endorse Space Radar, and none of them made or approved
these shapes.

## 3b-11. Four Earth-observation craft built from dimensions — Sentinel-5P, CryoSat-2, SMOS, ALOS-2 (2026-10-14)

The ninth batch. Three are ESA's and one is JAXA's, and neither agency's pictures or models may be
derived from, so **no ESA picture, no JAXA picture and no agency model is in a file, on a sheet or
derived from**: ESA's, eoPortal's and JAXA's numbers were read as words and numbers only. The
layouts were read off pictures that are free: a Commons contributor's own photograph of a model of
Sentinel-5P (CC BY 3.0); DLR's photographs of a scale model of SMOS (CC BY 2.0); a visitor's own
photograph of JAXA's 1/50 model of ALOS-2, given to the public domain (CC0). **CryoSat-2 has no free
picture**: it is laid out from the pages' own sentences, and a visitor's share-alike photograph of the
flight craft was looked at only. Two pictures were looked at only and are in no file and on no
sheet; each row in `registry/models.yaml` names them so. No image-to-3D model was used. Their cards
say "shape built from published dimensions and pictures; details simplified".

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `sentinel-5p.glb` (44 KB) | Sentinel-5P: a gold six-sided body, TROPOMI and its radiator on the Earth floor, three wings folded out flat at the far end, 5.63 m tip to tip and 3.35 m high | ESA's facts page (<https://www.esa.int/Applications/Observing_the_Earth/Copernicus/Sentinel-5P/Facts_and_figures>), for words and numbers only, and eoPortal (<https://www.eoportal.org/satellite-missions/copernicus-sentinel-5p>); a photograph of a model by SkywalkerPL, "Sentinel 5P model" (<https://commons.wikimedia.org/wiki/File:Sentinel_5P_model.jpg>) (read 2026-10-14). The body's width and height and the places on the Earth floor are ours | numbers are facts; the photograph is CC BY 3.0 and is not in the file; NO ESA PICTURE OR MODEL WAS USED |
| `cryosat-2.glb` (53 KB) | CryoSat-2: a copper body 4.6 by 2.34 by 2.20 m with no wings, a roof of two fixed panels of cells, the two SIRAL dishes side by side at the nose, pitched 6 degrees nose down | eoPortal (<https://www.eoportal.org/satellite-missions/cryosat-2>) and ESA's pages (<https://www.esa.int/Applications/Observing_the_Earth/FutureEO/CryoSat/Facts_and_figures>, <https://www.esa.int/Applications/Observing_the_Earth/FutureEO/CryoSat/Satellite>), for words and numbers only; NO FREE PICTURE; looked at only, a photograph by AndreasSchepers (<https://commons.wikimedia.org/wiki/File:Cryosat2_test_iabg_ottobrunn.jpg>, CC BY-SA 3.0) (read 2026-10-14). The roof's angle and the places on the Earth face are ours | numbers are facts; nothing of any picture is in the file; NO ESA PICTURE OR MODEL WAS USED |
| `smos.glb` (53 KB) | SMOS: the Y of MIRAS, three arms 8 m across with 69 gold receivers, over the instrument's hub and the 1 m Proteus bus, two wings of four panels, pitched 32.5 degrees as it flies | eoPortal (<https://www.eoportal.org/satellite-missions/smos>) and ESA's pages (<https://www.esa.int/Applications/Observing_the_Earth/FutureEO/SMOS/Facts_and_figures>, <https://www.esa.int/Applications/Observing_the_Earth/FutureEO/SMOS/Instrument>, <https://www.esa.int/Applications/Observing_the_Earth/FutureEO/SMOS/Satellite>), for words and numbers only; DLR's photographs of a scale model (<https://commons.wikimedia.org/wiki/File:SMOS_scale_model_(7628219434)_(2).jpg>, <https://commons.wikimedia.org/wiki/File:SMOS_scale_model_(7628218776)_(2).jpg>) (read 2026-10-14). The arms' width, the hub's size and the booms are ours | numbers are facts; the photographs are CC BY 2.0 and are not in the file; NO ESA PICTURE OR MODEL WAS USED |
| `alos-2.glb` (74 KB) | ALOS-2: the 9.9 m by 2.9 m L-band antenna of five panels under a gold body, two solar paddles of three panels across the track, 16.5 m tip to tip | eoPortal (<https://www.eoportal.org/satellite-missions/alos-2>), JAXA's numbers as it gives them; a photograph of JAXA's 1/50 model by Syced, "Inside JAXA Space Dome 8" (<https://commons.wikimedia.org/wiki/File:Inside_JAXA_Space_Dome_8.jpg>, CC0); looked at only, a photograph of the antenna's face by テレストレラッソ (<https://commons.wikimedia.org/wiki/File:ALOS-2-PALSAR-2.jpg>, CC BY-SA 4.0) (read 2026-10-14). The body's size, the paddles' panels and everything on the body's top are ours | numbers are facts; the photograph is in the public domain and is not in the file; NO JAXA PICTURE OR MODEL WAS USED |
| `alos-4.glb` (26 KB) | ALOS-4 (DAICHI-4): a gold bus, a 10 m flat gold PALSAR-3 array under it, an AIS boom, two solar paddles of three panels, 20 m tip to tip | JAXA's render of ALOS-4 as shown on eoPortal (looked at only) and eoPortal's numbers (2990 kg, 10 x 20 x 6.4 m); built from public references by Space Radar in Blender (tools/blender/alos4.py) | the numbers are facts; the render is looked at only and is not in the file |
| all four | The shapes | this project | this repository's licence: `registry/models.yaml`, rows `sentinel-5p`, `cryosat-2`, `smos`, `alos-2` |

**Credit lines:**
`3D model: built by Space Radar from published dimensions and a photograph of a model of Sentinel-5P by SkywalkerPL (CC BY 3.0)`;
`3D model: built by Space Radar from published dimensions (no free picture of the craft)`;
`3D model: built by Space Radar from published dimensions and DLR's photographs of a model of SMOS (DLR German Aerospace Center, CC BY 2.0)`;
`3D model: built by Space Radar from published dimensions and a photograph of JAXA's model of ALOS-2 by Syced (CC0)`

No logo, lettering, flag or insignia is on any of the four. ESA, the European Union, JAXA, Airbus,
Thales Alenia Space, CNES, DLR and the National Museum of Nature and Science do not endorse Space
Radar, and none of them made or approved this shape.

## 3b-12. Four weather and navigation craft built from dimensions — GLONASS-M, GLONASS-K, Fengyun-3, Himawari (2026-10-14)

The tenth batch. **No agency's or maker's picture or model is in a file, on a sheet or derived from**
(Roscosmos, ISS Reshetnev, CMA, SAST, JMA, JAXA, Mitsubishi Electric): their numbers were read as
numbers. The two GLONASS files rest on numbers the operator publishes for orbit modellers: the
GLONASS information centre's letters to the IGS (GLONASS-K's with the maker's dimensioned drawings,
READ and NOT reproduced). The
layouts of GLONASS-M and Fengyun-3 were read off photographs that are free: two visitors' photographs
of models of GLONASS-M given to the public domain (CC0), and a visitor's photograph of the Fengyun-3
mockup in Shanghai (CC BY 2.0). **GLONASS-K and Himawari have no free picture**: share-alike
photographs of models (GLONASS-K) and JMA's sketch (Himawari) were looked at only, and each
row in `registry/models.yaml` names them so. No image-to-3D model was used. Their cards say "shape
built from published dimensions and pictures; details simplified".

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `glonass-m.glb` (38 KB) | GLONASS-M: a 1.63 m drum with a white antenna platform at its Earth end, a ring of helices on it, two wings of four panels, 30.85 m2 of cells, 3.05 m long | the maker's numbers as the MCC sent them to the IGS (IGSMAIL-5104, <https://lists.igs.org/pipermail/igsmail/2005/006475.html>), Duan et al., Journal of Geodesy 94:72 (2020), CC BY 4.0 (<https://link.springer.com/article/10.1007/s00190-020-01400-9>); photographs of models by Krassotkin (<https://commons.wikimedia.org/wiki/File:Wikitrip_to_MAI_museum_2016-02-02_073.JPG>) and the Museum of Cosmonautics (<https://commons.wikimedia.org/wiki/File:Glonass2_(14988917775).jpg>) (read 2026-10-14). The span (12.6 m) is derived; the helices and the platform's depth are ours | numbers are facts; the photographs are CC0 and are not in the file; NO ROSCOSMOS OR RESHETNEV PICTURE WAS USED |
| `glonass-k.glb` (46 KB) | GLONASS-K: a bronze box 2.66 by 1.6 by 0.795 m flaring at its Earth end, the retroreflector ring and the antennas on that end, two wings of two 1.6 by 2.65 m panels, 9.2 m tip to tip | the GLONASS information centre's letter to the IGS of 2011-08-24 (<http://acc.igs.org/glonass/GLONASS-K_mitrikas_24aug11.txt>) and its four figures, the maker's drawings, read and NOT reproduced; NO FREE PICTURE; looked at only, photographs of models by Vitaly V. Kuzmin (<https://commons.wikimedia.org/wiki/File:Glonass-K_-_MAKS2015part8-12.jpg>, CC BY-SA 4.0) and MKonair (CC BY-SA 2.0) (read 2026-10-14). The antennas' and thrusters' sizes are ours | numbers are facts; nothing of any picture or drawing is in the file |
| `fengyun-3.glb` (63 KB) | Fengyun-3 (3A to 3D): a silvered-blanket box 4.4 by 2.0 by 2.0 m with its Earth face crowded with instrument housings, sounder drums and white rods, the microwave imager's drum and reflector and a 1.3 m dish on the sky face, one wing of four panels (22.44 m2) on a truss yoke, 10 m in flight | eoPortal (<https://www.eoportal.org/satellite-missions/fy-3>), text read 2026-10-14 and 2026-11-17, its schematic of FY-3A (image credit CMA/NSMC) looked at only; a photograph of the mockup in the Shanghai Science and Technology Museum by Hibiki Watabe (<https://commons.wikimedia.org/wiki/File:Fengyun_3_satellite_mockup.jpg>) (read 2026-10-14); a television rendering by China News Service (<https://commons.wikimedia.org/wiki/File:Chinese_TV_Rendering_of_Fengyun_Satellite.png>), CC BY 4.0 (read 2026-11-17). The wing's four-panel split and every instrument's size are ours | numbers are facts; the photograph is CC BY 2.0 and the rendering CC BY 4.0, both looked at and not in the file; the schematic is looked at only; NO CMA, NSMC OR SAST PICTURE WAS USED OR COPIED |
| `himawari.glb` (49 KB) | Himawari-8 and -9: a dark box with the imager AHI on its Earth face, one solar array of two panels, a Ka-band dish beside it, inside the cited 5.2 by 8.0 by 5.3 m | eoPortal (<https://www.eoportal.org/satellite-missions/himawari-8-9>) and JMA's Meteorological Satellite Center (<https://www.data.jma.go.jp/mscweb/en/general/himawari.html>); NO FREE PICTURE; looked at only, JMA's sketch on that page (read 2026-10-14). Every size inside the envelope is ours | numbers are facts; nothing of any picture is in the file; NO JMA, JAXA OR MITSUBISHI ELECTRIC PICTURE WAS USED |
| all four | The shapes | this project | this repository's licence: `registry/models.yaml`, rows `glonass-m`, `glonass-k`, `fengyun-3`, `himawari` |

**Credit lines:**
`3D model: built by Space Radar from published dimensions and photographs of models of GLONASS-M by Krassotkin and the Museum of Cosmonautics (CC0)`;
`3D model: built by Space Radar from published dimensions (the maker's drawings, via the GLONASS information centre; no free picture of the craft)`;
`3D model: built by Space Radar from published dimensions and a photograph of the Fengyun-3 mockup by Hibiki Watabe (CC BY 2.0)`;
`3D model: built by Space Radar from published dimensions (no free picture of the craft)`

No logo, lettering, flag or insignia is on any of the four. Roscosmos, ISS Reshetnev, the GLONASS
information centre, CMA, SAST, JMA, JAXA, Mitsubishi Electric, the IGS and the museums named here do
not endorse Space Radar, and none of them made or approved this shape.





<!-- 0078 r14-m7: begin -->
## 3b-17. Release 1.4.0: science craft built from dimensions — GCOM-W, GCOM-C, DAMPE, CSES, SCISAT-1, PROBA-3, PROBA-V, FORMOSAT-7, OAO-2 and OAO-3 (2026-10-27)

Stage r14-m7 of release 1.4.0 (public #1102 to #1109 and #1093). **No agency's or maker's picture or model is in a file, on a sheet or derived from.** NASA's 3D Resources
and NASA Science's models were searched (2026-10-26) and have none of these craft; JAXA, ESA, the CSA, CAS, SSTL and NSPO publish none under terms that allow a derivative. Their numbers
were read as numbers (eoPortal, with each agency's own figures looked at only for the layout, and NASA's NSSDC for the OAO series). The layouts of GCOM-W (a visitor's CC0
photographs of JAXA's 1/50 model) and of OAO-2 and OAO-3 (NASA's own photographs, public domain) were read off pictures that are free; the rest have NO FREE PICTURE: share-alike or
agency pictures were looked at only and each row in `registry/models.yaml` names them. No image-to-3D model was used. Their cards say "shape built from published dimensions
and pictures; details simplified".

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `gcom-w.glb` (66 KB) | GCOM-W1 Shizuku: a gold box with the 2.0 m AMSR2 dish on a gold truss above it and two paddles of two by two panels, inside the cited 5.1 by 17.5 by 3.4 m | eoPortal (<https://www.eoportal.org/satellite-missions/gcom>) and Wikipedia (<https://en.wikipedia.org/wiki/GCOM-W>); a visitor's CC0 photographs of JAXA's 1/50 model, Syced, Wikimedia Commons (<https://commons.wikimedia.org/wiki/File:Spacecraft_models_at_Tsukuba_Space_Center_11.jpg>, <https://commons.wikimedia.org/wiki/File:Artefacts_at_Tsukuba_Space_Center_exhibition_hall_22.jpg>) (read 2026-10-26); JAXA's figures as shown by eoPortal looked at only | numbers are facts; CC0 photographs looked at, nothing of them is in the file; NO JAXA PICTURE WAS USED |
| `gcom-c.glb` (41 KB) | GCOM-C Shikisai: a gold bus with the copper SGLI module and its telescopes on the Earth end and a two-panel paddle each side, inside the cited 4.6 by 16.3 by 2.8 m | eoPortal (<https://www.eoportal.org/satellite-missions/gcom-c1>); NO FREE PICTURE; looked at only, JAXA's illustration and photograph as shown by eoPortal (read 2026-10-26). Every size inside the envelope is ours | numbers are facts; nothing of any picture is in the file; NO JAXA PICTURE WAS USED |
| `dampe.glb` (41 KB) | DAMPE: a gold box with a black detector face on a launch ring between two three-panel wings | eoPortal (<https://www.eoportal.org/satellite-missions/dampe>); NO FREE PICTURE; looked at only, CAS's illustrations and photograph as shown by eoPortal (read 2026-10-26). The body's size is ours (the cited 1.12 by 1.12 by 2.52 m is read as the payload's envelope) | numbers are facts; nothing of any picture is in the file; NO CAS PICTURE WAS USED |
| `cses.glb` (35 KB) | Zhangheng 1 (CSES-1 and -2): a 1.4 m cube on a yellow launch ring with one three-panel wing, four 4.5 m electric-field booms and a magnetometer boom | eoPortal (<https://www.eoportal.org/satellite-missions/cses>); NO FREE PICTURE; looked at only, the collaboration's labelled illustration and artist's views as shown by eoPortal (read 2026-10-26) | numbers are facts; nothing of any picture is in the file; NO CSES PICTURE WAS USED |
| `scisat-1.glb` (68 KB) | SCISAT-1: a 1.12 m round plate of cells with the FTS, MAESTRO, a cryo-radiator and an antenna mast on its back, 104 cm tall | eoPortal (<https://www.eoportal.org/satellite-missions/scisat-1>); NO FREE PICTURE; looked at only, the CSA's labelled drawing and artist's views (non-commercial terms) as shown by eoPortal (read 2026-10-26) | numbers are facts; nothing of any picture is in the file; NO CSA PICTURE WAS USED |
| `proba-3-csc.glb` (42 KB) | PROBA-3 coronagraph spacecraft: a black box 0.985 by 1.44 by 1.238 m with the instrument's flange on its Sun face and one tilted panel | eoPortal (<https://www.eoportal.org/satellite-missions/proba-3>) and Wikipedia (<https://en.wikipedia.org/wiki/PROBA-3>); NO FREE PICTURE; looked at only, Pavel Hrdlicka's photographs of the model (CC BY-SA 4.0, <https://commons.wikimedia.org/wiki/File:PROBA-3_Coronagraph_-_model_II.jpg>) and ESA's fact sheet (CC BY-SA 3.0 IGO, <https://commons.wikimedia.org/wiki/File:Proba-3_fact_sheet.jpg>) (read 2026-10-26) | numbers are facts; share-alike pictures looked at only, nothing of them is in the file; NO ESA PICTURE WAS USED |
| `proba-3-osc.glb` (85 KB) | PROBA-3 occulter spacecraft: a black box 1.378 by 1.069 by 1.16 m with a 1.4 m disc with a toothed rim on its anti-Sun face | eoPortal (<https://www.eoportal.org/satellite-missions/proba-3>) and Wikipedia (<https://en.wikipedia.org/wiki/PROBA-3>); NO FREE PICTURE; looked at only, Pavel Hrdlicka's photographs of the model (CC BY-SA 4.0, <https://commons.wikimedia.org/wiki/File:PROBA-3_Occulter_-_model_II.jpg>) and ISRO's photograph of the stack (GODL-India) (read 2026-10-26) | numbers are facts; pictures looked at only, nothing of them is in the file; NO ESA PICTURE WAS USED |
| `proba-v.glb` (56 KB) | PROBA-V: a 0.765 by 0.73 by 0.83 m box with cells on its Sun face and VGT-P's three apertures on its nadir face | eoPortal (<https://www.eoportal.org/satellite-missions/proba-v>); NO FREE PICTURE; looked at only, ESA's artist's view and photographs as shown by eoPortal (read 2026-10-26) | numbers are facts; nothing of any picture is in the file; NO ESA PICTURE WAS USED |
| `formosat-7.glb` (52 KB) | FORMOSAT-7 / COSMIC-2: a 1.0 by 1.25 by 1.25 m box with two radio-occultation antenna arrays of twelve cups, the POD antennas, the ion velocity meter and one two-panel wing; one file for all six craft | eoPortal (<https://www.eoportal.org/satellite-missions/stp2-formosat-7>); SSTL's figures as shown by eoPortal and a CC BY-SA 2.0 photograph of a model (<https://commons.wikimedia.org/wiki/File:FORMOSAT-7.jpg>) looked at only (read 2026-10-26) | numbers are facts; nothing of any picture is in the file; NO SSTL, NSPO OR NOAA PICTURE WAS USED |
| `oao-2.glb` (60 KB) | OAO-2: a polished octagonal tower 2.1 m across flats on a dark launch ring, a silver hood and two star-tracker domes on top, two paddles and two balance booms | NASA NSSDC (<https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1972-065A>, the OAO 3 entry: the series' bus) and NASA's own photograph of OAO-2 (public domain, <https://commons.wikimedia.org/wiki/File:Orbiting_Astronomical_Observatory_2.jpg>) and artist's view (<https://commons.wikimedia.org/wiki/File:Orbiting_Astronomical_Observatory.jpg>) (read 2026-10-26) | public domain pictures looked at, nothing of them is in the file; the shape is ours |
| `oao-3.glb` (77 KB) | OAO-3 Copernicus: a polished octagonal tower on a dark launch ring under a cluster of four sun-baffle tubes (4.9 m in all), two paddles and two balance booms | NASA NSSDC (<https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1972-065A>) and NASA's own photograph of OAO-3 (public domain, <https://commons.wikimedia.org/wiki/File:Oao-3.jpg>), the SVS archive picture (<https://commons.wikimedia.org/wiki/File:50th_Anniversary_of_NASA%27s_Copernicus_Mission_(SVS14189_-_72-H-1142_full).jpg>) and the artist's view (read 2026-10-26) | public domain pictures looked at, nothing of them is in the file; the shape is ours |
| all | The shapes | this project | this repository's licence: `registry/models.yaml`, rows `gcom-w`, `gcom-c`, `dampe`, `cses`, `scisat`, `proba-3-csc`, `proba-3-osc`, `proba-v`, `formosat-7`, `oao-2`, `oao-3` |

**Credit lines:** `3D model: built by Space Radar from JAXA's published dimensions and photographs of JAXA's 1/50 model by Syced (CC0)`; `3D model: built by Space Radar from NASA's published dimensions and photographs (public domain)`; `3D model: built by Space Radar from ESA's published dimensions (no free picture of the craft)`; `3D model: built by Space Radar from published dimensions (no free picture of the craft)`.
<!-- 0078 r14-m7: end -->

## 3b-13. Five agencies' own models — Europa Clipper, SMAP, Jason-3, Curiosity, SORCE (2026-10-15)

The eleventh batch, the first of the second hundred (public #1075 to #1079). Every file is an
agency's OWN published model, made ready and baked here; no shape was made by us. Each page was
read on 2026-10-15 and each file fetched that day; `registry/models.yaml` has a row per file with
the page's own words, the file's size and hash, what was left out, how it was turned, and every
colour that is ours.

| File | Model, as its page names it | Page | Credit on the page | Used for | Size |
|---|---|---|---|---|---|
| `europa-clipper.glb` | "Europa Clipper 3D Model" (2022) | <https://science.nasa.gov/resource/europa-clipper-3d-model/> | NASA Visualization Technology Applications and Development (VTAD) | JPL Horizons -159, Europa Clipper | 212 KB |
| `tgo.glb` | "Trace Gas Orbiter 3D Model" (2019) | <https://science.nasa.gov/?p=140415> | NASA Visualization Technology Applications and Development (VTAD) | JPL Horizons -143, the ExoMars Trace Gas Orbiter | 110 KB |
| `smap.glb` | "SMAP 3D Model" | <https://smap.jpl.nasa.gov/resources/99/smap-3d-model/> | NASA VTAD | NORAD 40376 (SMAP) | 170 KB |
| `jason-3.glb` | "Jason-3 3D Model" (2020) | <https://sealevel.jpl.nasa.gov/resources/94/jason-3-3d-model/> | none named | NORAD 41240 (JASON-3) | 109 KB |
| `curiosity.glb` | "Curiosity 3D Model" (2019) | <https://science.nasa.gov/resource/curiosity-3d-model/> | NASA VTAD | the Gale crater site on Mars | 241 KB |
| `sorce.glb` | "Solar Radiation and Climate Experiment (SORCE)" | <https://github.com/nasa/NASA-3D-Resources> | NASA 3D Resources | NORAD 27651 (SORCE) | 102 KB |

**Licence.** None of the four model pages states terms of its own. NASA's Images and Media Usage
Guidelines (<https://www.nasa.gov/nasa-brand-center/images-and-media/>, linked from NASA Science's
menu as "NASA Brand & Usage Guidelines") name models: "NASA content – images, audio, video, and
media files used in the rendition of 3-dimensional models, such as texture maps and polygon data in
any format – generally are not subject to copyright in the United States", and ask that "NASA
should be acknowledged as the source of the material". The two JPL pages carry JPL's image use
policy (<https://www.jpl.nasa.gov/jpl-image-use-policy/>), which names images and video and asks for
"Courtesy NASA/JPL-Caltech"; the models rest on NASA's sentence above, as SWOT's does (3b-6). NASA
3D Resources says "These assets are free and without copyright." No page marks a third-party
copyright on any of the five.

**What we changed.** Helper meshes left out (a clear helper cube in each JPL file; behind SMAP's
reflector, a disc whose texture is 96 % transparent); Europa Clipper, SMAP and Jason-3 turned as one
piece to the app's axes (the dish or the bus toward the Earth, the wings along X); SORCE scaled as
one piece to its cited 1.48 m; flat colours baked from the agencies' own materials and textures.
**Colours that are ours:** the solar cells of Europa Clipper, SMAP, Jason-3 and SORCE are drawn in
the app's panel blue, as NASA's own renders of the craft show them (the files make them a near-black
or, SORCE's, plain white). SMAP's see-through gold mesh reflector is drawn as a solid gold dish: the
app's material has no transparency. Curiosity and SORCE are not turned.

**Credit lines:** `3D model: NASA (Visualization Technology Applications and Development)` (Europa
Clipper, Curiosity); `3D model: NASA/JPL-Caltech (NASA Visualization Technology Applications and
Development)` (SMAP); `3D model: NASA/JPL-Caltech` (Jason-3); `3D model: NASA` (SORCE).

NASA's insignia and the missions' logos are on none of the five meshes (each file was looked at in
six views before and after the bake), and NASA does not endorse Space Radar.

## 3b-14. Five deep-space probes built from dimensions — Psyche, Lucy, JUICE, BepiColombo, Hera (2026-10-15)

The twelfth batch. **No agency publishes a model of any of the five under terms that allow a derivative**:
NASA Science's 3D models and NASA's 3D Resources have none of Psyche or Lucy; ESA's terms for the images
on its site allow "education, editorial and/or information purposes only"; the JUICE Science Operations
Centre's CAD-derived model in the SPICE kernels states no licence and was NOT fetched (only its published
table of where each component sits, which is numbers). So each file was built in code with the part
library from cited numbers. **No ESA or JAXA picture or model is in a file, on a sheet or derived from.**
Psyche's and Lucy's layouts were read off NASA's and JPL's own pictures (public domain); BepiColombo's off
two figures in papers published under CC BY 4.0 (Benkhoff et al. 2021, Magnafico et al. 2024); Hera's off
a figure in Michel et al. 2022 (CC BY 4.0). **JUICE has no free picture of the flight craft**: ESA's renders
(CC BY-SA 3.0 IGO) were looked at only, and NASA's icon of JUICE (public domain) draws an older design.
No image-to-3D model was used. Their cards say "shape built from published dimensions and pictures;
details simplified".

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `psyche.glb` (44 KB) | Psyche: a black bus 2.2 by 2.4 by 2.9 m, a 2 m dish, the spectrometer's tripod and the magnetometer's boom over it, two five-panel cross-shaped wings, 24.7 by 7.3 m | NASA Science (<https://science.nasa.gov/mission/psyche/spacecraft/>) and eoPortal (<https://www.eoportal.org/satellite-missions/psyche>); NASA's concept PIA21499 (<https://commons.wikimedia.org/wiki/File:PIA21499_-_Artist%27s_Concept_of_Psyche_Spacecraft_with_Five-Panel_Array.jpg>), JPL's diagram (<https://commons.wikimedia.org/wiki/File:Psyche-spacecraft-diagram.png>) and NASA's illustration (<https://commons.wikimedia.org/wiki/File:Psyche_Spacecraft_(Artist%27s_Concept).jpg>) (read 2026-10-15). The panels' size and the yoke are derived; the instruments' sizes are ours | numbers are facts; the pictures are public domain and are not in the file |
| `lucy.glb` (26 KB) | Lucy: a silver bus with a 2 m dish and the instrument platform on top, two round ten-gore arrays 7.3 m across facing the way the dish faces, 16 m tip to tip | NASA Science (<https://science.nasa.gov/mission/lucy/spacecraft/>), eoPortal (<https://www.eoportal.org/satellite-missions/lucy>), Olkin et al., PSJ 2:172 (2021), CC BY 4.0 (<https://iopscience.iop.org/article/10.3847/PSJ/abf83f>); NASA's illustration of the deployed craft (<https://commons.wikimedia.org/wiki/File:Illustration_of_the_deployed_Lucy_spacecraft.jpg>), NASA/SwRI's concept and NASA's visualisation of the Earth flyby (read 2026-10-15). The bus's size is ours | numbers are facts; the pictures are public domain and are not in the file |
| `juice.glb` (45 KB) | JUICE: a grey bus with a 2.5 m dish, two cross-shaped wings of five 2.5 by 3.5 m panels, 27.1 m tip to tip, the 10.6 m magnetometer boom and the 16 m radar antenna | ESA's Juice specs and factsheet (<https://www.esa.int/Science_Exploration/Space_Science/Juice/Juice_spacecraft_specs>), the JUICE SOC's table of component places (<https://juicesoc.esac.esa.int/help/82_spacecraft_model.html>) and ESA's SPICE frames kernel (<https://spiftp.esac.esa.int/data/SPICE/JUICE/kernels/fk/>); NO FREE PICTURE; looked at only, ESA's renders on Commons (CC BY-SA 3.0 IGO) (read 2026-10-15). The bus is derived from the places; the instruments' sizes are ours; every rod is drawn thicker than the real tube | numbers are facts; nothing of any picture or model is in the file; NO ESA PICTURE OR MODEL WAS USED |
| `bepicolombo-mpo.glb` (43 KB) | ESA's Mercury Planetary Orbiter on its own at Mercury (added 12 Dec 2026): a 2.4 by 1.7 by 2.2 m body in silver blankets, the 2.0 by 3.6 m radiator with its titanium louvres, the 1 m dish, the 2.5 m magnetometer boom, one three-panel wing of cells and mirrors, 7.5 m | ESA's factsheet (<https://www.esa.int/Science_Exploration/Space_Science/BepiColombo/BepiColombo_factsheet>), "Hot stuff: the making of BepiColombo" (<https://www.esa.int/Enabling_Support/Space_Engineering_Technology/Hot_stuff_the_making_of_BepiColombo>) and the MPO spacecraft page (<https://sci.esa.int/web/bepicolombo/-/48872-spacecraft>), read 2026-12-12; eoPortal (<https://www.eoportal.org/satellite-missions/bepicolombo>); Benkhoff et al. 2021 and Magnafico et al. 2024 (CC BY 4.0, figures looked at, with credit); SkywalkerPL's photograph of the MPO at ESTEC (CC BY 3.0, looked at, with credit); ESA's picture of the radiator looked at only | ours, from published dimensions; no ESA picture or model is in the file |
| `bepicolombo-mio.glb` (21 KB) | JAXA's Mio on its own at Mercury (added 12 Dec 2026): an octagon 1.8 m across and 1.1 m high, cells above and mirrors below, the 0.8 m antenna on its pylon, two 5 m masts and four wire antennas in its spin plane (15 m in flight, drawn 6 m so the body is not a speck) | Benkhoff et al. 2021 (CC BY 4.0, text and figure, with credit); ESA's Mio pages (<https://www.esa.int/Science_Exploration/Space_Science/BepiColombo/Mercury_Magnetospheric_Orbiter_Mio>, <https://sci.esa.int/web/bepicolombo/-/49481-spacecraft>, <https://www.cosmos.esa.int/web/bepicolombo/mmo>), read 2026-12-12, for their numbers; ESA's pictures looked at only | ours, from published dimensions; no JAXA or ESA picture or model is in the file |
| `hera.glb` (28 KB) | Hera: a black box 1.6 by 1.7 by 1.6 m with a 1.13 m dish, the asteroid deck, the ring of thrusters underneath, two wings of three panels, 11.5 m tip to tip | ESA, "Hera spacecraft" (<https://www.esa.int/ESA_Multimedia/Images/2026/08/Hera_spacecraft>) and "Hera's wings of power", Michel et al., PSJ 3:160 (2022), CC BY 4.0 (<https://iopscience.iop.org/article/10.3847/PSJ/ac6f52>), its Figure 6 (<https://commons.wikimedia.org/wiki/File:Hera_spacecraft_design.jpg>); looked at only, ESA's labelled image (ESA Standard Licence) (read 2026-10-15). The instruments' sizes and the yokes are ours | numbers are facts; the figure is CC BY 4.0 and is not in the file; NO ESA PICTURE WAS USED |
| `euclid.glb` (76 KB) | The tall stack: the gold hexagonal service module with its radiator bands, the instrument cavity with VIS and NISP, the white ribbed baffle, the flat sunshield beside it with three dark panels on its Sun face and its roof blades, four thruster pods and the 0.7 m dish on its mount below | Euclid spacecraft ESA24866502.png (ESA); Euclid's sunny side ESA24912429.jpg (ESA); PIA25783 (ESA); looked at only (read 2026-12-21). Not published, ours: see registry/models.yaml | numbers are facts; NO PICTURE IS IN THE FILE |
| `chandrayaan2-orbiter.glb` (81 KB) | A gold kapton cuboid with white radiators in a cross, the DFSAR's patch panel, OHRC's baffle, TMC-2, IIRS and CLASS on the Moon face, the central cylinder proud of the lander end, the launcher ring, 440 N engine and thruster clusters, one canted wing and the gimballed X-band dish | GSLV Mk III M1, Chandrayaan-2 - Orbiter at SDSC SHAR (ISRO); Chandrayaan-2 orbiter in clean-room being integrated with payloads (ISRO); Chandrayaan2 Orbiter (ISRO gallery) (ISRO); looked at only (read 2026-12-21). Not published, ours: see registry/models.yaml | numbers are facts; NO PICTURE IS IN THE FILE |
| `danuri.glb` (81 KB) | A black-blanketed cube with pale radiator squares, one panel a wing on white yokes, ShadowCam's long orange tube, LUTI's two barrels and PolCam on the Moon face, the dish on its mast, the KMAG boom, the launch ring with its four orbit thrusters | KPLO press kit, p. 3 (KARI); KPLO flight configuration.jpg (KARI); Kplo rendered image.png (Ministry of Science and ICT); looked at only (read 2026-12-21). Not published, ours: see registry/models.yaml | numbers are facts; NO PICTURE IS IN THE FILE |
| `mmx.glb` (97 KB) | The three-module stack: the propulsion module's core and four tanks over four 500 N bells, the gold return module with its two three-strip paddles, the high- and medium-gain dishes and the capsule, the exploration module's octagonal deck with its instruments, four legs with silver footpads | MMX configuration at launch (JAXA); MMX parts (JAXA); MMX 3D model data for 3D printer (1:48) (JAXA); DLR: MMX ready for launch (DLR); looked at only (read 2026-12-21). Not published, ours: see registry/models.yaml | numbers are facts; NO PICTURE IS IN THE FILE |
| all five craft (six files) | The shapes | this project | this repository's licence: `registry/models.yaml`, rows `psyche`, `lucy`, `juice`, `bepicolombo-mpo`, `bepicolombo-mio`, `hera`. BepiColombo's cruise stack (built here 2026-10-15) was retired on 12 Dec 2026, when the stack had come apart at Mercury; it is in this repository's history |

**Credit lines:**
`3D model: built by Space Radar from published dimensions and NASA/JPL pictures (public domain)`;
`3D model: built by Space Radar from published dimensions and NASA pictures (public domain)`;
`3D model: built by Space Radar from ESA's published dimensions (no free picture of the craft)`;
`3D model: built by Space Radar from published dimensions and figures by Benkhoff et al. 2021 and Magnafico et al. 2024 (CC BY 4.0)` (BepiColombo's MPO);
`3D model: built by Space Radar from published dimensions and a figure by Benkhoff et al. 2021 (CC BY 4.0)` (Mio);
`3D model: built by Space Radar from ESA's published dimensions and a figure by Michel et al. 2022 (CC BY 4.0)`

No logo, lettering, flag, insignia or plaque is on any of the five. NASA, JPL, SwRI, ESA, JAXA, the JUICE
Science Operations Centre and the papers' authors do not endorse Space Radar, and none of them made or
approved these shapes.

<!-- 0077 W1-a: begin -->
## 3b-15. Release 1.3.0: crewed craft and NASA flagships — Tiangong, Shenzhou orbital module, THEMIS, New Horizons (2026-10-20)

Stage W1-a of release 1.3.0 (internal spec 0077), to the model quality bar of 2026-10-20 ("the quality of
models should be very high"): an agency's own model first, otherwise a detailed build from published numbers
and several photographs. **THEMIS and New Horizons are NASA's own**; **Tiangong, Wentian, Mengtian and the
Shenzhou orbital module are built here in code**, because CMSA publishes no model and its own pictures on its
site carry no free licence. The free pictures used are photographs CMSA's office published in an open paper
(CC BY 4.0 on Commons), China News Service's stills (CC BY 4.0), a photographer's pictures of the full-size
mock-up (CC0) and NASA's (public domain). No picture is in a file; no image-to-3D model was used. The built
cards say "shape built from published dimensions and pictures; details simplified".

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `themis.glb` (105 KB) | THEMIS, the probe NASA flies five of (A, D and E in Earth orbit): NASA's model with its own colours, the booms drawn shorter | NASA 3D Resources (<https://github.com/nasa/NASA-3D-Resources>, "Time History of Events and Macroscale Interactions During Substorms (THEMIS)"; its README, read 2026-10-20: "These assets are free and without copyright.") | public domain (NASA media usage guidelines) |
| `new-horizons.glb` (151 KB) | New Horizons: NASA's printable body and RTG, its dish, tripod, subreflector and feed rebuilt from NASA's 1/12 drawings, in gold blanket with white radiators | NASA Science (<https://science.nasa.gov/3d-resources/new-horizons/>: the STL parts, assembly.pdf and readme.pdf, read 2026-10-20; the page states no terms of its own and links NASA's Brand & Usage Guidelines); NASA's photographs "KSC-05pd2588" (<https://commons.wikimedia.org/wiki/File:KSC-05pd2588~orig.jpg>) and "New Horizons 1" (<https://commons.wikimedia.org/wiki/File:New_Horizons_1.jpg>), public domain, for the colours | NASA media usage guidelines; the photographs are public domain and are not in the file |
| `tiangong.glb` (206 KB) | Tiangong in its T: Tianhe with its node, relay dish, stowed arm and its own pair of wings flat in the plane of the T; Wentian to starboard and Mengtian to port with their outer sections, dishes, arms and platforms; the laboratories' four wings of copper-brown cells on lattice masts, 55.6 m tip to tip | Wikipedia's module pages (16.6 m, 17.9 m, 4.2 m, 55.6 m, 110 m2 a wing, read 2026-10-20); "Rear view of Tiangong Space Station", China Manned Space Engineering Office, CC BY 4.0 (<https://commons.wikimedia.org/wiki/File:Rear_view_of_Tiangong_Space_Station.jpg>); "Tiangong mockup at ZHAL 01" to "06", Shujianyang, CC0 (<https://commons.wikimedia.org/wiki/File:Tiangong_mockup_at_ZHAL_01.jpg>); "Tianhe solar array", China Manned Space Engineering Office, CC BY 4.0 (<https://commons.wikimedia.org/wiki/File:Tianhe_solar_array.jpg>); "Tiangong expansion", Wang Xiang, Zhang Qiao, Wang Wei, CC BY 4.0 (<https://commons.wikimedia.org/wiki/File:Tiangong_expansion.jpg>). A CC BY-SA 4.0 configuration drawing by Shujianyang was looked at only | numbers are facts; the photographs are CC BY 4.0 or CC0 and are not in the file |
| `wentian.glb` (82 KB), `mengtian.glb` (81 KB) | Each laboratory with its two wings, cut from the same build, for a laboratory drawn on its own | as `tiangong.glb` | as `tiangong.glb` |
| `shenzhou-orbital.glb` (36 KB) | The orbital module each Shenzhou crew leaves in orbit: a 2.25 m drum 2.8 m long with a domed front in quilted grey cloth, the docking mechanism, the rendezvous cameras and antennas, the joint where it held the re-entry module | the cited metres of the row `shenzhou` (Wikipedia); "Shenzhou 21 docking with CSS view from CSS 02" and "... view from docking hatch 01", China News Service, CC BY 4.0 (<https://commons.wikimedia.org/wiki/File:Shenzhou_21_docking_with_CSS_view_from_CSS_02.png>, <https://commons.wikimedia.org/wiki/File:Shenzhou_21_docking_with_CSS_view_from_docking_hatch_01.png>) | numbers are facts; the stills are CC BY 4.0 and are not in the file |
| the four built files | The shapes | this project | this repository's licence: `registry/models.yaml`, rows `tiangong`, `wentian`, `mengtian`, `shenzhou-orbital` |

**Credit lines:**
`3D model: NASA`;
`3D model: NASA (the page names no author); dish, tripod and colours added by Space Radar from NASA's drawings`;
`3D model: built by Space Radar from published dimensions and photographs by the China Manned Space Engineering Office (CC BY 4.0) and Shujianyang (CC0)`;
`3D model: built by Space Radar from published dimensions and stills by China News Service (CC BY 4.0)`

No logo, lettering, flag or insignia is on any of these files: the red panels where Tiangong carries its flag
and the white plate where a Shenzhou carries its number are plain. NASA, CMSA, the China Manned Space
Engineering Office, China News Service and the photographers do not endorse Space Radar, and none of them made
or approved these shapes.
<!-- 0077 W1-a: end -->
<!-- 0077 W1-b: begin -->
## 3b-15. Four deep-space craft built from dimensions — Mars Express, Gaia, Hayabusa2, Hope (2026-10-20)

Release 1.3.0, stage W1-b (public #1085 to #1088). **No agency publishes a model of any of the four under terms that allow
a derivative**: NASA's 3D Resources and NASA Science have none of them; ESA's terms for the images on its site allow
"education, editorial and/or information purposes only", and its planetarium models may not be altered; JAXA's terms forbid
altered derivatives of its material; MBRSC publishes no model of Hope. So each file was built in code with the part library
from cited numbers. **No ESA, JAXA or MBRSC picture or model is in a file, on a sheet or derived from.** Mars Express's layout
was read off two NASA/JPL illustrations by Corby Waste (public domain); Gaia's Sun side off DLR's photograph of the full-size
model (CC BY 2.0); Hayabusa2's off DLR's renders (CC BY 2.0) and The Planetary Society's diagram (CC BY 3.0). **Hope has no free
picture of the flight craft**: the mock-up's photographs (CC BY-SA 4.0) and MBRSC's photograph of the deployed craft were looked
at only. ESA's renders on Commons (CC BY-SA 3.0 IGO) and JAXA's 1:20 model (photograph CC BY-SA 4.0) were looked at only. No
image-to-3D model was used. Their cards say "shape built from published dimensions and pictures; details simplified".

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `mars-express.glb` (72 KB) | Mars Express: a black box 1.5 by 1.4 by 1.8 m, a 1.6 m dish, the two relay antennas and Beagle 2's empty ring on the top face, two four-panel wings on D-shaped yokes, 11.9 m tip to tip, the MARSIS dipole and monopole DRAWN SHORTENED (5.6 of 20 m a side, 2 of 7 m) | Wikipedia (<https://en.wikipedia.org/wiki/Mars_Express>); NASA/JPL's illustrations by Corby Waste (<https://commons.wikimedia.org/wiki/File:Mars_Express_illustration_highlighting_MARSIS_antenna.jpg>, <https://commons.wikimedia.org/wiki/File:Mars_Express_over_Tharsis_volcanoes.jpg>); looked at only, ESA's render ESA392355 (<https://commons.wikimedia.org/wiki/File:Mars_Express_ESA392355.jpg>, CC BY-SA 3.0 IGO) (read 2026-10-20). The panels' size is derived; the yokes, the instruments and the radiators are ours | numbers are facts; the illustrations are public domain and are not in the file; NO ESA PICTURE WAS USED |
| `gaia.glb` (97 KB) | Gaia: a twelve-sided sunshield 10 m across, each face a crinkled sheet of foil (blue-violet silver on the Sun side, with six cell panels, the fixed ring and the phased-array antenna; darker grey-silver on the cold side, with the frame's struts); the hexagonal service module; the black thermal tent with the two telescopes' openings 106.5 degrees apart, 3.5 m tall | Wikipedia (<https://en.wikipedia.org/wiki/Gaia_(spacecraft)>), eoPortal (<https://www.eoportal.org/satellite-missions/gaia>), ESA's factsheet; DLR's photograph of the full-size model (<https://commons.wikimedia.org/wiki/File:GAIA_(14050944939).jpg>, CC BY 2.0); looked at only, the model at Le Bourget (CC BY-SA 3.0) and ESA's render (CC BY-SA 3.0 IGO) (read 2026-10-20). The drum, the service module and the panels' sizes are ours | numbers are facts; the photograph is CC BY 2.0 and is not in the file; NO ESA PICTURE WAS USED |
| `hayabusa2.glb` (86 KB) | Hayabusa2: a gold box 1.0 by 1.6 by 1.25 m with two flat antennas, the re-entry capsule, the ion engines' four heads, the sampler horn, two wings of three panels on ladders, 6 by 4.23 m | eoPortal (<https://www.eoportal.org/satellite-missions/hayabusa-2>), Wikipedia (<https://en.wikipedia.org/wiki/Hayabusa2>); DLR's renders (<https://commons.wikimedia.org/wiki/File:Hayabusa2_front_view.jpg>, <https://commons.wikimedia.org/wiki/File:Hayabusa2_side_view.jpg>, CC BY 2.0) and The Planetary Society's diagram (<https://commons.wikimedia.org/wiki/File:20190605_hayabusa-diagram-tpr-01.png>, CC BY 3.0); looked at only, JAXA's 1:20 model (CC BY-SA 4.0) and JAXA's labelled views (read 2026-10-20). The antennas' size, the horn and the instruments are ours | numbers are facts; the renders and the diagram are CC BY and are not in the file; NO JAXA PICTURE WAS USED |
| `hope.glb` (66 KB) | Hope (Emirates Mars Mission): a gold hexagonal prism 2.37 m across and 2.9 m tall, a 1.85 m dark dish, two wings of two panels, the three instruments on one face, 8.0 m tip to tip | eoPortal (<https://www.eoportal.org/satellite-missions/emm-hope>); NO FREE PICTURE; looked at only, the mock-up at IAC 2021 (<https://commons.wikimedia.org/wiki/File:Emirates_Mars_Mission_mockup_at_IAC_2021_01_(cropped).jpg>, CC BY-SA 4.0) and MBRSC's photograph of the deployed craft (read 2026-10-20). The wings' size and place, the dish's depth and the instruments' boxes are ours | numbers are facts; nothing of any picture is in the file |
| all four | The shapes | this project | this repository's licence: `registry/models.yaml`, rows `mars-express`, `gaia`, `hayabusa2`, `hope` |

**Credit lines:**
`3D model: built by Space Radar from published dimensions and NASA/JPL pictures (public domain)`;
`3D model: built by Space Radar from published dimensions and a photograph of the full-size model (CC BY 2.0)`;
`3D model: built by Space Radar from published dimensions, DLR renders (CC BY 2.0) and a Planetary Society diagram (CC BY 3.0)`;
`3D model: built by Space Radar from published dimensions (no free picture of the flight craft)`

No logo, lettering, flag or insignia is on any of the four. NASA, JPL, ESA, DLR, JAXA, MBRSC, the UAE Space Agency, The Planetary
Society and the pictures' authors do not endorse Space Radar, and none of them made or approved this shape.
<!-- 0077 W1-b: end -->

<!-- 0077 W1-c: begin -->
## 3b-15. Three modern Moon landers and Surveyor built from dimensions — Vikram, Odysseus, Blue Ghost, Surveyor (2026-10-20)

Release 1.3.0, stage W1-c (public #1133, #1135, #1136, #267). **No agency or company publishes a model of any of these craft
under terms that allow a derivative**: ISRO, Intuitive Machines and Firefly publish none, and NASA's 3D Resources
(1 583 paths, read 2026-10-20) and NASA Science's 3D models have none of them (NASA's `Firefly` model is a CubeSat). So each
file was built in code, part by part, from cited numbers, with photographs looked at for what the numbers do not say, and
each is drawn **as it came to rest**: Vikram upright with its ramp down;
Odysseus on its side; Blue Ghost upright. No image-to-3D model was used and no picture is in any file. SLIM (#1134) was
built too and not shipped: at the app's framing it did not read as SLIM. No logo and no lettering is on any
mesh. Their cards say "shape built from published dimensions and pictures; details simplified".

ISRO's pictures are under the Government Open Data License – India (GODL-India), which gives "a worldwide, royalty-free,
non-exclusive license to use, adapt, publish (either in original, or in adapted and/or derivative forms) ... for all lawful
commercial and non-commercial purposes", with attribution, and excludes "names, crests, logos and other official symbols"
(Commons' licence text, read 2026-10-20).

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `vikram.glb` (136 KB) | Chandrayaan-3's Vikram lander: the cited 2 by 2 by 1.166 m body in gold blankets, two leaning solar panels, a radiator, the rover's empty bay and its two-part ramp down to the ground, four legs, the four 800 N engines round the interface ring, the dome, NASA's retroreflector, ChaSTE's probe in the ground | ISRO's brochure (<https://www.isro.gov.in/media_isro/pdf/Missions/LVM3/LVM3M4_Chandrayaan3_brochure.pdf>) and mission page (<https://www.isro.gov.in/Chandrayaan3_Details.html>); ISRO's clean-room photographs 03 and 05 (<https://commons.wikimedia.org/wiki/File:Chandrayaan-3_lander_in_clean-room_03.webp>, <https://commons.wikimedia.org/wiki/File:Chandrayaan-3_lander_in_clean-room_05.webp>), its labelled drawings (<https://commons.wikimedia.org/wiki/File:Chandrayaan-3_Lander_Module_-Views.webp>) and Pragyan's picture of Vikram on the Moon (read 2026-10-20) | numbers are facts; the pictures are ISRO's, GODL-India, credit "Indian Space Research Organisation", and are not in the file |
| `odysseus.glb` (67 KB) | Intuitive Machines' Nova-C Odysseus on its side: a hexagonal body 3.938 m tall, black below and white above, two body arrays and the top-deck array, the copper-wrapped tank it rests on, six legs (those under it as stubs) | Wikipedia's "Nova-C" and "IM-1" (read 2026-10-20) for the height, the arrays, the broken leg and the 30 degrees; NASA's photograph of the flight lander (<https://commons.wikimedia.org/wiki/File:Intuitive_Machines%E2%80%99_Nova-C_lunar_lander_(IM_00309)_(cropped).jpg>) | numbers are facts; the photograph is public domain and is not in the file |
| `blue-ghost.glb` (63 KB) | Firefly's Blue Ghost of Mission 1: 2 m tall and 3.5 m wide (cited), a black lower deck, a body whose faces lean in, three arrays, gold blankets, four legs to dish footpads, thruster pods, payloads on the top deck | Firefly (<https://fireflyspace.com/missions/blue-ghost-mission-1/>) and NASA's podcast (<https://www.nasa.gov/podcasts/houston-we-have-a-podcast/blue-ghost-mission-1/>); a photograph of Firefly's full-size mock-up by Blervis (<https://commons.wikimedia.org/wiki/File:Firefly_Blue_Ghost_lander_mockup.jpg>, CC BY 4.0), NASA's rendering (<https://commons.wikimedia.org/wiki/File:Blue_Ghost_Mission_1_rendering.jpg>, public domain) and SpaceX's photograph of the lander in its fairing (<https://commons.wikimedia.org/wiki/File:Blue_Ghost_M1_in_fairing.jpg>, CC0) | numbers are facts; the photographs are CC BY 4.0 (credit "Blervis"), public domain and CC0, and are not in the file |
| `surveyor.glb` (62 KB), `surveyor-3.glb` (64 KB) | Surveyor 1, and Surveyor 3 with its soil sampler: the triangular spaceframe, three lattice legs to crushable footpads, the mast with the 0.855 m² panel and the planar array, the compartments, the camera, the omni booms, the verniers | NSSDCA's Surveyor pages (as `scene/models.js` buildSurveyor cites them) and Wikipedia's "Surveyor 3"; Apollo 12's photographs AS12-48-7134 (<https://commons.wikimedia.org/wiki/File:Apollo12ConradSurveyor.jpg>) and AS12-48-7110, public domain; the Smithsonian's photographs of its Surveyor test vehicle (<https://commons.wikimedia.org/wiki/File:Lunar_Lander,_Surveyor_-_DPLA_-_d6accc3d89e8efa6f2e88962941bf43a_(page_1).jpg>, CC0) | numbers are facts; the photographs are public domain and CC0 and are not in the files |
| all five craft (six files) | The shapes | this project | this repository's licence: `registry/models.yaml`, rows `vikram`, `odysseus`, `blue-ghost`, `surveyor`, `surveyor-3` |

**Credit lines:**
`3D model: built by Space Radar from ISRO's published dimensions and pictures (ISRO, GODL-India)`;
`3D model: built by Space Radar from published dimensions and a NASA photograph (public domain)`;
`3D model: built by Space Radar from Firefly's published dimensions and pictures (NASA, public domain; SpaceX, CC0; Blervis, CC BY 4.0)`;
`3D model: built by Space Radar from NSSDCA's dimensions and NASA's and the Smithsonian's photographs (public domain, CC0)`.

<!-- 0077 W1-c: end -->
<!-- 0077 W2-pbr: begin -->
## 3b-15. SLIM built from dimensions (2026-10-20)

Release 1.3.0, stage W2-pbr (internal #967; public #1134). Built by stage W1-c and held back because the toon ramp drew it as
a yellow box; shipped once the app could draw a file's own materials (`scene/pbr.js`). **JAXA publishes no model of SLIM under
terms that allow a derivative**, and NASA's 3D Resources and NASA Science have none. So it was built in code, part by part,
from JAXA's cited numbers, and drawn **as it came to rest**: on its nose, engines up, one nozzle lost. No image-to-3D model was
used, no picture is in the file, and **no JAXA picture or model is in the file, on a sheet or derived from** (JAXA's figures
were looked at only). No logo and no lettering is on the mesh. Its card says "shape built from published dimensions and
pictures; details simplified".

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `slim.glb` (114 KB) | JAXA's SLIM standing on its nose: the cited 2.4 by 1.7 by 2.7 m, the thin-film cells, the cylindrical tank, five legs with ball absorbers, one main nozzle and the broken mount of the other, twelve 22 N thrusters | JAXA's media kit (<https://global.jaxa.jp/countdown/slim/SLIM-mediakit-EN_2310.pdf>) and press conference of 25 January 2024 (<https://www.isas.jaxa.jp/en/outreach/announcements/files/SLIM-pressconf-20240125.pdf>), their figures looked at only; a photograph of JAXA's quarter-scale model at Expo 2025 by Artem.G (<https://commons.wikimedia.org/wiki/File:SLIM_at_Expo2025_02.jpg>, CC BY 4.0) | numbers are facts; the photograph is CC BY 4.0, credit "Artem.G", and is not in the file; the shape is this project's, under this repository's licence (`registry/models.yaml`, row `slim`) |

**Credit line:** `3D model: built by Space Radar from JAXA's published dimensions; compared with a photograph of JAXA's model by Artem.G (CC BY 4.0)`.

<!-- 0077 W2-pbr: end -->
<!-- 0077 W3-b: begin -->
<!-- 0078 r14-m3: begin -->
## 3b-16. Release 1.4.0, stage M3: five military and amateur craft built from public pictures and numbers, and SWAS from NASA's own model (2026-10-27)

Release 1.4.0, model stage r14-m3 (public #1096 to #1099, #1100 and #1111). **Five of the six files are built here, in code, part by part**
(the private tool `model-from-images`, `assemble.py`, then the public `scripts/bake-own-colours.mjs`), and **one is NASA's own**. No
image-to-3D model was used for any of them and no picture is in any file. No logo and no lettering is on any mesh. Each card says "shape built
from published dimensions and pictures; details simplified" (SWAS: "drawn from a published model").

**For the four US military craft, ONLY PUBLIC, OFFICIALLY RELEASED pictures and numbers were used**: drawings and renders the US Air Force, Space
Force, Navy and Strategic Command released (public domain, the Commons API's `LicenseShortName` read 2026-10-27), and dimensions that Lockheed
Martin's Code One magazine, Air & Space Forces Magazine, Naval Technology, Harris's press release, Gunter's Space Page and Wikipedia print.
Nothing beyond what is public is drawn: a sensor's inside, a payload's layout or a part whose size no page gives is a plain closed shape or left
out, and each row in `registry/models.yaml` says which parts are ours. Two Lockheed Martin pictures (the SBIRS product card) were looked at only.
Milstar (#1120) and DMSP Block 5D-3 (#1095) are NOT built: no clear photograph or detailed art of either is public.

| File | Model | Pictures read off (all public domain unless said) | Used for | Size |
|---|---|---|---|---|
| `wgs.glb` | Wideband Global SATCOM, one design for the ten craft | US Air Force: MC-2941 and 3194626; US Strategic Command's drawing | NORAD 32258, 34713, 36108, 38070, 39168, 39222, 40746, 41879, 42075, 44071 | 65 KB |
| `aehf.glb` | Advanced Extremely High Frequency | US Air Force: "First AEHF" render, AEHF 1; the Operational Test office's drawing | NORAD 36868, 38254, 39256, 43651, 44481, 45465 | 67 KB |
| `muos.glb` | Mobile User Objective System | US Navy: "MUOS new" and "MUOS" | NORAD 38093, 39206, 40374, 40887, 41622 | 82 KB |
| `sbirs-geo.glb` | SBIRS GEO | US Air Force: "SBIRS-GEO 2" and "SBIRS-GEO" | NORAD 37481, 39120, 41937, 43162, 48618, 53355 | 41 KB |
| `ao-7.glb` | AMSAT-OSCAR 7 | AMSAT-Deutschland's photographs of the flight model, LOOKED AT ONLY (not free; nothing is copied); the dimensions are Wikipedia's and AMSAT-DL's | NORAD 7530 | 68 KB |
| `swas.glb` | "Submillimeter Wave Astronomy Satellite (SWAS)" | NASA's own file, <https://science.nasa.gov/3d-resources/submillimeter-wave-astronomy-satellite-swas/> and <https://github.com/nasa/NASA-3D-Resources> ("Source NASA/Christopher R. Meaney") | NORAD 25560 | 92 KB |

**Licence.** The five built files are this project's own work under this repository's licence, from published numbers (facts) and shapes read off
public-domain pictures. NASA 3D Resources says "These assets are free and without copyright." (SWAS), and NASA's Images and Media Usage Guidelines
(<https://www.nasa.gov/nasa-brand-center/images-and-media/>) say that polygon data of 3-dimensional models "generally are not subject to copyright
in the United States" and ask that NASA be acknowledged as the source.

**What is illustrative.** WGS's size (no page gives it: the Boeing 702 family's 40.9 m is used); the width and depth of AEHF's and SBIRS's cores; a
MUOS panel's size and the distance and tilt of its reflectors; the lengths of AO-7's masts. The rows say so, part by part.

**What we changed in SWAS.** Turned as one piece to the app's axes, scaled as one piece to Wikipedia's 1.63 m (the arrays then reach 4.1 m, NASA
Goddard's paper gives 1.5 m a wing from a 1.0 m body), thinned from 12 908 triangles to 12 000, flat colours baked from NASA's materials. **A colour
that is ours:** the cell grid lines (which NASA states mid-grey) are drawn in the violet NASA states for the cells.

**Credit lines:** `3D model: built by Space Radar from public US Air Force drawings and published numbers (public domain sources)` (WGS);
`3D model: built by Space Radar from public US Air Force renders and published numbers (public domain sources)` (AEHF);
`3D model: built by Space Radar from public US Navy art and published numbers (public domain sources)` (MUOS);
`3D model: built by Space Radar from public US Air Force art and published numbers (public domain sources)` (SBIRS GEO);
`3D model: built by Space Radar from published dimensions and AMSAT pictures looked at (nothing copied)` (AMSAT-OSCAR 7);
`3D model: NASA/Christopher R. Meaney` (SWAS).
<!-- 0078 r14-m3: end -->

## 3b-15. Four ESA and EUMETSAT Earth explorers built from dimensions — EarthCARE, Biomass, Swarm, MetOp-SG A1 (2026-10-20)

Release 1.3.0, stage W3-b (public #955, #956, #1101, #993). **No agency publishes a model of any of the four under terms that
allow a derivative**: NASA's 3D Resources and NASA Science have none of them; ESA's terms for the pictures on its site (the ESA
Standard Licence) allow use for information and education, not an altered model, and EUMETSAT and JAXA publish none. So each
file was built in code with the part library from cited numbers. **No ESA, JAXA, EUMETSAT or Airbus picture or model is in a
file.** The layouts were read off pictures that are free (named below, with credit) and off ESA's own photographs and renders
under the ESA Standard Licence, which were looked at only and are on no sheet. **Swarm has no free picture**: it was built from
eoPortal's numbers, its layout read off ESA's pictures and not traced, as its issue asked. No image-to-3D model was used. Their
cards say "shape built from published dimensions and pictures; details simplified".

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `earthcare.glb` (75 KB) | EarthCARE: a white body 4.1 by 2.3 by 2.0 m, the cloud radar's 2.5 m dish out in front looking at the Earth on its tower and truss, the lidar's 620 mm telescope, the radiometer's three telescopes and the imager on the Earth face, five panels of 1.68 by 2.5 m trailing on a 1.9 m yoke, 17.4 m in all | ESA's facts and figures (<https://www.esa.int/Applications/Observing_the_Earth/FutureEO/EarthCARE/Facts_and_figures>) and eoPortal (<https://www.eoportal.org/satellite-missions/earthcare>); ESA's photographs "Cleaning EarthCARE" (<https://commons.wikimedia.org/wiki/File:Cleaning_EarthCARE_ESA25462753.jpg>) and "EarthCARE solar wing deployed" (<https://commons.wikimedia.org/wiki/File:EarthCARE_solar_wing_deployed_ESA24376876.jpeg>), CC BY-SA 3.0 IGO; Syced's photograph of JAXA's 1/50 model (<https://commons.wikimedia.org/wiki/File:Inside_JAXA_Space_Dome_5.jpg>, CC0); looked at only, ESA's renders and photographs on esa.int (read 2026-10-20). The body's size, the dish's place and lean and the instruments' sizes are ours | numbers are facts; the photographs are not in the file |
| `biomass.glb` (94 KB) | Biomass: an orange-gold bus 1.3 by 1.2 by 3.4 m with its black face, the feed's two by two radiators on its wall, one wing of four panels, a three-piece boom of 7.5 m to the 12 m reflector: nine ribs from a hub, the gold mesh in scallops between them, a mast and its cords | eoPortal (<https://www.eoportal.org/satellite-missions/biomass>) and ESA's "The satellite" (<https://www.esa.int/Applications/Observing_the_Earth/FutureEO/Biomass/The_satellite>); ESA's picture "Biomass in orbit" (<https://www.esa.int/ESA_Multimedia/Images/2025/02/Biomass_in_orbit>) and photograph "Rolling Biomass to the cleanroom" (<https://commons.wikimedia.org/wiki/File:Rolling_Biomass_to_the_cleanroom_ESA507406.jpg>), CC BY-SA 3.0 IGO; looked at only, ESA's photographs and renders on esa.int and the satellite's own picture of the opened reflector (read 2026-10-20). The bus's size, the number of ribs and the reflector's tilt are ours | numbers are facts; the pictures are not in the file |
| `swarm.glb` (32 KB) | Swarm (A, B and C, one design): a body 1.5 m wide and 0.85 m high at its ram face, its roof the two arrays, narrowing to the back; the electric field instrument and the Langmuir probes in front; a 4.3 m boom with the optical bench and its star trackers and the scalar magnetometer at the tip; 9.15 m in all | eoPortal (<https://www.eoportal.org/satellite-missions/swarm>); NO FREE PICTURE; looked at only, ESA's photographs and pictures on esa.int (read 2026-10-20). The taper, the ridge and the instruments' sizes are ours | numbers are facts; nothing of any picture is in the file |
| `metop-sg-a.glb` (105 KB) | MetOp-SG A1: a gold body 6.5 by 2.6 by 2.15 m over a dark payload module, IASI-NG with its cooler's shield on top at one end, METimage, Sentinel-5, the microwave sounder and 3MI on the Earth face, one wing of four panels 2.4 by 2.5 m out to the side, 11.75 m from the wall | eoPortal (<https://www.eoportal.org/satellite-missions/metop-sg>) and ESA's MetOp-SG facts and figures; ESA's pictures of the A satellite on Commons (<https://commons.wikimedia.org/wiki/File:MetOp_Second_Generation_A-type_satellite_ESA511182.jpg>, <https://commons.wikimedia.org/wiki/File:MetOp-SG-A_instruments_ESA511184.jpg>, CC BY-SA 3.0 IGO); Don-vip's photographs of A1 at Airbus (<https://commons.wikimedia.org/wiki/File:Metop-SG_A1_avec_IASI-NG-09.jpg> and its series, CC BY-SA 4.0) (read 2026-10-20). The instruments' sizes and places are ours | numbers are facts; the pictures are not in the file |
| all four | The shapes | this project | this repository's licence: `registry/models.yaml`, rows `earthcare`, `biomass`, `swarm`, `metop-sg-a` |

**Credit lines:**
`3D model: built by Space Radar from ESA's and eoPortal's published dimensions; compared with photographs by ESA (CC BY-SA 3.0 IGO) and Syced (CC0)`;
`3D model: built by Space Radar from ESA's and eoPortal's published dimensions; compared with ESA's pictures (CC BY-SA 3.0 IGO)`;
`3D model: built by Space Radar from eoPortal's published dimensions`;
`3D model: built by Space Radar from eoPortal's and ESA's published dimensions; compared with pictures by ESA (CC BY-SA 3.0 IGO) and Don-vip (CC BY-SA 4.0)`

No logo, lettering, flag or insignia is on any of the four. ESA, JAXA, EUMETSAT, Airbus, the pictures' authors and eoPortal do
not endorse Space Radar, and none of them made or approved this shape.
<!-- 0077 W3-b: end -->
<!-- 0077 W3-c: begin -->
## 3b-16. China's landers and rovers and the Lunokhods built from dimensions — Zhurong, Chang'e 3 and 4, Yutu, Chang'e 5 and 6, Lunokhod 1 and 2 (2026-10-20)

Release 1.3.0, stage W3-c (public #1124, #1125, #1126, #1127). **No agency publishes a model of any of these craft under terms
that allow a derivative**: CNSA and Lavochkin publish none, and NASA's 3D Resources and NASA Science's 3D models have none of
them (read 2026-10-20). So each file was built in code, part by part, from cited numbers, with photographs looked at for what
the numbers do not say, and each is drawn **as it stands now**: the Chang'e 3 and 4 landers with their rovers gone and both
ramps down; the Chang'e 5 lander with its ascender gone (Chang'e 6's site wears the same file: the same design); Zhurong with
its wings spread; the Lunokhods with their lids open. No image-to-3D model was used and no picture is in any file. The flags are
drawn as plates; no logo and no lettering is on any mesh. Photographs under share-alike licences (the museums' mock-ups) were
looked at only: nothing was traced from them. Their cards say "shape built from published dimensions and pictures; details
simplified".

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `zhurong.glb` (81 KB) | Zhurong on Mars: the cited 2.6 by 3 by 1.85 m, the gold body under its gold-foil deck with two round windows, dust-tinted wings in gold frames, four swept wings, the mast and camera head, MarSCoDe, the climate station, the dish, the whips, six wheels on the suspension's beams | Wikipedia's "Zhurong (rover)" and zh.wikipedia's "祝融号火星车" (read 2026-10-20); the selfie with the lander (<https://commons.wikimedia.org/wiki/File:Zhurong-with-lander-selfie.png>, CNSA via China News Service, CC BY 4.0); the payload layout of Li et al. 2021 (<https://commons.wikimedia.org/wiki/File:Zhurong_payload.jpg>, CC BY 4.0); Regnart's suspension drawing (<https://commons.wikimedia.org/wiki/File:ZhurongFahrwerk.jpeg>, CC0) | numbers are facts; the pictures are not in the file |
| `change-3.glb` (122 KB), `change-4.glb` (121 KB) | The Chang'e 3 and Chang'e 4 landers: an octagonal body 0.83 m off the ground, four legs 4.76 m across the pads, two panels, the main engine, eight thruster pods, both ramps down, the deck's camera, dish and whip; Chang'e 3 with its ultraviolet telescope and EUV camera, Chang'e 4 with its three LFS antennas | eoPortal's "Chang'e-3" (<https://eoportal.org/satellite-missions/chang-e-3>) and Wikipedia's "Chang'e 4" (read 2026-10-20); Yutu-2's pictures of the lander (<https://commons.wikimedia.org/wiki/File:ChangE-4_-_PCAM.png>, <https://commons.wikimedia.org/wiki/File:ChangE-4_-_PCAM_(51216550288).png>, CSNA/Siyu Zhang/Kevin M. Gill, CC BY 2.0); the lander's own picture of Yutu-2 leaving (<https://commons.wikimedia.org/wiki/File:Yutu-2_leaving_Chang_e-4-iau1901a.jpg>, CNSA, CC BY 4.0) | numbers are facts; the pictures are not in the files |
| `yutu.glb` (95 KB) | Yutu (and Yutu-2, the same design, which has no site of its own): the cited 1.5 by 1 by 1.1 m body, two panels, the mast with its cameras 1.5 m up and the dish, the arm, six wheels on rocker and bogie | zh.wikipedia's "玉兔号月球车" and "嫦娥四号", eoPortal's "Chang'e-3" (read 2026-10-20); Yutu on the Moon (<https://commons.wikimedia.org/wiki/File:Yutu_rover.jpg>, IHEP/CAS, CC BY 4.0); Yutu-2 on the far side (<https://commons.wikimedia.org/wiki/File:ChangE-4,_Yutu-2.png>, CSNA/Siyu Zhang/Kevin M. Gill, CC BY 2.0) | numbers are facts; the pictures are not in the file |
| `change-5.glb` (118 KB) | The Chang'e 5 lander, also drawn for Chang'e 6: the Chang'e 3 structure (cited), the ascender's empty seat, two arrays, the drill's column, the arm raised with its scoop, the flag on its boom | eoPortal's "Chang'e-5" (<https://www.eoportal.org/satellite-missions/chang-e-5>) and zh.wikipedia's "嫦娥五号" (read 2026-10-20); China News Service's pictures of the flight lander in test and its rendering of the flag (<https://commons.wikimedia.org/wiki/File:Chang-e_5_assembly_factory_test_1.png>, <https://commons.wikimedia.org/wiki/File:Chang-e_5_lander_ascender_assembly_test.png>, <https://commons.wikimedia.org/wiki/File:Chang-e-5-Lander-Flag.png>, CC BY 4.0) | numbers are facts; the pictures are not in the file |
| `lunokhod-1.glb` (164 KB), `lunokhod-2.glb` (165 KB) | Lunokhod 1 and 2: the tub 1.7 by 1.6 m and 1.35 m high (cited), the round lid open with its cells, eight wire wheels, the TV cameras (Lunokhod 2's third high one), the cone and helical antennas, the retroreflector, the telephotometers | Wikipedia's "Lunokhod 1" and "Lunokhod 2" (read 2026-10-20); Lunokhod 2's model in Kaluga (<https://commons.wikimedia.org/wiki/File:Lunokhod_2_in_Kaluga_01.jpg>, <https://commons.wikimedia.org/wiki/File:Lunokhod_2_in_Kaluga_02.jpg>, Stolbovsky, CC BY 4.0); Lunokhod 1's full-size model (<https://commons.wikimedia.org/wiki/File:Lunokhod_1_moon_rover_(MMA_2011)_(1).JPG>, Armael, CC0); the Evergreen replica (<https://commons.wikimedia.org/wiki/File:USSR_Lunokhod_1_(6586684979)_(6).jpg>, Clemens Vasters, CC BY 2.0) | numbers are facts; the pictures are not in the files |
| all seven | The shapes | this project | this repository's licence: `registry/models.yaml`, rows `zhurong`, `change-3`, `change-4`, `yutu`, `change-5`, `lunokhod-1`, `lunokhod-2` |

**Credit lines:**
`3D model: built by Space Radar from published dimensions and pictures (CNSA via China News Service, CC BY 4.0; Li et al. 2021, CC BY 4.0; Regnart, CC0)`;
`3D model: built by Space Radar from published dimensions and pictures (CNSA/Siyu Zhang/Kevin M. Gill, CC BY 2.0; CNSA, CC BY 4.0)`;
`3D model: built by Space Radar from published dimensions and pictures (IHEP/CAS, CC BY 4.0; CNSA/Siyu Zhang/Kevin M. Gill, CC BY 2.0)`;
`3D model: built by Space Radar from published dimensions and pictures (China News Service, CC BY 4.0)`;
`3D model: built by Space Radar from published dimensions and photographs of museum models (Stolbovsky, CC BY 4.0; Armael, CC0; Clemens Vasters, CC BY 2.0)`.

CNSA, China News Service, the Chinese Academy of Sciences, Lavochkin, the museums and the pictures' authors do not endorse
Space Radar, and none of them made or approved this shape.

<!-- 0077 W3-c: end -->
<!-- 0078 r14-m8: begin -->
## 3b-r14-m8. Four landers built from dimensions — Luna 16, Mars Pathfinder and Sojourner, Phoenix, Mars 3 (2026-10-27)

Release 1.4.0, stage r14-m8 (public #1128, #1130, #1131, #1132). **No agency publishes a model of any of these craft that is
free to use**: NASA's 3D Resources on GitHub (1 583 paths), science.nasa.gov/3d-resources (377 entries) and NASA Science's
3D-type resources have **no** Phoenix, Mars Pathfinder or Sojourner (they have the Viking lander, InSight, the Mars Exploration
Rovers, Curiosity, Perseverance, Ingenuity and orbiters; read 2026-10-26), and Lavochkin publishes none of the Soviet ones. So each
file was built in code, part by part, from cited numbers, with photographs looked at for what the numbers do not say, and each
is drawn **as it stands now**: Luna 16's descent stage with the ascent stage gone and the drill arm raised; Pathfinder with its
three petals open, the airbags heaped and Sojourner standing beside it (where is ours: it moved); Phoenix with both fan arrays
open; the Mars 3 capsule with its four petals open. No image-to-3D model was used and no picture is in any file. No logo and no
lettering is on any mesh. Photographs under share-alike licences were looked at only: nothing was traced from them. Their cards
say "shape built from published dimensions and pictures; details simplified".

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `luna-16.glb` (131 KB) | Luna 16's descent stage: two big cream tanks side by side, four silver gas bottles, four legs 3.3 m across with their round pads (cited), the empty cradle, the drill arm raised, the camera and two whip aerials | Orbital Focus's "Luna 16" (<https://orbitalfocus.uk/Diaries/Luna/Luna16.php>) for the 3.3 m, the four legs and the parts; Stolbovsky's photographs of the copy in Kaluga (CC BY 4.0), Krassotkin's (CC0) and Denis Nosov's (CC0), the 1970 stamp and LRO's picture (public domain) | this project's shape from facts; the pictures looked at, credited in the row |
| `pathfinder.glb` (152 KB) | Mars Pathfinder: the tetrahedral lander with three open petals of cells, the ramps, the 0.8 m imager mast, the high-gain disc, three low-gain rods, the windsock pole, the airbags heaped, and Sojourner (0.65 by 0.48 by 0.30 m, six wheels on rocker-bogie) | NSSDCA's and Wikipedia's pages for Pathfinder and Sojourner; NASA's press-kit drawings and PIA04305, PIA04306, PIA04312, PIA04315 (public domain); the Smithsonian's flight-spare rover (CC0); Clemens Vasters' and Stéphane Gallay's photographs of the full-size model (CC BY 2.0) | this project's shape from facts; the pictures looked at, credited in the row |
| `phoenix.glb` (124 KB) | Phoenix: the 1.5 m cream deck with its copper edge, two ten-sided fan-fold arrays (7.0 m2, cited), three corrugated legs, the 2.35 m arm, the camera mast, the MET mast, TEGA, MECA, the lidar | Wikipedia's "Phoenix (spacecraft)" and NSSDCA's 2007-034A; NASA/JPL's assembly photographs, Phoenix's own pictures of its deck and arm and NASA's drawings (public domain) | this project's shape from facts; the pictures looked at, credited in the row |
| `mars-3.glb` (73 KB) | The Mars 3 landing capsule: a sphere 1.2 m across (cited) with its belt of ports, the black corrugated instrument box, the camera and sensor tubes, four aerials and four riveted petals open | Wikipedia's "Mars 3"; the Museum of Cosmonautics' and Armael's photographs of the 1:1 mock-up (CC0), Stolbovsky's of the copy in Kaluga (CC BY 4.0), NASA's pictures of the models (public domain) | this project's shape from facts; the pictures looked at, credited in the row |
| all four | The shapes | this project | this repository's licence: `registry/models.yaml`, rows `luna-16`, `pathfinder`, `phoenix`, `mars-3` |

**Credit lines:**
`3D model: built by Space Radar from published dimensions and photographs of museum models (Stolbovsky, CC BY 4.0; Krassotkin, CC0; Denis Nosov, CC0; NASA/GSFC/Arizona State University, public domain)`;
`3D model: built by Space Radar from published dimensions and pictures (NASA/JPL, public domain; The National Air and Space Museum, CC0; Clemens Vasters and Stéphane Gallay, CC BY 2.0)`;
`3D model: built by Space Radar from published dimensions and NASA/JPL photographs (public domain)`;
`3D model: built by Space Radar from published dimensions and photographs of museum models (Armael, CC0; Museum of Cosmonautics, CC0; Stolbovsky, CC BY 4.0)`.

NASA, JPL, Lavochkin, the museums and the pictures' authors do not endorse Space Radar, and none of them made or approved this shape.

<!-- 0078 r14-m8: end -->
<!-- b190-probes: begin -->
## 3b-b190-probes. The Venera 9 and 10 landers built from dimensions (2026-11-05)

Release 1.9.0, batch E (internal #1076). **No agency publishes a model of a Venera lander that is free to use**: NASA's 3D Resources on
GitHub (1 199 files, read 2026-11-05) has no Venera, Vega, Mariner 10 or Ranger, and none of the Soviet or Russian agencies publishes one that
was found. The file was built in code, part by part, from cited numbers and from the photographs of the 1:1 replica of the Venera 9 lander in
the Tsiolkovsky Museum, Kaluga, and is drawn **as the replica stands**, its landing ring whole. It is routed to the Venera 9 and Venera 10
sites (twins of one design); every other Venus site is still a mark. No image-to-3D model was used and no picture is in the file. No logo and
no lettering is on the mesh. The photograph under a share-alike licence was looked at only: nothing was traced from it. The card says "shape
built from published dimensions and pictures; details simplified".

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `venera-9.glb` (214 KB) | The Venera 9 and 10 lander: a polished steel ball about a metre across with its cream upper shell and instrument boxes, eighteen steel legs, the hollow landing ring, the 2.2 m drag plate and the cylinder with its spiral of band | Schroeder, Bayandor and Samareh's paper on Venera-type landers (NASA NTRS 20170002533) for the metre-wide ball, the 80 cm pressure vessel, the eighteen legs, the hollow ring and the 2.4 m shell; Wikipedia's "Venera 9" for the 660 kg and the parts; Stolbovsky's and DonSimon's photographs of the replica in Kaluga (CC BY 4.0); the U.S. Navy's photograph of the Venera 12 cut-away and the first picture from Venus (public domain) | this project's shape from facts; the pictures looked at, credited in the row |

**Credit line:**
`3D model: built by Space Radar from published dimensions and photographs of the replica in Kaluga (Stolbovsky, CC BY 4.0; DonSimon, CC BY 4.0)`.

NASA, the Tsiolkovsky Museum and the pictures' authors do not endorse Space Radar, and none of them made or approved this shape.

<!-- b190-probes: end -->
<!-- layers-4: begin -->
## 3b-layers-4. Landers and probes on surfaces built from dimensions — Huygens, Luna 9, 13, 23 and 24, Venera 7 and 13, VEGA, Beagle 2 (2026-12-21)

Batch layers-4 (forge #125 for Huygens). **No agency publishes a free model of these craft as they are on the ground**: NASA's 3D Resources
on GitHub (read 2026-12-21) has Huygens only as the closed entry assembly inside the Cassini model (a 660-triangle gold cone; the descent
module that landed is not in it), and none of the Lunas, Veneras, VEGA or Beagle 2. Each file was built in code, part by part, from cited
numbers and from photographs of museum replicas and the craft's own pictures, and is drawn **as it is on the ground**: Huygens's descent
module without the heat shield it dropped; Luna 9 and 13 with their petals open (Luna 13 with its two booms out); Luna 24's descent stage
with its drill rig and Luna 23 lying on its side with its ascent stage, both started from our own `luna-16.glb`; Beagle 2 partly opened,
two arrays out (which two is not resolved by HiRISE, and the card says so). Venera 8 wears Venera 7's capsule, Venera 14 Venera 13's lander,
VEGA 2 VEGA 1's and Venera 11 and 12 the Venera 9 file, each under a name that says whose design it is. No image-to-3D model was used and no
picture is in a file. No logo and no lettering is on a mesh. Photographs under a share-alike licence were looked at only: nothing was traced
from them. Each card says "shape built from published dimensions and pictures; details simplified".

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `huygens.glb` (75 KB) | ESA's Huygens descent module on Titan: the 1.3 m fore dome and its spin vanes, the riveted after cone, the parachute box, cones, vents and bridles on top, the radar horns, the two HASI booms, the DISR head | Wikipedia's "Huygens (spacecraft)" for the 1.3 m and the 2.7 m shield (not drawn); ESA's cut-away of the platform and NASA/JPL's view of the probe (public domain); David Monniaux's photograph of the full-size model (CC BY-SA 3.0, looked at only) | this project's shape from facts; the pictures looked at, credited in the row |
| `luna-9.glb` (75 KB) | Luna 9's 58 cm capsule, its four petals open, four whip antennas and four rods up, the camera turret | Wikipedia's "Luna 9" for the 58 cm, the 99 kg and the four petals; Stolbovsky's photograph of the replica in Moscow (CC BY 4.0); two more replicas' photographs (CC BY-SA 4.0, looked at only) | the same |
| `luna-13.glb` (76 KB) | Luna 13's capsule: the same, under its quilted blanket, with two camera turrets and the two spring booms laid out (the penetrometer, the densitometer) | Wikipedia's "Luna 13" for the 113 kg, the two booms and the two cameras; the photographs as for `luna-9.glb`, and one of the Luna 13 type (CC BY-SA 4.0, looked at only) | the same |
| `luna-24.glb` (132 KB) | Luna 24's descent stage, Luna 16's drill arm taken off and the Ye-8-5M's tall drill rig at its side, the ascent stage gone | our `luna-16.glb`; Wikipedia's "Luna 24" and "Luna 23" for the 3.96 m, the 50 cm capsule and the 2.5 m drill; the Memorial Museum of Cosmonautics' photograph of the replica (CC0); LROC's picture of Mare Crisium (public domain); a Prague photograph (CC BY-SA 4.0, looked at only) | the same |
| `luna-23.glb` (155 KB) | Luna 23 lying on its side: the same stage and rig with the ascent stage still on it, its tank, spheres, instrument drum and 50 cm capsule | the same as `luna-24.glb`; Wikipedia's "Luna 23" for 'lying on its side' | the same |
| `venera-7.glb` (44 KB) | The 3MV landing capsule of Venera 7 (and of Venera 8's design): a 1 m near-sphere in its dark coat, the red rim, the blue deck, the striped dome of the helical antenna, the ladder antenna, handles and straps | Wikipedia's "Venera 4" for the family's 1 m, "Venera 7" and "Venera 8" for the rest; the photographs of two museum models (CC BY-SA 4.0, looked at only) | the same |
| `venera-13.glb` (180 KB) | The Venera 13 and 14 lander: the Venera 9 lander's parts with the toothed ring, the drill and sampler, the penetrometer's arm laid out, the colour chart and a lens cover on the ground | the `venera-9.glb` sources; Wikipedia's "Venera 13"; Venera 13's own panorama and the U.S. Navy photograph of the cut-away (public domain) | the same |
| `vega.glb` (167 KB) | The VEGA 1 and 2 lander: the Venera 9 lander's parts with the drill and sampler, no cameras (it landed at night) | the `venera-9.glb` sources; Wikipedia's "Vega 1"; the U.S. Navy photograph of the cut-away (public domain); the Zhytomyr replica's photograph (CC BY-SA 4.0, looked at only) | the same |
| `beagle-2.glb` (45 KB) | Beagle 2 partly opened: the 1 m gold base with its arm stowed, the lid laid back, two disc arrays out and two folded | Wikipedia's "Beagle 2" for the 1 m, the 0.25 m, the 33.2 kg and the arrays; HiRISE's picture (NASA/JPL-Caltech/University of Arizona/University of Leicester, public domain); the Science Museum replica's photograph (CC BY-SA 4.0, looked at only) | the same |

**Credit line:**
`3D model: built by Space Radar from published dimensions and pictures` (each row of registry/models.yaml names its own pictures and their authors).

NASA, ESA, the museums and the pictures' authors do not endorse Space Radar, and none of them made or approved these shapes.
<!-- layers-4: end -->
<!-- layers-9: begin -->
## 3b-layers-9. Ground objects built from dimensions — the Luna 17 and 21 landing stages, the Pioneer Venus Day Probe, Gagarin's Start, SLC-40 (2026-12-22)

Batch layers-9: the ground objects that were still drawn generic or only as a mark. **No agency publishes a free model of any of
them**: NASA's 3D Resources on GitHub (read 2026-12-22) has no Ye-8 craft and no Pioneer Venus probe, and no model of either pad was
found from SpaceX, the Space Force or Roscosmos. Each file was built in code, part by part, from cited numbers and from pictures, and
is drawn **as it stands now**: the Ye-8 landing stage of Luna 17 and Luna 21 with its rover gone and both pairs of ramps down (started
from our own `luna-16.glb`; whether both pairs went down is not published, and the card says so); the Pioneer Venus Day Probe upright
on its heat shield's nose (how it came to rest is not known, and the card says so); Gagarin's Start and SLC-40 with no rocket on
them. Gagarin's Start's pit is 45 m deep; the map stands a ground model's lowest point on its ground, so the pit is drawn 4 m deep,
and the card says so. No image-to-3D model was used and no picture is in a file. No logo and no lettering is on a mesh. Photographs
under a share-alike licence were looked at only: nothing was traced from them. Each card says "shape built from published dimensions
and pictures; details simplified".

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `luna-17.glb` (131 KB) | The Ye-8 landing stage (KT) Lunokhod 1 and 2 drove off: Luna 16's descent stage without its drill arm, camera and whip antennas, the rover's empty platform, four ladder ramps down | our `luna-16.glb`; Wikipedia's "Lunokhod programme", "Luna 17" and Russian Wikipedia's "Луна-17"; the Soviet Post's 1971 stamp of Luna 17 with Lunokhod 1 (public domain); LROC's pictures of both sites (NASA/GSFC/Arizona State University, public domain) | this project's shape from facts; the pictures compared, credited in the row |
| `pioneer-venus-small.glb` (15 KB) | The Pioneer Venus Day Probe: the 0.76 m heat shield, the striped aft cover, the antenna, the two windows, the temperature sensor | Wikipedia's "Pioneer Venus Multiprobe" for the 0.8 m, the 90 kg and the parts; NSSDCA for the shield's kind; NASA Ames's photograph of the Multiprobe, December 1976 (public domain) | the same |
| `baikonur-site-1.glb` (107 KB) | Gagarin's Start with no rocket: the 250 m by 100 m pit (drawn 4 m deep), the platform, the launch ring and four support arms, the lowered service towers, the cable mast, four floodlight masts | the ICOMOS–IAU Thematic Study 2, case study 13 ("Baikonur") for the 250 x 100 m and 45 m; Wikipedia's "R-7 Semyorka"; NASA's photograph by Bill Ingalls, 2008 (public domain); two photographs by Nikolai Bulykin, 2026 (CC BY-SA 4.0, looked at only) | the same |
| `slc-40.glb` (102 KB) | Space Launch Complex 40 with no rocket: the pad and flame trench, the mount, the transporter-erector lowered, the crew access tower (300 ft) and its arm, four lightning towers and their wires | the FAA's written re-evaluation for the tower's 300 ft; Wikipedia's "Cape Canaveral Space Launch Complex 40" and "Falcon 9"; NASA's photograph of the Crew-9 launch by Keegan Barber (public domain); SpaceX's aerial view of the pad (CC0) | the same |

**Credit line:**
`3D model: built by Space Radar from published dimensions and pictures` (each row of registry/models.yaml names its own pictures and their authors).

NASA, the FAA, SpaceX, Roscosmos, ICOMOS, the IAU and the pictures' authors do not endorse Space Radar, and none of them made or approved these shapes.
<!-- layers-9: end -->
<!-- layers-12: begin -->
## 3b-layers-12. Launch pads built from dimensions — LC-39A, SLC-41, SLC-4E, ELA-4 (2026-12-22)

Batch layers-12: four of the busiest pads in Launch Library's list, each of which was drawn as the generic launch platform. **No
agency or operator publishes a free model of any of them** (none was found from NASA, SpaceX, ULA, the Space Force, ESA or CNES).
Each file was built in code, part by part, from cited numbers and from pictures, and is drawn **as it stands between launches, with
no rocket on it**: LC-39A without its crew access arm (removed in February 2026) and without the erector, which waits in the hangar;
SLC-41 without the launch platform, which waits in the Vertical Integration Facility; SLC-4E with its erector lowered; ELA-4 with its
mobile gantry rolled back. ELA-4's flame trenches are 28.5 m deep below the rocket; the map stands a ground model's lowest point on its
ground, so they are drawn as shallow channels, and the card says so. No image-to-3D model was used and no picture is in a file. No
logo and no lettering is on a mesh. Photographs under a share-alike licence were looked at only: nothing was traced from them. Each
card says "shape built from published dimensions and pictures; details simplified".

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `lc-39a.glb` (45 KB) | Launch Complex 39A today: the raised hardstand and its mound, the flame trench and deflector, the launch mount, the fixed service structure with its 80 ft lightning mast and cable (347 ft), the 290 ft water tower | NASA's KSC fact sheet "Launch Complex 39-A & 39-B" (2004) for the hardstand, the FSS, the mast, the trench and the water tower; collectSPACE (2018) for the crew level; Development Today and Spaceflight Now (February 2026) for the arm's removal; NASA's photograph of the Axiom-3 launch (public domain); a Commons photograph of the pad in 2026 (looked at only) | built by Space Radar; ours |
| `slc-41.glb` (78 KB) | Space Launch Complex 41 between launches: the hardstand, the exhaust duct, the platform's pedestals and rails, the 200 ft crew access tower and its arm, four lightning towers and their wires | Space.com and collectSPACE (2015) for the tower's 200 ft, the clean pad and its four lightning towers; NASA's aerial photograph before the Boeing Crew Flight Test (public domain) | the same |
| `slc-4e.glb` (29 KB) | Space Launch Complex 4E with no rocket: the deck, the duct's opening, the mount, the rust-brown transporter-erector lowered with its A-frame foot, floodlight masts, the earth banks | Wikipedia's "Falcon 9" (70 m) and "Vandenberg Space Launch Complex 4"; NASA's photographs of SPHEREx and PUNCH on the pad, March 2025 (public domain) | the same |
| `ela-4.glb` (81 KB) | ELA-4 with no rocket: the launch table and its deflector cages, the two flame trenches (drawn shallow), the mast and its yellow arms folded, the 90 m mobile gantry rolled back 120 m, four lightning masts, the 92 m water tower | ESA's "Ariane 6: the launch zone" for the 90 m, 120 m, 13 m and 92 m; ESA's launch pad infographic (2024); ESA's photograph of ELA-4 in 2023 (Commons, CC BY-SA 3.0 IGO, looked at only) | the same |

Launch Library's Space Launch Complex 40 and Baikonur Site 31/6 rows wear layers-9's `slc-40.glb` and `baikonur-site-1.glb` (31/6 as
the R-7 pad it was built after; its card says its own pit and service platform are not drawn). No new file for either.

**Credit line:**
`3D model: built by Space Radar from published dimensions and pictures` (each row of registry/models.yaml names its own pictures and their authors).

NASA, ULA, SpaceX, the Space Force, ESA, CNES, Arianespace and the pictures' authors do not endorse Space Radar, and none of them made or approved these shapes.
<!-- layers-12: end -->
<!-- 0077 W3-a: begin -->
## 3b-16. NASA science craft built from dimensions — IRIS, TIMED, TRACERS, SERT 2, ISIS 1 (2026-10-20)

Release 1.3.0, stage W3-a (public #1090, #1091, #1092, #1094, #1110). **NASA 3D Resources (its 1 583 paths) and NASA Science's 3D
models have none of these five**, so each was built in code, part by part, from cited numbers, and compared side by side with
the pictures below from four angles and more. No image-to-3D model was used and no picture is in any file. No logo and no lettering
is on any mesh. Their cards say "shape built from published dimensions and pictures; details simplified". Two of them carry long thin
parts DRAWN SHORT, because the app scales a model's longest side to one unit: ISIS 1's sounder dipoles (6.0 and 3.0 m tip to tip
against 73 and 18.7 m) and TRACERS' four electric-field booms (1.25 m of their 3 m). Each row of `registry/models.yaml` cites every
number and says what is ours.

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `iris.glb` (114 KB) | IRIS as it flies: door open, both wings out, silver flight blankets | De Pontieu et al. 2014 (Solar Physics 289:2733, CC BY 4.0, figures 7 and 8); NASA's photographs (<https://commons.wikimedia.org/wiki/File:IRIS_spacecraft_model.png>, KSC-2013-2109) and Goddard's render (<https://commons.wikimedia.org/wiki/File:IRIS_satellite.jpg>) | public domain; CC BY 4.0 (the paper) |
| `timed.glb` (148 KB) | TIMED: the bus, the optical bench with the four TIDI telescopes, GUVI, two four-panel wings | TIMED QuickFacts and the CDR (spdf.gsfc.nasa.gov); NASA's render (<https://commons.wikimedia.org/wiki/File:TIMED.jpg>); APL's photographs looked at only | public domain |
| `tracers.glb` (69 KB) | TRACERS (both craft): the black octagon, its cells, brackets and booms (booms drawn short) | Miles et al. 2025 and Bonnell et al. 2025 (Space Sci. Rev.); NASA's turntable (<https://commons.wikimedia.org/wiki/File:TRACERS_spacecraft_turntable_(30fps_4k).webm>); SpaceX's encapsulation photograph (CC0) | public domain; CC0 |
| `sert-2.glb` (126 KB) | SERT 2 on its Agena D, both wings out, its two ion thrusters | NASA's reports (NTRS 19710002423, 19720019048, 19710013187); NASA's painting C-70-2041 and the Tank 5 photograph (Commons) | public domain |
| `isis-1.glb` (134 KB) | ISIS 1: the drum of cells and its crossed sounder dipoles (drawn short) | NRC Science Dimension 1969 (looked at only) and NSSDCA; NSSDCA's photograph of the flight craft (<https://nssdc.gsfc.nasa.gov/planetary/image/isis_1.jpg>) | public domain |

**Credit lines:** `3D model: built by Space Radar from ... published dimensions; compared with ...` (each row's `credit:`).

### Hubble rebuilt, and Webb re-baked, for the physically based look

`hubble.glb` was NASA's (A) file, 7 670 triangles of plain cylinders and two flat plates; it is replaced by a build in code at
flagship detail from cited dimensions and NASA's Servicing Mission 4 photographs (public domain), with (A) used for its proportions
only (its row says so). `jwst.glb` is re-baked from NASA's larger (A) file with its gold mirror segments as their own part (row `jwst`).

| `hubble.glb` (408 KB) | Hubble as it has flown since SM4: silver foil, white NOBL and radiator panels, SA3 wings, door open | NASA's SM4 photographs (Commons, e.g. <https://commons.wikimedia.org/wiki/File:HST-SM4.jpeg>); NASA 3D Resources' Hubble (A) for proportions | public domain |

<!-- 0077 W3-a: end -->
<!-- 0078 r14-m1: begin -->
## 3b-rocket-stages. Spent rocket stages built in code from published dimensions (2026-10-27)

Release 1.4.0, stage r14-m1 (public #1160, #1164, #1165, #1166, #1167, #1169; tracker #1172). **No free agency or operator model
of any of these six stages was found**: none of NASA 3D Resources' 1 583 paths (its file listing, read 2026-10-26) is a Delta II
second stage, a Centaur, a Falcon 9 second stage, an H-IIA second stage or a Kosmos-3M second stage, and a web search for an
official free model of any of them found none. Each was built in code by the parametric stage builder (`tools/stage-builder/`), from cited metres, and compared side by side
with the photographs below. No image-to-3D model was used; no picture is in any file; no logo and no lettering is on any mesh. Their
cards say "shape built from published dimensions and pictures; details simplified". Each row of `registry/models.yaml` cites every
number and says what is ours. Pictures whose licence is CC BY-SA were looked at only: nothing of them is in a file.

| File | What | What it was compared with | Terms |
|---|---|---|---|
| `delta2-stage.glb` (64 KB) | Olive primer-green barrel between two white bands, bare lower dome, red helium spheres, grey bell (#1164) | Delta-K second stage for Delta 294 mission (KSC-02PD-2059) (NASA); Delta-K second stage for Delta 294 mission (KSC-02PD-2058) (NASA); Delta II second stage (KSC-07PD-0126) (NASA/George Shelton); Delta II 7920 second stage (KSC-03PD-2886) (NASA) | ours, from published dimensions; the pictures above only looked at |
| `atlas5-centaur.glb` (87 KB) | Stainless balloon-tank barrel, gold blanket at the aft bulkhead, RL10 with its black nozzle extension (#1165) | Centaur Upper Stage Installation Recognizes Trailblazing Space Program (8706287) (U.S. Space Force); Centaur 6A Rocket in the Space Power Chambers Shop Area (GRC-1964-C-71099) (NASA Lewis Research Center); Centaur Removal From Transporter into Work Stand at VPF (SDASM Archives) | ours, from published dimensions; the pictures above only looked at |
| `centaur-d.glb` (118 KB) | Two RL10 bells under a ribbed stainless bulkhead, stainless tank, forward truss with boxes and foil (#1166) | Centaur 6A Rocket in the Space Power Chambers Shop Area (GRC-1964-C-71099) (NASA Lewis Research Center); Centaur 1964 71100L (NASA); Centaur Removal From Transporter into Work Stand at VPF (SDASM Archives); 1965 Typical Atlas Centaur Stages (SDASM Archives) | ours, from published dimensions; the pictures above only looked at |
| `falcon9-stage2.glb` (84 KB) | White tank, black engine section, the Merlin Vacuum's long dark nozzle extension (#1167) | Falcon 9 second stage fuel tank (Steve Jurvetson, Flickr) (Steve Jurvetson); Merlin nozzle (Steve Jurvetson, Flickr) (Steve Jurvetson); THAICOM 8 (27182484081) (SpaceX); THAICOM 8 (27182485331) (SpaceX) | ours, from published dimensions; the pictures above only looked at |
| `h2a-stage2.glb` (82 KB) | Cream insulated barrel, metal forward flange with its bolts and vent loop, black open aft skirt, LE-5B (#1169) | H-IIA F34-2ndStage01 (Cabinet Office, Government of Japan); H-IIA F35-2ndStage01 (Cabinet Office, Government of Japan); H-IIA F36-2ndStage02 (Cabinet Office, Government of Japan); H-IIA Family (Ofuku) (Ofuku) | ours, from published dimensions; the pictures above only looked at |
| `kosmos3m-stage2.glb` (63 KB) | White tank barrel with orange belts, grey instrument section with its two cylinders and checker band, 11D49 with four steering nozzles (#1160) | Cosmos3M.jpg (Trash777) (Trash777); Kosmos rocket.jpg (Dmitry Shipulja) (Dmitry Shipulja); Kosmos-3m infografia.jpg (Julio Perez Suarez) (Julio Perez Suarez) | ours, from published dimensions; the pictures above only looked at |
| `zenit2-stage2.glb` (108 KB) | The RD-120 hanging below a clean aluminium tail, the four RD-8 vernier chambers on booms at the rim of a 4 m ring, the kerosene tank as a torus round the engine, the welded intertank, the pale grey-green LOX tank, the black instrument section and adapter (collection D2) | 11Д513.jpg (Korolev museum) (Wikimedia Commons contributor); Zenit-2 rocket erected.jpg (NASA) (NASA); Zenit-2 rocket ready for launch.jpg (NASA) (NASA) | ours, from published dimensions; the pictures above only looked at |
| `tsyklon3-stage3.glb` (66 KB) | A squat stage more than half of whose height is the RD-861 bell, four small steering nozzles round it, a conical skirt, light grey tank, instrument ring and adapter (collection D2) | Циклон-3.JPG (Dnipro) (Wikimedia Commons contributor); Tsyklon-3 sizes.svg (Sergento) | ours, from published dimensions; the pictures above only looked at |
| `cz2c-stage2.glb` (89 KB) | White tank barrel with a ribbed white intertank, a dark-blue band at the top, a YF-22 main bell with a dark nozzle extension and four YF-23 verniers round it, an equipment bay ring and conical adapter; no lettering (collection D2) | CZ-2C rendering (cropped).jpg (Wikimedia Commons contributor); CZ-2C launch vehicle model.JPG (Wikimedia Commons user 风之清扬, CC BY-SA 3.0 / GFDL) | ours, from published dimensions; the pictures above only looked at |
| `cz2d-stage2.glb` (87 KB) | The same as the 2C second stage on the longer tank of the CZ-4 family (collection D2) | CZ-2D rendering (cropped).jpg (Wikimedia Commons contributor); CZ-2C launch vehicle model.JPG (Wikimedia Commons user 风之清扬, CC BY-SA 3.0 / GFDL); Maquette Longue Marche 2D DSC 0001.jpg (Pline, CC BY-SA 4.0) | ours, from published dimensions; the pictures above only looked at |
| `fregat.glb` (98 KB) | Six overlapping spheres in a ring (four white tanks with their helium bottles, two instrument spheres in gold blanket, gold frames), the frames above and below, the S5.92 in the central well, attitude thruster blocks, the payload ring (collection D2) | Fregat rocket stage at MAKS-2015.jpg (V. Kuzmin) | ours, from published dimensions; the pictures above only looked at |
| `cz4-stage3.glb` (50 KB) | Two YF-40 engines side by side under a conical aft skirt, a white tank with two dark-blue bands (ours, after the 2C and 2D), a forward cone and adapter ring; the stage length is uncertain (collection D2) | CZ-4 launch vehicle model.JPG (Wikimedia Commons contributor) | ours, from published dimensions; the pictures above only looked at |
| `blok-dm.glb` (89 KB) | A spherical oxygen tank in a conical shell on a toroidal fuel tank, two open truss rings, the 11D58M with its nozzle extension, and thruster pods (collection D2) | Block-D.jpg (CGI) (Eberhard Marx) | ours, from published dimensions; the pictures above only looked at |
| `breezem-core.glb` (61 KB) | The domed core with its 14D30 recessed into the fuel tank and its nozzle extension below, a gold-blanketed waist, eight equipment hatches, helium bottles and thruster clusters on the aft bulkhead, the 2.49 m payload adapter ring on top (collection D2) | Maquettes étages Briz M et KM.jpg (Pline) | ours, from published dimensions; the pictures above only looked at |
| `ariane5-esca.glb` (75 KB) | The HM7B's bell below a white aft skirt, the LOX tank and its struts inside it, the white LH2 tank with its welds, the dark VEB-C with its boxes and two antennas, the cone to the 2 624 mm interface, the two hydrogen thruster clusters (collection D3) | Webb's Ariane 5 gains upper stage (51688480721).jpg (ESA, CNES, Arianespace) | ours, from published dimensions; the pictures above only looked at |
| `molniya-blok-l.glb` (50 KB) | A short drum under a quilted pale blanket with scorched seams, the 11D33's plain metal bell in its strut frame, feed lines over the blanket, two attitude pods and the adapter ring (collection D3) | Block L.jpg (Memorial Museum of Cosmonautics) (Wikimedia Commons contributor); Block L and 2MV planetary probe.jpg (Wikimedia Commons contributor) | ours, from published dimensions; the pictures above only looked at |
| `ius-stage1.glb` (56 KB) | A white 2.9 m drum, its aft skirt under a gold blanket, the SRM-1's dark nozzle below, the open interstage showing the motor's white forward dome (collection D3) | IUS rocket stage.jpg (NASA); Preparation of an Inertial Upper Stage.jpg (NASA); IUS in preparation for Chandra launch.jpg (NASA) | ours, from published dimensions; the pictures above only looked at |
| `ius-stage2.glb` (55 KB) | The SRM-2's white case and its black carbon exit cone, deployed, under a white equipment ring hung with avionics boxes, hydrazine tanks and thruster pairs, the 3.05 m payload ring on top (collection D3) | Preparation of an Inertial Upper Stage.jpg (NASA); Nozzle of an IUS.jpg (NASA) | ours, from published dimensions; the pictures above only looked at |
| `titan-transtage.glb` (78 KB) | The forward control module in its checkerboard of dark and silver panels, the open propulsion module with a large and a small tank under gold foil, helium bottles and struts, two AJ10-138 bells in blue with green bands (collection D3) | Transtage rocket stage.jpg (US Air Force); Titan III Transtage burn.jpg (US Air Force) | ours, from published dimensions; the pictures above only looked at |
| `dcss-4m.glb` (89 KB) | The white foam-covered LH2 tank, the black truss to the silver-blanketed LOX tank with its bronze ring, the red helium bottles and the equipment shelf, the RL10B-2 with its dark carbon extension deployed (collection D3) | Second stage of a Delta IV Medium rocket.jpg (NASA); DCSS Upper Stage at the Discovery Cube.jpg (Wikimedia Commons contributor) | ours, from published dimensions; the pictures above only looked at |
| `dcss-5m.glb` (89 KB) | The 4 m stage's plan on a 5 m LH2 tank (collection D3) | Second stage of a Delta IV Heavy rocket.jpg (NASA); Second stage of a Delta IV Medium rocket.jpg (NASA) | ours, from published dimensions; the pictures above only looked at |
| `cz3-stage3.glb` (74 KB) | Two YF-75 bells side by side in their frame, the short LOX tank and the long white LH2 tank, a navy band, the equipment bay with its boxes, the conical adapter (collection D3) | CZ-3B rendering.jpg (Wikimedia Commons contributor); Long March rockets Paris Air Show 2015.JPG (Wikimedia Commons contributor) | ours, from published dimensions; the pictures above only looked at |
| `electron-kick.glb` (38 KB) | A short black carbon drum 1.2 m across under a pale ring and the round payload plate with its bolt bosses and boxes, the Curie's small bell underneath, two cold-gas pods on the drum (collection D4) | Electron small launch vehicle of the Rocket Lab Mission to Venus.webp (R. French, C. Mandy, R. Hunter, E. Mosleh, D. Sinclair, P. Beck et al.) | ours, from published dimensions; the pictures above only looked at |
| `ariane5-eps.glb` (78 KB) | The EPS's bare aluminium cone to the 2 624 mm interface over four round-ended tanks, two black helium spheres, black struts and the Aestus bell, inside the white 5.4 m equipment-bay ring with its boxes and two hydrazine attitude modules (collection D4) | Ariane 5 EPS Upper Stage.jpg (SkywalkerPL); Ariane EPS 5 Oberstufe.JPG (Claus Ableiter) | ours, from published dimensions; the pictures above only looked at |
| `pegasus-stage3.glb` (46 KB) | The Orion 38's dark case between two pale domes and its dark nozzle, under the grey avionics section with boxes, a nitrogen bottle and four cold-gas thruster pairs (collection D4) | 20180328 Pegasus XL Udvar-Hazy.jpg (Balon Greyjoy) | ours, from published dimensions; the pictures above only looked at |
| `cz6a-stage2.glb` (59 KB) | One YF-115 under its thrust frame and an open aft skirt, the white tank barrel with the red-and-white roll stripe and a cable tunnel, the equipment bay with its boxes and navy band, the payload adapter (collection D4) | CZ-6A rendering.png (Shujianyang) | ours, from published dimensions; the pictures above only looked at |
| `cz8a-stage2.glb` (74 KB) | Two YF-75H bells in their frame, a short LOX tank and the long white LH2 tank 3.35 m across with its cable tunnel, the equipment bay and the conical adapter (collection D4) | CZ-8A rendering.jpg (Shujianyang); 长征八号甲运载火箭（遥三）起飞.jpg (China News Service) | ours, from published dimensions; the pictures above only looked at |
| `thor-ablestar.glb` (52 KB) | The AJ10-104 bell under a short open skirt, the pale tank section with its welds and a raceway, the guidance section with its boxes and two nitrogen jet pairs, the adapter on top (collection D4) | Thor Able Star with Transit 3A Nov 30 1960 pad.jpg (US Air Force); Thor Able Star with NNS O-1 Oct 6 1964.jpg (US Air Force) | ours, from published dimensions; the pictures above only looked at |
| `star48b-pamd.glb` (51 KB) | The Star 48B's bare grey titanium case with lighter bands and aluminium flanges, its tan exit cone, the dark 3712A fitting with its clamp ring, white-blanketed and gold-foiled boxes, the nutation-control tank and thruster arm and two yo-weights (collection D5) | MESSENGER on the Delta II 7925 H third stage.jpg (NASA); KSC-04pd1463 (NASA); PAM-D rocket stage.jpg (US Air Force) | ours, from published dimensions; the pictures above only looked at |
| `delta-p-stage.glb` (60 KB) | The TR-201 with its dark columbium extension under a short skirt, the bare aluminium tanks with a raceway and two retro nozzles, the dark guidance section with boxes and four nitrogen jet pairs, the 2.44 m ring and the white spin table with its eight rockets on top (collection D5) | GOES-A encapsulation.jpg (NASA) | ours, from published dimensions; the pictures above only looked at |
| `altair-x258.glb` (27 KB) | The Altair's olive-yellow glass-fibre case with hemispherical domes and brass bands, the aluminium boss, a brass collar and the brown phenolic exit cone with its aluminium lip (collection D5) | Altair X248-A2 rocket stage.jpg (Smithsonian National Air and Space Museum) | ours, from published dimensions; the pictures above only looked at |
| `fw4d.glb` (27 KB) | The FW-4D's pale glass-fibre case with hemispherical domes and grey bands, the aluminium boss and the dark exit cone (collection D5; no photograph found, the finish is ours) | none: no free photograph of it was found | ours, from published dimensions; the pictures above only looked at |
| `star37e.glb` (35 KB) | The Star 37E's bare grey titanium case, two hemispheres and a short cylinder between two bright flange bands with a ring of bolts, a raceway, the dark exit cone with its pale ring (collection D5) | TE-M-364 Rocket Engine USAF.jpg (US Air Force) | ours, from published dimensions; the pictures above only looked at |
| `cz12-stage2.glb` (78 KB) | Two YF-115 under their thrust frame and an open aft skirt with a dark blue band, the white tank barrel 3.8 m across with its cable tunnel and grey ports, the equipment bay with boxes and a dark blue band, the payload adapter (collection D5) | CZ-12 rendering.jpg (Shujianyang); 长征十二号运载火箭（遥二）点火起飞.jpg (China News Service) | ours, from published dimensions; the pictures above only looked at |
| `ariane4-h10.glb` (73 KB) | The HM7B's bronze-grey bell with its turbopump and exhaust duct under a strut cone, the grey oxygen tank, the hydrogen tank under brown tiled insulation with a pale raceway, and the grey equipment bay flaring to the fairing's ring with its boxes, attitude pods and the payload adapter (collection D6) | Ariane42P rocket.png (NASA); SNECMA HM7B rocket engine.jpg (its author on Wikimedia Commons) | ours, from published dimensions; the pictures above only looked at |
| `agena-d.glb` (58 KB) | The Bell 8096 with its dark nozzle extension in the white open aft rack with boxes, gas spheres and nitrogen jet pods, the bright bare-aluminium tanks with rivet rows, a dark band and a raceway, the forward section with its module panels, two horizon sensors and an antenna, the payload ring (collection D6) | Agena D close up.jpg (NASA); The Agena Target Docking Vehicle at a distance of approximately 80 feet from the Gemini-11 spacecraft.jpg (NASA); Agena ProductionLine CAL37.jpg (National Reconnaissance Office) | ours, from published dimensions; the pictures above only looked at |
| `titan4-stage2.glb` (68 KB) | The LR91-AJ-11 with its dark extension, its roll-control duct and thrust frame under a short white aft skirt, the tan tank barrel with three white bands, a brown raceway and ports, the white open forward skirt with its avionics boxes (collection D6) | Titan IVB launching DSP-22 satellite.jpg (US government); Titan IVB-Centaur leaves Launch Pad 40 with Cassini-Huygens on Board.jpg (NASA) | ours, from published dimensions; the pictures above only looked at |
| `centaur-t.glb` (100 KB) | Two RL10 bells with their feed lines under the bare aft bulkhead crowded with helium and hydrazine spheres and boxes, the wide barrel under its silvery radiation shield with seams and a tunnel, the rounded shoulder, the forward adapter with avionics boxes and attitude pods (collection D6) | Centaur-T stage of a Titan IV rocket.jpg (US government); Centaur before it is mating to the Titan IVB.jpg (NASA) | ours, from published dimensions; the pictures above only looked at |
| `gslv-cus.glb` (79 KB) | The short open grey aft skirt with its white rim above the dark CE-7.5, its bell, gas generator and turbine exhaust in full view (opened in collection D7), two steering engines and white-blanketed boxes, the grey-silver insulated tanks with two long lines and a tunnel, the white equipment bay with its boxes and the payload adapter (collection D6) | Indigenous Cryogenic Upper Stage of GSLV-F09 at Stage Preparation Facility.jpg (ISRO) | ours, from published dimensions; the pictures above only looked at |
| `lvm3-c25.glb` (65 KB) | The CE-20 with its long dark nozzle and pale manifold under a strut frame, the open grey aft skirt with its pale yellow-green flanges, the dark blue-grey insulated tanks with two pale ducts and a tunnel, the white equipment bay with its boxes and the payload adapter (collection D6) | C25 Cryogenic Stage at Stage Preparation Facility.jpg (ISRO) | ours, from published dimensions; the pictures above only looked at |
| `soyuz-blok-i.glb` (103 KB) | The RD-0110's four bells and four verniers in their tube frame under a grey conical skirt and the oxygen tank's gold-blanketed bulkhead, the light grey tanks with the intertank's six hatches and a raceway, the open forward ring with its pushers (collection D6) | RD-0110 rocket engine.jpg (Andrey Butko); Soyuz TM-31 launch.jpg (NASA) | ours, from published dimensions; the pictures above only looked at |
| `soyuz2-blok-i.glb` (93 KB) | The RD-0124's four bells in their tube frame under a grey conical skirt and the oxygen tank's gold-blanketed bulkhead, the light grey tanks with the intertank's six hatches and a raceway, the open forward ring with its pushers (collection D6) | Rocket-motor-RD-0124-Salon-du-bourget-2013-DSC 0055.jpg (Pline); Soyuz TM-31 launch.jpg (NASA) | ours, from published dimensions; the pictures above only looked at |
| `ariane1-h8.glb` (61 KB) | The Ariane 1 third stage, H8: the silver-grey tanks with stringers and a raceway, one HM7 under its thrust frame, and the cylindrical equipment bay of Ariane 1 with its dark band and frame posts on top (collection D7) | Ariane 1 Le Bourget FRA 001.jpg (ignis) | ours, from published dimensions; the pictures above only looked at |
| `ariane23-h10.glb` (68 KB) | The Ariane 2 and 3 third stage, H10: the beige insulated tanks with their tile grid, one HM7B under its thrust frame, and the cylindrical equipment bay of Ariane 1 to 3 with its dark band on top (collection D7) | Ariane 3 model.jpg (Edal Anton Lefterov) | ours, from published dimensions; the pictures above only looked at |
| `agena-b.glb` (58 KB) | The Agena B: one Bell 8081 under the white aft section, the bright aluminium tanks with rivet rows and a dark bulkhead band, the grey forward section with its boxes, jets and sensors (collection D7) | no picture used: NASA Historical Data Book, vol. II (NASA SP-4012); Agena (rocket stage); General Catalog of Artificial Space Objects (GCAT), satcat.tsv and satcat100k.tsv of 2026-12-22 | ours, from published dimensions |
| `minotaur4-stage4.glb` (43 KB) | The Minotaur IV fourth stage: the Orion 38 with its gold dome on the motor adapter cone inside the open guidance-and-control skirt, the avionics ring with its flange and boxes, the payload adapter cone on top (collection D7) | Minotaur IV exploded-view diagram.svg (US Air Force / Northrop Grumman) | ours, from published dimensions; the pictures above only looked at |
| `centaur-d1t.glb` (83 KB) | The Titan IIIE's Centaur D-1T: two RL10A-3-3 under the aft bulkhead with its spheres and boxes, the tanks under a silvery insulation blanket with its seams, the conical forward end and the equipment module (collection D7) | Cut view of a Titan IIIE-Centaur.JPG (NASA) | ours, from published dimensions; the pictures above only looked at |
| `centaur-2.glb` (83 KB) | The Atlas II, IIA and IIAS Centaur: two RL10s under the aft bulkhead with its spheres and boxes, the light grey foam-insulated tanks with their panel seams, the conical forward bulkhead and the equipment module (collection D7) | no picture used: Atlas II; Centaur (rocket stage); RL10; General Catalog of Artificial Space Objects (GCAT), satcat.tsv and satcat100k.tsv of 2026-12-22 | ours, from published dimensions |
| `s-ivb.glb` (105 KB) | The Saturn V's S-IVB with its instrument unit: the J-2 under the aft skirt with its two APS modules, the white tank with stringers and lines, the grey corrugated forward skirt and the instrument unit's ring of boxes (collection D7) | Apollo-9 s-ivb.jpg (NASA) | ours, from published dimensions; the pictures above only looked at |
| `soz-motor-form.glb` (20 KB) | an illustrative SOZ ullage motor pod of the Proton's Blok D/DM: a rounded pod on its attachment rail with its small nozzles aft | an illustrative form from published sizes: no picture used: General Catalog of Artificial Space Objects (GCAT), satcat.tsv and satcat100k.tsv of 2026-12-22 | ours, an illustrative form; no picture traced |
| `dnepr-stage3-form.glb` (57 KB) | an illustrative Dnepr third stage: a squat 3 m drum with a ring of tanks, a four-chamber engine block below and a payload frame above | an illustrative form from published sizes: no picture used: General Catalog of Artificial Space Objects (GCAT), satcat.tsv and satcat100k.tsv of 2026-12-22 | ours, an illustrative form; no picture traced |
| `yz-form.glb` (59 KB) | an illustrative Yuanzheng upper stage: a squat 3 m frame with four spherical tanks round one engine, a ring of boxes and a payload adapter | an illustrative form from published sizes: no picture used: General Catalog of Artificial Space Objects (GCAT), satcat.tsv and satcat100k.tsv of 2026-12-22 | ours, an illustrative form; no picture traced |
| `burner2-form.glb` (46 KB) | an illustrative Burner II: an open 1.6 m frame round a Star 37-class motor with its equipment panels and attitude jets | an illustrative form from published sizes: no picture used: General Catalog of Artificial Space Objects (GCAT), satcat.tsv and satcat100k.tsv of 2026-12-22 | ours, an illustrative form; no picture traced |
| `star37-form.glb` (28 KB) | an illustrative Star 37-class motor: a spherical-ended case with its nozzle and the attach ring that stays with a spent motor | an illustrative form from published sizes: no picture used: General Catalog of Artificial Space Objects (GCAT), satcat.tsv and satcat100k.tsv of 2026-12-22 | ours, an illustrative form; no picture traced |
| `delta-dsv3-form.glb` (54 KB) | an illustrative Delta second stage of the DSV-3 generation: a 1.4 m tank barrel with its guidance section, the AJ10 under a short skirt and the attach truss | an illustrative form from published sizes: no picture used: General Catalog of Artificial Space Objects (GCAT), satcat.tsv and satcat100k.tsv of 2026-12-22 | ours, an illustrative form; no picture traced |
| `haps-form.glb` (37 KB) | an illustrative Pegasus HAPS: a 1.0 m drum of three spherical tanks round three small thrusters, an avionics deck and a payload ring | an illustrative form from published sizes: no picture used: General Catalog of Artificial Space Objects (GCAT), satcat.tsv and satcat100k.tsv of 2026-12-22 | ours, an illustrative form; no picture traced |
| `kick-small-form.glb` (26 KB) | an illustrative small solid kick motor, a size class: a spherical-ended case with its nozzle and a mounting ring | an illustrative form from published sizes: no picture used: General Catalog of Artificial Space Objects (GCAT), satcat.tsv and satcat100k.tsv of 2026-12-22 | ours, an illustrative form; no picture traced |
| `kick-large-form.glb` (34 KB) | an illustrative large solid kick motor or upper stage, a size class: a cylindrical case with domes, its nozzle and a forward adapter cone with boxes | an illustrative form from published sizes: no picture used: General Catalog of Artificial Space Objects (GCAT), satcat.tsv and satcat100k.tsv of 2026-12-22 | ours, an illustrative form; no picture traced |
| `liquid-small-form.glb` (56 KB) | an illustrative small liquid upper stage, a size class: one engine under the thrust frame, the tank barrel with welds, raceway and lines, an equipment ring and an adapter | an illustrative form from published sizes: no picture used: General Catalog of Artificial Space Objects (GCAT), satcat.tsv and satcat100k.tsv of 2026-12-22 | ours, an illustrative form; no picture traced |
| `liquid-medium-form.glb` (56 KB) | an illustrative medium liquid upper stage, a size class: one engine under the thrust frame, the tank barrel with welds, raceway and lines, an equipment ring and an adapter | an illustrative form from published sizes: no picture used: General Catalog of Artificial Space Objects (GCAT), satcat.tsv and satcat100k.tsv of 2026-12-22 | ours, an illustrative form; no picture traced |
| `liquid-large-form.glb` (73 KB) | an illustrative large liquid upper stage, a size class: two engines under the thrust frame, the 5 m tank barrel with welds, raceway and lines, an equipment ring and an adapter | an illustrative form from published sizes: no picture used: General Catalog of Artificial Space Objects (GCAT), satcat.tsv and satcat100k.tsv of 2026-12-22 | ours, an illustrative form; no picture traced |
| `iabs-form.glb` (32 KB) | an illustrative DSCS III apogee boost stage (IABS): a 2.9 m ring with its tanks inside, two R-4D thrusters below and the interface ring above | an illustrative form from published sizes: IABS Integration with DSCS III.png (US Air Force) | ours, an illustrative form; no picture traced |
| `adapter-form.glb` (19 KB) | an illustrative dispenser, adapter or plume shield, a size class: a shallow 1.8 m cone with its flange, ribs and fittings | an illustrative form from published sizes: no picture used: General Catalog of Artificial Space Objects (GCAT), satcat.tsv and satcat100k.tsv of 2026-12-22 | ours, an illustrative form; no picture traced |
| `small-piece-form.glb` (12 KB) | an illustrative small object, a size class: a 0.6 m drum with a flange and a stub, for bodies GCAT names a payload, subsatellite, cover or unidentified piece | an illustrative form from published sizes: no picture used: General Catalog of Artificial Space Objects (GCAT), satcat.tsv and satcat100k.tsv of 2026-12-22 | ours, an illustrative form; no picture traced |
| `centaur-v.glb` (101 KB) | The Vulcan's upper stage, Centaur V: two RL10C under the aft dome with their thrust frame, bottles and RCS pods, the white foam-insulated tank with the gold rings, the line of boxes and the tunnel, the ribbed forward skirt with the forward dome and avionics inside (collection D8) | Centaur V (CLPS PM-1 Astrobotic-ULA Rollout for Launch) (cropped).jpg (NASA Kennedy Space Center / NASA/Ben Smegelsky) | ours, from published dimensions; the pictures above only looked at |
| `ariane6-ulpm.glb` (96 KB) | The Ariane 6 upper stage, ULPM: one Vinci with its nozzle extension under the thrust cone, the APU and helium bottles on the aft bulkhead, the steel aft ring with its brackets, the smooth white lower tank with a hatch and a gold plate, the band between the tanks, the ribbed forward section and the forward deck (collection D8) | Ariane 6 upper stage on DLR P5.2 test stand 01 (cropped).jpg (DLR); Ariane 6 upper stage unpacked at DLR Lampoldshausen 01.jpg (DLR) | ours, from published dimensions; the pictures above only looked at |
| `h3-stage2.glb` (83 KB) | The H3 second stage: one LE-5B-3 with its banded nozzle and dark extension inside the dark open aft skirt with RCS pods, the yellow-green lower tank and the tan upper tank with the raceway, the forward ring, dome and vent (collection D8) | 2024.2.17H3ロケットTF2打上げ.jpg (nvs-live.com); LE-5.JPG (masamic) | ours, from published dimensions; the pictures above only looked at |
| `cz5-stage2.glb` (106 KB) | The Long March 5 second stage: two YF-75D under the thrust frame and the aft dome with bottles and attitude pods, the white tank with fine stringers, the conduit and two boxes, the gold line, the ribbed forward skirt with the forward dome and avionics inside (collection D8) | Long March 5 rolling out at WSLS.jpg (Xiaojun Wang, China Academy of Launch Vehicle Technology) | ours, from published dimensions; the pictures above only looked at |
| `electron-stage2.glb` (48 KB) | The Electron second stage: the vacuum Rutherford's long dark nozzle under a thrust cone with three battery packs, the black carbon tanks with a raceway and RCS pods, the bare-metal forward band with its hatches (collection D8) | Rocket Lab PREFIRE and Ice Launch (KSC-20240605-PH-RKL01 0005).jpg (NASA Kennedy Space Center / Rocket Lab) | ours, from published dimensions; the pictures above only looked at |
| `firefly-alpha-stage2.glb` (61 KB) | The Firefly Alpha second stage: the Lightning with its long dark nozzle extension under a thrust cone and helium bottles, the black carbon tanks with a raceway and RCS pods, the bare-metal forward ring (collection D8) | Firefly Alpha 1st Flight.jpg (JacobRendon) | ours, from published dimensions; the pictures above only looked at |
| `nuri-stage3.glb` (66 KB) | The Nuri (KSLV-II) third stage: one KRE-007 under its engine frame inside the open ribbed aft skirt with RCS pods, the white tanks with a raceway, a grey band and the equipment ring with its boxes (collection D8) | KSLV-II replica.jpg (ImpMK) | ours, from published dimensions; the pictures above only looked at |
| `vega-avum.glb` (48 KB) | The Vega's fourth stage, AVUM: the small RD-843 under the lower cone, the white cylinder with its metal bands, dark panels, gold tape and four attitude thruster pods, the avionics ring with its boxes, the four propellant tanks' domes on the top deck and the payload ring (collection D8) | Vega-C upper stage shaker test.jpg (European Space Agency) | ours, from published dimensions; the pictures above only looked at |
| `star24.glb` (40 KB) | The Star 24 apogee motor: the near-spherical bare titanium case with its bolted girth flange, the harness to the igniter's leads on the forward pole, the bolted ring and the long bright-metal exit cone (collection D9) | Northrop Grumman Propulsion Products Catalog (2023), the STAR 24 data sheet and its photograph (Northrop Grumman) | ours, from published dimensions; the pictures above only looked at |
| `star26b.glb` (42 KB) | The Star 26B, the Burner IIA's second stage: the spherical bare-metal case with its girth weld and the wide thin mounting flange aft of the middle, the bolted aft ring, the stubby exit cone with its valve body and fitting (collection D9) | Northrop Grumman Propulsion Products Catalog (2023), the STAR 26 data sheet and its photograph (Northrop Grumman) | ours, from published dimensions; the pictures above only looked at |
| `star27.glb` (38 KB) | The Star 27 apogee motor: the bare titanium case, a rounded forward dome on a short cylinder, the thin girth flange where the aft dome begins, the bolted aft ring and the long dark exit cone, the igniter's leads on the forward pole (collection D9) | Northrop Grumman Propulsion Products Catalog (2023), the STAR 27 data sheet and its photograph (Northrop Grumman); Northrop Grumman Propulsion Products Catalog (2023), the STAR 27H data sheet and its photograph (Northrop Grumman) | ours, from published dimensions; the pictures above only looked at |
| `star63d.glb` (64 KB) | The PAM-D2 stage with its Star 63D: the short Kevlar-epoxy case under crinkled silver insulation between white bolted attach rings, the dark forward dome, the light exit cone, and the payload attach fitting with its boxes on the forward ring (collection D9) | Northrop Grumman Propulsion Products Catalog (2023), the STAR 63D data sheet and its photograph (Northrop Grumman) | ours, from published dimensions; the pictures above only looked at |
| `star63f.glb` (58 KB) | The Star 63F perigee motor: the Star 63 case under crinkled silver insulation between white bolted attach rings, the dark forward dome with its boss, and the long light exit cone 1.0 m across (collection D9) | Northrop Grumman Propulsion Products Catalog (2023), the STAR 63F data sheet and its photograph (Northrop Grumman) | ours, from published dimensions; the pictures above only looked at |
| `cz3-h8.glb` (86 KB) | The first Long March 3's third stage, H-8: the four YF-73 chambers round their turbopump inside the white ribbed aft skirt with its attitude pods, the white tanks with the cable tunnel and the navy band, the equipment bay with its boxes and the payload adapter (collection D9) | CZ-3 rendering (cropped).jpg (Shujianyang) | ours, from published dimensions; the pictures above only looked at |
| `h2-stage2.glb` (79 KB) | The H-II second stage: one LE-5A with its nozzle extension inside the dark open aft skirt with RCS pods, the pale green ribbed tank with its cable ducts, the yellow forward ring, the forward dome and vent (collection D9) | HII Tsukuba museum.jpg (Souravmishra266) | ours, from published dimensions; the pictures above only looked at |
| `cz2f-stage2.glb` (90 KB) | The Long March 2F second stage: the YF-22 with its nozzle extension and four YF-23 verniers, the white tanks with the cable tunnel and the red dashed lines down both sides, the equipment bay with its navy band and boxes, the payload adapter (collection D9) | CZ-2F rendering.jpg (Shujianyang) | ours, from published dimensions; the pictures above only looked at |
| `icps.glb` (101 KB) | The SLS Interim Cryogenic Propulsion Stage with the Orion stage adapter it keeps: one RL10B-2 with its extension deployed, the equipment shelf with its gold ring and red bottles under the silver-blanketed LOX tank, the black truss, the bare tan aft dome, the white foam LH2 tank with its cream closeout bands, mint-green raceway and ribbed forward ring, and the adapter: white with black squares outside, pale green inside with ten CubeSat brackets and the black diaphragm (collection D10) | Interim Cryogenic Propulsion Stage.jpg (NASA, public domain (NASA)); Orion Stage Adapter Flight Hardware Img 3329 1.jpg (NASA, public domain (NASA)); Flight Day 1- ICPS Separates from Orion (art001e001606).jpeg (NASA, public domain (NASA)) | ours, from published dimensions, the pictures only looked at; numbers from Space Launch System Interim Cryogenic Propulsion Stage (ICPS); SLS Orion Stage Adapter; Interim Cryogenic Propulsion Stage; General Catalog of Artificial Space Objects (GCAT), satcat.tsv of 2026-12-22 |
| `h1-stage2.glb` (75 KB) | The H-I second stage: one LE-5, its bronze tube-wall bell with hoop bands, under the thrust frame in the white open aft skirt with its gas-jet pods, the white LOX and LH2 tanks with their rings and cable tunnel, the guidance section with its access panels, the payload adapter (collection D10) | H-I-FullScaledModel-20090827.jpg (masamic, CC BY-SA 3.0 (Commons)); Replica of H-I Rocket in Miyazaki Science Center.jpg (そらみみ (Soramimi), CC BY-SA 4.0 (Commons)); LE-5 engine.jpg (Momotarou2012, CC BY-SA 3.0 (Commons)) | ours, from published dimensions, the pictures only looked at; numbers from H-Iロケット (ja Wikipedia); LE-5; General Catalog of Artificial Space Objects (GCAT), satcat.tsv of 2026-12-22 |
| `cz6-stage3-form.glb` (35 KB) | A form of the Long March 6 third stage at its published size (0.786 m by 2.25 m): one small engine under the aft deck, a ring of skin with a weld, boxes and attitude pods, a forward deck with a payload ring; no open picture of the stage is public (collection D10) | no picture looked at | ours, an illustrative form at the published size; numbers from 长征六号运载火箭 (zh Wikipedia); Long March 6; General Catalog of Artificial Space Objects (GCAT), satcat.tsv of 2026-12-22 |
| `volga-form.glb` (35 KB) | A form of the Soyuz-2.1v's Volga upper stage at its published size (1.025 m by 2.72 m): one small engine under the aft deck, a ring of skin with a weld, boxes and attitude pods, a forward deck with a payload ring; no open picture of the stage is public (collection D10) | no picture looked at | ours, an illustrative form at the published size; numbers from Волга (разгонный блок) (ru Wikipedia); General Catalog of Artificial Space Objects (GCAT), satcat.tsv of 2026-12-22 |

**Credit lines:** `3D model: built by Space Radar from published dimensions; compared with ...` (each row's `credit:`).
<!-- 0078 r14-m1: end -->

<!-- 0079 c2: begin -->
## 3b-vostok. The Vostok models of the Moments, built in code from published dimensions (2026-10-29)

Release 1.5.0, stage r15-c2 (internal spec 0079, internal #1051). **No free agency, operator or museum 3D model of the R-7 8K72K, the Vostok 3KA, its
seat or its parachutes was found**: NASA 3D Resources' file listing (1 583 paths, the GitHub tree of `nasa/NASA-3D-Resources`, read 2026-10-29) has nothing of
Vostok or the R-7 (its one Soyuz is the Apollo-Soyuz one); the Smithsonian National Air and Space Museum's records show physical models only (its 3D site was
down on 2026-10-29); Wikimedia Commons has no 3D file of any of them; the downloadable meshes a web search found (CGTrader, MyMiniFactory, RenderHub,
Unity's store) are sold or for personal use only. Each model was built in code by the parts-aware builder `tools/vostok-builder/` (on the stage builder of
1.4.0), from cited metres, and compared at close-up, side by side with the photographs below, from four angles. No image-to-3D model was used; no picture is
in any file; no logo and no lettering is on any mesh. Their parts are named nodes, for the Moments player (moments-contract.md). Each row of
`registry/models.yaml` cites every number and says what is ours. Pictures whose licence is CC BY-SA were looked at only: nothing of them is in a file.

| File | What | What it was compared with | Terms |
|---|---|---|---|
| `r7-8k72k.glb` (292 KB) | The Vostok-K launcher in four parts: strap-ons (B, V, G, D), core with its truss, block E, shroud; every strap-on a long cone with its RD-107 and air rudder | the cutaway drawing of the Vostok launcher with its metres (Commons, public domain); a NASA line drawing of the Vostok rocket; the museum copy at VDNKh (Alan Wilson, CC BY-SA 2.0; Dmitry Ivanov, CC BY-SA 4.0; Gennady Grachev, CC BY 2.0) and at Kaluga (Andrey Baburov, CC BY-SA 3.0; Tatyanakorneeva, CC BY-SA 4.0); Vostok-2M at RKK Energia (Dmitry Ivanov, CC BY-SA 4.0) | ours, from facts; pictures only looked at |
| `vostok-3ka.glb` (261 KB) | The Vostok 3KA: the 2.3 m sphere with its coat, opening, hatch, Vzor window and straps; the instrument module with its twelve nitrogen spheres, louvred cone and retro engine; the antennas | RKK Energia's full-size copy at Speyer (Stolbovsky, CC BY 4.0), the copies at Le Bourget (Pline, CC BY-SA 3.0; Alan Wilson, CC BY-SA 2.0) and the Memorial Museum of Cosmonautics (Armael, CC0), replicas (CC0), Gagarin's capsule (SiefkinDR, CC BY-SA 3.0; Errabee, CC BY-SA 2.5), the Vostok 5 and 6 capsules (Stolbovsky, CC BY 4.0; Ardfern, CC BY 4.0), a Korabl-Sputnik hatch (CC BY-SA 4.0) | ours, from facts; pictures only looked at |
| `sputnik-1.glb` (26 KB) | PS-1, the first Sputnik, and the head of its rocket: the 585 mm sphere, its seam and 36 bolts, the four whips of 2.4 m and 2.9 m, the cone-shaped head | The published dimensions only (Wikipedia, "Sputnik 1", from NASA, NSSDC and Russian sources; facts); no picture is used | ours, from facts; for the Sputnik 1 Moment, no object of the map wears it |
| `vostok-seat.glb` (78 KB) | The ejection seat in its silver trough with its two rocket housings, and the cosmonaut in the orange SK-1 suit | the Vostok ejection seat (Stolbovsky, CC BY 4.0), the Vostok 5 capsule exhibit (Stolbovsky, CC BY 4.0), NASA's cutaway of the seating (public domain) | ours; sizes illustrative (no published seat dimension) |
| `voskhod-3kd.glb` (329 KB) | The Voskhod 3KD of Voskhod 2: the Vostok sphere and instrument module, the back-up retro rocket on top, the VOLGA airlock as launched and deployed (ring, 40 air-booms, upper ring, outer hatch, camera boom, four oxygen spheres), Leonov's 5.35 m umbilical | the Voskhod 2 airlock on display (Armael, CC0; Kucharek, public domain), NASA's cutaway and the Voskhod diagram (public domain), a Voskhod capsule (Andrew Gray, CC BY-SA 3.0), a stamp sheet (USSR Post, public domain), a life-support unit (Steve Jurvetson, CC BY 4.0, nothing taken), the preview picture of Fac-tory-o's STL (CC BY-SA 4.0; the 3D file itself not used); the Vostok parts as `vostok-3ka.glb`; Wikipedia 'Voskhod (spacecraft)' and 'Voskhod 2' for the numbers | ours, from facts; pictures only looked at |
| `leonov-eva.glb` (76 KB) | Leonov in the Berkut suit in the pose of the film of his walk (arms forward and down, legs trailing), puffed, with the white EVA pack: helmet with its hinged sun visor, harness, hoses, chest camera, gloves, boots | the Berkut suit on display (Armael, CC0; Александр Сигачёв, CC0; Музей Космонавтики, CC0; Craigboy, CC BY-SA 3.0), the airlock and suit (Kucharek, public domain), a stamp sheet (USSR Post, public domain), a frame of the film (public domain), a crowd photograph (Sergeev L.V., CC BY-SA 3.0, nothing taken) | ours, from facts and pictures only looked at; sizes illustrative |
| `vostok-chutes.glb` (121 KB) | Six inflated canopies: the capsule's pullout, braking and main, the cosmonaut's drogue, main and reserve | areas from RussianSpaceWeb and Rambler (facts); the suit's orange from the seat photograph above | ours; shapes illustrative |
| `msl-entry.glb` (60 KB) | The Mars Science Laboratory's aeroshell in two parts: the 4.5 m heat shield (70 degree sphere-cone of charcoal tiles, rim lip) and the white back shell (twelve plugs, hatch, four thruster windows, the parachute canister) | NASA/JPL's Mars Science Laboratory Landing press kit (the 4.5 m, the 3 m; public domain, <https://commons.wikimedia.org/wiki/File:MSL_Press_Kit.pdf>) and NASA/JPL photographs of the flight hardware looked at, none copied (`Msl capsule cruiseStage.jpg`, `MSL Capsule.jpg`, `Curiosity Inside Aeroshell, Artist's Concept.jpg`; public domain, Wikimedia Commons) | the shape is this project's, built by `tools/msl-builder/` |
| `msl-descent-stage.glb` (75 KB) | The Mars Science Laboratory's descent stage, its rocket backpack: the beam frame with its six gold tanks, the central column, four pods with two landing engines each, the 1.05 m antenna mast, the rover's struts | the same press kit (eight throttleable engines, the bridle) and NASA/JPL's photograph `MSL DescentStage.jpg` and NASA's labelled drawing `MSL-descent-stage-with-labe.png` (public domain, Wikimedia Commons), looked at | the shape is this project's, built by `tools/msl-builder/` |

**Credit lines:** `3D model: built by Space Radar from published dimensions; compared with ...` (each row's `credit:`).
<!-- 0079 c2: end -->

<!-- 0078 r14-m2: begin -->
## 3b-17. Six communications craft built from dimensions — Thuraya-2 and -3, Inmarsat-4, ViaSat-3, O3b, Globalstar second generation, O3b mPOWER (2026-10-27)

Release 1.4.0, stage r14-m2 (public #1121, #1122, #1123, #1154, #1155, #1156). Every file is built in code by this project, from the
published numbers of each craft and the layout read off artists' renders that were LOOKED AT ONLY; no mesh and no picture of anyone else's
is in a file. `registry/models.yaml` has a row with every number, the sentence it was read from and what is ours. Their cards say
"shape built from published dimensions and pictures; details simplified". No free picture of any of these craft was found (Commons holds
launch photographs and logos), which each row says.

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `thuraya.glb` (109 KB) | Thuraya-2 and -3: a white box, a 12.25 x 16 m elliptical mesh reflector on a boom with a 128-horn feed array facing it, a 1.27 m C-band dish, two five-panel wings 40.4 m tip to tip | J. McDowell, General Catalog of Artificial Space Objects (GCAT), <https://planet4589.org/space/gcat/>, CC BY 4.0, satcat.tsv of 2026-10-26 (read 2026-10-27); Boeing's launch release of 2003-06-06 (<https://boeing.mediaroom.com/2003-06-06-Launch-Set-for-Boeing-Built-Thuraya-2-Mobile-Communications-Satellite>); Wikipedia, Thuraya; Gunter's Space Page, Thuraya 2 (<https://space.skyrocket.de/doc_sdat/thuraya-2.htm>). The layout: an artist's render on Gunter's page, looked at only. The body, the panels' width and the reflector's place are ours | numbers are facts (GCAT is CC BY 4.0, credited here); the render is looked at only and is not in the file |
| `inmarsat-4.glb` (90 KB) | Inmarsat-4: a gold box 2.9 x 2.3 x 7.0 m, a 9 m mesh reflector on a boom with a 120-horn feed array, two five-panel wings 45 m tip to tip | J. McDowell, General Catalog of Artificial Space Objects (GCAT), <https://planet4589.org/space/gcat/>, CC BY 4.0, satcat.tsv of 2026-10-26 (read 2026-10-27); Astrium's press kit of 2005 and Northrop Grumman's page on the Astro Aerospace reflectors, read through a search result (<https://spaceref.com/?p=42959>); Gunter's Space Page, Inmarsat-4 (<https://space.skyrocket.de/doc_sdat/inmarsat-4.htm>). The layout: an artist's render on Gunter's page, looked at only. The panels' width and number, the reflector's place and the feed array are ours | numbers are facts (GCAT is CC BY 4.0, credited here); the render is looked at only and is not in the file |
| `viasat-3.glb` (120 KB) | ViaSat-3: a white 702MP+ box, two wings of eight panels (two rows of four) 44 m tip to tip, a reflector on a truss boom. Drawn deployed as designed: F1's reflector did not open fully | J. McDowell, General Catalog of Artificial Space Objects (GCAT), <https://planet4589.org/space/gcat/>, CC BY 4.0, satcat.tsv of 2026-10-26 (read 2026-10-27); Viasat, 'ViaSat-3 Achieves Flight Configuration' (<https://www.viasat.com/news/latest-news/corporate/2022/viasat-3-achieves-flight-configuration/>), read 2026-10-27; Gunter's Space Page, ViaSat 3 (<https://space.skyrocket.de/doc_sdat/viasat-3.htm>). The layout: an artist's render on Gunter's page, looked at only. The body, the reflector (its diameter, place and boom) and the panels' width are ours: none is published | numbers are facts (GCAT is CC BY 4.0, credited here); the render is looked at only and is not in the file |
| `o3b.glb` (50 KB) | O3b (first generation): a gold box 1.7 x 4.0 x 1.3 m, twelve steerable Ka-band dishes on its Earth face, two wings of two panels, 12 m tip to tip | J. McDowell, General Catalog of Artificial Space Objects (GCAT), <https://planet4589.org/space/gcat/>, CC BY 4.0, satcat.tsv of 2026-10-26 (read 2026-10-27); Gunter's Space Page, O3b (<https://space.skyrocket.de/doc_sdat/o3b.htm>); Wikipedia, O3b. The layout: an artist's render on Gunter's page, looked at only. The box's width and depth, the dishes' size and lean and the panels' width are ours | numbers are facts (GCAT is CC BY 4.0, credited here); the render is looked at only and is not in the file |
| `globalstar-2.glb` (58 KB) | Globalstar second generation: a flat trapezoidal white slab edged in gold foil, a large and a small pleated black Earth-facing array antenna, a copper L-band hexagon, black whip antennas along its edges, two wings of three panels, 12 m tip to tip | J. McDowell, General Catalog of Artificial Space Objects (GCAT), <https://planet4589.org/space/gcat/>, CC BY 4.0, satcat.tsv of 2026-10-26 (read 2026-10-27); Gunter's Space Page, Globalstar-2 (<https://space.skyrocket.de/doc_sdat/globalstar-2.htm>, read 2026-10-27 and 2026-11-17); Wikipedia, Globalstar. The layout: an artist's render on Gunter's page (the only picture of the craft found), looked at only. The body's size, the antennas' size and the panels' width are ours | numbers are facts (GCAT is CC BY 4.0, credited here); the render is looked at only and is not in the file |
| `starling.glb` (15 KB) | NASA Starling, four 6U CubeSats: a bare aluminium body, a gold window and black camera on the top end, two wings of two panels, 1.5 m tip to tip | NASA Ames illustrations of Starling (public domain; looked at only) and the CubeSat Design Specification 6U form; built from public references by Space Radar in Blender (tools/blender/starling.py) | the 6U size is a published standard; the illustrations are public domain and looked at only, not in the file |
| `capella-acadia.glb` (31 KB) | Capella Acadia SAR satellites: a small bus, six flat solar panels on a boom, a 3.2 m gold mesh reflector on a long boom | Capella Space's render of Acadia on eoPortal (looked at only) and eoPortal's numbers (under 197 kg, about 8 m2 antenna); built from public references by Space Radar in Blender (tools/blender/capella_acadia.py) | the numbers are facts; the render is looked at only and is not in the file |
| `gaofen-3.glb` (26 KB) | Gaofen-3: a gold bus with a round antenna on top, a 15 m four-panel SAR antenna (grey tile face, gold back) under it, two wings of four long panels | CAST's illustration of Gaofen-3 on eoPortal (looked at only) and eoPortal's numbers (15 m x 1.5 m antenna, 2279 kg); built from public references by Space Radar in Blender (tools/blender/gaofen3.py) | the numbers are facts; the illustration is looked at only and is not in the file |
| `gonets-m.glb` (34 KB) | Gonets-M: a cylinder wrapped in blue cells with a tan band, three long masts ending in silver cones, two whips, two small panels | A photograph of a Gonets-M model at the 2013 Paris Air Show (Wikimedia Commons, CC BY-SA 3.0, Pline; looked at only); built from public references by Space Radar in Blender (tools/blender/gonets_m.py) | every size is read off the photograph and is ours; the photograph is looked at only and is not in the file |
| `iridium-next.glb` (50 KB) | Iridium NEXT (Thales Alenia Space ELiTeBus-1000): a gold-foil trapezoidal bus, a copper L-band phased-array face, two Ka feeder dishes on booms, four crosslink horns, a cluster of white horns, two wings of two panels, 9.4 m across | Iridium Satellite Communications' render (eoPortal, read 2026-12-10, looked at only) and the published sizes (launch mass 860 kg, 3.1 x 2.4 x 1.5 m, 9.4 m span); built from public references by Space Radar in Blender (tools/blender/iridium_next.py) | the sizes are facts; the render is looked at only and is not in the file |
| `o3b-mpower.glb` (64 KB) | O3b mPOWER: a tall box with a black phased-array Earth face, white radiator sides with brackets, two gold discs on an end, white radiators on the back, and two four-panel wings on pairs of struts, 27 m tip to tip | J. McDowell, General Catalog of Artificial Space Objects (GCAT), <https://planet4589.org/space/gcat/>, CC BY 4.0, satcat.tsv of 2026-10-26 (read 2026-10-27); Gunter's Space Page, O3b mPOWER (<https://space.skyrocket.de/doc_sdat/o3b-mpower1.htm>, read 2026-10-27 and 2026-11-17, its render looked at only); Wikipedia, O3b mPOWER; "O3b mPower Satellite Model" by Blervis (<https://commons.wikimedia.org/wiki/File:O3b_mPower_Satellite_Model.jpg>), a photograph of a desk model, CC0 (read 2026-10-27). The face's elements and the panels' width are ours | numbers are facts (GCAT is CC BY 4.0, credited here); the render is looked at only and is not in the file |

<!-- models-milcom-7: begin -->
CBAS and ESPASat (illustrative forms, models/milcom-7): built in code (`tools/flatbox-builder/`) from published facts and pictures that were LOOKED AT ONLY; no picture and no mesh of anyone else's is in a file. `registry/models.yaml` has a row for each with what is published, what was read off pictures and what is ours, and the card says which of "published dimensions and pictures", "the maker's renders" or "illustrative" it is.

| File | What | What it was drawn from | Terms |
|---|---|---|---|
| `cbas.glb` (49 KB) | CBAS (illustrative): the Boeing 702SP family's form at CBAS's published size, a stand-in | Boeing's renders of other 702SP craft (looked at only); GCAT's sizes; built from public references by Space Radar in code (tools/flatbox-builder/cbas.py) | illustrative; the renders are looked at only |
| `espasat.glb` (16 KB) | ESPASat (illustrative): a 0.7 m box with one small wing, a separation ring and a sensor head, a stand-in | GCAT's size and mass and the ESPA port's diameter; built from public references by Space Radar in code (tools/flatbox-builder/espasat.py) | illustrative |
<!-- models-milcom-7: end -->
<!-- models-milcom-2: begin -->
The Russian military families' second pass (models-milcom, 21 Dec 2026): Tselina-D, Parus, Bars-M, EKS Tundra, Lotos-S, Pion-NKS, Blagovest and Geo-IK-2: built in code (`tools/flatbox-builder/`) from published facts and pictures that were LOOKED AT ONLY; no picture and no mesh of anyone else's is in a file. `registry/models.yaml` has a row for each with what is published, what was read off pictures and what is ours, and the card says which of "published dimensions and pictures", "the maker's renders" or "illustrative" it is.

| File | What | What it was drawn from | Terms |
|---|---|---|---|
| `tselina-d.glb` (52 KB) | Tselina-D: a tapering gold cylinder, two open-book wings, four long petal antennas in an X at the Earth end, a gravity-gradient boom, 13.1 m along the axis | Yuzhnoye's paintings via Gunter's Space Page, BlackSky's orbital photograph and the Sich exhibit via RussianSpaceWeb (looked at only); GCAT's sizes; built from public references by Space Radar in code (tools/flatbox-builder/tselina_d.py) | sizes are facts; the pictures are looked at only |
| `parus.glb` (59 KB) | Parus (KAUR-1): a squat drum clad in cells, a red and white lattice tower and a gravity-gradient boom, an equipment skirt with small antennas, 17 m along the axis | photographs of Parus and of the Tsyklon exhibit (RussianSpaceWeb), and the Nadezhda and Tsikada pictures on Gunter's Space Page for the shared bus (looked at only); GCAT's sizes; built from public references by Space Radar in code (tools/flatbox-builder/parus.py) | sizes are facts; the pictures are looked at only |
| `bars-m.glb` (62 KB) | Bars-M: a gold body with cut corners, ribbed white radiators, the Karat camera port and its cover on the Earth face, two long wings, 10 m | Anatoly Zak's infographic and render and the maker's cut-away on RussianSpaceWeb (looked at only); published sizes; built from public references by Space Radar in code (tools/flatbox-builder/bars_m.py) | sizes are facts; the pictures are looked at only |
| `eks-tundra.glb` (77 KB) | EKS Tundra: a tall box with the missile-warning telescope's flared sunshade on top, steerable dishes, a phased array on a boom, two wings of two panels, 10 m | TsNII Kometa's drawings and photograph via The Space Review and RussianSpaceWeb (looked at only); GCAT's sizes; built from public references by Space Radar in code (tools/flatbox-builder/eks_tundra.py) | the pictures are looked at only and are not in the file |
| `lotos-s.glb` (80 KB) | Lotos-S: a stack of white drums, a cross of four lattice sensor beams and a horn cluster at the Earth end, a wing of four panels a side | KB Arsenal's render, the Roskosmos drawing and TsNIRTI's photograph via Gunter's Space Page and RussianSpaceWeb (looked at only); GCAT's sizes; built from public references by Space Radar in code (tools/flatbox-builder/lotos_s.py) | the pictures are looked at only and are not in the file |
| `pion-nks.glb` (95 KB) | Pion-NKS: the Lotos-S stack made longer, two large mesh radar reflectors on lattice booms, four jointed booms with tip panels, a wing a side | KB Arsenal's render and TsNIRTI's image via Gunter's Space Page and RussianSpaceWeb (looked at only); GCAT's sizes; built from public references by Space Radar in code (tools/flatbox-builder/pion_nks.py) | the pictures are looked at only and are not in the file |
| `blagovest.glb` (67 KB) | Blagovest (Ekspress-2000 bus): a long gold box with flared silver radiators, three Earth-deck dishes and two side reflectors, two cross-shaped wings of five panels, 27 m | ISS Reshetnev's artist's view and clean-room photographs via Gunter's Space Page and RussianSpaceWeb (looked at only); GCAT's sizes; built from public references by Space Radar in code (tools/flatbox-builder/blagovest.py) | sizes are facts; the pictures are looked at only |
| `geo-ik-2.glb` (50 KB) | Geo-IK-2 (Musson-2): a grey cylinder with shutters and standing radiators, the radar altimeter's large black dish at the Earth end, two wings of three panels | ISS Reshetnev's two renders via RussianSpaceWeb and Gunter's Space Page (looked at only); published sizes; built from public references by Space Radar in code (tools/flatbox-builder/geo_ik_2.py) | the pictures are looked at only and are not in the file |
<!-- models-milcom-2: end -->
<!-- models-milcom-6: begin -->
The military and government families' sixth pass (models-milcom, 21 Dec 2026): Milstar Blocks I and II, DSCS III, GSSAP, Telesat LEO Vantage 1 and LEO 3, and Impulse Space's two Mira forms: built in code (`tools/flatbox-builder/`) from published facts and pictures that were LOOKED AT ONLY; no picture and no mesh of anyone else's is in a file. `registry/models.yaml` has a row for each with what is published, what was read off pictures and what is ours, and the card says which of "published dimensions and pictures", "the maker's renders" or "illustrative" it is.

| File | What | What it was drawn from | Terms |
|---|---|---|---|
| `milstar-1.glb` (72 KB) | Milstar Block I: three boxes in an open truss, crosslink antennas on booms at both ends, helices and dishes under the middle, two wings, 35 m | the US Air Force's painting (public domain; looked at only) and the Air Force fact sheet; built from public references by Space Radar in code (tools/flatbox-builder/milstar_1.py) | sizes are facts; the painting is a US government work, looked at only |
| `milstar-2.glb` (93 KB) | Milstar Block II: the Block I craft with two nulling dishes and six user-coverage dishes added | the US Air Force's Block II painting (public domain; looked at only) and the Space Force fact sheet; built from public references by Space Radar in code (tools/flatbox-builder/milstar_2.py) | sizes are facts; the painting is a US government work, looked at only |
| `dscs-3.glb` (39 KB) | DSCS III: a gold box with white-capped lens drums, a dish and horns on its Earth deck, mirror-tile radiators, two wings on A-frame trusses, 11.5 m | US Air Force and NASA photographs (public domain; looked at only) and the Air Force fact sheet; built from public references by Space Radar in code (tools/flatbox-builder/dscs_3.py) | sizes are facts; the photographs are US government works, looked at only |
| `gssap.glb` (47 KB) | GSSAP: a gold near-cube with a ring in a raised hood on one face, two wings of a narrow and a broad panel, 5 m | US Air Force and US Space Force drawings (public domain; looked at only); GCAT's span; built from public references by Space Radar in code (tools/flatbox-builder/gssap.py) | the drawings are US government works, looked at only |
| `telesat-leo-vantage-1.glb` (41 KB) | Telesat LEO Vantage 1 (SSTL-42): a tall box of cells on copper with a mirror side, Ka horns on the Earth end | SSTL's photograph and renders (looked at only); SSTL's and GCAT's figures; built from public references by Space Radar in code (tools/flatbox-builder/telesat_leo_vantage_1.py) | sizes are facts; the pictures are looked at only |
| `telesat-leo-3.glb` (25 KB) | Telesat LEO 3 (SFL DEFIANT): a small aluminium box, two canted cell panels, five gold horns | SFL's render (looked at only); SFL's published size; built from public references by Space Radar in code (tools/flatbox-builder/telesat_leo_3.py) | sizes are facts; the render is looked at only |
| `impulse-mira.glb` (43 KB) | Impulse Space Mira (first form): a gold box with one big fixed six-panel array and corner thruster pairs | Impulse Space's photographs (looked at only); Impulse's and GCAT's figures; built from public references by Space Radar in code (tools/flatbox-builder/impulse_mira.py) | sizes are facts; the photographs are looked at only |
| `impulse-mira-2.glb` (49 KB) | Impulse Space Mira (upgraded): a trapezoid aluminium bus with a holed payload deck and two four-panel wings, 5.2 m | Impulse Space's renders and factory photographs (looked at only); built from public references by Space Radar in code (tools/flatbox-builder/impulse_mira_2.py) | no dimensions are published; the pictures are looked at only |
<!-- models-milcom-6: end -->
<!-- models-milcom-1: begin -->
The military and government families' first pass (models-milcom, 21 Dec 2026): the SDA Tranche 1 Transport Layer by York, Lockheed Martin and Northrop Grumman, WorldView Legion, Strela-3, Rassvet-3 and two Globalstar generations: built in code (`tools/flatbox-builder/`) from published facts and pictures that were LOOKED AT ONLY; no picture and no mesh of anyone else's is in a file. `registry/models.yaml` has a row for each with what is published, what was read off pictures and what is ours, and the card says which of "published dimensions and pictures", "the maker's renders" or "illustrative" it is.

| File | What | What it was drawn from | Terms |
|---|---|---|---|
| `sda-t1tl-york.glb` (62 KB) | SDA Tranche 1 Transport Layer (York LX-CLASS): an aluminium box with a 4 x 4 field of gold Link 16 towers on its Earth face, optical terminals, a Ka dish, one wing of three panels | York Space Systems' photographs of the T1TL stacks (Satellite Today 2025, The Defense Post and Spaceflight Now 2026; looked at only) and York's published LX-CLASS size; built from public references by Space Radar in code (tools/flatbox-builder/sda_t1tl_york.py) | sizes are facts; the photographs are looked at only and are not in the file |
| `sda-t1tl-lockheed.glb` (72 KB) | SDA Tranche 1 Transport Layer (Lockheed Martin, Terran Orbital bus): a ribbed aluminium box, an Earth plate of six stepped cone antennas, optical terminals on top, two wings of four violet panels, 3.6 m (span from GCAT; proportions from the maker's render) | Lockheed Martin's clean-room photographs and Terran Orbital's render (looked at only); GCAT's mass; built from public references by Space Radar in code (tools/flatbox-builder/sda_t1tl_lockheed.py) | the pictures are looked at only and are not in the file |
| `sda-t1tl-northrop.glb` (47 KB) | SDA Tranche 1 Transport Layer (Northrop Grumman): a gold and white box, four laser-terminal heads on its deck, a Ka dish, two wings of four panels, 11.7 m | Northrop Grumman's photographs of the flight craft (looked at only); Northrop Grumman's published stack figures; built from public references by Space Radar in code (tools/flatbox-builder/sda_t1tl_northrop.py) | the photographs are looked at only and are not in the file; the deployed wing is inferred |
| `worldview-legion.glb` (47 KB) | WorldView Legion (Maxar 500-series bus): a tall white beta-cloth body, the telescope's black opening and its open cover at the Earth end, one wing of two panels on a boom | Maxar's clean-room photograph and 2024 rendering (looked at only); the L3Harris/Maxar data sheet's sizes; built from public references by Space Radar in code (tools/flatbox-builder/worldview_legion.py) | sizes are facts; the pictures are looked at only |
| `strela-3.glb` (46 KB) | Strela-3: a cell-clad cylinder with a gold band, two striped conical spiral antennas at the Earth end, whips and a 4.3 m gravity-gradient boom, 7.0 m in all | ISS Reshetnev's rendering and a photograph of a Gonets-D1 model, both on Gunter's Space Page (looked at only); GCAT's sizes; built from public references by Space Radar in code (tools/flatbox-builder/strela_3.py) | sizes are facts; the pictures are looked at only |
| `rassvet-3.glb` (45 KB) | Rassvet-3 (Bureau 1440): a flat white slab with one tall standing wing of eight panels, laser-terminal domes, a dish on an arm at each end | Bureau 1440's render and photographs (via Gunter's Space Page and RussianSpaceWeb; looked at only); published mass; built from public references by Space Radar in code (tools/flatbox-builder/rassvet_3.py) | no dimensions are published; the pictures are looked at only |
| `globalstar-3.glb` (55 KB) | Globalstar replenishment (MDA, Rocket Lab bus): a gold and black box, a copper hexagonal array and a dark receive array on its Earth face, two wings of 2 x 2 panels, 6.1 m | MDA Space's photograph, SpaceX's deployment frame and Rocket Lab's render (looked at only); built from public references by Space Radar in code (tools/flatbox-builder/globalstar_3.py) | no dimensions are published; the pictures are looked at only |
| `globalstar-1.glb` (52 KB) | Globalstar first generation (LS-400): a gold trapezoidal box, two hexagonal phased arrays on its Earth deck, white D-shaped frames holding two wings of four panels, 12 m | Starsem's 2007 launch kit (photographs and painting), Globalstar's painting via Gunter's Space Page and a Microwave Journal drawing (looked at only); published mass and GCAT's sizes; built from public references by Space Radar in code (tools/flatbox-builder/globalstar_1.py) | sizes are facts; the pictures are looked at only |
<!-- models-milcom-1: end -->
<!-- models-milcom-3: begin -->
The military and government families' second COSMOS pass (models-milcom, 21 Dec 2026): EMKA, Plazma-A and Oko built from published facts and pictures, and six ILLUSTRATIVE form-factor models (Nivelir, SKRL-756, Nivelir-L on Karat-200, 14F166A and its subsatellite, Garpun) for craft whose look was never published, each labelled so on its card: built in code (`tools/flatbox-builder/`) from published facts and pictures that were LOOKED AT ONLY; no picture and no mesh of anyone else's is in a file. `registry/models.yaml` has a row for each with what is published, what was read off pictures and what is ours, and the card says which of "published dimensions and pictures", "the maker's renders" or "illustrative" it is.

| File | What | What it was drawn from | Terms |
|---|---|---|---|
| `emka.glb` (39 KB) | EMKA (VNIIEM): a box clad in dark-blue cells with yellow edges, a camera hood at the Earth end, star trackers at the other; worn by the EMKA and OO-MKA craft as the kind of thing | VNIIEM's render, SKTB Plastik's drawings and A. Zak's illustration on RussianSpaceWeb (looked at only); VNIIEM's published size; built from public references by Space Radar in code (tools/flatbox-builder/emka.py) | sizes are facts; the pictures are looked at only |
| `plazma-a.glb` (53 KB) | Plazma-A (TOPAZ reactor test craft): a long pale cylinder, the black faceted radiator cone, the reactor and its control drums, two long booms, 16.5 m | a museum photograph of the TOPAZ model on Wikimedia Commons and Gunter's drawing (looked at only); GCAT's sizes; built from public references by Space Radar in code (tools/flatbox-builder/plazma_a.py) | sizes are facts; the pictures are looked at only |
| `oko-us-k.glb` (65 KB) | Oko (US-K): a white ribbed drum in a rail cage, the telescope's long black sunshade, an umbrella dish, two wings, 5.0 m (GCAT's span) | A. Zak's photographs of the exhibition craft (RussianSpaceWeb) and Gunter's drawing (looked at only); GCAT's and Podvig's sizes; built from public references by Space Radar in code (tools/flatbox-builder/oko_us_k.py) | sizes are facts; the pictures are looked at only |
| `nivelir.glb` (15 KB) | Nivelir (illustrative): a cell-clad hexagonal cylinder with a camera and rangefinder | published numbers only: no picture of the craft is public; built from public references by Space Radar in code (tools/flatbox-builder/nivelir.py) | illustrative; sizes are facts |
| `skrl-756.glb` (13 KB) | SKRL-756 (illustrative): a 0.8 m polished calibration sphere | published numbers; a stack photograph on Gunter's Space Page (looked at only); built from public references by Space Radar in code (tools/flatbox-builder/skrl_756.py) | illustrative; sizes are facts |
| `karat-200.glb` (31 KB) | Nivelir-L on Karat-200 (illustrative): a gold octagonal bus with radiators, an optical payload end, two wings of three panels | NPO Lavochkin's renders of Arka on the same bus (looked at only); published numbers; built from public references by Space Radar in code (tools/flatbox-builder/karat_200.py) | illustrative; sizes are facts |
| `ru-14f166.glb` (30 KB) | 14F166A (illustrative): a flared cell-clad drum with a sensor end and an empty subsatellite cradle | published numbers only: no picture of the craft is public; built from public references by Space Radar in code (tools/flatbox-builder/ru_14f166.py) | illustrative; sizes are facts |
| `ru-14f166-ss.glb` (13 KB) | the 14F166A subsatellite (illustrative): a 0.5 m cell-clad box | published numbers only: no picture of it is public; built from public references by Space Radar in code (tools/flatbox-builder/ru_14f166_ss.py) | illustrative; sizes are facts |
| `garpun.glb` (42 KB) | Garpun (illustrative): an Ekspress-2000-family box with two large steerable relay dishes and two wings | ISS Reshetnev's views of the same bus family (looked at only); published numbers; built from public references by Space Radar in code (tools/flatbox-builder/garpun.py) | illustrative; sizes are facts |
<!-- models-milcom-3: end -->

<!-- models-milcom-4: begin -->
The Ekspress and EUTELSAT QUANTUM geostationary satellites (models-milcom, 21 Dec 2026): ISS Reshetnev's Ekspress-1000 in four looks, Ekspress-AM5 and -AM6 on the Ekspress-2000 bus, and EUTELSAT QUANTUM: built in code (`tools/flatbox-builder/`) from published facts and pictures that were LOOKED AT ONLY; no picture and no mesh of anyone else's is in a file. `registry/models.yaml` has a row for each with what is published, what was read off pictures and what is ours, and the card says which of "published dimensions and pictures", "the maker's renders" or "illustrative" it is.

| File | What | What it was drawn from | Terms |
|---|---|---|---|
| `ekspress-1000n.glb` (60 KB) | Ekspress-1000N (Ekspress 80, AMU3, AMU7): a black-blanketed box, two dark reflectors one each side, two wings of three panels, 15 m | ISS Reshetnev's render and RSCC's drawings (via Gunter's Space Page) and the photographs on RussianSpaceWeb (looked at only); GCAT's and RussianSpaceWeb's figures; built from public references by Space Radar in code (tools/flatbox-builder/ekspress_1000n.py) | sizes are facts; the pictures are looked at only and are not in the file |
| `ekspress-103.glb` (69 KB) | Ekspress 103: the Ekspress-1000N box with three dark reflectors (two on one side), two wings of three panels, 15 m | ISS Reshetnev's render (via Gunter's Space Page) and photographs on RussianSpaceWeb (looked at only); built from public references by Space Radar in code (tools/flatbox-builder/ekspress_103.py) | sizes are facts; the pictures are looked at only and are not in the file |
| `ekspress-at.glb` (61 KB) | Ekspress-AT1 and -AT2: the Ekspress-1000 box with one large reflector and one small dish, two wings of three panels, 15 m | ISS Reshetnev's renders (via Gunter's Space Page) and Roskosmos's photographs on RussianSpaceWeb (looked at only); built from public references by Space Radar in code (tools/flatbox-builder/ekspress_at.py) | sizes are facts; the pictures are looked at only and are not in the file |
| `ekspress-am8.glb` (70 KB) | Ekspress-AM8: the Ekspress-1000 box with three dark reflectors and a dish on a truss tower, two wings of three panels, 15 m | ISS Reshetnev's renders and photographs (via Gunter's Space Page and RussianSpaceWeb; looked at only); built from public references by Space Radar in code (tools/flatbox-builder/ekspress_am8.py) | sizes are facts; the pictures are looked at only and are not in the file |
| `ekspress-2000.glb` (75 KB) | Ekspress-AM5 (Ekspress-2000): a long gold box, two large side reflectors, a crowded Earth deck, two wings of five panels in a cross, over 33 m | ISS Reshetnev's renders and Khrunichev's photographs (via Gunter's Space Page and RussianSpaceWeb; looked at only); RussianSpaceWeb's figures; built from public references by Space Radar in code (tools/flatbox-builder/ekspress_2000.py) | sizes are facts; the pictures are looked at only |
| `ekspress-am6.glb` (76 KB) | Ekspress-AM6 (Ekspress-2000): Ekspress-AM5's shape with a second steerable Ku dish on the deck and longer panels | ISS Reshetnev's renders and Khrunichev's photographs (via RussianSpaceWeb; looked at only); RussianSpaceWeb's figures; built from public references by Space Radar in code (tools/flatbox-builder/ekspress_am6.py) | sizes are facts; the pictures are looked at only |
| `eutelsat-quantum.glb` (70 KB) | EUTELSAT QUANTUM: a gold and silver box, the ELSA+ tile array, two horn clusters feeding two reflectors, two wings of three panels, 17 m | ESA's and Airbus's photographs (looked at only); ESA's figures and GCAT's sizes; built from public references by Space Radar in code (tools/flatbox-builder/eutelsat_quantum.py) | sizes are facts; the pictures are looked at only |
<!-- models-milcom-4: end -->
<!-- models-milcom-5: begin -->
The Eutelsat fleet's Spacebus 4000C, Spacebus NEO and Eurostar Neo satellites (models-milcom, 21 Dec 2026): built in code (`tools/flatbox-builder/`) from published facts and pictures that were LOOKED AT ONLY; no picture and no mesh of anyone else's is in a file. `registry/models.yaml` has a row for each with what is published, what was read off pictures and what is ours, and the card says which of "published dimensions and pictures", "the maker's renders" or "illustrative" it is.

| File | What | What it was drawn from | Terms |
|---|---|---|---|
| `spacebus-4000c-straight.glb` (118 KB) | Spacebus 4000C with straight wings (Eutelsat 21B, 7B, 8 West B): a tall box with OSR radiators and gold walls, four large reflectors and a fixed dish, straight wings of five panels, 37 m | Arianespace's launch kits (sizes) and Thales Alenia Space's renders (looked at only); built from public references by Space Radar in code (tools/flatbox-builder/spacebus_4000c_straight.py) | sizes are facts; the renders are looked at only |
| `spacebus-4000c-cross.glb` (109 KB) | Spacebus 4000C with cross-shaped wings (Eutelsat 174A, 16A): a tall box, three large reflectors and two fixed dishes, wings of four panels with a cross panel each side, 34.7 m | GCAT's and Arianespace's sizes; Thales Alenia Space's renders (looked at only); built from public references by Space Radar in code (tools/flatbox-builder/spacebus_4000c_cross.py) | sizes are facts; the renders are looked at only |
| `spacebus-4000c-cross7.glb` (115 KB) | Spacebus 4000C4 (Eutelsat 36B): a tall box, four large reflectors and a deck dish, wings of seven broad panels, 33.7 m | GCAT's and Arianespace's sizes; Thales Alenia Space's render (looked at only); built from public references by Space Radar in code (tools/flatbox-builder/spacebus_4000c_cross7.py) | sizes are facts; the render is looked at only |
| `spacebus-neo-100.glb` (82 KB) | Spacebus NEO-100 (Eutelsat Konnect): a silver and gold box, four solid graphite reflectors with gold-banded backs, feed-horn clusters, straight wings of four panels, 30 m | Thales Alenia Space's and ESA's photographs and the maker's renders (looked at only); GCAT's sizes; built from public references by Space Radar in code (tools/flatbox-builder/spacebus_neo.py) | sizes are facts; the pictures are looked at only |
| `spacebus-neo-200-vhts.glb` (113 KB) | Spacebus NEO-200 (Eutelsat Konnect VHTS): a tall silver box, four large solid graphite reflectors, a central feed array, wings of five panels with cross panels, 45 m | ESA/Arianespace/CNES's Commons photograph (CC0) and Thales Alenia Space's renders (looked at only); GCAT's sizes; built from public references by Space Radar in code (tools/flatbox-builder/spacebus_neo_200_vhts.py) | sizes are facts; the pictures are looked at only |
| `spacebus-neo-200-ku.glb` (89 KB) | Spacebus NEO-200 (Eutelsat 10B, and the Spacebus NEO family as the kind of thing): a tall silver box, three smaller solid reflectors and a wide-beam horn, gold thruster pods, long wings, 45 m | Thales Alenia Space's photographs and renders (looked at only); GCAT's sizes; built from public references by Space Radar in code (tools/flatbox-builder/spacebus_neo_200_ku.py) | sizes are facts; the pictures are looked at only |
| `eurostar-neo-hotbird.glb` (102 KB) | Eurostar Neo (Eutelsat Hotbird 13F and 13G, and the Eurostar Neo family as the kind of thing): a gold and silver box, three large reflectors a side, two thruster arms, wings of paired panels, 40 m | Airbus's and ESA's photographs and Airbus's artist's view (looked at only); GCAT's sizes; built from public references by Space Radar in code (tools/flatbox-builder/eurostar_neo_hotbird.py) | sizes are facts; the pictures are looked at only |
| `eurostar-neo-36d.glb` (88 KB) | Eurostar Neo (Eutelsat 36D): the Hotbird bus with a taller body, four reflectors near the body, a deck reflector and a boom antenna, 40 m | Airbus's artist's view and the sisters' photographs (looked at only); Airbus's and GCAT's figures; built from public references by Space Radar in code (tools/flatbox-builder/eurostar_neo_36d.py) | sizes are facts; the pictures are looked at only |
<!-- models-milcom-5: end -->

**Credit lines:**
`3D model: built by Space Radar from published dimensions (McDowell's GCAT, CC BY 4.0; no free picture of the craft)`;
`3D model: built by Space Radar from published dimensions (McDowell's GCAT, CC BY 4.0; no free picture of the craft)`;
`3D model: built by Space Radar from published dimensions (McDowell's GCAT, CC BY 4.0; no free picture of the craft)`;
`3D model: built by Space Radar from published dimensions (McDowell's GCAT, CC BY 4.0; no free picture of the craft)`;
`3D model: built by Space Radar from published dimensions (McDowell's GCAT, CC BY 4.0; no free picture of the craft)`;
`3D model: built by Space Radar from published dimensions (McDowell's GCAT, CC BY 4.0; no free picture of the craft)`

No logo, lettering, flag or insignia is on any of the six. Thuraya, Inmarsat, Viasat, SES, Globalstar, Boeing, Airbus and Thales Alenia Space
do not endorse Space Radar, and none of them made or approved this shape.
<!-- 0078 r14-m2: end -->


<!-- 0078 r14-m4: begin -->
## 3b-r14-m4. Ten weather and Earth-observation craft built from dimensions (2026-10-27)

Release 1.4.0, stage r14-m4 (public #1114, #1115, #1116, #1117, #1118, #1119, #1112, #1113). **No agency was found to publish a model of any of them under terms that allow a derivative** (a search on 2026-10-27 found none for any of them; NASA's 3D Resources has none; ESA's terms for the pictures on its site, the ESA Standard Licence, allow use for information and education, not an altered model; ISRO's pictures are GODL-India, reproducible with credit and not altered; KARI's photographs are KOGL Type 1). So each file was built in code with the part library from cited numbers. **No agency picture or model is in a file.** The layouts were read off pictures that are free (named below, with credit) and off the pictures the agencies publish under terms that allow looking only (ISRO's, ESA's own), which are on no sheet. The two spinning drums (Meteosat Second Generation and Fengyun-2) are made by ONE builder. No image-to-3D model was used. Their cards say "shape built from published dimensions and pictures; details simplified".

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `meteosat-msg.glb` (145 KB) | Meteosat Second Generation (Meteosat-9, -10, -11): a solar drum 3.2 m across and 2.4 m high covered in solar-cell modules, SEVIRI's 0.5 by 0.8 m opening in its side, gold-foil end plates, an antenna stack and mast on the north plate, two thruster cones and the engine's bay on the south | eoPortal, Meteosat Second Generation, https://www.eoportal.org/satellite-missions/meteosat-second-generation, OPENED 2026-10-27: 'The S/C body is a cylindrical-shaped solar drum, 3.2 m in diameter and 3.7 m in height (2.4 m body height)'; 'The solar array is composed of 8 body mounted panels' with '7854 Silicon High Eta cells'; SEVIRI's Earth radiation entry 'a 50 cm x 80 cm aperture'; spin 100 rpm about the north-south axis; the communications payload in the upper compartment.. Compared with, credited, on Wikimedia Commons: EUMETSAT – Model of MSG.jpg (<https://commons.wikimedia.org/wiki/File:EUMETSAT_%E2%80%93_Model_of_MSG.jpg>, Neq00, CC BY-SA 4.0); EUMETSAT MSG model.jpg (<https://commons.wikimedia.org/wiki/File:EUMETSAT_MSG_model.jpg>, public domain); Wetterpark-Offenbach-01.jpg (<https://commons.wikimedia.org/wiki/File:Wetterpark-Offenbach-01.jpg>, diba, CC BY-SA 2.0 de); SEVIRI Instrument.png (<https://commons.wikimedia.org/wiki/File:SEVIRI_Instrument.png>, public domain). The layout and the sizes not cited are ours | numbers are facts; nothing of any picture is in the file; the shape is this repository's licence: `registry/models.yaml`, row `meteosat-msg` |
| `fengyun-2.glb` (94 KB) | Fengyun-2G and -2H: a solar drum 2.1 m across and 1.6 m high (the same builder as Meteosat Second Generation's), a silver equipment belt, the telescope's window, a cone and a mast to the despun antennas, 4.5 m in all | eoPortal, FY-2, https://www.eoportal.org/satellite-missions/fy-2, OPENED 2026-10-27: 'a diameter of 2.1 m' and the drum 'about 1.6 m (cylinder)'; for FY-2F 'a length of 4.5 m' (FY-2G and -2H 'identical performance parameters as its predecessor'); 'dual spin-stabilized at 100 rpm with a despun antenna platform'; 'Power (280 W) is generated by surface-mounted solar cells'; a 'mechanically despun S-band antenna, and a UHF receive antenna'. Two cited lengths differ (the drum 1.6 m, the whole craft 4.5 m): both are built, the drum 1.6 m and the whole 4.5 m.. Compared with, credited, on Wikimedia Commons: 20090829 Model of Fengyun-2 4002.JPG (<https://commons.wikimedia.org/wiki/File:20090829_Model_of_Fengyun-2_4002.JPG>, Jakubhal, CC BY-SA 4.0). The layout and the sizes not cited are ours | numbers are facts; nothing of any picture is in the file; the shape is this repository's licence: `registry/models.yaml`, row `fengyun-2` |
| `mtg-i.glb` (74 KB) | Meteosat Third Generation, the imager satellites (Meteosat-12, MTG-I2): a dark-blanketed box, the FCI's white barrel and the LI's four tubes on the Earth face, the Ka-band dish on its boom, two wings of 1.9 by 2.8 m on Y-shaped yokes | ESA, MTG facts and figures, https://www.esa.int/Applications/Observing_the_Earth/Meteorological_missions/meteosat_third_generation/Facts_and_figures, OPENED 2026-10-27: the imager '2.3 x 2.8 x 5.2 m (stowed for launch)', '3800 kg', '2 kW', three-axis stabilised; eoPortal, Meteosat Third Generation, https://www.eoportal.org/satellite-missions/meteosat-third-generation, OPENED 2026-10-27: 'a solar array of 10.7 m2', 'A two-winged satellite configuration', the FCI '1.57 m x 1.72 m x 2.2 m' with a 300 mm pupil, the LI's four channels, 'two hemispherical TT&C antennas', a Ka-band antenna folded at launch on a two-axis pointing mechanism, 'one 400 N apogee engine', '16 10 N thrusters'.. Compared with, credited, on Wikimedia Commons: Meteosat Third Generation ESA418057 (MTG-I cropped).jpg (<https://commons.wikimedia.org/wiki/File:Meteosat_Third_Generation_ESA418057_(MTG-I_cropped).jpg>, ESA, CC BY-SA 3.0 IGO); MTG-I carries two types of imager ESA24625096.png (<https://commons.wikimedia.org/wiki/File:MTG-I_carries_two_types_of_imager_ESA24625096.png>, ESA/Mlabspace, CC BY-SA 3.0 IGO); MTG-I and MTG-S ESA24426397.jpeg (<https://commons.wikimedia.org/wiki/File:MTG-I_and_MTG-S_ESA24426397.jpeg>, ESA/Mlabspace, CC BY-SA 3.0 IGO); EUMETSAT – Model of MTG-I.jpg (<https://commons.wikimedia.org/wiki/File:EUMETSAT_%E2%80%93_Model_of_MTG-I.jpg>, Neq00, CC BY-SA 4.0). The layout and the sizes not cited are ours | numbers are facts; nothing of any picture is in the file; the shape is this repository's licence: `registry/models.yaml`, row `mtg-i` |
| `mtg-s.glb` (70 KB) | Meteosat Third Generation, the sounder satellite (MTG-S1): the imager's bus and wings with the Infrared Sounder's white box and baffle and the UVN (Sentinel-4) box on the Earth end | ESA, MTG facts and figures, https://www.esa.int/Applications/Observing_the_Earth/Meteorological_missions/meteosat_third_generation/Facts_and_figures, OPENED 2026-10-27: the sounder '2.4 x 3 x 5.2 m (stowed for launch)', '3800 kg', 'Up to 2 kW'; eoPortal, Meteosat Third Generation (read 2026-10-27): 'a solar array of 10.7 m2', two-winged, 'two hemispherical TT&C antennas', a Ka-band antenna on a two-axis pointing mechanism, 'one 400 N apogee engine'.. Compared with, credited, on Wikimedia Commons: Meteosat Third Generation ESA418057 (MTG-S cropped).jpg (<https://commons.wikimedia.org/wiki/File:Meteosat_Third_Generation_ESA418057_(MTG-S_cropped).jpg>, ESA, CC BY-SA 3.0 IGO); MTG-I and MTG-S ESA24426397.jpeg (<https://commons.wikimedia.org/wiki/File:MTG-I_and_MTG-S_ESA24426397.jpeg>, ESA/Mlabspace, CC BY-SA 3.0 IGO); Sentinel-4 on MTG-S ESA24700249.jpeg (<https://commons.wikimedia.org/wiki/File:Sentinel-4_on_MTG-S_ESA24700249.jpeg>, ESA/Mlabspace, CC BY-SA 3.0 IGO); EUMETSAT – Model of MTG-S.jpg (<https://commons.wikimedia.org/wiki/File:EUMETSAT_%E2%80%93_Model_of_MTG-S.jpg>, Neq00, CC BY-SA 4.0). The layout and the sizes not cited are ours | numbers are facts; nothing of any picture is in the file; the shape is this repository's licence: `registry/models.yaml`, row `mtg-s` |
| `insat-3d.glb` (75 KB) | INSAT-3D, -3DR and -3DS: a gold-blanketed cuboid 1.6 by 2.4 by 1.5 m, the imager and the sounder and two dishes on the Earth face, two white D-shaped cooler scoops on the north face, one wing of two panels of 2.4 by 1.8 m | eoPortal, INSAT-3D, https://www.eoportal.org/satellite-missions/insat-3d, OPENED 2026-10-27: '2060 kg (launch mass), 2.4 m x 1.6 m x 1.5 m'; 'The structure is a cuboid with a central cylinder which accommodates two propellant tanks'; one 'deployable solar panel' producing 1164 W; an imager and a sounder with 310 mm telescopes whose 'EO module is mounted external to the spacecraft'; a passive radiant cooler for each; '0.9 m and 1.0 m body-mounted antennas'; a 440 N apogee motor and twelve 22 N thrusters.. Compared with, credited, on Wikimedia Commons: INSAT 3DR Deployed View.jpg (<https://commons.wikimedia.org/wiki/File:INSAT_3DR_Deployed_View.jpg>, ISRO, GODL-India); INSAT 3DR Stowed View.jpg (<https://commons.wikimedia.org/wiki/File:INSAT_3DR_Stowed_View.jpg>, ISRO, GODL-India); INSAT 3DS in deployed configuration.png (<https://commons.wikimedia.org/wiki/File:INSAT_3DS_in_deployed_configuration.png>, ISRO, GODL-India); INSAT-3DS Satellite.jpg (<https://commons.wikimedia.org/wiki/File:INSAT-3DS_Satellite.jpg>, ISRO, GODL-India). The layout and the sizes not cited are ours | numbers are facts; nothing of any picture is in the file; the shape is this repository's licence: `registry/models.yaml`, row `insat-3d` |
| `gk2a.glb` (97 KB) | GEO-KOMPSAT-2A: a gold-blanketed box 2.4 by 2.9 by 4.6 m, the AMI under its hood and three gold horns on the Earth deck, one wing of two panels of 2.8 by 3.25 m | Introduction of the Advanced Meteorological Imager of Geo-Kompsat-2a, Remote Sensing 13(7), 1303, https://www.mdpi.com/2072-4292/13/7/1303, OPENED 2026-10-27: 'Launch: 2.9 x 2.4 x 4.6 (m)', 'Orbit: 3.8 x 8.9 x 4.6 (m)' (we read 8.9 m as the north-south span: the 2.4 m body and one wing of two panels of 3.25 m); eoPortal, GEO-KOMPSAT-2, https://www.eoportal.org/satellite-missions/geo-kompsat-2, OPENED 2026-10-27: AMI aperture 270 mm, 'maximum commonality between GK2A and GK2B'.. Compared with, credited, on Wikimedia Commons: 발사체에 장착된 천리안 2A호(1) (1116).jpeg (<https://commons.wikimedia.org/wiki/File:%EB%B0%9C%EC%82%AC%EC%B2%B4%EC%97%90_%EC%9E%A5%EC%B0%A9%EB%90%9C_%EC%B2%9C%EB%A6%AC%EC%95%88_2A%ED%98%B8(1)_(1116).jpeg>, Korea Aerospace Research Institute, KOGL Type 1); 천리안 2A호 최종 점검(1) (1087).jpeg (<https://commons.wikimedia.org/wiki/File:%EC%B2%9C%EB%A6%AC%EC%95%88_2A%ED%98%B8_%EC%B5%9C%EC%A2%85_%EC%A0%90%EA%B2%80(1)_(1087).jpeg>, Korea Aerospace Research Institute, KOGL Type 1); 천리안 2A호 전자파 시험(1) (1058).jpeg (<https://commons.wikimedia.org/wiki/File:%EC%B2%9C%EB%A6%AC%EC%95%88_2A%ED%98%B8_%EC%A0%84%EC%9E%90%ED%8C%8C_%EC%8B%9C%ED%97%98(1)_(1058).jpeg>, Korea Aerospace Research Institute, KOGL Type 1); 천리안 2A 조립 (976).jpeg (<https://commons.wikimedia.org/wiki/File:%EC%B2%9C%EB%A6%AC%EC%95%88_2A_%EC%A1%B0%EB%A6%BD_(976).jpeg>, Korea Aerospace Research Institute, KOGL Type 1). The layout and the sizes not cited are ours | numbers are facts; nothing of any picture is in the file; the shape is this repository's licence: `registry/models.yaml`, row `gk2a` |
| `gk2b.glb` (96 KB) | GEO-KOMPSAT-2B: the same bus with GEMS's large pale box and GOCI-II on the Earth end, two gold horns, two dark gridded panels on the wall | as `gk2a`: the MDPI paper on GK-2A (https://www.mdpi.com/2072-4292/13/7/1303, OPENED 2026-10-27) '2.9 x 2.4 x 4.6 (m)' launch, '3.8 x 8.9 x 4.6 (m)' orbit, for the bus both satellites share ('maximum commonality between GK2A and GK2B', eoPortal, GEO-KOMPSAT-2, https://www.eoportal.org/satellite-missions/geo-kompsat-2, OPENED 2026-10-27); GK-2B '~3500 kg'; GOCI-II '1.5 m x 1.0 m x 0.9 m' with a 200 mm pupil.. Compared with, credited, on Wikimedia Commons: 천리안위성 2B호 (2) (1262).jpeg (<https://commons.wikimedia.org/wiki/File:%EC%B2%9C%EB%A6%AC%EC%95%88%EC%9C%84%EC%84%B1_2B%ED%98%B8_(2)_(1262).jpeg>, Korea Aerospace Research Institute, KOGL Type 1); 천리안위성 2B호 (1) (1261).jpeg (<https://commons.wikimedia.org/wiki/File:%EC%B2%9C%EB%A6%AC%EC%95%88%EC%9C%84%EC%84%B1_2B%ED%98%B8_(1)_(1261).jpeg>, Korea Aerospace Research Institute, KOGL Type 1); 태양전지판을 전개한 천리안위성 2B호 (1269).jpeg (<https://commons.wikimedia.org/wiki/File:%ED%83%9C%EC%96%91%EC%A0%84%EC%A7%80%ED%8C%90%EC%9D%84_%EC%A0%84%EA%B0%9C%ED%95%9C_%EC%B2%9C%EB%A6%AC%EC%95%88%EC%9C%84%EC%84%B1_2B%ED%98%B8_(1269).jpeg>, Korea Aerospace Research Institute, KOGL Type 1). The layout and the sizes not cited are ours | numbers are facts; nothing of any picture is in the file; the shape is this repository's licence: `registry/models.yaml`, row `gk2b` |
| `meteor-m2.glb` (54 KB) | Meteor-M No.2, No.2-2, -2-3 and -2-4: a pressurised cylinder 1.4 m across, the instrument deck at the nadir end, two wings of 6.2 by 1.7 m, the radar's bar of seven segments, 7.4 m | eoPortal, Meteor-M No.2, https://www.eoportal.org/satellite-missions/meteor-m-2, OPENED 2026-10-27: 'approximately 5 m in length', '1.4 m in body diameter', '14 m with the two solar arrays deployed', 'a pressurised cylindrical core', 'up to 2 kW'; MTVZA-GY 'mounted on the side of the bus with a 0.65 m rotating antenna'; Severyanin-M's antenna 'comprises seven segments - six of which deploy in orbit'; three KMSS cameras side by side ('210 x 200 x 200 mm').. Compared with, credited, on Wikimedia Commons: Метеор-М №1 Компоновка.jpg (<https://commons.wikimedia.org/wiki/File:%D0%9C%D0%B5%D1%82%D0%B5%D0%BE%D1%80-%D0%9C_%E2%84%961_%D0%9A%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%BE%D0%B2%D0%BA%D0%B0.jpg>, public domain); Метеор-М №1сложенный.JPG (<https://commons.wikimedia.org/wiki/File:%D0%9C%D0%B5%D1%82%D0%B5%D0%BE%D1%80-%D0%9C_%E2%84%961%D1%81%D0%BB%D0%BE%D0%B6%D0%B5%D0%BD%D0%BD%D1%8B%D0%B9.JPG>, public domain); Meteor-M 2.jpeg (<https://commons.wikimedia.org/wiki/File:Meteor-M_2.jpeg>, CC0); Метеор-М1в полете.JPG (<https://commons.wikimedia.org/wiki/File:%D0%9C%D0%B5%D1%82%D0%B5%D0%BE%D1%80-%D0%9C1%D0%B2_%D0%BF%D0%BE%D0%BB%D0%B5%D1%82%D0%B5.JPG>, public domain). The layout and the sizes not cited are ours | numbers are facts; nothing of any picture is in the file; the shape is this repository's licence: `registry/models.yaml`, row `meteor-m2` |
| `midori-2.glb` (153 KB) | Midori II (ADEOS-II): two modules of 6 by 4 by 4 m in orange-gold blankets, AMSR's 2 m dish, GLI's black box, SeaWinds' dish, ILAS-II, and ONE paddle 3 by 24 m on a 2 m joint mast | eoPortal, ADEOS-II, https://www.eoportal.org/satellite-missions/adeos-ii, OPENED 2026-10-27: 'Dimension of main S/C body: approximately 6 m x 4 m x 4 m', a single solar array of '50 flexible blankets with a total of 55,680 solar-battery cells' 'extended on a joint mast'; AMSR's '2.0 m offset parabolic antenna'; GLI's 'Elliptic flat mirror ... (600 mm x 260 mm)'; SeaWinds' '1 m diameter rotating dish'; ILAS-II '950 mm x 1670 mm x 600 mm'; POLDER-2 '800 x 500 x 250 mm'. NSIDC, ADEOS-II Platform Description, https://nsidc.org/sites/default/files/adeos-ii20platform20description.pdf, OPENED 2026-10-27: 'Main body dimensions: approximately 6 x 4 x 4 m', 'Solar array paddle dimensions: approximately 3 x 24 m', 5 350 W.. Compared with, credited, on Wikimedia Commons: Adeos2.jpg (<https://commons.wikimedia.org/wiki/File:Adeos2.jpg>, NASA, public domain); Adeos2-annotated.png (<https://commons.wikimedia.org/wiki/File:Adeos2-annotated.png>, Commons contributors, CC BY-SA 3.0). The layout and the sizes not cited are ours | numbers are facts; nothing of any picture is in the file; the shape is this repository's licence: `registry/models.yaml`, row `midori-2` |
| `resurs-dk1.glb` (56 KB) | Resurs-DK 1: a stack 7.4 m high, the Geoton-L1 camera's 1.56 m tube below a 2.72 m instrument compartment, PAMELA's domed container on an arm, two wings of three panels (36 m2) | eoPortal, Resurs-DK1, https://www.eoportal.org/satellite-missions/resurs-dk1, OPENED 2026-10-27: 'its height is 7.4 m', 'launch mass of about 6570 kg', 'two photovoltaic solar arrays mounted on the compartment's outer surface', 'the solar array span is about 14 m (total solar array size = 36 m2)', Geoton's 'aperture diameter of 50 cm' and 'focal length of 400 cm', PAMELA '123 cm x 70 cm x 70 cm'; Wikipedia, Resurs-DK No.1 (read 2026-10-27): '7.93 x 2.72 m' (we built the 7.4 m and the 2.72 m).. Compared with, credited, on Wikimedia Commons: Resurs DK-1 Model at MAKS-2009.jpg (<https://commons.wikimedia.org/wiki/File:Resurs_DK-1_Model_at_MAKS-2009.jpg>, Vlsergey, CC BY-SA 3.0); Resurs-DK.gif (<https://commons.wikimedia.org/wiki/File:Resurs-DK.gif>, CC BY-SA 2.5). The layout and the sizes not cited are ours | numbers are facts; nothing of any picture is in the file; the shape is this repository's licence: `registry/models.yaml`, row `resurs-dk1` |

**Credit lines:**
`3D model: built by Space Radar from eoPortal's published dimensions; compared with pictures by Neq00 (CC BY-SA 4.0) and Diba (CC BY-SA 2.0 de)`;
`3D model: built by Space Radar from eoPortal's published dimensions; compared with a picture by Jakubhal (CC BY-SA 4.0)`;
`3D model: built by Space Radar from ESA's and eoPortal's published dimensions; compared with pictures by ESA (CC BY-SA 3.0 IGO) and Neq00 (CC BY-SA 4.0)`;
`3D model: built by Space Radar from ESA's and eoPortal's published dimensions; compared with pictures by ESA (CC BY-SA 3.0 IGO) and Neq00 (CC BY-SA 4.0)`;
`3D model: built by Space Radar from eoPortal's published dimensions; compared with pictures by ISRO (GODL-India)`;
`3D model: built by Space Radar from published dimensions; compared with photographs by the Korea Aerospace Research Institute (KOGL Type 1)`;
`3D model: built by Space Radar from published dimensions; compared with photographs by the Korea Aerospace Research Institute (KOGL Type 1)`;
`3D model: built by Space Radar from eoPortal's published dimensions; compared with pictures in the public domain and under CC0`;
`3D model: built by Space Radar from eoPortal's and NSIDC's published dimensions; compared with NASA's picture (public domain)`;
`3D model: built by Space Radar from eoPortal's published dimensions; compared with pictures by Vlsergey (CC BY-SA 3.0) and a line drawing (CC BY-SA 2.5)`

No logo, lettering, flag or insignia is on any of the ten. ESA, EUMETSAT, ISRO, KARI, CMA, JAXA, NASA, Roscosmos, VNIIEM, TsSKB-Progress, the pictures' authors and eoPortal do not endorse Space Radar, and none of them made or approved this shape.
<!-- 0078 r14-m4: end -->

<!-- 0078 r14-m5: begin -->
## 3b-17. Release 1.4.0: seven Earth imagers built from dimensions — WorldView-3, BlackSky Gen-2, Satellogic NewSat, Planet Pelican, HawkEye 360 Pathfinder, GHGSat-C, Gaofen-1 (2026-10-27)

Release 1.4.0, stage r14-m5 (public #976, #1148, #1149, #1150, #1151, #1152). **No agency or operator publishes a model of any of the six
under a free licence that was found**: NASA's 3D Resources (1 583 paths read 2026-10-27) has none of them, and a search for each operator's
own model found none. So each file was built in code with the part library from numbers cited on eoPortal. **No operator picture or model is
in a file.** Layouts were read off the operators' own pictures on eoPortal (Maxar and Ball, BlackSky, Planet, UTIAS/SFL, GHGSat, Satellogic, CAST),
which are not free and were **looked at only**: they are on no sheet, and nothing is traced. The only free pictures are Satellogic's three on
Wikimedia Commons (CC BY-SA 4.0), compared with and credited below. No image-to-3D model was used. Their cards say "shape built from
published dimensions and pictures; details simplified". WorldView-1, WorldView-2, GeoEye-1, WorldView Legion, the BlackSky Gen-3
craft, the later HawkEye 360 blocks, GHGSat-C12 and C13 and Gaofen-1 02, 03 and 04 have **no file** (reasons in the registry rows and the pull request).

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `worldview-3.glb` (109 KB) | WorldView-3: a hexagonal telescope barrel with the aperture to the Earth, the bus above it with its star trackers and equipment tower, the two CAVIS cameras, two gimballed dishes, two wings of three panels; 5.7 m tall, 7.1 m across the panels | eoPortal (<https://www.eoportal.org/satellite-missions/worldview-3>); the operator's pictures there, looked at only. The split between bus and barrel, the panels' sizes and every instrument are ours | numbers are facts; nothing of any picture is in the file |
| `blacksky-gen2.glb` (57 KB) | BlackSky Global, first and second generation: a 0.46 by 0.40 by 0.84 m body in gold foil, the 24 cm telescope's aperture with its vanes, two cell wings on hinge arms, a dish on a stalk | eoPortal (<https://www.eoportal.org/satellite-missions/blacksky-constellation>); the operator's pictures there, looked at only. The wings and the dish are ours | numbers are facts; nothing of any picture is in the file |
| `satellogic-newsat.glb` (80 KB) | Satellogic NewSat: a cell-covered bus with a horn, gold patches and the auxiliary camera over a bronze-blanket barrel with its baffle and vanes, an 8 by 8 gold patch array; 0.51 by 0.57 by 0.82 m | eoPortal (<https://www.eoportal.org/satellite-missions/newsat>); compared with Satellogic USA INC's "Satellogic Render NewSat.png" (<https://commons.wikimedia.org/wiki/File:Satellogic_Render_NewSat.png>), Gisesate's "Satelite NewSat.png" (<https://commons.wikimedia.org/wiki/File:Satelite_NewSat.png>) and BugWarp's "ÑuSat mockup at Satellogic HQ.jpg" (<https://commons.wikimedia.org/wiki/File:%C3%91uSat_mockup_at_Satellogic_HQ.jpg>), all CC BY-SA 4.0, read 2026-10-27 | numbers are facts; the pictures are CC BY-SA 4.0 and nothing of them is in the file; the shape is this project's |
| `planet-pelican.glb` (61 KB) | Planet Pelican: a 0.56 by 0.56 by 0.40 m bus with the telescope's baffled opening, a clamp ring on the opposite face and four panels in two hinged pairs, 3 m across | eoPortal (<https://www.eoportal.org/satellite-missions/planet-pelican>), whose two tables disagree on the size (both quoted in the registry row); Planet's pictures there, looked at only | numbers are facts; nothing of any picture is in the file |
| `hawkeye360-block1.glb` (39 KB) | HawkEye 360 Pathfinder (Hawk-A, -B, -C): a 0.20 by 0.267 by 0.44 m NEMO-15 body with four launch rails, cells, patch antennas, a horn, a button antenna, four whips and a boom | eoPortal (<https://www.eoportal.org/satellite-missions/hawkeye-360>); UTIAS/SFL's pictures there, looked at only | numbers are facts; nothing of any picture is in the file |
| `ghgsat-c.glb` (46 KB) | GHGSat-C1 to -C8: a 0.20 by 0.30 by 0.40 m NEMO body with the white payload tube, the auxiliary camera, Darkstar, GPS and S-band antennas, four UHF whips, cells | eoPortal (<https://www.eoportal.org/satellite-missions/ghgsat-con>); UTIAS/SFL's labelled solid model there, looked at only | numbers are facts; nothing of any picture is in the file |
| `gaofen-1.glb` (86 KB) | Gaofen-1: a gold-blanket body on an adapter cone, two barrel cameras with baffles and four wide-field cameras on the Earth face, an X-band dish on a mast, whips, two wings of three panels; 7.93 m across | eoPortal (<https://www.eoportal.org/satellite-missions/gaofen-1>) for the bus and the cameras; the size from a Chinese data vendor's parameter page (<https://www.glstkj.com/wzz.asp?x=36>, not the agency: envelope 2.65 by 2.0 m, span 7.93 m, six panels of 1.11 by 0.85 m); CAST's pictures on eoPortal, looked at only. The body's size and every fitting are ours | numbers are facts; nothing of any picture is in the file |
| all seven | The shapes | this project | this repository's licence: `registry/models.yaml`, rows `worldview-3`, `blacksky-gen2`, `satellogic-newsat`, `planet-pelican`, `hawkeye360-block1`, `ghgsat-c`, `gaofen-1` |

**Credit lines:**
`3D model: built by Space Radar from eoPortal's published dimensions; compared with the operator's pictures, looked at only`;
`3D model: built by Space Radar from eoPortal's published dimensions; compared with pictures by Satellogic USA INC, Gisesate and BugWarp (CC BY-SA 4.0)`

No logo, lettering, flag or insignia is on any of the seven. Maxar, Ball, CAST, BlackSky, Satellogic, Planet, HawkEye 360, GHGSat, UTIAS/SFL, the
pictures' authors and eoPortal do not endorse Space Radar, and none of them made or approved this shape.
<!-- 0078 r14-m5: end -->

<!-- 0078 r14-m6: begin -->
## 3b-17. Ten national Earth-observation craft built from dimensions — CBERS-4 and 4A, Amazonia-1, KOMPSAT-3 and 3A, KOMPSAT-5, Cartosat-2, Resourcesat-2 and 2A, EOS-06, Kanopus-V, Resurs-P (2026-10-27)

Release 1.4.0, stage m6 (public #1137 to #1146). **No agency publishes a 3D model of any of these craft under terms that allow one**: NASA's 3D Resources (1 583 paths, read 2026-10-27) has none of them, and the Brazilian, Korean, Indian and Russian agencies publish photographs and renders, not meshes. So each file is built in code from cited numbers (eoPortal, FAPESP's magazine, KARI's own board) and laid out after pictures that are free: INPE's gallery ("all images may be reproduced if the source is cited"), KARI's photographs and renders (KOGL Type 1), ISRO's photographs and renders (GODL-India), VNIIEM's schematic (CC0) and a visitor's CC0 photograph of KOMPSAT-5's model. Pictures under share-alike licences (Amazonia-1, a Jeju model of KOMPSAT-5, the Kanopus-V and Resurs-P models) were **looked at only**: not fetched into any file or sheet. Roscosmos's own site answered 403. No image-to-3D model was used. Their cards say "shape built from published dimensions and pictures; details simplified".

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `cbers-4.glb` (48 KB) | CBERS-4: a gold two-module body 3.25 m tall with tiers of white radiators, two X-band antennas and one 6.3 x 2.6 m array | eoPortal and the other pages named in `registry/models.yaml` row `cbers-4`, for words and numbers only; CBERS-4 001, 010, 016 and 017: CBERS-4 being prepared in China (<https://commons.wikimedia.org/wiki/File:CBERS-4_001.jpg>) (read 2026-10-27). Sizes and places not cited are ours | numbers are facts; INPE's gallery photographs (CBERS-4 in Beijing before launch) were looked at for the layout, with credit; nothing of any picture is in the file |
| `cbers-4a.glb` (46 KB) | CBERS-4A: one tall gold box 1.8 x 2.0 x 2.6 m, a tall mast on the Earth face and the 6.3 x 2.6 m array standing as tall as the body | eoPortal and the other pages named in `registry/models.yaml` row `cbers-4a`, for words and numbers only; CBERS-4A 002, 004, 007 and 014: CBERS-4A being prepared in Brazil (<https://commons.wikimedia.org/wiki/File:CBERS-4A_002.jpg>) (read 2026-10-27). Sizes and places not cited are ours | numbers are facts; INPE's gallery photographs (CBERS-4A in Brazil) were looked at for the layout, with credit; nothing of any picture is in the file |
| `amazonia-1.glb` (35 KB) | Amazonia-1: a copper-gold box 2.5 m long, two AWFI camera tubes, a white X-band dish and two wings of three panels | eoPortal and the other pages named in `registry/models.yaml` row `amazonia-1`, for words and numbers only; Amazonia 1 with MLI installed 001, 002; Amazônia-1 satellite in clean room 001 (<https://commons.wikimedia.org/wiki/File:Amazonia_1_with_MLI_installed_002.jpg>); Amazonia 1 PMM with Payload Module (<https://commons.wikimedia.org/wiki/File:Amazonia_1_PMM_with_Payload_Module.jpg>) (read 2026-10-27). Sizes and places not cited are ours | numbers are facts; INPE's photographs and render of Amazonia-1 on Commons are CC BY-SA 3.0 (share-alike): LOOKED AT ONLY for the layout, never fetched into a file; nothing of them is in the file |
| `kompsat-3.glb` (65 KB) | KOMPSAT-3 and 3A: a gold hexagonal body 3.5 m tall under an 80 cm telescope with an open baffle, three white-backed panels folded out | eoPortal and the other pages named in `registry/models.yaml` row `kompsat-3`, for words and numbers only; KOMPSAT-3 flight model integration (KARI, 2012): 290, 292, 293, 295 (<https://commons.wikimedia.org/wiki/File:아리랑_3호_개발_장면_(295).jpeg>); An artist rendering of the KOMPSAT-3 (<https://commons.wikimedia.org/wiki/File:G_SA_KOMPS-3_01.jpg>) (read 2026-10-27). Sizes and places not cited are ours | numbers are facts; KARI's photographs of KOMPSAT-3 in integration and KARI's render (Commons, KOGL Type 1: attribution, commercial use and derivatives allowed) were looked at for the layout, with credit; nothing of any picture is in the file |
| `kompsat-5.glb` (45 KB) | KOMPSAT-5: a hexagonal copper-gold body, a 4.6 m SAR antenna slab, two wings of four panels (9.1 m) and gold spiked X-band discs | eoPortal and the other pages named in `registry/models.yaml` row `kompsat-5`, for words and numbers only; An artist rendering of the KOMPSAT-5 (<https://commons.wikimedia.org/wiki/File:G_SA_KOMPS-5_01.jpg>); KOMPSAT-5 STM (<https://commons.wikimedia.org/wiki/File:KOMPSAT-5_STM.jpg>); KOMPSAT-5 Model in Jeju Aerospace Museum (<https://commons.wikimedia.org/wiki/File:KOMPSAT-5_Model_in_Jeju_Aerospace_Museum_Reception_hall_20140606-01.JPG>) (read 2026-10-27). Sizes and places not cited are ours | numbers are facts; KARI's photographs and render of KOMPSAT-5 (Commons, KOGL Type 1) and a visitor's CC0 photograph of the structural-thermal model and its information board were looked at for the layout and the numbers, with credit; nothing of any picture is in the file |
| `cartosat-2.glb` (45 KB) | Cartosat-2 series: a gold hexagonal body under a telescope barrel with a white rim, a star-sensor trestle and four fixed panels | eoPortal and the other pages named in `registry/models.yaml` row `cartosat-2`, for words and numbers only; Cartosat-2F satellite in cleanroom at SDSC SHAR Sriharikota (<https://commons.wikimedia.org/wiki/File:PSLV-C40-_Cartosat-2F_satellite_in_cleanroom_at_SDSC_SHAR_Sriharikota.jpg>); Cartosat-2F satellite undergoing solar panel deployment test (<https://commons.wikimedia.org/wiki/File:PSLV-C40-_Cartosat-2F_satellite_undergoing_solar_panel_deployment_test.jpg>) (read 2026-10-27). Sizes and places not cited are ours | numbers are facts; ISRO's own photographs of Cartosat-2F (Commons, GODL-India: attribution, commercial use and derivatives allowed) were looked at for the layout, with credit; nothing of any picture is in the file |
| `resourcesat-2.glb` (37 KB) | Resourcesat-2 and 2A: a gold platform 2 x 2 m under the camera deck and the LISS-4 tower, two wings of three panels | eoPortal and the other pages named in `registry/models.yaml` row `resourcesat-2`, for words and numbers only; Render of Resourcesat-2A spacecraft in deployed configuration (<https://commons.wikimedia.org/wiki/File:Render_of_Resourcesat-2A_spacecraft_in_deployed_configuration.png>) (read 2026-10-27). Sizes and places not cited are ours | numbers are facts; ISRO's render of Resourcesat-2A (Commons, GODL-India: attribution, commercial use and derivatives allowed) was looked at for the layout, with credit; nothing of the picture is in the file |
| `eos-06.glb` (49 KB) | EOS-06 (Oceansat-3): a gold platform with a dark 1.35 m dish, a louvred radiator and two wings of two panels | eoPortal and the other pages named in `registry/models.yaml` row `eos-06`, for words and numbers only; Render of EOS-06 (aka OceanSat-3) satellite with solar panels deployed (<https://commons.wikimedia.org/wiki/File:Render_of_EOS-06_(aka_OceanSat-3)_satellite_with_solar_panels_deployed.png>); EOS-6 (aka Oceansat-3) on PSLV fourth stage (<https://commons.wikimedia.org/wiki/File:PSLV-C54,_EOS-6_(aka_Oceansat-3)_-_Oceansat-3_on_PSLV_fourth_stage.webp>) (read 2026-10-27). Sizes and places not cited are ours | numbers are facts; ISRO's render of EOS-06 and ISRO's photograph of the craft on the PSLV fourth stage (Commons, GODL-India: attribution, commercial use and derivatives allowed) were looked at for the layout, with credit; nothing of any picture is in the file |
| `kanopus-v.glb` (56 KB) | Kanopus-V 3 to 6: a box with a long and a short camera tube, two gold dishes and two wings of six panels | eoPortal and the other pages named in `registry/models.yaml` row `kanopus-v`, for words and numbers only; Kanopus-V КА Канопус-В (a schematic) (<https://commons.wikimedia.org/wiki/File:Kanopus-V_КА_Канопус-В.jpg>); Maquette satellite Canopus-V (<https://commons.wikimedia.org/wiki/File:Maquette_satellite_Canopus-V_DSC_0073.JPG>) (read 2026-10-27). Sizes and places not cited are ours | numbers are facts; VNIIEM's schematic of Kanopus-V (Commons, CC0) was looked at for the layout, with credit; two photographs of models of the craft (CC BY-SA 4.0, share-alike) were LOOKED AT ONLY |
| `resurs-p.glb` (86 KB) | Resurs-P 4 and 5: a 7.93 m body of revolution with a corrugated telescope tube and two wings of six 5 m strips | eoPortal and the other pages named in `registry/models.yaml` row `resurs-p`, for words and numbers only; MAKS Airshow 2013 (Ramenskoye Airport, Russia) (525-06) (<https://commons.wikimedia.org/wiki/File:MAKS_Airshow_2013_(Ramenskoye_Airport,_Russia)_(525-06).jpg>) (read 2026-10-27). Sizes and places not cited are ours | numbers are facts; A photograph of TsSKB Progress's model of Resurs-P No |
| all ten | The shapes | this project | this repository's licence: `registry/models.yaml`, rows `cbers-4`, `cbers-4a`, `amazonia-1`, `kompsat-3`, `kompsat-5`, `cartosat-2`, `resourcesat-2`, `eos-06`, `kanopus-v`, `resurs-p` |

**Credit lines:**
`3D model: built by Space Radar from published dimensions and INPE's photographs of CBERS-4 (CBERS/INPE – Divulgação)`;
`3D model: built by Space Radar from published dimensions and INPE's photographs of CBERS-4A (CBERS/INPE – Divulgação)`;
`3D model: built by Space Radar from published dimensions (INPE's pictures looked at only)`;
`3D model: built by Space Radar from published dimensions and KARI's photographs and render of KOMPSAT-3 (KARI, KOGL Type 1)`;
`3D model: built by Space Radar from published dimensions, KARI's pictures of KOMPSAT-5 (KARI, KOGL Type 1) and a photograph of its structural-thermal model by ImpMK (CC0)`;
`3D model: built by Space Radar from published dimensions and ISRO's photographs of Cartosat-2F (ISRO, GODL-India)`;
`3D model: built by Space Radar from published dimensions and ISRO's render of Resourcesat-2A (ISRO, GODL-India)`;
`3D model: built by Space Radar from published dimensions and ISRO's render and photograph of EOS-06 (ISRO, GODL-India)`;
`3D model: built by Space Radar from published dimensions and VNIIEM's schematic of Kanopus-V (CC0)`;
`3D model: built by Space Radar from published dimensions (a photograph of TsSKB Progress's model looked at only)`;

No logo, lettering, flag or insignia is on any of the ten. INPE, CRESDA, KARI, ISRO, VNIIEM, TsSKB Progress and Roscosmos are named as sources of numbers and pictures; none of them endorses this work.
<!-- 0078 r14-m6: end -->

<!-- 0079 c4: begin -->
## 3b-r15-c4. Release 1.5.0, stage C4: SLS Block 1 and Orion with its service module, from NASA's own files (2026-10-29)

Internal spec 0079 (Moments), issue Sara-Managed-Projects/space-radar-internal#1053. Two files, each split into named parts for the Moments player.

| File | Parts | From | Size |
|---|---|---|---|
| `sls-block1.glb` | the two five-segment boosters, the core stage with its four RS-25s, the launch vehicle stage adapter, the ICPS with its Orion stage adapter | NASA 3D Resources, `3D Models/Space Launch System Block 1` (`Block 1 (GNC markings).7z`, a Blender file), <https://github.com/nasa/NASA-3D-Resources> | 543 KB |
| `sls-launch.glb` (422 KB) | The Space Launch System Block 1 with the Orion stack in launch configuration, 98 m, about 30 000 triangles: what the launch layer draws for an SLS launch | NASA 3D Resources (the SLS Block 1 and Orion files credited above), composed and decimated with tools/blender | Public domain (NASA media usage guidelines) |
| `orion-esm.glb` | the launch abort system, three fairing panels, four solar arrays, the European Service Module, the crew module | NASA/JPL Eyes on the Solar System, <https://eyes.nasa.gov/assets/static/models/sc_artemis/artemis_ii.gltf> (crew module, service module, arrays); and the same NASA 3D Resources Blender file (abort system, ogive, fairing panels) | 489 KB |

**Terms, read 2026-10-29.** NASA 3D Resources: "These assets are free and without copyright." NASA Images and Media Usage Guidelines
(<https://www.nasa.gov/nasa-brand-center/images-and-media/>): "NASA content - images, audio, video, and media files used in the rendition of
3-dimensional models, such as texture maps and polygon data in any format - generally are not subject to copyright in the United States." NASA is
acknowledged as the source. The Eyes file is on eyes.nasa.gov and not in the 3D Resources repository, so the guidelines, not the README, are what cover it.
The NASA insignia and logotype are not in the public domain: none is on either mesh, and neither is the ESA logo or any flag or lettering.
The service module is ESA's design, built by Airbus; the model is NASA/JPL's.

**What is NASA's and what is ours.** NASA's Blender file holds the hardware but not the large outer skins; the skins are in a 3ds Max file and a DWF that this
project cannot open. So the core stage's barrel (8.4 m, NASA's figure and the radius of NASA's printable model), each booster's case, aft skirt and nose, and the
ICPS's barrel are lathe pieces built here (`scripts/artemis-models/lathe/`), and so are two small pieces closing gaps in the abort system. Their joint
spacing and the skirts' shape are ours. Colours that are ours are listed row by row in `registry/models.yaml`, with the NASA photograph each was read off
(images.nasa.gov: KSC-01172026-Artemis II_Rollout-3, -8, -10, -11, -16, -19, -21, -23; KSC-20220120-PH-FMX01_0063; KSC-20200318-PH_KLS01_0071;
KSC-20250303-PH-KLS01_0028; art002e012583; MAF_20230915_CS2_Eng2047Install1).

**Credit lines:** `3D model: NASA (3D Resources), with the skins built by Space Radar` (`sls-block1.glb`);
`3D model: NASA/JPL-Caltech (Eyes on the Solar System) and NASA (3D Resources)` (`orion-esm.glb`).
<!-- 0079 c4: end -->

<!-- internal #409: begin -->
## 3b-launchers. The launch layer's own rockets: Falcon 9, Falcon Heavy, Starship, New Glenn, Long March 5 (2026-12-21)

Internal issues #409 (item 1) and #127. Five files built by Space Radar in code (`tools/launch-builder/`, on the stage builder's
`stagelib`), each standing as the vehicle stands at liftoff and built to the height of its row in `registry/rockets.yaml`. No published
mesh and no image-to-3D model was used: NASA 3D Resources has none of these vehicles, and SpaceX, Blue Origin and CASC publish no model
(read 2026-12-21). The pictures listed in each row of `registry/models.yaml` (`references:`) were looked at only; none was traced,
copied or shipped. Built from public references.

| File | What | From | Size |
|---|---|---|---|
| `falcon9-launch.glb` | Falcon 9 Block 5: nine Merlin 1D, the white tanks with the black raceway, the 6.5 m black interstage, four black legs and four titanium grid fins stowed, the second stage, the 5.2 m fairing | SpaceX's published dimensions (Falcon User's Guide, as `registry/rockets.yaml` cites them); SpaceX's CC0 photographs of Bangabandhu-1, Iridium-2 and the fairing drawing (Martin Jediny, CC0); NASA's photograph of Demo-2 (public domain); a photograph of B1035 by Shujianyang (CC BY 4.0) | 177 KB |
| `falcon-heavy-launch.glb` | three Block 5 cores 12.2 m across, the side boosters' nose cones, the attach beam and struts | SpaceX's and Wikipedia's dimensions; SpaceX's CC0 photographs of the 2018 demonstration flight; NASA's photographs of the Psyche launch (public domain) | 266 KB |
| `starship-launch.glb` | Starship V3: Super Heavy with 33 Raptors, two chines, three grid fins and the hot-staging ring; the ship with its black tiles, six engines and four flaps | Wikipedia's figures for V3 (as the row cites them); NASA's photographs of the SpaceX Super Heavy V3 wind-tunnel model (public domain); photographs of flights 5 and 11 by Steve Jurvetson (CC BY 2.0) and Shujianyang (CC BY-SA 4.0); the FAA's drawing of the ship (public domain) | 177 KB |
| `new-glenn-launch.glb` | New Glenn: seven BE-4, the black aft section, six legs, two strakes, the black interstage with four fins, the second stage, the 7 m fairing | Wikipedia's figures (as the row cites them); U.S. Space Force photographs of the New Glenn launches (public domain); Blue Origin's photograph of a first stage (public domain on Commons) | 120 KB |
| `long-march-5-launch.glb` | Long March 5: the 5 m core and four 3.35 m boosters with their noses, fins, bands and roll-pattern squares, the second stage, the fairing | Wikipedia's figures (as the row cites them); China News Service video stills of the rollout (CC BY 3.0); a render by Shujianyang (CC BY-SA 4.0), for proportions only | 201 KB |

**Credit lines:** `3D model: built by Space Radar from SpaceX's published dimensions and public pictures (built from public references)` (the Falcon 9, Falcon Heavy
and Starship files); `3D model: built by Space Radar from Blue Origin's published dimensions and public pictures (built from public references)` (`new-glenn-launch.glb`);
`3D model: built by Space Radar from CASC's published dimensions and public pictures (built from public references)` (`long-march-5-launch.glb`).

No logo, lettering, flag or insignia is on any of the five. SpaceX, Blue Origin and CASC are named as the makers whose numbers and pictures were used;
none of them endorses this work.
<!-- internal #409: end -->

<!-- internal #409, batch 2: begin -->
## 3b-launchers-2. More of the launch layer's rockets: Electron, Long March 2C, 2D and 3B/E, Ariane 62 and 64, Vulcan VC2S and VC4S, H3-22 and H3-30, Soyuz-2.1b with Fregat (2026-12-21)

Internal issue #409. Eleven files built by Space Radar in code (`tools/launch-builder/`, on the stage builder's `stagelib`),
each standing as the vehicle stands at liftoff and built to its published height. No published mesh and no image-to-3D
model was used; none of the makers publishes a model of these vehicles (read 2026-12-21). The pictures listed in each row of
`registry/models.yaml` (`references:`) were looked at only; none was traced, copied or shipped. Built from public references.
Where a size was read off a picture rather than a published figure, the row's `dimensions:` says it is ours.

| File | What | From | Size |
|---|---|---|---|
| `electron-launch.glb` | Electron: nine Rutherfords, the carbon stages, the bare-metal bands, the 1.2 m fairing | Wikipedia's figures from Rocket Lab's payload user's guide; NASA's PREFIRE photographs (public domain); a photograph by Blervis (CC0); a drawing by UnknownM1 (CC BY-SA 4.0) | 67 KB |
| `long-march-2c-launch.glb` | Long March 2C with the 3.35 m fairing: the flared skirt and fins, the open truss between the stages, the navy bands | Wikipedia's figures (CGWIC); renders by Shujianyang (CC BY-SA 4.0); an exhibit model by 风之清扬 (CC BY-SA 3.0); photographs of the 2D by Cristóbal Alvarado Minic (CC BY 2.0) | 108 KB |
| `long-march-2d-launch.glb` | Long March 2D: as the 2C, longer, with its red roll marks | Wikipedia's figures; photographs by Cristóbal Alvarado Minic (CC BY 2.0); a render by Shujianyang and a model photographed by Pline (CC BY-SA 4.0) | 111 KB |
| `long-march-3b-launch.glb` | Long March 3B/E: the core, four boosters with their noses, fins and checker, three stages, the 4 m fairing | Wikipedia's figures (CGWIC); a render by Shujianyang (CC BY-SA 4.0); a launch photograph by AAxanderr (public domain); an exhibit model by 风之清扬 (CC BY-SA 3.0) | 169 KB |
| `ariane-62-launch.glb`, `ariane-64-launch.glb` | Ariane 6 with two and four P120C boosters, the Vulcain 2.1, the upper stage and the long fairing | ESA's figures; a drawing by SkywalkerPL (CC BY 3.0); ESA's photographs (CC BY-SA 3.0 IGO); DLR's photograph of the upper stage (CC BY 3.0 DE) | 128 and 152 KB |
| `vulcan-vc2s-launch.glb`, `vulcan-vc4s-launch.glb` | Vulcan Centaur with two and four GEM 63XL, the first stage, Centaur V, the standard fairing | ULA's and Wikipedia's figures; NASA's and the U.S. Space Force's photographs (public domain) | 134 and 154 KB |
| `h3-22-launch.glb`, `h3-30-launch.glb` | H3 with the S fairing: two SRB-3 and two LE-9, or no boosters and three LE-9; the orange foam | JAXA's and Wikipedia's figures; photographs by nvs-live.com (CC BY 4.0); a model photographed by Syced (CC0) and by テレストレラッソ (CC BY-SA 4.0) | 153 and 124 KB |
| `soyuz-2-fregat-launch.glb` | Soyuz-2.1b with Fregat under its fairing: four boosters with their four chambers and verniers, the core, the lattice, the third stage | Wikipedia's figures; the Russian Ministry of Defence's photographs of a GLONASS-K2 launch (CC BY 4.0); NASA's photograph of a rollout (public domain) | 181 KB |

**Credit lines:** `3D model: built by Space Radar from <maker>'s published dimensions and public pictures (built from public references)`,
with Rocket Lab, CASC, ArianeGroup, United Launch Alliance, JAXA and RKTs Progress as the makers.

No logo, lettering, flag or insignia is on any of the eleven. The makers are named as the sources of numbers and pictures; none of them endorses this work.
<!-- internal #409, batch 2: end -->

<!-- internal #409, batch 3: begin -->
## 3c-launchers-3. The launch layer's held variants and the Vulcan's paint (2026-12-21)

Internal issue #409, third batch. Four files built by Space Radar in code with the same builders as batch 2 (`tools/launch-builder/`).
The Vulcan files were changed: the first stage is now light grey, with its red and dark-grey painted design drawn as colour
regions of the tank's own faces (no second layer). No lettering, flag or logo is drawn. The pictures listed in each row of `registry/models.yaml` were looked at only;
none was traced, copied or shipped. Built from public references.

| File | What | From | Size |
|---|---|---|---|
| `vulcan-vc4l-launch.glb` | Vulcan Centaur with four GEM 63XL and the long fairing | ULA's and Wikipedia's figures; NASA's and the U.S. Space Force's photographs (public domain) | 152 KB |
| `ariane-62-block-2-launch.glb`, `ariane-64-block-2-launch.glb` | Ariane 6 with two and four P160C boosters | Wikipedia's figures citing Arianespace; as batch 2's Ariane 6 | 128 and 151 KB |
| `h3-24-launch.glb` | H3 with four SRB-3 and the L fairing | JAXA's and Wikipedia's figures; as batch 2's H3, and JAXA's 1/20 models photographed by テレストレラッソ and Hunini (CC BY-SA 4.0) | 176 KB |
| `vulcan-vc2s-launch.glb`, `vulcan-vc4s-launch.glb` (changed) | the painted design on the first stage | NASA's rollout photograph and the U.S. Space Force's launch and hangar photographs (public domain) | 135 and 153 KB |

**Credit lines:** `3D model: built by Space Radar from <maker>'s published dimensions and public pictures (built from public references)`,
with United Launch Alliance, ArianeGroup and JAXA as the makers. None of them endorses this work.
<!-- internal #409, batch 3: end -->

<!-- internal #409, batch 4: begin -->
## 3c-launchers-4. Six more Long Marches (2026-12-21)

Internal issue #409, fourth batch. Six files built by Space Radar in code with one new builder (`tools/launch-builder/longmarch_more.py`),
from CASC's figures as Wikipedia gives them and side renders and launch photographs on Wikimedia Commons. No lettering, flag or logo
is drawn. The pictures listed in each row of `registry/models.yaml` were looked at only; none was traced, copied or shipped. Built from
public references.

| File | What | From | Size |
|---|---|---|---|
| `long-march-4b-launch.glb` | Long March 4B: three stages, the open truss, the narrower third stage | Wikipedia's figures; Shujianyang's render (CC BY-SA 4.0) and the Institute of High Energy Physics' launch photograph (CC BY 4.0) | 119 KB |
| `long-march-2f-launch.glb` | Long March 2F/G: four boosters, Shenzhou's fairing, its flaps and the escape tower | Wikipedia's figures; Shujianyang's render (CC BY-SA 4.0) | 181 KB |
| `long-march-6a-launch.glb` | Long March 6A: four solid boosters, the red-and-navy checker | Wikipedia's figures; Shujianyang's render (CC BY-SA 4.0) and a China News Service pad picture (CC BY 4.0) | 168 KB |
| `long-march-6c-launch.glb` | Long March 6C: two stages, the narrower second | Wikipedia's figures; Shujianyang's render (CC BY-SA 4.0) and a China News Service pad picture (CC BY 4.0) | 83 KB |
| `long-march-8a-launch.glb` | Long March 8A: two boosters, the 5.2 m fairing | Wikipedia's figures; Shujianyang's render (CC BY-SA 4.0) and a China News Service launch picture (CC BY 3.0) | 110 KB |
| `long-march-12-launch.glb` | Long March 12: 3.8 m across, the 5.2 m fairing, the raceway | Wikipedia's figures; Shujianyang's render (CC BY-SA 4.0) | 100 KB |

**Credit lines:** `3D model: built by Space Radar from CASC's published dimensions and public pictures (built from public references)`.
CASC does not endorse this work.
<!-- internal #409, batch 4: end -->
<!-- models/smallsat: begin -->
## 3d-smallsat. Small-satellite families built in code (2026-12-22)

Built by Space Radar in code (`tools/smallsat-builder/*.py`) from published sizes (J. McDowell's GCAT, <https://planet4589.org/space/gcat/>,
satcat.tsv of 2026-12-20, CC BY 4.0; the operators' and makers' pages) and public pictures, which were looked at only: none was traced,
copied or shipped. Built from public references. No lettering, flag or logo is drawn.

| File | What | From | Size |
|---|---|---|---|
| `iride-hawk.glb` | a bare-aluminium box with screwed seams, one big round camera opening in the dark segmented separation ring on the Earth end, two wings of two panels in the plane of the cell-covered top, a raised silver X-band block, thrusters and patches on the back | photographs or pictures, looked at only: Argotec HAWK for Earth Observation (HEO) datasheet, NASA RSDO Rapid IV catalogue; IRIDE Pathfinder Hawk satellite (ESA); IRIDE HEO constellation in the cleanroom (ESA, June 2025) | 51 KB |
| `iride-eaglet.glb` | a tall 16U-class box with silver rails, black foil on two long faces and silver plates with star trackers on the others, two wings of two long panels opened flat with copper traces, the imager's round drum on the Earth end, the separation ring below and four AIS rods | photographs or pictures, looked at only: Italy's IRIDE programme prepares Eaglet II satellites (ESA, photograph OHB); Italy's IRIDE Eaglet II satellites with multispectral sensors (ESA video poster, OHB render); IRIDE Eaglet II (Gunter's Space Page) | 39 KB |
| `yam-arrow.glb` | a trapezoid body in white beta cloth with stitched seams, star trackers and a gold radiator, silver leaning sides, two long single-panel wings on booms, a cluster of imager barrels between four wrapped posts and a tapered mast on the Earth end | photographs or pictures, looked at only: YAC-1 (EDC-01) in thermal test (spaceq.ca / satellitetoday.com, April 2025, credit Loft Orbital); Loft Orbital newsroom: YAM-8, YAM-9 and the Longbow render (2025-2026); YAM-8 and EarthDaily 1 (Gunter's Space Page) | 43 KB |
| `yam-leostella.glb` | an upright box, a riveted aluminium bus below and a gold Kapton payload hub above with its black window, two tall fixed panels leaning out at the sides on a strut, horn antennas, a radiator strip and the separation ring | photographs or pictures, looked at only: YAM 7 / VanZyl 1 (Gunter's Space Page, photograph); Hydrosat VanZyl-1 announcement render (satnews.com, 19 Aug 2024); YAM-6: the rise of the virtual mission (Loft Orbital) | 28 KB |
| `kepler-aether.glb` | a wide flat copper-Kapton slab with trapezoid ends, a white antenna tile on a black gimbal held up by a gold tripod, leaning silver optical terminals with red covers, white housings at the corners and two wings of four panels with hold-down bosses | photographs or pictures, looked at only: Kepler AETHER testing (SpaceQ, 9 Jan 2026; newspace.im); Kepler AETHER integration photographs (newspace.im) | 60 KB |
| `kepler-aether-2.glb` | a near-cubic bare aluminium body, two gold circuit-board panels with clipped-corner cells, a silver optical terminal lying on its side with a black aperture ring beside a gold box, a white sensor head, and two thin silver plates in a V | photographs or pictures, looked at only: Kepler AETHER-2 pathfinder photographs (newspace.im) | 32 KB |
| `aprizesat.glb` | a bare 25 cm cube with no wings, each side a 3 x 5 field of black clipped-corner cells with one Kapton slot, a machined aluminium frame with corner studs, a white GPS puck, one long AIS monopole and four canted UHF whips, and a base flange with feet | photographs or pictures, looked at only: AprizeSat 9 and 10 (SpaceQuest, archived page); the 2002 and 2004 pairs on their Dnepr adapters (launch-site photographs on AMSAT members' pages) | 38 KB |
| `sda-t0-lockheed.glb` | an upright white box with a grid of radiator panels, gold-foiled gimballed optical terminals at the top corners, a white open bowl antenna, and two long wings of three square panels with copper frames | photographs or pictures, looked at only: Lockheed Martin-built Tranche 0 Transport Layer small satellites being packed for shipment (PR Newswire, 2 Sep 2023); Terran Orbital WILDFIRE mission page renders | 55 KB |
| `neonsat.glb` | a squat silver bus box with gold corner rails under a gold-foil camera section twice its height (a stepped skirt and a narrower square tube with a four-eared collar), and four two-segment wings opened flat as a '+' behind the bus | photographs or pictures, looked at only: KAIST News, 6 Oct 2026; korea.kr policy briefing, 23 Apr 2024 (MSIT photographs) | 42 KB |
| `saudicomsat.glb` | a 0.2 m cube with one body-mounted grid of square cells on each face but the bottom, a bright aluminium frame with proud corner posts, a black screwed rail strip down each side, and two whips from gold feed blocks at the top corners | photographs or pictures, looked at only: Space Research at KACST (A. Altwaijry, NOAA SWPC Space Weather Workshop 2010); SaudiComsat 1 & 2 (Gunter's Space Page) | 34 KB |
| `saudisat-1c.glb` | a 23 cm cube whose sides carry two stacked panels of near-black cells on copper boards, an open black top deck crowded with gear, a stiff mast, two quarter-wave whips leaning from the top corners and a short whip canted in at a bottom corner | photographs or pictures, looked at only: SO-50 page (qsl.net/eb3fym); SaudiSat 1a, 1b, 1c (Gunter's Space Page) | 37 KB |
| `head-1.glb` | a long gold-foil box with a pale grey end module and a star-tracker shade, two wings of two near-square panels on V yokes, four white patch caps round a flat disc antenna on the anti-Earth face, and a splay of VHF whips on the Earth face | photographs or pictures, looked at only: HEAD-1 satellite providing in-orbit operational data for maritime services (HEAD Aerospace, UN/South Africa Symposium, 12 Dec 2017, unoosa.org); HEAD-1 (Gunter's Space Page) | 48 KB |
| `gnomes.glb` | a squat polished aluminium box with an orange top and the grey Lightband ring, two tall copper antenna boards with pale patch grids at the narrow ends, one large single solar panel leaning up and back, and small sensor boxes and patches | photographs or pictures, looked at only: GNOMES (eoPortal), figure 2, credit PlanetiQ; PlanetiQ website photograph and video poster | 43 KB |
| `sda-t0-york.glb` | an upright 0.61 m square box, a black-framed bus section with star trackers under a silver-foil payload section with a laser terminal, and two single panels: from York's pictures of the bus and of a stowed unit, not photo-matched | illustrative form of ours: the builder header names the pictures looked at only | 35 KB |
| `saudisat-5.glb` | a black octagonal deck, a white box section and a long silver-foil telescope barrel with two long side panels: matched to one operator render seen from one side, no flag or logo drawn | illustrative form of ours: the builder header names the pictures looked at only | 46 KB |
| `gnomes-v2.glb` | a long grey isogrid box with two long three-panel wings off its ends and two Pyxis antenna boards hanging below: from PlanetiQ's two renders, at a scale of ours | illustrative form of ours: the builder header names the pictures looked at only | 28 KB |
| `nrl-calsphere.glb` | a plain 0.356 m bare aluminium ball with one girth seam (the seam is ours) | illustrative form of ours from published numbers (NSSDCA; AMOS 2018; GCAT); no picture | 10 KB |
| `nrl-calsphere-white.glb` | the same 0.356 m ball painted white, with its girth seam (the seam is ours) | illustrative form of ours from published numbers (NSSDCA; AMOS 2018; GCAT); no picture | 10 KB |
| `smallsat-box-s.glb` | a small box-shaped satellite (under 0.45 m): the kind of thing, not any one craft | illustrative generic form of ours by GCAT shape word and size class (no picture) | 21 KB |
| `smallsat-box-m.glb` | a box-shaped microsatellite (0.45 to 1.2 m): the kind of thing, not any one craft | illustrative generic form of ours by GCAT shape word and size class (no picture) | 14 KB |
| `smallsat-box-l.glb` | a box-shaped satellite (1.2 to 3 m): the kind of thing, not any one craft | illustrative generic form of ours by GCAT shape word and size class (no picture) | 15 KB |
| `smallsat-box2pan-s.glb` | a small box-shaped satellite with two solar panels (under 0.45 m): the kind of thing, not any one craft | illustrative generic form of ours by GCAT shape word and size class (no picture) | 29 KB |
| `smallsat-box2pan-m.glb` | a box-shaped microsatellite with two solar panels (0.45 to 1.2 m): the kind of thing, not any one craft | illustrative generic form of ours by GCAT shape word and size class (no picture) | 25 KB |
| `smallsat-box2pan-l.glb` | a box-shaped satellite with two solar panels (1.2 to 3 m): the kind of thing, not any one craft | illustrative generic form of ours by GCAT shape word and size class (no picture) | 30 KB |
| `smallsat-box4pan-s.glb` | a small box-shaped satellite with four solar panels (under 0.45 m): the kind of thing, not any one craft | illustrative generic form of ours by GCAT shape word and size class (no picture) | 29 KB |
| `smallsat-box4pan-m.glb` | a box-shaped microsatellite with four solar panels (0.45 to 1.2 m): the kind of thing, not any one craft | illustrative generic form of ours by GCAT shape word and size class (no picture) | 29 KB |
| `smallsat-cyl-m.glb` | a cylindrical microsatellite (0.5 to 1.5 m): the kind of thing, not any one craft | illustrative generic form of ours by GCAT shape word and size class (no picture) | 20 KB |
| `punch-wfi.glb` | a flat silver suitcase bus with white side panels and one three-panel wing hung from the sun end, carrying the flat black WFI corral: a stepped light-trap pit, a stack of baffle fins, the big door swung open, and a white radiator on struts | photographs or pictures, looked at only: PUNCH Instruments (NASA Scientific Visualization Studio 14771); NASA's PUNCH mission tests solar arrays before launch (NASA image article); DeForest et al. 2025, The PUNCH mission (arXiv:2509.15131); PUNCH makes the invisible visible (SwRI Technology Today) | 38 KB |
| `punch-nfi.glb` | the PUNCH silver suitcase bus and three-panel wing carrying a silver coronagraph tube aimed at the Sun, its round door open on an arm, an angular housing with a white radiator and sun shield, on splayed legs | photographs or pictures, looked at only: PUNCH Instruments (NASA Scientific Visualization Studio 14771); DeForest et al. 2025, The PUNCH mission (arXiv:2509.15131); NASA PUNCH press kit (February 2025) | 42 KB |
| `xona-pulsar.glb` | a near-cube in gold foil with a silver ribbed radiator band and corner rails, a big white radome on the Earth face, and two long wings of an aubergine yoke panel and two copper-edged cell panels with red hold-downs | photographs or pictures, looked at only: Xona Space Systems orders 8 Pulsar satellites from Aerospacelab (Via Satellite, 13 Jan 2026; render credit Aerospacelab); Road to Pulsar-0 (Xona, 10 Jun 2025); Aerospacelab VSP family data sheet | 37 KB |
| `orbital-sidekick-ghost.glb` | a long square gold box with no wings, black cells on one face and large silvery cells on the next, an open Earth end with a gold isogrid shroud round the hyperspectral telescope (grey ring, black baffle, secondary on one strut), and a whip at one corner | photographs or pictures, looked at only: GHOSt 3 satellite render (Orbital Sidekick); Corvus-XL line drawings (Astro Digital); Orbital Sidekick FCC application SAT-LOA-20210520-00069, technical attachment | 40 KB |
| `ionosfera-m.glb` | a squat gold-foil box whose anti-Earth deck carries four long white tubes, one five-panel wing on a pierced yoke, a corner mast with a T top and two white balls, two white cone antennas on the Earth face and eight long dark ionosonde arms splayed flat | photographs or pictures, looked at only: Ionosfera (RussianSpaceWeb, images credited IKI and Roscosmos); Ionosfera-M article (habr.com, 2022) | 37 KB |
| `bae-azalea.glb` | a truncated square pyramid with silver edge rails on a dark flanged base, dark cells in gold-wired modules on three sloping faces, a bare silver fourth face, and a big gold adapter ring with clamp blocks round a 2 x 2 block of finned units on the small face | photographs or pictures, looked at only: British designed satellites successfully launched in space (BAE Systems, Nov 2025) and the Azalea product page | 44 KB |
| `alsat-2.glb` | two stacked halves: a gold-foil 60 cm Myriade platform box on its base plate, and the black-wrapped NAOMI telescope in a six-strut truss beside a silver electronics box and two shaded star trackers; one wing of two hinged panels | photographs or pictures, looked at only: SSOT Chile.jpg (Wikimedia Commons); Myriade platform (CNES); Alsat-2A (Wikipedia) | 39 KB |
| `alsat-1b.glb` | a plain 0.6 m cube with no wings: three faces of brown-copper solar boards with dark cells and copper pads, a bare rose-tinted aluminium face with a gold finned lens barrel leaning out of a square window, dark corner posts, and a short gold-taped mast | photographs or pictures, looked at only: AlSat-1B: launched 2016 (SSTL mission page) and the 26 Sept 2016 press release; Alsat-1B (Wikipedia) | 34 KB |
| `canx-gnb.glb` | a bare 20 cm cube of pale chromate plates each carrying a 2 x 2 field of gold-edged boards with two tall clipped cells, an S-band patch on one face, gold foil round a sensor plate on the next, four bright rails and four canted UHF monopoles, a GPS patch and a magnetometer mast | photographs or pictures, looked at only: CanX-4 (nanosats.eu, photographs credited UTIAS/SFL); CANX-4 (SatNOGS DB); Bonin et al., The CanX-4&5 Formation Flying Mission (SSC13-WK-24) | 27 KB |
| `lincoln-calibration-sphere.glb` | a 1.12 m mirror-polished aluminium ball with its girth seam (two spun hemispheres joined on an inner hoop with 440 flush screws) | photographs or pictures, looked at only: Lincoln Calibration Sphere 1 (Wikipedia, Lincoln Laboratory photograph); Rigidsphere 2 (NASA NSSDCA 1971-067E) | 15 KB |
| `popacs.glb` | a 10 cm white-painted aluminium ball with its lap-joint seam | photographs or pictures, looked at only: Holemans, Moore and Kang, Counting down to the launch of POPACS (SSC12-X-3, 2012) | 8 KB |
| `larets.glb` | a 21.5 cm white ball with 60 recessed corner-cube wells, each a dark well round a hexagonal prism, with small brass holes and white buttons between them | photographs or pictures, looked at only: Burmistrov et al. (IPIE), 14th International Workshop on Laser Ranging, 2004; LARETS (ILRS mission page) | 40 KB |
| `skykraft.glb` | a flat slab body with white sides dotted with black squares and a pale-green deck, one large near-square solar array leaning back, four long booms ending in big yellow crossed-dipole VHF turnstiles, and small ADS-B crosses | photographs or pictures, looked at only: Skykraft launches first air traffic management satellites (AirlineGeeks, 6 Jan 2023; images credited Skykraft); Skykraft clean-room photographs (Australian Defence Magazine, 2022; create digital, 2023); The hidden ingredient managing air traffic from space (Australian Space Agency) | 38 KB |
| `lynk-tower.glb` | a thin 1 m square slab with gold edge faces carrying cell strings, a 4 x 4 field of pale patch antennas on posts across the Earth face (the phone array), and body-mounted cells round the separation ring on the zenith face | photographs or pictures, looked at only: LynkMission8_Final.jpg (Lynk Global, 2023); Lynk Global FCC application SAT-LOA-20210511-00064, technical attachment and ODAR | 40 KB |
| `tu-berlin-s-net.glb` | a bare 24 cm cube with bright corner posts and edge bars, green side boards with rows of tall black cells, a connector band and a sun sensor, copper S-band patches, and two long brass UHF whips | photographs or pictures, looked at only: S-NET flyer (TU Berlin, DLR, DeSK, 2019); System design of inter-satellite communication mission S-NET (TU Berlin, ITU small-satellite symposium, Prague 2015); Yoon, Frese and Briess, Sensors 19(19) 4212 (2019) | 43 KB |
| `norsat-1.glb` | a bare aluminium box on edge rails with seven tall copper-edged cells a side, two fixed wings standing off one long face, four tan probe booms with needle tips, and AIS whips | photographs or pictures, looked at only: NorSat-1 antennas (UTIAS/SFL photograph, Marine Link 2017); NorSat-1 (Norwegian Space Agency satellite pages) | 30 KB |
| `norsat-2.glb` | a small aluminium box with cells on its far half and a gold band, small wings at the far end, and a crossed VDES Yagi on a gold boom twice the satellite's length | photographs or pictures, looked at only: NORSAT-2 in the SFL clean room (UTIAS/SFL photograph, Marine Link 2017); NorSat-2 (Norwegian Space Agency satellite pages) | 29 KB |
| `norsat-3.glb` | a small box lying on a big dark radar-detector antenna plate on rails, a row of cells, a gold-foil module, a white star-tracker hood and a tall whip | photographs or pictures, looked at only: NorSat-3 fact sheet (FFI, April 2021); NorSat-3 in orbit (Norwegian Space Agency) | 30 KB |
| `norsat-4.glb` | a silver box with a large blanketed camera barrel (bolted collar, stacked dark baffle rings, a four-vane spider), two tall panels hinged at the camera face's edges, and whips | photographs or pictures, looked at only: NorSat-4 final build (SFL photograph, Ocean News / satnews 2025); NorSat-4 (Norwegian Space Agency satellite pages) | 38 KB |
| `saudisat-2.glb` | a tall square-section box with a grid of deep-blue cells on white boards on each long side, bright corner posts and rims, gold-foil bundles on the top deck and a thin whip | photographs or pictures, looked at only: Space Research at KACST (A. Altwaijry, NOAA Space Weather Workshop 2010; photographs KACST) | 35 KB |
| `saudisat-3.glb` | a 0.5 m near-cube of near-black cells on red boards with red squares where a cell is left out, aluminium posts with gold tabs, and a busy top deck (slotted drum, sensor head, copper dome, whips, a tall post) | photographs or pictures, looked at only: Space Research at KACST (A. Altwaijry, NOAA Space Weather Workshop 2010; photographs KACST) | 45 KB |
| `saudisat-4.glb` | a 0.5 x 0.5 x 0.6 m box on maroon-brown boards with wide white screwed corner rails, blocks of large black cells on two sides and dense grey cells on the others, gold T-masts, a leaning whip and black sensor boxes on a silver top deck | photographs or pictures, looked at only: Saraf et al., Ground testing and flight demonstration of charge management of insulated test masses using UV-LED electron photoemission (arXiv:1607.03564) | 39 KB |
| `egyptsat-a.glb` | a long six-sided gold-foil body with white radiators, a big ribbed camera baffle out of the Earth end, three radial wings off the aft edges, star-tracker hoods, and two plasma thrusters on the aft face | photographs or pictures, looked at only: EgyptSat-A enters orbit (RussianSpaceWeb, A. Zak; images credited RKK Energia / Roscosmos); EgyptSat 2 (Wikipedia) | 43 KB |
| `misrsat-2.glb` | a near-cubic box in crinkled black foil with a short white-rimmed camera barrel, two single wings off one side's edges, black boxes with white octagonal plates, white gold-tipped cones and a star-tracker pair | photographs or pictures, looked at only: China launches jointly developed MisrSat-2 satellite (CGTN, 4 Dec 2023); Roundup: China-funded prototype satellites delivered to Egypt (Xinhua, 27 Jun 2023) | 32 KB |
| `kleo-connect.glb` | a tall gold-foil box with a darker equipment bay at one end, two wings of two near-square panels level with the bay, a white laser-terminal turret and corner rails | photographs or pictures, looked at only: Chinese rocket launches two small satellites to test communications technology (Spaceflight Now, 5 Aug 2021); Yicai, 17 Nov 2019 | 33 KB |
| `nsl-thinsat-half.glb` | a half-unit grey box with corner rails, a 2 x 2 cell panel on top, two small wings level with the top, green board windows and a cream patch antenna | photographs or pictures, looked at only: Dream Big 5 (Nanosats Database; images NearSpace Launch); CHARMS (University of Notre Dame electrical engineering) | 20 KB |
| `satvu-hotsat.glb` | an upright box with silver frame and body cells on copper-red substrate, one panel swung out from the anti-Earth edge, a green-gold telescope barrel on the Earth face with a black sunshade, two horn baffles and a separation ring | photographs or pictures, looked at only: Launched missions 2020-2029 (SSTL); HotSat (ESA Earth Online) | 38 KB |
| `sstl-carbsar.glb` | a near-cubic Carbonite box with body cells and copper plates under a 3 m centre-fed mesh dish of 48 bronze ribs, a black sub-reflector on four struts | photographs or pictures, looked at only: CarbSAR antenna successfully deploys (SSTL, 2026); Wrapped Rib (Oxford Space Systems) | 50 KB |
| `cassiope.glb` | a squat hexagonal prism on a wider dark base, cells over the zenith face and the upper sides, gold foil below, four 3 m radio monopoles in an X off the ram face, short booms and a three-tier mast underneath | photographs or pictures, looked at only: CASSIOPE 3D digital model (Canadian Space Agency, image 4463); Miles et al. 2022, In situ calibration of the Swarm-Echo magnetometers, Geosci. Instrum. Method. Data Syst. 11, 323; e-POP quick facts (University of Calgary) | 41 KB |
| `neossat.glb` | a flat silver box with black cell patches in copper Kapton borders, a big pale baffle tube with a slanted mouth, a separation ring and radiator on one face | photographs or pictures, looked at only: Thorsteinson et al., The NEOSSat experience (1st NEO and Debris Detection Conference, ESA, 2019); NEOSSat (Wikipedia) | 31 KB |
| `exactview-1.glb` | a 0.6 m cube of dark-blue body cells, one face-sized deployable panel with an orange frame, a lens window, and two coiled whips on the Earth end | photographs or pictures, looked at only: SSTL AIS advancements (SatNews, 8 Jul 2012; photo courtesy SSTL) | 33 KB |
| `nextsat-1.glb` | a squat aluminium box with one wing of two panels out of one side, a silver-foil telescope drum, copper-foil detector boxes, a torque bar and a sun sensor | photographs or pictures, looked at only: Shin et al. 2014, JASS 31(1) 67; Jeong et al., arXiv:2012.01120 | 30 KB |
| `nextsat-2.glb` | a 5.2 m flat radar antenna in five panels with copper backs, a gold-foil bus behind its middle, one large fixed cell panel on posts square to it | photographs or pictures, looked at only: Shin et al. 2021, J. Space Technol. Appl. 1(1) 33 | 29 KB |
| `rasat.glb` | a wingless 0.6 m cube of dark body cells in gold borders with gold rails, a star-sensor port in a gold patch, a white Earth deck with a square camera aperture, patch antennas, cones with coiled rods and whips | photographs or pictures, looked at only: RASAT (TUBITAK UZAY) | 35 KB |
| `hisaki.glb` | a tall column: a square bus, a tapering gold-foil mission section and a narrow top box with a slant-mouthed telescope tube, two wings of two panels | photographs or pictures, looked at only: SPIRINT-A 'Hisaki' Model.jpg (Wikimedia Commons, by テレストレラッソ); Hisaki-sprint-a-artistconcept2013.png (Wikimedia Commons, by Nesnad) | 31 KB |
| `jas-2.glb` | a squat 26-face polyhedron covered in fine cell grids, four whips from the top corners and a large wire ring on struts under the base | photographs or pictures, looked at only: JAS-2 specifications (JARL) | 39 KB |
| `ten-koh.glb` | a black CFRP polyhedron of hexagons and squares with twelve gold-bordered five-cell panels, corner whips, two gold Langmuir-probe balls and a top deck of small parts | photographs or pictures, looked at only: Fajardo, Lidtke et al. 2019, Aerospace 6(10) 108 | 31 KB |
| `rising-2.glb` | a plain box with bare corner rails and bright yellow faces, two dark cell blocks on each side, a bare top deck with a big round disc and small parts | photographs or pictures, looked at only: Kurihara et al. 2018, Sensors 18(2) 619; RISING-2 (Mynavi News, 17 Apr 2012) | 22 KB |
| `uosat-2.glb` | a tall box of blue body cells on corner rails, a wider base with canted whips and a white helix, boom drums on top and a 6 m gravity-gradient boom | photographs or pictures, looked at only: UoSAT-2 / OSCAR-11 (AMSAT-UK) | 29 KB |
| `pcsat.glb` | a bare 25 cm aluminium cube with 2 x 2 cell boards on each face, four long yellow measuring-tape antennas from the top corners and four short spin vanes | photographs or pictures, looked at only: PCSat-1.jpg (Wikimedia Commons, NASA); Bruninga-PCSat-Sept-2001.jpg (Wikimedia Commons, US Navy); PCSat thermal-mass model (National Air and Space Museum, A20040208000) | 37 KB |
| `inta-nanosat.glb` | a near-ball of 14 faces (hexagonal ends, two rings of trapezoids, a short belt) covered in rows of dark cells, red harness lines, four long gold monopoles and a wide separation ring | photographs or pictures, looked at only: Nanosat 01, INTA, Madrid, 2015.jpg (Wikimedia Commons, by Benjamín Núñez González); Nanosat1b.jpg (Wikimedia Commons, by Jorge Montes Fernández) | 42 KB |
| `technosat.glb` | a squat bare-aluminium octagon with two cell panels on every side split by a silver belt, a camera face with a slanted black baffle, four thin whips and a top deck | photographs or pictures, looked at only: The TechnoSat flight model (DLR image gallery, 2017); TechnoSat (TU Berlin past projects) | 33 KB |
| `amsat-microsat.glb` | a squat 23 cm cube on a dark stack of five trays, each side a white-framed panel of four clips of small dark cells, one long VHF tape whip on top and a canted UHF turnstile of four white tapes underneath | photographs or pictures, looked at only: Lusat-1.jpg (Wikimedia Commons, AMSAT, 1990); OSCAR-17 (DOVE) Promotion Photo.jpg (Wikimedia Commons, Junior Torres de Castro, 1989); AJ8MH, Microsats; Dove-OSCAR 17 (Wikipedia) | 31 KB |
| `espace-calistus.glb` | a small box, long axis to the Earth, one deployed wing of two panels each side, a flat patch array on the Earth face and two whips: the kind of thing, every detail ours | photographs or pictures, looked at only: GCAT satcat, rows 65297 to 65302 | 33 KB |
| `nsl-thinsat.glb` | a thin 3U x 2U slab a quarter unit thick, grey rim and green boards, body cells with a row of test coupons, two patch antennas: the kind of thing | photographs or pictures, looked at only: Pushing the Boundaries with the ThinSat and TROOP Platforms (Dailey et al., NearSpace Launch, SmallSat 2025, SSC25-F3-07) | 18 KB |
| `prefire.glb` | a plain silver 6U box with two wings of two large panels hinged at one end, making a T, purple-black cells with gold tabs, orange Kapton at the hinge end and the TIRS aperture at the far end | photographs or pictures, looked at only: PIA26186, PREFIRE CubeSat Image (NASA/JPL-Caltech); PIA25778, PREFIRE illustration (NASA/JPL-Caltech); NASA Small Satellite Missions blog, 25 May 2024; GCAT satcat, rows 59881 and 59965 | 29 KB |
| `minxss-2.glb` | a 3U box with five body cells and a silver aperture plate (X123, XP and the violet SPS sensor), two green-board panels of seven cells opened flat beside the sun face, grey rails, silver Teflon tape and a yellow tape antenna out of the instrument end | photographs or pictures, looked at only: Mason et al., MinXSS-2 CubeSat mission overview, Fig. 1 (arXiv:1905.01345); MinXSS_Flight_Model_1.jpg (Wikimedia Commons); LASP, Intro to MinXSS instruments; GCAT satcat, row 43758 | 23 KB |
| `stars-kukai.glb` | a 16 cm square column, the long mother below the short daughter, black cells on gold-olive boards on every side, four small paddles (two opening up at the top, two hanging at the bottom), whips and gold posts | photographs or pictures, looked at only: APRSAF newsletter, feature 89 (Kagawa University); AMSAT, STARS; GCAT satcat, row 33498 (STARS-1 Mother) | 21 KB |
| `stars-x.glb` | a near-cube cut into two cream halves, gold-framed cell panels (a two-row strip, a 3 x 7 block, a strip with two gold-foil boxes and a port), white radomes by the seam, green-grey ribbed ends, one with the bolted separation ring | photographs or pictures, looked at only: JAXA, Innovative Satellite Technology Demonstration-3: STARS-X; JAXA interview 03, photo 12; GCAT satcat, row 69502 (STARS-X Mother) | 36 KB |
| `skysat-ab.glb` | a squat 0.6 x 0.6 x 0.8 m aluminium box with three framed panels of blue cells on every side, a telescope aperture ring with its secondary on a spider, the aperture cover opened out flat with cells outside and a gold dish inside, and the launcher ring | photographs or pictures, looked at only: Terra Bella blog, March 2014; Terra Bella blog, February 2014; GCAT satcat, rows 39418 and 40072 | 34 KB |
| `afr-1.glb` | a black isogrid box with a seam round its middle, a full cell face, a half-height row of 14 cell strings with copper edges on a long face, two foil-shaded star trackers, four round patches and four white stub antennas on one end, and the CarboNIX ring | photographs or pictures, looked at only: Azista BST Aerospace press release photograph; Exolaunch news 91; GCAT satcat, row 56964 (AFR) | 41 KB |
| `meridian-fcl.glb` | an MP42 aluminium bus with a pentagonal cell face, one wing of two panels with dark carbon backs, two hexagonal white reflectarrays in a shallow V with gold-taped edges, their feeds on tan struts, two splayed star trackers | photographs or pictures, looked at only: Via Satellite, Meridian FCL photograph; SatNews, 5 Oct 2026; GCAT satcat, row S100895 (Meridian-1) | 24 KB |
| `altair-1.glb` | a near-cubic box with gold dotted foil on the broad faces and white-silver blanket on the others, one boom and long panel out of each gold face, trackers and boxes on the blanket faces, a gold Earth deck with one large and three small apertures and a tapered mast | photographs or pictures, looked at only: Loft Orbital newsroom render; Loft Orbital newsroom render; WAM, Orbitworks launches first commercial satellite; GCAT satcat, row S100897 | 36 KB |
| `radix.glb` | a hexagonal body with two single panels, a camera and lidar at the front and thrusters at the back: the kind of thing, every detail ours | photographs or pictures, looked at only: GCAT satcat, rows S100940 and S100941 (Watchdog V0); Autonomy Global, Fortastra deploys twin spacecraft | 16 KB |
| `etrss-1.glb` | a gold-foil box with two narrow fixed panels, a camera barrel, a star sensor and a separation ring: the kind of thing, every detail ours | photographs or pictures, looked at only: GCAT satcat, row 44880; On-orbit Performance of the ETRSS-1 AOCS, IJASAR 10(1) | 18 KB |
| `prsc-eo1.glb` | a foil box with a telescope barrel, two wings of three panels, an X-band dish, star trackers and a separation ring: the kind of thing, every detail ours | photographs or pictures, looked at only: GCAT satcat, rows 62725 and 62726; CGWIC news, 17 Jan 2025 | 39 KB |
| `ada-computing.glb` | a tall narrow box in yellow-gold foil, a camera aperture in a gold collar, a white radiator and patch on the Earth face, a big silver dish at its foot and two wings of two near-black panels | photographs or pictures, looked at only: China in Space, ADA Space eyes launching 2,800 AI satellites; Xinhua, 14 May 2025; GCAT satcat, 2025-100 (Xingshidai 27 to 36, Zhijiang-1 and -2) | 35 KB |
| `tianyan-01.glb` | a long low gold body with bevelled lower corners and a big round aperture at one end, a flat central panel on an X-braced truss over the body and two shorter side wings | photographs or pictures, looked at only: MinoSpace, Yizheng-1; Tianyan (satellite), Wikipedia | 30 KB |
| `tianyan-02.glb` | a 6U gold box with body cells in three groups and silver radiator faces, two wings of two panels across the anti-Earth end, the camera and a small gold helix at the Earth end | photographs or pictures, looked at only: MinoSpace, StarTime-8; Tianyan (satellite), Wikipedia | 23 KB |
| `tianyan-23.glb` | a box with two wings and a camera: the kind of thing, every detail ours | photographs or pictures, looked at only: GCAT satcat, row for 2025-051B; China in Space, Big satellite, small satellite launched | 25 KB |
| `tianqin-1.glb` | a wingless near-cube, all four sides black cells in orange-Kapton-edged panels inside a bare silver frame, a silver-foil cut-out with a sensor cylinder, a silver deck on one end and two amateur whips | photographs or pictures, looked at only: AMSAT-UK, CAMSAT CAS-6 satellite; TianQin-1 mission paper (arXiv:2008.09534) | 32 KB |
| `by70-4.glb` | a squat olive-gold box, two wings hinged at the front edges, an open top bay with an upright display screen, a yellow camera, a white front camera module and a yellow side boom | photographs or pictures, looked at only: Libre Space community, CZ-6C launches JAMX01 and BY70-4; HIT news, 26 Aug 2026; GCAT satcat, row S100469 | 27 KB |
| `bufeng-1.glb` | a small box with two tilted nadir antenna arrays: the kind of thing, every detail ours | photographs or pictures, looked at only: GCAT satcat, Bufeng rows (bus BF, 10 kg, 0.3 x 0.2 m); Remote Sensing 11(24) 3013 | 20 KB |
| `wt-1b.glb` | a box with a Ka-band phased-array panel and a small dish: the kind of thing, every detail ours | photographs or pictures, looked at only: GCAT satcat, Tianxiang rows (65 kg); Space.com, China gains flexible capabilities with sea launch | 23 KB |
| `shuntian.glb` | a box with cells on its faces: the kind of thing, every detail ours | photographs or pictures, looked at only: GCAT satcat, Shuntian row (40 kg, bus StarLightB) | 21 KB |
| `weilai-1r.glb` | a box with two wings: the kind of thing, every detail ours | photographs or pictures, looked at only: GCAT satcat, Weilai-1R row (65 kg, bus MN50) | 21 KB |
| `xingshidai-20.glb` | a small box with two wings and a tail panel: the kind of thing, every detail ours | photographs or pictures, looked at only: GCAT satcat, Xingshidai 20 row (25 kg, 'Box + 3 pan'); China News Service, 3 Feb 2024 | 24 KB |
| `jamx01.glb` | a gold cube with two wings, navigation lights and amateur whips: the kind of thing, every detail ours | photographs or pictures, looked at only: IARU satellite frequency coordination, JAMX01; GCAT satcat, JAMX01 row (span 1.0 m) | 26 KB |
| `poppy-block3.glb` | a 12-facet ellipsoid with cell blocks above and below a bare waist band, white slanted cup antennas on gold flanges, splayed whips, and a gravity-gradient boom with an end mass (boom length uncertain, drawn short) | photographs or pictures, looked at only: POPPY intelligence satellite - National Cryptologic Museum - DSC07964.JPG (Wikimedia Commons); POPPY 7.jpg (Wikimedia Commons); Poppy (satellite), Wikipedia; GCAT satcat, row 2874 | 41 KB |
| `sinah-1.glb` | a box with two fixed wings, a camera and whips: the kind of thing, every detail ours | photographs or pictures, looked at only: GCAT satcat, row 28893 (160 kg, 1.6 x 0.8 m, 'Box + Half Cyl'); Sina-1, Wikipedia | 18 KB |
| `ssot.glb` | a white-panelled box with an orange patch, gold foil on top and the black NAOMI telescope on struts; the wings are guessed | photographs or pictures, looked at only: SSOT Chile.jpg (Wikimedia Commons); GCAT satcat, row 38011 (116 kg, bus Myriade) | 31 KB |
| `eos-sat-1.glb` | a long chamfered gold-foil body on a pale base plate, twin DragonEye barrels on the Earth end, cells on two long faces and a white radiator | photographs or pictures, looked at only: EOS, EOS SAT-1 features; GCAT satcat, row 55053 | 21 KB |
| `umka-1.glb` | black rails, three green-edged 2 x 4 cell boards a face, a bare payload bay, a gold telescope box with a black hood, a white GNSS patch and a folded tape antenna | photographs or pictures, looked at only: Space-Pi, UmKA-1; CubeSat Design Specification rev. 14.1; GCAT satcat, row 57172 | 19 KB |
| `inversion-ray.glb` | a silver-cone capsule on a black column, four black corner tanks with orange heaters, a T-shaped cell panel on each face and two white patch antennas | photographs or pictures, looked at only: Inversion Space, Ray; GCAT satcat, row S62627 | 33 KB |
| `xona-pts.glb` | a flat body with two wings: the kind of thing, every detail ours | photographs or pictures, looked at only: GCAT satcat, rows S101126 and S101137 (150 kg, 1.8 x 0.8 m, bus Pulsar T); Satellite Today, 23 Oct 2026 | 22 KB |
| `canx-2.glb` | a 3U on bright rails, one column of wide black cells a face with copper-red edges, two long wire monopoles from the top, a silver GPS patch and an instrument window | photographs or pictures, looked at only: E. Kahr, MSc thesis, University of Calgary 2011; Canadian Advanced Nanospace eXperiment Program, Wikipedia | 21 KB |
| `nee-pegaso.glb` | a copper-gold 1U with four wide cells a face, two very long straight wings of three panels each on gold Kapton, an open bay with a red board and a camera window | photographs or pictures, looked at only: NEE-01 Pegaso - 02.JPG (Wikimedia Commons); NEE-01 Pegaso, Wikipedia | 19 KB |
| `range-cubesat.glb` | a silver 1.5U with no body cells, two single panels, a gold GPS patch, four canted nadir retroreflectors plus a flip-out one, and whips | photographs or pictures, looked at only: ILRS, RANGE mission; CubeSat Design Specification rev. 14.1 | 20 KB |
| `elo-alpha.glb` | a black 6U whose broad face is filled by a round gold-Kapton lid, two white-substrate wings of 4 x 4 black cells, an S-band patch and a deployed helix | photographs or pictures, looked at only: Tyvak International, ELO Alpha; CubeSat Design Specification rev. 14.1; GCAT satcat, row 48271 | 31 KB |
| `snap-3.glb` | a 3U with four arrays opened at the zenith end, four pop-up UHF antennas and a thruster: the kind of thing, every detail ours | photographs or pictures, looked at only: US Army, Nanosatellites delivered for launch; GCAT satcat, row 40975 | 22 KB |
| `monolith.glb` | a 12U box with a sensor head on a truss: the kind of thing, every detail ours | photographs or pictures, looked at only: C4ISRNET, 29 Jul 2021; GCAT satcat, row 49052 | 27 KB |
| `cz11-stage4-cas2t.glb` | a solid kick stage with its satellite deck and two small CubeSats bolted on: the kind of thing, every detail ours | photographs or pictures, looked at only: GCAT satcat, rows A08476 (CZ-11 Y2 Stage 4), A08477 (CAS-2T) and S41847 (KS-1Q); AMSAT-BB, November 2016 | 45 KB |
| `apogeo-pico.glb` | a black 10 x 10 x 3 cm slab whose two gold boards unfold to a 30 cm strip, two black cells each, and a long tape dipole | photographs or pictures, looked at only: Apogeo Space, 0.3U PICO; GCAT satcat, rows 58326 and 60538 | 13 KB |
| `hunity.glb` | a blue-board 3P stick on a wider backplate, one wing level with the top and one with the bottom on the other side, a tilted experiment board and UHF wires | photographs or pictures, looked at only: BME, HUNITY; Alba Orbital, BME HUNITY | 20 KB |
| `oresat0-5.glb` | purple boards with dark cells on black rails, a black cross holder with four tape-measure turnstile blades, and a lens on the other end | photographs or pictures, looked at only: OreSat system overview (Libre Space events); CubeSat Design Specification rev. 14.1 | 15 KB |
| `k-hero.glb` | gold boards with cell pairs on a bright frame and a Hall thruster with an annular channel and side cathode | photographs or pictures, looked at only: KAIST news, K-HERO; CubeSat Design Specification rev. 14.1 | 16 KB |
| `sedna.glb` | a 4U stick on black rails, eight wide cells a face, aluminium end brackets and a salmon top plate | photographs or pictures, looked at only: Nanosats database, Sedna; GCAT satcat, row 63153 (Cubesat 1x4U) | 19 KB |
| `r5-s10.glb` | a bare gold-Alodine 6U, patchwork cells, a black radome, a cream cover and an inspection face with lenses, a Wi-Fi patch and a LiDAR window | photographs or pictures, looked at only: NASA, R5 year in review (NTRS 20260008063) | 23 KB |
| `buccaneer-mm.glb` | a gold-anodised 6U fully celled, a 3.5 m tape-antenna cross on a hub and the MANTIS scissor arm with its mirror | photographs or pictures, looked at only: Agenbag et al., The Aeronautical Journal 2024 (doi 10.1017/aer.2023.94) | 20 KB |
| `origamisat-2.glb` | a 3U with a green patch radiator, a 50 cm gold flasher membrane across the axis on diagonal booms and a 1 m mast with a tip box | photographs or pictures, looked at only: JAXA Innovative Satellite Technology Demonstration, OrigamiSat-2; CubeSat Design Specification rev. 14.1 | 25 KB |
| `lusiada.glb` | a 2 x 4U body tiled in small cells with orange tabs, black rails, a pale end plate and a four-wire helix | photographs or pictures, looked at only: Nanosats database, LusoSpace 8U; GCAT satcat, row 100802 (Torga, Lusiada-7) | 36 KB |
| `daejeonsat-1.glb` | a 16U aluminium box with a grey radiator strip, two two-panel wings level with the top face and a camera barrel at one end | photographs or pictures, looked at only: korea.kr, KASA card news | 23 KB |
<!-- models/smallsat: end -->

<!-- internal #409, batch 5: begin -->
## 3c-launchers-5. Atlas V N22 and 551, PSLV XL and CA, LVM3, GSLV Mk II, SSLV, Vega-C (2026-12-22)

Internal issue #409, fifth batch. Eight files built by Space Radar in code with three new builders (`tools/launch-builder/atlas.py`,
`tools/launch-builder/isro.py`, `tools/launch-builder/vega.py`), from the makers' figures as Wikipedia and Launch Library 2 give them,
NASA's and ESA's photographs and a scale model on Wikimedia Commons, and the vehicle pictures in ISRO's own mission brochures.
No lettering, flag or logo is drawn. The pictures listed in each row of `registry/models.yaml` were looked at only; none was traced, copied or shipped. Built from public references.

| File | What | From | Size |
|---|---|---|---|
| `atlas-v-n22-launch.glb` | Atlas V N22: the tan core, two solid boosters, the Centaur section and Starliner | ULA's and Wikipedia's figures; NASA's pad photographs (public domain) | 65 KB |
| `atlas-v-551-launch.glb` | Atlas V 551: five GEM 63 boosters, the 5.4 m long fairing | ULA's and Launch Library 2's figures; NASA's pad photograph of the core (public domain) | 92 KB |
| `pslv-xl-launch.glb` | PSLV XL: six strap-ons, the maroon ribbed sections, the SITVC tanks | Wikipedia's figures; ISRO's PSLV-C62 brochure and a pad photograph (GODL-India) | 127 KB |
| `pslv-ca-launch.glb` | PSLV-CA: the core alone | Wikipedia's figures; ISRO's PSLV-C62 brochure (GODL-India) | 69 KB |
| `lvm3-launch.glb` | LVM3: two S200 boosters, the black equipment bay, the 5 m fairing | Wikipedia's figures; ISRO's LVM3-M6 brochure and a pad photograph (GODL-India) | 91 KB |
| `gslv-mk2-launch.glb` | GSLV Mk II: four liquid strap-ons, the black interstages, the 3.4 m fairing | Wikipedia's figures; ISRO's GSLV-F17 brochure and a pad photograph (GODL-India) | 81 KB |
| `sslv-launch.glb` | SSLV: the blue bands, the lattice interstage, the red aft skirt and fins | Wikipedia's figures; ISRO's SSLV-D3 brochure (GODL-India) | 60 KB |
| `vega-c-launch.glb` | Vega-C: the P120C, the narrower upper stages, the 3.3 m fairing | ESA's and Wikipedia's figures; a scale model photographed by Pline (CC BY-SA 4.0) and an ESA launch picture (CC BY-SA 3.0 IGO) | 50 KB |

**Credit lines:** `3D model: built by Space Radar from ULA's and Boeing's published dimensions and public pictures (built from public
references)`; `3D model: built by Space Radar from ISRO's published dimensions and public pictures (built from public references)`;
`3D model: built by Space Radar from ESA's and Avio's published dimensions and public pictures (built from public references)`.
None of the makers endorses this work.
<!-- internal #409, batch 5: end -->
<!-- internal #409, batch 6: begin -->
## 3c-launchers-6. Nine more launchers: Japan, Korea and China's small and new rockets (2026-12-22)

Internal issue #409, sixth batch. Nine files built by Space Radar in code (`tools/launch-builder/asia_more.py`, on the batch 2
builders). The pictures listed in each row of `registry/models.yaml` were looked at only; none was traced, copied or shipped.
Built from public references. Epsilon S has not flown: it is built from JAXA's own drawing and figures, and its row says so.
No lettering, flag or logo is drawn.

| File | What | From | Size |
|---|---|---|---|
| `epsilon-s-launch.glb` | Epsilon S: the SRB-3 first stage, the exposed upper stages, the short fairing (not yet flown) | JAXA's figures and its side drawing; Commons photographs by 海人 (CC BY-SA 4.0) and Blervis (CC BY 4.0) | 42 KB |
| `kuaizhou-1a-launch.glb` | Kuaizhou-1A: three solid stages and the liquid fourth under a short fairing, the dark green bands | Wikipedia's figures; China News Service's photograph (CC BY 4.0) | 39 KB |
| `kuaizhou-11-launch.glb` | Kuaizhou-11: the 2.2 m solid stages, the grey band, the fairing and its nose spike | China Daily's and Wikipedia's figures; China News Service's photograph (CC BY 4.0) | 36 KB |
| `ceres-1-launch.glb` | Ceres-1: four stages on 1.4 m, the red bands, the small base fins | Wikipedia's figures; China News Service's photograph (CC BY 4.0) | 39 KB |
| `zhuque-2-launch.glb` | Zhuque-2: four TQ-12 and four fins, the side fairings, the inline fairing | Wikipedia's and Launch Library 2's figures; Shujianyang's render (CC BY-SA 4.0) | 62 KB |
| `zhuque-2e-launch.glb` | Zhuque-2E: the 4.2 m fairing on its boat-tail, the ribbed interstage | Wikipedia's figures; Shujianyang's render (CC BY-SA 4.0) | 73 KB |
| `long-march-5b-launch.glb` | Long March 5B: the Long March 5 core and boosters under the long 5.2 m fairing, no second stage | Wikipedia's figures; Shujianyang's render (CC BY-SA 4.0); the Long March 5 file's own sources | 153 KB |
| `long-march-12a-launch.glb` | Long March 12A: seven engines, four stowed legs and T-tail fins, the interstage fins, the 4.2 m fairing | Wikipedia's figures; China Daily's launch photograph, looked at only | 88 KB |
| `nuri-launch.glb` | Nuri (KSLV-II): four KRE-075, the 3.5 m first stage stepping to 2.6 m, the interstage pods | Wikipedia's figures; a replica photographed by ImpMK (CC0) and KARI's renders (KOGL Type 1) | 70 KB |

**Credit lines:** `3D model: built by Space Radar from <maker>'s published dimensions and public pictures (built from public references)`,
with JAXA and IHI Aerospace, ExPace, Galactic Energy, LandSpace, CALT, SAST and KARI as the makers. None of them endorses this work.
<!-- internal #409, batch 6: end -->
<!-- internal #409, batch 7: begin -->
## 3c-launchers-7. Eight more launchers: Delta IV Heavy, Proton-M, Angara, Minotaur, Alpha Block 2 and the Vulcan VC6L (2026-12-22)

Internal issue #409, seventh batch. Eight files built by Space Radar in code (`tools/launch-builder/heavy_more.py`, and
`vulcan.py` for the VC6L). The pictures listed in each row of `registry/models.yaml` were looked at only; none was traced,
copied or shipped. Built from public references. Firefly Alpha Block 2 has not flown: its stations are Block 1's, stretched
as Firefly published. No lettering, flag or logo is drawn.

| File | What | From | Size |
|---|---|---|---|
| `vulcan-vc6l-launch.glb` | Vulcan Centaur with six GEM 63XL and the long fairing | as the VC4L: ULA's and Wikipedia's figures; NASA's and the U.S. Space Force's photographs (public domain) | 165 KB |
| `delta-iv-heavy-launch.glb` | Delta IV Heavy: three orange Common Booster Cores, the white second stage and 5 m fairing | Wikipedia's figures; Tomáš Hruška's scale drawing (public domain) | 71 KB |
| `proton-m-launch.glb` | Proton-M: the silver core with six outboard tanks, the lattice interstage, the 4.35 m fairing | Wikipedia's figures; photographs by alexpgp (CC BY-SA 2.0) and Pavel Kolotilov (CC BY-SA 3.0) | 76 KB |
| `angara-a5-launch.glb` | Angara A5: five URM-1 with black aft ends, the wider URM-2, the fairing | Wikipedia's figures; Niklitov's photograph of a model (CC BY-SA 4.0) and Andrei Morgunov's launch photograph (CC BY 4.0) | 56 KB |
| `angara-12-launch.glb` | Angara 1.2: one URM-1 and the wider URM-2 under the fairing | Wikipedia's figures; as the Angara A5 | 35 KB |
| `minotaur-i-launch.glb` | Minotaur I: the olive Minuteman first stage, the tan SR19, the white upper stages and fairing | Wikipedia's figures; NASA's photograph (public domain) | 46 KB |
| `minotaur-iv-launch.glb` | Minotaur IV: four white solid stages, the 2.34 m fairing | Wikipedia's figures; the U.S. Space Force's photograph (public domain) | 28 KB |
| `firefly-alpha-launch.glb` | Firefly Alpha Block 2: four Reaver, the dark interstage band, the white finish | Firefly's figures and its Flight 7 photograph, looked at only | 57 KB |

**Credit lines:** `3D model: built by Space Radar from <maker>'s published dimensions and public pictures (built from public references)`,
with United Launch Alliance, Khrunichev, Northrop Grumman and Firefly Aerospace as the makers. None of them endorses this work.
<!-- internal #409, batch 7: end -->
<!-- internal #409, batch 8: begin -->
## 3c-launchers-8. Nine more launchers: new and reusable rockets (2026-12-22)

Internal issue #409, eighth batch. Nine files built by Space Radar in code (`tools/launch-builder/new_more.py`). The pictures
listed in each row of `registry/models.yaml` were looked at only; none was traced, copied or shipped. Built from public
references. Neutron, Terran R, Gravity-2 and Hyperbola-3 are built from their makers' own renders, and their cards say so;
the Long March 10 from its museum mockup. No lettering, flag or logo is drawn.

| File | What | Pictures from | Size |
|---|---|---|---|
| `neutron-launch.glb` | Neutron: the 7 m base tapering to 5 m, the Hungry Hippo fairing, four leg fins, nine Archimedes (not yet flown; from the maker's render) | CaglayanKutay, after Rocket Lab | 57 KB |
| `terran-r-launch.glb` | Terran R: the silver body with its black engine section, legs, strakes, grid fins and gold rings (not yet flown; from the maker's render) | Relativity Space | 92 KB |
| `spectrum-launch.glb` | Spectrum: the dark stages, the white skirt and interstage, nine Aquila | Flight Atlas | 61 KB |
| `long-march-10-launch.glb` | Long March 10: three 5 m bodies, the boosters' cones and fins, the escape tower (not yet flown; from the museum mockup) | Shujianyang | 79 KB |
| `gravity-1-launch.glb` | Gravity-1: the hammerhead fairing, the narrow upper stage, four short strap-ons | China News Service | 78 KB |
| `gravity-2-launch.glb` | Gravity-2: the single reusable core, legs, navy grid fins, the 5.2 m fairing (not yet flown; from the maker's render) | Orienspace | 90 KB |
| `kinetica-1-launch.glb` | Kinetica-1: four white solid stages, the ribbed rings, the narrow upper module | CAS Space | 50 KB |
| `hyperbola-3-launch.glb` | Hyperbola-3: the 77.8 m stack, legs, grid fins, the 5.2 m fairing (from the maker's renders) | i-Space | 86 KB |
| `nebula-1-launch.glb` | Nebula-1: the blue engine bay and tapered interstage, grid fins, nine Thunder-R in a 3 x 3 grid | China in Space | 62 KB |

**Credit lines:** `3D model: built by Space Radar from <maker>'s published dimensions and public pictures (built from public references)`,
with Rocket Lab, Relativity Space, Isar Aerospace, CALT, Orienspace, CAS Space, i-Space and Deep Blue Aerospace as the makers. None of them endorses this work.
<!-- internal #409, batch 8: end -->
<!-- internal #409, batch 9: begin -->
## 3c-launchers-9. Eight more launchers: Europe's and Korea's small and new rockets (2026-12-22)

Internal issue #409, ninth batch. Eight files built by Space Radar in code (`tools/launch-builder/small_more.py`). The pictures
<!-- internal #409, batch 10: begin -->
## 3c-launchers-10. Eight more launchers: the newcomers and test vehicles (2026-12-22)

Internal issue #409, tenth batch. Eight files built by Space Radar in code (`tools/launch-builder/newcomer_more.py`). The pictures
listed in each row of `registry/models.yaml` were looked at only; none was traced, copied or shipped. Built from public
references. Most have not flown: those built from their makers' renders say so on their cards. No lettering, flag or logo is drawn.

| File | What | Pictures from | Size |
|---|---|---|---|
| `themis-launch.glb` | Themis: ESA's reusable hop-test stage on four splayed legs, the flat top (not an orbital rocket) | ESA | 30 KB |
| `hanbit-nano-launch.glb` | HANBIT-Nano: two white stages and the fairing (from the maker's poster) | Artvill | 34 KB |
| `orbex-prime-launch.glb` | Orbex Prime: black carbon, six engines, the white nose | Orbex; Orbex | 46 KB |
| `skyrora-xl-launch.glb` | Skyrora XL: the flared aft skirt and strakes, the blue fairing (from the maker's render) | Jim Hartson (Skyrora) | 61 KB |
| `rfa-one-launch.glb` | RFA One: the stainless first stage, the black bands and fairing, nine Helix (from the maker's render) | Rocket Factory Augsburg | 46 KB |
| `latitude-zephyr-launch.glb` | Zéphyr: the burgundy first stage, the narrower white second stage (from the maker's render) | Latitude; Latitude | 59 KB |
| `maia-launch.glb` | Maia: three Prometheus, stowed legs, grid fins, the dark fairing (from a drawing and the maker's render) | Artvill; MaiaSpace | 59 KB |
| `miura-5-launch.glb` | Miura 5: the white stages, the black engine bay and interstage, the flag bands | Artvill | 58 KB |

**Credit lines:** `3D model: built by Space Radar from <maker>'s published dimensions and public pictures (built from public references)`,
with ESA and ArianeGroup, Innospace, Orbex, Skyrora, RFA, Latitude, MaiaSpace and PLD Space as the makers. None of them endorses this work.
<!-- internal #409, batch 9: end -->
| `eris-block-1-launch.glb` | Eris Block 1: the white stack, the taper from 2 m to 1.5 m, four Sirius | Gilmour Space Technologies; Gilmour Space Technologies | 42 KB |
| `zero-launch.glb` | ZERO: the silver first stage, the black aft section, interstage, second stage and fairing (not yet flown; from the maker's renders) | Interstellar Technologies; Interstellar Technologies | 71 KB |
| `stoke-nova-launch.glb` | Nova: the steel first stage and its legs, the white tapered second stage on its heat shield, the metal fairing (not yet flown; from the maker's renders) | Stoke Space; Stoke Space | 87 KB |
| `long-march-10a-launch.glb` | Long March 10A: the single 5 m core, grid fins and capture hooks, Mengzhou's shroud and escape tower (second stage estimated) | Shujianyang; Shujianyang | 50 KB |
| `astra-rocket-4-launch.glb` | Astra Rocket 4: silver, two engines, the white band and fairing (not yet flown; from the maker's pictures) | Astra; Astra | 40 KB |
| `gaganyaan-tv-d1-launch.glb` | Gaganyaan's abort-test booster: one stage with four fins, the crew-escape fairing, its escape motors and tower | Indian Space Research Organisation; Indian Space Research Organisation | 56 KB |
| `callisto-launch.glb` | Callisto: the reusable-stage demonstrator on its four legs, four fins, the dark nose (not yet flown; from DLR's render) | DLR; Artvill | 31 KB |
| `hyimpulse-sl1-launch.glb` | SL1: the square aft section and flare, the white stack (not yet flown; shape estimated) | Alpha2221; HyImpulse | 41 KB |
| `jielong-3-launch.glb` | Smart Dragon 3 (Jielong-3): the white solid stack, its narrower upper-stage neck and the wide blunt fairing (built from published dimensions and a launch photograph) | China News Service | 40 KB |
| `kairos-launch.glb` | KAIROS: the white solid stack, its gold bands and the fairing a little wider than the body (built from published dimensions and Space One's render) | Space One; Takagi9640 | 29 KB |
| `small-launcher-form-launch.glb` | a small commercial launcher: an illustrative two-stage form for the class, not any one vehicle | Space Radar (ours) | 36 KB |

**Credit lines:** `3D model: built by Space Radar from <maker>'s published dimensions and public pictures (built from public references)`,
with Gilmour Space, Interstellar Technologies, Stoke Space, CALT, Astra, ISRO, CNES/DLR/JAXA and HyImpulse as the makers. None of them endorses this work.
<!-- internal #409, batch 10: end -->

<!-- models/cn-gov: begin -->
## 3c-cn-gov. Chinese government, science and experimental satellites built in code (2026-12-21)

Built by Space Radar in code (`tools/flatbox-builder/cn_*.py`) from published sizes (J. McDowell's GCAT, <https://planet4589.org/space/gcat/>,
satcat.tsv of 2026-12-20, CC BY 4.0; Gunter's Space Page; the operators' pages) and public pictures, which were looked at only: none was
traced, copied or shipped. Built from public references. Where nothing shows a craft, the file is its bus family's form and the card says
"the kind of thing, not this exact one". No lettering, flag or logo is drawn.

| File | What | From | Size |
|---|---|---|---|
| `fengyun-4.glb` | a tall gold box with a grey radiator side, the imager AGRI and the sounder GIIRS in black sun shields on the Earth face, the lightning imager's two gold barrels, two small dishes, ONE wing of three panels on a long arm and a long magnetometer boom | photographs or pictures, looked at only: FY-4A (NSMC, Introduction of FY-4); Feng Yun 4A, 4B (FY-4) (Gunter's Space Page) | 49 KB |
| `fengyun-3e.glb` | FY-3E: SAST's 4.4 m FY-3 box in gold over a white lower module, WindRAD's gable of two slotted radar panels on a gold rotary base at the top of the Earth face, HIRAS-II and MERSI-LL boxes stepping out to the side, sounder drums, Sun instruments (X-EUVI, SIM-II), an open lattice on the back, GNOS patches, one four-panel wing on a truss | the maker's or operator's renders, looked at only: FY-3E satellite page and gallery (NSMC); Zhang et al., FY-3E presentation, ITSC-24 (2023); Yuan et al., FY-3E WindRAD instrument status (IOVWST 2023) | 66 KB |
| `fengyun-3fh.glb` | FY-3F and FY-3H: SAST's 4.4 m FY-3 box in gold over a white lower module with round covers and cone thrusters, MERSI-3 and HIRAS-II boxes with shade plates stepping out to the side, sounder drums, the ozone/gas sounder box, the MWRI-2 drum with its white offset reflector on a tripod above the top end, one four-panel wing on a truss | the maker's or operator's renders, looked at only: FY-3F satellite page and gallery (NSMC); FY-3H satellite page and gallery (NSMC); FY-3D satellite page and gallery (NSMC) | 57 KB |
| `fengyun-3g.glb` | FY-3G: a tall 5.2 m box in white and black blanket with blue patches and white radiators, the PMR's Ku slotted square array and Ka array on the Earth face, MERSI-RM and PMAI boxes, MWRI-RM's drum, tripod and gold offset reflector above the top end, the dark lower end with its adapter and cross, two wings of four panels | the maker's or operator's renders, looked at only: FY-3G satellite page and gallery (NSMC); Feng Yun 3G, 3I (Gunter's Space Page); GCAT satcat (J. McDowell), rows S56232 | 60 KB |
| `haiyang-1b.glb` | HY-1B: a small CAST968 box in silver blanket with the ocean colour scanner's and coastal imager's dark windows on the Earth face, two wings of three blue panels with light frames on arms, red harness | the maker's or operator's renders, looked at only: HY 1A, 1B (Gunter's Space Page); GCAT satcat (J. McDowell), rows S31113 | 28 KB |
| `haiyang-1c.glb` | HY-1C and HY-1D: a 1.4 m box in bright yellow-gold blanket with dark slot windows and a white calibration window, gold thruster bells on corner brackets, two wings of three dark panels with white lines | the maker's or operator's renders, looked at only: HY 1C, 1D (Gunter's Space Page); GCAT satcat (J. McDowell), rows S43609, S45721 | 29 KB |
| `haiyang-2a.glb` | HY-2A and HY-2B: a gold-blanketed CAST968 box with the 1.4 m white altimeter dish, the rotating scatterometer dish on a pedestal, the radiometer's silver reflector on its drum, a calibration radiometer dish, DORIS's gold cylinder, a side boom, one wing of two panels on two struts | photographs or pictures, looked at only: 海洋卫星（1：3）.jpg (a 1:3 model of the HY-2 ocean satellite at an exhibition); HY 2A, 2B (Gunter's Space Page); HY-2A (HaiYang-2A), eoPortal | 42 KB |
| `haiyang-2c.glb` | HY-2C, 2D and 2E: the HY-2 gold box with a stepped recess, the altimeter dish, the scatterometer dish on its pedestal, the calibration dish, DORIS cylinder and a GNSS patch plate in place of the radiometer, two wings of two grey panels with dark cell patches | the maker's or operator's renders, looked at only: HY 2C, ..., 2G (Gunter's Space Page); 海洋卫星（1：3）.jpg (a 1:3 model of the HY-2 ocean satellite at an exhibition); HY-2A (HaiYang-2A), eoPortal | 41 KB |
| `haiyang-3a.glb` | HY-3A: a silver box with a gold Earth face carrying a stepped payload stack (gridded radiator faces, a side plate, a round-ended turret), feet at the far corners, two wings of three panels | the maker's or operator's renders, looked at only: HY 3A, 3B (Gunter's Space Page); GCAT satcat (J. McDowell), rows S58349 | 39 KB |
| `haiyang-4.glb` | HY-4 01: a gold box with a Y of three light-blue lattice radiometer arms on the Earth face, a large curved blue-grey reflector with a yellow rim on an arm above one end, a grey side plate, one long wing of five panels | the maker's or operator's renders, looked at only: HY 4A (Gunter's Space Page); GCAT satcat (J. McDowell), rows S61936 | 47 KB |
| `tianlian-1.glb` | CAST's DFH-3 data-relay satellite: gold box, one large white gimballed relay dish on the Earth face, two wings of three panels | the maker's or operator's renders, looked at only: Gunter's Space Page: tl-1 (image tl-1__1, tl-1__2 (CCTV renders)); GCAT satellite catalogue (satcat.tsv) | 69 KB |
| `tianlian-2.glb` | CAST's DFH-4 data-relay satellite: gold DFH-4 box with white radiators, two large white relay dishes on booms off the east and west walls, a deck dish, two wings of two panels | the maker's or operator's renders, looked at only: Gunter's Space Page: tl-2 (image tl-2a__1 (CCTV still, antennas not deployed)); Gunter's Space Page: tl-1 (image tl-1__2); GCAT satellite catalogue (satcat.tsv) | 83 KB |
| `shijian-20.glb` | CAST's first DFH-5: tall copper-gold box, three deck dishes, ion thrusters, two cross-shaped wings (four panels in line, two off the third) | the maker's or operator's renders, looked at only: Gunter's Space Page: sj-20 (image sj-20__1 (CCTV render)); Gunter's Space Page: DFH-5 bus (image dfh-5__1); GCAT satellite catalogue (satcat.tsv) | 78 KB |
| `shijian-17.glb` | CAST's DFH-4S technology craft: squat gold box with a dark round port, a big white lattice antenna shell on the deck, two wings of two panels | the maker's or operator's renders, looked at only: Gunter's Space Page: sj-17 (image sj-17__1 (CNTV render)); GCAT satellite catalogue (satcat.tsv) | 76 KB |
| `tjs-qianshao-3.glb` | CAST's TJS-1/4/9: tall gold box, white radiator, the main reflector stowed in a long dark-green canister, white helical rods aft, two wings of three panels | the maker's or operator's renders, looked at only: Gunter's Space Page: tjs-1 (image tjs-4__1 (CCTV still, 'main reflector not deployed')); GCAT satellite catalogue (satcat.tsv) | 74 KB |
| `tjs-sast-5000.glb` | SAST's TJS-2/5/6/13: tall gold box, two large white radiator panels on one side, rod antennas on the deck, two wings of three panels | the maker's or operator's renders, looked at only: Gunter's Space Page: tjs-2 (image tjs-5__1 (SAST render)); Gunter's Space Page: tjs-13; GCAT satellite catalogue (satcat.tsv) | 68 KB |
| `shijian-25.glb` | SAST's refuelling and servicing craft: eight-sided gold body, a large silver docking cone, two yellow robotic arms, two wings of three panels | the maker's or operator's renders, looked at only: Gunter's Space Page: sj-25 (image sj-25__1 (photo of SAST's 1:3 exhibition model)); GCAT satellite catalogue (satcat.tsv) | 51 KB |
| `shijian-26.glb` | Harbin Institute of Technology's Earth-observation craft: compact gold-and-silver box with a camera housing, two wings of two dark panels in 3 x 2 modules | photographs or pictures, looked at only: Gunter's Space Page: sj-26 (image sj-26__1 (photo in orbit, credited Maxar)); GCAT satellite catalogue (satcat.tsv) | 29 KB |
| `zhongxing-9.glb` | Thales Alenia Space Spacebus 4000C for ChinaSat: tall gold box, blue-silver radiators, three white reflectors, two cross-shaped wings | the maker's or operator's renders, looked at only: Gunter's Space Page: zx-9 (image zx-9__2 (the maker's render)); GCAT satellite catalogue (satcat.tsv) | 79 KB |
| `sast-geo-form.glb` | an illustrative SAST geostationary satellite of 4-6 t: gold box, white radiators, small deck dishes and omnis, two wings of three panels; no payload | an illustrative form from published facts; no picture of the craft: Gunter's Space Page: tjs-3; Gunter's Space Page: tjs-7; Gunter's Space Page: tjs-10 | 49 KB |
| `cast-geo-form.glb` | an illustrative CAST geostationary satellite of 4-5 t: DFH-4-sized gold box, white radiators, small deck dishes, two wings of three panels on crossing struts; no payload | an illustrative form from published facts; no picture of the craft: Gunter's Space Page: sj-23; Gunter's Space Page: sj-28; GCAT satellite catalogue (satcat.tsv) | 56 KB |
| `cast-heavy-form.glb` | an illustrative heavy CAST geostationary satellite: large copper-gold box, white radiators, deck dishes, two straight wings of four panels; no payload | an illustrative form from published facts; no picture of the craft: Gunter's Space Page: tjs-11; Gunter's Space Page: yaogan-41; Gunter's Space Page: sj-20 (image sj-20__1) | 62 KB |
| `secm-small-form.glb` | an illustrative 1 t small satellite: black-and-gold blanketed box, small dish, one panel a side; no payload | an illustrative form from published facts; no picture of the craft: Gunter's Space Page: sj-29; GCAT satellite catalogue (satcat.tsv) | 28 KB |
| `tianhui-1.glb` | Tianhui-1 stereo-mapping satellite on the CAST2000 bus: copper-gold blanket body, black adapter cylinder, tall three-lens stereo camera block, CCD barrel, multispectral camera, gold antenna cluster, two wings of three panels on A-frame yokes | the maker's or operator's renders, looked at only: Tianhui 1-01, 1-02, 1-03, 1-04; Tianhui-1 display model; GCAT satellite catalogue (satcat.tsv) | 45 KB |
| `tianhui-2-form.glb` | an illustrative Tianhui-2 InSAR satellite: silver-and-white box, a 3.2 x 1.0 m tiled X-band radar plate on struts over the Earth face, formation-link horn and patch, two wings of two panels | an illustrative form from published facts; no picture of the craft: Tianhui 2-01, 2-02; Tianhui-2 animation still; GCAT satellite catalogue (satcat.tsv) | 25 KB |
| `cast2000-form.glb` | an illustrative CAST2000 satellite: gold-blanket body with grey rails, dark adapter, two wings of three panels, a generic deck (silver camera barrel, payload box, X-band dish on a mast, trackers); not a picture of any of these craft | an illustrative form from published facts; no picture of the craft: Yaogan 2, 4, 7, 11, 24, 30 (JB-6); Shi Jian 11; Tianhui 6 | 39 KB |
| `yaogan-jb5-form.glb` | an illustrative SAST JB-5 radar satellite: long grey box, one wing of five tall panels, a 5 x 2 m tiled radar plate on a black lattice tilted for side-looking, a lattice tower with a small antenna box | an illustrative form from published facts; no picture of the craft: Yaogan 1, 3, 10 (JB-5); JB-5 drawing; GCAT satellite catalogue (satcat.tsv) | 35 KB |
| `yaogan-jb9-form.glb` | an illustrative SAST JB-9 optical satellite: silver-blanket box, white radiator, camera port with black baffle, white sunshade plate, two wings of three panels | an illustrative form from published facts; no picture of the craft: Yaogan 8, 15, 19, 22, 27 (JB-9); Yaogan 8 animation still; GCAT satellite catalogue (satcat.tsv) | 30 KB |
| `yaogan-29-form.glb` | an illustrative SAST radar satellite of the Yaogan-29 class: silver box on a wider gold platform whose Earth face is a tiled radar field, a folded arm with a small dish, a mast dish, two wings of three panels | an illustrative form from published facts; no picture of the craft: Yaogan 29, 33, 33R; Yaogan 29 illustration; GCAT satellite catalogue (satcat.tsv) | 35 KB |
| `yaogan-jb8-form.glb` | an illustrative member of the JB-8 electronic-intelligence triplets: amber-gold cube with grey rails, spiral and helix receivers and a dipole row on the Earth face, a crosslink patch, two long single-panel wings | an illustrative form from published facts; no picture of the craft: Yaogan 9, 16, 17, 20, 25, 31 (JB-8); Yaogan 9 triplet animation still; GCAT satellite catalogue (satcat.tsv) | 25 KB |
| `yaogan-cx5-form.glb` | an illustrative CX-5 small satellite: white painted box with grey rails, black blanket, a 3x3 patch field, helix and four corner whips on the Earth face, two wings of two panels | an illustrative form from published facts; no picture of the craft: Yaogan 30-01 ... 30-10 (CX 5); Yaogan 30 animation still; GCAT satellite catalogue (satcat.tsv) | 21 KB |
| `yaogan-phoenix-eye-2-form.glb` | an illustrative three-tonne CAST optical reconnaissance satellite: large gold-blanket box with rails, silver telescope barrel with black sunshade, second camera, gimballed dish on a bracket, white tanks under the adapter, two wings of three large panels | an illustrative form from published facts; no picture of the craft: Yaogan 5, 12, 21 (JB-10); Yaogan 14, 28 (JB-11); Yaogan 26 (JB-12) | 45 KB |
| `yaogan-cast-trio-form.glb` | an illustrative 300 kg CAST small satellite: gold-blanketed box, white radiator, two 2-panel wings, spiral and helix receive antennas on the Earth face | an illustrative form from published facts; no picture of the craft: GCAT satellite catalogue (J. McDowell); Yaogan (Wikipedia list of Yaogan satellites); Gunter's Space Page: Yaogan 35/36/39 series list (Further Yaogan missions) | 26 KB |
| `yaogan-sast-trio-form.glb` | an illustrative 300 kg SAST small satellite: silver-blanketed box, white radiators, two 3-panel wings, a patch-array panel, conical log-spiral and horn on the Earth face | an illustrative form from published facts; no picture of the craft: GCAT satellite catalogue (J. McDowell); Yaogan (Wikipedia list of Yaogan satellites); Gunter's Space Page: Yaogan 43 | 30 KB |
| `yaogan-500kg-form.glb` | an illustrative 500 kg remote-sensing satellite: silver-blanketed box with a round shaded aperture on the Earth face, two 3-panel wings, a truss and separation ring underneath | an illustrative form from published facts; no picture of the craft: GCAT satellite catalogue (J. McDowell); Yaogan (Wikipedia list of Yaogan satellites); Gunter's Space Page: Yaogan 34 | 31 KB |
| `yaogan-40-form.glb` | an illustrative 500 kg signals satellite of the published Yaogan 40 size: gold- and black-blanketed box, one panel a side, a ring of six helixes round a log-spiral cone on the Earth face | an illustrative form from published facts; no picture of the craft: GCAT satellite catalogue (J. McDowell); Yaogan (Wikipedia list of Yaogan satellites); Gunter's Space Page: Yaogan 40-01 ... 40-04 | 32 KB |
| `yaogan-radar-1500kg-form.glb` | an illustrative 1,500 kg radar satellite: gold-blanketed box, a 4 m planar radar antenna of four hinged segments tilted to one side on the Earth face, two 2-panel wings, gimballed downlink dish | an illustrative form from published facts; no picture of the craft: GCAT satellite catalogue (J. McDowell); Yaogan (Wikipedia list of Yaogan satellites); Gunter's Space Page: Yaogan 50-01 ... 50-04 | 39 KB |
| `yaogan-1t-form.glb` | an illustrative 1-1.5 t low-orbit satellite: gold-blanketed box with a black payload bay, an instrument block with a round shaded aperture and two gimballed dishes on the Earth face, one large panel a side | an illustrative form from published facts; no picture of the craft: GCAT satellite catalogue (J. McDowell); Yaogan (Wikipedia list of Yaogan satellites); Gunter's Space Page: Yaogan 37 | 36 KB |
| `yaogan-meo-form.glb` | an illustrative 4-5 t satellite: gold-blanketed box with radiator grids, a silver-quilted Earth-facing payload with a round shaded aperture and two dishes, two 5-panel wings of 30 m span | an illustrative form from published facts; no picture of the craft: GCAT satellite catalogue (J. McDowell); Yaogan (Wikipedia list of Yaogan satellites); Gunter's Space Page: Yaogan 45 | 45 KB |
| `tianmu-1-form.glb` | Illustrative ~50 kg GNSS-RO/GNSS-R smallsat: silver-and-gold blanketed box, fore and aft occultation patch arrays, nadir reflectometry array, zenith positioning antenna, two wings of two panels | an illustrative form from published facts; no picture of the craft: Gunter's Space Page: tianmu-1; Shenzhen Daily (sznews): Tianmu constellation 15-18 launched (7 Jan 2024); Performance Analysis of Multi-GNSS Occultation Electron Density Profiles from the Tianmu-1 Constellation (CJSS) | 24 KB |
| `yunhai-2.glb` | SAST GNSS-RO smallsat: dark-blanketed box with occultation patch arrays fore and aft, a white Earth deck, two single-panel wings canted up in a shallow V | the maker's or operator's renders, looked at only: Gunter's Space Page: yunhai-2; GCAT satellite catalogue (J. McDowell) | 19 KB |
| `ningxia-1.glb` | DFH-built RF-monitoring smallsat: tall gold-blanketed box with a white bolted radiator face, white radome antenna on its side, gold box, two single-panel wings | photographs or pictures, looked at only: Gunter's Space Page: zhongzi; GCAT satellite catalogue (J. McDowell) | 32 KB |
| `yunyao-1.glb` | Yunyao Aerospace ~30 kg GNSS-RO smallsat: long flat silver box edged in gold film, a dark cell panel over its broad face, a row of four grey antenna blocks on one long side | photographs or pictures, looked at only: Gunter's Space Page: yunyao-1-18; Xinhua: Chinese private space firm builds largest commercial weather constellation (12 Apr 2025); WMO OSCAR: YunYao-1 | 22 KB |
| `tianyi-45-bupt.glb` | Spacety-built twin Tiansuan test smallsats: gold-blanketed box with body-mounted black-on-amber cell panels on both long sides, amber end plates, gold laser-terminal cylinder with red cover, arched tubes, ion thruster | photographs or pictures, looked at only: SPACETY's 20th Space Mission Achieves Complete Success (launch note with photographs); GCAT satellite catalogue (J. McDowell) | 28 KB |
| `tianping-2-zju.glb` | ZJU calibration smallsat: tall black box with blue-cell faces in a white grid, a gold side with small dark stubs and a round window, gold base | the maker's or operator's renders, looked at only: Gunter's Space Page: tianping-2; GCAT satellite catalogue (J. McDowell) | 17 KB |
| `tianyi-29-dizhi.glb` | Spacety-bus hyperspectral smallsat: squat box in blue-silver film with gold sides, framed square panel on its face, red aperture covers on top, two wings of two blue-cell panels on brown substrate | photographs or pictures, looked at only: SPACETY's 20th Space Mission Achieves Complete Success (launch note with photographs); GCAT satellite catalogue (J. McDowell) | 25 KB |
| `tianyi-34-sustech.glb` | Spacety-bus space-science microsat: small white box with red cover, two wings of two black-on-amber cell panels, and two 6 m electric-field wire booms with probes | photographs or pictures, looked at only: SPACETY's 20th Space Mission Achieves Complete Success (launch note with photographs); GCAT satellite catalogue (J. McDowell) | 19 KB |
| `yunhai-1-form.glb` | Illustrative form, not the craft: a 1.5 x 1.5 x 2.0 m SAST box in blue-black and gold blanket with white radiators, a wide-field imager block, a microwave sounder drum and a particle detector on the Earth face, GNSS occultation patches fore and aft, two single-panel wings | an illustrative form from published facts; no picture of the craft: Yunhai-1 01, 02, 03, 04 (Gunter's Space Page); GCAT satcat (J. McDowell), rows S41857, S44547, S53877, S58073 | 29 KB |
| `yunhai-3-form.glb` | Illustrative form, not the craft: a 1.5 x 2.0 x 1.5 m SAST-3000 box in white and black film (after FY-3G, the one SAST-3000 craft seen), imager block, sounder drum and small dish on the Earth face, GNSS occultation patches fore and aft, two wings of two panels | an illustrative form from published facts; no picture of the craft: Yunhai-3 01 (Gunter's Space Page); GCAT satcat (J. McDowell), rows S54235, S59343; FY-3G satellite page and gallery (NSMC) | 36 KB |
| `tianyi-35-nchu.glb` | Spacety-bus multispectral smallsat: tall silver-blanketed box with gold side edges, open machined camera frame on its face, two orange star-tracker baffles, one tall black-cell panel each side | photographs or pictures, looked at only: SPACETY's 20th Space Mission Achieves Complete Success (launch note with photographs); GCAT satellite catalogue (J. McDowell) | 25 KB |
| `tianyi-42-shenqi.glb` | Spacety C-band SAR smallsat: 4.0 m white three-leaf radar antenna with dark slot rows, silver-blanketed bus behind it, one leaning solar panel | photographs or pictures, looked at only: SPACETY's 20th Space Mission Achieves Complete Success (launch note with photographs); Active Phased Array Antenna for HISEA-1 Satellite (EUSAR proceedings); GCAT satellite catalogue (J. McDowell) | 22 KB |
| `shijian-6-large.glb` | the large SJ-6 craft: a 1.4 m box in gold film with a silver Earth deck, an equipment box and pale dome, patches, whips, sensors, adapter, two wings of three panels (8.4 m) | the maker's or operator's renders, looked at only: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell; Gunter's Space Page: sj-6; Gunter's Space Page: fy-1 | 34 KB |
| `shijian-6-small.glb` | the small SJ-6 craft on CAST968: a 1.0 m gold box, pale deck with OSR squares, a white horn on a post, whips, two wings of two panels (4.1 m) | the maker's or operator's renders, looked at only: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell; Gunter's Space Page: sj-6; Gunter's Space Page: hj-1a | 22 KB |
| `shijian-7.glb` | Shijian-7: a near-cubic box with pale blue side panels, a yellow top band, an open drum on the Earth face, red-capped thrusters, one long panel a side (8.65 m) | the maker's or operator's renders, looked at only: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell; Gunter's Space Page: sj-7 | 24 KB |
| `shiyan-1.glb` | Shiyan-1: a 1 m gold box with a white ring and cross mount (the camera's) on top, four fixed drooping panels two a side, whips (2.9 m) | the maker's or operator's renders, looked at only: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell; Gunter's Space Page: sy-1 | 26 KB |
| `shiyan-3.glb` | Shiyan-3/4: a polished-metal 0.9 m cube with two dark fixed panels swung up from opposite edges and a cluster of gold antennas and boxes on one face (2.7 m) | the maker's or operator's renders, looked at only: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell; Gunter's Space Page: sy-3 | 22 KB |
| `chuangxin-1.glb` | Chuangxin-1: a 0.5 m box covered on every side with body-mounted cells in silver frames, edge rails, two whips and a post on top, a separation ring on a spider | photographs or pictures, looked at only: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell; Gunter's Space Page: cx-1; Gunter's Space Page: cx-3 | 26 KB |
| `shijian-9a.glb` | Shijian-9A on CAST2000: a gold box with a wide gold drum (the camera's mouth) out of one side, white top deck with small parts, ion and Hall thrusters aft, two wings of three pale panels (8.6 m) | the maker's or operator's renders, looked at only: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell; Gunter's Space Page: sj-9a | 37 KB |
| `shijian-9b.glb` | Shijian-9B on CAST-100: a grey box with a disc and cone aft, two sensor heads and a white horn, the LWIR camera and cooler on a box under it, one wing of four panels angled up (4.1 m); the drawing's part colours are CAD colours, so those parts are neutral greys | the maker's or operator's renders, looked at only: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell; Gunter's Space Page: sj-9b | 21 KB |
| `shiyan-5.glb` | Shiyan-5: a tall gold box with the camera's wide barrel on the Earth face, a white mast, a striped white panel, one wing of three panels in white frames (4.2 m) | the maker's or operator's renders, looked at only: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell; Gunter's Space Page: sy-5 | 24 KB |
| `shijian-16.glb` | Shijian-16: a long 3.8 m box in gold film under a white open truss, white corner boxes, a white dish on the Earth face, two panels to each side in a shallow V (10 m) | the maker's or operator's renders, looked at only: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell; Gunter's Space Page: sj-16 | 49 KB |
| `shiyan-6.glb` | Shiyan-6: a dark charcoal box with grey seams, a folded gold structure stowed on top, whips, two wings of two light panels in white frames (6.0 m) | the maker's or operator's renders, looked at only: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell; Gunter's Space Page: sy-6 | 30 KB |
| `shiyan-33.glb` | Shiyan-33: a near-cubic dark body with a crinkled silver top round a fixed antenna in a housing, thruster clusters low on the body, one 3.5 x 2.5 m panel of four strips a side (10 m) | photographs or pictures, looked at only: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell; Gunter's Space Page: sy-33 | 37 KB |
| `cn-leo-test-sat-form.glb` | an illustrative form: a 1.3 m box in gold film with a radiator side, a silver Earth deck with a sensor port, horn, GNSS patch, whips, trackers, two wings of two panels (5.3 m) | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell; Gunter's Space Page: sj-15; Gunter's Space Page: sy-7 | 29 KB |
| `cn-leo-large-test-sat-form.glb` | an illustrative form: a 2.3 x 2.2 x 2.4 m box in silver and black film with a radiator, a gimballed dish, patches and a sensor port on the Earth deck, one short panel a side (4.9 m) | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell; Gunter's Space Page: sy-20; Gunter's Space Page: sy-28 | 31 KB |
| `cn-high-orbit-test-sat-form.glb` | an illustrative form of a geostationary-class bus: a gold-film box with radiators on the wing faces, two dishes on towers and a horn cluster, apogee engine, two wings of three panels (11.5 m) | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell; Gunter's Space Page: sy-9; Gunter's Space Page: sy-10 | 41 KB |
| `cn-microsat-100kg-form.glb` | an illustrative form: a 0.8 m box in black and gold film with a radiator, a camera port, patches, whips and a tracker, a small panel to each side (2.0 m) | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell; Gunter's Space Page: cx-16; Gunter's Space Page: sy-19 | 19 KB |
| `cn-smallsat-80kg-widewing-form.glb` | an illustrative form: a 0.7 m box in gold and black film with a port, patches and a whip, two long narrow wings of three panels (8.2 m) | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell; Gunter's Space Page: sy-24; Gunter's Space Page: sy-32 | 22 KB |
| `shiyan-27-form.glb` | an illustrative flat stackable form: a 2.8 x 1.5 x 0.3 m slab with a radiator back, grey-tiled Earth face, patches and a port, one long wing of five panels (10.4 m) | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell; Gunter's Space Page: sy-27 | 27 KB |
| `hj-1-form.glb` | an illustrative form: a 1.0 x 1.0 x 1.4 m CAST small bus in gold film with a silver aft face, two camera boxes and a third instrument on the Earth face, a small dish, two wings of two panels (4.1 m) | an illustrative form from published facts; no picture of the craft: China Academy of Space Technology (CAST), English site; GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 36 KB |
| `hj-2ab.glb` | HJ-2A/B on CAST2000: a gold body with stepped payload blocks, a white radiator window, a camera port, small dishes, two wings of three square panels (8.5 m) | the maker's or operator's renders, looked at only: China Academy of Space Technology (CAST), English site; GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 42 KB |
| `hj-2-sar-form.glb` | an illustrative form at the published reflector size: a gold body, a 9.4 x 3.75 m curved mesh reflector with its truss on a long boom, a feed box, a whip, two wings of five panels | an illustrative form from published facts; no picture of the craft: China Academy of Space Technology (CAST), English site; China Daily: Satellite to aid disaster prevention, mitigation (10 Aug 2023); Ni et al., S-band SAR payload of the HJ-2E/F satellites, Spacecraft Engineering 34(3):72-81 (2025) | 132 KB |
| `zy-3-form.glb` | an illustrative form: a 2 m box in gold film with white radiators, a silver Earth deck with the three-line camera (three cameras in a line along the track, the outer two leaning fore and aft), a multispectral camera, two small dishes, two wings of three panels (10 m) | an illustrative form from published facts; no picture of the craft: Xinhua: China launches satellite to enhance survey, mapping service capabilities (16 Dec 2025); CNSA (from CGTN): China launches new stereo mapping satellite (17 Dec 2025); GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 45 KB |
| `zy-1-02c.glb` | ZY-1 02C: a near-cubic gold box with a dark ring on its aft face, a white radiator, three camera ports and two small dishes on the Earth face, two long wings of three panels (9 m) | the maker's or operator's renders, looked at only: China Academy of Space Technology (CAST), English site; GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 42 KB |
| `zy-1-02d.glb` | ZY-1 02D: a gold box with white radiator strips, two large grey camera housings on the Earth face, a star tracker cluster, two wings of two near-square panels (9 m) | the maker's or operator's renders, looked at only: China Academy of Space Technology (CAST), English site; GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 39 KB |
| `zy-1-02e.glb` | ZY-1 02E: a taller gold box with a payload tower, three black-hooded cameras (two large, one small), two dishes on arms, two wings of two panels (9 m) | the maker's or operator's renders, looked at only: China Academy of Space Technology (CAST), English site; GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 40 KB |
| `aso-s.glb` | ASO-S: a pale bus box, an open strut frame with the gridded hard X-ray block, a silver payload box with its apertures on the Sun side, two wings of two panels on black yokes (9.18 m) | photographs or pictures, looked at only: China Daily: Kuafu-1 (10 Oct 2022); Gan et al., ASO-S overview, National Science Review (2023), PMC10804221; Xinhua: photograph of the ASO-S team's scale model (9 Oct 2022) | 40 KB |
| `zhuhai-1-ovs-form.glb` | an illustrative form: a 0.5 x 0.5 x 1.0 m bus in black film, a video camera on the Earth face, an X-band horn, two wings of three panels | an illustrative form from published facts; no picture of the craft: China Daily, Zhuhai: Zhuhai-1 group on its dispenser (28 Apr 2018); GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 34 KB |
| `zhuhai-1-ohs-form.glb` | an illustrative form: a 0.5 x 0.4 x 1.0 m bus in black film, the hyperspectral camera's box with its slit on the Earth face, an X-band horn, two wings of two panels | an illustrative form from published facts; no picture of the craft: China Daily, Zhuhai: Zhuhai-1 group on its dispenser (28 Apr 2018); GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 32 KB |
| `xingyun-2-form.glb` | an illustrative form: a 0.5 m cube in gold film, a patch-antenna plate on the Earth face, a laser terminal, two wings of two panels | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 34 KB |
| `hongyan-1-form.glb` | an illustrative form: a 1.0 x 1.0 x 1.5 m bus in gold film, a patch-antenna plate and two small dishes on the Earth face, two wings of two panels | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 38 KB |
| `guangchuan-form.glb` | an illustrative form: a flat 1.8 x 1.0 x 0.5 m bus in gold film with two laser terminals on top, an X-band horn, two wings of two panels | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 35 KB |
| `head-3-form.glb` | an illustrative form: a 0.3 x 0.2 x 0.5 m bus in black film, two long VHF whips, a UHF patch, two wings of two panels | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 31 KB |
| `luojia-1.glb` | built from the makers' drawings: the open aluminium frame with its side plates and units, the camera's orange hood on the Earth face, two star trackers, sun sensor, two GPS antennas and magnetometer on the camera end, the separation box on its flange, the data-transmission disc, TT&C whips, the dark -Z cell panel and two wings deployed into its plane with orange backs | the maker's or operator's renders, looked at only: Quasi-All-Passive Thermal Control System Design and On-Orbit Validation of Luojia 1-01 Satellite (Sensors 19(4):827, 2019); GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 29 KB |
| `taijing-2-form.glb` | an illustrative form: a 0.9 x 0.9 x 1.0 m bus in gold film, a camera, an X-band horn, one wing of three panels | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 32 KB |
| `taijing-3-form.glb` | an illustrative form: a 1.0 x 1.0 x 0.8 m bus in gold film carrying a telescope cylinder in black film, two wings of two panels | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 35 KB |
| `taijing-4-form.glb` | an illustrative form: a 1.0 m bus in gold film, a flat phased-array radar antenna across the Earth face, one wing of three panels | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 33 KB |
| `tiankun-2-form.glb` | an illustrative form: a 0.7 x 0.7 x 1.0 m bus in gold film, a camera and patch plate, two wings of two panels | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 33 KB |
| `pujiang-2-form.glb` | an illustrative form: a 2.2 x 2.2 x 4.0 m bus in gold film, two camera barrels and a data dish, two wings of two panels | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 40 KB |
| `zhixing-2a-form.glb` | an illustrative form: a 0.4 m cube in black film with cells fixed on two walls, a small camera and a patch | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 30 KB |
| `xw-1-form.glb` | an illustrative form: a 0.7 x 0.5 x 0.7 m box with cells fixed on two walls, VHF and UHF whips, a small patch | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 27 KB |
| `xw-3.glb` | built from CAMSAT's render: a silver 6U body with a blue camera end, two wings of two panels in line with the body, two whips | the maker's or operator's renders, looked at only: AMSAT: CAS-9 (XW-3) announcement, CAMSAT render (image courtesy CAMSAT); GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 17 KB |
| `cfosat.glb` | built from CNES's illustration: a silver box under a gold payload deck, SCAT's broad dish on an arm, SWIM's horn cluster, a star-tracker barrel and mast, two wings of three panels | the maker's or operator's renders, looked at only: CNES: CFOSAT project page; GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 39 KB |
| `lkw-form.glb` | an illustrative form: a 1.5 m hexagonal bus in gold film, a large camera port on the Earth face, one wing of three panels | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 29 KB |
| `beijing-3c-form.glb` | an illustrative form: a 1.0 m hexagonal bus in gold film, a camera barrel, one wing of three panels | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 27 KB |
| `tianhui-5-form.glb` | an illustrative form: a 2.0 m bus in gold film, three camera barrels, an X-band horn, two wings of three panels | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 40 KB |
| `tianhui-4-form.glb` | an illustrative form: a 1.0 m bus in gold film, a camera and patch plate, two single-panel wings | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 32 KB |
| `gjz-form.glb` | an illustrative form: a flat 1.0 x 0.8 x 0.25 m bus in gold film, two laser terminals, two single-panel wings | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 32 KB |
| `cn-flat-test-sat-form.glb` | an illustrative form: a flat 1.6 x 0.8 x 0.3 m bus in gold film with a phased-array face, two single-panel wings | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 31 KB |
| `tianping-3-form.glb` | an illustrative form: a 0.3 x 0.3 x 0.6 m box in silver film with body cells, corner reflectors and a lamp | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 29 KB |
| `spark-form.glb` | an illustrative form: a 0.4 x 0.4 x 0.6 m bus in gold film, a camera, two short wings | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 31 KB |
| `lt-1-sar-form.glb` | an illustrative form: a 2.0 m bus in gold film, an 8 x 1.6 m phased array on struts over the Earth face, two wings of two panels | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 38 KB |
| `daqi-form.glb` | an illustrative form: a 2 m bus in gold film, a lidar telescope and three instrument boxes, one wing of three panels | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 37 KB |
| `chutian-2-form.glb` | an illustrative form: a 0.5 x 0.5 x 1.0 m bus in gold film, a camera and patch plate, two wings of two panels | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 33 KB |
| `xingchi-1-form.glb` | an illustrative form: a 0.3 x 0.3 x 0.5 m bus in black film, a small camera, two single-panel wings | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 31 KB |
| `jiaotong-vdes-form.glb` | an illustrative form: a 0.6 x 0.5 x 0.5 m bus in gold film, crossed VHF antennas, a patch, two single-panel wings | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 30 KB |
| `aomen-kexue-1-form.glb` | an illustrative form: a 1.0 x 1.0 x 1.5 m bus in gold film, a folding boom with two magnetometer heads, two wings of two panels | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 33 KB |
| `zy-2c-form.glb` | an illustrative form: a 2.0 x 1.8 x 1.8 m bus in gold film, a large camera and an instrument box, one wing of three panels | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 34 KB |
| `tansat-form.glb` | an illustrative form: a 1.5 x 1.5 x 1.8 m bus in gold film, a spectrometer box and an imager barrel, two wings of two panels | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 35 KB |
| `sdgsat-1-form.glb` | an illustrative form: a 1.0 x 1.0 x 2.0 m bus in gold film, three instrument barrels, one wing of two panels | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 33 KB |
| `hongyun-1-form.glb` | an illustrative form: a 0.6 x 0.6 x 1.5 m bus in gold film, a phased-array face, two wings of two panels | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 32 KB |
| `taiji-1-form.glb` | an illustrative form: a 0.6 x 0.6 x 1.0 m bus in gold film, side thruster clusters, an optical window, two wings of two panels | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 33 KB |
| `yinhe-1-form.glb` | an illustrative form: a 1.0 x 1.0 x 1.2 m bus in gold film, a phased-array face, one wing of three panels | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 33 KB |
| `haishao-1-form.glb` | an illustrative form: a 1.0 m bus in gold film, a camera and an instrument box, one wing of three panels | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 32 KB |
| `goumang-form.glb` | an illustrative form: a 1.4 x 1.2 x 1.4 m bus in gold film, a lidar telescope and two imager barrels, two single-panel wings | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 35 KB |
| `beijing-3b-form.glb` | an illustrative form: a hexagonal 2.0 x 3.0 m bus in gold film, a large camera, one wing of three panels | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 30 KB |
| `cn-pico-box-form.glb` | an illustrative form: a 0.2 m cube with cells on four walls, a frame, a small camera and whips | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 11 KB |
| `cn-smallsat-50kg-form.glb` | an illustrative form: a 0.4 x 0.4 x 0.6 m bus in black film, a camera and patch, two single-panel wings | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 31 KB |
| `beijing-1-form.glb` | an illustrative form: a 0.9 x 0.8 x 0.9 m box with cells on its walls, two cameras, a patch | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 30 KB |
| `longjiang-3-form.glb` | an illustrative form: a 1.0 x 1.0 x 1.4 m box in gold film with body cells, a camera and patch | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 31 KB |
| `qiankun-1-form.glb` | an illustrative form: a flat 1.4 x 0.5 x 1.4 m box in gold film with body cells, a camera and patch | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 31 KB |
| `dear-5-form.glb` | an illustrative form: a 1.0 m bus in gold film, a camera and patch plate, two wings of two panels | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 34 KB |
| `shikongxing-form.glb` | an illustrative form: a 0.5 m cube in black film with body cells, a GNSS patch and small camera | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 29 KB |
| `naxing-3-form.glb` | an illustrative form: a 0.4 m cube in silver film with body cells, a small camera and patch | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 29 KB |
| `jtsy-form.glb` | an illustrative form: a 1.0 x 0.5 x 1.0 m box in gold film with body cells, a patch plate and horn | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 29 KB |
| `tianyan-16-form.glb` | an illustrative form: a 0.9 x 0.9 x 1.0 m bus in gold film, a camera and horn, two wings of two panels | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 33 KB |
| `lingqiao-form.glb` | an illustrative form: a 0.8 x 0.8 x 1.0 m box in gold film, two short wings, a patch plate, a horn and whips | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 31 KB |
| `bnu-1-form.glb` | an illustrative form: a 0.22 x 0.34 x 0.3 m bus in black film, two single-panel wings, a small camera | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 31 KB |
| `taurus-1-form.glb` | an illustrative form: a 3U cube with cells on its walls and a 1.0 m square sail on four booms | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 9 KB |
| `beijing-3-form.glb` | an illustrative form: a 2.0 m box in gold film, a large camera barrel, two wings of three panels | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 38 KB |
| `tianping-2a-form.glb` | an illustrative form: a 0.4 m cube in silver film, two single-panel wings, laser retroreflectors and a patch | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 30 KB |
| `xingyun-vdes-form.glb` | an illustrative form: a 1.0 x 1.0 x 1.5 m bus in gold film, two wings, crossed VHF dipoles and a patch | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 31 KB |
| `enshi-form.glb` | an illustrative form: a 0.2 x 0.12 x 0.3 m box in black film, two single-panel wings, a small camera | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 31 KB |
| `yinhe-8-form.glb` | an illustrative form: a flat 3.4 x 1.8 x 0.3 m body with a phased-array face and one long wing | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 33 KB |
| `hongkou-fuxing-form.glb` | an illustrative form: a 0.4 x 0.4 x 0.5 m bus in gold film, two single-panel wings, a patch and a horn | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 30 KB |
| `cx-26-form.glb` | an illustrative form: a 5.0 x 4.0 x 7.0 m box in gold film, two wings of three large panels, trackers and a small dish; no payload is drawn | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 55 KB |
| `qingzhou-proto-form.glb` | an illustrative form: a 3.5 m wide, 5 m long cylinder with ten cell panels, ribs, radiators, RCS quads, a docking cone and ring, an engine | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 39 KB |
| `xzc-01-form.glb` | an illustrative form: a 1.0 m wide, 0.5 m tall cylinder with a cell band, a patch, a camera and whips | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 14 KB |
| `tianshi-01-form.glb` | an illustrative form: a 1.0 x 0.5 x 1.0 m box in gold film with body cells, a patch and whips | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 28 KB |
| `tee-01b-form.glb` | an illustrative form: a 0.9 x 0.9 x 1.0 m box in black film with body cells, a camera barrel and an X-band horn | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 31 KB |
| `dtc-test-form.glb` | an illustrative form: a flat 3.0 x 1.6 x 0.3 m body with a large phased-array face and one long wing | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 35 KB |
| `yt-pkm-form.glb` | an illustrative form: a 2.5 m wide stage: skirt, deck, four tanks, truss, avionics, engine bell and thrusters | an illustrative form from published facts; no picture of the craft: GCAT: General Catalog of Artificial Space Objects (satcat.tsv), J. McDowell | 25 KB |
| `yaogan-military-form.glb` | an illustrative form: an assumed mid-size satellite, a 1.2 x 1.2 x 1.4 m box, a round aperture and a horn, two 3-panel wings | an illustrative form from published facts; no picture of the craft: Yaogan (Wikipedia list of Yaogan satellites) | 35 KB |

**Credit lines:** `3D model: built by Space Radar from published dimensions and public references`, naming each row's sources in
`registry/models.yaml`. None of the operators or makers endorses this work.
<!-- models/cn-gov: end -->

<!-- 1.7.2 sts1: begin -->
## 3b-r171. Release 1.7.2: the Shuttle stack without its orbiter, and the orbiter with its doors and gear, for the STS-1 Moment, from NASA's own files (2026-11-03)

Two files for the STS-1 Moment (Columbia, 12 to 14 April 1981), each split into named parts for the Moments player. `shuttle-sts-stack.glb` is the launch stack WITHOUT the orbiter; `shuttle-orbiter.glb` is the orbiter on its own, which the Moment sets on the stack, in orbit and on the runway. Built by `scripts/shuttle/build-sts1.mjs`.

| File | Parts | From | Size |
|---|---|---|---|
| `shuttle-sts-stack.glb` | the white external tank with its attach beams, struts and lines; the two solid rocket boosters, white with a dark nozzle | NASA 3D Resources, `3D Models/Space Shuttle Parts` (the files named External tank and Solid Rocket Booster), <https://github.com/nasa/NASA-3D-Resources> | 87 KB |
| `shuttle-orbiter.glb` | the orbiter with its three SSME bells; the payload bay doors closed and, as in orbit, open; the landing gear down: nose gear and two main gears, with their doors | NASA 3D Resources, `3D Models/Space Shuttle (D)` (the files named Space Shuttle (D), its door-prt, door-stb and eng), <https://github.com/nasa/NASA-3D-Resources>; the landing gear is built by Space Radar from published tyre sizes | 216 KB |

**Terms, read 2026-11-03.** NASA 3D Resources: "These assets are free and without copyright." NASA Images and Media Usage Guidelines
(<https://www.nasa.gov/nasa-brand-center/images-and-media/>): "NASA content - images, audio, video, and media files used in the rendition of
3-dimensional models, such as texture maps and polygon data in any format - generally are not subject to copyright in the United States." NASA is
acknowledged as the source. The NASA insignia and logotype are not in the public domain: none is on either mesh, and neither is a flag or a name.
The repository does not name an author for these files (its README lists its contributors, not their models); the credit line is therefore NASA 3D Resources
and not a person.

**What is NASA's and what is ours.** The hulls, the doors, the bell, the tank and the booster are NASA's, baked by `scripts/bake-own-colours.mjs` (decimated,
flat colours, creased normals). OURS, each said in `registry/models.yaml`: the tank and the booster are painted white (STS-1 and STS-2 flew with a white tank; NASA's
file shows the later orange foam, and its booster texture is a layout sheet), the open positions of the doors, the places and the cant of the three bells, the
landing gear (tyres 44.5 x 16.0 in main, two a side, and 32 x 8.8 in nose, two), and where the boosters and the orbiter stand against the tank.

**Credit lines:** `3D model: NASA (3D Resources), with the tank and booster painted white by Space Radar` (`shuttle-sts-stack.glb`);
`3D model: NASA (3D Resources), with the landing gear built by Space Radar` (`shuttle-orbiter.glb`).
<!-- 1.7.2 sts1: end -->

<!-- 1.7.7 hubble: begin -->
## 3b-r176. Release 1.7.7: the Hubble Space Telescope as released in 1990, and the Shuttle's arm with the telescope's berth, for the STS-31 Moment (2026-11-03)

Two files built by Space Radar in code for the Moment `hubble-deployment` (STS-31, 25 April 1990), and one change to a NASA file. No published mesh was used: NASA's 3D Resources
and NASA Science's 3D models have neither the telescope as it left Discovery nor the arm (read 2026-10-20 and 2026-11-03).

| File | What | From | Size |
|---|---|---|---|
| `hubble-sts31.glb` | the telescope with its aperture door shut, the first (golden-yellow) solar arrays and the antenna booms as parts the Moment poses, and two grapple fixtures; the 1.3.0 build of `hubble.glb` re-made in parts by `tools/hubble-builder/hubble_sts31.py` | ESA/Hubble's fact sheet and NASA's HST media reference guide (dimensions); NASA's photographs of the release of 25 April 1990 (Commons, public domain: `1990 s31 IMAX view of HST release`, `1990 s31 IMAX view of HST in payload bay`, `Hubble Solar Array Deployment STS-31`) | 429 KB |
| `shuttle-rms.glb` | the Remote Manipulator System (the Canadarm) on the port longeron of Discovery's bay, three links and the base, and the berth that held the telescope: two trunnion latches and a keel latch; built by `tools/hubble-builder/canadarm.py` | the arm's published size (Wikipedia, "Canadarm": 15.2 m, 38 cm; the IEEE Canadian Millennium Project's technical page: booms of about 5 m and 5.8 m) and NASA's STS-31 photographs; the latches are ours | 38 KB |
| `falcon9-stage1.glb` | the Falcon 9 Full Thrust first stage of the first landing: nine Merlin 1D, the white tanks, the black interstage, four landing legs and four grid fins as parts the Moment poses; built by `tools/falcon9-builder/falcon9.py` | SpaceX's published dimensions as Wikipedia, "Falcon 9 Full Thrust", gives them; one CC0 photograph on Commons, `Falcon 9 first stage at LZ-1(two)` (SpaceX), looked at | 141 KB |
| `falcon9-upper.glb` | the second stage (the 1.4.0 build of `falcon9-stage2`) and the two halves of the fairing as parts the Moment lets go; built by `tools/falcon9-builder/falcon9.py` | the same sources as the stage; the fairing's 5.2 m by 13.1 m as Wikipedia gives them | 89 KB |
| `shuttle-orbiter.glb` | the DFI pallet of STS-1 split into a part of its own (`scripts/shuttle/split-dfi-pallet.mjs`), so that STS-31's bay can leave it out | NASA 3D Resources, as in 3b-r171 | 240 KB |

**Credit lines:** `3D model: built by Space Radar from NASA's and ESA's published dimensions; compared with NASA's photographs of the release on 25 April 1990 (public domain)` (`hubble-sts31.glb`);
`3D model: built by Space Radar from NASA's published dimensions of the arm; compared with NASA's STS-31 photographs (public domain)` (`shuttle-rms.glb`); `3D model: built by Space Radar from SpaceX's published dimensions; compared with SpaceX's CC0 photographs` (`falcon9-stage1.glb`); `3D model: built by Space Radar from published dimensions; compared with SpaceX's CC0 photographs and Steve Jurvetson's CC BY 2.0 photographs of the stage` (`falcon9-upper.glb`).
**The Falcon 9 Moment's sources, read 2026-11-03:** SpaceX's ORBCOMM-2 press kit (archived by the Internet Archive on 23 December 2015; the plan's times); Spaceflight101's reconstruction of the flight from the webcast (archived 2017; the event times, MECO at 75 km and 1.67 km/s); Wikipedia, "Falcon 9 flight 20", "Landing Zones 1 and 2" and "Cape Canaveral Space Launch Complex 40" (the launch, the places). No audio plays.
**The story's sources, read 2026-11-03:** NASA's STS-31 archive page and press kit (the launch time, the orbit, the plan of the deployment); Jonathan's Space Report no. 36
(<https://www.planet4589.org/space/jsr/back/news.36.txt>: the release at 19:38 UTC, the delay of one orbit, the array that would not open); America Space,
"Somebody Get a Camera" (the arrays, the antennas, the thruster pulses; 3:37 p.m. EDT). No audio plays.
<!-- 1.7.7 hubble: end -->

## 3b-telemetry. The flight data of the Moments — NASA's Apollo by the Numbers (2026-11-24)

The heights and speeds the Apollo 11 and Apollo 13 Moments draw beside their ascent (forge #571; `site/data/moments/telemetry/as-506.json`
and `as-508.json`, `site/js/moments/telemetrychart.js`) are the rows of three tables of Richard W. Orloff, *Apollo by the Numbers: A
Statistical Reference*, NASA SP-2000-4029 (NASA History Division, 2000), read on 2026-11-24 in NASA's PDF
(<https://www.nasa.gov/wp-content/uploads/2023/04/sp-4029.pdf>, where `history.nasa.gov/SP-4029/` now leads): "Apollo 11 Ascent Phase"
(page 113 of the PDF), "Apollo 13 Ascent Phase" (page 160) and "Launch Weather", maximum dynamic pressure (page 289). The book says its
statistical tables are compiled from the Saturn launch vehicle reports and the trajectory reconstruction reports. What was taken: the
event, its ground elapsed time, the altitude and range (nautical miles), the Earth-fixed and space-fixed velocity (feet a second), and the
time, dynamic pressure and altitude of max Q; copied as printed, converted by the reader with the exact factors. Nothing between two rows
is ours: the chart joins the rows with straight lines and says they are not measurements.

**Terms.** A NASA publication (NASA History Series); the numbers are facts and are credited, not its text. **Credit line:** `Flight data:
R. W. Orloff, Apollo by the Numbers (NASA SP-2000-4029, 2000)`.

**Not used, and why (2026-11-24):** the Falcon 9 telemetry read off SpaceX's webcasts (the Launch Dashboard API and the sets made like
it): no licence is stated for their data, and a number read off a video overlay is not a published table.

## 3f. The two photographs — Event Horizon Telescope, CC BY 4.0

`site/images/` holds two pictures, shown on the cards for the only two objects in
`registry/exotics.yaml` that anybody has photographed. They are not illustrations and nothing in
them was redrawn.
<!-- 0078 r14-mw-bh: begin -->
Since release 1.4.0 they are shown ONLY on those two cards, as the photograph beside the model: in the scene and at
the trips' stops every black hole is drawn as a 3D model (`site/js/scene/blackhole.js`, §3m), not as a picture.
<!-- 0078 r14-mw-bh: end -->

| file | object | credit | licence | source |
|---|---|---|---|---|
| `eht-m87.jpg` | M87* | **EHT Collaboration** | CC BY 4.0 | [eso1907a](https://www.eso.org/public/images/eso1907a/), Screensize JPEG 1280×746, downloaded 2026-09-17 |
| `eht-sgr-a.jpg` | Sagittarius A* | **EHT Collaboration** | CC BY 4.0 | [eso2208-eht-mwa](https://www.eso.org/public/images/eso2208-eht-mwa/), Screensize JPEG 1280×1280, downloaded 2026-09-17 |

ESO releases its images under the Creative Commons Attribution 4.0 International licence and asks
that "the full image or footage credit must be presented in a clear and readable manner to all
users, with the wording unaltered"
([ESO copyright](https://www.eso.org/public/outreach/copyright/)). That is why the credit is a
caption under the picture on the card and not a tooltip, why the wording is exactly
*EHT Collaboration*, and why `scripts/check_registry.py` refuses an `image:` row that cannot name
its credit, its licence and where it came from.

**What was changed:** nothing but the choice of size. Both are ESO's own "Screensize JPEG"
downloads, shipped byte for byte.

**In the scene (2026-10-06):** the trip "Black holes" also draws each picture at its black hole's
place while the stop about it is up (`site/js/scene/portraits.js`). The file is the same one; in
the browser its dark sky is taken to black and its edge is faded, so that adding it to the sky
adds the ring and not a rectangle, and it is drawn far larger than it would look from the camera.
The line under the stop says all three and carries the credit and the licence
(`copy/en.js` `trip.portraitLine`).

## 3g. The photographs of the nebulae and galaxies — ESA/Hubble, ESA/Webb, ESO and NOIRLab, CC BY 4.0

`site/images/nebulae/` holds one photograph per row of `registry/nebulae.yaml` (spec 0067).
<!-- 0078 r14-neb-b: begin -->
Since release 1.4.0 none is laid on the sky: the map draws each object as a 3D model (§3l) or a soft
glow. A photograph is shown only when a visitor moves a card's "Compare with the photograph"
slider, at its object's place (`site/js/scene/nebulae.js`), with its credit under the slider; the
3D models of §3l take their light and colours from these files, and the LMC's, the Tarantula's and
the SMC's heroes read them directly.
<!-- 0078 r14-neb-b: end -->
They come from four outreach
archives whose terms release their images under the Creative Commons Attribution 4.0 International
licence (each terms page, the sentence that grants it and the day it was read are in the registry's
`archives:`; read 2026-10-03, ESA/Webb's on 2026-10-06):

- ESA/Hubble: <https://esahubble.org/copyright/>
- ESA/Webb: <https://esawebb.org/copyright/> (the three James Webb Space Telescope pictures)
- ESO: <https://www.eso.org/public/copyright/>
- NOIRLab: <https://noirlab.edu/public/copyright/>

The terms ask for the credit "in a clear and readable manner to all users, with the wording
unaltered" and not "hidden or disassociated from the image". So each object's card prints its
picture's credit under the slider that shows it, linked to the archive's page for that picture, and every credit <!-- 0078 r14-neb-b -->
is listed here word for word (`scripts/check_registry.py` refuses a row whose credit is not).
No picture is a Digitized Sky Survey composite or from Mellinger's panorama: neither is ours to
redistribute, and the same check refuses a credit that names either.

**What was changed** (CC BY 4.0 asks that changes be indicated): each picture is the archive's own
"screen" JPEG, resized so its longer side is 512 to 768 px, its sky background subtracted to
black, and re-encoded as WebP (`scripts/build_nebulae.py`). In the app its edges are faded, its
brightness follows the exposure control (Eye, Camera, Deep), and it is drawn over our own star
field. The pictures' positions on the sky are measured by us against 2MASS (the archives'
published centres are up to 43 arcminutes off); 2MASS cut-outs are fetched for that comparison by
the build script and are not shipped. This use does not imply endorsement by ESA/Hubble, ESA/Webb,
ESO or NOIRLab.

| file | credit | licence | source | size |
|---|---|---|---|---|
| `m42.webp` | **ESO/G. Beccari** | CC BY 4.0 | [eso1723a](https://www.eso.org/public/images/eso1723a/) | 30 574 B |
| `horsehead-nebula.webp` | **T.A.Rector (NOIRLab/NSF/AURA) and Hubble Heritage Team (STScI/AURA/NASA)** | CC BY 4.0 | [noao0126a](https://noirlab.edu/public/images/noao0126a/) | 19 066 B |
| `m1.webp` | **NASA, ESA and Allison Loll/Jeff Hester (Arizona State University). Acknowledgement: Davide De Martin (ESA/Hubble)** | CC BY 4.0 | [heic0515a](https://esahubble.org/images/heic0515a/) | 59 714 B |
| `m45.webp` | **NOIRLab/NSF/AURA/T.A. Rector (University of Alaska Anchorage), R. Cool (University of Arizona) and WIYN** | CC BY 4.0 | [noao-m45](https://noirlab.edu/public/images/noao-m45/) | 23 120 B |
| `california-nebula.webp` | **KPNO/NOIRLab/NSF/AURA/Adam Block** | CC BY 4.0 | [noao-n1499block](https://noirlab.edu/public/images/noao-n1499block/) | 46 354 B |
| `rosette-nebula.webp` | **KPNO/NOIRLab/NSF/AURA/N. A. Sharp** | CC BY 4.0 | [noao-rosette](https://noirlab.edu/public/images/noao-rosette/) | 82 326 B |
| `m8.webp` | **ESO** | CC BY 4.0 | [eso0936a](https://www.eso.org/public/images/eso0936a/) | 75 026 B |
| `m20.webp` | **NSF–DOE Vera C. Rubin Observatory/NOIRLab/SLAC/AURA** | CC BY 4.0 | [noirlab2521ah](https://noirlab.edu/public/images/noirlab2521ah/) | 83 114 B |
| `m16.webp` | **ESO** | CC BY 4.0 | [eso0926a](https://www.eso.org/public/images/eso0926a/) | 56 138 B |
| `m17.webp` | **ESO/INAF-VST/OmegaCAM. Acknowledgement: OmegaCen/Astro-WISE/Kapteyn Institute** | CC BY 4.0 | [eso1119a](https://www.eso.org/public/images/eso1119a/) | 89 874 B |
| `cats-paw-nebula.webp` | **ESO** | CC BY 4.0 | [eso1003a](https://www.eso.org/public/images/eso1003a/) | 46 740 B |
| `carina-nebula.webp` | **ESO. Acknowledgement: VPHAS+ Consortium/Cambridge Astronomical Survey Unit** | CC BY 4.0 | [eso1250a](https://www.eso.org/public/images/eso1250a/) | 81 256 B |
| `north-america-nebula.webp` | **KPNO/NOIRLab/NSF/AURA/Adam Block** | CC BY 4.0 | [noao-n7000mosblock](https://noirlab.edu/public/images/noao-n7000mosblock/) | 87 104 B |
| `veil-nebula.webp` | **T.A. Rector (University of Alaska Anchorage) and WIYN/NOIRLab/NSF/AURA** | CC BY 4.0 | [noao1209a](https://noirlab.edu/public/images/noao1209a/) | 89 752 B |
| `helix-nebula.webp` | **ESO** | CC BY 4.0 | [eso0907a](https://www.eso.org/public/images/eso0907a/) | 17 794 B |
| `m27.webp` | **T.A. Rector (University of Alaska Anchorage) and H. Schweiker (WIYN and NOIRLab/NSF/AURA)** | CC BY 4.0 | [noao-m27-kpno-mayall-4-m](https://noirlab.edu/public/images/noao-m27-kpno-mayall-4-m/) | 81 292 B |
| `m57.webp` | **NASA, ESA, and C. Robert O’Dell (Vanderbilt University).** | CC BY 4.0 | [heic1310a](https://esahubble.org/images/heic1310a/) | 13 848 B |
| `m31.webp` | **Bill Schoening, Vanessa Harvey/REU program/NOIRLab/NSF/AURA** | CC BY 4.0 | [noao0001a](https://noirlab.edu/public/images/noao0001a/) | 75 680 B |
| `m33.webp` | **ESO** | CC BY 4.0 | [eso1424a](https://www.eso.org/public/images/eso1424a/) | 31 986 B |
| `lmc.webp` | **CTIO/NOIRLab/NSF/AURA/SMASH/D. Nidever (Montana State University) Acknowledgment: Image processing: Travis Rector (University of Alaska Anchorage), Mahdi Zamani & Davide de Martin** | CC BY 4.0 | [noirlab2030a](https://noirlab.edu/public/images/noirlab2030a/) | 87 756 B |
| `smc.webp` | **CTIO/NOIRLab/NSF/AURA/SMASH/D. Nidever (Montana State University) Acknowledgment: Image processing: Travis Rector (University of Alaska Anchorage), Mahdi Zamani & Davide de Martin** | CC BY 4.0 | [noirlab2030b](https://noirlab.edu/public/images/noirlab2030b/) | 62 348 B |
| `centaurus-a.webp` | **ESO** | CC BY 4.0 | [eso1221a](https://www.eso.org/public/images/eso1221a/) | 45 944 B |
| `m83.webp` | **ESO** | CC BY 4.0 | [eso0825a](https://www.eso.org/public/images/eso0825a/) | 28 778 B |
| `m104.webp` | **NASA/ESA and The Hubble Heritage Team (STScI/AURA)** | CC BY 4.0 | [opo0328a](https://esahubble.org/images/opo0328a/) | 8 388 B |
| `m51.webp` | **NASA, ESA, S. Beckwith (STScI), and The Hubble Heritage Team (STScI/AURA)** | CC BY 4.0 | [heic0506a](https://esahubble.org/images/heic0506a/) | 20 318 B |
| `m101.webp` | **Image: European Space Agency & NASA** | CC BY 4.0 | [heic0602a](https://esahubble.org/images/heic0602a/) | 32 054 B |
| `m81.webp` | **NASA, ESA and the Hubble Heritage Team (STScI/AURA). Acknowledgment: A. Zezas and J. Huchra (Harvard-Smithsonian Center for Astrophysics)** | CC BY 4.0 | [heic0710a](https://esahubble.org/images/heic0710a/) | 8 680 B |
| `southern-ring-nebula.webp` | **NASA, ESA, CSA, STScI, and the Webb ERO Production Team** | CC BY 4.0 | [weic2207b](https://esawebb.org/images/weic2207b/) | 26 942 B |
| `ngc-1300.webp` | **NASA, ESA, CSA, STScI, J. Lee (STScI), T. Williams (Oxford), PHANGS Team** | CC BY 4.0 | [weic2403e](https://esawebb.org/images/weic2403e/) | 30 646 B |
| `tarantula-nebula.webp` | **NASA, ESA, CSA, and STScI** | CC BY 4.0 | [weic2212a](https://esawebb.org/images/weic2212a/) | 74 048 B |

## 3h. The sky in other light — NASA's WISE, WMAP and Fermi, through CDS HiPS

"Other light" in What to show (`site/js/scene/otherlight.js`, `registry/otherlight.yaml`) draws the
whole sky as three space telescopes mapped it, in false colour. Each band is one picture of the
whole sky shipped from our bucket (`site/images/otherlight/`, baked by
`scripts/build_otherlight.py` from the survey's order-3 HiPS tiles), and, for a survey that goes
deeper, the survey's own tiles streamed from CDS when the field of view is narrow
(`site/js/sky/hips.js`).

| band | survey (HiPS id) | mission and credit | terms | what the colours are | baked file |
|---|---|---|---|---|---|
| Near infrared | `CDS/P/2MASS/color` | **NASA/NSF, UMass and IPAC/Caltech (2MASS)** | [2MASS FAQ](https://www.ipac.caltech.edu/2mass/releases/allsky/faq.html), [IRSA data use terms](https://irsa.ipac.caltech.edu/data_use_terms.html) | red 2.16 µm (Ks), green 1.66 µm (H), blue 1.23 µm (J) | `nearinfrared.webp`, 78 246 B; tiles streamed to order 9 from IRSA's mirror |
| Mid infrared | `CDS/P/allWISE/color` | **NASA/JPL-Caltech/UCLA (WISE)** | [AllWISE release](https://irsa.ipac.caltech.edu/data/WISE/docs/release/All-Sky/) | red 22 µm, green 4.6 µm, blue 3.4 µm | `infrared.webp`, 62 570 B; tiles streamed to order 8 |
| Microwave | `CDS/P/WMAP/W/9yr` | **NASA/WMAP Science Team (LAMBDA)** | [WMAP nine-year maps](https://lambda.gsfc.nasa.gov/product/wmap/dr5/maps_band_r9_i_9yr_get.html) | one band, 94 GHz, as brightness | `microwave.webp`, 186 852 B |
| Gamma rays | `CDS/P/Fermi/color` | **NASA/DOE/Fermi LAT Collaboration** | [Fermi data policy](https://fermi.gsfc.nasa.gov/ssc/data/policy/) | red 0.3 to 1 GeV, green 1 to 3 GeV, blue 3 to 300 GeV | `gamma.webp`, 222 396 B |

**The data** are NASA's: each survey's HiPS `properties` file names NASA's archive as its origin
(`obs_copyright` / `prov_progenitor`: IPAC/NASA, HEASARC/LAMBDA, NASA/HEASARC; read 2026-10-06 and
quoted per band in the registry), and NASA does not claim copyright on its missions' data. NASA
asks to be acknowledged, so the chooser prints the mission's credit under the band, linked to the
mission's page. WISE: "This publication makes use of data products from the Wide-field Infrared
Survey Explorer, which is a joint project of the University of California, Los Angeles, and the Jet
Propulsion Laboratory/California Institute of Technology, funded by the National Aeronautics and
Space Administration." WMAP: "We acknowledge the use of the Legacy Archive for Microwave Background
Data Analysis (LAMBDA), part of the High Energy Astrophysics Science Archive Center (HEASARC)."

**2MASS** (added 2026-11-24, forge #565) is not NASA's own copyright-free data in the same words:
its `properties` give `obs_copyright = University of Massachusetts & IPAC/Caltech` and
`prov_progenitor = IPAC/NASA`. It is used because NASA's archive that serves it says, in its data
use terms (<https://irsa.ipac.caltech.edu/data_use_terms.html>, read 2026-11-24), that "most data
served by IRSA are public, with no usage restrictions, and fall under a CC0 license as per NASA
policy", naming Euclid and the Digitized Sky Survey as the exceptions, and because 2MASS's own FAQ
(<https://www.ipac.caltech.edu/2mass/releases/allsky/faq.html>) says its gallery images are in the
public domain and asks for this acknowledgement, which is ours: **This publication makes use of
data products from the Two Micron All Sky Survey, which is a joint project of the University of
Massachusetts and the Infrared Processing and Analysis Center/California Institute of Technology,
funded by the National Aeronautics and Space Administration and the National Science Foundation.**
On 2026-11-24 CDS's own host answered every survey with a 404 page ("currently unavailable"), so the
2MASS picture was baked from, and its deeper tiles are streamed from, IRSA's public mirror of CDS's
HiPS (`https://irsa.ipac.caltech.edu/data/hips/CDS/2MASS/Color`, 200 with
`Access-Control-Allow-Origin: *`). The faint vertical stripes in it are 2MASS's own scan strips.

**The tiles** are the work of the Centre de Données astronomiques de Strasbourg: every `properties`
file says `hips_copyright = CNRS/Unistra` and `hips_license = ODbL-1.0`. The Open Database License
allows using the tiles and making pictures from them ("Produced Works") with a notice of where they
came from, which is this one: the baked skies **contain information from the HiPS surveys
`CDS/P/2MASS/color`, `CDS/P/allWISE/color`, `CDS/P/WMAP/W/9yr` and `CDS/P/Fermi/color`, made available by CDS under the
ODbL 1.0** (<https://opendatacommons.org/licenses/odbl/1-0/>). This work has made use of CDS HiPS
(Aladin, <https://aladin.cds.unistra.fr/hips/>; Fernique et al. 2015, A&A 578, A114), CDS,
Strasbourg Astronomical Observatory, France. Every tile URL answered `200` with
`Access-Control-Allow-Origin: *` to a request carrying this site's `Origin` on 2026-10-06.

**What was changed.** The order-3 tiles were re-projected from HEALPix to a 2048 × 1024
equirectangular picture in equatorial J2000 and saved as WebP; the shader applies a display stretch
(`gain`). The square patches in the infrared sky near the Galactic centre and its long faint
stripes are the survey's own: WISE's 1.56-degree atlas frames and its scan pattern.

**Not used, and why** (so nobody adds them without new evidence; the list is in the registry's
header): the Digitized Sky Survey and Mellinger's panorama (not ours to use); Planck (`obs_copyright`
"EUROPEAN SPACE AGENCY. ALL RIGHTS RESERVED" on release 3, no licence text found for release 2:
WMAP is NASA's microwave sky); Finkbeiner's H-alpha composite and ROSAT (no licence text found);
GALEX (NASA's, but its order-3 sky is 4.9 MB of survey masks along the Galactic plane); SPHEREx's
DR1 all-sky cube at IRSA (NASA's newest infrared sky, but its HiPS `properties` give
`hips_copyright = Caltech/IPAC` and no licence line, read 2026-11-24: left out until IRSA confirms).

## 3i. Constellation pictures, borders and other peoples' skies — Stellarium and CDS

Everything here is drawn only in the sky from the ground, and fetched only when a visitor asks for
it (`site/js/sky/skyculture.js`). `scripts/build-skycultures.py` writes every file from sources
read on 2026-10-06; `registry/skycultures.yaml` pins the Stellarium commit
(`a8469197a65de582f6b0ebd82b85173145241b79`) and carries each credit line; `--check` holds the
files, the budgets and these lines together.

| Files | What | Source | Licence, as the source states it | Changes |
|---|---|---|---|---|
| `site/data/skyart/*.webp` (85) | the western constellation figures as drawings | Stellarium, `skycultures/modern/illustrations/` (<https://github.com/Stellarium/stellarium/tree/a8469197a65de582f6b0ebd82b85173145241b79/skycultures/modern>), drawn by Johan Meuris (<http://www.johanmeuris.eu/>) | `description.md`: "Illustrations: Free Art License"; Stellarium's `CREDITS.md`: "Constellation art ... created by Johan Meuris ... License: released under the Free Art License" | each PNG re-encoded as a WebP at its original 128, 256 or 512 px; nothing redrawn, cropped or recoloured |
| `site/data/skyart/index.json` | which constellation each picture belongs to and the three stars that pin it | the same folder's `index.json` ("Text and data: CC BY-SA 4.0"); star places from HYG v4.4 (§3c) | CC BY-SA 4.0 | Hipparcos numbers replaced by J2000 places; pixel positions as fractions |
| `site/data/constellation-bounds.bin` | the IAU constellation borders (Delporte 1930) | CDS catalogue VI/49, *Constellation Boundary Data*, Davenhall A.C., Leggett S.K., Royal Observatory Edinburgh 1989 (<https://cdsarc.cds.unistra.fr/ftp/VI/49/>), file `constbnd.dat` (prepared in 2007 by Bill J. Gray, Project Pluto) | a catalogue CDS distributes for scientific use, with no licence text of its own; the borders themselves are the IAU's definition. Cited, as CDS asks of its catalogues | each border kept once, cut into steps of a degree or less along its B1875 meridian or parallel, precessed to J2000 (IAU 1976), packed as 16-bit pairs. Checked against the catalogue's own J2000 file `bound_20.dat`: every corner within 0.003° |
| `site/data/skycultures/chinese.json` | the traditional Chinese asterisms: lines and names | Stellarium, `skycultures/chinese/` | `description.md`: "CC BY-SA 4.0" | Hipparcos numbers replaced by J2000 places (HYG v4.4); a line through a star HYG does not have is cut there (10 such ends); one name place per figure; no pictures |
| `site/data/skycultures/maori.json` | six Māori figures: lines and names | Stellarium, `skycultures/maori/` | `description.md`: "CC BY-SA 4.0" | the same |
| `site/data/skycultures/hawaiian.json` | the Hawaiian star lines: lines and names | Stellarium, `skycultures/hawaiian_starlines/` | `description.md`: "CC BY-SA 4.0" | the same |
| `site/data/skystories/*.json` (8) | one story per figure the sky draws, for every culture above (474 figures) | Stellarium, each culture's `description.md` at the same commit, read 2026-11-07 by `scripts/build-skylore.py` | each `description.md`'s License section: "CC BY-SA 4.0" (modern: "Text and data: CC BY-SA 4.0") | the text a description gives a figure, as it stands (markup removed; the Chinese entries arranged from its list of xingguans); where it gives none, a short summary in our own words with its published source (`registry/skystories.yaml`, marked `ours` in the file), or a plain "no story recorded" for 6 figures | <!-- b200-c1-culture -->
| `site/data/skyart/maori/`, `site/data/skyart/hawaiian/`, `site/data/skyart/boorong/` (38 pictures) | the Māori, Hawaiian and Boorong figures as drawings | Stellarium, `skycultures/{maori,hawaiian_starlines,boorong}/illustrations/`; the Hawaiian ones drawn by Kealoha Kaneakua; anchor stars' J2000 places from VizieR I/239 (Hipparcos) | each culture's `description.md`: "CC BY-SA 4.0", with no separate licence for its illustrations | greyed, put on black where transparent, resampled to 256 or 512 px squares, re-encoded as WebP; nothing redrawn or cropped; each folder's `LICENSE.txt` says so | <!-- b200-c1-culture -->

**Credit lines to keep** (the controls show a short form of each beside the culture's name):

- Constellation pictures: Johan Meuris, for Stellarium, Free Art License 1.3
- Chinese sky culture: Karrie Berglund (Digitalis Education Solutions) and Sun Shuwei, for Stellarium, CC BY-SA 4.0
- Māori sky culture: Dan Smale, for Stellarium, CC BY-SA 4.0
- Samoan sky culture: Jake Fitisemanu, with Samoan cultural custodians and published sources; programming by Dan Smale, for Stellarium, CC BY-SA 4.0
- Tongan sky culture: Dan Smale, for Stellarium, CC BY-SA 4.0
- Norse sky culture: Jonas Persson, for Stellarium, CC BY-SA 4.0
- Boorong sky culture: John Morieson and Alex Cherney, for Stellarium, CC BY-SA 4.0
- Hawaiian star lines: after Nainoa Thompson, put into Stellarium by Darren Kamalu, Christopher Blake and the Celestial Navigation class at Kamehameha Schools Kapālama, CC BY-SA 4.0
- Constellation borders: Davenhall and Leggett 1989, CDS catalogue VI/49
- Constellation stories: the Stellarium contributors of each sky culture named above, CC BY-SA 4.0 <!-- b200-c1-culture -->
- Hawaiian star-line pictures: Kealoha Kaneakua, for Stellarium, CC BY-SA 4.0 <!-- b200-c1-culture -->

**The Free Art License and this repository.** The pictures are free works under a copyleft licence:
they may be copied, distributed and modified provided the licence travels with them, the authors
are named, the originals can be found, and what is made from them stays under the same licence
(articles 2.2 and 2.3, read at <https://artlibre.org/licence/lal/en/> on 2026-10-06). Article 4
allows a work to be part of a larger one that is not under the licence as long as it can still be
got at on its own: here each picture is its own file. So the WebP files are under the Free Art
License and nothing else in the repository is; the notice is `site/data/skyart/LICENSE.txt`, served
beside the pictures, and §6 below. Stellarium's files name the licence without a version; article 9
lets a recipient use the version a work came under or any later one, and 1.3 is the current text.

**The sky cultures are living traditions and documented reconstructions.** Each file is one
contributor's reading, named above: Sun Shuwei's of the Chinese sky after Yi Shitong's catalogue,
Dan Smale's of the better-known Māori names (which differ between iwi), and a class's record of the
star lines Nainoa Thompson taught for sailing Hōkūle‘a. The controls say so in a line under each.
Read on the same day and **not** shipped, because their licences do not allow it alongside the
rest or are missing: `navajo` and `egyptian` (GNU GPL v2.0), `arabic_indigenous` (CC BY-NC-ND 4.0),
`babylonian_mulapin` (CC BY-ND 4.0), `lokono` (no licence section).

**Two more things the sky view reads, and one it could not.** The kind of sky a place is given by
default (City, Town or Dark place) is read off one pixel and its ring in `4k/earth_night.webp`, §2's
Black Marble 2016 map: an estimate from upward light, said as one, and overruled by any choice the
visitor makes (`site/js/sky/skyglow.js`); nothing is sent anywhere. A meteor shower's streaks are
drawn at the rate the observers' formula gives, ZHR × sin(radiant altitude) × r^(limiting magnitude
− 6.5) (Wikipedia, "Zenithal hourly rate", read 2026-10-06), with each shower's entry speed from the
table in Wikipedia's "List of meteor showers" (read the same day; `registry/showers.yaml` `v_kms`).
The International Meteor Organization's own table of population indices could not be read that day
(imo.net was being rebuilt), so one value, r = 2.5, stood in for every shower until §3j.

## 3j. The sky from the ground, round three — AT-HYG, CDS VI/42, the IMO's working list, and a model of the air

Everything here is drawn only in the sky from the ground and fetched only there
(`site/js/sky/`); none of it is on a first visit. Sources read on 2026-10-07.

| Files | What | Source | Licence or terms, as the source states them | Changes |
|---|---|---|---|---|
| `site/data/startiles/n2/*.bin` (48), `n8/*.bin` (768), `index.json` | 435 144 stars to magnitude 10.5 that the HYG files (§3c) do not have, drawn when the field of view has closed far enough to show them | **AT-HYG v4.0**, "Augmented Tycho - HYG", by David Nash (<https://codeberg.org/astronexus/athyg>), subset `data/subsets/athyg_40_reduced_m11.csv.gz`. Its own sources, from its `ACKNOWLEDGMENTS.md`: the Hipparcos and Tycho-2 catalogues (ESA 1997, SP-1200), Gaia DR3 (ESA/Gaia/DPAC), the Yale Bright Star Catalogue, the Gliese-Jahreiss catalogue | README: "This work is licensed under a Creative Commons Attribution-ShareAlike 4.0 International License" (v3.0 and later) | `scripts/build-startiles.py`: cut at magnitude 10.5; every star within 20 arcseconds and 1.5 magnitudes of one already in `stars.bin` or `skystars-*.bin` left out (104 709); a direction, a magnitude and a B-V each, six bytes, by HEALPix tile (RING, nside 2 and 8) |
| `site/js/sky/constellation.js` (the table inside it) | which of the 88 constellations a point of the sky is in | CDS catalogue VI/42, *Identification of a Constellation From Position*, Nancy G. Roman, PASP 99, 695 (1987) (<https://cdsarc.cds.unistra.fr/ftp/VI/42/>, file `data.dat`): the IAU's borders (Delporte 1930) as 357 rows | a catalogue CDS distributes for scientific use, with no licence text of its own; the borders are a definition, as §3i says of VI/49 | the 357 rows kept as they are, numbers shortened; precession to 1875.0 by the IAU 1976 rotation, as Roman's own program |
| `registry/showers.yaml` (`r`, `active_from`, `active_to`, `sol`, `antihelion`), mirrored to `site/js/data/showers-activity.js` | each shower's population index, activity period and the Sun's longitude at its maximum; the antihelion source | International Meteor Organization, *2027 Meteor Shower Calendar* (IMO INFO(3-26), edited by Jürgen Rendtel), Table 5, "Working List of Visual Meteor Showers" (<https://www.imo.net/ShCal27s.pdf>) | facts, cited; no text or table layout is reproduced | eight of the table's rows and its first (the antihelion source) |

**AT-HYG and Gaia, and what was refused.** The brief for this round named ESA's Gaia archive as
the source for fainter stars. Its terms were read on 2026-10-07
(<https://www.cosmos.esa.int/web/gaia-users/license>,
<https://www.cosmos.esa.int/web/esdc/terms-and-conditions>): data from ESA's science archives are
distributed under **CC BY-NC 3.0 IGO**, with commercial use only by request to ESA. Nothing in this
section was downloaded from the Gaia archive. **Gaia elsewhere, and the hold (2026-12-13).** Some
deep-sky layers (the Magellanic Clouds' star counts, §3l; the member stars of open and globular
clusters; the local 3D dust map; the Gaia-only open clusters) are derived from ESA's Gaia data, which
ESA distributes under CC BY-NC 3.0 IGO. Space Radar sells optional plans, so this is commercial use:
ESA's terms count use that "directly or indirectly generates a financial gain". We have asked ESA for
permission (data.licences@esa.int). Until it answers, those layers are **held off on every surface**
(`site/js/data/safe.js` `GAIA_HOLD`; `registry/asset_sources.yaml`, row `esa-gaia`, `hold:`), and
their data is neither deployed nor in the release download, nor in this repository: while the hold lasts the files are kept
in the internal repository. They will be removed or
replaced if permission is not given. They are also excluded from the Ultra commercial licence and
the commercial-safe view. Credit: ESA/Gaia/DPAC.
AT-HYG is a compilation its author publishes under CC BY-SA 4.0, as he does the HYG database of
§3c; its positions and magnitudes for these stars are Tycho-2's and Hipparcos's, and it uses Gaia
DR3 for distances, and `site/data/stars3d-athyg/` carries those distances (registry/asset_sources.yaml, the AT-HYG row); ESA's own term for Gaia data is non-commercial (above), which a share-alike compilation does not lift. AT-HYG stays on the map under its own licence while ESA's answer is awaited, and it is named in the same request to ESA. **If you build something commercial on this
repository, read both sets of terms yourself**: a share-alike compilation does not settle what
ESA's terms mean for the catalogues inside it, and we are not lawyers. Credit to keep wherever
the stars are shown with credits: *Stars: HYG v4.4 and AT-HYG v4.0, David Nash, CC BY-SA 4.0;
from the Hipparcos and Tycho-2 catalogues (ESA).*

*Read again on 2026-10-10 (for the line "deeper stars", internal #547):* AT-HYG's page on Codeberg
(<https://codeberg.org/astronexus/athyg>) still says "This work is licensed under a Creative Commons
Attribution-ShareAlike 4.0 International License" and describes the database as one with "over 2.5
million stars", built on Tycho-2, whose coverage the same page gives as "essentially complete to V = 11,
mostly complete to V = 11.5". So the stars between magnitude 10.5 and 11 are available under the licence
this site already follows; they have not been added (the cut at 10.5 is in `scripts/build-startiles.py`,
and the reduced subset it reads, `athyg_40_reduced_m11`, already stops at 11). Tycho-2 itself: the
Copenhagen page (<https://www.astro.ku.dk/~erik/Tycho-2/>) states no licence and the CDS ReadMe for I/259
(<https://cdsarc.cds.unistra.fr/ftp/I/259/ReadMe>) could not be read through the page fetcher, so Tycho-2
directly is not adopted. Gaia stays out for the reason above.

**The colour of the sky** (`site/js/sky/skyair.js`) is computed, not a picture: sunlight scattered
once by air (Rayleigh) and haze (Mie) with ozone's absorption, using the coefficients the graphics
literature has used since Nishita et al., *Display of the Earth taking into account atmospheric
scattering* (SIGGRAPH 1993), Bruneton and Neyret, *Precomputed atmospheric scattering* (EGSR 2008)
and Hillaire, *A scalable and production ready sky and atmosphere rendering technique* (EGSR 2020),
and Schüler's closed form of the Chapman function (*GPU Pro 3*, 2012). No code of theirs is used.
What that model cannot give (the blue of late twilight, which is light scattered twice) is a drawn
stand-in and the file says where. **The land** (`site/js/sky/landscape.js`) is drawn: hills and
roofs generated from the place's coordinates. Two things in it are read from maps this file
already credits: whether the place is a city (§2's night lights, through the kind of sky) and in
which directions there is open water within 25 km (§2's Earth water mask, Solar System Scope,
CC BY 4.0, read in the visitor's browser; the place is never sent anywhere). **A shower's rate
away from its peak** (`site/js/sky/meteors.js`) is a model: the IMO lists no slopes, so the curve
is a two-sided exponential from the peak's ZHR to one an hour on the activity period's first and
last day (the form is Jenniskens, *Meteor stream activity I*, A&A 287, 990, 1994; the slopes are
ours). The antihelion source is drawn as the IMO lists it; the random background is not drawn.

## 3k. Point your phone — the World Magnetic Model 2025, NOAA NCEI and the British Geological Survey, public domain

"Point your phone" (`site/js/sky/pointing.js`, internal #450) turns a phone's compass heading,
which is from magnetic north, into one from true north with the magnetic declination at the
visitor's place.

| | |
|---|---|
| What | The World Magnetic Model WMM2025: 90 rows of Gauss coefficients and their yearly change, degree and order 1 to 12, valid 2025.0 to 2030.0 |
| Who | Produced for the US National Geospatial-Intelligence Agency and the UK Defence Geographic Centre; developed jointly by NOAA's National Centers for Environmental Information (NCEI) and the British Geological Survey (BGS) |
| Files | `registry/wmm/WMM2025.COF` (NOAA's `WMM.COF`, unchanged, header `2025.0 WMM-2025 11/13/2024`) and `registry/wmm/WMM2025_TEST_VALUES.txt` (NOAA's test values); `site/js/data/wmm2025.js` is generated from the first by `scripts/gen_wmm_js.py` |
| From | <https://www.ncei.noaa.gov/products/world-magnetic-model> (the coefficient file `WMM2025COF.zip` and `WMM2025_TEST_VALUES.txt`), fetched 2026-10-08 |
| Licence, as read on that page on 2026-10-08 | "The WMM source code is in the public domain and not licensed or under copyright. The information and software may be used freely by the public." The page asks that works made predominantly of US government material say so (17 U.S.C. 403): this section is that notice. The coefficients are US government material and are not subject to copyright protection. |
| Cite, as the page asks | Chulliat, A., W. Brown, M. Nair, N. Gomez Perez, L.-Y. Young, C. Watson, N. Boneh, C. Beggan, B. Meyer and M. Paniccia, 2025. The US/UK World Magnetic Model for 2025-2030: Technical Report, National Centers for Environmental Information, NOAA. <https://doi.org/10.25923/prbc-s316>. The model itself: NOAA NCEI and the British Geological Survey, 2024, World Magnetic Model 2025, <https://doi.org/10.25921/aqfd-sd83>. |
| What we do with it | Sum the series ourselves (`declinationDeg`, the model's own recipe) for one place and today's date. `tests/test_pointing.mjs` holds the result to 0.011 degree of all twelve published test values. Nothing is fetched at run time and the place is sent nowhere. |
| What it is not | A measurement at the visitor's spot. The model is the Earth's main field: it knows nothing of the steel in a building, a car or a phone case, which indoors can turn a compass by tens of degrees. The switch says so, and "Line it up" is the remedy. After 2030.0 the last year's value is held; the next model replaces the file. |

## 3l. Deep space heroes — the numbers each object is built from (internal spec 0075)

Deep space is rebuilt in stages (internal spec 0075): a foundation, then one hero at a time. **One
sub-heading per stage below; each stage writes only under its own.** (Spec 0075's design calls this
"§3h"; that number was already the other-light skies', so it is 3l.)

### Foundation (stage a): distances, viewing angles and shapes

Facts read from each paper's abstract on 2026-10-14 and written into `registry/dso-hand.yaml` with
the paper beside them; no text, figure or image of any paper is shipped.

| object | what | from |
|---|---|---|
| Large Magellanic Cloud | distance 49.59 ± 0.09 (statistical) ± 0.54 (systematic) kpc, from twenty eclipsing binaries | Pietrzyński et al. 2019, Nature 567, 200 (arXiv:1903.08096) |
| Large Magellanic Cloud | disc inclination 34.7 ± 6.2°, line of nodes 122.5 ± 8.3° | van der Marel & Cioni 2001, AJ 122, 1807 (arXiv:astro-ph/0105339) |
| Large Magellanic Cloud | outer isophotes: ellipticity 0.199 ± 0.008 at position angle 189.3 ± 1.4° (the photograph's fade) | van der Marel 2001, AJ 122, 1827 (arXiv:astro-ph/0105340) |
| Small Magellanic Cloud | distance 62.44 ± 0.47 (statistical) ± 0.81 (systematic) kpc, from eclipsing binaries | Graczyk et al. 2020, ApJ 904, 13 (arXiv:2010.08754) |
| Helix Nebula | distance 655 ± 13 ly, the central star's parallax | Gaia DR2 (Gaia Collaboration 2018, VizieR I/345), as quoted by the Helix Nebula's Wikipedia page |
| Tarantula Nebula, M43 | no distance of their own: placed at their parent's (the LMC, M42) | `parent:` in the registry |

The gas of a deep-sky object drawn close up (`site/js/scene/deep/gasmat.js`) is computed here, from the
same glow profiles and colours as `scene/dsoglow.js`; its noise is generated from a fixed seed. Both are
illustrations, and the card says so.

### The Helix (stage b)

The Helix's reconstruction (`site/js/scene/deep/helix.js`, its numbers in
`registry/deepsky-heroes/helix.yaml`) is computed here from facts read in each source on 2026-10-15;
no text, figure, image or model file of any of them is shipped. The sizes are the papers' arcseconds,
turned into light-years at the registry's distance (655 ly, the Gaia parallax above).

| what | the numbers | from |
|---|---|---|
| the inner disc and the outer ring | an inner disc 499″ across and about 100″ thick, tilted 23° out of the plane of the sky, near side toward position angle 288°; an outer ring (a torus) 742″ across, tilted 53°, near side toward 168°, "almost perpendicular to the inner-disk" | O'Dell, McCullough & Meixner 2004, AJ 128, 2339 (arXiv:astro-ph/0407556) |
| the alternative | the outer ring may instead be lobes perpendicular to the inner disc; the card says so | O'Dell 2005, RevMexAA (SC) (arXiv:astro-ph/0505539) |
| the interpretation | "two gas disks nearly perpendicular to each other"; the animation by NASA, ESA and A. Feild (STScI) is read, not shipped | NASA Science, Helix Nebula with annotated features; NASA, Helix Nebula (both read 2026-10-15) |
| the knots | about 23 000 (NICMOS); found 2.2′ to 6.4′ from the star; heads at least twice the Solar System, tails about 1 000 au, pointing away from the star. 500 to 1 600 are drawn on the inner rim, at those radii and sizes; their places are seeded, not catalogued, and under 2.2 px their darkness is exaggerated so they can be seen | Meixner et al. 2005, AJ 130, 1784 (arXiv:astro-ph/0509887); Matsuura et al. 2009, ApJ 700, 1067 (arXiv:0906.2870); O'Dell & Handron, STScI news release 1996-13 |
| the white dwarf | about 100 000 K (103 600 ± 5 500 K; later fits 110 000 to 120 000 K): its colour is a blackbody's | Napiwotzki 1999 and Traulsen et al. 2005, as quoted by Marshall et al. 2023, AJ (doi:10.3847/1538-3881/ac9d90, arXiv:2211.02251) |
| the light | the reconstruction's light IS the photograph the app already shows, its stars removed (`scripts/build_deep_helix.py` -> `site/images/deep/helix/helix-light.webp`, 8.6 kB, an adaptation): each ring glows with the picture's colour where it covers the sky as seen from the Sun. The inner disc's projected axis (position angle 290°, axis ratio 0.88) was measured from it too | ESO eso0907a, credit ESO, CC BY 4.0 (section 3 above): "ESO"; stars removed by Space Radar |

Under the Deep exposure the light takes the photograph's own Deep stretch (lifted and saturated:
ENHANCED, and the registry says so). Which ring each part of the picture's light belongs to, the
rings' thickness and crisp faces, and the fine radial streaks under the Film look are illustrations
shaped to the sources above. The card says its light is the photograph's and its shape the paper's,
that the knots are placed at their measured distances, and that no astronomer has reviewed it yet.

### The Large Magellanic Cloud and the Tarantula (stage c)

The LMC's 3D model (`site/js/scene/deep/lmc.js`, profile `registry/deepsky-heroes/lmc.yaml`) is built
from star counts, catalogued positions and published geometry. No image of any paper is shipped.

| what | from | licence |
|---|---|---|
| `site/data/deep/lmc-density.bin`: two maps of the LMC's stars on the sky (all members; young blue stars), counted from Gaia DR3 by `scripts/build_deep_lmc.py` (anonymous queries of the Gaia archive, 2026-10-15) | ESA/Gaia/DPAC; Gaia Collaboration, Vallenari et al. 2023, A&A 674, A1. The member cuts follow the manner of Gaia Collaboration, Luri et al. 2021, A&A 649, A7 | CC BY-NC 3.0 IGO: "Gaia data are distributed under the CC BY-NC 3.0 IGO license." (<https://www.cosmos.esa.int/web/gaia-users/license>, read 2026-10-16; commercial use: ESA's terms, <https://www.cosmos.esa.int/web/esdc/terms-and-conditions>); the derived map keeps the same licence |
| Positions of 21 H II regions (Henize 1956 numbers) and of the cluster R136 | SIMBAD (Wenger et al. 2000, A&AS 143, 9), CDS, Strasbourg, read 2026-10-15 | facts, credited |
| The disc's tilt 34.7° and line of nodes 122.5°; the scale length 1.3–1.5 kpc; the outer ellipse | van der Marel & Cioni 2001, AJ 122, 1807; van der Marel 2001, AJ 122, 1827 | facts, cited |
| The disc's thickness (the old stars' scale height from their V/σ) | van der Marel, Alves, Hardy & Suntzeff 2002, AJ 124, 2639 | facts, cited; the young stars' thickness is illustrative |
| The Tarantula's colour along our line (within 25° of the line it was taken along): its photograph, already shipped | NASA, ESA, CSA, and STScI (ESA/Webb weic2212a, the photograph's own row above) | CC BY 4.0 |
| The Tarantula's shape: R136 in a cavity, warm gas in a shell confined by molecular gas, mapped to 75 pc | Pellegrini, Baldwin & Ferland 2011, ApJ 738, 34; Pellegrini et al. 2010, ApJS 191, 160 | facts, cited; the shell's radius and width are a model |

Files derived from Gaia data keep ESA's non-commercial term and are not for commercial reuse. The map is free and shows no advertising; since November 2026 the project also sells optional paid plans (Pro, Ultra) for extras, so whether this use is covered is under review (licence review, 11 December 2026).

The stars' depths, their brightness, the dust and the Tarantula's gas in depth are a model, and the card
says so. The colours of the gas are enhanced (hydrogen-alpha pink, [O III] teal), declared in the profile.

### Andromeda and the Triangulum Galaxy (stage d)

Andromeda (M31) and the Triangulum Galaxy (M33) close up, and Andromeda off her photograph's line at any
distance, are a **model** (`site/js/scene/deep/spiral.js`): statistical points generated in the browser from
a fixed seed and the numbers in `registry/deepsky-heroes/m31.yaml` and `m33.yaml`, where each is marked
published, `assumed` or `illustrative`. No image or data file is used or copied; the facts are cited.

| what | number | source |
|---|---|---|
| M31's bulge and disc | Sersic n = 2.2 ± 0.3, Re = 1.0 ± 0.2 kpc; exponential disc, Rd = 5.3 ± 0.5 kpc | Courteau et al. 2011, ApJ 739, 20 (arXiv:1106.3564) |
| M31's ring and arms | a ring of star formation of radius about 10 kpc, offset from the nucleus and split near M32; two arms in segments | Gordon et al. 2006, ApJ 638, L87 (arXiv:astro-ph/0601314) |
| M31's inner dust ring | projected 1.5 × 1 kpc, offset about 0.5 kpc | Block et al. 2006, Nature 443, 832 (arXiv:astro-ph/0610543) |
| M31's dust rings | R = 5.6 and 15.1 kpc | Draine et al. 2014, ApJ 780, 172 (arXiv:1306.2304) |
| M31's tilt | position angle 38°, inclination 77° | de Vaucouleurs 1958, ApJ 128, 465, as later work adopts it |
| M31's rotation | the south-western half approaches (the arms trail) | Rubin & Ford 1970, ApJ 159, 379 |
| deprojected bulge | the Sersic constants b_n and p | Prugniel & Simien 1997, A&A 321, 111; Lima Neto, Gerbal & Márquez 1999, MNRAS 309, 481 |
| M31's tilt, reconciled (0076 W4-a) | the record now carries the hero's 38° and 77°, NW side near (`scripts/data/messier-overlay.yaml`); OpenNGC's 35° stays the photograph's frame | as above |
| M32's profile (0076 W4-a) | Sersic n = 1.5, Re = 27″ (about 100 pc), drawn as Sersic points; its shape on the sky is OpenNGC's ellipse, its flattening assumed | Graham 2002, ApJ 568, L13 (arXiv:astro-ph/0202307), abstract read 2026-10-20 |
| M110's profile (0076 W4-a) | illustrative: no profile of NGC 205 was read; n 1.5 as M32's, Re 0.35 of the catalogue's semi-major axis | none, said so in the profile |
| M33's tilt | inclination 56° (position angle 23° is the OpenNGC row's) | Zaritsky, Elston & Hill 1989, AJ 97, 97, as cited |
| M33's disc | K-band scale length about 1.4 kpc; a bulge contested | Regan & Vogel 1994, ApJ 434, 536, as cited |
| NGC 604's place | RA 01h 34m 32.1s, Dec +30° 47′ 01″ (ICRS) | SIMBAD (CDS), read 2026-10-14 |

The pictures of both galaxies along our line of sight stay the photographs credited in section 3 (NOIRLab
noao0001a, ESO eso1424a).

### The cosmos: the local volume and the horizon (stage e)

- **The local volume's galaxies** (`site/data/deep/localvolume.bin` and `.json`, built by
  `scripts/build_deep_localvolume.py`): the Updated Nearby Galaxy Catalog, Karachentsev I.D., Makarov
  D.I., Kaisina E.I. 2013, *Astronomical Journal* 145, 101 (American Astronomical Society), read from
  the CDS archive as VizieR catalogue J/AJ/145/101 (its ReadMe, table1 and table6) on 2026-10-14,
  pinned by SHA-256 in the build script. "This research has made use of the VizieR catalogue access
  tool, CDS, Strasbourg, France." The terms, as the VizieR licence page read that day
  (https://cds.unistra.fr/vizier-org/licences_vizier.html): the data "are free of usage in a scientific
  context", with the original authors and the publication cited, which this line does. Space Radar's
  map is free; whether the project's optional paid plans change this is under review (licence review, 11 December 2026). 800 of its 869 galaxies are drawn (the Milky Way and the 68 the map already
  draws as deep-sky records are left out); the distance ranges of rows without a published error, and
  the colours by type, are this map's (the manifest says which). The credit line:
  Nearby galaxies: the Updated Nearby Galaxy Catalog (Karachentsev, Makarov & Kaisina 2013), via VizieR, CDS
- **The cosmology** (`site/js/data/cosmology.js`): Planck Collaboration, "Planck 2018 results. VI.
  Cosmological parameters", *Astronomy & Astrophysics* 641, A6 (2020), Table 2, as Astropy's
  `Planck18` takes it. The reference values its test holds it to were computed once with Astropy
  6.0.1 (Astropy Collaboration, BSD 3-Clause) and SciPy 1.13.1 (BSD 3-Clause), offline
  (`scripts/cosmology_reference.py`, `tests/fixtures/cosmology_astropy.json`); neither ships.
- **The horizon's explanation** follows NASA, "How Big is Space? We Asked a NASA Expert: Episode 61"
  (2025-05-21, https://www.nasa.gov/science-research/astrophysics/how-big-is-space-we-asked-a-nasa-expert-episode-61/):
  "the observable universe is about 92 billion light-years across". Words only; nothing of NASA's is
  drawn.

### Orion (0076 W1-a)

The Orion Nebula's reconstruction (`site/js/scene/deep/orion.js`, its numbers in
`registry/deepsky-heroes/orion.yaml`) is computed here from facts read in each source on 2026-10-15; no text,
figure or model file of any of them is shipped. Lengths on the sky are turned into light-years at the record's
distance (1 344 ly). Its shape away from the Trapezium is **reconstructed** and the card says so.

| what | the numbers | from |
|---|---|---|
| the blister | a thin layer of ionised gas near the ionisation front on the near side of the molecular cloud OMC-1, its depth found from the H-alpha surface brightness with theta1 Ori C the only ionising star; the Bright Bar where the front turns toward us | Wen & O'Dell 1995, ApJ 438, 784; O'Dell 2001, ARA&A 39, 99 |
| theta1 Ori C before the front | about 0.2 pc (0.65 ly) in front of the main ionisation front; the concave blister, revised to the south-west (Orion-S, not drawn) | O'Dell, Henney, Abel, Ferland & Arthur 2009, AJ 137, 367 (arXiv:0810.4375) |
| the Veil | neutral gas 1 to 3 pc in front of the star, drawn at 2 pc; its closest layer 1.3 pc from it. The Dark Bay is drawn as the Veil's shadow: its optical depth is the photograph's darkness against its surroundings there (reconstructed) | Abel et al. 2004, ApJ 609, 247 (arXiv:astro-ph/0404399); Abel, Ferland & O'Dell 2019, ApJ (arXiv:1906.07779) |
| the cluster | a core radius of 0.16 to 0.21 pc, elongated north-south; ellipticity 0.30 about 10 degrees from north-south. 400 to 1 600 stars are drawn; their places and brightnesses are seeded, not catalogued | Hillenbrand & Hartmann 1998, ApJ 492, 540; Da Rio et al. 2014 (arXiv:1409.2503) |
| the Trapezium, theta2 Ori A and NU Ori | places, V magnitudes and spectral types of theta1 Ori A, B, C, D (HD 37020 to 37023), theta2 Ori A (HD 37041; its V from Hipparcos via HYG) and NU Ori (HD 37061); their depths are not measured, so they stand in theta1 Ori C's plane | SIMBAD, CDS (https://simbad.cds.unistra.fr/), read 2026-10-15; the CDS terms ask the data be cited as "CDS/SIMBAD" |
| the light | the reconstruction's light IS the photograph the app already shows, its stars removed (`scripts/build_deep_orion.py` -> `site/images/deep/orion/orion-light.webp`, an adaptation); near the Trapezium a sharper map of the same photograph, from ESO's large JPEG (16 877 x 13 107 px, downloaded for the bake and not shipped): a 13 arcmin square at 1.1" a pixel, its stars removed and its colours matched to the 640 px map (`site/images/deep/orion/orion-detail.webp`, an adaptation); the front's depth map (`site/data/deep/orion-front.bin`) is computed from the same picture and the numbers above. Under Deep the photograph's own stretch is ENHANCED | ESO eso1723a, credit ESO/G. Beccari, CC BY 4.0 (section 3 above): "ESO/G. Beccari"; stars removed and depth reconstructed by Space Radar |

### The CMB map (0076 W1-b)

- **The microwave background at the horizon** (`site/images/deep/cmb/wmap-ilc-9yr.webp`, 119 400 B,
  built by `scripts/build_deep_cmb.py`, drawn by `site/js/scene/deep/cmb.js`): the WMAP nine-year
  Internal Linear Combination map, `wmap_ilc_9yr_v5.fits` from LAMBDA
  (<https://lambda.gsfc.nasa.gov/product/wmap/dr5/ilc_map_get.html>), pinned by SHA-256; Bennett et al.
  2013, "Nine-year Wilkinson Microwave Anisotropy Probe (WMAP) observations: final maps and results",
  *ApJS* 208, 20, section 6. NASA data: "NASA content – images, audio, video, and media files used in
  the rendition of 3-dimensional models, such as texture maps and polygon data in any format –
  generally are not subject to copyright in the United States"
  (<https://www.nasa.gov/nasa-brand-center/images-and-media/>, read 2026-10-15). LAMBDA's
  acknowledgement is the one in section 3h. The credit line: **Microwave background: NASA / WMAP
  Science Team (LAMBDA)**. Measured: the temperature in each direction of our sky, smoothed to one
  degree, average and dipole removed, re-gridded to 1024 x 512 in Galactic coordinates and clipped at
  ±200 µK (0.45 % of the sky). This map's own: the colour scale. An illustration, and labelled so on
  the scene: the map painted on the sphere its light left from (`data/cosmology.js cmbLy()`), seen
  from anywhere but the Sun. Planck's sharper map was not used: ESA's page for it gives "Licence: ESA
  Standard Licence", not CC BY-SA 3.0 IGO (read 2026-10-15).

### LOLA, LROC traverses (0076 W2-a)

Release 1.2.0 stage W2-a (internal spec 0076, internal #864, #868, #917). Nothing here is stored at boot;
each piece is fetched or drawn only close to the Moon or beside the station.

**Shadows cast from the Moon's heights.** `site/js/scene/tiles.js` reads Lunar Orbiter Laser Altimeter
elevations from NASA's Solar System Treks (`LRO_LOLA_DEM_Global_128ppd_v04`, levels 0 to 5, grey PNG,
one byte a texel, the visitor's browser asking as for the map tiles of §4.16) and marches toward the Sun
in them: the shadows of crater rims, peaks and massifs at a low Sun are cast from the measured ground,
true scale. The byte was turned into metres by a fit to the 44 surveyed objects of LROC's 2016 table
(Wagner et al. 2017), 77.31 m a byte above -9101.7 m, 18.5 m rms (`registry/tilesets.yaml`). LOLA is
archived at the PDS Geosciences Node, whose FAQ says "Data sets archived in the PDS are in the public
domain" (https://pds-geosciences.wustl.edu/faq.html, read 2026-10-16). Credit, in the Sources panel while
the shadows are drawn:

> The Moon's shadows close up: cast from Lunar Orbiter Laser Altimeter heights, LOLA Science Team, NASA/GSFC, from NASA Solar System Treks

**The rover traverses of Apollo 15 and 17.** `site/js/scene/traverse.js` draws the lines the PDS Geosciences
Node (Washington University in St. Louis) serves with its Apollo Analyst's Notebook station finders, read
2026-10-16 by `scripts/build_traverses.py` into `registry/traverses/`: Apollo 15's "from Phil Stooke,
University of Western Ontario ... created by tracing tracks visible in the LROC data as well as using
surface photos and descriptions", Apollo 17's "created by tracing tracks visible in the LROC data" (the
finder pages' words). Terms: the Analyst's Notebook layers carry no separate terms; they are distributed
by the NASA PDS Geosciences Node as NASA PDS archive data, under NASA's open data policy (the Node's FAQ:
"Data sets archived in the PDS are in the public domain"). Credited as "NASA PDS Geosciences Node,
Analyst's Notebook". Credits, in the Sources panel while each is drawn:

> Apollo 15's rover traverse: traced by Phil Stooke (University of Western Ontario) from LROC images; NASA PDS Geosciences Node, Analyst's Notebook

> Apollo 17's rover traverse: traced from LROC images; NASA PDS Geosciences Node, Analyst's Notebook

**Huygens on Titan** (`registry/sites.yaml`, a coordinate, not yet drawn): 10.573 S, 192.335 W from the
Huygens Descent Trajectory Working Group's 2010 trajectory, as Atkinson, Kazeminejad and Lebreton give it
(EGU General Assembly 2015, abstract EGU2015-162-2, CC Attribution 3.0).

**The red of the station's sunrise** (`site/js/scene/shadow.js` AIR_REDDENING) is modelled, not observed:
Rayleigh scattering of a single exponential atmosphere along the grazing line to the Sun, with the
column's optical depths from Hansen and Travis (1974, Space Science Reviews 16, 527). No image is used.

<!-- 0077 W3-d: begin -->
### Mars traverses, Titan's Huygens, named lunar places, small-body shapes (0077 W3-d)

Release 1.3.0 stage W3-d (internal spec 0077, internal #864, #866, #868). Nothing here is fetched at boot.

**The traverses of Spirit and Opportunity.** `site/js/scene/traverse.js` draws, on Mars as on the Moon, the
rover lines the PDS Geosciences Node (Washington University in St. Louis) serves with its Mars Exploration
Rover Analyst's Notebooks (`MER/merApubmap` layer `merATraverse`, `MER/merBpubmap` layer `merbTraverse`),
read 2026-10-20 by `scripts/build_traverses.py` into `registry/traverses/`. Spirit's line is 7.07 km, from
Columbia Memorial Station to Home Plate and Troy; Opportunity's 45.10 km, from Eagle crater to Perseverance
Valley on the rim of Endeavour. The node does not say on the service how its lines were made, and the app does
not either. Terms: as for the Apollo lines above (the Node's FAQ: "Data sets archived in the PDS are in the
public domain"). Credits, in the Sources panel while each is drawn:

> Spirit's traverse in Gusev crater: the rover's path as the Spirit Analyst's Notebook maps it; NASA PDS Geosciences Node

> Opportunity's traverse across Meridiani Planum: the rover's path as the Opportunity Analyst's Notebook maps it; NASA PDS Geosciences Node

**Huygens on Titan** is drawn since this stage, at the coordinate above, on Titan's fixed frame (its tidal
lock), as the procedural lander the card calls "the kind of thing, not this exact one".

**The Moon's named places** (`registry/sites.yaml`, `class: feature`): Copernicus, Tycho and Shackleton at the
centres the IAU Gazetteer of Planetary Nomenclature gives (USGS Astrogeology, planetarynames.wr.usgs.gov,
read 2026-10-20), and the south pole. Numbers, no picture.

**Ryugu, Itokawa, Didymos and Dimorphos** (the small-bodies table above): each simplified by quadric error to
1 000 to 4 800 triangles by `scripts/small-body-glb.py`, in its body's own axes, and turned by the rotation
model its mission published: Ryugu by JAXA's SPICE constants (`ryugu_v10.tpc`), Itokawa by the pole and rate
in Gaskell's bundle, Didymos by the DART team's (`didymos_system_15.tpc`, NASA/NAIF and JHU/APL). Dimorphos goes
round Didymos at 1.152 km in 11.3674 h, the post-impact values of Richardson et al. 2024 (PSJ 5:182, Table 2);
where it is on that orbit is illustrative, and so is the phase of every turn. The ISAS Data Policy
(https://www.isas.jaxa.jp/en/researchers/data-policy/, read 2026-10-20) names shape models among its open data,
says they "can be used free of charge, either for commercial or non-commercial purposes. They may be copied,
forwarded or modified", asks that the origin be given as "ISAS/JAXA", and calls its terms "compatible with
Creative Commons BY 4.0". NASA's science data licence (https://science.data.nasa.gov/about/license): data "from
a NASA-led mission ... are licensed as Creative Commons Zero" (DART).
<!-- 0077 W3-d: end -->

<!-- 0079 B1: begin -->
### Small-body shapes (0079 B1, internal #1065)

**Lutetia, Steins, 67P, Donaldjohanson, Arrokoth and six radar shapes** (the small-bodies table above), each from the shape model its
mission or radar team published, in the body's own axes, by `scripts/gen_smallbody_shapes.py` (sources and URLs in
`scripts/fetch-small-body-sources.sh`; the elements of each orbit from the JPL Small-Body Database and JPL Horizons, `scripts/fetch-sbdb-rows.mjs`).

- **Rosetta's three** (67P from the SHAP5 SPC model of Gaskell and Jorda; Lutetia and Steins from the OSIRIS teams' plate models) come from NASA's
  Planetary Data System Small Bodies Node. None of the three datasets states a licence, and ESA's Planetary Science Archive states acknowledgement
  terms only ("Please acknowledge the Principal Investigator(s) as well as the ESA Planetary Science Archive", read 2026-10-29); NASA's science data
  licence covers NASA-led missions and says of the rest that it is "provided as is". They are credited with the datasets' own citations.
- **Donaldjohanson** is DLR's shape from Lucy's pictures, in NASA NAIF's Lucy SPICE bundle (CC0 by NASA policy for a NASA-led mission:
  https://science.data.nasa.gov/about/license, read 2026-10-29). **Arrokoth** is Porter's New Horizons shape and albedo map (PDS4, the same policy).
- **The radar shapes** (Toutatis, Geographos, Kleopatra, Mithra, Golevka, 1996 HW1) are NASA 3D Resources' printing models, made from the radar teams'
  shapes; public domain by NASA's media usage guidelines. Their files state no axes and an arbitrary scale, so they are not turned.
- **What is baked.** Where a model is simplified (67P, Lutetia, Donaldjohanson, Geographos) the unsimplified model's normals are baked into an
  object-space normal map inside the .glb: every normal is the source's; nothing is invented. Arrokoth keeps its published topology and its own
  texture coordinates; its albedo map is read as relative brightness and carried to the published geometric albedo 0.21 in a red hue.
- **The grey of each body** is its geometric albedo (the JPL Small-Body Database's, with its reference, in each model's registry row;
  Arrokoth's 0.21, Hofgartner et al. 2021, and 67P's 0.065, Fornasier et al. 2015, each named in its row of `registry/models.yaml`) put through one rule for the lightness, 0.5 x (albedo / 0.21)^0.55, with a hue
  of the same luminance for its spectral type: modelled, and said so on each card.
- **What is not here and why.** Halley, Gaspra, Ida with Dactyl and Mathilde (Stooke's and Thomas's PDS shape models), Hudson's and Lawrence's radar shapes
  and Apophis's are on `sbnarchive.psi.edu`, which answers every request from the build machine with a bot challenge (403, `cf-mitigated: challenge`),
  and was not worked around. Dinkinesh and Selam have no published shape file (their NAIF constants are placeholders).
<!-- 0079 B1: end -->

### The landers' and impactors' dated events (release 1.7.3)

No picture or file is added beyond the data file `site/js/data/missions-landers.js` (generated from `registry/missions-landers.yaml`). It is
numbers and one sentence per event, each written from the page named on its mission, read on 2026-11-03.

- **NASA NSSDCA** (public domain, NASA): the pages of Ranger 7, 8 and 9, Surveyor 1 to 7, Viking 1 and 2 Landers, Mars Pathfinder, Spirit,
  Opportunity, Phoenix and InSight (<https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1964-041A> and the other COSPAR ids named in the
  registry); the "Chronology of Lunar and Planetary Exploration" (<https://nssdc.gsfc.nasa.gov/planetary/chronology.html>) for launch dates the
  mission's page does not give; the "Table of Anthropogenic Impacts and Spacecraft on the Moon" for the landing days.
- **Wikipedia** (CC BY-SA 4.0): the articles on Venera 7 to 14, VEGA 1 and 2, Luna 9, 13, 16, 17, 20, 21, 23 and 24, Chang'e 3, 4, 5 and 6
  and Zhurong, for the times and sentences they give (NSSDCA's catalogue pages of the Soviet and Chinese craft did not answer on 2026-11-03).
  Each such mission names its article and the licence in the card's source link. A time worked out from a duration the article gives
  ("53 minutes after landing") is said to be about that on the card.

### Ring and spot data (0076 W2-b)

No picture or file is added: these are numbers, each typed into the code with its source beside it.

- **Uranus's and Jupiter's rings.** Radii, widths, optical depths and albedos from NASA's NSSDCA ring
  fact sheets (D. R. Williams), <https://nssdc.gsfc.nasa.gov/planetary/factsheet/uranringfact.html> and
  <https://nssdc.gsfc.nasa.gov/planetary/factsheet/jupringfact.html>, and the planets' geometric albedos
  from <https://nssdc.gsfc.nasa.gov/planetary/factsheet/uranusfact.html> and `jupiterfact.html`, read
  2026-10-16. A NASA page; NASA's media guidelines: NASA content "generally [is] not subject to copyright
  in the United States". Drawn by `scene/worlds.js` (`URANUS_RINGS`) and `scene/weather/worldweather.js` (`GIANT_RINGS`).
- **The Great Red Spot's place and drift.** The British Astronomical Association's Jupiter Section (John
  Rogers), "Jupiter in 2025/26, Report no.4" (2025 Dec. 31), reporting the JUPOS team's and Shinji
  Mizumoto's measurements: L2 = 79 on 2025 Dec. 1 and a drift of +0.8 deg/30d from March to November;
  and "Jupiter in 2024/25, Report no.7" (2026 Jan.): +1.78 deg/30d over that apparition.
  <https://britastro.org/wp-content/uploads/2025/12/Jup_2025dec_Report-no-4.pdf>, read 2026-10-16. Three
  measured numbers, cited; two short passages of the reports are quoted, with this attribution, in the
  row's comment in `registry/weather.yaml`, and none of their figures is reproduced. The ±1° on that
  L2 is assumed, not the reports'. System II's rotation,
  W = 43.3 + 870.270 d, is the IAU/IAG working group's (Davies et al. 1980, Celestial Mechanics 22, 205).
  Row `jupiter-bands` in `registry/weather.yaml`; drawn by `scene/weather/worldweather.js`.

### Plume observations (0076 W2-c)

The plumes on Io, Enceladus and Triton (`registry/plumes.yaml`, drawn by `site/js/scene/plumes.js`) are
numbers, not images: each plume's place, its height and who saw it when. No picture is copied.

- **Places**: the IAU/USGS Gazetteer of Planetary Nomenclature (planetarynames.wr.usgs.gov): Prometheus,
  Pillan Patera, Tvashtar, and Enceladus's Alexandria, Cairo, Baghdad and Damascus sulci. "USGS-authored
  or produced data and information are considered to be in the U.S. Public Domain" (usgs.gov, Copyrights
  and Credits). Pele's and Loki Patera's from Wikipedia's articles, which cite the gazetteer.
- **Heights and dates**: NASA/JPL captions PIA00703 (Galileo, Prometheus 75 km and Pillan 140 km, 28 June
  1997), PIA09359 (New Horizons, Tvashtar about 330 km, 2007), PIA07762 (Cassini, Enceladus's plume "at least
  as tall as the moon's diameter", November 2005) and the release of 28 July 2014 (101 geysers, Porco et
  al. 2014); Pele's 300 km (Voyager 1, March 1979; Strom et al. 1979, Nature); Triton's 8 km columns and
  clouds carried over 100 km (Voyager 2, August 1989; Soderblom et al. 1990, Science 250, USGS abstract)
  and their places (Hofgartner et al. 2022, arXiv:2112.04627). Facts and numbers; NASA's captions are
  "generally not subject to copyright in the United States" (NASA media usage guidelines).
- **Gravity**: GM and mean radii from JPL Solar System Dynamics, Planetary Satellite Physical Parameters.
- The grains' arcs, the stripes' straight lines, the jets' places along them, the light's stretch and
  the hot spots' brightness are ours (modelled, reconstructed or illustrative; the card says which).

### Clusters (0076 W3-a)

Star clusters drawn as stars (`scene/deep/globular.js`, internal #819 and #871), from two catalogues read through
VizieR by `scripts/build_deep_clusters.py` on 2026-10-16 into `site/data/deep/clusters.json` and
`site/data/deep/clusters.bin`. "This research has made use of the VizieR catalogue access tool, CDS, Strasbourg,
France." The terms, as the VizieR licence page read that day (<https://cds.unistra.fr/vizier-org/licences_vizier.html>):
"The data retrieved with VizieR are free of usage in a scientific context ; however, as it is the usage in
scientific publication, the original authors and publication references including the publisher have to be
explicitely cited", and tables from A&A "are free for a scientific usage". The map is free and shows no advertising; since November 2026 the project also sells optional paid plans (Pro, Ultra) for extras, so whether this use is covered is under review (licence review, 11 December 2026).

| what | from | licence |
|---|---|---|
| The 33 globular clusters' core radii, concentrations (so their tidal radii), integrated V magnitudes, metallicities, horizontal-branch ratios and magnitudes (`clusters.json`, `globulars`) | Harris W.E. 1996, AJ 112, 1487, *A Catalog of Parameters for Globular Clusters in the Milky Way*, VizieR VII/202 | VizieR's terms above; facts, cited |
| The globulars' stars: placed by King's density in space for that core and tidal radius | King I. 1962, AJ 67, 471 (eq. 27) | a published model, cited; the placing is seeded and is ours |
| 23 685 members of 36 open clusters, each with its Gaia DR3 direction, parallax, G magnitude, BP−RP colour and membership probability (`clusters.bin`; kept: probability at least 0.5, inside the tidal radius; less the stars the map's own catalogue draws) | Hunt E.L. & Reffert S. 2023, A&A 673, A114, *Improving the open cluster census. II.*, VizieR J/A+A/673/A114; the measurements are ESA/Gaia/DPAC's, Gaia Collaboration, Vallenari et al. 2023, A&A 674, A1 | VizieR's terms above, and Gaia's: "Gaia data are distributed under the CC BY-NC 3.0 IGO license." (<https://www.cosmos.esa.int/web/gaia-users/license>, read 2026-10-16); the derived file keeps ESA's non-commercial term |
| The members' absolute magnitudes and colours less the clusters' extinction: A_G = 0.789 A_V, E(BP−RP) = 0.413 A_V | Wang S. & Chen X. 2019, ApJ 877, 116 | facts, cited |
| Gaia DR3's global parallax offset, −0.017 mas | Lindegren L. et al. 2021, A&A 649, A4 | facts, cited |

The Sun's neighbourhood in dust (internal #423; `scene/deep/localdust.js`, `scripts/build_deep_localdust.py`, read 2026-11-17
into `site/data/deep/localdust.json` and `.bin`): Edenhofer G., Zucker C., Frank P., Saydjari A.K., Speagle J.S.,
Finkbeiner D. & Ensslin T. 2024, A&A 685, A82, *A parsec-scale Galactic 3D dust map out to 1.25 kpc from the Sun*,
Zenodo [10.5281/zenodo.8187943](https://doi.org/10.5281/zenodo.8187943), licence CC BY 4.0 (the record's metadata, read
that day); it is built from Gaia DR3 (CC BY-NC 3.0 IGO, ESA) and 2MASS, so the file keeps the non-commercial term. The posterior
mean of the dust's extinction density within 640 pc of the Sun, in 8 pc cells, is sampled into 40 000 points in proportion to
the density. Measured: where the dust is and how dense; modelled: the points, a random sample (not grains, not a mass);
illustrative: the colour and brightness. The Local Bubble's shell, 170 pc on average: O'Neill T.J., Zucker C., Goodman A.A.
& Edenhofer G. 2024, ApJ 973, 138, *The Local Bubble is a Local Chimney* (arXiv:2403.04961).

Real members of twelve globulars (internal #417, #425; `scripts/build_globular_members.py`, read 2026-11-17 into
`site/data/deep/globular-members.json` and `.bin`): Vasiliev E. & Baumgardt H. 2021, MNRAS 505, 5978, *Gaia EDR3 view
on Galactic globular clusters*, the catalogue of stars with membership probabilities, Zenodo
[10.5281/zenodo.4891252](https://doi.org/10.5281/zenodo.4891252), licence CC BY 4.0 (the record's metadata, read that
day). The stars are Gaia EDR3 measurements, so the file keeps ESA's CC BY-NC 3.0 IGO term like `clusters.bin`. For M2, M3,
M4, M5, M10, M13, M15, M22, M92, 47 Tucanae, NGC 6397 and Omega Centauri the 3 000 brightest members (probability at
least 0.5, a quality flag of the catalogue, inside Harris's tidal radius) are drawn at their measured places on the sky,
with their G magnitude and BP-RP colour. Their depth along the line of sight is not measured (a parallax at 10 kpc is
smaller than its error): it is drawn from King's profile at each star's projected radius with Harris's core radius and
concentration, seeded by the Gaia source id. Their absolute magnitudes use the map's distance and Harris's E(B-V)
(A_G = 0.789 A_V, A_V = 3.1 E(B-V)); the colour is the same linear fit as the open clusters'. Gaia cannot separate the
crowded centre, so the centre is missing stars; the card says so and the glow stands for them. The other 21 globulars
stay a model.

What is measured and what is not. A globular's core and tidal radius are Harris's; its stars are a model of its
kind, not its own stars: their number, brightness and colour follow a luminosity function and an illustrative
colour scale that are ours (the card says so), and their light is shared with the glow so the two together
are the cluster's MVt. An open cluster's members are Gaia's: their directions are measured; their depth is their
own parallax where it is good to a quarter of the cluster's half-member radius (the Hyades' nearly all, the
Pleiades' brightest), otherwise modelled as a Plummer sphere of the cluster's measured half-member radius; the
cluster stands at the map's distance for it. The conversion of BP−RP into the app's B−V colours is this map's
linear fit (B−V = 0.82 (BP−RP)0 − 0.06), not a published relation. A faint open-cluster member is drawn at least 2.2 px wide (a floor for legibility, not
its brightness), and the cluster's haze steps back only by the light its Gaia members carry. Both kinds are drawn to apparent magnitude 10 from
the camera, as a camera's exposure shows a cluster (6.5 under the Eye exposure), deeper than the map's other stars.
Not yet reviewed by an astronomer.

<!-- 0079 a2: begin -->
### Every known deep-sky object (0079 A2)

Release 1.5.0 stage A2 (internal #1060; `scene/deep/catalogue.js`). `scripts/build_deep_catalogue.py` reads five open
catalogues on 2026-10-28, pins each file by SHA-256 and bakes `site/data/deep/catalogue.{bin,json}` and
`site/data/deep/catalogue-oc.{bin,json}`; the page fetches them the first time a rung of the ladder is entered, never at boot.
Deep-sky catalogue: OpenNGC (Mattia Verga, CC BY-SA 4.0), Harris (1996, 2010 edition), Green (2024 October version), the Caldwell numbers from Wikipedia (CC BY-SA 4.0).
Open clusters: Hunt & Reffert 2023 from Gaia DR3 (ESA/Gaia/DPAC, CC BY-NC 3.0 IGO), via VizieR, CDS.

| what | from | licence, as read 2026-10-28 |
|---|---|---|
| 13 037 NGC and IC objects (of OpenNGC's 13 372; the other 335 the map already draws): position, type, size, position angle, magnitude, Hubble type, parallax, redshift, common names (`catalogue.bin`) | OpenNGC, `NGC.csv` and `addendum.csv`, Mattia Verga, <https://github.com/mattiaverga/OpenNGC> | CC BY-SA 4.0: "OpenNGC is released under CC-BY-SA-4.0 license" (README). The two catalogue files are derivatives and are offered under it |
| The Caldwell 109: which object is Caldwell n | OpenNGC's Identifiers, checked and completed from Wikipedia's *Caldwell catalogue* list, <https://en.wikipedia.org/wiki/Caldwell_catalogue> | CC BY-SA 4.0: "Text is available under the Creative Commons Attribution-ShareAlike 4.0 License"; a numbering is a fact |
| The 157 globular clusters of the Milky Way: position and distance from the Sun (46 are rows of their own; the others are OpenNGC's with Harris's distance, or records the map has) | Harris W.E. 1996, AJ 112, 1487 (2010 edition), <https://physwww.mcmaster.ca/~harris/mwgc.dat> | "THE DATA IN THIS CATALOG ARE SUPPLIED FREE OF CHARGE TO ALL USERS. ANY THIRD PARTY WHO SUPPLIES THIS CATALOG IN TURN TO OTHER USERS MUST REFER TO THE ORIGINAL SOURCE, WHICH IS THIS WEBSITE, AND MUST DO SO WITHOUT CHARGE OF ANY FEE." Cited as "Harris 1996 (2010 edition)" |
| 310 supernova remnants: position, size, type, 1 GHz flux and spectral index (295 are rows of their own; 15 are OpenNGC's or the map's) | Green D.A. 2025, J. Astrophys. Astron. 46, 14 (arXiv:2411.03367); the 2024 October version, <https://www.mrao.cam.ac.uk/surveys/snrs/> | Published openly: "Please cite the following paper for the summary data from this catalogue". "Copyright D. A. Green 2024/2025", no licence text; also VizieR VII/297. Facts only, cited on every card |
| 6 157 open clusters Gaia DR3 found that nothing else lists, and the Gaia distance of 389 that OpenNGC lists (`catalogue-oc.bin`) | Hunt E.L. & Reffert S. 2023, A&A 673, A114, *Improving the open cluster census. II.*, VizieR J/A+A/673/A114, from Gaia DR3 (ESA/Gaia/DPAC) | ESA: "Gaia data are distributed under the CC BY-NC 3.0 IGO license." (<https://www.cosmos.esa.int/web/gaia-users/license>, read 2026-10-16). VizieR: free of usage in a scientific context, authors cited. This file is a non-commercial derivative; the map is free, and the project's optional paid plans put this use under review (licence review, 11 December 2026). The release brief named "CC BY-SA 3.0 IGO"; ESA's page says BY-NC, and the repository follows the page |

**What is not here.** HASH (the Hong Kong / AAO / Strasbourg planetary-nebula database, <https://hashpn.space/>) is not used: its front page says "The access to the database is password protected - please register first" and gives no licence for reuse, so nobody made an account for this build. The planetary nebulae are OpenNGC's 130 (115 rows of the file; the rest are the map's own). A list of about 3 900 would need a catalogue with an open licence (the Strasbourg-ESO and Frew et al. tables on VizieR are the candidates; CDS was not reachable on the build day).

**What is measured, modelled and illustrative.** The position, type, size and magnitude of an object are its catalogue's (measured). An object that lies inside the outline of a galaxy or a nebula the map already draws (389 of them: the Magellanic Clouds' clusters and nebulae, M33's, the Rosette's) and has no distance of its own takes its parent's, with the parent's range: its membership is assumed from the position and its card says so. A galaxy's distance is its redshift (OpenNGC, from NED) turned into a comoving distance by the map's one cosmology (`data/cosmology.js`, Planck 2018): modelled, with a range for a peculiar velocity of 300 km/s; under 3 000 km/s the velocity says little about the distance and the object is drawn as inferred. A star's, cluster's or nebula's parallax is OpenNGC's, with an assumed range; Harris's and Hunt & Reffert's distances are theirs. An object that no catalogue gave a distance is drawn at a point in the range where the measured distances of its kind in these files lie (their middle 68 %, which is its range), the point fixed by its name so they do not stack on one sphere round the Sun, fainter and larger and grey-blue, and its card says "not measured" and gives the range. The symbol for each class and its colour are illustrative: a mark of the kind, not a picture of the object.
<!-- 0079 a2: end -->

### The Ring (0076 W3-b)

The Ring Nebula's reconstruction (`site/js/scene/deep/ring.js`, its numbers in
`registry/deepsky-heroes/m57.yaml`, the shared part in `site/js/scene/deep/shellneb.js`) is computed here from
facts read in each source on 2026-10-16; no text, figure, image or model file of any of them is shipped. The
sizes are the papers' arcseconds, turned into light-years at the record's distance (2 569 ly, below).

| what | the numbers | from |
|---|---|---|
| the main ring | an irregular, ionisation-bounded disc "lying almost in the plane of the sky", bounded at about 44″ along its apparent major axis (PA 60°) and 30″ along the minor; the major axis tilted 13.5°, its NE end near (the SW tip redshifted); a central cavity. Its thickness (drawn 28″) and the cavity's edge (half its radii, read from the photograph) are illustrations | O'Dell, Ferland, Henney & Peimbert 2013, AJ 145, 92 (arXiv:1301.6636), sections II.1, III.3, IV |
| the lobes | "a pair of extended Lobes pointed almost at the observer" through the cavity; the paper has "no evidence about the form of the Lobes": drawn as one soft spheroid 59″ long each way (the semi-polar axis of the earlier model), an illustration | O'Dell et al. 2013, section IV; O'Dell, Sabbadin & Henney 2007, AJ 134, 1679 |
| the interpretation | "shaped like a distorted doughnut", with "a rugby ball slotted into the doughnut's central gap": read, not shipped | ESA/Hubble heic1310 (2013-05-23, read 2026-10-16) |
| the inner halo | loops "almost all of them within 65″" of the star: drawn as a soft spherical shell from 44″ to 62″ (where the photograph's light ends), an illustration. The outer halo (115″) and the ten arcs Webb found are not drawn | O'Dell et al. 2013, sections I and III.4; Wesson et al. 2024, MNRAS (arXiv:2308.09027) |
| the knots | dark knots of about 0.2″ (150 au) near the ionisation boundaries; "some 20 000 dense globules". 150 to 1 000 are drawn in the outer part of the ring at that size; their places are seeded, not catalogued, their 300 au tails are an illustration, and under 2.2 px their darkness is exaggerated so they can be seen | O'Dell et al. 2013, section II.2; Wesson et al. 2024, MNRAS, CC BY 4.0 |
| the white dwarf | about 135 000 K (published fits 101 000 to 162 000 K): its colour is a blackbody's | Sahai et al. 2025, ApJ 985 (arXiv:2504.01188) |
| the distance | 2 569 ly (2 483 to 2 661): the inverse of the central star's parallax, 1.2696 ± 0.0438 mas, Gaia DR3 source_id 2090486618786534784 (no zero-point correction). It replaces the Messier table's 2 700 ly for the record (`scripts/data/messier-overlay.yaml`) | Gaia DR3, ESA/Gaia/DPAC; Gaia Collaboration, Vallenari et al. 2023, A&A 674, A1; read through VizieR I/355/gaiadr3 (CDS) on 2026-10-17. CC BY-NC 3.0 IGO: "Gaia data are distributed under the CC BY-NC 3.0 IGO license." (<https://www.cosmos.esa.int/web/gaia-users/license>) |
| the light | the reconstruction's light IS the photograph the app already shows, its stars removed (`scripts/build_deep_ring.py` -> `site/images/deep/ring/ring-light.webp`, 11.5 kB, an adaptation): each sky point's light is spread along our line through the ring, the lobes and the halo. The ring's projected axis (PA 62°, ratio 0.78) was measured from it too | ESA/Hubble heic1310a, NASA, ESA, and C. Robert O'Dell (Vanderbilt University), CC BY 4.0 (section 3 above); stars removed by Space Radar |

The photograph's colours are NARROWBAND (helium, oxygen, hydrogen, nitrogen and sulphur filters given colours by
ESA/Hubble), so under every look the light is ENHANCED, and the registry says so; Deep lifts it further. Which
layer each part of the picture's light belongs to, the layers' soft forms and their self-absorption are
illustrations shaped to the sources above. The card says its light is the photograph's and its shape the paper's,
that its thickness and the lobes' form are not measured, and that no astronomer has reviewed it yet.

### Remnants and dust (0076 W3-c)

The remnants' shells (`site/js/scene/deep/remnant.js`) and the dust sheets (`site/js/scene/deep/dustsheet.js`), their
numbers in `registry/deepsky-heroes/{crab,veil,horsehead,coalsack,m78,iris}.yaml`, are computed here from facts read in
each source on 2026-10-17; no text, figure or model file of any of them is shipped. Lengths on the sky are turned into
light-years at each record's distance. Each shape in depth is **reconstructed** and each card says so; the dust only
absorbs (a multiply blend in its own material) and reddens by the extinction law below.

| what | the numbers | from |
|---|---|---|
| the Crab's outline and filaments | no line-emitting gas beyond 2 pc along the pulsar's axis and none within 0.5 pc of the centre; a "heart-shaped" volume symmetrical about the plane of the pulsar's torus, pinched round that plane, its two fast lobes 120 degrees apart and the south-east one 1.3 times out of the fitted ellipsoid; the filaments a honeycomb, cells about pi/10 across in the lobes and larger with thicker walls deeper in (310 000 SITELLE spectra, uniform expansion). Drawn as a cage of that scale on that outline: each filament's place is modelled (scene/deep/crab.js, 2026-11-16) | Martin, Milisavljevic & Drissen 2021, MNRAS 502, 1864 (arXiv:2101.02709) |
| the Crab's pulsar wind | two X-ray rings fitted to Chandra's picture: radii 15.6 and 41.33 arcsec, the axis at position angle 124.0 and 126.31 degrees, 61.3 and 63.03 degrees from the line of sight, the flow at 0.49 and 0.55 of light's speed, brightened toward the viewer by (1 - n.beta)^-(1 + 1.5); the jets' length and speed are modelled, and the south-east end of the axis is taken as the nearer | Ng & Romani 2004, ApJ 601, 479 (arXiv:astro-ph/0310155); Ng & Romani 2008, ApJ 673, 411 (arXiv:0710.4168); the inner ring's size checked against NASA/CXC's "about one light year across" (chandra.si.edu/deadstar/crab.html) |
| the Crab's growth | 1.160(15) thousandths a year; run back in straight lines the motions meet about 1130, later than the supernova of 1054 because the pulsar's wind has pushed the gas; drawn on the app's clock as a power law from 1054 with that rate today (modelled) | Nugent 1998 and Stephenson & Green 2002, as Martin, Milisavljevic & Drissen 2021 quote them |
| the Cygnus Loop (the Veil) | 735 +/- 25 pc; a main shell 2.85 degrees (37 pc) across, fairly spherical; its centre SIMBAD's | Fesen, Weil, Cisneros, Blair & Raymond 2018, MNRAS 481, 1786 (arXiv:1809.01713); SIMBAD, CDS |
| the Horsehead | in silhouette against the glowing gas of IC 434, lit from behind by sigma Ori 3.5 pc away in projection; the edge seen nearly edge on | Abergel et al. 2024, A&A (arXiv:2404.15816); Habart et al. 2005, A&A (arXiv:astro-ph/0501536) |
| the Coalsack | between Galactic longitudes 300 and 305 degrees (the record sits at their middle on the plane); the near cloud at 100 to 200 pc; a second cloud about 3.1 kpc away in the north-east (drawn here at the near distance); extinction above 6 and up to 10 magnitudes in a few places. Its outline: the one dark region of the Milky Way map the app draws, 446 by 237 arcminutes at position angle 47 (measured by scripts/build_deep_sheets.py) | Beuther et al. 2011, A&A 533, A17 (arXiv:1107.2298); NASA SVS Deep Star Maps 2020 (Gaia DR2) |
| M78's and the Iris's stars | HD 38563 (B2II-III, V 10.81) and HD 200775 (B2Ve, V 7.43): places, magnitudes, types; their depths are not measured | SIMBAD, CDS (https://simbad.cds.unistra.fr/), read 2026-10-17, cited as "CDS/SIMBAD" |
| the Iris's cavity | HD 200775 in a cavity largely devoid of molecular gas | Gerin, Phillips, Keene, Betz et al. 1998 (arXiv:astro-ph/9802116) |
| the extinction law | A(lambda) / A(V) at 0.61, 0.55 and 0.45 um for R_V = 3.1 (the stars behind the dust reddened) | Cardelli, Clayton & Mathis 1989, ApJ 345, 245 |
| the phase function | Henyey-Greenstein with g = 0.6 (modelled): a reflection nebula seen from another side | Henyey & Greenstein 1941, ApJ 93, 70; g as Sujatha, Murthy, Shalima & Henry 2007, ApJ 665, 363 measured it near the Coalsack (0.61 +/- 0.07, far ultraviolet) |
| the light and the darkness | the remnants' light IS the photograph the app already shows, its stars removed; the Horsehead's darkness and the glow behind it are read from its photograph; the Coalsack's darkness from the Milky Way map the app draws, against the Milky Way at the same galactic latitude; M78's and the Iris's light from NOIRLab's photographs (B, V, R and H-alpha; their 1280 px renditions, downloaded for the bake and not shipped; placed by a 2MASS solve, CDS hips2fits, as section 3g's photographs). All by `scripts/build_deep_sheets.py` into `site/images/deep/sheets/` (adaptations). Under Deep the photographs' own stretch is ENHANCED; the Crab's, the Veil's and the Horsehead's colours are FALSE COLOUR (narrow filters) | heic0515a: "NASA, ESA and Allison Loll/Jeff Hester (Arizona State University). Acknowledgement: Davide De Martin (ESA/Hubble)", CC BY 4.0; noao1209a: "T.A. Rector (University of Alaska Anchorage) and WIYN/NOIRLab/NSF/AURA", CC BY 4.0; noao0126a: "T.A.Rector (NOIRLab/NSF/AURA) and Hubble Heritage Team (STScI/AURA/NASA)", CC BY 4.0; noao-m78 and noao-ngc7023: "T. A. Rector/University of Alaska Anchorage, H. Schweiker/WIYN and NOIRLab/NSF/AURA", CC BY 4.0; the Milky Way map: "NASA/Goddard Space Flight Center Scientific Visualization Studio. Gaia DR2: ESA/Gaia/DPAC." (section 2's 4k map); stars removed, darkness read and depth reconstructed by Space Radar |

### Galaxy clusters and quasars (0076 W4-b)

Four clusters of galaxies and two quasars (`site/js/scene/deep/galclusters.js`, internal #784), their numbers read on
2026-10-20 by `scripts/build_deep_galclusters.py` into `site/data/deep/galclusters.json` and `site/data/deep/galclusters.bin`;
the hand-kept facts and every page read are in `registry/galaxy-clusters.yaml`. "This research has made use of the VizieR
catalogue access tool, CDS, Strasbourg, France." VizieR's terms, as its licence page read that day
(<https://cds.unistra.fr/vizier-org/licences_vizier.html>): "The data retrieved with VizieR are free of usage in a scientific
context ; however, as it is the usage in scientific publication, the original authors and publication references including the
publisher have to be explicitely cited". SDSS, as <https://www.sdss.org/collaboration/> read that day: "All SDSS data released
in our public data releases are considered in the public domain." Funding for the Sloan Digital Sky Survey is acknowledged at
<https://www.sdss.org/collaboration/citing-sdss/>; a link back to <https://www.sdss.org/> is given as the courtesy it asks.

| what | from | licence |
|---|---|---|
| Virgo's 1 012 members (position, SDSS g and r magnitudes, half-light radius, redshift), those its infall model calls members and the map does not already draw as a record | Kim S. and others 2014, ApJS 215, 22, *The Extended Virgo Cluster Catalog*, VizieR J/ApJS/215/22 | VizieR's terms above; facts, cited |
| The distances of 71 of them, found one by one from surface brightness fluctuations; the cluster's mean 16.5 Mpc, its rms scatter 0.6 Mpc, the W' cloud near 23 Mpc | Mei S. and others 2007, ApJ 655, 144, *The ACS Virgo Cluster Survey. XIII.*, VizieR J/ApJ/655/144 (arXiv:astro-ph/0702510) | VizieR's terms above; facts, cited |
| Coma's 1 826 members (position, redshift, r magnitude) | Kang W. and others 2025, ApJS 278, 51, *Spectroscopic redshift survey of the Coma cluster*, VizieR J/ApJS/278/51 | VizieR's terms above; facts, cited |
| Perseus's 418 members (position, redshift, r magnitude) | Kang W. and others 2024, ApJS 272, 22, *Galaxies with redshifts in the vicinity of A426*, VizieR J/ApJS/272/22 | VizieR's terms above; facts, cited |
| Coma's and Perseus's half-light radii (petroR50_r), g and r model magnitudes and extinction, by SDSS object id | SDSS DR17, <https://skyserver.sdss.org/dr17/> | public domain (the sentence above) |
| Fornax's 340 likely members (position, B_T magnitude, effective radius) and its mean SBF distance 20.0 Mpc, its rms scatter 0.49 Mpc | Ferguson H.C. 1989, AJ 98, 367, VizieR VII/180; Blakeslee J.P. and others 2009, ApJ 694, 556, *The ACS Fornax Cluster Survey. V.* (arXiv:0901.1138) | VizieR's terms above; facts, cited |
| 3C 273 and 3C 279: position, redshift and apparent magnitude (NED's, as the pages print them); 3C 273's host, an E4 of apparent size 29 arcseconds and magnitude 16 (Bahcall and others 1997, ApJ 479, 642), its mass 886 million Suns; the spectroastrometric distance in its note (Wang and others 2020, Nature Astronomy 4, 517) | Wikipedia, *3C 273* and *3C 279*, infoboxes, read 2026-10-20 (`registry/exotics.yaml`) | Wikipedia's text is CC BY-SA 4.0 and none of it is reproduced: figures only |
| The comoving distance of a redshift | `site/js/data/cosmology.js`, Planck 2018 (Planck Collaboration, A&A 641, A6, 2020) | facts, cited |

What is measured and what is not. A member's direction is the catalogue's. Its distance is its own where surface brightness
fluctuations measured one (71 Virgo galaxies) and its cluster's otherwise, by the cluster's method: SBF for Virgo and Fornax, the
members' mean redshift carried to a comoving distance for Coma and Perseus. Its depth inside the cluster, when it has no distance
of its own, is **modelled**: an offset along the line of sight drawn, seeded by its catalogue id, from the cluster's published rms
scatter (Virgo, Fornax) or from the spread of its members across the sky (Coma, Perseus: a cluster is round, an assumption), cut at
2.5 sigma, so that a cluster seen from the side is a swarm and not one thin sheet. Its size is the catalogue's half-light radius at
that distance, drawn as one round, centrally peaked shape (flattening and tilt are not drawn): an illustration. Its light is its
catalogue magnitude, an exposure and not photometry. The quasars are bright points at their comoving distance; 3C 273's host is a
faint round shape at the angular size its source gives; 3C 279 has none because the source gives no size.

<!-- 0077 W2-e: begin -->
### Carina (0077 W2-e)

The Carina Nebula's reconstruction (`site/js/scene/deep/carina.js`, its numbers in `registry/deepsky-heroes/carina.yaml`)
is computed here from facts read in each source on 2026-10-20; no text, figure or model file of any of them is shipped.
Lengths on the sky are turned into light-years at the record's distance (2.35 kpc, 7 665 ly). Its shape is
**reconstructed** and the card says so.

| what | the numbers | from |
|---|---|---|
| the bipolar cavity | on the largest scale one coherent bipolar nebula, its axis perpendicular to the Galactic plane, lobes about 40 pc across; the cavities north and south of Trumpler 14 and 16 its two halves. Drawn as the far walls of two lobes along Galactic north (position angle 27.8 degrees here); the lobes' sizes, centres and depths are read from the photograph and are illustrative | Smith, Egan, Carey, Price, Morse & Price 2000, ApJ 532, L145; Smith & Brooks 2008, Handbook of Star Forming Regions II (arXiv:0809.5081); Rebolledo et al. 2017, MNRAS 472, 1685 (arXiv:1708.02864) |
| the dust lane and the Keyhole | the V-shaped lane is dust mixed with molecular gas in front of the glowing gas, the nebula's highest column on our line; the Keyhole's dark clumps cool foreground clumps. Drawn 20 ly in front of the clusters (not measured); its optical depth is the photograph's darkness along the lane (reconstructed) | Smith & Brooks 2008 (arXiv:0809.5081), after Brooks et al. 2000 |
| the distance | 2 350 +/- 50 pc from the Homunculus's expansion parallax; Gaia EDR3's parallaxes of the clusters' OB stars and X-ray selected members agree within about 2 % (2.36 and 2.34 kpc) | Smith 2006, ApJ 644, 1151; Göppl & Preibisch 2022, A&A 660, A11 (arXiv:2201.09097) |
| Trumpler 14 | a King core radius of 0.17 arcmin and a halo out to about 5 arcmin; 2 000 members drawn as a seeded sample (model), as is Trumpler 16 (its size illustrative) | Ascenso et al. 2007, A&A 476, 199 |
| Eta Carinae and the O stars | places, V magnitudes and spectral types of Eta Carinae, HD 93129A, HD 93128, HD 93160, HD 93161, HD 93250, WR 25, HD 93205, HD 93204, HD 303308, CPD-59 2600, HD 93130, HD 93403, QZ Car and WR 24; Eta Carinae's V 4.2 is the app's own record (it is variable and brightening: Damineli et al. 2019, MNRAS 484, 1325); their depths are not measured, so they stand in one plane | SIMBAD, CDS (https://simbad.cds.unistra.fr/), read 2026-10-20; the CDS terms ask the data be cited as "CDS/SIMBAD" |
| the light | the reconstruction's light IS the photograph the app already shows, its stars removed (`scripts/build_deep_carina.py` -> `site/images/deep/carina/carina-light.webp`, an adaptation); round Eta Carinae and Trumpler 14 a sharper map of the same photograph from ESO's publication JPEG (3 727 x 4 000 px, downloaded for the bake and not shipped): a 20 arcmin square, its stars removed and its colours matched to the 640 px map (`carina-detail.webp`, an adaptation); the wall's depth map (`site/data/deep/carina-front.bin`) is computed from the same picture and the numbers above. Under Deep the photograph's own stretch is ENHANCED | ESO eso1250a, credit "ESO. Acknowledgement: VPHAS+ Consortium/Cambridge Astronomical Survey Unit", CC BY 4.0 (section 3 above); stars removed and depth reconstructed by Space Radar |

### The SMC and the Magellanic Stream (0077 W2-e)

The Small Magellanic Cloud's model (`site/js/scene/deep/smc.js`) and the Magellanic Bridge and Stream
(`site/js/scene/deep/magellanic.js`), their numbers in `registry/deepsky-heroes/smc.yaml`, read on 2026-10-20. What is
measured: where the stars are on the sky, the depth trends below, the hydrogen's column on the sky, the light (the
photograph). What is a **model**: each drawn star's depth and brightness, the populations' thickness, and the Stream's
distance beyond its root. The card says so.

| what | from | licence |
|---|---|---|
| Two maps of the SMC's stars on the sky (all members; young blue stars), 128 x 128 bins of 0.075 degrees, counted from Gaia DR3 by `scripts/build_deep_smc.py` (`site/data/deep/smc-density.bin`, 65 536 B); the SMC's proper motion from Luri et al. 2021 | Gaia Collaboration, Vallenari et al. 2023, A&A 674, A1; Gaia Collaboration, Luri et al. 2021, A&A 649, A7 | ESA/Gaia/DPAC, CC BY-NC 3.0 IGO (https://www.cosmos.esa.int/web/gaia-users/license: "Gaia data are distributed under the CC BY-NC 3.0 IGO license."); the bin is a derived work and keeps that term |
| The young stars stretched along our line: the Cepheids "heavily elongated for more than 25-30 kpc approximately in the east/north-east towards south-west direction"; the eastern side up to 20 kpc nearer than the western; an extended ellipsoid, its northern part nearer | Ripepi et al. 2017, MNRAS 472, 808 (arXiv:1707.04500); Scowcroft et al. 2016, ApJ 816, 49 (arXiv:1502.06995); Jacyszyn-Dobrzeniecka et al. 2016, AcA 66, 149 (arXiv:1602.09141) | facts, cited |
| The old stars near a plane, inclination 35-48 degrees and position angle 170-186 degrees (drawn at 41 and 178), with a second group up to 10 kpc behind on the east (not drawn) | Tatton et al. 2021, MNRAS (arXiv:2012.12288) | facts, cited |
| The Magellanic Bridge and Stream: the HI4PI survey's high-velocity H I column density in Magellanic coordinates (`hi4pi-hvc-nhi-mag-car.fits.gz`, 7.9 MB, downloaded for the bake and not shipped), cropped and resampled by `scripts/build_deep_magellanic.py` (`site/images/deep/magellanic/hi-column.webp`, an adaptation). Drawn in **false colour**: hydrogen at 21 cm, which no eye or camera sees. Its distance along our line is a **model**: the Bridge between the Clouds' measured distances, the Stream from the SMC's to 100 kpc at its far end ("the only solid distance constraint on the Stream is that one end is anchored to the Magellanic Clouds"; models put the far end 80 to 150 kpc away) | Westmeier 2018, MNRAS 474, 289 (arXiv:1712.00909); HI4PI Collaboration, Ben Bekhti et al. 2016, A&A 594, A116; served by NASA's LAMBDA (https://lambda.gsfc.nasa.gov/product/foreground/fg_hi4pi_hvhi_info.html); Magellanic coordinates: Nidever, Majewski & Butler Burton 2008, ApJ 679, 432; the distance: Fox et al. 2019 (arXiv:1903.04831) | LAMBDA's page states no licence of its own and asks for the paper to be cited; HI4PI's data are distributed by CDS, whose VizieR terms read that day (https://cds.unistra.fr/vizier-org/licences_vizier.html): "free of usage in a scientific context ; however, ... the original authors and publication references including the publisher have to be explicitely cited". Cited as both ask; the map is free, and the project's optional paid plans put this use under review (licence review, 11 December 2026) |
| The light where the SMC's photograph covers it: the photograph with its stars taken out (its pink H II regions kept) and 47 Tucanae and NGC 362, Milky Way globulars in front of it, filled from round them (`scripts/build_deep_smc.py --light` -> `site/images/deep/smc/smc-light.webp`, an adaptation) | NOIRLab noirlab2030b, credit "CTIO/NOIRLab/NSF/AURA/SMASH/D. Nidever (Montana State University)..." (section 3 above) | CC BY 4.0; stars removed by Space Radar |
<!-- 0077 W2-e: end -->
<!-- 0078 r14-neb-a: begin -->
### Emission nebulae (0078 r14-neb-a)

Eight emission nebulae drawn as walls of glowing gas, dust in front of them and stars among them, with no photograph
drawn flat (`site/js/scene/deep/emission.js`, one builder; their numbers in `registry/deepsky-heroes/m8.yaml`, `m20.yaml`,
`m16.yaml`, `m17.yaml`, `rosette.yaml`, `california.yaml`, `north-america.yaml` and `cats-paw.yaml`, each with its
source). Facts read on 2026-10-26 in the papers' abstracts (arXiv) and in SIMBAD's tables; no text, figure or data file of
any of them is shipped. Lengths on the sky are turned into light-years at each record's distance. Each shape is
**reconstructed** (the California's depth is an illustration: nothing measures it) and the card says so, and that no
astronomer has reviewed it yet (internal #785).

| what | the numbers | from |
|---|---|---|
| the Lagoon (M8) | an H II region about 1.3 kpc away with the cluster NGC 6530; the glowing gas on the near face of its molecular cloud, the cluster in front of the cloud. Drawn as a blister (a bowl behind 9 Sagittarii and Herschel 36, its depth illustrative), the dark lane and the globules as dust 8 ly in front (not measured) | Tothill et al. 2008, Handbook of Star Forming Regions II (arXiv:0809.3380) |
| the Trifid (M20) | a young H II region round HD 164492 with dense cores just behind its ionisation front and dust lanes in silhouette. Drawn as a bubble, its far half and its near cap (35 % of the light), the blue scattered light on the cloud behind; depths illustrative | Lefloch & Cernicharo 2000, ApJ (arXiv:astro-ph/0007346); Lefloch et al. 2008 (arXiv:0809.2023) |
| the Eagle (M16) and the Pillars | the Pillars' tips ionised and photo-evaporated by NGC 6611's massive stars, seen against the glow; a sketch of their 3D geometry round the cluster. Drawn as the cavity's far wall behind the cluster and the Pillars as dust in front (their depths not measured) | Hester et al. 1996, AJ 111, 2349; McLeod et al. 2015, MNRAS 450, 1057 (arXiv:1504.03323) |
| the Omega (M17) | an obscured ionisation front nearly edge-on in its south-western part, against the molecular cloud M17 SW. Drawn as a blister rising into the bright bar; depth illustrative | Pellegrini et al. 2007, ApJ 658, 1119 (arXiv:astro-ph/0611808) |
| the Rosette | an evacuated central cavity blown by NGC 2244's winds; its structure reproduced by a massive star's wind in a thin sheet-like cloud, at an inclination. Drawn as a shell flattened along our line, its far face and near face (45 % of the light); depths illustrative | Wareing et al. 2018, MNRAS 475, 3598 (arXiv:1802.04828) |
| the California | ionised by Xi Persei; its depth not measured: a shallow trough, illustrative | SIMBAD |
| the North America and the Pelican | one H II region ionised by the Bajamar Star near its geometric centre; the dark cloud LDN 935 in front. Drawn as a broad bowl round the star, the dark cloud as dust 14 ly in front (not measured) | Kuhn & Hillenbrand 2020, Research Notes of the AAS (arXiv:2012.05074); Lynds 1962, ApJS 7, 1 |
| the Cat's Paw | a filamentary molecular cloud about 50 pc long shaped by expanding H II bubbles. Drawn as five bubbles, three with near caps (35 % of the light); depths illustrative | Arzoumanian et al. 2022, A&A 660, A56 (arXiv:2201.04267) |
| the stars | the places, V magnitudes and spectral types of the ionising O stars (9 Sgr, Herschel 36, HD 165052, HD 164816, HD 164536, HD 164906; HD 164492; HD 168076, HD 168075, HD 168137, BD-13 4930, BD-13 4927, BD-13 4923, BD-13 4929, QR Ser; BD-16 4826, BD-16 4818, NGC 6618 337, 2MASS J18202742-1613309, NGC 6618 637; HD 46150, HD 46223, HD 46149, HD 46106, HD 46056, HD 46202, V578 Mon; Xi Persei; the Bajamar Star, HD 199579; HD 156738, HD 319699, HD 319702, HD 319703) and of the clusters NGC 6530, NGC 6611, NGC 6618 and NGC 2244; each cluster's members a seeded sample (model) | SIMBAD (CDS), read 2026-10-26 |
| the light | each hero's light IS the photograph the app showed, its stars removed (`scripts/build_deep_emission.py` -> `site/images/deep/nebulae/<id>-light.webp`, an adaptation); round the heart of four of them a sharper map of the same photograph from the archive's large JPEG (`<id>-detail.webp`). ESO eso0936a (M8), eso0926a (M16), eso1119a (M17, credit ESO/INAF-VST/OmegaCAM. Acknowledgement: OmegaCen/Astro-WISE/Kapteyn Institute), eso1003a (the Cat's Paw), credit ESO; NOIRLab noirlab2521ah (M20, credit NSF–DOE Vera C. Rubin Observatory/NOIRLab/SLAC/AURA), noao-rosette (credit KPNO/NOIRLab/NSF/AURA/N. A. Sharp), noao-n1499block and noao-n7000mosblock (credit KPNO/NOIRLab/NSF/AURA/Adam Block) | CC BY 4.0 (https://www.eso.org/public/copyright/, https://noirlab.edu/public/copyright/): "may on a non-exclusive basis be reproduced without fee provided the credit is clear and visible" |
| Deep | each hero's Deep look is ENHANCED: the photograph's own Deep stretch (gamma 0.7, saturation 1.25), not what an eye or a broadband camera sees | the profiles' `colours.enhanced` |
<!-- 0078 r14-neb-a: end -->
<!-- 0077 W3-f: begin -->
### Galaxies from their structure (0077 W3-f)

M51 with NGC 5195, M81, M101, M104 and the Antennae as models (`site/js/scene/deep/spiral.js`, internal #873 and #875), their
numbers in `registry/deepsky-heroes/m51.yaml`, `m81.yaml`, `m101.yaml`, `m104.yaml` and `antennae.yaml`, each with its source.
Facts read on 2026-10-20 in the papers' abstracts and texts (arXiv) and in VizieR's and SIMBAD's tables; no text, figure,
image or data file of any of them is shipped. Angular sizes are turned into kiloparsecs at each record's distance. Every
model is a **model** and the card says so, and that no astronomer has reviewed it yet (internal #785).

| what | the numbers | from |
|---|---|---|
| M51's orientation | i = 22 +/- 5, PA = 173 +/- 3 degrees from the gas's velocities; the north half approaching (THINGS's velocity map); the east near (derived from the rotation and trailing arms, not published) | Colombo et al. 2014 (arXiv:1401.3759); Walter et al. 2008, THINGS (arXiv:0810.2125); Shetty et al. 2007 (arXiv:0705.3240) |
| M51's structure | bulge n 0.995, Re 21.6 arcsec, B/T 0.128; disc scale length 84.2 arcsec; pitch about 19 degrees | Salo et al. 2015, S4G (VizieR J/ApJS/219/4); Puerari et al. 2014 (arXiv:1408.3658); Honig & Reid 2015 (arXiv:1412.1012) |
| NGC 5195 | its place and 5.89 x 4.68 arcmin outline; behind M51's arm (absorption by the arm in its nucleus's spectrum); 4 kpc behind and its profile illustrative; the arm that reaches it traced on the photograph heic0506a, its depth a model | SIMBAD (CDS, "CDS/SIMBAD"), Paturel et al. 2003; Ritchey et al. 2015 (arXiv:1501.03223); Theis & Spinneker 2003 (arXiv:astro-ph/0306502) |
| M81 | i = 59.0 degrees; PA 157 (RC3); bulge n 2.62, Re 46.2 arcsec; disc scale length 155.4 arcsec; pitch 13.4 +/- 2.3 degrees; the south-east approaching, the south-west near | de Blok et al. 2008 (arXiv:0810.2100); Kendall et al. 2008 (arXiv:0804.2380); Davis et al. 2017 (arXiv:1707.04001); Schnorr-Müller et al. 2011 (arXiv:1012.3015) |
| M101 | i = 18, PA = 39 degrees; disc scale length 127.3 arcsec at 3.6 microns; arms' pitches 7 to 29 degrees; the south-west approaching; the near side derived; five giant H II regions (NGC 5447, 5455, 5461, 5462, 5471) at their places | Walter et al. 2008 (after Bosma, Goss & Allen 1981); Salo et al. 2015; Herrera-Endoqui et al. 2015 (VizieR J/A+A/582/A86); Mihos et al. 2013 (arXiv:1211.3095); SIMBAD (CDS) |
| M104, the Sombrero | PA 89.25 degrees; i = 84 (84.3 +/- 0.2 for the CO ring); bulge n 3.9, Re 71 arcsec; disc scale length 61 and height 18 arcsec; the dust ring's radius 144.7 arcsec and width 22.9 arcsec, an inner dust disc of 48 arcsec; which side is near is not published in what was read, and is assumed | Bendo et al. 2006 (arXiv:astro-ph/0603160); Gadotti 2012 (arXiv:1101.2900), after Emsellem et al. 1996; Sutter et al. 2022 (arXiv:2210.13527); Vlahakis et al. 2008 (arXiv:0805.4791) |
| The Antennae | NGC 4038's and NGC 4039's places; their RC3 outlines (tilts read from torn outlines: illustrative); 22 +/- 3 Mpc (13.3 +/- 1.0 by another method); the tails' lengths and parents, the southern tip bending away; the tails traced on Robert Gendler's photograph, their depths a model after the simulations | SIMBAD (CDS); RC3 (de Vaucouleurs et al. 1991, VizieR VII/155); Schweizer et al. 2008 (arXiv:0807.3955); Saviane et al. 2008 (arXiv:0802.1045); Hibbard et al. 2001 (arXiv:astro-ph/0110581); Privon et al. 2013 (arXiv:1305.5865); Karl et al. 2010 (arXiv:1003.0685); heic0812c, "Robert Gendler", ESA/Hubble, CC BY 4.0 |

<!-- 0078 r14-neb-b: begin -->
### No photographs in the scene: six more objects in 3D (0078 r14-neb-b)

Release 1.4.0 lays no photograph on the sky (§3g says where one is still shown). The objects that were only a
photograph are drawn in 3D from published numbers: M27 and the Southern Ring on `site/js/scene/deep/ring.js` (the Ring's
technique), the Pleiades' nebulosity on `site/js/scene/deep/reflection.js` (dust in front of the cluster lit by its own
stars, which stay the star map's), and M83, NGC 1300 and Centaurus A on `site/js/scene/deep/spiral.js` (galaxies from
their structure). Their numbers are in `registry/deepsky-heroes/m27.yaml`, `southern-ring.yaml`, `m45.yaml`, `m83.yaml`,
`ngc1300.yaml` and `cena.yaml`, each with its source; facts read on 2026-10-26 in the papers' abstracts and texts (arXiv),
SIMBAD and VizieR. The nebulae's light maps are adaptations of §3g's CC BY 4.0 photographs (stars removed, spread through
the reconstructed volume by `scripts/build_deep_ring.py` and `scripts/build_deep_sheets.py`, `site/images/deep/m27/`,
`site/images/deep/southern-ring/`, `site/images/deep/sheets/m45-light.webp`); their colours are ENHANCED where the
photograph is narrowband or infrared, and the card says so. The galaxies copy no image: their arms and lanes are matched
by eye to the photographs named. Centaurus A's jets are an ILLUSTRATION in false colour (they shine in X-rays and radio).
Every one is a **reconstruction** or a **model** and its card says so, and that no astronomer has reviewed it yet
(internal #785). The Sombrero, the Antennae and M81 were revised in the same stage (their profiles' sources are unchanged).

- The Dumbbell's 3D shape: a reconstruction by Space Radar (the waist as a ring nearly edge on, the lobes, the outer shell), its sizes measured on the photograph; the shells after Meaburn et al. 2005 (arXiv:astro-ph/0501569)
- The central star: distance and temperature after Benedict et al. 2009, AJ 138, 1969; the knots after O'Dell et al. 2002, AJ 123, 3329
- Its light: the photograph noao-m27-kpno-mayall-4-m, T.A. Rector (University of Alaska Anchorage) and H. Schweiker (WIYN and NOIRLab/NSF/AURA) (CC BY 4.0), its stars removed by Space Radar
- The Southern Ring's 3D shape: a reconstruction by Space Radar after Kastner et al. 2024 (arXiv:2402.11850: a ring seen nearly pole on) and De Marco et al. 2022 (arXiv:2301.02775: the bubble and the molecular halo), its sizes measured on the photograph
- Its light: the photograph weic2207b, NASA, ESA, CSA, STScI, and the Webb ERO Production Team (CC BY 4.0), its stars removed by Space Radar
- The Pleiades' reflection nebula as a lit volume of dust: reconstructed by Space Radar; the gas in front of the stars after Ritchey, Martinez & Federman 2006 (arXiv:astro-ph/0606644); the stars' places and magnitudes from SIMBAD (CDS); the phase function of Henyey & Greenstein 1941
- Its light: the photograph noao-m45, NOIRLab/NSF/AURA/T.A. Rector (University of Alaska Anchorage), R. Cool (University of Arizona) and WIYN (CC BY 4.0), the stars' halos subtracted by Space Radar
- M83's model: the bulge, the bar and the disc after the S4G decomposition (Salo et al. 2015, VizieR J/ApJS/219/4), the orientation and distance as Lundgren et al. 2004 give them, the arms and lanes matched by eye to ESO's photograph eso0825a (ESO; CC BY 4.0). Facts, cited; the model copies no image.
- NGC 1300's model: the bulge, the bar and the disc after the S4G decomposition (Salo et al. 2015, VizieR J/ApJS/219/4), the arms and lanes matched by eye to Hubble's photograph opo0501a (NASA, ESA and The Hubble Heritage Team, STScI/AURA; CC BY 4.0). Facts, cited; the model copies no image.
- Centaurus A's model: the warped dusty disc after Quillen et al. 2006 (arXiv:astro-ph/0601135), the elliptical after Dufour et al. 1979 as Dumont et al. 2023 adopt it, the jets after Kraft et al. 2002, Hardcastle et al. 2007 and Israel 1998 (drawn in false colour), the colours matched by eye to ESO's photograph eso1221a (ESO; CC BY 4.0). Facts, cited; the model copies no image.
<!-- 0078 r14-neb-b: end -->

### A deep field (0077 W3-f)

The Hubble Ultra Deep Field as Webb's JADES survey catalogued it (`site/js/scene/deep/galclusters.js`, internal #784), read on
2026-10-20 by `scripts/build_deep_field.py` into `site/data/deep/deepfield.json` and `site/data/deep/deepfield.bin`; the box on
the sky, the cut and every page read are in `registry/galaxy-clusters.yaml` (`fields:`). "This research has made use of the
VizieR catalogue access tool, CDS, Strasbourg, France."

| what | from | licence |
|---|---|---|
| 7 607 galaxies brighter than F200W 28 in the Ultra Deep Field's box: position, half-light radius in F090W, Kron fluxes in F090W, F200W and F444W, the photometric redshift, and NIRSpec's spectroscopic redshift where its flag is A or B (441 of them) | JADES, the JWST Advanced Deep Extragalactic Survey: Rieke M.J. and others 2023, ApJS 269, 16; the GOODS-South tables of VizieR V/159 (gssample, gskron, gsprism); MAST DOIs 10.17909/8tdj-8n28, 10.17909/z2gw-mk31, 10.17909/fsc4-dt61 | the catalogue's ReadMe, read that day: "These HLSP data products are licensed for use under CC BY 4.0." |
| The stars left out: the MUSE survey's stars in the field (redshift under 0.01) | Bacon R. and others 2023, A&A 670, A4, *The MUSE Hubble Ultra Deep Field surveys: Data release II*, VizieR J/A+A/670/A4 | VizieR's terms (<https://cds.unistra.fr/vizier-org/licences_vizier.html>), read that day: "Tabular data, spectra or images coming from A&A (J/A+A) are free for a scientific usage"; the authors cited |
| The box: RA 53.117 to 53.208, Dec -27.831 to -27.752 | Rafelski M. and others 2015, AJ 150, 31, *UVUDF* (its footprint only; none of its rows is used) | facts, cited |
| The comoving distance of each redshift | `site/js/data/cosmology.js`, Planck 2018 (Planck Collaboration, A&A 641, A6, 2020) | facts, cited |

What is measured and what is not. Each galaxy's direction is JADES's. Its distance is the comoving distance of its redshift: NIRSpec's
where it measured one, else the photometric **estimate**, whose error is wide (the catalogue's 68 % range is often a tenth of the
redshift). As seen from the Sun each galaxy is as wide as Webb measured it (its half-light radius as an angle, times the comoving
distance; its true width is that over 1 + z). Its light is its F200W magnitude, an exposure and not photometry; its tint is the F090W
minus F444W colour Webb saw, **illustrative** (observed, not rest frame), and each is drawn as one round, centrally peaked shape.
<!-- 0077 W3-f: end -->

### The Homunculus from its published 3D model (2026-11-16)

Eta Carinae's Homunculus Nebula (`site/js/scene/deep/homunculus.js`, `registry/deepsky-heroes/homunculus.yaml`) is drawn
from a published 3D model, not from a photograph. The mesh, `site/data/deep/homunculus.glb` (68 536 B), is made by
`scripts/build_deep_homunculus.mjs` from the file ESO distributes: every one of its 8 552 vertices and 17 101 triangles,
none moved; the axes renamed to the paper's un-tilted view, lengths divided by the mean polar radius, positions stored
as 16-bit integers and packed with meshopt.

| what | from | licence |
|---|---|---|
| The 3D model of the nebula's outer shell | **NASA's Goddard Space Flight Center/Ed Campion & UNAM/W. Steffen**; ESO, *A 3D Model of the Homunculus Nebula around the star Eta Carinae*, [3dmodel_004](https://www.eso.org/public/products/models3d/3dmodel_004/) (Wavefront .obj, downloaded 2026-11-16) | ESO's terms of use, CC BY 4.0: free with the full credit visible ([Usage of ESO images, videos, web texts and music](https://www.eso.org/public/copyright/), read 2026-11-16). Changed by Space Radar as said above |
| The model itself: the shell rebuilt from the Doppler shift of molecular hydrogen in 92 slit positions of the VLT's X-shooter | Steffen W. and others 2014, MNRAS 442, 3316, *The three-dimensional structure of the Eta Carinae Homunculus* (arXiv:1407.4096) | facts, cited |
| The tilt (41.0 +/- 0.5 degrees from our line of sight), the position angle (310 degrees), the polar radius (21 690 au in March 2005), the distance (2 350 +/- 50 pc) and the age (158.8 years then) | Smith N. 2006, ApJ 644, 1151, *The structure of the Homunculus. I.* (arXiv:astro-ph/0602464) | facts, cited |

What is measured and what is not. The shape, the tilt, the size, the distance and the growth with the clock's date are
**measured** (the growth assumes every part has moved straight out since the eruption, as Smith 2006 does; Steffen and
others find the near lobe departs from that by about a tenth, which is not drawn). How the file's own axes sit before the
tilt is not written in it: it was read off the mesh against the paper's figures 4 and 5 and checked against figure 5 from
both sides. The surface's brightness, its mottling and the star's glare are **illustrative**; the Measured look takes
the mottling off. The card carries the credit line and says no astronomer has reviewed the drawing.

### Pulsar wind nebulae and the Cat's Eye (2026-11-17)

The Vela pulsar's wind nebula (`site/js/scene/deep/vela.js`, `registry/deepsky-heroes/vela.yaml`) and the Cat's Eye Nebula
(`site/js/scene/deep/catseye.js`, `registry/deepsky-heroes/catseye.yaml`) are drawn from geometry published in papers, as
soft points (`site/js/scene/deep/softpoints.js`). No picture, mesh or data file of anyone's is shipped: the numbers are facts,
cited, and each dot is generated.

| what | from | licence |
|---|---|---|
| Vela's two tori (position angle 130.63 degrees, tilt 63.60 degrees, radius 21.25 arcseconds, thickness 3.0, separation 11.61, flow 0.44 c) and the jets' speed (0.45 c) | Ng C.-Y. & Romani R. W. 2004, ApJ 601, 479, *Fitting pulsar wind tori* (arXiv:astro-ph/0310155), Table 1; Ng & Romani 2008, ApJ 673, 411 (arXiv:0710.4168), Table 1: fits to Chandra X-ray pictures | facts, cited |
| The Cat's Eye's parts and shapes, the partial rings' cone (38 degrees, tilt 17 degrees, 300 degrees), the jets (26 degrees, 19 arcseconds), the speeds, the age (2 136 years) | Clairmont R., Steffen W. & Koning N. 2022, MNRAS, *Morpho-kinematic modeling of the point-symmetric Cat's Eye, NGC 6543* (arXiv:2209.01313): a SHAPE model fitted to Hubble's [N II] picture and five position-velocity diagrams | facts, cited |
| The Cat's Eye's distance, 1.31 kpc | Chornay N. & Walton N. 2021 (arXiv:2102.13654), Gaia EDR3, as Clairmont et al. use it | facts, cited |
| The Cat's Eye's axis (position angle 1 and 181 degrees) and the sizes of its parts, read off the picture | ESA/Hubble heic0414a, NASA, ESA, HEIC and the Hubble Heritage Team (STScI/AURA), [CC BY 4.0](https://esahubble.org/images/heic0414a/), read 2026-11-17: its stated orientation and field; the picture itself is not shipped | CC BY 4.0, credited |

What is measured and what is not. Vela's tori and the jets' speed are **measured** (fits, with systematic errors that
dominate for Vela); the jets' length, which end of the axis is nearer and the scatter of dots are **modelled**; the colour
is **illustrative** (X-rays drawn violet-blue). The Cat's Eye's parts, angles and speeds are **measured** (a published
model); the axis' position angle and the sizes are read off Hubble's picture to about 10 per cent; the axis' tilt (the
paper says "slightly tilted"), the rings' gaps and lean and the jets' direction round the axis are **modelled**; the colours
are **illustrative**, and the Measured look takes them to grey. The cards carry the sources and say no astronomer has
reviewed the drawings. The Cat's Eye record's distance changed with this work from 3.3 +/- 0.9 kly (Wikipedia's infobox)
to 4 272 ly (Gaia).

### V838 Monocerotis' light echo (2026-11-18)

V838 Monocerotis' light echo (`site/js/scene/deep/v838.js`, `registry/deepsky-heroes/v838.yaml`) is drawn from geometry and numbers
published in papers, as soft points (`site/js/scene/deep/softpoints.js`). No picture, mesh or data file of anyone's is shipped: the
numbers are facts, cited, and each dot is generated.

| what | from | licence |
|---|---|---|
| The lit surface of a light echo, the paraboloid z = x^2 / (2ct) - ct/2; the outburst's intensity-weighted mean date HJD 2 452 343 (2002 March 9) and the 97 days (HJD 2 452 307 to 2 452 404) of light modelled; the distance 6.1 +/- 0.6 kpc; the cavity (the 2002 September polarisation ring at 99 pixels of 0.0015 pc); the early light bluer than the late | Sparks W. B. et al. 2008, AJ 135, 605, *V838 Monocerotis: a geometric distance from Hubble Space Telescope polarimetric imaging of its light echo* (arXiv:0711.1495), read 2026-11-18 | facts, cited |
| The outburst in early 2002 January, its blue peaks on 2002 February 6.4 and March 10.0, the dust within 2 pc of the star, the apparent speed of a ring | Bond H. E. et al. 2003, Nature 422, 405, *An energetic stellar outburst accompanied by circumstellar light echoes* (arXiv:astro-ph/0303513), read 2026-11-18 | facts, cited |
| The star's place (ICRS 07h 04m 04.822s, -03 deg 50 min 50.53 s) | Wikipedia's infobox for V838 Monocerotis, read 2026-11-18, checked against the centre of ESA/Hubble heic0503a (07h 04m 05.13s, -03 deg 50 min 48.56 s) | facts, cited |
| Hubble's pictures of the echo, referenced on the card and not shipped: heic0304a, *Hubble watches light echo from mysterious erupting star (composite)*, 26 March 2003, NASA, ESA and H.E. Bond (STScI); heic0503a, *Light continues to echo three years after stellar outburst*, 3 February 2005, NASA, ESA and The Hubble Heritage Team (AURA/STScI) | ESA/Hubble, [CC BY 4.0](https://esahubble.org/copyright/), read 2026-11-18 | CC BY 4.0, credit "ESA/Hubble" |

What is measured and what is not. The lit surface is **physics**; the outburst's dates, its length, the distance, the 2 pc limit
and the cavity are **measured**; the dust (seven shells of clumps at radii of Space Radar's choosing: the papers give no depth for any
dust), where a ring is lit and how brightly are **modelled**; the brightness window and the colours are **illustrative**. The echo
is held as of mid-2008 for later dates, because the modelled dust ends there. The card carries the sources and says no
astronomer has reviewed the drawing.

### Planetary nebulae and a wind bubble from photographs (2026-11-30)

Drawn by `site/js/scene/deep/kinematicpn.js` from points read off these photographs by `scripts/build_deep_photopn.py`:
stars removed, sampled and given a modelled depth (changes made by Space Radar).

- The photograph the light is read from: NASA, ESA and the Hubble SM4 ERO Team (public domain), https://esahubble.org/images/heic0910h/; stars removed and depth modelled by Space Radar
- The photograph the light is read from: NASA, ESA, Andrew Fruchter (STScI), and the ERO team (STScI + ST-ECF) (public domain), https://esahubble.org/images/heic9910a/; stars removed and depth modelled by Space Radar
- The photograph the light is read from: NASA/ESA Hubble data, processed by Judy Schmidt (CC BY 2.0), https://commons.wikimedia.org/wiki/File:NGC_7009_%22Saturn_Nebula%22.jpg; stars removed and depth modelled by Space Radar
- The photograph the light is read from: SSRO/PROMPT/CTIO and NOIRLab/NSF/AURA (CC BY 4.0), https://noirlab.edu/public/images/noaoann10014a/; stars removed and depth modelled by Space Radar

### Supernova remnants, a bubble and a cold outflow from photographs (2026-11-30)

Drawn by `site/js/scene/deep/kinematicpn.js` from points read off these photographs by `scripts/build_deep_photo_a.py`:
stars removed, background taken off, sampled and given a modelled depth (changes made by Space Radar). The two Chandra
pictures are X-rays shown as colours; the Chandra site asserts no copyright on its own images (its image use policy).

- The photograph the light is read from: Carsten Frenzl (CC BY 2.0), https://commons.wikimedia.org/wiki/File:IC_443_(51138147265).jpg; stars removed and depth modelled by Space Radar
- The photograph the light is read from: NASA/CXC/Chinese Academy of Sciences/F. Lu et al. (public domain), https://chandra.harvard.edu/photo/2011/tycho2/; stars removed and depth modelled by Space Radar
- The photograph the light is read from: NASA/CXC/Middlebury College/F. Winkler (public domain), https://chandra.harvard.edu/photo/2013/sn1006/; stars removed and depth modelled by Space Radar
- The photograph the light is read from: European Space Agency, NASA (public domain), https://esahubble.org/images/heic0301a/; stars removed and depth modelled by Space Radar
- The photograph the light is read from: NASA, ESA, Hubble Heritage Team (public domain), https://esahubble.org/images/heic1608a/; stars removed and depth modelled by Space Radar

### M82, El Gordo and the Radcliffe Wave (2026-12-01)

Drawn by `site/js/scene/deep/photogalaxy.js`, `deepvolume.js` and `radcliffe.js` from files made by `scripts/build_deep_photo_c.py`
and `scripts/build_deep_radcliffe.py` (changes made by Space Radar, as each line says).

- The photograph the light is read from: NASA, ESA and The Hubble Heritage Team (STScI/AURA) (public domain), https://esahubble.org/images/heic0604a/; bright stars removed and depth modelled by Space Radar
- The picture the wind is also read from: NASA, ESA, CSA, A. Smercina (STScI), T. Williams (University of Manchester), image processing A. Pagan (STScI) (CC BY 4.0), https://esawebb.org/images/weic2612e/; recoloured and depth modelled by Space Radar
- The photograph the light is read from: NASA, ESA, CSA, J. Diego, B. Frye, P. Kamieneski, T. Carleton, R. Windhorst, A. Pagan, J. Summers, J. D’Silva, A. Koekemoer, A. Robotham (CC BY 4.0), https://esawebb.org/images/elgordo1/; the stars, arcs and other galaxies removed, warmed and depth modelled by Space Radar
- The X-ray picture the gas is read from: NASA/CXC/Rutgers/J. Hughes et al. (NASA/SAO: no copyright claimed), https://chandra.si.edu/photo/2012/elgordo/more.html; recoloured and depth modelled by Space Radar
- The Radcliffe Wave: places from Konietzka et al. 2024, Alves et al. 2020 and Zucker et al. 2020 (Harvard Dataverse, CC0 1.0); the gas between them drawn by Space Radar

### Galaxies and the Bullet Cluster from photographs (2026-11-30)

Drawn by `site/js/scene/deep/photogalaxy.js` from points read off these photographs by `scripts/build_deep_photogalaxy.py`:
foreground stars removed, sampled and given a modelled depth (changes made by Space Radar).

- The photograph the light is read from: NASA, ESA, CSA, STScI (public domain), https://esawebb.org/images/weic2211a/; stars removed and depth modelled by Space Radar
- The photograph the light is read from: NASA and The Hubble Heritage Team (STScI/AURA) (public domain), https://esahubble.org/images/opo0221a/; stars removed and depth modelled by Space Radar
- The photograph the light is read from: KPNO/NOIRLab/NSF/AURA/Bruce Hugo and Leslie Gaul/Adam Block (CC BY 4.0), https://noirlab.edu/public/images/noao-n4565hugo/; stars removed and depth modelled by Space Radar
- The photograph the light is read from: NASA, ESA, CSA, STScI, J. Jee, S. Cha, K. Finner (CC BY 4.0), https://esawebb.org/images/bullet-cluster/; stars removed and depth modelled by Space Radar
- The X-ray picture the gas is read from: NASA/CXC/CfA/M. Markevitch et al. (NASA/SAO: no copyright claimed), https://chandra.si.edu/photo/2008/bullet/more.html; recoloured, point sources removed and depth modelled by Space Radar

### Cassiopeia A from its published 3D reconstruction (2026-11-16)

Cassiopeia A (`site/js/scene/deep/casa.js`, `registry/deepsky-heroes/casa.yaml`) is drawn from the three-dimensional
reconstruction of DeLaney et al. 2010, as the Chandra X-ray Center distributes it. The point sets,
`site/data/deep/casa.glb` (81 384 B), are made by `scripts/build_deep_casa.mjs` from the seven VTK files: each file's
vertices thinned to one point per cell of a grid (143 000 vertices to 24 219 points, none moved by more than half a
cell), the axes renamed, the unit set to 3.5 arcseconds by three lengths the paper states, and the origin moved to
zero velocity.

| what | from | licence |
|---|---|---|
| The 3D reconstruction: iron (Fe-K) and silicon (Si XIII) from Chandra, argon ([Ar II]) and cold silicon ([Si II]) from Spitzer, the optical jets and outer knots, the neutron star | **NASA/CXC/MIT/T.Delaney et al.**; Chandra X-ray Center, [How to hold a dead star in your hand](https://chandra.si.edu/deadstar/deadstar.html), "CasA Supernova remnant volumetric data ASCII VTK files created from telescope data" (downloaded 2026-11-16) | Chandra's [image use policy](https://chandra.si.edu/photo/image_use.html), read 2026-11-16: "no claim to copyright is being asserted and the material may be used in accordance with NASA guidelines"; acknowledgement requested. Changed by Space Radar as said above |
| The model itself, its scale (0.022 arcseconds for each km/s), the blast wave's radius (153 arcseconds) and the two rates of growth it quotes (0.304 % and 0.208 % a year) | DeLaney T. and others 2010, ApJ 725, 2038, *The three-dimensional structure of Cassiopeia A* (arXiv:1011.3858) | facts, cited |
| The expansion centre (the record's place), the explosion's date (1671.3 +/- 0.9 if nothing slowed the knots) and 3.4 kpc | Thorstensen J. R., Fesen R. A. & van den Bergh S. 2001, AJ 122, 297 (arXiv:astro-ph/0104188) | facts, cited |
| The colour code (green iron; yellow argon and silicon, the jets and outer debris; red cold debris; blue the outer blast wave) and the blast wave's speed ("about 11 million miles per hour") | Chandra X-ray Center, [Cassiopeia A: a star explodes and turns inside out](https://chandra.si.edu/photo/2009/casa2/) and the page above | facts, cited |

What is measured and what is not. Where each point is, and how fast each part grows today, are **measured**. How each
part grew before today (a power law through its rate), the blast wave as a plain sphere (in Chandra's own model the
blue filaments "are only a representation"), and the neutron star's depth are **modelled**. The colours are a legend
(**false colour**) and the model holds no brightness: every point of a kind is equally bright, its size the data's
resolution. The card says so, carries the credit and says no astronomer has reviewed the drawing.

### SN 1987A's rings, at their measured size and tilt (2026-11-17)

`site/js/scene/deep/sn1987a.js` draws the three rings round SN 1987A from the numbers in `registry/deepsky-heroes/sn1987a.yaml`.
No picture, file or text of the papers is copied: the numbers are published measurements, read from the papers on 2026-11-17 and
cited per row.

| what | from | licence |
|---|---|---|
| The equatorial ring's size (6.23 +/- 0.08 x 10^17 cm, 808 +/- 17 mas) and the distance to the supernova, 51.4 +/- 1.2 kpc | Panagia N. 2003, *A geometric determination of the distance to SN 1987A and the LMC* (arXiv:astro-ph/0309416), the abstract | facts, cited |
| The three rings as ellipses (semi-major axes, axis ratios, position angles, offsets and heights from the supernova, in light-years at 50 kpc); the equatorial ring's tilt (about 43 degrees) | Sugerman B. E. K., Crotts A. P. S., Kunkel W. E., Heathcote S. R. & Lawrence S. S. 2005, ApJS 159, 60 (arXiv:astro-ph/0502378), Table 3 and section I | facts, cited |
| The outer rings' tilts (about 45 and 38 degrees) | Tziamtzis A., Lundqvist P., Gröningsson P. & Nasoudi-Shoar S. 2011, A&A 527, A35 (arXiv:1008.3387), section 4.1 | facts, cited |
| The supernova's place | Wikipedia, SN 1987A, infobox (read 2026-11-17) | CC BY-SA 4.0, a position |

What is measured and what is not. The rings' angular sizes, their offsets and heights from the supernova and their tilts are
**measured** (light echoes, and the ring's velocities). Each ring as a plane ellipse, and the points that mark it, are
**modelled**; the colours are **illustrative**. The rings' bright knots, the debris inside, the ring's slow growth and the larger
nebulae are not drawn. The card says so and no astronomer has reviewed the drawing.

### Stellar streams round the Milky Way, from the galstreams library (2026-11-17)

`site/js/scene/deep/streams.js` draws four stellar streams (Sagittarius, Orphan-Chenab, GD-1, Palomar 5) from the **galstreams**
library's track files, read at commit `6a304c05bea7f774390a11082ea127719e99b70a` on 2026-11-17 (`registry/streams.yaml` names each
file, its size and SHA-256). `scripts/build_deep_streams.py` turns each track's (ra, dec, distance from the Sun) into light-years
in the scene's axes and keeps about one point in 100 (819 points in `site/data/deep/streams.json`, 19 619 B); nothing is
smoothed or extended. The library is not shipped, only these derived points.

| what | from | licence |
|---|---|---|
| The tracks (sky position and distance of each stream) | Mateu C. 2023, *galstreams: A library of Milky Way stellar stream footprints and tracks*, MNRAS 520, 5225 (arXiv:2204.10326, doi:10.1093/mnras/stad321), https://github.com/cmateu/galstreams, copyright (c) 2017 Cecilia Mateu | BSD 3-Clause (the notice is reproduced here as the licence asks; the holder's name is not used to endorse this site) |
| Sagittarius: sky and proper-motion track; distance track | Antoja T. and others 2020, A&A 635, L3 (arXiv:2001.10012); Ramos P. and others 2020, A&A 640, C5 (RR Lyrae) | the paper's facts, cited |
| Orphan-Chenab | Koposov S. E. and others 2019, MNRAS 485, 4726 (arXiv:1812.08172) | the paper's facts, cited |
| GD-1 (its distance is the authors' adopted gradient, not measured) | Price-Whelan A. M. & Bonaca A. 2018, ApJ 863, L20 (arXiv:1805.00425); the frame of Koposov, Rix & Hogg 2010, ApJ 712, 260 | the paper's facts, cited |
| Palomar 5 | Price-Whelan A. M. and others 2019, AJ 158, 223 (arXiv:1910.00595); Bonaca A. and others 2020, ApJ 889, 70 (arXiv:1910.00592) | the paper's facts, cited |
| The Sagittarius dwarf's place (the test's check: 26.0 kpc) | McConnachie A. W. 2012, as the library's `mw_satellites_2018.csv` lists it | the paper's fact, cited |

What is measured and what is not. Where each stream lies on the sky is **measured**, and so is its distance for Sagittarius,
Orphan-Chenab and Palomar 5; GD-1's distance is **adopted** by the library from a gradient its discoverers propose. The ribbon of
points about each line, its width, brightness and the colours are **illustrative**. The stars themselves are not drawn. The card
says so and no astronomer has reviewed the drawing.

<!-- 0078 r14-mw-bh: begin -->
## 3m. The black holes in 3D (release 1.4.0)

No photograph is drawn in the scene; the model is our own code (MIT). What it is drawn from:

**The black holes** (`site/js/scene/blackhole.js`): Schwarzschild light bending (Binet's equation), the Shakura-Sunyaev
disc, relativistic Doppler beaming. Sagittarius A* and M87*: the Event Horizon Telescope Collaboration 2019 (ApJL 875, L1)
and 2022 (ApJL 930, L12); M87*'s jet: Walker et al. 2018, ApJ 855, 128 (position angle 288°, 17° from our line), its shape
Asada & Nakamura 2012, ApJL 745, L28, its knots Perlman et al. 2011, ApJ 743, 119. Cygnus X-1: the orbit's period
(Brocksopp et al. 1999, A&A 343, 861), its inclination (Miller-Jones et al. 2021, Science 371, 1046), the supergiant
HDE 226868's mass, radius and temperature (Ramachandran et al. 2025, via Wikipedia "Cygnus X-1", read 2026-10-27). The
masses are `registry/exotics.yaml`'s. Where a profile's angle is not measured (Sagittarius A*'s axis on the sky, most of
the stellar holes), it is chosen and `blackhole.js` says so.
<!-- 0078 r14-mw-bh: end -->

### The S-stars round Sagittarius A* (2026-11-17)

`site/js/scene/sstars.js` draws the stars that circle Sagittarius A* on their measured orbits, from the table
`registry/sstars.yaml` (mirrored to `site/js/data/sstars.js` by `scripts/gen_sstars_js.py`). No file, figure or text of the
papers is copied: the numbers are published measurements, read from the papers on 2026-11-17 and cited per row.

| what | from | licence |
|---|---|---|
| The orbits of 39 stars (size, shape, tilt, the two turns, the date of the closest pass and the period, each with its error) | Gillessen S. and others 2017, ApJ 837, 30, *An update on monitoring stellar orbits in the Galactic Center* (arXiv:1611.09144), Table 3 (S111's fit is unbound, so it is not drawn) | facts, cited |
| S2's orbit (used in place of that table's row for S2), the distance to the hole (8 274.9 pc) and its mass (4.297 million Suns) | GRAVITY Collaboration 2021 (arXiv:2101.12098), Table 2 | facts, cited |

What is measured and what is not. Every orbit, and where each star is on it on the clock's date (from the paper's period
and pericentre date, through the app's Kepler solver), are **measured**. The stars' sizes and colours, the lines'
brightness and the mark at the centre (a hole 0.08 AU across, drawn as a point) are **illustrative**. The orbits are at
true size, so they show only within about a light-year of the hole; the hole's picture, which is far larger than life, gives
way to them as they come into view. Not seen in a browser when this was written.

<!-- 0079 a3: begin -->
## 3o. Every moon — NASA/JPL Solar System Dynamics, Horizons and the Small-Body Database (release 1.5.0)

`site/data/moons.json` and `site/data/companions.json`, written by `scripts/gen_moons.py` (it downloads to `~/.cache/spaceradar-src/a3/`;
the raw pages are not committed). Loaded after the first visit, never at boot (`site/js/data/moons.js`). Credit lines kept word for word:
"Moons: NASA/JPL Solar System Dynamics and Horizons"; "Moons of asteroids and far worlds: NASA/JPL Small-Body Database and the papers named on each card".

| What | Read from | Terms, and how far they were checked | Read |
|---|---|---|---|
| the names, JPL ids, mean semi-major axis and eccentricity, and the sidereal period of 460 moons (461 rows; Puck has two ephemerides) | JPL SSD, Planetary Satellite Mean Elements, <https://ssd.jpl.nasa.gov/sats/elem/>: "Mean elements, in this context, are simply the elements of a precessing ellipse which has been fit in a least squares sense to the numerically integrated orbit", and "not intended for ephemeris computation" | the page states no licence; NASA/JPL work, and NASA content "generally are not subject to copyright in the United States" (<https://www.nasa.gov/nasa-brand-center/images-and-media/>, read 2026-10-09, §4.20). JPL's own copyright page (`jpl.nasa.gov/copyrights`) answered 403 to our reader on 2026-10-28 and has NOT been read. | 2026-10-28 |
| the year and discoverer of each moon, the designations | JPL SSD, Planetary Satellite Discovery Circumstances, <https://ssd.jpl.nasa.gov/sats/discovery.html> | as above | 2026-10-28 |
| the mean radius of 58 moons | JPL SSD, Planetary Satellite Physical Parameters, <https://ssd.jpl.nasa.gov/sats/phys_par/> | as above | 2026-10-28 |
| each moon's osculating orbit on 1 January 2026, and the check of the model against JPL on 28 October 2026 and 28 October 2027 for 84 moons (`tests/fixtures/moons_horizons.json`) | JPL Horizons API (`EPHEM_TYPE=ELEMENTS` and `VECTORS`, centre the planet, ecliptic J2000, `500@599` and so on), <https://ssd.jpl.nasa.gov/api/horizons.api>, one request each | as above (§4.18 `horizons-deep-space`) | 2026-10-28 |
| the 486 confirmed companions of 480 asteroids and far worlds (495 with the nine below): names, years, the discovery reference, a period where one is printed, the two complete orbits; the parents' orbits; the satellites' list | JPL Small-Body Database, `sbdb_query.api` (`sb-sat`) and `sbdb.api` (`sat=true`), <https://ssd-api.jpl.nasa.gov/doc/sbdb.html> | as above (§4.18 `jpl-sbdb-neo`) | 2026-10-28 |
| the orbits (size, shape, lap) and sizes of the nine moons JPL's tables do not hold (Dysnomia, Hiʻiaka, Namaka, Vanth, Weywot, Xiangliu, MK 2, Actaea, Ilmarë), and the sizes of Salacia, Varda, Ixion, 2002 XV93 and 2017 OF201 | the infobox of each Wikipedia article (CC BY-SA 4.0), which cites the paper each card names: Holler et al. 2021; Brown and Butler 2023; Ragozzine and Brown 2009; Proudfoot et al. 2024, 2025, 2026; Fernandez-Valenzuela et al. 2025; Muller et al. 2019; Grundy et al. 2019; Sickafoose et al. 2019; Collyer et al. 2025, 2026; Kiss et al. 2019, 2025; Parker et al. 2016; Bamberger et al. 2025; Kilic et al. 2026; Arimatsu et al. 2026; Cheng et al. 2025 | facts, cited per row; Wikipedia's text is CC BY-SA 4.0 and none of it is reproduced, only the numbers | 2026-10-28 |

**Not used: Johnston's Archive** (<https://www.johnstonsarchive.net/astro/asteroidmoons.html>, last updated 24 October 2026: 654 asteroids and TNOs with
companions, 677 companions). Its page carries "© 2001-2025, 2026 by Wm. Robert Johnston", and its FAQ (<https://www.johnstonsarchive.net/faqusage.html>, read
2026-10-28) says: "Material copyrighted by me may be used only with permission from me, with the following exception: for not-for-profit, educational
use, permission is granted to use print copies of individual documents provided that the document in question is used complete and unedited". A
web app's data file is neither. The counts are quoted as a total to compare with (the JPL list holds 486 confirmed companions of 480 bodies), and nothing is
copied; the rest waits for his permission, which is the project owner's to ask for.

What is measured, modelled, illustrative: the planets' moons' orbits are JPL's, osculating on 1 January 2026, carried along by JPL's mean period (modelled).
For the 392 whose lap is 100 days or more the place is `inferred`: 74 of them were held to Horizons on 28 October 2026 and 28 October 2027 and none was more
than 28 degrees out. The other 47 (fast regular moons, Pasiphae, Daphnis, S/2025 U 1) are `illustrative` in their place: up to 151 degrees out in the
checks, or not checkable. The 21 moons already on the map are untouched. Companions JPL holds no orbit for are drawn at their parent's place (inferred); the
two with a complete orbit are placed by it; the nine moons of dwarf planets have a measured size, shape and lap, and a tilt and place that are not known to us
(illustrative). No moon has a shape drawn: they are points, and the card says so.
<!-- 0079 a3: end -->
<!-- 2.1.0 pha: begin -->
## 3p. Potentially hazardous asteroids — NASA/JPL Small-Body Database and Horizons (release 2.1.0)

`site/data/pha.json`, written by `scripts/gen_pha.py` (it downloads to `~/.cache/spaceradar-src/pha/`; the raw pages are not committed), and
`tests/fixtures/pha_horizons.json` (the check of the model against JPL). Loaded after the first visit, never at boot (`site/js/data/pha.js`).
Credit line kept word for word: "Potentially hazardous asteroids: NASA/JPL Small-Body Database and Horizons".

| What | Read from | Terms, and how far they were checked | Read |
|---|---|---|---|
| the asteroids flagged potentially hazardous (2 557): designation, name, the orbit at JD 2461200.5, absolute magnitude, diameter where measured, MOID, class, day of the last observation, data-arc quality | JPL Small-Body Database Query API, <https://ssd-api.jpl.nasa.gov/sbdb_query.api?sb-kind=a&sb-group=pha&full-prec=1> (`sb-group=pha`) | NASA/JPL work; the terms are those of 3o and §4.18 (`jpl-sbdb-neo`, `horizons-deep-space`): NASA content "generally are not subject to copyright in the United States" (<https://www.nasa.gov/nasa-brand-center/images-and-media/>, §4.20); JPL's own copyright page has NOT been read | 2026-11-15 |
| the same solution's osculating elements at that epoch for the rows whose own epoch differs (`horizons` in the file) | JPL Horizons API (`EPHEM_TYPE=ELEMENTS`, centre the Sun, ecliptic J2000), <https://ssd.jpl.nasa.gov/api/horizons.api> | as above | 2026-11-15 |
| the definition: an orbit within 0.05 au of the Earth's and absolute magnitude 22.0 or less (about 140 m at an albedo of 14 %) | NASA CNEOS, Near-Earth Object groups, <https://cneos.jpl.nasa.gov/about/neo_groups.html>: "all asteroids with an Earth Minimum Orbit Intersection Distance (MOID) of 0.05 au or less and an absolute magnitude (H) of 22.0 or less are considered PHAs" | as above | 2026-11-15 |
| the check: heliocentric vectors of every 64th row on 15 November 2026 and 9 June 2027 | JPL Horizons API (`EPHEM_TYPE=VECTORS`) | as above | 2026-11-15 |

**Not used: the Minor Planet Center's PHA.txt** (<https://minorplanetcenter.net/iau/MPCORB/PHA.txt>, 2 540 rows). It was read to compare counts (2 540 against JPL's 2 552
on the same day), and nothing is copied: the MPC pages read on 2026-11-15 (`/iau/MPCORB.html`, `/about`) state no licence for the file. If the project owner gets the MPC's
permission, the rest of internal #37 (the 1.58 million minor planets) can use its daily MPCORB.

What is measured, modelled, illustrative: the orbits are JPL's (measured), carried from one epoch by two-body motion (modelled). The place is `inferred`: a close pass
to a planet bends an orbit, so it drifts from JPL's with the months from the epoch, which `tests/test_pha.mjs` measures against Horizons (40 asteroids, 15 November 2026
and 9 June 2027: the median miss is 0.0001 and 0.0004 au, the worst 0.0010 and 0.0044 au) and the card says ("position propagated from elements 69 days old"). No
asteroid has a shape drawn: they are small marks, and the card says "the kind of thing, not this exact one".
<!-- 2.1.0 pha: end -->
<!-- 0079 r15-a45: begin -->
## 3n. Stars and beyond the Milky Way: the compact catalogues of release 1.5.0 (stages A4 and A5)

`site/data/a45/` is written by `scripts/gen_a45_data.py` from the sources below, all downloaded
2026-10-28 into a cache and never committed. Each file is fetched by `site/js/data/a45.js` the first
time a visitor needs it and never at boot. Hand-checked rows are in `scripts/data/a45-hand.yaml`, each with the page
it was read from. No image, figure or text of any paper or page is shipped: the numbers are facts, cited, and the one-line
descriptions are ours. **Gaia's catalogues are not used here**; the Gaia parallaxes of four white dwarfs and the astrometry of
Gaia BH2 are numbers printed on the pages cited below.

| Item | File | From | Licence or terms | What was kept |
|---|---|---|---|---|
| The IAU's star names | `iau-names.json` | IAU Working Group on Star Names, the IAU-CSN file (<https://www.pas.rochester.edu/~emamajek/WGSN/IAU-CSN.txt>, 454 names, last updated 2022) and Wikipedia's mirror of the list (<https://en.wikipedia.org/wiki/List_of_proper_names_of_stars>, 633 approved names in its table, October 2026) | The file says: "All IAU-produced products (Images, Videos, Texts) are released under Creative Commons Attribution (i.e. free to use in all perpetuity, world-wide, as long as the source is mentioned)." Wikipedia text: CC BY-SA 4.0 (only the names and designations are used) | each name, its designation, the day it was approved where the file gives one, and the star it was matched to (565 of HYG's placed stars, 6 of its unplaced ones, 40 exoplanet hosts; 22 names are of nebulae, pulsars and stars HYG does not have) |
| The stars with no distance | `unplaced.bin`, `unplaced.names.json` | HYG Stellar Database v4.4, David Nash (<https://codeberg.org/astronexus/hyg>) | CC BY-SA 4.0, as §3c: these files are derivative works and are offered under CC BY-SA 4.0 | direction (24-bit steps), magnitude, B-V and HYG's id of the 10 224 rows with no parallax; names of the 63 that have one |
| Pulsars | `pulsars.json` | ATNF Pulsar Catalogue v2.9.0 (Manchester, Hobbs, Teoh and Hobbs 2005, AJ 129, 1993; <https://www.atnf.csiro.au/research/pulsar/psrcat/>), `psrcat.db` | its download page: "we would appreciate acknowledgement by reference to the publication 'The ATNF Pulsar Catalogue', R. N. Manchester ..." | name, position, period, the best distance (parallax where its error is under 20 per cent, else the association's, else the dispersion measure's from the YMW16 model), a few flags |
| Magnetars | `extremes.json` | McGill Online Magnetar Catalog (Olausen and Kaspi 2014, ApJS 212, 6; <https://www.physics.mcgill.ca/~pulsar/magnetar/main.html>) | its page: "You are free to use the information in this catalog in publications, however, we ask that you please cite the published paper (Olausen & Kaspi, 2014)" | period, magnetic field, distance, position |
| Black-hole transients | `extremes.json` | BlackCAT (Corral-Santana et al. 2016, A&A 587, A61, arXiv:1510.08869), the paper's tables 2 and 5 | open-access paper; facts, cited | position, distance with its error, the dynamical mass where the paper has one |
| Gaia BH2, four white dwarfs, 24 brown dwarfs, three galaxies, two clusters | `extremes.json`, `beyond.json` | pages and papers named per row in `scripts/data/a45-hand.yaml` (Wikipedia, RECONS through Wikipedia's nearest-stars table; Naidu et al. 2025; Carniani et al. 2024 and 2025; Oesch et al. 2016; Bunker et al. 2023; Maiolino et al. 2024; Menanteau et al. 2012; McDonald et al. 2012) | facts, cited per row; Wikipedia text CC BY-SA 4.0 (not copied) | positions, distances or parallaxes, redshifts |
| The rest of the Local Group | `beyond.json` | The Local Volume Database, A. Pace 2024 (<https://github.com/apace7/local_volume_database>), tables `dwarf_mw`, `dwarf_m31`, `dwarf_local_field` | CC0 1.0 Universal | position, distance with error, apparent magnitude, host, for the 85 galaxies the map did not have |
| Galaxy clusters | `beyond.json` | MCXC meta-catalogue of X-ray clusters (Piffaretti et al. 2011, A&A 534, A109) through HEASARC (<https://heasarc.gsfc.nasa.gov/W3Browse/all/mcxc.html>) | public archive; the paper cited | position, redshift, M500 and R500 of 33 named clusters |
| Quasars | `quasars.json` | Million Quasars Catalog v8 (Flesch 2023, OJAp 6, 49; <https://quasars.org/milliquas.htm>) through HEASARC | its HEASARC page: "If you use this catalog in published research, the author requests that you please cite it." | name, position, redshift, magnitude of the brightest 1 000 type-Q objects and the nine with z > 7 |

Credit lines, as the layers carry them (`registry/visual-classes.yaml`): McGill Online Magnetar Catalog (Olausen and Kaspi 2014);
BlackCAT (Corral-Santana et al. 2016) · ATNF Pulsar Catalogue v2.9.0 (Manchester, Hobbs, Teoh and Hobbs 2005) · The Local Volume
Database, A. Pace 2024 (CC0); MCXC (Piffaretti et al. 2011) · Million Quasars Catalog v8 (Flesch 2023).

**What is not drawn from a measurement.** A pulsar whose distance comes from its dispersion measure has a
*modelled* distance and its card says so. A quasar's, cluster's or far galaxy's distance is how far it is *now* in the
Planck 2018 cosmology (`site/js/data/cosmology.js`), from the redshift, never a light-travel time read as a distance.
A star with no parallax is drawn as a direction only, on a world's sky sphere, and nowhere on the ladder.
**Left out on purpose:** WD J1011+2845 (it arrives through `registry/exotics.yaml`).
<!-- 0079 r15-a45: end -->

## 3p. Two ended probes built from dimensions — Mariner 2 and the Galileo probe (release 1.7.2)

Each is drawn from its own path (JPL Horizons -2 and -344, `registry/ephemerides.yaml`), only inside the days it flew. NASA publishes no 3D model of either (its 3D Resources on GitHub, 1 583 paths, and science.nasa.gov/3d-resources, read 2026-11-03; the Galileo model there is the orbiter). Both are built here in code, offline, from cited metres and NASA's own pictures; no picture or mesh is in the files, no image-to-3D model was used, and the shapes are this project's, under this repository's licence. The card says "shape built from published dimensions and pictures; details simplified".

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `mariner-2.glb` (45 KB) | Mariner 2: a hexagonal base 1.04 m across and 0.36 m thick with louvers and a gold shield, a pyramidal mast 3.66 m from the engine's bell to the omni antenna, two wings 0.76 m wide (1.83 m and 1.52 m, the short one with its 0.31 m dacron extension), the retro-rocket's gold bell, the radiometer dish and the high-gain antenna on its arm | NASA NSSDCA, "Mariner 2" (<https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1962-041A>) and JPL Horizons' header for -2, for the metres; NASA/JPL's painting PIA04594, JPL's labelled drawing of the Mariner spacecraft and NASA Glenn's photograph of the model GRC-1964-C-70182 (all on Wikimedia Commons), looked at | Public domain (NASA/JPL, NASA Glenn); the shape is this project's, under this repository's licence. The high-gain antenna's 0.8 m is an estimate from the drawing |
| `galileo-probe.glb` (63 KB) | The Galileo atmospheric probe closed in its aeroshell: the 45 degree heat shield 1.27 m across, the bolted aluminium ring, the aft cover with its mortar cover and access cover, 0.91 m in all | JPL Horizons' header for -344 ("conical, 1.27m x .91m") and NASA Science's Galileo page (<https://science.nasa.gov/mission/galileo/>), for the metres; the NASA Ames drawing "PROBE", NASA's photograph AC84-0228-3 and Ken Hodges's painting AC81-0174 (all on Wikimedia Commons), looked at | Public domain (NASA Ames, NASA); the shape is this project's, under this repository's licence. The aft cover's colour is an assumption: no free photograph of the closed probe was found |

## 3u. A French Earth imager built from dimensions and pictures — Pleiades 1A and 1B (release 1.7.8)

NORAD 38012 and 39019, CNES's two very-high-resolution optical satellites on Astrium's AstroSat-1000 platform, launched 17 December 2011 and 2 December 2012 (public #973). No agency publishes a 3D model of them that this project may use (the pictures CNES publishes through eoPortal carry no free licence). The file is built here in code, offline, from numbers on eoPortal's mission page (the three 2.3 m by 1.0 m arrays at 120 degrees on a hexagonal bus, the 65 cm Korsch telescope, the three star trackers, the X-band horn, the 940 kg mass) and from pictures that were looked at for the layout; no picture or mesh is in the file, no image-to-3D model was used, and the shape is this project's, under this repository's licence. The page gives no overall size: the hexagon, the taper and the baffle are estimates scaled from the cited panels and aperture; the row says so. Pleiades Neo (48268, 49070) is a different bus and does not wear this file.

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `pleiades.glb` (146 KB) | Pleiades 1A and 1B: a gold-blanketed hexagonal bus with a taper to the Earth end, a white baffle cylinder opening on the 65 cm telescope's dark bore (primary mirror, secondary on its spider), the X-band horn on its gimbal, S-band whips, white radiators and three star-tracker baffles on the faces, the launcher ring on the top deck, three fixed 2.3 m by 1.0 m solar arrays at 120 degrees with stays | eoPortal, "Pleiades-HR (High-Resolution Optical Imaging Constellation of CNES)" (<https://www.eoportal.org/satellite-missions/pleiades>) for the numbers; looked at only: its figures credited CNES, TAS (the outer-structure schematic, the artist's pictures, the interior and HiRI drawings, the radiometric-test photograph; no licence stated) and a photograph of a scale model at Le Bourget 2019 (CC BY-SA 4.0, Tiraden, <https://commons.wikimedia.org/wiki/File:Pl%C3%A9iades_(satellite).jpg>) | Built by Space Radar from published numbers (facts); no picture is in the file. Credit: "3D model: built by Space Radar from eoPortal's published numbers for Pleiades and from pictures of it by CNES and a scale-model photograph by Tiraden (looked at, not used)" |

## 3v. SPOT 6 and SPOT 7 built from dimensions and pictures (release 1.7.8)

NORAD 38755 (SPOT 6) and 40053 (SPOT 7, Azersky), the Airbus (EADS Astrium) 1.5 m imaging pair on one design (public #974). No agency publishes a 3D model of them that this project may use (Airbus and ESA publish none; the pictures on eoPortal and Gunter's Space Page carry no free licence). It is built here in code, offline, from cited numbers (the body, 1.55 m by 1.75 m by 2.7 m, the 5.4 m2 of solar panels, the two 200 mm NAOMI telescopes) and from pictures that were looked at for the layout; no picture or mesh is in the file, no image-to-3D model was used, and the shape is this project's, under this repository's licence. The card says "shape built from published dimensions and pictures; details simplified".

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `spot67.glb` (104 KB) | SPOT 6 and 7: a gold-blanketed box with grey radiator plates, the two black NAOMI telescope baffles side by side on the Earth face with a gold propulsion dome, the white Isoflux X-band dish, S-band antennas and star-tracker heads, the black launcher-adapter cone on the top face, and three flat solar panels standing off the body like fins round its long axis | eoPortal, "SPOT-6 and SPOT-7 (Azersky)" (<https://www.eoportal.org/satellite-missions/spot-6-7>), ESA Earth Online, "SPOT 6" (<https://earth.esa.int/eogateway/missions/spot-6/description>) and Gunter's Space Page (<https://space.skyrocket.de/doc_sdat/spot-6.htm>), for the metres; eoPortal's figures 1, 7, 8 and 9 (EADS Astrium, ISRO, Airbus Defence and Space) and Gunter's Astrium illustration, looked at only | None of the pictures is in the file (no licence stated on any: looked at only); the shape is this project's, under this repository's licence. How the panels stand, the baffles' size and the antennas' places are read off pictures, not cited |

## 3w. A commercial Earth imager built from dimensions and pictures — SkySat C series (release 1.7.8)

NORAD 41601, 41771 to 41774, 42987 to 42992 and 43797, Planet's SkySat C series (CelesTrak's SKYSAT-C1 to -C12), the production bus built by SSL for Skybox Imaging / Terra Bella (public #975). Planet publishes pictures of the craft, not a model, and no model of it is in NASA's 3D Resources; the pictures eoPortal reproduces are credited to Skybox Imaging, Space Systems Loral, SpaceX and ECAPS and are not free to derive from. It is built here in code, offline, from cited numbers (the C generation's 60 x 60 x 95 cm body and 110 kg, the 35 cm Cassegrain telescope, the aperture cover that carries the dish antenna, the body-mounted cells) and from pictures that were looked at for the layout; no picture or mesh is in the file, no image-to-3D model was used, and the shape is this project's, under this repository's licence. The sizes of the aperture ring, the cover and dish, the aluminium band and the thrusters' places are estimates read off the pictures; the row says so. The prototypes SkySat-A and -B (39418, 40072) are shorter and differently equipped and do not wear it.

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `skysat.glb` (105 KB) | SkySat C series: a 0.60 x 0.60 x 0.95 m aluminium cuboid with dark body-mounted cell arrays on all four side faces, the aperture ring and secondary mirror on spider vanes on its Earth face, the cover opened out as a flat plate carrying a champagne dish on a two-leg bipod, an aluminium band with a star-tracker baffle, a port and four thrusters on one face, the olive-gold launcher ring on the opposite end | eoPortal, "SkySat Constellation" (<https://www.eoportal.org/satellite-missions/skysat>: Table 3, the telescope and cover sentences, Figures 2, 3, 5, 11, 12, 21, 34 and 35, looked at only: credited Skybox Imaging, Space Systems Loral, SpaceX / Planet Labs, ECAPS/SSC; no licence stated); en.wikipedia "SkySat" (read for the disagreeing prototype figures); a bench photograph (CC BY 2.0, jurvetson, <https://commons.wikimedia.org/wiki/File:Skybox_Flat_Sat_Demo_(5474959925).jpg>) looked at, nothing taken from it | Built by Space Radar from published numbers (facts); no picture is in the file. Credit: "3D model: built by Space Radar from eoPortal's published numbers for the SkySat C series and from pictures of it by Space Systems Loral and Skybox Imaging (looked at, not used)" |

## 3x. A navigation satellite built from dimensions and pictures — BeiDou-3 MEO, CAST type (release 1.7.8)

NORAD 43001, 43002, 43107, 43108, 43207, 43208, 43245, 43246, 43581, 43582, 43602, 43603, 43622, 43623, 43647, 43648, 43706, 43707, 44542, 44543, 44793, 44794, 44864, 44865, 58654, 58655, 61186 and 61187: CelesTrak's BEIDOU-3 M1 to M28, the medium-orbit satellites of BeiDou-3 (public #987; earlier notes #429, #513). No agency publishes a 3D model of them that this project may use (CAST, SECM and the China Satellite Navigation Office publish none; NASA's 3D Resources on GitHub carry none). It is built here in code, offline, from the dimensions published for the CAST-built type (the bus of 1.68 x 1.30 x 1.30 m with a 1.00 x 1.30 x 0.85 m block on its Earth face and 20.44 m² of solar cells) and from pictures that were looked at for the layout; no picture or mesh is in the file, no image-to-3D model was used, and the shape is this project's, under this repository's licence. Twelve of the 28 are CAST's (M1 to M6, M13, M14, M17, M18, M23, M24); M7 to M12, M15 and M16 are SECM's smaller design and eight more are not confirmed either way, so those wear the file as the kind of thing. The positions of the parts, the wings' panel shape and the colours are estimates; the row says so.

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `beidou-3-meo.glb` (91 KB) | BeiDou-3 MEO, CAST type: a dark-foil box with a blue-grey block on its Earth face carrying a round array of 28 tan cups, a laser-retroreflector plate and an inter-satellite-link plate on the deck beside it, a separation ring on the far deck, two three-panel wings on V yokes | "Precise orbit determination for BDS satellites", Satellite Navigation 2 (2021), Table 2 (<https://satellite-navigation.springeropen.com/articles/10.1186/s43020-021-00062-y/tables/2>); "Study of the SRP model for BDS-3 satellites SVN C223 and C222", Satellite Navigation (2025), Table 2 (<https://satellite-navigation.springeropen.com/articles/10.1186/s43020-025-00166-9/tables/2>); Dilssner et al., ESA/ESOC, IGS Workshop 2018 (<https://files.igs.org/pub/resource/pubs/workshop/2018/IGSWS-2018-PY02-03.pdf>); Gunter's Space Page, "BD-3 M (Type 1)" (<https://space.skyrocket.de/doc_sdat/bd-3m.htm>); looked at only: the renders and the mechanical drawing in ESA/ESOC's slides (credited SECM and CAST; no licence stated), a news rendering (CC BY 4.0, China News Service, <https://commons.wikimedia.org/wiki/File:Chinese_news_rendering_of_Beidou_satellite.png>) and museum mockups of the IGSO/GEO type (CC BY-SA 4.0 and CC BY 4.0, Commons) | Built by Space Radar from published numbers (facts); no picture is in the file. Credit: "3D model: built by Space Radar from the dimensions published for BeiDou-3's CAST-built medium-orbit satellites and from pictures of them by ESA/ESOC, CAST and SECM (looked at, not used)" |
## 3y. A launcher's fourth stage built from dimensions and ISRO's photographs — the PSLV PS4 (release 1.8.0)

CelesTrak's PSLV R/B (and PSLV R/B(1)): the fourth stage of ISRO's Polar Satellite Launch Vehicle, the stage that stays in orbit (public #1171). It was first built in release 1.4.0 and held, because the pictures then found disagreed about where its platform sits; this release found why: the gold case and the big dark nozzle of that earlier build are the THIRD stage's, which hangs under the fourth in ISRO's photographs (its nozzle is marked "PS3") and stays attached through the coast. It is rebuilt here in code, offline, from the dimensions published for the stage and from five of ISRO's own photographs on Wikimedia Commons, all GODL-India (the Government Open Data Licence of India); the photographs were looked at, none is in the file, no image-to-3D model was used, and the shape is this project's, under this repository's licence. The stage's length and tank width are the ones the 1.4.0 build quoted from ISRO's mission brief; the skirt, ring, struts and platform are read off the photographs against the 2.0 m third stage and the PSLV's 2.8 m diameter, and the two engines are not seen in any picture. The row says so.

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `pslv-ps4.glb` (94 KB) | PSLV PS4: a black ribbed skirt flaring to a white ring 2.8 m across, an open ring of struts with four gold helium spheres in it, the equipment platform with black and gold boxes and blue harness runs, and on it the 1.34 m stainless-steel propellant tank with welded bands and a domed top ending in a black adapter ring; two engines under the tank | Wikipedia, "Polar Satellite Launch Vehicle" (<https://en.wikipedia.org/wiki/Polar_Satellite_Launch_Vehicle>, CC BY-SA 4.0: twin 7.4 kN engines, 1 600 to 2 500 kg of MMH and MON, the Kevlar third-stage case, PS3 attached during the coast; facts only); ISRO photographs on Commons, GODL-India, looked at: "PSLV-C11 Fourthstage" (<https://commons.wikimedia.org/wiki/File:PSLV-C11_Fourthstage.jpg>), "PSLV-C44 Third and Fourth stages at Stage Preparation Facility" (<https://commons.wikimedia.org/wiki/File:PSLV-C44_Third_and_Fourth_stages_at_Stage_Preparation_Facility.jpg>), "PSLV-C55, TeLEOS-2 - Third and fourth stage combined stack being integrated with interstage" (<https://commons.wikimedia.org/wiki/File:PSLV-C55,_TeLEOS-2_-_Third_and_fourth_stage_combined_stack_being_integrated_with_interstage.webp>), "PSLV-C52, EOS-04 (aka RISAT-1A) - Assembled third stage (PS3) and fourth stage (PS4) stack being hoisted" and "PSLV-C54, EOS-6 (aka Oceansat-3) - Oceansat-3 on PSLV fourth stage" (both on Commons under those titles) | Built by Space Radar from published numbers (facts); no picture is in the file. Credit: "3D model: built by Space Radar from published dimensions and ISRO's photographs of the stage (GODL-India), compared with them" |

## 3z. A navigation satellite built from dimensions and pictures — BeiDou-3 IGSO, CAST's DFH-3B bus (release 1.8.0)

NORAD 44204, 44337 and 44709 (CelesTrak's BEIDOU-3 IGSO-1, -2 and -3), and as the kind of thing 43683, 45344, 45807 and 56564 (BEIDOU-3 G1 to G4): BeiDou-3's inclined geosynchronous and geostationary craft (public #1153). No agency publishes a 3D model of them (CAST and the China Satellite Navigation Office publish none; NASA's 3D Resources on GitHub carry none). It is built here in code, offline, from the body CSNO's metadata gives for the IGSO craft (2.098 x 2.358 m across and 3.602 m long, 17.7 m² of cells a wing: as quoted by Xia et al. in an open-access paper) and from CSNO's rendering of the craft on orbit, which that paper reproduces under CC BY 4.0, and two museum mockups, looked at; no picture or mesh is in the file, no image-to-3D model was used, and the shape is this project's, under this repository's licence. The hexagonal reflector's and the dishes' sizes are the paper's own assumptions (CSNO does not give them); the row says what is cited and what is not.

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `beidou-3-igso.glb` (110 KB) | BeiDou-3 IGSO: a gold-foil box 2.358 x 2.098 x 3.602 m with a round array of cups on its Earth deck, a white panel on its Sun face, a hexagonal lattice reflector 4.7 m across on a boom and two white 1.0 m dishes on stays, all looking at the Earth, and two wings of three panels | Xia et al., "Advancing the Solar Radiation Pressure Model for BeiDou-3 IGSO Satellites", Remote Sensing 14(6), 1460 (2022) (<https://doi.org/10.3390/rs14061460>, CC BY 4.0: the body, the areas, the payloads, Figure 1); "Precise orbit determination for BDS satellites", Satellite Navigation 2 (2021), Table 2 (<https://link.springer.com/article/10.1186/s43020-021-00062-y/tables/2>); looked at only: museum mockups on Commons (CC BY-SA 4.0 and CC BY 4.0, "Beidou satellite mockup at FING UNLP 01" to "03" and "Beidou-3 Satellite Mockup") | Built by Space Radar from published numbers (facts); no picture is in the file. Credit: "3D model: built by Space Radar from the body dimensions CSNO published for BeiDou-3's IGSO craft (as quoted by Xia et al., CC BY 4.0) and from CSNO's rendering and museum mockups of the craft (looked at, not used)" |
## 3z. Navigation satellites built from dimensions and pictures — QZS-1R, QZS-3, QZS-6, QZS-7 and the Galileo IOV craft (release 1.8.0)

NORAD 49336 (QZS-1R), 42917 (QZS-3), 62876 (QZS-6), 100270 (QZS-7) and 37846, 37847 and 38857 (GSAT0101 to GSAT0103, the Galileo In-Orbit Validation craft), read in the live saved catalogue of 2026-11-04 (internal #751). No agency publishes a 3D model of them that this project may use (the Cabinet Office of Japan, EUSPA and ESA publish pictures and dimension drawings; NASA's 3D Resources on GitHub carry none). Each is built here in code, offline, from published numbers and from pictures; no picture or mesh is in a file, no image-to-3D model was used, and the shapes are this project's, under this repository's licence. The Cabinet Office's satellite-information documents (SPI-QZS1R_A, SPI-QZS3_F, SPI-QZS6, SPI-QZS7) give each craft's wings, body, height, antenna-cover area and, for QZS-3 and QZS-7, the angles or normals of two reflectors; the sizes of the reflectors and the tiles on the bus are read off its figures and renders and are estimates, which the rows say. QZS-6 wears the QZS-1R file (the same 8 271 mm wings, 2 359 mm body and 2.3 m2 cover; its three small extra antennas are not drawn). The Galileo IOV file is built from EUSPA's metadata (a box 2.611 x 1.149 x 1.149 m, arrays of 5.000 x 1.082 m, the antenna and retroreflector places), ESA's 13 m span and ILRS's 84 corner cubes. Release 1.8.0 also gives NavIC's wings their cited 2.15 x 1.8 m panels (`irnss.glb`, rebuilt) and cites MetOp's wing (eight panels of 1 m by 5 m, ESA) and PAZ's design (eoPortal, DLR) in the rows of `metop` and `terrasar-x`; PAZ (NORAD 43215) now wears `terrasar-x.glb`.

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `qzs-1r.glb` (72 KB) | QZS-1R and QZS-6: a black body 2.36 m by 2.4 m with silver tiles and radiators, an octagonal L-band patch in a frame on the Earth deck (5.4 m from the nozzle), two wings of two panels, 18.9 m tip to tip | Cabinet Office of Japan, "QZS-1R Satellite Information", SPI-QZS1R_A, and "QZS-6 Satellite Information", SPI-QZS6 (<https://qzss.go.jp/en/technical/qzssinfo/index.html>), for the metres; the Cabinet Office's renders of QZS-1R and QZS-6 on Wikimedia Commons (CC BY 4.0), looked at | Built by Space Radar from published numbers (facts); the renders are not in the file. Credit: "3D model: built by Space Radar from the dimensions in the Cabinet Office of Japan's satellite information; compared with renders from the Quasi-Zenith Satellite System website (CC BY 4.0)" |
| `qzs-3.glb` (78 KB) | QZS-3: the same bus with a 2.1 m2 octagonal patch, an oval 3 m by 4 m reflector hung from the bottom of one face and a 1 m reflector near the top of the other, 7.0 m deep | Cabinet Office of Japan, "QZS-3 Satellite Information", SPI-QZS3_F (revision F, 28 March 2025), for the metres and the reflector angles; the Cabinet Office's renders of QZS-3 on Wikimedia Commons (CC BY 4.0), looked at | as above |
| `qzs-7.glb` (79 KB) | QZS-7: the QZS-1R bus with two reflectors set by the cited normals | Cabinet Office of Japan, "QZS-7 Satellite Information", SPI-QZS7 (19 October 2026), for the metres and the reflector normals; the Cabinet Office's graphics of QZS-7 on Wikimedia Commons (CC BY 4.0), looked at | as above |
| `galileo-iov.glb` (65 KB) | Galileo IOV (GSAT0101 to 0103): a dark blanketed box 2.611 x 1.149 x 1.149 m with pale jigsaw radiator panels on its wing sides and bronze brackets, a hexagonal array of 37 cream cups at EUSPA's phase-centre place, a plate of 84 corner cubes, small antennas and sensors, a lattice frame with a dish, a pale cross on the clock end, two two-panel arrays of 5.0 x 1.082 m on thin arms with orange drives, 13 m tip to tip | EUSPA, "Galileo Satellite Metadata" (<https://www.gsc-europa.eu/support-to-developers/galileo-satellite-metadata>), section 6.1; ESA, "The first four satellites" (<https://www.esa.int/Applications/Satellite_navigation/Galileo/The_first_four_satellites>); ILRS, Galileo-101 to -104 (<https://ilrs.cddis.eosdis.nasa.gov/missions/satellite_missions/current_missions/ga01_general.html>); a picture of a scale model of an IOV satellite (Science Museum Group, made by Paragon Creative, CC BY 4.0, <https://commons.wikimedia.org/wiki/File:Galileo_satellite_model.jpg>) and a photograph of a model by Pouyana (CC BY-SA 3.0, <https://commons.wikimedia.org/wiki/File:GalileoSatModel.jpg>), both looked at | Built by Space Radar from published numbers (facts); the pictures are not in the file. Credit: "3D model: built by Space Radar from EUSPA's and ESA's published dimensions; compared with a picture of a scale model of a Galileo IOV satellite (Science Museum Group, Paragon Creative, CC BY 4.0)" |

## 3q. CHEOPS, built from dimensions (release 1.7.5)

NORAD 44874. ESA and Switzerland have published no 3D model of CHEOPS that may be reused (NASA's 3D Resources on GitHub and science.nasa.gov/3d-resources, read 2026-11-03: none; ESA's terms forbid derivatives). It is built here in code, offline, from published metres, and the pictures of it were LOOKED AT ONLY: no picture, mesh or lettering is in the file, no image-to-3D model was used, and the shape is this project's, under this repository's licence.

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `cheops.glb` (114 KB) | CHEOPS: a regular hexagonal platform 1.05 m across the flats on its 0.937 m launcher ring, the 0.30 m-aperture telescope on its deck behind a black baffle with its copper-coloured cover, two star-tracker heads on brackets, two white instrument radiators on the focal-plane housing, and the three-panel Sun shield with the blue solar array wrapped round the platform's back (1.55 m tall, 1.49 m wide). Cover drawn closed, as launched. | ESA's CHEOPS paper model (<https://sci.esa.int/documents/34122/36173/1567260328395-CHEOPS_paper_model.pdf>, for the stated size and the layout of every part); Benz et al., "The CHEOPS mission", Experimental Astronomy 51 (2021), arXiv:2009.11633 (<https://arxiv.org/abs/2009.11633>, for the platform, the radiators on the three anti-Sun faces, the fixed Sun shield carrying the arrays, the 320 mm mirror, the baffle and cover, the star trackers); ESA, "Designing and building Cheops" (<https://www.esa.int/Science_Exploration/Space_Science/Cheops/Designing_and_building_Cheops>); eoPortal (<https://www.eoportal.org/satellite-missions/cheops>) and the University of Bern (<https://cheops.space.unibe.ch/mission/spacecraft>) for the platform, the shield and the size; pictures looked at: ESA's illustration "CHEOPS spacecraft" (CC BY-SA 3.0 IGO) and two ESA infographics (CC BY-SA 3.0 IGO), the University of Bern's photographs "Unibe CHEOPS 020 20200616 1200" and "Unibe space 01963 201801 1200" (CC BY-SA 4.0), all on Wikimedia Commons | Built by Space Radar from the published numbers; none of the pictures or documents is in the file. The paper model's own scale (1:15) does not fit its stated size and the stated size was used (see the registry row) |

## 3r. Insight-HXMT (Huiyan), built from published dimensions and pictures (release 1.7.5, craft batch)

China's first X-ray astronomy satellite (NORAD 42758, launched 2017-06-15) had no shape of its own: it wore the generic space telescope. No agency publishes a 3D model of it (the Institute of High Energy Physics of the Chinese Academy of Sciences publishes none; NASA's 3D Resources has none of this craft; read 2026-11-03). `hxmt.glb` is built here in code, offline, from published dimensions and the pictures below; no picture or mesh is in the file, no image-to-3D model was used, and the shape is this project's, under this repository's licence. The card says "shape built from published dimensions and pictures; details simplified". The two solar wings' size is an estimate against the platform: no page opened gives it.

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `hxmt.glb` (158 KB) | Insight-HXMT: a gold-foil platform cabin 2.0 x 2.0 x 1.7 m with its radiators, ports and the launcher's adapter ring; the payload cabin on top (1.9 x 1.6 x 1.0 m) with the 18 HE detector modules, 19 cm across, on their plate with slat collimators, the three LE and three ME boxes, the two star trackers and the tall sun-shielding board behind them; two wings of three panels each | Zhang et al., "Overview to the Hard X-ray Modulation Telescope (Insight-HXMT) Satellite" (<https://arxiv.org/abs/1910.09613>) and Zhang et al., "Insight-HXMT on-orbit thermal control status and thermal deformation impact analysis" (<https://arxiv.org/abs/2311.06529>), for the layout, the 19 cm modules and the instruments; slide 5 of Zhang Shu's IACHEC talk for the payload's 1900 x 1600 x 1000 mm; the Wikipedia infobox for 2.0 x 2.0 x 2.8 m; IHEP's artist's rendering "HXMT rendering.jpg" (<https://commons.wikimedia.org/wiki/File:HXMT_rendering.jpg>), looked at; CAD pictures in two IHEP talks (Zhang Shuang-Nan, 2020; Zhang Shu, IACHEC) and the overview paper's figures, looked at only | IHEP's rendering and arXiv 2311.06529: CC BY 4.0, credit "Institute of High Energy Physics, Chinese Academy of Sciences" and "Zhang et al., arXiv 2311.06529"; the talks' CAD pictures and the overview paper (arXiv non-exclusive licence): looked at only, not reproduced. The shape is this project's, under this repository's licence |

## 3s. A telescope built from dimensions and pictures — the Einstein Probe (release 1.7.5)

NORAD 58753, the Chinese Academy of Sciences' X-ray time-domain telescope with ESA and the Max Planck Institute for Extraterrestrial Physics, launched 9 January 2024 (public #972). No agency publishes a 3D model of it that this project may use (NASA's 3D Resources on GitHub, the whole tree, read 2026-11-03: none; ESA's pictures forbid derivative works). It is built here in code, offline, from cited numbers (mass, instrument counts, the optics' sizes) and from pictures read for the layout; no picture or mesh is in the file, no image-to-3D model was used, and the shape is this project's, under this repository's licence. The card says "shape built from published dimensions and pictures; details simplified".

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `einstein-probe.glb` (113 KB) | The Einstein Probe: twelve white square lobster-eye (WXT) modules in a fanned ring, each with a dark green optic window, round two follow-up (FXT) cylinders with their gold-coated mirror shells; the gold-foil payload cabin with its sunshade; the grey and white bus with its equipment deck, brass legs and perforated tube; two three-panel solar wings | ESA's "Einstein Probe factsheet" (<https://www.esa.int/Science_Exploration/Space_Science/Einstein_Probe_factsheet>) and Yuan, Zhang, Chen and Ling, "The Einstein Probe Mission" (<https://arxiv.org/abs/2209.09763>) for the numbers: 1450 kg, twelve WXT modules, 36 optics of 42.5 mm a module, two FXT units of 54 shells; two China News Service illustrations (Wikimedia Commons, "Einstein Probe illustration.png" and "爱因斯坦探针卫星.png", CC BY 4.0, China News Service) for the layout and the colours; the paper's CAD view and photograph of the qualification model (figures 18 and 19) and its module and FXT drawings (figures 7, 12, 13), looked at only | CC BY 4.0 for the two illustrations (credit: China News Service), looked at with credit, nothing of them in the file; the paper's figures are the authors' and were looked at only. The shape is this project's, under this repository's licence. The bus, the cabin and the wings' sizes are estimates read off the pictures (no page gives them) |

## 3t. A telescope built from dimensions and pictures — SVOM (release 1.7.5)

NORAD 60089, the Sino-French gamma-ray-burst satellite of CNES, CNSA and the Chinese Academy of Sciences, launched 22 June 2024 on a Long March 2C (public #971). No agency publishes a 3D model of it that this project may use (NASA's 3D Resources on GitHub and CNES's pages carry none; the pictures CNES and the SVOM collaboration publish are not free to derive from). It is built here in code, offline, from cited numbers (the mass, the ECLAIRs mask's size and height above its detectors, the GRM's detector size and 30 degree tilt, the MXT's and the VT's optics) and from pictures that were looked at for the layout; no picture or mesh is in the file, no image-to-3D model was used, and the shape is this project's, under this repository's licence. The body's size and the wings' are estimates scaled from the cited mask and VT; the row says so.

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `svom.glb` (151 KB) | SVOM: a gold-blanketed two-tier body with white radiator panels, the deck carrying ECLAIRs' 54 cm coded mask on its box, the MXT's drum with its square window and open door, the red-capped VT barrel and the three GRM heads tilted 30 degrees, whip antennas, the launcher-adapter ring with its cone and ribs, two three-panel wings | Cordier et al., "The SVOM mission: its profile and its system" (<https://arxiv.org/abs/2604.24257>); Schanne et al., "The ECLAIRs GRB-trigger telescope on-board the future mission SVOM" (<https://arxiv.org/abs/1508.05851>); the SVOM consortium's slides (<https://indico.in2p3.fr/event/27290/sessions/17075/attachments/73196/105010/SVOM_GDROG2022.pdf>); svom.eu, "The SVOM mission" (<https://www.svom.eu/en/the-svom-mission/>); looked at only: CNES/GEKO's illustration (CC BY-SA 3.0, <https://commons.wikimedia.org/wiki/File:SVOM_from_%27Target_of_Opportunity%27_video.jpg>), the pictures on svom.eu (credited CNES, IAM CAS, SECM; no licence stated) and a photograph of a prototype ECLAIRs mask (CC BY-SA 4.0, Sinucep, <https://commons.wikimedia.org/wiki/File:ECLAIRs_coded_mask.jpg>) | Built by Space Radar from published numbers (facts); no picture is in the file. Credit: "3D model: built by Space Radar from the mission papers' published numbers for SVOM and from pictures of it by CNES and the SVOM collaboration (looked at, not used)" |

## 3aa. Radar and weather craft built from dimensions and pictures — RADARSAT-2, the RCM, COSMO-SkyMed in two generations and Elektro-L (release 1.9.0)

NORAD 32382 (RADARSAT-2); 44322, 44323 and 44324 (RCM-1, -3, -2); 31598, 32376, 33412 and 37216 (COSMO-SKYMED 1 to 4); 44873, 51444 and 67304 (CSG-1 to -3); 41105, 44903, 55506 and 67756
(ELEKTRO-L 2 to 5): public #980, #981 and #997. Each wore the generic radar blade (the radar craft) or the geostationary bus (Elektro-L); each now has a mesh of its own, built in code. The first
generation of COSMO-SkyMed and its second generation are two files, and so are RADARSAT-2 and the RADARSAT Constellation Mission (the issues ask for it, and the drawings differ: bus, arrays,
antenna). NASA's 3D Resources has only RADARSAT-1 of these craft (already shipped as `radarsat1.glb`); no agency publishes a model of the others under terms this project can use. No image-to-3D
model was used: each file was written in code from numbers on eoPortal (ESA) and Russian Wikipedia, each opened and quoted in its `registry/models.yaml` row with what is NOT cited named beside it.
THE RADAR PAGES' PICTURES ARE NOT FREE (ASI, TAS-I, MDA, the CSA and ESA as eoPortal shows them): they were looked at for the layout, are not in any file, and are named in the rows with that said.
Elektro-L's three photographs of a 1:5 model are CC BY-SA, credited below, looked at the same way. Their cards say "shape built from published dimensions and pictures; details simplified".
No page gives the bus of the two COSMO-SkyMed generations or of the RCM in metres; those, and the arms and wings of COSMO-SkyMed, were read off the agencies' drawings by the cited antenna sizes, and the rows say so.

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `radarsat-2.glb` (69 KB) | RADARSAT-2: a 3.7 m gold bus standing on the back of a 15 m antenna of four sub-array panels, two three-panel wings along the antenna's axis on open triangular yokes, stays from the bus to the antenna | eoPortal (<https://www.eoportal.org/satellite-missions/radarsat-2>) for MDA's numbers; MDA's line drawing and artist's render on that page, looked at (read 2026-11-05) | numbers are facts; the pictures are MDA's and are not in the file |
| `rcm.glb` (75 KB) | The RADARSAT Constellation Mission (RCM-1, -2, -3): a 3.5 m box bus standing on the 6.88 m antenna's two deployed halves, struts to each half, four AIS whips, one leaning solar array of two halves and the keep-alive array | eoPortal (<https://www.eoportal.org/satellite-missions/rcm>) for the antenna, the arrays and the fittings; MDA's and the CSA's labelled drawings and a clean-room photograph on that page, looked at (read 2026-11-05) | numbers are facts; the pictures are MDA's and the CSA's and are not in the file |
| `cosmo-skymed.glb` (58 KB) | COSMO-SkyMed, first generation: a gold box bus with the 5.7 m by 1.4 m antenna of forty tiles on its Earth end and two four-panel arrays, 18.3 m2 in all, on booms | eoPortal (<https://www.eoportal.org/satellite-missions/cosmo-skymed>); ASI's drawing and render and TAS-I's photograph of the antenna on that page, looked at (read 2026-11-05) | numbers are facts; the pictures are ASI's and TAS-I's and are not in the file |
| `csg.glb` (65 KB) | COSMO-SkyMed Second Generation: a taller gold bus with a payload module and a ring antenna, the 5.7 m by 1.4 m antenna of ten macro-tiles, bronze-faced, two four-panel arrays on hexagon-cut frames | eoPortal (<https://www.eoportal.org/satellite-missions/cosmo-skymed-second-generation>); TAS-I's drawings and ESA's render on that page, looked at (read 2026-11-05) | numbers are facts; the pictures are TAS-I's and ESA's and are not in the file |
| `elektro-l.glb` (64 KB) | Elektro-L: an eight-sided black body under a white Earth deck with two black scanner units, a gold-ringed helix, a white disc antenna and two black dishes, and one three-panel wing of 8.17 m2 | Russian Wikipedia (<https://ru.wikipedia.org/wiki/Электро-Л>) for the array's area; three photographs of a 1:5 model: Pavel Kolotilov, "Model of Electro-L Meteo-satellite, Paris Air Show 2011" (<https://commons.wikimedia.org/wiki/File:Model_of_Electro-L_Meteo-satellite,_Paris_Air_Show_2011.jpg>, CC BY-SA 3.0), Bin im Garten, "ILA Berlin 2012 PD 062" (<https://commons.wikimedia.org/wiki/File:ILA_Berlin_2012_PD_062.JPG>, CC BY-SA 3.0) and MKonair, "Electro-L Cebit 2011" (<https://commons.wikimedia.org/wiki/File:Electro-L_Cebit_2011.jpg>, CC BY-SA 2.0) (read 2026-11-05) | numbers are facts; the photographs are looked at and not in the file |
| all five craft (six files) | The shapes | this project | this repository's licence: `registry/models.yaml`, rows `radarsat-2`, `rcm`, `cosmo-skymed`, `csg`, `elektro-l` |

**Credit lines:**
`3D model: built by Space Radar from published dimensions (eoPortal, ESA) and MDA's drawing and render of RADARSAT-2, looked at for the layout`;
`3D model: built by Space Radar from published dimensions (eoPortal, ESA) and MDA's and the CSA's drawings and photograph of the RCM, looked at for the layout`;
`3D model: built by Space Radar from published dimensions (eoPortal, ESA) and ASI's and TAS-I's drawings, render and photographs of COSMO-SkyMed, looked at for the layout`;
`3D model: built by Space Radar from published dimensions (eoPortal, ESA) and TAS-I's and ESA's pictures of COSMO-SkyMed Second Generation, looked at for the layout`;
`3D model: built by Space Radar from the published solar-array area and photographs of the Elektro-L model by Pavel Kolotilov (CC BY-SA 3.0), Bin im Garten (CC BY-SA 3.0) and MKonair (CC BY-SA 2.0)`

No logo, lettering, flag or insignia is on any of the five. ASI, TAS-I, MDA, the CSA, ESA, NPO Lavochkin and Roscosmos do not endorse Space Radar, and none of them made or approved these shapes.

## 4. Runtime data sources

The app calls these from the visitor's browser. Nothing here is redistributed in this repository —
but **if you fork this and put it online, every one of your visitors becomes a client of these
services from their own IP.** Read §4.1 before you deploy.

| Service | What it provides | Terms | Credit line | Link |
|---|---|---|---|---|
| CelesTrak | GP/OMM orbital elements: stations, visual, active, last-30-days, Starlink supplemental; and the satellite catalogue (`satcat.csv`), read only when the debris view is opened, for its count by height and the orbit each piece of debris is drawn on; and, since 1.7.6, the element sets of debris and spent rocket bodies (`gp.php?NAME=DEB` and `NAME=R/B`), asked for once a day by the harvester, never by a visitor's browser, and cut into the quantised tiles the debris view places its dots from (`data/v1/tiles/tracked/`) | Free; a published usage policy with enforced rate limits (§4.1) | Orbital data: CelesTrak (T. S. Kelso) | <https://celestrak.org> |
| The Space Devs — Launch Library 2 | upcoming launches, pads, providers; since 2026-10-08 also the launches of the last days, the active stations with the vehicles docked to them, and the people flagged as in space (names, agency and launch date only: no portraits, no biographies) | Free to 15 requests/hour/IP; **no published licence** (§4.2) | Launch data by The Space Devs | <https://thespacedevs.com/llapi> |
| NASA — DSN Now | live Deep Space Network dish↔spacecraft links | NASA content is generally not copyrighted; this endpoint is undocumented (§4.3) | NASA Deep Space Network | <https://eyes.nasa.gov/dsn/> |
| NOAA SWPC | planetary K-index forecast | US Government work, public domain (§4.4) | Space weather: NOAA SWPC | <https://www.swpc.noaa.gov> |
| NOAA SWPC | today's sunspot groups (the solar region summary as JSON), fetched once when the camera is close to the Sun | US Government work, public domain (§4.4) | Today’s sunspot groups: NOAA Space Weather Prediction Center, solar region summary | <https://services.swpc.noaa.gov/json/solar_regions.json> |
| NOAA SWPC | solar flares (the edited events list as JSON: class, peak time and region of each X-ray flare), fetched once when the camera is close to the Sun | US Government work, public domain (§4.4) | Solar flares: NOAA Space Weather Prediction Center, edited events list | <https://services.swpc.noaa.gov/json/edited_events.json> |
| NASA DONKI | coronal mass ejections (start, direction, half-angle and speed of each analysed CME), read only from our saved copy | No licence named; "as is", "as a courtesy to the community" (§4.4, the note on the Sun's activity) | Coronal mass ejections: NASA DONKI (Moon to Mars Space Weather Analysis Office and CCMC) | <https://ccmc.gsfc.nasa.gov/tools/DONKI/> |
| IAU Minor Planet Center | comet orbital elements (`CometEls.txt`) | **Copyrighted**; redistributable only with the source clearly specified (§4.5) | Comet elements: IAU Minor Planet Center | <https://minorplanetcenter.net> |
| NASA GIBS | today's clouds: GOES-East, GOES-West and Himawari Band 13 infrared, every 10 min | NASA "full and open sharing"; an acknowledgement is asked for (§4.13) | the acknowledgement in §4.13, verbatim, plus NOAA and JMA for the satellites | <https://nasa-gibs.github.io/gibs-api-docs/> |
| NASA GIBS | the Earth close up: Blue Marble with shaded relief, 500 m, map tiles fetched when the camera is within about 4 000 km of the ground | NASA "full and open sharing"; an acknowledgement is asked for (§4.13) | the line in §4.16, which carries the acknowledgement | <https://nasa-gibs.github.io/gibs-api-docs/> |
| NASA GIBS | Earth data overlays: sea temperature, sea ice, chlorophyll, vegetation, rain, aerosol, water vapour; one picture when a visitor or a trip asks | NASA "full and open sharing"; an acknowledgement is asked for (§4.13) | the acknowledgement in §4.13, and each data set's makers in §4.19 | <https://nasa-gibs.github.io/gibs-api-docs/> |
| NASA GIBS | Earth events, Compare dates: VIIRS on NOAA-20 corrected reflectance, true colour (NASA LANCE), one event's place on two days, two pictures when a visitor opens it | NASA "full and open sharing"; an acknowledgement is asked for (§4.13) | the acknowledgement in §4.13; each side of the swipe says "NASA GIBS, VIIRS on NOAA-20, true colour" and its date | <https://nasa-gibs.github.io/gibs-api-docs/> |
| GDACS (EC Joint Research Centre) | tropical cyclones now: centre, status, top wind on the track | EU-owned content, CC BY 4.0 by the Commission's reuse decision; GDACS calls it "purely indicative" (§4.14) | Tropical cyclones: GDACS, European Commission Joint Research Centre (CC BY 4.0) | <https://www.gdacs.org> |
| NOAA nowCOAST | lightning now: strike density over the last fifteen minutes, from the ground networks NLDN and GLD360, 25° S to 80° N and 110° E eastward to 0° W | US Government work, public domain; a "Level 5" derived product "appropriate for public distribution" (§4.17) | Lightning: strike density from NOAA nowCOAST, made by the NWS Ocean Prediction Center | <https://nowcoast.noaa.gov> |
| NASA Solar System Treks | map tiles of the Moon and Mars, fetched when the camera is close: LRO WAC mosaic (to 83 m per pixel), THEMIS daytime infrared mosaic (to 162 m) as detail over our colour map, and the LOLA and MOLA-HRSC shaded relief re-lit by the Sun | NASA content; HRSC CC BY-SA 3.0 IGO, "generally are not subject to copyright in the United States" (§4.16) | the two lines in §4.16, in the Sources panel while those tiles are on screen | <https://trek.nasa.gov> |

Also named in `site/js/data/sources.js` so the status panel can say "could not look" about them by
name, but **not reachable from a browser** (no `Access-Control-Allow-Origin`) and therefore never
actually fetched by the app: NASA/JPL Small-Body Database, JPL Horizons, and Space-Track (which also
needs a login). Their credit lines are carried in the same file.

**Mission events (not a runtime source).** The dated events on a mission's card
(`registry/missions.yaml`: the Voyagers, New Horizons, Juno, Webb, Apollo 11, Perseverance, the
International Space Station) are facts read from NASA's own pages (NASA Science, nasa.gov and the NSSDCA catalogue) on the
date in that file, the page named on the mission's row or on the event's own and linked from the card ("Dates and figures: NASA
Science, Voyager 1"). The sentences are ours. NASA content is generally not subject to copyright
in the United States; nothing of those pages is copied here but dates and distances.

**Mission paths (bundled data, not a runtime source).** The files in `site/data/eph/`
(`registry/ephemerides.yaml`, built by `scripts/build_ephemerides.py`) are state vectors from the
**JPL Horizons On-Line Ephemeris System** (NASA/JPL-Caltech, Solar System Dynamics Group;
<https://ssd.jpl.nasa.gov/horizons/>), asked for through its public API on the day in
`site/data/eph/manifest.json`, thinned and packed by this project: the Voyagers, the Pioneers, New
Horizons, Juno, Cassini, Galileo, Webb, Mars 2020's cruise, OSIRIS-APEX and the asteroid Apophis.
The manifest names, for each craft, the Horizons id, the trajectory solution Horizons printed, the
span, and how far the packed file strays from Horizons' own positions. A work of the US
government, free to use with credit; the card of a craft drawn from its file says "Drawn from JPL
Horizons". Between samples the curve is ours (cubic Hermite), and the card says how good it is.

### 4.1 CelesTrak — read this before you deploy a fork

CelesTrak's [usage policy](https://celestrak.org/usage-policy.php) (Dr. T. S. Kelso, 2026 May 15,
updated 2026 May 22) is not advisory. The rules that bind a public app, quoted exactly:

> Only download the data you need, when you are going to use it, and only download data once per
> update. For GP data, updates are once every 2 hours.

> For SupGP data, which updates on different schedules for different constellations, please use 2
> hours, as well.

> Most importantly, we send HTTP error responses when users are exceeding limits or using incorrect
> (long-outdated) URLs (e.g., HTTP 301, 403, 404, 50x). M2M (machine-to-machine) software should
> immediately stop querying when it receives any non-HTTP 200 responses and report the results to a
> human for investigation. Repeatedly ignoring them will end up sending your IP address to the
> firewall.

> Please realize that CelesTrak supports hundreds of thousands of unique IP addresses each day and
> millions each month. We need to ensure all users respect our resource limitations in order to be
> able to continue to provide reliable service.

`site/js/data/sources.js` is written to honour this: a 3-hour floor per file, one in-flight request
per source, the *attempt* timestamp (not the success timestamp) gating the next fetch so a failing
source cannot become a retry loop, and an HTTP 403 recorded as "has not published a new file since
our last download" and **never retried inside the cadence window**. If you change the cadence
constants, you are changing whether this app complies. Don't.

CelesTrak asks for use within policy rather than for a specific credit string; the line in the table
is courtesy, and it is the one the app shows.

### 4.2 The Space Devs — Launch Library 2

Their [API page](https://thespacedevs.com/llapi) states the rate limit and nothing else:

> Please note : all the API data is available at no cost for up to 15 requests per hour. For higher
> access rates, please check our Patreon

The site footer reads `2020-2026 Copyright TheSpaceDevs`. **They publish no licence and no
attribution requirement that could be found.** "Launch data by The Space Devs" is the credit the
community uses and the one this app shows, but it is courtesy, not a term we can point at. Treat
the absence of a licence as a real risk, not as permission: if you build something commercial on
this data, ask them.

### 4.3 NASA — DSN Now

`https://eyes.nasa.gov/dsn/data/dsn.xml` is the feed behind NASA's public DSN Now page. It is
undocumented, has no SLA, and may change shape without notice; the app draws nothing older than 30
minutes. NASA's [media usage guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/)
apply to the content: NASA material is generally not subject to copyright in the United States and
NASA asks to be acknowledged as the source. Two restrictions matter to any fork — content must not
imply NASA's endorsement of a product or service, and the NASA insignia (meatball, worm, seal) may
not be used. This project uses neither.

### 4.4 NOAA SWPC

Per the [NWS disclaimer](https://www.weather.gov/disclaimer):

> The information on National Weather Service (NWS) Web pages are in the public domain, unless
> specifically noted otherwise, and may be used without charge for any lawful purpose so long as you
> do not: 1) claim it is your own (e.g., by claiming copyright for NWS information -- see below), 2)
> use it in a manner that implies an endorsement or affiliation with NOAA/NWS, or 3) modify its
> content and then present it as official government material.

The NWS name and visual identifier are trademarks and are not used here beyond naming the source.

**Today's sunspot groups (2026-10-06).** `site/js/scene/sun.js` draws the Sun's numbered active
regions from `https://services.swpc.noaa.gov/json/solar_regions.json`, which the visitor's browser
fetches once, the first time the camera is close to the Sun, and never on a connection that asked to
save data. Measured 2026-10-06 with `curl -s -D - -H "Origin: https://www.spaceradar.ai"`:
`access-control-allow-origin: *`, `cache-control: max-age=60`, 126 108 bytes. What is changed: each
group is drawn as ONE round spot at its reported latitude, distance from the central meridian and
area, and is carried west by the Sun's turning (13.2 degrees a day) from the list's day to the
clock's; the spots' darkness is chosen. The Sun's card says so, and the Sources panel prints
"Today’s sunspot groups: NOAA Space Weather Prediction Center, solar region summary" while they are drawn.

**The Sun's activity (2026-10-12).** `site/js/data/sunactivity.js` reads two more lists the first
time the camera is close to the Sun, never on a connection that asked to save data.
*Flares*: `https://services.swpc.noaa.gov/json/edited_events.json`, NOAA SWPC's edited events
(US Government work, as above). Measured 2026-10-12 with `curl -s -D - -H "Origin:
https://www.spaceradar.ai"`: `access-control-allow-origin: *`, `cache-control: max-age=60`,
320 660 bytes. What is changed: of its rows only the X-ray flares of class C and above that carry a
region number are used; each is drawn as a bright kernel at that region's place, rising to its
peak and halving in the time NOAA gives from peak to end; how bright a class is drawn is chosen.
*Coronal mass ejections*: `https://ccmc.gsfc.nasa.gov/DONKI-API/get/CMEAnalysis`, NASA's DONKI
(Space Weather Database Of Notifications, Knowledge, Information; Moon to Mars Space Weather
Analysis Office and the Community Coordinated Modeling Center, NASA Goddard). Measured the same day:
`Access-Control-Allow-Origin: *`, no key, 48 132 bytes. DONKI names no licence; its page
(<https://ccmc.gsfc.nasa.gov/tools/DONKI/>, read 2026-10-12) says the data is provided "as a
courtesy to the community" and "as is", should "be considered only as prototyping quality and in
research context", and asks that event and validation studies be done with the submitters'
knowledge. This map makes no study of it: it draws each analysed CME of 500 km/s or faster as a thin
arc leaving in the reported direction at the reported speed, held constant, and says so on the Sun's
card. Only our harvester asks NASA for the list; a visitor's browser reads our saved copy. The
Sources panel prints "Solar flares: NOAA Space Weather Prediction Center, edited events list" and
"Coronal mass ejections: NASA DONKI (Moon to Mars Space Weather Analysis Office and CCMC)" while the
lists are held.

### SDO image of the day (0076 W1-d)

Close up, the half of the Sun that faced the Earth wears the Solar Dynamics Observatory's newest
picture of it (internal spec 0076 W1-d, #916; `scene/sunimage.js`): the Atmospheric Imaging
Assembly's 171 ångström channel, extreme ultraviolet light from gas near a million degrees in the
loops over the surface, at 1 024 pixels, from the browse archive
`https://sdo.gsfc.nasa.gov/assets/img/browse/YYYY/MM/DD/`. The harvester (`sdo-aia-171`,
`harvest/parsers/sdo_aia.py`) saves the newest picture of the day every three hours, with the moment
in its file name as its date; a visitor's browser reads only that saved copy (the archive sends no
CORS header; measured 2026-10-15, 188 279 bytes). Terms, read 2026-10-15 on
<https://sdo.gsfc.nasa.gov/data/rules.php>: "SDO images and movies are not copyrighted unless
explicitly noted. The use of SDO images for non-commercial purposes and public education and
information efforts is strongly encouraged and requires no expressed authorization", asked to be
credited "Courtesy of NASA/SDO and the AIA, EVE, and HMI science teams."; the same page says browse
products are not intended for science analysis, and the card says the picture is a browse picture.
What is done to it: cropped round the disc, laid on the sphere from the place it was taken (north
up, as SDO publishes it) and turned with the Sun since, drawn 1.8 times brighter than the JPEG so it
sits beside the drawn far side; its colour is SDO's own false colour for that channel. The Sun's card
says when it was taken and gives the credit line. Sources panel line:
The Sun's face of the day: courtesy of NASA/SDO and the AIA, EVE, and HMI science teams

The loops drawn over today's active regions under the Film look are not from any picture: their
places are NOAA's (`swpc-solar-regions`, above), their shapes, heights and number are illustrative,
and the card says so.

### 4.5 IAU Minor Planet Center — more restrictive than you would guess

The MPC's [World-Wide Web Policy](https://www.minorplanetcenter.net/iau/WWWPolicy.html) is explicit
that its data files are **not** public domain:

> Copyright exists in all original material (i.e., nearly everything) on the CBAT/MPC/ICQ pages.
> Material that does not originate with CBAT/MPC/ICQ will be clearly marked.

> You should never assume that material on the WWW is in the public domain, unless this fact is
> clearly stated.

> Data files, whether freely-available (such as the MPCORB orbit database) or via subscription (such
> as the databases of observations), are also copyrighted entities. Subscription datasets are for
> your own personal scientific use and must not be redistributed in any form. Freely-available
> datasets may be redistributed as long as the source for the data is clearly specified.

`CometEls.txt` is a freely-available dataset, so redistribution is allowed **on the condition that
the source is clearly specified**. This app fetches it live and never mirrors it, and the card and
status panel both name the Minor Planet Center. If you add a harvester that caches or re-serves MPC
files, that condition attaches to your copy too.

### 4.7 NASA Exoplanet Archive — confirmed planets

`registry/sources.yaml` row `nasa-exoplanet-archive`; the browser reads the harvester's snapshot, and
`site/data/exoplanets.csv` is a dated, slimmed copy of the same query (`scripts/build-exoplanets.py`)
that stands in until the first snapshot lands, every record saying *as of* its date.

- Source: the **Planetary Systems Composite Parameters** table (`pscomppars`), NASA Exoplanet Archive,
  operated by the California Institute of Technology under contract with NASA's Exoplanet Exploration
  Program. Table DOI **10.26133/NEA13**; the archive asks users to cite Christiansen et al. 2025.
- Terms: the archive's data are publicly available; its acknowledgement page asks for a standard
  acknowledgement and a citation of Christiansen et al. 2025, and its DOI page lists this table as
  10.26133/NEA13 (both read 2026-11-04). This file and the `attribution:` on the row cite the DOI.
  No licence text is asserted by the archive.
- Used unmodified in the snapshot; in the bundled copy, columns reduced to thirteen and numbers
  rounded to the precision the card prints (`scripts/build-exoplanets.py` says which).
- The bundled copy was read from the archive's TAP service on **2026-10-08** (6 347 planets with a
  position and a distance; it was 6 332 on 2026-09-08).
- **The star systems drawn at their own scale** (`registry/systems-list.yaml`, thirty-nine hosts beside
  TRAPPIST-1): the same pull, the same day. `registry/systems-columns.csv` keeps, for those hosts only,
  the semi-major axis, the star's mass and luminosity, the eccentricity, the transit time, the
  circumbinary flag, and which radii and masses the archive calculated rather than measured;
  `scripts/build-systems.py` writes `registry/systems-generated.yaml` from the two files. Computed
  there, and labelled as computed wherever it is shown: the orbit's size where the table's own does not
  satisfy Kepler's third law with its period and star mass; the equilibrium temperature (Bond albedo
  0.3; the Earth's is 0.294, NASA Earth Fact Sheet,
  https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html, read 2026-10-08); and the
  habitable zone: **Kopparapu et al. 2014**, *Habitable Zones around Main-sequence Stars: Dependence
  on Planetary Mass*, ApJ Letters 787, L29 (https://arxiv.org/abs/1404.5292, equations 4 and 5 and
  their coefficient table, read 2026-10-08), runaway greenhouse to maximum greenhouse, valid for
  stars of 2 600 to 7 200 K; its 2013 predecessor (ApJ 765, 131, https://arxiv.org/abs/1301.6674)
  was read the same day for the method. The dashed "for scale" rings are Mercury's, Earth's,
  Jupiter's and Neptune's mean distances from the NASA Planetary Fact Sheet
  (https://nssdc.gsfc.nasa.gov/planetary/factsheet/, read 2026-10-08).

### 4.8 Black holes and other extremes — `registry/exotics.yaml`

Ten fact sheets, each read from the Wikipedia article's infobox on 2026-09-08 and carrying that page as
its `source:`; the card prints the source under the numbers. Positions, distances, masses and pulsar
periods are facts; the sentence on each row is this project's. Wikipedia's text is CC BY-SA 4.0 and
none of it is reproduced — only the figures.

### 4.9 Pluto and Jupiter's four big moons — `registry/worlds.yaml`

Five worlds drawn as plain one-colour balls: **no texture or image ships for them.** Each row's
`facts:` names the page every figure and sentence was read from, on 2026-09-22.

- Positions: astronomy-engine (§1). Io, Europa, Ganymede and Callisto are its `JupiterMoons()`, a
  port of the L1.2 theory of Lainey, Duriez and Vienne, added to Jupiter's own position.
- Radii and albedos: NASA Space Science Data Coordinated Archive, *Jovian Satellite Fact Sheet* and
  *Pluto Fact Sheet* (nssdc.gsfc.nasa.gov); Pluto's radius from Wikipedia's *Pluto* infobox. US
  government works; facts.
- What each one is: NASA Science's pages for each world (science.nasa.gov); the sentence on the card
  is this project's.
- Colour and how to see it: Wikipedia's *Pluto*, *Io*, *Europa*, *Ganymede*, *Callisto* and
  *Galilean moons* articles. The colour is this project's choice from those descriptions, and the
  card says so. Wikipedia's text is CC BY-SA 4.0; only a few words are quoted in the registry as
  evidence (`says:`), and no text of it ships to the page.

### 4.10 Dwarf planets and far travellers — `site/js/data/sample.js` `farBodies()`

Ten hand-kept rows: Ceres, Eris, Haumea, Makemake, Sedna, Gonggong, Quaoar, Orcus, ʻOumuamua and
2I/Borisov.

- Orbits: the NASA/JPL Small-Body Database API
  (`https://ssd-api.jpl.nasa.gov/sbdb.api?sstr=<object>&phys-par=1&full-prec=1`), read 2026-09-22.
  Each row states its epoch, the date JPL solved the orbit and the last observation in the fit; each
  card names the database and the solution date. Checked against JPL Horizons vectors for
  2026-09-22 (`tests/test_far_bodies.mjs`). Bundled because JPL's APIs send no CORS header (§4).
- Ceres's diameter and Haumea's rotation period: the same SBDB records.
- The other diameters, the moons and the one line on each card: the Wikipedia article the row names in
  `whySource`, its infobox and lead, read 2026-09-22. Figures only; each sentence is this project's.
  Wikipedia's text is CC BY-SA 4.0 and none of it is reproduced.

### 4.11 Phobos, Deimos, Enceladus, Titan, Triton and Charon — `registry/worlds.yaml`

Six more moons drawn the same way, with **no texture or image**, and every fact read on 2026-09-22.

- Positions: each moon's orbit is a precessing ellipse **fitted by this project to state vectors
  from JPL Horizons** (NASA/JPL Solar System Dynamics; ephemerides MAR099, SAT441, NEP098 and
  PLU060), added to its planet's position from astronomy-engine (§1). The fitted numbers are in
  `site/js/propagate/moons.js` with the error measured against Horizons, and
  `scripts/fit-moon-elements.mjs` re-measures and refits them. The starting poles and precession
  periods were read from JPL's *Planetary Satellite Mean Elements* table.
- Radii: JPL Solar System Dynamics, *Planetary Satellite Physical Parameters*
  (ssd.jpl.nasa.gov/sats/phys_par/). Albedos and the magnitudes of Phobos, Deimos and Charon: NASA
  Space Science Data Coordinated Archive, *Mars*, *Saturnian Satellite*, *Neptunian Satellite* and
  *Pluto* fact sheets. US government works; facts.
- What each one is, and the colours of Enceladus, Charon, Phobos and Deimos: NASA Science's pages for
  each moon; the sentence on the card is this project's.
- Titan's landing, colour and brightness, Enceladus's and Triton's brightness, Triton's colour,
  Charon seen from Earth, the discovery of Mars's moons, and how Neptune can be seen: Wikipedia's
  *Titan*, *Enceladus*, *Triton*, *Charon*, *Phobos*, *Moons of Mars* and *Neptune* articles (CC BY-SA
  4.0; a few words quoted in the registry as evidence, none shipped to the page).

### 4.12 The trip out past Jupiter — `registry/tours.yaml`

Ten cards of words written for this project, from figures and dates read on 2026-09-22. Each stop's
row names its pages in a comment beside the words, with the sentence each number came from.

- NASA Science (science.nasa.gov), US government works, facts: *Io* (the pull of Jupiter and of two
  other moons, and the volcanoes), *Europa* (twice Earth's ocean), *Enceladus* (the jets, their
  speed, what they carry, and the ring they supply) and *Triton* (the geysers and the surface
  temperature Voyager 2 measured).
- NASA Space Science Data Coordinated Archive, *Jovian Satellite Fact Sheet* (nssdc.gsfc.nasa.gov):
  Io's orbital period, 1.769 days.
- Wikipedia (CC BY-SA 4.0; figures and dates are facts, the words on the cards are this project's,
  and the few phrases quoted in the registry are evidence and do not ship to the page):
  *Rings of Saturn*, *Cassini-Huygens*, *Titan*, *Huygens (spacecraft)*, *Voyager 2*,
  *New Horizons*, *Pluto*, *IAU definition of planet*, *90377 Sedna*, *Voyager 1*, *Pale Blue Dot*,
  *Europa Clipper* and *Jupiter Icy Moons Explorer*.
- The distances, the orbits and the dates a card shares with a record it flies to (Eris's 560-year
  lap, Sedna's perihelion, Voyager 1's 172 au, Europa Clipper's arrival and its 49 flybys) come from
  the same sources as those records: JPL's Small-Body Database (§4.10) and JPL Horizons (§4.1 of
  `site/js/data/sample.js`'s own evidence block). `tests/test_outer_trip.mjs` checks the card
  against the record at four dates.

### 4.13 NASA GIBS — today's clouds (2026-09-28)

`site/js/scene/liveclouds.js` asks NASA's Global Imagery Browse Services for three layers, straight
from the visitor's browser (CORS `*`, measured 2026-09-28), a few seconds after the first frame and
again every 15 minutes while the tab is visible — only for a satellite that has a newer picture:

| GIBS layer | Satellite | Operator |
|---|---|---|
| `GOES-East_ABI_Band13_Clean_Infrared` | GOES-19, 75.2° W | NOAA |
| `GOES-West_ABI_Band13_Clean_Infrared` | GOES-18, 137.2° W | NOAA |
| `Himawari_AHI_Band13_Clean_Infrared` | Himawari-9, 140.7° E | Japan Meteorological Agency |

Endpoints: `https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi` (GetMap, 2048 × 1024 JPEG,
186–246 KB) and `https://gibs.earthdata.nasa.gov/wmts/epsg4326/best/1.0.0/{layer}/default/2km/all/{start}--{end}.xml`
(DescribeDomains, ~380 bytes). The colour palette they are drawn in, `Clean_Longwave_Infrared_Window_Band`
(GIBS colormaps v1.3), is copied into `site/js/scene/cloudcompose.js` and saved in
`tests/fixtures/gibs/` so the copy is checked; it is GIBS's work, credited here.

The [GIBS API page](https://nasa-gibs.github.io/gibs-api-docs/) (read 2026-09-28) says NASA "promotes
full and open sharing of data" and asks:

> We ask that users who make use of GIBS in their clients or when referencing it in written or oral
> presentations to add the following acknowledgment:

**We acknowledge the use of imagery provided by services from NASA's Global Imagery Browse Services
(GIBS), part of NASA's Earth Science Data and Information System (ESDIS).**

The app prints that sentence verbatim in the Sources panel (`COPY.clouds.gibsAcknowledgement`), with
the satellites' operators beside it: GOES imagery is NOAA's (US Government work, see §4.4 for the NWS
terms), and Himawari imagery is JMA's, credited as a courtesy the realism study (2026-09-28) records
NOAA and JMA asking for.
<!-- 0078 r14-data: begin -->
Since 2026-10-26 (internal spec 0078) the harvester's Lambda also saves GIBS's newest real picture of each of
the three layers, once an hour, as `data/v1/gibs-clouds.json` on our own site (`harvest/parsers/gibs_clouds.py`:
the same two requests the browser makes, the pictures kept byte for byte). A visitor's browser draws that copy
first and asks GIBS only behind a copy older than an hour or when there is none. Nothing from GIBS is stored in
this repository; the saved pictures are replaced every hour and are not an archive. The acknowledgement above is
printed with the clouds whichever copy they came from.
<!-- 0078 r14-data: end -->

No European or Indian Ocean geostationary satellite is in GIBS, so 6.5° E to 60.6° E and the poles
are the static Solar System Scope cloud map (§2), and the Earth's card says so. EUMETSAT's own
imagery would fill that gap, but its terms of use allow only "personal and non-commercial use"
without authorisation; it is not used.

### 4.14 GDACS — tropical cyclones (2026-09-28)

`https://www.gdacs.org/gdacsapi/api/events/geteventlist/SEARCH?eventlist=TC&alertlevel=Green;Orange;Red&pageSize=20`,
read by the browser (CORS `*`, 27.6 KB, measured 2026-09-28) and by the harvester
(`harvest/parsers/gdacs_tc.py`) for the saved copy. GDACS is a cooperation framework of the United
Nations and the European Commission, run by the EC's Joint Research Centre. Its
[terms page](https://www.gdacs.org/About/termofuse.aspx) publishes no licence of its own, and says:

> While we try everything to ensure accuracy, this information is purely indicative and should not
> be used for any decision making without alternate sources of information.

It is EU-owned content, and the [Commission's legal notice](https://commission.europa.eu/legal-notice_en)
(read 2026-09-28) says such content "is licensed under the Creative Commons Attribution 4.0
International (CC BY 4.0) licence" unless otherwise indicated, "provided appropriate credit is given
and changes are indicated". The credit is the card's source line; the change is that each storm is
drawn at its latest advisory point and its numbers are reworded (the card says the wind figure is the
highest on the track, forecast included, which is what GDACS's `severity` is). The advisories behind
GDACS are the forecasting agencies' (NOAA NHC/CPHC, JTWC and others); each card names its agency.
This app is not a warning service, and neither is GDACS.

### 4.15 Natural Earth — the country or sea under a satellite (2026-09-29)

`site/data/places.png` and `site/data/places.json` are built by `scripts/build-places.py` from
Natural Earth 1:50m **Admin 0 – Countries** and **Marine areas** (version 5.x, GeoJSON from
<https://github.com/nvkelso/natural-earth-vector>, SHA-256 in the script). Natural Earth's terms:
"All versions of Natural Earth raster + vector map data found on this website are in the public
domain" (<https://www.naturalearthdata.com/about/terms-of-use/>, read 2026-09-29). No credit is
required; this one is given anyway. What we changed: the polygons are rasterised to 2048 × 1024
(about 20 km a pixel), rivers and reefs are left out, abbreviated names take Natural Earth's long
form, and areas Natural Earth marks *Disputed* or *Indeterminate* (Antarctica apart) are drawn as
plain land, so the card says "land" there and never names a claim. The raster is fetched on the
first card for an Earth orbiter, never at boot.

### 4.16 NASA Solar System Treks — the Moon and Mars close up (2026-10-03)

`site/js/scene/tiles.js` asks NASA's [Solar System Treks](https://trek.nasa.gov) for map tiles of the
ground under the camera, straight from the visitor's browser, when the camera is close enough to the
Moon or Mars for our own 4k map to run out of texels — and never on a first visit, on a phone, on a
connection that asked to save data, or after the frame-rate latch (spec 0065). The sets are rows in
`registry/tilesets.yaml`:

| World | Mosaic | Made by | Finest level asked for |
|---|---|---|---|
| The Moon | `LRO_WAC_Mosaic_Global_303ppd_v02`: Lunar Reconnaissance Orbiter Wide Angle Camera, 643 nm, 100 m per pixel | NASA / Goddard Space Flight Center / Arizona State University | 8 (83 m per pixel on the equator) |
| Mars | `Mars_MO_THEMIS-IR-Day_mosaic_global_100m_v12_clon0_ly`: Mars Odyssey THEMIS daytime infrared, 100 m per pixel, grey | NASA / JPL-Caltech / Arizona State University | 8 (162 m per pixel) |

Endpoint: the WMTS RESTful template `https://trek.nasa.gov/tiles/{body}/EQ/{mosaic}/1.0.0/default/default028mm/{level}/{row}/{column}.jpg`,
256-pixel tiles of 10 to 65 KB (JPEG for the Moon, PNG for Mars) in plain longitude and latitude; the
[Trek API page](https://trek.nasa.gov/tiles/apidoc/trekAPI.html?body=moon) (read 2026-10-03) describes
fetching tiles "without using a WMTS client library". MEASURED 2026-10-03 with
`curl -sI -H "Origin: https://www.spaceradar.ai"`: `Access-Control-Allow-Origin: *` on tiles and on
the capabilities files; level 0 is two tiles (`0/0/0`, `0/0/1`; `0/0/2` and `0/1/0` are 404), both
sets answer to level 8, and level 9 is a 404. A view from a few hundred
kilometres is 60 to 100 tiles, 2 to 3 MB; the cache holds 160 on a laptop and 384 on a desktop.

NASA's [media usage guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/) (read
2026-10-03) say NASA content, "media files used in the rendition of 3-dimensional models, such as
texture maps and polygon data in any format", is "generally ... not subject to copyright in the
United States" and ask that NASA be acknowledged as the source. The Sources panel prints, while the
tiles are on screen:

- The Moon close up: Lunar Reconnaissance Orbiter WAC mosaic, NASA/GSFC/Arizona State University, from NASA Solar System Treks
- Mars close up: THEMIS daytime infrared mosaic, NASA/JPL-Caltech/Arizona State University, from NASA Solar System Treks, as detail over the colour map

**What is changed.** The Moon's tiles are multiplied by three numbers (`grade` in the registry: 3.67,
3.48, 3.45) so the mosaic sits at the tone of the Solar System Scope map it replaces and the ground
does not change colour as the tiles fade in; the WAC mosaic is a reflectance map and far darker than
a picture. Mars's tiles are not shown as a picture at all: THEMIS's mosaic is infrared and grey, so
each tile only multiplies the BRIGHTNESS of our own colour map (its luminance over the mosaic's mean,
clamped to 0.35 to 2.2), and the colour stays Solar System Scope's. What reads as shading is how warm
the ground was in the afternoon, which follows slopes much as sunlight does; it is not a photograph
in visible light, and the mosaic's shading does not turn with our Sun. Nothing from Treks is stored
in this repository or on our site.

Measured and rejected for Mars the same day: `Mars_Viking_MDIM21_ClrMosaic_global_232m` (Viking
MDIM 2.1 colour, CORS `*`, levels 0 to 7). Its frames meet in hard straight edges with a tone step
across them, visible from 400 km.

Also measured the same day and not used: `LRO_LOLA_ClrShade_Global_128ppd_v04` and
`Mars_MGS_MOLA_ClrShade_merge_global_463m` (elevation as shaded colour), CORS `*`.

#### Relief on the Moon and Mars, and the Earth close up (2026-10-06)

Three more pyramids are rows in `registry/tilesets.yaml` since 2026-10-06 (spec 0065 tasks 3 and 4),
fetched under the same rules: never on a first visit, on a phone, with Save-Data, or after the latch.

| World | Mosaic | Made by | Terms | Finest level asked for |
|---|---|---|---|---|
| The Moon, relief | `LRO_LOLA_Shade_Global_256ppd_v06`: shaded relief from the Lunar Orbiter Laser Altimeter, 118 m per pixel | LOLA Science Team, NASA / Goddard Space Flight Center | USGS Astrogeology: "Access Constraints public domain", "Use Constraints Please cite authors" ([page](https://astrogeology.usgs.gov/search/map/moon_lro_lola_dem_118m), read 2026-10-06) | 6 (333 m per pixel; level 7 is a 404) |
| Mars, relief | `Mars_MOLA_blend200ppx_HRSC_Shade_clon0dd_200mpp_lzw`: shaded relief from the MOLA and HRSC blended elevation model, 200 m per pixel | USGS Astrogeology; MOLA: NASA / Goddard Space Flight Center; HRSC: ESA / DLR / FU Berlin | USGS Astrogeology: "Access Constraints MOLA (CC0) and HRSC (CC BY-SA 3.0 IGO)", "Use Constraints Please cite authors" ([page](https://astrogeology.usgs.gov/search/map/mars_mgs_mola_mex_hrsc_blended_dem_global_200m), read 2026-10-06) | 7 (325 m per pixel) |
| The Earth | `BlueMarble_ShadedRelief` from NASA GIBS: MODIS Blue Marble, cloud-free, with shaded relief and no sea floor (until 2026-10-13 the layer with shaded bathymetry, `BlueMarble_ShadedRelief_Bathymetry`), 500 m per pixel | NASA Earth Observatory; served by NASA GIBS / ESDIS | "NASA promotes full and open sharing of data"; the acknowledgement of §4.13 is asked for | 7 (489 m per pixel; level 8 is a 400) |

MEASURED 2026-10-06 with `curl -s -D - -H "Origin: https://www.spaceradar.ai"`: `Access-Control-Allow-Origin: *`
on all three. GIBS's grid is not Trek's: a level-0 tile is 288 degrees on a side and 512 pixels, level 0
is two tiles (`0/0/2` and `0/1/0` are 400), level 1 is three by two, and `7/79/159` is the last tile.
Relief tiles are 24 to 65 KB (PNG for the Moon, JPEG for Mars), the Earth's 12 to 54 KB (JPEG). The
Sources panel prints, while they are on screen:

- The Moon's relief: Lunar Orbiter Laser Altimeter shaded relief, LOLA Science Team, NASA/GSFC, from NASA Solar System Treks
- Mars's relief: MOLA and HRSC blended shaded relief, NASA/GSFC (MOLA, CC0) and ESA/DLR/FU Berlin (HRSC, CC BY-SA 3.0 IGO), USGS Astrogeology, from NASA Solar System Treks
- The Earth close up: Blue Marble with shaded relief, NASA Earth Observatory. We acknowledge the use of imagery provided by services from NASA's Global Imagery Browse Services (GIBS), part of NASA's Earth Science Data and Information System (ESDIS).

**What is changed.** The two relief mosaics are never shown as pictures. Each is a drawing of slopes
under one fixed light; the direction of that light was measured against the host's elevation tiles
(from the west on the Moon's, from the north-west on Mars's: the numbers are in the registry rows).
`scene/tiles.js` takes the slope along that one direction and re-lights it with the Sun where it
really is, as steep as the mosaic has it, clamped to 0.3 to 2.2 of the ground's
brightness. The slope across that direction is not in the mosaic and is not drawn, and the world's
card says both. HRSC's share of Mars's relief is CC BY-SA 3.0 IGO: it is fetched by the visitor's
browser from NASA's server, not copied, changed into another file or redistributed by us. The
Earth's tiles are multiplied by three numbers (2.0, 2.3, 2.5) and their water, chosen per pixel
from the tile's own colour, is then lifted by three more (0.0118, 0.0402, 0.1604 in linear light),
so Blue Marble's land and its one flat deep-sea colour both sit at the tone of the day map under
it (until 2026-10-13 the layer carried the shaded sea floor and its water was multiplied 8.3, 5.7,
4.7 times, which drew fracture zones and survey edges as streaks and rectangles on open ocean); they replace the day map's colour only where the ground is lit, and the night lights, the
clouds, the glint and the Moon's shadow are drawn over them as before. Blue Marble's hills are
shaded into the picture under a fixed light, not by our Sun, and it is one picture for every month.
Nothing from Treks or GIBS is stored in this repository or on our site.

### 4.17 NOAA nowCOAST — lightning (2026-10-03)

`https://nowcoast.noaa.gov/geoserver/lightning_detection/wms`, layer `ldn_lightning_strike_density`,
read by each visitor's browser (never by the harvester, and never at the lowest device tier, on a
connection that saves data, or with reduced motion asked for): the 10.6 kB capabilities document for
the newest slot's time, then one 1440 × 420 PNG of about 7 kB, every fifteen minutes while the tab is
visible. Measured 2026-10-03 with `Origin: https://www.spaceradar.ai`: both answer
`access-control-allow-origin: *` and `cache-control: max-age=600, public`.

The layer's own abstract (read the same day) says what it is: "the density of lightning strikes …
during a 15-minute time period at an 8 x 8 km … horizontal resolution observed by ground-based
lightning detection networks", the U.S. National Lightning Detection Network (NLDN) and the Global
Lightning Detection Network (GLD360), in "strikes per square km per minute multiplied by a scaling
factor of 10^3", obtained from the NWS/NCEP Ocean Prediction Center. The networks are Vaisala's and
their stroke data is not public; this is what NOAA publishes from it: "a derived product or Level 5
product (NOAA-generated products using lightning data as input but not displaying the contractor
(Vaisala) transmitted provided lightning data) and is appropriate for public distribution". As a NOAA
product it is a US Government work (§4.4 has the NWS terms). Credited in the Sources panel all the same.

It covers 25° S to 80° N from 110° E eastward across the Pacific and the Americas to 0° W. Europe,
Africa east of Greenwich and most of Asia are not in it, and no lightning is drawn there: the Earth's
card says where the map reaches. Blitzortung's network covers them, but its data may not be reused
without permission and is not used; GOES's own lightning mapper (GLM) is not served by NASA GIBS,
which has only the LIS and OTD climatologies. Nothing from nowCOAST is stored in this repository
beyond one saved picture the test decodes (`tests/fixtures/weather/`).
<!-- 0078 r14-data: begin -->
Since 2026-10-26 (internal spec 0078) the harvester's Lambda saves the newest slot's picture too, as
`data/v1/noaa-lightning.json` on our site (`harvest/parsers/nowcoast_lightning.py`: the same two requests, the
7 kB PNG kept byte for byte, replaced every hour). The browser draws that copy first and asks NOAA behind a copy
older than fifteen minutes or when there is none. As a US Government work the copy is no different from the
original; the credit above stays on the card whichever copy was drawn.
<!-- 0078 r14-data: end -->

The winds the other worlds' bands move at, and Mars's seasonal tables, are numbers from published
papers, each named with its DOI in `registry/weather.yaml`; no data file of theirs is shipped.

### 4.18 The sources the harvester reads

Added 2026-10-05, when `tests/test_credits.py` first compared `registry/sources.yaml` with this
file and found nine credit lines missing. The harvester (`harvest/`) reads these on a schedule and
writes each answer, unchanged, to `/data/v1/<id>.json`; the browser reads that saved copy. **That
makes spaceradar.ai, and any release zip that includes `site/data/v1/`, a redistributor of them**
(of every row but the two that are switched off: a source with `enabled: false` is not fetched, not
published, not saved by `scripts/save_offline_data.py` and refused by `scripts/build_release.py`),
which the table in §4 (written when the browser fetched everything itself) does not say. The rows
already covered above (CelesTrak §4.1, Launch Library 2 §4.2, DSN Now §4.3, SWPC's Kp §4.4, the
Exoplanet Archive §4.7, GDACS §4.14) are repeated only where the credit line differs.

| `sources.yaml` id | Publisher | What it gives | Terms, and how far they were checked | Credit line | Host |
|---|---|---|---|---|---|
| `jpl-sbdb-neo`, `jpl-sbdb-comets` | NASA/JPL Solar System Dynamics | orbits of near-Earth asteroids and of comets | NASA/JPL-Caltech; the API's documentation gives no licence text. NASA content is generally not copyrighted in the United States. **Terms page not found in this pass.** | Orbits: NASA/JPL Small-Body Database | `ssd-api.jpl.nasa.gov` |
| `jpl-cad` | NASA/JPL Center for Near Earth Object Studies | close approaches to the Earth | as above | Close approaches: NASA/JPL CNEOS | `ssd-api.jpl.nasa.gov` |
| `horizons-deep-space` | NASA/JPL Solar System Dynamics, Horizons | where each deep-space craft is, as vectors | as above | Ephemerides: JPL Horizons | `ssd.jpl.nasa.gov` |
| `esa-neocc-close` | ESA Near-Earth Object Coordination Centre | ESA's own list of close approaches | **Switched off on 2026-10-09** (`enabled: false`) and no longer fetched, saved, published or shipped. ESA's terms (read that day at `www.esa.int/Services/Terms_and_conditions`, to which the NEOCC portal defers) say: "ESA does not grant the right to resell or redistribute any information, documents, images or material from its website". The harvester had saved this list and the site had served it as `/data/v1/esa-neocc-close.json` since September 2026, before those terms were read in full; no card ever showed it. The close approaches the app draws are JPL's CNEOS, the row above. The row stays here so the reason does. | Close approaches: ESA NEOCC | `neo.ssa.esa.int` |
| `gibs-clouds` | NASA Global Imagery Browse Services (GIBS) | today's clouds: the newest real Band 13 infrared picture of GOES-West, GOES-East and Himawari, saved hourly (internal spec 0078) | §4.13: NASA "promotes full and open sharing of data" and asks for the acknowledgement printed with the clouds (<https://nasa-gibs.github.io/gibs-api-docs/>, read 2026-09-28). The satellites are NOAA's and JMA's (§4.13). | We acknowledge the use of imagery provided by services from NASA's Global Imagery Browse Services (GIBS), part of NASA's Earth Science Data and Information System (ESDIS). | `gibs.earthdata.nasa.gov` <!-- 0078 r14-data --> |
| `noaa-lightning` | NOAA nowCOAST | lightning now: the newest fifteen-minute strike-density picture, saved hourly (internal spec 0078) | §4.17: a US Government work; a "Level 5" product "appropriate for public distribution" (read 2026-10-03) | Lightning: strike density from NOAA nowCOAST, made by the NWS Ocean Prediction Center | `nowcoast.noaa.gov` <!-- 0078 r14-data --> |
| `swpc-ovation` | NOAA Space Weather Prediction Center | the OVATION aurora forecast | US Government work, public domain (§4.4) | Aurora forecast: NOAA SWPC | `services.swpc.noaa.gov` |
| `eonet-fires`, `eonet-volcanoes-ice` | NASA Earth Observatory Natural Event Tracker (EONET) | open fires, volcanoes and sea-ice events, saved hourly (internal #525) | §4.20: no licence beyond EONET's disclaimer; NASA content "generally are not subject to copyright in the United States" (<https://www.nasa.gov/nasa-brand-center/images-and-media/>, read 2026-10-09). The events are reported by IRWIN, GDACS, the Smithsonian's Global Volcanism Program and the US National Ice Center; the Smithsonian's terms page answered 403 to our reader on 2026-10-09 and has NOT been read. | Fires, volcanoes and sea ice: NASA EONET | `eonet.gsfc.nasa.gov` |
| `eonet-storms-floods` | NASA Earth Observatory Natural Event Tracker (EONET) | open severe storms and floods with a report in the last 30 days, saved hourly, for the Earth events list (research train "ops", forge #563) | §4.20, as the two rows above; the storms are reported by JTWC and NOAA NHC, the floods by the agencies EONET names on each event | Storms and floods: NASA EONET | `eonet.gsfc.nasa.gov` |
| `swpc-solar-regions` | NOAA Space Weather Prediction Center | today's sunspot groups (the solar region summary), saved hourly | US Government work, public domain (§4.4; "may be used without charge for any lawful purpose", <https://www.weather.gov/disclaimer>, read 2026-10-09) | Sunspot groups: NOAA SWPC | `services.swpc.noaa.gov` |
| `swpc-edited-events` | NOAA Space Weather Prediction Center | solar flares of the last thirty days (the edited events list), saved hourly | US Government work, public domain (§4.4; <https://www.weather.gov/disclaimer>, read 2026-10-12) | Solar flares: NOAA SWPC | `services.swpc.noaa.gov` |
| `donki-cme-analysis` | NASA Moon to Mars Space Weather Analysis Office and CCMC, DONKI | the analysed coronal mass ejections of the last thirty days, saved every three hours; never asked for by a visitor's browser | No licence named. DONKI's rules of the road and disclaimer (<https://ccmc.gsfc.nasa.gov/tools/DONKI/>, read 2026-10-12): provided "as a courtesy to the community", "as is", "only as prototyping quality and in research context" | Coronal mass ejections: NASA DONKI (M2M Space Weather Analysis Office, CCMC) | `ccmc.gsfc.nasa.gov` |
| `wind` | NOAA/NCEP Global Forecast System, through PacIOOS (University of Hawaii) | the wind ten metres up, one forecast hour | §4.21: "The data may be used and redistributed for free but is not intended for legal use, since it may contain inaccuracies." (the dataset's own licence attribute, read 2026-10-09) | Wind: NOAA/NCEP Global Forecast System, through PacIOOS ERDDAP (University of Hawaii) | `pae-paha.pacioos.hawaii.edu` |
| `ocean-currents` | NOAA CoastWatch (NOAA NESDIS, Laboratory for Satellite Altimetry) | the sea's surface current worked out from satellite altimetry, one day, every fourth point of a quarter-degree grid | §4.22: "Data courtesy of NOAA; Sentinel data courtesy of Copernicus Program; Generated using AVISO+ products. The data may be used and redistributed for free but is not intended for legal use, since it may contain inaccuracies." (the dataset's own licence attribute, read 2026-10-12) | Ocean currents: NOAA CoastWatch, from satellite altimetry (Sentinel data courtesy of the Copernicus Programme; generated using AVISO+ products) | `coastwatch.noaa.gov` |
| `ocean-temperature` | NOAA National Centers for Environmental Information, through the CoastWatch West Coast node (NOAA NMFS SWFSC ERD) | the sea surface temperature (OISST v2.1, near real time), one day, every fourth point | §4.22: "The data may be used and redistributed for free but is not intended for legal use, since it may contain inaccuracies." (the dataset's own licence attribute, read 2026-10-12); NCEI asks for the citation in §4.22 | Sea temperature: NOAA NCEI OISST v2.1, through NOAA CoastWatch West Coast ERDDAP | `coastwatch.pfeg.noaa.gov` |
| `nasa-exoplanet-archive` | NASA Exoplanet Archive, Caltech/IPAC | every confirmed exoplanet | §4.7 | Exoplanets: NASA Exoplanet Archive (Caltech/IPAC), DOI 10.26133/NEA13 | `exoplanetarchive.ipac.caltech.edu` |
| `celestrak-socrates` | CelesTrak, SOCRATES Plus | the week's predicted close approaches of active satellites with the catalogue, ranked by CelesTrak's maximum probability; the first 400 kB of the file asked for once a day by the harvester, never by a visitor's browser (research train "ops", forge #561) | Free; CelesTrak's usage policy (§4.1, read 2026-11-24: "SOCRATES Plus updates every 14+ hours", one download per update). The format page (<https://celestrak.org/SOCRATES/socrates-format.php>, read 2026-11-24) states no licence. The range, speed and probability shown are CelesTrak's, labelled as theirs; Space Radar computes none. | Close approaches: CelesTrak SOCRATES Plus (T. S. Kelso) | `celestrak.org` |
| `celestrak-elements` | CelesTrak, GP data (one object a request) | the orbital elements of an object in a close-approach link that no layer of the map holds (a rocket body, debris): asked by our account service once in 24 h per object, one catalogue number a request, kept privately and served to the map two objects at a time; never asked by the harvester or a visitor's browser, never published as a file (`harvest: false`; legal, 15 Dec 2026) | Free; CelesTrak's usage policy (the GP data formats page, archived copy of 7 Dec 2026, read 15 Dec 2026: one download per update, stop and report any non-200 answer). States no licence. Elements older than 72 h are never used to place an object; the epoch is shown. | Orbital data: CelesTrak (T. S. Kelso) | `celestrak.org` |
| `wikidata-observatories` | Wikidata | where observatories are | CC0 1.0: Wikidata's structured data is dedicated to the public domain (read 2026-11-04) | Observatory locations: Wikidata (CC0) | `query.wikidata.org` |
| `space-track-tip` | 18th Space Defense Squadron, through Space-Track.org | reentry predictions | **Switched off** (`enabled: false`). Space-Track needs an account and its user agreement restricts passing the data on; nothing from it is fetched, saved or shipped. The row exists so the app can say "could not look" about it by name. | Reentry predictions: 18 SDS via Space-Track.org | `www.space-track.org` |

Comets came from the Minor Planet Center (§4.5) until 2026-10-01 and come from JPL's Small-Body
Database since; the site's saved copy may still hold an `mpc-comets` file from before, and §4.5's
condition (name the source) attaches to it for as long as it is served.

### 4.19 NASA GIBS — Earth data overlays (2026-10-05)

`site/js/scene/earthoverlay.js` asks GIBS for ONE picture of the whole globe (WMS GetMap, 2048 × 1024
PNG, transparent where there is no data) when a trip stop or a visitor in What to show asks for an
overlay, and never at boot. The rows are `registry/overlays.yaml`. Measured 2026-10-05 with
`Origin: https://www.spaceradar.ai`: every layer answered `access-control-allow-origin: *` and
`cache-control: max-age=0, no-store`, 94 to 694 kB, in 1.2 to 2.5 s; a date not made yet returns an
empty 8 221-byte picture, which the code steps back from. The acknowledgement GIBS asks for is in
§4.13 and covers these too. The colours are GIBS's own colormaps (v1.3), and each legend in the
registry is seven stops or fewer read from them; no colormap is copied into the site.

| Overlay | GIBS layer | Whose data | Kind |
|---|---|---|---|
| Sea surface temperature | `GHRSST_L4_MUR25_Sea_Surface_Temperature` | GHRSST MUR sea surface temperature, NASA JPL PO.DAAC | daily analysis, gaps filled |
| Sea ice | `GHRSST_L4_MUR25_Sea_Ice_Concentration` | GHRSST MUR sea ice concentration, NASA JPL PO.DAAC | daily analysis, gaps filled |
| Plankton (chlorophyll) | `OCI_PACE_Chlorophyll_a` | Chlorophyll a from the Ocean Color Instrument on PACE, NASA Ocean Biology Processing Group | daily, measured where clear |
| Green land (vegetation) | `MODIS_Terra_NDVI_8Day` | MODIS vegetation index (Terra), NASA LANCE and LP DAAC | rolling eight days, measured |
| Rain and snow | `IMERG_Precipitation_Rate` | IMERG precipitation, NASA Global Precipitation Measurement mission | daily, merged satellite estimate |
| Dust, smoke and haze | `MERRA2_Total_Aerosol_Optical_Thickness_550nm_Extinction_Monthly` | MERRA-2 aerosol optical thickness, NASA Global Modeling and Assimilation Office | monthly mean, reanalysis |
| Water in the air | `MERRA2_Total_Precipitable_Water_Vapor_Monthly` | MERRA-2 total precipitable water vapour, NASA Global Modeling and Assimilation Office | monthly mean, reanalysis |

All are NASA data products. NASA's data use guidance
(<https://www.earthdata.nasa.gov/engage/open-data-services-software-policies/data-use-guidance>,
read 2026-10-05) says data from a NASA-led mission are CC0 unless marked otherwise, with "no
restrictions on the use of these data", and asks that the data sets be cited, which this table does. The stop card and the panel print the legend, the day the picture is of, how it
was made and this credit.

### 4.20 NASA EONET — fires, volcanoes and icebergs (2026-10-07)

`site/js/data/eonet.js` asks NASA's Earth Observatory Natural Event Tracker
(<https://eonet.gsfc.nasa.gov/docs/v3>, read 2026-10-07) for its open wildfires with a report in
the last thirty days, and its open volcanoes and sea-ice events, when a visitor ticks "Fires,
volcanoes and icebergs" in What to show, and never at boot. Two requests, no key, no credentials,
no referrer. Measured 2026-10-07 with `Origin: https://www.spaceradar.ai`: both answered
`Access-Control-Allow-Origin: *`, 130 kB (50 fires) and 158 kB (32 volcanoes, 33 icebergs), in 1
to 4 s. The row is `registry/weather.yaml` `earth-events`.

EONET publishes no licence beyond its disclaimer (<https://eonet.gsfc.nasa.gov/what-is-eonet>, read
the same day): "All EONET metadata and services are intended to be used for visualization and
general information purposes only and should not be construed as 'official' with regards to
spatial or temporal extent." Each card says so in its own words, with the date of the event's
last report and the day it was read. The events themselves are reported by others, whom EONET
names on each one and the card repeats: IRWIN (the US Integrated Reporting of Wildland Fire
Information), GDACS, the Smithsonian Institution's Global Volcanism Program, and the US National
Ice Center. Only an event's title, place, date and reported size are shown; nothing is copied
into this repository except nine events in `tests/fixtures/eonet/` for the tests.

### 4.21 NOAA GFS through PacIOOS — the wind (2026-10-07)

Our harvester (`registry/sources.yaml` row `wind`, `harvest/parsers/wind.py`; internal #552) asks the
PacIOOS ERDDAP server (<https://pae-paha.pacioos.hawaii.edu/erddap/griddap/ncep_global.html>, read
2026-10-07 and 2026-10-09) for one forecast hour of the wind ten metres above the ground, every fifth
degree over the whole globe (37 × 72 points, two components, 168 818 bytes of JSON on 2026-10-09), and
saves it as `/data/v1/wind.json`. `site/js/data/wind.js` reads that saved copy, when a visitor chooses
"Wind" under Earth data in What to show and never at boot, and the choice is offered only while the
manifest lists a copy. A visitor's browser never calls the university's server (it answered in 2 s,
then took 35 s and returned 404, on 2026-10-07). `site/js/scene/wind.js` draws it as moving streaks.

The data is the NOAA/NCEP Global Forecast System, a numerical weather model ("8-day, 3-hourly
forecast for the globe at approximately 50-km or 0.5-deg resolution"), served by the Pacific
Islands Ocean Observing System at the University of Hawaii, which NOAA funds through IOOS. The
dataset's licence attribute, in full: "The data may be used and redistributed for free but is not
intended for legal use, since it may contain inaccuracies. Neither the data Contributor,
University of Hawaii, PacIOOS, NOAA, State of Hawaii nor the United States Government, nor any of
their employees or contractors, makes any warranty, express or implied, including warranties of
merchantability and fitness for a particular purpose, or assumes any legal liability for the
accuracy, completeness, or usefulness, of this information." The legend's sentence names the
model, the forecast hour and the server, and says it is a model and not a measurement. Nothing is
copied into this repository except four rows in `tests/fixtures/wind/head.json`.

Tested the same day and not used: NOAA CoastWatch's ERDDAP copy of the dataset (no
`Access-Control-Allow-Origin` header), NOAA NOMADS (GRIB2 files; its filter script did not
answer), and Open-Meteo (its free API is for non-commercial use only).

### 4.22 NOAA CoastWatch and NOAA OISST — ocean currents (2026-10-12)

"Ocean currents" under Earth data draws moving streaks that follow the sea's surface current and
are coloured by the sea's temperature (`site/js/scene/currents.js`, `site/js/data/currents.js`). It is
made from two datasets, each read by our harvester (`harvest/parsers/sea_grid.py`) and saved as a
packed copy under `/data/v1/`; a visitor's browser reads those copies, when the choice is made and
never at boot, and never calls either server (each answered with no `Access-Control-Allow-Origin`
header on 2026-10-12). The choice is offered only while the manifest lists both copies.

**The currents** (`registry/sources.yaml` row `ocean-currents`): NOAA CoastWatch's "Sea Surface
Currents (Geostrophic), Altimetry (S-3A/B, CryoSat2, Jason-2/3, SARAL), Near Real-Time, Global
0.25°, 2017-present, Daily", dataset `noaacwBLENDEDNRTcurrentsDaily`
(<https://coastwatch.noaa.gov/erddap/griddap/noaacwBLENDEDNRTcurrentsDaily.html>, read 2026-10-12),
institution NOAA NESDIS CoastWatch, made by NOAA's Laboratory for Satellite Altimetry from the Radar
Altimeter Database System (RADS) with the mean dynamic topography MDT CNES/CLS 2013. Its licence
attribute, in full: "Data courtesy of NOAA; Sentinel data courtesy of Copernicus Program; Generated
using AVISO+ products. The data may be used and redistributed for free but is not intended for legal
use, since it may contain inaccuracies. Neither the data Contributor, ERD, NOAA, nor the United
States Government, nor any of their employees or contractors, makes any warranty, express or
implied, including warranties of merchantability and fitness for a particular purpose, or assumes
any legal liability for the accuracy, completeness, or usefulness, of this information." The three
credits that sentence asks for are in the line the legend prints. No page asking for a particular
citation of this product was found that day (the product pages tried on coastwatch.noaa.gov answered
404); the dataset names Eric.Leuliette@noaa.gov as its creator.

**The temperature** (row `ocean-temperature`): NOAA's 1/4° Daily Optimum Interpolation Sea Surface
Temperature (OISST), version 2.1, the near-real-time files, dataset `ncdcOisst21NrtAgg` on the
CoastWatch West Coast node's ERDDAP
(<https://coastwatch.pfeg.noaa.gov/erddap/griddap/ncdcOisst21NrtAgg.html>, read 2026-10-12). Its
licence attribute is the same sentence: "The data may be used and redistributed for free but is not
intended for legal use, since it may contain inaccuracies. [...]". NCEI's record for the dataset
(<https://www.ncei.noaa.gov/metadata/geoportal/rest/metadata/item/gov.noaa.ncdc:C01606/html>, read
2026-10-12) asks: "Cite as: Huang, Boyin; Liu, Chunying; Banzon, Viva F.; Freeman, Eric; Graham,
Garrett; Hankins, William; Smith, Thomas M.; Zhang, Huai-Min. (2020): NOAA 0.25-degree Daily Optimum
Interpolation Sea Surface Temperature (OISST), Version 2.1. [indicate subset used]. NOAA National
Centers for Environmental Information. https://doi.org/10.25921/RE9P-PT57. Accessed [date]." The
subset used is the sea surface temperature of the newest near-real-time day, every fourth point;
accessed daily by the harvester, first on 2026-10-12.

**What is changed.** Each is one day at every fourth point of the quarter-degree grid (180 × 360),
rounded to a centimetre a second and a tenth of a degree and packed (262 kB and 184 kB, from 4.4 MB
and 3.8 MB of JSON). Nothing is smoothed, filled or interpolated before it is saved. The legend's
sentence gives the day of each, says the current is the steady (geostrophic) flow with no tides and
no wind drift, that it is least sure on the equator, and by how much the motion is sped up. Nothing
of either is in this repository except the 56 points of `tests/fixtures/harvest/sea_grid.json`.

**The colours** are ColorBrewer's seven-class RdYlBu scheme, reversed (Cynthia A. Brewer, Geography,
Pennsylvania State University, <https://colorbrewer2.org>, which marks it colour-blind safe).
ColorBrewer's colour schemes are © Cynthia Brewer, Mark Harrower and The Pennsylvania State
University, under the Apache License 2.0 (<https://github.com/axismaps/colorbrewer>, `LICENCE.txt`,
read 2026-10-12).

Checked the same day and not used: NASA OSCAR (PO.DAAC asks for an Earthdata login), Copernicus
Marine (asks for an account), and NOAA's RTOFS model on NOMADS (files of hundreds of megabytes).

### 4.23 Facts kept by hand, row by row (0076 W2-e)

Four registries are written by hand, and until 2026-10-16 nothing here credited them. Every row names
the page its numbers were read from and the day; facts are not anybody's copyright, and a sentence a
row quotes is evidence for a reviewer and is not shipped to the page. `tests/test_coverage.py` holds
every record of the map to a line of this file (`docs/COVERAGE.md` lists them by class).

- Notable stars: the line on each card is this project's, from the Wikipedia article the row of `registry/stars-notable.yaml` names (CC BY-SA 4.0 text, read from 2026-09-22; the figures only); the measured radii of four of them are §3d-2's.
- Landing sites, dishes and pads: each row of `registry/sites.yaml` names its reference: LROC (Arizona State University) and NASA NSSDCA on the Moon; the PDS Geosciences Node, HiRISE (University of Arizona), Golombek et al. 2020, Wu et al. 2024 (Scientific Reports, CC BY-NC-ND 4.0, one coordinate quoted) and the Mars 2020 mission map (NASA/JPL-Caltech) on Mars; NASA/JPL's DSN Telecommunications Link Design Handbook (810-005, module 301) for the Deep Space Network's dishes; Wikipedia for the two pads.
- Rockets: the heights, widths and shapes in `registry/rockets.yaml` come from the user's guides, agency pages and Wikipedia articles each row's `source:` names; which rocket is launching when is Launch Library 2's (§4.2).
- Oddities: each row of `registry/oddities.yaml` cites where it was read: JPL Horizons, LROC and NASA, The Planetary Society, Space.com, collectSPACE, Space Center Houston, Andy Saunders's 2021 work from the Apollo 14 film and Astronomical Returns, each as its row says, with how sure its place is.

<!-- 0079 a6: begin -->
### 4.24 Release 1.5.0: the small complete lists (0079 a6, internal #1064) and the packed exoplanets (0079 a13, internal #1073)

`scripts/gen_small_lists.py` downloads each source to `~/.cache/spaceradar-src/small-lists/` and writes
`site/data/lists/*.json`; nothing is hot-linked, and the pages are read only by that script.

- **Meteor showers** (`showers.json`): the IAU Meteor Data Center's file of established meteor showers,
  `streamestablisheddata2026.txt` ("Last update: Oct 23, 2026"), <http://www.ta3.sk/IAUC22DB/MDC2022/>:
  172 showers from 776 solutions, one row each, the median of a shower's solutions. The MDC states no licence
  and asks to be cited as Jenniskens, Jopek, Janches, Hajdukova, Kokhirova and Rudawska (2020, *Planetary and
  Space Science* 182, 104821) and Jopek and Kanuchova (2017, *Planetary and Space Science* 143, 3-6).
- **Observatories** (`observatories.json`): Wikidata (CC0 1.0), every item that is an observatory or a kind of
  one with coordinates on the Earth, read 2026-10-28 (3 526 items); joined by MPC code to the Minor Planet
  Center's list of observatory codes, <https://www.minorplanetcenter.net/iau/lists/ObsCodes.html> (2 700 stations
  with a place; the MPC publishes the list for use and asks for no more than a citation, see 4.5).
- **Launch sites** (`launch-sites.json`): Wikidata (CC0 1.0), the items that are a spaceport or a launch site.
- **Landing and impact sites** (`landing-sites.json`): the Moon from NASA NSSDCA's *Table of Anthropogenic Impacts
  and Spacecraft on the Moon* (D. R. Williams, last updated 13 August 2025,
  <https://nssdc.gsfc.nasa.gov/planetary/lunar/lunar_artifact_impacts.html>; NASA, public domain). Venus, Mars and
  the small bodies from `registry/landing-sites-1-5.yaml`: the coordinates Wikipedia's articles carry
  (CC BY-SA 4.0; MediaWiki GeoData, read 2026-10-28), DART's from Daly et al. 2023 (*Nature* 616, 443, Table 1),
  Tianwen-2 from Wikipedia and MMX from ESA's launch page (read 2026-10-29).
- **3I/ATLAS and Kamoʻoalewa** (`site/js/data/sample.js`): JPL Small-Body Database orbits (solutions of 2026-10-21
  and 2026-09-03), read 2026-10-29, and checked against JPL Horizons vectors (`tests/test_far_bodies.mjs`,
  `tests/test_remaining_trips.mjs`); the lines on their cards from NASA Science and Wikipedia.
- **Exoplanets** (`site/data/exoplanets.bin`, `scripts/exopack.py`): the same pscomppars table as 4.7, 6 451
  confirmed planets on 2026-10-28 of which 6 423 have a sky position and a distance, packed to 259 kB (133 kB
  gzipped) with the numbers rounded to what a card prints. The DOI and the citation of 4.7 stand.
- **Credit lines of the four layers** (`registry/visual-classes.yaml`, word for word): "Observatories: Wikidata (CC0 1.0), joined by code to the Minor Planet Center's list of observatory codes"; "Launch sites: Wikidata (CC0 1.0)"; "Landing and impact sites: NASA NSSDCA (public domain) and Wikipedia coordinates (CC BY-SA 4.0)"; "Meteor showers: IAU Meteor Data Center (Jenniskens et al. 2020; Jopek and Kanuchova 2017)".
<!-- 0079 a6: end -->

## 4.6 Third-party trademarks the app names or draws

None of the marks below is licensed to this project and none is used as a badge of origin. They are
named because naming what a thing actually is, is the point of the card it appears on. With the one
exception recorded first, no wordmark, logo or typeface belonging to any of them is reproduced.

### The GitHub logo — the one third-party logo this app draws

The link in the top corner of the page draws **GitHub's own mark** (the "Invertocat").
**GitHub logo © GitHub, Inc.** It is a trademark of GitHub, Inc., it is **not licensed to this
project**, and it is not a badge of origin: it marks a link to this project's repository on
GitHub, which is the use GitHub's brand guidelines permit.

* **What ships.** An inline SVG `path` in `site/js/ui/github.js`, and nothing else — no image file
  is added to the tree. The `registry/models.yaml` row is `marks[github-invertocat]`.
* **Where it came from, measured.** `icons/mark-github-24.svg` in GitHub's own
  [primer/octicons](https://github.com/primer/octicons), git blob
  `81949e7b460a7bbf1cb2431462f6bd947e32f0ce`, fetched 2026-09-07. The `d` attribute in
  `github.js` was compared byte for byte against that file's and is identical. The blob sha was
  read back from GitHub's contents API for the same path, so the file the hash describes is the
  file upstream serves — not a hash of something recalled.
* **It is unmodified, and that is the condition.** The path data is untouched. The only thing
  applied to it is `fill: currentColor`, which is how the published file already asks to be
  coloured — it carries no fill of its own — so the app's dim-text token tints the glyph without
  altering the shape. Nothing is drawn beside it, nothing is lettered next to it, and the glyph is
  not restyled. `scripts/check_registry.py` refuses a `marks` row whose `modified` field is
  anything but empty, because a modified logo is a logo used outside the permission.
* **What this is not.** It is not original work of this project, it is not covered by this
  project's MIT licence, and a fork that keeps it is using GitHub's mark under GitHub's terms, not
  under ours. octicons' own code is MIT; the trademark in the drawing is not, and MIT on the
  repository does not license the mark.

* **LEGO** is a trademark of the LEGO Group, and in the EU the *minifigure shape itself* is a
  registered three-dimensional mark, independent of any copyright in a model. The `oddities` layer
  draws three aluminium minifigures riding Juno, low-detail and in the project's own toon material.
  **The decision to draw that silhouette at all is the maintainer's and has not been recorded**; the note on
  the `juno-lego-figures` row in `registry/oddities.yaml` says the same thing, and blunting the
  head-stud and the ring hands is one builder and one row if the answer is no.
* **Star Wars**, **Return of the Jedi** and the lightsaber hilt design are trademarks of
  Lucasfilm Ltd. / The Walt Disney Company. The app names the prop and deliberately does **not**
  draw it: what the `rotj-lightsaber` row draws is the real-world donor part the prop was built
  from, a Graflex 3-cell press-camera flash handle, and the card says exactly that.
* **SpaceX**, **Dragon** and **Crew Dragon** are trademarks of Space Exploration Technologies
  Corp. The app names the spacecraft and, since 2026-10-13, draws two shapes built here from
  published dimensions (`dragon-crew.glb`, `dragon-cargo.glb`, section 3b-5). No wordmark, logo,
  insignia or flag is on either, and the white, the dark cells and the red seal ring are this
  project's own flat colours.
* **Tesla** and **Roadster** are trademarks of Tesla, Inc. The `tesla-roadster` row draws a
  first-generation Roadster in the project's own geometry; no Tesla badge, wordmark or published
  paint colour is reproduced, and the card says the red is ours.

## 5. Corrections to `registry/models.yaml`

`registry/models.yaml` is the project's own record of asset provenance, and CI only checks that each
row *has* a licence string — not that the row describes a file that exists. Three things in it are
not true of the shipped tree, recorded here so the public repo does not carry a wrong claim:

1. **The 19 `models:` rows described files that did not exist.** At the time of the audit there was
   no `models/` directory and nothing loaded a `.glb`; `site/js/scene/models.js` built every object
   from three.js primitives, and five rows nonetheless claimed ISS, Hubble, JWST and Voyager
   geometry "decimated from" NASA 3D Resources. Those rows now describe the procedural geometry
   that actually ships.

   **This has since changed, and section 3b is the current record.** Twenty-nine real NASA models
   were added afterwards and they *are* in the tree, under `site/models/`, correctly credited and
   with their modifications stated. The `real_models:` section of the registry describes them, and
   `scripts/check_registry.py` now refuses a row there whose file is missing — which is the check
   that would have caught this audit's finding in the first place.
2. **`earth-night` is credited to NASA Earth Observatory.** The shipped `2k_earth_nightmap.webp` is a
   Solar System Scope file. CC BY 4.0, not public domain — and CC BY has an attribution obligation
   that "Public domain (NASA)" does not discharge.
3. **`starfield` is credited to NASA SVS 4851**, with a long required credit line naming Gaia DR2
   and the IAU/Sky & Telescope constellation figures. The shipped `2k_stars_milky_way.webp` is a
   Solar System Scope file. That NASA credit line is for an asset the repository does not contain.

Items 2 and 3 are the ones that matter: they are wrong licence claims on files that are actually
CC BY 4.0. This file supersedes them.

## 6. Full licence notices

These notices must travel with any redistribution of this repository. Do not delete this section.

### three.js — MIT

Applies to `site/vendor/three.core.min.js`, `site/vendor/three.module.min.js`.

```
The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
```

### Lucide — ISC, and MIT for the icons derived from Feather

Applies to the `ICONS` table in `site/js/ui/cards.js`. Lucide's `LICENSE`, as published (its list
of Feather-derived icons is shortened here to the four this app ships: `x`, `crosshair`,
`chevron-right`, `navigation`):

```
ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

[...] chevron-down, chevron-left, chevron-right, [...] code, [...] compass, copy, [...] crop, crosshair, [...] download, [...] external-link, [...] maximize, [...] minimize, [...] more-vertical, move, navigation, [...] share, [...] x, [...]

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### satellite.js — MIT

Applies to `site/vendor/satellite.esm.js`, which carries no notice of its own.

```
MIT License

Copyright (C) 2013 Shashwat Kandadai, UCSC Jack Baskin School of Engineering

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### astronomy-engine — MIT

Applies to `site/vendor/astronomy.js`. This is the notice as it appears inside the shipped file.

```
Astronomy library for JavaScript (browser and Node.js).
https://github.com/cosinekitty/astronomy

MIT License

Copyright (c) 2019-2023 Don Cross <cosinekitty@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### ktx-parse and zstddec — MIT, with Zstandard's BSD licence

Applies to `site/vendor/basis/ktx-parse.module.js` and `site/vendor/basis/zstddec.module.js`. The
two projects carry the same MIT notice (© 2020 Don McCurdy); this is zstddec's `LICENSE` in full,
which adds the licence of the Zstandard decoder compiled into it.

```
The MIT License (MIT)

Copyright (c) 2020 Don McCurdy

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

***

BSD License

For Zstandard software

Copyright (c) 2016-present, Yann Collet, Facebook, Inc. All rights reserved.

Redistribution and use in source and binary forms, with or without modification,
are permitted provided that the following conditions are met:

 * Redistributions of source code must retain the above copyright notice, this
 list of conditions and the following disclaimer.

 * Redistributions in binary form must reproduce the above copyright notice,
 this list of conditions and the following disclaimer in the documentation
 and/or other materials provided with the distribution.

 * Neither the name Facebook nor the names of its contributors may be used to
 endorse or promote products derived from this software without specific
 prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND
ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED
WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR
ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES
(INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES;
LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON
ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
(INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
```

### Basis Universal — Apache License 2.0

Applies to `site/vendor/basis/basis_transcoder.js` and `site/vendor/basis/basis_transcoder.wasm`,
unmodified from three.js r185's `examples/jsm/libs/basis/`. Copyright 2019-2026 Binomial LLC.

```
                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "[]"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright 2019-2026 Binomial LLC

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
```

### d3-celestial — BSD-3-Clause

Applies to `site/data/stars.bin`, `site/data/constellations.lines.json`,
`site/data/constellation-names.json`. Clause 2 is why this block exists: `stars.bin` is a binary
redistribution and this is the accompanying documentation that reproduces the notice.

```
Copyright (c) 2015, Olaf Frohn
All rights reserved.

Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.

3. Neither the name of the copyright holder nor the names of its contributors may be used to endorse or promote products derived from this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
```

### Solar System Scope textures — CC BY 4.0

Applies to the 13 Solar System Scope files at the top of `site/textures/`, and to `4k/earth_water.webp`, `4k/moon.webp`,
`4k/mars.webp` and `4k/jupiter.webp`.

```
Planet and star textures © Solar System Scope — https://www.solarsystemscope.com/textures/
Licensed under the Creative Commons Attribution 4.0 International License
https://creativecommons.org/licenses/by/4.0/
The 2k files: used unmodified (three re-encoded to WebP, same pixels).
The 4k files: resampled from the 8k originals, re-encoded as WebP; the water mask box-filtered.

The publisher's stated terms: "Distributed under Attribution 4.0 International license:
You may use, adapt, and share these textures for any purpose, even commercially."
```

The full CC BY 4.0 legal code is at <https://creativecommons.org/licenses/by/4.0/legalcode>. It is
not reproduced here; the licence itself requires a link or a copy, and the link above is that link.

### HYG Stellar Database — CC BY-SA 4.0

Applies to `site/data/stars3d.bin` and `site/data/stars3d.names.json`, which are derivative works
and are offered under the same licence.

```
Star data from the HYG Stellar Database v4.4, © David Nash — https://codeberg.org/astronexus/hyg
Licensed under the Creative Commons Attribution-ShareAlike 4.0 International License
https://creativecommons.org/licenses/by-sa/4.0/
Modified: rows without a measured distance removed; coordinates rotated to ecliptic J2000 and
converted to light-years; fields reduced to position, magnitudes, colour index, names, spectral type.
```

The full CC BY-SA 4.0 legal code is at <https://creativecommons.org/licenses/by-sa/4.0/legalcode>.

### OpenNGC — CC BY-SA 4.0

Applies to `site/data/dso.json`, a derivative work offered under the same licence.

```
Deep-sky object data from OpenNGC, © Mattia Verga — https://github.com/mattiaverga/OpenNGC
Licensed under the Creative Commons Attribution-ShareAlike 4.0 International License
https://creativecommons.org/licenses/by-sa/4.0/
Modified: reduced to the 110 Messier objects; coordinates converted to degrees and to positions in
light-years using distances from the sources each row names; fields reduced to those the card prints.
```
<!-- 0079 a2: begin -->
Also applies to `site/data/deep/catalogue.bin` and `catalogue.json` (release 1.5.0): the NGC and IC objects other than the
Messier ones, with coordinates, sizes, magnitudes, parallaxes and redshifts quantised, and distances worked out from them
(`scripts/build_deep_catalogue.py`); a derivative work offered under the same licence.
<!-- 0079 a2: end -->

### Constellation figures by Johan Meuris — Free Art License 1.3

Applies to `site/data/skyart/*.webp`, and to nothing else in this repository.

```
Constellation figures, drawn for Stellarium by Johan Meuris (http://www.johanmeuris.eu/).
Originals: https://github.com/Stellarium/stellarium/tree/a8469197a65de582f6b0ebd82b85173145241b79/skycultures/modern/illustrations
Modified by the Space Radar contributors, 2026-10-06: each PNG re-encoded as a WebP at its
original pixel size; nothing redrawn, cropped or recoloured.

Copyleft: these are free works, you can copy, distribute, and modify them under the terms of the
Free Art License https://artlibre.org/licence/lal/en/
```

### Stellarium sky cultures — CC BY-SA 4.0

Applies to `site/data/skyart/index.json`, `site/data/skycultures/chinese.json`,
`site/data/skycultures/maori.json`, `site/data/skycultures/hawaiian.json`.
<!-- b200-c1-culture: begin -->
Also to `site/data/skystories/*.json` (the figures' stories, with our own marked summaries shared alike) and to
`site/data/skyart/maori/`, `site/data/skyart/hawaiian/`, `site/data/skyart/boorong/` (the pictures, greyed and
resampled, 2026-11-07), each folder with its own `LICENSE.txt`.
<!-- b200-c1-culture: end -->

```
Sky-culture data from Stellarium (https://github.com/Stellarium/stellarium, skycultures/), by the
contributors named in §3i, adapted by the Space Radar contributors (2026-10-06): star numbers
replaced by sky coordinates, lines only.

Licensed under the Creative Commons Attribution-ShareAlike 4.0 International License.
https://creativecommons.org/licenses/by-sa/4.0/
```

## 7. Build and CI only

Not shipped to the browser, listed for completeness. These are pulled at CI time and none of them
is vendored in the tree.

| Item | Where | Licence |
|---|---|---|
| PyYAML | `scripts/check_registry.py`, `tests/` — installed by `ci.yml` | MIT |
| Playwright | `scripts/shots.mjs`, `screens.yml`, `readme-shots.yml` — from the `mcr.microsoft.com/playwright` image | Apache-2.0 |
| `actions/checkout`, `actions/setup-python`, `actions/upload-artifact` | `.github/workflows/` | MIT |
| esbuild 0.25.9 (Evan Wallace) | `scripts/minify_site.py --esbuild`, run by a deploy and by `screens.yml` over the ES modules; one binary fetched from the npm registry by `scripts/get_esbuild.py` and refused unless it matches the SHA-512 npm published and the SHA-256 recorded there; never in the tree and never on the site (its output is our own code, minified) | MIT |
| FFmpeg (with libopus) | `scripts/build-audio.py` and `scripts/narrate.py`, run by hand to make `site/audio/`; not in the tree | LGPL-2.1+ / GPL builds |
| kokoro-onnx 0.6.1, ONNX Runtime 1.23.2 | `scripts/narrate.py`, run by hand to make `site/audio/narration/`; not in the tree | MIT |
| misaki 0.9.4 (grapheme-to-phoneme), with spaCy `en_core_web_sm` and espeak-ng as its fallback | the same; words to phonemes, at build time only | Apache-2.0; MIT; GPL-3.0-or-later (espeak-ng: a tool that is run, never linked into or shipped with the app) |

## 8. Acknowledgements

Published methods used in `site/js/`, implemented from the papers rather than copied from anyone's
code. No licence attaches; the credit is owed anyway.

- **B−V colour index → effective temperature**: F. J. Ballesteros (2012), *New insights into black
  bodies*, EPL **97**, 34008. Used in `site/js/scene/starfield.js`.
- **Black-body temperature → sRGB**: Mitchell Charity's *Blackbody color datafile* (version 2001-Jun-22:
  Planck's law through the CIE 1931 2 degree colour-matching functions to sRGB), read 2026-11-14 at
  http://www.vendian.org/mncharity/dir3/blackbody/UnstableURLs/bbr_color.html ; 21 of its 391 rows are kept in
  `registry/blackbody.yaml` and interpolated in `site/js/scene/starfield.js`. The page states no licence; it is a
  table of computed colours, cited here. (Until 2026-11-14 this was Tanner Helland's piecewise curve fit of 2012.)
- **Limb darkening of a star's disc**: a grey atmosphere in radiative equilibrium (Eddington's approximation, the
  Eddington-Barbier relation) with Planck's law at each colour, at the star's own effective temperature, in
  `site/js/scene/stardisc.js`; the same method as the Sun's in `site/js/scene/sun.js`, which is checked there against
  the measured 550 nm law.
- **SGP4/SDP4**: Hoots & Roehrich, *Spacetrack Report #3*; David Vallado et al., *Revisiting
  Spacetrack Report #3* (AIAA 2006-6753). Reaches this project through satellite.js.

Fonts are in [§10](#10-fonts). (This paragraph said "no third-party fonts are used" until
2026-10-05; that stopped being true on 2026-09-28.)

## 9. Audio — music and sounds

Spec 0035 (2026-09-23). Every sound the app can play, all public domain (CC0). None of it is
downloaded until a visitor turns sound on. `registry/audio.yaml` carries the page each file was
read from, its read date, the downloaded original's URL and SHA-256, and how
`scripts/build-audio.py` cut it; `scripts/check_registry.py` refuses a row whose credit is not in
this section word for word, and a line here for a file that does not ship.

CC0 asks for no credit. It is given anyway: the Sources panel in the app prints the credit column.

| File | Used for | Licence | Credit line | Source |
|---|---|---|---|---|
| `bed-ladder.opus`, `bed-ladder.m4a` | the bed on the scale ladder's rungs | CC0 1.0 | Fake Vega by John Bartmann, CC0 | <https://freemusicarchive.org/music/John_Bartmann/100-ambient-atmospheric-soundtracks-straylight-drones-collection/fake-vega-master/> |
| `bed-earth.opus`, `bed-earth.m4a` | the bed at the Earth and the Moon | CC0 1.0 | Above the Clouds by John Bartmann, CC0 | <https://freemusicarchive.org/music/John_Bartmann/100-ambient-atmospheric-soundtracks-straylight-drones-collection/above-the-clouds-master/> |
| `bed-world.opus`, `bed-world.m4a` | the bed at any other world | CC0 1.0 | Calabi-Yau by John Bartmann, CC0 | <https://freemusicarchive.org/music/John_Bartmann/100-ambient-atmospheric-soundtracks-straylight-drones-collection/calabi-yau-master/> |
| `bed-sun.opus`, `bed-sun.m4a` | the bed on the Sun's own stage | CC0 1.0 | Edge of the Sky by John Bartmann, CC0 | <https://freemusicarchive.org/music/John_Bartmann/100-ambient-atmospheric-soundtracks-straylight-drones-collection/edge-of-the-sky-master/> |
| `sting-arrive.opus`, `sting-arrive.m4a` | a trip's camera arriving at a stop | CC0 1.0 | Crystal Twinkle by LaurenPonder (Freesound), CC0 | <https://freesound.org/people/LaurenPonder/sounds/639429/> |
| `sting-stage.opus`, `sting-stage.m4a` | a trip's stage change, in the black | CC0 1.0 | Deep Whoosh #6 by Kinoton (Freesound), CC0 | <https://freesound.org/people/Kinoton/sounds/558826/> |
| `sting-end.opus`, `sting-end.m4a` | a trip's end card | CC0 1.0 | harp flourish by nathanmanaker (Freesound), CC0 | <https://freesound.org/people/nathanmanaker/sounds/486952/> |

The four beds are from John Bartmann's *100 Ambient Atmospheric Soundtracks: Straylight Drones
Collection* on the Free Music Archive, each page reading "CC0 1.0 Universal License" (read
2026-09-23). Freesound's page for each sting reads: "You can copy, modify, distribute and perform
the sound, even for commercial purposes, all without the need of asking permission to the
author." (read 2026-09-23).

Modified: each bed is a 72 s cut of a 4:04 piece with its last 4 s cross-faded into its first so
it loops, levelled to −23 LUFS; each sting is trimmed to 2.5–3 s with a fade and levelled to
−21 LUFS; all are re-encoded to Opus 64 kbps and AAC 64 kbps. The stings are made from Freesound's
HQ previews, not the uploaded originals.

| `a11-small-step.m4a` | Armstrong's first words on the Moon, played once at 109:24:48 of the Apollo 11 Moment | Public domain (NASA) | Neil Armstrong's first words on the Moon, NASA (1969), public domain | <https://commons.wikimedia.org/wiki/File:Neil_Armstrong_small_step.wav> |
| `a11-landed.m4a` | The landing call in the Apollo 11 Moment, played once at 102:45:40 ("Houston, Tranquility Base here. The Eagle has landed.") | Public domain (NASA) | Apollo 11's landing call from Tranquility Base, NASA (1969), public domain | <https://commons.wikimedia.org/wiki/File:Apollo_11_Eagle_Has_Landed.mp3> |
| `a13-problem-1.m4a` | The first radio line of the Apollo 13 Moment, played once at 55:55:20 ("Okay, Houston, we've had a problem here") | Public domain (NASA) | Apollo 13 air-to-ground recording, NASA (14 April 1970 GMT), public domain: John Swigert, 55:55:20 | <https://commons.wikimedia.org/wiki/File:Houston_problem.ogg> |
| `a13-problem-2.m4a` | The second radio line, played once at 55:55:42 ("Houston, we've had a problem") | Public domain (NASA) | Apollo 13 air-to-ground recording, NASA (14 April 1970 GMT), public domain: James Lovell, 55:55:42 | <https://commons.wikimedia.org/wiki/File:Houston_problem.ogg> |
| `sputnik-beep.m4a` | Sputnik's radio beep, played twice from the second the satellite is let go in the Sputnik 1 Moment | Public domain (NASA) | Sputnik's radio beep, recorded and published by NASA (1957), public domain | <https://commons.wikimedia.org/wiki/File:Sputnik_beep.ogg> |

The one NASA clip (97 kB, mono AAC, 24 s) is the Wikimedia Commons file "Neil Armstrong small step.wav" (credit there:
"Neil Armstrong/NASA", licence "Public domain", read 2026-11-02; NASA's media usage guidelines put its works in the
public domain), re-encoded from 8-bit mono 11 025 Hz to AAC with macOS `afconvert`, and changed in nothing else. It
is fetched only when the Apollo 11 Moment reaches that second with sound on. The house rule is "Opus with an AAC twin"; no
Opus encoder was to hand when it was added, so the row is a `clip` whose one file is the AAC. Since 1.7.0 the Apollo 13 Moment adds two short lines (13 kB and 8 kB, mono AAC, 3.0 s and 1.6 s) cut by `ffmpeg` from the
Wikimedia Commons file "Houston problem.ogg" (artist NASA, licence "Public domain", read 2026-11-03), a recording of 11.5 seconds whose
gaps are edited out, so each line is played on its own at the time the Flight Journal logs it, and the Sputnik 1 Moment plays the 4.4-second Commons file "Sputnik beep.ogg" (author NASA, {{PD-USGov-NASA}}, read 2026-11-03; who recorded it is not stated on the page), re-encoded to AAC. Since 1.8.0 the Apollo 11 Moment adds the landing call (24 kB, mono AAC, 5.3 s): the Wikimedia Commons file "Apollo 11 Eagle Has Landed.mp3"
(author NASA, licence "Public domain", {{PD-USGov-NASA}}, read 2026-11-04; the page's own source link, nasa.gov/connect/sounds, no longer
resolves), re-encoded from MP3 to AAC with `ffmpeg` and changed in nothing else. The 1202 alarms and the launch stay captions: Commons holds no
recording of either, and the Apollo Flight Journal's audio files did not load when this was looked for (2026-11-04). No other recording is used:
the radio exchange of Vostok 1 is shown as captions because no Soviet-era recording with a clear licence was found.

<!-- b200-f9-reach: begin -->
### Real recordings, heard where they were made (forge #163, 2026-11-07)

Played only when a visitor with sound on presses the button for one, at the stage where it was recorded. Five are radio, plasma or
seismic data turned into sound, and the app says so; the dust devil is sound itself, from a microphone on Mars. Each is a cut of
the file NASA's Photojournal publishes, levelled and faded and re-encoded to mono AAC at 32 kbps by `scripts/build-real-sounds.py`
(macOS `afconvert`), and changed in nothing else. Public domain as works of NASA; the pages credit the universities and agencies
that built each instrument, and so does the credit line. InSight's Martian wind has no standalone audio file on NASA's sites
(read 2026-11-07): it is the audio track of NASA's 26 MB video "Sounds from InSight's Pressure Sensor on Mars", read with `afconvert`.

| File | Used for | Licence | Credit line | Source |
|---|---|---|---|---|
| `real-voyager-plasma.m4a` | Voyager 1's plasma-wave instrument in interstellar space, offered at the Sun and on the nearest stars' rung | Public domain (NASA) | Voyager 1's plasma waves in interstellar space, October to November 2012: NASA/JPL-Caltech/University of Iowa, public domain | <https://photojournal.jpl.nasa.gov/catalog/PIA17045> |
| `real-juno-ganymede.m4a` | Juno's radio receiver passing Ganymede, offered at Ganymede and Jupiter | Public domain (NASA) | Juno's radio receiver passing Ganymede, 7 June 2021: NASA/JPL-Caltech/SwRI/University of Iowa, public domain | <https://photojournal.jpl.nasa.gov/catalog/PIA25030> |
| `real-cassini-saturn.m4a` | Cassini's radio and plasma wave instrument at Saturn, offered at Saturn | Public domain (NASA) | Saturn's radio emissions, heard by Cassini's radio and plasma wave instrument: NASA/JPL/University of Iowa, public domain | <https://photojournal.jpl.nasa.gov/catalog/PIA07966> |
| `real-insight-impact.m4a` | InSight's seismometer hearing a meteoroid strike, offered at Mars | Public domain (NASA) | A meteoroid strike on Mars, 24 December 2021, heard by InSight's seismometer: NASA/JPL-Caltech/CNES/Imperial College London, public domain | <https://photojournal.jpl.nasa.gov/catalog/PIA25582> |
| `real-insight-wind.m4a` | InSight's air pressure sensor hearing the wind, offered at Mars | Public domain (NASA) | Martian wind blowing past InSight, 1 December 2018, heard by its air pressure sensor: NASA/JPL-Caltech/CNES/Cornell, public domain | <https://science.nasa.gov/resource/sounds-from-insights-pressure-sensor-on-mars/> |
| `real-perseverance-dust-devil.m4a` | Perseverance's SuperCam microphone under a dust devil, offered at Mars | Public domain (NASA) | A dust devil passing over Perseverance, 27 September 2021, recorded by SuperCam's microphone: NASA/JPL-Caltech/LANL/CNES/CNRS/INTA-CSIC/Space Science Institute/ISAE-Supaero, public domain | <https://photojournal.jpl.nasa.gov/catalog/PIA25657> |
<!-- b200-f9-reach: end -->

## 9b. Audio — the trips' narration (a synthetic voice)

Spec 0069 (2026-10-03). Each stop of a guided trip can be read aloud. **The voice is synthetic**:
the files under `site/audio/narration/` were made offline by `scripts/narrate.py` from the stops'
own words in `registry/tours.yaml`, and no person recorded them. The app says so on the control
that turns the voice on and in its Sources panel, which prints this line:

> Narration: a synthetic voice, Kokoro-82M (af_heart), Apache-2.0

| What | Used for | Licence | Source |
|---|---|---|---|
| Kokoro-82M, model weights v1.0 and the voice `af_heart` (American English; `bf_emma`, British, until 2026-10-12) | synthesising every clip, at build time; the model itself is not shipped | Apache-2.0 | <https://huggingface.co/hexgrad/Kokoro-82M> (read 2026-10-03; the voice's row in `VOICES.md` read 2026-10-12: grade A, the highest of the model's voices, and no separate licence or attribution column for the American English voices, so the model's Apache-2.0 covers it); the ONNX export and `voices-v1.0.bin` from <https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0> |

The model's card reads: "Kokoro is an open-weight TTS model with 82 million parameters … with
Apache-licensed weights, Kokoro can be deployed anywhere from production environments to personal
projects." `registry/narration.yaml` records the SHA-256 of both model files, the versions of the
tools the render ran with, the pronunciation lexicon, and a hash per clip; `scripts/narrate.py
--check` refuses a stop whose words have changed since its clip was made. Each clip is levelled to
−16 LUFS and encoded to Opus 32 kbps mono with an AAC twin; the captions beside it (`.vtt`) are the
card's own sentences. Nothing here is downloaded until a visitor turns sound on.

The voice is American and the cards are spelt the British way ("kilometres", "the centre"): the
captions show the card, and the voice says the same words with its own accent. Since 2026-10-12 a
stop is said two or three sentences at a time instead of one, at close to the voice's natural
speed, with pauses whose length follows what was just said; `registry/narration.yaml` says what
was measured before and after, and that a machine chose the setting.

Why this model and not another: the spec ordered the choice by licence. XTTS-v2 (Coqui Public Model
Licence) and F5-TTS (CC BY-NC) forbid commercial use and were refused; Piper (MIT code, per-voice
licences) was the fallback and was not needed.

<!-- b200-c3-learn: begin -->
**The Fengyun-1C Moment's voice (forge #153).** The seven clips under `site/audio/moments/fengyun-1c/` are the same synthetic voice
(Kokoro-82M, `af_heart`, Apache-2.0), made by `scripts/narrate-moments.py`, which imports `scripts/narrate.py` and uses its settings,
from the story's own English captions (`site/js/copy/en.moments.fengyun.js`, our words; `registry/moment-voices.yaml` says which). No
person recorded them, and a recogniser has heard each one (its word error is in the clips' `index.json`).
<!-- b200-c3-learn: end -->

## 10. Fonts

Spec 0045 (2026-09-28). Three families, self-hosted in `site/fonts/`, all under the SIL Open Font
License 1.1. None of the three declares a Reserved Font Name, so the subsets keep their names. The
licence text travels with the files as `site/fonts/OFL-*.txt`, byte for byte the upstream file;
`scripts/build-fonts.py --check` refuses a licence file that differs, a subset it did not make,
and a family with no row here.

| Family | Version | Licence | Credit line | Source |
|---|---|---|---|---|
| Inter | 4.1 (font version 4.001), weights 400 and 600 | SIL OFL 1.1 | © 2016 The Inter Project Authors | <https://github.com/rsms/inter> (release v4.1, `extras/ttf/`) |
| Barlow Semi Condensed | 1.408, weights 500 and 600 | SIL OFL 1.1 | © 2017 The Barlow Project Authors | <https://github.com/jpt/barlow>, files from <https://github.com/google/fonts/tree/main/ofl/barlowsemicondensed> |
| JetBrains Mono | 2.304, weights 400 and 500 | SIL OFL 1.1 | © 2020 The JetBrains Mono Project Authors | <https://github.com/JetBrains/JetBrainsMono> (release v2.304, `fonts/ttf/`) |

Modified: each file is subset with fontTools to a Latin and (Inter, JetBrains Mono) a Cyrillic
character range, hinting removed, and saved as WOFF2. Inter and Barlow keep `tnum`, the tabular
figures; JetBrains Mono drops `calt`, its programming ligatures. Barlow Semi Condensed has no
Cyrillic, so it has no Cyrillic file. The upstream files' SHA-256 are in `scripts/build-fonts.py`.

<!-- 0080 b190-comms: begin -->
## 3b-b190-comms. Release 1.9.0: OneWeb's first generation built from dimensions (2026-11-05)

Release 1.9.0, batch comms (public #1001). The file is built in code by this project (`tools/comms-builder`, on the part library of
`tools/stage-builder`), from the numbers eoPortal prints and the layout read off the pictures that page carries. **The pictures were LOOKED AT ONLY**:
no mesh, no texture and no picture of anyone else's is in the file. `registry/models.yaml` has a row with every number, the sentence it was read
from, and what is ours. Its card says "shape built from published dimensions and pictures; details simplified". The sizes of the wings and dishes that
no page prints are ours, and the row says which.

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `oneweb.glb` (41 KB) | OneWeb first generation (Airbus Arrow): a 1 x 1 x 1.3 m gold-foil box with pale radiator faces, a black deck with two Ka dishes and a bay of Ku horn arrays, a Hall thruster plate, two single-panel wings | eoPortal, 'OneWeb', <https://www.eoportal.org/satellite-missions/oneweb> (read 2026-11-05): 1 m x 1 m x 1.3 m, about 150 kg, 16 fixed Ku beams, two steerable Ka beams, two solar panels. The layout: Airbus's representation and the photographs of the satellites in Toulouse and on the payload adapter, on that page, looked at only. The wings' size (1.2 x 1.6 m) and the dishes' are ours: eoPortal prints none | numbers are facts; the pictures are looked at only and are not in the file; no logo or lettering |

**Credit line:**
`3D model: built by Space Radar from published dimensions; layout read from pictures on eoPortal (Airbus, OneWeb)`

No logo, lettering, flag or insignia is on it. OneWeb, Eutelsat and Airbus do not endorse Space Radar, and none of them made or approved this shape.
<!-- 0080 b190-comms: end -->
## 3b-v2mini. The Starlink V2 Mini, built from SpaceX's published dimensions (2026-12-02)

Forge internal #129 (public #999). SpaceX publishes no model of the craft and NASA's 3D Resources has none, so the file is built in code by this
project (`tools/comms-builder/starlink_v2mini.py`, on the part library of `tools/stage-builder`). Every metre is SpaceX's own, from Exhibit B of its
letter to the FCC of 4 October 2022; the layout is read off SpaceX's renders, its photograph of the first stack, its deployment video and HEO
Robotics' image from orbit. **The pictures were LOOKED AT ONLY**: no mesh, no texture and no picture of anyone else's is in the file.
`registry/models.yaml` row `starlink-v2mini` has every number, the sentence it was read from, and what is ours. Its card says "shape built from
published dimensions and pictures; details simplified".

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `starlink-v2mini.glb` (85 KB) | Starlink V2 Mini (SpaceX, Gen2 'F9-2'): a black 4.1 x 2.7 m bus with two mirror-film panels and a spine on its sky face, phased arrays, four gateway dishes, two E-band dishes and three laser terminals on its Earth face, two argon Hall thrusters, and two wings of fifteen panels, 12.8 x 4.1 m each, on V struts off the long edges | SpaceX, letter to the FCC of 4 October 2022, IBFS SAT-LOA-20200526-00055, Exhibit B (<https://planet4589.org/astro/starsim/papers/StarGen2.pdf>): bus 4.1 x 2.7 m, two arrays 12.8 x 4.1 m, 800 kg. Spaceflight Now, 2023-02-26 (<https://spaceflightnow.com/2023/02/26/spacex-unveils-first-batch-of-larger-upgraded-starlink-satellites/>): a span of about 30 m, argon Hall thrusters. The layout: SpaceX's renders of the V2 Mini and its direct-to-cell variant on eoPortal (<https://www.eoportal.org/satellite-missions/starlink>), SpaceX's 'Second generation Starlink satellites' (<https://starlink.com/public-files/Gen2StarlinkSatellites.pdf>), SpaceX's deployment video of 2023-02-28, HEO Robotics' image of STARLINK-30058 (<https://universemagazine.com/en/starlink-v2-mini-satellite-poses-for-an-orbital-image/>), all read 2026-12-02 and looked at only. The bus's thickness, the struts' length, the panel and cell counts and the Earth face's layout are ours | numbers are facts; the pictures are looked at only and are not in the file; no logo or lettering |

**Credit line:**
`3D model: built by Space Radar from SpaceX's published dimensions; layout read from SpaceX's pictures and HEO Robotics' image`

No logo, lettering, flag or insignia is on it. Starlink is SpaceX's trademark; SpaceX and HEO Robotics do not endorse Space Radar, and neither made
or approved this shape.
## 3aa. Three Earth-science and astronomy satellites built from dimensions and pictures — AstroSat, GOSAT and MicroCarb (release 1.9.0)

NORAD 40930 (AstroSat, ISRO), 33492 (GOSAT / Ibuki, JAXA) and 64899 (MicroCarb, CNES), read in the live saved catalogue of 2026-11-05 (public #970, #959 and #961). No agency publishes a 3D model of them that this project may use (ISRO, JAXA and CNES publish pictures and dimensions; NASA's 3D Resources path list, 1 583 paths, read by name on 2026-11-05: none of the three). Each is built here in code, offline, from published numbers and from pictures; no picture or mesh is in a file, no image-to-3D model was used, and the shape is this project's, under this repository's licence. GOSAT-2 (43672) and GOSAT-GW (64694) are other buses and do not wear the GOSAT file. CFOSAT (public #960), FLEX (public #962) and Capella's Acadia craft (public #982) were not built: see the changelog's `Not yet`.

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `astrosat.glb` (118 KB) | AstroSat: a gold-blanketed cuboid bus 1.96 m by 1.75 m by 1.30 m, on its top deck three LAXPC units, two gold UVIT tubes, the SXT tube with its vaned door, the CZTI slab and grid box and two upright SSM plates; side hardware, a launch adapter with thrusters; two wings of two 1.4 m by 1.8 m panels | ISRO, "AstroSat - Spacecraft" (<https://www.isro.gov.in/AstroSat-Spacecraft.html>) and eoPortal, "AstroSat" (<https://www.eoportal.org/satellite-missions/astrosat>), for the metres; ISRO's CAD view and eleven clean-room photographs on Wikimedia Commons (GODL-India, <https://commons.wikimedia.org/wiki/Category:AstroSat>), looked at | Built by Space Radar from published numbers (facts); no picture is in the file. Credit: "3D model: built by Space Radar from ISRO's published dimensions of AstroSat and from ISRO's CAD view and clean-room photographs of it (GODL-India), looked at, not used". The places of the instruments, the arms and the adapter are estimates |
| `gosat.glb` (133 KB) | GOSAT (Ibuki): two gold boxes 1.8 m by 2.0 m and 3.7 m high in all, the TANSO-FTS hood and the CAI on the Earth face, radiators, antennas, a ring with four thrusters, two three-section paddles on A-frame trusses, 13.7 m tip to tip | JAXA, "GOSAT Ibuki" (<https://global.jaxa.jp/projects/sat/gosat/>) and JAXA EORC (<https://www.eorc.jaxa.jp/GOSAT/mission_instrument.html>), for the metres; eoPortal, "GOSAT" (<https://www.eoportal.org/satellite-missions/gosat>), JAXA's figures looked at only; four photographs of JAXA's GOSAT exhibit on Wikimedia Commons (CC BY-SA 3.0 and 4.0, CC0), looked at | Built by Space Radar from published numbers (facts); no picture is in the file. Credit: "3D model: built by Space Radar from the dimensions JAXA publishes for GOSAT and from JAXA's illustrations and photographs of the craft (looked at, not used)". The paddle panels' size, the Earth face's depths and the zenith side are estimates |
| `microcarb.glb` (159 KB) | MicroCarb: a gold Myriade platform 0.8 m by 0.6 m with antennas, sun sensors, thrusters and the PAS610 ring, a silver optical housing with the oval baffle of the cryogenic radiator and the star tracker on the deck, a notched two-panel array | eoPortal, "MicroCarb" (<https://www.eoportal.org/satellite-missions/microcarb>) for the metres (0.6 x 0.8 x 1.0 m); CNES's and Airbus DS's CAD drawings, artwork and photographs looked at only; a scale-model photograph on Wikimedia Commons (CC BY-SA 4.0), looked at | Built by Space Radar from published numbers (facts); no picture is in the file. Credit: "3D model: built by Space Radar from the dimensions eoPortal and CNES publish for MicroCarb and from CNES's and Airbus DS's drawings, artwork and photographs of it (looked at, not used)". THE ARRAY'S SIZE IS AN ESTIMATE (the page gives none) |

<!-- b200-f1-find: begin -->
## 3f-flags. Flags of the countries that own satellites — Wikimedia Commons, public domain (2026-11-07)

`site/images/flags/<iso>.svg`, 103 files, one per ISO 3166 country that CelesTrak's satellite catalogue names as an owner
(`site/js/data/owners.js`; the owner codes are CelesTrak's, from https://celestrak.org/satcat/sources.php, read 2026-11-07).
Each is the flag image that country's Wikidata item names (property P41), fetched from Wikimedia Commons on 2026-11-07;
the Commons API gave every one of them the licence "Public domain". `site/images/flags/sources.json` lists each file's
Commons page, its licence and its original size. What was changed: comments, metadata and editor attributes removed, and
coordinates rounded to about a thousandth of the flag's width (they are drawn 21 px wide). Organisations (ESA, Intelsat,
NATO, ...) are shown without a mark: their emblems are trademarks, not public symbols.

The counts beside them are CelesTrak's catalogue (section 4.1), and the operators' names in `owners.js` are matched by the
names those operators give their satellites in it; the debris clouds' dates and heights are NASA's Orbital Debris
Quarterly News, linked from each (`site/js/data/clouds.js`).
<!-- b200-f1-find: end -->
<!-- b200-f2-worlds: begin -->
## 3ab. Inside the worlds, and the heliosphere — published measurements and models, as numbers (release 2.0.0)

No file of anyone else's is shipped for either. The cutaways (forge #144) draw each layer at the depth a published model gives, and the depth probe reads the pressure, temperature and density the same model gives at each layer's top and bottom; `registry/interiors.yaml` cites each one, row by row, and says whether each depth is measured, modelled or inferred. The colours of the layers are chosen here. The main sources: PREM (Dziewonski & Anderson 1981) for the Earth; InSight (Khan et al. 2021, Samuel et al. 2023, Khan et al. 2023, Irving et al. 2023) for Mars; GRAIL and the Apollo seismometers (Wieczorek et al. 2013, Weber et al. 2011, Briaud et al. 2023) for the Moon; MESSENGER (Hauck et al. 2013, Genova et al. 2019) for Mercury; Aitta 2012 and Konopliv & Yoder 1996 for Venus; Juno (Wahl et al. 2017, Militzer et al. 2022) for Jupiter; Cassini (Iess et al. 2019, Mankovich & Fuller 2021) for Saturn; Nettelmann et al. 2013 and Helled et al. 2010 for Uranus and Neptune; New Horizons (Nimmo et al. 2016, McKinnon et al. 2017) for Pluto; Galileo and Juno (Anderson et al. 1996, 1998, 2001, Kivelson et al. 2000, Saur et al. 2015, Park et al. 2025) for Io, Europa and Ganymede; Cassini (Iess et al. 2010, 2012, Thomas et al. 2016, Čadek et al. 2016) for Titan and Enceladus; helioseismology and Model S (Christensen-Dalsgaard et al. 1991, 1996, Basu & Antia 1997) for the Sun.

The heliosphere (forge #148, `site/js/scene/heliosphere.js`) is drawn from model shapes (Parker 1961, Wilkin 1996, after Izmodenov & Alexashov 2015 and Opher et al. 2015) scaled through the four places the Voyagers crossed its two inner surfaces, which are read from the JPL Horizons tracks this map already ships for both craft (`site/data/eph/`, credited under "Mission paths") on NASA's crossing dates; the interstellar wind's direction and speed are IBEX's (McComas et al. 2015), the ribbon's circle is Funsten et al. 2013's, and the bow wave follows McComas et al. 2012. Credit line: `Interiors and heliosphere: Space Radar, from published measurements and models (registry/interiors.yaml; scene/heliosphere.js)`.
<!-- b200-f2-worlds: end -->
<!-- b200-m2-buses: begin -->
## 3c-b200-m2-buses. Release 2.0.0: the CubeSat forms and the Vostok third stage (2026-11-07)

Release 2.0.0, batch m2-buses (forge #118, #60). The geostationary bus files built in the same batch were held and are not shipped. Every file is built in code by this project (`tools/cubesat-builder`, `tools/vostok-builder/blok_e_stage.py`, on the part library of `tools/stage-builder`) from
published numbers: McDowell's General Catalog of Artificial Space Objects (GCAT, CC BY 4.0), the CubeSat Design Specification's sizes, and the Russian cutaway drawing of the Vostok launcher (public domain). **The pictures were LOOKED AT ONLY**: 
NASA's public-domain flight photographs of Planet's Doves (the CubeSat wings) and the museum photographs of the Vostok launcher (CC BY, CC BY-SA); no mesh, no texture and no picture of anyone else's is in a file.
`registry/models.yaml` has a row with every number, the sentence it was read from and what is ours; each card says "shape built from published dimensions and pictures; details simplified" and, for a family file, that it is the kind of thing and not that exact craft.
Which satellite wears which CubeSat file is `registry/cubesats.yaml`: each row cites McDowell's GCAT by the object's JCAT number.

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `cubesat-1u.glb` (21 KB) | A 1U CubeSat, 100 x 100 x 113.5 mm: four rails, end plates with their fittings, cells on the long faces, a whip antenna | the CubeSat Design Specification's sizes; NASA's public-domain flight photographs of Planet Doves, looked at only | built by us; numbers are the standard's (facts) and GCAT's (CC BY 4.0) |
| `cubesat-2u.glb` (21 KB) | A 2U CubeSat, 100 x 100 x 227 mm: four rails, end plates with their fittings, cells on the long faces, a whip antenna | the CubeSat Design Specification's sizes; NASA's public-domain flight photographs of Planet Doves, looked at only | built by us; numbers are the standard's (facts) and GCAT's (CC BY 4.0) |
| `cubesat-3u.glb` (20 KB) | A 3U CubeSat, 100 x 100 x 340.5 mm: four rails, end plates with their fittings, cells on the long faces, a whip antenna | the CubeSat Design Specification's sizes; NASA's public-domain flight photographs of Planet Doves, looked at only | built by us; numbers are the standard's (facts) and GCAT's (CC BY 4.0) |
| `cubesat-3u-wings.glb` (26 KB) | A 3U CubeSat with two deployed three-panel wings, 100 x 100 x 340.5 mm: four rails, end plates with their fittings, cells on the long faces, a whip antenna, two wings of three hinged panels | the CubeSat Design Specification's sizes; NASA's public-domain flight photographs of Planet Doves, looked at only | built by us; numbers are the standard's (facts) and GCAT's (CC BY 4.0) |
| `cubesat-6u.glb` (22 KB) | A 6U CubeSat, 226.3 x 100 x 366 mm: four rails, end plates with their fittings, cells on the long faces, a whip antenna | the CubeSat Design Specification's sizes; NASA's public-domain flight photographs of Planet Doves, looked at only | built by us; numbers are the standard's (facts) and GCAT's (CC BY 4.0) |
| `cubesat-6u-wings.glb` (27 KB) | A 6U CubeSat with two deployed three-panel wings, 226.3 x 100 x 366 mm: four rails, end plates with their fittings, cells on the long faces, a whip antenna, two wings of three hinged panels | the CubeSat Design Specification's sizes; NASA's public-domain flight photographs of Planet Doves, looked at only | built by us; numbers are the standard's (facts) and GCAT's (CC BY 4.0) |
| `cubesat-12u.glb` (23 KB) | A 12U CubeSat, 226.3 x 226.3 x 366 mm: four rails, end plates with their fittings, cells on the long faces, a whip antenna | the CubeSat Design Specification's sizes; NASA's public-domain flight photographs of Planet Doves, looked at only | built by us; numbers are the standard's (facts) and GCAT's (CC BY 4.0) |
| `cubesat-12u-wings.glb` (28 KB) | A 12U CubeSat with two deployed three-panel wings, 226.3 x 226.3 x 366 mm: four rails, end plates with their fittings, cells on the long faces, a whip antenna, two wings of three hinged panels | the CubeSat Design Specification's sizes; NASA's public-domain flight photographs of Planet Doves, looked at only | built by us; numbers are the standard's (facts) and GCAT's (CC BY 4.0) |
| `cubesat-0.5u.glb` (22 KB) | A 0.5U CubeSat, 100 x 100 x 56.75 mm: four rails, end plates with their fittings, cells on the long faces, a whip antenna | the cubesat-specs package's community size; NASA's public-domain flight photographs of Planet Doves, looked at only | built by us; numbers are facts and GCAT's (CC BY 4.0) |
| `cubesat-1.5u.glb` (21 KB) | A 1.5U CubeSat, 100 x 100 x 170.25 mm: four rails, end plates with their fittings, cells on the long faces, a whip antenna | the CubeSat Design Specification's sizes; NASA's public-domain flight photographs of Planet Doves, looked at only | built by us; numbers are facts and GCAT's (CC BY 4.0) |
| `cubesat-1p.glb` (12 KB) | A 1P PocketQube, 50 x 50 x 50 mm on its 58 x 64 mm sliding backplate: black side boards with gold edges and small cells, end screws, a sun sensor and the kill switch | the PocketQube Standard's sizes (issue 1, 2018); GCAT's form per number; QUBIK (Libre Space Foundation, CC BY-SA 4.0), Orbital Temple (Clara Marques, Commons, CC BY-SA 4.0) and Delfi-PQ (TU Delft) photographs, looked at only | built by us; numbers are facts and GCAT's (CC BY 4.0) |
| `cubesat-1p-ant.glb` (13 KB) | The 1P PocketQube with two 0.165 m tape antennas out of a box on its +Z end | the PocketQube Standard's sizes (issue 1, 2018); GCAT's form per number; QUBIK (Libre Space Foundation, CC BY-SA 4.0), Orbital Temple (Clara Marques, Commons, CC BY-SA 4.0) and Delfi-PQ (TU Delft) photographs, looked at only | built by us; numbers are facts and GCAT's (CC BY 4.0) |
| `cubesat-1.5p.glb` (13 KB) | A 1.5P PocketQube, 50 x 50 x 82 mm on its 96 mm backplate (the 1.5P is not in the Standard: extended on its 64 mm unit step) | the PocketQube Standard's sizes (issue 1, 2018); GCAT's form per number; QUBIK (Libre Space Foundation, CC BY-SA 4.0), Orbital Temple (Clara Marques, Commons, CC BY-SA 4.0) and Delfi-PQ (TU Delft) photographs, looked at only | built by us; numbers are facts and GCAT's (CC BY 4.0) |
| `cubesat-3p-wings.glb` (14 KB) | A 3P PocketQube, 50 x 50 x 178 mm on its 192 mm backplate, its two side boards swung out flat as panels | the PocketQube Standard's sizes (issue 1, 2018); GCAT's form per number; QUBIK (Libre Space Foundation, CC BY-SA 4.0), Orbital Temple (Clara Marques, Commons, CC BY-SA 4.0) and Delfi-PQ (TU Delft) photographs, looked at only | built by us; numbers are facts and GCAT's (CC BY 4.0) |
| `cubesat-12u-1pan.glb` (26 KB) | A 12U CubeSat form with one deployed panel off +X, cells facing +Y (0.095 m wide on a 3U, 0.209 m on larger forms, EnduroSat's 6U array size) | the CubeSat Design Specification's sizes; GCAT's shape word per number; EnduroSat's 6U deployable array size (endurosat.com) | built by us; numbers are facts and GCAT's (CC BY 4.0) |
| `cubesat-12u-4pan.glb` (28 KB) | A 12U CubeSat form with four body-length panels hinged at the -Z end and opened flat in a cross across that end, cells facing away from the aperture | the CubeSat Design Specification's sizes; GCAT's shape word per number; the cross layout of MAVERIC (USC ISI render) and ROBUSTA-3A (CSUM in-orbit picture), and SAMSON's four 6U panels (SSC12-VII-2) | built by us; numbers are facts and GCAT's (CC BY 4.0) |
| `cubesat-12u-sail.glb` (24 KB) | A 12U CubeSat form with a square film drag sail across the -Z end on four diagonal booms, slack between the tips (1U 0.6 m, 12U 1.5 m corner to corner, from GCAT's span) | the CubeSat Design Specification's sizes; GCAT's shape word per number; GCAT's span for WASEDA-SAT-ZERO-II and Ernst; the hub and booms are ours | built by us; numbers are facts and GCAT's (CC BY 4.0) |
| `cubesat-16u-4pan.glb` (30 KB) | A 16U CubeSat form with two wings of two body-length panels on the long rails, as Spire's own 16U render shows (all of GCAT's 16U 'Box+4 pan' rows are Spire Lemur 16U craft) | the CubeSat Design Specification's sizes; GCAT's shape word per number; Spire's Lemur 16U render (spire.com), looked at only | built by us; numbers are facts and GCAT's (CC BY 4.0) |
| `cubesat-1u-sail.glb` (21 KB) | A 1U CubeSat form with a square film drag sail across the -Z end on four diagonal booms, slack between the tips (1U 0.6 m, 12U 1.5 m corner to corner, from GCAT's span) | the CubeSat Design Specification's sizes; GCAT's shape word per number; GCAT's span for WASEDA-SAT-ZERO-II and Ernst; the hub and booms are ours | built by us; numbers are facts and GCAT's (CC BY 4.0) |
| `cubesat-2u-boom.glb` (21 KB) | A 2U CubeSat form with one STACER-like boom along -Z from a canister on the -Z end, with a small sensor box at its tip (2U 0.5 m, 3U 1.0 m, 4U 0.75 m) | the CubeSat Design Specification's sizes; GCAT's shape word per number; SNUGLITE (Seoul National University; Applied Sciences 10(7):2507, 2020: 727 mm with the boom out) and CINEMA's 1 m boom (UC Berkeley EECS-2010-83); the 4U length is ours, from GCAT's span | built by us; numbers are facts and GCAT's (CC BY 4.0) |
| `cubesat-3u-1pan.glb` (22 KB) | A 3U CubeSat form with one deployed panel off +X, cells facing +Y (0.095 m wide on a 3U, 0.209 m on larger forms, EnduroSat's 6U array size) | the CubeSat Design Specification's sizes; GCAT's shape word per number; EnduroSat's 6U deployable array size (endurosat.com) | built by us; numbers are facts and GCAT's (CC BY 4.0) |
| `cubesat-3u-4pan.glb` (23 KB) | A 3U CubeSat form with four body-length panels hinged at the -Z end and opened flat in a cross across that end, cells facing away from the aperture | the CubeSat Design Specification's sizes; GCAT's shape word per number; the cross layout of MAVERIC (USC ISI render) and ROBUSTA-3A (CSUM in-orbit picture), and SAMSON's four 6U panels (SSC12-VII-2) | built by us; numbers are facts and GCAT's (CC BY 4.0) |
| `cubesat-3u-boom.glb` (21 KB) | A 3U CubeSat form with one STACER-like boom along -Z from a canister on the -Z end, with a small sensor box at its tip (2U 0.5 m, 3U 1.0 m, 4U 0.75 m) | the CubeSat Design Specification's sizes; GCAT's shape word per number; SNUGLITE (Seoul National University; Applied Sciences 10(7):2507, 2020: 727 mm with the boom out) and CINEMA's 1 m boom (UC Berkeley EECS-2010-83); the 4U length is ours, from GCAT's span | built by us; numbers are facts and GCAT's (CC BY 4.0) |
| `cubesat-4u-boom.glb` (22 KB) | A 4U CubeSat form with one STACER-like boom along -Z from a canister on the -Z end, with a small sensor box at its tip (2U 0.5 m, 3U 1.0 m, 4U 0.75 m) | the CubeSat Design Specification's sizes; GCAT's shape word per number; SNUGLITE (Seoul National University; Applied Sciences 10(7):2507, 2020: 727 mm with the boom out) and CINEMA's 1 m boom (UC Berkeley EECS-2010-83); the 4U length is ours, from GCAT's span | built by us; numbers are facts and GCAT's (CC BY 4.0) |
| `cubesat-6u-1pan.glb` (24 KB) | A 6U CubeSat form with one deployed panel off +X, cells facing +Y (0.095 m wide on a 3U, 0.209 m on larger forms, EnduroSat's 6U array size) | the CubeSat Design Specification's sizes; GCAT's shape word per number; EnduroSat's 6U deployable array size (endurosat.com) | built by us; numbers are facts and GCAT's (CC BY 4.0) |
| `cubesat-6u-3pan.glb` (26 KB) | A 6U CubeSat form with three body-length panels, two off +X and one off -X, laid flat with cells facing +Y | the CubeSat Design Specification's sizes; GCAT's shape word per number; GomSpace's NanoPower DSP datasheet (wings on a 6U's 3U sides); no photograph of AISTECHSAT 2, Hydra or Polar Scout was found, so the split is ours | built by us; numbers are facts and GCAT's (CC BY 4.0) |
| `cubesat-6u-4pan.glb` (25 KB) | A 6U CubeSat form with four body-length panels hinged at the -Z end and opened flat in a cross across that end, cells facing away from the aperture | the CubeSat Design Specification's sizes; GCAT's shape word per number; the cross layout of MAVERIC (USC ISI render) and ROBUSTA-3A (CSUM in-orbit picture), and SAMSON's four 6U panels (SSC12-VII-2) | built by us; numbers are facts and GCAT's (CC BY 4.0) |
| `cubesat-8u-1pan.glb` (25 KB) | A 8U CubeSat form with one deployed panel off +X, cells facing +Y (0.095 m wide on a 3U, 0.209 m on larger forms, EnduroSat's 6U array size) | the CubeSat Design Specification's sizes; GCAT's shape word per number; EnduroSat's 6U deployable array size (endurosat.com) | built by us; numbers are facts and GCAT's (CC BY 4.0) |
| `cubesat-8u-4pan.glb` (26 KB) | A 8U CubeSat form with four body-length panels hinged at the -Z end and opened flat in a cross across that end, cells facing away from the aperture | the CubeSat Design Specification's sizes; GCAT's shape word per number; the cross layout of MAVERIC (USC ISI render) and ROBUSTA-3A (CSUM in-orbit picture), and SAMSON's four 6U panels (SSC12-VII-2) | built by us; numbers are facts and GCAT's (CC BY 4.0) |
| `cubesat-4u.glb` (21 KB) | A 4U CubeSat, 100 x 100 x 454 mm: four rails, end plates with their fittings, cells on the long faces, a whip antenna | four 1U pitches; NASA's public-domain flight photographs of Planet Doves, looked at only | built by us; numbers are facts and GCAT's (CC BY 4.0) |
| `cubesat-8u.glb` (22 KB) | An 8U CubeSat, 226.3 x 100 x 454 mm: four rails, end plates with their fittings, cells on the long faces, a whip antenna | GomSpace's 8U datasheet drawing (looked at only) and the 1U pitch; NASA's public-domain flight photographs of Planet Doves, looked at only | built by us; numbers are facts and GCAT's (CC BY 4.0) |
| `cubesat-8u-wings.glb` (29 KB) | An 8U CubeSat with two deployed three-panel wings, 226.3 x 100 x 454 mm: four rails, end plates with their fittings, cells on the long faces, a whip antenna, two wings of three hinged panels | GomSpace's 8U datasheet drawing (looked at only) and the 1U pitch; NASA's public-domain flight photographs of Planet Doves, looked at only | built by us; numbers are facts and GCAT's (CC BY 4.0) |
| `cubesat-16u.glb` (24 KB) | A 16U CubeSat, 226.3 x 226.3 x 488 mm: four rails, end plates with their fittings, cells on the long faces, a whip antenna | the cubesat-specs package's community size; NASA's public-domain flight photographs of Planet Doves, looked at only | built by us; numbers are facts and GCAT's (CC BY 4.0) |
| `cubesat-16u-wings.glb` (30 KB) | A 16U CubeSat with two deployed three-panel wings, 226.3 x 226.3 x 488 mm: four rails, end plates with their fittings, cells on the long faces, a whip antenna, two wings of three hinged panels | the cubesat-specs package's community size; NASA's public-domain flight photographs of Planet Doves, looked at only | built by us; numbers are facts and GCAT's (CC BY 4.0) |
| `vostok-blok-e.glb` (39 KB) | The Vostok third stage, Blok E, as it stays in orbit: a 2.56 m hull in four bands with weld rings, hatches and ports, the RD-0109 bell, four verniers, the payload adapter cone | the Russian cutaway drawing 'R-7 vostok.jpg' (public domain), Astronautix, ru.wikipedia, the museum photographs at VDNKh and Kaluga (CC BY, CC BY-SA), looked at only | built by us from published numbers (facts); the share-alike pictures are credited all the same |

**Credit line:**
`3D model: built by Space Radar from published dimensions (McDowell's GCAT, CC BY 4.0; the CubeSat Design Specification; a public-domain Russian drawing); layout read from pictures that were looked at only (NASA's public-domain photographs, CC BY and CC BY-SA museum photographs)`

McDowell's catalogue is used under its CC BY 4.0 licence: the catalogue numbers, bus names, forms and sizes it lists are cited, and its columns are not republished beyond the registry rows that cite them. Gunter's Space Page, Wikipedia and Wikidata are cited by page for a fact each; none of their text or pictures is in the repository.
No logo, lettering, flag or insignia is on any of them. Planet and Spire do not endorse Space Radar, and none of them made or approved these shapes.
<!-- b200-m2-buses: end -->

<!-- b200-m3-mid: begin -->
## 3c-b200-m3-mid. Release 2.0.0: Kinéis and QPS-SAR (2026-11-07)

Release 2.0.0, batch m3-mid (forge #174, #128). Of the 20 mid-size families of #174, two have a model of their own; the others were looked at and held, and the reasons are in the changelog. Both files are built in code by this project (`tools/nanosat-builder`, on the part library of `tools/stage-builder`) from published numbers.
**The pictures were LOOKED AT ONLY**: three photographs of 1:1 models and one of flight units of Kinéis (Wikimedia Commons, CC BY-SA 4.0), and iQPS's photograph of a QPS-SAR with its antenna deployed and its rendition of QPS-SAR 3, as eoPortal prints them (copyright iQPS). No mesh, no texture and no picture of anyone else's is in a file.
`registry/models.yaml` has a row with every number, the sentence it was read from and what is ours; each card says "shape built from published dimensions and pictures; details simplified".

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `kineis.glb` (85 KB) | A Kinéis nanosatellite: a 450 x 260 x 240 mm gold-foil body with a 12-lobed ring and square plate, six hinged panels (1.6 m across), a four-strand twisted UHF helix on nine ring spacers with the S-band tube on its tip, and a fan of six VHF rods | the operator's FCC orbital-debris filing and press releases (sizes); four photographs of the 1:1 models and flight units (CC BY-SA 4.0, Wikimedia Commons), looked at only | built by us; numbers are facts |
| `qps-sar.glb` (122 KB) | A QPS-SAR of unit 5 or later: a 0.8 m cube bus with black cells in gold frames under a 3.6 m by 1.0 m mesh dish of 36 gores on curved ribs with a double rim hoop, a three-legged stand with the feed saucer, the spray of wires between bowl and bus | iQPS's investor presentations and eoPortal's article (sizes); iQPS's photograph and rendition on eoPortal, looked at only | built by us; numbers are facts |

**Credit line:**
`3D model: built by Space Radar from published dimensions (Kinéis's FCC filing and press releases; iQPS's investor presentations and eoPortal); layout read from photographs that were looked at only (Wikimedia Commons, CC BY-SA 4.0; iQPS as printed by eoPortal)`

No logo, lettering, flag or insignia is on either. Kinéis, Hemeria and iQPS do not endorse Space Radar, and none of them made or approved these shapes.
<!-- b200-m3-mid: end -->

<!-- b200-m4-buses: begin -->
## 3c-b200-m4-buses. Release 2.0.0: nine geostationary bus families (2026-11-07)

Release 2.0.0, batch m4-buses (forge #117). The bus families held in batch m2 were rebuilt one by one to their own layouts; nine ship, the Spacebus 4000C, the A2100A and LM 2100 and the DS2000 stay held (the changelog says why). Every file is built in code by this project (`tools/bus-builder`, on the part library of `tools/stage-builder`) from published sizes: McDowell's GCAT (CC BY 4.0), the Wikipedia infoboxes and articles of MEASAT-3B, Intelsat 10-02, Eutelsat 70B, JCSAT-3A, Spacebus and the INSAT satellite bus (CC BY-SA 4.0; numbers only), Boeing's 702SP figure as Gunter's Space Page quotes it.
**The pictures were LOOKED AT ONLY**: the makers' renders as Gunter's Space Page prints them (copyright Airbus, Boeing, Lockheed Martin, Thales Alenia Space, Orbital and Northrop Grumman, CAST and CGWIC, ISRO); on Wikimedia Commons, NASA's render of SES-14 (public domain), the US Air Force's drawing of WGS ([Commons](https://commons.wikimedia.org/wiki/File:MC-2941_Wideband_Global_SATCOM_Satellite.png), public domain), the photograph of Morelos 3 in the clean room ([Commons](https://commons.wikimedia.org/wiki/File:Sat%C3%A9lite_Morelos_III.jpg), CC BY-SA 4.0), SpaceX's photograph of ABS-3A separating ([Commons](https://commons.wikimedia.org/wiki/File:ABS-EUTELSAT_Separation_(16788442562).jpg), CC0), the renders of Inmarsat GX5 ([Commons](https://commons.wikimedia.org/wiki/File:Satellite_Inmarsat_GX5.jpg)) and Belintersat-1 ([Commons](https://commons.wikimedia.org/wiki/File:Belintersat-1.jpg)) (CC BY-SA 4.0), and ISRO's clean-room photographs of GSAT-19, GSAT-30 and GSAT-31 (GODL-India; e.g. [GSAT-30](https://commons.wikimedia.org/wiki/File:GSAT-30_in_cleanroom_with_deployed_reflector.jpg), [GSAT-31](https://commons.wikimedia.org/wiki/File:GSAT-31_undergoing_CATF_test.jpg)). No mesh, no texture and no picture of anyone else's is in a file.
Seven of the nine have no free photograph of their deployed hardware, so their card says "shape built from published dimensions and the maker's renders; details estimated"; the I-3K and I-2K, drawn from ISRO's photographs, say "shape built from published dimensions and pictures; details simplified". `registry/models.yaml` says which numbers are cited and which are ours.

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `bus-eurostar-e3000.glb` (139 KB) | Airbus Eurostar E3000: a 2.4 x 2.9 x 4.8 m gold-blanketed box, broad OSR radiators, two large deployed reflectors on each of the east and west walls, the deck tower, four-panel wings on long V yokes, 39.2 m | GCAT and Wikipedia (sizes); Airbus's renders and NASA's SES-14 render, looked at only | built by us; numbers are facts |
| `bus-boeing-702.glb` (150 KB) | Boeing 702HP / 702MP: a 3.0 x 3.3 x 5.6 m black-blanketed box, silvered ribbed and deployed radiators, four reflectors in an X, six-panel wings each on one mast, 40.4 m | GCAT (sizes); the Morelos 3 photograph, the USAF WGS drawing and Boeing's renders, looked at only | built by us; numbers are facts |
| `bus-boeing-702sp.glb` (116 KB) | Boeing 702SP: a 2.1 x 2.1 x 3.6 m black-and-silver box, four reflectors in an X on splayed arms, four ion thrusters, six-panel wings, 40.0 m | Boeing's figure (Gunter) and GCAT (sizes); SpaceX's separation photograph and Boeing's renders, looked at only | built by us; numbers are facts |
| `bus-a2100ax.glb` (117 KB) | Lockheed Martin A2100AX: a 2.2 x 2.5 x 4.9 m box in crinkled silver blanket, silvered OSR radiators, one 3.0 m reflector a side and a deck tower, broad four-panel wings on stand-off yokes, 26.9 m | GCAT and Wikipedia (sizes); Lockheed Martin's renders, looked at only | built by us; numbers are facts |
| `bus-spacebus-4000b.glb` (113 KB) | Thales Alenia Space Spacebus 4000B / 3000B: a narrow 1.8 x 1.8 x 3.4 m gold-and-copper box, wide blue-silver radiators, two reflectors a side, straight four-panel wings on long V yokes, 30.0 m | Wikipedia and GCAT (sizes); Thales Alenia Space's renders, looked at only | built by us; numbers are facts |
| `bus-geostar-2.glb` (100 KB) | Northrop Grumman GEOStar-2: a small 1.8 x 2.3 x 3.2 m box in mottled silver and black blanket, two large shaped reflectors high beside the deck, three-panel wings with a pale end panel, 22.4 m | GCAT (sizes); Orbital's and Northrop Grumman's renders, looked at only | built by us; numbers are facts |
| `bus-dfh-4.glb` (106 KB) | CAST DFH-4: a large 2.4 x 2.5 x 3.6 m gold box, white radiators, one 2.6 m reflector a side and a deck reflector, two big three-panel wings on crossing struts, 30.0 m | GCAT (sizes); CAST's and CGWIC's renders and the Belintersat-1 render, looked at only | built by us; numbers are facts |
| `bus-i-3k.glb` (107 KB) | ISRO I-3K: a 1.8 x 2.0 x 3.1 m box in crinkled gold kapton, white radiators, dark carbon-fibre reflectors, three-panel wings with red strings, 20.0 m | GCAT (sizes); ISRO's clean-room photographs of GSAT-19 and GSAT-30 and ISRO's renders, looked at only | built by us; numbers are facts |
| `bus-i-2k.glb` (84 KB) | ISRO I-2K: a 1.65 x 1.53 x 3.0 m box in crinkled gold kapton, white radiators, dark carbon-fibre reflectors, two-panel wings, 9.6 m | Wikipedia and GCAT (sizes); ISRO's clean-room photographs of GSAT-31 and ISRO's renders, looked at only | built by us; numbers are facts |
| `comet-nuclei.glb` (294 KB) | Six illustrative comet nuclei in one file (bilobate, peanut, elongated, oblate, two lumpy), coal-black with a baked cavity shading: the stand-in for every comet without a real shape | Ours: tools/blender/comet_nuclei.py (Blender 4.5.9 headless), packed by tools/blender/pack-glb.mjs; shapes follow the published kinds of nucleus (67P and 103P two-lobed, 1P potato, 9P flattened), not any one comet; 1P/Halley wears the elongated one in its published proportions, 15 x 8 x 8 km (NASA Science, 1P/Halley, read 2026-12-22), still illustrative, and its card says so | MIT (this project) |
| (no file) `data/smallaxes.js`, drawn by `scene/models.js` buildMeasuredAxes (models/layers-14) | 28 minor moons (Nix, Hydra, Kerberos, Styx; Methone, Pallene, Aegaeon, Polydeuces; Metis, Adrastea, Amalthea, Thebe; Puck, Portia, Cordelia, Ophelia, Bianca, Cressida, Desdemona, Juliet, Rosalind, Belinda; Naiad, Thalassa, Despina, Galatea, Larissa, Proteus) as lumpy rocks whose box is each one's published three axes, and 1I/ʻOumuamua as a 6 : 1 : 1 cigar, the proportions its light curve implies (not a size) | The axes and albedos as the English Wikipedia's article on each moon gives them, read 2026-12-22, citing Verbiscer et al. 2022 (Nix, Hydra), the New Horizons team at LPSC 2016 (Kerberos, Styx), Thomas & Helfenstein 2020, Thomas et al. 2020 and Hedman et al. 2020 (Cassini), Thomas, Burns et al. 1998 and Denk et al. 2026 (Galileo), Karkoschka 2001 (Voyager 2, Uranus) and Karkoschka 2003 (Neptune); ʻOumuamua: Wikipedia, 1I/ʻOumuamua (NASA, 14 Nov 2018: 100 to 1000 m long, 35 to 167 m wide; Mashchenko 2019). The lumps, craters and attitude are ours | MIT (this project); numbers are facts |
| `smallbody-spinning-top.glb` (303 KB) | A rubble pile spun into a top: two cones joined at an equatorial ridge, boulders all over, a few craters (the kind Bennu, Ryugu and Didymos are): the stand-in for an asteroid or minor moon with no shape of its own (collection A1) | Ours: tools/blender/small_bodies.py (Blender 4.5.9) and scripts/gen_smallbody_shapes.py (relief and mottling baked) on a GitHub runner; follows the kinds of imaged small bodies, not any one | MIT (this project) |
| `smallbody-contact-binary.glb` (287 KB) | Two unequal lobes resting together with a smooth neck, boulders and a few craters (the kind Itokawa and Arrokoth are): the stand-in for an asteroid or minor moon with no shape of its own (collection A1) | Ours: tools/blender/small_bodies.py (Blender 4.5.9) and scripts/gen_smallbody_shapes.py (relief and mottling baked) on a GitHub runner; follows the kinds of imaged small bodies, not any one | MIT (this project) |
| `smallbody-elongated.glb` (319 KB) | A long, slightly bent body with a great saddle on its concave side, grooves across it and craters (the kind Eros is): the stand-in for an asteroid or minor moon with no shape of its own (collection A1) | Ours: tools/blender/small_bodies.py (Blender 4.5.9) and scripts/gen_smallbody_shapes.py (relief and mottling baked) on a GitHub runner; follows the kinds of imaged small bodies, not any one | MIT (this project) |
| `smallbody-cratered.glb` (348 KB) | A potato saturated with craters of every size, bowls and raised rims (the kind Ida, Gaspra and Mathilde are): the stand-in for an asteroid or minor moon with no shape of its own (collection A1) | Ours: tools/blender/small_bodies.py (Blender 4.5.9) and scripts/gen_smallbody_shapes.py (relief and mottling baked) on a GitHub runner; follows the kinds of imaged small bodies, not any one | MIT (this project) |
| `smallbody-diamond.glb` (306 KB) | A top with flattened facets round its girth and a big crater at one pole (the kind Steins is): the stand-in for an asteroid or minor moon with no shape of its own (collection A1) | Ours: tools/blender/small_bodies.py (Blender 4.5.9) and scripts/gen_smallbody_shapes.py (relief and mottling baked) on a GitHub runner; follows the kinds of imaged small bodies, not any one | MIT (this project) |
| `smallbody-wedge.glb` (293 KB) | A body with one great flat face and a heavily cratered back (the kind Lutetia is): the stand-in for an asteroid or minor moon with no shape of its own (collection A1) | Ours: tools/blender/small_bodies.py (Blender 4.5.9) and scripts/gen_smallbody_shapes.py (relief and mottling baked) on a GitHub runner; follows the kinds of imaged small bodies, not any one | MIT (this project) |
| `debris-mli-gold.glb` (29 KB) | A torn piece of gold insulation blanket: four crumpled layers splayed at the tear, gold-coloured outer film, silver inner layers | Ours: tools/blender/debris_fragments.py (Blender 4.5.9 headless), packed by tools/blender/pack-glb.mjs; the kind of piece follows the DebriSat shape classes (NASA ODPO), not any one fragment | MIT (this project) |
| `debris-mli-silver.glb` (27 KB) | A torn piece of silver insulation blanket: four crumpled layers, silver outer film, black innermost layer | Ours: tools/blender/debris_fragments.py (Blender 4.5.9 headless), packed by tools/blender/pack-glb.mjs; the kind of piece follows the DebriSat shape classes (NASA ODPO), not any one fragment | MIT (this project) |
| `debris-solar-shard.glb` (34 KB) | A broken piece of solar array: about a hundred cells on their amber Kapton substrate, a jagged break with cells cracked away along it, silver bus bars | Ours: tools/blender/debris_fragments.py (Blender 4.5.9 headless), packed by tools/blender/pack-glb.mjs; the kind of piece follows the DebriSat shape classes (NASA ODPO), not any one fragment | MIT (this project) |
| `debris-honeycomb.glb` (13 KB) | A torn piece of aluminium honeycomb sandwich panel: bare face below, white-painted face torn back to show the hexagonal core, crushed toward the break | Ours: tools/blender/debris_fragments.py (Blender 4.5.9 headless), packed by tools/blender/pack-glb.mjs; the kind of piece follows the DebriSat shape classes (NASA ODPO), not any one fragment | MIT (this project) |
| `debris-cfrp-plate.glb` (12 KB) | A bent carbon-fibre plate with frayed plies at the break (DebriSat bent-plate class; CFRP the commonest material of its small pieces) | Ours: tools/blender/debris_fragments.py (Blender 4.5.9 headless), packed by tools/blender/pack-glb.mjs; the kind of piece follows the DebriSat shape classes (NASA ODPO), not any one fragment | MIT (this project) |
| `debris-strut.glb` (8 KB) | A bent aluminium strut: thin-walled tube kinked once, one end crushed flat, a clevis fitting on the other (straight and bent rod classes) | Ours: tools/blender/debris_fragments.py (Blender 4.5.9 headless), packed by tools/blender/pack-glb.mjs; the kind of piece follows the DebriSat shape classes (NASA ODPO), not any one fragment | MIT (this project) |
| `debris-box-chunk.glb` (9 KB) | A torn-open electronics box: gold-coloured chromate-coated chassis with one wall torn short and bent out, a snapped circuit board with its chips and a connector row (the nugget class) | Ours: tools/blender/debris_fragments.py (Blender 4.5.9 headless), packed by tools/blender/pack-glb.mjs; the kind of piece follows the DebriSat shape classes (NASA ODPO), not any one fragment | MIT (this project) |
| `debris-boom.glb` (10 KB) | A bent antenna boom with a torn patch of its silver reflector | Ours: tools/blender/debris_fragments.py (Blender 4.5.9 headless), packed by tools/blender/pack-glb.mjs; the kind of piece follows the DebriSat shape classes (NASA ODPO), not any one fragment | MIT (this project) |
| `debris-tank-skin.glb` (36 KB) | A piece of rocket tank wall: a curved panel of a 3 m stage, white outside, the triangular isogrid ribs on its inside, torn and dented | Ours: tools/blender/debris_fragments.py (Blender 4.5.9 headless), packed by tools/blender/pack-glb.mjs; the kind of piece follows the DebriSat shape classes (NASA ODPO), not any one fragment | MIT (this project) |
| `debris-dome-piece.glb` (12 KB) | A piece of a rocket tank dome: a dented spherical cap with the boss of its fitting (silver) at the pole | Ours: tools/blender/debris_fragments.py (Blender 4.5.9 headless), packed by tools/blender/pack-glb.mjs; the kind of piece follows the DebriSat shape classes (NASA ODPO), not any one fragment | MIT (this project) |
| `debris-nozzle-shard.glb` (19 KB) | A piece of a rocket nozzle extension: a torn strip of the dark cone with its cooling tubes running along it | Ours: tools/blender/debris_fragments.py (Blender 4.5.9 headless), packed by tools/blender/pack-glb.mjs; the kind of piece follows the DebriSat shape classes (NASA ODPO), not any one fragment | MIT (this project) |

**Credit lines:**
`3D model: built by Space Radar from published dimensions (McDowell's GCAT, Wikipedia, the makers' figures); layout read from the makers' renders, looked at only`
`3D model: built by Space Radar from published dimensions (McDowell's GCAT, Wikipedia); layout read from the makers' photographs and renders, looked at only`

No logo, lettering, flag or insignia is on any of them. Airbus, Boeing, Lockheed Martin, Thales Alenia Space, Northrop Grumman, CAST, CGWIC and ISRO do not endorse Space Radar, and none of them made or approved these shapes.
<!-- b200-m4-buses: end -->

<!-- models/highorbit: begin -->
## 3c-highorbit. Five more geostationary bus families, as illustrative forms (2026-12-22)

Built in code by this project (`tools/bus-builder/geofam.py`, models/highorbit) at the sizes McDowell's GCAT (CC BY 4.0) gives for the satellites mapped to each family. Each family's renders disagree, or no single satellite's picture was traced, so each file is an ILLUSTRATIVE FORM of the family, and its card names it as the kind of thing, not this exact one: built from public references, not any one satellite's look. No picture is in any file, and no logo or lettering is on the meshes.

| File | What | What it was drawn from or compared with | Terms |
|---|---|---|---|
| `bus-ds2000.glb` (104 KB) | Mitsubishi Electric DS2000: a 2.8 x 3.0 x 4.6 m box in dark blanket with a gold aft band, white radiators, one 2.6 m and one 1.6 m reflector off each of the east and west walls, a deck tower and reflector, two wings of four panels, 30.0 m | GCAT (sizes); an illustrative form of the family, no picture traced | built by us; numbers are facts |
| `bus-boeing-601.glb` (79 KB) | Boeing 601 / 601HP: a near-cubic 2.6 x 2.8 x 3.2 m gold-blanketed box, white radiators, one 2.4 m reflector off each of the east and west walls, deck horns and a 1.0 m reflector, two wings of four panels, 26.0 m | GCAT (sizes); an illustrative form of the family, no picture traced | built by us; numbers are facts |
| `bus-a2100a.glb` (77 KB) | Lockheed Martin A2100 / A2100A: a narrow 1.9 x 1.9 x 3.4 m silver-blanketed box, silvered radiators, one 2.2 m reflector a side, a small deck tower and reflector, three-panel wings on stand-off struts, 19.0 m | GCAT (sizes); an illustrative form of the family, no picture traced | built by us; numbers are facts |
| `bus-lm2100.glb` (104 KB) | Lockheed Martin LM 2100: a tall 2.5 x 2.8 x 5.0 m silver-blanketed box, silvered radiators, one 3.0 m and one 1.8 m reflector a side, a deck tower and reflector, broad four-panel wings on stand-off struts, 30.0 m | GCAT (sizes); an illustrative form of the family, no picture traced | built by us; numbers are facts |
| `bus-geostar-3.glb` (80 KB) | Northrop Grumman GEOStar-3: a 2.2 x 2.5 x 3.8 m silver box taped in black, white radiators, one 2.5 m reflector swung up beside the deck off each of the east and west walls, a deck tower and reflector, three-panel wings, 23.0 m | GCAT (sizes); an illustrative form of the family, no picture traced | built by us; numbers are facts |
| `inmarsat-3.glb` (67 KB) | Lockheed Martin's render at GCAT's sizes: a 2.0 x 2.1 x 2.0 m box in gold blanket with pale radiators, a 2.7 m white L-band reflector low off the west wall facing up into a feed array of white cups on the deck's edge, a 1.5 m white dish on a gold pedestal at the deck's east corner, a global horn and omnis, the adapter cone and apogee engine, two wings of three panels on single 1.6 m booms, 20.7 m | Lockheed Martin's render of Inmarsat-3 and NASA's drawing; GCAT's and Gunter's Space Page's figures; built from public references, pictures looked at only | built by us; numbers are facts |
| `ufo.glb` (103 KB) | Hughes's renders at GCAT's sizes: a 2.4 x 2.6 x 2.4 m box in gold blanket, on the Earth face a 2.7 m rounded-square cup of white triangulated struts on four posts round a white array of helices, a white 0.8 x 1.5 m flat antenna on an arm below it, a dark-blue lattice and two small EHF dishes on masts at the east corner, the adapter cone and engine, two wings of three panels with red string lines on gold V yokes, 18.3 m | Hughes's renders of UFO Block 1 and Block 2; GCAT's and Wikipedia's figures; built from public references, pictures looked at only | built by us; numbers are facts |
| `mev.glb` (59 KB) | Northrop Grumman's renders at GCAT's sizes: a 2.0 x 2.2 x 3.0 m box in crinkled silver blanket with pale radiators, the capture probe in its cone and three stanchions with pads on the docking end, a 1.6 m dark ring with a gold rim on the aft end, two 2.6 m thruster booms splaying out of the aft end each with a pod of two thrusters, small dishes on stalks at two corners, star trackers, two wings of five panels on A-frame yokes, 25.0 m | Northrop Grumman's renders of MEV; GCAT's and Gunter's Space Page's figures; built from public references, pictures looked at only | built by us; numbers are facts |
| `meridian.glb` (62 KB) | A 1.8 x 2.0 x 3.0 m box in dark blanket, white radiators, two steerable dishes on masts and a horn cluster on the Earth deck, two wings of two panels, 10.0 m | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `astranis-microgeo.glb` (56 KB) | Astranis's renders at GCAT's sizes: a small 1.0 x 1.2 x 1.4 m box in black blanket with pale radiators, a triangular truss on the east wall holding a 1.5 x 1.2 m grey offset reflector and a 0.9 x 0.75 m one below it, a feed cluster on the deck's edge, an omni, a thruster cone on the aft end, two wings of five panels on lattice yokes, 10.0 m | Astranis's spacecraft renders; GCAT's and Wikipedia's figures; built from public references, pictures looked at only | built by us; numbers are facts |
| `bus-smallgeo.glb` (77 KB) | 2.0 x 2.4 x 3.0 m box in white blanket with grey seams, white radiators, one large 2.4 m reflector low off each of the east and west walls, a deck reflector, three-panel wings, 20.8 m | GCAT (sizes); an illustrative form of the family, no picture traced | built by us; numbers are facts |
| `bus-eurostar-2000-plus.glb` (99 KB) | narrow 1.7 x 2.1 x 3.2 m box in black blanket taped in silver with a gold deck, white radiators, a 2.2 m and a 1.7 m reflector off each of the east and west walls, a deck tower and reflector, long wings of five narrow panels, 30.0 m | GCAT (sizes); an illustrative form of the family, no picture traced | built by us; numbers are facts |
| `bus-amos-4000.glb` (103 KB) | 2.4 x 2.6 x 3.6 m silver box taped in black over a gold aft band, white radiators, a 2.6 m and a 1.8 m reflector off each of the east and west walls, a deck tower and reflector, three-panel wings, 17.5 m | GCAT (sizes); an illustrative form of the family, no picture traced | built by us; numbers are facts |
| `bus-dfh-3.glb` (77 KB) | squat 2.4 x 2.4 x 2.6 m gold box, white radiators, one 2.3 m reflector off each of the east and west walls, a 1.6 m reflector on the deck tower, wings of three broad panels, 28.0 m | GCAT (sizes); an illustrative form of the family, no picture traced | built by us; numbers are facts |
| `bus-alphabus.glb` (76 KB) | 2.6 x 2.8 x 5.0 m silver box taped in black, white radiators, the 12 m reflector on a boom off the east wall with a feed array below it, a deck tower and reflector, five-panel wings, 40.0 m | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `bus-i-6k.glb` (99 KB) | 2.0 x 2.6 x 4.0 m box in crinkled gold kapton, white radiators, a 3.0 m and a 2.0 m graphite reflector off each of the east and west walls, three-panel wings, 20.0 m | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `bus-i-4k.glb` (80 KB) | 1.8 x 2.2 x 3.1 m box in crinkled gold kapton, white radiators, a 2.4 m graphite reflector off each of the east and west walls, a deck tower and reflector, wings of four narrow panels, 20.0 m | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `bus-i-1k.glb` (69 KB) | 1.4 x 1.5 x 1.5 m box in crinkled gold kapton, white radiators, a 1.5 m graphite reflector off each of the east and west walls, two-panel wings, 10.0 m | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `navigator-arktika-m.glb` (53 KB) | Arktika-M on the Navigator platform: a 2.0 x 2.0 x 2.4 m silver box, white radiators, an imager drum on the Earth deck, a small dish, two-panel wings, 10.0 m | GCAT (sizes), Wikipedia (the platform); an illustrative form, no picture traced | built by us; numbers are facts |
| `bus-arsat-3k.glb` (77 KB) | 1.9 x 2.2 x 3.4 m box in dark grey blanket taped in silver, white radiators, a 2.0 m reflector off each of the east and west walls, a short deck tower with a dish, three-panel wings, 16.3 m | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `bus-turksat-6.glb` (100 KB) | broad 2.6 x 3.0 x 3.6 m box in gold blanket taped in black, white radiators, a 2.4 m and a 1.7 m reflector off each of the east and west walls, a deck tower with horns, four-panel wings, 30.0 m | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `bus-yamal-200.glb` (68 KB) | compact 1.9 x 2.0 x 2.0 m cube in white blanket, dark radiator panels, a 1.6 m reflector off each of the east and west walls, horns on the deck, three-panel wings, 12.0 m | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `bus-ssl-500.glb` (56 KB) | small 1.8 x 2.0 x 2.6 m box in black blanket taped in silver, white radiators, ONE 3.0 m reflector off the east wall, horns on the deck, long wings of four narrow panels, 27.0 m | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `bus-star-1.glb` (60 KB) | small 1.6 x 1.8 x 2.4 m box in gold blanket, silver radiators, a 1.6 m reflector on the Earth deck and a 1.8 m one off the west wall, two-panel wings, 16.1 m | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `inmarsat-3.glb` (67 KB) | Lockheed Martin's render at GCAT's sizes: a 2.0 x 2.1 x 2.0 m box in gold blanket with pale radiators, a 2.7 m white L-band reflector low off the west wall facing up into a feed array of white cups on the deck's edge, a 1.5 m white dish on a gold pedestal at the deck's east corner, a global horn and omnis, the adapter cone and apogee engine, two wings of three panels on single 1.6 m booms, 20.7 m | Lockheed Martin's render of Inmarsat-3 and NASA's drawing; GCAT's and Gunter's Space Page's figures; built from public references, pictures looked at only | built by us; numbers are facts |
| `ufo.glb` (103 KB) | Hughes's renders at GCAT's sizes: a 2.4 x 2.6 x 2.4 m box in gold blanket, on the Earth face a 2.7 m rounded-square cup of white triangulated struts on four posts round a white array of helices, a white 0.8 x 1.5 m flat antenna on an arm below it, a dark-blue lattice and two small EHF dishes on masts at the east corner, the adapter cone and engine, two wings of three panels with red string lines on gold V yokes, 18.3 m | Hughes's renders of UFO Block 1 and Block 2; GCAT's and Wikipedia's figures; built from public references, pictures looked at only | built by us; numbers are facts |
| `mev.glb` (59 KB) | Northrop Grumman's renders at GCAT's sizes: a 2.0 x 2.2 x 3.0 m box in crinkled silver blanket with pale radiators, the capture probe in its cone and three stanchions with pads on the docking end, a 1.6 m dark ring with a gold rim on the aft end, two 2.6 m thruster booms splaying out of the aft end each with a pod of two thrusters, small dishes on stalks at two corners, star trackers, two wings of five panels on A-frame yokes, 25.0 m | Northrop Grumman's renders of MEV; GCAT's and Gunter's Space Page's figures; built from public references, pictures looked at only | built by us; numbers are facts |
| `meridian.glb` (62 KB) | A 1.8 x 2.0 x 3.0 m box in dark blanket, white radiators, two steerable dishes on masts and a horn cluster on the Earth deck, two wings of two panels, 10.0 m | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `astranis-microgeo.glb` (56 KB) | Astranis's renders at GCAT's sizes: a small 1.0 x 1.2 x 1.4 m box in black blanket with pale radiators, a triangular truss on the east wall holding a 1.5 x 1.2 m grey offset reflector and a 0.9 x 0.75 m one below it, a feed cluster on the deck's edge, an omni, a thruster cone on the aft end, two wings of five panels on lattice yokes, 10.0 m | Astranis's spacecraft renders; GCAT's and Wikipedia's figures; built from public references, pictures looked at only | built by us; numbers are facts |
| `nasa-polar.glb` (81 KB) | NASA's drawing at NSSDCA's sizes: a 24-sided drum 2.8 m across and 1.25 m high in two bands of cells round a belt, the white top deck with its instruments and the despun platform on a column, a small despun dish below, two 6 m lattice booms (a magnetometer at one tip, a search-coil loop at the other), axial antennas with their spheres, four wire deployers (the 65 m wires are not drawn) | NASA's line drawing of POLAR; NSSDCA's and GCAT's figures, looked at only | built by us from public references; numbers are facts |
| `nasa-image.glb` (61 KB) | NASA's photograph and labelled view at GCAT's sizes: an eight-sided drum 2.3 m across and 1.5 m high, black cell fields framed in copper Kapton, six cell patches on each deck and the adapter ring below, a radiator, the FUV and HENA apertures on the walls, the helix antenna with its omni, RPI's two 10 m lattice antennas along the spin axis, four wire deployers (the 250 m wires are not drawn) | NASA's photograph and labelled drawing of IMAGE; GCAT's figures, looked at only | built by us from public references; numbers are facts |
| `arase.glb` (34 KB) | ISAS/JAXA's rendering at GCAT's sizes: a 1.5 x 1.5 x 1.7 m box in black blanket, the ribbed sunward plate, four paddles of two panels on two-strut arms with their cells to the Sun, a 5 m lattice magnetometer mast and a search-coil mast on the diagonals, four 15 m wire antennas in the spin plane, particle sensors on the walls | ISAS/JAXA's rendering of Arase; GCAT's and Wikipedia's figures, looked at only | built by us from public references; numbers are facts |
| `ao10.glb` (17 KB) | The photographed Phase 3 model at GCAT's sizes: three aluminium box arms 0.4 m thick at 120 degrees, 1.3 m across, cells on their long sides, gold Kapton on the faces between them, the antenna plate with a mast of ring antennas and three whips, the gold kick-motor case and its nozzle on the other face | a photograph of the Phase 3 model on Wikimedia Commons; GCAT's figures, looked at only | built by us from public references; numbers are facts |
| `fltsatcom.glb` (62 KB) | The rendering at GCAT's and Wikipedia's sizes: a hexagonal body 2.4 m across and 1.3 m high in two modules of weathered silver blanket, the 4.9 m ribbed UHF reflector, the 3.6 m UHF receive helix and a 2.8 m caged helix, the apogee motor's cone, two wings of three panels, 13.2 m | the FLTSATCOM rendering on Wikimedia Commons; GCAT's and Wikipedia's figures, looked at only | built by us from public references; numbers are facts |
| `smile.glb` (41 KB) | ESA's impression and photograph at GCAT's sizes: a wide eight-sided platform 3.4 m across in gold blanket with four tank bulges, the 1.2 m payload tower with white radiators, the SXI's angled box with its dark aperture and copper radiators, the UVI, the LIA, the MAG boom, two wings of three panels on crossed yokes, 9.8 m | ESA's labelled impression and photograph of SMILE; GCAT's figures, looked at only | built by us from public references; numbers are facts |
| `morelos-3.glb` (88 KB) | Boeing's MEXSAT render at GCAT's and Boeing's sizes: a 2.8 x 3.0 x 3.4 m box in white blanket, a 22 m gold mesh umbrella of 16 ribs held 13 m out past the east wall on a jointed boom, its feed array on the deck, a 2 m white Ku dish off the west wall, two wings of five pale panels with red string lines on V yokes, 41.0 m | Boeing's MEXSAT render; GCAT's and Boeing's figures; built from public references, pictures looked at only | built by us; numbers are facts |
| `inmarsat-6.glb` (110 KB) | Airbus's illustration at GCAT's and Airbus's sizes: a 2.4 x 2.8 x 4.5 m box in crinkled gold with white radiators, a 9 m gold mesh in a 0.9 m deep ring truss of 20 bays held above the deck on a jointed boom, its feed array, nine 0.76 m white Ka-band dishes in a 3 x 3 cluster off the east wall's lower end, two wings of six panels on A-frame yokes, 47.0 m | Airbus's illustration of Inmarsat-6 F1; GCAT's and Airbus's figures; built from public references, pictures looked at only | built by us; numbers are facts |
| `gsat-6.glb` (76 KB) | ISRO's photographs and figures: a 2.1 x 2.5 x 3.0 m box in crinkled gold kapton with dark radiators, the 6 m gold mesh umbrella of 12 ribs on a jointed boom off the east wall, its feed array, a pink-blanketed deck unit, a 0.8 m white dish off the west wall, two wings of two square dark panels on V yokes, 9.5 m | ISRO's GSAT-6 photographs and figures; GCAT's figures; built from public references, pictures looked at only | built by us; numbers are facts |
| `eos-05.glb` (48 KB) | ISRO's drawing: a 2.0 x 2.2 x 2.4 m gold box with a gold top deck, the telescope as a 1.04 m black barrel on a mount and a 0.94 m pale baffle tube 1.2 m long out of the Earth face, a white radiator box, two silver sensor heads, an omni, one wing of three dark-blue panels on a V yoke, 8.4 m from the far wall to the wing's tip | ISRO's drawing and clean-room photograph of GISAT-1; Wikipedia's figures; built from public references, pictures looked at only | built by us; numbers are facts |
| `skyterra-1.glb` (90 KB) | A 2.6 x 2.8 x 3.6 m box in white blanket over a dark lower band, a 22 m gold mesh umbrella of 18 ribs held high above the deck on a jointed boom, a feed array, a Ku dish off the east wall, two wings of five dark-blue panels on A-frame yokes, 41.0 m | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `tiantong-1.glb` (69 KB) | A 2.4 x 2.4 x 3.6 m box in gold blanket, a 12 m gold mesh umbrella of 12 ribs on a jointed boom off the east wall, its feed array, two wings of three panels, 30.0 m | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `bus-spacebus-4000c.glb` (103 KB) | A 2.2 x 2.5 x 4.2 m box in copper blanket taped in gold, wide blue-silver radiators, a 2.6 m and a 2.1 m reflector off each of the east and west walls, a 1.3 m dish on a gold deck tower, horns, straight wings of five panels on crossed yokes, 36.0 m | GCAT (sizes); an illustrative family form, no picture traced | built by us; numbers are facts |
| `bus-ekspress-1000.glb` (76 KB) | A 1.8 x 2.0 x 2.8 m box in black blanket taped in silver, mirror radiators, a 2.0 m reflector off each of the east and west walls, a 1.2 m dish on a silver deck tower, horns, three-panel wings, 15.0 m | GCAT (sizes); an illustrative family form, no picture traced | built by us; numbers are facts |
| `bus-ekspress-2000.glb` (83 KB) | A 2.0 x 2.4 x 3.6 m box in dark blanket taped in silver, a 2.5 m reflector off each of the east and west walls, a 1.4 m deck dish, horns, wings of five panels with a pair of side panels across the third (GCAT's cross), 35.0 m | GCAT (sizes); an illustrative family form, no picture traced | built by us; numbers are facts |
| `raduga-1m.glb` (44 KB) | Kuzmin's photograph: a 2.0 x 1.6 x 3.0 m box in silver with a white radiator strip on each face between the wings, a 2.5 x 2.1 m gold deck, a grey antenna module with a silver top, a 0.9 m dish and a dark horn, an olive ribbed cylinder below, two wings of three dark-blue panels framed in gold on A-frame yokes, 20.0 m | Vitaly V. Kuzmin's photograph of a Raduga-1M (Wikimedia Commons, CC BY-SA 4.0); GCAT's sizes (looked at only); GCAT (sizes) | built by us from public references; numbers are facts |
| `olymp-k-2.glb` (41 KB) | A 6.6 m cylinder in dark blanket with a silver band and a white radiator band, two 2.0 m dishes on arms off the Earth end, horns, two wings of three panels, 16.0 m | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `skif-d.glb` (23 KB) | A 0.9 x 0.9 x 1.4 m box in silver blanket, two flat white antennas and a mast on the Earth deck, two wings of two panels, 7.0 m | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `dummy-sat.glb` (8 KB) | A 4.0 m grey cylinder with a domed top, a flared skirt and a dark adapter ring, four lugs; no wings, no antennas, 2.6 m across | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `les-5.glb` (47 KB) | MIT Lincoln Laboratory's photographs: a 24-sided cylinder 1.2 m across and 1.7 m tall, a white band 0.3 m deep at each end, two bands of blue-violet cells, a black belt with white rings and red and silver fittings at the middle, open ends with an inner well and a central cone, 16 short whiskers at each rim | MIT Lincoln Laboratory's photographs of LES-5; GCAT's sizes (looked at only); GCAT (sizes) | built by us from public references; numbers are facts |
| `s5-podsat.glb` (22 KB) | A 0.45 m box in gold blanket, a short silver cylinder on the Earth deck, one panel of cells on a face, 0.5 m | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `dsx.glb` (14 KB) | AFRL's rendering: an ESPA ring 1.6 m across with six white and gold boxes and a silver hub, a thin white antenna 80 m tip to tip along X and a 16 m one across it along Z, one wing of two pale-blue panels on a short arm | AFRL's rendering (Wikimedia Commons, public domain); GCAT's sizes (looked at only); GCAT (sizes) | built by us from public references; numbers are facts |
| `stpsat-6.glb` (72 KB) | Northrop Grumman's renderings: a 1.4 x 1.4 x 1.6 m bus box, a 2.9 x 1.8 m payload deck with two white optical heads on gold gimbals, a 1.1 m top module and its sensor box, all in grey crinkled blanket; one wing of six panels; a square lattice boom 8 m long angled down with a round sensor at its end; a small Ka dish | Northrop Grumman's renderings in its STPSat-6 data sheet; its height and mass (looked at only); GCAT (sizes) | built by us from public references; numbers are facts |
| `ldpe.glb` (11 KB) | An ESPA ring 1.6 m across with five boxes on its ports, one 1.0 x 2.0 m cell panel on an arm, 3.6 m | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `nts-3.glb` (42 KB) | AFRL's concept and photograph: a 2.0 m round antenna face with 48 short black elements in three rings, a gold rim and a pale centre, a 1.3 x 1.3 x 1.2 m bus in silver blanket on a ring, one wing of three eight-sided panels on an arm | AFRL's fact sheet: its artist's concept and the US Air Force photograph; GCAT's sizes (looked at only); GCAT (sizes) | built by us from public references; numbers are facts |
| `jam-e-jam-1.glb` (35 KB) | A 0.5 m box in gold blanket, a small dish on the Earth deck, two wings of one panel, 2.0 m | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `ludi-tance-4.glb` (50 KB) | A 1.7 x 1.7 x 3.0 m box in gold blanket, a 20 m gold mesh antenna in a ring truss on a jointed boom above the Earth deck, its feed array, two wings of three panels, 20.0 m | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `cn-geo-sast.glb` (73 KB) | A 2.4 x 2.5 x 4.0 m box in gold and black blanket, white radiators, a 2.4 m reflector off each of the east and west walls, a deck dish and horns, two wings of four panels, 30.0 m | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `tjs-21.glb` (70 KB) | A 2.5 x 2.5 x 5.0 m box in black blanket taped in gold, a 4.0 m dish on the Earth deck, a 1.8 m reflector off each wall, two wings of four panels, 30.0 m | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `zhihui-tianwang.glb` (50 KB) | A 1.8 x 2.0 x 2.6 m box in silver blanket, white radiators, a 1.8 m reflector off the east wall, a flat white array on the Earth deck, two wings of three panels, 20.0 m | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `tianlian-3.glb` (71 KB) | A 2.4 x 2.4 x 3.8 m box in gold blanket, two 3.2 m relay dishes on gimbals and arms off the Earth deck, a 1.2 m ground-link dish, two wings of four panels, 32.0 m | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `mozhaets-6.glb` (12 KB) | A 0.1 x 0.1 x 0.3 m dark box with cells on its four long faces, four corner rails, a top board with a sun sensor and an antenna base under a whip, a lens, a magnetometer and a UHF whip on the far end | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `wfov.glb` (63 KB) | Millennium's integration photograph: a 1.8 x 1.8 x 2.6 m box in black blanket with gold tape over a band of aluminised silver blanket and a ring, a polished conical adapter with a rim, the L3Harris sensor as a black barrel with a sunshade on the Earth face, two omnis, two wings of two panels of dark octagonal cells on brown substrate, an aluminium frame and hinge lines on the panels' backs, 10.4 m | Millennium Space Systems' photograph (looked at only); GCAT (sizes) | built by us from public references; numbers are facts |
| `ru-msat-500.glb` (27 KB) | A 12-sided cylinder 1.3 m across and 3.0 m long in dark blanket with two silver bands, a small dish and a whip on the Earth end, two wings of two panels, 6.8 m | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `yubileiny.glb` (10 KB) | A hexagonal prism 0.4 m across and 1.0 m long with cells on its sides, silver end decks, four whips off the Earth end | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `strela-1m.glb` (8 KB) | A faceted ball 0.9 m across covered in cells, four whips and a short boom | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `marafon.glb` (19 KB) | A 0.7 x 0.3 x 0.7 m box with cells on its two broad faces, a white and a gold side radiator, corner rails, a deck with a patch antenna, two whips on bases and sun sensors, a star tracker, a thruster and a magnetometer boom aft | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `dx-1.glb` (16 KB) | A 0.2 m cube with cells on four faces, corner rails, a green top board with a GPS patch, an antenna base and sun sensors, a star tracker, a thruster and two whips aft | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `mka-pn1.glb` (12 KB) | A 0.8 x 0.8 x 0.9 m box in gold blanket with a patch antenna, three panels of cells (two to the sides, one off the anti-Earth end), 3.6 m | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `rassvet-2.glb` (13 KB) | A 0.6 x 0.6 x 1.2 m box in silver blanket with a flat phased-array panel on the Earth face, two wings of two panels, 5.0 m | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `kondor-fka.glb` (89 KB) | The Kondor-E full-scale model's look: a 1.2 x 1.0 x 1.4 m box in gold blanket with a white nameplate and a grey side panel, a 6.0 x 4.6 m silver reflector with backing trusses over the anti-Earth end on a long gold boom, a feed box on a jointed gold boom, two wings of four panels of blue cells in white frames, 10.6 m | the Kondor-E model at MAKS-2021, Wikimedia Commons, CC BY-SA 4.0 (looked at only); GCAT (sizes) | built by us from public references; numbers are facts |
| `persona.glb` (22 KB) | The Persona drawing's look: a light telescope tube 2.0 m across with a dark aperture on the Earth end, a collar to a 2.7 m service section in silver blanket with a dark band, a top deck with a docking ring and four thruster blocks, two wings of three long strips of cells, 15.5 m | the Persona drawing, Wikimedia Commons, CC BY-SA 2.5 (looked at only); GCAT (sizes) | built by us from public references; numbers are facts |
| `wsf-m.glb` (25 KB) | A 1.4 x 1.4 x 2.5 m box in black blanket with a white radiator, a spinning drum on its anti-Earth end carrying a 1.8 m offset reflector and a feed, one panel of cells off one side, 5.2 m | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `sbss.glb` (19 KB) | A 1.6 x 1.6 x 2.0 m box in black blanket, a telescope barrel with a sunshade on a two-axis gimbal on the anti-Earth deck, two wings of two panels, 10 m | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `sda-tracking-t0.glb` (15 KB) | A 1.0 x 1.0 x 1.2 m box in silver blanket with an infrared sensor barrel, sunshade and window on the Earth face, an omni, two panels of cells, 4.0 m | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `starshield-bb.glb` (20 KB) | A flat body 3.0 x 1.4 x 0.3 m with edge rails, four flat antenna panels and two laser terminals on its dark Earth face, star trackers aft, a thruster, one long array of cells, 9.0 m | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `blackjack-aces.glb` (22 KB) | A 0.5 x 1.5 x 1.5 m box with cells on its two broad faces, corner rails, a patch array, a laser terminal and two whips on the Earth face, gold and white end blankets, a star tracker, a thruster and a magnetometer boom aft | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `dmsp-5d3.glb` (38 KB) | The Block 5D artworks' look: a 1.2 x 3.0 x 1.2 m box in orange blanket quilted into cushions, a silver equipment bay with tanks, the sensor platform with the OLS barrel and shade and a conical scanner on a drum, an omni and a whip, one array of 2 x 5 panels on a jointed mast off the aft end, tilted 30 degrees | US Air Force artworks, Wikimedia Commons, public domain (looked at only); GCAT (sizes) | built by us from public references; numbers are facts |
| `spherex.glb` (28 KB) | The Astrotech photograph's look: three nested photon-shield cones opening away from the Earth to 3.2 m, white with dark fittings, the telescope inside, a 1.5 x 1.5 x 0.8 m white bus with a gold-framed white radiator and a red-capped sensor, the adapter and separation ring, one flat panel of cells | NASA's photograph, Wikimedia Commons, public domain (looked at only); GCAT (sizes) | built by us from public references; numbers are facts |
| `coriolis.glb` (29 KB) | The NASA artwork's look: a 1.3 x 1.3 x 1.6 m bus and a second box in gold blanket, a cage of blue-grey struts with frames and diagonals carrying the tilted 1.8 m white WindSat reflector and a white sphere on a post, one wing of two panels of blue cells | NASA's artwork, Wikimedia Commons, public domain (looked at only); GCAT (sizes) | built by us from public references; numbers are facts |
| `tacsat-4.glb` (50 KB) | NRL's photographs' look: a 1.1 x 1.1 x 1.0 m box of bare aluminium panels edged in gold tape with a dark instrument plate, a band of blue cells above it, a tapering white mast with a red cap through a 3.8 m gold-mesh umbrella reflector of 18 ribs opening to the Earth, two wings of two panels, 10 m | US Naval Research Laboratory photographs, Wikimedia Commons, public domain (looked at only); GCAT (sizes) | built by us from public references; numbers are facts |
| `ors-5.glb` (20 KB) | A 0.6 x 0.6 x 1.5 m box in black blanket with a white telescope barrel and sunshade on a mount along one side, corner rails, deck sensors, a star tracker, a thruster, two panels hinged at its edges | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `stpsat-5.glb` (15 KB) | An octagonal prism 0.8 m across and 0.6 m tall with cells on its sides, a deck of experiments, a star tracker and a whip, a thruster, two panels, 2.0 m | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `stpsat-7.glb` (19 KB) | A 0.8 x 0.8 x 1.0 m box in silver blanket with experiments on its gold Earth deck, corner rails, sensors, two wings of two panels, 5.0 m | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `falconsat-6.glb` (18 KB) | A 0.8 x 0.4 x 0.8 m box with cells on its broad faces, gold and white side blankets, corner rails, deck sensors, a Hall thruster aft, two 1.6 m whips | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `falconsat-10.glb` (19 KB) | A 1.0 x 0.6 x 1.0 m box with cells on three faces and a gold blanket on the fourth, corner rails, a deck with a GPS patch, a whip and sun sensors, a star tracker, a thruster and a magnetometer aft | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `npsat1.glb` (15 KB) | A 12-sided cylinder 0.8 m across and 0.4 m tall with cells round it, two sensor booms with gold probes, a camera, a beacon and a whip | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `prox-1.glb` (19 KB) | A 0.6 x 0.6 x 0.3 m box with cells on its sides, corner rails, a green top board with a GPS patch and a thermal camera, four cold-gas thrusters, a tether stub | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `hisat.glb` (23 KB) | A 1.0 m stack of 2 x 2 x 2 HiSat cells, each a 0.48 m box with cells on its outer faces, corner rails, deck sensors, a whip, a star tracker, a thruster and a magnetometer | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `podsat.glb` (17 KB) | A 0.3 m box with cells on four faces, corner rails, a gold top board with a GPS patch, a whip and sun sensors, a star tracker, a thruster and a magnetometer aft | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `pext.glb` (19 KB) | A 0.6 x 0.6 x 1.0 m box in black blanket with corner rails and deck sensors, four panels hinged at its edges in two pairs | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `york-s-class.glb` (20 KB) | A 0.5 m box in silver blanket with corner rails, deck sensors and an optical terminal, two wings of two panels | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `photon-puma.glb` (19 KB) | A 0.4 m box with cells on three faces and a gold blanket on the fourth, corner rails, deck sensors, a white proximity-sensor head | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `fastsat.glb` (22 KB) | NASA/MSFC's illustration's look: a 0.7 x 0.7 x 1.0 m frame box in gold anodising with its four sides of dark cells in gold frames, a black star camera and baffle on the top deck, on the Earth deck a polished instrument barrel on a gold base, three silver cylinders, a copper box and a white plate, harness and two whips | NASA/MSFC's illustration, Wikimedia Commons, public domain (looked at only); GCAT (sizes) | built by us from public references; numbers are facts |
| `pandora.glb` (23 KB) | The photograph's look: a 1.0 x 1.0 x 0.45 m bus of bare aluminium panels with rows of fasteners and gold harness tape, a telescope housing in white blanket narrowing to a grey aperture ring with a red rim, a small blue cell panel on its face, a red cover, two panels of dark cells with copper strings | NASA's photograph, Wikimedia Commons, public domain (looked at only); GCAT (sizes) | built by us from public references; numbers are facts |
| `forte.glb` (39 KB) | The Los Alamos illustration's look: an octagonal body 1.0 m across tiled with blue cells and tapering at both ends to a white cap and a deck, an orange lattice boom 9 m long to the Earth threaded with nine grey rings, each with a crossed pair of orange dipoles shortening toward the tip | Los Alamos National Laboratory's illustration, Wikimedia Commons, public domain (looked at only); GCAT (sizes) | built by us from public references; numbers are facts |
| `scd.glb` (13 KB) | An octagonal prism 1.0 m across and 0.6 m tall with cells on its eight sides, a mast with a UHF antenna, patches, a sun sensor and a magnetometer boom | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `techsat.glb` (18 KB) | A 0.45 m box with cells on its sides, corner rails, a green top board with a GPS patch, sun sensors and a whip, a star tracker, a magnetometer and a camera | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `dlr-tubsat.glb` (18 KB) | A 0.32 m box with cells on its sides, corner rails, deck sensors, a star tracker, a magnetometer and a camera with its lens hood | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `astex.glb` (23 KB) | An Agena-like cylinder 1.5 m across with ring frames, a black equipment section, a white payload section of gold experiments, an engine bell and two panels of cells | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `auos.glb` (21 KB) | A pressurised cylinder 1.5 m across with a white ribbed radiator band and a black dome, a gold instrument ring of white boxes, two panels and two 11 m sensor booms | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `okean-oe.glb` (28 KB) | A pressurised cylinder 1.6 m across with a white radiator band and a black dome, a gold instrument frame with white scanners, a slotted side-looking radar beam on outriggers, two long panels | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `okean-o.glb` (40 KB) | The picture's look: a cylinder 1.8 m across in gold blanket with ribbed radiator bands and silver hoops, an octagonal gold frame on struts at its aft end, a platform of white instrument boxes at the front, a slotted side-looking radar beam 10 m long on outriggers, and one array of two sections of 2 x 4 violet panels on a braced mast, every panel with a framed back | the State Space Agency of Ukraine's picture, Wikimedia Commons, CC BY 4.0 (looked at only); GCAT (sizes) | built by us from public references; numbers are facts |
| `helios-1.glb` (31 KB) | The picture's look: a 2.0 x 3.5 x 2.0 m box in gold-tan blanket quilted into cushions, an instrument module at its front with two white camera boxes, their dark baffles and a white radiator, a mast with its head, an omni, a star tracker and thrusters, and one wing of five violet panels on a yoke, every panel with a framed back | the public-domain picture of Helios 1, Wikimedia Commons (looked at only); GCAT (sizes) | built by us from public references; numbers are facts |
| `bluebird-block1.glb` (38 KB) | AST SpaceMobile's Block 1 BlueBird: the 693 sq ft array of 64 square microns, dark cells framed in silver to the sky and black antenna panels edged in gold to the Earth, the black finned ControlSat at its middle (the square outline is ours) (models/layers-17) | AST SpaceMobile's BlueBird 1-5 page and its photographs (looked at only); Wikipedia; GCAT (sizes) | built by us from public references; numbers are facts |
| `bluebird-block2.glb` (107 KB) | AST SpaceMobile's Block 2 BlueBird: the 2,400 sq ft array of 265 microns in a notched 17 x 17 square, dark cells framed in silver to the sky and black antenna panels edged in gold to the Earth, the black finned ControlSat at its middle (models/layers-17) | AST SpaceMobile's render of BlueBird 6 (looked at only); Wikipedia; AST's 8-K; GCAT (sizes) | built by us from public references; numbers are facts |
| `alos.glb` (69 KB) | JAXA's ALOS (Daichi): the box in gold and silver blanket, PRISM's black housing and AVNIR-2 on the Earth deck, PALSAR's long antenna tilted off nadir, the 22 m paddle of nine panels, the data-relay dish on its mast (models/layers-17) | JAXA's ALOS brochure (sizes, drawing looked at only); Wikipedia; Daichi satellite graph.jpg (attribution), JAXA advanced land observing satelite.jpg (Polimerek, CC BY-SA 3.0) and ALOS だいち ＠筑波宇宙センター (uchi neko, CC BY 2.0), Wikimedia Commons (looked at only); GCAT | built by us from public references; numbers are facts |
| `duplex.glb` (17 KB) | DUPLEX, CU Aerospace's 6U CubeSat: ten dark cells and a green board on each broad face, silver rails, the two fibre-fed thrusters' nozzles on one end (models/layers-17) | NASA's photograph of its deployment from the ISS (public domain, looked at only); the CubeSat Design Specification; GCAT | built by us from public references; numbers are facts |
| `knacksat-2.glb` (17 KB) | KNACKSAT-2, KMUTNB's 3U CubeSat: a black body with dark cells and gold bus bars on every long face, the board with grey tiles where the logos are, a lens and two windows (models/layers-17) | the photographs on Thailand's government page (looked at only); the CubeSat Design Specification; GCAT | built by us from public references; numbers are facts |
| `vigoride.glb` (30 KB) | A 1.2 x 1.0 x 0.5 m box in white panels with panel lines and gold blanket, a radiator with heat pipes, cells on its top, a payload deck of three dispensers with rails, doors and hinges and two ports with bolt rings, a water tank in blanket, a microwave electrothermal thruster and its horn, two thruster pods, corner rails, a star tracker, a whip and two roll-out arrays of 24 cells on mandrels, every blanket with a framed back | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `sherpa-fx.glb` (29 KB) | An ESPA-like ring 0.8 m across and 0.4 m deep in anodised panels with panel lines and flanges, four ports with bolt rings carrying two dispensers with doors and two hosted satellites in blanket with cells, an avionics deck inside with three boxes, a radiator and a thruster pod, nine cells beneath, a GPS patch and a whip | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `sherpa-ltc.glb` (33 KB) | A hexagonal carrier 1.4 m across and 0.6 m deep in white panels with panel lines, two propulsion modules in gold blanket with two tanks, a feed line, a nozzle and a thruster pod each, a radiator with heat pipes, four dispensers with doors, hinges and springs, avionics, a star tracker and nine cells on its deck, a whip | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `corvus-xl.glb` (23 KB) | A 0.5 x 0.5 x 0.6 m box with cells on two faces, a white-panelled side with a radiator, a dark quilted side, corner rails, a deck with a GPS patch, sun sensors and a whip, a star tracker, a thruster pod, a payload aperture with its lens and a blanketed instrument, and one deployed panel with a framed back | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `corvus-micro.glb` (19 KB) | A 0.35 x 0.35 x 0.7 m box with cells on its four long faces, corner rails, a deck with a GPS patch, sun sensors and a whip, a star tracker, a thruster and a payload aperture with its lens | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `launcher-orbiter.glb` (20 KB) | An octagonal carrier 1.0 m across and 0.3 m deep with cells on its sides, a deck of four cubesat dispensers and a hosted payload, two star trackers, eight sun sensors, a GPS patch and a whip, a propulsion module with its nozzle and four thrusters underneath | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `mp42.glb` (25 KB) | A 0.5 x 0.5 x 0.4 m box in white panels with panel lines, cells on one side, a radiator with heat pipes, a port with a bolt ring, corner rails, a payload box and deck sensors, a star tracker, a Hall thruster module in blanket with its cathode, and two deployed panels with framed backs | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `otter-pup.glb` (19 KB) | A 0.4 x 0.4 x 0.9 m box in gold panels with seams, a capture probe, two cameras and two lights on its front deck, an electric thruster aft, corner rails, a star tracker, a whip and two panels on hinges with framed backs | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `argonaut.glb` (33 KB) | A 1.0 x 1.0 x 1.2 m box in white panels and quilted white blanket, two radiators with heat pipes, a water tank in gold blanket, a main thruster and three thruster pods aft, a port on its deck, corner rails, two star trackers with baffles, a GPS patch, a whip and two wings of three panels with framed backs | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `disksat.glb` (16 KB) | The pictures' look: a 16-faceted carbon-fibre disc 1.0 m across and 2.5 cm thick, eight blue cell panels in a ring round a gold centre plate with four dark ports, eight gold tabs on the rim, a cut-out with a radio box, a thruster, a GPS patch and a whip on the back | NASA's DiskSat page and its pictures credited to The Aerospace Corporation (looked at only); GCAT (sizes) | built by us from public references; numbers are facts |
| `hlw-jss.glb` (24 KB) | A 0.8 x 0.8 x 1.2 m box in white panels with panel lines and gold blanket, a phased-array face of 36 dark tiles towards the Earth, a radiator with heat pipes, a Ka-band dish, two star trackers, a thruster pod, a GPS patch, corner rails and a whip, and two panels with framed backs | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `gaofen-12-form.glb` (35 KB) | A 2.0 m box in gold blanket with white panelled walls and two radiators, a radar antenna of three hinged panels of tiles on struts across its Earth face, a data dish, two star trackers, two thruster pods, an engine and a whip, and one wing of two panels with framed backs | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `korsat.glb` (28 KB) | A hexagonal body 1.9 m across in white panels and gold blanket, a flat antenna of 48 tiles on its Earth deck, a data dish, a radiator with heat pipes, two star trackers, two thruster pods and a whip, and three panels fanned round its far end with framed backs | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `aerospacelab-vsp.glb` (23 KB) | A 0.5 x 0.5 x 1.0 m box in white panels with panel lines and a gold-blanketed side, a radiator, a camera barrel with its baffle and an RF patch array on the Earth deck, corner rails, a star tracker, a thruster pod, a GPS patch and a whip, and two panels with framed backs | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `jackal.glb` (23 KB) | A 0.6 x 0.6 x 0.7 m box in dark anodised panels with panel lines, a sensor deck with three cameras and a radar dome, four thruster pods and a main thruster at the other end, a star tracker, a GPS patch and a whip, and two wings of two panels with framed backs | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `apex-aries.glb` (32 KB) | Apex's pictures' look: a bare-aluminium box 1.10 m deep and 0.55 m tall whose walls lean from 0.80 to 1.00 m wide, panelled with lines and bolt rows, a 3 x 3 patch array, square ports and a connector bay on its sides, payload inserts on its deck, a ring with a bolt circle, two star trackers and a whip on the ring end, two cream A-frame brackets with struts to the outer ends of two black-cell panels with gold edges, framed backs and hinges | Apex's LEO Aries page and home page pictures, looked at only; Apex's and GCAT's sizes | built by us from public references; numbers are facts |
| `astrosat-1000.glb` (30 KB) | A hexagonal body 2.0 m across in white panels and gold blanket, the telescope's tube and baffle on its Earth end, four control-moment-gyro housings, two star trackers, two thruster pods, a data dish and a whip, and three panels fanned round its far end with framed backs | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `aist-2t.glb` (29 KB) | A 1.1 x 1.1 x 2.0 m box in white panels and dark blanket, two camera barrels tilted fore and aft on its Earth deck for stereo, a radiator with heat pipes, a data dish, two star trackers, a thruster pod and a whip, and two wings of two panels with framed backs | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `chase.glb` (39 KB) | The pictures' look: a 1.21 x 1.21 x 1.35 m cube in quilted gold blanket, the telescope's aperture hood with a dark-red cover and its hinge on the Sun face with four white radiator windows and a sun sensor, two launch-lock cones, a disc antenna on a mast, two star trackers with baffles and a data antenna on top, the adapter cone and separation ring, two thruster pods, a GPS patch and a whip below, and two wings of three black-cell panels with framed backs and hold-downs | the CHASE overview paper (arXiv 2205.05962), figure 1, looked at only; its sizes | built by us from public references; numbers are facts |
| `gaofen-5-01a.glb` (32 KB) | A 2.0 m box in white panels and gold blanket with a radiator, four imager barrels with baffles and a data dish on its Earth deck, corner rails, two star trackers, two thruster pods, an engine, a GPS patch and a whip, and one wing of two panels with framed backs | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `prc-spaceplane.glb` (29 KB) | A reusable spaceplane in X-37B-class proportions at GCAT's length: a lofted fuselage 10 m long tapering to a rounded nose, delta wings blended into it with thickness, sweep and elevons, a vertical tail with its rudder, payload-bay door lines on top, a body flap, the engine bell in an aft fairing, black tiles with seams on the belly wrapping onto the nose and the wings' leading edges, thruster pods, a star tracker and an antenna | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `malligyong-1.glb` (19 KB) | A 0.8 x 0.8 x 1.2 m box with cells on three long faces, white panels and a radiator on the fourth, a camera barrel with its baffle and an antenna on its Earth deck, corner rails, two star trackers, two thruster pods, a GPS patch and a whip | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `gosat-gw.glb` (58 KB) | JAXA's pictures' look: a 2.2 x 2.4 x 3.0 m box in quilted gold blanket with a white radiator and a black radiator band, a gold module on its zenith end carrying AMSR3's drum, a four-legged tower, feed horns and a 2 m reflector tilted 40 degrees, TANSO-3's blanketed box with its port, two antennas and a data dish on the Earth deck, star trackers, thruster pods and a whip, and one paddle of four black-cell panels with gold frames and framed backs on a yoke | JAXA's GOSAT-GW fact sheet and satnavi pictures, looked at only; JAXA's and GCAT's sizes | built by us from public references; numbers are facts |
| `apex-nova.glb` (31 KB) | Apex's picture's look: a 0.94 x 1.19 x 1.2 m bare-aluminium box with panel lines, a radiator, ports, a payload deck with a fitting and a whip, a ring, star trackers, thruster pods and an antenna on its other end, and on each side a diamond yoke of black and red struts to one 5.1 x 1.35 m blue-cell panel with a framed back | Apex's Nova page picture, looked at only; Apex's and GCAT's sizes | built by us from public references; numbers are facts |
| `sar-lupe.glb` (45 KB) | the model's look: a five-sided 2.2 x 4.05 m array of blue cell rows in a white tube frame with a dark back, an oval 2.7 x 3.3 m grey dish on four struts and a column, a feed bar on two legs across it, a beige 1.3 x 1.3 x 0.8 m box in panels with a radiator, four helix antennas on a white plate, a mast, a thruster pod and a port, a six-strut lattice to a hexagonal propulsion module in gold blanket and white panels with three thruster pods and a ring | photographs of OHB's model on Wikimedia Commons (Marshall80, GFDL), looked at only; OHB's and GCAT's sizes | built by us from public references; numbers are facts |
| `asnaro-2.glb` (43 KB) | the scale model's look: two 0.95 x 0.95 x 0.88 m boxes in quilted gold blanket end to end, each with two grey four-tile radiators and a fitting, a stand with four struts carrying a 1.24 x 2.7 m oval trough reflector with a grey back, a white feed tube, arm and feed, star trackers, thruster pods, an X-band antenna and a whip on the other end, and two wings of three 0.62 m panels of dark cells in gold frames with framed backs on short yokes | photographs of NEC's scale model on Wikimedia Commons (Hunini, CC BY-SA 4.0), looked at only; NEC's and GCAT's sizes | built by us from public references; numbers are facts |
| `imece.glb` (45 KB) | TUBITAK UZAY's picture's look: a 1.15 x 1.15 x 0.95 m box with dark body cells on its zenith end and two sides, a white radiator with heat pipes and white panels on the others, gold edges, a fitting, a star tracker and a whip, a six-strut lattice to the telescope's silver barrel with two gold rings, a dark mouth ring with a gold lip and a baffle, three legs with thrusters round the mouth, and one 2.3 x 1.0 m panel of dark cells on red-brown frames each side on a yoke with two braces | TUBITAK UZAY's own rendering, looked at only; GCAT's sizes | built by us from public references; numbers are facts |
| `koronas-foton.glb` (62 KB) | the rendering's look: a 1.56 m drum in orange blanket with seams and grey patches, a white band and a narrower orange skirt with thruster pods and an antenna, an instrument deck with a wide orange drum and lid, five orange cylinders with gold-green domes, a white box and a camera, a tall gold instrument box under a white box with a lens, a 2.9 m boom with a tip, and two wings of three 1.85 x 0.95 m panels of dark cells with framed backs on short yokes | a rendering on Wikimedia Commons (Alexey Kochemasov, CC0), looked at only; VNIIEM's and GCAT's sizes | built by us from public references; numbers are facts |
| `kompsat-7.glb` (39 KB) | KARI's picture's look: a 1.8 x 1.8 x 2.0 m box in quilted gold blanket with two grey radiator windows and a fitting, a gold barrel with seams, a thick gold rim round a black mouth with a floor, a three-legged spider and a secondary, three thruster pods by the mouth, antennas, a star tracker and a whip on the back deck, and three 2.4 x 1.7 m panels round the back end with framed backs, each on a strut | KARI's own rendering (on Wikimedia Commons, KOGL Type 1), looked at only; KARI's and GCAT's sizes | built by us from public references; numbers are facts |
| `obzor-r.glb` (41 KB) | the model's look: a 3.0 x 1.6 x 1.4 m box in grey panels with panel lines on a 3.3 x 1.8 m dark radar slab of 48 tiles with pads, a rail of 14 white spikes along the top edge, two ribbed white radiators of 18 fins, a grey front module with a round dish, white fittings and four thruster pods, a star tracker and a whip, a white truss with braces and a frame beyond the other end, and on it two 2.8 x 2.0 m arrays, one of four long strips of cells, one of a full panel of cells, with framed backs | photographs of the maker's model on Wikimedia Commons (F.Alexsandr, CC BY 4.0), looked at only; GCAT's sizes | built by us from public references; numbers are facts |
| `lucas.glb` (59 KB) | JAXA's picture's look: a 2.2 x 2.4 x 2.2 m box in quilted dark blanket with a pale ring and a port on its east face and eight thruster pods, a 2.2 m dark dish on two arms off its west wall with a feed, the laser terminal's base, fork and white head with its window on the Earth deck, an omni and a small dish, an engine, and on each side a triangular white yoke to two 2.85 x 2.0 m panels of dark cells with framed backs | JAXA's own rendering, looked at only; GCAT's sizes | built by us from public references; numbers are facts |
| `gokturk-1.glb` (58 KB) | the model's look: a six-sided 1.44 m body 2.5 m long in quilted gold blanket, a 1.7 x 1.7 x 0.6 m gold housing round a 1.2 m mouth with a rim, a copper mirror, a spider and a secondary, a short gold box, an aft deck and a bright adapter with a ring and thruster pods, an antenna, a star tracker and an X-band horn, and one 2.7 x 1.8 m panel of dark cells in gold frames each side, swept back 20 degrees on a short yoke | a photograph of the makers' model on Wikimedia Commons (CeeGee, CC BY-SA 4.0), looked at only; GCAT's sizes | built by us from public references; numbers are facts |
| `eros-c3.glb` (37 KB) | the sibling's look scaled to EROS C3: an open frame of copper posts and braces between two decks with three equipment boxes and a tank, a six-sided body in copper blanket and a narrower one above it with a step, a lid with a port, a boom with a small antenna, a star tracker, a ring adapter with thruster pods and a whip, and on each side three 0.56 x 1.28 m panels of dark cells in bronze frames | IAI's photographs of an OPTSAT-3000-family sibling, looked at only, scaled to GCAT's sizes | built by us from public references; numbers are facts |
| `asnaro-1.glb` (40 KB) | NEC's pictures' look: a 0.95 m bus cube in quilted gold blanket with two dark radiator windows in bronze frames, decks, a 0.72 m gold sensor tube 1.1 m long with seams, a deck, a dark mouth ring, two star trackers and a small gold dish on an arm, thruster pods and a whip, and on each side two by two 0.66 m panels of dark cells with framed backs on short yokes | NEC's own renderings, looked at only; NEC's and GCAT's sizes | built by us from public references; numbers are facts |
| `naos.glb` (49 KB) | OHB Italia's photograph's look: a six-sided 1.56 m body 2.2 m tall in quilted white blanket with two radiator windows, a port and a box, a narrower white top section with a deck, the camera's dark mouth with a bronze ring, a star tracker and an antenna, a separation ring with a floor, thruster pods and a whip, and on each side a wing of three 1.4 x 1.15 m panels of dark cells in orange-brown frames with framed backs on a yoke | OHB Italia's own photograph, looked at only; GCAT's sizes | built by us from public references; numbers are facts |
| `gravitas.glb` (50 KB) | A 3.0 m box in white panels and gold blanket with a radiator, a phased array, a dish and an instrument box on its Earth deck, corner rails, two star trackers, two thruster pods, an engine, a GPS patch and a whip, and two long wings of four panels with framed backs | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `ds-eo.glb` (39 KB) | ISRO's picture's look: a six-sided 1.2 m bus in quilted gold blanket with three silver horns and white patches, a 0.9 x 0.8 x 1.0 m telescope housing in crinkled gold blanket with a dark mouth, a rim, fittings and a tracker, a separation ring with thruster pods and a whip, and three 0.95 x 0.68 m panels of dark cells in blue frames deployed flat from the bus's foot | ISRO's photograph, looked at only; GCAT's sizes | built by us from public references; numbers are facts |
| `ds-sar.glb` (42 KB) | ISRO's picture's look: a six-sided 1.16 m bus whose walls carry dark cells in silver frames under a band of crinkled gold blanket, decks, a mast to a 3 m dark mesh reflector opened toward the Earth with 18 ribs past its rim and a feed on a tripod, an adapter ring, thruster pods, a tracker and a whip, and two 0.85 x 0.62 m panels of dark cells deployed from the bus | ISRO's photograph, looked at only; ISRO's and GCAT's sizes | built by us from public references; numbers are facts |
| `khayyam.glb` (40 KB) | the picture's look: a 0.8 x 0.7 x 0.95 m box in quilted gold blanket with a silver panelled deck, two star trackers with baffles, a fitting and a whip, an Earth deck with a long and a short orange camera tube, two small gold dishes and a horn, thruster pods, and on each side an open ladder boom with rungs carrying three 0.72 x 0.62 m panels of dark cells with gaps between them | IRNA's rendering, looked at only; GCAT's sizes | built by us from public references; numbers are facts |
| `arab-satellite-813.glb` (26 KB) | the drawing's look: a 0.95 x 0.95 x 0.75 m box with grey panelled walls, dark cells in frames on two walls, a ribbed frame on a third, corner rails, a white Earth deck carrying a dark camera block with a blue lens housing and lens, a pale louvred radiator on a post and a gold blanket hood on three sides, an adapter ring, thruster pods, a tracker, a patch and a whip | the NSSTC's drawing, looked at only; GCAT's sizes | built by us from public references; numbers are facts |
| `prsc-s1.glb` (33 KB) | A 1.0 x 0.9 x 0.8 m box in black blanket with silver radiators, under a 3.3 x 1.1 m planar radar antenna of three hinged leaves of dark tiles with gold hinge lines and edge rails on a ribbed silver back frame on four posts, thruster pods, two star trackers, a small data dish and a whip, and two wings of one 1.35 x 0.85 m panel on yokes | GCAT (sizes); an illustrative form, no picture traced | built by us; numbers are facts |
| `amos-3.glb` (66 KB) | IAI's picture's look: a 2.0 x 2.2 x 2.4 m box with dark radiator grids on its north and south walls and thruster pods, silver blanket east and west with a gold band low on the east wall, a gold Earth deck and aft end, a 2.5 m white dish on an arm over a dark tower, two white dishes of 1.1 to 1.2 m and a small one on arms off the east wall with a feed tripod, three feed horns, a deck box and a tracker, an engine and a ring, and on each side a gold triangular yoke to two 1.75 x 2.0 m panels of dark cells in gold frames | IAI's own rendering, looked at only; GCAT's sizes | built by us from public references; numbers are facts |
| `thuraya-4.glb` (85 KB) | Airbus's picture's look: a 2.6 x 3.0 x 4.0 m box in quilted gold blanket with white radiators of seamed tiles north and south, a white band and thruster pods, a white feed deck with sixteen gold feed cups, two small dishes, an omni and a tracker on the Earth deck, a 12 m orange mesh reflector on a two-part white boom with a hinge, a hub and 24 white ribs standing past the rim, electric thrusters on two arms and a whip, and on each side a 6 m white boom and a bar to three 4.1 x 3.4 m panels of dark cells | Airbus's own rendering, looked at only; Airbus's and GCAT's sizes | built by us from public references; numbers are facts |
<!-- models/highorbit: end -->


<!-- b200-f4-cards: begin -->
## 3f-wiki. The cards' Wikipedia block — Wikipedia (CC BY-SA 4.0), Commons, Wikidata (CC0) (2026-11-07)

A card whose object has no hand-written line of ours shows the lead of its Wikipedia article and the article's lead
picture (forge #151, `site/js/ui/wikicard.js`). Every such block says "From Wikipedia", that it is quoted and not checked by
us, the day it was read, "Text: Wikipedia contributors, CC BY-SA 4.0" and a link to the article; the picture's caption is
the artist and licence its Wikimedia Commons page gives, the licence linked to its deed and the file to its page.

- **Baked** (`site/data/wikicards/<lang>.json`, `scripts/build-wikicards.mjs`, read 2026-11-07): the lead of 99 articles in
  English and of 45 to 91 in each of the other ten languages (where Wikipedia has the article), at most 600 characters
  of whole sentences each. Text: Wikipedia contributors, CC BY-SA 4.0. Not changed, only cut at a sentence.
- **Pictures** are not copied: the card loads Commons' 640 px copy when it opens. Only Commons files with a free
  LicenseShortName (CC0, public domain, CC BY, CC BY-SA) are shown; on 2026-11-07 the 95 baked English pictures were 40
  public domain, 15 CC0, 25 CC BY (2.0 to 4.0) and 15 CC BY-SA (2.0 to 4.0, two ported).
- **NORAD numbers to articles** (`site/data/wikicards/norad.json`): Wikidata's items with property P377 and an English
  article, 3 166 of them, CC0 1.0.
- **Live**: any other card asks Wikipedia's REST API and the Commons API itself when its About it is opened, with no cookie
  and no referrer; the same credits are printed.
<!-- b200-f4-cards: end -->

<!-- b200-f3-stars: begin -->
## 3c-2. How the stars move, the variable stars, the turning black holes (release 2.0.0, forge #141, #142, #149)

**Star motions.** `site/data/starmotion.bin` is repacked from the **HYG Stellar Database v4.4** by David Nash
(<https://codeberg.org/astronexus/hyg>, **CC BY-SA 4.0**, the same file §3c's `stars3d.bin` comes from, rebuilt from it
byte for byte on 2026-11-07) by `scripts/build-starmotion.py`: for 17 207 stars (every one to magnitude 7.0, every one
moving half an arcsecond a year or more, every one within 6.2 parsecs) the J2000 place, the distance and the space
velocity from HYG's Hipparcos and Gaia proper motions and radial velocities. Shared alike under CC BY-SA 4.0. One row
is corrected: Barnard's Star's motion in declination, which HYG's column clamps at 9 999.99 mas/yr, is Gaia DR3's
10 362.394 mas/yr with its parallax and radial velocity (Gaia Collaboration, Vallenari et al. 2023, as Wikipedia's
article quotes them, read 2026-11-07). The long-term precession is Vondrák, Capitaine & Wallace 2011 (A&A 534, A22),
as the IAU SOFA library carries it (iauLtpequ, iauLtpecl); the coefficients are the paper's.

**Variable stars.** `site/data/variables.json` holds 58 rows of the **General Catalogue of Variable Stars**, version 5.1
(Samus N.N., Kazarovets E.V., Durlevich O.V., Kireeva N.N., Pastukhova E.N., Astronomy Reports 61, 80, 2017), asked of
VizieR (catalogue B/gcvs) on 2026-11-07 through its mirror at vizier.cfa.harvard.edu, by `scripts/build-variables.py`.
VizieR's terms: free of usage in a scientific context, with the original authors cited (registry/asset_sources.yaml,
`cds-vizier-asu`); every star's card names the GCVS. Two stars carry more: beta Lyrae's quadratic ephemeris (Harmanec &
Scholz 1993, A&A 279, 131), and Betelgeuse's Great Dimming of 2019–20 from the dates and magnitudes Wikipedia's article
gives with their sources (Guinan et al., The Astronomer's Telegram 13439 and 13512; AAVSO).

**Turning black holes.** The shadow's outline is Bardeen's (1973) closed formula, as in Chandrasekhar's *The
Mathematical Theory of Black Holes* (1983) §63; the spins are chosen from the Event Horizon Telescope's papers (EHT 2019
paper V, ApJL 875, L5; EHT 2022 paper V, ApJL 930, L16). No image or code of anyone else's is used.

| Item | File | Licence | Credit line | Link |
|---|---|---|---|---|
| Star motions (repacked) | `starmotion.bin` | CC BY-SA 4.0 | Star motions from the HYG Stellar Database v4.4, © David Nash | <https://codeberg.org/astronexus/hyg> |
| Variable stars' elements (extracted) | `variables.json` | VizieR terms, GCVS cited | General Catalogue of Variable Stars, Samus et al. 2017 | <https://vizier.cds.unistra.fr/viz-bin/VizieR?-source=B/gcvs> |

`registry/models.yaml` (`data:`) carries the two in the short form the app prints:
"Star motions: HYG v4.4 (David Nash), from Hipparcos and Gaia" and
"Variable stars: General Catalogue of Variable Stars (Samus et al. 2017)".
<!-- b200-f3-stars: end -->

<!-- b200-f6-learn: begin -->
## 3f-kepler. A real Kepler light curve in the Lab — NASA Kepler mission, through MAST, public domain (2026-11-07)

`site/lab/find-a-planet-in-kepler-data/index.html` carries, inline, the first 612 long cadences (12.5 days from 2009-05-13)
of the PDCSAP_FLUX column of `kplr011446443-2009166043257_llc.fits`: the star TrES-2 (KIC 11446443) in Kepler's quarter 1,
data release 25, read from https://archive.stsci.edu/missions/kepler/lightcurves/0114/011446443/ on 2026-11-07. What was
changed: flagged cadences (SAP_QUALITY not 0) left blank, the rest divided by their median outside the transits, minus 1,
and rounded to 10 parts per million; the FITS file itself is not in the repository. MAST's data use policy
(https://archive.stsci.edu/publishing/data-use): "Most data hosted at MAST are in the public domain". The page carries the
acknowledgement MAST asks for Kepler data (https://archive.stsci.edu/publishing/mission-acknowledgements): "This paper
includes data collected by the Kepler mission and obtained from the MAST data archive at the Space Telescope Science
Institute (STScI). Funding to US Institutions for the Kepler mission was provided by the NASA Science Mission Directorate.
STScI is operated by the Association of Universities for Research in Astronomy, Inc., under NASA contract NAS5-26555."
The planet's catalogue values beside it (period, radius, the star's radius) are the NASA Exoplanet Archive's (section 4.7).
<!-- b200-f6-learn: end -->
<!-- b200-c3-learn: begin -->
## 3f-labdata. Real supernovae, the CMB spectrum and 51 Pegasi in the Lab — VizieR and NASA LAMBDA (2026-11-07)

`site/lab/hubble-diagram-from-supernovae/index.html` carries, inline, the 740 type Ia supernovae of the JLA sample
(M. Betoule et al. 2014, A&A 568, A22, table F.3), read from VizieR's Harvard-Smithsonian mirror
(https://vizier.cfa.harvard.edu/) on 2026-11-07. What was changed: each supernova's distance modulus worked out with the
paper's own Eq. 4 and 5 and its Table 10 values (alpha 0.141, beta 3.101, M_B −19.05, ΔM −0.070, for H0 70 km/s/Mpc),
rounded to 0.01 mag, the redshift to 0.001, sorted by redshift. The raw table is not in the repository. The CDS terms
(https://cds.unistra.fr/vizier-org/licences_vizier.html): "free of usage in a scientific context", with the authors and
publication cited, as the page does. The map is free and shows no advertising; since November 2026 the project also sells optional paid plans (Pro, Ultra) for extras, so whether this use is covered is under review (licence review, 11 December 2026).

`site/lab/find-a-planet-by-its-wobble/index.html` carries the 43 Keck HIRES velocities of 51 Pegasi (HD 217014) from
R. P. Butler et al. 2017, AJ 153, 208, table 1 (J/AJ/153/208, read from the same mirror on 2026-11-07): BJD − 2450000 to
0.0001 day, velocity and error as written. The later correction by Tal-Or et al. 2019 (a few m/s) is not applied, and the
page says so. The terms are as above. The planet's catalogue values beside it are the NASA Exoplanet Archive's (section 4.7).

`site/lab/the-afterglow-is-a-perfect-blackbody/index.html` carries all 43 rows of the COBE FIRAS monopole spectrum
(D. J. Fixsen et al. 1996, ApJ 473, 576, Table 4; LAMBDA file `firas_monopole_spec_v1.txt`, v1 May 2005, from
https://lambda.gsfc.nasa.gov/) as written there. These are NASA data, not subject to copyright in the United States. The
page quotes the acknowledgement LAMBDA asks for: "We acknowledge the use of the Legacy Archive for Microwave Background Data
Analysis (LAMBDA), part of the High Energy Astrophysics Science Archive Center (HEASARC). HEASARC/LAMBDA is a service of the
Astrophysics Science Division at the NASA Goddard Space Flight Center."

`site/lab/hr-diagram-of-our-neighbours/index.html` carries the 2 362 HYG v4.4 rows within 25 pc that have a colour and an
absolute magnitude (rounded to 0.03 and 0.25): Star data from the HYG Stellar Database v4.4, © David Nash
(https://codeberg.org/astronexus/hyg), CC BY-SA 4.0, shared alike as in section 3c.

The fold-up JWST on /print/ (`scripts/paper_models.py`) is drawn at 1 : 250 from NASA's published sizes (webb.nasa.gov:
the 6.5 m primary of 18 segments 1.32 m flat to flat, the 0.74 m secondary, the 21.197 x 14.162 m five-layer sunshield) and
STScI's JWST User Documentation (https://jwst-docs.stsci.edu/), read 2026-11-07; the parts NASA gives no size for (the
bus, the solar array, the dish, the instrument box, the tower) are estimated from NASA's own 3D model of Webb (`jwst.glb`,
public domain, section 6 row `jwst`), which is used only to measure: nothing of it is printed.
<!-- b200-c3-learn: end -->
<!-- b200-f7-ground: begin -->
## 3c-3. The ground at the landing sites and the skies of other worlds (release 2.0.0, forge #146, #147)

**The ground.** `site/data/ground/<site>/` holds, for Apollo 11, 15 and 17, Chang'e 4, Gale (Curiosity), Jezero
(Perseverance), Utopia Planitia (Zhurong) and Endeavour crater (Opportunity, where it stopped), the heights and the orbital picture round the lander, resampled,
quantised and tiled by `scripts/build-ground.py` from the products `registry/ground.yaml` names, each read in place by
HTTP range requests on 2026-11-07. Nothing is added to them: no boulder, crater or rock is invented, and the stage says so.

- **LROC NAC stereo terrain models and orthoimages** (LRO-L-LROC-5-RDR-V1.0; NAC_DTM_APOLLO11, APOLLO15, APOLLO17 and
  CHANGE4), Arizona State University, served through NASA PDS. Public domain: "Data products available through the
  LROC Data Node of the PDS or through NASA PDS interfaces are in the public domain" (<https://www.lroc.im-ldi.com/about/terms>).
  Credit: NASA/GSFC/Arizona State University. Apollo 15's model: Henriksen et al. 2017, Icarus 283, 122-137.
- **HiRISE stereo terrain models and orthoimages** (MRO-M-HIRISE-5-DTM-V1.0; DTEEC_010573_1755_010639_1755_U01 at
  Gale, DTEEC_045994_1985_046060_1985_U01 at Jezero, DTEEC_069665_2055_069731_2055_A01 at Utopia,
  DTEEC_018701_1775_018846_1775_U01 on Endeavour's western rim), University of
  Arizona. Public domain: "All of the images produced by HiRISE and accessible on this site are within the public
  domain" (<https://www.uahirise.org/media/usage.php>). Credit: NASA/JPL/University of Arizona.
- **SLDEM2015** (LOLA and SELENE Terrain Camera, Barker et al. 2016, Icarus 273, 346-355), USGS Astrogeology's mosaic:
  "Access Constraints public domain". **MOLA**, 463 m (Smith et al. 2001, JGR 106, 23689), USGS Astrogeology's mosaic:
  "Access Constraints CC0 (public domain)". The far ground beyond the stereo strips, moved by the median difference to
  the strip where both are.
- **LRO WAC global mosaic** (NASA/GSFC/Arizona State University) and **Viking MDIM 2.1** (NASA/JPL/USGS, "Access
  Constraints Public domain"), as NASA Solar System Treks serves them: the far ground's brightness beyond the strips.
- The models at the landers' coordinates are the files of §3b (the Lunar Module, NASA; Curiosity, NASA; Perseverance;
  Zhurong and Chang'e 4, built here from their dimensions).

**The skies.** Which way each world turns is the IAU WGCCRE 2015 report (Archinal et al. 2018, Celestial Mechanics and
Dynamical Astronomy 130:22): Astronomy Engine's implementation for the Moon and Mars, the report's own elements for Titan
and Europa (`site/js/sky/worldframe.js`). Magnitudes: Mallama and Hilton 2018 (Astronomy and Computing 25, 10-24). The
Martian sky's colours are MEASURED from two NASA pictures (public domain, NASA media guidelines): the day sky from
Spirit's approximately true-colour Lookout panorama (NASA/JPL/Cornell, PIA07882) and the sunset from Curiosity's
first colour sunset in Gale (NASA/JPL-Caltech/MSSS/Texas A&M, PIA19400); the means are in `site/js/sky/worldair.js`.
Titan's colour is illustrative. The stars are §3's `stars.bin` and `skystars.names.json`. Proxima Centauri b and
TRAPPIST-1 e (`site/js/sky/exoskies.js`) are modelled from the positions in §3c's HYG v4.4 file (Proxima, Alpha
Centauri A and B, CC BY-SA 4.0) and the NASA Exoplanet Archive's rows in registry/systems.yaml; their sky colours are
illustrative. The narration of the two trips (Walk the landing sites, Skies of other worlds) is made like the other
trips' (registry/narration.yaml).

| Item | Files | Licence | Credit line |
|---|---|---|---|
| The ground at the lunar sites (resampled) | `ground/apollo-11`, `apollo-15`, `apollo-17`, `change-4` | Public domain | NASA/GSFC/Arizona State University (LROC); SLDEM2015 (Barker et al. 2016); LRO WAC via NASA Solar System Treks |
| The ground at the Mars sites (resampled) | `ground/gale`, `jezero`, `utopia`, `opportunity` | Public domain | NASA/JPL/University of Arizona (HiRISE); MOLA (NASA/GSFC); Viking MDIM 2.1 (NASA/JPL/USGS) via NASA Solar System Treks |

**Credit lines, one per site** (registry/models.yaml `credit`, as each stage shows it):

- The ground at Apollo 11, Tranquility Base: NASA/GSFC/Arizona State University (LROC); Barker et al. 2016, Icarus 273, 346-355 (LOLA, NASA/GSFC; SELENE TC, JAXA)
- The ground at Apollo 15, Hadley-Apennine: NASA/GSFC/Arizona State University (LROC); Henriksen et al. 2017, Icarus 283, 122-137; Barker et al. 2016, Icarus 273, 346-355 (LOLA, NASA/GSFC; SELENE TC, JAXA)
- The ground at Apollo 17, Taurus-Littrow: NASA/GSFC/Arizona State University (LROC); Barker et al. 2016, Icarus 273, 346-355 (LOLA, NASA/GSFC; SELENE TC, JAXA)
- The ground at Chang'e 4, von Karman crater: NASA/GSFC/Arizona State University (LROC); Barker et al. 2016, Icarus 273, 346-355 (LOLA, NASA/GSFC; SELENE TC, JAXA)
- The ground at Curiosity, Gale crater: NASA/JPL/University of Arizona (HiRISE); MOLA Science Team, NASA/GSFC (Smith et al. 2001, JGR 106, 23689)
- The ground at Opportunity, Endeavour crater: NASA/JPL/University of Arizona (HiRISE); MOLA Science Team, NASA/GSFC (Smith et al. 2001, JGR 106, 23689)
- The ground at Perseverance, Jezero crater: NASA/JPL/University of Arizona (HiRISE); MOLA Science Team, NASA/GSFC (Smith et al. 2001, JGR 106, 23689)
- The ground at Zhurong, Utopia Planitia: NASA/JPL/University of Arizona (HiRISE); MOLA Science Team, NASA/GSFC (Smith et al. 2001, JGR 106, 23689)
<!-- b200-f7-ground: end -->

<!-- b200-c2-deep: begin -->
## 3c-4. The black holes against the EHT's pictures, the eclipsing stars' minima, and the cards read aloud (release 2.0.0, forge #149, #142, #151)

**M87\* in 2018.** `site/images/eht-m87-2018.jpg` is the **Event Horizon Telescope Collaboration**'s image of M87\* from
the observations of 21 April 2018 (EHT Collaboration 2024, "The persistent shadow of the supermassive black hole of
M87. I", A&A 681, A79, <https://doi.org/10.1051/0004-6361/202347932>), released on 2024-01-18 under **CC BY 4.0**, the
licence the EHT gives its images (the 2017 pictures in §3f carry it through ESO). The file is the Perimeter Institute's
copy of the release's two-panel picture (credit there: "EHT Collaboration"; the EHT's own page refused every request on
2026-11-07): the 2018 panel cropped to the ring, without its date and scale bar, and scaled to 512 × 512. A black hole's
card shows it, and §3f's two, under "Compare with the EHT picture", with the credit **EHT Collaboration** and the
licence printed under them and a link to each source.

| file | object | credit | licence | source |
|---|---|---|---|---|
| `eht-m87-2018.jpg` | M87\*, 2018 April 21 | **EHT Collaboration** | CC BY 4.0 | [A&A 681, A79](https://doi.org/10.1051/0004-6361/202347932); the release's picture as the Perimeter Institute serves it, cropped and scaled |

The drawn holes are turned to match (`site/js/scene/blackhole.js` PROFILES): M87\* seen 17° from its jet, the jet at
288° (Walker et al. 2018, ApJ 855, 128), the flow clockwise (EHT 2019 paper V, ApJL 875, L5), so its brighter side is
in the south; Sagittarius A\* seen 30° from its axis, the best-bet models of EHT 2022 paper V (ApJL 930, L16), clockwise
as GRAVITY's flares (A&A 677, L10, 2023: 157 ± 5°), its axis on the sky chosen. Where each picture is brightest was
measured on these files (a brightness-weighted mean round the ring; `site/js/ui/holespin.js` EHT_PICTURES).

**Eclipsing stars' minima.** The clock and "Algol at minimum" use the linear elements of **Kreiner 2004** (J.M. Kreiner,
"Up-to-date linear elements of eclipsing binaries", Acta Astronomica 54, 207; VizieR J/AcA/54/207, read 2026-11-07
through vizier.cfa.harvard.edu) for eight stars: Algol, lambda Tauri, delta Librae, RZ Cassiopeiae, U Cephei, V Puppis,
Alphecca and W Ursae Majoris. VizieR's terms: free in a scientific context with the authors cited; every such row of
`site/data/variables.json` cites the paper.

**The cards read aloud.** `site/audio/cards/en/` holds the leads of 68 of the 99 baked English cards (each heard by a recogniser; the rest are read by the device) (`site/data/wikicards/en.json`)
said by the trips' synthetic voice, **Kokoro-82M (af_heart), Apache-2.0** (§9b), made offline by
`scripts/narrate-cards.py` with the trips' own engine, pauses, levelling and encoding. The words are Wikipedia's
(**Wikipedia contributors, CC BY-SA 4.0**), so each clip is an adaptation of the quoted text and is shared alike under
**CC BY-SA 4.0**; the card prints the voice's and the text's credit while a clip plays, and `index.json` names both.

| Item | Files | Licence | Credit line |
|---|---|---|---|
| The baked cards' leads, spoken | `site/audio/cards/en/*.opus`, `*.m4a`, `*.vtt` | CC BY-SA 4.0 (the text); Apache-2.0 (the voice's model) | Voice: Kokoro-82M (af_heart), a synthetic voice; text: Wikipedia contributors |
<!-- b200-c2-deep: end -->
<!-- b200-f10-stars3d: begin -->
## 3c-5. Millions of stars in 3D — AT-HYG v4.0, CC BY-SA 4.0 (release 2.0.0, forge #140)

**Stars in 3D beyond HYG: AT-HYG v4.0 (David Nash), from Tycho-2, Hipparcos and Gaia DR3.** `site/data/stars3d-athyg/`
holds the 2 411 200 stars of **AT-HYG v4.0**, "Augmented Tycho - HYG", by **David Nash** (astronexus,
<https://codeberg.org/astronexus/athyg>), that HYG (§3c) does not already draw: the full catalogue `data/athyg_40.csv.gz`
(199 688 001 B, sha256 `69ad04dd…46818a6`, read 2026-11-08), cut by `scripts/build-stars3d-tiles.py` into an octree of
tiles in the A1 format (`harvest/tilepack.py`), which the 3D map fetches by node round the camera on a rung of the
ladder (`site/js/scene/stars3dtiles.js`). Licence: the repository's LICENSE and README, "This work is licensed under a
Creative Commons Attribution-ShareAlike 4.0 International License" (v3.0 and later), so the tiles are a derivative
shared alike under **CC BY-SA 4.0**. AT-HYG's own sources, from its `ACKNOWLEDGMENTS.md`: the Hipparcos and Tycho-2
catalogues (ESA 1997, SP-1200), Gaia DR3 (ESA/Gaia/DPAC), the Yale Bright Star Catalogue and the Gliese-Jahreiss
catalogue; its distances are Gaia DR3's for nearly every star, under AT-HYG's licence.

| file | what | licence | how it was made |
|---|---|---|---|
| `site/data/stars3d-athyg/set.json`, `L*/*.bin` | each star's place (its direction from the Sun to 13″ and its distance to 0.02 %, ecliptic J2000), absolute V magnitude, B-V, where its distance came from, and its Tycho-2 number: 13 bytes a star | CC BY-SA 4.0 | the stars with a HYG id left out (HYG draws them), every star within 20″ and 1.5 magnitudes of one of HYG's (1 994: the same star under two numbers, as `scripts/build-startiles.py` decides it), and those with no distance; Tycho's VT and BT-VT turned into V and B-V by the Hipparcos catalogue's relations (ESA 1997, vol. 1, section 1.3); nodes of 8 192, the brightest of their cube |

**What is cited and what is modelled.** The places, magnitudes and colours are AT-HYG's (**measured**). AT-HYG carries no
parallax error, so the card's distance error is **modelled** from each mission's typical error at these brightnesses:
Gaia DR3 0.03 mas (Gaia Collaboration, Brown et al. 2021, A&A 649, A1: "0.02–0.03 mas for G < 15"), Gaia DR2 0.04 mas
(Lindegren et al. 2018, A&A 616, A2), Hipparcos about 0.5 mas (van Leeuwen 2007, A&A 474, 653); past 3 kpc the card says the distance is a guess.

**Gaia DR3 was not used.** The issue asked for a Gaia DR3 subset as a third tier once its licence was confirmed as
CC BY-SA 3.0 IGO. ESA's page, read 2026-11-08, says "Gaia data are distributed under the CC BY-NC 3.0 IGO license."
(<https://www.cosmos.esa.int/web/gaia-users/license>), and its archive terms say the same of every ESA space science
archive (<https://www.cosmos.esa.int/web/esdc/terms-and-conditions>). A non-commercial cut cannot be mixed into a
CC BY-SA file, so nothing was downloaded from the archive for this and the 3D map has no Gaia DR3 tier.
<!-- b200-f10-stars3d: end -->

## 3f. Every orbital and deep-space launch since 1957 — GCAT, CC BY 4.0 (read 2026-11-24)

The launch archive (`site/js/ui/launcharchive.js`, `site/data/launches.json`, the saved copy `gcat-launches`, the pages under
`/launches/`) is GCAT's launch list cut to the orbital (LaunchCode O) and deep-space (D) launch attempts, and GCAT's site table for where each site is.

- **Credit line:** Launches: GCAT (CC BY 4.0), J. McDowell, planet4589.org/space/gcat
- **Citation, as GCAT asks for it:** McDowell, Jonathan C., 2020. General Catalog of Artificial Space Objects, Release 1.8.9,
  https://planet4589.org/space/gcat
- **Licence:** "GCAT is released under the Creative Commons CC-BY licence. You are free to use the data in GCAT as long as you
  include a citation to it" (https://planet4589.org/space/gcat/, read 2026-11-24), CC BY 4.0.
- **Files read:** `tsv/launch/launch.tsv` (the rows whose LaunchCode starts with O or D) and `tsv/tables/sites.tsv`.
- **What we changed:** rows that are not orbital or deep-space launches (suborbital flights, missile and rocket tests, near-orbital tests, launches from the Moon) are left out; the date is written as ISO to the precision GCAT gives;
  the vehicle and its variant are joined; GCAT's state codes are mapped to ISO 3166 codes for the country's name. Nothing is
  filled or corrected. The arcs the replay draws are ours and illustrative (`site/js/scene/launcharcs.js` says how).


## 3f. The eclipse of 2 August 2027 — NASA's Besselian elements, Natural Earth's places (2026-11-24)

- **Besselian elements**: "Besselian Elements for the Total Solar Eclipse of 2027 Aug 02", eclipse predictions by Fred
  Espenak, NASA's GSFC (https://eclipse.gsfc.nasa.gov/SEbeselm/SEbeselm2001/SE2027Aug02Tbeselm.html, read 2026-11-24). NASA
  content, not copyrighted in the United States. Copied number for number into `site/js/sky/besselian.js`; the path table of
  the same site (SEpath/SEpath2001/SE2027Aug02Tpath.html) is what `tests/test_eclipse_2027.mjs` holds the arithmetic to.
- **The method**: the local circumstances of the Explanatory Supplement to the Astronomical Almanac (1961) as set out in
  J. Meeus, Elements of Solar Eclipses 1951-2200 (1989); written here, no code copied.
- **Places**: Natural Earth 1:10m populated places v5.1.2, public domain (https://www.naturalearthdata.com/about/terms-of-use/),
  read 2026-11-24; name, country, latitude and longitude of 587 places, `site/data/eclipse-2027-places.json`.
- **Test values**: the city pages of timeanddate.com for Luxor, Cadiz, Jeddah and London (read 2026-11-24), used only as
  numbers to test against; nothing of them is shown.


## 3p-2. Near-Earth asteroids and the numbered asteroids' points — NASA/JPL, public domain (read 2026-11-24)

The catalogue "Near-Earth asteroids" (`site/js/ui/neobrowser.js`, forge #560) and its point layer.

- **Orbits, sizes, MOIDs, classes:** the JPL Small-Body Database Query API
  (`https://ssd-api.jpl.nasa.gov/sbdb_query.api`, group `neo` and the numbered asteroids sorted by H), read 2026-11-24 by
  `scripts/build-neo-browser.py` and `scripts/build-asteroid-cloud.py`. NASA/JPL content, generally not copyrighted in the
  United States; the API publishes no licence text. Credit line: "Orbits: NASA/JPL Small-Body Database".
- **Close approaches:** NASA/JPL CNEOS close-approach data (`cad.api`), the next ten years within 0.05 au, bundled the same day
  and harvested weekly as `jpl-cad-decade` (`registry/sources.yaml`). Credit line: "Close approaches: NASA/JPL CNEOS".
- **Sizes from H:** the conversion CNEOS uses, D = 1329 km / sqrt(p) × 10^(-H/5), for albedos 0.25 to 0.05.
- **Delta-v:** Shoemaker, E. M. and Helin, E. F. (1978), "Earth-approaching asteroids as targets for exploration", NASA
  CP-2053, in the form Lance Benner publishes his rendezvous table with (echo.jpl.nasa.gov/~lance/delta_v/). Written here from
  the published formulas; the test checks six of Benner's published values. The idea of ranking asteroids by it is Asterank's;
  none of its data or code is used (its repository is MIT-licensed; its catalogue states no licence).


## 3l-2. The cosmic web — DESI Data Release 1, CC BY 4.0 (read 2026-12-02)

DESI DR1 galaxies (forge internal #21, was internal #826; `scene/deep/desi.js`, `scripts/build_deep_desi.py`, read 2026-12-02 into
`site/data/deep/desi.json` and `desi-0.bin` to `desi-3.bin`). Licence CC BY 4.0: "The DR1 data are released under the Creative
Commons Attribution 4.0 International License (CC BY 4.0)" (<https://data.desi.lbl.gov/doc/releases/dr1/>, read 2026-12-02).

- **Data:** the large-scale-structure clustering catalogues of DESI Data Release 1, LSScats v1.5,
  <https://data.desi.lbl.gov/public/dr1/survey/catalogs/dr1/LSS/iron/LSScats/v1.5/>: `BGS_BRIGHT_NGC`, `BGS_BRIGHT_SGC`, `LRG_NGC`
  and `LRG_SGC` `_clustering.dat.fits`, each checked against the SHA-256 DESI publishes beside them, and their `_nz.txt`. Only RA,
  DEC and Z are read.
- **Citation (required):** DESI Collaboration et al. 2026, *Data Release 1 of the Dark Energy Spectroscopic Instrument*, AJ 171,
  285 (arXiv:2503.14745). The catalogues: DESI Collaboration et al. 2025, *DESI 2024 II: sample definitions, characteristics, and
  two-point clustering statistics* (arXiv:2411.12020); Ross A.J. et al. 2025, JCAP 01, 125.
- **What was changed (CC BY 4.0 asks us to say):** a seeded random sample, denser near us, in four levels of detail (up to 43 % of
  the bright galaxies within z 0.1, about 3 % past z 0.3, 2.6 % of the red ones; 423 605 of 3 957 865 bright galaxies,
  55 803 of 2 138 627 luminous red galaxies), its RA, Dec and redshift rounded to 20 arcseconds and 0.00004 in z,
  one tile per level; each galaxy placed at the comoving distance of its redshift in the map's own cosmology (Planck 2018,
  `data/cosmology.js`). The footprint is measured from the catalogues themselves on a 0.5 degree grid (9 745 square degrees for
  the bright galaxies and 9 401 for the red, about 12 130 together, 29 % of the sky) and drawn as a smoothed outline of that
  coverage (the gaps between tiles closed, holes under 150 square degrees filled); outside it nothing was observed. The colours
  mark the two samples, not the galaxies' colours.
- **Acknowledgement (as DESI asks, <https://data.desi.lbl.gov/doc/acknowledgments/>, read 2026-12-02):** This research used data
  obtained with the Dark Energy Spectroscopic Instrument (DESI). DESI construction and operations is managed by the Lawrence
  Berkeley National Laboratory. This material is based upon work supported by the U.S. Department of Energy, Office of Science,
  Office of High-Energy Physics, under Contract No. DE–AC02–05CH11231, and by the National Energy Research Scientific Computing
  Center, a DOE Office of Science User Facility under the same contract. Additional support for DESI was provided by the U.S.
  National Science Foundation (NSF), Division of Astronomical Sciences under Contract No. AST-0950945 to the NSF’s National
  Optical-Infrared Astronomy Research Laboratory; the Science and Technology Facilities Council of the United Kingdom; the Gordon
  and Betty Moore Foundation; the Heising-Simons Foundation; the French Alternative Energies and Atomic Energy Commission (CEA);
  the National Council of Humanities, Science and Technology of Mexico (CONAHCYT); the Ministry of Science and Innovation of
  Spain (MICINN), and by the DESI Member Institutions: www.desi.lbl.gov/collaborating-institutions. The DESI collaboration is
  honored to be permitted to conduct scientific research on I’oligam Du’ag (Kitt Peak), a mountain with particular significance
  to the Tohono O’odham Nation. Any opinions, findings, and conclusions or recommendations expressed in this material are those
  of the author(s) and do not necessarily reflect the views of the U.S. National Science Foundation, the U.S. Department of
  Energy, or any of the listed funding agencies.
- **On the map:** while the points are drawn, a line at the corner of the view names DESI DR1 and CC BY 4.0, says how much of
  the sky it covers and that the rest was not observed (`ui/surveyline.js`).

## 4.7b The exoplanet explorer's extra columns — NASA Exoplanet Archive, read 2026-11-24

- `site/data/exoplanets-explorer.json` (built by `scripts/build-exo-explorer.py`, forge #564): four columns of the same
  **Planetary Systems Composite Parameters** table as §4.7 for 6 473 planets: `pl_orbsmax` (orbit size, au), `pl_insol`
  (starlight received, Earth = 1), `pl_eqt` (equilibrium temperature, K) and `st_mass` (star mass, Suns), from
  `https://exoplanetarchive.ipac.caltech.edu/TAP/sync`. Same terms and credit as §4.7: publicly available, the Archive asks
  for its acknowledgement and the table's DOI, 10.26133/NEA13. Some of these values the Archive calculated from other
  columns of the same row; the explorer says so.
- The explorer's habitable-zone band is Kopparapu et al. 2014 (ApJ Letters 787, L29), the coefficients §4.7 already
  lists for the star systems, drawn as starlight against the star's temperature.

## Added by the December upgrade

| What | Source | Terms | Use |
|---|---|---|---|
| `.claude/skills/space-radar-polish` | unslop by Damir Sokolovsky (@heydamir), <https://github.com/heydamir/unslop> | CC BY 4.0 | The order of the passes and several checks, rewritten for this project. No code, file or image copied |
| `site/long-light` | NASA, The Universe's History, <https://science.nasa.gov/universe/overview/>; NASA, Sun facts; Planck 2018 results VI (arXiv:1807.06209); SKA cosmic dawn (arXiv:1505.07568); JADES (arXiv:2306.02465) | read 2026-12-01 | Facts, in our own words; no picture |
| `/comets/` (`scripts/seo_comets.py`, `site/js/pages/comets.js`) | NASA/JPL Small-Body Database, the saved feed `jpl-sbdb-comets` (§4.18); planets and constellations by Astronomy Engine (MIT) | as §4.18 | Orbits and the brightness numbers M1 and K1; the list is worked out in the browser. The tails are drawn, not measured |
