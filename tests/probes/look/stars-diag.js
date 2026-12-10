// stars-diag: why the Nearby stars rung draws no catalogue stars toward Orion from the Sun (#1581). The camera at the Sun
// looking at Orion, then the naked-eye sky's uniforms, the LOD strengths, the camera's distance from the Sun, and pictures
// with the panorama hidden and with the points' gain forced to 1.
look.probe = 'stars-diag';
const out = { problems: [] };
const LY_KM = 9.4607304725808e12;
sr.setStage('stellar');
await until(() => !!(sr.stars3d && sr.stars3d.records && sr.stars3d.records().length > 1000), 120000, 500);
await stage('stellar', 9000);
const e = 23.4392911 * Math.PI / 180;
const A = sr.stage.affineFrom('sun-inertial', sr.stage.tMs);
const at = (raDeg, decDeg, ly) => {
  const ra = raDeg * Math.PI / 180, dec = decDeg * Math.PI / 180;
  const q = [Math.cos(dec) * Math.cos(ra), Math.cos(dec) * Math.sin(ra), Math.sin(dec)];
  const k = [q[0], q[1] * Math.cos(e) + q[2] * Math.sin(e), -q[1] * Math.sin(e) + q[2] * Math.cos(e)].map((v) => v * ly * LY_KM);
  const p = [0, 1, 2].map((i) => A.o[i] + A.x[i] * k[0] + A.y[i] * k[1] + A.z[i] * k[2]);
  return { x: p[0], y: p[1], z: p[2] };
};
const sun = at(0, 0, 0);
const orion = at(83.0, 0.5, 20);
rig.flyTo({ targetScene: orion, offset: unit({ x: sun.x - orion.x, y: sun.y - orion.y, z: sun.z - orion.z }), distance: 20.002 * LY_KM / sr.stage.unitKm, ms: 0 }); // 0.002 ly (126 au) behind the Sun, outside it
await sleep(8000);
const sf = sr.starfield;
const pts = []; sr.scene.traverse((o) => { if (o.isPoints && o.name === 'stars') pts.push(o); });
const u = pts[0] && pts[0].material.uniforms;
const val = (x) => (x && x.value !== undefined ? (typeof x.value === 'number' ? x.value : (x.value.toArray ? x.value.toArray() : String(x.value))) : x);
out.camKmFromSun = Math.hypot(sr.camera.position.x - sun.x, sr.camera.position.y - sun.y, sr.camera.position.z - sun.z) * sr.stage.unitKm;
out.starfieldUniforms = u ? Object.fromEntries(Object.entries(u).map(([k, v]) => [k, val(v)])) : null;
out.starfieldMaterial = pts[0] ? { opacity: pts[0].material.opacity, blending: pts[0].material.blending, transparent: pts[0].material.transparent, depthTest: pts[0].material.depthTest, visible: pts[0].visible, groupScale: pts[0].parent && pts[0].parent.scale.toArray(), groupPos: pts[0].parent && pts[0].parent.position.toArray(), drawRange: pts[0].geometry.drawRange, count: pts[0].geometry.attributes.position.count } : null;
out.cameraFar = sr.camera.far; out.cameraNear = sr.camera.near;
out.state = null;
try { const g = pts[0].geometry; const a = g.attributes.aAlpha || g.attributes.alpha; const s = g.attributes.aSize; out.attrs = { alphaMax: a ? Math.max(...a.array) : null, sizeMax: s ? Math.max(...s.array) : null, names: Object.keys(g.attributes) }; } catch (err) { out.problems.push('attrs: ' + err); }
await shot('diag-1', 'as drawn', 500);
const mw = []; sr.scene.traverse((o) => { if (o.name === 'milkyway') mw.push(o); });
mw.forEach((o) => { o.visible = false; });
await sleep(2000);
await shot('diag-2', 'the panorama hidden', 500);
if (u && u.uGain) { out.gainWas = u.uGain.value; u.uGain.value = 1; }
if (u && u.uHoleCount) { out.holesWere = u.uHoleCount.value; u.uHoleCount.value = 0; }
await sleep(2000);
await shot('diag-3', 'the panorama hidden, the points gain 1 and no holes', 500);
mw.forEach((o) => { o.visible = true; });
return finish(out);
