// moon-normals: SATURN'S SMALL MOONS CLOSE UP, LIT FROM THE SIDE (forge internal #77: the normal maps baked onto their shapes).
// The clock held at 2026-10-15 12:00 UTC, the moons layer on. For each of Hyperion, Janus and Epimetheus (`-f subject=pan_atlas` for others):
//   1. the record selected as a click on its row does, once the file has replaced the procedural stand-in (`sr:model-upgraded`);
//   2. from 0.55 of the distance the app frames it at, the camera about 75 degrees round from the Sun on either side, so the light
//      grazes the surface and the relief (or its absence) is what the picture is of; and once as the app frames it.
// Run against the branch before and after the bake with the same width and height; the pictures pair by name.
look.probe = 'moon-normals';
const out = { scenes: [], problems: [] };
const add = (a, b, k = 1) => ({ x: a.x + b.x * k, y: a.y + b.y * k, z: a.z + b.z * k });
sr.clock.goTo(Date.UTC(2026, 9, 15, 12, 0, 0));
sr.clock.setPaused(true);
try { if (!sr.isLayerOn('moons')) sr.setLayerOn('moons', true); } catch (e) { look.warns.push('probe: moons layer: ' + e); }
await sleep(5000);

const upgraded = new Map();
window.addEventListener('sr:model-upgraded', (e) => { if (e && e.detail) upgraded.set(e.detail.id, Date.now()); });
const camera = () => rig.camera || sr.camera;
const lookingAt = () => {
  const c = camera();
  c.updateMatrixWorld();
  const e = c.matrixWorld.elements;
  const f = unit({ x: -e[8], y: -e[9], z: -e[10] });
  const d = rig.state.distance;
  return { x: c.position.x + f.x * d, y: c.position.y + f.y * d, z: c.position.z + f.z * d };
};
const toSun = (from) => { const s = sr.worlds.meshFor('sun').position; return unit({ x: s.x - from.x, y: s.y - from.y, z: s.z - from.z }); };
/** Whether the drawn model carries the baked relief: a normal map of the object-space kind on its material. */
const relief = () => {
  let found = null;
  try {
    sr.scene.traverse((o) => {
      if (found || !o.isMesh || !o.material || !o.visible) return;
      const m = Array.isArray(o.material) ? o.material[0] : o.material;
      if (m && m.normalMap && m.normalMapType === 1) found = { w: m.normalMap.image && m.normalMap.image.width, h: m.normalMap.image && m.normalMap.image.height };
    });
  } catch (e) { look.warns.push('probe: relief: ' + e); }
  return found;
};

const BODIES = ['hyperion', 'janus', 'epimetheus'];
const asked = (new URLSearchParams(location.search).get('lookSubject') || '').split('_').filter(Boolean);
for (const id of (asked.length ? asked : BODIES)) {
  if (!sr.recordById(id)) { out.problems.push('no record ' + id); look.missing.push(id); continue; }
  const t0 = Date.now();
  await go(id, null, 3000);
  const arrived = await until(() => upgraded.has(id), 120000, 500);
  await sleep(2500);
  const d = rig.state.distance;
  const sun = toSun(lookingAt());
  const side = unit(cross(sun, { x: 0, y: 1, z: 0 }));
  await shot(`${id}-0-framed`, `${id} as the app frames it`, 2500);
  const entry = { id, arrived, ms: arrived ? upgraded.get(id) - t0 : null, distance: d, relief: relief() };
  for (const [k, s] of [[1, 1], [2, -1]]) {
    rig.flyTo({ offset: unit(add(add(sun, side, 3.7 * s), { x: 0, y: 1, z: 0 }, 0.4)), distance: d * 0.55, ms: 0 });
    await shot(`${id}-${k}-side`, `${id} from 0.55 of the distance, the Sun about 75 degrees to the ${s > 0 ? 'left' : 'right'}: the relief under a grazing light`, 3500);
  }
  out.scenes.push(entry);
  if (!arrived) out.problems.push(id + ': the model file did not replace the procedural shape in two minutes');
}
sr.clock.live();
const fail = out.problems.length ? out.problems.join('; ') : undefined;
return finish({ ...out, fail });
