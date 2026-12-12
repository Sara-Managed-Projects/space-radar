// copy/lang.js -- which language the page speaks (public #524, spec 0077 W1-e). In the boot graph, so it
// is small: it only DECIDES. The words of another language are copy/<code>.js, fetched by
// copy/index.js when this says anything but English; a first visit in English fetches nothing more.
// HOW THE WORDS ARRIVE (no top-level await: scripts/minify_site.py compiles for es2020, which has none).
// index.html's own module asks copy/index.js to `prepare()` BEFORE it imports main.js: that fetches the
// language file and sets HOOK.localise. Then main.js's graph evaluates, and copy/en.js (and en.later.js,
// en.facts.js) end by calling HOOK.localise, which puts the words over the English in place -- before any
// module that imports them has run. Where nothing prepared (English, a lab page, a test) HOOK is empty.
//
// THE ORDER. `?lang=<code>` first (a regional form is read by its first part: es-MX is es). Else the language of
// the address: /es/ is the app shell built for Spanish (scripts/seo_i18n.py), so it speaks Spanish. Else the
// browser's own list (navigator.languages), but only a language marked `offered`. Else English. `?lang=en` forces English.
// TWO FIELDS, SAID PLAINLY (accuracy review, 12 Dec 2026; until then one field, `reviewed`, did both jobs and every
// machine-translated language was `reviewed: true`):
//   offered  whether the browser's own language may pick it. A machine draft that an agent has read against the
//            English may be offered (the maintainer's decision, 2026-11-13); a raw draft is reached by ?lang= alone.
//   review   who has read it: 'source' (English), 'machine' (machine-translated, read against the English by an agent,
//            not by a native speaker) or 'native' (a second native speaker has read all of it: docs/TRANSLATING.md, "Review").
//            A 'machine' language says so on the page: once on a visitor's first visit (ui/mtnote.js) and at the head of
//            every static page (the internal seo_i18n.py notice), with a link to the English original. A native review makes it 'native' and the line goes.
// Between the address and the browser's list: the visitor's own choice, kept by the language menu (LANG_KEY).
// An unknown code is English too: a wrong address never breaks the page.
// The list below is where a language is registered (0077 anchor: languages).
export const LANGUAGES = {
  en: { locale: 'en-GB', pill: 'en-US', offered: true, review: 'source' },
  // 0077 W1-e: begin
  es: { locale: 'es-ES', pill: 'es-ES', offered: true, review: 'machine' }, // machine-translated, agent-reviewed 2026-11-13 (not native-reviewed)
  // 0077 W1-e: end
  // 0077 W2-f: begin
  fr: { locale: 'fr-FR', pill: 'fr-FR', offered: true, review: 'machine' }, // machine-translated, agent-reviewed 2026-11-14 (not native-reviewed)
  de: { locale: 'de-DE', pill: 'de-DE', offered: true, review: 'machine' }, // machine-translated, agent-reviewed 2026-11-14 (not native-reviewed)
  pt: { locale: 'pt-BR', pill: 'pt-BR', offered: true, review: 'machine' }, // Brazil; ?lang=pt-BR is read as pt
  // 0077 W2-f: end
  // 1.6.3 (public #529 to #534): machine-translated, agent-reviewed 2026-11-14 (not native-reviewed), so offered from the browser's language too.
  // zh is Simplified (the maintainer has not chosen yet); `tag` is what <html lang> says when it is not the code. For Traditional
  // add `'zh-Hant': { locale: 'zh-TW', pill: 'zh-TW', tag: 'zh-Hant', offered: false, review: 'machine' }` and a copy/zh-Hant.js: pickLanguage already reads
  // zh-TW, zh-HK, zh-MO and zh-Hant as that entry once it exists, and zh-CN, zh-SG and zh-Hans as zh.
  // 1.6.3: begin
  ru: { locale: 'ru-RU', pill: 'ru-RU', offered: true, review: 'machine' },
  uk: { locale: 'uk-UA', pill: 'uk-UA', offered: true, review: 'machine' },
  zh: { locale: 'zh-CN', pill: 'zh-CN', tag: 'zh-Hans', offered: true, review: 'machine' },
  hi: { locale: 'hi-IN', pill: 'hi-IN', offered: true, review: 'machine' },
  he: { locale: 'he-IL', pill: 'he-IL', offered: true, review: 'machine' }, // right to left: <html dir="rtl"> and css/rtl.css
  ar: { locale: 'ar-u-nu-latn', pill: 'ar-u-nu-latn', offered: true, review: 'machine' }, // right to left; Latin digits, as the app's numbers are
  // 1.6.3: end
};
const RTL = ['he', 'ar'];
const TRADITIONAL = ['hant', 'tw', 'hk', 'mo']; // the second part of zh-Hant, zh-TW, zh-HK, zh-MO

