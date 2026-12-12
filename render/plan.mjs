// render/plan.mjs -- the arithmetic of a wallpaper loop. Pure: plain objects in, plain objects out.
//
// render-loop.mjs pastes this file (with `export ` taken off) in front of stage.js, so the page and the
// tests run the same functions. tools/catalogue.mjs and the site read SIZES, CODECS and fileName().
//
// A LOOP IS CLOSED BY ITS PATH. Every pose is a function of the angle theta = 2 pi k / N, so frame N
// is frame 0 exactly. The scene's clock is held still (the map's own pause), so nothing else moves
// either; what still moves by itself (a shader's shimmer, a twinkle) is hidden by a short crossfade
// at the seam: N + F frames are drawn and the first F are blended with the F after the end.

export const SIZES = {
  '1080p': { w: 1920, h: 1080, aspect: '16:9', device: 'desktop', label: '1080p' },
  '4k': { w: 3840, h: 2160, aspect: '16:9', device: 'desktop', label: '4K' },
  '8k': { w: 7680, h: 4320, aspect: '16:9', device: 'desktop', label: '8K' },
  portrait: { w: 1180, h: 2556, aspect: '9:19.5', device: 'phone', label: '1180 × 2556' }, // 1179 is the iPhone's width, but 4:2:0 video needs an even one
  square: { w: 2160, h: 2160, aspect: '1:1', device: 'square', label: '2160 × 2160' },
};
export const SIZE_IDS = Object.keys(SIZES);

/** What a runner draws. Each master is one browser at one size; the sizes come from it by scaling or cropping. */
export const MASTERS = {
  wide: { cssW: 1920, cssH: 1080, dpr: 2, sizes: ['1080p', '4k', 'square'] },
  wide8k: { cssW: 3840, cssH: 2160, dpr: 2, sizes: ['8k'] },
  tall: { cssW: 1180, cssH: 2556, dpr: 1, sizes: ['portrait'] },
};

/** The encodes. `mime` is what a <source type> or a native player is told. */
export const CODECS = {
  h264: { ext: 'mp4', container: 'mp4', mime: 'video/mp4; codecs="avc1.640033"', label: 'MP4 (H.264)', note: 'plays everywhere' },
  hevc: { ext: 'mp4', container: 'mp4', mime: 'video/mp4; codecs="hvc1.1.6.L153.B0"', label: 'MP4 (HEVC)', note: 'Apple devices, smaller' },
  av1: { ext: 'webm', container: 'webm', mime: 'video/webm; codecs="av01.0.12M.08"', label: 'WebM (AV1)', note: 'smallest, newer devices' },
};
export const CODEC_IDS = Object.keys(CODECS);

/** What anyone may download: a free loop at 1080p. Everything else needs the unlock. */
export const isFree = (loop, size) => !!(loop && loop.free) && size === '1080p';

/** The ents that unlock every file (platform CONTRACT: `wallpaper`, and Pro and Ultra carry it too). */
export const UNLOCK_ENTS = ['wallpaper', 'pro', 'ultra'];
export const unlocked = (ent) => Array.isArray(ent) && ent.some((e) => UNLOCK_ENTS.includes(e));

export const fileName = (loopId, size, codec) => `${loopId}-${size}-${codec}.${CODECS[codec].ext}`;
export const FILE_RE = /^([a-z0-9][a-z0-9-]*[a-z0-9])-(1080p|4k|8k|portrait|square)-(h264|hevc|av1)\.(mp4|webm)$/;
export function parseFileName(name) {
  const m = FILE_RE.exec(String(name || ''));
  if (!m || CODECS[m[3]].ext !== m[4]) return null;
  return { loop: m[1], size: m[2], codec: m[3] };
}

const RAD = Math.PI / 180;
const TAU = 2 * Math.PI;

