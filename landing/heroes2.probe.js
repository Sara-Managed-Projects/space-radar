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

const leg = group, cam = sr.camera;
let sats = [];
const quiet = () => { sr.isLayerDrawable = () => false; sr.marksStale = true; };
const frame = async (i, row) => { strip(); sr.scene.traverse((o) => { if (/^deep-localdust/.test(o.name || '')) o.visible = false; }); if (sr.viewShift) sr.viewShift.update = () => {}; if (cam.clearViewOffset) cam.clearViewOffset(); const f = sr.rendererApi.renderTo(1920, 1080), cv = document.createElement('canvas'); cv.width = 1920; cv.height = 1080; cv.getContext('2d').drawImage(f, 0, 0, 1920, 1080); if (leg === 'earth') row.sats = dots(cv); cv.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;z-index:2147483647'; document.body.append(cv); await window.cdpShot(`${leg}-${String(i).padStart(2, '0')}`); cv.remove(); out.push({ i, ...row }); };

const H = { eskimo: 'dso-eskimo-nebula', m82: 'dso-m82', cartwheel: 'dso-cartwheel-galaxy', hoag: 'dso-hoags-object', boomerang: 'dso-boomerang-nebula' };
const r = sr.recordById(H[leg]); if (!r) throw new Error('not on the map'); sr.select(r, { fly: true, undo: false }); await sleep(40000);
const st = { d: sr.cameraRig.state.distance, a: sr.cameraRig.state.azimuth, p: sr.cameraRig.state.polar }; out.push({ arrive: st, stage: sr.stage.worldId });
const shots = leg === 'm82' ? [[1, 0], [0.75, 0], [0.75, 35], [0.75, 80]] : [[1, 0], [0.7, 0], [0.7, 2]];
for (let i = 0; i < shots.length; i++) { if (i) { sr.cameraRig.flyTo({ distance: st.d * shots[i][0], azimuth: st.a + shots[i][1] * Math.PI / 180, polar: st.p, ms: 0 }); await sleep(12000); } await frame(i, { k: shots[i] }); }
return out;
