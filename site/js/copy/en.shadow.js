// The words of the card's line for a moon inside its planet's shadow (ui/cardshadow.js, after public #1701's moon shadows).
// ADDED TO THE SAME `COPY` OBJECT as copy/en.later.js's sections, and imported by that lazy module only: a first visit
// does not fetch them.
import { COPY } from './en.js';
import { HOOK } from './lang.js';
const KEYS_BEFORE = HOOK.localise ? new Set(Object.keys(COPY)) : null;

Object.assign(COPY, {
  // {planet} is the planet's name, {name} the moon's, {time} a clock time in the visitor's own zone, {when} how long from
  // now (inWords: "in 2 hours").
  inShadow: {
    line: 'In {planet}’s shadow until {time} your time ({when}): {planet} hides the Sun from {name}, so it is dark.',
    lineLong: 'In {planet}’s shadow: {planet} hides the Sun from {name}, so it is dark.',
    // The same in a few words, under the card's numbers (ui/cards.js `why`).
    short: 'Dark: in {planet}’s shadow until {time} your time.',
    shortLong: 'Dark: in {planet}’s shadow.',
  },
});

// The section this file added, in the visitor's language when a translation has it (copy/lang.js, as en.later.js does).
if (HOOK.localise) HOOK.localise({ COPY }, Object.keys(COPY).filter((k) => !KEYS_BEFORE.has(k)));
