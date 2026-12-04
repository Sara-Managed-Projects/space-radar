// boot-profile: a CPU profile of the map's boot (forge #14). The workflow runs this probe with tools/cdp.mjs
// `--cpuprofile=look-out/boot.cpuprofile` (the profiler starts as the page is navigated) and keeps the file;
// err.txt has the top self time. This body only waits: 25 s after the layers were ready, as `boot-tasks`
// does, so the profile covers the same stretch. The profiler slows the page: take the numbers from
// `boot-tasks`, and from this only where the time went.
look.probe = 'boot-profile';
const readyAt = Math.round(performance.now() - (Date.now() - lookT0 - look.readyMs));
while (performance.now() < Math.max(15000, readyAt + 25000)) await sleep(250);
const out = { layersReadyMs: readyAt, profiledToMs: Math.round(performance.now()) };
return finish(out);
