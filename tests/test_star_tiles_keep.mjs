// tests/test_star_tiles_keep.mjs -- AT-HYG's nodes do not pop (scene/stars3dtiles.js, scene/stars3dworker.js).
//
// A node the camera left gave its slot back the moment a view no longer wanted it, so orbiting a place or flying back
// fetched, decoded and uploaded the same stars again, and every node that arrived snapped into the sky at full light.
// Now a node is kept until its slot is needed, least recently wanted first, and fades in. Held here, on the real
// module with a stub worker and a stub map:
//
//   1. KEPT: a node a newer view does not want keeps its slot and its stars; the page holds more than the view wants.
//   2. GIVEN UP ONLY WHEN NEEDED, the one wanted longest ago first, never one wanted now; the worker is told ('drop').
//   3. FADED IN: a node that arrives stamps its slot's birth, and the vertex shader multiplies each star's light by its
//      slot's age over FADE_S (gl_VertexID / CAPACITY is the slot); a slot never stamped shows at once.
//   4. THE WORKER: it no longer forgets what the page holds on a 'want', forgets on 'drop', and cancels a fetch the camera
//      has left (AbortController), without reporting the cancel as an error.
//
//   node tests/test_star_tiles_keep.mjs
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };

// The page's globals the module reaches for.
const sent = [];
let worker = null;
globalThis.window = globalThis.window || { addEventListener() {}, removeEventListener() {} };
globalThis.Worker = class { constructor() { worker = this; } postMessage(m) { sent.push(m); } terminate() {} };

const THREE = await import(join(ROOT, 'site/vendor/three.module.min.js'));
const T = await import(join(ROOT, 'site/js/scene/stars3dtiles.js'));
const { CAPACITY } = await import(join(ROOT, 'site/js/scene/stars3dtree.js'));
const { STARS3D_VERT } = await import(join(ROOT, 'site/js/scene/stars3d.js'));

const group = new THREE.Group();
const base = new THREE.Points(new THREE.BufferGeometry(), new THREE.ShaderMaterial({ uniforms: { uMagLimit: { value: 7.5 }, uGain: { value: 1 }, uUnitsPerPc: { value: 1 } } }));
base.name = 'stars3d';
group.add(base);
const ctx = {
  stars3d: { group, mode: () => 'true', pickAll: () => [], physicalOf: () => null },
  stage: { worldId: 'stellar', tMs: 0, affineFrom: () => ({ o: [0, 0, 0], x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1] }) },
  quality: { describe: () => ({ tier: 0, latched: false, plan: { choice: 'auto', tier: 0, stripped: false } }) },
  camera: { position: new THREE.Vector3(0, 0, 0) },
};
const tiers = T.attachStarTiers(ctx);
const slots = tiers.state().slots;
check(slots === 40 && worker, `a phone holds 40 nodes, and the worker is started (${slots})`);
const say = (data) => worker.onmessage({ data });
const node = (key, count = 10) => say({ type: 'node', key, posLy: new Float32Array(count * 3).fill(1), absMag: new Float32Array(count).fill(5), bv: new Float32Array(count).fill(0.6), ref: new Uint32Array(count), src: new Uint8Array(count) });
const pts = group.children.find((o) => o.name === 'stars3d:athyg');
const born = pts.material.uniforms.uSlotBorn.value;

// Fill every slot, wanted.
const keys = Array.from({ length: slots }, (_, i) => `n${i}`);
say({ type: 'want', keys });
for (const k of keys) node(k);
check(tiers.state().nodes === slots, `every slot taken (${tiers.state().nodes})`);
const stampOf = (i) => born.image.data[i];
check(Number.isFinite(stampOf(0)) && stampOf(0) > 0, 'a node that arrives stamps its slot');

// 1. A view that wants only the first ten: the others are kept.
say({ type: 'want', keys: keys.slice(0, 10) });
check(tiers.state().nodes === slots, `a node the view left keeps its slot (${tiers.state().nodes} held, 10 wanted)`);
check(!sent.some((m) => m.type === 'drop'), 'and the worker is told nothing yet');

// 2. A later view wants the first ten again and five more of the old ones, then a new node arrives: the slot comes
//    from a node wanted longest ago and not now (n10..n39 were last wanted on the first view; n10..n14 again now).
say({ type: 'want', keys: [...keys.slice(0, 15), 'new0'] });
node('new0');
const drops = sent.filter((m) => m.type === 'drop').map((m) => m.key);
check(drops.length === 1 && Number(drops[0].slice(1)) >= 15, `one node gave up its slot, one not wanted now (${drops})`);
check(tiers.state().nodes === slots, 'the page still holds as many as it may');
// More arrivals than unwanted nodes left: never a wanted one.
const many = Array.from({ length: 30 }, (_, i) => `x${i}`);
say({ type: 'want', keys: [...keys.slice(0, 10), ...many] });
for (const k of many) node(k);
const after = sent.filter((m) => m.type === 'drop').map((m) => m.key);
check(!after.some((k) => keys.slice(0, 10).includes(k)), 'a node wanted now never gives up its slot');
check(after.length === 31, `thirty more arrivals, thirty more slots given up (${after.length} drops in all)`);
// n15..n39 were last wanted on the first view; n10..n14 and new0 on the third: the first group goes first.
const firstGroup = after.slice(1, 25);
check(firstGroup.every((k) => /^n\d+$/.test(k) && Number(k.slice(1)) >= 15), `oldest first: the 24 left of n15..n39 before n10..n14 and new0 (${after.slice(1, 27)})`);

