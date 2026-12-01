// site/sw.js -- the service worker: Space Radar after the network has gone (issues #290, #453).
//
// WHAT IT IS FOR. A school with no internet, and a person on a hill who opened the page once at
// home. After one visit the app starts with no network at all: the page and its code from here,
// the maps, models, stars and sounds the visitor has already used from here, and the saved data
// copies from here when the network does not answer. Nothing in this file draws anything, and
// nothing in it makes old data look new: a saved copy carries its own `fetched_at`, and the status
// line says "Offline" (ui/offline.js, ui/explore.js statusSummary).
//
// THE ROUTING TABLE is routeFor() below, a pure function tests/test_sw_routes.mjs reads. Four answers:
//
//   shell   the page, js/, css/, vendor/, fonts/, the manifest and its icons.
//           STAMPED (a deploy or a release zip, scripts/stamp_sw.py): one consistent set, precached
//           at install under the build's own cache name and verified file by file against the
//           SHA-256 the stamp recorded, then served cache-first. A new deploy is a new sw.js, which
//           installs beside the old one, and the page says "A newer version is ready" (one quiet
//           line with Reload); it takes over on that reload, or when the last tab closes. The page
//           is therefore never a mix of two releases, and never stale for longer than one visit.
//           A FILE THE LAST BUILD ALREADY HOLDS IS NOT FETCHED AGAIN (internal #518, 2026-10-09):
//           a deploy changes a handful of the shell's files, and the new worker used to ask the
//           server for all of them. It now looks in the previous build's shell cache first and
//           takes a file from there when its SHA-256 is the one THIS build was stamped with: the
//           same check a download gets, so a copy can never be a stale file under a new build.
//           ONLY THE MAP KEEPS ITS ONE BUILD (2026-12-01). A static page (comets/, o/, t/) has its HTML from the server, so
//           its css and js are asked of the server too, with the kept copy when there is no answer, and nothing it
//           is sent is written into the shell: which page asks is the client's own address (readerOf), not the referrer.
//           AND AN OPEN MAP KEEPS ITS OWN (pins, below): a tab of the last build that is still open when a newer one
//           takes over is answered from the last build's shell until it has gone, so a module it has not asked for
//           yet is never the new build's.
//           UNSTAMPED (a git clone, a dev server): network first, the cache only when the server
//           does not answer, so an edit is never hidden behind this file.
//   asset   textures/, models/, audio/, images/, og/ and the bundled data/ files (stars, the galaxy,
//           the constellations): cache first, refreshed in the background, and only what a visitor
//           has actually used. Nobody is made to download 15 MB of narration they never played.
//   data    data/v1/, the saved copies of the live feeds: network first. When a copy is already
//           here and the network has not answered in DATA_TIMEOUT_MS, the copy answers.
//   pass    everything else, untouched: other origins (CelesTrak, NASA's tiles, Launch Library:
//           data/sources.js keeps its own copy of each feed with the age it was read at, and a
//           worker answering for a publisher would make that age a lie), POSTs, range requests,
//           the share pages under t/ and o/, and this file.
//
// EVERY PATH IS RELATIVE TO THE WORKER'S OWN FOLDER (its scope), so a copy served from
// http://school-server/space-radar/ works exactly like one at the root of a host.
//
// SWITCHING IT OFF. Open the page with `?sw=0`: the worker unregisters itself, deletes its caches
// and lets the network answer (handled HERE, so it works even when the cached page is the thing
// that is broken). For everybody at once: `python3 scripts/stamp_sw.py --kill` writes a worker that
// does the same on activation; deploy that and every visitor is back on the plain network after
// their next visit.

/* BUILD:BEGIN -- scripts/stamp_sw.py rewrites the next line at deploy and release time. Committed, it says 'dev'. */
const BUILD = { version: 'dev', shell: [], kill: false };
/* BUILD:END */

const PREFIX = 'sr-sw-';
const SHELL_CACHE = PREFIX + 'shell-' + BUILD.version;
const ASSET_CACHE = PREFIX + 'assets-v1';
const DATA_CACHE = PREFIX + 'data-v1';
const STATE_CACHE = PREFIX + 'state-v1';
const DATA_TIMEOUT_MS = 3000;
const WARM_AT_ONCE = 4;

