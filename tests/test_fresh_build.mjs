// tests/test_fresh_build.mjs -- who is answered from which build (site/sw.js), and when a map takes a newer one
// (site/js/ui/fresh.js). The browser half is scripts/check-fresh-build.mjs. Run: node tests/test_fresh_build.mjs
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const problems = [];
const check = (ok, what) => { if (!ok) problems.push(what); };
const same = (a, b, what) => check(JSON.stringify(a) === JSON.stringify(b), `${what}: ${JSON.stringify(a)}, expected ${JSON.stringify(b)}`);
const source = readFileSync(join(ROOT, 'site/sw.js'), 'utf8');
const BASE = 'https://x.test/';

// A browser's caches, clients and network, as far as the worker uses them.
function world({ version = 'two', shells = {}, clients = [], net = {}, full = false, active = true } = {}) {
  const store = new Map();
  const cacheOf = (name) => {
    if (!store.has(name)) store.set(name, new Map());
    const m = store.get(name);
    const key = (k) => (typeof k === 'string' ? k : k.url);
    return { match: async (k) => (m.has(key(k)) ? m.get(key(k)).clone() : undefined), put: async (k, r) => { if (full) throw new Error('QuotaExceeded'); m.set(key(k), r); }, keys: async () => [...m.keys()] };
  };
  for (const [v, files] of Object.entries(shells)) { const m = new Map(); for (const [p, t] of Object.entries(files)) m.set(BASE + p, new Response(t)); store.set('sr-sw-shell-' + v, m); }
  const w = { store, clients, net, skipped: 0, log: [], down: false };
  const listeners = {};
  const self = {
    addEventListener: (n, f) => { listeners[n] = f; }, skipWaiting: () => { w.skipped += 1; },
    registration: { scope: BASE, active: active ? {} : null, unregister: async () => { w.gone = true; } },
    clients: { matchAll: async ({ type }) => w.clients.filter((c) => type === 'all' || c.type === type), get: async (id) => w.clients.find((c) => c.id === id), claim: async () => { w.claimed = true; } },
  };
  const caches = { open: async (n) => cacheOf(n), keys: async () => [...store.keys()], delete: async (n) => store.delete(n), match: async (k, { cacheName }) => (store.has(cacheName) ? cacheOf(cacheName).match(k) : undefined) };
  const fetch = async (r) => {
    const url = typeof r === 'string' ? r : r.url;
    w.log.push(url);
    if (w.down) throw new TypeError('offline');
    const p = url.slice(BASE.length).split('?')[0];
    return p in net ? new Response(net[p].text ?? net[p], { status: net[p].status || 200 }) : new Response('', { status: 404 });
  };
  const src = source.replace(/const BUILD = \{[^\n]*/, `const BUILD = { version: '${version}', shell: ${JSON.stringify(w.shell || [['index.html', 'x']])}, kill: ${version === 'kill'} };`);
  vm.runInNewContext(src, { self, caches, fetch, Response, Request: class { constructor(u) { this.url = u; } }, URL, URLSearchParams, Promise, Set, Map, Array, Object, JSON, setTimeout, console, crypto: globalThis.crypto, Uint8Array });
  w.api = self.__srServiceWorker;
  const run = async (name, extra = {}) => {
    const waits = [];
    let answer;
    listeners[name]({ waitUntil: (p) => waits.push(p), respondWith: (p) => { answer = p; }, ...extra });
    const out = await answer;
    const done = await Promise.allSettled(waits);
    if (done.some((d) => d.status === 'rejected')) w.rejected = true;
    return out;
  };
  w.activate = () => run('activate');
  w.install = () => run('install');
  w.say = (data, from) => run('message', { data, source: from });
  w.get = async (p, id, { mode = 'cors', destination = 'script', resultingClientId = '' } = {}) => {
    const r = await run('fetch', { clientId: id, resultingClientId, request: { url: BASE + p, method: 'GET', mode, destination, headers: { has: () => false }, clone() { return this; } } });
    return r ? r.text() : 'PASS';
  };
  return w;
}
const win = (id, path) => ({ id, type: 'window', url: BASE + path, said: [], postMessage(m) { this.said.push(m); }, navigate: async () => {} });
const wrk = (id, path) => ({ id, type: 'worker', url: BASE + path });

// --- 1. who asks ----------------------------------------------------------------------------------
{
  const net = { 'js/a.js': 'a new', 'css/ui.css': 'css new', 'fonts/f-latin.woff2': 'font new' };
  const shells = { two: { 'index.html': 'html 2', 'js/a.js': 'a 2', 'css/ui.css': 'css 2', 'fonts/f-latin.woff2': 'font 2' } };
  const w = world({ shells, net, clients: [win('map', '?utm=1#at=moon'), win('map2', 'index.html'), win('emb', '?embed=1'), win('com', 'comets/'), win('o', 'o/iss.html'), win('es', 'es/comets/'), win('blank', ''), wrk('wk', 'js/propagate/worker.js')] });
  for (const id of ['map', 'map2', 'emb', 'wk', 'nobody', '']) check(await w.get('js/a.js', id) === 'a 2', `${id || 'no id'}: the one build it has`);
  same(w.log, [], 'and the server is asked nothing for them');
  for (const id of ['com', 'o', 'es']) check(await w.get('js/a.js', id) === 'a new' && await w.get('css/ui.css', id, { destination: 'style' }) === 'css new', `${id}: a static page's css and js are the server's`);
  check(await w.get('js/a.js', 'map') === 'a 2', 'and none of it is written into the shell: the map has its own build after a static page was served');
  check(await w.get('', 'com', { mode: 'navigate', destination: 'document' }) === 'html 2', 'a link from a static page to the map opens the map from its shell');
  check(await w.get('comets/', '', { mode: 'navigate', destination: 'document' }) === 'PASS', 'a static page itself is not the worker\'s');
  w.down = true;
  check(await w.get('js/a.js', 'com') === 'a 2', 'with no network a static page has the kept copy');
  let threw = false; try { await w.get('js/other.js', 'com'); } catch { threw = true; }
  check(threw, 'and a file nobody kept fails as it would with no worker');
  w.down = false; w.net['js/a.js'] = { text: 'sorry', status: 503 };
  check(await w.get('js/a.js', 'com') === 'a 2', 'a server that is down is covered by the kept copy too');
  w.net['js/a.js'] = { text: 'none', status: 404 };
  check(await w.get('js/a.js', 'com') === 'none', 'a server that says there is no such file has answered');
}

// --- 2. a build takes over while a map of the last one is open ---------------------------------------
{
  const shells = { one: { 'js/a.js': 'a 1', 'js/gone.js': 'gone 1' }, two: { 'index.html': 'html 2', 'js/a.js': 'a 2' } };
  const w = world({ shells, net: { 'js/new.js': 'new' }, clients: [win('old', ''), win('com', 'comets/'), wrk('oldwk', 'js/w.js')] });
  await w.activate();
  check(w.claimed && w.store.has('sr-sw-shell-one'), 'the last build\'s shell is kept while a map of it is open');
  check(await w.get('js/a.js', 'old') === 'a 1' && await w.get('js/gone.js', 'old') === 'gone 1' && await w.get('js/a.js', 'oldwk') === 'a 1', 'the open map, and its worker, go on with their own files, the ones the new build no longer has too');
  w.clients.push(win('new', ''));
  check(await w.get('js/a.js', 'new') === 'a 2', 'a map opened after is of the new build');
  // A worker the old map starts now.
  await w.get('js/a.js', 'old', { destination: 'worker', resultingClientId: 'later' });
  check(await w.get('js/gone.js', 'later') === 'gone 1', 'a worker the old map starts now is of the old build too');
  // The browser stops this worker and starts it again: the pins are in a cache.
  const again = world({ clients: w.clients });
  again.store.clear(); for (const [k, v] of w.store) again.store.set(k, v);
  check(await again.get('js/gone.js', 'old') === 'gone 1', 'after the worker was stopped and started the open map is still of its build');
  // Nobody of the old build left: gone at the next visit, and a newer build that is installing is not touched.
  again.store.set('sr-sw-shell-three', new Map());
  await again.get('', '', { mode: 'navigate', destination: 'document' });
  check(again.store.has('sr-sw-shell-one'), 'while it is open its shell stays');
  again.clients.splice(again.clients.findIndex((c) => c.id === 'old'), 1);
  again.clients.splice(again.clients.findIndex((c) => c.id === 'oldwk'), 1);
  await again.get('', '', { mode: 'navigate', destination: 'document' });
  check(!again.store.has('sr-sw-shell-one') && again.store.has('sr-sw-shell-three') && again.store.has('sr-sw-shell-two'), 'and goes when it has gone; a build that is installing is nobody\'s to delete');
}
{
  // Two updates over one open map: each page keeps the build it was opened on.
  const shells = { one: { 'js/a.js': 'a 1' }, two: { 'js/a.js': 'a 2' }, three: { 'index.html': 'h', 'js/a.js': 'a 3' } };
  const w2 = world({ version: 'two', shells, clients: [win('p1', '')] });
  w2.store.delete('sr-sw-shell-three');
  await w2.activate();
  const w3 = world({ version: 'three', shells, clients: [win('p1', ''), win('p2', '')] });
  w3.store.clear(); for (const [k, v] of w2.store) w3.store.set(k, v);
  w3.store.set('sr-sw-shell-three', new Map([[BASE + 'js/a.js', new Response('a 3')]]));
  await w3.activate();
  check(await w3.get('js/a.js', 'p1') === 'a 1' && await w3.get('js/a.js', 'p2') === 'a 2', 'two updates later each open map has its own build');
  const api = w3.api;
  same(api.lastBuild({ current: 'two' }, [], 'three'), 'two', 'the build that was current');
  same(api.lastBuild({ current: null }, ['sr-sw-shell-one', 'sr-sw-shell-two', 'sr-sw-assets-v1'], 'two'), 'one', 'a worker from before this rule wrote nothing: the one other shell');
  same(api.lastBuild({ current: null }, ['sr-sw-shell-a', 'sr-sw-shell-b', 'sr-sw-shell-two'], 'two'), null, 'two other shells: not guessed');
  same(api.pinsAfter({ a: 'one', gone: 'one' }, ['a', 'b'], 'two'), { a: 'one', b: 'two' }, 'pins');
  same(api.keptBuilds(['one'], { a: 'one', b: 'two' }, 'two'), ['one', 'two'], 'two builds are kept for the pages open on them');
  same(api.keptBuilds(['one', 'two'], { a: 'one', b: 'two', c: 'three' }, 'three'), ['two', 'three'], 'and never a third');
  same(api.keptBuilds(['one', 'two'], { c: 'three' }, 'three'), ['three'], 'nor one with nobody on it');
  same(api.keptBuilds(undefined, {}, null), [], 'and none at first');
}
{
  // Nothing open: nothing kept, as before. A first install pins nobody (its page has no shell of its own).
  const w = world({ shells: { one: { 'js/a.js': 'a 1' }, two: { 'js/a.js': 'a 2' } }, clients: [win('com', 'comets/')] });
  await w.activate();
  check(!w.store.has('sr-sw-shell-one') && w.store.has('sr-sw-shell-two'), 'with no map open the last shell goes at once');
  const f = world({ shells: { two: { 'index.html': 'h', 'js/a.js': 'a 2' } }, clients: [win('first', '')] });
  await f.activate();
  check(await f.get('js/a.js', 'first') === 'a 2', 'the page of a first visit is the new worker\'s own');
}
{
  // Storage full: the pins cannot be written, the open map is kept whole as long as this worker lives, and nothing throws.
  const w = world({ full: true, shells: { one: { 'js/a.js': 'a 1' }, two: { 'index.html': 'h', 'js/a.js': 'a 2' } }, clients: [win('old', '')] });
  await w.activate();
  check(!w.rejected && w.claimed && await w.get('js/a.js', 'old') === 'a 1', 'storage full: it takes over, and the open map has its own files');
  const i = world({ version: 'two', full: true, shells: {}, net: { 'index.html': 'h' }, clients: [] });
  await i.install();
  check(i.rejected && i.skipped === 0, 'a shell that cannot be kept is no install: the old worker goes on');
}

// --- 3. taking over at install, and when a map asks ------------------------------------------------
{
  const body = 'h';
  const { createHash } = await import('node:crypto');
  const hash = createHash('sha256').update(body).digest('hex').slice(0, 16);
  const inst = async (clients, active = true) => {
    const s = source.replace(/const BUILD = \{[^\n]*/, '');
    void s;
    const w = world({ clients, active, net: { 'index.html': body } });
    w.api.BUILD.shell[0][1] = hash;
    await w.install();
    return w;
  };
  check((await inst([win('com', 'comets/')])).skipped === 1, 'a new build that lands with only a static page open takes over at once');
  check((await inst([win('m', '')])).skipped === 0, 'and waits while a map is open');
  check((await inst([win('m', '?sw=1#trip=x')])).skipped === 0 && (await inst([win('m', 'index.html'), win('c', 'comets/')])).skipped === 0, 'whatever its address');
  check((await inst([], false)).skipped === 0, 'a first install has nothing to take over from');
  const alone = world({ clients: [] });
  const me = win('me', ''); alone.clients.push(me, win('c', 'comets/'));
  await alone.say({ type: 'sr-take-ask' }, me);
  same(me.said, [{ type: 'sr-take', version: 'two', others: 0 }], 'asked, it says its build and how many other maps are open');
  check(alone.skipped === 0, 'and asking moves nothing');
  await alone.say({ type: 'sr-take' }, me);
  check(alone.skipped === 1, 'taken when there is no other map');
  const pair = world({ clients: [me, win('b', '?embed=1')] });
  await pair.say({ type: 'sr-take' }, me);
  check(pair.skipped === 0, 'never while another map is open, a frame included');
  await pair.say({ type: 'sr-skip-waiting' }, me);
  check(pair.skipped === 1, 'the person\'s own Reload still moves it');
  const offw = world({ shells: { two: { 'index.html': 'h' } }, net: { '': 'the server', 'js/a.js': 'a' }, clients: [me] });
  await offw.get('?sw=0', '', { mode: 'navigate', destination: 'document' });
  check(await offw.get('js/a.js', 'me') === 'PASS' && offw.store.size === 0 && offw.gone, '?sw=0: nothing is answered from here any more, and nothing is kept again');
  const dead = world({ version: 'kill', shells: { one: {} }, clients: [me] });
  dead.store.set('sr-sw-state-v1', new Map());
  await dead.install(); await dead.activate();
  check(dead.gone && dead.store.size === 0 && dead.skipped === 1, 'the kill switch takes the new cache with it, and everything else');
}

// --- 4. the page: when it may, and only once --------------------------------------------------------
{
  const F = await import(join(ROOT, 'site/js/ui/fresh.js'));
  const good = { top: true, visible: true, touched: false, prerendering: false, href: '?utm=1#at=moon&m=wonder', classes: 'sr-rail', ageMs: 300 };
  check(F.mayTake(good), 'a map that has just opened');
  for (const [k, v] of Object.entries({ top: false, visible: false, touched: true, prerendering: true, ageMs: F.TAKE_MS })) check(!F.mayTake({ ...good, [k]: v }), `not with ${k} ${v}`);
  for (const c of ['sr-trip-mode', 'sr-ambient', 'sr-embed', 'sr-render', 'sr-moment-on', 'sr-play-on', 'sr-drift', 'sr-clean']) check(!F.mayTake({ ...good, classes: 'sr-rail ' + c }), `not under ${c}`);
  for (const h of ['?embed=1', '?embed', '?render=1#trip=x', '#ambient=night', '#autopilot=1', '#drift=any', '?sw=0', '#trip=a&present=1']) check(!F.mayTake({ ...good, href: h }), `not at ${h}`);
  check(F.mayTake({ ...good, href: '#at=embedded' }) && F.mayTake({ ...good, href: '?sw=1' }), 'a word that only looks like one of them is not');
  const page = ({ state = {}, others = 0, version = 'two', waiting = true, storage = true, kept = null, silent = false } = {}) => {
    const p = { state: { ...good, ...state }, reloads: 0, marks: 0, posts: [], box: kept ? { [F.KEY]: kept } : {} };
    const on = {};
    const worker = { state: 'installed', postMessage: (m) => { p.posts.push(m.type); if (!silent) for (const f of [...(on.message || [])]) f({ data: { type: 'sr-take', version, others: typeof others === 'function' ? others(m) : others } }); if (m.type === 'sr-take' && others === 0 && !p.held) p.change(); } };
    p.change = () => { for (const f of [...(on.controllerchange || [])]) f(); };
    const reg = { waiting: waiting ? worker : null, installing: null, addEventListener: (n, f) => { on[n] = [f]; }, update: async () => { p.updated = true; if (p.land) p.land(); } };
    p.reg = reg; p.worker = worker; p.on = on;
    const env = {
      sw: { addEventListener: (n, f) => (on[n] = on[n] || []).push(f), removeEventListener: (n, f) => { on[n] = (on[n] || []).filter((x) => x !== f); }, getRegistration: async () => reg },
      now: () => p.state, store: () => { if (!storage) throw new Error('SecurityError'); return { getItem: (k) => p.box[k] ?? null, setItem: (k, v) => { p.box[k] = v; } }; },
      reload: () => { p.reloads += 1; }, mark: () => { p.marks += 1; }, later: (f) => (silent ? f() : 0),
    };
    p.go = () => F.takeNewer(env);
    return p;
  };
  let p = page(); await p.go(); await 0;
  same([p.reloads, p.box[F.KEY], p.posts], [1, 'two', ['sr-take-ask', 'sr-take']], 'a waiting build is taken, with one reload');
  p.change(); check(p.reloads === 1, 'and no more');
  p = page({ kept: 'two' }); await p.go(); same([p.reloads, p.posts], [0, ['sr-take-ask']], 'never the same build twice in a tab');
  p = page({ kept: 'one' }); await p.go(); check(p.reloads === 1, 'the next build is another matter');
  p = page({ others: 1 }); await p.go(); same([p.reloads, p.posts], [0, ['sr-take-ask']], 'not while another map is open');
  p = page({ others: (m) => (m.type === 'sr-take' ? 1 : 0) }); await p.go(); check(p.reloads === 0, 'nor when one opened in between');
  p = page({ storage: false }); await p.go(); same([p.reloads, p.posts], [0, ['sr-take-ask']], 'no storage, no guard against a loop: not taken');
  p = page({ silent: true }); await p.go(); check(p.reloads === 0, 'a worker from before this rule does not answer, and the line with Reload stays');
  p = page({ state: { touched: true } }); await p.go(); same([p.reloads, p.posts], [0, []], 'a page that was touched asks nothing');
  p = page(); p.held = true; const going = p.go(); await going; p.state.touched = true; p.change(); same([p.reloads, p.marks], [0, 1], 'touched while the newer build took over: not reloaded, and the line with Reload will say it');
  p = page({ waiting: false }); p.land = () => {}; await p.go(); same([p.reloads, p.updated], [0, true], 'with nothing waiting the server is asked once, early');
  p = page({ waiting: false }); p.reg.update = async () => { throw new Error('offline'); }; await p.go(); check(p.reloads === 0, 'and with no network nothing happens');
  p = page({ waiting: false });
  p.reg.update = async () => { const l = {}; const w = { state: 'installing', addEventListener: (n, f) => { l[n] = f; } }; p.reg.installing = w; p.on.updatefound[0](); w.state = 'installed'; p.reg.waiting = p.worker; l.statechange(); };
  await p.go(); await new Promise((r) => setTimeout(r, 5));
  check(p.reloads === 1, 'a build that lands in the first seconds is taken as well');
  p = page({ others: 1 }); await p.go(); p.change(); same([p.reloads, p.marks], [0, 1], 'another tab\'s Reload does not reload this one');

  const html = readFileSync(join(ROOT, 'site/index.html'), 'utf8');
  const inline = /<script>\nif \('serviceWorker'[\s\S]*?<\/script>/.exec(html);
  check(inline && /serviceWorker\.controller && self === top/.test(inline[0]) && /__srTouched = true/.test(inline[0]), 'index.html asks for ui/fresh.js only where a worker answers, and never in a frame');
  const off = readFileSync(join(ROOT, 'site/js/ui/offline.js'), 'utf8');
  check(/if \(!asked\) \{ moved\(\); return; \}/.test(off) && /asked = true; waiting\.postMessage\(\{ type: 'sr-skip-waiting' \}\)/.test(off), 'ui/offline.js reloads the tab whose Reload was pressed, and no other');
}

if (problems.length) { for (const p of problems) console.error(`::error::${p}`); process.exit(1); }
console.log('fresh build ok: static pages read the server, an open map keeps its build, and a newer one is taken once, at the start, with nothing to lose');
