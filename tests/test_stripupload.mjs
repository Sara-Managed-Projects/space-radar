// tests/test_stripupload.mjs -- scene/stripupload.js, the 4k map handed to the GPU a band at a time (forge #14).
// In node with a stand-in THREE and renderer: the bands cover every row once, in order, each in its own idle
// moment; the storage is the full mip chain with nothing uploaded at allocation; the chain is made once, after
// the last band; the texture handed back wears the same format, colour space, filters and anisotropy as the
// whole-map path in main.js, and its bitmap afterwards; anything it cannot do rejects (main.js then loads the
// map whole). The pixels themselves are the GPU's: the look workflow photographs them.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { stripPlan, mipLevels, loadInStrips, STRIP_ROWS } from '../site/js/scene/stripupload.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };

// Pure parts.
check(mipLevels(4096, 2048) === 13 && mipLevels(2048, 1024) === 12 && mipLevels(1, 1) === 1 && mipLevels(8192, 4096) === 14, 'a full chain: floor(log2(max)) + 1 levels, as three allocates');
const plan = stripPlan(4096, 2048, 256);
check(plan.length === 8 && plan[0].y === 0 && plan[7].y === 1792 && plan.every((b) => b.h === 256), '2048 rows are eight bands of 256');
const odd = stripPlan(10, 1000, 300);
check(odd.map((b) => `${b.y}+${b.h}`).join(' ') === '0+300 300+300 600+300 900+100', 'the last band is what is left');
check(stripPlan(0, 100).length === 0 && stripPlan(100, 0).length === 0, 'nothing to upload is no bands');
for (const [w, h, r] of [[4096, 2048, STRIP_ROWS], [8192, 4096, 256], [2048, 1023, 100], [7, 3, 1]]) {
  let next = 0;
  for (const b of stripPlan(w, h, r)) { check(b.y === next && b.h > 0, `bands of ${w}x${h} are contiguous`); next = b.y + b.h; }
  check(next === h, `bands of ${w}x${h} cover every row once`);
}

// A stand-in THREE and renderer.
class Vector2 { constructor(x = 0, y = 0) { this.x = x; this.y = y; } set(x, y) { this.x = x; this.y = y; return this; } }
class Box2 { constructor(a, b) { this.min = a; this.max = b; } }
class Texture {
  constructor(image = null) { this.source = { data: image, dataReady: true }; this.mipmaps = []; this.flipY = true; this.premultiplyAlpha = false; this.generateMipmaps = true; this.minFilter = 'LinearMipmapLinear'; this.magFilter = 'Linear'; this.format = 'RGBA'; this.colorSpace = ''; this.anisotropy = 1; this.version = 0; this.disposed = false; }
  get image() { return this.source.data; } set image(v) { this.source.data = v; }
  set needsUpdate(v) { if (v) this.version += 1; }
  dispose() { this.disposed = true; }
}
const THREE = { Texture, Vector2, Box2, LinearMipmapLinearFilter: 'LinearMipmapLinear', LinearFilter: 'Linear', RedFormat: 'Red', NoColorSpace: '', SRGBColorSpace: 'srgb' };
const makeRenderer = (log) => ({
  capabilities: { isWebGL2: true },
  copyTextureToTexture(src, dst, box, at) {
    log.push({ y: box.min.y, h: box.max.y - box.min.y, w: box.max.x - box.min.x, at: at.y, mips: dst.generateMipmaps, levels: dst.mipmaps.length, ready: dst.source.dataReady, src: src.image, flipY: dst.flipY });
  },
});
const bitmapOf = (w, h) => ({ width: w, height: h, closed: false, close() { this.closed = true; } });
let made = null;
globalThis.createImageBitmap = async (blob, opts) => { made = { blob, opts }; return bitmapOf(4096, 2048); };
globalThis.fetch = async (url) => ({ ok: !/missing/.test(url), status: /missing/.test(url) ? 404 : 200, blob: async () => ({ url }) });
let idles = 0;
const idle = (fn) => { idles += 1; setTimeout(fn, 0); };

const log = [];
const tex = await loadInStrips(THREE, makeRenderer(log), 'textures/4k/earth_day_12.webp', { anisotropy: 8, idle });
check(made && made.opts.imageOrientation === 'flipY' && made.opts.premultiplyAlpha === 'none' && made.opts.colorSpaceConversion === 'default', 'an sRGB map decodes turned over, unpremultiplied, with the browser\'s colour conversion (what three asks of an image)');
check(log.length === 8 && idles === 8, `one band per idle moment: ${log.length} bands, ${idles} idle moments`);
check(log.every((b, i) => b.y === i * 256 && b.at === b.y && b.h === 256 && b.w === 4096), 'each band goes to its own rows, the full width');
check(log.every((b) => b.levels === 13 && b.ready === false && b.flipY === false), 'into storage for the whole chain, allocated with nothing uploaded, not turned over again');
check(log.slice(0, -1).every((b) => !b.mips) && log[7].mips === true, 'the mip chain is made once, after the last band');
check(tex.image && tex.image.width === 4096 && tex.source.dataReady && tex.mipmaps.length === 0 && tex.generateMipmaps === true, 'whole: the texture wears its bitmap, so a restored context uploads it again');
check(tex.flipY === false && tex.minFilter === 'LinearMipmapLinear' && tex.magFilter === 'Linear' && tex.anisotropy === 8 && tex.colorSpace === 'srgb' && tex.format === 'RGBA', 'the same filters, anisotropy, colour space and format as the whole-map path');