const SHELL_DIRS = ['js/', 'css/', 'vendor/', 'fonts/', 'images/icons/'];
const SHELL_FILES = ['', 'index.html', 'manifest.webmanifest'];
const ASSET_DIRS = ['textures/', 'models/', 'audio/', 'images/', 'og/', 'data/'];
const DATA_DIR = 'data/v1/';

/**
 * Where a request goes. Pure: strings in, a plain object out.
 * @param {{url:string, method?:string, mode?:string, range?:boolean}} req
 * @param {string} scope  the worker's folder as an absolute URL ending in '/'
 * @returns {{kind:'shell'|'asset'|'data'|'pass', key?:string, why?:string}}
 *   key: the URL the answer is cached under (no query, no fragment; the page itself is index.html)
 */
function routeFor(req, scope) {
  if ((req.method || 'GET') !== 'GET') return { kind: 'pass', why: 'not a GET' };
  if (req.range) return { kind: 'pass', why: 'a range request' };
  let url;
  let base;
  try {
    url = new URL(req.url);
    base = new URL(scope);
  } catch {
    return { kind: 'pass', why: 'not a URL' };
  }
  if (url.origin !== base.origin) return { kind: 'pass', why: 'another origin' };
  if (!url.pathname.startsWith(base.pathname)) return { kind: 'pass', why: 'outside the scope' };
  if (killAsked(req.url)) return { kind: 'pass', why: 'sw=0' };
  const path = url.pathname.slice(base.pathname.length);
  const at = (p) => base.origin + base.pathname + p;
  if (path === 'sw.js') return { kind: 'pass', why: 'the worker itself' };
  if (SHELL_FILES.includes(path)) return { kind: 'shell', key: at(path === '' ? 'index.html' : path) };
  if (req.mode === 'navigate') return { kind: 'pass', why: 'a page that is not the app' };
  if (path.startsWith(DATA_DIR)) return { kind: 'data', key: at(path) };
  if (SHELL_DIRS.some((d) => path.startsWith(d))) return { kind: 'shell', key: at(path) };
  if (ASSET_DIRS.some((d) => path.startsWith(d))) return { kind: 'asset', key: at(path) };
  return { kind: 'pass', why: 'nothing this worker keeps' };
}

/** True when the address asks for the worker to be switched off (`?sw=0`). Pure. */
function killAsked(href) {
  try {
    return new URL(href).searchParams.get('sw') === '0';
  } catch {
    return false;
  }
}

/** True when this file was stamped by scripts/stamp_sw.py: there is a build to be consistent with. Pure. */
function stamped(build) {
  return !!build && build.version !== 'dev' && Array.isArray(build.shell) && build.shell.length > 0;
}

/** Caches from an earlier build of this worker, to delete on activation. Pure. */
function staleCaches(names, keep) {
  return names.filter((n) => n.startsWith(PREFIX) && !keep.includes(n));
}

/** What a response must be to be kept: a whole, successful, same-origin answer. Pure. */
function keepable(response) {
  return !!response && response.status === 200 && (response.type === 'basic' || response.type === 'default');
}

/** Lower-case hex of a SHA-256. */
async function sha256(buffer) {
  const digest = await crypto.subtle.digest('SHA-256', buffer);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}

const scope = () => self.registration.scope;

async function put(cacheName, key, response) {
  if (!keepable(response)) return;
  try {
    const cache = await caches.open(cacheName);
    await cache.put(key, response);
  } catch {
    /* a full disk or a private window: the answer was still given, it is only not kept */
  }
}

async function tell(message) {
  try {
    const pages = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const page of pages) page.postMessage(message);
  } catch {
    /* nobody to tell */
  }
}

