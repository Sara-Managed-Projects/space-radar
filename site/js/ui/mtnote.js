// ui/mtnote.js -- a machine translation says so, once (accuracy review, 12 Dec 2026).
//
// Every language but English is machine-translated and read against the English by an agent, not yet by a native speaker
// (copy/lang.js `review: 'machine'`; docs/TRANSLATING.md, "Review"). The language menu said so to whoever opened it; the page
// itself said nothing. Now a visitor's first visit in such a language says it in one line, in that language, in the scene's
// note (ui/scenenote.js), with one small link: the same view in English. The line goes by itself after NOTE_MS, or with
// its close; it is not said again in this browser (SEEN_KEY). The static pages say the same at their head (the internal pages/scripts/seo_i18n.py notice).
// main.js imports this only for a 'machine' language, outside an embed, when SEEN_KEY is unset.
import { COPY } from '../copy/en.js';
import '../copy/en.later.js'; // COPY.language is a later section: the desktop look of 12 Dec 2026 found it not loaded yet
import { LANG, LANG_KEY, isMachine } from '../copy/lang.js';

export const SEEN_KEY = 'sr:mtnote';
/** Long enough to read the line twice and decide. */
export const NOTE_MS = 15000;

/** Whether the line is due: a 'machine' language, never said in this browser. Pure but for the storage it is given. */
export function due(lang, storage) {
  if (!isMachine(lang)) return false;
  try { return !storage.getItem(SEEN_KEY); } catch { return false; }
}

/** The same view in English: `?lang=en` (copy/lang.js reads it first), and a language's own folder (/es/) is the bare map. */
export function englishHref(href) {
  const u = new URL(href);
  u.searchParams.set('lang', 'en');
  if (/^\/[a-z]{2}\/(?:index\.html)?$/.test(u.pathname)) u.pathname = '/';
  return u.toString();
}

/** Say it once. Returns whether it was said: not when the note already holds a line (a link's, the satellites'), which wins. */
export function showMachineNote(ctx, win = window) {
  let storage = null;
  try { storage = win.localStorage; } catch { storage = null; }
  if (!storage || !due(LANG, storage)) return false;
  const note = ctx && ctx.sceneNote;
  if (!note || typeof note.say !== 'function' || (typeof note.busy === 'function' && note.busy())) return false;
  const T = COPY.language;
  note.say(T.machineNote, {
    ms: NOTE_MS,
    action: {
      text: T.machineEnglish,
      title: T.machineEnglishTitle,
      href: englishHref(win.location.href),
      hreflang: 'en',
      // The language menu's key: the bare map speaks English next time too, as following the menu's English row does.
      onClick: () => { try { storage.setItem(LANG_KEY, 'en'); } catch { /* private mode: the ?lang=en address still says it */ } },
    },
  });
  try { storage.setItem(SEEN_KEY, '1'); } catch { /* not kept: it may say it again next visit */ }
  return true;
}

/** How often, and how many times, a line that found the note busy asks again: a link's line goes after LINK_NOTE_MS
 * (9 s), the satellites' line when they arrive. After the last try it waits for the next visit (SEEN_KEY is unset). */
export const RETRY_MS = 5000;
export const TRIES = 6;

/** Say it once the note is free: now, or at one of the next TRIES tries. Returns a function that stops trying. */
export function showMachineNoteWhenFree(ctx, win = window, tries = TRIES, every = RETRY_MS) {
  let timer = 0;
  let left = tries;
  const attempt = () => {
    if (showMachineNote(ctx, win) || --left <= 0) return;
    let storage = null;
    try { storage = win.localStorage; } catch { storage = null; }
    if (!storage || !due(LANG, storage)) return; // not due at all: nothing to wait for
    timer = win.setTimeout(attempt, every);
  };
  attempt();
  return () => win.clearTimeout(timer);
}
