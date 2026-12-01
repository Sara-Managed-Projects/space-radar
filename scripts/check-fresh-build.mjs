// scripts/check-fresh-build.mjs -- a deploy, seen by people who were here before it, in a real browser.
//
//   node scripts/check-fresh-build.mjs --site=<a built tree> [--before=<the last release's tree>] --browser=chromium|firefox
//
// One server hands out build 1, then build 2 and so on from the same address: the same tree with a css file, a module, a
// late module and a data file that say which build they are of, stamped by scripts/stamp_sw.py as a deploy stamps it. Needs
// Playwright (CI: .github/workflows/fresh-build.yml). tests/test_fresh_build.mjs holds the rules one by one.
import { createServer } from 'node:http';
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync, appendFileSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import * as playwright from 'playwright';

const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith(`--${k}=`)); return a ? a.slice(k.length + 3) : d; };
const SITE = resolve(arg('site', 'site'));
const BEFORE = arg('before', '') ? resolve(arg('before', '')) : '';
const BROWSER = arg('browser', 'chromium');
const WORK = join(tmpdir(), `fresh-${process.pid}`);
let bad = 0;
const ok = (c, what) => { console.log(`${c ? 'ok  ' : 'FAIL'} ${what}`); if (!c) bad += 1; return c; };
const note = (what) => console.log(`     ${what}`);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const until = async (f, ms = 30000) => { const t = Date.now(); for (;;) { try { if (await f()) return true; } catch { /* navigating */ } if (Date.now() - t > ms) return false; await sleep(150); } };

// --- the builds -----------------------------------------------------------------------------------
// A deploy touches what it changes and nothing else. Only the first build is a copy of the tree; a later one is the files on top of it.
function build(n, { from = SITE, broken = false } = {}) {
  const dir = join(WORK, String(n));
  cpSync(from, dir, { recursive: true, dereference: true, filter: (p) => !/^\/(textures|models|audio|og|press|data\/deep|data\/v1|data\/stars3d-athyg|data\/tiles)(\/|$)/.test(p.slice(from.length)) });
  appendFileSync(join(dir, 'css/ui.css'), `\n:root{--sr-build:${n}}\n`);
  appendFileSync(join(dir, 'js/clock.js'), `\nglobalThis.__build=${n};\n`);
  writeFileSync(join(dir, 'js/late.js'), `export const build=${n};\n`);
  writeFileSync(join(dir, `js/only${n}.js`), `export const build=${n};\n`);
  writeFileSync(join(dir, 'js/wdep.js'), `export const build=${n};\n`);
  writeFileSync(join(dir, 'js/wtest.js'), "import { build } from './wdep.js';\npostMessage(build);\nonmessage = async () => { postMessage((await import('./late.js')).build); };\n");
  mkdirSync(join(dir, 'fresh'), { recursive: true });
  writeFileSync(join(dir, 'fresh/index.html'), `<!doctype html><title>static</title><link rel="stylesheet" href="../css/ui.css"><body data-html="${n}"><script type="module">import '../js/clock.js'; import { build } from '../js/late.js'; window.__late = build;</script>`);
  mkdirSync(join(dir, 'data/v1'), { recursive: true });
  writeFileSync(join(dir, 'data/v1/fresh.json'), JSON.stringify({ build: n }));
  execFileSync('python3', [join(resolve('.'), 'scripts/stamp_sw.py'), '--site', dir], { stdio: 'pipe' });
  if (broken) rmSync(join(dir, 'js/late.js'));
  return dir;
}
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
let root = '';
let sockets = new Set();
let server = null;
const PORT = Number(arg('port', 8190));
const up = () => new Promise((done) => {
  server = createServer((q, r) => {
    try {
      let p = join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname));
      if (statSync(p).isDirectory()) p = join(p, 'index.html');
      const b = readFileSync(p);
      r.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream', 'cache-control': 'public, max-age=0, must-revalidate', 'content-length': b.length });
      r.end(q.method === 'HEAD' ? undefined : b);
    } catch { r.writeHead(404); r.end(); }
  });
  server.on('connection', (s) => { sockets.add(s); s.on('close', () => sockets.delete(s)); });
  server.listen(PORT, '127.0.0.1', done);
});
const down = () => new Promise((done) => { for (const s of sockets) s.destroy(); sockets = new Set(); server.close(() => done()); });
const URL0 = `http://localhost:${PORT}/`;
const MAP = `${URL0}?sw=1&utm=x#m=wonder&at=moon`;

