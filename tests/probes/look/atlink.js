// tests/probes/look/atlink.js -- a link to a deep-sky object, opened in a FRESH page (public: "Links to deep-sky objects
// open them"). The probe's own page is already running, so each link is loaded in a frame of the whole window, which
// boots from nothing exactly as a pasted address does; what it reports is read from that frame's own map.
//
// For each link: whether the card opened on the record named, the stage, the camera's distance from the record against
// what "Fly to it" gives on the same page, and whether `at=` is still in the address. `fail` names any that did not.
look.probe = 'atlink';
const LINKS = [
  ['#at=dso-m82', 'dso-m82'],
  ['#at=dso-m82&stage=stellar', 'dso-m82'],
  ['#at=dso-radcliffe-wave', 'dso-radcliffe-wave'],
  ['#at=exotic-cl-el-gordo', 'exotic-cl-el-gordo'],
  ['#at=exotic-cl-bullet-cluster', 'exotic-cl-bullet-cluster'],
];
const subject = new URLSearchParams(location.search).get('lookSubject');
const rows = [];
const bad = [];
const frame = document.createElement('iframe');
frame.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;border:0;z-index:2147483647;background:#000';
document.body.appendChild(frame);
// The page under the frame draws nothing worth its frames.
try { sr.renderer.setAnimationLoop(null); } catch { /* the loop is the app's own: the frame is on top all the same */ }
const camDist = (w, id) => {
  const s = w.spaceRadar;
  const r = s.recordById(id);
  const cam = s.camera.position;
  const t = s.cameraRig.state.target;
  return { camToTarget: t ? Math.hypot(cam.x - t.x, cam.y - t.y, cam.z - t.z) : null, flying: !!s.cameraRig.state.flying, unitKm: s.stage.unitKm, stage: s.stage.worldId, has: !!r };
};
for (const [hash, id] of (subject ? [[`#at=${subject}`, subject]] : LINKS)) {
  const t0 = Date.now();
  frame.src = `/?sw=0&look=1${hash}`;
  await new Promise((r) => { frame.onload = r; });
  const w = frame.contentWindow;
  const booted = await until(() => w.__srLayersReady && w.spaceRadar, 600000, 500);
  const trace = [];
  const seen = () => {
    const s = w.spaceRadar;
    const sel = s && s.selected && s.selected();
    const card = w.document.getElementById('sr-card');
    const note = w.document.querySelector('.sr-scenenote__text');
    return {
      s: Math.round((Date.now() - t0) / 1000), hash: w.location.hash, selected: sel ? sel.id : null, stage: s && s.stage.worldId,
      card: !!(card && card.offsetParent !== null && card.textContent.trim()), later: s && s.laterLayersLoaded ? s.laterLayersLoaded() : null,
      deepSky: s ? s.recordsFor('deep-sky').length : 0, beyond: s ? s.recordsFor('beyond-more').length : 0, note: note ? note.textContent.slice(0, 120) : '',
    };
  };
  if (booted) {
    for (let i = 0; i < 40; i++) {
      const row = seen();
      const last = trace[trace.length - 1];
      if (!last || JSON.stringify({ ...last, s: 0 }) !== JSON.stringify({ ...row, s: 0 })) trace.push(row);
      if (row.selected === id && !w.spaceRadar.cameraRig.state.flying && i > 4) break;
      await sleep(1500);
    }
  }
  await sleep(4000);
  const arrivedLink = booted ? camDist(w, id) : null;
  const end = booted ? seen() : null;
  await shot(`atlink-${id}-link`, `${hash}: as the link leaves it`);
  // "Fly to it" on the same page, from where the link left the camera, as the card's button does.
  let arrivedFly = null;
  if (booted && w.spaceRadar.recordById(id)) {
    w.spaceRadar.flyToRecord(w.spaceRadar.recordById(id), 800);
    await sleep(9000);
    arrivedFly = camDist(w, id);
    await shot(`atlink-${id}-fly`, `${hash}: then Fly to it`);
  }
  const row = { hash, id, booted, trace, end, arrivedLink, arrivedFly };
  rows.push(row);
  if (!end || end.selected !== id) bad.push(`${hash}: not opened (selected ${end && end.selected})`);
  else if (!/at=/.test(end.hash)) bad.push(`${hash}: at= left the address (${end.hash})`);
  else if (arrivedLink && arrivedFly && arrivedFly.camToTarget > 0 && Math.abs(arrivedLink.camToTarget / arrivedFly.camToTarget - 1) > 0.25) bad.push(`${hash}: arrived ${arrivedLink.camToTarget} units out, Fly to it ${arrivedFly.camToTarget}`);
}
return finish({ rows, ...(bad.length ? { fail: bad.join('; ') } : {}) });
