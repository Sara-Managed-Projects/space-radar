// render/encode.mjs -- one loop's frames into the files people download, a seamless loop each.
//
//   node render/encode.mjs <loop id> [--master=wide] [--out=out] [--codecs=h264,hevc,av1] [--sizes=1080p,4k,square]
//        [--range=a:b --part=i --of=n]   one part of a loop cut across runners: frames a..b-1 of the finished loop
//                                         (the part at 0 carries the seam's crossfade), written as <file>.p<ii>.<ext>
//                                         with manifest-<master>-p<ii>.json; tools/fetch-render.sh joins the parts.
//
// In:  out/.cache/<loop>-<master>/f%06d.png  (N + F frames, render-loop.mjs)
// Out: out/files/<loop>/<loop>-<size>-<codec>.<ext>   the downloads (render/plan.mjs fileName)
//      out/files/<loop>/previews/poster.jpg, poster-640.jpg, card.jpg, preview.mp4   (the wide master only)
//      out/files/<loop>/manifest-<master>.json        every file with its bytes and sha256, and the seam's PSNR
//
// THE SEAM. Output frame j is frame j, except the first F: those are frame N + j crossfaded into frame j
// (weight j / F), so the last frame (N - 1) runs straight on into frame N's picture and the fade ends on
// frame F. With a closed path and a still scene frame N is frame 0 already; the PSNR of frame N against
// frame 0 says how closed it is (manifest `seam.psnr`, dB; render/README checks it at 35 dB).
//
// Colour: Chrome's PNGs are full-range sRGB; every file is limited-range BT.709 and says so. 8-bit 4:2:0.
// AV1 is made only when this ffmpeg has an AV1 encoder (libsvtav1, else libaom-av1); otherwise it is skipped and said.

import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync, createReadStream } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loopPlan, MASTERS, SIZES, CODECS, fileName } from './plan.mjs';

const KIT = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(KIT, '..');
const args = process.argv.slice(2);
const arg = (n, d) => { const h = args.find((a) => a.startsWith('--' + n + '=')); return h ? h.slice(n.length + 3) : d; };
const LOOPS_FILE = existsSync(join(KIT, 'loops.json')) ? join(KIT, 'loops.json') : join(ROOT, 'catalogue', 'loops.json');
const REG = JSON.parse(readFileSync(LOOPS_FILE, 'utf8'));
const row = REG.loops.find((l) => l.id === args.find((a) => !a.startsWith('--')));
if (!row) { console.error('usage: node render/encode.mjs <loop id> [--master=wide] [--out=out]'); process.exit(2); }
const MASTER = arg('master', 'wide');
const M = MASTERS[MASTER];
const OUT = resolve(arg('out', join(ROOT, 'out')));
const FFMPEG = process.env.FFMPEG || 'ffmpeg';
const plan = loopPlan(row, REG);
const cacheDir = join(OUT, '.cache', `${row.id}-${MASTER}`);
const dest = join(OUT, 'files', row.id);
const prevDir = join(dest, 'previews');
mkdirSync(prevDir, { recursive: true });
const log = (m) => process.stderr.write(`[encode ${new Date().toISOString().slice(11, 19)}] ${m}\n`);

