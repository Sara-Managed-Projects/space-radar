// node platform/guide/tests/arrive.mjs --out DIR [--live] [--only home,blog]   the arrival on the LIVE sites with a slowed processor (6x):
// its rectangle every 100 ms from the first script on the page. It fails if it is ever to be seen, or reached by the keyboard, outside
// its way in or its corner. Cases: 1280 and 375, slowed; frames held back for good; a hidden tab.
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i > 0 ? process.argv[i + 1] : d; };
const OUT = arg('out', 'pictures'); const LIVE = process.argv.includes('--live'); const ONLY = arg('only', '').split(',').filter(Boolean);
const DIST = process.env.DIST || join(dirname(fileURLToPath(import.meta.url)), '../../dist/v1'); const INDEX = arg('index', '');
mkdirSync(OUT, { recursive: true });
const PORT = 9500 + Math.floor(Math.random() * 300); const prof = mkdtempSync(join(tmpdir(), 'srg-'));
const chrome = spawn(process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [...(process.env.CI ? ['--no-sandbox'] : []), '--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${prof}`, '--no-first-run', '--hide-scrollbars', '--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding', 'about:blank'], { stdio: 'ignore' });
console.log(`chrome pid ${chrome.pid}`);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let bad = 0; const check = (ok, what) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`); if (!ok) bad++; };
const J = async (p) => { for (let i = 0; i < 100; i++) { try { return await (await fetch(`http://127.0.0.1:${PORT}${p}`)).json(); } catch { await sleep(400); } } throw new Error('no chrome'); };
const ws = new WebSocket((await J('/json/version')).webSocketDebuggerUrl); await new Promise((r) => { ws.onopen = r; });
let n = 0; const wait = new Map(); const on = [];
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id) { const w = wait.get(d.id); wait.delete(d.id); if (w) (d.error ? w[1](new Error(d.error.message)) : w[0](d.result)); } else on.forEach((f) => f(d)); };
const send = (method, params = {}, sessionId) => new Promise((a, b) => { n++; const k = n; wait.set(k, [a, b]); setTimeout(() => { if (wait.delete(k)) b(new Error(`${method} timed out`)); }, 90000).unref(); ws.send(JSON.stringify({ id: n, method, params, sessionId })); });
const TYPE = { js: 'text/javascript', css: 'text/css', json: 'application/json' };
const W = 'https://www.spaceradar.ai/';
const PAGES = [['home', W], ['homeat', `${W}#at=earth`], ['homehe', `${W}?lang=he`], ['comets', `${W}comets/`], ['cometshe', `${W}he/comets/`], ['blog', 'https://blog.spaceradar.ai/'], ['games', 'https://games.spaceradar.ai/'], ['lab', `${W}lab/two-tides-not-one/index.html`]];
// what a person could see: the button drawn, with its place. Written before any page script runs.
const WATCH = `(()=>{const t0=window.__t0=performance.now(),S=window.__see=[];setInterval(()=>{const h=document.querySelector('[data-sr-buddy]');if(!h){S.push([performance.now()-t0|0,0]);return}const b=h.shadowRoot.querySelector('.b'),c=getComputedStyle(b),r=b.getBoundingClientRect();const seen=!b.hidden&&c.visibility==='visible'&&c.display!=='none'&&getComputedStyle(h).display!=='none'&&getComputedStyle(h).visibility==='visible'&&r.width>0;const keys=!b.hidden&&c.visibility==='visible'&&c.display!=='none';let over='';if(seen){for(const e of document.querySelectorAll('#sr-side button,#sr-side [role=tab],#sr-side input,#sr-time button,#sr-time input,.sr-top button,.sr-top input,#sr-rail button,.sr-search')){if(!e.checkVisibility({visibilityProperty:true,opacityProperty:true}))continue;const q=e.getBoundingClientRect();if(q.width>1&&q.height>1&&q.left<r.right-3&&q.right>r.left+3&&q.top<r.bottom-3&&q.bottom>r.top+3&&q.top<innerHeight){over=(e.id||e.className||e.tagName)+' '+(e.textContent||'').trim().slice(0,16)+' '+[q.left|0,q.top|0,q.width|0,q.height|0];break}}}const s=h.shadowRoot.querySelector('.s'),sc=getComputedStyle(s),sr=s.getBoundingClientRect();const bub=!s.hidden&&sc.display!=='none'&&sc.visibility==='visible'&&sr.width>1;if(bub){const lt=s.querySelector('b').textContent.trim(),g=s.querySelector('i').textContent.trim();(window.__bub=window.__bub||[]).push([performance.now()-t0|0,lt.length,g.length,sr.width|0,s.querySelector('.m').offsetWidth|0])}S.push([performance.now()-t0|0,seen?1:0,r.left|0,r.top|0,keys?1:0,over])},100)})()`;
async function one(name, url, w, h, mode) {
  const tag = `${name} ${w} ${mode}`, rtl = name.endsWith('he'), mobile = w < 640;
  const { browserContextId } = await send('Target.createBrowserContext'); const { targetId } = await send('Target.createTarget', { url: 'about:blank', browserContextId, width: w, height: h }); const { sessionId: s } = await send('Target.attachToTarget', { targetId, flatten: true });
  const hear = (d) => { if (d.sessionId !== s || d.method !== 'Fetch.requestPaused') return; const f = new URL(d.params.request.url).pathname.replace('/v1/', ''), file = join(DIST, f); if (existsSync(file) && !f.includes('..')) send('Fetch.fulfillRequest', { requestId: d.params.requestId, responseCode: 200, responseHeaders: [{ name: 'content-type', value: TYPE[f.split('.').pop()] || 'text/plain' }, { name: 'access-control-allow-origin', value: '*' }], body: readFileSync(file).toString('base64') }, s).catch(() => {}); else send('Fetch.continueRequest', { requestId: d.params.requestId }, s).catch(() => {}); }; on.push(hear);
  await send('Page.enable', {}, s); await send('Runtime.enable', {}, s); await send('Network.enable', {}, s); await send('Network.setBypassServiceWorker', { bypass: true }, s);
  if (!LIVE) await send('Fetch.enable', { patterns: [{ urlPattern: 'https://account.spaceradar.ai/v1/*.js' }] }, s);
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile }, s);
  if (mode === 'slow') await send('Emulation.setCPUThrottlingRate', { rate: 6 }, s);
  const pre = { slow: '', flick: '', stuck: `{const r=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=(f)=>/guide\\./.test(String(new Error().stack))?1:r(f)};`, hidden: "Object.defineProperty(Document.prototype,'hidden',{get:()=>true,configurable:true});" }[mode];
  await send('Page.addScriptToEvaluateOnNewDocument', { source: `${pre}${WATCH};document.cookie='sr_consent=v1.00.'+Math.floor(Date.now()/1000)+'; path=/; domain=.spaceradar.ai; secure'` }, s);
  const ev = async (e) => (await send('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true }, s)).result?.value;
  await send('Page.navigate', { url }, s);
  if (mode === 'flick') { // a person who never stops scrolling: no greeting while the page moves, and one when it stops
    for (let i = 0; i < 90 && !(await ev('(window.__see||[]).some(x=>x[1])')); i++) await sleep(300);
    // "while the page moves" is while it really moves: a page can be too short to go where it is sent, and then it stands still
    await ev("window.__mv=[];window.__bub=[];new Promise(r=>{let k=0,y=scrollY;const i=setInterval(()=>{scrollTo(0,400+200*Math.sin(k/6));if(scrollY!==y){y=scrollY;window.__mv.push(performance.now()-window.__t0)}if(++k>250){clearInterval(i);r()}},100)})"); const during = await ev('window.__bub.filter(b=>window.__mv.some(m=>b[0]>=m&&b[0]-m<800)).length');
    // where it stops there may be no room for a bubble: then it rests a while at other places down the page, and greets at the first with room
    const rests = [['stop', await ev('scrollY|0'), await ev('window.__bub.length')]]; await sleep(5000); rests[0][2] = await ev('window.__bub.length');
    for (const y of [320, 640, 960, 1280]) { if (await ev('window.__bub.length')) break; await ev(`scrollTo(0,${y})`); await sleep(5000); rests.push(['rest', y, await ev('window.__bub.length')]); }
    console.log(`     ${tag}: rests ${JSON.stringify(rests)}`); await sleep(8000);
    const b = (await ev('window.__bub')) || [], runs = []; for (const x of b) { const l = runs.at(-1); if (l && x[0] - l[1] < 350) l[1] = x[0]; else runs.push([x[0], x[0]]); }
    check(during === 0, `${tag}: no greeting while the page moves (${during} samples)`); check(runs.length <= 1 && (!runs.length || runs[0][1] - runs[0][0] > 2500), /* 5 s on a phone, sooner gone if text comes under it */ `${tag}: at most one whole greeting when it stops, never a broken one (${JSON.stringify(runs)})`);
    on.splice(on.indexOf(hear), 1); await send('Target.disposeBrowserContext', { browserContextId }); return;
  }
  let seenAt = 0; for (let i = 0; i < 160; i++) { await sleep(1000); const n = await ev('(window.__see||[]).findIndex(x=>x[1])').catch(() => -1); if (n >= 0 && !seenAt) seenAt = i; if (seenAt && i === seenAt + 12 && !name.startsWith('home') && !(await ev('(window.__bub||[]).length'))) await ev('window.__scr=window.__scr||(window.__see.at(-1)||[0])[0];scrollBy(0,320)'); if (seenAt && i === seenAt + 20 && !name.startsWith('home') && !(await ev('(window.__bub||[]).length'))) await ev('window.__scr=window.__scr||(window.__see.at(-1)||[0])[0];scrollBy(0,320)'); if (seenAt && i > seenAt + (name.startsWith('home') ? 62 : 34)) break; if (!seenAt && mobile && !name.startsWith('home') && mode !== 'hidden' && i % 12 === 11) await ev('scrollBy(0,320)'); /* narrow: a page with no free place at its top, as a reader would */ if (seenAt && i > seenAt + (name.startsWith('home') ? 40 : 14) && (await ev('(window.__bub||[]).length')) > 50) break; }
  const all = (await ev('window.__see')) || []; const seen = all.filter((x) => x[1]); const size = mobile ? 68 : 104;
  if (mode === 'hidden') check(!seen.some(([, , x, y]) => x < 1 && y < 1) && all.every((x) => !x[4] || x[2] > 1 || x[3] > 1), `${tag}: never at the corner it was born in (${all.length} samples, ${seen.length} seen)`);
  else check(seen.length > 10, `${tag}: it came (${all.length} samples, seen in ${seen.length})`);
  // the corner is the last place (on the map it may have moved since, when a card or a sheet came up: those places count too); the way in is the half of the window on that side, below the arc's top
  // narrow, on a page of text, it may end waiting beyond the edge for a free place: then its corner is the last place it stood on the screen
  const waits = mobile && !name.startsWith('home'), inWin = (x) => x[2] > -size + 30 && x[2] < w - 30;
  const lastSeen = (waits && seen.filter(inWin).at(-1)) || seen[seen.length - 1];
  const [, , cx, cy] = lastSeen || [0, 0, 0, 0]; const top = cy - (mobile ? 190 : 300), side = mobile ? 130 : 300;
  // scrolled by this test: until then it is judged by the corner it had then; after, by the higher of the two (it may go from one to the other)
  const scr = (await ev('window.__scr||0')) || Infinity, was = seen.filter((x) => x[0] <= scr).at(-1) || seen.at(-1) || [0, 0, cx, cy];
  const off = seen.filter(([at, , x, y]) => { const bx = at <= scr ? was[2] : cx, by = at <= scr ? was[3] - (cy - top) : Math.min(top, was[3] - (cy - top)); if (waits && Math.abs(x - cx) <= 3) return false; /* narrow, on a page of text: any height on its edge where nothing is to read */ return (rtl ? x > bx + side : x < bx - side) || y < by || y > h; });
  check(!off.length, `${tag}: never seen outside its way in or its corner (${JSON.stringify(off.slice(0, 4))}; corner ${cx},${cy})`);
  if (mode !== 'hidden') check(rtl ? cx < w / 2 : cx + size > w / 2, `${tag}: its corner is at the end edge`);
  const on1 = seen.filter((x) => x[5] && !(mode === 'stuck' && x[0] < 0)); check(!on1.length, `${tag}: never over a tab, the time bar's buttons or the search row (${on1.length} of ${seen.length}: ${JSON.stringify(on1.slice(0, 3))})`);
  if (name.startsWith('home')) { const n = await ev("document.querySelectorAll('#sr-side button,#sr-time button,.sr-search').length"); check(n > 3, `${tag}: the map's controls are known to this test (${n})`); const spots = [...new Set(seen.filter((x) => x[0] > seen[seen.length - 1][0] - 4000).map((x) => `${x[2]},${x[3]}`))]; check(spots.length <= 3, `${tag}: it stays where it landed (${spots.join(' ')})`); }
  const bub = (await ev('window.__bub')) || []; const none = bub.filter((x) => !x[1]); check(!none.length, `${tag}: a visible bubble always has words (${bub.length} samples; ${JSON.stringify(none.slice(0, 3))})`);
  if (bub.length > 45) check(bub.slice(40).some((x) => x[1] === x[2]), `${tag}: and its line is completed (${JSON.stringify(bub[40])})`);
  // narrow, on a page of text, it greets only where the greeting covers no text (phone.mjs holds that): it may not greet at all
  if (mode !== 'hidden' && !(mobile && !name.startsWith('home'))) check(bub.length > 10, `${tag}: it greets once (${bub.length}${bub.length ? `, at ${bub[0][0]} ms` : ''})`);
  if (waits && seen.length && !inWin(seen[seen.length - 1])) console.log(`     ${tag}: ends waiting beyond the edge for a place with no text`);
  else if (mode !== 'hidden') { const [, , lx] = seen[seen.length - 1] || [0, 0, -999]; check(lx > -size + 30 && lx < w - 30, `${tag}: it is not left outside the window (${lx})`); }
  const early = all.filter((x) => x[4] && !x[1]); check(!early.length, `${tag}: never in the tab order before it is seen (${JSON.stringify(early.slice(0, 3))})`);
  if (seen.length) { const f = seen[0]; console.log(`     ${tag}: first seen at ${f[0]} ms at ${f[2]},${f[3]}`); }
  if (mode === 'stuck') check(new Set(seen.map((x) => `${x[2]},${x[3]}`)).size <= 2, `${tag}: no frame, so straight to its corner`);
  const r = await send('Page.captureScreenshot', { format: 'jpeg', quality: 80 }, s).catch(() => null); if (r) writeFileSync(join(OUT, `arrive-${tag.replace(/ /g, '-')}.jpg`), Buffer.from(r.data, 'base64'));
  on.splice(on.indexOf(hear), 1); await send('Target.disposeBrowserContext', { browserContextId });
}
try { for (const [name, url] of PAGES) { if (ONLY.length && !ONLY.includes(name)) continue; for (const [w, h] of [[1280, 800], [375, 812], ...(/^comets/.test(name) ? [[1024, 768]] : [])]) for (const mode of ['slow', 'stuck', 'hidden', ...(w === 375 && !name.startsWith('home') ? ['flick'] : [])]) { try { await one(name, url, w, h, mode); } catch (e) { check(false, `${name} ${w} ${mode}: ${e.message}`); } } } } finally { process.kill(chrome.pid); await sleep(800); rmSync(prof, { recursive: true, force: true }); }
console.log(bad ? `${bad} failed` : 'all ok'); process.exit(bad ? 1 : 0);
