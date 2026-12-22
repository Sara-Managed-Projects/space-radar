// tests/test_boot_diet.mjs -- what must stay OUT of the first visit, and the stand-ins that keep it out
// (internal #405, 2026-10-06).
//
// The first visit was 5 773 324 B by CI's count that day, 921 kB of it modules and data the first
// screen does not use: the card, the trips and their stops, the model shapes, the glTF loader, the
// deep-sky table and the words of all of them. Each now loads when it is wanted. A static import is
// one line, and one line anywhere in the boot graph puts any of them back without a test failing --
// the byte budget would notice weeks later, as it did. This test notices the line.
//
//   1. THE BOOT GRAPH (the static imports reachable from main.js) names none of the deferred modules.
//   2. THE WORDS: every module that reads a section of copy/en.later.js imports it; no boot module
//      does; no section is in both files.
//   3. THE TRIPS' INDEX agrees with the trips: same ids in the same order, the card's fields, the
//      stop count, the minutes, and the event type ui/trippicker.js reads from a full trip's stops.
//   4. THE TRIP'S STAND-IN (ui/tripgate.js): idle and index before the module, the module's own
//      answers after, listeners carried across, one import however many callers.
//   5. THE CARD'S STAND-IN (ui/cardgate.js): the last request is the one shown.
import { fileURLToPath } from 'node:url';
import { dirname, join, relative } from 'node:path';
import { readFileSync, readdirSync, statSync } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = join(ROOT, 'site');
const JS = join(SITE, 'js');
const problems = [];
const check = (ok, what) => { if (!ok) problems.push(what); };
const rel = (p) => relative(SITE, p).split('\\').join('/');

