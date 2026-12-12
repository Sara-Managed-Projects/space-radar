// Evaluate a script inside a page in a REAL headless Chrome, with nothing installed: Node 22 ships a
// WebSocket client and Chrome ships the DevTools protocol.
//
//   node tools/cdp.mjs <url> <script.js> [--width=1280] [--height=800]      CDP_TRACE=1 for steps
//
// The script body runs inside an async function in the page; `return` a JSON-able value and it is
// printed. CI has Playwright (scripts/check-drawn.mjs); this is for a machine that does not.
//
// WHY IT EXISTS. The Claude desktop app's browser pane gives a hidden page ZERO animation frames --
// measured 0 frames in 4 s -- and loses the WebGL context, so nothing the app draws per frame, hero
// models above all, can be observed there. Headless Chrome with SwiftShader is slow (3 fps at a
// small viewport) but it is a real GL context, and every pixel number in the 2026-09-17 reviews
// came from here.
//
// THE RECIPE IS THE ONLY ONE OF FIVE THAT WORKED, and each failure was silent:
//   - Page.navigate on a freshly created target and then evaluate: fine ONLY once the target was
//     made at about:blank first (below). Made at the url directly, evaluate ran in the old
//     about:blank context and answered every question about the wrong document.
//   - /json/new?<url> opened about:blank whatever was passed.
//   - attaching to the page /json/list showed at the right url: its one context had origin "://".
// And three that looked like hangs and were not:
//   - node never exits while the WebSocket is open, and a piped stdout is block-buffered, so the
//     result sat unflushed -- hence the explicit exit in `finally`;
//   - python3 -m http.server is single threaded and the app asks for ~87 files (tools/serve.py);
//   - Chrome updating itself mid-session took 14 s to open the port, so the wait is 60 s.
//
// BUDGET YOUR BOOTS. Each boot of the app pulls the live catalogues. About fifteen in an hour got
// this machine a 403 from CelesTrak on 2026-09-17, which then looks exactly like an empty layer.
import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync, mkdtempSync, mkdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [url, scriptPath] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
if (!url || !scriptPath) { console.error('usage: node tools/cdp.mjs <url> <script.js> [--width=] [--height=] [--mobile] [--autoplay] [--shot=] [--shot-dir=] [--reduced-motion] [--forced-colors] [--cpuprofile=] [--block=host,...] [--bytes=] [--net=4g|3g|slow4g] [--cpu=4] [--timezone=IANA] [--profile=dir] [--only-local] [--gl=gpu] [--save-data] [--not-automated] [--init=file.js]'); process.exit(2); }
const arg = (n, d) => { const h = process.argv.find((a) => a.startsWith('--' + n + '=')); return h ? h.slice(n.length + 3) : d; };
const W = Number(arg('width', '1280'));
const H = Number(arg('height', '800'));
const PORT = Number(arg('port', String(9300 + Math.floor(Math.random() * 600))));
// --mobile: a phone, properly -- device pixel ratio, touch points and a phone user agent, not
// just a narrow window. The CSS is keyed on width, but `hover: none` and `pointer: coarse` are
// not, and the app asks about touch.
const MOBILE = process.argv.includes('--mobile');
// --shot=out.png: a PNG of the page after the script has run, WebGL canvas included.
const SHOT = arg('shot', '');
// --cpuprofile=out.json: a CPU profile of the page while the script runs, plus a self-time
// summary on stderr. What blocks the main thread is JavaScript, so this is meaningful even
// though headless renders in software.
const CPUPROFILE = arg('cpuprofile', '');
const DPR = Number(arg('dpr', MOBILE ? '3' : '1'));
// --block=celestrak.org[,other.host]: refuse those requests inside the page. Every boot of the app
// asks CelesTrak for five files, CelesTrak allows each file once per IP per two hours, and a day of
// headless measurement ends in its hard 403 (2026-09-17 and again 2026-09-22). Blocking it here
// means a probe that is not ABOUT live data does not spend the budget the next real visit needs --
// the app then behaves exactly as it does when CelesTrak says no, which is itself worth testing.
const BLOCK = arg('block', '').split(',').map((h) => h.trim()).filter(Boolean);
// --reduced-motion: the page sees `prefers-reduced-motion: reduce`, set by the protocol before the
// app boots, so every matchMedia read the app makes agrees -- a probe that overrides matchMedia
// itself reaches only the reads made after it ran.
const REDUCED = process.argv.includes('--reduced-motion');
// --forced-colors: the page sees `forced-colors: active` (Windows high contrast), set the same way, so a
// probe can check what keyboard focus and a border look like when the browser replaces author colours.
const FORCED_COLORS = process.argv.includes('--forced-colors');
// --save-data: navigator.connection.saveData is true from the first script on (as the browser's Lite mode says it)
const SAVE_DATA = process.argv.includes('--save-data');
// --not-automated: navigator.webdriver reads false, so first-visit UI that skips automated browsers (ui/welcome.js) shows
const NOT_AUTOMATED = process.argv.includes('--not-automated');
// --init=file.js: a script of ours that runs before the page's own (marks, observers)
const INIT = (process.argv.find((a) => a.startsWith('--init=')) || '').slice(7);
// --shot-dir=dir: the page may call `await window.cdpShot('name')` mid-script and a PNG of that
// moment lands at dir/name.png. Added for spec 0034 (2026-09-23): the veil is 350 ms of black, and
// the one --shot taken after the script returns cannot be aimed inside it. The promise resolves
// once the picture is written, so a probe can take a frame and read its own clock around it.
//
// A screenshot waits for a frame of its own, which in software rendering is seconds: a 700 ms veil
// is over before it lands. So the same directory also takes a SCREENCAST: `await
// window.cdpCast('start', 'name')` ... `await window.cdpCast('stop')` writes every frame the
// compositor produced in between as name-<n>-<epoch ms>.png -- the frames a visitor would have
// seen, stamped, to line up with Date.now() read in the page.
const SHOT_DIR = arg('shot-dir', '');
// The folder is made here: writing into one that did not exist threw inside the binding's handler,
// `cdpShot` never resolved and the run died at its cap with no output (internal #454, one run lost).
if (SHOT_DIR) mkdirSync(SHOT_DIR, { recursive: true });
// --bytes=out.json: every request the page made, as `{url, status, bytes}` with `bytes` the
// protocol's encodedDataLength (what crossed the wire, headers included, compressed if the server
// compressed). Added for spec 0044 (2026-09-28): `node tests/test_first_visit_bytes.mjs
// --from=out.json` sums it with the same rules CI applies, so the live site and a local server can
// be measured the way screens.yml measures the CI server.
// Each row also has `at`, the wall clock (ms) the request started, and `after: true` when that is
// past `window.__srFirstVisitOver` -- the mark js/main.js writes when the first of its
// after-the-first-visit timers fires (internal #415 item 3). The test leaves those rows out, so a
// probe may go on to walk the app after the boot it measures, and a slow machine cannot push the
// warm-up into the number.
const BYTES = arg('bytes', '');
const requests = new Map();
// --net=4g|3g: a known connection. Headless Chrome's network-quality estimate at boot is whatever it
// has not measured yet, and on 2026-09-28 it told the app `navigator.connection` was slow: every
// probe so far ran the app in data-saver without saying so (heavy layers deferred, and since the
// device tiers, the phone's 2k maps on a desktop). DevTools throttling sets the estimate, so the
// app reads 4g (or 3g) from its first line. 4g is 100 Mbit/s at 10 ms, so it slows nothing here.
const NET = arg('net', '');
// b200-f4-cards: begin (forge #170: a mid-range phone, slowed as Lighthouse's mobile profile slows it)
// --net=slow4g: Lighthouse's "Slow 4G" (150 ms round trip, 1.6 Mbit/s down, 750 kbit/s up), the connection its mobile
// score is measured on. --cpu=4: the page's main thread four times slower (Emulation.setCPUThrottlingRate), Lighthouse's
// stand-in for a mid-range Android phone on a laptop's CPU. Both are DevTools emulation, not a phone: a number they give
// is "on this machine, slowed", and docs/FIRST_LOAD.md says so wherever one is quoted.
const CPU = Number(arg('cpu', '0'));
// b200-f4-cards: end
// --timezone=America/Chicago: the page's clock and Intl answer as if the device were there, set
// before the app boots (spec 0051: the Tonight card guesses a place from the time zone, and its
// acceptance screenshots are taken from Chicago without leaving this machine's own zone).
const TIMEZONE = arg('timezone', '');
// --autoplay: let an AudioContext run without a user gesture. A click() from the probe is not one,
// so without this the app's sound is "on" over a suspended context: every fetch can be watched,
// but no clip is decoded into sound that plays, nothing ducks and no playhead moves (spec 0069's
// probe). Still muted: nothing is heard.
const AUTOPLAY = process.argv.includes('--autoplay');
const trace = (m) => { if (process.env.CDP_TRACE) process.stderr.write('[cdp] ' + m + '\n'); };

