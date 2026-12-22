// Real geometry for the objects people actually look for.
//
// NASA publishes glTF binaries of its own spacecraft, in the public domain. Ten of them are small
// enough to be worth shipping (site/models/, 9 KB to 1.6 MB). This module loads one on demand and
// hands it to the hero layer.
//
// TWO DECISIONS WORTH STATING, BECAUSE BOTH COULD REASONABLY HAVE GONE THE OTHER WAY
//
// 1. THE GEOMETRY IS REAL; THE SHADING IS NOT. Every loaded mesh gets this project's toon material
//    -- the same three-step ramp and rim light the procedural models use -- rather than the
//    photoreal materials NASA shipped. That is the brief: cartoon objects on a realistic setting.
//    What changes is the SILHOUETTE, which is the half that carries recognition: a real Hubble is
//    a tube with a door and a real Voyager is a dish with a boom, and no amount of shading makes a
//    procedural box read as either. Pass `keepMaterials: true` to opt out.
//
//    THE COLOURS ARE REAL TOO, SINCE 2026-10-05, AND THEY ARE FLAT. Shading and colour are two
//    things, and only the first was ever the brief. Painting a whole spacecraft in its class
//    colour is what made the Apollo lunar module salmon and Voyager lavender (issues #265, #386,
//    #418): the gold foil, the white dish and the black blankets ARE the recognition up close, as
//    much as the outline is. So a file now ships a flat colour per part, baked from NASA's own
//    materials and textures by scripts/bake-own-colours.mjs, and each goes through the same toon
//    ramp, the same rim and the same planet-shine as everything else on screen. ONE LOOK: flat
//    tones, three steps of light, no photographs, no normal maps, no metalness -- a real model
//    and a procedural one beside it are drawn by the same hand. The class colour is now only what
//    a file with no colours of its own falls back to (colourRoute, below).
//
// 0077 W2-pbr: begin
//    AND SINCE RELEASE 1.3.0 THE SHADING IS REAL TOO, WHERE THE FILE CARRIES IT (internal #967). A file
//    whose parts are named for their surfaces and painted in their own colours is drawn in physically
//    based materials (scene/pbr.js: metal, roughness, crinkled foil, cells under glass) on a device of
//    tier 1 and up; tier 0 and the frame-rate latch keep the toon ramp above. The flat ramp turned
//    crinkled gold blanket and white cloth into the same flat tone, and a craft built with every
//    feature of its photographs (SLIM, public #1134) still read as a yellow box. `look: toon` on a
//    registry row keeps a file on the ramp; the procedural shapes are drawings and stay on it.
// 0077 W2-pbr: end
//
// 2. NOTHING BLOCKS. A hero appears as procedural geometry immediately and upgrades in place when
//    its file arrives. A visitor on a slow connection sees a satellite now and a better satellite
//    a second later, rather than an empty orbit and a spinner. A file that fails to load is simply
//    never upgraded, and the card is unaffected -- the model is a drawing, never the data.

import * as THREE from '../../vendor/three.module.min.js';
// THE LOADER IS NOT IN THE BOOT GRAPH (2026-10-06, internal #405). This file is imported at boot for
// its TABLE: the card, the labels and the hero layer all ask realModelFor() which drawing a record
// gets. The glTF loader, its geometry helpers and the meshopt decoder (190 kB together) and
// scene/models.js (155 kB, for toonMaterial) are needed only when a FILE is actually fetched, so
// loadRealModel() imports them then (loadKit, below). MEASURED that day: a first visit fetched all
// of it and loaded no model.
let kit = null;
let kitAsked = null;
function loadKit() {
  if (!kitAsked) {
    kitAsked = Promise.all([
      import('../../vendor/GLTFLoader.js'),
      import('../../vendor/meshopt_decoder.module.js'),
      import('./models.js'),
      // 0077 W2-pbr: begin
      // The physically based look (scene/pbr.js) and the registry's `look:` per file, with the loader:
      // nothing of either is wanted until a file is.
      import('./pbr.js'),
      import('../data/modellooks.js'),
      // 2026-11-16: and each file's own axes with the law it is flown by, where its row states them (registry/models.yaml `attitude:`).
      import('../data/modelframes.js'),
    ]).then(([g, m, models, pbr, looks, frames]) => {
      kit = { GLTFLoader: g.GLTFLoader, MeshoptDecoder: m.MeshoptDecoder, toonMaterial: models.toonMaterial, pbr, looks: looks.MODEL_LOOKS || {}, frames: frames.MODEL_FRAMES || {}, frameQuat: models.frameQuat };
      // 0077 W2-pbr: end
      return kit;
    }).catch((err) => { kitAsked = null; throw err; });
  }
  return kitAsked;
}
import { CLASS_COLOURS } from './glyphatlas.js';
import { isGeostationary } from '../data/parsers.js';
import { ROCKET_BY_ID } from '../data/rocketmatch.js';
import { debrisPieceFor } from '../data/debrispieces.js'; // D1 (debris): a fragment drawn as one kind of piece its parent would leave
import { smallBodyFor } from '../data/smallbodies.js'; // A1: an asteroid or a minor moon with no shape of its own
import { DWARF_IDS } from './dwarfids.js'; // a far dwarf with its own measured look keeps it (dwarfs.js stays out of the boot graph)
import { hides } from '../data/safe.js';
// b200-m2-buses: begin
// b200-m2-buses: end

const BASE = new URL('../../models/', import.meta.url);
const TEXTURES = new URL('../../textures/', import.meta.url);

/**
 * Which record gets which file. Keyed by the identifier that is stable for that object:
 * a NORAD number for anything in Earth orbit, a JPL Horizons id for anything beyond it.
 * A key that is not here simply keeps its procedural model, which is the normal case.
 */
/**
 * FIVE OF THESE SHAPES REACH NOTHING, measured 2026-09-12 by scripts/check-model-reach.py.
 *
 * scripts/check-model-ids.sh answers "does this id point at the object the row NAMES?" -- the check
 * against drawing the wrong spacecraft. It cannot answer the other half: "does anything the app
 * draws match this row at all?" Nobody had asked, and for five shipped models the answer is no:
 *
 *     poes.glb      221 kB   NOAA 15, 18 and 19 left CelesTrak's `active` group
 *     icon.glb      244 kB   ICON was decommissioned in 2022
 *     calipso.glb   267 kB   CALIPSO ended in 2023
 *     cloudsat.glb  206 kB   CloudSat ended in 2023
 *     dscovr.glb     96 kB   DSCOVR sits at L1 and is in none of the three groups
 *
 * registry/sources.yaml fetches exactly three files -- GROUP=active, GROUP=visual, GROUP=stations
 * -- so an object CelesTrak knows about and does not put in one of them is an object this app never
 * sees. All five mappings are CORRECT: the ids and names are right and check-model-ids.sh passes on
 * every one. They are dormant, not wrong, and deleting them would mean re-deriving them the day an
 * object comes back. What the zero means is that these files are not doing what their rows claim
 * TODAY, and the tree should be able to say that out loud rather than assume otherwise.
 *
 * Run `scripts/check-model-reach.py --names` before adding a mapping. Its other half is that it
 * prints every object a name key catches, which is how ELARASAT MMS-1 was found wearing NASA's
 * Magnetospheric Multiscale: a wrong object is invisible for exactly as long as nobody prints the
 * list.
 */
/**
 * The geostationary bus, reached two ways and defined once. See `byLayer` below for why this model
 * is the highest-value entry in the file, and `isGeostationary` in data/parsers.js for why the
 * layer is no longer what decides it.
 *
 * THE NAME SAYS WHAT THE ORBIT KNOWS, AND NO MORE. It used to say "a communications satellite",
 * and the card prints it as "drawn as a communications satellite -- the kind of thing". But an
 * orbit tells you a satellite is geostationary; it does not tell you what the satellite is FOR.
 * Of the 400 objects this entry reaches on 2026-09-12, sixteen are weather satellites (Himawari,
 * Fengyun, Elektro-L, INSAT-3D, GEO-KOMPSAT-2), four are Earth-observation (Gaofen-4, Gaofen-13,
 * Yaogan-41), and about thirty are classified -- USA 270 and 271 are GSSAP, which watch other
 * satellites. The layer's own sentence already said "a ring of television and weather
 * satellites"; the model's name contradicted it. The kind is now the kind the evidence supports.
 *
 * The shape still carries a comms payload's dishes, which is the "not this exact one" half. It is
 * wrong in SILHOUETTE for exactly two of the 400: Fengyun 2G and 2H are spin-stabilised drums.
 */
// A FILE A BLOCK since batch six (2026-10-13; public #985). The gate is the same launch-year gate,
// with one more step: the Block IIR and IIR-M craft (Lockheed Martin, one bus) had no shape of their
// own and wore the family box; they wear gps-iir.glb now. THE YEARS, read on 2026-10-13 in the
// Cabinet Office of Japan's list of positioning satellites (qzss.go.jp/en/technical/satellites/,
// which gives every GPS craft's block and launch day: `GPS 2R-2 1997/7/23` ... `GPS 2R-21M
// 2009/8/17`, `GPS 2F-1 2010/5/28` ... `GPS 2F-12 2016/2/5`, `GPS 3-1 2018/12/23` onward):
//     1997 to 2009   IIR and IIR-M   gps-iir.glb   18 records in the live saved data that day
//     2010 to 2016   IIF             gps-iif.glb   12
//     2018 onward    III             gps-iii.glb   10
// 1997 IS THE ONE YEAR TWO BLOCKS FLEW: the last Block IIA (a Rockwell bus, a different shape) went
// up that November and the first IIR that July. The IIR of 1997 is `NAVSTAR 43`, so in that year
// the name decides too, and a IIA that came back into the catalogue would keep the family box.
// No GPS craft was launched in 2017. A record with no year keeps the family box.
// GPS IIIF (not yet flying) is a changed craft on the same bus; when the first is catalogued its
// year will pass this gate, and the row's `generic` is what keeps the card honest until it is drawn.
// Each answer carries its own `made` and `axes`: the family box has neither.
const GPS_FILE = { made: 'dimensions', axes: 'app' };
const W3B = { colour: 'satellite', made: 'dimensions', axes: 'app' }; // 0077 W3-b
const R14M4 = { colour: 'satellite', made: 'dimensions', axes: 'app' }; // 0078 r14-m4
// 0078 r14-m5: begin
// One shared entry a file (the routes below are one number each): the commercial Earth imagers, built from dimensions.
const R14_WV3 = { ...W3B, file: 'worldview-3.glb', name: 'WorldView-3' };
const R14_BSK = { ...W3B, file: 'blacksky-gen2.glb', name: 'BlackSky Global' };
const R14_SAT = { ...W3B, file: 'satellogic-newsat.glb', name: 'Satellogic NewSat' };
const R14_PEL = { ...W3B, file: 'planet-pelican.glb', name: 'Planet Pelican' };
const R14_HAWK = { ...W3B, file: 'hawkeye360-block1.glb', name: 'HawkEye 360 Pathfinder' };
const R14_GHG = { ...W3B, file: 'ghgsat-c.glb', name: 'GHGSat-C' };
const R14_GF1 = { ...W3B, file: 'gaofen-1.glb', name: 'Gaofen-1' };
const R178_SPOT = { colour: 'satellite', made: 'dimensions', axes: 'app', file: 'spot67.glb', name: 'SPOT 6 / SPOT 7' };
const R178_SKY = { ...W3B, file: 'skysat.glb', name: 'SkySat' }; // release 1.7.8 craft part B (public #975): SkySat C series
// 0078 r14-m5: end
function gpsBlock(record) {
  const year = record && record.meta ? record.meta.launchYear : null;
  if (!Number.isFinite(year)) return {};
  if (year >= 2018) return { build: 'navigation-gps-iii', file: 'gps-iii.glb', name: 'a GPS III navigation satellite', ...GPS_FILE };
  if (year >= 2010 && year <= 2016) return { build: 'navigation-gps-iif', file: 'gps-iif.glb', name: 'a GPS Block IIF navigation satellite', ...GPS_FILE };
  const first = year === 1997 && /\bnavstar 43\b/i.test(String(record.name));
  if ((year >= 1998 && year <= 2009) || first) return { file: 'gps-iir.glb', name: 'a GPS Block IIR navigation satellite', ...GPS_FILE };
  return {};
}

const GEO_BUS = { file: 'bus-ssl1300.glb', colour: 'satellite', name: 'a geostationary satellite', generic: true };

// b200-m2-buses: begin
// WHICH BUS A GEOSTATIONARY SATELLITE FLIES (release 2.0.0; forge #117). GEO_BUS above is the stand-in for a geostationary satellite whose bus nobody has named. A satellite whose bus a source
// names (registry/geo-buses.yaml cites each: Wikidata's `spacecraft bus`, the Wikipedia infobox, Gunter's Space Page, McDowell's GCAT; mirrored into data/geobuses.js by
// scripts/gen_geo_buses_js.py) is routed by CATALOGUE NUMBER, never by name (INTELSAT, ASTRA, JCSAT and GALAXY each fly several makers' buses):
//   - an SSL-1300 wears NASA's own SSL-1300 model, `generic` (a class's shape) and with no `made`: it is the right bus, not a stand-in;
//   - every other sourced bus KEEPS THE STAND-IN, and the entry carries `sourcedBus: { name, by }` so that the card says which bus it is and whose word that is
//     ("Bus: Eurostar E3000 (GCAT). Drawn with a stand-in bus."). Eight families were built in tools/bus-builder and HELD (registry/geo-buses.yaml `note`): side by side with the
//     makers' renders they were one template recoloured, and a family needs clean-room drawings or flight photographs before it replaces the stand-in.
const GEO_SSL1300 = { file: 'bus-ssl1300.glb', colour: 'satellite', name: 'an SSL-1300 satellite', generic: true };
const GEO_SOURCE_NAMES = { gcat: 'GCAT', gunter: 'Gunter\u2019s Space Page', wikipedia: 'Wikipedia', wikidata: 'Wikidata' };
const GEO_BUS_OF = new Map(); // filled by fillSourcedTables below
// CUBESATS (forge #118): a catalogued CubeSat is drawn as the form factor McDowell's GCAT names for it (registry/cubesats.yaml, mirrored into data/cubesats.js by
// scripts/gen_cubesats_js.py), at the CubeSat Design Specification's own size (tools/cubesat-builder/cube.py), with two deployed wings where GCAT's `Shape` says two panels.
// `generic`: it is the FORM, not that satellite's own parts, and the card says so. A number GCAT does not name keeps whatever it wore before. `build` is the procedural shape drawn while
// the file is on its way (the nearest of the three builders in scene/models.js: a 12U borrows the 6U).
const CUBE_FAMILY = { colour: 'satellite', generic: true, made: 'dimensions', axes: 'app' };
const CUBESATS = {
  '1u': { ...CUBE_FAMILY, build: 'cubesat-1u', file: 'cubesat-1u.glb', name: 'a standard 1U CubeSat form' },
  '2u': { ...CUBE_FAMILY, build: 'cubesat-2u', file: 'cubesat-2u.glb', name: 'a standard 2U CubeSat form' },
  '3u': { ...CUBE_FAMILY, build: 'cubesat', file: 'cubesat-3u.glb', name: 'a standard 3U CubeSat form' },
  '3u-wings': { ...CUBE_FAMILY, build: 'cubesat', file: 'cubesat-3u-wings.glb', name: 'a standard 3U CubeSat form with two deployed panels' },
  '6u': { ...CUBE_FAMILY, build: 'cubesat-6u', file: 'cubesat-6u.glb', name: 'a standard 6U CubeSat form' },
  '6u-wings': { ...CUBE_FAMILY, build: 'cubesat-6u', file: 'cubesat-6u-wings.glb', name: 'a standard 6U CubeSat form with two deployed panels' },
  '12u': { ...CUBE_FAMILY, build: 'cubesat-6u', file: 'cubesat-12u.glb', name: 'a standard 12U CubeSat form' },
  '12u-wings': { ...CUBE_FAMILY, build: 'cubesat-6u', file: 'cubesat-12u-wings.glb', name: 'a standard 12U CubeSat form with two deployed panels' },
};
const CUBESAT_OF = new Map(); // filled by fillSourcedTables below
// THE TWO TABLES LOAD AFTER THE BOOT GRAPH (release 2.0.0): data/geobuses.js and data/cubesats.js are about 7 kB of catalogue numbers, and the deployed boot graph has a
// byte budget (registry/budgets.yaml deployed_boot_js_bytes, scripts/check_built_tree.mjs). Until they are in, a sourced CubeSat or bus falls through to the routes below,
// exactly as an unsourced one does.
// b200-s5-ci: begin -- AND AFTER THE FIRST VISIT. A dynamic import here, at this module's top level, ran at boot: 8.8 kB and two requests inside the first visit
// (registry/budgets.yaml first_visit_bytes), for a card or a model shape that no first screen shows. The tables now come with the two modules that read them:
// scene/sourcedtables.js imports both statically and fills them, and ui/cards.js (the card) and scene/models.js (the shapes a hero is built from) import it, so neither
// a card nor a hero is ever drawn before they are in. Node callers that need the sourced routes (tests) import scene/sourcedtables.js first.
/** Fill the bus and CubeSat routes from the modules data/geobuses.js and data/cubesats.js. A second call changes nothing. */
export function fillSourcedTables(geo, cube) {
  for (const [key, list] of Object.entries(geo.GEO_BUS_NORADS)) {
    const [bus, source] = key.split(':');
    // b200-m4-buses: begin -- a family drawn by a file of ours (data/geobuses.js GEO_BUS_DRAWN: E3000, 702HP/MP, 702SP, A2100AX, Spacebus 4000B, GEOStar-2, DFH-4, I-3K, I-2K) wears it as
    // the kind of thing, with its `made` (the card: built from the maker's renders, or from dimensions and pictures), at the app's axes; the route is also put in REAL_MODELS.geoBus, where the registry tests look. Its `stand_in` rows keep the stand-in above.
    const entry = source ? { ...GEO_BUS, sourcedBus: { name: geo.GEO_BUS_LABELS[bus], by: GEO_SOURCE_NAMES[source] } } : REAL_MODELS.geoBus[bus] || (REAL_MODELS.geoBus[bus] = { ...GEO_SSL1300, axes: 'app', ...geo.GEO_BUS_DRAWN[bus] });
    // b200-m4-buses: end
    for (const n of list) GEO_BUS_OF.set(n, entry);
  }
  for (const [form, list] of Object.entries(cube.CUBESAT_NORADS)) for (const n of list) CUBESAT_OF.set(n, CUBESATS[form]);
}
// b200-s5-ci: end
// models/cn-gov: begin -- THE FAMILIES ROUTED BY CATALOGUE NUMBER (data/familyroutes.js). The table is fetched by wantFamilyRoutes(), which the
// first hero that has no file of its own (scene/heroes.js) and the first card (ui/cards.js) call, never the boot and never the idle warm-up:
// the first-visit and first-minute byte budgets (registry/budgets.yaml) have no room for routes a visitor may never look at. Until it is
// here such a number has no family route, and the shape or card it had shows; then the file swaps in. Node callers (tests, tools) have it
// with scene/sourcedtables.js. A family is [id, card name, made, generic, numbers]: the file is `${id}.glb`, the numbers ascending, each
// the step from the one before in base 36, space-separated. A number realmodels.js routes itself keeps its own route.
let familyAsked = null;
let familyIn = false;
export const familyRoutesIn = () => familyIn;
export function unpackNorads(packed) {
  let n = 0;
  return packed.split(' ').map((step) => (n += parseInt(step, 36)));
}
export function fillFamilyRoutes(table) {
  for (const [id, name, made, generic, packed] of table.FAMILIES) {
    const entry = { colour: 'satellite', axes: 'app', file: `${id}.glb`, name, made };
    if (generic) entry.generic = true;
    for (const n of unpackNorads(packed)) if (!Object.prototype.hasOwnProperty.call(REAL_MODELS.norad, n)) REAL_MODELS.norad[n] = entry;
  }
  familyIn = true;
}
export function wantFamilyRoutes() {
  return familyAsked || (familyAsked = import('../data/familyroutes.js').then(fillFamilyRoutes).catch((e) => {
    familyAsked = null;
    console.warn('the family routes did not load', e && e.message);
  }));
}
// models/cn-gov: end
/** The sourced CubeSat entry for a record, for the name routes below (Flock, Lemur, Starling) to prefer over their 3U build, or {} to leave them as they were. */
const cubeResolve = (record) => {
  const meta = record && record.meta ? record.meta : {};
  const n = Number(meta.noradId ?? meta.catalogueNumber);
  return CUBESAT_OF.get(n) || {};
};
// b200-m2-buses: end
// b200-m3-mid: begin
// What every Kinéis and every QPS-SAR route below shares (the `norad:` table keeps `file:` on each line, which scripts/check-model-reach.py reads as text); spread, so that 37 routes
// do not each carry the same four fields into the boot graph (registry/budgets.yaml deployed_boot_js_bytes).
const KINEIS = { colour: 'satellite', name: 'Kinéis', made: 'dimensions', axes: 'app' };
const QPS_SAR = { colour: 'satellite', name: 'QPS-SAR', made: 'dimensions', axes: 'app' };
// b200-m3-mid: end
// models-families-1: begin
// What the routes of the families' first pass share (forge #174): spread, as the m3-mid block above does, to keep the boot graph small.
const HAWK360 = { colour: 'satellite', name: 'HawkEye 360 (DEFIANT bus)', made: 'dimensions', axes: 'app' };
const GRUS1 = { colour: 'satellite', name: 'GRUS-1', made: 'dimensions', axes: 'app' };
const GRUS3 = { colour: 'satellite', name: 'GRUS-3', made: 'dimensions', axes: 'app' };
const OG2 = { colour: 'satellite', name: 'ORBCOMM OG2', made: 'dimensions', axes: 'app' };
// models-families-1: end
// models-megacon-3: begin
// Guowang's launches by maker (Gunter's Space Page, hwd-01/-04/-07.htm, read 2026-12-21: Type 1 CAST, Type 2 SECM, Type 3 Galaxy Space):
// [COSPAR launch, first and last catalogue number of its HULIANWANG DIGUI craft on 2026-12-21, maker]. A launch not in this list wears
// no file: which maker built it is not known here, and a guess would put one maker's shape on another's craft.
const GUOWANG_LAUNCHES = [['2024-240', 62323, 62332, 'c'], ['2025-030', 62971, 62979, 'c'], ['2025-086', 63687, 63696, 'c'], ['2025-121', 64283, 64287, 's'], ['2025-159', 64956, 64960, 'c'], ['2025-162', 65043, 65051, 's'], ['2025-168', 65106, 65114, 'g'], ['2025-174', 65164, 65173, 'c'], ['2025-178', 65228, 65232, 'c'], ['2025-187', 65305, 65313, 's'], ['2025-220', 65817, 65821, 's'], ['2025-231', 65995, 66003, 'c'], ['2025-258', 66412, 66420, 's'], ['2025-285', 66915, 66923, 'c'], ['2025-287', 66953, 66957, 'c'], ['2025-295', 67059, 67067, 's'], ['2025-311', 67236, 67244, 'c'], ['2026-007', 67435, 67443, 'c'], ['2026-013', 67522, 67530, 'g'], ['2026-047', 68129, 68137, 'c'], ['2026-076', 68656, 68660, 's'], ['2026-137', 69572, 69580, 'g'], ['2026-176', 100203, 100211, 'c'], ['2026-187', 100356, 100364, 'g'], ['2026-213', 100714, 100722, 'g'], ['2026-221', 100791, 100799, 'c'], ['2026-230', 100973, 100981, 'g'], ['2026-243', 101185, 101193, 'c'], ['2026-253', 101320, 101328, 'g'], ['2026-260', 101416, 101424, 'c'], ['2026-284', 101668, 101676, 'g']];
const GUOWANG_FILE = { c: { file: 'guowang-cast.glb', name: 'a Guowang satellite of CAST’s kind' }, s: { file: 'guowang-secm.glb', name: 'a Guowang satellite of SECM’s kind' }, g: { file: 'guowang-galaxy.glb', name: 'a Guowang satellite of Galaxy Space’s kind' } };
const guowangResolve = (record) => {
  const meta = (record && record.meta) || {};
  const intl = String(meta.intlDesignator || '').slice(0, 8);
  const norad = Number(meta.noradId ?? meta.catalogueNumber);
  const row = GUOWANG_LAUNCHES.find((r) => r[0] === intl) || GUOWANG_LAUNCHES.find((r) => norad >= r[1] && norad <= r[2]);
  if (!row) return { file: undefined, name: undefined, generic: undefined };
  return GUOWANG_FILE[row[3]];
};
// models-megacon-3: end

