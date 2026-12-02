// The words of a search that found nothing while some layers are not loaded (ui/searchwait.js, live fault of 2026-12-02:
// "Nothing called STARLINK-31529" before Starlink was loaded). ADDED TO THE SAME `COPY` OBJECT as copy/en.later.js's
// sections and imported by ui/searchwait.js only, which the search fetches when the field is first used.
import { COPY } from './en.js';
import { HOOK } from './lang.js';
const KEYS_BEFORE = HOOK.localise ? new Set(Object.keys(COPY)) : null;

Object.assign(COPY, {
  searchWait: {
    // The query is named like a network's satellites and that network is not loaded. {name} is the chip's name (Starlink).
    network: 'Not loaded yet: light {name} to search its satellites.',
    light: 'Light {name}',
    lightTitle: 'Light {name} on the globe, then search again',
    lighting: 'Loading {name}…',
    // Some layers wait to be switched on: the search has not looked in them.
    deferred: '“{q}” is not in what is loaded so far.',
    loadRest: 'Load the rest',
    loadRestTitle: 'Load the layers that wait to be switched on, then search again',
    loadingRest: 'Loading the rest…',
    // Some layers are still arriving; the search asks again when they land.
    loading: '“{q}” is not in what has arrived yet. More is coming.',
    // Some layers could not be read.
    unread: '“{q}” is not in what loaded. Some layers could not be read.',
  },
});

// The section this file added, in the visitor's language when a translation has it (copy/lang.js, as en.later.js does).
if (HOOK.localise) HOOK.localise({ COPY }, Object.keys(COPY).filter((k) => !KEYS_BEFORE.has(k)));