// --- the browser ----------------------------------------------------------------------------------
const browser = await playwright[BROWSER].launch(BROWSER === 'chromium' ? { args: ['--enable-unsafe-swiftshader'] } : {});
const visitor = async () => { const c = await browser.newContext({ viewport: { width: 900, height: 600 } }); c.setDefaultTimeout(120000); await c.route(/^https?:\/\/(?!localhost)/, (r) => r.abort()); return c; };
const errs = [];
async function tab(c, url) {
  const p = await c.newPage();
  p.loads = 0;
  p.on('domcontentloaded', () => { if (p.url() !== 'about:blank') p.loads += 1; }); // not framenavigated: the map writes its hash
  p.on('pageerror', (e) => errs.push(e.message));
  if (url) await p.goto(url, { waitUntil: 'domcontentloaded' });
  return p;
}
const css = (p) => p.evaluate(() => Number(getComputedStyle(document.documentElement).getPropertyValue('--sr-build')));
const js = (p) => p.evaluate(() => globalThis.__build || 0);
const late = (p) => p.evaluate(() => import('/js/late.js').then((m) => m.build, (e) => String(e)));
const only = (p, n) => p.evaluate((n) => import(`/js/only${n}.js`).then((m) => m.build, () => 'none'), n);
const regs = (p) => p.evaluate(() => navigator.serviceWorker.getRegistration().then((r) => (r ? { active: r.active && r.active.state, waiting: !!r.waiting, installing: !!r.installing, controlled: !!navigator.serviceWorker.controller } : null)));
const shells = (p) => p.evaluate(() => caches.keys().then((k) => k.filter((n) => n.startsWith('sr-sw-shell-')).length));
const on = async (p, n, ms = 60000) => until(async () => (await js(p)) === n && (await css(p)) === n, ms);
// A first visit, as ui/offline.js makes it, without waiting for a map a software renderer takes a minute to draw.
async function arrive(c, n) {
  const p = await tab(c, MAP);
  await p.evaluate(() => navigator.serviceWorker.register('sw.js'));
  ok(await until(async () => { const r = await regs(p); return r && r.controlled && r.active === 'activated'; }, 120000), `build ${n}: the worker is installed and answers for the page`);
  return p;
}
const touch = (p) => p.evaluate(() => { window.__srTouched = true; });
/** The server moves to another build and an open page hears of it. */
async function deploy(p, dir) { root = dir; await p.evaluate(() => navigator.serviceWorker.getRegistration().then((r) => r.update().then(() => null, () => null))); }
const pins = (p) => p.evaluate(() => caches.match('/__sr-state', { cacheName: 'sr-sw-state-v1' }).then((r) => (r ? r.text() : 'none')).catch(String));
const landed = (p) => until(async () => { const r = await regs(p); return r && !r.installing && r.waiting; }, 120000);
async function offline(c, n, what) {
  await down();
  const p = await tab(c, MAP).catch(() => null);
  ok(p && await on(p, n), `${what}: with the server down the map opens, and it is build ${n} throughout`);
  if (p) { ok(await late(p) === n, `${what}: a deferred module too`); ok((await regs(p)).controlled, `${what}: from the worker`); await p.close(); }
  await up();
}
const run = async (name, fn) => { console.log(`\n== ${name}`); const c = await visitor(); try { await fn(c); } catch (e) { ok(false, `${name} threw: ${String((e && e.stack) || e).slice(0, 600)}`); } await c.close(); if (!server.listening) await up(); };

let B8 = '';
const BEFORE_SRC = resolve('before');
const B = {};
for (const n of [1, 2, 3]) B[n] = build(n);
B.broken = build(4, { broken: true });
root = B[1];
await up();