/** Frame counts for a row: N frames make the loop, F more are drawn for the seam. */
export function loopPlan(row, reg = {}) {
  const fps = reg.fps || 30;
  const seconds = row.duration_s;
  if (!(seconds >= 20 && seconds <= 60)) throw new Error(`${row.id}: duration_s ${seconds} is not 20 to 60`);
  const frames = Math.round(seconds * fps);
  const fade = Math.max(0, Math.round((reg.fade_s ?? 1.5) * fps));
  return { id: row.id, fps, seconds, frames, fade, total: frames + fade };
}

/**
 * The pose at frame k as offsets from the loop's base pose: azimuth and elevation in radians, and a factor on
 * the distance. An ellipse in (azimuth, elevation) and a slow breath in and out, all with period N.
 */
export function poseAt(plan, path, k) {
  const th = (TAU * k) / plan.frames;
  const sway = (path.sway_deg || 0) * RAD;
  const bob = (path.bob_deg || 0) * RAD;
  const breathe = path.breathe || 0;
  return { az: sway * Math.sin(th), el: bob * Math.cos(th), dist: 1 + breathe * (1 - Math.cos(th)) / 2, theta: th };
}

/**
 * Drift's own slow turn (the public ui/driftplan.js PACES[pace].turn, degrees a second), made closed: a sway
 * whose fastest moment turns at exactly that rate. A = rate * T / (2 pi).
 */
export function driftSway(turnDegPerS, seconds) {
  return (turnDegPerS * seconds) / TAU;
}

/** The distance at which a ball of `radius` is `fill` frame widths wide (reels/reelplan.mjs endDistance). */
export function fitDistance(radius, fill, fovDeg, aspect) {
  const tanH = Math.tan((fovDeg * RAD) / 2) * aspect;
  return radius / Math.sin(Math.atan(tanH * fill));
}

const norm = (v) => { const l = Math.hypot(v.x, v.y, v.z) || 1; return { x: v.x / l, y: v.y / l, z: v.z / l }; };
const dot = (a, b) => a.x * b.x + a.y * b.y + a.z * b.z;
const cross = (a, b) => ({ x: a.y * b.z - a.z * b.y, y: a.z * b.x - a.x * b.z, z: a.x * b.y - a.y * b.x });

/**
 * A unit offset from the world's centre: the base offset `o` turned about `up` by `az` and raised by `el`
 * (both radians), with `elevDeg` (when given) replacing the base's own height above the plane `up` defines.
 */
export function turnOffset(o, up, az, el, elevDeg = null) {
  const u = norm(up);
  const on = norm(o);
  const along = dot(on, u);
  let e1 = { x: on.x - along * u.x, y: on.y - along * u.y, z: on.z - along * u.z };
  if (Math.hypot(e1.x, e1.y, e1.z) < 1e-9) e1 = Math.abs(u.x) < 0.9 ? { x: 1, y: 0, z: 0 } : { x: 0, y: 0, z: 1 };
  e1 = norm(e1);
  const e2 = cross(u, e1);
  const el0 = elevDeg === null || elevDeg === undefined ? Math.asin(Math.max(-1, Math.min(1, along))) : elevDeg * RAD;
  const e = Math.max(-1.45, Math.min(1.45, el0 + el));
  const c = Math.cos(e);
  return norm({
    x: c * (Math.cos(az) * e1.x + Math.sin(az) * e2.x) + Math.sin(e) * u.x,
    y: c * (Math.cos(az) * e1.y + Math.sin(az) * e2.y) + Math.sin(e) * u.y,
    z: c * (Math.cos(az) * e1.z + Math.sin(az) * e2.z) + Math.sin(e) * u.z,
  });
}

/** The frames a look photographs: the start, a quarter, a half and the seam's other side. */
export const lookFrames = (plan) => [0, Math.round(plan.frames / 4), Math.round(plan.frames / 2), plan.frames];

/** The weight of the loop's own frame j (against frame N + j) in the seam's crossfade; 1 past the fade. */
export const seamWeight = (j, fade) => (fade <= 0 || j >= fade ? 1 : j / fade);