// 0078 r14-m2: begin
// Six communications craft by catalogue number (public #1121 to #1123, #1154 to #1156), written compactly because `realmodels.js` is read at boot and every route is the same six
// fields: the catalogue name is `cat` + the suffix, as CelesTrak calls the number (the test lists them one by one), and the card says `name` + the suffix.
const R14M2 = (file, cat, name, rows) => Object.fromEntries(rows.map(([n, s]) => [n, { file, colour: 'satellite', name: name + s, catalogue: cat + s, made: 'dimensions', axes: 'app' }]));
// 0078 r14-m2: end
// models-families-2: begin
// What the routes of the families' second pass share (forge #174), spread to keep the boot graph small.
const OG1 = { colour: 'satellite', name: 'ORBCOMM OG1', made: 'dimensions', axes: 'app' };
const ION = { colour: 'satellite', name: 'ION Satellite Carrier', made: 'dimensions', axes: 'app' };
const CENTI1 = { colour: 'satellite', name: 'CentiSpace-1 (test satellite)', made: 'dimensions', axes: 'app' };
const CENTI2 = { colour: 'satellite', name: 'CentiSpace', made: 'dimensions', axes: 'app' };
const TIANQI = { colour: 'satellite', name: 'Tianqi (50 kg series)', made: 'dimensions', axes: 'app' };
const SHIPIN = { colour: 'satellite', name: 'Jilin-1 Shipin', made: 'dimensions', axes: 'app' };
// models-families-2: end
// 0078 r14-m3: begin
// RELEASE 1.4.0, STAGE M3 (public #1095 to #1100, #1111, #1120): the routes of WGS, AEHF, MUOS, SBIRS GEO, AMSAT-OSCAR 7 and SWAS, BY NUMBER, with
// the name CelesTrak gives each. The military shapes are drawn ONLY from pictures and numbers the US Air Force, Space Force and Navy and the makers
// released (the rows `wgs`, `aehf`, `muos`, `sbirs-geo` in registry/models.yaml say so, and what is ours); each is `made: 'dimensions'`, so the card says
// so, and none is `generic`. `axes: 'app'`: Earth deck or sensor head on +Z, wings along X, cells on +Y. SWAS is NASA's OWN model, so no `made`.
// NOT BUILT, issues left open: Milstar (#1120) and DMSP Block 5D-3 (#1095), for want of a clear public photograph. Written as data, not as 29 object
// literals, because this file is in the boot graph and every byte of it is a byte of the first visit.
const M3_ROUTES = {};
for (const [file, name, made, pre, rows] of [
  ['wgs.glb', 'WGS (Wideband Global SATCOM)', 'dimensions', 'WGS ', [[32258, 'F1 (USA 195)'], [34713, 'F2 (USA 204)'], [36108, 'F3 (USA 211)'], [38070, 'F4 (USA 233)'], [39168, 'F5 (USA 243)'], [39222, 'F6 (USA 244)'], [40746, 'F7 (USA 263)'], [41879, 'F8 (USA 272)'], [42075, 'F9 (USA 275)'], [44071, '10 (USA 291)']]],
  ['aehf.glb', 'AEHF (Advanced Extremely High Frequency)', 'dimensions', 'AEHF-', [[36868, '1 (USA 214)'], [38254, '2 (USA 235)'], [39256, '3 (USA 246)'], [43651, '4 (USA 288)'], [44481, '5 (USA 292)'], [45465, '6 (USA 298)']]],
  ['muos.glb', 'MUOS (Mobile User Objective System)', 'dimensions', 'MUOS-', [[38093, '1'], [39206, '2'], [40374, '3'], [40887, '4'], [41622, '5']]],
  ['sbirs-geo.glb', 'SBIRS GEO (Space-Based Infrared System)', 'dimensions', 'SBIRS GEO-', [[37481, '1 (USA 230)'], [39120, '2 (USA 241)'], [41937, '4 (USA 273)'], [43162, '3 (USA 282)'], [48618, '5 (USA 315)'], [53355, '6 (USA 336)']]],
  ['ao-7.glb', 'AMSAT-OSCAR 7', 'dimensions', 'OSCAR ', [[7530, '7 (AO-7)']]],
  ['swas.glb', 'SWAS (Submillimeter Wave Astronomy Satellite)', '', '', [[25560, 'SWAS']]],
]) for (const [n, c] of rows) M3_ROUTES[n] = { file, colour: 'satellite', name, catalogue: pre + c, ...(made && { made }), axes: 'app' };
// 0078 r14-m3: end
export const REAL_MODELS = {
  // b200-m2-buses: begin -- the two tables of sourced families (scene/realmodels.js GEO_BUSES and CUBESATS above), listed here so that every file has a route that the registry
  // tests (tests/test_real_models.mjs) and scripts/check-model-reach.py can see; realModelFor() reads them through GEO_BUS_OF and CUBESAT_OF, by catalogue number, never by name.
  geoBus: { 'ssl-1300': GEO_SSL1300 },
  cubeForm: CUBESATS,
  // b200-m2-buses: end
  /**
   * By catalogue number. `catalogue` is the name CelesTrak returns for that number and is not
   * decoration: `scripts/check-model-ids.sh` fetches each one and fails if the live name does not
   * match, which is the check that should have existed before this map shipped.
   *
   * TWO OF THESE WERE WRONG IN PRODUCTION, and the way they were wrong is the point. 27424 was
   * mapped to Chandra; 27424 is AQUA, and Chandra is 25867. 39174 was mapped to Landsat 8; 39174
   * is a BREEZE-M DEBRIS TANK, and Landsat 8 is 39084. So the app drew a space telescope on an
   * Earth-observing satellite and a Landsat on a piece of debris -- confidently, with nothing on
   * screen saying so. The `named:` route has a class gate for exactly this reason; an id was
   * assumed not to need one because an id is exact. The id was exact. It was also wrong.
   */
  norad: {
    // b200-m3-mid: begin
    // FAMILIES THAT HAVE A MODEL OF THEIR OWN IN BATCH m3-mid (release 2.0.0; forge #174, #128), BY CATALOGUE NUMBER with the name CelesTrak gives each, never by name word: a name is how a
    // constellation is called and says nothing of which launch's hardware it is. Written out one number a line (not through a helper) so that scripts/check-model-reach.py, which reads this table
    // as text, sees every route. Each file is built in code by this project from published sizes and photographs that were looked at only (tools/nanosat-builder; the rows in
    // registry/models.yaml say what is cited and what is ours); `generic` is off: each is that craft's own design. A family that was looked at and held keeps what it wore (see the changelog).
    // Kinéis: the 25 nanosatellites of the five launches (2024-114, 2024-172, 2024-219, 2025-028, 2025-056), all of one Hemeria design
    60079: { file: 'kineis.glb', ...KINEIS, catalogue: 'KINEIS-1B' }, // 2024-114A
    60081: { file: 'kineis.glb', ...KINEIS, catalogue: 'KINEIS-1C' }, // 2024-114C
    60082: { file: 'kineis.glb', ...KINEIS, catalogue: 'KINEIS-1D' }, // 2024-114D
    60083: { file: 'kineis.glb', ...KINEIS, catalogue: 'KINEIS-1E' }, // 2024-114E
    60084: { file: 'kineis.glb', ...KINEIS, catalogue: 'KINEIS-1A' }, // 2024-114F
    61220: { file: 'kineis.glb', ...KINEIS, catalogue: 'KINEIS-3C' }, // 2024-172A
    61221: { file: 'kineis.glb', ...KINEIS, catalogue: 'KINEIS-3D' }, // 2024-172B
    61222: { file: 'kineis.glb', ...KINEIS, catalogue: 'KINEIS-3E' }, // 2024-172C
    61223: { file: 'kineis.glb', ...KINEIS, catalogue: 'KINEIS-3A' }, // 2024-172D
    61224: { file: 'kineis.glb', ...KINEIS, catalogue: 'KINEIS-3B' }, // 2024-172E
    62081: { file: 'kineis.glb', ...KINEIS, catalogue: 'KINEIS-5C' }, // 2024-219A
    62082: { file: 'kineis.glb', ...KINEIS, catalogue: 'KINEIS-5D' }, // 2024-219B
    62083: { file: 'kineis.glb', ...KINEIS, catalogue: 'KINEIS-5E' }, // 2024-219C
    62084: { file: 'kineis.glb', ...KINEIS, catalogue: 'KINEIS-5A' }, // 2024-219D
    62085: { file: 'kineis.glb', ...KINEIS, catalogue: 'KINEIS-5B' }, // 2024-219E
    62929: { file: 'kineis.glb', ...KINEIS, catalogue: 'KINEIS-2C' }, // 2025-028B
    62930: { file: 'kineis.glb', ...KINEIS, catalogue: 'KINEIS-2D' }, // 2025-028C
    62931: { file: 'kineis.glb', ...KINEIS, catalogue: 'KINEIS-2E' }, // 2025-028D
    62932: { file: 'kineis.glb', ...KINEIS, catalogue: 'KINEIS-2A' }, // 2025-028E
    62934: { file: 'kineis.glb', ...KINEIS, catalogue: 'KINEIS-2B' }, // 2025-028G
    63300: { file: 'kineis.glb', ...KINEIS, catalogue: 'KINEIS-4E' }, // 2025-056A
    63301: { file: 'kineis.glb', ...KINEIS, catalogue: 'KINEIS-4C' }, // 2025-056B
    63302: { file: 'kineis.glb', ...KINEIS, catalogue: 'KINEIS-4D' }, // 2025-056C
    63303: { file: 'kineis.glb', ...KINEIS, catalogue: 'KINEIS-4A' }, // 2025-056D
    63304: { file: 'kineis.glb', ...KINEIS, catalogue: 'KINEIS-4B' }, // 2025-056E
    // QPS-SAR: units 5 and later, every one with the 3.6 m deployable mesh dish
    58578: { file: 'qps-sar.glb', ...QPS_SAR, catalogue: 'QPS-SAR-5 (TSUKUYOMI-I)' }, // 2023-196A
    59447: { file: 'qps-sar.glb', ...QPS_SAR, catalogue: 'QPS-SAR-7 (TSUKUYOMI-II)' }, // 2024-066F
    60542: { file: 'qps-sar.glb', ...QPS_SAR, catalogue: 'QPS-SAR-8 (AMATERU-IV)' }, // 2024-149CC
    63205: { file: 'qps-sar.glb', ...QPS_SAR, catalogue: 'QPS-SAR-9 (SUSANOO-I)' }, // 2025-050A
    64055: { file: 'qps-sar.glb', ...QPS_SAR, catalogue: 'QPS-SAR-10 (WADATSUMI-I)' }, // 2025-104A
    64340: { file: 'qps-sar.glb', ...QPS_SAR, catalogue: 'QPS-SAR-11 (YAMATSUMI-I)' }, // 2025-125A
    65116: { file: 'qps-sar.glb', ...QPS_SAR, catalogue: 'QPS-SAR-12 (KUSHINADA-I)' }, // 2025-169A
    66316: { file: 'qps-sar.glb', ...QPS_SAR, catalogue: 'QPS-SAR-14 (YACHIHOKO-I)' }, // 2025-252A
    67228: { file: 'qps-sar.glb', ...QPS_SAR, catalogue: 'QPS-SAR-15 (SUKUNAMI-I)' }, // 2025-307A
    100243: { file: 'qps-sar.glb', ...QPS_SAR, catalogue: 'QPS-SAR-13 (MIKURA-I)' }, // 2026-180A
    100401: { file: 'qps-sar.glb', ...QPS_SAR, catalogue: 'QPS-SAR-18 (SUSANOO-II)' }, // 2026-191A
    101257: { file: 'qps-sar.glb', ...QPS_SAR, catalogue: 'QPS-SAR-20 (WADATSUMI-II)' }, // 2026-247A
    101385: { file: 'qps-sar.glb', ...QPS_SAR, catalogue: 'QPS-SAR-19 (YAMATSUMI-II)' }, // 2026-258A
    // b200-m3-mid: end
    // models-families-1: begin
    // THE FAMILIES' FIRST PASS (forge #174), by catalogue number with CelesTrak's name, never by name word, one number a line for scripts/check-model-reach.py.
    // HawkEye 360 clusters 2 to 16, all on SFL's DEFIANT bus (the Pathfinder trio keeps hawkeye360-block1.glb, further down)
    47502: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-2C' }, // 2021-006CT
    47505: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-2A' }, // 2021-006CW
    47508: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-2B' }, // 2021-006CZ
    48931: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-3B' }, // 2021-059BE
    48948: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-3C' }, // 2021-059BX
    48957: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-3A' }, // 2021-059CG
    52754: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-5C' }, // 2022-057Y
    52756: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-5B' }, // 2022-057AA
    52757: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-5A' }, // 2022-057AB
    55324: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-6B' }, // 2023-011A
    55326: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-6C' }, // 2023-011C
    55327: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-6A' }, // 2023-011D
    56191: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-7A' }, // 2023-054P
    56193: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-7B' }, // 2023-054R
    56200: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-7C' }, // 2023-054Y
    59443: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-8A' }, // 2024-066B
    59445: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-8B' }, // 2024-066D
    59446: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-9A' }, // 2024-066E
    59448: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-9C' }, // 2024-066G
    59449: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-8C' }, // 2024-066H
    59450: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-9B' }, // 2024-066J
    60540: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-10A' }, // 2024-149CA
    60545: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-10B' }, // 2024-149CF
    60575: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-10C' }, // 2024-149DM
    62379: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-11B' }, // 2024-247C
    62381: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-11C' }, // 2024-247E
    62382: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-11A' }, // 2024-247F
    64621: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-12C' }, // 2025-138A
    64622: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-12B' }, // 2025-138B
    64623: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-12A' }, // 2025-138C
    67392: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-13A' }, // 2026-004AF
    67393: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-13C' }, // 2026-004AG
    67396: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-13B' }, // 2026-004AK
    68436: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-14B' }, // 2026-067W
    68441: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-14C' }, // 2026-067AB
    68448: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-14A' }, // 2026-067AJ
    101119: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-15A' }, // 2026-237J
    101120: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-15B' }, // 2026-237K
    101121: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-15C' }, // 2026-237L
    101144: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-16C' }, // 2026-239A
    101145: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-16B' }, // 2026-239B
    101146: { file: 'hawkeye360-defiant.glb', ...HAWK360, catalogue: 'HAWK-16A' }, // 2026-239C
    // Axelspace GRUS-1A to 1E
    43890: { file: 'grus-1.glb', ...GRUS1, catalogue: 'GRUS-1A' }, // 2018-111Q
    47933: { file: 'grus-1.glb', ...GRUS1, catalogue: 'GRUS-1C' }, // 2021-022B
    47934: { file: 'grus-1.glb', ...GRUS1, catalogue: 'GRUS-1B' }, // 2021-022C
    47935: { file: 'grus-1.glb', ...GRUS1, catalogue: 'GRUS-1E' }, // 2021-022D
    47936: { file: 'grus-1.glb', ...GRUS1, catalogue: 'GRUS-1D' }, // 2021-022E
    // Axelspace GRUS-3 and its forerunner GRUS-3α (the same 960 x 780 x 1 260 mm sheet)
    64579: { file: 'grus-3.glb', ...GRUS3, catalogue: 'GRUS-3ALPHA' }, // 2025-135BD
    69878: { file: 'grus-3.glb', ...GRUS3, catalogue: 'GRUS-3G' }, // 2026-156K
    69885: { file: 'grus-3.glb', ...GRUS3, catalogue: 'GRUS-3A' }, // 2026-156S
    69891: { file: 'grus-3.glb', ...GRUS3, catalogue: 'GRUS-3C' }, // 2026-156Y
    69894: { file: 'grus-3.glb', ...GRUS3, catalogue: 'GRUS-3F' }, // 2026-156AB
    69898: { file: 'grus-3.glb', ...GRUS3, catalogue: 'GRUS-3E' }, // 2026-156AF
    69918: { file: 'grus-3.glb', ...GRUS3, catalogue: 'GRUS-3B' }, // 2026-156BB
    69919: { file: 'grus-3.glb', ...GRUS3, catalogue: 'GRUS-3D' }, // 2026-156BC
    // ORBCOMM Generation 2 (FM1xx); the first generation's FM04 to FM32 are held
    40086: { file: 'orbcomm-og2.glb', ...OG2, catalogue: 'ORBCOMM FM109' }, // 2014-040A
    41182: { file: 'orbcomm-og2.glb', ...OG2, catalogue: 'ORBCOMM FM110' }, // 2015-081D
    41183: { file: 'orbcomm-og2.glb', ...OG2, catalogue: 'ORBCOMM FM118' }, // 2015-081E
    41184: { file: 'orbcomm-og2.glb', ...OG2, catalogue: 'ORBCOMM FM112' }, // 2015-081F
    41185: { file: 'orbcomm-og2.glb', ...OG2, catalogue: 'ORBCOMM FM113' }, // 2015-081G
    41187: { file: 'orbcomm-og2.glb', ...OG2, catalogue: 'ORBCOMM FM108' }, // 2015-081J
    41188: { file: 'orbcomm-og2.glb', ...OG2, catalogue: 'ORBCOMM FM117' }, // 2015-081K
    41189: { file: 'orbcomm-og2.glb', ...OG2, catalogue: 'ORBCOMM FM116' }, // 2015-081L
    // models-families-1: end
    // 0078 r14-m2: begin
    // thuraya (public #1123): 2 craft by number, from the issue's own table of the live saved data of 2026-10-12
    ...R14M2('thuraya.glb', 'THURAYA', 'Thuraya', [[27825, '-2'], [32404, '-3']]),
    // inmarsat-4 (public #1122): 3 craft by number, from the issue's own table of the live saved data of 2026-10-12
    ...R14M2('inmarsat-4.glb', 'INMARSAT 4-F', 'Inmarsat-4 F', [[28628, '1'], [28899, '2'], [33278, '3']]),
    // viasat-3 (public #1121): 3 craft by number, from the issue's own table of the live saved data of 2026-10-12
    ...R14M2('viasat-3.glb', 'VIASAT-3 F', 'ViaSat-3 F', [[56370, '1'], [66454, '2'], [68893, '3']]),
    // o3b (public #1155): 20 craft by number, from the issue's own table of the live saved data of 2026-10-12
    ...R14M2('o3b.glb', 'O3B ', 'O3b ', [[39188, 'FM5'], [39189, 'FM4'], [39190, 'FM2'], [39191, 'PFM'], [40079, 'FM3'], [40080, 'FM7'], [40081, 'FM6'], [40082, 'FM8'], [40348, 'FM10'], [40349, 'FM11'], [40350, 'FM12'], [40351, 'FM9'], [43231, 'FM15'], [43232, 'FM16'], [43233, 'FM14'], [43234, 'FM13'], [44112, 'FM20'], [44113, 'FM19'], [44114, 'FM17'], [44115, 'FM18']]),
    // globalstar-2 (public #1154): 25 craft by number, from the issue's own table of the live saved data of 2026-10-12
    ...R14M2('globalstar-2.glb', 'GLOBALSTAR ', 'Globalstar ', [[37188, 'M079'], [37189, 'M074'], [37190, 'M076'], [37191, 'M077'], [37192, 'M075'], [37193, 'M073'], [37739, 'M083'], [37740, 'M088'], [37741, 'M091'], [37742, 'M085'], [37743, 'M081'], [37744, 'M089'], [38040, 'M084'], [38041, 'M080'], [38042, 'M082'], [38043, 'M092'], [38044, 'M090'], [38045, 'M086'], [39072, 'M097'], [39073, 'M093'], [39074, 'M094'], [39075, 'M096'], [39076, 'M078'], [39077, 'M095'], [52888, 'M087']]),
    // o3b-mpower (public #1156): 13 craft by number (F12 added 2026-12-10, it was the one missing), from the issue's own table of the live saved data of 2026-10-12
    ...R14M2('o3b-mpower.glb', 'O3B MPOWER F', 'O3b mPOWER F', [[54755, '1'], [54756, '2'], [56367, '4'], [56368, '3'], [58346, '5'], [58347, '6'], [62362, '7'], [62363, '8'], [64866, '9'], [64867, '10'], [100686, '11'], [100687, '12'], [100688, '13']]),
    // 0078 r14-m2: end
    // models-families-2: begin
    // THE FAMILIES' SECOND PASS (forge #174), by catalogue number with CelesTrak's name, never by name word, one number a line for scripts/check-model-reach.py.
    // ORBCOMM's first generation (MicroStar discs)
    25118: { file: 'orbcomm-og1.glb', ...OG1, catalogue: 'ORBCOMM FM06' }, // 1997-084G
    25159: { file: 'orbcomm-og1.glb', ...OG1, catalogue: 'ORBCOMM FM04' }, // 1998-007C
    25415: { file: 'orbcomm-og1.glb', ...OG1, catalogue: 'ORBCOMM FM19' }, // 1998-046C
    25416: { file: 'orbcomm-og1.glb', ...OG1, catalogue: 'ORBCOMM FM20' }, // 1998-046D
    25481: { file: 'orbcomm-og1.glb', ...OG1, catalogue: 'ORBCOMM FM27' }, // 1998-053G
    25982: { file: 'orbcomm-og1.glb', ...OG1, catalogue: 'ORBCOMM FM32' }, // 1999-065C
    // D-Orbit's ION Satellite Carrier
    47504: { file: 'ion-scv.glb', ...ION, catalogue: 'ION SCV-002' }, // 2021-006CV
    50993: { file: 'ion-scv.glb', ...ION, catalogue: 'ION SCV-004' }, // 2022-002K
    52761: { file: 'ion-scv.glb', ...ION, catalogue: 'ION SCV-006' }, // 2022-057AF
    55051: { file: 'ion-scv.glb', ...ION, catalogue: 'ION SCV-008' }, // 2023-001AU
    55060: { file: 'ion-scv.glb', ...ION, catalogue: 'ION SCV-007' }, // 2023-001BD
    56192: { file: 'ion-scv.glb', ...ION, catalogue: 'ION SCV-010' }, // 2023-054Q
    56957: { file: 'ion-scv.glb', ...ION, catalogue: 'ION SCV-011' }, // 2023-084AB
    58300: { file: 'ion-scv.glb', ...ION, catalogue: 'ION SCV-013' }, // 2023-174AW
    58469: { file: 'ion-scv.glb', ...ION, catalogue: 'ION SCV-015' }, // 2023-185H
    60573: { file: 'ion-scv.glb', ...ION, catalogue: 'ION SCV-012' }, // 2024-149DK
    62628: { file: 'ion-scv.glb', ...ION, catalogue: 'ION SCV-016' }, // 2025-009V
    62630: { file: 'ion-scv.glb', ...ION, catalogue: 'ION SCV-014' }, // 2025-009X
    63230: { file: 'ion-scv.glb', ...ION, catalogue: 'ION SCV-017' }, // 2025-052W
    64545: { file: 'ion-scv.glb', ...ION, catalogue: 'ION SCV-020' }, // 2025-135T
    64575: { file: 'ion-scv.glb', ...ION, catalogue: 'ION SCV-018' }, // 2025-135AZ
    66682: { file: 'ion-scv.glb', ...ION, catalogue: 'ION SCV-022' }, // 2025-276S
    67483: { file: 'ion-scv.glb', ...ION, catalogue: 'ION SCV-021' }, // 2025-276ED
    68435: { file: 'ion-scv.glb', ...ION, catalogue: 'ION SCV-019 (ASTOUNDING ALEXANDRA)' }, // 2026-067V
    69876: { file: 'ion-scv.glb', ...ION, catalogue: 'ION SCV-023' }, // 2026-156H
    100917: { file: 'ion-scv.glb', ...ION, catalogue: 'ION SCV-026' }, // 2026-227AL
    100919: { file: 'ion-scv.glb', ...ION, catalogue: 'ION SCV-024' }, // 2026-227AN
    100925: { file: 'ion-scv.glb', ...ION, catalogue: 'ION SCV-025' }, // 2026-227AU
    // CentiSpace-1 test satellites S1 to S6 (WN-100 bus)
    43636: { file: 'centispace-1.glb', ...CENTI1, catalogue: 'CENTISPACE-1 S1' }, // 2018-075A
    53757: { file: 'centispace-1.glb', ...CENTI1, catalogue: 'CENTISPACE-1 S3' }, // 2022-108A
    53758: { file: 'centispace-1.glb', ...CENTI1, catalogue: 'CENTISPACE-1 S4' }, // 2022-108B
    54020: { file: 'centispace-1.glb', ...CENTI1, catalogue: 'CENTISPACE-1 S5' }, // 2022-126A
    54021: { file: 'centispace-1.glb', ...CENTI1, catalogue: 'CENTISPACE-1 S6' }, // 2022-126B
    // CentiSpace production satellites: CENTISPACE-1 S7 to S16, CENTISPACE-2, CENTISPACE-1 GROUP 05
    62576: { file: 'centispace-2.glb', ...CENTI2, catalogue: 'CENTISPACE-1 S7' }, // 2025-007B
    62577: { file: 'centispace-2.glb', ...CENTI2, catalogue: 'CENTISPACE-1 S8' }, // 2025-007C
    62578: { file: 'centispace-2.glb', ...CENTI2, catalogue: 'CENTISPACE-1 S9' }, // 2025-007D
    62579: { file: 'centispace-2.glb', ...CENTI2, catalogue: 'CENTISPACE-1 S10' }, // 2025-007E
    62580: { file: 'centispace-2.glb', ...CENTI2, catalogue: 'CENTISPACE-1 S11' }, // 2025-007F
    62581: { file: 'centispace-2.glb', ...CENTI2, catalogue: 'CENTISPACE-1 S12' }, // 2025-007G
    62582: { file: 'centispace-2.glb', ...CENTI2, catalogue: 'CENTISPACE-1 S13' }, // 2025-007H
    62583: { file: 'centispace-2.glb', ...CENTI2, catalogue: 'CENTISPACE-1 S14' }, // 2025-007J
    62584: { file: 'centispace-2.glb', ...CENTI2, catalogue: 'CENTISPACE-1 S15' }, // 2025-007K
    62585: { file: 'centispace-2.glb', ...CENTI2, catalogue: 'CENTISPACE-1 S16' }, // 2025-007L
    68350: { file: 'centispace-2.glb', ...CENTI2, catalogue: 'CENTISPACE-2 S1' }, // 2026-060A
    68351: { file: 'centispace-2.glb', ...CENTI2, catalogue: 'CENTISPACE-2 S2' }, // 2026-060B
    68352: { file: 'centispace-2.glb', ...CENTI2, catalogue: 'CENTISPACE-2 S3' }, // 2026-060C
    68353: { file: 'centispace-2.glb', ...CENTI2, catalogue: 'CENTISPACE-2 S4' }, // 2026-060D
    68354: { file: 'centispace-2.glb', ...CENTI2, catalogue: 'CENTISPACE-2 S5' }, // 2026-060E
    68355: { file: 'centispace-2.glb', ...CENTI2, catalogue: 'CENTISPACE-2 S6' }, // 2026-060F
    68356: { file: 'centispace-2.glb', ...CENTI2, catalogue: 'CENTISPACE-2 S7' }, // 2026-060G
    68357: { file: 'centispace-2.glb', ...CENTI2, catalogue: 'CENTISPACE-2 S8' }, // 2026-060H
    68358: { file: 'centispace-2.glb', ...CENTI2, catalogue: 'CENTISPACE-2 S9' }, // 2026-060J
    68359: { file: 'centispace-2.glb', ...CENTI2, catalogue: 'CENTISPACE-2 S10' }, // 2026-060K
    69582: { file: 'centispace-2.glb', ...CENTI2, catalogue: 'CENTISPACE-1 GROUP 05 OBJECT A' }, // 2026-138A
    69583: { file: 'centispace-2.glb', ...CENTI2, catalogue: 'CENTISPACE-1 GROUP 05 OBJECT B' }, // 2026-138B
    69584: { file: 'centispace-2.glb', ...CENTI2, catalogue: 'CENTISPACE-1 GROUP 05 OBJECT C' }, // 2026-138C
    69585: { file: 'centispace-2.glb', ...CENTI2, catalogue: 'CENTISPACE-1 GROUP 05 OBJECT D' }, // 2026-138D
    69586: { file: 'centispace-2.glb', ...CENTI2, catalogue: 'CENTISPACE-1 GROUP 05 OBJECT E' }, // 2026-138E
    69587: { file: 'centispace-2.glb', ...CENTI2, catalogue: 'CENTISPACE-1 GROUP 05 OBJECT F' }, // 2026-138F
    69588: { file: 'centispace-2.glb', ...CENTI2, catalogue: 'CENTISPACE-1 GROUP 05 OBJECT G' }, // 2026-138G
    69636: { file: 'centispace-2.glb', ...CENTI2, catalogue: 'CENTISPACE-1 GROUP 05 OBJECT J' }, // 2026-138J
    // Tianqi's 50 kg series: Tianqi 12 (photographed sibling Tianqi 11) and 16 to 40; Tianqi 3 (6U), 6 (SAST) and 14, 15 (another drawing) are not routed
    48426: { file: 'tianqi.glb', ...TIANQI, catalogue: 'TIANQI-12' }, // 2021-039D
    57792: { file: 'tianqi.glb', ...TIANQI, catalogue: 'TIANQI-21' }, // 2023-135A
    57793: { file: 'tianqi.glb', ...TIANQI, catalogue: 'TIANQI-22' }, // 2023-135B
    57794: { file: 'tianqi.glb', ...TIANQI, catalogue: 'TIANQI-23' }, // 2023-135C
    57795: { file: 'tianqi.glb', ...TIANQI, catalogue: 'TIANQI-24' }, // 2023-135D
    59909: { file: 'tianqi.glb', ...TIANQI, catalogue: 'TIANQI-25' }, // 2024-102A
    59910: { file: 'tianqi.glb', ...TIANQI, catalogue: 'TIANQI-26' }, // 2024-102B
    59911: { file: 'tianqi.glb', ...TIANQI, catalogue: 'TIANQI-27' }, // 2024-102C
    59912: { file: 'tianqi.glb', ...TIANQI, catalogue: 'TIANQI-28' }, // 2024-102D
    61195: { file: 'tianqi.glb', ...TIANQI, catalogue: 'TIANQI-29' }, // 2024-170A
    61196: { file: 'tianqi.glb', ...TIANQI, catalogue: 'TIANQI-30' }, // 2024-170B
    61197: { file: 'tianqi.glb', ...TIANQI, catalogue: 'TIANQI-31' }, // 2024-170C
    61198: { file: 'tianqi.glb', ...TIANQI, catalogue: 'TIANQI-32' }, // 2024-170D
    62365: { file: 'tianqi.glb', ...TIANQI, catalogue: 'TIANQI-33' }, // 2024-245A
    62366: { file: 'tianqi.glb', ...TIANQI, catalogue: 'TIANQI-34' }, // 2024-245B
    62367: { file: 'tianqi.glb', ...TIANQI, catalogue: 'TIANQI-35' }, // 2024-245C
    62368: { file: 'tianqi.glb', ...TIANQI, catalogue: 'TIANQI-36' }, // 2024-245D
    64058: { file: 'tianqi.glb', ...TIANQI, catalogue: 'TIANQI-16' }, // 2025-105A
    64059: { file: 'tianqi.glb', ...TIANQI, catalogue: 'TIANQI-17' }, // 2025-105B
    64060: { file: 'tianqi.glb', ...TIANQI, catalogue: 'TIANQI-18' }, // 2025-105C
    64061: { file: 'tianqi.glb', ...TIANQI, catalogue: 'TIANQI-20' }, // 2025-105D
    67476: { file: 'tianqi.glb', ...TIANQI, catalogue: 'TIANQI-37' }, // 2026-010A
    67477: { file: 'tianqi.glb', ...TIANQI, catalogue: 'TIANQI-38' }, // 2026-010B
    67478: { file: 'tianqi.glb', ...TIANQI, catalogue: 'TIANQI-39' }, // 2026-010C
    67479: { file: 'tianqi.glb', ...TIANQI, catalogue: 'TIANQI-40' }, // 2026-010D
    // Jilin-1 Shipin 04 to 08
    43022: { file: 'jilin1-shipin.glb', ...SHIPIN, catalogue: 'JILIN-1 04' }, // 2017-074A
    43023: { file: 'jilin1-shipin.glb', ...SHIPIN, catalogue: 'JILIN-1 05' }, // 2017-074B
    43024: { file: 'jilin1-shipin.glb', ...SHIPIN, catalogue: 'JILIN-1 06' }, // 2017-074C
    43159: { file: 'jilin1-shipin.glb', ...SHIPIN, catalogue: 'JILIN-1 07' }, // 2018-008E
    43160: { file: 'jilin1-shipin.glb', ...SHIPIN, catalogue: 'JILIN-1 08' }, // 2018-008F
    // models-families-2: end
    25544: { file: 'iss.glb', colour: 'station', name: 'International Space Station', catalogue: 'ISS (ZARYA)' },
    // NAUKA AND POISK ARE PARTS OF THE ISS, catalogued separately because they were launched
    // separately, and their elements track the station they are bolted to. Each used to be drawn as
    // a generic station of its own -- selecting Nauka showed a second, different space station. They
    // are drawn as the station they are part of; heroes.js's docked-vehicle rule means only one of
    // the two models is ever on screen at that point, whichever is selected.
    // 2026-11-16 (review of that day): UNITY, ZVEZDA AND DESTINY are catalogued apart too (25575, 26400, 26700 in CelesTrak's `active` group) and had no route: three
    // generic stations sat at the ISS. Same route, and each of the five is TITLED by its own name (`displayName`): `name` is what is drawn, for the card's "drawn" line.
    ...Object.fromEntries([[49044, 'Nauka', 'ISS (NAUKA)'], [36086, 'Poisk', 'POISK'], [25575, 'Unity', 'ISS (UNITY)'], [26400, 'Zvezda', 'ISS (ZVEZDA)'], [26700, 'Destiny', 'ISS (DESTINY)']]
      .map(([n, m, catalogue]) => [n, { file: 'iss.glb', colour: 'station', name: `the International Space Station, which ${m} is part of`, displayName: `${m}, an ISS module`, catalogue }])),
    // A ROCKET STAGE CATALOGUED AS A PAYLOAD. AC-2 (1963) put the instrumented Centaur stage itself
    // into orbit -- the first hydrogen engine fired in space -- so the catalogue calls the stage the
    // payload and its name carries no R/B. It was drawn, and its card described it, as "a generic
    // satellite". It is a spent upper stage and is drawn as one.
    694: { file: 'centaur-d.glb', build: 'stage', colour: 'rocket', name: 'a Centaur D upper stage', catalogue: 'ATLAS CENTAUR 2', made: 'dimensions', axes: 'app' }, // 0078 r14-m1: was the generic stage; drawn as the Centaur D file
    // SPACE TELESCOPES WITH NO MODEL OF THEIR OWN, drawn as the generic telescope rather than as a
    // communications satellite with a dish, which is what the satellite default is. The card says
    // "a space telescope -- the kind of thing, not this exact one", which is now true of the shape.
    // 0078 r14-m7: OAO 2 (3597) and OAO 3 (6153) wore the generic space-telescope builder here; they have files of their own below  // 0078 r14-m7
    // HITOMI HAS ITS OWN SHAPE since 2026-10-13 (public #969), BUILT IN CODE since 2026-11-17 (internal #402; tools/xrism-builder): hitomi.glb is
    // XRISM's bus (the same bus: XRISM is Hitomi's recovery mission) with a short drum of four barrels and what XRISM does not have: the
    // 6.4 m extensible optical bench as a lattice, the HXI plate at its end, the two soft gamma-ray detectors (registry/models.yaml row `hitomi`).
    // THE CATALOGUE OBJECT IS WHAT IS LEFT OF IT. Hitomi spun itself apart on 26 March 2016, five
    // weeks after launch; 41337 is its main body, and JAXA's own finding is that both solar paddles
    // broke off at their bases. The file is the craft AS LAUNCHED, which is what the issue asks
    // for, so `was: 'hitomi'` makes the card say that in a sentence of its own
    // (COPY.drawing.objectWas): an intact telescope may not be drawn on a wreck without saying so.
    41337: { build: 'space-telescope', file: 'hitomi.glb', colour: 'telescope', name: 'Hitomi (ASTRO-H)', catalogue: 'ASTRO-H (HITOMI)', made: 'dimensions', was: 'hitomi', axes: 'app' },
    // HXMT (INSIGHT-HXMT, "HUIYAN") HAS ITS OWN SHAPE since release 1.7.5 (public #967): hxmt.glb, BUILT in code from cited metres
    // and IHEP's pictures (registry/models.yaml row `hxmt`, kind `built-from-dimensions`; no agency publishes a mesh). It was the
    // generic space telescope. `axes: 'app'`: the telescopes' boresight (up the payload) at -Z, away from the Earth; the gold
    // platform at +Z; the two wings along X with their cells toward +Y. NOT AS IT FLIES: the real craft points its telescopes
    // at whatever it observes; the app knows no target.
    42758: { file: 'hxmt.glb', colour: 'telescope', name: 'Insight-HXMT (Huiyan)', catalogue: 'HXMT (HUIYAN)', made: 'dimensions', axes: 'app' },
    // XRISM's own shape since 2026-10-13 (public #968); BUILT IN CODE since 2026-11-17 (internal #402; tools/xrism-builder, registry row `xrism`):
    // the first file was generated from two frames of NASA Goddard's turntable render and looked melted. The build stays as what is
    // drawn while the file is on its way. Not `generic` any more: it is this craft, and `made: 'dimensions'` says the shape was
    // built from published metres. Hitomi (41337) above does not wear it: the same bus with a
    // six-metre optical bench, which since batch two is a file of its own (public #969).
    // `axes: 'app'` since batch three (2026-10-13): the file was built to the app's axes (mirrors at
    // -Z, away from the Earth; paddles along X; cells toward +Y) and flew at the seeded constant
    // angle every loaded file had, its paddles' backs to the Sun. Now it flies as its build did.
    57800: { build: 'space-telescope', file: 'xrism.glb', colour: 'telescope', name: 'XRISM', catalogue: 'XRISM', made: 'dimensions', axes: 'app' },
    // CHEOPS (public #963): ESA's exoplanet photometry telescope on its hexagonal Airbus platform, built from ESA's, Bern's and the mission paper's published
    // dimensions (registry/models.yaml row `cheops`, kind `built-from-dimensions`; none of the pictures it was drawn from is in the file). `axes: 'app'`:
    // +X the array axis, +Y the cells' side (the Sun's), +Z the launcher ring toward the Earth; THE TELESCOPE LOOKS ALONG -Y, not -Z: on this craft the boresight is
    // square to the prism axis and opposite the cells, so the app's "optics at -Z" rule cannot hold with the cells at +Y, and the cells' side was kept.
    // Drawn with its cover closed, as launched and photographed. Not `generic`: it is this craft.
    44874: { file: 'cheops.glb', colour: 'telescope', name: 'CHEOPS', catalogue: 'CHEOPS', made: 'dimensions', axes: 'app' },
    // EINSTEIN PROBE has its own shape since release 1.7.5 (public #972): einstein-probe.glb was BUILT HERE, in code, from the cited masses and
    // instrument counts (ESA's factsheet; Yuan et al., arXiv:2209.09763) and read off China News Service's two CC BY 4.0 illustrations and the
    // paper's CAD view and qualification-model photograph (registry/models.yaml row `einstein-probe`, kind `built-from-dimensions`): the twelve
    // white WXT lobster-eye modules in a fanned ring round the two FXT cylinders, the gold-foil payload cabin with its sunshade, the grey bus with its
    // equipment deck, and two three-panel wings. By NUMBER (CelesTrak's name is EINSTEIN PROBE, read 2026-11-03), so its Long March 2C rocket body
    // (58754) and every other X-ray telescope keep what they had. `axes: 'app'`: the optics look away from the Earth (-Z, the telescope rule, as NuSTAR and
    // XRISM), the wings along X, the cells toward +Y. NOT AS IT FLIES: EP points anywhere in the sky and the app knows no target, and
    // the payload is canted 20 degrees toward +Y so that the module dome shows in the app's sunward views (release 1.7.5 review).
    58753: { file: 'einstein-probe.glb', colour: 'telescope', name: 'Einstein Probe', catalogue: 'EINSTEIN PROBE', made: 'dimensions', axes: 'app' },
    // SVOM HAS ITS OWN SHAPE since release 1.7.5 (public #971): svom.glb was BUILT HERE, in code, from the cited numbers (the mission papers: the
    // 54 cm ECLAIRs mask 46 cm above its detectors, the three GRM detectors 30 degrees off its axis, the MXT's 20 cm optics, the VT's 44 cm mirror) and
    // read off CNES's illustrations and the SVOM collaboration's photographs, looked at only (registry/models.yaml row `svom`, kind
    // `built-from-dimensions`): a gold-blanketed body with white radiator panels, the deck with ECLAIRs' coded mask, the MXT, the red-capped VT and the
    // three GRM heads, the adapter ring with its ribs, two three-panel wings. By NUMBER (CelesTrak's name is SVOM, to be confirmed against the live
    // catalogue), so its Long March 2C rocket body and every other gamma-ray or X-ray telescope keep what they had. `axes: 'app'`: the instruments look away
    // from the Earth (-Z, the telescope rule, as NuSTAR and XRISM), the adapter at +Z, the wings along X, the cells toward +Y. NOT AS IT FLIES: SVOM points
    // 45 degrees off the anti-Sun direction and the app knows no target; its real wings face the adapter side.
    60089: { file: 'svom.glb', colour: 'telescope', name: 'SVOM', catalogue: 'SVOM', made: 'dimensions', axes: 'app' },
    // THE FIRST BATCH OF THE "3D model:" ISSUES (2026-10-13). NuSTAR had no route at all: on the layer
    // of satellites worth knowing it was the generic satellite, a box with a dish, and it is two small
    // boxes ten metres apart on a lattice mast, which is the whole of what a person recognises
    // (public #964). nustar.glb was BUILT HERE, in code, from the cited metres and NASA/JPL's render
    // (registry/models.yaml row `nustar`, kind `built-from-dimensions`; no image-to-3D model can draw
    // a lattice). `made: 'dimensions'` is what makes the card say so. Not `generic`: it is this craft.
    // `axes: 'app'` since batch three: the mast stands on the local vertical, the optics at -Z looking
    // away from the Earth and the bus at +Z. NOT AS IT FLIES: the real craft points its mast at
    // whatever it observes; the app knows no target, and "away from the Earth" is its telescope rule.
    38358: { file: 'nustar.glb', colour: 'telescope', name: 'NuSTAR', catalogue: 'NUSTAR', made: 'dimensions', axes: 'app' },
    // THE FOURTH BATCH (2026-10-13, public #952, #953, #954, #965): four NASA craft that had no route
    // and were the generic satellite, a box with a dish. Each BY NUMBER, with the name CelesTrak's
    // active group gives it (read in the live saved data, data/v1/celestrak-active.cols.json, that
    // day: `SWOT`, `NISAR`, `IXPE`, `PACE`); none is in the visual group, so each is met in the whole
    // catalogue. A name route would be wrong for all four: `PACE` is a word inside other names and
    // was also a 2U CubeSat, and `SWOT` and `IXPE` are short enough to be inside anything.
    //   SWOT   JPL'S OWN PUBLISHED MODEL (swot.jpl.nasa.gov/resources/86/swot-3d-model/, 2020), so no
    //          `made`: the card says "drawn from a published model of SWOT". Turned to the app's axes
    //          before the bake (the altimeter's dish on +Z, the wings along X), hence `axes: 'app'`.
    //   NISAR  built in code from JPL's cited metres. The 12 m reflector is a rim truss and a net,
    //          NEVER a filled disc: the real one is a see-through mesh. The boom stands on the side
    //          away from the Earth; the real craft flies rolled, which the app's one attitude cannot say.
    //   IXPE   built in code: bus, 4 m lattice boom, three mirror modules at -Z looking away from the
    //          Earth (the telescope rule, as XRISM and NuSTAR). It is not NuSTAR's mast and does not wear it.
    //   PACE   built in code: the 1.5 x 1.5 x 3.2 m observatory, the Ocean Color Instrument and its
    //          Earth shield, one wing.
    // registry/models.yaml rows `swot`, `nisar`, `ixpe`, `pace` have the sources and what is approximate.
    54754: { file: 'swot.glb', colour: 'satellite', name: 'SWOT', catalogue: 'SWOT', axes: 'app' },
    65053: { file: 'nisar.glb', colour: 'satellite', name: 'NISAR', catalogue: 'NISAR', made: 'dimensions', axes: 'app' },
    49954: { file: 'ixpe.glb', colour: 'telescope', name: 'IXPE', catalogue: 'IXPE', made: 'dimensions', axes: 'app' },
    58928: { file: 'pace.glb', colour: 'satellite', name: 'PACE', catalogue: 'PACE', made: 'dimensions', axes: 'app' },
    ...M3_ROUTES, // 0078 r14-m3
    // NOAA 21 (JPSS-2), public #994. By NUMBER and only this number: NOAA 20 is a different bus and
    // wears NASA's Suomi model (43013, below); the name route's comment further down says why NOAA 21
    // was left on the generic shape until it had one of its own. noaa21.glb: the body generated from
    // NOAA's render with the body cut out by hand, the five-panel wing built in code.
    // REBUILT the same day (batch two): the generated body was 4 m of lumps with no instrument on it.
    // The file is now built from dimensions alone, a box bus with VIIRS, CrIS, ATMS and OMPS as boxes
    // of their cited sizes where NOAA's drawing of the nadir deck puts them, so `made: 'dimensions'`.
    // `axes: 'app'`: the instruments are on the file's +Z, and the app turns that face to the Earth.
    54234: { file: 'noaa21.glb', colour: 'satellite', name: 'NOAA-21 (JPSS-2)', catalogue: 'NOAA 21 (JPSS-2)', made: 'dimensions', axes: 'app' },
    // BATCH SEVEN (2026-10-13; public #992, #966): two craft that had no route at all and so wore the
    // shape of their class, a box with two wings and a dish. Both by NUMBER, both built in code from
    // cited metres (registry/models.yaml rows `metop`, `xmm-newton`, kind `built-from-dimensions`);
    // no ESA or EUMETSAT picture or model was used (their terms do not allow it), the layout is read
    // off NASA's public-domain pictures.
    //   metop.glb       MetOp-B and MetOp-C, Europe's polar weather satellites: a gold body 6.3 m long
    //                   and 2.5 m square, the instruments on its Earth face, ASCAT's two 3 m antenna
    //                   arms in a V, and ONE wing beyond the service module, 17.6 m from the far end
    //                   of the body to its tip. MetOp-A (29499) was retired in 2021 and is in no
    //                   group the app loads; `METOP-SGA1` (a different, newer craft) is NOT these and
    //                   has no row: it keeps the shape of its class.
    //                   `axes: 'app'`: the instrument face to the Earth and the wing's axis square to
    //                   the Sun, the wing turned 45 degrees toward the Sun's side. The real wing turns
    //                   once an orbit to follow the Sun; the app's does not turn.
    //   xmm-newton.glb  ESA's X-ray observatory: 10 m from mirrors to cameras (a 6.8 m tube between
    //                   a service module and the focal plane), three 70 cm mirror modules at one end,
    //                   two fixed wings of three panels, 16 m tip to tip.
    //                   `axes: 'app'`: the tube stands on end, mirrors to the zenith, wings square to
    //                   the Sun with their cells to it. TRUE of the real craft: the wings are fixed
    //                   with their cells to the Sun and the telescope looks square to the Sun. NOT
    //                   TRUE: it holds a star for hours wherever that star is, not the zenith.
    38771: { file: 'metop.glb', colour: 'satellite', name: 'MetOp-B', catalogue: 'METOP-B', made: 'dimensions', axes: 'app' },
    43689: { file: 'metop.glb', colour: 'satellite', name: 'MetOp-C', catalogue: 'METOP-C', made: 'dimensions', axes: 'app' },
    25989: { file: 'xmm-newton.glb', colour: 'telescope', name: 'XMM-Newton', catalogue: 'XMM-NEWTON', made: 'dimensions', axes: 'app' },
    // BATCH EIGHT (2026-10-14; public #949, #950): two more European craft that had no route at all
    // and so wore the shape of their class. Both built in code from cited metres (registry/
    // models.yaml rows `sentinel-2`, `sentinel-3`); no ESA picture or model was used (ESA's terms
    // do not allow it): the layouts are read off DLR's photograph of a model (CC BY 2.0) and a
    // Commons contributor's own drawing (CC BY 4.0).
    //   sentinel-2.glb  the Copernicus land imager: a gold body 3.4 m long, 1.8 m wide and 2.35 m
    //                   high, the multispectral instrument at one end with its opening in a raised
    //                   frame on the Earth face, ONE wing of three panels (7.1 m2) from a side.
    //   sentinel-3.glb  the Copernicus ocean and land satellite: a black body 3.9 x 2.2 x 2.21 m;
    //                   on its Earth face the altimeter's 1.2 m dish, the radiometer's two curved
    //                   openings, the colour camera's five lenses and a gold 60 cm reflector; ONE
    //                   wing of three panels (10.5 m2) on a long yoke.
    // BY NUMBER, from the live saved data of 2026-10-12: SENTINEL-2A, -2B, -2C; SENTINEL-3A, -3B.
    // SENTINEL-3C (launched 15 September 2026) is in that data under 100690, a real number since the
    // five-digit catalogue ran out (data/catnum.js; until 2026-10-14 data/parsers.js read 90 000 and
    // up as a placeholder). 3C is routed BY NAME further down (`sentinel-3c`, klass-gated).
    // SENTINEL-5P and SENTINEL-6 are other craft: 5P has its own file since batch nine (below), 6A and
    // 6B keep NASA's own file.
    // `axes: 'app'`: the instruments on the file's +Z, which the app turns to the Earth, as they
    // fly; the one wing along X, drawn fixed at 45 degrees toward the Sun's side. The real wing
    // turns once an orbit and the real body keeps one heading to its track; the app's does neither.
    40697: { file: 'sentinel-2.glb', colour: 'satellite', name: 'Sentinel-2A', catalogue: 'SENTINEL-2A', made: 'dimensions', axes: 'app' },
    42063: { file: 'sentinel-2.glb', colour: 'satellite', name: 'Sentinel-2B', catalogue: 'SENTINEL-2B', made: 'dimensions', axes: 'app' },
    60989: { file: 'sentinel-2.glb', colour: 'satellite', name: 'Sentinel-2C', catalogue: 'SENTINEL-2C', made: 'dimensions', axes: 'app' },
    41335: { file: 'sentinel-3.glb', colour: 'satellite', name: 'Sentinel-3A', catalogue: 'SENTINEL-3A', made: 'dimensions', axes: 'app' },
    43437: { file: 'sentinel-3.glb', colour: 'satellite', name: 'Sentinel-3B', catalogue: 'SENTINEL-3B', made: 'dimensions', axes: 'app' },
    // BATCH NINE (2026-10-14; public #951, #957, #958): three more European craft that had no route
    // and so wore the shape of their class (a box with two wings and a dish). Each built in code from
    // cited metres (registry/models.yaml rows `sentinel-5p`, `cryosat-2`, `smos`); no ESA picture or
    // model was used: the layouts are read off a Commons contributor's photograph of a model of
    // Sentinel-5P (CC BY 3.0) and DLR's photographs of a model of SMOS (CC BY 2.0); CryoSat-2 has NO
    // FREE PICTURE and is laid out from the pages' own words.
    //   sentinel-5p.glb  the atmosphere satellite: a gold six-sided body, TROPOMI (1.4 x 0.65 x 0.75 m)
    //                    and its radiator on the Earth floor, three wings of 1.8 m2 folded out flat at
    //                    the far end, 5.63 m tip to tip and 3.35 m high (ESA's numbers).
    //                    `axes: 'app'`: the body's axis on the Earth's line, the instrument to the
    //                    Earth, as it flies (nadir-pointing, fixed wings: cited). Three-fold, so the
    //                    app's turn about the vertical changes nothing a page gives.
    //   cryosat-2.glb    the ice altimeter: a body 4.6 x 2.34 x 2.20 m with NO wings, a roof of two
    //                    fixed panels of cells, the two SIRAL dishes side by side at the nose (1.2 m
    //                    apart, cited), the radiator at the nose tip. PITCHED 6 DEGREES NOSE DOWN in
    //                    the file, as it flies (cited). `axes: 'app'`: the length along X, the dishes
    //                    to the Earth. NOT TRUE of the real craft: its orbit is not Sun-synchronous and
    //                    its nose leads along the track; the app turns it about the vertical to keep
    //                    X square to the Sun, so its heading on the map is the app's.
    //   smos.glb         the Y of MIRAS (three arms of three segments, 8 m across, 69 receivers) over
    //                    the instrument's hub and a Proteus bus, two wings of four panels. PITCHED 32.5
    //                    DEGREES in the file, the Y's face forward of the nadir, as it flies (cited).
    //                    `axes: 'app'`: the wings along X with their cells to +Y, the Sun's side; TRUE
    //                    of the real craft in its dawn-dusk orbit (the Sun square to the track, the
    //                    wings static: cited). Which end of X leads is the app's, not the craft's.
    // BY NUMBER, from the live saved data of 2026-10-12: SENTINEL-5P 42969, CRYOSAT 2 36508, SMOS
    // 36036. No other record in the saved data has these shapes (CryoSat-1 was lost at launch).
    42969: { file: 'sentinel-5p.glb', colour: 'satellite', name: 'Sentinel-5P', catalogue: 'SENTINEL-5P', made: 'dimensions', axes: 'app' },
    36508: { file: 'cryosat-2.glb', colour: 'satellite', name: 'CryoSat-2', catalogue: 'CRYOSAT 2', made: 'dimensions', axes: 'app' },
    36036: { file: 'smos.glb', colour: 'satellite', name: 'SMOS', catalogue: 'SMOS', made: 'dimensions', axes: 'app' },
    // BATCH TEN (2026-10-14; public #995, #996), two weather craft that wore the shape of their ring or
    // class, each built in code from cited metres (registry/models.yaml rows `himawari`, `fengyun-3`):
    //   himawari.glb   Himawari-8 and -9 ('identical specifications'): ONLY THE ENVELOPE IS CITED,
    //                  5.2 x 8.0 x 5.3 m; the layout is JMA's sketch, LOOKED AT ONLY (no free picture):
    //                  a dark box with the imager AHI on its Earth face, ONE solar array of two panels,
    //                  a Ka-band dish beside it. They wore the geostationary bus (GEO_BUS: two long wings
    //                  and dishes). `axes: 'app'`: the Earth face on +Z, the array along X, north-south,
    //                  its cells to +Y; HOW A GEOSTATIONARY CRAFT FLIES (the array turns on its axis once
    //                  a day, which the app does not draw).
    //   fengyun-3.glb  FY-3A to 3D, the first batch: SAST's silver box of 4.4 x 2.0 x 2.0 m with ONE
    //                  wing of 22.464 m2 on a truss yoke, 10 m in flight, the microwave imager's
    //                  reflector on the sky face (eoPortal), laid out after a visitor's CC BY 2.0
    //                  photograph of the mockup in Shanghai. They wore the shape of their class (two
    //                  wings and a dish). `axes: 'app'`: the instruments on +Z; the wing along X, FLAT,
    //                  its cells to the sky, as the cited flight size allows. NOT how the real wing
    //                  flies (it turns to the Sun), and the heading on the map is the app's.
    // BY NUMBER from the live saved data of 2026-10-12. FENGYUN 3E to 3H (the second batch, other
    // instruments, 3G with a rain radar), FENGYUN 4A to 4C (no opened page gives their size) and
    // FENGYUN 2G and 2H (spinning drums) are other craft and keep what they had.
    40267: { file: 'himawari.glb', colour: 'satellite', name: 'Himawari-8', catalogue: 'HIMAWARI-8', made: 'dimensions', axes: 'app' },
    41836: { file: 'himawari.glb', colour: 'satellite', name: 'Himawari-9', catalogue: 'HIMAWARI-9', made: 'dimensions', axes: 'app' },
    // ELEKTRO-L 2 TO 5 (release 1.9.0, batch radarwx; public #997): NPO Lavochkin's geostationary weather satellites on the
    // Navigator platform, built in code (registry/models.yaml row `elektro-l`): an eight-sided black body under a white Earth deck that
    // carries the MSU-GS scanner (two black units), the data-collection helix and two dishes, and ONE solar wing of 8.17 m2 (ruwiki,
    // 'одного фотоэлектрического генератора площадью 8,17 м2'), laid out after three photographs of a 1:5 model (CC BY-SA). They wore the
    // geostationary bus. The series is one drawing as far as any page says; Elektro-L 1 (2011) is not in the live catalogue. `axes: 'app'`:
    // the Earth deck on +Z, the wing along +X, its cells to +Y, as a geostationary craft flies (the wing turns once a day; the app does not draw that).
    41105: { file: 'elektro-l.glb', colour: 'satellite', name: 'Elektro-L 2', catalogue: 'ELEKTRO-L 2', made: 'dimensions', axes: 'app' },
    44903: { file: 'elektro-l.glb', colour: 'satellite', name: 'Elektro-L 3', catalogue: 'ELEKTRO-L 3', made: 'dimensions', axes: 'app' },
    55506: { file: 'elektro-l.glb', colour: 'satellite', name: 'Elektro-L 4', catalogue: 'ELEKTRO-L 4', made: 'dimensions', axes: 'app' },
    67756: { file: 'elektro-l.glb', colour: 'satellite', name: 'Elektro-L 5', catalogue: 'ELEKTRO-L 5', made: 'dimensions', axes: 'app' },
    // 0078 r14-m7: begin
    // BATCH r14-m7 (release 1.4.0; public #1102 to #1109 and #1093): science craft built in code from cited metres (registry/models.yaml rows `gcom-w`,
    // `gcom-c`, `dampe`, `cses`, `scisat`, `proba-3-csc`, `proba-3-osc`, `proba-v`, `formosat-7`, `oao-2`, `oao-3`), BY NUMBER from the live saved data of 2026-10-12.
    // `axes: 'app'` on all of them: the Earth face or side on +Z, the wings or plate along X and Y with the cells to +Y, the Sun's side.
    38337: { file: 'gcom-w.glb', colour: 'satellite', name: 'GCOM-W1 Shizuku', catalogue: 'GCOM-W1 (SHIZUKU)', made: 'dimensions', axes: 'app' },
    43065: { file: 'gcom-c.glb', colour: 'satellite', name: 'GCOM-C Shikisai', catalogue: 'GCOM-C (SHIKISAI)', made: 'dimensions', axes: 'app' },
    41173: { file: 'dampe.glb', colour: 'satellite', name: 'DAMPE Wukong', catalogue: 'DAMPE', made: 'dimensions', axes: 'app' },
    43194: { file: 'cses.glb', colour: 'satellite', name: 'Zhangheng 1-01 (CSES-1)', catalogue: 'ZHANGHENG 1-01 (CSES-1)', made: 'dimensions', axes: 'app' },
    64393: { file: 'cses.glb', colour: 'satellite', name: 'Zhangheng 1-02 (CSES-2)', catalogue: 'ZHANGHENG 1-02 (CSES-2)', made: 'dimensions', axes: 'app' },
    27858: { file: 'scisat-1.glb', colour: 'satellite', name: 'SCISAT-1', catalogue: 'SCISAT 1', made: 'dimensions', axes: 'app' },
    62256: { file: 'proba-3-csc.glb', colour: 'satellite', name: 'PROBA-3 coronagraph spacecraft', catalogue: 'PROBA-3 CSC', made: 'dimensions', axes: 'app' },
    62258: { file: 'proba-3-osc.glb', colour: 'satellite', name: 'PROBA-3 occulter spacecraft', catalogue: 'PROBA-3 OSC', made: 'dimensions', axes: 'app' },
    39159: { file: 'proba-v.glb', colour: 'satellite', name: 'PROBA-V', catalogue: 'PROBA-V', made: 'dimensions', axes: 'app' },
    44343: { file: 'formosat-7.glb', colour: 'satellite', name: 'FORMOSAT-7 / COSMIC-2 (7-3)', catalogue: 'FORMOSAT 7-3', made: 'dimensions', axes: 'app' },
    44349: { file: 'formosat-7.glb', colour: 'satellite', name: 'FORMOSAT-7 / COSMIC-2 (7-1)', catalogue: 'FORMOSAT 7-1', made: 'dimensions', axes: 'app' },
    44350: { file: 'formosat-7.glb', colour: 'satellite', name: 'FORMOSAT-7 / COSMIC-2 (7-4)', catalogue: 'FORMOSAT 7-4', made: 'dimensions', axes: 'app' },
    44351: { file: 'formosat-7.glb', colour: 'satellite', name: 'FORMOSAT-7 / COSMIC-2 (7-2)', catalogue: 'FORMOSAT 7-2', made: 'dimensions', axes: 'app' },
    44353: { file: 'formosat-7.glb', colour: 'satellite', name: 'FORMOSAT-7 / COSMIC-2 (7-6)', catalogue: 'FORMOSAT 7-6', made: 'dimensions', axes: 'app' },
    44358: { file: 'formosat-7.glb', colour: 'satellite', name: 'FORMOSAT-7 / COSMIC-2 (7-5)', catalogue: 'FORMOSAT 7-5', made: 'dimensions', axes: 'app' },
    3597: { file: 'oao-2.glb', colour: 'telescope', name: 'OAO-2', catalogue: 'OAO 2', made: 'dimensions', axes: 'app' },
    6153: { file: 'oao-3.glb', colour: 'telescope', name: 'OAO-3 Copernicus', catalogue: 'OAO 3 (COPERNICUS)', made: 'dimensions', axes: 'app' },
    // 0078 r14-m7: end
    32958: { file: 'fengyun-3.glb', colour: 'satellite', name: 'Fengyun-3A', catalogue: 'FENGYUN 3A', made: 'dimensions', axes: 'app' },
    37214: { file: 'fengyun-3.glb', colour: 'satellite', name: 'Fengyun-3B', catalogue: 'FENGYUN 3B', made: 'dimensions', axes: 'app' },
    39260: { file: 'fengyun-3.glb', colour: 'satellite', name: 'Fengyun-3C', catalogue: 'FENGYUN 3C', made: 'dimensions', axes: 'app' },
    43010: { file: 'fengyun-3.glb', colour: 'satellite', name: 'Fengyun-3D', catalogue: 'FENGYUN 3D', made: 'dimensions', axes: 'app' },
    20580: { file: 'hubble.glb', colour: 'telescope', name: 'Hubble Space Telescope', catalogue: 'HST', made: 'dimensions' }, // 0077 W3-a: rebuilt in code from cited dimensions (row `hubble`)
    25682: { file: 'landsat.glb', colour: 'satellite', name: 'Landsat 7', catalogue: 'LANDSAT 7' },
    // NASA's own Landsat 8, since 2026-10-05. Both were drawn with the Landsat 7 model, which is a
    // different spacecraft: a boxy 1999 bus, where 8 and 9 are the same Orbital/Northrop bus with
    // one long wing. Landsat 9 is a near-copy of 8 and stays `generic`, as it was.
    39084: { file: 'landsat8.glb', colour: 'satellite', name: 'Landsat 8', catalogue: 'LANDSAT 8' },
    49260: { file: 'landsat8.glb', colour: 'satellite', name: 'Landsat 9', catalogue: 'LANDSAT 9', generic: true },
    25867: { file: 'chandra.glb', colour: 'telescope', name: 'Chandra X-ray Observatory', catalogue: 'CXO' },
    28485: { file: 'swift.glb', colour: 'telescope', name: 'Swift', catalogue: 'SWIFT' },
    43435: { file: 'tess.glb', colour: 'telescope', name: 'TESS', catalogue: 'TESS' },
    36395: { file: 'sdo.glb', colour: 'telescope', name: 'Solar Dynamics Observatory', catalogue: 'SDO' },
    37849: { file: 'suomi.glb', colour: 'satellite', name: 'Suomi NPP', catalogue: 'SUOMI NPP' },
    // NOAA 20 is the same Ball BCP-2000 build as Suomi NPP -- same bus, same instruments -- so it
    // shares the file and is labelled as its own spacecraft. NOAA 21 is NOT here on purpose: it is
    // a Northrop Grumman LEOStar-3, a different bus wearing the same instruments, and calling it a
    // sister ship would be a claim that is not true.
    43013: { file: 'suomi.glb', colour: 'satellite', name: 'NOAA 20 (JPSS-1)', catalogue: 'NOAA 20 (JPSS-1)' },
    25994: { file: 'terra.glb', colour: 'satellite', name: 'Terra', catalogue: 'TERRA' },
    27424: { file: 'aqua.glb', colour: 'satellite', name: 'Aqua', catalogue: 'AQUA' },
    28376: { file: 'aura.glb', colour: 'satellite', name: 'Aura', catalogue: 'AURA' },
    // GRACE-FO reuses the GRACE trapezoid-wedge outline. Labelled as what it is, and `generic`
    // so the card can say the drawing is of the sister ship.
    // Sentinel-6 Michael Freilich is a NASA/ESA build and NASA published the model of it, so this
    // one is the spacecraft itself, not a sister ship. Jason-3 (41240) is NOT routed here: it is
    // a Proteus bus, a different shape, and gets its own file.
    46984: { file: 'sentinel6.glb', colour: 'satellite', name: 'Sentinel-6 Michael Freilich', catalogue: 'SENTINEL-6A' },
    // SENTINEL-6B (2026-10-15, batch eleven), launched 17 November 2025: the second of two craft
    // built to one design, so it wears NASA's model of the first, as Spirit wears Opportunity's, and
    // says it is the twin. Read in the live saved data that day: `SENTINEL-6B`, 66514, 2025-264A.
    66514: { file: 'sentinel6.glb', colour: 'satellite', name: 'a Sentinel-6 ocean altimeter, the twin of Sentinel-6 Michael Freilich', catalogue: 'SENTINEL-6B', generic: true },
    43613: { file: 'icesat2.glb', colour: 'satellite', name: 'ICESat-2', catalogue: 'ICESAT-2' },
    // JASON-3 HAS ITS OWN MODEL since 2026-10-15 (batch eleven, public #1077): JPL's "Jason-3 3D
    // Model" (sealevel.jpl.nasa.gov/resources/94/), turned to the app's axes before the bake (the
    // altimeter's dish on +Z, the wings along X, the cells toward +Y), hence `axes: 'app'`. Until
    // then it wore NASA's OSTM/Jason-2 file as the sister ship; that file now draws Jason-2 itself
    // (33105, decommissioned in 2019 and still catalogued: it is in no group the app loads, so the
    // route reaches nothing today, as poes.glb's do not).
    41240: { file: 'jason-3.glb', colour: 'satellite', name: 'Jason-3', catalogue: 'JASON-3', axes: 'app' },
    33105: { file: 'jason.glb', colour: 'satellite', name: 'OSTM/Jason-2', catalogue: 'JASON-2 (OSTM)' },
    43476: { file: 'grace.glb', colour: 'satellite', name: 'a GRACE-series gravity mapper', catalogue: 'GRACE-FO 1', generic: true },
    // The second of the pair (2026-10-15, batch eleven): `GRACE-FO 2`, 43477, in the live saved data
    // that day. The two fly 220 km apart on one orbit and are one design.
    43477: { file: 'grace.glb', colour: 'satellite', name: 'a GRACE-series gravity mapper', catalogue: 'GRACE-FO 2', generic: true },
    // THE ELEVENTH BATCH (2026-10-15, public #1076, #1079): two more agencies' own models, by number,
    // with the names CelesTrak's active group gives them (live saved data that day: `SMAP` 40376,
    // `SORCE` 27651). Each had no route and was the shape of its class.
    //   SMAP   JPL's "SMAP 3D Model" (smap.jpl.nasa.gov/resources/99/): the bus, the spun instrument
    //          platform, the boom and the 6 m reflector, its gold surface drawn SOLID (the file draws
    //          a see-through mesh with a transparent texture; the toon material has no transparency).
    //          Turned before the bake: the bus toward the Earth, the reflector away from it, the
    //          cells toward +Y. The real reflector spins at 14.6 turns a minute; this one does not.
    //   SORCE  NASA 3D Resources' file: a hexagonal body under six radial wings. NOT TURNED: SORCE
    //          pointed its instruments and its wings at the Sun, and the app has no Sun-pointing
    //          attitude for a satellite, so it keeps the seeded constant angle a published mesh gets.
    40376: { file: 'smap.glb', colour: 'satellite', name: 'SMAP', catalogue: 'SMAP', axes: 'app' },
    27651: { file: 'sorce.glb', colour: 'satellite', name: 'SORCE', catalogue: 'SORCE' },
    // NASA's Magnetospheric Multiscale: four spacecraft flying in a tetrahedron, MMS 1 to MMS 4.
    //
    // THIS USED TO BE THE NAME `mms`, WHICH ALSO MATCHED ELARASAT MMS-1 -- a different satellite,
    // from a different country, doing a different job -- because the word-boundary rule accepts
    // `mms` followed by a hyphen. So the app drew NASA's magnetospheric quartet on it,
    // confidently, with nothing on screen saying so. That is the exact failure this file is
    // organised against, and the third time this class of defect has been found in it.
    //
    // The class gate could not help: both are klass `satellite`. A narrower key could not either,
    // because `MMS 1` and `MMS-1` differ only in the separator the rule deliberately ignores.
    // Four ids is the honest fix, and MMS is a fixed four-spacecraft mission, so unlike a
    // constellation the list cannot go stale.
    40482: { file: 'mms.glb', colour: 'satellite', name: 'Magnetospheric Multiscale 1', catalogue: 'MMS 1' },
    40483: { file: 'mms.glb', colour: 'satellite', name: 'Magnetospheric Multiscale 2', catalogue: 'MMS 2' },
    40484: { file: 'mms.glb', colour: 'satellite', name: 'Magnetospheric Multiscale 3', catalogue: 'MMS 3' },
    40485: { file: 'mms.glb', colour: 'satellite', name: 'Magnetospheric Multiscale 4', catalogue: 'MMS 4' },
    // ---------------------------------------------------------------------------------------
    // GLONASS, WHICH THE CATALOGUE CALLS COSMOS.
    //
    // These are navigation satellites and they are mapped BY ID, not by name, for the reason this
    // file keeps running into: `COSMOS nnnn` is not a spacecraft type. A `cosmos` name key would
    // also catch the four Tselina-2 above, the seven Tselina-D on the `visual` layer and everything
    // else the Soviet Union and Russia ever numbered that way. Etalon 1 and 2 are COSMOS too, and
    // they are balls.
    //
    // The list is CelesTrak's own `gnss` group as of 2026-09-12, filtered to the COSMOS names.
    //
    // THE NAMES BELOW ARE NOT THE ONES THAT GROUP GAVE, and that is a trap worth writing down.
    // CelesTrak returns a DIFFERENT OBJECT_NAME for the same object depending on which file you
    // ask for: GROUP=gnss annotates with the orbital slot, `COSMOS 2433 (720)`, while GROUP=active
    // and a CATNR query both say `COSMOS 2433 [GLONASS-M]`. The first version of this block was
    // written from the gnss group and check-model-ids.sh reported ten WRONG before it was, which
    // is the check doing exactly its job on its author.
    //
    // The `catalogue:` field must come from the endpoint the CHECKER uses (CATNR), and that is
    // also the one the app sees, because registry/sources.yaml fetches GROUP=active.
    // 2026-10-08 (public #429): the shape by the block the catalogue's own label states. GLONASS-M is
    // the pressurised drum, GLONASS-K (and K1) the small box; K2 is a larger craft with no row in
    // scene/models.js NAV_SHAPES and keeps the family box.
    // A FILE A BLOCK since batch ten (2026-10-14; public #988), over the build each row had, which stays
    // as what is drawn while the file loads (registry/models.yaml rows `glonass-m`, `glonass-k`):
    //   glonass-m.glb  the drum, 1.63 m across, with the antenna platform at its Earth end and two
    //                  wings of four panels, 30.85 m2 (the maker's number as the MCC sent it to the IGS,
    //                  IGSMAIL-5104; the drum and the craft's 3.05 m from Duan et al. 2020, CC BY 4.0),
    //                  laid out after two CC0 photographs of models. Its 12.6 m span is DERIVED from the
    //                  area: no page opened gives one (the build above uses a catalogue site's 7.8 m).
    //   glonass-k.glb  the Express-1000 box from the maker's own dimensioned drawings (2.66 x 1.6 x
    //                  0.795 m, two wings of two 1.6 x 2.65 m panels, 9.2 m tip to tip), which the
    //                  GLONASS information centre sent to the IGS in 2011 (acc.igs.org/glonass/). NO
    //                  FREE PICTURE. The build above is a catalogue site's 1 x 1 x 2 m.
    // `generic` stays, as on every navigation file (batch six). `axes: 'app'`: the Earth face on +Z,
    // the wings along X, the cells to +Y; HOW BOTH FLY, by the maker's letters: Earth-pointing, the Sun in
    // the body's X-Y plane, 'Solar panels keep up the Sun direction'. K2 (57517, 63130) is a larger
    // craft and keeps the family box. 100460 and 100744 are numbers of 90 000 and up, which
    // data/parsers.js reads as placeholders: the `glonass` name key below routes them by the bracket.
    32275: { build: 'navigation-glonass-m', file: 'glonass-m.glb', colour: 'satellite', name: 'a GLONASS navigation satellite', catalogue: 'COSMOS 2433 [GLONASS-M]', generic: true, made: 'dimensions', axes: 'app' },
    32276: { build: 'navigation-glonass-m', file: 'glonass-m.glb', colour: 'satellite', name: 'a GLONASS navigation satellite', catalogue: 'COSMOS 2432 [GLONASS-M]', generic: true, made: 'dimensions', axes: 'app' },
    32393: { build: 'navigation-glonass-m', file: 'glonass-m.glb', colour: 'satellite', name: 'a GLONASS navigation satellite', catalogue: 'COSMOS 2434 [GLONASS-M]', generic: true, made: 'dimensions', axes: 'app' },
    32395: { build: 'navigation-glonass-m', file: 'glonass-m.glb', colour: 'satellite', name: 'a GLONASS navigation satellite', catalogue: 'COSMOS 2436 [GLONASS-M]', generic: true, made: 'dimensions', axes: 'app' },
    36111: { build: 'navigation-glonass-m', file: 'glonass-m.glb', colour: 'satellite', name: 'a GLONASS navigation satellite', catalogue: 'COSMOS 2456 [GLONASS-M]', generic: true, made: 'dimensions', axes: 'app' },
    36112: { build: 'navigation-glonass-m', file: 'glonass-m.glb', colour: 'satellite', name: 'a GLONASS navigation satellite', catalogue: 'COSMOS 2457 [GLONASS-M]', generic: true, made: 'dimensions', axes: 'app' },
    36402: { build: 'navigation-glonass-m', file: 'glonass-m.glb', colour: 'satellite', name: 'a GLONASS navigation satellite', catalogue: 'COSMOS 2460 [GLONASS-M]', generic: true, made: 'dimensions', axes: 'app' },
    37867: { build: 'navigation-glonass-m', file: 'glonass-m.glb', colour: 'satellite', name: 'a GLONASS navigation satellite', catalogue: 'COSMOS 2476 [GLONASS-M]', generic: true, made: 'dimensions', axes: 'app' },
    37868: { build: 'navigation-glonass-m', file: 'glonass-m.glb', colour: 'satellite', name: 'a GLONASS navigation satellite', catalogue: 'COSMOS 2477 [GLONASS-M]', generic: true, made: 'dimensions', axes: 'app' },
    37869: { build: 'navigation-glonass-m', file: 'glonass-m.glb', colour: 'satellite', name: 'a GLONASS navigation satellite', catalogue: 'COSMOS 2475 [GLONASS-M]', generic: true, made: 'dimensions', axes: 'app' },
    39155: { build: 'navigation-glonass-m', file: 'glonass-m.glb', colour: 'satellite', name: 'a GLONASS navigation satellite', catalogue: 'COSMOS 2485 [GLONASS-M]', generic: true, made: 'dimensions', axes: 'app' },
    39620: { build: 'navigation-glonass-m', file: 'glonass-m.glb', colour: 'satellite', name: 'a GLONASS navigation satellite', catalogue: 'COSMOS 2492 [GLONASS-M]', generic: true, made: 'dimensions', axes: 'app' },
    40001: { build: 'navigation-glonass-m', file: 'glonass-m.glb', colour: 'satellite', name: 'a GLONASS navigation satellite', catalogue: 'COSMOS 2500 [GLONASS-M]', generic: true, made: 'dimensions', axes: 'app' },
    40315: { build: 'navigation-glonass-k', file: 'glonass-k.glb', colour: 'satellite', name: 'a GLONASS navigation satellite', catalogue: 'COSMOS 2501 [GLONASS-K]', generic: true, made: 'dimensions', axes: 'app' },
    41330: { build: 'navigation-glonass-m', file: 'glonass-m.glb', colour: 'satellite', name: 'a GLONASS navigation satellite', catalogue: 'COSMOS 2514 [GLONASS-M]', generic: true, made: 'dimensions', axes: 'app' },
    42939: { build: 'navigation-glonass-m', file: 'glonass-m.glb', colour: 'satellite', name: 'a GLONASS navigation satellite', catalogue: 'COSMOS 2522 [GLONASS-M]', generic: true, made: 'dimensions', axes: 'app' },
    43508: { build: 'navigation-glonass-m', file: 'glonass-m.glb', colour: 'satellite', name: 'a GLONASS navigation satellite', catalogue: 'COSMOS 2527 [GLONASS-M]', generic: true, made: 'dimensions', axes: 'app' },
    43687: { build: 'navigation-glonass-m', file: 'glonass-m.glb', colour: 'satellite', name: 'a GLONASS navigation satellite', catalogue: 'COSMOS 2529 [GLONASS-M]', generic: true, made: 'dimensions', axes: 'app' },
    44299: { build: 'navigation-glonass-m', file: 'glonass-m.glb', colour: 'satellite', name: 'a GLONASS navigation satellite', catalogue: 'COSMOS 2534 [GLONASS-M]', generic: true, made: 'dimensions', axes: 'app' },
    44850: { build: 'navigation-glonass-m', file: 'glonass-m.glb', colour: 'satellite', name: 'a GLONASS navigation satellite', catalogue: 'COSMOS 2544 [GLONASS-M]', generic: true, made: 'dimensions', axes: 'app' },
    45358: { build: 'navigation-glonass-m', file: 'glonass-m.glb', colour: 'satellite', name: 'a GLONASS navigation satellite', catalogue: 'COSMOS 2545 [GLONASS-M]', generic: true, made: 'dimensions', axes: 'app' },
    46805: { build: 'navigation-glonass-k', file: 'glonass-k.glb', colour: 'satellite', name: 'a GLONASS navigation satellite', catalogue: 'COSMOS 2547 [GLONASS-K]', generic: true, made: 'dimensions', axes: 'app' },
    52984: { build: 'navigation-glonass-k', file: 'glonass-k.glb', colour: 'satellite', name: 'a GLONASS navigation satellite', catalogue: 'COSMOS 2557 [GLONASS-K]', generic: true, made: 'dimensions', axes: 'app' },
    54031: { build: 'navigation-glonass-k', file: 'glonass-k.glb', colour: 'satellite', name: 'a GLONASS navigation satellite', catalogue: 'COSMOS 2559 [GLONASS-K]', generic: true, made: 'dimensions', axes: 'app' },
    54377: { build: 'navigation-glonass-m', file: 'glonass-m.glb', colour: 'satellite', name: 'a GLONASS navigation satellite', catalogue: 'COSMOS 2564 [GLONASS-M]', generic: true, made: 'dimensions', axes: 'app' },
    57517: { build: 'navigation', colour: 'satellite', name: 'a GLONASS navigation satellite', catalogue: 'COSMOS 2569 [GLONASS-K2]', generic: true },
    63130: { build: 'navigation', colour: 'satellite', name: 'a GLONASS navigation satellite', catalogue: 'COSMOS 2584 [GLONASS-K2]', generic: true },
    65590: { build: 'navigation-glonass-k', file: 'glonass-k.glb', colour: 'satellite', name: 'a GLONASS navigation satellite', catalogue: 'COSMOS 2596 [GLONASS-K1]', generic: true, made: 'dimensions', axes: 'app' },
    100460: { build: 'navigation-glonass-k', file: 'glonass-k.glb', colour: 'satellite', name: 'a GLONASS navigation satellite', catalogue: 'COSMOS 2619 [GLONASS-K1]', generic: true, made: 'dimensions', axes: 'app' },

    // ---------------------------------------------------------------------------------------
    // THE NASA SCIENCE SET spec 0027 task 9f left open, and the two reasons it was left open.
    //
    // 9f read: "Fermi and CYGNSS skipped -- catalogue names uncertain (FGST? CYGFM0x?) and a name
    // that never matches is a wasted file", and it gave ICON no id at all. Both were answerable in
    // one query each. The catalogue says FGRST (GLAST), not FGST. It says CYGFM01 upward. And ICON
    // is 44628 -- the id 9f floated, 44387, is METEOR-M2 2, which is precisely the failure the
    // `catalogue:` field and check-model-ids.sh exist to catch, caught on paper this time.
    //
    // All six checked live on 2026-09-12 and re-checked by scripts/check-model-ids.sh.
    33053: { file: 'fermi.glb', colour: 'telescope', name: 'the Fermi Gamma-ray Space Telescope', catalogue: 'FGRST (GLAST)' },
    29479: { file: 'hinode.glb', colour: 'telescope', name: 'Hinode', catalogue: 'HINODE (SOLAR-B)' },
    44628: { file: 'icon.glb', colour: 'satellite', name: 'ICON, the Ionospheric Connection Explorer', catalogue: 'ICON' },
    39574: { file: 'gpm.glb', colour: 'satellite', name: 'the GPM Core Observatory', catalogue: 'GPM-CORE' },
    // SeaStar is the spacecraft; SeaWiFS was the instrument; ORBVIEW 2 is what the catalogue calls
    // it. NASA files the model under the spacecraft's build name, which is why every earlier sweep
    // of the NASA index for a catalogue name missed it.
    24883: { file: 'seastar.glb', colour: 'satellite', name: 'SeaStar, which carried SeaWiFS', catalogue: 'ORBVIEW 2 (SEASTAR)' },
    // CYGNSS: eight identical microsatellites launched together, seven still in the catalogue.
    // CYGFM06 (41889) is NOT here -- CelesTrak answers "No GP data found" for it, and an id the
    // catalogue does not have is a mapping that can only ever be wrong.
    41884: { file: 'cygnss.glb', colour: 'satellite', name: 'a CYGNSS hurricane microsatellite', catalogue: 'CYGFM05' },
    41885: { file: 'cygnss.glb', colour: 'satellite', name: 'a CYGNSS hurricane microsatellite', catalogue: 'CYGFM04' },
    41886: { file: 'cygnss.glb', colour: 'satellite', name: 'a CYGNSS hurricane microsatellite', catalogue: 'CYGFM02' },
    41887: { file: 'cygnss.glb', colour: 'satellite', name: 'a CYGNSS hurricane microsatellite', catalogue: 'CYGFM01' },
    41888: { file: 'cygnss.glb', colour: 'satellite', name: 'a CYGNSS hurricane microsatellite', catalogue: 'CYGFM08' },
    41890: { file: 'cygnss.glb', colour: 'satellite', name: 'a CYGNSS hurricane microsatellite', catalogue: 'CYGFM07' },
    41891: { file: 'cygnss.glb', colour: 'satellite', name: 'a CYGNSS hurricane microsatellite', catalogue: 'CYGFM03' },
    // ---------------------------------------------------------------------------------------
    // THE TWENTY-TWO RADAR IMAGERS, which all looked like a box with a dish.
    //
    // A synthetic-aperture radar cannot image what is directly beneath it -- returns from left and
    // right of the ground track would arrive together and could not be told apart -- so every SAR
    // ever flown SQUINTS, and carries a long flat blade of an antenna aimed off to one side. That
    // single constraint is why these twenty-two spacecraft, from four continents and thirty years
    // apart, all look alike, and it is the recognition the shape is built on.
    //
    // `generic: true` and one shape for all of them: they agree about the blade and differ about
    // how wide it is, so the card says "the kind of thing, not this exact one". Proportions are
    // Sentinel-1's published C-SAR, 12.3 m x 0.821 m.
    //
    // THIS ALSO ANSWERS TASK 9g, which found nothing free for Sentinel-1A, Sentinel-1B and the
    // rest of the European set and concluded they "stay generic unless the maintainer finds a licensed
    // source". A licence was never the obstacle for a shape this constrained: nobody had drawn it.
    //
    // ERS-1 and Envisat carried far more than a radar and were here because the blade was still the
    // thing you would recognise them by. Since batch eight (2026-10-14) each has a file of its own,
    // further down, and Sentinel-1 has one just below; the blade is what is drawn while it loads.
    // SENTINEL-1 HAS A FILE OF ITS OWN since batch eight (2026-10-14; public #948): sentinel-1.glb, built
    // in code from the numbers eoPortal and ESA's facts page give (registry/models.yaml row
    // `sentinel-1`): the 3.4 x 1.3 x 1.3 m bus, the 12.3 m x 0.821 m antenna of fourteen tiles on its
    // Earth face, and two wings of five panels, each 10 m long. WHAT THE FILE CORRECTS: the `radar`
    // build took this craft's antenna and gave it a bus of 3.9 x 2.2 x 2.2 m and wings of 4.6 m;
    // the real bus is a third of that across and the real wings reach 21 m tip to tip, further
    // than the antenna is long. The cross the build draws is right, and so is its sideways look.
    // The build stays as what is drawn while the file is on its way. Not `generic` any more.
    // BY NUMBER. The live saved data of 2026-10-12 (data/v1/celestrak-active.cols.json) has
    // SENTINEL-1A, SENTINEL-1C and SENTINEL-1D. SENTINEL-1B (41456) is NOT in it: its mission ended
    // in August 2022 and it is in no group the app loads, so its row is dormant; it is the same
    // design and would wear the same file. ESA's facts page (read 2026-10-14) says Sentinel-1A
    // "ended in June 2026"; CelesTrak still lists it as active, and the route does not judge that.
    // `axes: 'app'`, AND THIS IS HOW THEY FLY: a dawn-dusk orbit, so the Sun is square to the
    // track; the antenna along the track (the app's X), the wings along the craft's Y, which "is
    // aligned with the Sun direction" (eoPortal). THE ROLL IS IN THE FILE: 29.45 degrees about X,
    // the antenna's "mechanical ... off-nadir angle" (cited as 30.25 to 28.65 degrees), its face
    // down and away from the Sun, the cells up and toward it.
    39634: { build: 'radar', file: 'sentinel-1.glb', colour: 'satellite', name: 'Sentinel-1A', catalogue: 'SENTINEL-1A', made: 'dimensions', axes: 'app' },
    41456: { build: 'radar', file: 'sentinel-1.glb', colour: 'satellite', name: 'Sentinel-1B', catalogue: 'SENTINEL-1B', made: 'dimensions', axes: 'app' },
    62261: { build: 'radar', file: 'sentinel-1.glb', colour: 'satellite', name: 'Sentinel-1C', catalogue: 'SENTINEL-1C', made: 'dimensions', axes: 'app' },
    66315: { build: 'radar', file: 'sentinel-1.glb', colour: 'satellite', name: 'Sentinel-1D', catalogue: 'SENTINEL-1D', made: 'dimensions', axes: 'app' },
    // RADARSAT-1 has NASA's own model since 2026-10-08 (public #430): its real bus, wings and 15 m
    // antenna, not the family blade. The id is dormant today: 23710 died in 2013 and is in none of
    // the element groups the app loads (registry/models.yaml says so on its row).
    23710: { file: 'radarsat1.glb', colour: 'satellite', name: 'RADARSAT-1', catalogue: 'RADARSAT-1' },
    32382: { build: 'radar', file: 'radarsat-2.glb', colour: 'satellite', name: 'RADARSAT-2', catalogue: 'RADARSAT-2', made: 'dimensions', axes: 'app' },
    // TERRASAR-X AND TANDEM-X HAVE A FILE OF THEIR OWN since batch seven (2026-10-13; public #979):
    // terrasar-x.glb, built in code from DLR's numbers as eoPortal gives them (registry/models.yaml row
    // `terrasar-x`). WHAT THE FILE CORRECTS: these two are not a blade under a bus with two wings. The
    // craft is a six-sided body 5 m long with NO wings: the 4.8 m antenna lies on one face, 33.8
    // degrees off the nadir, the solar array is fixed on the opposite face, and a 3.3 m boom carries
    // the downlink antenna toward the Earth. The `radar` build stays as what is drawn while the file
    // is on its way. Not `generic` any more: the file is these two craft ("TanDEM-X is identical to
    // its twin", eoPortal). PAZ is the same Airbus platform (release 1.8.0, internal #753): see the number route below.
    // `axes: 'app'`, AND THIS IS HOW THEY FLY: a dawn-dusk orbit, so the Sun is square to the track;
    // the long axis along the track (the app's X, square to the Sun), the array up and toward the Sun,
    // the antenna down and to the side away from it.
    31698: { build: 'radar', file: 'terrasar-x.glb', colour: 'satellite', name: 'TerraSAR-X', catalogue: 'TERRASAR-X', made: 'dimensions', axes: 'app' },
    36605: { build: 'radar', file: 'terrasar-x.glb', colour: 'satellite', name: 'TanDEM-X', catalogue: 'TANDEM-X', made: 'dimensions', axes: 'app' },
    // PAZ WEARS THE SAME FILE since release 1.8.0 (internal #753). eoPortal: "PAZ is an X-band SAR (Synthetic Aperture Radar) spacecraft based on the TerraSAR-X platform",
    // "built on a Service Module (SM) platform based on that of TerraSAR-X and TanDEM-X": the same 5 m by 2.4 m body, the 3.3 m boom and a 4.8 m antenna (0.7 m wide where the file
    // draws 0.8 m); DLR calls the three "almost identical". Airbus built it for Hisdesat and it flies in the TerraSAR-X orbit. By NUMBER (CelesTrak: `PAZ`, 2018-020A); a record with a
    // placeholder number still reaches the name key `paz` below and keeps the blade. Not `generic`: the file is this craft's own design (the registry row `terrasar-x` says so).
    43215: { build: 'radar', file: 'terrasar-x.glb', colour: 'satellite', name: 'PAZ', catalogue: 'PAZ', made: 'dimensions', axes: 'app' },
    // ROLL (internal #78): eoPortal's COSMO-SkyMed page (read 2026-11-14) gives the nominal boresight as "incidence angle about 38 degrees to the right side of the spacecraft ground
    // track", at "a nominal altitude of 619.6 km", the spacecraft steered to point it. The angle at the craft (the look angle from the nadir) follows from the incidence angle i and
    // the orbit radius: asin(6371 / (6371 + 619.6) x sin 38) = 34.1 degrees (a spherical Earth of 6371 km), drawn as 34 to the right of the track (`roll`, scene/models.js
    // rollAboutHeading). It also looks left "for limited periods"; the right is drawn. The other SAR craft below have only ranges of angle published where this was read
    // (RADARSAT-2 20-49 degrees, CSG 20-60, SAOCOM 18-50) and stay level; Sentinel-1 and TerraSAR-X carry their cited angles in the file.
    31598: { build: 'radar', file: 'cosmo-skymed.glb', colour: 'satellite', name: 'COSMO-SkyMed 1', catalogue: 'COSMO-SKYMED 1', made: 'dimensions', axes: 'app', roll: 34 },
    32376: { build: 'radar', file: 'cosmo-skymed.glb', colour: 'satellite', name: 'COSMO-SkyMed 2', catalogue: 'COSMO-SKYMED 2', made: 'dimensions', axes: 'app', roll: 34 },
    33412: { build: 'radar', file: 'cosmo-skymed.glb', colour: 'satellite', name: 'COSMO-SkyMed 3', catalogue: 'COSMO-SKYMED 3', made: 'dimensions', axes: 'app', roll: 34 },
    37216: { build: 'radar', file: 'cosmo-skymed.glb', colour: 'satellite', name: 'COSMO-SkyMed 4', catalogue: 'COSMO-SKYMED 4', made: 'dimensions', axes: 'app', roll: 34 },
    44873: { build: 'radar', file: 'csg.glb', colour: 'satellite', name: 'CSG-1', catalogue: 'CSG-1', made: 'dimensions', axes: 'app' },
    51444: { build: 'radar', file: 'csg.glb', colour: 'satellite', name: 'CSG-2', catalogue: 'CSG-2', made: 'dimensions', axes: 'app' },
    67304: { build: 'radar', file: 'csg.glb', colour: 'satellite', name: 'CSG-3', catalogue: 'CSG-3', made: 'dimensions', axes: 'app' },
    28931: { build: 'radar', colour: 'satellite', name: 'a radar-imaging satellite', catalogue: 'ALOS (DAICHI)', generic: true },
    // ALOS-2 HAS A FILE OF ITS OWN since batch nine (2026-10-14; public #977): alos-2.glb, built in
    // code from JAXA's numbers as eoPortal gives them (registry/models.yaml row `alos-2`): PALSAR-2,
    // 9.9 m by 2.9 m of five panels, UNDER a gold body, two solar paddles of three panels across the
    // track, 16.5 m tip to tip, laid out after a visitor's photograph (CC0) of JAXA's 1/50 model; no
    // JAXA picture was used. The `radar` build stays as what is drawn while the file is on its way.
    // Not `generic`: the file is this craft. ALOS (DAICHI) and ALOS-4 are other craft (ALOS-4's
    // antenna is another size) and keep the blade. `axes: 'app'`: the antenna's face to the Earth,
    // its length along Y, the paddles along X. HOW IT FLIES, in part: in its noon orbit the Sun is in
    // the orbit's plane, so the paddles' axis across the track is square to the Sun, as the app keeps
    // X; the paddles are held at 45 degrees where the real ones turn. THE FILE IS LEVEL: the craft
    // rolls up to 30 degrees left or right for a pass from a nominal Earth-pointing attitude (cited),
    // so no one angle is how it flies.
    // ROLL (internal #78): eoPortal's ALOS-2 page (read 2026-11-14) says "ALOS-2 has a body pointing function of +-30 degrees in the roll axis" and "it is pointing 30 degrees
    // sideways when observing". Drawn rolled 30 degrees to the right of the track (`roll`, scene/models.js rollAboutHeading); it flies either side, and the page names no nominal one.
    // 2026-12-10: ALOS-4 (DAICHI-4) has its own file: alos-4.glb, built in Blender (tools/blender/alos4.py) from JAXA's render as shown on eoPortal and the numbers there
    // (2 990 kg, 10 x 20 x 6.4 m): a gold bus, PALSAR-3 (five gold panels, 10 m) UNDER it with the face to the Earth, two solar paddles of three panels, 20 m tip to tip.
    // Same axes as ALOS-2 below. The `radar` build stays as what is drawn while the file is on its way.
    60182: { build: 'radar', file: 'alos-4.glb', colour: 'satellite', name: 'ALOS-4 (DAICHI-4)', catalogue: 'ALOS-4 (DAICHI-4)', made: 'dimensions', axes: 'app' },
    39766: { build: 'radar', file: 'alos-2.glb', colour: 'satellite', name: 'ALOS-2', catalogue: 'ALOS-2', made: 'dimensions', axes: 'app', roll: 30 },
    // SAOCOM 1A AND 1B HAVE A FILE OF THEIR OWN since batch six (2026-10-13; public #978): saocom.glb,
    // built in code from CONAE's numbers as eoPortal gives them (a 10 m by 3.5 m antenna of seven
    // panels, a 15 m2 solar wing, a body 4.4 m long) and laid out as CONAE's own render has it
    // (CC BY 4.0): the bus lying ACROSS the antenna's back, the wing standing beside it (registry/
    // models.yaml row `saocom`, kind `built-from-dimensions`). The shared `radar` build stays as what
    // is drawn while the file is on its way: Sentinel-1's plan, a blade under a bus with two wings,
    // which SAOCOM is not. Not `generic` any more: the file is these two craft and no other.
    // `axes: 'app'`: the antenna's face to the Earth. NOT AS IT FLIES: the real craft is rolled so
    // the antenna looks to one side of its track; the app's one attitude cannot say a roll.
    43641: { build: 'radar', file: 'saocom.glb', colour: 'satellite', name: 'SAOCOM 1A', catalogue: 'SAOCOM 1A', made: 'dimensions', axes: 'app' },
    46265: { build: 'radar', file: 'saocom.glb', colour: 'satellite', name: 'SAOCOM 1B', catalogue: 'SAOCOM 1B', made: 'dimensions', axes: 'app' },
    // ERS-1 AND ENVISAT HAVE A FILE EACH since batch eight (2026-10-14; public #945, #944), built in
    // code from the numbers on eoPortal's pages (registry/models.yaml rows `ers-1`, `envisat`). The
    // family comment above said they were "here because the blade is still the thing you would
    // recognise them by"; neither is a bus with a blade under it and two wings.
    //   ers-1.glb    a gold payload module (2 x 2 x 3 m) and a silver SPOT platform; the 10 m x 1 m
    //                radar antenna ACROSS the far end, the wind scatterometer's two 3.6 m antennas
    //                in a V beyond it; the altimeter's 1.2 m dish on the Earth face; one solar array
    //                of two panels (11.7 m x 2.4 m) across the end of an arm. ERS-2 is in none
    //                of the saved data files of 2026-10-12 and has no row.
    //   envisat.glb  a 10.5 m gold body with its instruments on the Earth face; the 10 m x 1.3 m
    //                ASAR antenna ACROSS it; the Ka-band dish on a 2 m mast on the side away from
    //                the Earth; one 14 m x 5 m wing beyond the service module, 26 m end to tip.
    // The `radar` build stays as what is drawn while a file is on its way. Not `generic` any more.
    // BOTH ARE DEAD, and the card must not let the drawing say otherwise. ERS-1's mission ended on
    // 10 March 2000; contact with Envisat was lost on 8 April 2012 (eoPortal, both read
    // 2026-10-14). Each file is the craft as it flew while it worked, whole and steady, and nobody
    // steers either now, so `was:` adds that as a sentence of its own after "drawn as"
    // (COPY.drawing.objectWas, as Hitomi's does). Envisat's place in the lists and its "dead since
    // 2012" are data/layers.js's and are not touched.
    // `axes: 'app'`: the instruments to the Earth, the body and its one array along X, the radar
    // antenna along Y. AS THEY FLEW the body lay across the track and the array turned about its
    // arm once an orbit; the app keeps X square to the Sun and does not turn the array.
    21574: { build: 'radar', file: 'ers-1.glb', colour: 'satellite', name: 'ERS-1', catalogue: 'ERS-1', made: 'dimensions', was: 'ers1', axes: 'app' },
    27386: { build: 'radar', file: 'envisat.glb', colour: 'satellite', name: 'Envisat', catalogue: 'ENVISAT', made: 'dimensions', was: 'envisat', axes: 'app' },

    // ---------------------------------------------------------------------------------------
    // SEVEN MORE RADAR IMAGERS, BY ID, and they are split between the two shapes -- which is the
    // whole reason the split exists.
    //
    // THE BLADE:
    //   SEASAT 1, 1978, the first civilian synthetic-aperture radar ever flown and on the
    //   `visual` layer. Its antenna is "a 10.74-m (along-track) by 2.16-m (cross-track) planar
    //   array" -- the flat side-looking blade, forty-eight years before Sentinel-1's, which is
    //   what makes this family a family.
    //   RCM 1, 2 and 3, the RADARSAT Constellation: "a unidirectional electronically steerable
    //   planar phased-array SAR antenna", 6.98 m.
    //
    // THE UMBRELLA:
    //   RISAT-2B, 2BR1 and 2BR2 carry, in ISRO's own words, "the X-Band SAR with a radial rib
    //   reflector 3.6 m mesh antenna". Same job as the blade, opposite hardware.
    //
    // BY ID RATHER THAN BY NAME, for a reason the catalogue makes concrete. `risat` as a key is
    // SAFE today -- wordMatch rejects TIGRISAT and BRISAT, which contain the letters and are an
    // Iraqi CubeSat and an Indonesian communications satellite -- and it would still be wrong,
    // because RISAT-1 flew a PLANAR active array and would take the umbrella if it ever returned
    // to the catalogue. A key that is right about every object that exists today and wrong about
    // one that might is a key worth not writing.
    // SEASAT HAS ITS OWN SHAPE since 2026-10-13 (public #946): an Agena stage 21 m long with the first
    // radar antenna flown in orbit hung off its side, which is nothing like the bus-and-blade the
    // `radar` build draws for RCM. seasat.glb: the trunk generated from JPL's artist's concept, the
    // wings, the antenna, the sticks and the dishes built in code. The build is what is drawn first.
    // `axes: 'app'` since batch three: the sensor module and its antennas are on the file's +Z, which
    // the app turns to the Earth, as the craft flew (the Agena's engine to the zenith).
    10967: { build: 'radar', file: 'seasat.glb', colour: 'satellite', name: 'Seasat', catalogue: 'SEASAT 1', made: 'render', axes: 'app' },
    44322: { build: 'radar', file: 'rcm.glb', colour: 'satellite', name: 'RCM-1', catalogue: 'RCM-1', made: 'dimensions', axes: 'app' },
    44323: { build: 'radar', file: 'rcm.glb', colour: 'satellite', name: 'RCM-3', catalogue: 'RCM-3', made: 'dimensions', axes: 'app' },
    44324: { build: 'radar', file: 'rcm.glb', colour: 'satellite', name: 'RCM-2', catalogue: 'RCM-2', made: 'dimensions', axes: 'app' },
    44233: { build: 'radar-mesh', colour: 'satellite', name: 'a radar imager with a mesh reflector', catalogue: 'RISAT-2B', generic: true },
    44857: { build: 'radar-mesh', colour: 'satellite', name: 'a radar imager with a mesh reflector', catalogue: 'RISAT-2BR1', generic: true },
    46905: { build: 'radar-mesh', colour: 'satellite', name: 'a radar imager with a mesh reflector', catalogue: 'RISAT-2BR2', generic: true },

    // ---------------------------------------------------------------------------------------
    // ACS3, NASA's Advanced Composite Solar Sail System, on the `visual` layer -- a 9 m square of
    // film is a very large very bright flat thing, which is the whole point of a sail and the
    // reason it is on that layer.
    //
    // `build:` and NOT generic. NASA ships `3D Models/Solar Sail Concept`, public domain, and it
    // was fetched, looked at and REJECTED: it is an octagon, and ACS3 is a square with booms along
    // the diagonals. A procedural shape from ACS3's own published numbers -- 80 m^2, "about 9
    // meters on a side", two booms "spanning the diagonal" -- is closer to the object than
    // somebody's drawing of a different object, so the card's "drawn from published dimensions
    // for ACS3" is the true sentence here.
    59588: { build: 'solarsail', colour: 'satellite', name: 'ACS3, a solar sail', catalogue: 'ACS3' },

    // THE NINE LASER-RANGING SPHERES, which were all drawn as a box bus with a dish and two wings.
    //
    // These are solid balls studded with retroreflectors. No wings, no antenna, no instrument,
    // nothing that moves; a ground station fires a laser at them and times the flash coming back.
    // They are the only spheres in the catalogue and they had the least sphere-like shape in it.
    //
    // ONE SHAPE, NINE SIZES, and `generic: true` because of that: AJISAI is 2.15 m, Etalon 1.29 m,
    // LAGEOS 0.60 m, LARES 0.36 m, Starlette, Stella and WESTPAC 0.24 m. Size on screen encodes
    // class here and never metres, so one ball serves all nine -- and the card says "the kind of
    // thing, not this exact one" rather than implying we modelled each.
    //
    // AJISAI is the one on `visual`: it carries 318 mirrors as well as its corner cubes and
    // FLASHES as it rotates, which is why a person outside can see it.
    // Etalon 1 and 2 are catalogued as COSMOS 1989 and COSMOS 2024, which is one more reminder
    // that a COSMOS number says nothing about what the spacecraft is.
    // LARES-2 had no row here until batch three: the id it is often given, 52307, is STARLINK-3755.
    //
    // AJISAI AND THE TWO LAGEOS HAVE THEIR OWN SURFACES since 2026-10-13 (public #947): the surface
    // is the whole of what these are. Both files were built in code, with no generator (registry
    // rows `ajisai` and `lageos`, kind `built-from-dimensions`). lageos.glb: a 60 cm ball with 426
    // cube corners, each ring at its published colatitude with its published count; LAGEOS 2 is
    // "an identical S/C" (eoPortal), so the two wear one file. ajisai.glb: 2.15 m, 318 flat mirrors
    // and 120 reflector panels of 1 436 cubes; the counts are published and the placement is not,
    // and the row says so. Not `generic` any more. The other six balls keep the one shape: nobody
    // had built their surfaces then (batch three did, below). The build is what is drawn first.
    16908: { build: 'sphere', file: 'ajisai.glb', colour: 'satellite', name: 'Ajisai', catalogue: 'AJISAI (EGS)', made: 'dimensions' },
    8820: { build: 'sphere', file: 'lageos.glb', colour: 'satellite', name: 'LAGEOS', catalogue: 'LAGEOS 1', made: 'dimensions' },
    22195: { build: 'sphere', file: 'lageos.glb', colour: 'satellite', name: 'LAGEOS', catalogue: 'LAGEOS 2', made: 'dimensions' },
    // THE OTHER SIX, AND LARES-2, HAVE THEIR OWN SURFACES since batch three (2026-10-13): five files,
    // each built in code from what the International Laser Ranging Service's mission page (NASA-hosted)
    // says of its ball, with no generator (registry rows `starlette`, `lares`, `lares2`, `etalon`,
    // `westpac`, kind `built-from-dimensions`). No route keeps the one plain ball any more; it is
    // what each draws while its file is on its way.
    //   starlette.glb  24 cm, 60 cubes, three on each of twenty triangular plates. Starlette and
    //                  Stella wear it: the page gives both one description ("60 identical").
    //   lares.glb      36.4 cm, 92 cubes in the rows of the mission's own table (1, 5, 10, 14, 16 a
    //                  hemisphere, each at its latitude and first longitude).
    //   lares2.glb     42.4 cm, 303 cubes. THE COUNT IS PUBLISHED AND THE PLACEMENT IS OURS (the table
    //                  of coordinates is a scan nobody here read), and the row says so, as Ajisai's does.
    //   etalon.glb     1.294 m, 2 146 cubes in 306 arrays. Counts published, placement ours. Etalon 1
    //                  and 2 wear it.
    //   westpac.glb    a 182 mm ball under sixty baffle tubes, 245 mm over them, three on each face
    //                  of an icosahedron: the one ball that is not smooth.
    // LARES-2 IS 53105 in the catalogue saved on 2026-10-12 ("LARES-2"); the id it is often given,
    // 52307, is STARLINK-3755, which is why it had no row before. scripts/check-model-ids.sh holds it.
    // Larets (27944) and the Calspheres have no row: no page read gives Larets's arrangement, and
    // the ILRS has no page for a Calsphere.
    7646: { build: 'sphere', file: 'starlette.glb', colour: 'satellite', name: 'Starlette', catalogue: 'STARLETTE', made: 'dimensions' },
    22824: { build: 'sphere', file: 'starlette.glb', colour: 'satellite', name: 'Stella', catalogue: 'STELLA', made: 'dimensions' },
    38077: { build: 'sphere', file: 'lares.glb', colour: 'satellite', name: 'LARES', catalogue: 'LARES', made: 'dimensions' },
    53105: { build: 'sphere', file: 'lares2.glb', colour: 'satellite', name: 'LARES-2', catalogue: 'LARES-2', made: 'dimensions' },
    19751: { build: 'sphere', file: 'etalon.glb', colour: 'satellite', name: 'Etalon 1', catalogue: 'COSMOS 1989 (ETALON 1)', made: 'dimensions' },
    20026: { build: 'sphere', file: 'etalon.glb', colour: 'satellite', name: 'Etalon 2', catalogue: 'COSMOS 2024 (ETALON 2)', made: 'dimensions' },
    25398: { build: 'sphere', file: 'westpac.glb', colour: 'satellite', name: 'WESTPAC', catalogue: 'WESTPAC', made: 'dimensions' },

    // ---------------------------------------------------------------------------------------
    // TSELINA-2, the eighteen of them still in the catalogue.
    //
    // The `visual` layer -- things bright enough to go outside and see -- carries eighteen COSMOS
    // records, and they are NOT one kind of spacecraft. Four are Tselina-2 (3 200 kg, Zenit-2,
    // ~71 deg) and seven are its predecessor Tselina-D (2 000 kg, Tsyklon-3, ~82.5 deg), which is
    // a different bus. Putting this model on the 82.5 deg ones because they are also COSMOS and
    // also Soviet ELINT would be exactly the confident lie this file exists to prevent, so they
    // are not here and keep the generic shape.
    //
    // Membership is Gunter's Space Page's Tselina-2 launch table, joined to the catalogue on
    // COSPAR id on 2026-09-12; every NORAD id below came back from CelesTrak with the name in its
    // `catalogue:` field on that date, and scripts/check-model-ids.sh re-checks them live.
    // Kosmos 1714 (1985-121A) is in the family and is NOT here: its query could not be read that
    // day, and an id nobody has checked is the kind of id that shipped wrong twice before.
    //
    // No `generic:` flag: this is the spacecraft, not a family stand-in. Kosmos 1603 and 1656 are
    // the first two of the family and flew on Proton rather than Zenit-2, which changed how they
    // got up and not what they are.
    15333: { file: 'tselina2.glb', colour: 'satellite', name: 'Kosmos 1603, a Tselina-2 listening satellite', catalogue: 'COSMOS 1603' },
    15755: { file: 'tselina2.glb', colour: 'satellite', name: 'Kosmos 1656, a Tselina-2 listening satellite', catalogue: 'COSMOS 1656' },
    17973: { file: 'tselina2.glb', colour: 'satellite', name: 'Kosmos 1844, a Tselina-2 listening satellite', catalogue: 'COSMOS 1844' },
    19119: { file: 'tselina2.glb', colour: 'satellite', name: 'Kosmos 1943, a Tselina-2 listening satellite', catalogue: 'COSMOS 1943' },
    19649: { file: 'tselina2.glb', colour: 'satellite', name: 'Kosmos 1980, a Tselina-2 listening satellite', catalogue: 'COSMOS 1980' },
    20624: { file: 'tselina2.glb', colour: 'satellite', name: 'Kosmos 2082, a Tselina-2 listening satellite', catalogue: 'COSMOS 2082' },
    22219: { file: 'tselina2.glb', colour: 'satellite', name: 'Kosmos 2219, a Tselina-2 listening satellite', catalogue: 'COSMOS 2219' },
    22284: { file: 'tselina2.glb', colour: 'satellite', name: 'Kosmos 2227, a Tselina-2 listening satellite', catalogue: 'COSMOS 2227' },
    22565: { file: 'tselina2.glb', colour: 'satellite', name: 'Kosmos 2237, a Tselina-2 listening satellite', catalogue: 'COSMOS 2237' },
    22802: { file: 'tselina2.glb', colour: 'satellite', name: 'Kosmos 2263, a Tselina-2 listening satellite', catalogue: 'COSMOS 2263' },
    23087: { file: 'tselina2.glb', colour: 'satellite', name: 'Kosmos 2278, a Tselina-2 listening satellite', catalogue: 'COSMOS 2278' },
    23404: { file: 'tselina2.glb', colour: 'satellite', name: 'Kosmos 2297, a Tselina-2 listening satellite', catalogue: 'COSMOS 2297' },
    23704: { file: 'tselina2.glb', colour: 'satellite', name: 'Kosmos 2322, a Tselina-2 listening satellite', catalogue: 'COSMOS 2322' },
    24297: { file: 'tselina2.glb', colour: 'satellite', name: 'Kosmos 2333, a Tselina-2 listening satellite', catalogue: 'COSMOS 2333' },
    25406: { file: 'tselina2.glb', colour: 'satellite', name: 'Kosmos 2360, a Tselina-2 listening satellite', catalogue: 'COSMOS 2360' },
    26069: { file: 'tselina2.glb', colour: 'satellite', name: 'Kosmos 2369, a Tselina-2 listening satellite', catalogue: 'COSMOS 2369' },
    28352: { file: 'tselina2.glb', colour: 'satellite', name: 'Kosmos 2406, a Tselina-2 listening satellite', catalogue: 'COSMOS 2406' },
    31792: { file: 'tselina2.glb', colour: 'satellite', name: 'Kosmos 2428, a Tselina-2 listening satellite', catalogue: 'COSMOS 2428' },
    // 0077 W1-a: begin
    // THEMIS (release 1.3.0, public #549): NASA's own model of the probe (NASA 3D Resources, the THEMIS
    // folder), baked with its own colours; registry/models.yaml row `themis`. The five probes are one design;
    // three are in CelesTrak's active group (read in the live saved data, 2026-10-20). Not turned: the probes
    // spin, and the file's axes say nothing about which way.
    30580: { file: 'themis.glb', colour: 'satellite', name: 'THEMIS A', catalogue: 'THEMIS A' },
    30797: { file: 'themis.glb', colour: 'satellite', name: 'THEMIS D', catalogue: 'THEMIS D' },
    30798: { file: 'themis.glb', colour: 'satellite', name: 'THEMIS E', catalogue: 'THEMIS E' },
    // THE SHENZHOU ORBITAL MODULE FLYING ALONE (public #1089): each crew leaves it in orbit when it goes home.
    // Built here from the cited metres of shenzhou.glb's front third (row `shenzhou-orbital`); by number, the
    // three in the live saved data of 2026-10-20. Not `generic`: each is that module. Not turned: it flies
    // uncontrolled, and nobody publishes its attitude.
    66515: { file: 'shenzhou-orbital.glb', colour: 'station', name: 'the orbital module of Shenzhou 21', catalogue: 'SZ-21 MODULE', made: 'dimensions' },
    67481: { file: 'shenzhou-orbital.glb', colour: 'station', name: 'the orbital module of Shenzhou 20', catalogue: 'SZ-20 MODULE', made: 'dimensions' },
    69328: { file: 'shenzhou-orbital.glb', colour: 'station', name: 'the orbital module of Shenzhou 22', catalogue: 'SZ-22 MODULE', made: 'dimensions' },
    // 0077 W1-a: end
    // 0077 W3-b: begin
    // FOUR ESA AND EUMETSAT EARTH EXPLORERS (release 1.3.0 W3-b; public #955, #956, #1101, #993), each BUILT in
    // code from cited metres and looked-at pictures (registry/models.yaml rows `earthcare`, `biomass`, `swarm`,
    // `metop-sg-a`): no agency publishes a model of them under terms that allow a derivative. Each had no route and
    // wore the class shape of a satellite. All four to the app's axes (`axes: 'app'`: +Z the Earth face, the wing
    // along X with its cells toward +Y), so each flies as its procedural stand-in did, Earth face down.
    //   earthcare.glb   EarthCARE: the radar's dish out in front (+X), the lidar and the radiometer on the Earth
    //                   face, five panels trailing along -X. TRUE: the radar and the lidar look straight down, the
    //                   wing trails. NOT TRUE: the app's +X is square to the Sun and the Earth, not the direction
    //                   of flight, and the real wing turns about its axis to follow the Sun.
    //   biomass.glb     Biomass: the 12 m reflector over the bus on its boom, its hollow toward the feed on the
    //                   bus's wall; the wing along +X. NOT TRUE: the real radar looks to one side (the craft rolls).
    //   swarm.glb       Swarm A, B and C, one design: the flat floor to the Earth, the arrays as the roof, the
    //                   boom along -X. The real boom trails along the track; the app's X is not the track.
    //   metop-sg-a.glb  MetOp-SG A1: the instruments to the Earth, the wing out to the side along -X. Not
    //                   MetOp-B or -C (metop.glb above), and the B satellites are not this shape.
    // Each is `W3B` (beside GPS_FILE: a satellite's colour, made from dimensions, the app's axes), so the six
    // rows cost the boot graph fewer bytes (registry/budgets.yaml deployed_boot_js_bytes); no `catalogue:`
    // here, which nothing reads.
    59908: { ...W3B, file: 'earthcare.glb', name: 'EarthCARE' },
    63772: { ...W3B, file: 'biomass.glb', name: 'Biomass' },
    39451: { ...W3B, file: 'swarm.glb', name: 'Swarm B' },
    39452: { ...W3B, file: 'swarm.glb', name: 'Swarm A' },
    39453: { ...W3B, file: 'swarm.glb', name: 'Swarm C' },
    65159: { ...W3B, file: 'metop-sg-a.glb', name: 'MetOp-SG A1' },
    // 0077 W3-b: end
    // 0078 r14-m4: begin
    // TEN WEATHER AND EARTH-OBSERVATION DESIGNS (release 1.4.0 stage r14-m4; public #1114, #1115, #1116, #1117, #1118, #1119, #1112,
    // #1113), each BUILT in code from cited metres and looked-at pictures (registry/models.yaml rows `meteosat-msg`, `fengyun-2`,
    // `mtg-i`, `mtg-s`, `insat-3d`, `gk2a`, `gk2b`, `meteor-m2`, `midori-2`, `resurs-dk1`): no agency was found to publish a model of
    // any of them under terms that allow a derivative. They wore the class shape of a satellite or the geostationary bus. All to the
    // app's axes (`axes: 'app'`: +Z the Earth face, the wings along X, their cells toward +Y); the two spinning drums (Meteosat
    // Second Generation and Fengyun-2, ONE builder) have their spin axis along X and the radiometer's opening toward +Z.
    // NOT TRUE of any of them: the wings turn to the Sun, and the drums spin (100 rpm); the app draws one attitude.
    //   meteosat-msg.glb  METEOSAT-9, -10, -11 (MSG-2, -3, -4). Not METEOSAT-8 (MSG-1, out of use).
    //   fengyun-2.glb     FENGYUN 2G and 2H.            mtg-i.glb  METEOSAT-12 (MTG-I1); MTG-I2 by name, below.   mtg-s.glb  MTG-S1.
    //   insat-3d.glb      INSAT-3D, -3DR, -3DS.         gk2a.glb  GEO-KOMPSAT-2A.   gk2b.glb  GEO-KOMPSAT-2B (another payload on the bus).
    //   meteor-m2.glb     METEOR-M 2, M2 2, M2 3, M2 4 (one bus; the instrument fits differ in details not told apart at the app's close-up).
    //   midori-2.glb      MIDORI II (ADEOS-II).         resurs-dk1.glb  RESURS-DK 1.
    28912: { ...R14M4, file: 'meteosat-msg.glb', name: 'Meteosat-9' },
    38552: { ...R14M4, file: 'meteosat-msg.glb', name: 'Meteosat-10' },
    40732: { ...R14M4, file: 'meteosat-msg.glb', name: 'Meteosat-11' },
    40367: { ...R14M4, file: 'fengyun-2.glb', name: 'Fengyun-2G' },
    43491: { ...R14M4, file: 'fengyun-2.glb', name: 'Fengyun-2H' },
    54743: { ...R14M4, file: 'mtg-i.glb', name: 'Meteosat-12 (MTG-I1)' },
    64723: { ...R14M4, file: 'mtg-s.glb', name: 'MTG-S1' },
    39216: { ...R14M4, file: 'insat-3d.glb', name: 'INSAT-3D' },
    41752: { ...R14M4, file: 'insat-3d.glb', name: 'INSAT-3DR' },
    58990: { ...R14M4, file: 'insat-3d.glb', name: 'INSAT-3DS' },
    43823: { ...R14M4, file: 'gk2a.glb', name: 'GEO-KOMPSAT-2A' },
    45246: { ...R14M4, file: 'gk2b.glb', name: 'GEO-KOMPSAT-2B' },
    40069: { ...R14M4, file: 'meteor-m2.glb', name: 'Meteor-M No.2' },
    44387: { ...R14M4, file: 'meteor-m2.glb', name: 'Meteor-M No.2-2' },
    57166: { ...R14M4, file: 'meteor-m2.glb', name: 'Meteor-M No.2-3' },
    59051: { ...R14M4, file: 'meteor-m2.glb', name: 'Meteor-M No.2-4' },
    27597: { ...R14M4, file: 'midori-2.glb', name: 'Midori II (ADEOS-II)' },
    29228: { ...R14M4, file: 'resurs-dk1.glb', name: 'Resurs-DK 1' },
    // 0078 r14-m4: end
    // 0078 r14-m5: begin
    // EARTH IMAGERS (release 1.4.0 stage r14-m5; public #976, #1148, #1149, #1150, #1151, #1152, #1147), each BUILT in
    // code from cited metres and looked-at pictures (registry/models.yaml rows `worldview-3`, `blacksky-gen2`,
    // `satellogic-newsat`, `planet-pelican`, `hawkeye360-block1`, `ghgsat-c`, `gaofen-1`), by number and only for the numbers that are
    // that design (`W3B` above: a satellite's colour, made from dimensions, the app's axes: +Z the Earth face).
    //   WorldView-3 only: WorldView-1 and -2 (same bus, other heights), GeoEye-1 (SA-200HP) and Legion (500 series) are not.
    //   BlackSky Global-2 to -19 (the first two generations, 55 to 60 kg); not the Gen-3 craft (Global-31 and later).
    //   Satellogic NewSat: all 18 (one form factor, 0.51 x 0.57 x 0.82 m). Planet Pelican: all 9 (one platform).
    //   HawkEye 360 Hawk-A, -B, -C (the Pathfinder block); not the later, larger blocks.
    //   GHGSat-C1 to -C8 (SFL's NEMO bus); not C12 and C13. Gaofen-1 only, not Gaofen-1 02, 03, 04.
    40115: R14_WV3,
    // 2026-11-16: WorldView-1 and -2 had no shape at all. They are on the same Ball BCP 5000 bus and shorter (3.6 and 4.3 m against 5.7 m: the row `worldview-3` of
    // registry/models.yaml, which is why they were not given the file as their own), so they wear it as a stand-in, `generic`, and the name says what differs.
    32060: { ...R14_WV3, name: 'WorldView-3, a taller craft on the same bus', catalogue: 'WORLDVIEW-1 (WV-1)', generic: true },
    35946: { ...R14_WV3, name: 'WorldView-3, a taller craft on the same bus', catalogue: 'WORLDVIEW-2 (WV-2)', generic: true },
    43812: R14_BSK,
    44499: R14_BSK,
    47971: R14_BSK,
    49469: R14_BSK,
    49772: R14_BSK,
    49773: R14_BSK,
    49949: R14_BSK,
    49950: R14_BSK,
    52196: R14_BSK,
    55982: R14_BSK,
    55983: R14_BSK,
    52184: R14_SAT,
    55047: R14_SAT,
    55048: R14_SAT,
    56201: R14_SAT,
    56202: R14_SAT,
    56203: R14_SAT,
    56944: R14_SAT,
    56966: R14_SAT,
    59122: R14_SAT,
    60493: R14_SAT,
    60498: R14_SAT,
    60500: R14_SAT,
    62640: R14_SAT,
    66692: R14_SAT,
    66740: R14_SAT,
    66743: R14_SAT,
    68432: R14_SAT,
    68442: R14_SAT,
    58296: R14_PEL,
    62631: R14_PEL,
    65315: R14_PEL,
    65316: R14_PEL,
    66667: R14_PEL,
    66703: R14_PEL,
    69018: R14_PEL,
    69019: R14_PEL,
    69871: R14_PEL,
    // PLEIADES 1A AND 1B HAVE THEIR OWN SHAPE since release 1.7.8 (public #973): pleiades.glb was BUILT HERE, in code, from eoPortal's cited numbers (the three
    // 2.3 m by 1.0 m arrays at 120 degrees on a hexagonal bus, the 65 cm Korsch telescope, three star trackers, the X-band horn) and read off CNES's pictures,
    // looked at only (registry/models.yaml row `pleiades`, kind `built-from-dimensions`): a gold-blanketed hexagonal bus with a taper, the white baffle and bore
    // of the telescope on the Earth face, white radiators, three fixed arrays. By NUMBER, so Pleiades Neo (48268, 49070, another bus) keeps the generic satellite.
    // `axes: 'app'`: +Z toward the Earth (the aperture), the arrays on the zenith end with their cells toward the zenith as they fly (NOT +Y: from the +Y sunward view two
    // arrays spread along X seen at a grazing angle).
    38012: { file: 'pleiades.glb', colour: 'satellite', name: 'Pleiades 1A', catalogue: 'PLEIADES 1A', made: 'dimensions', axes: 'app' },
    39019: { file: 'pleiades.glb', colour: 'satellite', name: 'Pleiades 1B', catalogue: 'PLEIADES 1B', made: 'dimensions', axes: 'app' },
    // SPOT 6 AND SPOT 7 HAVE THEIR OWN SHAPE since release 1.7.8 (public #974): spot67.glb was BUILT HERE, in code, from the cited metres (eoPortal and ESA:
    // body 1.55 x 1.75 x 2.7 m, 5.4 m2 of panels, two 200 mm NAOMI telescopes) and read off EADS Astrium's, ISRO's and Airbus's pictures, looked at only
    // (registry/models.yaml row `spot-6-7`, kind `built-from-dimensions`): a gold-blanketed box, the two telescope baffles on the Earth face, the Isoflux
    // dish, the adapter cone, three flat panels standing off the body round its long axis. By NUMBER, so SPOT 1 to 5 and the Pleiades pair (other buses)
    // keep what they had. `axes: 'app'`: +Z the Earth face (the baffles), the adapter at -Z, the +X panel's cells toward +Y.
    38755: R178_SPOT,
    40053: R178_SPOT,
    // SKYSAT C SERIES HAS ITS OWN SHAPE since release 1.7.8 (public #975): skysat.glb was BUILT HERE, in code, from eoPortal's numbers (the C generation's 60 x 60 x 95 cm
    // body, 110 kg, the 35 cm Cassegrain telescope behind the aperture ring on one end, body-mounted cells, the aperture cover that opens out as a flap carrying the dish
    // antenna) and read off Space Systems Loral's and Skybox's pictures, looked at only (registry/models.yaml row `skysat`, kind `built-from-dimensions`): a cuboid with cells
    // on all four side faces, the aperture ring and secondary on its Earth face, the cover flap with its dish and bipod, an aluminium band with a star-tracker baffle and four
    // thrusters, the launcher ring on the opposite end. By NUMBER, the twelve C-series craft CelesTrak lists as SKYSAT-C1 to -C12 (the lead to confirm each number and name against
    // the live catalogue). NOT SkySat-A and -B (39418, 40072): the prototypes are 15 cm shorter, have no propulsion band and blue cells in three stacked panels a face (eoPortal,
    // Figure 2 and Table 3); and not the six 2020 craft (SkySat-16 to -21, the same C bus), whose numbers were not in the issue and which the lead may add by the same constant.
    // Not Planet's Doves (Flock, the 3U cubesats), not the Pelican. `axes: 'app'`: the aperture face toward the Earth (+Z), the cover flap and the thruster band on +X, cells on all four sides.
    41601: { ...R178_SKY, catalogue: 'SKYSAT-C1' },
    41771: { ...R178_SKY, catalogue: 'SKYSAT-C4' },
    41772: { ...R178_SKY, catalogue: 'SKYSAT-C5' },
    41773: { ...R178_SKY, catalogue: 'SKYSAT-C2' },
    41774: { ...R178_SKY, catalogue: 'SKYSAT-C3' },
    42987: { ...R178_SKY, catalogue: 'SKYSAT-C11' },
    42988: { ...R178_SKY, catalogue: 'SKYSAT-C10' },
    42989: { ...R178_SKY, catalogue: 'SKYSAT-C9' },
    42990: { ...R178_SKY, catalogue: 'SKYSAT-C8' },
    42991: { ...R178_SKY, catalogue: 'SKYSAT-C7' },
    42992: { ...R178_SKY, catalogue: 'SKYSAT-C6' },
    43797: { ...R178_SKY, catalogue: 'SKYSAT-C12' },
    // BEIDOU-3 MEO HAS A SHAPE OF ITS OWN since release 1.7.8 (public #987, earlier notes #429, #513): beidou-3-meo.glb was BUILT HERE, in code, from the dimensions Satellite
    // Navigation (2021) tabulates for CAST's craft (a 1.68 x 1.30 x 1.30 m box with a 1.00 x 1.30 x 0.85 m block on its Earth face, 20.44 m2 of cells: two wings of three 1.68 x 2.03 m
    // panels, 15.5 m tip to tip) and from CAST's render and mechanical drawing in ESA's IGS-workshop slides (looked at only): the round L-band array of cups on the Earth block, the laser
    // retroreflector, the inter-satellite-link array, the separation ring on the far deck, V yokes (registry/models.yaml row `beidou-3-meo`, kind `built-from-dimensions`).
    // ONE FILE, TWO MAKERS: the file is CAST's type. The twelve craft Gunter's Space Page lists as CAST's (M1 to M6, M13, M14, M17, M18, M23, M24) wear it as themselves; the eight M7 to M12,
    // M15 and M16 are SECM's smaller type (about 2.8 x 0.92 x 1.35 m, 10.8 m2 of cells, many small elements on the Earth face) and the other eight (M19 to M22, M25 to M28) were not
    // confirmed either way: those wear it with `generic: true`, so the card says 'the kind of thing', as every navigation file does. By NUMBER, so BeiDou-2 and the G/IGSO craft keep
    // what they had. `axes: 'app'`: the Earth block at +Z, the wings along X, the cells toward +Y.
    43001: { file: 'beidou-3-meo.glb', colour: 'satellite', name: 'BeiDou-3 M1', catalogue: 'BEIDOU-3 M1', made: 'dimensions', axes: 'app' },  // 2017-069A, CAST
    43002: { file: 'beidou-3-meo.glb', colour: 'satellite', name: 'BeiDou-3 M2', catalogue: 'BEIDOU-3 M2', made: 'dimensions', axes: 'app' },  // 2017-069B, CAST
    43107: { file: 'beidou-3-meo.glb', colour: 'satellite', name: 'BeiDou-3 M7', catalogue: 'BEIDOU-3 M7', generic: true, made: 'dimensions', axes: 'app' },  // 2018-003A, SECM
    43108: { file: 'beidou-3-meo.glb', colour: 'satellite', name: 'BeiDou-3 M8', catalogue: 'BEIDOU-3 M8', generic: true, made: 'dimensions', axes: 'app' },  // 2018-003B, SECM
    43207: { file: 'beidou-3-meo.glb', colour: 'satellite', name: 'BeiDou-3 M4', catalogue: 'BEIDOU-3 M4', made: 'dimensions', axes: 'app' },  // 2018-018A, CAST
    43208: { file: 'beidou-3-meo.glb', colour: 'satellite', name: 'BeiDou-3 M3', catalogue: 'BEIDOU-3 M3', made: 'dimensions', axes: 'app' },  // 2018-018B, CAST
    43245: { file: 'beidou-3-meo.glb', colour: 'satellite', name: 'BeiDou-3 M9', catalogue: 'BEIDOU-3 M9', generic: true, made: 'dimensions', axes: 'app' },  // 2018-029A, SECM
    43246: { file: 'beidou-3-meo.glb', colour: 'satellite', name: 'BeiDou-3 M10', catalogue: 'BEIDOU-3 M10', generic: true, made: 'dimensions', axes: 'app' },  // 2018-029B, SECM
    43581: { file: 'beidou-3-meo.glb', colour: 'satellite', name: 'BeiDou-3 M5', catalogue: 'BEIDOU-3 M5', made: 'dimensions', axes: 'app' },  // 2018-062A, CAST
    43582: { file: 'beidou-3-meo.glb', colour: 'satellite', name: 'BeiDou-3 M6', catalogue: 'BEIDOU-3 M6', made: 'dimensions', axes: 'app' },  // 2018-062B, CAST
    43602: { file: 'beidou-3-meo.glb', colour: 'satellite', name: 'BeiDou-3 M12', catalogue: 'BEIDOU-3 M12', generic: true, made: 'dimensions', axes: 'app' },  // 2018-067A, SECM
    43603: { file: 'beidou-3-meo.glb', colour: 'satellite', name: 'BeiDou-3 M11', catalogue: 'BEIDOU-3 M11', generic: true, made: 'dimensions', axes: 'app' },  // 2018-067B, SECM
    43622: { file: 'beidou-3-meo.glb', colour: 'satellite', name: 'BeiDou-3 M13', catalogue: 'BEIDOU-3 M13', made: 'dimensions', axes: 'app' },  // 2018-072A, CAST
    43623: { file: 'beidou-3-meo.glb', colour: 'satellite', name: 'BeiDou-3 M14', catalogue: 'BEIDOU-3 M14', made: 'dimensions', axes: 'app' },  // 2018-072B, CAST
    43647: { file: 'beidou-3-meo.glb', colour: 'satellite', name: 'BeiDou-3 M16', catalogue: 'BEIDOU-3 M16', generic: true, made: 'dimensions', axes: 'app' },  // 2018-078A, SECM
    43648: { file: 'beidou-3-meo.glb', colour: 'satellite', name: 'BeiDou-3 M15', catalogue: 'BEIDOU-3 M15', generic: true, made: 'dimensions', axes: 'app' },  // 2018-078B, SECM
    43706: { file: 'beidou-3-meo.glb', colour: 'satellite', name: 'BeiDou-3 M17', catalogue: 'BEIDOU-3 M17', made: 'dimensions', axes: 'app' },  // 2018-093A, CAST
    43707: { file: 'beidou-3-meo.glb', colour: 'satellite', name: 'BeiDou-3 M18', catalogue: 'BEIDOU-3 M18', made: 'dimensions', axes: 'app' },  // 2018-093B, CAST
    44542: { file: 'beidou-3-meo.glb', colour: 'satellite', name: 'BeiDou-3 M24', catalogue: 'BEIDOU-3 M24', made: 'dimensions', axes: 'app' },  // 2019-061A, CAST
    44543: { file: 'beidou-3-meo.glb', colour: 'satellite', name: 'BeiDou-3 M23', catalogue: 'BEIDOU-3 M23', made: 'dimensions', axes: 'app' },  // 2019-061B, CAST
    44793: { file: 'beidou-3-meo.glb', colour: 'satellite', name: 'BeiDou-3 M22', catalogue: 'BEIDOU-3 M22', generic: true, made: 'dimensions', axes: 'app' },  // 2019-078A, unconfirmed
    44794: { file: 'beidou-3-meo.glb', colour: 'satellite', name: 'BeiDou-3 M21', catalogue: 'BEIDOU-3 M21', generic: true, made: 'dimensions', axes: 'app' },  // 2019-078B, unconfirmed
    44864: { file: 'beidou-3-meo.glb', colour: 'satellite', name: 'BeiDou-3 M19', catalogue: 'BEIDOU-3 M19', generic: true, made: 'dimensions', axes: 'app' },  // 2019-090A, unconfirmed
    44865: { file: 'beidou-3-meo.glb', colour: 'satellite', name: 'BeiDou-3 M20', catalogue: 'BEIDOU-3 M20', generic: true, made: 'dimensions', axes: 'app' },  // 2019-090B, unconfirmed
    58654: { file: 'beidou-3-meo.glb', colour: 'satellite', name: 'BeiDou-3 M28', catalogue: 'BEIDOU-3 M28', generic: true, made: 'dimensions', axes: 'app' },  // 2023-207A, unconfirmed
    58655: { file: 'beidou-3-meo.glb', colour: 'satellite', name: 'BeiDou-3 M26', catalogue: 'BEIDOU-3 M26', generic: true, made: 'dimensions', axes: 'app' },  // 2023-207B, unconfirmed
    61186: { file: 'beidou-3-meo.glb', colour: 'satellite', name: 'BeiDou-3 M25', catalogue: 'BEIDOU-3 M25', generic: true, made: 'dimensions', axes: 'app' },  // 2024-168B, unconfirmed
    61187: { file: 'beidou-3-meo.glb', colour: 'satellite', name: 'BeiDou-3 M27', catalogue: 'BEIDOU-3 M27', generic: true, made: 'dimensions', axes: 'app' },  // 2024-168C, unconfirmed
    // BEIDOU-3 IGSO AND GEO (release 1.8.0, public #1153): beidou-3-igso.glb was BUILT HERE, in code, from the body the China Satellite Navigation Office's metadata gives for the IGSO craft
    // (2.098 x 2.358 m across, 3.602 m long, as Xia et al. 2022 quote it) and 17.7 m2 of cells a wing, and from CSNO's rendering of the craft on orbit (CC BY 4.0, in that paper) and two
    // museum mockups: the round array on the Earth deck, a white panel on the Sun face, a hexagonal lattice reflector on a boom and two dishes, all looking at the Earth, and two wings of
    // three panels (registry/models.yaml row `beidou-3-igso`). THE THREE IGSO CRAFT wear it as themselves; the four GEO craft (G1 to G4) fly the same bus type, whose size Springer's table gives alike
    // for both, but no page opened shows their layout, so they wear it with `generic: true`, the kind of thing. BeiDou-2's craft are DFH-3A (another bus) and keep what they had.
    44204: { file: 'beidou-3-igso.glb', colour: 'satellite', name: 'BeiDou-3 IGSO-1', catalogue: 'BEIDOU-3 IGSO-1', made: 'dimensions', axes: 'app' },  // 2019-023A
    44337: { file: 'beidou-3-igso.glb', colour: 'satellite', name: 'BeiDou-3 IGSO-2', catalogue: 'BEIDOU-3 IGSO-2', made: 'dimensions', axes: 'app' },  // 2019-035A
    44709: { file: 'beidou-3-igso.glb', colour: 'satellite', name: 'BeiDou-3 IGSO-3', catalogue: 'BEIDOU-3 IGSO-3', made: 'dimensions', axes: 'app' },  // 2019-073A
    43683: { file: 'beidou-3-igso.glb', colour: 'satellite', name: 'BeiDou-3 G1', catalogue: 'BEIDOU-3 G1', generic: true, made: 'dimensions', axes: 'app' },  // 2018-085A, geostationary, same bus type
    45344: { file: 'beidou-3-igso.glb', colour: 'satellite', name: 'BeiDou-3 G2', catalogue: 'BEIDOU-3 G2', generic: true, made: 'dimensions', axes: 'app' },  // 2020-017A
    45807: { file: 'beidou-3-igso.glb', colour: 'satellite', name: 'BeiDou-3 G3', catalogue: 'BEIDOU-3 G3', generic: true, made: 'dimensions', axes: 'app' },  // 2020-040A
    56564: { file: 'beidou-3-igso.glb', colour: 'satellite', name: 'BeiDou-3 G4', catalogue: 'BEIDOU-3 G4', generic: true, made: 'dimensions', axes: 'app' },  // 2023-066A
    43765: R14_HAWK,
    43794: R14_HAWK,
    43799: R14_HAWK,
    46278: R14_GHG,
    47509: R14_GHG,
    52737: R14_GHG,
    52746: R14_GHG,
    52744: R14_GHG,
    56204: R14_GHG,
    56209: R14_GHG,
    56186: R14_GHG,
    39150: R14_GF1,
    // 0078 r14-m5: end
    // 0077 W3-a: begin
    // NASA SCIENCE CRAFT (release 1.3.0, stage W3-a; public #1090, #1091, #1092, #1094, #1110). NASA 3D Resources has
    // none of the five (its 1 583 paths read 2026-10-20), so each is built here from cited dimensions and photographs
    // (`made: 'dimensions'`; rows `iris`, `timed`, `tracers`, `sert-2`, `isis-1`), by number, only for the numbers that
    // are that craft (names as the live saved data of 2026-10-20 has them). `axes: 'app'`: each file was built to the
    // app's axes (+Z the Earth face, the wings along X with their cells to +Y), so it flies as the procedural shape did.
    39197: { file: 'iris.glb', colour: 'telescope', name: 'IRIS, the Interface Region Imaging Spectrograph', catalogue: 'IRIS', made: 'dimensions', axes: 'app' },
    26998: { file: 'timed.glb', colour: 'satellite', name: 'TIMED', catalogue: 'TIMED', made: 'dimensions', axes: 'app' },
    // The two TRACERS craft are one design: one file serves both.
    64870: { file: 'tracers.glb', colour: 'satellite', name: 'TRACERS 1', catalogue: 'TRACERS 1', made: 'dimensions', axes: 'app' },
    64873: { file: 'tracers.glb', colour: 'satellite', name: 'TRACERS 2', catalogue: 'TRACERS 2', made: 'dimensions', axes: 'app' },
    // SERT 2 flew, and is still in orbit, ATTACHED TO ITS AGENA STAGE: the catalogued object is the pair, and so is the file.
    4327: { file: 'sert-2.glb', colour: 'satellite', name: 'SERT 2 on its Agena stage', catalogue: 'SERT 2', made: 'dimensions', axes: 'app' },
    // ISIS 1 SPUN, and nobody publishes its attitude now: not turned (no `axes`), it keeps the seeded constant angle.
    3669: { file: 'isis-1.glb', colour: 'satellite', name: 'ISIS 1', catalogue: 'ISIS 1', made: 'dimensions' },
    // 0077 W3-a: end
    // 0078 r14-m6: begin
    // RELEASE 1.4.0, STAGE M6 (2026-10-27; public #1137 to #1146): ten files for the national Earth-observation craft, each built in code from cited numbers and laid out
    // after free pictures (INPE's gallery, KARI's KOGL Type 1 photographs, ISRO's GODL-India photographs and renders, VNIIEM's CC0 schematic); share-alike pictures were looked at only.
    // Rows: registry/models.yaml `cbers-4` ... `resurs-p`. `axes: 'app'`: the Earth face on +Z, the panels along X, the cells to +Y; each row says what is not as the craft flies.
    // Not mapped: KANOPUS-V-IK (infrared cameras), RESURS-DK 1, CARTOSAT-1 and -3, CBERS 1 to 3 keep the generic shape; OCEANSAT-2 was built and HELD (one CAD view is all there is to draw it from).
    40336: { file: 'cbers-4.glb', colour: 'satellite', name: 'CBERS-4', catalogue: 'CBERS 4', made: 'dimensions', axes: 'app' },
    44883: { file: 'cbers-4a.glb', colour: 'satellite', name: 'CBERS-4A', catalogue: 'CBERS 4A', made: 'dimensions', axes: 'app' },
    47699: { file: 'amazonia-1.glb', colour: 'satellite', name: 'Amazonia-1', catalogue: 'AMAZONIA 1', made: 'dimensions', axes: 'app' },
    38338: { file: 'kompsat-3.glb', colour: 'satellite', name: 'KOMPSAT-3', catalogue: 'ARIRANG-3 (KOMPSAT-3)', made: 'dimensions', axes: 'app' },
    40536: { file: 'kompsat-3.glb', colour: 'satellite', name: 'KOMPSAT-3A', catalogue: 'KOMPSAT-3A', made: 'dimensions', axes: 'app' },
    39227: { file: 'kompsat-5.glb', colour: 'satellite', name: 'KOMPSAT-5', catalogue: 'ARIRANG-5 (KOMPSAT-5)', made: 'dimensions', axes: 'app' },
    32783: { file: 'cartosat-2.glb', colour: 'satellite', name: 'Cartosat-2A', catalogue: 'CARTOSAT-2A', made: 'dimensions', axes: 'app' },
    36795: { file: 'cartosat-2.glb', colour: 'satellite', name: 'Cartosat-2B', catalogue: 'CARTOSAT-2B', made: 'dimensions', axes: 'app' },
    41599: { file: 'cartosat-2.glb', colour: 'satellite', name: 'Cartosat-2C', catalogue: 'CARTOSAT-2C', made: 'dimensions', axes: 'app' },
    41948: { file: 'cartosat-2.glb', colour: 'satellite', name: 'Cartosat-2D', catalogue: 'CARTOSAT-2D', made: 'dimensions', axes: 'app' },
    42767: { file: 'cartosat-2.glb', colour: 'satellite', name: 'Cartosat-2E', catalogue: 'CARTOSAT-2E', made: 'dimensions', axes: 'app' },
    43111: { file: 'cartosat-2.glb', colour: 'satellite', name: 'Cartosat-2F', catalogue: 'CARTOSAT-2F', made: 'dimensions', axes: 'app' },
    37387: { file: 'resourcesat-2.glb', colour: 'satellite', name: 'Resourcesat-2', catalogue: 'RESOURCESAT-2', made: 'dimensions', axes: 'app' },
    41877: { file: 'resourcesat-2.glb', colour: 'satellite', name: 'Resourcesat-2A', catalogue: 'RESOURCESAT-2A', made: 'dimensions', axes: 'app' },
    54361: { file: 'eos-06.glb', colour: 'satellite', name: 'EOS-06', catalogue: 'EOS-6 (OCEANSAT-3)', made: 'dimensions', axes: 'app' },
    43180: { file: 'kanopus-v.glb', colour: 'satellite', name: 'Kanopus-V 3', catalogue: 'KANOPUS-V 3', made: 'dimensions', axes: 'app' },
    43181: { file: 'kanopus-v.glb', colour: 'satellite', name: 'Kanopus-V 4', catalogue: 'KANOPUS-V 4', made: 'dimensions', axes: 'app' },
    43876: { file: 'kanopus-v.glb', colour: 'satellite', name: 'Kanopus-V 5', catalogue: 'KANOPUS-V 5', made: 'dimensions', axes: 'app' },
    43877: { file: 'kanopus-v.glb', colour: 'satellite', name: 'Kanopus-V 6', catalogue: 'KANOPUS-V 6', made: 'dimensions', axes: 'app' },
    59371: { file: 'resurs-p.glb', colour: 'satellite', name: 'Resurs-P 4', catalogue: 'RESURS-P 4', made: 'dimensions', axes: 'app' },
    62430: { file: 'resurs-p.glb', colour: 'satellite', name: 'Resurs-P 5', catalogue: 'RESURS-P 5', made: 'dimensions', axes: 'app' },
    // 0078 r14-m6: end
    // b190-earthsci: begin (release 1.9.0)
    // ASTROSAT HAS ITS OWN SHAPE since release 1.9.0 (public #970): astrosat.glb was BUILT HERE, in code, from ISRO's cited metres (the cuboid bus 1.96 x 1.75 x 1.30 m, two wings of two
    // 1.4 x 1.8 m panels) and eoPortal's instrument sizes, and read off ISRO's CAD view and clean-room photographs (GODL-India, looked at; registry/models.yaml row `astrosat`,
    // kind `built-from-dimensions`): the gold bus, the stack of two UVIT tubes, the SXT, three LAXPC, the CZTI and the SSM plates, the side hardware, the adapter and four
    // panels. `axes: 'app'`: +X the array axis, the stack at -Z (the telescope rule: it looks away from the Earth), the cells toward +Y (the arrays turned 90 degrees about their
    // drive from ISRO's flat deployed pose, as the real drive turns them to the Sun). Not `generic`: it is this craft.
    40930: { file: 'astrosat.glb', colour: 'telescope', name: 'AstroSat', catalogue: 'ASTROSAT', made: 'dimensions', axes: 'app' },
    // GOSAT (IBUKI) HAS ITS OWN SHAPE since release 1.9.0 (public #959): gosat.glb was BUILT HERE, in code, from JAXA's cited metres (3.7 x 1.8 x 2.0 m without the adapter, 13.7 m tip to tip)
    // and read off JAXA's illustrations and the photographs of its Tsukuba exhibit (looked at; registry/models.yaml row `gosat`, kind `built-from-dimensions`): two gold boxes, the
    // TANSO-FTS hood and the CAI on the Earth face, two three-section paddles on A-frame trusses. By NUMBER, so GOSAT-2 (43672) and GOSAT-GW (64694), later craft on other buses,
    // keep what they had. `axes: 'app'`: +Z the Earth face, the 3.7 m along Y (the ring at -Y), +X the paddle axis, the cells toward +Y.
    33492: { file: 'gosat.glb', colour: 'satellite', name: 'GOSAT (Ibuki)', catalogue: 'GOSAT (IBUKI)', made: 'dimensions', axes: 'app' },
    // MICROCARB HAS ITS OWN SHAPE since release 1.9.0 (public #961): microcarb.glb was BUILT HERE, in code, from eoPortal's cited metres (0.6 x 0.8 x 1.0 m, the payload 0.4 m) and read off
    // CNES's CAD drawings of its four faces and its artwork (looked at; registry/models.yaml row `microcarb`, kind `built-from-dimensions`): a gold Myriade platform with its antennas and
    // ring, the silver optical housing with the oval baffle of the cryogenic radiator, the star tracker, a notched two-panel array (its size ESTIMATED: the page gives none).
    // `axes: 'app'`: +Z the Earth wall (X-band), +X the array axis, the cells and the payload deck toward +Y, the PAS610 ring at -Y.
    64899: { file: 'microcarb.glb', colour: 'satellite', name: 'MicroCarb', catalogue: 'MICROCARB', made: 'dimensions', axes: 'app' },
    // b190-earthsci: end
  },
  horizons: {
    '-31': { file: 'voyager.glb', colour: 'probe', name: 'Voyager 1' },
    '-32': { file: 'voyager.glb', colour: 'probe', name: 'Voyager 2' },
    '-61': { file: 'juno.glb', colour: 'probe', name: 'Juno' },
    // Ended missions and the two Pioneers (2026-10-06, issue #431): each has a record now because
    // each has a file of its own path (site/data/eph, propagate/ephemeris.js). NASA publishes one
    // Pioneer model, of Pioneer 10; Pioneer 11 is its sister craft of the same design.
    '-82': { file: 'cassini.glb', colour: 'probe', name: 'Cassini' },
    '-77': { file: 'galileo.glb', colour: 'probe', name: 'Galileo' },
    '-23': { file: 'pioneer.glb', colour: 'probe', name: 'Pioneer 10' },
    '-24': { file: 'pioneer.glb', colour: 'probe', name: 'Pioneer 11' },
    '-96': { file: 'parker.glb', colour: 'probe', name: 'Parker Solar Probe' },
    // BOTH a build and a file, and this is the one row that has both. Until 2026-10-05 it was the
    // procedural shape alone (buildJwst in scene/models.js), because a loaded model was painted in
    // one colour for its class and JWST without the contrast between gold, silver and dark is a
    // brown lump -- which is what shipped until 2026-09-20. A file now keeps its own colours
    // (scripts/bake-own-colours.mjs), so NASA's mesh is the picture: eighteen gold segments, the
    // tripod, the five-layer shield. The build stays as what is drawn while the file is in flight
    // (heroes.js acquire), so a slow connection sees a Webb-shaped thing and then a better one.
    '-170': { build: 'jwst', file: 'jwst.glb', colour: 'telescope', name: 'James Webb Space Telescope' },
    '-21': { file: 'soho.glb', colour: 'telescope', name: 'SOHO' },
    '-74': { file: 'mro.glb', colour: 'probe', name: 'Mars Reconnaissance Orbiter' },
    // NASA's printable parts for New Horizons (science.nasa.gov/3d-resources/new-horizons, read 2026-10-10),
    // assembled and baked into new-horizons.glb (registry/models.yaml says how). Until 2026-10-10 there was
    // no file and this named only the PROCEDURAL shape; it stays as what is drawn while the file is on its
    // way, as JWST's does (heroes.js acquire).
    '-98': { build: 'new-horizons', file: 'new-horizons.glb', colour: 'probe', name: 'New Horizons', axes: 'app' }, // 0077 W1-a: NASA's parts rebuilt with the drawings' dish and tripod, turned to the app's axes (row `new-horizons`)
    // Three of the twelve craft added on 2026-09-22 as the generic probe, which NASA publishes a
    // model of (issue #431). OSIRIS-APEX is the OSIRIS-REx spacecraft under its second mission's
    // name -- the same vehicle, so this is its model and not a stand-in. NASA's STEREO model is
    // one drawing for two near-identical craft; STEREO-A is the one still flying.
    '-85': { file: 'lro.glb', colour: 'probe', name: 'Lunar Reconnaissance Orbiter' },
    '-64': { file: 'osiris-rex.glb', colour: 'probe', name: 'OSIRIS-APEX' },
    '-234': { file: 'stereo.glb', colour: 'probe', name: 'STEREO-A' },
    // 2026-10-07 (internal #389, public #438 and #431): five craft that each got a record the day
    // their NASA mesh did. Spitzer and Kepler are switched off and still in their orbits of the
    // Sun; Roman launched on 30 August 2026; Mars Odyssey circles Mars; Dawn is drawn inside
    // the years of its own path (site/data/eph), like Cassini.
    '-79': { file: 'spitzer.glb', colour: 'telescope', name: 'Spitzer Space Telescope' },
    '-227': { file: 'kepler.glb', colour: 'telescope', name: 'Kepler' },
    '-211': { file: 'roman.glb', colour: 'telescope', name: 'Nancy Grace Roman Space Telescope' },
    '-53': { file: 'odyssey.glb', colour: 'probe', name: 'Mars Odyssey' },
    '-203': { file: 'dawn.glb', colour: 'probe', name: 'Dawn' },
    // 2026-10-08 (public #431): four more ended missions, each drawn inside the years of its path.
    // MAVEN: on its last tracked orbit of Mars; its row says nobody knows where on it (data/sample.js LOST_ORBITERS).
    '-202': { file: 'maven.glb', colour: 'probe', name: 'MAVEN' },
    '-226': { file: 'rosetta.glb', colour: 'probe', name: 'Rosetta' },
    '-93': { file: 'near.glb', colour: 'probe', name: 'NEAR Shoemaker' },
    // 2026-12-10 (internal #888): five more ended missions, each drawn inside the years of its own path (site/data/eph) with NASA's mesh.
    '-236': { file: 'messenger.glb', colour: 'probe', name: 'MESSENGER' },
    '-55': { file: 'ulysses.glb', colour: 'probe', name: 'Ulysses' },
    '-30': { file: 'deep-space-1.glb', colour: 'probe', name: 'Deep Space 1' },
    '-12': { file: 'ladee.glb', colour: 'probe', name: 'LADEE' },
    '-40': { file: 'clementine.glb', colour: 'probe', name: 'Clementine' },
    '-29': { file: 'stardust.glb', colour: 'probe', name: 'Stardust' },
    '-140': { file: 'deep-impact.glb', colour: 'probe', name: 'Deep Impact' },
    // Mars 2020 in cruise: NASA's file is the rover, and what flew between the planets was a
    // closed capsule under a ring of solar cells. A procedural shape from the one published
    // length (scene/models.js buildMars2020Cruise), with nothing to upgrade to.
    '-168': { build: 'mars-2020-cruise', file: 'mars-2020-cruise.glb', colour: 'probe', name: 'Mars 2020 in cruise', made: 'dimensions' }, // 2026-12-11: its own file (tools/blender/mars2020_cruise.py), from NASA/JPL's render of the cruise configuration; the build stays as what is drawn while the file loads
    // EUROPA CLIPPER (2026-10-15, batch eleven, public #1075): NASA's own model (science.nasa.gov,
    // "Europa Clipper 3D Model", credit NASA VTAD), until then the generic probe. Turned before the
    // bake so the 3 m high-gain dish is +Z and the 30.5 m of wings lie along X with the cells toward
    // +Y, hence `axes: 'app'`: it flies as the procedural probe did, the dish toward the world the
    // stage is centred on (the Earth from the Earth's stage). The record is data/sample.js
    // `deep-europa-clipper`, Horizons -159.
    '-159': { file: 'europa-clipper.glb', colour: 'probe', name: 'Europa Clipper', axes: 'app' },
    // FIVE DEEP-SPACE PROBES WITH LARGE ARRAYS (2026-10-15, batch twelve, public #1080 to #1084), until
    // then the generic probe. No agency publishes a model of any of them under terms that allow a
    // derivative (registry/models.yaml says what was looked for), so each is BUILT here in code from
    // cited numbers (`made: 'dimensions'`: the card says "drawn as Psyche" and "shape built from
    // published dimensions and pictures; details simplified"). Each is built to the app's axes: the
    // high-gain dish on +Z, the wings along X with their cells ALSO toward +Z (the wings turned on their
    // axis to face the way the dish does; Lucy's round arrays do, as NASA draws them), so each flies as
    // the generic probe did (`earth-dish`, +Z at the centre of the stage: the Sun in the Solar System's
    // view, where cells square to the dish would stand edge-on to the light). The records
    // are data/sample.js `deep-psyche`, `deep-lucy`, `deep-juice`, `deep-hera`, and BepiColombo's (data/deepcraft.later.js `deep-bepicolombo`).
    // BepiColombo came apart at Mercury: the transfer module was dropped before orbit insertion on 21
    // November 2026 and the two orbiters separated on 9 December. JPL Horizons -121 is ESA's Mercury
    // Planetary Orbiter alone since then ("MPO-BepiColombo", revised 8 December 2026), so it wears the MPO
    // (3D collections, 12 Dec 2026); JAXA's Mio wears its own file by name (`named.mio` below). The cruise
    // stack (bepicolombo.glb) was retired: no record can wear it again.
    '-255': { file: 'psyche.glb', colour: 'probe', name: 'Psyche', made: 'dimensions', axes: 'app' },
    '-49': { file: 'lucy.glb', colour: 'probe', name: 'Lucy', made: 'dimensions', axes: 'app' },
    '-28': { file: 'juice.glb', colour: 'probe', name: 'JUICE', made: 'dimensions', axes: 'app' },
    '-121': { file: 'bepicolombo-mpo.glb', colour: 'probe', name: 'BepiColombo\u2019s Mercury Planetary Orbiter', made: 'dimensions', axes: 'app' },
    '-91': { file: 'hera.glb', colour: 'probe', name: 'Hera', made: 'dimensions', axes: 'app' },
    // 0077 W1-b: begin
    // FOUR MORE DEEP-SPACE CRAFT BUILT FROM DIMENSIONS (2026-10-20, release 1.3.0 W1-b, public #1085 to
    // #1088). Mars Express, Hayabusa2 and Hope were the generic probe; Gaia was its procedural shape
    // (scene/models.js buildGaia), which stays as what is drawn while the file is in flight, as
    // JWST's does. No agency publishes a model of any of the four under terms that allow a
    // derivative (registry/models.yaml says what was looked for), so each is BUILT here from cited
    // numbers (`made: 'dimensions'`), to the app's axes: +Z the dish (Gaia: the Sun side of its
    // shield, with its cells and its antenna) and the cells with it, the wings along X. The records
    // are data/sample.js `deep-mars-express`, `deep-gaia`, `deep-hayabusa2`, `deep-hope`.
    '-41': { file: 'mars-express.glb', colour: 'probe', name: 'Mars Express', made: 'dimensions', axes: 'app' },
    '-139479': { build: 'gaia', file: 'gaia.glb', colour: 'telescope', name: 'Gaia', made: 'dimensions', axes: 'app' },
    '-37': { file: 'hayabusa2.glb', colour: 'probe', name: 'Hayabusa2', made: 'dimensions', axes: 'app' },
    '-62': { file: 'hope.glb', colour: 'probe', name: 'Hope (Emirates Mars Mission)', made: 'dimensions', axes: 'app' },
    // 0077 W1-b: end
    // r172-probes: begin
    // TWO ENDED MISSIONS DRAWN FROM THEIR OWN PATHS (release 1.7.2; internal #1076, public #267), each BUILT in
    // code from NASA's published numbers and NASA's own pictures (`made: 'dimensions'`; no agency model of
    // either exists, registry/models.yaml says what was looked for). Mariner 2 flies with its mast and its cells
    // on +Z (the Sun's side, which is how it flew) and its wings along X; the Galileo probe, closed in its
    // aeroshell, has its heat shield's nose on +Z (it entered nose first, at the world the stage is centred on).
    // The records are data/sample.js `deep-mariner-2` and `deep-galileo-probe`, drawn only inside the years of
    // their paths (site/data/eph).
    '-2': { file: 'mariner-2.glb', colour: 'probe', name: 'Mariner 2', made: 'dimensions', axes: 'app' },
    '-344': { file: 'galileo-probe.glb', colour: 'probe', name: 'Galileo Probe', made: 'dimensions', axes: 'app' },
    // r172-probes: end
  },
  /**
   * Matched on the catalogue NAME rather than a catalogue number, deliberately.
   *
   * A wrong NORAD id shows the wrong spacecraft, confidently, and nothing on screen would say so
   * -- which is the one failure this project is organised against. Catalogue names are noisy but
   * self-correcting: a name that stops matching shows the generic model, which is honest.
   * Keys are lower-cased substrings of the catalogue name.
   */
  named: {
    // JAXA's Mio, BepiColombo's magnetospheric orbiter, on its own since 9 December 2026 (3D collections, 12 Dec 2026).
    // By name because JPL Horizons carries no record of it (searched 2026-12-12); the class gate keeps it off anything
    // that is not a probe. Built from published dimensions (registry/models.yaml `bepicolombo-mio`).
    'mio': { file: 'bepicolombo-mio.glb', colour: 'probe', name: 'Mio, BepiColombo\u2019s magnetospheric orbiter', klass: ['probe'], made: 'dimensions', axes: 'app' },
    // Two ended missions with NASA's own mesh and no path (internal #888, 2026-12-20): JPL Horizons holds none for either, so their records
    // (data/sample.js UNTRACKED_PAST_CRAFT) are placed at no date and these files are worn by nothing the map draws until a path exists.
    // By name, as Mio is, because neither record has a Horizons id; the class gate keeps both keys off anything that is not a probe.
    'mars global surveyor': { file: 'mars-global-surveyor.glb', colour: 'probe', name: 'Mars Global Surveyor', klass: ['probe'] },
    'magellan': { file: 'magellan.glb', colour: 'probe', name: 'Magellan', klass: ['probe'] },
    // 0079 c2: begin -- THE VOSTOK MODELS OF THE MOMENTS (release 1.5.0, stage r15-c2; internal #1051). Four files for the player of stage C1 to load by id
    // and to take apart by node name (registry/models.yaml rows r7-8k72k, vostok-3ka, vostok-seat, vostok-chutes: `parts`, `attach`, `engines`). THEY ARE NOT
    // ROUTES TO ANY CATALOGUE OBJECT: the class gate `moment` is a class no record has, so no record of the app ever matches these keys. They are here so that the
    // look probe `r15-c2` can wear them on a stand-in record (`sat-25544.as.r7-8k72k`) and photograph them through the app's own loader, light and finish.
    'r7 8k72k': { file: 'r7-8k72k.glb', build: 'stage', colour: 'rocket', name: 'the R-7 8K72K Vostok-K launcher', klass: ['moment'], made: 'dimensions' },
    'vostok 3ka': { file: 'vostok-3ka.glb', build: 'stage', colour: 'station', name: 'the Vostok 3KA spacecraft', klass: ['moment'], made: 'dimensions' },
    'vostok seat': { file: 'vostok-seat.glb', build: 'stage', colour: 'station', name: 'the Vostok ejection seat', klass: ['moment'], made: 'dimensions' },
    'vostok chutes': { file: 'vostok-chutes.glb', build: 'stage', colour: 'station', name: 'the parachutes of Vostok', klass: ['moment'], made: 'dimensions' },
    // 0079 c2: end
    // 0078 r14-m1: begin -- SIX SPENT STAGES WITH THEIR OWN SHAPES (release 1.4.0, stage r14-m1; public #1160, #1164 to #1167, #1169).
    // Built in code from published dimensions and Commons photographs (registry/models.yaml, tools/stage-builder/): the Kosmos-3M
    // second stage, the Delta II second stage (Delta K), the Common Centaur of Atlas V, the Centaur D of Atlas-Centaur, the Falcon 9
    // second stage and the H-IIA second stage. They sit ABOVE `r/b` because the first key that matches wins; every one is gated to
    // klass `rocket`, and `build: 'stage'` is the shape drawn while the file is on its way (and what the card says if it never comes).
    // `made: 'dimensions'` makes the card say the shape was built from published dimensions; `axes: 'app'` keeps the tumble the
    // generic stage has: a dead stage has no attitude control. The stages of the same catalogue families that are NOT drawn here keep
    // the generic stage: DELTA 2 R/B(2) is a Star-48 motor and SL-12 R/B(1) Proton's third stage (all decayed; the Blok DM's auxiliary
    // motors are `SL-12 R/B(AUX MOTOR)`). The Zenit-2, Tsyklon-3, Long March 2C, 2D and 4, Blok DM, Briz-M and Fregat stages have their own files since
    // collection D2 (below, 11 Dec 2026), when public photographs became usable as references to look at. The PSLV fourth stage has had its own
    // file since release 1.8.0 (below): ISRO's photographs, GODL-India, show it.
    'sl-8 r/b': { file: 'kosmos3m-stage2.glb', build: 'stage', colour: 'rocket', name: 'a Kosmos-3M second stage', klass: ['rocket'], made: 'dimensions', axes: 'app' },
    'delta 2 r/b(2)': { build: 'stage', colour: 'rocket', name: 'a spent rocket stage', klass: ['rocket'], generic: true },
    'delta 2 r/b': { file: 'delta2-stage.glb', build: 'stage', colour: 'rocket', name: 'a Delta II second stage', klass: ['rocket'], made: 'dimensions', axes: 'app' },
    'atlas 5 centaur r/b': { file: 'atlas5-centaur.glb', build: 'stage', colour: 'rocket', name: 'an Atlas V Centaur upper stage', klass: ['rocket'], made: 'dimensions', axes: 'app' },
    'atlas centaur r/b': { file: 'centaur-d.glb', build: 'stage', colour: 'rocket', name: 'a Centaur D upper stage', klass: ['rocket'], made: 'dimensions', axes: 'app' },
    'falcon 9 r/b': { file: 'falcon9-stage2.glb', build: 'stage', colour: 'rocket', name: 'a Falcon 9 second stage', klass: ['rocket'], made: 'dimensions', axes: 'app' },
    'h-2a r/b': { file: 'h2a-stage2.glb', build: 'stage', colour: 'rocket', name: 'an H-IIA second stage', klass: ['rocket'], made: 'dimensions', axes: 'app' },
    // Release 1.8.0 (public #1171): the PS4, the stage that stays in orbit; `pslv r/b` also reaches PSLV R/B(1), the same stage, and never PSLV-CA R/B or PSLV DEB (debris class).
    'pslv r/b': { file: 'pslv-ps4.glb', build: 'stage', colour: 'rocket', name: 'a PSLV fourth stage', klass: ['rocket'], made: 'dimensions', axes: 'app' },
    // 0078 r14-m1: end
    // Every spent stage on the visible layer -- SL-16, CZ-2C, Centaur, Delta, H10 -- was drawn as
    // a LAUNCHING rocket: fairing, nose, plume. A spent stage is a tube with a nozzle, tumbling.
    // NASA's Shuttle solid rocket booster stood in for the class until 2026-10-07 (issue #410): a
    // booster is a segmented tube with a nose cone, and a spent upper stage is a tank and a bell.
    // models.js buildUpperStage draws that now, from one real stage's published dimensions, and
    // it tumbles. `generic: true` is what makes the card say
    // "drawn as a spent rocket stage -- the kind of thing, not this exact one". parsers.js
    // classifies R/B, ROCKET BODY, AKM, PKM and UPPER STAGE as klass `rocket`, and only those.
    // b200-m2-buses: begin -- THE VOSTOK THIRD STAGE (release 2.0.0; forge #60). `sl-3 r/b` is CelesTrak's name for Blok E, the third stage of the Vostok launcher (the 8K72K and its
    // 8A92 successors): 11 in the copy of 2026-11-05. The file is `blok-e`, the part of the 1.5.0 Vostok launcher (`r7-8k72k.glb`), taken out on its own and drawn as it stays in
    // orbit (no truss, no shroud). It sits ABOVE `r/b` because the first key that matches wins, and is gated to klass `rocket` like its neighbours. The other stages of the
    // issue list were HELD then for want of a freely licensed photograph; all but Ariane 40's H10 are drawn since collection D2 (below).
    // COLLECTION D2 (11 Dec 2026): the spent stages most numerous in low orbit, built by tools/stage-builder/stages.py from their published
    // dimensions and layouts, with public photographs looked at (registry rows list them). Above `r/b` for the same reason as their neighbours.
    'sl-16 r/b': { file: 'zenit2-stage2.glb', build: 'stage', colour: 'rocket', name: 'a Zenit-2 second stage', klass: ['rocket'], made: 'dimensions', axes: 'app' },
    'sl-14 r/b': { file: 'tsyklon3-stage3.glb', build: 'stage', colour: 'rocket', name: 'a Tsyklon-3 third stage', klass: ['rocket'], made: 'dimensions', axes: 'app' },
    'block dm r/b': { file: 'blok-dm.glb', build: 'stage', colour: 'rocket', name: 'a Proton Blok DM upper stage', klass: ['rocket'], made: 'dimensions', axes: 'app' }, // the catalogue's other spelling (Spektr-RG's DM-03)
    'breeze m r/b': { file: 'breezem-core.glb', build: 'stage', colour: 'rocket', name: 'a Briz-M upper stage (its core)', klass: ['rocket'], made: 'dimensions', axes: 'app' },
    'sl-12 r/b(2)': { file: 'blok-dm.glb', build: 'stage', colour: 'rocket', name: 'a Proton Blok DM upper stage', klass: ['rocket'], made: 'dimensions', axes: 'app' },
    'breeze-m r/b': { file: 'breezem-core.glb', build: 'stage', colour: 'rocket', name: 'a Briz-M upper stage (its core)', klass: ['rocket'], made: 'dimensions', axes: 'app' },
    'fregat r/b': { file: 'fregat.glb', build: 'stage', colour: 'rocket', name: 'a Fregat upper stage', klass: ['rocket'], made: 'dimensions', axes: 'app' },
    'cz-2c r/b': { file: 'cz2c-stage2.glb', build: 'stage', colour: 'rocket', name: 'a Long March 2C second stage', klass: ['rocket'], made: 'dimensions', axes: 'app' },
    'cz-2d r/b': { file: 'cz2d-stage2.glb', build: 'stage', colour: 'rocket', name: 'a Long March 2D second stage', klass: ['rocket'], made: 'dimensions', axes: 'app' },
    'cz-4b r/b': { file: 'cz4-stage3.glb', build: 'stage', colour: 'rocket', name: 'a Long March 4B third stage', klass: ['rocket'], made: 'dimensions', axes: 'app' },
    'cz-4c r/b': { file: 'cz4-stage3.glb', build: 'stage', colour: 'rocket', name: 'a Long March 4C third stage', klass: ['rocket'], made: 'dimensions', axes: 'app' },
    'sl-3 r/b': { file: 'vostok-blok-e.glb', build: 'stage', colour: 'rocket', name: 'a Vostok Blok E third stage', klass: ['rocket'], made: 'dimensions', axes: 'app' },
    // b200-m2-buses: end
    'r/b': { build: 'stage', colour: 'rocket', name: 'a spent rocket stage', klass: ['rocket'], generic: true },
    'rocket body': { build: 'stage', colour: 'rocket', name: 'a spent rocket stage', klass: ['rocket'], generic: true },
    'upper stage': { build: 'stage', colour: 'rocket', name: 'a spent rocket stage', klass: ['rocket'], generic: true },
    // NOAA 15, 18 and 19 are the Advanced TIROS-N / POES bus and among the brightest things a
    // person can see pass over. Matched on the full name, whole words, klass satellite: "NOAA 15"
    // yes, "NOAA 15 DEB" no (klass debris), NOAA 20 no (a JPSS bus, already mapped by id to the
    // Suomi model), NOAA 21 no (JPSS-2, a different bus; since 2026-10-13 it has a file of its own, by id, above).
    // By name rather than by catalogue number because a number that cannot be checked live today
    // is a number that shipped wrong once before.
    // OCO-2 is on the `active` layer under the catalogue name OCO 2. By name, not id: its id was not
    // confirmed against a live catalogue this session, and a wrong id draws the wrong spacecraft.
    'oco 2': { file: 'oco2.glb', colour: 'satellite', name: 'Orbiting Carbon Observatory-2', klass: ['satellite'] },
    'oco-2': { file: 'oco2.glb', colour: 'satellite', name: 'Orbiting Carbon Observatory-2', klass: ['satellite'] },
    cloudsat: { file: 'cloudsat.glb', colour: 'satellite', name: 'CloudSat', klass: ['satellite'] },
    calipso: { file: 'calipso.glb', colour: 'satellite', name: 'CALIPSO', klass: ['satellite'] },
    'noaa 15': { file: 'poes.glb', colour: 'satellite', name: 'NOAA 15', klass: ['satellite'] },
    'noaa 18': { file: 'poes.glb', colour: 'satellite', name: 'NOAA 18', klass: ['satellite'] },
    'noaa 19': { file: 'poes.glb', colour: 'satellite', name: 'NOAA 19', klass: ['satellite'] },
    // A visiting vehicle's catalogue number changes every flight, so it is matched by name. NOTE the
    // klass: the stations layer forces none, and parsers.js classify() makes a Soyuz, Progress or
    // Cygnus klass `satellite` (only ISS/CSS names and six ids are `station`), so both are allowed
    // and debris is not. These
    // rows carry `build:` instead of `file:`: no free model with a licence exists for a modern
    // Soyuz or any Progress (spec 0027 hunt, 2026-09-08), so the shape is procedural, drawn at
    // once by scene/models.js rather than fetched. `generic: true` because it is the family hull,
    // and the card says so.
    // Tiangong: three catalogue objects at one position. The core draws the whole T; a lab draws
    // as a single module when the core's model has not already swallowed it. Klass station by
    // classify()'s own rule (`CSS (` names). A CC BY model of the core is listed in spec 0027.
    //
    // `displayName` is the name a person uses for THIS object, and it wins over the catalogue's
    // string even though the SHAPE is generic. The two were one flag: `generic: true` says the
    // drawing is representative, and ui/cards.js and ui/labels.js both read it as "the name is a
    // type, not this object" -- right for "a Starlink", wrong for the second crewed station in
    // orbit, which the stations trip is about and which was labelled "CSS (TIANHE)" while the ISS
    // beside it read "International Space Station".
    // 0077 W1-a: begin
    // FILES SINCE RELEASE 1.3.0 (public #936, #267): tiangong.glb is the whole T built here in code from the cited
    // metres and CMSA's rear view of 2023 (row `tiangong`); wentian.glb and mengtian.glb are each laboratory cut
    // from that same build, for the lab drawn on its own. The builds stay as what is drawn while a file loads.
    // Not `generic` any more: each file is that object.
    'css (tianhe': { build: 'tiangong', file: 'tiangong.glb', colour: 'station', name: 'the Tiangong station', displayName: 'Tiangong space station', klass: ['station'], made: 'dimensions', axes: 'app' },
    'css (wentian': { build: 'tiangong-module', file: 'wentian.glb', colour: 'station', name: 'Wentian, a Tiangong laboratory module', displayName: 'Wentian, a Tiangong module', klass: ['station'], made: 'dimensions', axes: 'app' },
    'css (mengtian': { build: 'tiangong-module', file: 'mengtian.glb', colour: 'station', name: 'Mengtian, a Tiangong laboratory module', displayName: 'Mengtian, a Tiangong module', klass: ['station'], made: 'dimensions', axes: 'app' },
    // 0077 W1-a: end
    // Shenzhou and Tianzhou: the Soyuz plan at Chinese proportions, white-grey, wings on both ends
    // of a Shenzhou. CC BY models exist for both (spec 0027, the maintainer's list); procedural until then.
    // FILES AS WELL since batch three (2026-10-13; public #941, #942), each hull ONE LATHE as the
    // Soyuz's, built in code from the published metres (registry rows `shenzhou`, `tianzhou`, kind
    // `built-from-dimensions`). shenzhou.glb is the generation that flies now: ONE pair of wings, on
    // the service module. tianzhou.glb: a 3.35 m cargo drum, a cone, a 2.8 m propulsion module with
    // two wings of three panels. No free picture of either exists (CMSA's are not), so the cards'
    // sentence rests on the metres; the rows say which drawings were looked at. `generic` stays.
    shenzhou: { build: 'shenzhou', file: 'shenzhou.glb', colour: 'station', name: 'a Shenzhou spacecraft', klass: ['station', 'satellite'], generic: true, made: 'dimensions', axes: 'app' },
    tianzhou: { build: 'tianzhou', file: 'tianzhou.glb', colour: 'station', name: 'a Tianzhou cargo ship', klass: ['station', 'satellite'], generic: true, made: 'dimensions', axes: 'app' },
    // Dragon 2, crew or cargo: CelesTrak names them CREW DRAGON n and DRAGON CRS-n. Both keys, so
    // a bare `dragon` never catches anything else. A CC BY model is on the maintainer's list (spec 0027).
    // Iridium: 66 NEXT satellites in service and the first generation's survivors, all one plan.
    // Klass satellite only, so IRIDIUM 33 DEB and the rest of that collision keep the debris shape.
    // 2026-12-10: Iridium NEXT's own model (tools/blender/iridium_next.py), built from the operator's render and the published sizes; the first-generation birds still up
    // share the plan, so one file serves the family and the card still says "an Iridium satellite". The build stays as what is drawn while the file is on its way.
    // 2026-12-10: Gonets-M (23 craft in the catalogue): gonets-m.glb, built in Blender (tools/blender/gonets_m.py) from a photograph of the craft's model at the 2013 Paris Air Show (Commons, CC BY-SA 3.0, looked at only); every size is read off that photograph.
    'gonets-m': { file: 'gonets-m.glb', colour: 'satellite', name: 'Gonets-M', klass: ['satellite'], made: 'dimensions', axes: 'app' },
    iridium: { build: 'iridium', file: 'iridium-next.glb', colour: 'satellite', name: 'an Iridium satellite', klass: ['satellite'], generic: true, made: 'dimensions', axes: 'app' },
    // SIXTY-SEVEN MORE RADAR IMAGERS, by name, and three constellations deliberately left out.
    //
    // The twenty-two mapped by id are the big national ones. These are the commercial and small
    // ones, and they carry the same flat side-looking blade: ICEYE's is 3.25 m on an 85 kg
    // microsatellite, Synspective's StriX about 5 m, and PAZ is a TerraSAR-X built from the same
    // drawing (since release 1.8.0 PAZ has terrasar-x.glb by number, above; this key keeps a record with a placeholder number). That range -- 3.25 m to RADARSAT-2's 15 m -- is wider than the family shape admits,
    // which is what `generic: true` and "the kind of thing" are for.
    //
    // NOT EVERY RADAR SATELLITE HAS A BLADE, and the three that do not are excluded on purpose:
    // Capella, Umbra and QPS-SAR each unfurl a MESH REFLECTOR, which is a dish. Giving them the
    // blade would be the same mistake as giving a navigation satellite a dish, run backwards, and
    // all three are asserted to keep the generic shape until somebody draws the umbrella.
    // THE OTHER KIND OF RADAR IMAGER: twenty-five spacecraft that do the same job by the opposite
    // means. Capella, Umbra and iQPS each unfurl a PARABOLIC MESH REFLECTOR on radial ribs, which
    // is a dish, so they must not take the blade above -- #105 left them deliberately generic and
    // said the umbrella was a shape nobody had drawn here yet. It is drawn now.
    //
    // The rule this pair of shapes makes concrete: a shared FUNCTION is not a shared SHAPE. Radar
    // imaging is the job; the flat blade and the wrapped-rib umbrella are two ways to do it, and
    // they look nothing alike.
    capella: { build: 'radar-mesh', file: 'capella-acadia.glb', colour: 'satellite', name: 'a Capella Acadia radar satellite', klass: ['satellite'], made: 'dimensions', axes: 'app' }, // 2026-12-10: all 11 in the catalogue (Capella-11 to -22) are Acadia; its own file, from Capella's render
    // UMBRA AND ICEYE HAVE FILES OF THEIR OWN since batch five (2026-10-13; public #983, #998), each
    // built in code from cited metres (registry/models.yaml rows `umbra`, `iceye`, kind
    // `built-from-dimensions`). Both stay BY NAME and klass-gated, as before: the fleets grow by the
    // launch, and the names CelesTrak gives them in the live saved data (data/v1/
    // celestrak-active.cols.json, read 2026-10-13) are `UMBRA-07` to `UMBRA-12` (5 records) and
    // `ICEYE-X2` upward (56). `generic` stays on both: one shape for several generations of each.
    //   umbra.glb  the layout of Umbra's own drawing in its FCC orbital-debris report: a 58 cm bus
    //              BEHIND THE MIDDLE of a 3.8 m umbrella, the payload's column up its axis (a
    //              centre-fed dish), a small solar array flat on each side of the bus. The shared
    //              `radar-mesh` build beside it is Capella's plan (an offset feed on a boom, one wing),
    //              which Umbra is not. The mesh is a net on 24 ribs, never a filled disc (NISAR's rule).
    //   iceye.glb  a 3.2 m by 0.4 m antenna of five panels with five solar panels standing in a row on
    //              its back and the bus behind the middle one. The shared `radar` build is Sentinel-1's
    //              12 m blade on a bus with wings, which an 85 kg ICEYE is not.
    // Capella and iQPS keep the shared umbrella: no page opened gives Capella's bus or boom in metres.
    umbra: { build: 'radar-mesh', file: 'umbra.glb', colour: 'satellite', name: 'an Umbra radar satellite', klass: ['satellite'], generic: true, made: 'dimensions', axes: 'app' },
    'qps-sar': { build: 'radar-mesh', colour: 'satellite', name: 'a radar imager with a mesh reflector', klass: ['satellite'], generic: true },
    iceye: { build: 'radar', file: 'iceye.glb', colour: 'satellite', name: 'an ICEYE radar satellite', klass: ['satellite'], generic: true, made: 'dimensions', axes: 'app' },
    // SENTINEL-3C BY NAME (batch eight, 2026-10-14; public #950): the third of the series, launched
    // 15 September 2026, is in the live saved data of 2026-10-12 as `SENTINEL-3C` under catalogue
    // number 100690 (real: data/catnum.js; read as a placeholder until 2026-10-14). Its sisters are
    // routed by number above; this key takes the same file for the same design. Klass-gated, and a
    // whole word: `SENTINEL-3C DEB` (debris) and `SENTINEL-3A` do not match it. Not `generic`: the
    // file is this craft. Once its number is known to be its own, add it above and leave this key.
    'sentinel-3c': { file: 'sentinel-3.glb', colour: 'satellite', name: 'Sentinel-3C', klass: ['satellite'], made: 'dimensions', axes: 'app' },
    // 0078 r14-m4: begin
    // MTG-I2 BY NAME (public #1115): launched in 2026, in the live saved data of 2026-10-12 as `MTG-I2` under 100530, a number the parser read as a placeholder
    // (as SENTINEL-3C's); the imager satellite of its sister's file. Klass-gated and a whole word. Once the number is known to be its own, add it to the numbers above.
    'mtg-i2': { file: 'mtg-i.glb', colour: 'satellite', name: 'MTG-I2', klass: ['satellite'], made: 'dimensions', axes: 'app' },
    // 0078 r14-m4: end
    // STRIX HAS A FILE OF ITS OWN since batch seven (2026-10-13; public #984): strix.glb, built in code
    // from Synspective's numbers as eoPortal tabulates them (registry/models.yaml row `strix`): a 5 m
    // by 0.8 m antenna of seven panels with a 0.8 x 1.0 x 0.8 m bus behind the middle one, and solar
    // cells on the BACK of the antenna's wings. The shared `radar` build is Sentinel-1's 12 m blade on
    // a bus with two wings of its own, which a 100 kg StriX is not. BY NAME and klass-gated, as before:
    // the fleet grows by the launch; CelesTrak's names in the live saved data (data/v1/
    // celestrak-active.cols.json, read 2026-10-13) are `STRIX-1` to `STRIX-12` (11 records). `generic`
    // stays: one shape for every craft of the series.
    // `axes: 'app'`: the antenna's face to the Earth, its length along X, the cells to the sky. NOT AS
    // IT FLIES: the real craft rolls to look to one side of its track and turns its cells to the Sun
    // between passes; the app's one attitude cannot say either.
    strix: { build: 'radar', file: 'strix.glb', colour: 'satellite', name: 'a StriX radar satellite', klass: ['satellite'], generic: true, made: 'dimensions', axes: 'app' },
    paz: { build: 'radar', colour: 'satellite', name: 'a radar-imaging satellite', klass: ['satellite'], generic: true },
    novasar: { build: 'radar', colour: 'satellite', name: 'a radar-imaging satellite', klass: ['satellite'], generic: true },
    'gaofen-3': { build: 'radar', file: 'gaofen-3.glb', colour: 'satellite', name: 'a Gaofen-3 radar satellite', klass: ['satellite'], generic: true, made: 'dimensions', axes: 'app' }, // 2026-12-10: Gaofen-3, -3 02 and -3 03 (one design, `generic` for the two later ones); from CAST's illustration on eoPortal
    // THE OTHER 130 NAVIGATION SATELLITES, by name -- 54 BeiDou, 35 Galileo, 32 GPS, 7 IRNSS,
    // 5 QZSS -- all drawn until now as a communications satellite, whose whole silhouette is the
    // parabolic dish these spacecraft are defined by NOT having.
    //
    // EVERY KEY WAS TESTED AGAINST THE LIVE GROUP before it was written here. Two traps were found
    // and both are avoided:
    //   * `gsat` would catch GSAT-8, GSAT-10 and GSAT-15, which are ISRO COMMUNICATIONS satellites
    //     in geostationary orbit that happen to carry a GAGAN augmentation payload. The Galileos
    //     are `GSAT0101 (GALILEO-PFM)` upward, so the key is `galileo`, which is inside the
    //     parentheses on every one of them and on none of the GSAT-n.
    //   * thirteen more augmentation payloads ride on INMARSAT 4-F2, SES-5, SES-15, ASTRA 5B,
    //     EUTELSAT 117 WEST B, EUTELSAT 5 WEST B, GALAXY 30 and the three LUCH relays. Those ARE
    //     communications satellites with dishes, and they correctly match nothing here.
    // Result: 130 of the 172 in the group matched, and the 42 that did not are the 29 GLONASS
    // (mapped by id above) plus exactly those 13.
    // 2026-10-08 (public #429): a shape per constellation where one was sourced (scene/models.js
    // NAV_SHAPES). BeiDou's medium-orbit craft are named `BEIDOU-3 M<n>`; the geostationary and
    // inclined ones (G, IGSO) and BeiDou-2 are larger buses with no row, and keep the family box.
    beidou: {
      build: 'navigation', colour: 'satellite', name: 'a BeiDou navigation satellite', klass: ['satellite'], generic: true,
      resolve: (record) => (/beidou-3\s+m\d/i.test(String(record && record.name)) ? { build: 'navigation-beidou-meo' } : {}),
    },
    // FILES FOR THE NAVIGATION CONSTELLATIONS since batch six (2026-10-13; public #985, #986, #989,
    // #990). EVERY KEY AND EVERY KLASS GATE BELOW IS THE ONE THAT WAS HERE: a file is an ANSWER of the
    // row's `resolve`, chosen from the record's own name or launch year, so one constellation's or one
    // block's file can never reach another's craft, and a craft no file was built for keeps the
    // build it had. The names are CelesTrak's in the live saved data (data/v1/
    // celestrak-active.cols.json, read 2026-10-13).
    //   Galileo    galileo-foc.glb is the Full Operational Capability craft (OHB), `GSAT02nn`: 29
    //              records, `GSAT0201 (GALILEO 5)` to `GSAT0234 (GALILEO 34)`. From EUSPA's own
    //              satellite metadata: a box 2.530 x 1.200 x 1.100 m, two arrays of 5.000 x 1.082 m,
    //              14.67 m tip to tip, the 1.4 m navigation antenna on the Earth face. WHAT THE FILE
    //              CORRECTS: the body is a slab lying ACROSS the wing axis with its largest face to
    //              the Earth; the family box stood it on end. The three In-Orbit Validation craft
    //              (`GSAT0101` to `GSAT0103`, another maker's bus) have galileo-iov.glb since release
    //              1.8.0 (internal #751: EUSPA's 2.611 x 1.149 x 1.149 m box, the 13 m span); a
    //              second-generation craft under a `GSAT03nn` name would keep the family box.
    //   QZSS       michibiki.glb is QZS-2 and QZS-4 ONLY (2 records): the Cabinet Office's drawing of
    //              QZS-2 gives 2.4 m, 6.2 m and two 8.3 m wings, and its L-band antenna as a cone
    //              1.8 m to 1.5 m across and 0.8 m tall. Since release 1.8.0 (internal #751) the other
    //              four have files from the same office's SPI documents: qzs-1r.glb is QZS-1R and QZS-6
    //              (a flat octagonal antenna, 8 271 mm wings; QZS-6's three small extra antennas are not
    //              drawn), qzs-3.glb is QZS-3 (a flat patch, a 9.1 m2 and a 0.8 m2 reflector) and
    //              qzs-7.glb is QZS-7 (two reflectors, their normals cited).
    //   NavIC      irnss.glb is the first generation on ISRO's I-1K bus, `IRNSS-1A` to `IRNSS-1I`
    //              (7 records). `NVS-01 (IRNSS-1J)` is the second generation on a larger bus: the
    //              key matches its name and the answer leaves it the family box.
    // All four constellations fly as the app's rule turns them (the antenna face to the Earth, the
    // wing axis square to the Sun: EUSPA's and the Cabinet Office's attitude laws say exactly that);
    // what the app does not do is turn the wings on their own axis, so a file's cells face the Sun's
    // side of the sky and not the Sun itself. `generic` stays on every one.
    // THE POOL (heroes.js POOL 8, POOL_MAX 16): navigation craft are 20 000 km and more apart, so
    // two are never near the camera together; each file is fetched once and cloned.
    galileo: {
      build: 'navigation', colour: 'satellite', name: 'a Galileo navigation satellite', klass: ['satellite'], generic: true,
      resolve: (record) => {
        const name = String(record && record.name);
        if (/\bgsat02\d\d\b/i.test(name)) return { file: 'galileo-foc.glb', made: 'dimensions', axes: 'app' };
        if (/\bgsat01\d\d\b/i.test(name)) return { file: 'galileo-iov.glb', made: 'dimensions', axes: 'app' };
        return {};
      },
    },
    // TWO KEYS FOR ONE CONSTELLATION, and this is the endpoint trap again rather than belt and
    // braces. GROUP=active -- the file sources.yaml actually fetches -- calls them
    // `NAVSTAR 43 (USA 132)`, and 40 of them match that. GROUP=gnss and a CATNR query call the
    // same objects `GPS BIIR-5  (PRN 22)`. Measured against today's `active`, `gps` matches
    // NOTHING and `navstar` matches all forty; the spec's rule is that a key which never matches
    // is a wasted file, and `gps` is kept anyway BECAUSE the other spelling is one source change
    // away and this comment is cheaper than rediscovering it.
    // GPS BY LAUNCH YEAR, because `NAVSTAR 81 (USA 319)` does not say its block. Read 2026-10-08 on
    // Wikipedia: Block IIF flew from 28 May 2010 to 5 February 2016, twelve of them, and Block III
    // from 23 December 2018; no other GPS block was launched in those years. Earlier craft (IIR,
    // IIR-M) are a different bus with no row, and keep the family box, as does a record with no year.
    // Since batch six every block has a FILE and the IIR bus a shape of its own: see gpsBlock above.
    gps: { build: 'navigation', colour: 'satellite', name: 'a GPS navigation satellite', klass: ['satellite'], generic: true, resolve: gpsBlock },
    navstar: { build: 'navigation', colour: 'satellite', name: 'a GPS navigation satellite', klass: ['satellite'], generic: true, resolve: gpsBlock },
    // GLONASS BY NAME: the records whose number is a placeholder (90 000 and up, data/parsers.js) reach
    // this key and not the rows by id above. The block is the catalogue's own bracket, `[GLONASS-M]`,
    // `[GLONASS-K]`, `[GLONASS-K1]`, `[GLONASS-K2]` (live saved data, 2026-10-12); a name with no
    // bracket keeps the drum it had, and K2 the family box (batch ten, public #988).
    glonass: {
      build: 'navigation-glonass-m', colour: 'satellite', name: 'a GLONASS navigation satellite', klass: ['satellite'], generic: true,
      resolve: (record) => {
        const block = /\[glonass-(m|k1?|k2)\]/i.exec(String(record && record.name));
        if (!block) return {};
        const b = block[1].toLowerCase();
        if (b === 'm') return { file: 'glonass-m.glb', made: 'dimensions', axes: 'app' };
        if (b === 'k2') return { build: 'navigation' };
        return { build: 'navigation-glonass-k', file: 'glonass-k.glb', made: 'dimensions', axes: 'app' };
      },
    },
    irnss: {
      build: 'navigation', colour: 'satellite', name: 'an IRNSS navigation satellite', klass: ['satellite'], generic: true,
      resolve: (record) => (/^irnss-1[a-i]$/i.test(String(record && record.name).trim()) ? { file: 'irnss.glb', made: 'dimensions', axes: 'app' } : {}),
    },
    qzs: {
      build: 'navigation', colour: 'satellite', name: 'a QZSS navigation satellite', klass: ['satellite'], generic: true,
      resolve: (record) => {
        const name = String(record && record.name).trim();
        if (/^qzs-[24]\b/i.test(name)) return { file: 'michibiki.glb', made: 'dimensions', axes: 'app' };
        if (/^qzs-(1r|6)\b/i.test(name)) return { file: 'qzs-1r.glb', made: 'dimensions', axes: 'app' };
        if (/^qzs-3\b/i.test(name)) return { file: 'qzs-3.glb', made: 'dimensions', axes: 'app' };
        if (/^qzs-7\b/i.test(name)) return { file: 'qzs-7.glb', made: 'dimensions', axes: 'app' };
        return {};
      },
    },
    // THE 3U CUBESATS -- 164 objects, and the largest population in this app outside Starlink.
    //
    // Planet's Flock (94 Doves and SuperDoves, imaging the whole land surface daily) and Spire's
    // 70 Lemurs are both published as 3U: 10 x 10 x 30 cm. Every one of them was drawn as a
    // 30-metre communications satellite with a parabolic dish -- a drawing a hundred times the
    // length of the object.
    //
    // By NAME rather than by id, and that is the right route here for once: these constellations
    // are launched in batches of dozens and retired continuously, so the id list would be stale
    // within the month while the name will not be. Klass-gated to `satellite` so the many pieces
    // of Flock debris keep the debris shape, and matched on a whole word so `FLOCK 4Q-16` counts
    // and nothing that merely contains the letters does.
    // STARLINK -- 11 131 objects, sixty-seven per cent of the catalogue this app fetches, and
    // every one of them was drawn as a box with a parabolic dish.
    //
    // SPEC 0027 PUT THIS OUT OF SCOPE for a reason that turned out to apply to half the problem:
    // "the only model found is CC BY on Sketchfab behind a login and is the one-wing v1 ... it
    // needs the maintainer's download and a launch-date gate". The download was only ever needed for REAL
    // GEOMETRY. A Starlink is a flat rectangle with a solar array hinged to it; drawing that
    // procedurally needs nobody's licence. The gate is the other half, and it is here.
    //
    // THE GATE IS THE LAUNCH YEAR, and its edges are honest rather than tidy:
    //
    //     launched 2022 or earlier   2 227 objects (20%)   v1.0/v1.5, ONE array   certain
    //     launched in 2023          1 793 objects (16%)   BOTH flew that year     not certain
    //     launched 2024 or later    7 111 objects (64%)   v2 Mini, TWO arrays     certain
    //
    // v2 Mini first flew on 2023-02-27 and the v1.5 line kept flying beside it for the rest of that
    // year, so 2023 cannot be split by any field the catalogue carries. It is drawn as a v2 Mini,
    // which is right for most of that year's launches and wrong for some, and `generic: true`
    // means the card says "the kind of thing, not this exact one" for every one of the 11 131.
    // Counted against GROUP=active on 2026-09-12.
    //
    // Klass-gated to `satellite`: Starlink debris and the stages that launched them keep their own
    // shapes, and there are a great many of both.
    // ONEWEB -- 651 objects, the largest population left after Starlink, and the same defect:
    // buildSatelliteComms gave every one of them a parabolic dish about forty per cent of its
    // silhouette. OneWeb's user link is Ku-band through fixed horn apertures on the nadir face,
    // with small steerable Ka-band gateway reflectors beside them. There is no big dish on it.
    //
    // The metres behind this shape are the weakest in the file and scene/models.js says so at
    // length: Airbus publishes the Arrow platform without dimensions, and the 2021 AMOS paper that
    // characterised the constellation photometrically declined to give any, noting only that the
    // bus has "a more complex prismatic shape" than a Starlink. What is NOT approximate is the
    // silhouette, which is the half that carries recognition and the half that was wrong.
    // A FILE since release 1.9.0 (public #1001): oneweb.glb, the first-generation Arrow box of eoPortal's 1 x 1 x 1.3 m with its two single-panel wings and its
    // two gateway dishes (registry row `oneweb`, kind `built-from-dimensions`; the wings' size is ours). Every ONEWEB name wears it: all 651 in the issue's feed are first generation. A later bus under this name would need its own file.
    oneweb: { build: 'oneweb', file: 'oneweb.glb', colour: 'satellite', name: 'a OneWeb broadband satellite', klass: ['satellite'], generic: true, made: 'dimensions', axes: 'app' },
    // models-megacon-1: begin
    // AMAZON LEO (Project Kuiper until November 2025; internal #75, #886): kuiper.glb, built in code (tools/flatbox-builder/kuiper.py)
    // from Amazon's own renders of the stowed craft on its dispensers and the deployed layout the brightness study arXiv:2601.07708
    // drew from Amazon's images and videos (a trapezoidal chassis, three antenna panels unfolded into one nadir face, ONE array on a
    // mast). Amazon has published no size and no picture of a deployed craft, so every metre is ours (registry row `kuiper`, made
    // `renders`). Every KUIPER-n is a production craft: the two 2023 prototypes are named KUIPERSAT, which this word does not match,
    // and both were lowered out of orbit in 2024. 427 records on 2026-12-21, one 25 kB file
    // of 2 194 triangles and 6 colours, cloned from one cached parse by the pool (heroes.js, at most sixteen at once).
    kuiper: { file: 'kuiper.glb', colour: 'satellite', name: 'an Amazon Leo (Kuiper) satellite', klass: ['satellite'], generic: true, made: 'renders', axes: 'app' },
    // models-megacon-1: end
    // models-megacon-2: begin
    // QIANFAN (Thousand Sails, Shanghai Spacesail's G60 constellation; internal #58): qianfan.glb, built in code (tools/flatbox-builder/
    // qianfan.py) from the maker's animation as China Central Television showed it, two frames of which the brightness study
    // arXiv:2409.20432 reprints: a long white plate with gold-wrapped units, two dishes and a black unit at one end, ONE wing of dark
    // panels at the other. No size and no photograph is published, so every metre is ours (registry row `qianfan`, made `renders`).
    // Every QIANFAN-n and QIANFAN n OBJECT x is a flat-panel craft of the same published design ('eighteen flat panel satellites' a
    // launch); `generic` because two makers build them. 275 records on 2026-12-21, one 29 kB file of 2 650 triangles and 7 colours.
    qianfan: { file: 'qianfan.glb', colour: 'satellite', name: 'a Qianfan (Thousand Sails) satellite', klass: ['satellite'], generic: true, made: 'renders', axes: 'app' },
    // models-megacon-2: end
    // models-megacon-3: begin
    // GUOWANG (China SatNet; the catalogue's HULIANWANG DIGUI; internal #173): THREE ILLUSTRATIVE FORM-FACTOR FILES, one a maker, chosen
    // by launch (GUOWANG_LAUNCHES above). Nobody has published a picture or a size of any Guowang satellite, so each file is the kind of
    // satellite its maker builds (CAST: a box with two wings; SECM: the flat plate of its Qianfan craft; Galaxy Space: its flat
    // stackable plate with a flexible wing), registry rows of kind `illustrative`, no `made`, and `generic`: the card says 'the kind of
    // thing, not this exact one'. The test craft (HULIANWANG JISHU SHIYAN) are other designs and are not matched by these two words.
    'hulianwang digui': { colour: 'satellite', klass: ['satellite'], generic: true, axes: 'app', resolve: guowangResolve },
    // models-megacon-3: end
    // A FILE FOR THE FIRST GENERATION since batch five (2026-10-13; public #1000), behind the SAME
    // launch-year gate, which is untouched: starlink-v1.glb, built in code from the bus and array
    // sizes of SpaceX's FCC filing of October 2022 as J. McDowell tabulates it (V1.5: 2.8 x 1.3 m
    // and ONE array 2.8 x 8.1 m), which a paper in The Astronomical Journal confirms to the square
    // centimetre (registry/models.yaml row `starlink-v1`, kind `built-from-dimensions`).
    //   WHAT THE FILE CHANGES: the wing STANDS ON THE CHASSIS, square to it, away from the Earth
    //   ("the chassis points directly nadir and the solar array is perpendicular to the chassis",
    //   AJ 166:59): the open L a Starlink flies in. The build laid it flat.
    // THE V2 MINI KEPT ITS BUILD until 2026-12-02 (public #999): the file of batch five, drawn flat, was a grey plank. Its own
    // file now, below, with the wings standing as the first generation's does.
    // No logo and no lettering. `generic` stays: the 2023 launches are still a guess.
    // THE POOL, COUNTED (heroes.js POOL 8, POOL_MAX 16): at most sixteen craft are drawn as models at
    // once, the nearest first, and a file is fetched once and cloned (loadRealModel's cache), so a
    // train of sixty Starlinks is at most sixteen clones of ONE 30 kB file of 5 180 triangles:
    // 83 000 at the very worst. The other forty-four stay glyphs.
    // In the live saved data on 2026-10-12: 11 129 records named STARLINK-n, of them 2 180 launched
    // to 2022 (the first generation, which wears the file), 1 792 in 2023, 7 157 from 2024.
    // A FILE FOR THE V2 MINI since 2026-12-02 (forge internal #129): starlink-v2mini.glb, built in code (tools/comms-builder/
    // starlink_v2mini.py) from SpaceX's own Exhibit B to its FCC letter of 4 October 2022 (bus 4.1 x 2.7 m, two arrays 12.8 x 4.1 m,
    // 800 kg) and laid out from SpaceX's renders, its photograph of the first stack, its deployment video and HEO Robotics' image
    // (registry/models.yaml row `starlink-v2mini`): the black bus with its two mirror-film panels and spine, the Earth face's
    // phased arrays, gateway and E-band dishes and laser terminals, two argon Hall thrusters, and the two wings of fifteen panels
    // on V struts off the LONG edges. 10 340 triangles and one file for every V2 Mini on screen: the pool (heroes.js, at most
    // sixteen models at once) clones ONE cached parse, so a train is never more than sixteen clones; the rest stay glyphs.
    // The direct-to-cell craft (`[DTC]`, 636 on 2026-12-02) wear it too: their extra antenna is not drawn.
    // `made` and `axes` are on the answers with a file; the build has neither.
    starlink: {
      colour: 'satellite',
      klass: ['satellite'],
      generic: true,
      build: 'starlink-v2',
      name: 'a Starlink',
      resolve: (record) => {
        const year = record && record.meta ? record.meta.launchYear : null;
        return Number.isFinite(year) && year <= 2022
          ? { build: 'starlink-v1', file: 'starlink-v1.glb', made: 'dimensions', axes: 'app', name: 'a first-generation Starlink' }
          : { build: 'starlink-v2', file: 'starlink-v2mini.glb', made: 'dimensions', axes: 'app', name: 'a Starlink V2 Mini' };
      },
    },
    flock: { ...CUBESATS['3u-wings'], name: 'a Dove, a 3U CubeSat', klass: ['satellite'], resolve: cubeResolve }, // 2026-12-11: the standard 3U form (cubesat-3u-wings.glb) instead of the procedural build; a sourced number (GCAT) still wins through `resolve`
    lemur: { ...CUBESATS['3u'], name: 'a Lemur, a 3U CubeSat', klass: ['satellite'], resolve: cubeResolve }, // 2026-12-11: the standard 3U form (cubesat-3u.glb) instead of the procedural build; a sourced number (GCAT) still wins through `resolve`
    // NASA's Starling: four 6U CubeSats flying as a swarm since 2023 (nasa.gov/smallspacecraft/starling).
    // The one 6U route, because it is the one constellation whose size its operator states plainly.
    starling: { build: 'cubesat-6u', file: 'starling.glb', colour: 'satellite', name: 'a Starling, a 6U CubeSat', klass: ['satellite'], generic: true, made: 'dimensions', axes: 'app', resolve: cubeResolve }, // b200-m2-buses: resolve
    // AST SpaceMobile's BlueBirds: nine of them on the `visual` layer as of 2026-09-12, which is
    // more objects than any other unshaped thing on it, and they are among the brightest things
    // in the sky because the array is a sheet the size of a studio apartment. The catalogue calls
    // them SPACEMOBILE-001 upward (checked live, 2026-09-12); `bluebird` is NOT a second key,
    // because a key the catalogue never says is a file nobody ever sees. Klass satellite only, so
    // the launch's debris and spent stage keep their own shapes.
    spacemobile: { build: 'spacemobile', colour: 'satellite', name: 'a BlueBird direct-to-phone satellite', klass: ['satellite'], generic: true },
    // 2026-11-16: BlueWalker 3 (53807, `BLUEWALKER-3`), the same company's prototype with a 64 m2 array (en.wikipedia.org/wiki/BlueWalker_3, read that day), had no shape: one of
    // the brightest satellites was the class box. The same flat sheet, as a stand-in.
    bluewalker: { build: 'spacemobile', colour: 'satellite', name: 'a BlueBird direct-to-phone satellite, the craft BlueWalker 3 was the prototype of', klass: ['satellite'], generic: true },
    // FILES AS WELL since batch three (2026-10-13; public #937): the capsule turned on a lathe from
    // the heat shield's rim to the docking port, the nose cone OPEN as it is on orbit, the trunk
    // with cells on the half toward the Sun and radiators on the other (registry rows `dragon-crew`,
    // `dragon-cargo`, kind `built-from-dimensions`). The generated Dragon of 2026-10-12 was a lump
    // that lost to the build; these are built from dimensions. No logo and no lettering on either.
    'crew dragon': { build: 'dragon', file: 'dragon-crew.glb', colour: 'station', name: 'a Dragon spacecraft', klass: ['station', 'satellite'], generic: true, made: 'dimensions', axes: 'app' },
    // The cargo vehicle flies without the escape engines: a smooth hull with no pods, no windows,
    // and TWO fins on the trunk where the crew vehicle has four (the build draws none).
    'dragon crs': { build: 'dragon-cargo', file: 'dragon-cargo.glb', colour: 'station', name: 'a Cargo Dragon spacecraft', klass: ['station', 'satellite'], generic: true, made: 'dimensions', axes: 'app' },
    // A FILE AS WELL since 2026-10-13 (public #939): soyuz-ms.glb, whose hull is ONE LATHE, a profile
    // turned round the long axis, built in code from the same published metres the build uses and
    // NASA's two drawings for the curve between them (registry row `soyuz-ms`, kind
    // `built-from-dimensions`): the orbital module is a ball with its docking collar and probe, the
    // descent module a bell with a curved flank, the service module a drum with a flared skirt.
    // `generic` stays, as the Cygnus has it: the name matches every Soyuz the catalogue may hold.
    // `axes: 'app'`: nose to the Earth, wings across the Sun, which is how the build flies.
    soyuz: { build: 'soyuz', file: 'soyuz-ms.glb', colour: 'station', name: 'a Soyuz spacecraft', klass: ['station', 'satellite'], generic: true, made: 'dimensions', axes: 'app' },
    // Cygnus: the round UltraFlex fans are the recognition, and nothing free exists (spec 0027,
    // issue #423). Klass-gated and a whole word, so the Cygnus Loop, Cygnus X-1 and anything else
    // named for the Swan stay untouched: checked 2026-10-12 against the saved `stations` and
    // `visual` groups, where the one match is CYGNUS NG-24 (68689).
    //
    // BOTH a build and a file since 2026-10-12 (public #938), as JWST is. The file is the first
    // model here that nobody published: a mesh an image-to-3D model generated from a NASA
    // photograph, cleaned and re-proportioned by us (registry/models.yaml row `cygnus`, kind
    // `derived-from-images`, which lists every change including the mirrored array). `made:
    // 'images'` is what makes the card add "shape built from photographs; proportions approximate"
    // (ui/cards.js, COPY.drawing.objectMade). `generic` stays: the photographs are of the 6.39 m
    // Enhanced vehicle and the ship flying today is the 8 m Cygnus XL, so it is the kind of thing.
    // The build is what is drawn while the file is on its way, and what stays if it never arrives.
    cygnus: { build: 'cygnus', file: 'cygnus.glb', colour: 'station', name: 'a Cygnus cargo ship', klass: ['station', 'satellite'], generic: true, made: 'images' },
    // A FILE AS WELL since batch three (2026-10-13; public #940): progress-ms.glb, the Soyuz's sibling
    // on the same lathe: a cargo module where the Soyuz has its ball, the refuelling module where it
    // has its bell, no periscope and no window (registry row `progress-ms`). Its own key and its own
    // file: a Progress is never drawn as a Soyuz, nor a Soyuz as a Progress (the tests hold both).
    progress: { build: 'progress', file: 'progress-ms.glb', colour: 'station', name: 'a Progress cargo ship', klass: ['station', 'satellite'], generic: true, made: 'dimensions', axes: 'app' },
    // A1 (12 Dec 2026): OSIRIS-REx's own shape, the laser altimeter's OLA v21 global model (NASA SVS 5069, NASA media guidelines), 17.9 million facets
    // simplified to 18 000 with the full model's relief baked into its normal map (scripts/gen_smallbody_shapes.py, on a runner), in Bennu's
    // near-black: geometric albedo 0.044 ± 0.002 (OSIRIS-REx, Lauretta et al. 2019, Nature 568, 55), a B-type, in the neutral hue of the rows
    // below, by the small bodies' lightness rule 0.5 x (0.044 / 0.21)^0.55 = 0.21. It was NASA's pre-arrival radar model in the class orange.
    bennu: { file: 'asteroid-bennu.glb', colour: 'asteroid', tint: '#373634', world: true, relief: true, seen: 'osirisrex', name: '101955 Bennu', klass: ['asteroid'] },
    // Dawn's shape model, from NASA's 3D Printing collection. The same collection has Eros and
    // Itokawa, and neither is used: both are cut in half for printing and laid out as two pieces.
    // Klass-gated like Bennu, so nothing but the asteroid called Vesta can wear it.
    // 2026-10-07 (internal #382): remade from DLR's height model of Vesta (Dawn's stereo pictures), on
    // the grid of longitudes of DLR's mosaic, which it now wears: `map` is a file of site/textures/
    // (registry/textures.yaml), fetched with the shape and never before, and laid on by the texture
    // coordinates scripts/shape-to-glb.py --uv writes. NASA's 3D-printing model it replaces had no
    // stated axes to lay a map by.
    vesta: { file: 'asteroid-vesta.glb', colour: 'asteroid', name: '4 Vesta', klass: ['asteroid'], map: '2k_vesta_dawn.webp', mapped: 'dawn' },
    // Gaskell's shape model from the PDS archive, in ONE piece -- NASA's 3D Printing Eros is cut in
    // half. The klass gate is load-bearing here: EROS A and EROS B are Israeli imaging satellites,
    // and without it they would be drawn as a 33 km asteroid.
    eros: { file: 'asteroid-eros.glb', colour: 'asteroid', name: '433 Eros', klass: ['asteroid'] },
    // 0077 W3-d: begin -- RYUGU, ITOKAWA, AND DIDYMOS WITH DIMORPHOS (release 1.3.0 stage W3-d, internal #866), each
    // from its mission's own shape model (registry/models.yaml; scripts/small-body-glb.py), in its body's axes, and
    // turned by `spin` (scene/moonshape.js applySpin): the pole and the prime meridian in the IAU's form, J2000.
    // Itokawa waited for a licence reading (tests/test_station_shapes.mjs): the ISAS Data Policy names shape models
    // as open data, "free of charge, either for commercial or non-commercial purposes", to be credited "ISAS/JAXA".
    ryugu: { file: 'asteroid-ryugu.glb', colour: 'asteroid', name: '162173 Ryugu', klass: ['asteroid'], spinWords: 'spin',
      // JAXA's SPICE constants for Ryugu, ryugu_v10.tpc (BODY2162173_POLE_RA, _POLE_DEC, _PM): 7.632624787 h a turn.
      spin: { poleRaDeg: 96.43112, poleDecDeg: -66.38741, w0Deg: 274.16225, wDegPerDay: 1131.98280286 } },
    itokawa: { file: 'asteroid-itokawa.glb', colour: 'asteroid', name: '25143 Itokawa', klass: ['asteroid'], spinWords: 'spin',
      // Gaskell's shape model's own pole and rate (BODY2025143_POLE_RA, _POLE_DEC, _PM in its bundle description): 12.1324 h.
      spin: { poleRaDeg: 90.02564, poleDecDeg: -67.02704, w0Deg: 129.73, wDegPerDay: 712.1437611 } },
    didymos: { file: 'asteroid-didymos.glb', colour: 'asteroid', name: '65803 Didymos and its moon Dimorphos', klass: ['asteroid'], spinWords: 'pair',
      // The DART team's SPICE constants, didymos_system_15.tpc (BODY920065803_POLE_RA, _POLE_DEC, _PM): 2.2600 h a turn.
      // Dimorphos after DART's impact: 1.152 km from Didymos, 11.3674 h round it (Richardson et al. 2024, PSJ 5:182, Table 2).
      spin: { poleRaDeg: 69.326861266078069, poleDecDeg: -72.724550395829496, w0Deg: 0, wDegPerDay: 3823.008849557522,
        moon: { node: 'dimorphos-orbit', aKm: 1.152, periodH: 11.3674 } } },
    // 0077 W3-d: end
    // 0079 B1: begin -- THE SMALL BODIES A SPACECRAFT OR RADAR HAS SHAPED (release 1.5.0 stage B1, internal #1065). Each from its own
    // published shape model (registry/models.yaml; scripts/gen_smallbody_shapes.py), klass-gated and a whole word like the rows above.
    // `tint` is the body's own grey: 0.5 * (geometric albedo / 0.21) ^ 0.55 for the lightness, a spectral-type hue of the same
    // luminance (the albedo and its reference are in each registry row); the file's own relief (`relief`: an object-space normal map
    // baked from the unsimplified model) and, for Arrokoth, its albedo map ride inside the .glb. `world` draws it on the smooth
    // ramp the mapped worlds use. `spin` is the pole and the prime meridian in the IAU's form (scene/moonshape.js); a radar
    // shape has none, because the printing files it comes from carry no stated axes, so it is not turned (`spinWords: 'still'`).
    // `seen` names the card's sentence on what of the surface was imaged.
    lutetia: { file: 'asteroid-lutetia.glb', colour: 'asteroid', tint: '#7C7873', world: true, relief: true, name: '21 Lutetia', klass: ['asteroid'], spinWords: 'spin', seen: 'lutetia',
      // Rosetta shape model's own pole (RA 51.8, Dec +10.8) and period (8.168270 h): the dataset RO-A-OSINAC/OSIWAC-5-LUTETIA-SHAPE-V1.0. Its phase is not in the file the model came in, so w0 is 0.
      spin: { poleRaDeg: 51.8, poleDecDeg: 10.8, w0Deg: 0, wDegPerDay: 1057.7515189875 } },
    steins: { file: 'asteroid-steins.glb', colour: 'asteroid', tint: '#9D9B98', world: true, name: '2867 Steins', klass: ['asteroid'], spinWords: 'spin', seen: 'steins',
      // RO-A-OSINAC/OSIWAC-5-STEINS-SHAPE-V1.0: pole RA 91, Dec -62 (+-5), 6.04681 h; the prime meridian is the crater Spinel.
      spin: { poleRaDeg: 91, poleDecDeg: -62, w0Deg: 0, wDegPerDay: 1428.8525685 } },
    donaldjohanson: { file: 'asteroid-donaldjohanson.glb', colour: 'asteroid', tint: '#585653', world: true, relief: true, name: '52246 Donaldjohanson', klass: ['asteroid'], spinWords: 'spin', seen: 'donj',
      // Lucy's donaldjohanson_v12.tpc (BODY20052246_POLE_RA, _POLE_DEC, _PM): 10.5 days a turn.
      spin: { poleRaDeg: 324.66115, poleDecDeg: 50.95721, w0Deg: 293.17865, wDegPerDay: 34.409504086 } },
    arrokoth: { file: 'asteroid-arrokoth.glb', colour: 'asteroid', tint: '#FFFFFF', world: true, name: '486958 Arrokoth', klass: ['asteroid'], spinWords: 'spin', seen: 'arrokoth', albedoMap: true,
      // Porter et al. 2024, the label of the shape model: pole RA 317.4880752, Dec -24.8876496 (ICRF), the prime meridian 184.4589465 degrees at its epoch, 0.6632553 days a turn.
      spin: { poleRaDeg: 317.4880752, poleDecDeg: -24.8876496, w0Deg: 184.4589465, wDegPerDay: 542.7774192 } },
    // The radar shapes, from NASA 3D Resources' printing models. Not turned: see above.
    toutatis: { file: 'asteroid-toutatis.glb', colour: 'asteroid', tint: '#8D8374', world: true, name: '4179 Toutatis', klass: ['asteroid'], spinWords: 'still', seen: 'radar' },
    geographos: { file: 'asteroid-geographos.glb', colour: 'asteroid', tint: '#A39785', world: true, name: '1620 Geographos', klass: ['asteroid'], spinWords: 'still', seen: 'radar' },
    kleopatra: { file: 'asteroid-kleopatra.glb', colour: 'asteroid', tint: '#5E5C59', world: true, name: '216 Kleopatra', klass: ['asteroid'], spinWords: 'still', seen: 'radar' },
    mithra: { file: 'asteroid-mithra.glb', colour: 'asteroid', tint: '#A59987', world: true, name: '4486 Mithra', klass: ['asteroid'], spinWords: 'still', seen: 'radar' },
    golevka: { file: 'asteroid-golevka.glb', colour: 'asteroid', tint: '#726A5D', world: true, name: '6489 Golevka', klass: ['asteroid'], spinWords: 'still', seen: 'radar' },
    '1996 hw1': { file: 'asteroid-1996hw1.glb', colour: 'asteroid', tint: '#716C64', world: true, name: '8567 (1996 HW1)', klass: ['asteroid'], spinWords: 'still', seen: 'radar' },
    // Comet 67P, matched by its surname (the comets layer's name is the whole designation); the tails the procedural comet
    // carries are kept on the real nucleus (scene/heroes.js, `keepTails`).
    churyumov: { file: 'comet-67p.glb', colour: 'asteroid', tint: '#49423B', world: true, relief: true, name: '67P/Churyumov-Gerasimenko', klass: ['comet'], spinWords: 'comet', seen: 'comet', keepTails: { x: 0.5, scale: 2.4 },
      // The SHAP5 dataset RO-C-MULTI-5-67P-SHAPE-V2.0: pole RA 69.4, Dec +64.1 (+-0.2), 12.4041 h a turn before perihelion (the rate changed at every pass).
      spin: { poleRaDeg: 69.4, poleDecDeg: 64.1, w0Deg: 0, wDegPerDay: 696.5438847 } },
    // The three comets other spacecraft flew past (internal #888 batch 3): Deep Impact and Stardust-NeXT at Tempel 1, EPOXI at Hartley 2, Stardust at
    // Wild 2, each from the plate model its imaging team published on the Planetary Data System (registry/models.yaml). Matched by surname and the
    // number, as 67P is, and klass-gated to comets: "Wild 2" and "Tempel 1" are word-matched, so Tempel-Tuttle (55P) and 'Wild 1' never wear them.
    // No spin is given: a comet's turn changes at every perihelion and the datasets' own poles are for the flyby only. The tint is the app's comet-nucleus black, #26231F (scene/cometlook.js).
    'tempel 1': { file: 'comet-9p-tempel1.glb', colour: 'asteroid', tint: '#26231F', world: true, name: '9P/Tempel 1', klass: ['comet'], spinWords: 'comet', seen: 'comet', keepTails: { x: 0.5, scale: 2.4 } },
    'hartley 2': { file: 'comet-103p-hartley2.glb', colour: 'asteroid', tint: '#26231F', world: true, name: '103P/Hartley 2', klass: ['comet'], spinWords: 'comet', seen: 'comet', keepTails: { x: 0.5, scale: 2.4 } },
    'wild 2': { file: 'comet-81p-wild2.glb', colour: 'asteroid', tint: '#26231F', world: true, name: '81P/Wild 2', klass: ['comet'], spinWords: 'comet', seen: 'comet', keepTails: { x: 0.5, scale: 2.4 } },
    // 0079 B1: end
    // 0079 B2: begin -- SATURN'S SMALL MOONS IN THEIR CASSINI SHAPES (release 1.9.0, internal #1066). Each from the Planetary Data System's
    // Saturn Small Moon Shape Models (Thomas, Joseph and Ansty 2018; registry/models.yaml, scripts/gen_smallmoon_shapes.mjs), klass-gated
    // to the moons layer and a whole word like the rows above, so Pan is the moon and never a word inside another name. `tint` is the moon's own
    // grey from the same lightness rule as the small bodies above, 0.5 * (geometric albedo / 0.21) ^ 0.55 held to 0.98 (their albedos, from
    // Verbiscer et al., are at or near 1: they are drawn as the bright ice they are). `spin` is NAIF's pck00011 (the IAU's 2009 constants,
    // BODY6nn_POLE_RA, _POLE_DEC, _PM), the pole and the prime meridian at J2000 and the rate a day: each of these keeps one face to Saturn,
    // so the rate is the moon's lap of Saturn. The libration terms of Janus and Epimetheus and the precession of every pole are left out.
    janus: { file: 'moon-janus.glb', colour: 'asteroid', tint: '#F9F9F9', world: true, name: 'Janus', klass: ['moon'], spinWords: 'moonSpin', seen: 'cassini',
      spin: { poleRaDeg: 40.58, poleDecDeg: 83.52, w0Deg: 58.83, wDegPerDay: 518.2359876 } }, // BODY610
    epimetheus: { file: 'moon-epimetheus.glb', colour: 'asteroid', tint: '#FAFAFA', world: true, name: 'Epimetheus', klass: ['moon'], spinWords: 'moonSpin', seen: 'cassini',
      spin: { poleRaDeg: 40.58, poleDecDeg: 83.52, w0Deg: 293.87, wDegPerDay: 518.4907239 } }, // BODY611
    helene: { file: 'moon-helene.glb', colour: 'asteroid', tint: '#FAFAFA', world: true, name: 'Helene', klass: ['moon'], spinWords: 'moonSpin', seen: 'cassini',
      spin: { poleRaDeg: 40.85, poleDecDeg: 83.34, w0Deg: 245.12, wDegPerDay: 131.6174056 } }, // BODY612
    telesto: { file: 'moon-telesto.glb', colour: 'asteroid', tint: '#FAFAFA', world: true, name: 'Telesto', klass: ['moon'], spinWords: 'moonSpin', seen: 'cassini',
      spin: { poleRaDeg: 50.51, poleDecDeg: 84.06, w0Deg: 56.88, wDegPerDay: 190.6979332 } }, // BODY613
    calypso: { file: 'moon-calypso.glb', colour: 'asteroid', tint: '#FAFAFA', world: true, name: 'Calypso', klass: ['moon'], spinWords: 'moonSpin', seen: 'cassini',
      spin: { poleRaDeg: 36.41, poleDecDeg: 85.04, w0Deg: 153.51, wDegPerDay: 190.6742373 } }, // BODY614
    atlas: { file: 'moon-atlas.glb', colour: 'asteroid', tint: '#FAFAFA', world: true, name: 'Atlas', klass: ['moon'], spinWords: 'moonSpin', seen: 'cassini',
      spin: { poleRaDeg: 40.58, poleDecDeg: 83.53, w0Deg: 137.88, wDegPerDay: 598.306 } }, // BODY615
    prometheus: { file: 'moon-prometheus.glb', colour: 'asteroid', tint: '#FAFAFA', world: true, name: 'Prometheus', klass: ['moon'], spinWords: 'moonSpin', seen: 'cassini',
      spin: { poleRaDeg: 40.58, poleDecDeg: 83.53, w0Deg: 296.14, wDegPerDay: 587.289 } }, // BODY616
    pandora: { file: 'moon-pandora.glb', colour: 'asteroid', tint: '#FAFAFA', world: true, name: 'Pandora', klass: ['moon'], spinWords: 'moonSpin', seen: 'cassini',
      spin: { poleRaDeg: 40.58, poleDecDeg: 83.53, w0Deg: 162.92, wDegPerDay: 572.7891 } }, // BODY617
    pan: { file: 'moon-pan.glb', colour: 'asteroid', tint: '#FAFAFA', world: true, name: 'Pan', klass: ['moon'], spinWords: 'moonSpin', seen: 'cassini',
      spin: { poleRaDeg: 40.6, poleDecDeg: 83.5, w0Deg: 48.8, wDegPerDay: 626.044 } }, // BODY618
    // Hyperion tumbles chaotically, so no pole and rate give its attitude; Daphnis is in no constants file this app reads. Both are drawn as their models come.
    hyperion: { file: 'moon-hyperion.glb', colour: 'asteroid', tint: '#C0C0C0', world: true, name: 'Hyperion', klass: ['moon'], spinWords: 'moonStill', seen: 'cassini' },
    daphnis: { file: 'moon-daphnis.glb', colour: 'asteroid', tint: '#FAFAFA', world: true, name: 'Daphnis', klass: ['moon'], spinWords: 'moonStill', seen: 'cassini' },
    // 0079 B2: end
    // 2026-10-05: the Dawn team's shape model from the Planetary Data System, thinned from its own
    // grid by scripts/shape-to-glb.py. Ceres was a faceted icosahedron from the generic builder
    // (issue #420). Klass-gated like the three above: CERES is also a French satellite series.
    // Itokawa still waits: Gaskell's model of it has JAXA co-authors (tests/test_station_shapes.mjs).
    // 2026-10-07: and it wears Dawn's mosaic (`map`, as Vesta above).
    ceres: { file: 'dwarf-ceres.glb', colour: 'asteroid', name: '1 Ceres', klass: ['asteroid'], map: '2k_ceres_dawn.webp', mapped: 'dawn' },
    // 2026-11-16: `generic`, as GOES below. TDRS 3 to 7 are the first generation (TRW) and 8 to 13 are Boeing's second and third; NASA's file is one craft and its
    // listing ("Tracking and Data Relay Satellites (TDRS) (A)") does not say which, so the card says "the kind of thing" and is titled by the catalogue's own name.
    // 2026-12-10: NASA's richer TDRS files by generation. TDRS 3 to 7 are the first generation (TRW: two gold mesh dishes, boxy panels): NASA's "(E)" file; TDRS 8 to 13 are the
    // second and third (Boeing: two big lattice mesh dishes, a multiple-access tile array, long panels): NASA's "(B)" file. NASA's listing names no craft, so the pairing is read off
    // the pictures and the card still says "the kind of thing"; the old one-file stand-in ("(A)", 710 triangles) is gone.
    'tdrs 3': { file: 'tdrs-gen1.glb', colour: 'satellite', name: 'a Tracking and Data Relay Satellite', klass: ['satellite'], generic: true },
    'tdrs 5': { file: 'tdrs-gen1.glb', colour: 'satellite', name: 'a Tracking and Data Relay Satellite', klass: ['satellite'], generic: true },
    'tdrs 6': { file: 'tdrs-gen1.glb', colour: 'satellite', name: 'a Tracking and Data Relay Satellite', klass: ['satellite'], generic: true },
    'tdrs 7': { file: 'tdrs-gen1.glb', colour: 'satellite', name: 'a Tracking and Data Relay Satellite', klass: ['satellite'], generic: true },
    tdrs: { file: 'tdrs-gen2.glb', colour: 'satellite', name: 'a Tracking and Data Relay Satellite', klass: ['satellite'], generic: true },
    swift: { file: 'swift.glb', colour: 'telescope', name: 'Swift', klass: ['satellite', 'telescope'] },
    tess: { file: 'tess.glb', colour: 'telescope', name: 'TESS', klass: ['satellite', 'telescope'] },
    sdo: { file: 'sdo.glb', colour: 'telescope', name: 'Solar Dynamics Observatory', klass: ['satellite', 'telescope'] },
    dscovr: { file: 'dscovr.glb', colour: 'satellite', name: 'DSCOVR', klass: ['satellite'] },
    'suomi npp': { file: 'suomi.glb', colour: 'satellite', name: 'Suomi NPP', klass: ['satellite'] },
    // 2026-11-16: ONE NASA FILE, EVERY GOES. GOES 14 and 15 are the GOES-N series and 16 to 19 the GOES-R series, different buses, and all six were titled
    // "GOES weather satellite" and said to be drawn "from a published model of" themselves. NASA's listing ("Geostationary Operational Environmental Satellites",
    // one .glb and a picture, read 2026-11-16) names no series, so the route is `generic`: the card keeps the catalogue's name and says "the kind of thing".
    goes: { file: 'goes.glb', colour: 'satellite', name: 'a GOES weather satellite', klass: ['satellite'], generic: true },
    // Gaia and Solar Orbiter are matched by NAME: Solar Orbiter carries no Horizons id in the
    // bundled deep-space data, and Gaia's (-139479, since 2026-09-22) had no glTF to key, because
    // its shape was built rather than downloaded. // 0077 W1-b
    // Since 2026-10-20 the record goes by its Horizons id to gaia.glb (above); this name route is the procedural shape for any other record called Gaia. // 0077 W1-b
    // The klass gate is doing real work on the first
    // one: 1279 Gaia is a main-belt asteroid, and without `klass: ['telescope']` a ten-metre
    // sunshield would be drawn on a rock. That is the TESS mistake exactly, and it is why the
    // gate exists.
    gaia: { build: 'gaia', colour: 'telescope', name: 'Gaia', klass: ['telescope'] },
    'solar orbiter': { build: 'solar-orbiter', file: 'solar-orbiter.glb', colour: 'probe', name: 'Solar Orbiter', klass: ['probe'], made: 'dimensions' }, // 2026-12-11: its own file (tools/blender/solar_orbiter.py), from ESA's factsheet and a NASA photograph; the build stays as what is drawn while the file loads
  },
  /**
   * A default for a whole LAYER. This is the highest-value entry in the file: the geostationary
   * ring is several hundred unnamed satellites, mostly commercial communications satellites, and
   * nearly all of them -- weather and military ones included -- really are a box bus with two long
   * wings. One 81 kB model makes the whole ring read as what it is instead of as identical grey
   * boxes.
   *
   * `generic: true` marks it as a stand-in, AND THE CARD NOW SAYS SO. This comment used to end
   * "that is a gap, and saying it here is better than a comment claiming a line the card never
   * prints" -- which was true when it was written and stopped being true when spec 0026 item 3
   * shipped cards.js's derivedDrawingLine(): it reads this very table and prints
   * "drawn as a geostationary satellite -- the kind of thing, not this exact one" for this bus,
   * and the equivalent for the DSN dish, the pad and grace.glb. A comment DENYING a line the card
   * does print is the same defect with the sign flipped, which is why this paragraph is longer
   * than the fix.
   */
  byLayer: {
    // The SAME object the orbit rule returns, not a copy: two rows saying the same thing is two
    // rows that can come to disagree.
    'geo-ring': GEO_BUS,
  },
  /** A default for a class of ground site. The app already draws the live dish-to-spacecraft links. */
  bySiteClass: {
    // THE DISH IS WHITE (12 Dec 2026, the lead's review of #1691): NASA's file carries no colours of its own, so it fell back to
    // the site class colour and Goldstone's 70 m antenna was drawn salmon. The Deep Space Network's antennas are painted
    // white (NASA's photographs of DSS-14, DSS-43 and DSS-63); a light grey, not pure white, which glares on the ramp.
    // `arrive` (public #1722): met low and oblique, 18 degrees over its ground and eight of its own widths off (560 m for a 70 m
    // dish), its ground's up the screen's, so the dish and the horizon are both in the picture. Not lower: the Earth's day map is
    // about 5 km to a pixel (scene/framing.js GROUND_KM_PER_PX), and ground filling the frame at eye level is a blur.
    dish: { file: 'dsn70.glb', colour: 'site', tint: '#D9DDE2', name: 'a Deep Space Network antenna', generic: true, arrive: { elevationDeg: 18, fromDeg: 200, spans: 8 } },
    // Every launch pad the app draws -- 17 today and more with each Launch Library refresh -- was
    // a procedural block. NASA's mobile launcher platform is a steel deck on posts with a flame
    // opening: it reads as "launch platform" rather than as one particular pad, which is what a
    // default has to do. (The *assembled* variant was rejected: its tower is unmistakably LC-39B.)
    // `spanM` (public #1722): the file is a Shuttle-era mobile launcher platform, drawn at its own size on the ground (scene/heroes.js
    // trueSpanM). Wikipedia, "Mobile launcher platform", read 2026-12-15: each "measured 160 by 135 feet (49 by 41 m), and was 25 feet
    // (7.6 m) high". 49 m is the deck's longer side, the file's largest dimension.
    pad: { file: 'pad.glb', colour: 'site', name: 'a launch pad', generic: true, spanM: 49, arrive: { elevationDeg: 18, fromDeg: 200, spans: 8 } },
    // A landing site's own `shape:` (registry/sites.yaml, carried as meta.siteShape). Before
    // these two rows every surface site outside `bySite` matched nothing here and was drawn by
    // BUILDERS.site.default, which is buildSitePad -- a slab with a tower and a swing arm -- under
    // a card saying "a generic ground site". Curiosity, InSight, Zhurong and Chang'e 4 were each
    // a launch pad on Mars or the Moon (measured 2026-09-22, when twenty-one more landing sites
    // were about to join them). No public model covers most of these craft, so they are
    // procedural and the card says so: "drawn as a lander -- the kind of thing, not this exact
    // one". check_registry.py refuses a surface row with no shape.
    lander: { build: 'lander', colour: 'site', name: 'a lander', generic: true },
    rover: { build: 'rover', colour: 'site', name: 'a rover', generic: true },
  },
  /** Named surface sites, where the thing that landed is the thing worth drawing. */
  bySite: {
    jezero: { file: 'perseverance.glb', colour: 'site', name: 'Perseverance' },
    // THE REST OF NASA'S LANDED VEHICLES THAT IT PUBLISHES AS glTF (issue #437, 2026-10-05). Each
    // was the procedural lander or rover: a few boxes under a real name.
    //
    // CURIOSITY IS ITS OWN MODEL since 2026-10-15 (batch eleven, public #1078). Until then it wore
    // Perseverance's file as "a rover of the design Curiosity and Perseverance share", generic,
    // because NASA 3D Resources publishes Curiosity as a .blend only. NASA Science also publishes a
    // glTF of it ("Curiosity 3D Model", science.nasa.gov/resource/curiosity-3d-model/, credit NASA
    // VTAD), and that is the file: metres and +Y up as published, so it stands on Gale's ground as
    // Perseverance does on Jezero's (heroes.js standOnGround), the arm forward.
    // Ingenuity, where its last flight ended (registry/sites.yaml, from NASA's waypoint file).
    ingenuity: { file: 'ingenuity.glb', colour: 'site', name: 'Ingenuity' },
    gale: { file: 'curiosity.glb', colour: 'site', name: 'Curiosity' },
    // NASA's Mars Exploration Rover model is Opportunity (MER-B). Spirit was its twin, built to the
    // same drawings, so it wears the same file and says it is the kind of thing.
    opportunity: { file: 'mer.glb', colour: 'site', name: 'Opportunity' },
    spirit: { file: 'mer.glb', colour: 'site', name: 'a Mars Exploration Rover, the twin of Opportunity', generic: true },
    // InSight as it stood on Elysium Planitia: NASA's "arm deployed" variant, both fans open.
    elysium: { file: 'insight.glb', colour: 'site', name: 'InSight' },
    'viking-1': { file: 'viking-lander.glb', colour: 'site', name: 'Viking 1 lander' },
    'viking-2': { file: 'viking-lander.glb', colour: 'site', name: 'Viking 2 lander' },
    // DSS-25 is a 34-metre dish and was being drawn with the 70-metre model. A correctness fix:
    // the two antennas do not look alike and the card names the size.
    // Its 34 m from registry/sites.yaml `diameter_m` (scene/heroes.js trueSpanM), met as the 70 m dish is (#1722).
    'dss-25': { file: 'dsn34.glb', colour: 'site', name: 'a 34-metre Deep Space Network antenna', arrive: { elevationDeg: 18, fromDeg: 200, spans: 8 } },
    // 0077 W1-c: begin
    // SURVEYOR IS A FILE OF ITS OWN since release 1.3.0 (public #267): built in code from NSSDCA's metres
    // and Apollo 12's photographs of Surveyor 3 (registry/models.yaml `surveyor`, `surveyor-3`). The
    // procedural shape (scene/models.js buildSurveyor, from a paragraph) is what is drawn while the file
    // is on its way. Surveyor 3 carried the soil sampler and Surveyor 1 did not, so they are two files.
    // `displayName` keeps each card and label titled by the site's own name (registry/sites.yaml
    // `display`); `name` is what the model is of, for the line that says what is drawn.
    'surveyor-1': { build: 'surveyor', file: 'surveyor.glb', colour: 'site', name: 'Surveyor 1', displayName: 'Surveyor 1, Oceanus Procellarum', made: 'dimensions' },
    'surveyor-3': { build: 'surveyor', file: 'surveyor-3.glb', colour: 'site', name: 'Surveyor 3', displayName: 'Surveyor 3, Oceanus Procellarum', made: 'dimensions' },
    // 2026-11-16: SURVEYOR 5, 6 AND 7 wore the generic lander with the two Surveyor files in the library. NSSDCA (1967-084A, 1967-112A, 1968-001A, read 2026-11-16):
    // Surveyor 5's "instrumentation ... was similar to that of the previous Surveyors" with "an alpha-scattering instrument ... installed in place of the surface sampler";
    // Surveyor 6 had "a payload virtually identical to that of Surveyor 5"; Surveyor 7 "was similar in design to Surveyor 6" and carried "a surface sampler similar to
    // that flown on Surveyor 3". So 5 and 6 wear the file without the sampler and 7 the one with it; none of the three files has the alpha-scattering box, and the name says so.
    ...Object.fromEntries([['5', '', 'Mare Tranquillitatis'], ['6', '', 'Sinus Medii'], ['7', '-3', 'Tycho crater rim']].map(([n, f, at]) => [`surveyor-${n}`,
      { build: 'surveyor', file: `surveyor${f}.glb`, colour: 'site', name: `Surveyor ${n}, without its alpha-scattering instrument`, displayName: `Surveyor ${n}, ${at}`, made: 'dimensions' }])),
    // THREE MODERN LANDERS (public #1133, #1135, #1136), each built in code from cited metres and
    // photographs and drawn AS IT CAME TO REST: Vikram upright with its ramp down and Pragyan gone;
    // Odysseus on its side, the legs under it broken; Blue Ghost upright. Until the file arrives each is
    // the generic lander it was. SLIM (#1134) was built and not shipped: it did not read as SLIM.
    'chandrayaan-3': { build: 'lander', file: 'vikram.glb', colour: 'site', name: 'the Vikram lander, its ramp down', displayName: 'Chandrayaan-3 Vikram lander', made: 'dimensions' },
    'im-1': { build: 'lander', file: 'odysseus.glb', colour: 'site', name: 'Odysseus, as it came to rest on its side', displayName: 'Odysseus (IM-1), near Malapert A', made: 'dimensions' },
    // ATHENA (IM-2, forge #126) is the same Nova-C design, so it wears Odysseus's file, laid on over: Odysseus rests with its long
    // axis about 30 degrees above the ground (registry/models.yaml `odysseus`, measured in the file: 27), and Athena is reported
    // flat on its side in a crater about 20 m across, two of its legs up in the sunlight (LROC, "IM-2 Athena Seen Obliquely",
    // 10 March 2025; Spaceflight Now, 7 March 2025). No angle is published: the turn of 27 degrees about the hinge the file was
    // tipped on (heroes.js layOver) lays the axis level, which is OURS. Which legs broke is not published either; the file's
    // stubs are Odysseus's.
    'im-2': { build: 'lander', file: 'odysseus.glb', colour: 'site', name: 'a Nova-C lander like Odysseus, laid flat on its side as Athena was found', displayName: 'Athena (IM-2), near Mons Mouton', made: 'dimensions', lie: [{ hingeDeg: -59.4, deg: -27 }, { hingeDeg: 30.6, deg: 7 }],
      // MET LOW AND LIT (forge #126 review): 84.8 degrees south the Sun is never high and the arrival framed the lander against
      // the sky. `arrive` is a second move once the file is drawn (main.js lowArrival, heroes.js arrivalOf): 19 degrees over its
      // ground, looking along the hinge so the long body lies across the picture, its ground's up as the screen's. `flood` opens
      // its card with the lamp on (ui/cards.js floodControls), which says it is our lamp; a choice of the visitor's still wins.
      // The second turn of `lie` (7 degrees, ours) leans it down the wall of its crater, toward the camera.
      arrive: { elevationDeg: 19, fromDeg: 120.6, distanceK: 0.78 }, flood: true },
    'blue-ghost-1': { build: 'lander', file: 'blue-ghost.glb', colour: 'site', name: 'the Blue Ghost lander', displayName: 'Blue Ghost 1, Mare Crisium', made: 'dimensions' },
    // 0077 W1-c: end
    // 0077 W2-pbr: begin
    // SLIM (public #1134), standing on its nose, engines up, one nozzle lost: built by W1-c, held back while the
    // toon ramp drew its blankets as a flat yellow box, and shipped on the physically based look (scene/pbr.js).
    slim: { build: 'lander', file: 'slim.glb', colour: 'site', name: 'SLIM, as it came to rest on its nose', displayName: 'SLIM, near Shioli crater', made: 'dimensions' },
    // 0077 W2-pbr: end
    // 0077 W3-c: begin
    // CHINA'S LANDERS AND ROVERS AND THE LUNOKHODS (public #1124 to #1127), each built in code from cited metres and
    // photographs (registry/models.yaml rows `zhurong`, `change-3`, `change-4`, `yutu`, `change-5`, `lunokhod-1`,
    // `lunokhod-2`) and drawn as it stands now: the Chang'e 3 and 4 landers with their rover gone and both ramps down,
    // the Chang'e 5 lander with its ascender gone (Chang'e 6's is the same design), the Lunokhods with their lids open.
    // Yutu has a site of its own (LROC's 2016 table); Yutu-2 has none, because where it is now is not published.
    utopia: { build: 'rover', file: 'zhurong.glb', colour: 'site', name: 'Zhurong', displayName: 'Zhurong, Utopia Planitia', made: 'dimensions' },
    'change-3': { build: 'lander', file: 'change-3.glb', colour: 'site', name: "the Chang'e 3 lander, Yutu gone and its ramps down", displayName: "Chang'e 3, Mare Imbrium", made: 'dimensions' },
    'change-4': { build: 'lander', file: 'change-4.glb', colour: 'site', name: "the Chang'e 4 lander, Yutu-2 gone and its ramps down", displayName: "Chang'e 4", made: 'dimensions' },
    yutu: { build: 'rover', file: 'yutu.glb', colour: 'site', name: 'the Yutu rover', displayName: 'Yutu rover, Mare Imbrium', made: 'dimensions' },
    'change-5': { build: 'lander', file: 'change-5.glb', colour: 'site', name: "the Chang'e 5 lander, its ascender gone", displayName: "Chang'e 5, Oceanus Procellarum", made: 'dimensions' },
    'change-6': { build: 'lander', file: 'change-5.glb', colour: 'site', name: "the Chang'e 6 lander, of Chang'e 5's design, its ascender gone", displayName: "Chang'e 6, Apollo basin", made: 'dimensions' },
    'lunokhod-1': { build: 'rover', file: 'lunokhod-1.glb', colour: 'site', name: 'Lunokhod 1, its lid open', displayName: 'Lunokhod 1, Mare Imbrium', made: 'dimensions' },
    'lunokhod-2': { build: 'rover', file: 'lunokhod-2.glb', colour: 'site', name: 'Lunokhod 2, its lid open', displayName: 'Lunokhod 2, Le Monnier crater', made: 'dimensions' },
    // 0077 W3-c: end
    // 0078 r14-m8: begin
    // FOUR MORE LANDERS (public #1128, #1130, #1131, #1132), each built in code from cited metres and photographs
    // (registry/models.yaml rows `luna-16`, `pathfinder`, `phoenix`, `mars-3`) and drawn as it stands now: Luna 16's descent
    // stage with its ascent stage gone, Mars Pathfinder with its petals open and the airbags heaped and Sojourner beside it,
    // Phoenix with both arrays open, the Mars 3 capsule with its four petals open. NASA publishes no model of Pathfinder or
    // Phoenix (read 2026-10-26: its 3D Resources and NASA Science's 3D models have none), so none is official.
    'luna-16': { build: 'lander', file: 'luna-16.glb', colour: 'site', name: "Luna 16's descent stage, the ascent stage gone", displayName: 'Luna 16, Mare Fecunditatis', made: 'dimensions' },
    // 2026-11-16: THE OTHER THREE SAMPLE-RETURN LUNAS wore the generic lander. Luna 20 is the same Ye-8-5 craft as Luna 16 and its ascent stage left too (en.wikipedia.org/wiki/Luna_20,
    // read 2026-11-16), so it wears the file as its own. Luna 24 and Luna 23 are the Ye-8-5M, changed to drill 2.5 m deep (en.wikipedia.org/wiki/Luna_24, /Luna_23, read the same day),
    // and Luna 23 "tipped over on its side" and sent nothing home, so its ascent stage is still on it: for those two the file is `generic`, the kind of thing, and the name says what differs.
    'luna-20': { build: 'lander', file: 'luna-16.glb', colour: 'site', name: "Luna 20's descent stage, of Luna 16's design, the ascent stage gone", displayName: 'Luna 20, Apollonius highlands', made: 'dimensions' },
    'luna-24': { build: 'lander', file: 'luna-16.glb', colour: 'site', name: "Luna 16's descent stage; Luna 24 was the later type with a deeper drill", displayName: 'Luna 24, Mare Crisium', made: 'dimensions', generic: true },
    'luna-23': { build: 'lander', file: 'luna-16.glb', colour: 'site', name: "Luna 16's descent stage, standing; Luna 23 fell on its side and kept its ascent stage", displayName: 'Luna 23, Mare Crisium', made: 'dimensions', generic: true },
    'mars-pathfinder': { build: 'lander', file: 'pathfinder.glb', colour: 'site', name: 'Mars Pathfinder, with Sojourner beside it', displayName: 'Mars Pathfinder, Ares Vallis', made: 'dimensions' },
    phoenix: { build: 'lander', file: 'phoenix.glb', colour: 'site', name: 'Phoenix, both arrays open', displayName: 'Phoenix, Vastitas Borealis', made: 'dimensions' },
    'mars-3': { build: 'lander', file: 'mars-3.glb', colour: 'site', name: 'the Mars 3 landing capsule, its petals open', displayName: 'Mars 3, Ptolemaeus crater', made: 'dimensions' },
    // 0078 r14-m8: end
    // b190-probes: begin
    // THE VENERA 9 AND VENERA 10 LANDERS (internal #1076), one design built in code from the published sizes and the photographs of
    // the 1:1 replica (registry/models.yaml row `venera-9`) and drawn as the replica stands, its landing ring whole. The two
    // sites are rows of registry/landing-sites-1-5.yaml (`model: venera-9`), loaded with the landing-sites layer; every other Venus
    // site stays a mark (nothing of the other landers was found in a photograph outside its shell).
    'venera-9': { build: 'lander', file: 'venera-9.glb', colour: 'site', name: 'the Venera 9 lander', displayName: 'Venera 9 landing site', made: 'dimensions' },
    'venera-10': { build: 'lander', file: 'venera-9.glb', colour: 'site', name: 'the Venera 10 lander, of Venera 9\'s design', displayName: 'Venera 10 landing site', made: 'dimensions' },
    // b190-probes: end
    // THE TWO LAUNCH VEHICLES NASA PUBLISHES (public #427, 2026-10-08), each standing on the pad it
    // left from (registry/sites.yaml), which is the one place on this map a rocket of 1969 can be:
    // the launches layer draws what is about to fly. registry/missions.yaml moves the clock to the
    // mornings they left. The pad is a place on any date; the vehicle on it is a picture of those days,
    // and the row's sentence says so.
    // THE RECORD IS THE PAD (internal #478): `displayName` titles its card and its label by the
    // place, on every date; `name` is the vehicle the model is of, for the line that says what is
    // drawn, and the row's own sentence names the rocket.
    // `spanM` (#1722): the rocket's height, its file's largest dimension. Wikipedia, "Saturn V", read 2026-12-15, the infobox:
    // "Height 111 m (363 ft)". Met from five of its heights off: a tall thing needs fewer widths than a dish to fill the screen.
    'saturn-v-lc-39a': { file: 'saturn-v.glb', colour: 'rocket', name: 'Saturn V', displayName: 'Launch Complex 39A', spanM: 111, arrive: { elevationDeg: 18, fromDeg: 200, spans: 5 } },
    // `spanM` (#1722): Wikipedia, "Space Shuttle", read 2026-12-15, the infobox: "Height 56 m (184 ft) (stacked vehicle height)".
    'shuttle-lc-39b': { spanM: 56, arrive: { elevationDeg: 18, fromDeg: 200, spans: 6 }, file: 'shuttle-stack.glb', colour: 'rocket', name: 'Space Shuttle', displayName: 'Launch Complex 39B' },
    'apollo-11': { file: 'lunar-module.glb', colour: 'site', name: 'Apollo 11 lunar module' },
    // 14 and 16 arrived with the odd-things layer -- registry/oddities.yaml anchors the golf
    // balls and Duke's photograph on them -- and fell through to BUILDERS.site.default, which is
    // NASA's mobile launcher platform. A launch pad with a tower and a swing arm was standing at
    // Fra Mauro and at Descartes, under a card that said only "measured position". Every Apollo
    // descent stage is the same vehicle, so this is the model, not a stand-in.
    'apollo-14': { file: 'lunar-module.glb', colour: 'site', name: 'Apollo 14 lunar module Antares' },
    'apollo-16': { file: 'lunar-module.glb', colour: 'site', name: 'Apollo 16 lunar module Orion' },
    'apollo-17': { file: 'lunar-module.glb', colour: 'site', name: 'Apollo 17 lunar module' },
    // Added with the other landing sites on 2026-09-22. Their rows say `shape: lunar-module`,
    // and tests/test_landing_sites.mjs fails a row that says so without an entry here -- it would
    // otherwise fall through to the procedural lander, which is a stand-in for a vehicle we have.
    'apollo-12': { file: 'lunar-module.glb', colour: 'site', name: 'Apollo 12 lunar module Intrepid' },
    'apollo-15': { file: 'lunar-module.glb', colour: 'site', name: 'Apollo 15 lunar module Falcon' },
  },
};

