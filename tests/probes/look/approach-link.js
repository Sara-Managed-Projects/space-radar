// tests/probes/look/approach-link.js -- a predicted close approach opened from a link (ui/approachlink.js), in a FRESH page
// (a frame of the whole window, as atlink.js does: it boots from nothing, as a pasted address does).
//
//   gh workflow run look.yml -f probe=approach-link -f subject=full       ISS and SL-3 R/B (12465), 15 Dec 2026 15:30:51 UTC,
//                                                                          353 m (both drawn: stations and the bright group)
//   gh workflow run look.yml -f probe=approach-link -f subject=unknown    a row of our SOCRATES copy with a debris object, which
//                                                                          no layer of real elements holds (the elements copy
//                                                                          answers 404 here: the note names it missing)
//   gh workflow run look.yml -f probe=approach-link -f subject=linked     the ISS and a stand-in object no layer holds, whose
//                                                                          elements the account API's copy "answers" (a stub in
//                                                                          the frame: the ISS's own elements, 0.003 degrees
//                                                                          ahead, about 350 m)
//
// The frame's fetch of the account API's elements (GET /elements, ui/approachlink.js) is always answered here, never by the
// live service: a picture does not depend on what the copy held that day.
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
const LINKED_N = 270123; // a six-digit catalogue number no layer of the map holds (the probe's stand-in)
if (subject === 'linked') pair = { a: 25544, b: LINKED_N, tcaMs: Math.floor(Date.now() / 1000) * 1000, rangeM: 350 };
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
  // The elements copy, answered in the frame: 404 for `full` and `unknown`; for `linked`, the stand-in's elements are the
  // ISS's own, at its epoch, 0.003 degrees ahead (about 350 m). Carrying the anomaly to another epoch by the mean motion
  // alone put it 155 km off: the node and perigee move too (the first run, 15 Dec).
  const fw = frame.contentWindow;
  const realFetch = fw.fetch.bind(fw);
  found.elementsAsked = [];
  fw.fetch = async (url, init) => {
    if (!String(url).startsWith('https://account.spaceradar.ai/v1/api/elements')) return realFetch(url, init);
    found.elementsAsked.push({ url: String(url), credentials: init && init.credentials });
    const iss = fw.spaceRadar && fw.spaceRadar.recordById('sat-25544');
    if (subject !== 'linked' || !iss || !iss.meta) return new fw.Response('{"error":"not_found"}', { status: 404, headers: { 'Content-Type': 'application/json' } });
    const m = iss.meta;
    const epochMs = iss.epoch;
    const row = { OBJECT_NAME: 'PROBE STAND-IN', OBJECT_ID: '1998-067ZZZ', EPOCH: new Date(epochMs).toISOString().replace('Z', ''),
      MEAN_MOTION: m.meanMotion, ECCENTRICITY: m.eccentricity, INCLINATION: m.inclinationDeg, RA_OF_ASC_NODE: m.raanDeg,
      ARG_OF_PERICENTER: m.argpDeg, MEAN_ANOMALY: (m.meanAnomalyDeg + 0.003) % 360, EPHEMERIS_TYPE: 0,
      CLASSIFICATION_TYPE: 'U', NORAD_CAT_ID: LINKED_N, ELEMENT_SET_NO: 999, REV_AT_EPOCH: 1, BSTAR: m.bstar || 0.0001,
      MEAN_MOTION_DOT: 0, MEAN_MOTION_DDOT: 0 };
    return new fw.Response(JSON.stringify({ elements: [row], credit: { text: 'Orbital data: CelesTrak (T. S. Kelso)', href: 'https://celestrak.org/' } }),
      { status: 200, headers: { 'Content-Type': 'application/json' } });
  };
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
if (opened && subject !== 'unknown') await until(() => w.spaceRadar.approach.view() && w.spaceRadar.approach.view().framed, 40000, 300);
if (opened) await until(() => !w.spaceRadar.cameraRig.state.flying, 30000, 300);
await sleep(2500);
// The view moves up for the note once it rests above the sheet (scene/viewshift.js): measured only once the line's middle
// has held still for a second (the linked case at 390 px measured it mid-move, 15 Dec, and the picture after was right).
if (opened) {
  const midY = () => { const g = w.document.querySelector('.sr-appr__line'); return g ? (+g.getAttribute('y1') + +g.getAttribute('y2')) / 2 : NaN; };
  let last = midY();
  for (let i = 0; i < 20; i++) {
    await sleep(1000);
    const now = midY();
    if (Math.abs(now - last) < 2) break;
    last = now;
  }
}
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
  const acts = [...w.document.querySelectorAll('.sr-scenenote a.ui-btn')].filter((a) => !a.hidden).map((a) => a.href);
  const dot = w.document.querySelector('.sr-appr__dot:not([hidden])');
  const db = dot && dot.getBoundingClientRect();
  const credits = [...w.document.querySelectorAll('.sr-scenenote a.ui-btn')].filter((a) => !a.hidden).map((a) => a.getBoundingClientRect());
  const lineObj = s.scene.getObjectByName('approach-line');
  Object.assign(found, {
    paused: !!s.clock.paused, clockOffS: Math.round((s.clock.now() - pair.tcaMs) / 1000), selected: s.selected() ? s.selected().id : null,
    line: !!(lineObj && lineObj.visible), lineDashed: !!(lineObj && lineObj.material && lineObj.material.isLineDashedMaterial),
    aInPicture: view ? inPicture(view.recA) : null, bInPicture: view ? inPicture(view.recB) : null,
    note: note ? note.textContent : '', noteShown, noteFits, credit: act ? act.href : '', hashAfter: w.location.hash,
    distanceKm: Math.round(s.cameraRig.state.distance * s.stage.unitKm), flights, credits: acts,
    dot: !!(db && db.width > 0 && db.left >= 0 && db.right <= w.innerWidth && db.top >= 0 && db.bottom <= w.innerHeight),
    creditsFit: credits.every((r) => nb && r.right <= nb.right + 1 && r.left >= nb.left - 1 && r.bottom <= nb.bottom + 1),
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
  if (found.elementsAsked.some((x) => x.credentials !== 'omit' || !/\?n=\d+(,\d+)?$/.test(x.url))) bad.push(`the elements asked with more than numbers: ${JSON.stringify(found.elementsAsked)}`);
  if (subject === 'full' && found.elementsAsked.length) bad.push('the elements asked for a pair the map has');
  if (subject === 'linked') {
    if (found.selected !== 'sat-25544') bad.push(`selected ${found.selected}`);
    if (!found.line || found.lineDashed) bad.push('no solid line');
    if (!found.aInPicture || !found.bInPicture) bad.push('the pair is not both in the picture');
    if (!found.overlay || !found.dot) bad.push('the object from the copy has no marker on the screen');
    if (!found.tags.some((x) => x.includes(`NORAD ${LINKED_N}`))) bad.push(`the other object is not named: ${found.tags.join(' | ')}`);
    if (!found.tagsClear) bad.push('the other object\'s name is under the note or the top bar, or off the screen');
    if (!new RegExp(`Elements of NORAD ${LINKED_N}: CelesTrak, \\d{2} \\w+ \\d{2}:\\d{2} UTC\\.`).test(found.note)) bad.push('the elements\' epoch is not said');
    if (/not on this map/.test(found.note)) bad.push('the note still says it is missing');
    if (!(found.credits.length === 2 && found.credits[1] === 'https://celestrak.org/')) bad.push(`CelesTrak's elements are not credited beside SOCRATES: ${found.credits}`);
    if (!found.creditsFit) bad.push('a credit runs out of the note');
    if (w.innerWidth < 600 && !(found.pairMidY > found.band[0] && found.pairMidY < found.band[1])) bad.push(`the pair's middle at ${found.pairMidY} px is outside the clear band ${found.band}`);
  } else if (subject === 'full') {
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
