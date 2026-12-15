// tests/probes/look/approach-link.js -- a predicted close approach opened from a link (ui/approachlink.js), in a FRESH page
// (a frame of the whole window, as atlink.js does: it boots from nothing, as a pasted address does).
//
//   gh workflow run look.yml -f probe=approach-link -f subject=full       ISS and SL-3 R/B (12465), 15 Dec 2026 15:30:51 UTC,
//                                                                          353 m (both drawn: stations and the bright group)
//   gh workflow run look.yml -f probe=approach-link -f subject=unknown    a row of our SOCRATES copy with a debris object, which
//                                                                          no layer of real elements holds
//
// Reports: the clock (paused, at the closest approach), what is selected, whether the line is drawn and both ends are in
// the picture, the note's text and its credit link, whether the address still names the approach. `fail` names what did
// not hold.
look.probe = 'approach-link';
const subject = new URLSearchParams(location.search).get('lookSubject') || 'full';
const bad = [];
const found = { subject };
// The pair. `full`: ISS and SL-3 R/B (12465), CelesTrak SOCRATES's row of 12 Dec 2026 (both drawn: the station and the bright
// group). `unknown`: the first row of our SOCRATES copy with a debris object (`DEB`), which no layer of real elements holds.
let pair = { a: 25544, b: 12465, tcaMs: Date.UTC(2026, 11, 15, 15, 30, 51), rangeM: 353 };
if (subject === 'unknown') {
  const ops = await import(new URL('js/data/opsdata.js', `${location.origin}/`).href);
  const close = await ops.loadClose();
  const rows = close && close.rows ? close.rows : [];
  const row = rows.find((r) => / DEB\b/.test(`${r.a.name} ${r.b.name}`));
  found.rows = rows.length;
  if (row) pair = { a: Number(row.a.id), b: Number(row.b.id), tcaMs: row.tcaMs, rangeM: row.rangeM, names: `${row.a.name} · ${row.b.name}` };
  else bad.push('no SOCRATES row with a debris object');
}
const U = await import(new URL('js/ui/urlstate.js', `${location.origin}/`).href);
const hash = U.approachHash(pair.a, pair.b, pair.tcaMs, pair.rangeM);
found.hash = hash;
found.pair = pair;
const frame = document.createElement('iframe');
frame.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;border:0;z-index:2147483647;background:#000';
document.body.appendChild(frame);
try { sr.renderer.setAnimationLoop(null); } catch { /* the frame is on top all the same */ }
frame.src = `/?sw=0&look=1${hash}`;
// Every flight the camera is given, and who asked (the first lines of the stack), as atlink.js keeps them.
const flights = [];
const t0 = Date.now();
await until(() => frame.contentWindow && frame.contentWindow.spaceRadar && frame.contentWindow.spaceRadar.cameraRig, 600000, 50);
{
  const s0 = frame.contentWindow.spaceRadar;
  const real = s0.cameraRig.flyTo.bind(s0.cameraRig);
  s0.cameraRig.flyTo = (o = {}) => {
    flights.push({ s: Math.round((Date.now() - t0) / 100) / 10, km: Number.isFinite(o.distance) ? Math.round(o.distance * s0.stage.unitKm) : null, ms: o.ms, by: String(new Error().stack).split('\n').slice(2, 5).map((x) => x.trim().replace(/https?:\/\/[^/]+\//, '').slice(0, 80)).join(' < ') });
    return real(o);
  };
}
const booted = await until(() => frame.contentWindow && frame.contentWindow.__srLayersReady && frame.contentWindow.spaceRadar, 600000, 500);
const w = frame.contentWindow;
const opened = booted && await until(() => w.spaceRadar.approach && w.spaceRadar.approach.active(), 90000, 500);
// The camera's own flight and the framing after it.
if (opened && subject === 'full') await until(() => w.spaceRadar.approach.view() && w.spaceRadar.approach.view().framed, 40000, 300);
if (opened) await until(() => !w.spaceRadar.cameraRig.state.flying, 30000, 300);
await sleep(2500);
const s = booted ? w.spaceRadar : null;
const inPicture = (rec) => {
  if (!rec) return null;
  const p = s.positionOfRecord(rec);
  if (!p) return null;
  const v = new p.constructor(p.x, p.y, p.z).project(s.camera);
  return Math.abs(v.x) <= 1 && Math.abs(v.y) <= 1 && v.z < 1;
};
if (s) {
  const view = s.approach && s.approach.view ? s.approach.view() : null;
  const note = w.document.querySelector('.sr-scenenote__text');
  const noteBox = w.document.querySelector('.sr-scenenote');
  const nb = noteBox && noteBox.getBoundingClientRect();
  const btn = noteBox && noteBox.querySelector('a.ui-btn');
  const bb = btn && btn.getBoundingClientRect();
  const noteFits = !!(nb && nb.right <= w.innerWidth + 1 && nb.height < w.innerHeight * 0.4 && (!bb || bb.right <= nb.right + 1));
  const noteShown = !!(noteBox && !noteBox.hidden && w.getComputedStyle(noteBox).visibility === 'visible' && noteBox.getBoundingClientRect().height > 0);
  const act = w.document.querySelector('.sr-scenenote a[href]');
  const lineObj = s.scene.getObjectByName('approach-line');
  Object.assign(found, {
    paused: !!s.clock.paused, clockOffS: Math.round((s.clock.now() - pair.tcaMs) / 1000), selected: s.selected() ? s.selected().id : null,
    line: !!(lineObj && lineObj.visible), lineDashed: !!(lineObj && lineObj.material && lineObj.material.isLineDashedMaterial),
    aInPicture: view ? inPicture(view.recA) : null, bInPicture: view ? inPicture(view.recB) : null,
    note: note ? note.textContent : '', noteShown, noteFits, credit: act ? act.href : '', hashAfter: w.location.hash,
    distanceKm: Math.round(s.cameraRig.state.distance * s.stage.unitKm), flights,
  });
  // The overlay: the other object named at its end, SOCRATES's number at the line's middle, and on a phone the pair's
  // middle in the band between the top bar and the note (the lead's review of 15 Dec).
  const ov = w.document.querySelector('.sr-appr');
  const tags = ov ? [...ov.querySelectorAll('.sr-appr__tag')].filter((n) => !n.hidden) : [];
  const seg = ov && ov.querySelector('.sr-appr__line');
  const mid = seg ? { x: (+seg.getAttribute('x1') + +seg.getAttribute('x2')) / 2, y: (+seg.getAttribute('y1') + +seg.getAttribute('y2')) / 2 } : null;
  const top = w.document.querySelector('#sr-top');
  const topBottom = top ? top.getBoundingClientRect().bottom : 0;
  const otherTag = ov ? ov.querySelector('.sr-appr__tag:not(.sr-appr__tag--range)') : null;
  const ot = otherTag && otherTag.getBoundingClientRect();
  const clear = (r) => !!(r && nb && (r.bottom <= nb.top || r.top >= nb.bottom || r.right <= nb.left || r.left >= nb.right) && r.top >= topBottom - 1 && r.left >= 0 && r.right <= w.innerWidth);
  Object.assign(found, {
    tagsClear: clear(ot),
    overlay: !!(ov && !ov.hidden), tags: tags.map((n) => n.textContent), pairMidY: mid ? Math.round(mid.y) : null,
    band: [Math.round(topBottom), nb ? Math.round(nb.top) : null], shadowSaid: /shadow/.test(found.note),
  });
  if (!found.paused) bad.push('the clock runs');
  if (!found.noteShown) bad.push('the note is not on screen');
  if (!found.noteFits) bad.push('the note or its credit runs out of its place');
  if (Math.abs(found.clockOffS) > 2) bad.push(`the clock is ${found.clockOffS} s off the closest approach`);
  if (!/approach=/.test(found.hashAfter)) bad.push('the address lost the approach');
  if (!found.note.includes(new Intl.NumberFormat('en').format(pair.rangeM))) bad.push('the note does not carry SOCRATES\'s distance');
  if (found.credit !== 'https://celestrak.org/SOCRATES/') bad.push('the credit is not linked');
  if (subject === 'full') {
    if (found.selected !== `sat-${pair.a}`) bad.push(`selected ${found.selected}`);
    if (!found.line || found.lineDashed) bad.push('no solid line');
    if (!found.aInPicture || !found.bInPicture) bad.push('the pair is not both in the picture');
    if (!(found.distanceKm < 500)) bad.push(`framed at ${found.distanceKm} km, not on the pair`);
    if (!found.overlay) bad.push('no pair overlay');
    if (!found.tags.some((x) => x.includes(`NORAD ${pair.b}`))) bad.push(`the other object is not named: ${found.tags.join(' | ')}`);
    if (!found.tagsClear) bad.push('the other object\'s name is under the note or the top bar, or off the screen');
    if (!found.tags.some((x) => /^353\s?m$/.test(x.trim()))) bad.push(`no miss-distance tag: ${found.tags.join(' | ')}`);
    if (w.innerWidth < 600 && !(found.pairMidY > found.band[0] && found.pairMidY < found.band[1])) bad.push(`the pair's middle at ${found.pairMidY} px is outside the clear band ${found.band}`);
  } else {
    if (found.selected && ![`sat-${pair.a}`, `sat-${pair.b}`].includes(found.selected)) bad.push(`selected ${found.selected}`);
    if (!/^(NORAD \d+ is not on this map\.|Neither object is on this map\.)/.test(found.note)) bad.push('the missing object is not named');
    if (found.line) bad.push('a line to an object the map does not have');
  }
} else bad.push('the frame did not boot');
// The picture: the frame's own canvas is what cdpShot sees (it is on top of everything).
await shot(`approach-link-${subject}`, `${hash}: as the link leaves it`);
if (bad.length) found.fail = bad.join('; ');
return finish(found);
