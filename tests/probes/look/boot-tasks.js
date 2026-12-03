// boot-tasks: the main thread's long tasks while the map boots (forge #14). Every task over 50 ms the browser
// reported (long tasks are buffered from the start of the page, so this late reader still sees the boot's),
// in two windows: the first 15 s from the navigation, and from the navigation to 25 s after the layers were
// ready (a software renderer on a runner is slower than a laptop, so the boot's own work, and the first 4k map
// three seconds after the layers, fall after 15 s there).
// For each: how many, their sum and the longest. And when the first frame was drawn (main.js marks
// `sr:first-frame` after the first render()). ON A SOFTWARE RENDERER THE ABSOLUTE NUMBERS ARE THE RUNNER'S:
// compare a run with another run of this probe. No pictures. Its twin `boot-profile` takes a CPU profile.
look.probe = 'boot-tasks';
const tasks = [];
let obs = null;
try {
  obs = new PerformanceObserver((list) => { for (const e of list.getEntries()) tasks.push({ start: Math.round(e.startTime), dur: Math.round(e.duration) }); });
  obs.observe({ type: 'longtask', buffered: true });
} catch { /* no long-task API: the lists stay empty and `longTaskApi` says so */ }
const readyAt = Math.round(performance.now() - (Date.now() - lookT0 - look.readyMs)); // when the prelude saw the layers, page time
const endAt = Math.max(15000, readyAt + 25000);
while (performance.now() < endAt) await sleep(250);
await sleep(300); // the observer's last batch
if (obs) obs.disconnect();
const sum = (list) => list.reduce((s, t) => s + t.dur, 0);
const windowOf = (until) => {
  const list = tasks.filter((t) => t.start < until).sort((a, b) => a.start - b.start);
  return { untilMs: until, count: list.length, sumMs: sum(list), longestMs: list.reduce((m, t) => Math.max(m, t.dur), 0), over100: list.filter((t) => t.dur > 100).length, tasks: list };
};
const mark = performance.getEntriesByName('sr:first-frame')[0];
const paint = Object.fromEntries(performance.getEntriesByType('paint').map((p) => [p.name, Math.round(p.startTime)]));
const out = {
  longTaskApi: !!(PerformanceObserver.supportedEntryTypes || []).includes('longtask'),
  firstFrameMs: mark ? Math.round(mark.startTime) : null,
  firstContentfulPaintMs: paint['first-contentful-paint'] ?? null,
  layersReadyMs: readyAt,
  first15s: windowOf(15000),
  toReadyPlus25s: windowOf(endAt),
};
return finish(out);
