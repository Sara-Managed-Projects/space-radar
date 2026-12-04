// scene/frame.js -- which frame the camera keeps round a followed world (internal #668, an idea seen in Perigee, MIT;
// our own code). 'inertial', the default and what the map has always done: the camera holds still against the stars
// and the world turns under it. 'body': the camera turns with the world, so the same ground stays under it (a city
// stays in view through the day, the Moon's near side stays near). The choice is the visitor's, kept on this device.
//
// The rig asks spinStep() once a frame with the world's orientation then and now; it turns the camera's offset by the
// difference. Pure: no three.js import, plain {x, y, z, w} quaternions and {x, y, z} vectors, so the test needs no DOM.

export const FRAME_KEY = 'sr:frame';
export const FRAMES = ['inertial', 'body'];

/** The frame wanted: ?frame=body (or inertial) in the address wins, then this device's choice, then 'inertial'. */
export function readFrame(storage, search = '') {
  const m = /[?&]frame=(body|inertial)(?:&|$)/.exec(String(search || ''));
  if (m) return m[1];
  try {
    const v = storage && storage.getItem(FRAME_KEY);
    return FRAMES.includes(v) ? v : 'inertial';
  } catch {
    return 'inertial';
  }
}

export function writeFrame(storage, frame) {
  try { if (storage) storage.setItem(FRAME_KEY, FRAMES.includes(frame) ? frame : 'inertial'); } catch { /* private window: this page only */ }
}

const mul = (a, b) => ({
  x: a.w * b.x + a.x * b.w + a.y * b.z - a.z * b.y,
  y: a.w * b.y - a.x * b.z + a.y * b.w + a.z * b.x,
  z: a.w * b.z + a.x * b.y - a.y * b.x + a.z * b.w,
  w: a.w * b.w - a.x * b.x - a.y * b.y - a.z * b.z,
});
const conj = (q) => ({ x: -q.x, y: -q.y, z: -q.z, w: q.w });

/** Rotate vector v by unit quaternion q. */
export function rotate(q, v) {
  const p = mul(mul(q, { x: v.x, y: v.y, z: v.z, w: 0 }), conj(q));
  return { x: p.x, y: p.y, z: p.z };
}

/**
 * The offset (camera minus target) carried round by the world's turn from `before` to `now`: now * before^-1 applied
 * to it. A step larger than MAX_STEP (a jump of the clock, a new stage) is not followed: the offset stays, so the
 * camera never whips round the world.
 */
export const MAX_STEP = 0.35; // radians, about 20 degrees in one frame
export function spinStep(before, now, offset) {
  if (!before || !now) return offset;
  let d = mul(now, conj(before));
  if (d.w < 0) d = { x: -d.x, y: -d.y, z: -d.z, w: -d.w };
  const angle = 2 * Math.acos(Math.min(1, d.w));
  if (!(angle > 1e-12) || angle > MAX_STEP) return offset;
  return rotate(d, offset);
}
