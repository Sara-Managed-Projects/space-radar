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
import * as FAMILY from '../data/familyroutes.js';
import { fillSourcedTables, REAL_MODELS } from './realmodels.js';

fillSourcedTables(GEO, CUBE);
// models/cn-gov: begin -- the families routed by number from data/familyroutes.js (its head says why it is not in the boot graph):
// each number goes into the `norad:` routes unless realmodels.js already names it; every entry is a satellite in the app's axes.
for (const [id, list] of Object.entries(FAMILY.FAMILY_NORADS)) {
  const entry = { colour: 'satellite', axes: 'app', ...FAMILY.FAMILY_FILES[id] };
  for (const n of list) if (!Object.prototype.hasOwnProperty.call(REAL_MODELS.norad, n)) REAL_MODELS.norad[n] = entry;
}
// models/cn-gov: end
