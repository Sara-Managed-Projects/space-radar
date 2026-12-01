// Close, composed pictures for the landing pages: the scene alone at 3200 x 1800.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const until = async (fn, ms, what) => { const t = Date.now(); while (!fn()) { if (Date.now() - t > ms) throw new Error('timed out: ' + what); await sleep(250); } };
await until(() => window.__srLayersReady === true && window.spaceRadar, 400000, 'the layers');
const sr = window.spaceRadar; if (sr.loadAfterFirstVisit) await sr.loadAfterFirstVisit().catch(() => {}); for (const k of ['wantNebulae', 'wantDeep']) try { if (sr[k]) await sr[k](); } catch (e) { console.warn(k, e); } await sleep(6000);
const imp = (p) => import(new URL(p, location.href).href), { litOffset } = await imp('js/scene/framing.js'), { worldRecords } = await imp('js/scene/worlds.js');
const out = [], group = new URLSearchParams(location.search).get('set');
const strip = () => { const hide = (o) => { if (o && typeof o.visible === 'boolean') o.visible = false; }; if (sr.glyphLayers) for (const gl of sr.glyphLayers.values()) if (gl && gl.setVisible) gl.setVisible(false); for (const k of ['orbitLine', 'ephPath', 'groundTrack', 'orbitRings', 'figures', 'pulsars']) { const o = sr[k]; if (o) { hide(o.line); hide(o.group); } } sr.scene.traverse((o) => { if (o.isLine || o.isLineSegments || o.isLineLoop || /halo|reticle|label/i.test(o.name || '')) o.visible = false; }); };
const snap = async (name, row, w = 3200, h = 1800) => { strip(); if (sr.viewShift) sr.viewShift.update = () => {}; if (sr.camera.clearViewOffset) sr.camera.clearViewOffset(); const f = sr.rendererApi.renderTo(w, h); let im = document.createElement('img'); im.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;z-index:2147483647;background:black;object-fit:contain'; document.body.append(im); im.src = f.toDataURL('image/png'); await im.decode(); await window.cdpShot(name); im.remove(); out.push({ shot: name, ...row }); };
// [name, world, phase degrees, height degrees, distance in radii, aside in radii (right), up in radii, quiet]

const N = 36, ease = (u) => u * u * (3 - 2 * u), leg = group, cam = sr.camera;
const T0 = Date.parse('2026-12-01T17:00:00Z');
sr.clock.goTo(T0); if (sr.clock.setPaused) sr.clock.setPaused(true); await sleep(8000);
// Satellites as points at their own computed places for the frame's time; those behind the Earth are not drawn.
const dots = (cv) => { const g = cv.getContext('2d'), w = cv.width, h = cv.height, R0 = 6371 / sr.stage.unitKm; let n = 0; const c = cam.position;
  for (const r of sats) { const p = sr.positionOfRecord(r); if (!p) continue; const v = c.clone().set(p.x, p.y, p.z), d = v.clone().sub(c), L = d.length(); d.normalize(); const b = c.dot(d), q = b * b - (c.lengthSq() - R0 * R0); if (q > 0) { const t = -b - Math.sqrt(q); if (t > 0 && t < L) continue; } const s = v.project(cam); if (s.z > 1 || Math.abs(s.x) > 1 || Math.abs(s.y) > 1) continue; g.fillStyle = 'rgba(255,240,214,.85)'; g.beginPath(); g.arc((s.x + 1) / 2 * w, (1 - s.y) / 2 * h, w / 1920 * 1.15, 0, 7); g.fill(); n++; } return n; };
let sats = [];
const quiet = () => { sr.isLayerDrawable = () => false; sr.marksStale = true; };
const frame = async (i, row) => { strip(); sr.scene.traverse((o) => { if (/^deep-localdust/.test(o.name || '')) o.visible = false; }); if (sr.viewShift) sr.viewShift.update = () => {}; if (cam.clearViewOffset) cam.clearViewOffset(); const f = sr.rendererApi.renderTo(1920, 1080), cv = document.createElement('canvas'); cv.width = 1920; cv.height = 1080; cv.getContext('2d').drawImage(f, 0, 0, 1920, 1080); if (leg === 'earth') row.sats = dots(cv); cv.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;z-index:2147483647'; document.body.append(cv); await window.cdpShot(`${leg}-${String(i).padStart(2, '0')}`); cv.remove(); out.push({ i, ...row }); };
if (leg === 'earth' || leg === 'saturn') {
  sr.setStage(leg); sr.worlds.preload(leg); await sleep(15000); quiet();
  if (leg === 'earth') { sats = sr.records().filter((r) => /^sat-/.test(r.id)); out.push({ catalogue: sats.length }); }
  const w = worldRecords().find((r) => r.id === leg), R0 = w.meta.radiusKm / sr.stage.unitKm, up = cam.up.clone().normalize();
  const K = leg === 'earth' ? { ph: [38, 66], el: [0, 5], d: [1.75, 2.9], ax: [0.62, 0.95], ay: [-0.35, 0] } : { ph: [62, 34], el: [15, 7], d: [4.4, 2.7], ax: [1.1, 0.5], ay: [0, 0.1] };
  for (let i = 0; i < N; i++) { const u = ease(i / (N - 1)), m = (a) => a[0] + (a[1] - a[0]) * u; if (leg === 'earth') sr.clock.goTo(T0 + i * 5000);
    const sun = sr.worlds.sunDirOf(leg), o = litOffset(sun, up, m(K.ph) * Math.PI / 180), v = up.clone().set(o.x, o.y, o.z).normalize(), flat = v.clone().addScaledVector(up, -v.dot(up)).normalize(), e = m(K.el) * Math.PI / 180, off = flat.multiplyScalar(Math.cos(e)).addScaledVector(up, Math.sin(e)), right = up.clone().cross(off).normalize(), c = sr.worlds.meshFor(leg).matrixWorld.elements;
    const t = up.clone().set(c[12], c[13], c[14]).addScaledVector(right, -m(K.ax) * R0).addScaledVector(up, m(K.ay) * R0);
    sr.cameraRig.flyTo({ targetScene: { x: t.x, y: t.y, z: t.z }, distance: m(K.d) * R0, offset: { x: off.x, y: off.y, z: off.z }, ms: 0 }); await sleep(i ? 2500 : 15000); await frame(i, {}); }
} else {
  const r = sr.recordById(leg === 'rosette' ? 'dso-rosette-nebula' : 'dso-m31'); if (!r) throw new Error('not on the map'); sr.select(r, { fly: true, undo: false }); await sleep(25000);
  const st = { d: sr.cameraRig.state.distance, a: sr.cameraRig.state.azimuth, p: sr.cameraRig.state.polar }, K = leg === 'rosette' ? { d: [1.15, 0.55], a: [-5, 5] } : { d: [0.36, 0.72], a: [-7, 5] };
  for (let i = 0; i < N; i++) { const u = ease(i / (N - 1)), m = (a) => a[0] + (a[1] - a[0]) * u; sr.cameraRig.flyTo({ distance: st.d * m(K.d), azimuth: st.a + m(K.a) * Math.PI / 180, polar: st.p, ms: 0 }); await sleep(i ? 2500 : 12000); await frame(i, { d: sr.cameraRig.state.distance }); }
}
return out;