// Whether the last same-origin read reached the server. Said to the page only when it changes.
let offline = null;
function setNet(ok) {
  if (offline === !ok) return;
  offline = !ok;
  tell({ type: 'sr-net', offline });
}
// b200-s4b-look: begin -- 2.0.0 final look, finding 5: started with the server down, the page heard offline, then ONLINE,
// then offline, and said "2 could not be read" for 25 s. A fetch(event.request) answered by the browser's own HTTP cache
// resolves with no network at all, and the first such answer said "online". So an answer is not proof: while the worker
// does not already know it is online, it asks the server itself, once, past every cache (a HEAD of its own folder with
// no-store), and that answer decides. A failed read is proof enough of offline. A page that asks at its start
// (`sr-version`, main.js) before any read has been made is answered after the same question.
let asking = null;
function askServer() {
  if (!asking) {
    asking = fetch(scope(), { method: 'HEAD', cache: 'no-store', credentials: 'same-origin' })
      .then(() => true, () => false)
      .then((ok) => { asking = null; setNet(ok); return ok; });
  }
  return asking;
}
function sawNetwork(ok) {
  if (!ok) setNet(false);
  else if (offline !== false) askServer();
}
// b200-s4b-look: end

/**
 * Every file of a build's shell, each one checked against the stamp: from an earlier build's
 * cache when the copy there IS this build's file, from the network otherwise.
 *
 * No caches and no fetch of its own, so tests/test_sw_routes.mjs can run it: `held(url)` answers
 * with a Response an earlier build kept (or nothing), `download(url)` asks the server.
 * @returns {Promise<{entries: Array<[string, Response]>, reused: number, fetched: number}>}
 */
async function gatherShell(shell, base, held, download) {
  const entries = [];
  let reused = 0;
  let fetched = 0;
  const queue = shell.slice();
  const matches = async (response, want) => (await sha256(await response.clone().arrayBuffer())).slice(0, want.length) === want;
  const worker = async () => {
    while (queue.length) {
      const [path, want] = queue.shift();
      const url = base + path;
      let kept = null;
      try {
        kept = await held(url);
        // The stamp's hash, of the bytes as they are in the cache now: not the old stamp's word
        // for them. A file that changed in this deploy fails here and is downloaded.
        if (kept && !(keepable(kept) && await matches(kept, want))) kept = null;
      } catch {
        kept = null; // a cache that cannot be read is a cache that holds nothing
      }
      if (kept) {
        reused += 1;
        entries.push([url, kept]);
        continue;
      }
      const response = await download(url);
      if (!keepable(response)) throw new Error(`${path}: the server answered ${response.status}`);
      // A deploy in progress, or an edge still holding the previous release: refuse the whole
      // install. The old worker keeps serving the old, consistent shell and the browser tries
      // again on the next visit. A shell that is half of two releases is the one thing worse.
      if (!(await matches(response, want))) throw new Error(`${path}: not the file this build was stamped with`);
      fetched += 1;
      entries.push([url, response]);
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));
  return { entries, reused, fetched };
}

/** The shell caches of earlier builds: where an unchanged file can be taken from. Pure. */
function donorCaches(names, own) {
  return names.filter((n) => n.startsWith(PREFIX + 'shell-') && n !== own);
}

/** The whole shell, each file checked against the stamp, then kept in one step. */
async function precache() {
  const cache = await caches.open(SHELL_CACHE);
  let donors = [];
  try {
    donors = await Promise.all(donorCaches(await caches.keys(), SHELL_CACHE).map((n) => caches.open(n)));
  } catch {
    donors = [];
  }
  const held = async (url) => {
    for (const donor of donors) {
      const hit = await donor.match(url);
      if (hit) return hit;
    }
    return null;
  };
  // `no-cache`: revalidate with the server, so a browser's own old copy is never precached.
  const download = (url) => fetch(new Request(url, { cache: 'no-cache', credentials: 'same-origin' }));
  const { entries } = await gatherShell(BUILD.shell, scope(), held, download);
  await Promise.all(entries.map(([url, response]) => cache.put(url, response)));
}

// WHICH BUILD AN OPEN PAGE IS OF. `current` is the build that last took over, `pins` the build of each page (and each of its
// workers) that was open when a newer one did. Kept in a cache because a worker is stopped after half a minute; when it
// cannot be written (storage full, a private window) it holds for as long as this worker lives.
let stateAsked = null;
const stateKey = () => scope() + '__sr-state';
function state() {
  if (!stateAsked) {
    stateAsked = (async () => {
      try {
        const hit = await caches.match(stateKey(), { cacheName: STATE_CACHE }); // and makes no cache by asking
        const got = hit ? await hit.json() : null;
        if (got && got.pins && typeof got.pins === 'object') return got;
      } catch { /* unreadable: none */ }
      return { current: null, pins: {} };
    })();
  }
  return stateAsked;
}
async function saveState() {
  const now = JSON.stringify(await state());
  if (off) return;
  try { await (await caches.open(STATE_CACHE)).put(stateKey(), new Response(now)); } catch { /* see above */ }
}

