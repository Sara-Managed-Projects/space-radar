// latch-trip (internal #265): does the frame latch trip on time nobody should count? Run with the latch NOT held
// (`-f hold_latch=false`) and a small window, so the software renderer's own frames are as quick as they get here.
// Every animation frame is logged with the latch's counters (sr.latch.stats()), the pixel-ratio step and the
// tier, across hash-only jumps between far-apart stages and a tab hidden and shown again. What it reports, per
// segment: the frames, their median, the longest unbroken spell of frames over 33 ms (the latch's test), the
// largest `overForMs` the latch reached, and when (if ever) it tripped. ON A SOFTWARE RENDERER A SLOW BASELINE
// TRIPS IT HONESTLY: read the spells after a jump against the baseline's, not the trip alone.
look.probe = 'latch-trip';
const out = { segments: [], trippedIn: null, trippedAtMs: null, scaleSteps: [] };
const log = [];
let seg = 'boot';
let lastT = null;
let running = true;
const t0 = performance.now();
const tick = (t) => {
  if (!running) return;
  const st = sr.latch && sr.latch.stats ? sr.latch.stats() : {};
  const d = sr.quality ? sr.quality.describe() : {};
  log.push({ seg, at: Math.round(t - t0), ms: lastT === null ? 0 : Math.round((t - lastT) * 10) / 10, hidden: document.hidden, tripped: !!(sr.latch && sr.latch.tripped), step: sr.scaler ? sr.scaler.step : null, tier: d.tier, ...st });
  if (out.trippedIn === null && sr.latch && sr.latch.tripped) { out.trippedIn = seg; out.trippedAtMs = Math.round(t - t0); }
  const prev = log.length > 1 ? log[log.length - 2].step : null;
  if (prev !== null && sr.scaler && sr.scaler.step !== prev) out.scaleSteps.push({ seg, at: Math.round(t - t0), step: sr.scaler.step });
  lastT = t;
  requestAnimationFrame(tick);
};
requestAnimationFrame(tick);
const summarize = (name) => {
  const rows = log.filter((r) => r.seg === name);
  const ms = rows.map((r) => r.ms).filter((x) => x > 0).sort((a, b) => a - b);
  let spell = 0, best = 0, bestFrames = 0, frames = 0;
  for (const r of rows) { if (r.ms > 33) { spell += r.ms; frames += 1; if (spell > best) { best = spell; bestFrames = frames; } } else { spell = 0; frames = 0; } }
  const last = rows[rows.length - 1] || {};
  return {
    seg: name, frames: rows.length, medianMs: ms.length ? ms[ms.length >> 1] : null, maxMs: ms.length ? ms[ms.length - 1] : null,
    longestSlowSpellMs: Math.round(best), longestSlowSpellFrames: bestFrames,
    maxOverForMs: rows.reduce((m, r) => Math.max(m, r.overForMs || 0), 0),
    maxLatchMedianMs: rows.reduce((m, r) => Math.max(m, r.medianMs || 0), 0),
    end: { latchFrames: last.frames, latchMedianMs: last.medianMs, overForMs: last.overForMs, gapResets: last.gapResets, step: last.step, tier: last.tier, tripped: last.tripped },
  };
};
const segment = async (name, fn, waitMs) => { seg = name; if (fn) fn(); await sleep(waitMs); out.segments.push(summarize(name)); };
// A tab hidden and shown again. A probe cannot hide its own tab, so the page is told it is hidden the way the
// browser tells it (document.hidden, visibilityState, the event), and the main thread is held for a moment on
// return, as the first frames back are on a real machine (textures and programs uploaded again).
const setHidden = (h) => {
  Object.defineProperty(document, 'hidden', { configurable: true, get: () => h });
  Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => (h ? 'hidden' : 'visible') });
  document.dispatchEvent(new Event('visibilitychange'));
};
const stall = (ms) => { const until = performance.now() + ms; while (performance.now() < until) { /* held */ } };
out.ids = { m82: !!sr.recordById('dso-m82'), m31: !!sr.recordById('dso-m31') };
await segment('baseline-earth', null, 10000);
await segment('hash-m82', () => { location.hash = '#at=dso-m82'; }, 14000);
await segment('hash-neptune', () => { location.hash = '#stage=neptune'; }, 14000);
await segment('hash-m31', () => { location.hash = '#at=dso-m31'; }, 14000);
await segment('hash-sun', () => { location.hash = '#stage=sun'; }, 14000);
await shot('lt-1-after-jumps', 'after four hash jumps; tripped: ' + (sr.latch && sr.latch.tripped));
await segment('hidden', () => setHidden(true), 6000);
await segment('shown-stalled', () => { setHidden(false); requestAnimationFrame(() => { stall(400); requestAnimationFrame(() => stall(300)); }); }, 10000);
await segment('hash-earth', () => { location.hash = '#stage=earth'; }, 14000);
await shot('lt-2-end', 'the end; tripped: ' + (sr.latch && sr.latch.tripped));
running = false;
out.quality = sr.quality ? sr.quality.describe() : null;
// The frames around each segment's start (the first 40), for reading by eye.
out.heads = Object.fromEntries(out.segments.map((s) => [s.seg, log.filter((r) => r.seg === s.seg).slice(0, 40).map((r) => [r.at, r.ms, r.frames, r.medianMs, r.overForMs, r.tripped ? 'T' : ''])]));
return finish(out);
