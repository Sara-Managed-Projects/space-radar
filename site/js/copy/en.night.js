// The words of the card's night line at a landing site on the Moon (ui/cardnight.js, public #1694).
// ADDED TO THE SAME `COPY` OBJECT as copy/en.later.js's sections, and imported by that lazy module only: a first visit
// does not fetch them.
import { COPY } from './en.js';
import { HOOK } from './lang.js';
const KEYS_BEFORE = HOOK.localise ? new Set(Object.keys(COPY)) : null;

Object.assign(COPY, {
  // Night at a landing site on the Moon (ui/cardnight.js, public #1694). {deg} is how far the Sun is below the site's
  // horizon, {when} a time from now (inWords: "in 6 days"), {n} how many times brighter earthshine is drawn than a camera would
  // catch it (scene/worlds.js earthshineGainAt).
  night: {
    line: 'Night at this site: the Sun is {deg}° below its horizon, and rises {when}.',
    unknown: 'later',
    earthshine: 'Until then the ground is lit by earthshine, the Earth’s own light, drawn {n} times brighter than a camera would catch it, about as an eye used to the dark sees it.',
    earthshinePlain: 'Until then the ground is lit by earthshine, the Earth’s own light.',
    farSide: 'The Earth is below this site’s horizon, so no earthshine reaches it: the night is dark.',
    go: 'Go to sunrise',
    goTitle: 'Move the clock to the next sunrise at this site',
    // The same in a few words, under the card's numbers (ui/cards.js `why`), where a phone shows it without a scroll.
    short: 'Night at this site: the Sun rises {when}.',
    shortUnknown: 'Night at this site: the Sun is below its horizon.',
  },
});

// The section this file added, in the visitor's language when a translation has it (copy/lang.js, as en.later.js does).
if (HOOK.localise) HOOK.localise({ COPY }, Object.keys(COPY).filter((k) => !KEYS_BEFORE.has(k)));
