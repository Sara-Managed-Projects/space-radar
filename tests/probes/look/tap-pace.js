// tap-pace: a visitor's own choice of a far place, flown from the home view (ui/driftplan.js tapPath; the Gaia Sky study,
// REPORT.md item 2). The Moon, Mars and Saturn are each selected as a search result selects them (`paced: true`), and
// every frame of the flight is logged: the wall clock, the flight's share, the camera's distance. Pictures at a quarter,
// half and three quarters of the flight and on arrival, and the interval between frames while it flies (median and 95th
// percentile), so a pull request can show a phone's frame time before and after. On a ref without paced flights the same
// selection flies its 900 ms, and the same pictures are its own quarter, half and three quarters.
//   gh workflow run look.yml --ref <branch> -f probe=tap-pace -f ref=main [-f mobile=true]
//   gh workflow run look.yml --ref <branch> -f probe=tap-pace -f ref=<branch> [-f mobile=true]
look.probe = 'tap-pace';

const out = { problems: [], flights: [] };
const frame = () => new Promise((r) => requestAnimationFrame(r));
const pctl = (xs, q) => { const s = [...xs].sort((a, b) => a - b); return s.length ? Math.round(s[Math.min(s.length - 1, Math.floor(q * s.length))] * 10) / 10 : null; };

// The planner is fetched at the first gesture (main.js FLIGHTPLAN_IMPORT_MS): make one, and wait past the fetch.
document.dispatchEvent(new KeyboardEvent("keydown", { key: "Shift", bubbles: true })); // the planner comes at the first gesture (main.js)
await sleep(6000);
if (sr.stage.worldId !== 'earth') { sr.setStage('earth'); await sleep(3000); }
const home = rig.saveState();

for (const id of ['moon', 'mars', 'saturn']) {
  const rec = sr.recordById(id);
  if (!rec) { out.problems.push(`no record ${id}`); continue; }
  try { sr.select(null); } catch { /* nothing selected */ }
  rig.restoreState(home, 0);
  await sleep(2000); await frame(); await frame();
  const rows = [];
  const marks = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9];
  const t0 = performance.now();
  let last = t0;
  const gaps = [];
  sr.select(rec, { undo: false, paced: true });
  while (performance.now() - t0 < 60000) {
    await frame();
    const now = performance.now();
    gaps.push(now - last); last = now;
    const flying = !!rig.state.flying;
    const k = rig.flightProgress ? rig.flightProgress() : null;
    rows.push({ ms: Math.round(now - t0), k: k == null ? null : Math.round(k * 1000) / 1000, d: rig.state.distance });
    if (flying && k != null && marks.length && k >= marks[0]) {
      const m = marks.shift();
      await shot(`${id}-${Math.round(m * 100)}`, `${rec.name}: ${Math.round(k * 100)} % of the flight, ${((now - t0) / 1000).toFixed(1)} s in`, 0);
      last = performance.now();
    }
    if (!flying && rows.length > 2) break;
  }
  const seconds = Math.round(rows[rows.length - 1].ms / 100) / 10;
  await sleep(1500);
  await shot(`${id}-arrival`, `${rec.name}: arrived after ${seconds} s`, 500);
  out.flights.push({ id, seconds, frames: rows.length, frameMedianMs: pctl(gaps, 0.5), frameP95Ms: pctl(gaps, 0.95), rows: rows.filter((_, i) => i % 5 === 0) });
}
if (out.problems.length) out.fail = out.problems.join('; ');
return finish(out);
