// platform-boot.js -- the platform bridge for a page that is not the map: a Lab simulator (scripts/gen_lab_index.py
// writes it into each head between the chrome:head markers) and the static pages (scripts/seo_chrome.py styles()).
// It adds the platform's script where the host is ours (ui/platform-bridge.js) and makes every heart already in the page
// (`[data-sr-fav]`, written by the generator with its words) work from this browser's own list. On localhost, in a fork
// and offline it does the hearts and nothing else.
// It also keeps the visitor's language when they follow a link to another language of a page (`<a hreflang>`: the
// footer's language row, "the English original"), in the key the map's language menu keeps (copy/lang.js LANG_KEY).
// Without it, a visitor who went back to English on a page here found the bare map still speaking the language they
// had picked there before. It cannot import copy/lang.js: that module sets <html lang> from the same key at import.
import { loadPlatform } from './ui/platform-bridge.js';
import { wireHeart } from './ui/favs.js';

/** copy/lang.js LANG_KEY and the keys of its LANGUAGES (tests/test_language_menu.mjs holds them equal). */
export const LANG_KEY = 'sr:lang';
export const LANG_CODES = ['en', 'es', 'fr', 'de', 'pt', 'ru', 'uk', 'zh', 'hi', 'he', 'ar'];

/** The language a link's hreflang names, as a key of LANGUAGES (pt-BR is pt, zh-Hans is zh), or ''. Pure. */
export function linkLanguage(hreflang) {
  const code = String(hreflang || '').toLowerCase().split(/[-_]/)[0];
  return LANG_CODES.includes(code) ? code : '';
}

/** Keep the language of a followed `<a hreflang>` that stays on this site. */
export function keepLanguageChoice(win) {
  win.document.addEventListener('click', (e) => {
    const a = e.target && typeof e.target.closest === 'function' ? e.target.closest('a[hreflang]') : null;
    if (!a) return;
    let same = false;
    try { same = new URL(a.href, win.location.href).origin === win.location.origin; } catch { same = false; }
    const code = linkLanguage(a.getAttribute('hreflang'));
    if (!same || !code) return;
    try { win.localStorage.setItem(LANG_KEY, code); } catch { /* no storage: the address still says the language */ }
  });
}

export function bootPage(win) {
  if (!win || !win.document) return;
  loadPlatform(win);
  keepLanguageChoice(win);
  for (const b of win.document.querySelectorAll('button[data-sr-fav]')) {
    wireHeart(b, { add: b.dataset.srAdd || b.getAttribute('aria-label') || '', remove: b.dataset.srRemove || b.getAttribute('aria-label') || '' });
  }
}

if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => bootPage(window), { once: true });
  else bootPage(window);
}
