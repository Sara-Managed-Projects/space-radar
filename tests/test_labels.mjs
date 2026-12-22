// tests/test_labels.mjs -- spec 0026 req 5: a few names over the scene, never the catalogue.
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';

const JS = join(dirname(fileURLToPath(import.meta.url)), '..', 'site/js');
const { placeLabel, ringReach, boxOnDisc, LABEL_MODEL_GAP, PLATE_MIN_R, PLATE_PAD, PLATE_INSET } = await import(join(JS, 'ui/labels.js'));
const { chooseLabels, labelName, labelParentId, isNotable, isOwnPlaceOnLadder, clampLabelX, keepClearOf, behindWorld, fameGroup, tooFarForFrame, FAR_FRAME_RATIO, LABEL_EDGE_PAD, LABEL_CAP, TRAIN_CAP } = await import(join(JS, 'ui/labels.js'));
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };

const rec = (id, klass = 'satellite', meta = {}) => ({ id, name: id.toUpperCase(), klass, layer: 'x', meta });
// the selection always comes first, even when it is farthest
const sel = { record: rec('sel'), kind: 'selection', x: 100, y: 100, dist: 99 };
const near = { record: rec('n1', 'satellite', { why: 'x' }), kind: 'notable', x: 300, y: 300, dist: 1 };
check(chooseLabels([near, sel])[0].record.id === 'sel', 'the selection is first');
// a train follows the selection, before notable
const train = { record: rec('t1'), kind: 'train', x: 500, y: 500, dist: 50 };
check(chooseLabels([near, train, sel]).map((c) => c.record.id).join(',') === 'sel,t1,n1', 'selection, train, notable');
// 24 px dedupe: a notable 10 px from the selection is dropped
const clash = { record: rec('c'), kind: 'notable', x: 108, y: 104, dist: 2 };
check(!chooseLabels([sel, clash]).some((c) => c.record.id === 'c'), 'a label within 24 px of another is dropped');
// the caps (spec 0061 req 10): 40 notable in -> 8 out; 40 notable + selection + 5 train -> 8 total,
// three of them the train's
const many = Array.from({ length: 40 }, (_, i) => ({ record: rec(`m${i}`), kind: 'notable', x: 50 + i * 40, y: 400, dist: i }));
check(chooseLabels(many).length === LABEL_CAP, `at most ${LABEL_CAP} notable labels (${chooseLabels(many).length})`);
// Spec 0030: on a trip on the Sun's stage the worlds are the picture, and take the notable slots
// before a nearer asteroid or probe (headless Chrome, 2026-09-23: none of the planets was named).
{
  // Uranus, not Mars: since spec 0061 req 10 a BRIGHT planet ranks before the rest everywhere
  // (tests/test_labels_rank.mjs), so the nearest-first rule is shown on one that is not.
  const rock = { record: { id: 'apophis', klass: 'asteroid' }, kind: 'notable', x: 100, y: 100, dist: 10 };
  const mars = { record: { id: 'uranus', klass: 'world' }, kind: 'notable', x: 400, y: 100, dist: 90 };
  check(chooseLabels([rock, mars], { cap: 1 })[0].record.id === 'apophis', 'nearest-first stands everywhere else');
  check(chooseLabels([rock, mars], { cap: 1, worldsFirst: true })[0].record.id === 'uranus', 'with worldsFirst a world takes the slot before a nearer asteroid');
  const sel2 = { record: { id: 'sel', klass: 'probe' }, kind: 'selection', x: 700, y: 100, dist: 50 };
  check(chooseLabels([rock, mars, sel2], { worldsFirst: true })[0].record.id === 'sel', 'the selection still leads');
}
const trains = Array.from({ length: 5 }, (_, i) => ({ record: rec(`tr${i}`), kind: 'train', x: 50 + i * 40, y: 700, dist: i }));
const all = chooseLabels([...many, ...trains, sel]);
check(all.length === LABEL_CAP && all[0].kind === 'selection' && all.filter((c) => c.kind === 'train').length === TRAIN_CAP, `the cap is ${LABEL_CAP} with the selection and ${TRAIN_CAP} of its train (${all.length})`);
// nearest notable first
const far = { record: rec('far'), kind: 'notable', x: 10, y: 10, dist: 500 };
const close = { record: rec('close'), kind: 'notable', x: 700, y: 10, dist: 5 };
check(chooseLabels([far, close])[0].record.id === 'close', 'notable labels are nearest first');
// internal #284: a famous or bright star before a brown dwarf, though the dwarf is nearer
{
  const bd = { record: rec('bd-scr', 'exotic', { kind: 'browndwarf', why: 'x' }), kind: 'notable', x: 10, y: 10, dist: 6 };
  const wd = { record: rec('wd', 'exotic', { kind: 'whitedwarf', why: 'x' }), kind: 'notable', x: 200, y: 10, dist: 7 };
  const sirius = { record: rec('sirius', 'star', { why: 'x', mag: -1.4 }), kind: 'notable', x: 400, y: 10, dist: 9 };
  const bright = { record: rec('bright', 'star', { mag: 2.1 }), kind: 'notable', x: 600, y: 10, dist: 300 };
  const dim = { record: rec('dimstar', 'star', { why: undefined, mag: 7 }), kind: 'notable', x: 800, y: 10, dist: 2 };
  const order = chooseLabels([bd, wd, dim, bright, sirius]).map((c) => c.record.id).join(',');
  check(order === 'sirius,bright,dimstar,bd-scr,wd', `famous and bright stars, then the rest, then the dwarfs the eye cannot see (${order})`);
  check(fameGroup(rec('p', 'satellite')) === 1 && fameGroup(null) === 1, 'anything else is in the middle group');
}
// bad input never throws
check(chooseLabels(null).length === 0 && chooseLabels([{ record: null }, { record: rec('q'), kind: 'notable', x: NaN, y: 1 }]).length === 0, 'bad candidates are dropped, not thrown on');
// names and notability
check(labelName({ id: 'sat-25544', name: 'ISS (ZARYA)', klass: 'station', meta: { noradId: 25544 } }) === 'International Space Station', 'the ISS is named as people name it');
check(labelName({ id: 'x', name: 'SOME CUBESAT', klass: 'satellite', meta: {} }) === 'SOME CUBESAT', 'a plain record keeps its catalogue name');
check(isNotable({ klass: 'satellite', meta: { why: 'because' } }) && isNotable({ klass: 'world', meta: {} }) && isNotable({ klass: 'station', meta: {} }) && !isNotable({ klass: 'debris', meta: {} }), 'notable = a hand-kept reason, a world, or a station');
check(labelName({ name: 'A'.repeat(60), meta: {} }).length <= 34, 'a long name is cut for the label');