/** The build whose pages are open now, when `current` was never written (the worker before this rule): the one shell there is. Pure. */
function lastBuild(st, names, own) {
  if (st.current && st.current !== own) return st.current;
  const olds = donorCaches(names, PREFIX + 'shell-' + own);
  return olds.length === 1 ? olds[0].slice((PREFIX + 'shell-').length) : null;
}

/** The pins after `own` takes over: a page already pinned keeps its build, any other open one was of `last`. Pure. */
function pinsAfter(pins, openIds, last) {
  const out = {};
  for (const id of openIds) { const v = pins[id] || last; if (v) out[id] = v; }
  return out;
}

/** The last KEEP_BUILDS builds that still have an open page, oldest first; a page of an older one is let go. Pure. */
const KEEP_BUILDS = 2;
function keptBuilds(builds, pins, last) {
  const pinned = new Set(Object.values(pins));
  return [...(builds || []).filter((v) => v !== last), last].filter((v) => v && pinned.has(v)).slice(-KEEP_BUILDS);
}

const everyone = (type) => self.clients.matchAll({ type, includeUncontrolled: true });

/** Forget the builds none of whose pages is open any more. Only builds named by a pin: a newer one may be installing. */
async function prune() {
  const st = await state();
  const pinned = new Set(Object.values(st.pins));
  if (!pinned.size) return;
  const open = new Set((await everyone('all')).map((c) => c.id));
  const alive = new Set(Object.keys(st.pins).filter((id) => open.has(id)).map((id) => st.pins[id]));
  let gone = false;
  for (const version of pinned) {
    if (alive.has(version)) continue;
    gone = true;
    for (const id of Object.keys(st.pins)) if (st.pins[id] === version) delete st.pins[id];
    if (version !== BUILD.version) await caches.delete(PREFIX + 'shell-' + version);
  }
  if (gone) await saveState();
}

/** Is this the address of the map itself (the page the shell is the build of)? Pure. */
function isMap(href, base) {
  const route = routeFor({ url: href, mode: 'navigate' }, base);
  return route.kind === 'shell' && route.key === base + 'index.html';
}

// A worker's own id, when the browser told us it at its script's request: it reads as the page that started it does.
const started = new Map();

/**
 * Who asks: {page: true} a static page; {version} a map of an earlier build; {} the map, and anyone we cannot name.
 * The page is found by its id: a module's referrer is the module that imported it.
 */
async function readerOf(event) {
  if (event.request.mode === 'navigate') return {};
  const id = event.clientId;
  if (!id) return {};
  const st = await state();
  let who = st.pins[id] ? { version: st.pins[id] } : started.get(id);
  if (!who) {
    const client = await self.clients.get(id).catch(() => null);
    const base = scope();
    who = client && client.type !== 'worker' && client.type !== 'sharedworker' && client.url.startsWith(base)
      && !isMap(client.url, base) && !/\.js$/.test(client.url.split(/[?#]/)[0]) ? { page: true } : {};
  }
  if (/worker$/.test(event.request.destination) && event.resultingClientId) {
    started.set(event.resultingClientId, who);
    if (who.version) { st.pins[event.resultingClientId] = who.version; event.waitUntil(saveState()); }
  }
  return who;
}

/** The maps open now, but for one client. */
async function otherMaps(id) {
  const base = scope();
  return (await everyone('window')).filter((c) => c.id !== id && (isMap(c.url, base) || killAsked(c.url))).length;
}

// Switched off: the page that asked for it is still this worker's client, and what it loads is the network's and is not kept.
let off = false;
async function unregisterAndForget() {
  off = true;
  try {
    const names = await caches.keys();
    await Promise.all(names.filter((n) => n.startsWith(PREFIX)).map((n) => caches.delete(n)));
  } catch {
    /* nothing to delete */
  }
  try {
    await self.registration.unregister();
  } catch {
    /* already gone */
  }
}

self.addEventListener('install', (event) => {
  if (BUILD.kill) {
    self.skipWaiting();
    return;
  }
  // No map open: there is nobody to ask, and the next one to open starts on this build.
  if (stamped(BUILD)) event.waitUntil(precache().then(async () => { if (self.registration.active && await otherMaps('') === 0) self.skipWaiting(); }));
  // An unstamped worker keeps nothing a second copy could disagree with, so it never waits.
  else self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    if (BUILD.kill) {
      await unregisterAndForget();
      const pages = await self.clients.matchAll({ type: 'window' });
      for (const page of pages) page.navigate(page.url).catch(() => {});
      return;
    }
    const names = await caches.keys();
    const st = await state();
    const last = lastBuild(st, names, BUILD.version);
    st.pins = stamped(BUILD) ? pinsAfter(st.pins, (await everyone('all')).filter((c) => c.type !== 'window' || isMap(c.url, scope())).map((c) => c.id), last) : {};
    // Firefox goes on naming pages that were closed a while ago (seen 2026-12-01, Firefox 132), so a build is not kept for as long as one is named.
    st.builds = keptBuilds(st.builds, st.pins, last);
    for (const id of Object.keys(st.pins)) if (!st.builds.includes(st.pins[id])) delete st.pins[id];
    st.current = BUILD.version;
    const keep = [SHELL_CACHE, ASSET_CACHE, DATA_CACHE, STATE_CACHE, ...Object.values(st.pins).map((v) => PREFIX + 'shell-' + v)];
    await saveState();
    await Promise.all(staleCaches(names, keep).map((n) => caches.delete(n)));
    // Take the page that registered us, so what it loads from here on is kept as it is used.
    await self.clients.claim();
  })());
});

