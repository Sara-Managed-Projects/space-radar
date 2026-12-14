// star-tiles: AT-HYG's nodes on a round trip (scene/stars3dtiles.js). On the stellar
// rung the camera stands by the Sun until the nodes have come, jumps 2 000 light-years toward Orion, and comes back.
// Logged: the nodes uploaded on each leg (state().arrivals: this branch counts them; the fetches are the worker's, which
// the page's resource list does not see), the nodes held and wanted, and frames 0.15, 0.35 and 0.7 s after each jump,
// where a node that arrives comes up over 0.6 s (this branch) or snaps in (main). Coming back, this branch still holds
// the first place's nodes and uploads none; main dropped them on the way out and uploads them all again.
//   gh workflow run look.yml --ref <branch> -f probe=star-tiles -f ref=main [-f mobile=true]
//   gh workflow run look.yml --ref <branch> -f probe=star-tiles -f ref=<branch> [-f mobile=true]
look.probe = 'star-tiles';
const out = { problems: [], legs: [] };
const arrivals = () => (sr.starTiers && sr.starTiers.state ? sr.starTiers.state().arrivals : undefined);
const held = () => (sr.starTiers && sr.starTiers.state ? sr.starTiers.state().nodes : null);
sr.setStage('stellar');
await until(() => !!sr.starTiers, 120000, 500);
if (!sr.starTiers) out.problems.push('scene/stars3dtiles.js never attached');
sr.setLayerOn('stars', true);
await sleep(6000);
const start = sr.cameraRig.saveState();
await until(() => held() > 0, 40000, 500);
await sleep(8000);
const dir = { x: -0.4, y: 0.3, z: 0.85 };
const LY = 9460730472580.8 / sr.stage.unitKm;
const t0 = start.target;
{ const st0 = sr.starTiers ? sr.starTiers.state() : {}; await shot('home', `By the Sun before the jump: ${held()} nodes held, ${st0.wanted} wanted`, 0); }
for (const [leg, target] of [['out', { x: t0.x + dir.x * 2000 * LY, y: t0.y + dir.y * 2000 * LY, z: t0.z + dir.z * 2000 * LY }], ['back', t0]]) {
  const before = arrivals();
  sr.cameraRig.flyTo({ targetScene: target, distance: start.distance, ms: 0 });
  for (const [s, wait] of [[0.15, 150], [0.35, 200], [0.7, 350]]) { await sleep(wait); const now = sr.starTiers ? sr.starTiers.state() : {}; await shot(`${leg}-${Math.round(s * 1000)}ms`, `${leg === 'out' ? '2 000 light-years toward Orion' : 'Back by the Sun'}, ${s} s after the jump: ${held()} nodes held, ${now.wanted} wanted, ${now.drawn} star slots drawn`, 0); }
  await sleep(10000);
  const st = sr.starTiers ? sr.starTiers.state() : {};
  await shot(`${leg}-settled`, `${leg === 'out' ? '2 000 light-years toward Orion' : 'Back by the Sun'}, settled: ${held()} nodes held, ${st.wanted} wanted, ${st.stars} stars`, 0);
  // Diagnosis: the same frame with every slot's fade forced to done, where the tiles' shader has one.
  const pts = sr.stars3d && sr.stars3d.group ? sr.stars3d.group.children.find((o) => o.name === 'stars3d:athyg') : null;
  const born = pts && pts.material.uniforms.uSlotBorn ? pts.material.uniforms.uSlotBorn.value : null;
  if (born) { born.image.data.fill(-1e6); born.needsUpdate = true; await sleep(800); await shot(`${leg}-nofade`, `${leg}: every slot's fade forced to done`, 0); }
  out.legs.push({ leg: leg + ':diag', stars: st.stars, drawn: st.drawn, fadeShader: !!born, magLimit: st.magLimit });
  out.legs.push({ leg, uploaded: Number.isFinite(before) ? arrivals() - before : 'not counted on this ref', held: held(), wanted: st.wanted });
}
if (out.problems.length) out.fail = out.problems.join('; ');
return finish(out);