// A LABEL IS CENTRED ON WHAT IT NAMES, so half of it hangs past that point, and only the anchor
// used to be kept on screen. Measured on a 375 px phone, 2026-09-20: a label ran 311..407 -- a
// third of the name off the right edge. The numbers below are that case and its mirror.
{
  const W = 375;
  const box = 96; // the label that overflowed
  const at = (x) => clampLabelX(x, box, W);
  check(at(359) === W - box / 2 - LABEL_EDGE_PAD, `a label anchored near the right edge slides in: ${at(359)}`);
  check(at(359) + box / 2 <= W, `the whole box fits: right edge at ${at(359) + box / 2} of ${W}`);
  check(at(2) - box / 2 >= 0, `a label at the left edge fits too: left edge at ${at(2) - box / 2}`);
  check(at(180) === 180, 'a label with room on both sides is not moved');
  // Wider than the window: it cannot fit, so it starts at the left edge -- the beginning of a name
  // is the part worth keeping.
  check(clampLabelX(300, 500, W) - 250 <= LABEL_EDGE_PAD, 'a label wider than the window starts at the left edge');
  // Garbage in: the caller has a NaN projection now and then, and this must not turn it into 4.
  check(Number.isNaN(clampLabelX(NaN, box, W)), 'a NaN anchor stays NaN rather than being placed at the edge');
  check(Number.isFinite(clampLabelX(100, undefined, W)), 'a label whose width is not known yet is still placed');
  // Internal #334: off the glass's edge, and above its own model.
  check(LABEL_EDGE_PAD >= 12, `a label keeps ${LABEL_EDGE_PAD} px off the edge; 4 put its first letter against a phone's glass`);
  check(clampLabelX(5, box, W) - box / 2 === LABEL_EDGE_PAD, 'a label anchored at the left edge starts a pad in');
}