function ff(argv) {
  const r = spawnSync(FFMPEG, ['-hide_banner', '-nostdin', '-y', ...argv], { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
  if (r.status !== 0) throw new Error(`ffmpeg ${argv.slice(0, 8).join(' ')} ... failed:\n${String(r.stderr).slice(-2000)}`);
  return String(r.stderr || '');
}
const encoders = spawnSync(FFMPEG, ['-hide_banner', '-encoders'], { encoding: 'utf8' }).stdout || '';
const has = (e) => new RegExp(`\\s${e}\\s`).test(encoders);
const AV1 = has('libsvtav1') ? 'libsvtav1' : has('libaom-av1') ? 'libaom-av1' : '';

const img = join(cacheDir, 'f%06d.png');
const N = plan.frames;
const F = plan.fade;
// The frames of the finished loop this run makes: all of them, or a part (a..b-1).
const RANGE = arg('range', '') ? arg('range', '').split(':').map(Number) : [0, N];
const A = RANGE[0];
const B = Math.min(RANGE[1], N);
const PART = arg('part', '') === '' ? null : Number(arg('part', ''));
const OF = Number(arg('of', '1'));
const pad2 = (n) => String(n).padStart(2, '0');
const haveFrame = (k) => existsSync(join(cacheDir, `f${String(k).padStart(6, '0')}.png`));
for (let k = A; k < B; k += 1) if (!haveFrame(k)) throw new Error(`${row.id}: frame ${k} is missing in ${cacheDir}`);
if (A === 0) for (let k = N; k < N + F; k += 1) if (!haveFrame(k)) throw new Error(`${row.id}: seam frame ${k} is missing in ${cacheDir}`);
const COUNT = B - A;
// The part that starts at 0 reads the frames three times: the seam's far side (N..N+F-1), its near side (0..F-1) and
// the rest of the part (F..B-1). Any other part is its frames as they are.
const inputs = A === 0
  ? ['-framerate', String(plan.fps), '-start_number', String(N), '-i', img,
    '-framerate', String(plan.fps), '-start_number', '0', '-i', img,
    '-framerate', String(plan.fps), '-start_number', String(F), '-i', img]
  : ['-framerate', String(plan.fps), '-start_number', String(A), '-i', img];
const SEAM = A === 0 && F > 0
  ? `[0:v]trim=end_frame=${F},format=gbrp,setpts=PTS-STARTPTS[a];[1:v]trim=end_frame=${F},format=gbrp,setpts=PTS-STARTPTS[b];`
    + `[a][b]blend=all_expr='A*(1-N/${F})+B*(N/${F})'[s];[2:v]trim=end_frame=${B - F},format=gbrp,setpts=PTS-STARTPTS[r];[s][r]concat=n=2:v=1:a=0[loop]`
  : A === 0 ? `[1:v]trim=end_frame=${B},format=gbrp,setpts=PTS-STARTPTS[loop]` : `[0:v]trim=end_frame=${COUNT},format=gbrp,setpts=PTS-STARTPTS[loop]`;
const TAG = ['-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-color_range', 'tv'];
// The credit travels with the file (legal review 11 Dec 2026): a download leaves the page behind, and CC BY and
// CC BY-SA ask for the credit and a link to the licence with every copy. Container tags, read by any player's info view.
const LICENCE_URLS = { 'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/', 'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0/' };
const named = Object.keys(LICENCE_URLS).filter((n) => String(row.credit || '').replace(n === 'CC BY 4.0' ? /CC BY-SA 4\.0/g : /$^/, '').includes(n));
// On the runners the kit's loops.json carries no title or credit (tools/push-render.sh: the camera's half only), so
// there the tags are left to tools/fetch-render.sh, which writes them by stream copy before upload.
const META = !row.credit ? [] : ['-metadata', `title=${row.title}`,
  '-metadata', `comment=${row.credit}${named.length ? ' Licences: ' + named.map((n) => `${n} ${LICENCE_URLS[n]}`).join('; ') + '.' : ''}${named.includes('CC BY-SA 4.0') ? ' The CC BY-SA parts of this file stay under CC BY-SA 4.0.' : ''}`,
  '-metadata', 'copyright=Space Radar (spaceradar.ai); the parts named in the comment are under their own licences'];

/** The geometry from the master to a size: a scale, or a centre crop and a scale. */
function shape(size) {
  const s = SIZES[size];
  const W = M.cssW * M.dpr;
  const H = M.cssH * M.dpr;
  const crop = s.w / s.h < W / H - 1e-6 ? `crop=${Math.round((H * s.w) / s.h / 2) * 2}:${H},` : s.w / s.h > W / H + 1e-6 ? `crop=${W}:${Math.round((W * s.h) / s.w / 2) * 2},` : '';
  return `${crop}scale=${s.w}:${s.h}:flags=lanczos:out_color_matrix=bt709:out_range=tv,format=yuv420p`;
}

function codecArgs(codec, size) {
  const big = SIZES[size].w * SIZES[size].h > 4e6;
  const gop = String(plan.fps * 2);
  if (codec === 'h264') return ['-c:v', 'libx264', '-preset', 'slow', '-crf', big ? '20' : '18', '-profile:v', 'high', '-g', gop, '-bf', '2', '-movflags', '+faststart', '-tag:v', 'avc1'];
  if (codec === 'hevc') return ['-c:v', 'libx265', '-preset', 'medium', '-crf', big ? '23' : '21', '-g', gop, '-tag:v', 'hvc1', '-x265-params', 'log-level=error', '-movflags', '+faststart'];
  if (codec === 'av1') return AV1 === 'libsvtav1'
    ? ['-c:v', 'libsvtav1', '-preset', '7', '-crf', big ? '36' : '34', '-g', '240', '-svtav1-params', 'tune=0']
    : ['-c:v', 'libaom-av1', '-cpu-used', '6', '-row-mt', '1', '-crf', big ? '36' : '34', '-b:v', '0', '-g', '240'];
  throw new Error(codec);
}

const sha256 = (file) => new Promise((res, rej) => { const h = createHash('sha256'); createReadStream(file).on('data', (d) => h.update(d)).on('end', () => res(h.digest('hex'))).on('error', rej); });

const sizes = arg('sizes', M.sizes.join(',')).split(',').filter((s) => M.sizes.includes(s));
const codecs = arg('codecs', 'h264,hevc,av1').split(',').filter((c) => CODECS[c]);
const files = [];
const skipped = [];
for (const size of sizes) for (const codec of codecs) {
  if (codec === 'av1' && !AV1) { skipped.push({ size, codec, why: 'this ffmpeg has no AV1 encoder' }); continue; }
  const name = fileName(row.id, size, codec);
  const file = PART === null ? join(dest, name) : join(dest, name.replace(/\.(mp4|webm)$/, `.p${pad2(PART)}.$1`));
  const t0 = Date.now();
  ff([...inputs, '-filter_complex', `${SEAM};[loop]${shape(size)}[v]`, '-map', '[v]', '-frames:v', String(COUNT), '-r', String(plan.fps), ...codecArgs(codec, size), ...TAG, ...META, '-an', file]);
  const s = SIZES[size];
  const piece = PART === null ? {} : { part: PART, of: OF, partFile: file.split('/').pop(), frames: [A, B] };
  files.push({ name, size, codec, w: s.w, h: s.h, bytes: statSync(file).size, sha256: await sha256(file), seconds: plan.seconds, fps: plan.fps, encodeS: Math.round((Date.now() - t0) / 1000), ...piece });
  log(`${file.split('/').pop()}: ${(statSync(file).size / 1e6).toFixed(1)} MB in ${Math.round((Date.now() - t0) / 1000)} s`);
}

// The seam: how far frame N is from frame 0 (identical pictures give "inf"); only the part that holds both can say.
const psnrOut = A !== 0 ? '' : ff(['-i', join(cacheDir, `f${String(N).padStart(6, '0')}.png`), '-i', join(cacheDir, 'f000000.png'), '-lavfi', 'psnr', '-f', 'null', '-']);
const m = /average:([0-9.]+|inf)/.exec(psnrOut);
const seam = A !== 0 ? null : { psnr: m ? (m[1] === 'inf' ? 99 : Number(m[1])) : null, frames: [N, 0], fade: F };

// The site's pictures, from the wide master: a poster (frame 0 of the loop is frame N, so the poster is what the file
// opens on), a small one, a 1200 x 630 card (all three by the job that holds frame 0), and a muted preview of the whole
// loop, small enough to autoplay in a gallery. A wide master cut in parts (a loop too heavy for one runner, like the
// black hole) encodes its own stretch of the preview as preview.p<ii>.mp4; fetch-render joins it like the files.
let previewPart = null;
if (MASTER === 'wide') {
  mkdirSync(prevDir, { recursive: true });
  if (A === 0) {
    const f0 = join(cacheDir, `f${String(N).padStart(6, '0')}.png`);
    ff(['-i', f0, '-vf', 'scale=1920:1080:flags=lanczos', '-q:v', '3', '-frames:v', '1', '-update', '1', join(prevDir, 'poster.jpg')]);
    ff(['-i', f0, '-vf', 'scale=640:360:flags=lanczos', '-q:v', '4', '-frames:v', '1', '-update', '1', join(prevDir, 'poster-640.jpg')]);
    ff(['-i', f0, '-vf', 'scale=1200:675:flags=lanczos,crop=1200:630', '-q:v', '3', '-frames:v', '1', '-update', '1', join(prevDir, 'card.jpg')]);
  }
  const pv = PART === null ? 'preview.mp4' : `preview.p${pad2(PART)}.mp4`;
  ff([...inputs, '-filter_complex', `${SEAM};[loop]scale=640:360:flags=lanczos:out_color_matrix=bt709:out_range=tv,format=yuv420p[v]`, '-map', '[v]', '-frames:v', String(COUNT), '-r', String(plan.fps),
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '30', '-profile:v', 'main', '-g', String(plan.fps * 4), '-movflags', '+faststart', ...TAG, '-an', join(prevDir, pv)]);
  if (PART !== null) previewPart = { partFile: pv, frames: [A, B], bytes: statSync(join(prevDir, pv)).size, sha256: await sha256(join(prevDir, pv)) };
}

const manifest = { loop: row.id, master: MASTER, fps: plan.fps, seconds: plan.seconds, frames: N, fade: F, seam, av1: AV1 || null, files, skipped, at: new Date().toISOString() };
const run = existsSync(join(cacheDir, 'run.json')) ? JSON.parse(readFileSync(join(cacheDir, 'run.json'), 'utf8')) : {};
manifest.render = { epochMs: run.page ? run.page.epochMs : run.epochMs, gpu: run.page ? run.page.gpu : null, renderSeconds: Math.round(run.renderSeconds || 0), mode: run.page ? run.page.mode : null, stop: run.page ? run.page.stop : null,
  map: process.env.MAP_SHA || null, data: process.env.DATA_SHA || null,
  safe: run.page ? run.page.safe === true : null, tier: run.page ? run.page.tier : null, clouds: run.page ? run.page.clouds : null };
if (PART !== null) Object.assign(manifest, { part: PART, of: OF, frames: [A, B], ...(previewPart ? { preview: previewPart } : {}) });
writeFileSync(join(dest, PART === null ? `manifest-${MASTER}.json` : `manifest-${MASTER}-p${pad2(PART)}.json`), JSON.stringify(manifest, null, 1));
console.log(JSON.stringify({ loop: row.id, master: MASTER, seam, files: files.map((f) => [f.name, f.bytes]), skipped }, null, 1));