// --- 1. the boot graph ---------------------------------------------------------------------------
// The same rule as scripts/gen_modulepreload.py: `import ... from`, `export ... from` and the bare
// side-effect form; never `import(`.
const STATIC = /(?:\bimport|\bexport)\s*(?:[^'";()]*?\bfrom\s*)?['"](\.{1,2}\/[^'"]+)['"]/g;
function graph(entry) {
  const seen = new Set();
  const todo = [entry];
  while (todo.length) {
    const path = todo.pop();
    if (seen.has(path)) continue;
    let text;
    try { text = readFileSync(path, 'utf8'); } catch { continue; }
    seen.add(path);
    for (const m of text.matchAll(STATIC)) todo.push(join(dirname(path), m[1]));
  }
  return seen;
}
const boot = new Set([...graph(join(JS, 'main.js'))].map(rel));
const DEFERRED = {
  'js/data/tilecloud.js': 'streamed point-cloud tiles (A1): a layer or a card fetches it the first time a tile set is asked for; main.js tells it the frame latch by a dynamic import',
  'js/data/tracked.js': 'tracked debris and rocket bodies by their own elements (A9): the debris layer fetches it when it loads',
  'js/scene/fatline.js': 'the planets\' paths drawn some pixels wide: scene/orbitrings.js fetches it the first time a path is asked for',
  'js/ui/overlaykey.js': 'the key of an Earth data map in the sidebar: main.js fetches it the first time a map is asked for',
  'js/scene/stars3d.js': 'what draws the stars as places: scene/late.js fetches it on the first rung, or at a visitor\'s first move',
  'js/scene/pickindex.js': 'which star is under the pointer: with scene/stars3d.js',
  'js/scene/galaxy.js': 'the Milky Way\'s model: scene/late.js fetches it on the first rung, or at a visitor\'s first move',
  'js/scene/spread.js': 'building in pieces: with scene/galaxy.js',
  'js/scene/clusters.js': 'the regrouped clusters: with scene/stars3d.js and scene/dsoglow.js',
  'js/scene/dsoglow.js': 'the deep-sky glows: scene/late.js fetches it on the first rung, or at a visitor\'s first move',
  'js/scene/liveclouds.js': 'today\'s clouds: scene/late.js fetches it CLOUDS_IMPORT_MS after sr:layers-ready',
  'js/scene/cloudcompose.js': 'the clouds\' arithmetic: with their worker, or with scene/liveclouds.js where there is no worker',
  'js/data/gibs.js': 'NASA GIBS\'s addresses and times: with scene/liveclouds.js',
  'js/scene/siteplace.js': 'the sky and the ground of a site met low by day: scene/heroes.js fetches it with the first file of such a site',
  'js/scene/handoff.js': 'the stage hand-off\'s maths: scene/climb.js imports it',
  'js/scene/climb.js': 'the continuous flight: main.js fetches it on the first long dolly, the ladder\'s control or a climb stop',
  'js/scene/shells.js': 'the radio bubble and the microwave background: fetched on a rung of the ladder',
  'js/ui/cards.js': 'the card: ui/cardgate.js fetches it on the first selection',
  'js/ui/cardfacts.js': 'what the card knows (its rows, the tag\'s lines): with the card, or alone for the light embed (ui/cardgate.js wantFacts)',
  'js/ui/trip.js': 'the trip: ui/tripgate.js fetches it when a trip is opened, linked or planned',
  'js/data/tours.js': 'the trips\' stops: they arrive with ui/trip.js; the cards read data/tours-index.js',
  'js/data/narration.js': 'the narration manifest: it arrives with the trip frame',
  'js/ui/tripframe.js': 'the trip frame: imported when the first trip starts',
  'js/ui/golink.js': 'the push-in a `#go=` link lands with: main.js fetches it for that link alone',
  'js/ui/autopilot.js': 'a screen that plays on its own: main.js fetches it for `#ambient=` or the Trips section\'s row',
  'js/ui/autopilotplan.js': 'the reel\'s arithmetic: with ui/autopilot.js',
  'js/data/autopilot.js': 'the reels: with ui/autopilot.js',
  'js/ui/drift.js': 'the drift, a camera that wanders on its own: main.js fetches it for `#drift=` or Just watch\'s row',
  'js/ui/driftplan.js': 'the drift\'s arithmetic: with ui/drift.js',
  'js/ui/onboarding.js': 'the tour: main.js fetches it when the rail\'s button is pressed, or for a first visit\'s arrow TOUR_MS after sr:layers-ready',
  'js/ui/onboardingplan.js': 'the tour\'s arithmetic: with ui/onboarding.js',
  'js/data/onboarding.js': 'the tour\'s steps: with ui/onboarding.js',
  'js/scene/models.js': 'the model shapes: scene/heroes.js fetches them when a record wants geometry',
  'js/scene/modelpick.js': 'a drawn model as one pick target (internal #341): scene/heroes.js fetches it with the model shapes, and no model can be pointed at before they are here',
  // b200-s5-ci: begin
  'js/scene/sourcedtables.js': 'the sourced bus and CubeSat routes: ui/cards.js and scene/models.js import it',
  'js/data/geobuses.js': 'which bus a geostationary satellite flies: with scene/sourcedtables.js',
  'js/data/cubesats.js': 'which CubeSat form a catalogue number is: with scene/sourcedtables.js',
  'js/data/smallshapes.js': 'the small bodies with their own published shapes, routed by name: with scene/sourcedtables.js',
  'js/data/familyroutes.js': 'the satellite families routed by catalogue number (models/cn-gov): fetched by the first close-up or card (scene/realmodels.js wantFamilyRoutes)',
  // b200-s5-ci: end
  'js/scene/exoface.js': 'a drawn face for a planet nobody has seen: scene/systems.js fetches it when a system\'s stage is entered',
  'js/scene/exostage.js': 'the plain star stage of an imagined world: main.js fetches it for `#imagine=`',
  'vendor/GLTFLoader.js': 'the glTF loader: scene/realmodels.js fetches it inside loadRealModel()',
  'vendor/meshopt_decoder.module.js': 'the meshopt decoder: with the glTF loader',
  'vendor/BufferGeometryUtils.js': 'the glTF loader\'s helper',
  'js/copy/en.later.js': 'the words of what loads later',
  'js/copy/index.js': 'puts a language over the English words: copy/en.js fetches it only when copy/lang.js chose another language', // 0077 W1-e
  'js/copy/es.js': 'Spanish: copy/index.js fetches it for ?lang=es, and for no one else', // 0077 W1-e
  // 0077 W2-f: begin
  'js/copy/fr.js': 'French: copy/index.js fetches it for ?lang=fr, and for no one else',
  'js/copy/de.js': 'German: copy/index.js fetches it for ?lang=de, and for no one else',
  'js/copy/pt.js': 'Brazilian Portuguese: copy/index.js fetches it for ?lang=pt (or pt-BR), and for no one else',
  // 0077 W2-f: end
  'js/sky/groundsky.js': 'the sky from the ground: sky/skyview.js fetches it when the sky view opens',
  'js/sky/skyculture.js': 'other peoples\' figures, the borders and the pictures: sky/groundsky.js fetches it when one is asked for',
  'js/sky/meteors.js': 'a shower\'s streaks: sky/groundsky.js fetches it when a shower is active',
  'js/sky/skyglow.js': 'the night lights at a place: sky/skyview.js fetches it when the sky view opens',
  'js/sky/pointing.js': 'the phone as the view: sky/skyview.js fetches it when "Point your phone" is pressed',
  'js/data/wmm2025.js': 'the World Magnetic Model\'s coefficients: they arrive with sky/pointing.js',
  'js/sky/riseset.js': 'rises, highest and sets from a place: it arrives with the card',
  'js/sky/skyair.js': 'the colour of the air: it arrives with sky/groundsky.js',
  'js/sky/landscape.js': 'the land under the sky: it arrives with sky/groundsky.js',
  'js/sky/startiles.js': 'the stars past HYG: sky/groundsky.js fetches it when the field has closed far enough to show one',
  'js/sky/constellation.js': 'which constellation a point is in: sky/groundsky.js fetches it when idle',
  'js/data/showers-activity.js': 'the IMO\'s activity numbers: they arrive with sky/meteors.js',
  'js/ui/missions.js': 'the mission events: main.js fetches them with the first card',
  'js/propagate/ephemeris.js': 'the reader of a craft\'s own path file: it arrives with ui/missions.js',
  'js/data/ephemerides.js': 'the index of the path files: with the reader',
  'js/propagate/pool.js': 'SGP4 for a big catalogue in a worker: main.js fetches it when a layer lands with 2 000 SGP4 records or more',
  'js/propagate/worker.js': 'the worker itself: with propagate/pool.js',
  'js/ui/figureside.js': 'a constellation seen from the side: main.js fetches it for a story card\'s button, a search row or a `figure=` link',
  'js/data/sideviews.js': 'the figures the side view offers: with ui/figureside.js or ui/searchrows.js',
  'js/copy/en.side.js': 'the side view\'s words: with ui/figureside.js, ui/skystory.js or ui/searchrows.js',
  'js/ui/cardmedia.js': 'a card\'s Pictures and news (forge internal #556): ui/cards.js fetches it when the row is first opened',
  'js/data/media.js': 'the pictures, posts and pages of Pictures and news: with ui/cardmedia.js',
  'js/copy/en.media.js': 'the words of Pictures and news: with ui/cardmedia.js',
  'js/ui/searchrows.js': 'what a search row says, and the trips, missions and events it finds: ui/search.js fetches it on the field\'s first focus',
  'js/data/tours-words.js': 'the words a trip is found by: with ui/searchrows.js',
  'js/data/missions.js': 'the missions\' events: with ui/missions.js or ui/searchrows.js',
  'js/data/ics.js': 'the calendar file: ui/next.js fetches it when Add to calendar is pressed',
  'js/ui/countdown.js': 'the launch countdown: fetched when a launch is within a day',
  'js/ui/today.js': 'the home\'s dated cards: main.js fetches them after the first visit has settled',
  'js/ui/sentence.js': 'the home\'s first line: it arrives with ui/today.js',
  'js/ui/passport.js': 'the passport: main.js fetches it for the dated cards or the trip frame',
  'js/scene/ephpath.js': 'the line of a craft\'s path: ui/missions.js fetches it with the first file',
  'js/ui/keyhint.js': 'the keys hint: main.js fetches it KEYHINT_MS after sr:layers-ready',
  'js/ui/opening.js': 'the words over a first visit\'s opening shot: fetched only when the shot plays',
  'js/ui/story.js': 'this week\'s story out of the catalogue: it arrives with ui/today.js',
  'js/ui/welcome.js': 'a first visit\'s three lines and two buttons: WELCOME_MS after sr:layers-ready, and only for a visitor not seen before',
  'js/ui/launchchip.js': 'the launch chip: LAUNCHDAY_MS after sr:layers-ready, or with a Starlink launch\'s card',
  'js/ui/base.js': 'Return to base: LAUNCHDAY_MS after sr:layers-ready, or when the trip\'s house is pressed',
  'js/ui/scalebadge.js': 'the scale badge: the first time the Sun\'s stage is entered',
  'js/ui/latercss.js': 'the loader of css/finishers.css: with the first of the four modules above',
  'js/ui/icons.js': 'the icons: they arrive with the first module that draws one (the keys hint, the card, the trip frame)',
  'js/ui/scrubber.js': 'the timeline: SCRUBBER_MS after sr:layers-ready, or on a touch of its seat',
  'js/ui/today.js': 'the dated cards: TODAY_MS after sr:layers-ready',
  'js/ui/offline.js': 'the service worker\'s module: OFFLINE_MS after sr:layers-ready',
  'js/scene/aurora.js': 'the aurora: AURORA_IMPORT_MS after sr:layers-ready',
  'js/scene/worldlights.js': 'the worlds\' lights: WORLDLIGHTS_IMPORT_MS after sr:layers-ready',
  'js/scene/wind.js': 'the wind: main.js fetches it when Wind is chosen under Earth data',
  'js/data/wind.js': 'the wind field\'s request and arithmetic: with scene/wind.js',
  'js/scene/currents.js': 'the ocean currents: main.js fetches it when Ocean currents is chosen under Earth data',
  'js/data/currents.js': 'the currents\' and the sea temperature\'s saved copies and arithmetic: with scene/currents.js',
  'js/data/eonet.js': 'fires, volcanoes and icebergs: data/layers.js fetches it when the layer is ticked',
  'js/data/systems-index.js': 'which stars have a stage: main.js fetches it with the exoplanet table, after the first visit',
  'js/data/systems-table.js': 'thirty-nine star systems in full: scene/systems.js fetches them the first time one is asked for',
  'js/scene/systemextras.js': 'the habitable-zone band and the rings for scale: with data/systems-table.js',
  'js/ui/systemcard.js': 'what a generated system\'s card says: it arrives with the card',
  'js/scene/ktx2.js': 'compressed maps: imported by whoever loads a map that has a .ktx2 twin (spec 0056)',
  'vendor/basis/KTX2Loader.js': 'the KTX2 loader and, through it, the Basis transcoder: scene/ktx2.js fetches it for the first such map',
  'js/scene/sun.js': 'the Sun close up: main.js fetches it the first time its disc is large (spec 0055 task 3)',
  'js/data/sunregions.js': 'NOAA\'s sunspot groups: with scene/sun.js',
  'js/data/sunactivity.js': 'flares, coronal mass ejections and where a prominence stands: with scene/sun.js (spec 0073 requirement 2)',
  'js/ui/truthline.js': 'the one line of truth: with the trip frame, or the film camera',
  // DEEP SPACE (internal spec 0075, stage a): nothing of it at boot. The coordinator is fetched when a
  // rung of the ladder is first entered (main.js ctx.wantDeep); a hero's profile and module when it is near.
  'js/scene/deep/deepsky.js': 'the deep-sky coordinator: main.js fetches it on the first rung of the ladder',
  'js/scene/deep/gasmat.js': 'the gas material: with the coordinator',
  'js/scene/deep/lodsize.js': 'level by size on screen: with the coordinator or the nebula pictures',
  'js/scene/deep/heroes.js': 'the hero list: with the coordinator',
  'js/scene/deep/helix.js': 'the Helix hero: the coordinator fetches it when the Helix is near',
  'js/scene/deep/lmc.js': 'the LMC hero: the coordinator fetches it when the LMC is near',
  'js/scene/deep/spiral.js': 'the galaxy heroes: the coordinator fetches it when Andromeda or M33 is near',
  'js/scene/deep/localvolume.js': 'the local volume: fetched on the local-group stage',
  'js/data/deepsky.js': 'what contains what in the deep sky: with the coordinator or the card',
  'js/data/hero-helix.js': 'a hero\'s profile: with the coordinator',
  'js/data/hero-lmc.js': 'a hero\'s profile: with the coordinator',
  'js/data/hero-m31.js': 'a hero\'s profile: with the coordinator',
  'js/data/hero-m33.js': 'a hero\'s profile: with the coordinator',
  // 0076 W1-a (orion.js)
  'js/scene/deep/orion.js': 'the Orion hero: the coordinator fetches it when M42 is near (release 1.2.0, internal #782)',
  'js/data/hero-orion.js': 'a hero\'s profile: with the coordinator',
  // 0076 W1-b (cmb.js)
  'js/scene/deep/cmb.js': 'the microwave background\'s map: scene/shells.js fetches it a fifth of the way out to the horizon',
  // 0076 W1-c (truthlegend.js)
  'js/ui/truthlegend.js': 'the legend inside every card: ui/cardfacts.js fetches it the first time the row "How we know" opens',
  // 0076 W1-d (sunimage.js)
  'js/scene/sunimage.js': 'SDO\'s picture of the Sun of the day: scene/sun.js fetches it the first time its detail comes on (internal spec 0076 W1-d)',
  // 0076 W1-e (perf.js)
  'js/scene/perf.js': 'sr.perf, for tools only: main.js fetches it under ?look=1 or when a tool calls sr.wantPerf()',
  // 0076 W2-a (traverse.js)
  'js/scene/traverse.js': 'the Apollo rover traverses: scene/tiles.js fetches it the first time the Moon\'s tiles are on screen (internal spec 0076 W2-a)',
  'js/data/traverses.js': 'the traverses\' lines, read only by scene/traverse.js (internal spec 0076 W2-a)',
  'js/scene/airtint.js': 'the red of a craft\'s orbital sunrise: imported by scene/models.js only, which loads when a record wants geometry (internal spec 0076 W2-a)',
  // 0077 W2-pbr: begin
  'js/scene/pbr.js': 'real models in their own materials: scene/realmodels.js fetches it with the glTF loader (release 1.3.0, internal #967)',
  'js/data/modellooks.js': 'the registry\'s `look:` per model file: with scene/pbr.js',
  'js/data/modelframes.js': 'the registry\'s `attitude:` per model file (its own axes and the law it is flown by): with the model loader and with the card',
  'js/scene/attitude.js': 'the laws a craft is pointed by: scene/models.js imports it, and the card',
  // 0077 W2-pbr: end
  // 0076 W2-c (plumes.js)
  'js/scene/plumes.js': 'plumes where they were seen: main.js fetches it when Io, Enceladus or Triton gets its own stage (internal spec 0076 W2-c)',
  'js/data/plumes.js': 'the plumes\' registry: with scene/plumes.js',
  // 0076 W3-a (globular.js)
  'js/scene/deep/globular.js': 'star clusters as stars: the deep-sky coordinator fetches it on the first rung of the ladder (release 1.2.0, internal #819, #871)',
  // internal #423 (localdust.js)
  'js/scene/deep/localdust.js': 'the Sun\'s neighbourhood in dust: the deep-sky coordinator fetches it when the stellar rung is entered (internal #423)',
  // forge internal #21 (desi.js, surveyline.js)
  'js/scene/deep/desi.js': 'DESI DR1\'s galaxies: the deep-sky coordinator builds it on the Local Group\'s stage; its tiles come from 150 million light-years out (forge internal #21)',
  'js/ui/surveyline.js': 'the survey\'s credit line: with scene/deep/desi.js, the first time its points are drawn',
  // 0076 W3-b (ring.js, shellneb.js)
  'js/scene/deep/ring.js': 'the Ring Nebula hero: the coordinator fetches it when M57 is near (release 1.2.0, internal #872)',
  'js/scene/deep/shellneb.js': 'the planetary nebulae\'s shared part: with the Helix or the Ring',
  'js/data/hero-m57.js': 'a hero\'s profile: with the coordinator',
  // 0076 W3-c (remnant.js, dustsheet.js)
  'js/scene/deep/remnant.js': 'remnants as shells: the coordinator fetches it when the Crab or the Veil is near (release 1.2.0 W3-c, internal #784)',
  'js/scene/deep/crab.js': 'the Crab Nebula\'s own model, a cage of filaments round the pulsar\'s wind: the coordinator fetches it when M1 is near (the 2026-11-16 deep-space review)',
  'js/scene/deep/dustsheet.js': 'dust as sheets: the coordinator fetches it when the Horsehead, the Coalsack, M78 or the Iris is near (release 1.2.0 W3-c, internal #784, #806)',
  'js/data/hero-crab.js': 'a hero\'s profile: with the coordinator',
  'js/data/hero-veil.js': 'a hero\'s profile: with the coordinator',
  'js/data/hero-horsehead.js': 'a hero\'s profile: with the coordinator',
  'js/data/hero-coalsack.js': 'a hero\'s profile: with the coordinator',
  'js/data/hero-m78.js': 'a hero\'s profile: with the coordinator',
  'js/data/hero-iris.js': 'a hero\'s profile: with the coordinator',
  // objects built from published 3D data (the deep-space review of 2026-11-16)
  'js/scene/deep/homunculus.js': 'the Homunculus from its published 3D model: the coordinator fetches it when the nebula is near',
  'js/scene/deep/meshfile.js': 'reads a compact mesh file: with the object that needs one',
  'js/scene/deep/skyplace.js': 'a deep-sky object\'s own axes in the scene: with the object that needs them',
  'js/data/hero-homunculus.js': 'a hero\'s profile: with the coordinator',
  'js/scene/deep/casa.js': 'Cassiopeia A from its published 3D reconstruction: the coordinator fetches it when the remnant is near',
  'js/data/hero-casa.js': 'a hero\'s profile: with the coordinator',
  'js/scene/deep/sn1987a.js': 'SN 1987A\'s rings: the coordinator fetches it when the remnant is near',
  'js/data/hero-sn1987a.js': 'a hero\'s profile: with the coordinator',
  'js/scene/deep/streams.js': 'the stellar streams: scene/deep/heroes.js DEEP_LAYERS builds it on the three outer stages',
  // the Vela pulsar wind nebula and the Cat's Eye, soft points from published geometry (the deep-space review, 2026-11-17)
  'js/scene/deep/vela.js': 'the Vela pulsar wind nebula\'s fitted tori and jets: the coordinator fetches it when the nebula is near',
  'js/scene/deep/catseye.js': 'the Cat\'s Eye from its published morpho-kinematic model: the coordinator fetches it when the nebula is near',
  'js/scene/deep/softpoints.js': 'soft additive points with an optional Doppler boost: with the objects that draw them',
  'js/data/hero-vela.js': 'a hero\'s profile: with the coordinator',
  'js/data/hero-catseye.js': 'a hero\'s profile: with the coordinator',
  'js/scene/deep/v838.js': 'V838 Monocerotis\' light echo, the light-echo paraboloid on a modelled dust: the coordinator fetches it when the star is near',
  'js/data/hero-v838.js': 'a hero\'s profile: with the coordinator',
  'js/scene/deep/kinematicpn.js': 'morpho-kinematic 3D reconstructions of the Butterfly, Saturn and Eskimo nebulae and Thor\'s Helmet: the coordinator fetches it when any of them is near',
  'js/data/hero-butterfly.js': 'a hero\'s profile: with the coordinator',
  'js/data/hero-saturn-nebula.js': 'a hero\'s profile: with the coordinator',
  'js/data/hero-eskimo.js': 'a hero\'s profile: with the coordinator',
  'js/data/hero-thors-helmet.js': 'a hero\'s profile: with the coordinator',
  'js/data/hero-ic443.js': 'a hero\'s profile: with the coordinator',
  'js/data/hero-tycho.js': 'a hero\'s profile: with the coordinator',
  'js/data/hero-sn1006.js': 'a hero\'s profile: with the coordinator',
  'js/data/hero-boomerang.js': 'a hero\'s profile: with the coordinator',
  'js/data/hero-bubble.js': 'a hero\'s profile: with the coordinator',
  'js/scene/deep/photogalaxy.js': 'galaxies and the Bullet Cluster read off their photographs: the coordinator fetches it when one is near',
  'js/copy/en.deepgalaxies.js': 'their words: with the module',
  'js/data/hero-cartwheel.js': 'a hero\'s profile: with the coordinator',
  'js/data/hero-hoag.js': 'a hero\'s profile: with the coordinator',
  'js/data/hero-ngc4565.js': 'a hero\'s profile: with the coordinator',
  'js/data/hero-bullet-cluster.js': 'a hero\'s profile: with the coordinator',
  'js/scene/deep/deepvolume.js': 'M82\'s disc and El Gordo\'s gas: with photogalaxy.js, when one is near',
  'js/scene/deep/radcliffe.js': 'the Radcliffe Wave: the coordinator fetches it when its record is near',
  'js/data/hero-m82.js': 'a hero\'s profile: with the coordinator',
  'js/data/hero-el-gordo.js': 'a hero\'s profile: with the coordinator',
  'js/data/hero-radcliffe-wave.js': 'a hero\'s profile: with the coordinator',
  'js/copy/en.deepdata.js': 'the words of the objects built from published 3D data: with their modules',
  // the S-stars round Sagittarius A* (internal #419): fetched by scene/portraits.js when the hole's picture is drawn for it
  'js/scene/sstars.js': 'the S-stars on their measured orbits: scene/portraits.js fetches it with the Sagittarius A* picture',
  'js/data/sstars.js': 'the S-stars\' orbit table: with the module that draws it',
  // 0076 W3-d (scalerail.js)
  'js/ui/scalerail.js': 'where you are and Back: ui/cards.js fetches it with the first card, ui/scalebadge.js on the Sun\'s stage (internal spec 0076 W3-d)',
  // 0076 W4-b (galclusters.js)
  'js/scene/deep/galclusters.js': 'galaxy clusters and quasars: the deep-sky coordinator fetches it on the Local Group rung (release 1.2.0 W4-b, internal #784)',
  // 0076 W3-e (kindwords.js, visualclasses.js)
  'js/data/kindwords.js': 'the words for a kind of thing ("galaxies"): with ui/searchrows.js, on the search field\'s first focus',
  'js/ui/resolveid.js': 'what a link\'s id names (review of 16 Nov 2026): main.js openAt fetches it for a link that is not a plain record id',
  'js/ui/languagepop.js': 'the language menu (internal #310): ui/rail.js fetches it on the first press of its language button',
  'js/ui/localnames.js': 'the names of things in the page\'s language (internal #310): main.js fetches it only when the page is not in English',
  'js/ui/showmemory.js': 'What to show, remembered (review of 16 Nov 2026): with ui/whattoshow.js, or fetched by main.js only when this browser kept a choice',
  'js/sky/zoneplace.js': 'where a time zone is (review of 16 Nov 2026): fetched only when the guessed place is not the zone\'s own bundled city',
  'js/data/visualclasses.js': 'every record\'s visual class: ui/searchrows.js fetches it the first time a kind is typed',
  // 0076 W4-c (scenesummary.js)
  'js/ui/scenesummary.js': 'what is on screen, for a screen reader: main.js fetches it SUMMARY_MS after sr:layers-ready (internal spec 0076 W4-c)',
  // 0079 C1: begin
  'js/moments/player.js': 'the Moment player, a mission replayed: main.js fetches it for `#moment=`',
  'js/moments/format.js': 'a moment\'s clock and its validator: with the player',
  'js/moments/trajectory.js': 'a moment\'s paths: with the player',
  'js/moments/world.js': 'another world\'s axes, turn and Sun for a moment on Mars: with the player',
  'js/moments/director.js': 'a moment\'s camera: with the player',
  'js/moments/stage.js': 'a moment\'s sky, Earth and ground: with the player',
  'js/moments/vehicles.js': 'a moment\'s vehicles and their parts: with the player',
  'js/moments/effects.js': 'flames, steam, parachutes and plasma: with the player',
  'js/copy/en.moments.js': 'a moment\'s words: with the player',
  // 0079 C1: end
  // b200-f8-xr: begin
  'js/ui/gamepad.js': 'free flight with a gamepad (forge #164): main.js fetches it on the first `gamepadconnected`',
  'js/ui/padmap.js': 'the gamepad\'s mapping: with ui/gamepad.js or ui/headset.js',
  'js/ui/headset.js': 'the headset mode (forge #158): main.js fetches it only when navigator.xr supports immersive-vr',
  'js/copy/en.xr.js': 'the gamepad\'s and the headset\'s words: with their modules',
  // b200-f8-xr: end
  // b200-f10-stars3d: begin
  'js/scene/stars3dtiles.js': 'AT-HYG\'s stars by octree node (forge #140): main.js fetches it on the first rung, or when What to show is opened',
  'js/scene/stars3dtree.js': 'the octree\'s arithmetic: with scene/stars3dtiles.js and its worker',
  'js/scene/stars3dworker.js': 'the octree\'s fetching: a worker scene/stars3dtiles.js starts on a rung of the ladder',
  'js/copy/en.startiers.js': 'the AT-HYG tier\'s words: with scene/stars3dtiles.js',
  'js/ui/cardnight.js': 'night at a landing site on the Moon (public #1694): ui/cards.js fetches it for a site on the Moon',
  'js/copy/en.night.js': 'the night line\'s words: with ui/cardnight.js',
  'js/ui/cardshadow.js': 'a moon in its planet\'s shadow, on its card (after public #1701): ui/cards.js fetches it for a moon of another planet',
  'js/copy/en.shadow.js': 'that line\'s words: with ui/cardshadow.js',
  // redesign 2026-11-10: begin
  'js/ui/subscribepop.js': 'the email updates\' popover: ui/rail.js fetches it on the first press of the envelope',
  'js/copy/en.subscribe.js': 'the email updates\' words: with ui/subscribepop.js',
  // redesign 2026-11-10: end
  // research train (catalogues): begin
  'js/ui/catalogue.js': 'the catalogues\' view (forge #551, #553, #560, #564): main.js fetches it on the first press of a door or for a `cat=` link',
  'js/ui/catalogkit.js': 'the catalogues\' table and chips: with ui/catalogue.js',
  'js/ui/catalogueentry.js': 'the catalogues\' doors on the explore tabs: main.js fetches it after the first visit has settled',
  'js/copy/en.catalogues.js': 'the catalogues\' shared words: with their modules',
  'js/ui/launcharchive.js': 'the launch archive (forge #551): ui/catalogue.js fetches it when it is opened',
  'js/ui/skycalendar.js': 'the sky calendar (forge #553): ui/catalogue.js fetches it when it is opened',
  'js/ui/eclipsecheck.js': 'the eclipse checker (forge #553): ui/catalogue.js fetches it when it is opened',
  'js/ui/neobrowser.js': 'the near-Earth asteroids (forge #560): ui/catalogue.js fetches it when it is opened',
  'js/ui/exoexplorer.js': 'the exoplanet explorer (forge #564): ui/catalogue.js fetches it when it is opened',
  // research train (catalogues): launch archive: begin
  'js/data/launcharchive.js': 'the launch archive\'s rows (forge #551): with ui/launcharchive.js',
  'js/scene/launcharcs.js': 'the launch archive\'s replay on the globe: ui/launcharchive.js fetches it on the first year drawn',
  'js/copy/en.launches.js': 'the launch archive\'s words: with ui/launcharchive.js',
  // research train (catalogues): launch archive: end
  // research train (catalogues): sky calendar and eclipse checker: begin
  'js/copy/en.skycalendar.js': 'the sky calendar\'s and the eclipse checker\'s words (forge #553): with their modules',
  'js/data/skycalendar.js': 'the dated sky events with their instants (forge #553): with ui/skycalendar.js',
  'js/sky/besselian.js': 'the eclipse arithmetic from Besselian elements (forge #553): with ui/eclipsecheck.js',
  // research train (catalogues): sky calendar and eclipse checker: end
  // research train (catalogues): asteroids: begin
  'js/data/neocat.js': 'the near-Earth catalogue\'s rows (forge #560): with ui/neobrowser.js',
  'js/copy/en.neo.js': 'the near-Earth catalogue\'s words: with ui/neobrowser.js',
  'js/scene/asteroidcloud.js': 'the numbered asteroids as points (forge #560): ui/neobrowser.js fetches it when its switch is ticked',
  // research train (catalogues): asteroids: end
  // research train (catalogues): exoplanets: begin
  'js/copy/en.exoexplorer.js': 'the exoplanet explorer\'s words (forge #564): with ui/exoexplorer.js',
  // research train (catalogues): exoplanets: end
  // research train (catalogues): end
  // b200-f10-stars3d: end
};
// The light embed (js/embedlite.js) has no star systems at all: neither file can reach it.
{
  const lite = new Set([...graph(join(JS, 'embedlite.js'))].map(rel));
  for (const path of ['js/scene/systems.js', 'js/data/systems-index.js', 'js/data/systems-table.js']) check(!lite.has(path), `${path} is in the light embed's graph: an embed of the Moon would fetch the star systems`);
  // 2026-12-02 (internal #112): the four deep-space craft's rows load with their layer, which the light embed never
  // loads. A static import of them would put the embed over embed_first_visit_bytes (registry/budgets.yaml).
  check(!lite.has('js/data/deepcraft.later.js'), "js/data/deepcraft.later.js is in the light embed's graph: TGO, Chandrayaan-2, Danuri and MMX load with the deep-space layer");
  check(!boot.has('js/data/deepcraft.later.js'), 'js/data/deepcraft.later.js is in the boot graph: it loads with the deep-space layer (data/layers.js prepare)');
  const layersSrc = readFileSync(join(JS, 'data/layers.js'), 'utf8');
  check(/prepare:\s*\(\)\s*=>\s*prepareSamples\(\)\.then\(\(\)\s*=>\s*import\('\.\/deepcraft\.later\.js'\)\)/.test(layersSrc), 'data/layers.js loads data/deepcraft.later.js with import() in the deep-space layer\'s prepare, after data/sample.js');
  check(!/deepcraft\.later/.test(readFileSync(join(JS, 'embedlite.js'), 'utf8')), 'js/embedlite.js never asks for data/deepcraft.later.js');
  // 2026-12-02 (forge internal #737): the hand-kept layers' rows (data/sample.js, and with it data/sites.js,
  // data/oddities.js and data/attached.js, about 85 kB minified) load with those layers' prepare(). The light embed
  // loads the worlds and the stations only, so it never fetches them; a static import from a module it reaches would
  // put them back in its first visit (registry/budgets.yaml embed_first_visit_bytes).
  for (const path of ['js/data/sample.js', 'js/data/sites.js', 'js/data/oddities.js', 'js/data/attached.js']) {
    check(!lite.has(path), `${path} is in the light embed's graph: the hand-kept layers' rows load with their layers (data/layers.js prepareSamples)`);
  }
  check(!/^import[^;]*'\.\/sample\.js'/m.test(layersSrc) && /import\('\.\/sample\.js'\)/.test(layersSrc), 'data/layers.js asks for data/sample.js with import() only');
  check(!/sample\.js/.test(readFileSync(join(JS, 'embedlite.js'), 'utf8')), 'js/embedlite.js never asks for data/sample.js');
  // Nor does the full map's boot (perf review, 11 Dec 2026): 26 KB on the wire that held the boot screen on a slow phone, for
  // rows no frame draws before the layers load, which is after the screen lifts. Every row loads them in prepare() (below).
  for (const path of ['js/data/sample.js', 'js/data/sites.js', 'js/data/oddities.js', 'js/data/attached.js']) {
    check(!boot.has(path), `${path} is in the map's boot graph again: the hand-kept rows load with their layers, after the boot screen lifts`);
  }
  // Every row that reads data/sample.js loads it first.
  const rowsReading = [...layersSrc.matchAll(/\n  \{\n([\s\S]*?)\n  \},/g)].map((m) => m[1]).filter((row) => /\b(?:sample|always):\s*(?:handKeptSites|sampleOddities|sampleAsteroids|namedAsteroids|namedComets|sampleDeepSpace|sampleReentries|\(\)\s*=>\s*farBodies)\b/.test(row));
  check(rowsReading.length === 7, `seven layer rows read data/sample.js (found ${rowsReading.length})`);
  for (const row of rowsReading) check(/\n    prepare:\s*(?:prepareSamples\b|\(\)\s*=>\s*prepareSamples\(\))/.test(row), `a layer row reads data/sample.js without loading it in prepare(): ${(/id: '([^']+)'/.exec(row) || [])[1]}`);
}
for (const [path, why] of Object.entries(DEFERRED)) {
  check(!boot.has(path), `${path} is in the boot graph again (a static import reaches it from main.js). ${why}`);
}
check(boot.has('js/ui/cardgate.js') && boot.has('js/ui/tripgate.js') && boot.has('js/data/tours-index.js'), 'the stand-ins and the trips\' index are what the boot graph imports');

// --- 2. the words --------------------------------------------------------------------------------
const { COPY } = await import(join(JS, 'copy/en.js'));
const bootKeys = new Set(Object.keys(COPY));
await import(join(JS, 'copy/en.later.js'));
const laterKeys = Object.keys(COPY).filter((k) => !bootKeys.has(k));
check(laterKeys.length >= 20, `copy/en.later.js adds ${laterKeys.length} sections to COPY: the split has gone, or this test reads the wrong file`);
const laterText = readFileSync(join(JS, 'copy/en.later.js'), 'utf8');
for (const k of bootKeys) check(!new RegExp(`^  ${k}:`, 'm').test(laterText), `COPY.${k} is defined in copy/en.js and again in copy/en.later.js`);
const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : f.endsWith('.js') ? [p] : [];
});
const reads = new RegExp(`COPY\\.(${laterKeys.join('|')})\\b`);
const importsLater = /import\s+'(?:\.\.?\/)+(?:copy\/)?en\.later\.js';/;
// copy/en.facts.js: the five sections ui/cardfacts.js reads, so the light embed does not fetch the rest
// (internal #429; `deepFacts` since spec 0075 task 6, the tag's deep-sky words). en.later.js imports
// it; a module may import either for these.
const factsKeys = new Set([...readFileSync(join(JS, 'copy/en.facts.js'), 'utf8').matchAll(/^  (\w+): \{/gm)].map((m) => m[1]));
// `truth` (internal spec 0076 W1-c): the card's row "How we know", whose label and hint ui/cardfacts.js prints.
check(factsKeys.size === 6 && ['klass', 'cls', 'unplaced', 'earthEvent', 'deepFacts', 'truth'].every((k) => factsKeys.has(k)), `copy/en.facts.js holds exactly klass, cls, unplaced, earthEvent, deepFacts and truth (has ${[...factsKeys]})`);
check(/import '\.\/en\.facts\.js';/.test(laterText), 'copy/en.later.js imports copy/en.facts.js');
const importsFacts = /import\s+'(?:\.\.?\/)+(?:copy\/)?en\.facts\.js';/;
const readsAll = new RegExp(`COPY\\.(${laterKeys.join('|')})\\b`, 'g');
let readers = 0;
for (const path of walk(JS)) {
  if (path.includes(`${join(JS, 'copy')}`)) continue;
  // Code only: a comment may name a section without reading it.
  const code = readFileSync(path, 'utf8').split('\n').filter((l) => !/^\s*(\/\/|\*|\/\*)/.test(l)).join('\n');
  const hit = reads.exec(code);
  if (!hit) continue;
  readers += 1;
  // A section in copy/en.facts.js may come from either file; any other needs en.later.js.
  const needLater = [...code.matchAll(readsAll)].map((m) => m[1]).filter((k) => !factsKeys.has(k));
  check(needLater.length ? importsLater.test(code) : importsLater.test(code) || importsFacts.test(code), `${rel(path)} reads COPY.${needLater[0] || hit[1]}, which is in copy/en.later.js${needLater.length ? '' : ' or en.facts.js'}, and does not import that file: the section is undefined until something else happens to load it`);
  check(!boot.has(rel(path)), `${rel(path)} is in the boot graph and reads COPY.${hit[1]} from copy/en.later.js: move the section back to copy/en.js`);
}
check(readers >= 20, `only ${readers} modules read a later section: the reader check is not seeing them`);
// And en.js itself reads none of them (ageInWords and the rest are called at boot).
const enCode = readFileSync(join(JS, 'copy/en.js'), 'utf8').split('\n').filter((l) => !/^\s*(\/\/|\*|\/\*)/.test(l)).join('\n');
check(!reads.test(enCode), 'copy/en.js reads a section that lives in copy/en.later.js');

// --- 3. the index --------------------------------------------------------------------------------
const { TOURS, TOUR_GROUPS } = await import(join(JS, 'data/tours.js'));
const index = await import(join(JS, 'data/tours-index.js'));
const { eventTypeOf } = await import(join(JS, 'ui/trippicker.js'));
check(JSON.stringify(index.TOUR_GROUPS) === JSON.stringify(TOUR_GROUPS), 'the index and the trips list the same groups');
check(index.TOURS_INDEX.length === TOURS.length, `the index has ${index.TOURS_INDEX.length} rows for ${TOURS.length} trips`);
TOURS.forEach((tour, i) => {
  const row = index.TOURS_INDEX[i] || {};
  check(row.id === tour.id, `index row ${i} is ${row.id}, the trip there is ${tour.id}`);
  for (const k of ['title', 'blurb', 'group', 'next', 'requires_observer', 'min_stops', 'estimate_ms']) {
    check(JSON.stringify(row[k]) === JSON.stringify(tour[k]), `${tour.id}: the index's ${k} is not the trip's`);
  }
  check(row.count === tour.stops.length, `${tour.id}: the index says ${row.count} stops, the trip has ${tour.stops.length}`);
  check(!('stops' in row), `${tour.id}: the index carries stops; it is the file that must not`);
  check(eventTypeOf(row) === eventTypeOf(tour), `${tour.id}: the index says its event is ${eventTypeOf(row)}, its stops say ${eventTypeOf(tour)}`);
});
const indexBytes = statSync(join(JS, 'data/tours-index.js')).size;
check(indexBytes < 16000, `data/tours-index.js is ${indexBytes} B: a row has grown past what a card needs`);

// --- 4. the trip's stand-in ----------------------------------------------------------------------
const { createTripGate } = await import(join(JS, 'ui/tripgate.js'));
const { idleTripState } = await import(join(JS, 'ui/tripstate.js'));
{
  let loads = 0;
  const heard = [];
  const realListeners = new Set();
  const realState = { ...idleTripState(), phase: 'intro', tourId: 'x' };
  const real = {
    start: (id) => Promise.resolve({ id, offerable: true }),
    plan: (id) => Promise.resolve({ id, offerable: true, count: 3 }),
    play: () => 'played', stop() {}, next() {}, back() {}, replay() {}, jumpTo: (n) => `jump ${n}`, pause() {}, resume() {},
    holdDwell() {}, dwellFraction: () => 0.5, currentRecordId: () => 'sat-1', dispose() {},
    setPacing: (mode) => { real.pacing = mode; },
    onChange: (fn) => { realListeners.add(fn); return () => realListeners.delete(fn); },
    tours: () => TOURS,
    state: realState,
  };
  const gate = createTripGate({}, () => { loads += 1; return Promise.resolve({ createTrip: () => real }); });
  check(gate.loaded === false && loads === 0, 'making the stand-in fetches nothing');
  check(gate.state.phase === 'idle' && gate.state.tourId === null, 'before the module, the state is idle');
  check(JSON.stringify(gate.state) === JSON.stringify(idleTripState()), 'and it is the literal ui/trip.js starts from');
  check(gate.tours() === index.TOURS_INDEX, 'before the module, tours() is the index');
  check(gate.currentRecordId() === null && gate.dwellFraction() === 0 && gate.play() === undefined, 'a call that means nothing with no trip running does nothing');
  check(loads === 0, 'and none of those fetched the module');
  const off = gate.onChange((st) => heard.push(st.phase));
  const dropped = gate.onChange(() => heard.push('dropped'));
  dropped();
  gate.setPacing('reader');
  const [a, b] = await Promise.all([gate.start('x'), gate.plan('x')]);
  check(loads === 1, `two callers at once made ${loads} imports`);
  check(a && a.id === 'x' && b && b.count === 3, 'start() and plan() answer with the module\'s own answers');
  check(gate.loaded === true && gate.state === realState && gate.tours() === TOURS, 'after the module, the state and the trips are its own');
  check(real.pacing === 'reader', 'a pacing asked for before the module is applied when it lands');
  for (const fn of realListeners) fn(realState);
  check(heard.join() === 'intro', `a listener registered before the module hears the trip, and one removed does not (heard: ${heard.join()})`);
  off();
  check(realListeners.size === 0, 'removing a listener removes it from the module');
  check(gate.play() === 'played' && gate.jumpTo(2) === 'jump 2' && gate.currentRecordId() === 'sat-1', 'calls are forwarded');
  // A module that cannot be fetched: start() answers null (the caller's "nothing started"), and the next call asks again.
  let tries = 0;
  const realWarn = console.warn;
  console.warn = () => {};
  const flaky = createTripGate({}, () => { tries += 1; return tries === 1 ? Promise.reject(new Error('offline')) : Promise.resolve({ createTrip: () => real }); });
  const first = await flaky.start('x');
  const second = await flaky.start('x');
  console.warn = realWarn;
  check(first === null && second && second.id === 'x' && tries === 2, 'a failed import answers null and is asked for again');
}
// The gate has every member the trip has.
{
  const src = readFileSync(join(JS, 'ui/trip.js'), 'utf8');
  const api = /\n  return \{\n([\s\S]*?)\n  \};\n\}\s*$/.exec(src);
  check(!!api, 'ui/trip.js ends with the object it returns (this test reads its members)');
  const members = api ? [...api[1].matchAll(/^\s{4}([A-Za-z_]\w*)\b/gm)].map((m) => m[1]) : [];
  const gate = createTripGate({}, () => new Promise(() => {}));
  for (const name of members) check(name in gate, `ui/trip.js returns \`${name}\` and ui/tripgate.js has no such member`);
  check(/const state = idleTripState\(\);/.test(src), 'ui/trip.js starts from ui/tripstate.js idleTripState()');
}

