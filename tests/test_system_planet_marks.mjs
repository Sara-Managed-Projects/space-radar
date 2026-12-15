// tests/test_system_planet_marks.mjs -- a planet round another star can be found at whole-system scale (scene/systems.js
// MARK_PX, public #1713).
//
// On a system's own stage a planet is drawn at its true size with the one-pixel floor, which from the distance that
// shows its orbit is a dark speck: Kepler-16 b could not be seen on its own ring. Held here:
//   1. THE MARK'S SHARE: whole while the disc is under MARK_FADE_PX[0] of radius, gone from MARK_FADE_PX[1], falling
//      between, never rising.
//   2. THE DRAWING: one Points draw call for the system's planets, a fixed screen size (no size attenuation), coloured
//      per frame by the share, at the planets' own drawn places; the disc keeps floorRadiusUnits (no enlargement).
//   3. THE CARD: every system planet's facts carry the row saying the disc is true to size and the dot marks it, in
//      English and the ten other languages.
//
//   node tests/test_system_planet_marks.mjs
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const imp = (p) => import(pathToFileURL(join(ROOT, p)).href);
const S = await imp('site/js/scene/systems.js');
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };

// 1. The share.
check(S.MARK_PX >= 4 && S.MARK_PX <= 8, `the dot is ${S.MARK_PX} px across`);
check(S.markShare(0.5) === 1 && S.markShare(S.MARK_FADE_PX[0]) === 1, 'a speck: the whole dot');
check(S.markShare(S.MARK_FADE_PX[1]) === 0 && S.markShare(40) === 0, 'a disc of its own: no dot');
let prev = 1, falls = true;
for (let r = 0; r <= 4; r += 0.05) { const k = S.markShare(r); if (k > prev + 1e-12 || k < 0 || k > 1) falls = false; prev = k; }
check(falls, 'between, it only falls');

// 2. The drawing, by the module's text (it builds in a scene).
const src = readFileSync(join(ROOT, 'site/js/scene/systems.js'), 'utf8');
check(/new THREE\.Points\(markGeo, new THREE\.PointsMaterial\(\{\s*size: MARK_PX, sizeAttenuation: false, vertexColors: true/.test(src), 'one Points for the planets, a fixed screen size, coloured per point');
check(/marks\.name = 'systems:marks';/.test(src) && /const built = \{[^}]*marks,/.test(src), 'built with the system, disposed with it');
check(/markShare\(\(mesh\.userData\.trueRadiusUnits \/ view\) \* pxPerRad\)/.test(src), "each dot's share from the planet's TRUE size, not the floored disc (review: on a 2160 px screen the floor faded the dot)");
check(/const lift = view > 0 \? Math\.min\(1, \(mesh\.scale\.x \* 1\.05\) \/ view\) : 0;/.test(src), 'and the dot just in front of its disc, toward the camera');
// The floor is one pixel of radius on an 800 px screen at 45 degrees; on any screen up to 2160 px a planet at the floor keeps its whole dot.
for (const h of [800, 1366, 2160]) {
  const pxPerRad = h / ((45 * Math.PI) / 180);
  const view = 1e6, trueR = view * 1e-6; // a planet far under a pixel
  check(S.markShare((trueR / view) * pxPerRad) === 1, `a speck on a ${h} px tall screen keeps its whole dot`);
}
check(/mesh\.scale\.setScalar\(floorRadiusUnits\(mesh\.userData\.trueRadiusUnits, view\)\);/.test(src), 'and the disc itself is not enlarged');

// 3. The card.
const C = await imp('site/js/ui/systemcard.js');
const { COPY } = await imp('site/js/copy/en.js');
await imp('site/js/copy/en.later.js');
check(C.markRows().length === 1 && C.markRows()[0][1] === COPY.starSystem.planetMarkValue, 'markRows: the one row');
const cardsSrc = readFileSync(join(ROOT, 'site/js/ui/cards.js'), 'utf8');
check(/return h && h\.planet && h\.system\.full \? \{ radius: null, mass: null, rows: markRows\(\) \} : null;/.test(cardsSrc), "a hand-listed system's planet (TRAPPIST-1) gets the row too (review)");
const f = C.planetFacts({ zoneMissing: 'none' }, { id: 'exo-x-b', aAu: 0.7, periodDays: 229, radiusEarths: 8, radiusFrom: 'measured', massFrom: 'measured' });
check(f.rows.some(([l, v]) => l === COPY.starSystem.rows.planetMark && v === COPY.starSystem.planetMarkValue), `the planet card says how it is drawn: "${COPY.starSystem.planetMarkValue}"`);
for (const lang of ['ar', 'de', 'es', 'fr', 'he', 'hi', 'pt', 'ru', 'uk', 'zh']) {
  const t = readFileSync(join(ROOT, `site/js/copy/${lang}.js`), 'utf8');
  const at = t.search(/\n {2}"?starSystem"?: \{/);
  const block = at > 0 ? t.slice(at, t.indexOf('\n  }', at)) : '';
  check(/\n {6}"?planetMark"?: "[^"]+"/.test(block) && /\n {4}"?planetMarkValue"?: "[^"]+"/.test(block), `${lang}: the row and its words, under starSystem`);
}

// 4. ONE DOT: the label's own dot sits on the planet's mark (review: on a phone they stood 30 to 40 px apart).
{
  const L = await imp('site/js/ui/labels.js');
  for (const [bw, bh, dot] of [[84, 18, { x: 3.5, y: 9 }], [140, 20, { x: 4, y: 10 }], [60, 16, { x: 3.5, y: 8 }]]) {
    const a = { x: 212.3, y: 488.9 };
    const at = L.atPointPlacement(a, bw, bh, dot);
    // The stylesheet draws the box at translate(-50%, -140%) from the anchor it is given.
    const left = at.x - bw / 2, top = at.y - 1.4 * bh;
    const dx = left + dot.x - a.x, dy = top + dot.y - a.y;
    check(Math.hypot(dx, dy) < 1, `a ${bw} x ${bh} label's dot lands ${Math.hypot(dx, dy).toFixed(3)} px from the mark`);
    check(left + dot.x + 4 < left + bw, 'and its name runs to the right of it');
  }
  const ls = readFileSync(join(ROOT, 'site/js/ui/labels.js'), 'utf8');
  check(/const atMark = !c\.r && \(c\.record\.klass === 'exoplanet'[^)]*\) && ctx\.systems && ctx\.systems\.active/.test(ls) && /atPointPlacement\(c, bw, bh, \{ x: dotEl\.offsetLeft/.test(ls), "labels.js places a system planet's name by its dot, measured from the label's own layout");
}

if (problems.length) { console.error(problems.map((p) => `FAIL ${p}`).join('\n')); process.exit(1); }
console.log(`system planet marks ok: a ${S.MARK_PX} px dot marks a planet under ${S.MARK_FADE_PX[0]} px of radius and fades by ${S.MARK_FADE_PX[1]}; the disc true to size; the card says so in eleven languages`);
