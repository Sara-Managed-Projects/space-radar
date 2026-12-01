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

const N = group === 'm82' ? 48 : 36, leg = group, cam = sr.camera, ease = (u) => u * u * (3 - 2 * u), T0 = Date.parse('2026-12-01T17:00:00Z');
sr.clock.goTo(T0); if (sr.clock.setPaused) sr.clock.setPaused(true); await sleep(6000);
if (group === 'earth' || group === 'saturn') { sr.isLayerDrawable = () => false; sr.marksStale = true; }
let sats = [], roots = new Set(), hid = {};
const PLANET = leg === 'earth' || leg === 'saturn';
const clear = () => { strip(); if (sr.scene.background && sr.scene.background.set) sr.scene.background.set(0x000000); sr.renderer.setClearColor(0x000000, 1);
  sr.scene.traverse((o) => { if (!(o.isPoints || o.isSprite)) return; for (let a = o; a; a = a.parent) if (roots.has(a)) return; o.visible = false; hid[o.type + ':' + (o.name || (o.parent && o.parent.name) || '?')] = 1; });
  if (PLANET) for (const r of worldRecords()) if (r.id !== leg && r.id !== 'sun') { const m = sr.worlds.meshFor && sr.worlds.meshFor(r.id); if (m) m.visible = false; } };
const dots = (cv) => { const g = cv.getContext('2d'), w = cv.width, h = cv.height, R0 = 6371 / sr.stage.unitKm; let n = 0; const c = cam.position; for (const r of sats) { const p = sr.positionOfRecord(r); if (!p) continue; const v = c.clone().set(p.x, p.y, p.z), d = v.clone().sub(c), L = d.length(); d.normalize(); const b = c.dot(d), q = b * b - (c.lengthSq() - R0 * R0); if (q > 0) { const t = -b - Math.sqrt(q); if (t > 0 && t < L) continue; } const s = v.project(cam); if (s.z > 1 || Math.abs(s.x) > 1 || Math.abs(s.y) > 1) continue; const X = (s.x + 1) / 2 * w, Y = (1 - s.y) / 2 * h, k = w / 1920; g.fillStyle = 'rgba(255,240,214,.22)'; g.beginPath(); g.arc(X, Y, 3.4 * k, 0, 7); g.fill(); g.fillStyle = 'rgba(255,244,224,.95)'; g.beginPath(); g.arc(X, Y, 1.5 * k, 0, 7); g.fill(); n++; } return n; };
const frame = async (i, row) => { clear(); if (sr.viewShift) sr.viewShift.update = () => {}; if (cam.clearViewOffset) cam.clearViewOffset(); const f = sr.rendererApi.renderTo(1920, 1080), cv = document.createElement('canvas'); cv.width = 1920; cv.height = 1080; cv.getContext('2d').drawImage(f, 0, 0, 1920, 1080); if (leg === 'earth') row.sats = dots(cv); cv.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;z-index:2147483647'; document.body.append(cv); await window.cdpShot(`${leg}-${String(i).padStart(2, '0')}`); cv.remove(); out.push({ i, ...row }); };
const ONLY = new URLSearchParams(location.search).get('test') === '1' ? [0, N >> 1, N - 1] : [...Array(N).keys()];
if (PLANET) {
  sr.setStage(leg); sr.worlds.preload(leg); await sleep(20000);
  if (leg === 'earth') { sats = sr.records().filter((r) => /^sat-/.test(r.id)); out.push({ catalogue: sats.length }); }
  const w = worldRecords().find((r) => r.id === leg), R0 = w.meta.radiusKm / sr.stage.unitKm, up = cam.up.clone().normalize();
  const K = leg === 'earth' ? { ph: [46, 64], el: [2, 5], ax: [0.75, 0.95], ay: [-0.2, 0] } : { ph: [4, -2], el: [22, 18], ax: [0.1, 0], ay: [0, 0.05] };
  const D = leg === 'earth' ? [2.05, 3.1] : [5.6, 4.7];
  for (const i of ONLY) { const u = ease(i / (N - 1)), m = (a) => a[0] + (a[1] - a[0]) * u, dist = D[0] * Math.pow(D[1] / D[0], u); if (leg === 'earth') sr.clock.goTo(T0 + i * 20000);
    const sn = sr.worlds.sunDirOf(leg), S = up.clone().set(sn.x, sn.y, sn.z).normalize(); let off; const e = m(K.el) * Math.PI / 180;
    if (leg === 'saturn') { const me = sr.worlds.meshFor(leg); me.updateMatrixWorld(); const q = me.matrixWorld.elements, n = up.clone().set(q[4], q[5], q[6]).normalize(); if (n.dot(S) < 0) n.negate(); if (i === 0) out.push({ sunOverRings: Math.asin(n.dot(S)) * 180 / Math.PI }); const fl = S.clone().addScaledVector(n, -n.dot(S)).normalize().applyAxisAngle(n, m(K.ph) * Math.PI / 180); off = fl.multiplyScalar(Math.cos(e)).addScaledVector(n, Math.sin(e)); }
    else { const o = litOffset(sn, up, m(K.ph) * Math.PI / 180), v = up.clone().set(o.x, o.y, o.z).normalize(), flat = v.clone().addScaledVector(up, -v.dot(up)).normalize(); off = flat.multiplyScalar(Math.cos(e)).addScaledVector(up, Math.sin(e)); }
    const right = up.clone().cross(off).normalize(), c = sr.worlds.meshFor(leg).matrixWorld.elements, t = up.clone().set(c[12], c[13], c[14]).addScaledVector(right, -m(K.ax) * R0).addScaledVector(up, m(K.ay) * R0);
    sr.cameraRig.flyTo({ targetScene: { x: t.x, y: t.y, z: t.z }, distance: dist * R0, offset: { x: off.x, y: off.y, z: off.z }, ms: 0 }); await sleep(i ? 2500 : 15000); await frame(i, {}); }
} else {
  const id = { eskimo: 'dso-eskimo-nebula', m82: 'dso-m82', cartwheel: 'dso-cartwheel-galaxy' }[leg], r = sr.recordById(id); if (!r) throw new Error('not on the map');
  sr.select(r, { fly: true, undo: false }); await sleep(90000);
  const p = sr.positionOfRecord(r), P = cam.position.clone().set(p.x, p.y, p.z), dd = P.distanceTo(cam.position);
  sr.scene.traverse((o) => { if (o.name === `deep-hero-${leg}`) roots.add(o); }); out.push({ roots: [...roots].map((o) => o.name) }); if (!roots.size) throw new Error('the hero is not in the scene');
  const st = { d: sr.cameraRig.state.distance, a: sr.cameraRig.state.azimuth, p: sr.cameraRig.state.polar }, K = { eskimo: [1, 1, 0, 0, 0.87, 1.12], m82: [0.85, 0.85, 3, 43, 1, 1], cartwheel: [0.7, 0.7, 0, 0, 0.84, 0.36] }[leg];
  for (const i of ONLY) { const u = ease(i / (N - 1)); sr.cameraRig.flyTo({ distance: st.d * K[0] * Math.pow(K[1] / K[0], u), azimuth: st.a + (K[2] + (K[3] - K[2]) * u) * Math.PI / 180, polar: st.p, ms: 0 }); await sleep(i ? 2500 : 40000); cam.zoom = K[4] * Math.pow(K[5] / K[4], u); cam.updateProjectionMatrix(); await frame(i, { zoom: cam.zoom }); cam.zoom = 1; cam.updateProjectionMatrix(); }
}
out.push({ hidden: Object.keys(hid) });
return out;