// Paced by fences: a band is sent only once the GPU has signalled the one before; every fence is deleted.
const glLog = [];
let polls = 0;
const fakeGl = {
  SYNC_GPU_COMMANDS_COMPLETE: 1, SYNC_STATUS: 2, SIGNALED: 3, UNSIGNALED: 4,
  fenceSync() { const f = { n: glLog.length, polled: 0 }; glLog.push('fence'); return f; },
  flush() { glLog.push('flush'); },
  getSyncParameter(f) { polls += 1; f.polled += 1; return f.polled >= 3 ? 3 : 4; }, // the GPU takes three asks
  deleteSync() { glLog.push('delete'); },
  isContextLost() { return false; },
};
Object.assign(fakeGl, { UNPACK_ROW_LENGTH: 0x0CF2, UNPACK_IMAGE_HEIGHT: 0x806E, UNPACK_SKIP_PIXELS: 0x0CF4, UNPACK_SKIP_ROWS: 0x0CF3, UNPACK_SKIP_IMAGES: 0x806D });
const stored = [];
const paced = { ...makeRenderer([]), getContext: () => fakeGl, state: { pixelStorei: (k, v) => { stored.push([k, v]); glLog.length || glLog.push('primed'); } }, copyTextureToTexture() { glLog.push('band'); } };
await loadInStrips(THREE, paced, 'textures/4k/earth_day_12.webp', { idle });
check(stored.length === 5 && stored.every(([k, v]) => v === 0 && k > 0) && glLog[0] === 'primed', 'the five unpack settings three reads back are put in its state cache at 0 before the first band, so no read waits on the GPU');
glLog.shift();
const seq = glLog.join(' ');
check(seq === Array.from({ length: 8 }, () => 'band fence flush delete').join(' '), `each band, then its fence sent, and the next band only after the fence signalled and was deleted: ${seq.slice(0, 80)}`);
check(polls === 24, `the fence is asked at idle moments until it signals (${polls} asks for 8 fences)`);

const logM = [];
const mono = await loadInStrips(THREE, makeRenderer(logM), 'textures/4k/earth_water.webp', { mono: true, idle });
check(made.opts.colorSpaceConversion === 'none' && mono.format === 'Red' && mono.colorSpace === '', 'a one-channel map: no colour conversion, R8, no colour space (as main.js sets it)');

const rejects = async (p) => { try { await p; return false; } catch { return true; } };
check(await rejects(loadInStrips(THREE, makeRenderer([]), 'textures/missing.webp', { idle })), 'a file that is not there rejects');
check(await rejects(loadInStrips(THREE, { capabilities: { isWebGL2: false }, copyTextureToTexture() {} }, 'x.webp', { idle })), 'WebGL 1 rejects');
const broken = { capabilities: { isWebGL2: true }, copyTextureToTexture(src, dst) { this.dst = dst; throw new Error('lost'); } };
check(await rejects(loadInStrips(THREE, broken, 'x.webp', { idle })) && broken.dst.disposed, 'a band that fails rejects and frees the half-made texture');
delete globalThis.createImageBitmap;
check(await rejects(loadInStrips(THREE, makeRenderer([]), 'x.webp', { idle })), 'no createImageBitmap rejects');

// main.js: the module is fetched only with a sharper map, and anything it cannot do falls back to the whole map.
const main = readFileSync(join(ROOT, 'site/js/main.js'), 'utf8');
check(/load: \(url, file\) => import\('\.\/scene\/stripupload\.js'\)/.test(main), 'main.js loads the tier maps through scene/stripupload.js, by a dynamic import (never in the boot graph)');
check(/\.catch\(\(\) => loadWhole\(url, file\)\)/.test(main), 'and falls back to the whole map');
check(!/from '\.\/scene\/stripupload\.js'/.test(main), 'never a static import');

if (problems.length) { console.error('strip upload FAILED:\n  ' + problems.join('\n  ')); process.exit(1); }
console.log('strip upload ok: every row once, a band per idle moment, the chain made once at the end, the same texture settings as the whole map, and a fallback for anything it cannot do');
