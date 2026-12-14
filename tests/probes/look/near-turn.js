// near-turn: one drag low over the Moon (scene/camera.js nearTurnScale). The Moon is
// chosen as a click chooses it, the camera brought down to 1.15 and to 1.5 radii from its centre, and the same 120 px
// drag made on the canvas (pointer events). A picture before and after each drag, and how far the camera turned. On a
// ref without the slowdown the same drag swings far more ground past.
//   gh workflow run look.yml --ref <branch> -f probe=near-turn -f ref=main [-f mobile=true]
//   gh workflow run look.yml --ref <branch> -f probe=near-turn -f ref=<branch> [-f mobile=true]
look.probe = 'near-turn';
const out = { problems: [], drags: [] };
const el = sr.renderer.domElement;
const frame = () => new Promise((r) => requestAnimationFrame(r));
const moon = sr.recordById('moon');
if (!moon) out.problems.push('no Moon');
else {
  sr.clock.setPaused(true);
  sr.select(moon, { undo: false });
  await until(() => !rig.state.flying, 30000, 200);
  await sleep(3000);
  const R = sr.worlds.drawnRadiusUnits('moon');
  for (const k of [1.5, 1.15]) {
    rig.flyTo({ distance: R * k, ms: 0 });
    await sleep(2500);
    await shot(`moon-${k}-before`, `The Moon from ${k} radii, before a 120 px drag`, 300);
    const az0 = rig.state.azimuth;
    const r = el.getBoundingClientRect();
    const x0 = r.left + r.width / 2, y0 = r.top + r.height * 0.4;
    const ev = (type, x) => el.dispatchEvent(new PointerEvent(type, { pointerId: 7, pointerType: 'touch', isPrimary: true, clientX: x, clientY: y0, buttons: type === 'pointerup' ? 0 : 1, bubbles: true }));
    ev('pointerdown', x0);
    for (let i = 1; i <= 12; i++) { ev('pointermove', x0 + 10 * i); await frame(); }
    ev('pointerup', x0 + 120);
    await sleep(2500);
    const turnDeg = Math.round(Math.abs(rig.state.azimuth - az0) * 180 / Math.PI * 10) / 10;
    out.drags.push({ radii: k, turnDeg, groundKm: Math.round(1737.4 * Math.abs(rig.state.azimuth - az0)) });
    await shot(`moon-${k}-after`, `The Moon from ${k} radii, after the drag: turned ${turnDeg} degrees, ${out.drags[out.drags.length - 1].groundKm} km of ground`, 300);
  }
}
if (out.problems.length) out.fail = out.problems.join('; ');
return finish(out);