self.addEventListener('message', (event) => {
  const data = event.data || {};
  // The page's Reload: let the waiting build take over now.
  if (data.type === 'sr-skip-waiting') self.skipWaiting();
  // A map that has just opened (ui/fresh.js) asks this waiting build whether it may be taken now: only when no other map is open.
  if ((data.type === 'sr-take-ask' || data.type === 'sr-take') && event.source && stamped(BUILD)) {
    event.waitUntil(otherMaps(event.source.id).then((others) => {
      event.source.postMessage({ type: 'sr-take', version: BUILD.version, others });
      if (data.type === 'sr-take' && others === 0) return self.skipWaiting();
      return null;
    }));
  }
  // What the first visit loaded before this worker existed: keep it too.
  if (data.type === 'sr-warm' && Array.isArray(data.urls)) event.waitUntil(warm(data.urls));
  if (data.type === 'sr-version' && event.source) {
    const answer = () => event.source.postMessage({ type: 'sr-version', version: BUILD.version, stamped: stamped(BUILD), offline: offline === true });
    if (offline === null) event.waitUntil(askServer().then(answer)); // b200-s4b-look: not known yet: asked first
    else answer();
  }
});

/**
 * Keep what the page already has. The browser's own cache answers most of these without the
 * network (the textures and models are served with a month's lifetime), so this costs a first
 * visit close to nothing. The saved data copies are asked for with `only-if-cached`: whatever the
 * browser still holds is kept, and nothing is downloaded twice (a second read of a 7 MB catalogue
 * would not be close to nothing; data/sources.js keeps its own copy of most feeds as well).
 */
async function warm(urls) {
  const base = scope();
  const queue = [];
  const seen = new Set();
  for (const href of urls.slice(0, 600)) {
    const route = routeFor({ url: String(href) }, base);
    if (route.kind === 'pass' || (route.kind === 'shell' && stamped(BUILD))) continue;
    if (seen.has(route.key)) continue;
    seen.add(route.key);
    queue.push(route);
  }
  const worker = async () => {
    while (queue.length) {
      const route = queue.shift();
      const cacheName = route.kind === 'asset' ? ASSET_CACHE : route.kind === 'data' ? DATA_CACHE : SHELL_CACHE;
      const how = route.kind === 'data'
        ? { credentials: 'same-origin', mode: 'same-origin', cache: 'only-if-cached' }
        : { credentials: 'same-origin' };
      try {
        const cache = await caches.open(cacheName);
        if (await cache.match(route.key)) continue;
        await put(cacheName, route.key, await fetch(route.key, how));
      } catch {
        /* one file that could not be kept does not stop the rest */
      }
    }
  };
  await Promise.all(Array.from({ length: WARM_AT_ONCE }, worker));
}