// --- 5. the card's stand-in ----------------------------------------------------------------------
{
  const src = readFileSync(join(JS, 'ui/cardgate.js'), 'utf8');
  check(/import\('\.\/cards\.js'\)/.test(src) && !/^import\s/m.test(src), 'ui/cardgate.js imports nothing statically and the card dynamically');
  const main = readFileSync(join(JS, 'main.js'), 'utf8');
  check(/from '\.\/ui\/cardgate\.js'/.test(main) && !/from '\.\/ui\/cards\.js'/.test(main), 'main.js shows the card through ui/cardgate.js');
  check(/from '\.\/ui\/tripgate\.js'/.test(main) && !/from '\.\/ui\/trip\.js'/.test(main), 'main.js makes ctx.trip through ui/tripgate.js');
  // The keys hint does not bring the card (internal #415 item 5): on a connection that saves data the
  // warm-up does not run, and the hint used to fetch 188 kB of card for one icon function.
  const hint = new Set([...graph(join(JS, 'ui/keyhint.js'))].map(rel));
  check(!hint.has('js/ui/cards.js') && hint.has('js/ui/icons.js'), 'ui/keyhint.js draws its icons from ui/icons.js and does not import the card');
  check(!/from '\.\/cards\.js'/.test(readFileSync(join(JS, 'ui/tripframe.js'), 'utf8')), 'ui/tripframe.js takes its icons from ui/icons.js too');
  check(graph(join(JS, 'ui/icons.js')).size === 1, 'ui/icons.js imports nothing');
  // The warm-up is past the two seconds tests/test_first_visit_bytes.mjs waits after sr:layers-ready.
  const warm = /const WARM_MS = (\d+);/.exec(main);
  check(warm && Number(warm[1]) >= 3000, 'main.js warms the deferred modules at least 3 s after sr:layers-ready');
  // b200-s5-ci: begin -- three ways 2.0.0 put bytes back in the first visit without a static import (the release's CI, screens.yml):
  // a dynamic import at a boot module's top level runs at boot; a timer started before sr:layers-ready can fire inside it (and
  // write window.__srFirstVisitOver early, so the gate undercounts); an idle callback at sr:layers-ready comes at once.
  check(!/import\('\.\.\/data\/(geobuses|cubesats)\.js'\)/.test(readFileSync(join(JS, 'scene/realmodels.js'), 'utf8')), 'scene/realmodels.js fetches the bus and CubeSat tables itself (at boot): they come with scene/sourcedtables.js');
  check(/addEventListener\('sr:layers-ready', \(\) => afterFirstVisit\(WORLDLIGHTS_IMPORT_MS, \(\) => \{\s*starDeep\(\);/.test(main), 'main.js starts the deep-time stars\' timer at sr:layers-ready, not at boot');
  check(/requestIdleCallback\(go[^\n]*\), PICTURE_DELAY_MS\);/.test(readFileSync(join(JS, 'ui/explore.js'), 'utf8')), 'ui/explore.js waits PICTURE_DELAY_MS after sr:layers-ready before the moments shelf');
  // b200-s5-ci: end
}

// 7. THE TAG'S MODULE (ui/cardfacts.js, what the light embed loads for its tag lines) reaches
//    copy/en.facts.js and not copy/en.later.js (internal #429: 45 kB for four sections).
{
  const facts = new Set([...graph(join(JS, 'ui/cardfacts.js'))].map(rel));
  check(facts.has('js/copy/en.facts.js') && !facts.has('js/copy/en.later.js'), 'ui/cardfacts.js imports copy/en.facts.js and not copy/en.later.js');
}

// 6. THE FONTS the first screen always draws with are preloaded, not found by the stylesheet at
//    66 to 529 ms (internal #533): the four files tests/test_first_visit_bytes.mjs counts.
{
  const html = readFileSync(join(SITE, 'index.html'), 'utf8');
  for (const f of ['inter-400-latin', 'inter-600-latin', 'barlow-semi-condensed-600-latin', 'jetbrains-mono-400-latin']) {
    check(new RegExp(`<link rel="preload" href="fonts/${f}\\.woff2" as="font" type="font/woff2" crossorigin>`).test(html), `index.html preloads fonts/${f}.woff2`);
  }
  check(!/rel="preload"[^>]*cyrillic/.test(html), 'and preloads no Cyrillic face');
}

if (problems.length) {
  for (const p of problems) console.error(`::error::${p}`);
  process.exit(1);
}
console.log(`boot diet ok: ${Object.keys(DEFERRED).length} deferred modules are out of the ${boot.size}-module boot graph, ${readers} modules import the ${laterKeys.length} later sections of the copy they read, the index matches ${TOURS.length} trips, and the stand-ins hold`);