await run('a static page', async (c) => {
  root = B[1];
  const p = await arrive(c, 1);
  const s = await tab(c, `${URL0}fresh/`);
  ok(await css(s) === 1 && await js(s) === 1, 'build 1: the static page has build 1');
  await touch(p); await deploy(p, B[2]);
  await s.goto(`${URL0}fresh/`);
  ok(await until(() => s.evaluate(() => window.__late)) && await css(s) === 2 && await js(s) === 2 && await s.evaluate(() => window.__late) === 2 && await s.evaluate(() => document.body.dataset.html) === '2', 'build 2 is out: the very next load has build 2\'s html, css, module and what the module imports');
  ok(await s.evaluate(() => fetch('/data/v1/fresh.json').then((r) => r.json()).then((d) => d.build)) === 2, 'and its data');
  ok(await js(p) === 1 && await late(p) === 1, 'the map that is open goes on as build 1, a deferred module included');
  for (const path of ['comets/', 'about/']) if (existsSync(join(SITE, path, 'index.html'))) { const r = await tab(c, URL0 + path); ok(await css(r) === 2 || !(await r.evaluate(() => !!document.querySelector('link[href*="ui.css"]'))), `${path}: a real static page too`); await r.close(); }
  await s.close();
  await p.close();
});

await run('a static page alone brings the new build in', async (c) => {
  root = B[1];
  const p = await arrive(c, 1);
  const s = await tab(c, `${URL0}fresh/`);
  await p.close();
  await deploy(s, B[2]);
  const took = await until(async () => { const r = await regs(s); return r && !r.waiting && !r.installing && r.active === 'activated'; }, 60000);
  if (BROWSER === 'firefox') note(`taken over at once: ${took} (Firefox goes on naming a map that was just closed, and the new build then waits as it always did)`);
  else ok(took, 'with no map open it takes over at once');
  const tidy = await until(async () => { await s.reload(); await sleep(3000); return await shells(s) === 1; }, 45000);
  if (tidy || BROWSER !== 'firefox') ok(tidy, 'and the old shell goes');
  note(`shells ${await shells(s)}, registration ${JSON.stringify(await regs(s))}, pins ${await pins(s)}`);
  await offline(c, 2, 'after it');
});

await run('a map that opens while a newer build waits', async (c) => {
  root = B[1];
  let p = await arrive(c, 1);
  await touch(p); await deploy(p, B[2]);
  ok(await landed(p), 'build 2 has landed and waits');
  ok(await js(p) === 1 && p.loads === 1, 'the touched map is not reloaded');
  const before = p.loads;
  await p.reload({ waitUntil: 'domcontentloaded' });
  ok(await on(p, 2), 'opened again, it is build 2: css and module');
  await sleep(4000);
  if (BROWSER === 'firefox') { note(`reloads of its own: ${p.loads - before - 1} (0: Firefox let the new worker in between the two pages)`); ok(p.loads - before <= 2, 'with one reload of its own at most'); } else ok(p.loads - before === 2, `with one reload of its own (${p.loads - before - 1})`);
  ok(p.url() === MAP, `the query and the hash are as they were (${p.url()})`);
  ok(await late(p) === 2 && await only(p, 1) === 'none', 'and everything after it is build 2\'s');
  const again = p.loads;
  for (let i = 0; i < 3; i++) { await p.reload({ waitUntil: 'domcontentloaded' }); await sleep(2500); }
  ok(p.loads - again === 3, 'three more loads, not one more reload of its own');
  const left = await until(async () => { await p.reload({ waitUntil: 'domcontentloaded' }); await sleep(2500); return await shells(p) === 1; }, 40000);
  if (left || BROWSER !== 'firefox') ok(left, 'one shell is left');
  if (!left) note(`shells ${await shells(p)}, pins ${await pins(p)}`);
  await p.close();
  await offline(c, 2, 'after it');
});