/**
 * Does `haystack` contain `needle` as a whole word (or words)? Catalogue names are full of
 * parentheses, hyphens and designators, so the boundary is "not a letter or digit" rather than
 * \b, which would let `tess` match `tessera`.
 */
function wordMatch(haystack, needle) {
  let from = 0;
  for (;;) {
    const i = haystack.indexOf(needle, from);
    if (i < 0) return false;
    const before = i === 0 ? '' : haystack[i - 1];
    const after = haystack[i + needle.length] || '';
    const isWordChar = (c) => c !== '' && /[a-z0-9]/.test(c);
    if (!isWordChar(before) && !isWordChar(after)) return true;
    from = i + 1;
  }
}

const cache = new Map(); // file -> Promise<Object3D | null>
let loader = null;

function gltfLoader() {
  if (!loader) {
    loader = new kit.GLTFLoader();
    // The models ship meshopt-compressed. NASA publishes them with Draco, which needs a ~300 kB
    // WebAssembly decoder at runtime; re-encoding to meshopt at asset-prep time needs a 29 kB one
    // and made the files SMALLER anyway (Hubble: 1 655 kB of Draco became 163 kB of meshopt).
    // Paying 29 kB once beats 300 kB on a phone.
    loader.setMeshoptDecoder(kit.MeshoptDecoder);
  }
  return loader;
}

