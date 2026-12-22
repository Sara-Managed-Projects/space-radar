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
// layers-2: begin -- five far craft by their JPL Horizons numbers, here and not in realmodels.js, off the boot graph (its byte budget has no
// room): only a hero's shape (scene/models.js) and a card read them, and both import this module. The TGO's file is NASA's; the other four
// are built in tools/bus-builder/ (`made: 'dimensions'`). Each file's axes and law are its registry/models.yaml `attitude:` row.
Object.assign(REAL_MODELS.horizons, {
  '-143': { file: 'tgo.glb', colour: 'probe', name: 'ExoMars Trace Gas Orbiter', axes: 'app' },
  '-680': { file: 'euclid.glb', colour: 'telescope', name: 'Euclid', made: 'dimensions', axes: 'app' },
  '-152': { file: 'chandrayaan2-orbiter.glb', colour: 'probe', name: 'Chandrayaan-2 orbiter', made: 'dimensions', axes: 'app' },
  '-155': { file: 'danuri.glb', colour: 'probe', name: 'Danuri (KPLO)', made: 'dimensions', axes: 'app' },
  '-239': { file: 'mmx.glb', colour: 'probe', name: 'MMX (Martian Moons eXploration)', made: 'dimensions', axes: 'app' },
});
// layers-2: end
// models/cn-gov: begin -- the families routed by number (data/familyroutes.js) are NOT filled here in a browser: this module comes with the
// idle warm-up, and that table waits for the first close-up or card (scene/realmodels.js wantFamilyRoutes). A Node caller (a test, a tool
// counting what is drawn) has no warm-up and no close-up: it awaits this promise (no top-level await: the minifier's target is es2020).
export const familyRoutesReady = typeof window === 'undefined' ? wantFamilyRoutes() : null;
// models/cn-gov: end
