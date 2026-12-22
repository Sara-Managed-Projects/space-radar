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
import { fillSourcedTables, wantFamilyRoutes } from './realmodels.js';

fillSourcedTables(GEO, CUBE);
// models/layers-3: begin -- the small bodies with their own published shapes (data/smallshapes.js, whose head says why it is not in the boot graph):
// each key goes into the name routes unless realmodels.js already names it.
import { REAL_MODELS } from './realmodels.js';
import { SMALL_SHAPES } from '../data/smallshapes.js';
for (const [key, entry] of Object.entries(SMALL_SHAPES)) if (!Object.prototype.hasOwnProperty.call(REAL_MODELS.named, key)) REAL_MODELS.named[key] = entry;
// models/layers-3: end
// models/layers-14: begin -- the minor moons drawn at their published three axes, and ʻOumuamua at its light curve's proportions
// (data/smallaxes.js, scene/models.js buildMeasuredAxes): the same rule, a name realmodels.js or the table above already holds keeps its route.
import { SMALL_AXES } from '../data/smallaxes.js';
for (const [key, entry] of Object.entries(SMALL_AXES)) if (!Object.prototype.hasOwnProperty.call(REAL_MODELS.named, key)) REAL_MODELS.named[key] = entry;
// models/layers-14: end
// models/cn-gov: begin -- the families routed by number (data/familyroutes.js) are NOT filled here in a browser: this module comes with the
// idle warm-up, and that table waits for the first close-up or card (scene/realmodels.js wantFamilyRoutes). A Node caller (a test, a tool
// counting what is drawn) has no warm-up and no close-up: it awaits this promise (no top-level await: the minifier's target is es2020).
export const familyRoutesReady = typeof window === 'undefined' ? wantFamilyRoutes() : null;
// models/cn-gov: end