/**
 * Files whose nose is not +Y, and the turn that stands them up. glTF says +Y is up and every
 * other file here obeys; NASA's Space Shuttle (A) lies along Z with its nose at -Z (measured by
 * the bake, registry/models.yaml), and a rocket on a pad has to stand.
 */
const NOSE_UP = { 'shuttle-stack.glb': [Math.PI / 2, 0, 0] };

/**
 * IS THE VEHICLE ON THIS PAD AT THIS MOMENT? (2026-10-08, public #427.) A Saturn V on Launch
 * Complex 39A in 2026 would be a false picture, so a hand-kept pad lists its `liftoffs`
 * (registry/sites.yaml, the same instants as its events in registry/missions.yaml) and the vehicle
 * is drawn only around them: from 24 hours before a liftoff given to the minute until the end of
 * that minute, or for the whole UTC day of one given only as a date. Outside those windows
 * scene/heroes.js draws nothing there; the pad's mark and card stay. A record with no `liftoffs`
 * is not a gated pad and is always shown. Pure.
 */
export const PAD_LEAD_MS = 24 * 3600e3;
export function padVehicleShown(record, tMs) {
  const list = record && record.meta && record.meta.liftoffs;
  if (!Array.isArray(list) || !list.length) return true;
  if (!Number.isFinite(tMs)) return false;
  for (const when of list) {
    const text = String(when);
    const timed = text.includes('T');
    const t = Date.parse(timed ? text : `${text}T00:00:00Z`);
    if (!Number.isFinite(t)) continue;
    if (timed ? tMs >= t - PAD_LEAD_MS && tMs < t + 60e3 : tMs >= t && tMs < t + 24 * 3600e3) return true;
  }
  return false;
}

