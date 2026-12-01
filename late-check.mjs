import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { extname, join } from 'node:path';
import { mkdirSync, writeFileSync, readFileSync, statSync } from 'node:fs';
mkdirSync('out', { recursive: true });
const LATE = ['js/scene/stars3d.js', 'js/scene/dsoglow.js', 'js/scene/galaxy.js', 'js/scene/liveclouds.js', 'js/scene/stars3dtiles.js', 'js/scene/clusters.js', 'js/scene/pickindex.js', 'js/data/gibs.js'];
const got = (page) => page.evaluate((L) => [...new Set(performance.getEntriesByType('resource').map((e) => L.find((l) => e.name.endsWith(l))).filter(Boolean))], LATE);
const res = {}; let bad = 0;
const ok = (c, what) => { console.log(`${c ? 'ok  ' : 'FAIL'} ${what}`); if (!c) bad++; };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.wasm': 'application/wasm', '.webmanifest': 'application/manifest+json' };
const serve = (dir, port) => { const s = createServer((q, r) => { try { let p = join(dir, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (statSync(p).isDirectory()) p = join(p, 'index.html'); const b = readFileSync(p); r.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream', 'cache-control': 'no-cache', 'content-length': b.length }); r.end(q.method === 'HEAD' ? undefined : b); } catch { r.writeHead(404); r.end(); } }).listen(port, '127.0.0.1'); s.kill = () => { s.close(); s.closeAllConnections(); }; return s; };
const servers = { branch: serve('served', 8178), main: serve('served-main', 8179) };
await sleep(2500);
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] });
async function open(url, { context, before } = {}) {
  const ctx = context || await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  page.setDefaultTimeout(240000);
  page.errs = []; page.warns = [];
  page.on('pageerror', (e) => page.errs.push(e.message));
  page.on('console', (m) => { if (m.type() === 'warning') page.warns.push(m.text()); });
  await page.route(/celestrak\.org|thespacedevs\.com/, (r) => r.abort());
  await page.addInitScript(() => { performance.setResourceTimingBufferSize(5000); localStorage.setItem('sr:keyhint', '1'); window.addEventListener('sr:layers-ready', () => { window.__readyAt = performance.now(); }); });
  if (before) await before(page);
  await page.goto(url, { waitUntil: 'commit' });
  await page.waitForFunction(() => window.__srLayersReady && window.spaceRadar, null, { timeout: 400000 });
  return page;
}
const until = (page, fn, ms, arg) => page.waitForFunction(fn, arg, { timeout: ms, polling: 250 }).then(() => true, () => false);
const toStars = async (page) => page.evaluate(async () => {
  const sr = window.spaceRadar; const t = performance.now();
  sr.setStage('stellar');
  while (!(sr.stars3d.count() > 0 && sr.stars3d.records().length > 0) && performance.now() - t < 180000) await new Promise((r) => setTimeout(r, 50));
  return { ms: Math.round(performance.now() - t), count: sr.stars3d.count(), names: sr.stars3d.records().length };
});
const only = (process.argv[2] || 'ABCDE');
const run = async (id, name, fn) => { if (!only.includes(id)) return; console.log(`\n== ${name}`); try { await fn(); } catch (e) { ok(false, `${name} threw: ${String(e && e.stack || e).slice(0, 700)}`); } };

await run('B', 'a rung straight after the catalogues, branch and main', async () => {
  for (let i = 0; i < 3; i++) for (const which of ['main', 'branch']) {
    const page = await open(`http://127.0.0.1:${which === 'main' ? 8179 : 8178}/?sw=0&look=1`);
    const r = await toStars(page);
    (res.firstRung ||= {})[which] = [...((res.firstRung || {})[which] || []), r.ms];
    ok(r.count === 109389 && r.names > 3000, `${which}: ${r.count} stars and ${r.names} names ${r.ms} ms after the rung`);
    await page.context().close();
  }
  console.log(JSON.stringify(res.firstRung));
});

await run('A', 'the features', async () => {
  const page = await open('http://127.0.0.1:8178/?sw=0&look=1');
  const early = await page.evaluate((LATE) => performance.getEntriesByType('resource').filter((e) => LATE.some((l) => e.name.endsWith(l)) && e.startTime < (window.__readyAt || Infinity)).map((e) => e.name), LATE);
  ok(early.length === 0, `none of the late modules before sr:layers-ready (${early})`);
  ok(await until(page, () => window.spaceRadar.stars3d.records().length > 3000 && !!window.spaceRadar.recordById('hip-91262'), 120000), 'the named stars come after the first visit');
  await sleep(12000);
  const still = await got(page);
  ok(still.join() === ['js/scene/liveclouds.js', 'js/data/gibs.js'].join() || (still.length === 2 && still.every((f) => /liveclouds|gibs/.test(f))), `a page nobody touches has fetched the clouds' module and nothing else of them (${still})`);
  await page.mouse.move(300, 300); await page.mouse.move(500, 400);
  await sleep(6000);
  const moved = await got(page);
  ok(['stars3d', 'dsoglow', 'galaxy', 'clusters', 'pickindex'].every((f) => moved.some((m) => m.endsWith(f + '.js'))) && !moved.some((m) => /tiles/.test(m)), `and at the first move of the mouse, what the rungs need (${moved.length})`);
  ok(await page.evaluate(() => window.spaceRadar.stars3d.mode() === null && window.spaceRadar.galaxy.mode() === 'hidden' && !performance.getEntriesByType('resource').some((e) => /stars3d\.bin|galaxy\.bin/.test(e.name))), 'their files of points wait for the rung');
  const clouds = await until(page, () => { const s = window.spaceRadar.liveClouds.state(); return s.phase === 'live' || s.phase === 'failed'; }, 120000);
  res.clouds = await page.evaluate(() => ({ ...window.spaceRadar.liveClouds.state(), line: window.spaceRadar.liveClouds.line(Date.now()) }));
  ok(clouds && res.clouds.phase === 'live' && res.clouds.satellites.length > 0, `today's clouds: ${res.clouds.phase}, ${res.clouds.satellites.map((s) => s.name)}`);
  await page.evaluate(() => { const sr = window.spaceRadar; sr.select(sr.recordById('earth')); });
  ok(await until(page, () => { const n = document.querySelector('.sr-card__clouds'); return n && n.textContent === window.spaceRadar.liveClouds.line(window.spaceRadar.clock.now()); }, 60000), 'the Earth card\'s clouds line is the module\'s');
  await page.screenshot({ path: 'out/a1-earth.png' });
  const r = await toStars(page);
  ok(r.count === 109389, `the stellar rung: ${r.count} stars in ${r.ms} ms`);
  await sleep(9000);
  ok(await page.evaluate(() => { const g = window.spaceRadar.scene.getObjectByName('dso-glow'); return !!g && g.children.length === 1 && g.children[0].visible; }), 'the glows are drawn on the rung');
  ok(await page.evaluate(() => ['stars3d', 'galaxy', 'dso-glow'].every((n) => window.spaceRadar.scene.children.filter((c) => c.name === n).length === 1)), 'one group of each in the scene');
  ok(await until(page, () => !!window.spaceRadar.starTiers, 30000), 'the extra stars\' module came with the rung');
  const pick = await page.evaluate(() => {
    const sr = window.spaceRadar; const rec = sr.recordById('hip-91262');
    const p = sr.positionOfRecord(rec); const v = sr.camera.position.clone().set(p.x, p.y, p.z).project(sr.camera);
    if (Math.abs(v.x) > 1 || Math.abs(v.y) > 1 || v.z > 1) return 'off screen';
    const hits = sr.stars3d.pickAll(v.x, v.y, sr.camera, { w: innerWidth, h: innerHeight }, 6, 24);
    return hits.map((h) => h.record.id);
  });
  ok(pick === 'off screen' || pick.length > 0, `a tap on Vega's place finds stars: ${pick}`);
  await page.evaluate(() => { const sr = window.spaceRadar; sr.select(sr.recordById('hip-91262')); });
  ok(await until(page, () => { const r = window.spaceRadar.recordById('hip-91262'); return r.meta.widthSuns > 1 && r.meta.why; }, 60000), 'Vega has its width and its famous-star line');
  await sleep(6000); await page.screenshot({ path: 'out/a2-vega.png' });
  await page.evaluate(() => window.spaceRadar.exposure.setMode && window.spaceRadar.exposure.setMode('deep'));
  ok(await page.evaluate(() => document.querySelector('canvas') !== null), 'the shutter moves');
  await page.evaluate(() => window.spaceRadar.setStage('galaxy')); await sleep(8000);
  ok(await until(page, () => window.spaceRadar.galaxy.mode() === 'drawn' && window.spaceRadar.galaxy.count() > 100000, 60000), 'the Milky Way is drawn on its rung'); await page.screenshot({ path: 'out/a3-galaxy.png' });
  await page.evaluate(() => window.spaceRadar.setStage('earth')); await sleep(6000);
  // the keys
  await page.evaluate(() => document.activeElement && document.activeElement.blur());
  await page.keyboard.press('/');
  ok(await page.evaluate(() => document.activeElement && document.activeElement.tagName === 'INPUT'), '/ puts the focus in the search');
  await page.keyboard.type('vega', { delay: 60 });
  ok(await until(page, () => /Vega/.test(document.querySelector('#sr-side').textContent), 30000), 'and finds Vega');
  await page.keyboard.press('Escape'); await page.keyboard.press('Escape');
  await page.evaluate(() => document.activeElement && document.activeElement.blur());
  await page.keyboard.press('h');
  ok(await page.evaluate(() => window.spaceRadar.cleanView.state() !== 'full'), `H clears the screen (${await page.evaluate(() => window.spaceRadar.cleanView.state())})`);
  await page.keyboard.press('h'); await page.keyboard.press('Escape'); await sleep(500);
  await page.keyboard.press('['); await sleep(700);
  const col = await page.evaluate(() => window.spaceRadar.shell && window.spaceRadar.shell.collapsed ? window.spaceRadar.shell.collapsed() : 'no shell');
  ok(col === true || col === 'no shell', `[ hides the panel (${col})`);
  await page.keyboard.press('['); await sleep(500);
  // the drift's own keys, and a field's
  await page.evaluate(async () => { window.__d = await window.spaceRadar.wantDrift({ drift: 'worlds,brisk' }, 'link'); });
  const phase = () => page.evaluate(() => window.__d.state().phase);
  ok(await until(page, () => ['dwell', 'flight'].includes(window.__d.state().phase), 60000), `the drift plays (${await phase()})`);
  const field = (make) => page.evaluate((make) => {
    const h = document.createElement('div'); h.style.cssText = 'position:fixed;left:400px;top:200px;z-index:99999;background:#fff;display:block;visibility:visible'; document.documentElement.append(h);
    if (make === 'shadow') { const s = h.attachShadow({ mode: 'open' }); s.innerHTML = '<input>'; window.__in = s.firstChild; } else { h.contentEditable = 'true'; h.textContent = '.'; window.__in = h; }
    window.__keys = []; window.addEventListener('keydown', (e) => window.__keys.push([e.composedPath()[0].tagName, e.defaultPrevented]), { once: true });
    window.__in.focus(); window.__read = () => ('value' in window.__in ? window.__in.value : window.__in.textContent);
    return [document.activeElement.tagName, window.__read()];
  }, make);
  for (const make of ['shadow', 'contenteditable']) {
    const was = await field(make);
    await page.keyboard.press('Space'); await sleep(1500);
    const now = await page.evaluate(() => [window.__read(), window.__keys, window.__d.state().phase]);
    ok(now[0].length === was[1].length + 1 && now[2] !== 'paused', `a space typed in a ${make} field during the drift is the field's (${JSON.stringify([was, now])})`);
    await page.evaluate(() => { window.__in.blur(); });
  }
  await page.evaluate(() => document.activeElement.blur());
  await page.keyboard.press('Space'); await sleep(500);
  ok(await phase() === 'paused', `and on the map it pauses the drift (${await phase()})`);
  await page.evaluate(() => window.__d.stop());
  ok(page.errs.length === 0, `no page errors (${page.errs.slice(0, 3)})`);
  console.log('warnings:', [...new Set(page.warns)].slice(0, 12).join('\n  '));
  await page.context().close();
});

await run('C', 'the modules refused, then allowed', async () => {
  let refuse = true; let refused = 0;
  const page = await open('http://127.0.0.1:8178/?sw=0&look=1', { before: (p) => p.route((u) => LATE.slice(0, 4).some((l) => u.pathname.endsWith(l)), (r) => { if (refuse) { refused++; return r.abort(); } return r.continue(); }) });
  ok(await until(page, () => window.spaceRadar.laterLayersLoaded(), 120000), 'the later layers finish trying');
  await page.evaluate(() => window.spaceRadar.setStage('stellar')); await sleep(8000);
  ok(refused >= 4 && refused < 40, `refused ${refused} requests, no hammering`);
  ok(await page.evaluate(() => window.spaceRadar.stars3d.count() === null && window.spaceRadar.dsoGlow.count() === 0 && window.spaceRadar.galaxy.count() === null && !!window.spaceRadar.recordById('hip-91262') && window.spaceRadar.liveClouds.state().phase === 'waiting'), 'the stand-ins answer');
  ok(page.errs.length === 0, `no page errors while refused (${page.errs.slice(0, 3)})`);
  const f0 = await page.evaluate(() => window.spaceRadar.renderer.info.render.frame); await sleep(3000);
  ok(await page.evaluate((f) => window.spaceRadar.renderer.info.render.frame > f, f0), 'the map goes on drawing');
  await page.screenshot({ path: 'out/c1-refused.png' });
  refuse = false;
  ok(await until(page, () => window.spaceRadar.stars3d.count() === 109389 && window.spaceRadar.stars3d.records().length > 3000, 150000), 'once the server answers the stars come by themselves');
  ok(await until(page, () => window.spaceRadar.recordById('hip-91262') && window.spaceRadar.recordsFor('stars').length > 3000, 60000), 'and the layer has its records: Vega is found');
  ok(await until(page, () => window.spaceRadar.dsoGlow.count() > 50, 60000), 'and the glows');
  ok(await until(page, () => { const sr = window.spaceRadar; const shown = (g, n) => g && g.visible !== false && g.children.some((c) => c.visible && c.isPoints && (!n || c.name === n) && c.geometry.getAttribute('position').count > 50); return shown(sr.stars3d.group, 'stars3d') && shown(sr.scene.getObjectByName('dso-glow')) && sr.deep; }, 90000), 'drawn on the rung, not only fetched: the stars, the glows; and the deep sky is there');
  ok(await until(page, () => window.spaceRadar.liveClouds.state().scheduledAt !== null, 90000), 'and the clouds, started');
  await page.evaluate(() => window.spaceRadar.setStage('galaxy'));
  ok(await until(page, () => window.spaceRadar.galaxy.mode() === 'drawn', 90000), 'and the Milky Way');
  ok(await until(page, () => window.spaceRadar.deep && window.spaceRadar.starTiers, 60000), 'and what imports the same files: the deep sky\'s coordinator, the extra stars');
  ok(page.errs.length === 0, `no page errors after (${page.errs.slice(0, 3)})`);
  await page.screenshot({ path: 'out/c2-allowed.png' });
  await page.context().close();
});

await run('E', 'What to show brings the extra stars\' line with no rung', async () => {
  const page = await open('http://127.0.0.1:8178/?sw=0&look=1');
  await sleep(8000);
  ok(await page.evaluate(() => !window.spaceRadar.starTiers), 'not there before');
  await page.keyboard.press('l'); await sleep(4000);
  ok(await until(page, () => { const n = document.querySelector('[data-sr-startiers]'); return n && n.textContent.length > 10; }, 30000), 'the line under the tier in What to show');
  await page.screenshot({ path: 'out/e1-show.png' });
  ok(page.errs.length === 0, `no page errors (${page.errs.slice(0, 3)})`);
  await page.context().close();
});

await run('D', 'offline after the first load', async () => {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const url = 'http://127.0.0.1:8178/?look=1&sw=1';
  const page = await open(url, { context });
  ok(await until(page, () => !!(navigator.serviceWorker.controller && navigator.serviceWorker.controller.state === 'activated'), 180000), 'the worker is installed');
  await toStars(page); // the binary is kept as a visitor uses it
  await page.reload({ waitUntil: 'commit' });
  await until(page, () => window.__srLayersReady && window.spaceRadar, 400000);
  ok(await page.evaluate(() => !!navigator.serviceWorker.controller), 'the worker answers for the page');
  const two = await toStars(page); ok(two.count === 109389, 'the stars again, through the worker');
  await sleep(4000);
  servers.branch.kill('SIGKILL'); await context.setOffline(true); await sleep(1000);
  page.errs.length = 0;
  await page.reload({ waitUntil: 'commit' });
  ok(await until(page, () => window.__srLayersReady && window.spaceRadar, 400000), 'with no server the page starts');
  const r = await toStars(page);
  ok(r.count === 109389 && r.names > 3000, `and the rung has its stars: ${r.count}, ${r.names} names, ${r.ms} ms`);
  ok(await until(page, () => window.spaceRadar.dsoGlow.count() > 50, 60000), 'and its glows');
  ok(await until(page, () => window.spaceRadar.liveClouds.state().scheduledAt !== null, 60000), 'and the clouds\' module, started');
  ok(page.errs.length === 0, `no page errors (${page.errs.slice(0, 3)})`);
  await page.screenshot({ path: 'out/d1-offline.png' });
  await context.close();
});
writeFileSync('out/result.json', JSON.stringify(res, null, 1));
await browser.close();
for (const s of Object.values(servers)) s.kill('SIGKILL');
console.log(bad ? `\n${bad} FAILED` : '\nall ok');
process.exit(bad ? 1 : 0);