// CLEAR OF ITS OWN DISC (internal #339, the owner: "UI bug with the planets sizes part, text unreadable there"). With the
// Planets tab's Size slider up, a planet is a bright ball and its name was printed across it: the name's lift was a
// spacecraft model's reach and 0 for a world. placeLabel is the placement, for a disc of any size anywhere in the window.
{
  const boxOf = (p, bw, bh) => ({ left: p.x - bw / 2, right: p.x + bw / 2, top: p.y - 1.4 * bh, bottom: p.y - 0.4 * bh });
  const PAD = LABEL_EDGE_PAD;
  // A dot: where it always was, whatever the edge.
  for (const r of [0, undefined, NaN, -3]) {
    const p = placeLabel({ x: 200, y: 300, r }, 60, 20, 1440, 900);
    check(p.x === 200 && p.y === 300 && p.over === false, `no radius, no move: a dot's label is where it was (r ${r}: ${JSON.stringify(p)})`);
  }
  { const p = placeLabel({ x: 200, y: 300, r: 6 }, 60, 20, 1440, 900); check(p.side === 'above' && p.y === 300 - Math.max(0, 6 + LABEL_MODEL_GAP - 8), `a disc smaller than the label's own clearance barely moves it: ${JSON.stringify(p)}`); }
  { const bh = 20; const r = 42; const p = placeLabel({ x: 700, y: 450, r }, 60, bh, 1440, 900); check(p.side === 'above' && boxOf(p, 60, bh).bottom <= 450 - r - LABEL_MODEL_GAP + 0.5, `an 84 px model's name sits above its silhouette (bottom ${boxOf(p, 60, bh).bottom}, top of the model ${450 - r})`); }
  // A dot within a name's height of the top of the window: its name hung half outside ("Psyche" at y -12, the look run of
  // 2026-11-16). Under the dot there, and never past the bottom either.
  { const p = placeLabel({ x: 300, y: 20, r: 0 }, 60, 20, 1440, 900); const b = boxOf(p, 60, 20); check(p.side === 'below' && b.top === 20 + 8 && b.top >= PAD, `a dot at the top edge: its name goes under it: ${JSON.stringify(b)}`); }
  { const p = placeLabel({ x: 300, y: 915, r: 0 }, 60, 20, 1440, 900); check(boxOf(p, 60, 20).bottom <= 900 - PAD + 1e-9, 'a dot just past the bottom edge: its name is whole'); }
  // The measured case: Jupiter at Size x2000 is a ball some 120 px in radius; its name hung 8 to 28 px above its CENTRE.
  { const p = placeLabel({ x: 700, y: 450, r: 120 }, 52, 18, 1440, 900); const b = boxOf(p, 52, 18); check(p.side === 'above' && b.bottom <= 450 - 120 - LABEL_MODEL_GAP + 0.5 && !boxOnDisc(b, { x: 700, y: 450, r: 120 }), `a 240 px planet's name is above its disc, not across it: ${JSON.stringify(b)}`); }
  // No room above (the disc reaches the top of the window): beside it, level with its centre.
  { const p = placeLabel({ x: 500, y: 300, r: 295 }, 52, 18, 1440, 900); const b = boxOf(p, 52, 18); check(p.side === 'right' && b.left >= 500 + 295 + LABEL_MODEL_GAP - 0.5 && Math.abs((b.top + b.bottom) / 2 - 300) < 1, `no room above: to the right, level with the centre: ${p.side} ${JSON.stringify(b)}`); }
  { const p = placeLabel({ x: 1100, y: 300, r: 295 }, 52, 18, 1440, 900); check(p.side === 'left' && boxOf(p, 52, 18).right <= 1100 - 295 - LABEL_MODEL_GAP + 0.5, `nor to the right: to the left: ${p.side}`); }
  { const p = placeLabel({ x: 195, y: 150, r: 170 }, 52, 18, 390, 844); check(p.side === 'below' && boxOf(p, 52, 18).top >= 150 + 170 + LABEL_MODEL_GAP - 0.5, `on a phone, a disc across the top of the window: below it: ${p.side}`); }
  // A panel in the way counts as no room: above is under the phone's top bar, so the name goes below.
  { const bar = [{ left: 0, top: 0, right: 390, bottom: 110 }]; const p = placeLabel({ x: 195, y: 280, r: 160 }, 52, 18, 390, 844, bar); check(p.side === 'below', `above is under a panel: ${p.side}`); const q = placeLabel({ x: 195, y: 280, r: 160 }, 52, 18, 390, 844, []); check(q.side === 'above', 'and above again without the panel'); }
  // The disc fills the view: the name is ON it, in the window, and says so, so that it gets its plate.
  { const p = placeLabel({ x: 720, y: 450, r: 900 }, 52, 18, 1440, 900); const b = boxOf(p, 52, 18); check(p.over === true && p.side === 'over' && b.top >= PAD && b.bottom <= 900 - PAD && b.left >= PAD && b.right <= 1440 - PAD && boxOnDisc(b, { x: 720, y: 450, r: 900 }), `a disc that fills the view: the name is on it and in the window: ${JSON.stringify(b)}`); }
  { const p = placeLabel({ x: 195, y: 400, r: 300 }, 52, 18, 390, 844, [{ left: 0, top: 0, right: 390, bottom: 110 }, { left: 0, top: 700, right: 390, bottom: 844 }]); const b = boxOf(p, 52, 18); check(p.over === true && b.top >= 110 && b.bottom <= 700, `on a phone between the top bar and the sheet: on the disc, under neither: ${JSON.stringify(b)}`); }
  // The plate reaches 4 px past the box: beside a chip the name would fit and its plate would not ("Earth" on a phone, the
  // look run of 2026-11-16: placed 3.5 px right of the scale rail's chip, then hidden because its plate touched it).
  { const chip = [{ left: 16, top: 64, right: 170, bottom: 110 }]; const p = placeLabel({ x: 195, y: 345, r: 424 }, 43, 20, 390, 844, [{ left: 0, top: 0, right: 390, bottom: 56 }, ...chip, { left: 0, top: 630, right: 390, bottom: 844 }]); const b = boxOf(p, 43, 20); check(p.over === true && (b.left - PLATE_PAD >= 170 + 2 || b.top - PLATE_PAD >= 110 + 2), `a name on its disc keeps its PLATE clear of a chip, not only its box: ${JSON.stringify(b)}`); }
  // Just inside the upper edge of a disc whose top is in the window, not in the middle of the picture.
  { const p = placeLabel({ x: 195, y: 420, r: 300 }, 52, 18, 390, 844, [{ left: 0, top: 0, right: 390, bottom: 108 }, { left: 0, top: 700, right: 390, bottom: 844 }]); const b = boxOf(p, 52, 18); check(p.over === true && b.top >= 420 - 300 && b.top <= 420 - 300 + 2 * LABEL_MODEL_GAP, `over: just inside the disc's upper edge (top ${b.top}, the edge ${120})`); }

  // EVERY SLIDER POSITION is a disc of some radius somewhere in the window: sweep them all, on a desktop and a phone, with
  // the panels each has. Never off the window; clear of the disc unless it says `over`; and `over` only when no side was free.
  let swept = 0;
  for (const [W, H, panels] of [
    [1440, 900, [{ left: 0, top: 0, right: 360, bottom: 900 }, { left: 1380, top: 0, right: 1440, bottom: 900 }, { left: 372, top: 12, right: 640, bottom: 60 }]],
    [390, 844, [{ left: 0, top: 0, right: 390, bottom: 108 }, { left: 0, top: 724, right: 390, bottom: 844 }]],
    [390, 844, []],
  ]) {
    for (const bw of [38, 52, 96, 180]) for (const r of [0, 0.4, 3, 9, 20, 45, 90, 150, 240, 400, 700, 1500]) {
      for (let x = -40; x <= W + 40; x += 53) for (let y = -40; y <= H + 40; y += 47) {
        const bh = 18;
        const a = { x, y, r, rx: r, ry: r };
        const p = placeLabel(a, bw, bh, W, H, panels);
        const b = boxOf(p, bw, bh);
        swept++;
        const inWindow = b.left >= PAD - 0.01 && b.right <= W - PAD + 0.01 && b.top >= PAD - 0.01 && b.bottom <= H - PAD + 0.01;
        if (!inWindow) { problems.push(`a name left the window: ${W}x${H} bw ${bw} r ${r} at ${x},${y}: ${p.side} ${JSON.stringify(b)}`); break; }
        if (!p.over && boxOnDisc(b, { x, y, r })) { problems.push(`a name was placed across its own disc without saying so: ${W}x${H} bw ${bw} r ${r} at ${x},${y}: ${p.side} ${JSON.stringify(b)}`); break; }
        if (r > 0 && !p.over && panels.some((k) => b.left < k.right && b.right > k.left && b.top < k.bottom && b.bottom > k.top)) { problems.push(`a name was placed under a panel: ${W}x${H} bw ${bw} r ${r} at ${x},${y}: ${p.side}`); break; }
        if (p.over) {
          // No side was free: each of the four either leaves the window or is under a panel.
          const half = bw / 2;
          const mid = Math.min(Math.max(y - bh / 2, PAD), H - PAD - bh);
          const cx = clampLabelX(x, bw, W);
          const sides = [[cx, Math.min(y - 1.4 * bh, y - r - LABEL_MODEL_GAP - bh)], [x + r + LABEL_MODEL_GAP + half, mid], [x - r - LABEL_MODEL_GAP - half, mid], [cx, y + r + LABEL_MODEL_GAP]];
          const ok = sides.some(([sx, top]) => top >= PAD && top + bh <= H - PAD && sx - half >= PAD && sx + half <= W - PAD && !panels.some((k) => sx - half < k.right + 2 && sx + half + 2 > k.left && top < k.bottom + 2 && top + bh + 2 > k.top));
          if (ok) { problems.push(`a name was put on its disc with a side free: ${W}x${H} bw ${bw} r ${r} at ${x},${y}`); break; }
        }
      }
    }
  }
  check(swept > 20000, `the sweep ran (${swept} placements)`);

  // Saturn's rings: seen from the pole they reach as far as they are wide, edge-on no higher than the planet.
  { const k = ringReach(100, [0, 2, 0], [1, 0, 0], [0, 1, 0]); check(Math.abs(k.rx - 100) < 1e-9 && k.ry < 1e-9, `rings edge-on reach sideways and not upward: ${JSON.stringify(k)}`); }
  { const k = ringReach(100, [0, 0, 1], [1, 0, 0], [0, 1, 0]); check(Math.abs(k.rx - 100) < 1e-9 && Math.abs(k.ry - 100) < 1e-9, `rings seen from the pole reach as far up as sideways: ${JSON.stringify(k)}`); }
  { const s = Math.SQRT1_2; const k = ringReach(100, [0, s, s], [1, 0, 0], [0, 1, 0]); check(Math.abs(k.ry - 100 * s) < 1e-6, `rings tilted 45 degrees reach 0.71 of their radius upward: ${k.ry}`); }
  { const p = placeLabel({ x: 700, y: 450, r: 40, rx: 93, ry: 70 }, 52, 18, 1440, 900); check(p.side === 'above' && boxOf(p, 52, 18).bottom <= 450 - 70 - LABEL_MODEL_GAP + 0.5, 'a ringed planet\'s name clears its rings, not only its ball'); }
  { const p = placeLabel({ x: 700, y: 200, r: 150, rx: 349, ry: 150 }, 52, 18, 1440, 900, [{ left: 0, top: 0, right: 1440, bottom: 60 }]); check(p.side === 'right' && boxOf(p, 52, 18).left >= 700 + 349, `and beside it, it starts past the rings: ${p.side}`); }

  // The plate: a box that touches a disc, and the numbers the stylesheet shares.
  check(boxOnDisc({ left: 90, top: 90, right: 150, bottom: 108 }, { x: 100, y: 100, r: 30 }) === true, 'a box over a disc is on it');
  check(boxOnDisc({ left: 140, top: 60, right: 200, bottom: 78 }, { x: 100, y: 100, r: 30 }) === false, 'a box past its corner is not');
  check(boxOnDisc({ left: 131, top: 91, right: 190, bottom: 109 }, { x: 100, y: 100, r: 30 }) === false && boxOnDisc({ left: 129, top: 91, right: 190, bottom: 109 }, { x: 100, y: 100, r: 30 }) === true, 'the edge of the disc is the line');
  check(PLATE_MIN_R >= 8 && PLATE_MIN_R <= 16, 'a disc under a label\'s own height needs no plate');
  const site = readFileSync(join(JS, '..', 'css/site.css'), 'utf8');
  const plate = /\.labels \.label\[data-plate\]\s*\{([^}]*)\}/.exec(site);
  check(plate && /background:\s*var\(--sr-glass\)/.test(plate[1]) && /box-shadow:\s*0 0 0 var\(--sp-1\) var\(--sr-glass\)/.test(plate[1]) && /opacity:\s*1\b/.test(plate[1]), 'the plate is glass from the tokens, spread by --sp-1, at full opacity');
  check(PLATE_PAD === 4, 'PLATE_PAD is --sp-1, the plate\'s spread');
  check(site.indexOf('.labels .label[data-plate]') > site.indexOf(".labels .label[data-kind='notable']"), 'the plate\'s rule comes after the notable names\' 0.8, which it undoes');
  const src = readFileSync(join(JS, 'ui/labels.js'), 'utf8');
  check(/d\.r >= PLATE_MIN_R && d\.id !== record\.id && boxOnDisc\(mid, d\)/.test(src) && PLATE_INSET === 0.2, 'a name gets its plate over any drawn disc but its own, the ground of the stage included, once the disc is behind its middle three fifths');
  check(/placeLabel\(c, bw, bh, w, h, blockedHere\)/.test(src) && /let blockedHere = panels;/.test(src) && /discs\.get\(record\.id\)/.test(src) && /toggleAttribute\('data-plate'/.test(src), 'update() places every name with placeLabel, from the drawn disc of a world, and marks the plate as an attribute');
  check(/c\.record\.meta\.companionOf\)[\s\S]{0,200}for \(const d of discs\.values\(\)\) if \(d\.id !== c\.record\.id\) blockedHere\.push/.test(src), 'a companion drawn as a disc beside its star (Algol B, beta Lyrae) keeps its name off the other drawn discs as well');
}

