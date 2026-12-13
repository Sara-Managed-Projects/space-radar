// tap-strip: one paced flight (ui/driftplan.js tapPath), photographed every tenth of the way. A look runner draws a frame in a
// second or more, so on its own clock a five-second flight is four frames. Here the page runs on a virtual clock instead:
// every animation frame is stamped one sixtieth of a second after the last, and frames are held while a picture is taken,
// so the pictures are the flight as a 60 fps screen shows it, whatever the renderer's speed. Mars, selected as a search
// selects it, from the home view.
//   gh workflow run look.yml --ref <branch> -f probe=tap-strip -f ref=<branch> [-f mobile=true]
look.probe = 'tap-strip';
const out = { problems: [], frames: [] };
document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Shift', bubbles: true })); // the planner comes at the first gesture (main.js)
await sleep(6000);
if (sr.stage.worldId !== 'earth') { sr.setStage('earth'); await sleep(3000); }
const mars = sr.recordById('mars');
if (!mars) out.problems.push('no Mars');
else {
  // The virtual clock: every callback gets a stamp 1/60 s after the last; while `hold`, frames wait.
  const realRaf = window.requestAnimationFrame.bind(window);
  let tv = performance.now();
  let hold = false;
  let count = 0;
  const waiting = [];
  window.requestAnimationFrame = (cb) => { waiting.push(cb); return waiting.length; };
  const pump = () => {
    if (!hold && waiting.length) {
      tv += 1000 / 60; count += 1;
      const now = waiting.splice(0);
      for (const cb of now) { try { cb(tv); } catch (e) { out.problems.push(String(e)); } }
    }
    realRaf(pump);
  };
  realRaf(pump);
  await sleep(2000);
  sr.select(mars, { undo: false, paced: true });
  const t0 = count;
  let next = 0;
  while (count - t0 < 60 * 8) {
    await sleep(5);
    const k = rig.flightProgress ? rig.flightProgress() : null;
    const flying = !!rig.state.flying;
    if (flying && k != null && k >= next) {
      hold = true;
      const s = ((count - t0) / 60).toFixed(2);
      await shot(`strip-${String(Math.round(next * 100)).padStart(3, '0')}`, `Mars, ${Math.round(k * 100)} % of the flight, ${s} s in on a 60 fps screen`, 0);
      out.frames.push({ at: next, k: Math.round(k * 1000) / 1000, s: Number(s) });
      next = Math.round((next + 0.1) * 10) / 10;
      hold = false;
    }
    if (!flying && count - t0 > 5) break;
  }
  hold = true;
  out.seconds = Math.round(((count - t0) / 60) * 100) / 100;
  await shot('strip-arrival', `Mars, arrived after ${out.seconds} s on a 60 fps screen`, 0);
  hold = false;
}
if (out.problems.length) out.fail = out.problems.join('; ');
return finish(out);
