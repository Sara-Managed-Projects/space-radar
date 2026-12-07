// The words of the key a rung of the ladder shows when it first opens (ui/stagekey.js, forge internal #285). ADDED TO THE
// SAME `COPY` OBJECT as copy/en.later.js's sections and imported by ui/stagekey.js only, which main.js fetches the first
// time a rung is entered. The names follow What to show's (COPY.controls.layerName) where a row is one layer.
import { COPY } from './en.js';
import { HOOK } from './lang.js';
const KEYS_BEFORE = HOOK.localise ? new Set(Object.keys(COPY)) : null;

Object.assign(COPY, {
  stageKey: {
    title: 'What the marks mean',
    close: 'Close the key',
    note: 'Every layer and its colour is in What to show.',
    // One line a kind of mark, 60 characters at most. Which rung says which: ui/stagekey.js STAGE_KEYS.
    marks: {
      // Nearby stars (the Milky Way's are its first three)
      planets: 'A star with planets',
      extremes: 'Black hole, dead star or brown dwarf',
      named: 'Nebula, cluster or galaxy: the shape says which',
      clusters: 'Star cluster: grey-blue, a ring of dots up close',
      // The Local Group
      galaxies: 'Galaxy with a card of its own',
      typed: 'Galaxy, coloured by type: warm, white, blue',
      inferred: 'Galaxy whose distance is inferred, not measured',
    },
  },
});

// The section this file added, in the visitor's language when a translation has it (copy/lang.js, as en.later.js does).
if (HOOK.localise) HOOK.localise({ COPY }, Object.keys(COPY).filter((k) => !KEYS_BEFORE.has(k)));