/**
 * THE TITLE A ROUTE GIVES ITS OBJECT, or '' when the object keeps its own name. A route's `name` is what is DRAWN, for the card's "drawn" line; it is also
 * the object's name only when the route is for that one object ("International Space Station" for ISS (ZARYA), "Hubble Space Telescope" for HST).
 *
 * REVIEW OF 2026-11-16: 149 satellites in 17 families shared a title, because a family's route name replaced the catalogue's: six GOES were all "GOES weather
 * satellite", 25 Kinéis "Kinéis", LAGEOS 1 and 2 "LAGEOS", and every SL-8 stage "a Kosmos-3M second stage". So a name does not title when it is a class's
 * ("a ...", "an ..."), when the route is `generic`, or when two routes share it; `displayName` always does. Pure.
 */
let sharedNames = null;
export function routeTitle(entry) {
  if (!entry) return '';
  if (entry.displayName) return String(entry.displayName).trim();
  const name = entry.generic || !entry.name ? '' : String(entry.name).trim();
  if (!name || /^an? /i.test(name)) return '';
  if (!sharedNames) {
    const seen = new Set();
    sharedNames = new Set();
    for (const table of [REAL_MODELS.norad, REAL_MODELS.horizons, REAL_MODELS.bySite]) {
      for (const e of Object.values(table)) if (e && e.name && !e.generic) (seen.has(e.name) ? sharedNames : seen).add(e.name);
    }
  }
  return sharedNames.has(name) ? '' : name;
}