// --profile=dir: keep the browser's profile in `dir` and leave it there, so a second run is a
// SECOND VISIT: the same caches, storage and service worker. Without it every run is a first visit
// in a profile that is deleted afterwards. Added 2026-10-05 for the offline proof (site/sw.js):
// run once with the server up, stop the server, run again against the same profile.
// --gl=gpu: the machine's own GPU instead of SwiftShader (tools/render-trip.mjs does the same). On a
// laptop a step that takes 30 s in software takes two, and anything timed (a six-second toast, a
// veil) behaves as it does for a visitor. The default stays software: CI has no GPU, and every
// pixel number in the reviews was measured there.
const GL = arg('gl', 'swiftshader');
const PROFILE = arg('profile', '');
// --only-local: no name but localhost resolves, for the page AND for its service worker (--block
// is set on the page's session and a worker's fetches are not in it). The app then has no internet
// at all, whatever host it asks.
const ONLY_LOCAL = process.argv.includes('--only-local');
// --host-rules='MAP x.spaceradar.ai 127.0.0.1': a test name for a local proxy, so a host check sees a spaceradar.ai page
const HOST_RULES = arg('host-rules', '');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const profile = PROFILE || mkdtempSync(join(tmpdir(), 'cdp-'));
const chrome = spawn(CHROME, [
  '--headless=new', '--remote-debugging-port=' + PORT, '--user-data-dir=' + profile,
  // An automated browser says so (navigator.webdriver), as CI's Playwright does: the app then
  // skips what is for a person's first visit (the opening shot, the welcome), and a probe meets
  // the settled home. A probe that wants the opening calls ctx.opening.play().
  '--enable-automation',
  '--window-size=' + W + ',' + H, '--hide-scrollbars', '--mute-audio',
  // No GPU in headless: SwiftShader is a software GL that still runs the real three.js pipeline.
  ...(GL === 'gpu' ? ['--ignore-gpu-blocklist'] : ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']),
  '--disable-background-timer-throttling', '--disable-renderer-backgrounding',
  '--disable-backgrounding-occluded-windows', '--no-first-run', '--no-default-browser-check',
  ...(AUTOPLAY ? ['--autoplay-policy=no-user-gesture-required'] : []),
  ...(HOST_RULES ? [`--host-resolver-rules=${HOST_RULES}`] : []),
  ...(ONLY_LOCAL ? ['--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE localhost, EXCLUDE 127.0.0.1'] : []),
  'about:blank',
], { stdio: ['ignore', 'ignore', 'pipe'] });
let chromeErr = '';
chrome.stderr.on('data', (d) => { chromeErr += d; });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function version() {
  for (let i = 0; i < 600; i++) {
    try { const r = await fetch('http://127.0.0.1:' + PORT + '/json/version'); if (r.ok) return r.json(); } catch {}
    await sleep(100);
  }
  throw new Error('chrome never opened the debugging port\n' + chromeErr.slice(-800));
}

let id = 0;
const pending = new Map();
// A socket that has closed answers nothing: WebSocket.send on it is silently dropped, so a call
// made after Chrome died waited forever (card 406d65bf, 2026-10-29). It is refused instead, and
// every call still waiting when the socket closes is rejected with the reason (ws.onclose below).
let closedWhy = '';
function send(ws, method, params, sessionId) {
  if (closedWhy) return Promise.reject(new Error(method + ': ' + closedWhy));
  const msgId = ++id;
  const msg = { id: msgId, method, params: params || {} };
  if (sessionId) msg.sessionId = sessionId;
  ws.send(JSON.stringify(msg));
  return new Promise((res, rej) => pending.set(msgId, { res, rej }));
}
function rejectPending(why) {
  closedWhy = closedWhy || why;
  for (const { rej } of pending.values()) rej(new Error(closedWhy));
  pending.clear();
}

try {
  trace('launching');
  const v = await version();
  trace('port open');
  const ws = new WebSocket(v.webSocketDebuggerUrl);
  await new Promise((r, j) => { ws.onopen = r; ws.onerror = (e) => j(new Error('ws: ' + (e.message || 'failed'))); });
  const logs = [];
  let shotQueue = Promise.resolve();
  let cast = null;
  const sessionIdRef = { id: null };
  ws.onclose = (e) => rejectPending('chrome closed the debugging connection (code ' + e.code + ')' + (chrome.exitCode !== null || chrome.signalCode ? ', chrome exited ' + (chrome.signalCode || chrome.exitCode) : ''));
  chrome.on('exit', (code, signal) => rejectPending('chrome exited ' + (signal || code)));
  // A binding's step that failed used to be logged and nothing more: `__cdpShotDone` was never
  // called and the probe's `await cdpShot()` waited until the run's own cap (the Halley story hang,
  // night 10-26). Now the page is answered with the reason, its promise rejects, and the probe
  // either catches it or the run ends with PAGE THREW naming the step.
  const answer = (token, err) => send(ws, 'Runtime.evaluate', {
    expression: `window.__cdpShotDone && window.__cdpShotDone(${JSON.stringify(token)}${err ? ', ' + JSON.stringify(err) : ''})`,
  }, sessionIdRef.id);
  const failed = (what, token) => (e) => {
    logs.push('[cdp] ' + what + ' failed: ' + e.message);
    return answer(token, what + ' failed: ' + e.message).catch(() => { /* the page is gone; the run's own send fails with the reason */ });
  };
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) {
      const { res, rej } = pending.get(m.id);
      pending.delete(m.id);
      if (m.error) rej(new Error(m.error.message + ' ' + (m.error.data || '')));
      else res(m.result);
      return;
    }
    if (m.method === 'Page.screencastFrame' && cast) {
      const { data, metadata, sessionId: castSession } = m.params;
      cast.n += 1;
      const file = join(SHOT_DIR, `${cast.name}-${String(cast.n).padStart(3, '0')}-${Math.round(metadata.timestamp * 1000)}.png`);
      writeFileSync(file, Buffer.from(data, 'base64'));
      send(ws, 'Page.screencastFrameAck', { sessionId: castSession }, sessionIdRef.id).catch(() => {});
      return;
    }
    if (m.method === 'Runtime.bindingCalled' && m.params.name === 'cdpCastRaw' && SHOT_DIR) {
      const { cmd, name, token } = JSON.parse(m.params.payload);
      shotQueue = shotQueue.then(async () => {
        if (cmd === 'start') {
          cast = { name: String(name || 'cast').replace(/[^\w.-]/g, '_'), n: 0 };
          await send(ws, 'Page.startScreencast', { format: 'png', everyNthFrame: 1 }, sessionIdRef.id);
        } else {
          await send(ws, 'Page.stopScreencast', {}, sessionIdRef.id);
          trace('cast ' + (cast && cast.name) + ': ' + (cast && cast.n) + ' frames');
          cast = null;
        }
        await answer(token);
      }).catch(failed('cast ' + cmd, token));
      return;
    }
    // `await window.cdpInput('mouseMoved', x, y)`, 'mousePressed', 'mouseReleased', 'touchStart', 'touchEnd', 'touchTap', or
    // `cdpInput('key', 'Tab')`: a REAL pointer or key, from the protocol. Added for the UI audit
    // (spec 0061 task 6): `:hover` and `:active` answer only to the browser's own pointer, and
    // `:focus-visible` only after a real key, so a probe that calls el.focus() and dispatches
    // synthetic events photographs the rest state three times and calls them three states.
    if (m.method === 'Runtime.bindingCalled' && m.params.name === 'cdpInputRaw' && SHOT_DIR) {
      const { type, x, y, key, token } = JSON.parse(m.params.payload);
      shotQueue = shotQueue.then(async () => {
        if (type === 'key') {
          const code = { Tab: 9, Enter: 13, Escape: 27, ' ': 32, ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40 }[key] || (key.length === 1 ? key.toUpperCase().charCodeAt(0) : 0);
          const base = { key, code: key.length === 1 ? 'Key' + key.toUpperCase() : key, windowsVirtualKeyCode: code, nativeVirtualKeyCode: code };
          await send(ws, 'Input.dispatchKeyEvent', { type: 'rawKeyDown', ...base }, sessionIdRef.id);
          await send(ws, 'Input.dispatchKeyEvent', { type: 'keyUp', ...base }, sessionIdRef.id);
        } else if (type === 'touchStart' || type === 'touchEnd') {
          // A finger (tests/probes/look/pick-flight.js): the page gets pointer events of type "touch".
          await send(ws, 'Input.dispatchTouchEvent', { type, touchPoints: type === 'touchStart' ? [{ x, y, id: 1 }] : [] }, sessionIdRef.id);
        } else if (type === 'touchTap') {
          // A finger's quick tap, 60 ms from down to up BY THE EVENTS' OWN TIMES: a software renderer handles the up a
          // frame after the down, most of a second later, and the times a real screen stamps on a tap are not that.
          const t = Date.now() / 1000;
          await send(ws, 'Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y, id: 1 }], timestamp: t }, sessionIdRef.id);
          await send(ws, 'Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [], timestamp: t + 0.06 }, sessionIdRef.id);
        } else {
          const pressed = type === 'mousePressed' || type === 'mouseReleased';
          await send(ws, 'Input.dispatchMouseEvent', { type, x, y, button: pressed ? 'left' : 'none', buttons: type === 'mousePressed' ? 1 : 0, clickCount: pressed ? 1 : 0 }, sessionIdRef.id);
        }
        await answer(token);
      }).catch(failed('input ' + type, token));
      return;
    }
    if (m.method === 'Runtime.bindingCalled' && m.params.name === 'cdpShotRaw' && SHOT_DIR) {
      const { name, token } = JSON.parse(m.params.payload);
      shotQueue = shotQueue.then(async () => {
        const shot = await send(ws, 'Page.captureScreenshot', { format: 'png', captureBeyondViewport: false }, sessionIdRef.id);
        writeFileSync(join(SHOT_DIR, String(name).replace(/[^\w.-]/g, '_') + '.png'), Buffer.from(shot.data, 'base64'));
        trace('shot ' + name);
        await answer(token);
      }).catch(failed('shot ' + name, token));
      return;
    }
    if (BYTES && m.method === 'Network.requestWillBeSent') {
      requests.set(m.params.requestId, { url: m.params.request.url, status: 0, bytes: 0, at: Math.round((m.params.wallTime || 0) * 1000) });
      return;
    }
    if (BYTES && m.method === 'Network.responseReceived') {
      const q = requests.get(m.params.requestId);
      if (q) q.status = m.params.response.status;
      return;
    }
    if (BYTES && (m.method === 'Network.loadingFinished' || m.method === 'Network.loadingFailed')) {
      const q = requests.get(m.params.requestId);
      if (q) { q.bytes = m.params.encodedDataLength || 0; if (m.method === 'Network.loadingFailed') q.failed = m.params.errorText; }
      return;
    }
    if (m.method === 'Runtime.consoleAPICalled') logs.push('[' + m.params.type + '] ' + m.params.args.map((a) => a.value ?? a.description ?? a.type).join(' '));
    if (m.method === 'Runtime.exceptionThrown') logs.push('[pageerror] ' + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text));
  };
  const { targetId } = await send(ws, 'Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send(ws, 'Target.attachToTarget', { targetId, flatten: true });
  sessionIdRef.id = sessionId;
  trace('attached');
  await send(ws, 'Page.enable', {}, sessionId);
  await send(ws, 'Runtime.enable', {}, sessionId);
  await send(ws, 'Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: DPR, mobile: MOBILE, screenWidth: W, screenHeight: H }, sessionId);
  if (MOBILE) {
    await send(ws, 'Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 }, sessionId);
    await send(ws, 'Emulation.setUserAgentOverride', {
      userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Mobile Safari/537.36',
      platform: 'Android',
      userAgentMetadata: { platform: 'Android', platformVersion: '14', architecture: '', model: 'Pixel 8', mobile: true, brands: [{ brand: 'Chromium', version: '153' }], fullVersion: '153.0.0.0' },
    }, sessionId);
  }
  if (NET) {
    const fast = NET === '4g';
    // b200-f4-cards: begin
    const slow4g = NET === 'slow4g';
    // b200-f4-cards: end
    await send(ws, 'Network.enable', {}, sessionId);
    await send(ws, 'Network.emulateNetworkConditions', {
      offline: false,
      latency: fast ? 10 : slow4g ? 150 : 300,
      downloadThroughput: fast ? 12.5e6 : slow4g ? 1.6e6 / 8 : 50e3,
      uploadThroughput: fast ? 5e6 : slow4g ? 750e3 / 8 : 25e3,
      connectionType: fast ? 'wifi' : slow4g ? 'cellular4g' : 'cellular3g',
    }, sessionId);
    trace('network ' + NET);
  }
  // b200-f4-cards: begin
  if (CPU > 1) {
    await send(ws, 'Emulation.setCPUThrottlingRate', { rate: CPU }, sessionId);
    trace('cpu slowed ' + CPU + 'x');
  }
  // b200-f4-cards: end
  if (TIMEZONE) {
    await send(ws, 'Emulation.setTimezoneOverride', { timezoneId: TIMEZONE }, sessionId);
    trace('timezone ' + TIMEZONE);
  }
  if (REDUCED) {
    await send(ws, 'Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] }, sessionId);
    trace('prefers-reduced-motion: reduce');
  }
  if (FORCED_COLORS) {
    await send(ws, 'Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: 'active' }] }, sessionId);
    trace('forced-colors: active');
  }
  if (INIT) {
    await send(ws, 'Page.addScriptToEvaluateOnNewDocument', { source: readFileSync(INIT, 'utf8') }, sessionId);
    trace('init script: ' + INIT);
  }
  if (NOT_AUTOMATED) {
    await send(ws, 'Page.addScriptToEvaluateOnNewDocument', { source: `try { Object.defineProperty(Navigator.prototype, 'webdriver', { configurable: true, get: () => false }); } catch (e) {}` }, sessionId);
    trace('navigator.webdriver: false');
  }
  if (SAVE_DATA) {
    await send(ws, 'Page.addScriptToEvaluateOnNewDocument', { source: `try { const c = navigator.connection; Object.defineProperty(navigator, 'connection', { configurable: true, value: { saveData: true, effectiveType: (c && c.effectiveType) || '4g', downlink: c && c.downlink, rtt: c && c.rtt, addEventListener() {}, removeEventListener() {} } }); } catch (e) {}` }, sessionId);
    await send(ws, 'Network.setExtraHTTPHeaders', { headers: { 'Save-Data': 'on' } }, sessionId).catch(() => {});
    trace('save-data: on');
  }
  if (SHOT_DIR) {
    await send(ws, 'Runtime.addBinding', { name: 'cdpShotRaw' }, sessionId);
    await send(ws, 'Runtime.addBinding', { name: 'cdpCastRaw' }, sessionId);
    await send(ws, 'Runtime.addBinding', { name: 'cdpInputRaw' }, sessionId);
    await send(ws, 'Page.addScriptToEvaluateOnNewDocument', { source: `
      (() => {
        const waiting = new Map();
        let n = 0;
        window.__cdpShotDone = (token, err) => { const f = waiting.get(token); waiting.delete(token); if (f) f(err); };
        window.cdpShot = (name) => new Promise((resolve, reject) => {
          const token = 't' + (++n);
          waiting.set(token, (err) => (err ? reject(new Error(err)) : resolve()));
          window.cdpShotRaw(JSON.stringify({ name, token }));
        });
        window.cdpInput = (type, x, y) => new Promise((resolve, reject) => {
          const token = 'i' + (++n);
          waiting.set(token, (err) => (err ? reject(new Error(err)) : resolve()));
          window.cdpInputRaw(JSON.stringify(type === 'key' ? { type, key: x, token } : { type, x, y, token }));
        });
        window.cdpCast = (cmd, name) => new Promise((resolve, reject) => {
          const token = 'c' + (++n);
          waiting.set(token, (err) => (err ? reject(new Error(err)) : resolve()));
          window.cdpCastRaw(JSON.stringify({ cmd, name, token }));
        });
      })();` }, sessionId);
  }
  if (BYTES) await send(ws, 'Network.enable', {}, sessionId);
  if (BLOCK.length) {
    await send(ws, 'Network.enable', {}, sessionId);
    await send(ws, 'Network.setBlockedURLs', { urls: BLOCK.map((h) => `*${h}*`) }, sessionId);
    trace('blocking ' + BLOCK.join(', '));
  }
  await send(ws, 'Page.navigate', { url }, sessionId);
  trace('navigated');

  if (CPUPROFILE) {
    await send(ws, 'Profiler.enable', {}, sessionId);
    await send(ws, 'Profiler.setSamplingInterval', { interval: 200 }, sessionId);
    await send(ws, 'Profiler.start', {}, sessionId);
  }
  const body = readFileSync(scriptPath, 'utf8');
  await shotQueue;
  trace('evaluating');
  const r = await send(ws, 'Runtime.evaluate', {
    expression: '(async () => {\n' + body + '\n})()',
    awaitPromise: true, returnByValue: true,
  }, sessionId);
  trace('done');
  await shotQueue;
  if (CPUPROFILE) {
    const { profile } = await send(ws, 'Profiler.stop', {}, sessionId);
    writeFileSync(CPUPROFILE, JSON.stringify(profile));
    // Self time per function: the profile is samples plus the time between them.
    const byId = new Map(profile.nodes.map((n) => [n.id, n]));
    const self = new Map();
    const total = (profile.endTime - profile.startTime) / 1000;
    for (let i = 0; i < profile.samples.length; i += 1) {
      const dt = (profile.timeDeltas[i] || 0) / 1000;
      const n = byId.get(profile.samples[i]);
      if (!n) continue;
      const f = n.callFrame;
      const where = (f.url || '').split('/').slice(-2).join('/').split('?')[0];
      const key = `${f.functionName || '(anonymous)'} ${where}${f.lineNumber >= 0 ? ':' + (f.lineNumber + 1) : ''}`;
      self.set(key, (self.get(key) || 0) + dt);
    }
    const top = [...self].sort((a, b) => b[1] - a[1]).slice(0, 18);
    console.error(`--- cpu profile: ${total.toFixed(0)} ms wall, top self time ---`);
    for (const [k, ms] of top) console.error(`${ms.toFixed(0).padStart(7)} ms  ${(100 * ms / total).toFixed(1).padStart(5)} %  ${k}`);
  }
  if (BYTES) {
    let over = 0;
    try {
      const r = await send(ws, 'Runtime.evaluate', { expression: 'Number(window.__srFirstVisitOver) || 0', returnByValue: true }, sessionId);
      over = Number(r && r.result && r.result.value) || 0;
    } catch { /* the page is gone: every row is counted, as before */ }
    if (over) for (const q of requests.values()) if (q.at > over) q.after = true;
    writeFileSync(BYTES, JSON.stringify([...requests.values()], null, 1));
    trace('wrote ' + BYTES + ': ' + requests.size + ' requests');
  }
  if (SHOT) {
    const shot = await send(ws, 'Page.captureScreenshot', { format: 'png', captureBeyondViewport: false }, sessionId);
    writeFileSync(SHOT, Buffer.from(shot.data, 'base64'));
    trace('wrote ' + SHOT);
  }
  if (r.exceptionDetails) {
    console.error('PAGE THREW:', r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    if (logs.length) console.error(logs.join('\n'));
    process.exitCode = 1;
  } else {
    console.log(JSON.stringify(r.result.value, null, 2));
    if (process.env.CDP_LOGS && logs.length) console.error('--- console ---\n' + logs.join('\n'));
  }
} catch (e) {
  console.error('DRIVER FAILED:', e.message);
  process.exitCode = 1;
} finally {
  chrome.kill('SIGKILL');
  if (!PROFILE) { try { rmSync(profile, { recursive: true, force: true }); } catch {} }
  await new Promise((r) => process.stdout.write('', r));
  process.exit(process.exitCode || 0);
}