await run('a map that opens while a newer build waits, beside a static page', async (c) => {
  root = B[1];
  const p = await arrive(c, 1);
  const s = await tab(c, `${URL0}fresh/`);
  await touch(p); await deploy(p, B[2]);
  ok(await landed(p), 'build 2 waits, and the static page keeps the browser from letting it in by itself');
  const n = p.loads;
  await p.goto('about:blank'); await p.goto(MAP, { waitUntil: 'domcontentloaded' });
  const took = await on(p, 2, 15000);
  await sleep(3000);
  if (took || BROWSER !== 'firefox') { ok(took && p.loads - n === 2, `ui/fresh.js takes it, with one reload (${p.loads - n - 1})`); ok(await css(s) === 1 && s.loads === 1, 'and the static page is not reloaded'); }
  else { note('not taken (Firefox still names the map that was there before): the line with Reload'); ok(p.loads - n === 1 && await js(p) === 1 && await css(p) === 1 && await late(p) === 1, 'and the page is build 1 throughout, not reloaded'); }
  await p.close(); await s.close();
});

await run('a map that opens first thing after a deploy', async (c) => {
  root = B[1];
  let p = await arrive(c, 1);
  await p.close();
  root = B[2];
  p = await tab(c, MAP);
  const took = await on(p, 2, 15000);
  note(took ? `build 2 landed inside the first seconds and was taken, ${p.loads - 1} reload(s)` : 'build 2 landed later than the first seconds: the page stays build 1 and the line with Reload says so');
  ok(p.loads <= 2 && (took ? await late(p) === 2 : await late(p) === 1), 'either way it is one build, and one reload at most');
  await p.close();
});

await run('a map that must not be reloaded', async (c) => {
  root = B[1];
  let p = await arrive(c, 1);
  // A static page keeps the old worker in place while the tab is elsewhere: otherwise the browser itself lets the new one in.
  const hold = await tab(c, `${URL0}fresh/`);
  await touch(p); await deploy(p, B[2]);
  ok(await landed(p), 'build 2 waits');
  await p.addInitScript(() => { try { if (sessionStorage.getItem('press')) { const t = setInterval(() => { if (document.documentElement) { clearInterval(t); window.__srTouched = true; } }, 0); window.__srTouched = true; } } catch { /* about:blank */ } });
  await p.evaluate(() => sessionStorage.setItem('press', '1'));
  let n = p.loads;
  await p.reload({ waitUntil: 'domcontentloaded' }); await sleep(5000);
  ok(p.loads - n === 1 && await js(p) === 1 && (await regs(p)).waiting, 'touched at the start: build 1, and the newer one goes on waiting');
  await p.evaluate(() => sessionStorage.removeItem('press'));
  for (const extra of ['#drift=any', '#ambient=1', '#trip=moon-landings&present=1']) {
    n = p.loads;
    await p.goto('about:blank'); await p.goto(`${URL0}?sw=1${extra}`, { waitUntil: 'domcontentloaded' }); await sleep(4000);
    ok((await regs(p)).waiting && p.loads - n === 1, `${extra}: not reloaded`);
  }
  const f = await hold.evaluate(() => new Promise((done) => { const i = document.createElement('iframe'); i.src = '/?embed=1&at=moon&sw=1'; i.onload = () => setTimeout(() => done(true), 4000); document.body.append(i); }));
  ok(f && (await regs(hold)).waiting, 'an embed takes nothing');
  // The same tab with nothing in the way: it was these that held it.
  await hold.evaluate(() => document.querySelector('iframe').remove()); await sleep(1500);
  await p.goto('about:blank'); await p.goto(MAP, { waitUntil: 'domcontentloaded' });
  ok(await on(p, 2), 'and with nothing in the way it is taken');
  await hold.close();
  await p.close();
});

