// render/render-loop.mjs -- draw one wallpaper loop's frames against a checkout of the PUBLIC map.
//
//   node render/render-loop.mjs <loop id> --site=<public checkout>/site [--master=wide|wide8k|tall]
//        [--out=out] [--gl=swiftshader|gpu] [--frames=0,300,600] [--chunk-s=1500] [--watchdog-s=2400] [--at=<ISO>]
//        [--range=a:b [--seam]]   a part of the loop: frames a..b-1 (and with --seam the F frames after the end, N..N+F-1,
//                                 which the part that starts at 0 needs for its crossfade). An 8K loop is cut into parts
//                                 that run on several runners; render/encode.mjs encodes each and tools/fetch-render.sh
//                                 joins the parts by stream copy.
//
//   out/.cache/<loop>-<master>/f%06d.png   the frames, N + F of them (a stopped run goes on from the last one)
//   out/.cache/<loop>-<master>/run.json    what the page said: the instant, the GPU, seconds a frame
//   out/<loop>-<master>.look/              with --frames: those frames alone (a look), no film
//
// The reels kit's way (internal reels/render-reel.mjs): serve the public site/ as it is, open it at
// `?render=1&clock=1&look=1` (and `safe=1`: the map's commercial-safe view, public site/js/data/safe.js, so a sold file
// holds nothing that is not cleared for commercial use; legal review 11 Dec 2026) and inject the loop as a probe run by the public tools/cdp.mjs. In chunks, with
// one relaunch for a browser that ends with no answer. Nothing is uploaded; render/encode.mjs makes the files.

import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loopPlan, MASTERS, lookFrames } from './plan.mjs';

const KIT = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(KIT, '..');
const args = process.argv.slice(2);
const flag = (n) => args.includes('--' + n);
const arg = (n, d) => { const h = args.find((a) => a.startsWith('--' + n + '=')); return h ? h.slice(n.length + 3) : d; };
// On the runner branch only the stripped render/loops.json exists (no titles, prices or free flags); here, the catalogue.
const LOOPS_FILE = existsSync(join(KIT, 'loops.json')) ? join(KIT, 'loops.json') : join(ROOT, 'catalogue', 'loops.json');
const REG = JSON.parse(readFileSync(LOOPS_FILE, 'utf8'));
const id = args.find((a) => !a.startsWith('--'));
const row = REG.loops.find((l) => l.id === id);
const SITE = arg('site', '') ? resolve(arg('site', '')) : '';
if (!row || !SITE || !existsSync(join(SITE, 'index.html'))) {
  console.error('usage: node render/render-loop.mjs <loop id> --site=<public checkout>/site [--master=wide] [--frames=a,b,c]');
  console.error('loops: ' + REG.loops.map((l) => l.id).join(', '));
  process.exit(2);
}
const PUBLIC = resolve(SITE, '..');
const MASTER = arg('master', 'wide');
const M = MASTERS[MASTER];
if (!M) { console.error(`--master is one of ${Object.keys(MASTERS).join(', ')}`); process.exit(2); }
const OUT = resolve(arg('out', join(ROOT, 'out')));
const GL = arg('gl', 'swiftshader');
const CHUNK_S = Number(arg('chunk-s', '1500'));
const WATCHDOG_S = Number(arg('watchdog-s', String(CHUNK_S + 900)));
const LOOK = arg('frames', '') === 'look' ? lookFrames(loopPlan(row, REG)) : arg('frames', '') ? arg('frames', '').split(',').map(Number).filter(Number.isInteger) : null;
const AT = arg('at', '') ? Date.parse(arg('at', '')) : 0;
const CDP = (process.env.LOOP_CDP || `node ${join(PUBLIC, 'tools', 'cdp.mjs')}`).split(' ').filter(Boolean);
const PORT = Number(arg('port', String(8840 + Math.floor(Math.random() * 40))));
const plan = loopPlan(row, REG);
const log = (m) => process.stderr.write(`[loop ${new Date().toISOString().slice(11, 19)}] ${m}\n`);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const frameFile = (k) => 'f' + String(k).padStart(6, '0') + '.png';

function browse(url, shotDir, probe) {
  return new Promise((res, rej) => {
    const flags = [url, probe, `--width=${M.cssW}`, `--height=${M.cssH}`, `--dpr=${M.dpr}`, `--gl=${GL}`, '--net=4g',
      '--block=celestrak.org,ll.thespacedevs.com', `--shot-dir=${shotDir}`, '--only-local'];
    const child = spawn(CDP[0], [...CDP.slice(1), ...flags], { stdio: ['ignore', 'pipe', 'pipe'] });
    let out = '';
    let err = '';
    child.stdout.on('data', (d) => { out += d; });
    child.stderr.on('data', (d) => { err = (err + d).slice(-4000); });
    let late = false;
    // Its Chrome first (the driver's child, by the driver's own PID), or a killed driver leaves the browser running.
    const watchdog = setTimeout(() => { late = true; spawnSync('pkill', ['-KILL', '-P', String(child.pid)]); child.kill('SIGKILL'); }, WATCHDOG_S * 1000);
    child.on('exit', (code) => setTimeout(() => {
      clearTimeout(watchdog);
      if (late) { rej(new Error(`the browser run did not answer in ${WATCHDOG_S} s and was killed; its last lines:\n${err.slice(-1500)}`)); return; }
      const at = out.indexOf('{');
      try { if (at < 0) throw new Error('no answer'); res(JSON.parse(out.slice(at))); } catch { rej(Object.assign(new Error(`the browser run ended (${code}) with no answer\n${err || out.slice(-800)}`), { ended: true })); }
    }, 400));
  });
}