/** The entry in REAL_MODELS this record matches, or null. */
/**
 * A LAUNCH'S OWN 3D MODEL. A launch-layer record carries the id of the rocket row it is drawn from (`meta.modelVariant`, data/parsers.js); when that
 * row names a `model:` (registry/rockets.yaml, a `real_models` row of registry/models.yaml) the file is fetched on the first close view and swapped
 * in over the procedural stack (scene/heroes.js), which stays as the instant placeholder and the fallback. The file is built to the row's measured
 * height and stands on +Y like the procedural stack, so the pivot, the plume and the ascent attitude carry over (`keepAttitude`, `keepPlume`). Pure.
 */
// The launch models built here from published sizes and pictures (registry/models.yaml kind built-from-dimensions, internal #409): the card says so.
// sls-launch is NASA's own files composed, so it has no `made`.
const LAUNCH_MADE = { 'falcon9-launch': 'dimensions', 'falcon-heavy-launch': 'dimensions', 'starship-launch': 'dimensions', 'new-glenn-launch': 'dimensions', 'long-march-5-launch': 'dimensions',
  'electron-launch': 'dimensions', 'long-march-2c-launch': 'dimensions', 'long-march-2d-launch': 'dimensions', 'long-march-3b-launch': 'dimensions', 'ariane-62-launch': 'dimensions', 'ariane-64-launch': 'dimensions', 'vulcan-vc2s-launch': 'dimensions', 'vulcan-vc4s-launch': 'dimensions', 'h3-22-launch': 'dimensions', 'h3-30-launch': 'dimensions', 'soyuz-2-fregat-launch': 'dimensions',
  'vulcan-vc4l-launch': 'dimensions', 'ariane-62-block-2-launch': 'dimensions', 'ariane-64-block-2-launch': 'dimensions', 'h3-24-launch': 'dimensions' };