// BOXES, NOT ANCHORS. Seen on the live site on a 390 px phone, 2026-09-21: two payloads from one
// launch, anchors ~30 px apart on the same row -- both pass the 24 px anchor test -- and their
// 230 px names printed as one unreadable line.
{
  const box = (x, y, w = 230, h = 20) => ({ left: x - w / 2, right: x + w / 2, top: y - 1.4 * h, bottom: y - 0.4 * h });
  const a = { record: rec('p1'), kind: 'notable', x: 200, y: 260, dist: 1 };
  const b = { record: rec('p2'), kind: 'notable', x: 232, y: 262, dist: 2 };
  check(chooseLabels([a, b]).length === 2, 'the reproduction: both anchors pass the 24 px test');
  const keep = keepClearOf([box(200, 260), box(232, 262)]);
  check(keep[0] === true && keep[1] === false, `two names on one row overprint; the second must go (got ${keep})`);
  // the first in priority order survives, whichever is on the left
  check(keepClearOf([box(232, 262), box(200, 260)])[0] === true, 'the higher-priority label is the one kept');
  // rows far enough apart both stay: a label is ~20 px tall
  check(keepClearOf([box(200, 200), box(200, 240)]).every(Boolean), 'labels on separate rows are both kept');
  // side by side with room between them both stay
  check(keepClearOf([box(100, 200, 150), box(300, 200, 150)]).every(Boolean), 'labels side by side with a gap are both kept');
  // a kept box blocks everything overlapping it, not only its neighbour in the list
  check(keepClearOf([box(200, 200), box(600, 200), box(210, 205)]).join() === 'true,true,false', 'an overlap with ANY kept box drops the label');
  // garbage: a box not yet measured is not placed over anything
  check(keepClearOf([box(200, 200), { left: NaN, right: 10, top: 0, bottom: 1 }]).join() === 'true,false', 'an unmeasured box is dropped, not drawn');
  check(keepClearOf(undefined).length === 0, 'no boxes, no labels');
  // #278: a panel is kept before any label, so even the selection's name is not drawn under it
  const panel = { left: 0, right: 360, top: 0, bottom: 900 };
  check(keepClearOf([box(200, 260), box(600, 260)], 2, [panel]).join() === 'false,true', 'a label under a panel is dropped; one beside it stays');
}

