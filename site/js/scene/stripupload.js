// scene/stripupload.js -- a sharper map handed to the GPU a band of rows at a time (forge #14).
//
// Contract: loadInStrips(THREE, renderer, url, { mono, anisotropy, rows?, idle? }) -> Promise<THREE.Texture>
//           stripPlan(width, height, rows) -> [{ y, h }]   (pure)
//           mipLevels(width, height) -> number             (pure)
//
// WHY. The 4k maps of scene/texturetiers.js went up whole: one texSubImage2D of 4096 x 2048 inside a frame,
// 745 ms on a loaded laptop's CPU profile and 1.4 s on a runner's software GPU, one long task each. Here the
// file is decoded off the main thread (createImageBitmap) and copied into a texture that already has its
// storage, ROWS rows per idle moment (renderer.copyTextureToTexture with a source region), each band only once
// the GPU has taken the one before (a fence), and the mip chain is made once, after the last band. The texture is handed over only when it is whole, as before, so what is
// drawn is the same picture: the same file, turned over the same way (the bitmap is decoded upside down, which
// is what UNPACK_FLIP_Y did to the image), unpremultiplied, with the colour conversion three asks for an
// sRGB map (none for a one-channel one), the same format, filters and anisotropy, the same mips.
//
// Afterwards the texture's image IS the bitmap, so a lost and restored context uploads it again whole, as it
// did the image before. Anything this cannot do (no createImageBitmap, no WebGL 2, a file that will not
// decode) rejects, and the caller loads the map the way it always did.

/** Rows per band: 256 rows of a 4096-wide RGBA map are 4 MiB, a few milliseconds of upload on a GPU. */
export const STRIP_ROWS = 256;

/** The bands of a `height`-row picture, `rows` at a time, top to bottom. Pure. */
export function stripPlan(width, height, rows = STRIP_ROWS) {
  const out = [];
  const step = Math.max(1, Math.floor(rows));
  if (!(width > 0) || !(height > 0)) return out;
  for (let y = 0; y < height; y += step) out.push({ y, h: Math.min(step, height - y) });
  return out;
}

/** How many levels a full mip chain of a width x height texture has (what three allocates). Pure. */
export function mipLevels(width, height) {
  return Math.floor(Math.log2(Math.max(1, width, height))) + 1;
}

const defaultIdle = (fn) => (typeof requestIdleCallback === 'function' ? requestIdleCallback(fn, { timeout: 1000 }) : setTimeout(fn, 16));

/** The unpack settings copyTextureToTexture reads and restores; 0 is each one's rest (WebGL's default). */
export const UNPACK_AT_REST = ['UNPACK_ROW_LENGTH', 'UNPACK_IMAGE_HEIGHT', 'UNPACK_SKIP_PIXELS', 'UNPACK_SKIP_ROWS', 'UNPACK_SKIP_IMAGES'];

/** A fence after the commands so far, sent on its way; null without WebGL 2 syncs. */
function makeFence(gl) {
  if (!gl || typeof gl.fenceSync !== 'function') return null;
  const f = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
  gl.flush();
  return f;
}

/** Until the GPU has done everything before `fence`, asked again at each idle moment; at most FENCE_WAIT_MS. */
export const FENCE_WAIT_MS = 5000;
async function waitForFence(gl, fence, idle) {
  const t0 = Date.now();
  try {
    while (gl.getSyncParameter(fence, gl.SYNC_STATUS) !== gl.SIGNALED && Date.now() - t0 < FENCE_WAIT_MS && !(gl.isContextLost && gl.isContextLost())) {
      await new Promise((resolve) => idle(resolve));
    }
  } finally {
    gl.deleteSync(fence);
  }
}

export async function loadInStrips(THREE, renderer, url, { mono = false, anisotropy = 1, rows = STRIP_ROWS, idle = defaultIdle } = {}) {
  if (typeof createImageBitmap !== 'function' || typeof fetch !== 'function') throw new Error('no createImageBitmap');
  if (!renderer || !renderer.capabilities || !renderer.capabilities.isWebGL2 || typeof renderer.copyTextureToTexture !== 'function') throw new Error('not WebGL 2');
  const res = await fetch(url);
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const bitmap = await createImageBitmap(await res.blob(), {
    imageOrientation: 'flipY',
    premultiplyAlpha: 'none',
    colorSpaceConversion: mono ? 'none' : 'default',
  });
  const { width, height } = bitmap;
  // The destination: storage for the whole chain and nothing in it yet. A mip list of empty levels makes three
  // allocate every level (texStorage2D) and, with `dataReady` false, upload none of them.
  const dst = new THREE.Texture();
  dst.image = { width, height };
  dst.source.dataReady = false;
  const levels = mipLevels(width, height);
  for (let i = 0; i < levels; i += 1) dst.mipmaps.push({ width: Math.max(1, width >> i), height: Math.max(1, height >> i) });
  dst.flipY = false;
  dst.premultiplyAlpha = false;
  dst.generateMipmaps = false;
  dst.minFilter = THREE.LinearMipmapLinearFilter;
  dst.magFilter = THREE.LinearFilter;
  dst.anisotropy = anisotropy;
  if (mono) { dst.format = THREE.RedFormat; dst.colorSpace = THREE.NoColorSpace; } else dst.colorSpace = THREE.SRGBColorSpace;
  dst.needsUpdate = true;
  const src = new THREE.Texture(bitmap); // never uploaded: copyTextureToTexture reads its image
  const plan = stripPlan(width, height, rows);
  const box = new THREE.Box2(new THREE.Vector2(), new THREE.Vector2());
  const at = new THREE.Vector2();
  const gl = typeof renderer.getContext === 'function' ? renderer.getContext() : null;
  let fence = null;
  // three's copyTextureToTexture reads five unpack settings to put them back afterwards, through its state's cache,
  // and the first read of each goes to the GPU and waits for it: 2.0 and 2.3 s on a runner's profile (forge #14),
  // the whole of the band's cost. They are at rest at 0 (three always puts them back), so the cache is told so.
  const st = renderer.state;
  if (gl && st && typeof st.pixelStorei === 'function') {
    for (const k of UNPACK_AT_REST) if (gl[k] !== undefined) st.pixelStorei(gl[k], 0);
  }
  try {
    for (let i = 0; i < plan.length; i += 1) {
      await new Promise((resolve) => idle(resolve));
      // The GPU has taken the band before (its fence has signalled), or a band waits: measured on a runner
      // (tests/probes/look/upload-log.js), seven bands sent a second apart each cost 3 to 11 ms and the eighth
      // 720 ms, the browser waiting for room to hand over bytes the GPU had not consumed yet.
      if (fence) { await waitForFence(gl, fence, idle); fence = null; }
      const { y, h } = plan[i];
      box.min.set(0, y); box.max.set(width, y + h); at.set(0, y);
      dst.generateMipmaps = i === plan.length - 1; // the chain once, after the last band
      renderer.copyTextureToTexture(src, dst, box, at);
      fence = makeFence(gl);
    }
    if (fence) { await waitForFence(gl, fence, idle); fence = null; }
  } catch (e) {
    if (fence && gl) gl.deleteSync(fence);
    dst.dispose();
    if (bitmap.close) bitmap.close();
    throw e;
  }
  // Whole. From here the texture is an ordinary one wearing its bitmap: a restored context uploads it again.
  dst.mipmaps = [];
  dst.image = bitmap;
  dst.source.dataReady = true;
  dst.generateMipmaps = true;
  return dst;
}