export function launchModelFor(record) {
  const id = record && record.klass === 'rocket' && record.meta ? record.meta.modelVariant : null;
  const row = id ? ROCKET_BY_ID[id] : null;
  if (!row || !row.model) return null;
  // `model_names` (internal #409): the file is ONE version of the vehicle (Falcon 9 Block 5, Starship V3), so a launch the row matched by its
  // family under another name keeps the procedural stack. The configuration name is compared as the rows match, trimmed and case-folded.
  if (Array.isArray(row.model_names) && !row.model_names.some((n) => String(n).trim().toLowerCase() === String(record.meta.rocket || '').trim().toLowerCase())) return null;
  return launchEntries[row.id] || (launchEntries[row.id] = { file: `${row.model}.glb`, colour: 'rocket', name: 'a ' + String(row.display || row.id).replace(/^the /i, '') + ' rocket', klass: ['rocket'], keepAttitude: true, keepPlume: true, ...(LAUNCH_MADE[row.model] ? { made: LAUNCH_MADE[row.model] } : {}), ...padStand(row) });
}
/**
 * A LAUNCH ON ITS PAD IS MET LOW, AT ITS REAL HEIGHT (the ground sites' way, public #1722 and #1726). Before liftoff the vehicle stands
 * on the ground: scene/heroes.js draws it at the row's measured height (`spanM`, its largest dimension), base on the pad, and main.js
 * lowArrival meets it from beside the pad (`arrive`), aimed `aim` of its height up so the whole stack is in the view. From liftoff on,
 * none of this applies (heroes.js onPadNow): a launch in flight keeps the pixel rule and the usual arrival. `fromDeg` is in the stack's
 * own frame, whose -Z is the Sun's side (scene/models.js `ascent`): 240 stands a third of the way round from the Sun, so a pad by day
 * is seen lit from the side and not against the light. Pure.
 */