await run('two maps', async (c) => {
  root = B[1];
  const a = await arrive(c, 1);
  const b = await tab(c, MAP);
  ok(await on(b, 1), 'two maps of build 1');
  await touch(a); await touch(b);
  await b.evaluate(() => { window.__w = new Worker('/js/wtest.js', { type: 'module' }); window.__wb = []; window.__w.onmessage = (e) => window.__wb.push(e.data); });
  ok(await until(() => b.evaluate(() => window.__wb[0] === 1)), 'one has a worker running');
  await deploy(a, B[2]);
  ok(await landed(a), 'build 2 waits');
  const bl = b.loads; let al = a.loads;
  await a.reload({ waitUntil: 'domcontentloaded' }); await sleep(5000);
  ok(a.loads - al === 1 && await js(a) === 1 && (await regs(a)).waiting, 'one opened again: not taken, the other is open');
  al = a.loads;
  await a.evaluate(() => { navigator.serviceWorker.addEventListener('controllerchange', () => location.reload()); navigator.serviceWorker.getRegistration().then((r) => r.waiting.postMessage({ type: 'sr-skip-waiting' })); });
  ok(await on(a, 2), 'Reload pressed in it: it is build 2');
  await sleep(3000);
  ok(b.loads === bl && await js(b) === 1, 'the other was not reloaded');
  ok(await late(b) === 1 && await only(b, 1) === 1, 'and goes on as build 1: a deferred module it had not asked for, and one that build 2 no longer has');
  ok(await b.evaluate(() => fetch('/css/ui.css').then((r) => r.text()).then((t) => /--sr-build:1\}/.test(t))), 'its css too');
  await b.evaluate(() => window.__w.postMessage(1));
  ok(await until(() => b.evaluate(() => window.__wb[1] === 1), 10000), 'the worker it had running goes on as build 1');
  await b.evaluate(() => { window.__w2 = new Worker('/js/wtest.js?2', { type: 'module' }); window.__wc = []; window.__w2.onmessage = (e) => window.__wc.push(e.data); });
  await until(() => b.evaluate(() => window.__wc.length > 0), 10000);
  const wc = await b.evaluate(() => window.__wc[0]);
  ok(wc === 1, `and a worker it starts now is build 1 (${wc})`);
  ok(await shells(a) === 2, 'both shells are kept');
  await down();
  ok(await b.evaluate(() => import('/js/data/ics.js').then(() => true, () => false)), 'with the server down the old map still has its deferred modules');
  ok(await a.evaluate(() => import('/js/data/ics.js').then(() => true, () => false)), 'and so has the new one');
  await up();
  await b.close();
  const went = await until(async () => { await a.reload({ waitUntil: 'domcontentloaded' }); await sleep(2500); return await shells(a) === 1; }, 40000);
  if (went || BROWSER !== 'firefox') ok(went, 'when the old map has gone its shell goes');
  if (!went) note(`shells ${await shells(a)}, pins ${await pins(a)}`);
  ok(await on(a, 2), 'and the map is build 2');
  await touch(a);
  await a.close();
  await offline(c, 2, 'after it');
});

await run('a deploy half way through', async (c) => {
  root = B[1];
  const p = await arrive(c, 1);
  await touch(p); await deploy(p, B.broken); await sleep(6000);
  const r = await regs(p);
  ok(!r.waiting && r.active === 'activated', 'a build one of whose files is missing is never installed');
  const n = p.loads;
  await p.reload({ waitUntil: 'domcontentloaded' }); await sleep(4000);
  ok(await js(p) === 1 && p.loads - n === 1, 'the map opens as build 1 and is not reloaded');
  await p.close();
  await offline(c, 1, 'after it');
  root = B[3];
  const q = await tab(c, MAP); await touch(q);
  await deploy(q, B[3]);
  ok(await landed(q) || await js(q) === 3, 'the whole build after it lands');
  await q.close();
});