// #278: Launch Library's "Rocket Variant | Mission (Detail)" is shortened for the label only.
{
  const { launchLabel } = await import(join(JS, 'ui/labels.js'));
  check(launchLabel('Falcon 9 Block 5 | Transporter 18') === 'Falcon 9 · Transporter 18', `launch label: ${launchLabel('Falcon 9 Block 5 | Transporter 18')}`);
  check(launchLabel('Starship | Starlink Group 31-1 (Starship V3)') === 'Starship · Starlink Group 31-1', `launch label drops the detail: ${launchLabel('Starship | Starlink Group 31-1 (Starship V3)')}`);
  check(launchLabel('Hubble Space Telescope') === 'Hubble Space Telescope', 'a name with no pipe is untouched');
  check(labelName({ name: 'Falcon Heavy | NROL-97', klass: 'rocket' }) === 'Falcon Heavy · NROL-97', 'labelName applies it');
}

// A GENERIC SHAPE IS NOT A GENERIC NAME. Tiangong is drawn from a representative build, and the
// flag that says so also stopped its name being used: the second crewed station in orbit was
// labelled "CSS (TIANHE)" beside "International Space Station". A route's own displayName wins.
{
  const station = (name) => ({ id: 'sat-48274', name, klass: 'station', layer: 'stations', meta: {} });
  check(labelName(station('CSS (TIANHE)')) === 'Tiangong space station', `Tianhe is labelled ${labelName(station('CSS (TIANHE)'))}`);
  check(/Wentian/.test(labelName(station('CSS (WENTIAN)'))) && /Tiangong/.test(labelName(station('CSS (WENTIAN)'))), 'Wentian names itself and its station');
  // ... and a generic route WITHOUT one still does not rename: "a Starlink" is a class, and the
  // catalogue's STARLINK-31234 is the more specific thing to print over one particular satellite.
  const sl = { id: 'sat-1', name: 'STARLINK-31234', klass: 'satellite', layer: 'visual', meta: {} };
  check(labelName(sl) === 'STARLINK-31234', `a Starlink keeps its designation, got ${labelName(sl)}`);
}

// THE HAND-KEPT LIST'S NAME, before the catalogue's -- but never over a route's. Seen on a phone,
// 2026-09-21: ENVISAT, THOR AGENA D R/B and SL-8 R/B in capitals, while data/layers.js had
// "Envisat", "Thor Agena D rocket body" and "SL-8 rocket body" written out by hand beside them.
{
  const row = (name, klass, noradId, listName) => ({ id: `sat-${noradId}`, name, klass, layer: 'debris-notable', meta: { noradId, listName } });
  check(labelName(row('ENVISAT', 'satellite', 27386, 'Envisat')) === 'Envisat', 'Envisat is written as a name, not shouted');
  check(labelName(row('THOR AGENA D R/B', 'rocket', 733, 'Thor Agena D rocket body')) === 'Thor Agena D rocket body', 'the list names a rocket body in words');
  // the list says "ISS (Zarya)" and "CSS (Tianhe)"; the routes are better and must win
  check(labelName(row('ISS (ZARYA)', 'station', 25544, 'ISS (Zarya)')) === 'International Space Station', 'the list must not outrank the ISS route');
  check(labelName(row('CSS (TIANHE)', 'station', 48274, 'CSS (Tianhe)')) === 'Tiangong space station', 'the list must not outrank the Tiangong route');
  // and a record the list does not know keeps the catalogue's string (a made-up catalogue number that no route uses)
  check(labelName(row('COSMOS 1933', 'satellite', 99781, undefined)) === 'COSMOS 1933', 'no list name, no rename');
}

// On a ladder stage the Solar System is one pixel, and the Sun names it (measured 2026-09-22: the
// Sun from the Pleiades was labelled "Uranus", from a light-year out "Voyager 1").
check(isOwnPlaceOnLadder({ klass: 'world', id: 'sun' }), 'the Sun is its own place on the ladder');
check(!isOwnPlaceOnLadder({ klass: 'world', id: 'uranus' }), 'Uranus is inside the Sun\'s pixel on the ladder');
check(!isOwnPlaceOnLadder({ klass: 'probe', id: 'deep-voyager-1' }), 'Voyager 1 is inside the Sun\'s pixel on the ladder');
check(['star', 'exoplanet', 'dso', 'exotic'].every((klass) => isOwnPlaceOnLadder({ klass, id: 'x' })), 'stars, exoplanets, deep-sky objects and exotics are places on the ladder');
check(!isOwnPlaceOnLadder(null), 'nothing is not a place');

