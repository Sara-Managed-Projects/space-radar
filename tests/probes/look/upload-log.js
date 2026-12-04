// upload-log: every big texture upload after the layers are ready (forge #14), with how long the call took and who
// made it. The page's WebGL context is wrapped from the moment the layers are ready to 25 s after: each
// texImage2D, texSubImage2D, texStorage2D and generateMipmap of a million texels or more (and every
// generateMipmap) is written down with its size, its milliseconds, its time and the app's frames on the stack.
// No pictures. Read it beside `boot-tasks`: a long task that is an upload says here whose upload it was.
look.probe = 'upload-log';
const gl = sr.renderer.getContext();
const calls = [];
const stackOf = () => String(new Error().stack).split('\n').slice(2).map((l) => l.trim()).filter((l) => /\/js\//.test(l)).slice(0, 6).map((l) => l.replace(/^at /, '').replace(/https?:\/\/[^/]+\//, '').replace(/\?[^:)]*/, ''));
const sizeOf = (name, a) => {
  if (name === 'texStorage2D') return [a[3], a[4]];
  if (name === 'texSubImage2D') return a.length >= 9 ? [a[4], a[5]] : [a[6] && a[6].width, a[6] && a[6].height];
  if (name === 'texImage2D') return a.length >= 8 ? [a[3], a[4]] : [a[5] && a[5].width, a[5] && a[5].height];
  return [0, 0];
};
const orig = {};
for (const name of ['texImage2D', 'texSubImage2D', 'texStorage2D', 'generateMipmap']) {
  orig[name] = gl[name];
  gl[name] = function (...a) {
    const t0 = performance.now();
    const r = orig[name].apply(gl, a);
    const ms = performance.now() - t0;
    const [w, h] = sizeOf(name, a);
    if (name === 'generateMipmap' || (w * h >= 1e6) || ms > 20) calls.push({ name, w, h, ms: Math.round(ms), at: Math.round(t0), level: name === 'texSubImage2D' || name === 'texImage2D' ? a[1] : undefined, stack: stackOf() });
    return r;
  };
}
const readyAt = Math.round(performance.now() - (Date.now() - lookT0 - look.readyMs));
while (performance.now() < readyAt + 25000) await sleep(250);
for (const name of Object.keys(orig)) gl[name] = orig[name];
const out = { layersReadyMs: readyAt, calls, slowest: calls.slice().sort((a, b) => b.ms - a.ms).slice(0, 10) };
return finish(out);