async function fromCache(cacheName, key) {
  try {
    const cache = await caches.open(cacheName);
    return (await cache.match(key)) || null;
  } catch {
    return null;
  }
}

/** Network, and the kept copy only when the network does not answer. */
async function networkFirst(event, route, cacheName, timeoutMs) {
  const kept = await fromCache(cacheName, route.key);
  let keeping = null;
  const live = fetch(event.request).then((response) => {
    sawNetwork(true);
    if (keepable(response)) keeping = put(cacheName, route.key, response.clone());
    return response;
  });
  // Said now, while the event is still open: the answer may arrive after the kept copy was given.
  event.waitUntil(live.then(() => keeping, () => sawNetwork(false)));
  if (!kept) return live;
  const waited = timeoutMs > 0
    ? new Promise((resolve) => setTimeout(() => resolve(null), timeoutMs))
    : new Promise(() => {});
  try {
    const first = await Promise.race([live, waited]);
    // A server that answers 404 has answered: there is no such copy, and the cache saying
    // otherwise would hide it. Only silence (no network, too slow, a 5xx) is covered.
    return first && first.status < 500 ? first : kept;
  } catch {
    return kept;
  }
}

// One background refresh per file per life of this worker (the browser stops an idle worker after
// about half a minute, so in practice: once per visit).
const refreshed = new Set();

/** The kept copy at once, refreshed behind it; the network when there is no copy. */
async function cacheFirst(event, route, cacheName, refresh) {
  const kept = await fromCache(cacheName, route.key);
  if (kept) {
    if (refresh && !refreshed.has(route.key)) {
      refreshed.add(route.key);
      event.waitUntil(fetch(route.key, { credentials: 'same-origin' })
        .then((response) => put(cacheName, route.key, response))
        .catch(() => {}));
    }
    return kept;
  }
  try {
    const response = await fetch(event.request);
    if (keepable(response)) event.waitUntil(put(cacheName, route.key, response.clone()));
    return response;
  } catch (e) {
    sawNetwork(false);
    throw e;
  }
}

/** A file of the app, for whoever asks (the head of this file). */
async function shell(event, route) {
  const who = await readerOf(event).catch(() => ({}));
  if (who.page) {
    try {
      const live = await fetch(event.request);
      sawNetwork(true);
      if (live.status < 500) return live;
      return (await fromCache(SHELL_CACHE, route.key)) || live;
    } catch (e) {
      sawNetwork(false);
      const kept = await fromCache(SHELL_CACHE, route.key);
      if (kept) return kept;
      throw e;
    }
  }
  if (who.version) {
    const own = await fromCache(PREFIX + 'shell-' + who.version, route.key);
    if (own) return own;
  }
  return cacheFirst(event, route, SHELL_CACHE, false);
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.mode === 'navigate' && killAsked(request.url)) {
    // Switch off first, then let the network answer this very navigation.
    event.respondWith(unregisterAndForget().then(() => fetch(request)));
    return;
  }
  if (BUILD.kill || off) return;
  const route = routeFor({
    url: request.url, method: request.method, mode: request.mode, range: request.headers.has('range'),
  }, scope());
  if (route.kind === 'pass') return;
  if (route.kind === 'data') {
    event.respondWith(networkFirst(event, route, DATA_CACHE, DATA_TIMEOUT_MS));
  } else if (route.kind === 'asset') {
    event.respondWith(cacheFirst(event, route, ASSET_CACHE, true));
  } else if (stamped(BUILD)) {
    event.respondWith(shell(event, route));
    if (request.mode === 'navigate') event.waitUntil(prune().catch(() => {}));
  } else {
    event.respondWith(networkFirst(event, route, SHELL_CACHE, 0));
  }
});

// For tests/test_sw_routes.mjs, which evaluates this file with a stand-in `self`.
self.__srServiceWorker = {
  BUILD, PREFIX, SHELL_CACHE, ASSET_CACHE, DATA_CACHE, DATA_TIMEOUT_MS,
  routeFor, killAsked, stamped, staleCaches, keepable, gatherShell, donorCaches, STATE_CACHE, lastBuild, pinsAfter, keptBuilds, isMap, readerOf, shell, state, prune, otherMaps,
};