// A WORLD HIDES THE NAMES BEHIND IT. On the Moon trip's first stop (headless Chrome, 2026-09-22)
// seven deep-space names were printed across the lunar surface. The Moon here is the real one: a
// 1.7374-unit sphere with the camera 900 km (0.9 units) above a site on it.
{
  const moon = { id: 'moon', x: 0, y: 0, z: 0, r: 1.7374 };
  const site = { x: 0, y: 1.7374, z: 0 };                  // on the surface, facing the eye
  const eye = { x: 0.3, y: 1.7374 + 0.85, z: 0 };
  const farBehind = { x: -30, y: -250, z: 0 };               // a probe far beyond, straight through the Moon
  const beside = { x: 400, y: 2.6, z: 0 };                   // off to the side, clear of the limb
  const farSide = { x: 0, y: -1.7374, z: 0 };                // a site on the far side of the Moon
  check(behindWorld(eye, farBehind, [moon]), 'a thing behind the Moon has no label over the Moon');
  check(!behindWorld(eye, site, [moon]), 'a site on the near surface keeps its label: its own ground does not hide it');
  check(behindWorld(eye, farSide, [moon]), 'a site on the far side is hidden by the Moon');
  check(!behindWorld(eye, beside, [moon]), 'a thing clear of the limb keeps its label');
  check(!behindWorld(eye, { x: 0, y: 0, z: 0 }, [moon], 'moon'), "a world's own label, on its own centre, is not hidden by itself");
  check(!behindWorld({ x: 0, y: 5, z: 0 }, { x: 0, y: 10, z: 0 }, [moon]), 'a sphere behind the eye hides nothing');
  check(!behindWorld(eye, farBehind, [{ id: 'x', x: 0, y: 0, z: 0, r: 0 }]) && !behindWorld(eye, farBehind, null), 'no sphere, nothing hidden');
}

// A MOON NEVER OUTRANKS ITS PLANET, AND NO TWO NAMES OF DISTANT WORLDS PRINT ON ONE ANOTHER.
//
// From a stage that is not Earth every other world is drawn on one compressed shell a few degrees
// wide, so which of a planet and its moon came out nearer the camera was a coin toss. MEASURED on
// the live app from Saturn, 2026-09-22, 1280x800, camera aimed at the Sun: the names printed were
// "4 Vesta, Titan, Earth, Deimos, Phaethon, Ganymede, Callisto". Mars was drawn 11 px from Deimos,
// Jupiter 5 px from Ganymede, each of them ten times the wider disc, and neither was named. The
// anchors below are those pixel positions, and the box widths are what the app measured for those
// names at 13 px (ui/site.css .label).
{
  const world = (id, name) => ({ id, name, klass: 'world', layer: 'worlds', meta: {} });
  // {id, x, y, drawn distance in scene units, the world it goes round}
  const SATURN_VIEW = [
    ['earth', 619, 395, 341.1, null], ['moon', 618, 395, 313.9, 'earth'],
    ['mercury', 605, 403, 353.1, null], ['venus', 602, 402, 344.6, null],
    ['mars', 789, 395, 346.8, null], ['phobos', 792, 398, 344.2, 'mars'], ['deimos', 779, 403, 350.3, 'mars'],
    ['jupiter', 987, 404, 379.2, null], ['io', 972, 405, 387.0, 'jupiter'],
    ['ganymede', 982, 402, 360.2, 'jupiter'], ['callisto', 1069, 398, 355.1, 'jupiter'],
  ];
  // labelParentId is what ui/labels.js itself asks, so the rows above are checked against it
  // rather than trusted: a moon's is its planet, a planet's is nothing.
  for (const [id, , , , parentId] of SATURN_VIEW) {
    check(labelParentId(world(id, id)) === parentId, `labelParentId(${id}) is ${parentId} (got ${labelParentId(world(id, id))})`);
  }
  check(labelParentId(rec('sat-1')) === null && labelParentId(null) === null, 'a satellite goes round nothing a label cares about');
  const cands = SATURN_VIEW.map(([id, x, y, dist]) => ({
    record: world(id, id), kind: 'notable', x, y, dist, parentId: labelParentId(world(id, id)),
  }));
  const chosen = chooseLabels(cands);
  const names = chosen.map((c) => c.record.id);
  for (const planet of ['mars', 'jupiter']) {
    const moons = SATURN_VIEW.filter(([, , , , p]) => p === planet).map(([id]) => id);
    const named = moons.filter((m) => names.includes(m));
    check(names.includes(planet) || named.length === 0,
      `${planet} is named before any of its moons (got ${names.join(', ')})`);
    check(names.indexOf(planet) < 0 || named.every((m) => names.indexOf(m) > names.indexOf(planet)),
      `${planet} comes before ${named.join(', ')} in the list`);
  }
  check(names.includes('earth') && names.includes('mars') && names.includes('jupiter'),
    `the three planets in this view are named (${names.join(', ')})`);
  // ... and the boxes those names need do not print over each other.
  const WIDE = { earth: 42, moon: 74, mercury: 62, venus: 46, mars: 40, phobos: 56, deimos: 56, jupiter: 56, io: 22, ganymede: 74, callisto: 56 };
  const H = 19;
  const boxes = chosen.map((c) => {
    const w = WIDE[c.record.id] || 50;
    const x = clampLabelX(c.x, w, 1280);
    return { id: c.record.id, left: x - w / 2, right: x + w / 2, top: c.y - 1.4 * H, bottom: c.y - 0.4 * H };
  });
  const keep = keepClearOf(boxes);
  const printed = boxes.filter((_, i) => keep[i]);
  let over = [];
  for (let i = 0; i < printed.length; i++) {
    for (let j = i + 1; j < printed.length; j++) {
      const a = printed[i], b = printed[j];
      if (a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top) over.push(`${a.id}/${b.id}`);
    }
  }
  check(over.length === 0, `no two printed names of distant worlds overlap (${over.join(' ')})`);
  check(printed.some((b) => b.id === 'mars') && printed.some((b) => b.id === 'jupiter'),
    `Mars and Jupiter survive the box test too (${printed.map((b) => b.id).join(', ')})`);

  // A planet's own parent is the Sun, and ui/labels.js passes null rather than 'sun' for it -- with
  // 'sun' every planet would rank at the Sun's distance, which from Earth is 150 000 scene units
  // and would put the whole solar system behind every satellite in low orbit.
  const far = { record: world('sun', 'The Sun'), kind: 'notable', x: 640, y: 400, dist: 150000, parentId: null };
  const near = { record: world('venus', 'Venus'), kind: 'notable', x: 100, y: 100, dist: 344, parentId: null };
  check(chooseLabels([far, near])[0].record.id === 'venus', 'a planet is not ranked at the Sun\'s distance');
  // a parentId nobody projected this frame falls back to the candidate's own distance
  const orphan = { record: world('titan', 'Titan'), kind: 'notable', x: 300, y: 300, dist: 5, parentId: 'saturn' };
  const other = { record: world('ceres', 'Ceres'), kind: 'notable', x: 100, y: 100, dist: 344, parentId: null };
  check(chooseLabels([other, orphan])[0].record.id === 'titan', 'a moon whose planet is not on screen keeps its own place');
}