// 2b. A node with no slot to be had is handed back to the worker, never stranded as 'sent' (review).
{
  const before = sent.filter((m) => m.type === 'drop').length;
  // Every held node wanted now: nothing may give up its slot.
  const all = [...keys.slice(0, 10), ...many];
  say({ type: 'want', keys: all });
  node('refused');
  const last = sent.filter((m) => m.type === 'drop');
  check(last.length === before + 1 && last[last.length - 1].key === 'refused', `a node with no slot is dropped back to the worker (${last.slice(-1).map((m) => m.key)})`);
}
// 2c. Of nodes last wanted together, the later to arrive goes first: a child before its parent (review).
{
  const tiers2 = T.attachStarTiers(ctx);
  const say2 = (data) => worker.onmessage({ data });
  const n2 = (key) => say2({ type: 'node', key, posLy: new Float32Array(3), absMag: new Float32Array(1), bv: new Float32Array(1), ref: new Uint32Array(1), src: new Uint8Array(1) });
  const born2 = group.children.filter((o) => o.name === 'stars3d:athyg').pop().material.uniforms.uSlotBorn.value;
  check([...born2.image.data].every((x) => x < -1e5), 'buffers made afresh: every slot born long ago, so what they hold shows at once');
  const ks = Array.from({ length: slots }, (_, i) => `p${i}`); // p0 first: the parent of all that came after it
  say2({ type: 'want', keys: ks });
  for (const k of ks) n2(k);
  sent.length = 0;
  say2({ type: 'want', keys: ['q0'] });
  n2('q0');
  const d = sent.filter((m) => m.type === 'drop').map((m) => m.key);
  check(d.length === 1 && d[0] === `p${slots - 1}`, `the last to arrive goes first, the first (the parent) last (${d})`);
  tiers2.dispose();
}

// 3. The fade.
const v = T.tileVert(STARS3D_VERT);
check(!!v && /texelFetch\( uSlotBorn, ivec2\( gl_VertexID \/ \d+, 0 \), 0 \)\.r/.test(v) && v.includes(`gl_VertexID / ${CAPACITY}`), 'each star reads its own slot\'s birth');
check(/vAlpha \*= clamp\( \( uFadeNow - /.test(v) && T.FADE_S > 0.2 && T.FADE_S < 1.5, `and comes up over FADE_S (${T.FADE_S} s)`);
check(born.image.data.length === slots && born.format === THREE.RedFormat && born.type === THREE.FloatType, 'one float texel a slot (R32F)');
check(stampOf(0) < 600, "the fade's clock counts from the module's own start, small enough for a float32 for days (review)");
check(typeof pts.onBeforeRender === 'function', "the fade's clock is set as the tiles are drawn");
tiers.dispose();

// 4. The worker, by its text (it runs in a Worker).
const w = readFileSync(join(ROOT, 'site/js/scene/stars3dworker.js'), 'utf8');
check(!/if \(!keep\.has\(k\)\) sent\.delete\(k\)/.test(w), "a 'want' no longer makes the worker forget what the page holds");
check(/msg\.type === 'drop'\) \{\s*\n\s*sent\.delete\(msg\.key\)[^\n]*\n\s*if \(index\) pump\(\);/.test(w), "it forgets on 'drop', and fetches again at once if the view wants it (review)");
check(/for \(const \[k, stop\] of inFlight\) if \(!keep\.has\(k\)\) stop\.abort\(\);/.test(w) && /signal: stop\.signal/.test(w), 'a fetch the camera has left is cancelled');
check(/if \(!stop\.signal\.aborted\) postMessage\(\{ type: 'error'/.test(w), 'and the cancel is not an error');
check(/if \(inFlight\.get\(t\.key\) === stop\) inFlight\.delete\(t\.key\)/.test(w), 'a cancelled fetch does not clear a newer one of the same node');

if (problems.length) { console.error(problems.map((p) => `FAIL ${p}`).join('\n')); process.exit(1); }
console.log('star tiles keep ok: a node the view left keeps its slot until one is needed, the oldest unwanted first; a node that arrives fades in; stale fetches are cancelled');