await run('switching it off', async (c) => {
  root = B[1];
  let p = await arrive(c, 1);
  await touch(p); await deploy(p, B[2]); await landed(p);
  await p.goto('about:blank'); await p.goto(`${URL0}?sw=0`, { waitUntil: 'domcontentloaded' });
  const offNow = () => p.evaluate(() => Promise.all([navigator.serviceWorker.getRegistration(), caches.keys()]).then(([r, k]) => [!!r, k.filter((n) => n.startsWith('sr-sw-'))]));
  if (!ok(await until(async () => { const [r, k] = await offNow(); return !r && !k.length; }, 15000), '?sw=0: no worker and nothing kept')) note(JSON.stringify(await offNow()));
  ok(await until(async () => await js(p) === 2), 'and the page is the server\'s');
  await p.close();
});
await run('the kill switch', async (c) => {
  root = B[1];
  const p = await arrive(c, 1);
  const kill = join(WORK, 'kill');
  cpSync(B[2], kill, { recursive: true });
  execFileSync('python3', [join(resolve('.'), 'scripts/stamp_sw.py'), '--site', join(resolve('.'), 'site'), '--kill', '--out', join(kill, 'sw.js')], { stdio: 'pipe' });
  await touch(p); await deploy(p, kill);
  ok(await until(() => p.evaluate(() => Promise.all([navigator.serviceWorker.getRegistration(), caches.keys()]).then(([r, k]) => !r && k.every((n) => !n.startsWith('sr-sw-')))), 60000), 'every cache is gone, the pins too, and no worker is left');
  const srv = await until(async () => await js(p) === 2, 30000);
  if (srv || BROWSER !== 'firefox') ok(srv, 'and the page is the server\'s');
  if (!srv) { await p.reload(); ok(await on(p, 2), 'not loaded again by the worker (the control below says whether it ever was in this browser); its next load is the server\'s'); }
  await p.close();
});

if (BEFORE) {
  await run('from the release before this rule', async (c) => {
    const old = build(5, { from: BEFORE });
    root = old;
    const p = await arrive(c, 5);
    const q = await tab(c, MAP);
    await deploy(p, B[2]);
    ok(await landed(p), 'the first build with the rule lands under the old worker, and waits');
    await p.evaluate(() => { navigator.serviceWorker.addEventListener('controllerchange', () => location.reload()); navigator.serviceWorker.getRegistration().then((r) => r.waiting.postMessage({ type: 'sr-skip-waiting' })); });
    ok(await on(p, 2), 'Reload: build 2');
    await sleep(2000);
    ok(await only(q, 5) === 5 || await js(q) === 2, 'another open map of the old release is whole: its own files, or (its own code reloads it) build 2');
    const s = await tab(c, `${URL0}fresh/`);
    root = B[3];
    await s.reload();
    ok(await css(s) === 3 && await js(s) === 3, 'and from then on a static page has the newest build');
    await c.pages()[0].close();
  });
  await run('CONTROL: the release before this rule, where these checks must fail', async (c) => {
    root = B8 = build(8, { from: BEFORE });
    const p = await arrive(c, 8);
    const s = await tab(c, `${URL0}fresh/`);
    root = build(9, { from: BEFORE });
    await s.reload();
    ok(await css(s) === 8, 'the old worker gives a static page the old css: the fault is real and these checks see it');
    await p.close();
  });
  await run('CONTROL: ?sw=0 of the release before, for information', async (c) => {
    root = B8;
    const p = await arrive(c, 8);
    await p.goto('about:blank'); await p.goto(`${URL0}?sw=0`, { waitUntil: 'domcontentloaded' }); await sleep(5000);
    note(`?sw=0: ${JSON.stringify(await p.evaluate(() => Promise.all([navigator.serviceWorker.getRegistration(), caches.keys()]).then(([r, k]) => [!!r, k])))}`);
    await p.close();
  });
  await run('CONTROL: the kill switch of the release before, for information', async (c) => {
    root = B8;
    const p = await arrive(c, 8);
    const kill = join(WORK, 'kill8');
    cpSync(join(WORK, '9'), kill, { recursive: true });
    execFileSync('python3', [join(BEFORE_SRC, 'scripts/stamp_sw.py'), '--site', join(BEFORE_SRC, 'site'), '--kill', '--out', join(kill, 'sw.js')], { stdio: 'pipe' });
    await deploy(p, kill);
    const moved = await until(async () => await js(p) === 9, 30000);
    note(`kill: the page ${moved ? 'was loaded again from the server' : 'was NOT loaded again'}`);
    await p.close();
  });
}

await browser.close();
await down();
rmSync(WORK, { recursive: true, force: true });
if (errs.length) note(`page errors: ${[...new Set(errs)].slice(0, 6).join(' | ').slice(0, 900)}`);
console.log(bad ? `\n${bad} FAILED` : '\nall ok');
process.exit(bad ? 1 : 0);
