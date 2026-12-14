// tests/test_passes_visible_edges.mjs -- the pass predictor's visible window and visible peak
// (accuracy audit, day 6, findings 1 and 3). Runs the real predictPasses() on the harvest fixture's
// ISS elements (epoch 2026-09-07), no network.
//
//   1. EDGES. The first and last samples are the refined 10-degree crossings, whose elevation can
//      read 9.99; they must still count, so a pass that is lit and dark from its first second is
//      visible from that second, not one sample (10 s) later, and a pass seen for ten seconds is
//      still `visible`.
//   2. VISIBLE PEAK. `visiblePeakEl` is the highest point of the part the observer can see, inside
//      the visible window and at or below `peakEl`; when the top of the arc is in Earth's shadow it
//      is lower than `peakEl` and shownPeak() returns it; when the top is lit it IS the peak.
//      `peakEl` itself is unchanged.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const { parseCelestrakGP } = await import(join(ROOT, 'site/js/data/parsers.js'));
const { predictPasses, shownPeak } = await import(join(ROOT, 'site/js/sky/passes.js'));
const { passWords } = await import(join(ROOT, 'site/js/pages/live.js'));

const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };
const D = Math.PI / 180;

const recs = parseCelestrakGP(readFileSync(join(ROOT, 'tests/fixtures/harvest/celestrak_gp.json'), 'utf8'),
  { layer: 'stations', source: 'celestrak-stations' });
const iss = recs.filter((r) => /ZARYA/i.test(r.name || ''));
check(iss.length === 1, 'the fixture has the ISS');
const place = (name, la, lo) => ({ name, latDeg: la, lonDeg: lo, latRad: la * D, lonRad: lo * D, altKm: 0 });
const places = [place('London', 51.51, -0.13), place('New York', 40.71, -74.01), place('Madrid', 40.42, -3.7),
  place('Oslo', 59.9, 10.7), place('Sydney', -33.87, 151.22)];
const from = Date.parse('2026-09-07T12:00:00Z');

let visible = 0;
let shadowTop = 0;
let litEdge = 0;
const cases = {};
for (const obs of places) {
  for (const p of predictPasses(iss, obs, from, 24 * 5)) {
    const tag = `${obs.name} ${new Date(p.startMs).toISOString()}`;
    if (!p.visible) {
      check(p.visiblePeakEl === null && p.visiblePeakMs === null, `${tag}: a pass that is not visible has no visible peak`);
      continue;
    }
    visible += 1;
    check(p.visibleStartMs >= p.startMs && p.visibleEndMs <= p.endMs, `${tag}: the visible window is inside the pass`);
    // 1. a lit pass in a dark sky is visible from its first sample, which is the 10-degree crossing
    if (p.sunlitStartMs === p.startMs && p.sunElAtPeak < -9 * D) {
      litEdge += 1;
      check(p.visibleStartMs === p.startMs, `${tag}: lit and dark from the crossing, so visible from it, not ${(p.visibleStartMs - p.startMs) / 1000} s later`);
    }
    // 2. the visible peak
    check(Number.isFinite(p.visiblePeakEl) && p.visiblePeakMs >= p.visibleStartMs && p.visiblePeakMs <= p.visibleEndMs, `${tag}: the visible peak lies inside the visible window`);
    check(p.visiblePeakEl <= p.peakEl + 1e-9, `${tag}: the visible peak is not above the peak`);
    check(p.visiblePeakEl >= 10 * D - 0.0011, `${tag}: the visible peak is above the 10 degree line`);
    check(Math.abs(p.visiblePeakElDeg - p.visiblePeakEl / D) < 1e-9, `${tag}: visiblePeakElDeg matches`);
    check(Math.abs(p.peakElDeg - p.peakEl / D) < 1e-9, `${tag}: peakElDeg is unchanged`);
    const shown = shownPeak(p);
    if (p.sunlitAtPeak) check(shown.el === p.peakEl && shown.ms === p.peakMs, `${tag}: a lit top is the peak that is shown`);
    else {
      shadowTop += 1;
      check(shown.el === p.visiblePeakEl && shown.ms === p.visiblePeakMs, `${tag}: a top in shadow shows the visible peak`);
      const said = Number((passWords(p, 'UTC').match(/highest (\d+)°/) || [])[1]);
      check(said === Math.round(p.visiblePeakEl / D), `${tag}: the sentence says ${said}, the visible peak is ${Math.round(p.visiblePeakEl / D)}`);
    }
    if (obs.name === 'London' && Math.abs(p.startMs - Date.parse('2026-09-11T21:33:49Z')) < 2000) cases.london = p;
  }
}
check(visible >= 10, `${visible} visible passes in the fixture window, expected at least 10`);
check(shadowTop >= 3, `${shadowTop} passes with the top in shadow, expected at least 3 to exercise the visible peak`);
check(litEdge >= 5, `${litEdge} passes lit from the crossing, expected at least 5 to exercise the edges`);

// The London pass of 11 Sep 2026: the arc tops out at 88 degrees in Earth's shadow, and the part you
// see is the first half minute at 10 to 14 degrees. The card must not say "88 degrees".
const lp = cases.london;
check(!!lp, 'the London pass of 11 Sep 2026 is in the fixture window');
if (lp) {
  check(Math.round(lp.peakElDeg) === 88, `the peak stays ${lp.peakElDeg}, about 88`);
  check(lp.sunlitAtPeak === false, 'the top of that arc is in shadow');
  check(Math.round(lp.visiblePeakElDeg) >= 13 && Math.round(lp.visiblePeakElDeg) <= 14, `the visible peak is ${lp.visiblePeakElDeg}, about 14`);
  check(lp.visibleStartMs === lp.startMs, 'it is visible from the crossing');
  check(/highest 14° up/.test(passWords(lp, 'UTC')), `the sentence is ${passWords(lp, 'UTC')}`);
}

// shownPeak on plain objects: only a visible pass whose top is in shadow switches.
const base = { peakEl: 1, peakMs: 5, peakAz: 2, visiblePeakEl: 0.3, visiblePeakMs: 3, visiblePeakAz: 1 };
check(shownPeak({ ...base, visible: true, sunlitAtPeak: false }).el === 0.3, 'visible, top in shadow: the visible peak');
check(shownPeak({ ...base, visible: true, sunlitAtPeak: true }).el === 1, 'visible, top lit: the peak');
check(shownPeak({ ...base, visible: true, sunlitAtPeak: true, observerDarkAtPeak: false }).el === 0.3, 'visible, lit top but still twilight at the top: the visible peak');
check(shownPeak({ ...base, visible: false, sunlitAtPeak: false }).el === 1, 'not visible: the peak');
check(shownPeak({ peakEl: 1, peakMs: 5, visible: true, sunlitAtPeak: false }).el === 1, 'no visible peak recorded: the peak');

if (problems.length) {
  console.error(`passes visible edges FAILED:\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log(`passes visible edges ok: ${visible} visible passes, ${shadowTop} with the top in shadow, ${litEdge} lit from the crossing`);
