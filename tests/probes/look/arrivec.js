
look.probe = 'arrivec';
const out = { poses: [] };
const ID = (new URLSearchParams(location.search).get('lookSubject') || '').split('.t')[0];
const deg = Math.PI / 180;
try { localStorage.setItem('sr:keyhint', '1'); } catch {}
const st = () => { try { return (sr.deep.stats().heroes || []).find((h) => h.loaded && h.level >= 2) || null; } catch { return null; } };
const snap = async (name, note) => { const a = performance.now(); let n = 0; await new Promise((r) => { const f = () => { n++; performance.now() - a > 3000 ? r() : requestAnimationFrame(f); }; requestAnimationFrame(f); });
  out.poses.push({ name, fps: Math.round(n / 3 * 10) / 10, hero: JSON.stringify(st()), stage: sr.stage.worldId, d: rig.state.distance, az: rig.state.azimuth, po: rig.state.polar }); await shot(name, note + ' ' + JSON.stringify(out.poses[out.poses.length - 1])); };
// 1: by the link the page was opened with
await until(() => { try { return (sr.deep.stats().heroes || []).some((h) => h.loaded && h.level >= 2); } catch { return false; } }, 60000);
await sleep(14000);
await snap('01-link', 'by the link');
// 2: from the Earth, found and flown to
sr.deselect(); await stage('earth', 8000);
await go(ID, null, 20000);
await snap('02-fly', 'by search and Fly to it');
const a0 = rig.state.azimuth, p0 = rig.state.polar, d0 = rig.state.distance;
let i = 3;
for (const [az, po, k] of [[5, 0, 1], [20, 0, 1], [45, 0, 1], [85, 0, 1], [0, -40, 1], [0, 0, 0.45], [40, -15, 0.4]]) {
  rig.flyTo({ azimuth: a0 + az * deg, polar: Math.max(0.15, Math.min(Math.PI - 0.15, p0 + po * deg)), distance: d0 * k, ms: 0 });
  await sleep(4500);
  await snap(`${String(i++).padStart(2, '0')}-az${az}-po${po}-x${k}`, `turned ${az}, ${po} at ${k}`);
}
rig.flyTo({ azimuth: a0, polar: p0, distance: d0, ms: 0 });
sr.deselect(); await sleep(6000); await snap('10-let-go', 'deselected');
await go(ID, null, 15000); await stage('earth', 9000); await snap('11-earth', 'from the wave straight to the Earth');
out.inScene = []; sr.scene.traverse((o) => { if (/radcliffe/.test(o.name)) out.inScene.push(o.name); });
out.labels = document.getElementById('labels').style.opacity;
return finish(out);
