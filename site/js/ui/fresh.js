// ui/fresh.js -- a map that opens on the last build takes the newer one at once (site/sw.js; 2026-12-01).
//
// index.html fetches it, from the shell, only when a service worker answers for the page. So: never on a first visit, never
// in a frame. A newer build that is waiting (or that lands within TAKE_MS of the page's start) is taken with ONE reload,
// with the address as it is, and only while nobody could lose anything by it: nothing touched, the tab in front, no trip,
// reel, drift, moment or film, no other map open anywhere (the waiting worker counts them), and never the same build
// twice in a tab (sessionStorage; with none there is nothing to stop a loop with, so nothing is taken). In every other
// case the line with Reload (ui/offline.js) says it, as it always did.

/** The page is older than this: a reload would no longer be at the start. */
export const TAKE_MS = 8000;
export const KEY = 'sr:fresh';
const ASK_MS = 3000;
/** And this much later at most, for the newer worker to take over once it was asked. */
const TAKE_OVER_MS = 4000;
const BUSY = /\bsr-(trip-mode|ambient|embed|render|play-on|moment-on|imagine-on|clean|drift)\b/;

/** Whether the address is one that is never reloaded. Pure. */
export function addressBars(href) {
  return /[?&#](embed|render|film|record|ambient|autopilot|drift|present|sw=0)(?=[=&#]|$)/.test(String(href));
}

/** Whether a reload now would take nothing from anybody. Pure. */
export function mayTake(s, limit = TAKE_MS) {
  return !!s && s.top === true && s.visible === true && s.touched !== true && !s.prerendering && !addressBars(s.href)
    && !BUSY.test(s.classes || '') && s.ageMs >= 0 && s.ageMs < limit;
}

const now = () => ({
  top: self === top, visible: document.visibilityState === 'visible', touched: window.__srTouched === true, prerendering: document.prerendering === true,
  href: location.search + location.hash, classes: document.documentElement.className, ageMs: performance.now(),
});

/** @param {Object} [env] for the test: a stand-in for the page */
export async function takeNewer(env = {}) {
  const sw = env.sw || navigator.serviceWorker;
  const at = env.now || now;
  const store = env.store || (() => window.sessionStorage);
  const reload = env.reload || (() => location.reload());
  const mark = env.mark || (() => { window.__srBuildMoved = true; });
  const later = env.later || setTimeout;
  let mine = false;
  let done = false;
  // Another tab moved this one to a newer worker, or this one was touched before the reload: it goes on as it is
  // (the worker keeps its build), and ui/offline.js offers the reload when it comes.
  sw.addEventListener('controllerchange', () => {
    if (mine && !done && mayTake(at(), TAKE_MS + TAKE_OVER_MS)) { done = true; reload(); } else if (!done) mark();
  });
  const ask = (worker, type) => new Promise((resolve) => {
    const hear = (e) => { const d = (e && e.data) || {}; if (d.type === 'sr-take') { sw.removeEventListener('message', hear); resolve(d); } };
    sw.addEventListener('message', hear);
    later(() => { sw.removeEventListener('message', hear); resolve(null); }, ASK_MS);
    worker.postMessage({ type });
  });
  let asking = false;
  async function take(worker) {
    if (!worker || asking || mine || !mayTake(at())) return;
    asking = true;
    try {
      const said = await ask(worker, 'sr-take-ask');
      if (!said || said.others !== 0 || !said.version || !mayTake(at())) return;
      const keep = store();
      if (keep.getItem(KEY) === said.version) return;
      keep.setItem(KEY, said.version);
      if (keep.getItem(KEY) !== said.version) return;
      mine = true;
      const last = await ask(worker, 'sr-take');
      if (!last || last.others !== 0) mine = false;
    } catch { /* no storage, or the worker has gone: the line with Reload */ } finally { asking = false; }
  }
  const reg = await sw.getRegistration();
  if (!reg || !mayTake(at())) return;
  if (reg.waiting) { await take(reg.waiting); return; }
  const watch = (w) => { if (w) w.addEventListener('statechange', () => { if (w.state === 'installed') take(reg.waiting || w); }); };
  watch(reg.installing);
  reg.addEventListener('updatefound', () => watch(reg.installing));
  // The browser asks about sw.js on every visit, some seconds in; asked now, the answer may still be in time.
  try { await reg.update(); } catch { /* offline, or a deploy in flight */ }
}