/** Filled by copy/index.js `prepare()` with { localise(target, keys) }. Empty in English. */
export const HOOK = {};

const base = (tag, languages) => {
  const [first, second] = String(tag || '').toLowerCase().split(/[-_]/);
  // 1.6.3: Chinese in the traditional script is its own file once one is registered; until then zh-TW is read as zh.
  return first === 'zh' && TRADITIONAL.includes(second) && languages && Object.prototype.hasOwnProperty.call(languages, 'zh-Hant') ? 'zh-Hant' : first;
};

/** The language a `/<code>/` address is in: the app shell's copy under /es/, /fr/ ... (scripts/seo_i18n.py), or ''. */
export function pathLanguage(path, languages = LANGUAGES) {
  const m = /\/([a-z]{2})\/(?:index\.html)?$/.exec(String(path || ''));
  return m && m[1] !== 'en' && Object.prototype.hasOwnProperty.call(languages, m[1]) ? m[1] : '';
}

/** Where the language menu (ui/languagepop.js) keeps the visitor's own choice: localStorage, this browser only. */
export const LANG_KEY = 'sr:lang';

/**
 * The language to speak. Pure: `search` is location.search, `preferred` navigator.languages, `path` location.pathname,
 * `chosen` what the language menu kept. The address still wins (?lang=, then /es/): a link in a language opens in it.
 * Then the visitor's own choice, before the browser's list, so that "English" picked on a German browser stays English.
 */
export function pickLanguage(search, preferred, languages = LANGUAGES, path = '', chosen = '') {
  const asked = /[?&]lang=([^&#]*)/.exec(String(search || ''));
  if (asked) {
    let code = '';
    try { code = base(decodeURIComponent(asked[1]), languages); } catch { /* a stray % in the address: no such language */ }
    return Object.prototype.hasOwnProperty.call(languages, code) ? code : 'en';
  }
  // The app shell at /es/ speaks Spanish whatever the browser prefers: the address is the visitor's choice.
  const fromPath = pathLanguage(path, languages);
  if (fromPath) return fromPath;
  if (chosen && Object.prototype.hasOwnProperty.call(languages, chosen)) return chosen;
  for (const tag of preferred || []) {
    const code = base(tag, languages);
    if (Object.prototype.hasOwnProperty.call(languages, code) && languages[code].offered) return code;
  }
  return 'en';
}

export const LANG = pickLanguage(
  typeof location !== 'undefined' ? location.search : '',
  typeof navigator !== 'undefined' ? navigator.languages || [navigator.language] : [],
  LANGUAGES,
  typeof location !== 'undefined' ? location.pathname : '',
  (() => { try { return localStorage.getItem(LANG_KEY) || ''; } catch { return ''; } })(),
);
/** Whether a language is a machine translation that has not had a native speaker's review (its page says so). Pure. */
export const isMachine = (code, languages = LANGUAGES) => !!(languages[code] && languages[code].review === 'machine');
/** The locale the date and time formats are written in; the pill's is separate (its month is set in capitals). */
export const LOCALE = LANGUAGES[LANG].locale;
export const PILL_LOCALE = LANGUAGES[LANG].pill;

if (LANG !== 'en' && typeof document !== 'undefined') {
  document.documentElement.lang = LANGUAGES[LANG].tag || LANG;
  if (RTL.includes(LANG)) document.documentElement.dir = 'rtl';
}