// SPEC 0034 REQ 4: THE RACK-FOCUS SUBSTITUTE. emphasise(id) puts `is-subject` on the slot that
// names `id` and `is-dimmed` on every other visible slot, from the next update(); clearEmphasis()
// takes both off at once. The numbers the CSS draws are these constants, read back out of ui.css.
{
  const { createLabels, EMPHASIS_MS, EMPHASIS_FROM, DIM_OPACITY, SUBJECT_CLASS, DIMMED_CLASS } = await import(join(JS, 'ui/labels.js'));
  check(EMPHASIS_MS === 300 && EMPHASIS_FROM === 0.92 && DIM_OPACITY === 0.6, `the emphasis numbers are 300 ms, 0.92, 0.6 (${EMPHASIS_MS}, ${EMPHASIS_FROM}, ${DIM_OPACITY})`);
  const css = readFileSync(join(JS, '..', 'css/ui.css'), 'utf8');
  const kf = (css.match(/@keyframes sr-label-in \{([\s\S]*?)\n\}/) || [])[1] || '';
  check(new RegExp(`from \\{\\s*transform: scale\\(${EMPHASIS_FROM}\\)`).test(kf), 'ui.css scales the subject from EMPHASIS_FROM');
  check(new RegExp(`\\.is-subject \\.label__text \\{[^}]*animation: sr-label-in ${EMPHASIS_MS}ms`).test(css), 'over EMPHASIS_MS');
  check(new RegExp(`\\.label\\.is-dimmed \\{[^}]*opacity: ${DIM_OPACITY};`).test(css), 'and dims the rest to DIM_OPACITY');
  check(/@media \(prefers-reduced-motion: reduce\) \{\s*#labels \.label\.is-subject \.label__text \{\s*animation: none;/.test(css), 'reduced motion drops the scale and keeps the dim');

  // No DOM: the stub has both calls, and neither throws.
  const bare = createLabels({}, null);
  let threw = false;
  try { bare.emphasise('x'); bare.update(0); bare.clearEmphasis(); } catch { threw = true; }
  check(!threw && typeof bare.emphasise === 'function' && typeof bare.clearEmphasis === 'function', 'with no DOM emphasise() and clearEmphasis() exist and do not throw');

  // A small fake DOM: enough for createLabels to pool its twelve slots and write their classes.
  const THREE = await import(join(JS, '..', 'vendor/three.module.min.js'));
  const { stage } = await import(join(JS, 'scene/stage.js'));
  const fakeNode = () => {
    const classes = new Set();
    const kids = [];
    return {
      hidden: false, style: {}, dataset: {}, textContent: '', offsetWidth: 60, offsetHeight: 16,
      set className(v) { classes.clear(); String(v).split(/\s+/).filter(Boolean).forEach((c) => classes.add(c)); },
      get className() { return [...classes].join(' '); },
      classList: {
        add: (c) => classes.add(c), remove: (c) => classes.delete(c), contains: (c) => classes.has(c),
        toggle: (c, on) => { const want = on === undefined ? !classes.has(c) : !!on; if (want) classes.add(c); else classes.delete(c); return want; },
      },
      setAttribute() {}, appendChild(n) { kids.push(n); return n; }, remove() {}, kids,
    };
  };
  const hadDoc = 'document' in globalThis;
  const hadWin = 'window' in globalThis;
  globalThis.document = { createElement: fakeNode, documentElement: { classList: { contains: () => false } } };
  globalThis.window = { innerWidth: 1280, innerHeight: 800 };
  try {
    const tMs = Date.parse('2026-09-23T12:00:00Z');
    stage.setWorld('earth'); stage.setTime(tMs);
    // Three stations 20 000 km out, spread across the view; `why` makes each one notable.
    const recs = [[20000, 0, 0], [20000, 3000, 0], [20000, -3000, 1500]].map(([x, y, z], i) => ({
      id: `s${i}`, name: `S${i}`, klass: 'station', layer: 'x', propagator: 'static', frame: 'earth-inertial',
      pos: { x, y, z }, meta: { why: 'a test' },
    }));
    const scenePos = recs.map((r) => stage.toScene(r.pos, r.frame, tMs));
    const centre = scenePos.reduce((a, v) => a.add(v), new THREE.Vector3()).multiplyScalar(1 / 3);
    const camera = new THREE.PerspectiveCamera(45, 1280 / 800, 0.001, 1e9);
    camera.position.set(0, 0, 0);
    camera.lookAt(centre);
    camera.updateMatrixWorld(); camera.updateProjectionMatrix();
    // The pool is the twelve nodes createLabels appends to its host; the host keeps them to read.
    const pool = [];
    const host = { hidden: false, clientWidth: 1280, clientHeight: 800, appendChild: (n) => { pool.push(n); return n; } };
    const ctx = {
      camera, layers: [{ id: 'x' }], isLayerDrawable: () => true,
      recordsFor: (id) => (id === 'x' ? recs : []), selected: () => null,
    };
    const labels = createLabels(ctx, host);
    labels.update(tMs);
    const shown = () => pool.filter((n) => !n.hidden);
    check(shown().length === 3, `three stations are labelled (${shown().length})`);
    check(shown().every((n) => !n.classList.contains(SUBJECT_CLASS) && !n.classList.contains(DIMMED_CLASS)), 'with nothing emphasised, no label is marked');
    labels.emphasise('s1');
    labels.update(tMs);
    const subj = shown().filter((n) => n.classList.contains(SUBJECT_CLASS));
    const dim = shown().filter((n) => n.classList.contains(DIMMED_CLASS));
    check(subj.length === 1 && subj[0].kids[1].textContent === 'S1', `after emphasise('s1') and one update, S1 is the subject (${subj.map((n) => n.kids[1].textContent)})`);
    check(dim.length === 2 && !dim.includes(subj[0]), `and the other two are dimmed (${dim.length})`);
    labels.clearEmphasis();
    check(pool.every((n) => !n.classList.contains(SUBJECT_CLASS) && !n.classList.contains(DIMMED_CLASS)), 'clearEmphasis() takes both off at once, before the next update');
    labels.update(tMs);
    check(shown().every((n) => !n.classList.contains(SUBJECT_CLASS) && !n.classList.contains(DIMMED_CLASS)), 'and the next update leaves them off');
  } finally {
    if (!hadDoc) delete globalThis.document;
    if (!hadWin) delete globalThis.window;
  }
}

// A trip's frame is of one thing: names from a thousand times further away are not part of it (internal #546).
{
  const venus = 24207 / 1000;   // the Venus stop: camera 24 207 km from the planet (scene unit = 1000 km here)
  const vesta = 4.0e8 / 1000;
  const mro = (24207 + 3600) / 1000;
  check(tooFarForFrame(vesta, venus, { klass: 'asteroid', id: 'vesta' }) === true, 'Vesta is a thousand times too far for the Venus stop');
  check(tooFarForFrame(mro, venus, { klass: 'probe' }) === false, 'a spacecraft by the planet keeps its name');
  check(tooFarForFrame(1.5e8 / 1000, venus, { klass: 'world', id: 'sun' }) === false && tooFarForFrame(384400 / 1000, 0.9, { klass: 'world', id: 'moon' }) === false, 'the Sun and the Moon keep theirs');
  check(tooFarForFrame(384400 / 1000, 0.9, { klass: 'satellite' }) === false && tooFarForFrame(10, 0, { klass: 'probe' }) === false && tooFarForFrame(NaN, 5, {}) === false, 'a Moon-distance name over a 900 km frame stays, and nothing is hidden without a frame');
  check(FAR_FRAME_RATIO === 1000, 'the ratio is a thousand');
  // (That ui/labels.js calls it for the notable names is read as text in tests/test_bulk3_a.mjs: this test runs on the built tree too.)
}

// forge internal #21: the cosmic web's view (on the Local Group's stage, past FAR_VIEW_MLY from the Sun) names no star and at most
// FAR_LABEL_CAP others, those nearest the middle of the frame; the selection and its train always.
{
  const { farViewLabels, FAR_VIEW_MLY, FAR_LABEL_CAP } = await import(join(JS, 'ui/labels.js'));
  check(FAR_VIEW_MLY >= 200 && FAR_VIEW_MLY <= 500 && FAR_LABEL_CAP >= 3 && FAR_LABEL_CAP <= 4, `the far view starts at ${FAR_VIEW_MLY} Mly and keeps ${FAR_LABEL_CAP} names`);
  const W = 1600, H = 900;
  const at = (id, x, y, kind = 'notable', klass = 'dso', layer = 'beyond') => ({ record: { id, name: id, klass, layer, meta: { why: 'x' } }, kind, x, y, dist: 1 });
  const crowd = [at('sadr', 800, 460, 'notable', 'star', 'stars')];
  for (let i = 0; i < 8; i++) crowd.push(at(`abell-${i}`, 200 + i * 160, 100 + (i % 3) * 300));
  const sel2 = at('picked', 30, 30, 'selection');
  const got = farViewLabels([...crowd, sel2], W, H);
  const off = (c) => Math.hypot(c.x - W / 2, c.y - H / 2);
  const others = got.filter((c) => c.kind === 'notable');
  check(got.some((c) => c.record.id === 'picked'), 'the selection keeps its name in the far view');
  check(!got.some((c) => c.record.klass === 'star'), 'no foreground star is named there (Sadr sat on the apex of the survey)');
  check(others.length === FAR_LABEL_CAP, `${others.length} other names, the cap ${FAR_LABEL_CAP}`);
  const nearest = crowd.filter((c) => c.record.klass !== 'star').sort((a, b) => off(a) - off(b)).slice(0, FAR_LABEL_CAP).map((c) => c.record.id).sort().join();
  check(others.map((c) => c.record.id).sort().join() === nearest, `they are the ones nearest the middle of the frame (${others.map((c) => c.record.id).join(', ')})`);
  check(farViewLabels([], W, H).length === 0 && farViewLabels(null, W, H).length === 0, 'nothing in, nothing out');
  const src = readFileSync(join(JS, 'ui/labels.js'), 'utf8');
  check(/if \(farView\(\)\) chosen = farViewLabels\(chosen,/.test(src) && /stage\.worldId === 'local-group' && camSunMly\(\) > FAR_VIEW_MLY/.test(src), 'the live labels apply it on the Local Group\'s stage only');
}
// Issue #731: a layer that steps out with the camera's distance from the Sun (the galaxy clusters, scene/onemark.js SUN_FAR_WIN) names
// nothing once its marks are faint, unless one of its objects is selected: no "Abell 1795" over DESI's fan with no mark under it.
{
  const { NAME_FAR_SHARE } = await import(join(JS, 'ui/labels.js'));
  const { sunFarFade, SUN_FAR_WIN } = await import(join(JS, 'scene/onemark.js'));
  const src = readFileSync(join(JS, 'ui/labels.js'), 'utf8');
  check(NAME_FAR_SHARE > 0 && NAME_FAR_SHARE < 1 && sunFarFade('beyond-more', 6000) < NAME_FAR_SHARE && sunFarFade('beyond-more', 300) >= NAME_FAR_SHARE, `the clusters are named near the Sun and not from the arrival (named above ${NAME_FAR_SHARE} of their light)`);
  check(/const gl = ctx\.glyphLayers && ctx\.glyphLayers\.get\(layer\.id\);\s*if \(gl && gl\.farShare && gl\.farShare\(\) < NAME_FAR_SHARE\) continue;/.test(src), 'the live labels skip a faded layer\'s names (the glyph layer\'s farShare, which is whole while one of its objects is selected)');
  check(Object.keys(SUN_FAR_WIN).includes('beyond-more'), 'the clusters\' layer has the rule');
}

if (problems.length) { console.error('labels FAILED:\n  ' + problems.join('\n  ')); process.exit(1); }
console.log(`labels ok: selection, then its train, then the ranked rest, at most ${LABEL_CAP}; 24 px dedupe; never the catalogue; the box stays on screen; no two boxes overprint, and a moon never takes the name a planet should have had`);