export const PAD_ARRIVE = Object.freeze({ elevationDeg: 10, fromDeg: 240, spans: 2, aim: 0.5 });
function padStand(row) {
  return Number(row.height_m) > 0 ? { spanM: Number(row.height_m), standsOnPad: true, arrive: PAD_ARRIVE } : {};
}
const launchEntries = Object.create(null);

export function realModelFor(record) {
  const m = modelOf(record);
  return m && hides('modelFiles', m.file) ? null : m; // data/safe.js: the Rosetta shapes are not cleared for commercial use
}
function modelOf(record) {
  if (!record) return null;
  const meta = record.meta || {};
  const launch = launchModelFor(record);
  if (launch) return launch;

  const norad = meta.noradId ?? meta.catalogueNumber;
  if (norad != null && Object.prototype.hasOwnProperty.call(REAL_MODELS.norad, norad)) {
    return REAL_MODELS.norad[norad];
  }
  const horizons = meta.horizonsId;
  if (horizons != null && Object.prototype.hasOwnProperty.call(REAL_MODELS.horizons, String(horizons))) {
    return REAL_MODELS.horizons[String(horizons)];
  }
  // A specific site before its class: Jezero gets the rover, any other dish gets a dish.
  if (Object.prototype.hasOwnProperty.call(REAL_MODELS.bySite, record.id)) {
    return REAL_MODELS.bySite[record.id];
  }
  // The row's own shape first: a landing site's class is `surface`, which says where it is and
  // nothing about what stands there.
  const siteClass = meta.siteShape || meta.siteKind || meta.siteClass || record.siteClass;
  if (siteClass && Object.prototype.hasOwnProperty.call(REAL_MODELS.bySiteClass, siteClass)) {
    return REAL_MODELS.bySiteClass[siteClass];
  }
  const name = String(record.name || '').toLowerCase();
  for (const [key, entry] of Object.entries(REAL_MODELS.named)) {
    // The class gate and the word boundary are both here because of one real miss: a plain
    // substring match put the TESS SPACECRAFT's model on `C/2019 M4 (TESS)`, a comet that
    // telescope discovered. Attaching the wrong object's geometry, confidently, with nothing on
    // screen saying so, is the single failure this whole project is organised against -- so a
    // name match now has to agree about what KIND of thing it is, and match a whole word.
    if (entry.klass && !entry.klass.includes(record.klass)) continue;
    if (!wordMatch(name, key)) continue;
    // One entry, two shapes, chosen from the record. Starlink is the only row that needs this and
    // spec 0027 named it in advance -- "it needs ... a launch-date gate" -- because the
    // constellation changed shape in flight and the catalogue name did not change with it.
    // `resolve` returns the fields to override, so an entry without one is untouched and this
    // costs the other thirty-nine rows nothing.
    return typeof entry.resolve === 'function' ? { ...entry, ...entry.resolve(record) } : entry;
  }
  // Then the ORBIT. A satellite in a near-circular twenty-four-hour orbit is a geostationary
  // satellite whatever it is called, and nearly all of them are a box bus with two long wings.
  //
  // THIS USED TO BE A LAYER TEST AND THAT WAS THE BUG. `geo-ring` and `active` read the same
  // CelesTrak file, so the same satellite arrived on both -- and got the SSL-1300 on one and a
  // generic comms drum on the other. Which shape a person saw depended on which checkbox they had
  // ticked. Measured against the live catalogue on 2026-09-12: 410 objects, most of them commercial
  // communications satellites (ABS, Alphasat, Amazonas, AMC, AMOS, Anik, Apstar...) -- and not all:
  // see GEO_BUS for the weather, Earth-observation and classified ones, and why the entry's name
  // no longer says what they are for.
  //
  // Klass-gated: a spent stage or a fragment in the ring keeps the shape of what it is. Every
  // route above still wins, so GOES and TDRS keep their own models.
  // b200-m2-buses: begin -- a sourced CubeSat form (see CUBESATS), then a sourced bus (see GEO_BUS_OF)
  if (record.klass === 'satellite' && norad != null && CUBESAT_OF.has(Number(norad))) return CUBESAT_OF.get(Number(norad));
  if (record.klass === 'satellite' && norad != null && GEO_BUS_OF.has(Number(norad))) {
    const geo = GEO_BUS_OF.get(Number(norad));
    if (!geo.sourcedBus || isGeostationary(record)) return geo; // a stand-in is only for the ring, as before
  }
  // b200-m2-buses: end
  if (record.klass === 'satellite' && isGeostationary(record)) return GEO_BUS;
  // AN ASTEROID OR A MINOR MOON WITH NO SHAPE OF ITS OWN (A1): after every route that names one (Bennu, Eros, Saturn's small moons),
  // one of six illustrative kinds of small body, in a grey from its albedo (data/smallbodies.js says what is measured and what is
  // ours). Not a body 400 km or more across (round), and not a far dwarf with its own measured look (scene/dwarfs.js).
  if ((record.klass === 'asteroid' || record.klass === 'moon') && !DWARF_IDS.has(record.id)) {
    const body = smallBodyFor(record);
    if (body) return body;
  }
  // A FRAGMENT (D1, debris): after every route that names a piece of debris (a Breeze-M tank, a Hitomi wreck), one of the
  // eleven kinds of piece a breakup leaves, picked by its number (data/debrispieces.js says what is measured and what is ours).
  if (record.klass === 'debris') return debrisPieceFor(record);
  // Last: a default for the whole layer, so an unnamed member of a known population still gets
  // geometry that looks like what it is. The ring is above; this stays for any layer that gets a
  // default later.
  if (Object.prototype.hasOwnProperty.call(REAL_MODELS.byLayer, record.layer)) {
    return REAL_MODELS.byLayer[record.layer];
  }
  return null;
}

/**
 * Normalise a loaded scene so the hero layer can treat it exactly like a procedural one:
 * centred on its own origin, and one unit across its longest axis.
 *
 * NASA's models arrive in whatever units and orientation their author used -- metres, centimetres,
 * Z-up, offset from the origin. Rescaling to a unit box means the hero layer's angular-size maths
 * (which is the only thing deciding how big anything looks) needs to know nothing about any of it.
 */
function normalise(root) {
  const box = new THREE.Box3().setFromObject(root);
  if (box.isEmpty()) return root;
  const size = box.getSize(new THREE.Vector3());
  const centre = box.getCenter(new THREE.Vector3());
  const longest = Math.max(size.x, size.y, size.z) || 1;

  // TWO nested groups, and the nesting is the point. The inner one carries the centring and the
  // size normalisation; the OUTER one is left at identity so the hero layer can write its own
  // scale onto it, exactly as it does for a procedural model.
  //
  // Collapsing these into one group is the obvious simplification and it is wrong: the hero layer
  // does `obj.scale.setScalar(...)`, which would overwrite the normalisation and draw the model at
  // whatever units its author happened to use. That is how this was written the first time, and a
  // 109-metre station filled the screen.
  const inner = new THREE.Group();
  root.position.sub(centre);
  inner.add(root);
  inner.scale.setScalar(1 / longest);

  const wrapper = new THREE.Group();
  wrapper.add(inner);
  wrapper.userData.realModel = true;
  wrapper.userData.sourceSizeUnits = longest;
  return wrapper;
}

/**
 * Give every mesh flat normals if the file did not ship any.
 *
 * WHY THIS EXISTS. site/models/terra.glb ships two primitives with POSITION and TEXCOORD_0 and no
 * NORMAL at all. A MeshToonMaterial with no normals has nothing to sample its ramp against, so
 * Terra was drawn as a flat single-tone cut-out while the other forty-three models were shaded --
 * silently, with nothing anywhere saying so, for as long as the file has shipped. It was found by
 * rendering all forty-four at hero size and counting, which is the only way it could have been.
 *
 * FLAT, AND AT NO COST IN BYTES. scripts/decimate-model.mjs recomputes flat normals offline, and
 * flat normals need one vertex per corner -- regenerating terra.glb that way took it from 20 kB to
 * 71 kB for a model that is 4 159 triangles. Doing the same split at load time costs 10 000 extra
 * vertices in memory on one model and nothing on the wire, and it covers every file added later
 * rather than the one that happens to be wrong today.
 *
 * Exported for the test that breaks it on purpose.
 */
export function ensureNormals(root) {
  let fixed = 0;
  root.traverse((n) => {
    if (!n.isMesh || !n.geometry || n.geometry.attributes.normal) return;
    // toNonIndexed() first: computeVertexNormals() on an INDEXED geometry averages across the
    // faces sharing a vertex, which rounds off every hard edge on what is usually a box.
    const flat = n.geometry.index ? n.geometry.toNonIndexed() : n.geometry;
    if (flat !== n.geometry) n.geometry.dispose();
    flat.computeVertexNormals();
    n.geometry = flat;
    fixed += 1;
  });
  return fixed;
}

/**
 * Is this texture one of the pipeline's baked colour palettes rather than a picture of a surface?
 *
 * `gltf-transform palette` -- which scripts/decimate-model.mjs runs, and which is why half the
 * shipped files have materials called `PaletteMaterial001` -- collapses a model's flat-coloured
 * materials into ONE strip four texels tall: a column per original material, a row per channel.
 * Fifteen of the shipped files carry one, they are 0.1 to 0.5 kB, and the app already downloads
 * every byte of them and then throws the colours away.
 *
 * Four texels tall is the test, and it is not a guess about size: a texture that short cannot
 * carry surface detail. It can only carry flat colours, which is exactly what the procedural
 * models use -- gold foil, blue array, dark bus. A 1024x1024 photograph of Sentinel-6 is a
 * different thing and is still discarded, because that WOULD be the photoreal shading the module
 * header rules out.
 */
export function isPalette(texture) {
  const img = texture && texture.image;
  const h = img && (img.height || img.naturalHeight);
  const w = img && (img.width || img.naturalWidth);
  return h > 0 && h <= PALETTE_ROWS && w > 0 && w <= PALETTE_MAX_W;
}

const UNPAINTED = '#C9CEDA'; // structure whose colour was in a texture: the same silver models.js uses
const PALETTE_ROWS = 4;      // what gltf-transform's palette transform writes
const PALETTE_MAX_W = 512;   // one column per original material; the widest shipped is 128

/**
 * What colour information does this FILE actually carry, and does it carry it everywhere?
 *
 * Decided once per model, never per mesh, because half a spacecraft in NASA's colours and half in
 * the class colour looks like a bug -- Sentinel-6 has both a baked palette and 2048px photographs,
 * and mixing the two routes drew an orange satellite with white panels.
 *
 * 'palette'  every material reads a palette strip: keep them, tint white, let the file speak.
 * 'own'      no palette, but at least two DIFFERENT stated colours: use each material's own.
 * 'class'    neither: one class colour, which is what every loaded model used to get.
 *
 * Pure white is not a stated colour. In these files it means "the texture carries the colour", and
 * the texture is exactly what gets discarded -- counting it made Aqua and Chandra wash out to
 * white, which says less than the class colour does.
 */
export function colourRoute(root) {
  const mats = [];
  root.traverse((n) => {
    if (!n.isMesh) return;
    for (const m of Array.isArray(n.material) ? n.material : [n.material]) if (m) mats.push(m);
  });
  if (!mats.length) return 'class';
  if (mats.every((m) => m.map && isPalette(m.map))) return 'palette';
  const stated = new Set();
  for (const m of mats) {
    if (!m.color) continue;
    const hex = `#${m.color.getHexString()}`;
    if (hex !== '#ffffff') stated.add(hex);
  }
  return stated.size >= 2 ? 'own' : 'class';
}

function applyToon(root, colourToken, surface = null, file = null, entry = null) { // 0077 W2-pbr: `file`, for its stated look; 0079 B1: `entry`, for a body's own tint
  const bodyLook = entry && entry.tint ? entry : null; // 0079 B1
  const hex = bodyLook ? bodyLook.tint : (CLASS_COLOURS[colourToken] || CLASS_COLOURS.satellite); // 0079 B1
  // Measured once per model, not per mesh: the question is whether the FILE carries variation.
  const route = colourRoute(root);
  // 0077 W2-pbr: begin
  // WHICH LOOK (scene/pbr.js lookOf): the registry's `look:` for this file, else the physically based
  // one when the file carries real materials -- its own colours on parts named for their surfaces.
  // Each part then gets both materials and wears the one the device's tier wants (pbr.js pairLooks).
  let roles = false;
  root.traverse((n) => { if (n.isMesh && kit.pbr && kit.pbr.roleOf(n.name)) roles = true; });
  const look = kit.pbr ? kit.pbr.lookOf({ stated: file ? kit.looks[file] : null, route, roles, surface: !!surface }) : 'toon';
  // The folds and the cell grid are drawn in each part's own coordinates, so their period is worked out
  // per part from its scale against the model's longest side (pbr.js CRINKLE_PERIODS, GRID_PERIODS).
  let longest = 1;
  if (look === 'pbr') {
    root.updateMatrixWorld(true);
    const size = new THREE.Box3().setFromObject(root).getSize(new THREE.Vector3());
    longest = Math.max(size.x, size.y, size.z) || 1;
  }
  // 0077 W2-pbr: end
  // A pool PER MODEL, not the shared one. models.js explains why: the hero layer fades a model in
  // by writing material.opacity, and one shared instance would fade every object of that class at
  // once. The compiled shader program is still shared, so this costs a few uniforms and nothing more.
  const pool = new Map();
  root.traverse((n) => {
    if (!n.isMesh) return;
    n.castShadow = false;
    n.receiveShadow = false;
    // The specular family, from the mesh's NAME: a sharp glint on solar cells, a broad soft one
    // on foil, none on painted structure (models.js SPECULAR). scripts/bake-own-colours.mjs names
    // its meshes `solar-panel`, `foil` and `body` for exactly this line to read.
    const name = n.name || '';
    const kind = /panel|solar|array/i.test(name) ? 'panel' : /foil|mli|kapton|blanket/i.test(name) ? 'foil' : 'body';
    // A model that still carries its baked palette keeps it, and is tinted white so the palette's
    // own colours come through the toon ramp unchanged. Without one, the whole model is the class
    // colour, as before -- which is what makes a decimated mesh read as a single blob.
    const first = Array.isArray(n.material) ? n.material[0] : n.material;
    const palette = route === 'palette' && first && first.map ? first.map : null;
    if (palette) {
      palette.magFilter = THREE.NearestFilter;   // a palette is looked up, not blended: one texel,
      palette.minFilter = THREE.NearestFilter;   // one colour, no bleeding into the neighbour
      palette.generateMipmaps = false;
    }
    // A white material on the 'own' route is one whose colour lived in a texture we dropped, so it
    // gets the neutral silver the procedural models use for unpainted structure -- not pure white,
    // which glares, and not the class colour, which would fight the real colours beside it.
    let tint = hex;
    if (palette) tint = '#ffffff';
    else if (route === 'own' && first && first.color) {
      const own = `#${first.color.getHexString()}`;
      tint = own === '#ffffff' ? UNPAINTED : own;
    }
    // A body with a map of its surface (Ceres, Vesta): the map is the colour, on the smooth ramp.
    // 0079 B1: begin -- a small body in its own grey, with the relief and the albedo map its file carries (scripts/gen_smallbody_shapes.py)
    const skin = bodyLook && bodyLook.albedoMap && !palette && first && first.map ? first.map : null;
    const relief = bodyLook && first && first.normalMap && first.userData && first.userData.objectSpace ? first.normalMap : null;
    // 0079 B1: end
    const replacement = surface && n.geometry && n.geometry.attributes.uv
      ? kit.toonMaterial('#ffffff', 'world', pool, surface)
      : skin ? kit.toonMaterial(bodyLook && bodyLook.tint ? bodyLook.tint : '#ffffff', 'world', pool, skin) // 0079 B1; A1: the map is relative brightness, times the body's own grey (Arrokoth's tint is white: unchanged)
      : bodyLook && bodyLook.world ? kit.toonMaterial(tint, 'world', pool, null) // 0079 B1
      : kit.toonMaterial(tint, kind, pool, palette);
    // 0079 B1: begin
    if (replacement && relief) {
      relief.colorSpace = THREE.NoColorSpace;
      relief.anisotropy = 4;
      replacement.normalMap = relief;
      replacement.normalMapType = THREE.ObjectSpaceNormalMap;
      replacement.needsUpdate = true;
    }
    // 0079 B1: end
    if (replacement) {
      // Dispose what NASA shipped: the textures on these can be several megabytes of GPU memory
      // that nothing will ever sample once the material is replaced.
      const old = Array.isArray(n.material) ? n.material : [n.material];
      for (const m of old) {
        if (!m) continue;
        for (const key of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'aoMap']) {
          if (m[key] === palette) continue; // the one texture that is still in use
          if (m[key] === relief || m[key] === skin) continue; // 0079 B1: and the two the file carries for the body
          if (m[key] && m[key].dispose) m[key].dispose();
        }
        if (m.dispose) m.dispose();
      }
      n.material = replacement;
      // 0077 W2-pbr: begin
      if (look === 'pbr' && !palette) {
        const s = n.matrixWorld.getMaxScaleOnAxis() / (root.matrixWorld.getMaxScaleOnAxis() || 1);
        const finish = kit.pbr.finishOf(kit.pbr.roleOf(name) || 'body', tint);
        kit.pbr.pairLooks(n, replacement, () => kit.pbr.pbrMaterial(tint, finish, {
          foldScale: (kit.pbr.CRINKLE_PERIODS * s) / longest,
          gridScale: (kit.pbr.GRID_PERIODS * s) / longest,
          side: replacement.side,
        }));
      }
      // 0077 W2-pbr: end
    }
  });
  root.userData.look = look; // 0077 W2-pbr
  return root;
}

/**
 * Load one file. Cached per file, so Voyager 1 and Voyager 2 share a download and a parse; the
 * hero layer clones what it gets back.
 * Resolves to null when the file cannot be loaded -- never rejects, because a missing drawing must
 * not break a frame.
 */
export function loadRealModel(entry, { keepMaterials = false } = {}) {
  // An entry with `build:` and no `file:` is a procedural shape: nothing to load, heroes.js drew it.
  if (!entry || !entry.file) return Promise.resolve(null);
  const key = `${entry.file}:${keepMaterials ? 'orig' : entry.colour}${entry.tint ? `:${entry.tint}` : ''}`; // A1: one file, many greys (data/smallbodies.js)
  if (cache.has(key)) return cache.get(key);

  const url = new URL(entry.file, BASE).href;
  // The loader first (loadKit, at the top): a kit that cannot be fetched is a file that cannot be,
  // and resolves to null like one. The entry is forgotten then, so the next approach asks again.
  const promise = loadKit().then(() => new Promise((resolve) => {
    gltfLoader().load(
      url,
      (gltf) => {
        try {
          const scene = gltf.scene || (gltf.scenes && gltf.scenes[0]);
          if (!scene) return resolve(null);
          // Before the material, because a toon material with no normals to sample is the bug
          // this guards -- and before normalise(), which only moves the result around.
          const fixed = ensureNormals(scene);
          if (fixed) console.info(`real model ${entry.file}: computed normals for ${fixed} mesh(es)`);
          // A file whose nose is not +Y is stood up before it is measured (NOSE_UP, above).
          const turn = NOSE_UP[entry.file];
          let top = scene;
          if (turn) { top = new THREE.Group(); scene.rotation.set(turn[0], turn[1], turn[2]); top.add(scene); }
          // 2026-11-16: A FILE'S OWN AXES GO WITH IT. `fileFrame` is plain data (the law, the turn to the app's axes as a quaternion, a
          // cited spin), so it survives Object3D.clone(); scene/heroes.js reads it when it swaps the file in, and nothing else has to.
          const framed = (out) => {
            const row = kit.frames[entry.file];
            const q = row && kit.frameQuat ? kit.frameQuat(row) : null;
            if (q) out.userData.fileFrame = { law: row.law, q, ...(row.spinS > 0 && { spinS: row.spinS }), ...(row.cells != null && { cells: true }) };
            return out;
          };
          if (keepMaterials) return resolve(framed(normalise(top)));
          if (!entry.map) { applyToon(scene, entry.colour, null, entry.file, entry); const out = framed(normalise(top)); out.userData.look = scene.userData.look; return resolve(out); } // 0077 W2-pbr: the file, for its look
          // The map first, then the material: a body shown plain and then repainted would flash.
          // A map that does not arrive leaves the body in its class colour, as it was before.
          const done = (tex) => {
            try { applyToon(scene, entry.colour, tex); resolve(normalise(scene)); }
            catch (err) { console.warn(`real model ${entry.file}: ${err.message}`); resolve(null); }
          };
          new THREE.TextureLoader().load(new URL(entry.map, TEXTURES).href, (tex) => {
            tex.colorSpace = THREE.SRGBColorSpace;
            tex.flipY = false;                     // glTF's v runs down the picture, as the file's does
            tex.wrapS = THREE.RepeatWrapping;      // the seam's vertices are written at u and u + 1
            tex.anisotropy = 4;
            done(tex);
          }, undefined, () => done(null));
        } catch (err) {
          console.warn(`real model ${entry.file}: ${err.message}`);
          resolve(null);
        }
      },
      undefined,
      (err) => {
        console.warn(`real model ${entry.file} did not load`, err && err.message);
        resolve(null);
      }
    );
  })).catch((err) => {
    console.warn(`real model ${entry.file}: the loader did not load`, err && err.message);
    cache.delete(key);
    return null;
  });
  cache.set(key, promise);
  return promise;
}