let relaunched = false;
async function browseOnce(run) {
  try { return await run(); } catch (e) {
    if (!e.ended || relaunched) throw e;
    relaunched = true;
    log(`RELAUNCH 1 of 1 in 20 s: ${e.message.split('\n').filter(Boolean).slice(0, 2).join(' | ')}`);
    await sleep(20000);
    return run();
  }
}

async function main(base) {
  const cacheDir = join(OUT, '.cache', `${row.id}-${MASTER}`);
  mkdirSync(cacheDir, { recursive: true });
  const runFile = join(cacheDir, 'run.json');
  const run = existsSync(runFile) ? JSON.parse(readFileSync(runFile, 'utf8')) : { loop: row.id, master: MASTER, epochMs: AT || Math.floor(Date.now() / 1000) * 1000, renderSeconds: 0 };
  writeFileSync(runFile, JSON.stringify(run));
  // --lead=N: frames drawn before a jumped-to frame (default 30); a heavy 8K part may take fewer to fit a runner's six hours.
  const LEAD = arg('lead', '');
  const link = (extra) => `${base}/index.html?sw=0&tier=2&safe=1&render=1&clock=1&look=1&fps=${plan.fps}&at=${run.epochMs}${LEAD ? `&rlead=${Number(LEAD)}` : ''}${extra}`;
  const probe = join(cacheDir, 'probe.js');
  const strip = (s) => s.replace(/^export /gm, '');
  writeFileSync(probe, [`const ROW = ${JSON.stringify(row)};`, `const REG = ${JSON.stringify({ fps: REG.fps, fade_s: REG.fade_s })};`,
    strip(readFileSync(join(KIT, 'plan.mjs'), 'utf8')), readFileSync(join(KIT, 'stage.js'), 'utf8')].join('\n'));
  // The frames this run owes: the whole loop (N + F), or a part of it.
  const RANGE = arg('range', '') ? arg('range', '').split(':').map(Number) : null;
  const needed = [];
  if (RANGE) {
    for (let k = RANGE[0]; k < Math.min(RANGE[1], plan.frames); k += 1) needed.push(k);
    if (flag('seam')) for (let k = plan.frames; k < plan.total; k += 1) needed.push(k);
  } else for (let k = 0; k < plan.total; k += 1) needed.push(k);
  const missing = () => needed.filter((k) => !existsSync(join(cacheDir, frameFile(k))));

  if (LOOK) {
    const dir = join(OUT, `${row.id}-${MASTER}.look`);
    mkdirSync(dir, { recursive: true });
    const r = await browseOnce(() => browse(link(`&ronly=${LOOK.join(',')}&rto=${Math.max(...LOOK) + 1}&rbudget=${CHUNK_S}`), dir, probe));
    if (r.error) throw new Error(`${row.id}: ${r.error} (stage ${r.stage})`);
    writeFileSync(join(dir, 'look.json'), JSON.stringify(r, null, 1));
    log(`${row.id}: ${r.shot} frame(s) in ${dir}; ${r.gpu}; warm-up ${Math.round(r.warmS)} s, ${(r.frameS / Math.max(1, r.shot)).toFixed(1)} s a frame`);
    return { loop: row.id, master: MASTER, look: dir, ...r };
  }
  let retries = 0;
  for (let guard = 0; missing().length; guard += 1) {
    if (guard > 40) throw new Error(`${row.id}: forty runs and the frames are not all there`);
    // One browser run per contiguous stretch of missing frames (rfrom .. rto).
    const m = missing();
    let end = m[0];
    while (m.includes(end + 1)) end += 1;
    const fromK = m[0];
    const t0 = Date.now();
    const r = await browseOnce(() => browse(link(`&rfrom=${fromK}&rto=${end + 1}&rbudget=${CHUNK_S}`), cacheDir, probe));
    if (r.error && r.retry && retries < 4) {
      retries += 1;
      log(`${row.id}: ${r.error}; a fresh browser from frame ${missing()[0]} (retry ${retries} of 4)`);
      await sleep(10000);
      continue;
    }
    if (r.error) throw new Error(`${row.id}: ${r.error} (stage ${r.stage})`);
    if (r.width !== M.cssW || r.height !== M.cssH) throw new Error(`${row.id}: the page was ${r.width} x ${r.height}, not ${M.cssW} x ${M.cssH}`);
    run.renderSeconds += (Date.now() - t0) / 1000;
    run.page = r;
    writeFileSync(runFile, JSON.stringify(run));
    log(`${row.id}: frames ${fromK}..${end} asked, ${needed.length - missing().length} of ${needed.length} kept (${r.gpu}; warm-up ${Math.round(r.warmS)} s, ${(r.frameS / Math.max(1, r.shot)).toFixed(2)} s a frame)`);
    if (missing()[0] === fromK) throw new Error(`${row.id}: a run photographed nothing`);
  }
  return { loop: row.id, master: MASTER, frames: needed.length, cacheDir, renderSeconds: Math.round(run.renderSeconds), epochMs: run.page && run.page.epochMs, gpu: run.page && run.page.gpu };
}

let server = null;
try {
  mkdirSync(OUT, { recursive: true });
  server = spawn('python3', [join(PUBLIC, 'tools', 'serve.py'), SITE, String(PORT)], { stdio: 'ignore' });
  const base = `http://127.0.0.1:${PORT}`;
  for (let i = 0; ; i += 1) {
    try { const r = await fetch(base + '/index.html'); if (r.ok) break; } catch { /* not yet */ }
    if (i > 100) throw new Error('the local server never answered');
    await sleep(100);
  }
  const done = await main(base);
  console.log(JSON.stringify(done, null, 1));
  server.kill('SIGKILL');
  process.exit(0);
} catch (e) {
  if (server) server.kill('SIGKILL');
  console.error('RENDER FAILED:', e.message);
  process.exit(1);
}
