// tests/probes/look/atlink.js -- a link to a deep-sky object, opened in a FRESH page (public: "Links to deep-sky objects
// open them"). The probe's own page is already running, so the link is loaded in a frame of the whole window, which
// boots from nothing exactly as a pasted address does; what it reports is read from that frame's own map.
//
//   gh workflow run look.yml -f probe=atlink -f subject=dso-m82            one link: `#at=<subject>`
//   gh workflow run look.yml -f probe=atlink -f subject=pointer            M82 by link, then El Gordo chosen with the
//                                                                          camera left there: the off-screen chip
// One link a run: two maps booting in software GL is most of the job's time.
//
// For a link: whether the card opened on the record named, whether `at=` is still in the address, every flight the
// camera was given on the way (who asked is the first lines of the stack), the camera's distance from the record
// against what "Fly to it" gives on the same page. `fail` names what did not hold.
look.probe = 'atlink';
const subject = new URLSearchParams(location.search).get('lookSubject') || 'dso-m82';
const pointerRun = subject === 'pointer';
const id = pointerRun ? 'dso-m82' : subject;
const hash = pointerRun ? '#at=dso-m82&stage=stellar' : `#at=${id}`;
const bad = [];
const frame = document.createElement('iframe');
frame.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;border:0;z-index:2147483647;background:#000';
document.body.appendChild(frame);
// The page under the frame draws nothing worth its frames.
try { sr.renderer.setAnimationLoop(null); } catch { /* the frame is on top all the same */ }
const LY = 9460730472580.8;
const t0 = Date.now();
frame.src = `/?sw=0&look=1${hash}`;
// The map is wrapped the moment it is on the frame's window, before its layers land and the link is read.
const flights = [];
const stagesSeen = [];
await until(() => frame.contentWindow && frame.contentWindow.spaceRadar && frame.contentWindow.spaceRadar.cameraRig, 600000, 50);
const w = frame.contentWindow;
const s0 = w.spaceRadar;
if (s0 && s0.cameraRig) {
  const real = s0.cameraRig.flyTo.bind(s0.cameraRig);
  s0.cameraRig.flyTo = (o = {}) => {
    const st = s0.stage;
    const t = o.targetScene;
    flights.push({ s: Math.round((Date.now() - t0) / 100) / 10, stage: st.worldId, distanceLy: Number.isFinite(o.distance) ? o.distance * st.unitKm / LY : null, targetFromSunLy: t ? Math.hypot(t.x, t.y, t.z) * st.unitKm / LY : null, ms: o.ms, path: !!o.path, sel: s0.selected && s0.selected() ? s0.selected().id : null, by: String(new Error().stack).split('\n').slice(2, 6).map((x) => x.trim().replace(/https?:\/\/[^/]+\//, '').slice(0, 90)).join(' < ') });
    return real(o);
  };
  w.addEventListener('sr:stage', (e) => stagesSeen.push({ s: Math.round((Date.now() - t0) / 100) / 10, to: e && e.detail ? e.detail.worldId : null }));
}
const booted = await until(() => w.__srLayersReady && w.spaceRadar, 600000, 500);
const camLy = () => {
  const s = w.spaceRadar;
  const r = s.recordById(id);
  const p = r ? s.positionOfRecord(r) : null;
  const cam = s.camera.position;
  return { stage: s.stage.worldId, camToRecordLy: p ? Math.hypot(cam.x - p.x, cam.y - p.y, cam.z - p.z) * s.stage.unitKm / LY : null, rigDistanceLy: s.cameraRig.state.distance * s.stage.unitKm / LY, flying: !!s.cameraRig.state.flying };
};
const seen = () => {
  const s = w.spaceRadar;
  const sel = s && s.selected && s.selected();
  const card = w.document.getElementById('sr-card');
  const note = w.document.querySelector('.sr-scenenote__text');
  return {
    s: Math.round((Date.now() - t0) / 1000), hash: w.location.hash, selected: sel ? sel.id : null, stage: s && s.stage.worldId,
    card: !!(card && card.offsetParent !== null && card.textContent.trim()), later: s && s.laterLayersLoaded ? s.laterLayersLoaded() : null,
    deepSky: s ? s.recordsFor('deep-sky').length : 0, beyond: s ? s.recordsFor('beyond-more').length : 0, deep: !!(s && s.deep), note: note ? note.textContent.slice(0, 120) : '',
  };
};
const trace = [];
if (booted) {
  for (let i = 0; i < 60; i++) {
    const row = seen();
    const last = trace[trace.length - 1];
    if (!last || JSON.stringify({ ...last, s: 0 }) !== JSON.stringify({ ...row, s: 0 })) trace.push(row);
    if (row.selected === id && !w.spaceRadar.cameraRig.state.flying && i > 6) break;
    await sleep(1000);
  }
}
// The hero's share, a second at a time, from the arrival on: is the object drawn, and how long after the link it is.
const heroTrace = [];
if (booted) {
  for (let i = 0; i < 12; i++) {
    const s = w.spaceRadar;
    const st = s.deep && s.deep.stats ? s.deep.stats() : null;
    const hero = st ? st.heroes.find((h) => h.id === id.replace(/^(dso|exotic-cl)-/, '')) : null;
    const share = hero ? hero.share : null;
    heroTrace.push({ s: Math.round((Date.now() - t0) / 1000), hero, rPx: s.deep ? s.deep.radiusPx(id) : null, level: s.deep ? s.deep.level(id) : null, pending: st ? st.pending : null, drawable: s.isLayerDrawable(s.layers.find((l) => l.id === 'deep-sky')), flying: !!s.cameraRig.state.flying });
    if (share >= 0.99 && i > 3) break;
    await sleep(1000);
  }
}
await sleep(2000);
const end = booted ? seen() : null;
const arrivedLink = booted ? camLy() : null;
await shot(`atlink-${subject}-link`, `${hash}: as the link leaves it`);
let arrivedFly = null;
let pointer = null;
const rec = booted ? w.spaceRadar.recordById(id) : null;
if (rec && !pointerRun) {
  // "Fly to it", as the card's button does, from where the link left the camera.
  const before = flights.length;
  w.spaceRadar.flyToRecord(rec, 800);
  await sleep(8000);
  const st = w.spaceRadar.deep && w.spaceRadar.deep.stats ? w.spaceRadar.deep.stats() : null;
  arrivedFly = { ...camLy(), flights: flights.slice(before), hero: st ? st.heroes.find((h) => h.id === id.replace(/^(dso|exotic-cl)-/, '')) : null, rPx: w.spaceRadar.deep ? w.spaceRadar.deep.radiusPx(id) : null, level: w.spaceRadar.deep ? w.spaceRadar.deep.level(id) : null };
  await shot(`atlink-${subject}-fly`, `${hash}: then Fly to it`);
}
if (rec && pointerRun) {
  const s = w.spaceRadar;
  const gordo = s.recordById('exotic-cl-el-gordo') || (await (async () => { await s.loadMoreCatalogues(); return s.recordById('exotic-cl-el-gordo'); })());
  if (gordo) s.select(gordo, { fly: false });
  await sleep(3000);
  const chip = w.document.querySelector('.sr-chevron');
  const p = gordo ? s.positionOfRecord(gordo) : null;
  const cam = s.camera.position;
  pointer = {
    stage: s.stage.worldId, label: chip ? chip.getAttribute('aria-label') : null, hud: s.hud && s.hud.state ? JSON.stringify(s.hud.state()).slice(0, 300) : null,
    camFromSunLy: Math.hypot(cam.x, cam.y, cam.z) * s.stage.unitKm / LY,
    gordoFromSunLy: p ? Math.hypot(p.x, p.y, p.z) * s.stage.unitKm / LY : null,
    camToGordoLy: p ? Math.hypot(p.x - cam.x, p.y - cam.y, p.z - cam.z) * s.stage.unitKm / LY : null,
    distLy: gordo && gordo.meta ? gordo.meta.distLy : null,
    crumb: [...w.document.querySelectorAll('.sr-scalerail__rung')].map((li) => (li.getAttribute('aria-current') ? '*' : '') + li.textContent).join(' '),
  };
  await shot('atlink-pointer', 'M82 by link, El Gordo chosen, the camera left at M82');
}
if (!end || end.selected !== id) bad.push(`${hash}: not opened (selected ${end && end.selected})`);
else if (!/at=/.test(end.hash)) bad.push(`${hash}: at= left the address (${end.hash})`);
else if (arrivedLink && arrivedFly && arrivedFly.camToRecordLy > 0 && Math.abs(arrivedLink.camToRecordLy / arrivedFly.camToRecordLy - 1) > 0.25) bad.push(`${hash}: arrived ${Math.round(arrivedLink.camToRecordLy)} ly from it, Fly to it ${Math.round(arrivedFly.camToRecordLy)}`);
const found = { hash, booted, trace, heroTrace, end, arrivedLink, arrivedFly, flights, stagesSeen, pointer };
if (bad.length) found.fail = bad.join('; ');
return finish(found);
