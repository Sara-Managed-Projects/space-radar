// scene/sourcedtables.js -- the sourced bus and CubeSat tables, filled into scene/realmodels.js by the modules that read them.
//
// Contract: importing this module (for its side effect, no names) puts every catalogue number of data/geobuses.js and
// data/cubesats.js into realmodels.js's routes before the importer runs. Imported by ui/cards.js and scene/models.js,
// never by the boot graph (tests/test_boot_diet.mjs).
//
// WHY A MODULE OF ITS OWN (release 2.0.0 CI, b200-s5-ci). The tables were a dynamic import at realmodels.js's top level,
// which put them in every first visit (8.8 kB in two requests on the tree a deploy uploads) although only a card and a
// hero's shape read them. A static import from here makes them part of those two modules' own graphs, so a card or a
// hero is never drawn without them, and the first visit does not fetch them.
import * as GEO from '../data/geobuses.js';
import * as CUBE from '../data/cubesats.js';
import { fillSourcedTables, wantFamilyRoutes, REAL_MODELS } from './realmodels.js';

fillSourcedTables(GEO, CUBE);
// models/layers-3: begin -- the small bodies with their own published shapes (data/smallshapes.js, whose head says why it is not in the boot graph):
// each key goes into the name routes unless realmodels.js already names it.
import { SMALL_SHAPES } from '../data/smallshapes.js';
for (const [key, entry] of Object.entries(SMALL_SHAPES)) if (!Object.prototype.hasOwnProperty.call(REAL_MODELS.named, key)) REAL_MODELS.named[key] = entry;
// models/layers-3: end
// layers-2: begin -- five far craft by their JPL Horizons numbers, here and not in realmodels.js, off the boot graph (its byte budget has no
// room): only a hero's shape (scene/models.js) and a card read them, and both import this module. The TGO's file is NASA's; the other four
// are built in tools/bus-builder/ (`made: 'dimensions'`). Each file's axes and law are its registry/models.yaml `attitude:` row.
Object.assign(REAL_MODELS.horizons, {
  '-143': { file: 'tgo.glb', colour: 'probe', name: 'ExoMars Trace Gas Orbiter' },
  '-680': { file: 'euclid.glb', colour: 'telescope', name: 'Euclid', made: 'dimensions' },
  '-152': { file: 'chandrayaan2-orbiter.glb', colour: 'probe', name: 'Chandrayaan-2 orbiter', made: 'dimensions' },
  '-155': { file: 'danuri.glb', colour: 'probe', name: 'Danuri (KPLO)', made: 'dimensions' },
  '-239': { file: 'mmx.glb', colour: 'probe', name: 'MMX (Martian Moons eXploration)', made: 'dimensions' },
});
// layers-2: end
// models/layers-14: begin -- the minor moons drawn at their published three axes, and ʻOumuamua at its light curve's proportions
// (data/smallaxes.js, scene/models.js buildMeasuredAxes): the same rule, a name realmodels.js or the table above already holds keeps its route.
import { SMALL_AXES } from '../data/smallaxes.js';
for (const [key, entry] of Object.entries(SMALL_AXES)) if (!Object.prototype.hasOwnProperty.call(REAL_MODELS.named, key)) REAL_MODELS.named[key] = entry;
// models/layers-14: end
// models/named-1: begin -- four numbers that wear a file another row owns, each with its own card name (data/familyroutes.js allows one row a file):
// SZ-23's orbital module, left in orbit on 2026-11-29 like SZ-20 to SZ-22 (GCAT S101575, the same 'Shenzhou OM'); VNREDSat-1A on Airbus's
// AstroSat-100 with the NAOMI imager, AlSat-2's design (GCAT S39160); Spacety's two C-band radar satellites Tianyi-51 and -52 (Caiyun SAR01,
// Tianyuan YG01), drawn as Tianyi-42, Spacety's earlier C-band radar craft. A number realmodels.js already routes keeps its route.
for (const [n, e] of Object.entries({
  101575: { file: 'shenzhou-orbital.glb', colour: 'station', name: 'the orbital module of Shenzhou 23', catalogue: 'SZ-23 MODULE', made: 'dimensions' },
  39160: { file: 'alsat-2.glb', colour: 'satellite', axes: 'app', name: 'an AstroSat-100 imaging microsatellite (AlSat-2, its sister)', made: 'dimensions', generic: true },
  100741: { file: 'tianyi-42-shenqi.glb', colour: 'satellite', axes: 'app', name: "a Spacety C-band radar satellite (Tianyi-42, an earlier one)", made: 'dimensions', generic: true },
  100742: { file: 'tianyi-42-shenqi.glb', colour: 'satellite', axes: 'app', name: "a Spacety C-band radar satellite (Tianyi-42, an earlier one)", made: 'dimensions', generic: true },
})) if (!Object.prototype.hasOwnProperty.call(REAL_MODELS.norad, n)) REAL_MODELS.norad[n] = e;
// models/named-1: end
// models/cn-gov: begin -- the families routed by number (data/familyroutes.js) are NOT filled here in a browser: this module comes with the
// idle warm-up, and that table waits for the first close-up or card (scene/realmodels.js wantFamilyRoutes). A Node caller (a test, a tool
// counting what is drawn) has no warm-up and no close-up: it awaits this promise (no top-level await: the minifier's target is es2020).
export const familyRoutesReady = typeof window === 'undefined' ? wantFamilyRoutes() : null;
// models/cn-gov: end
