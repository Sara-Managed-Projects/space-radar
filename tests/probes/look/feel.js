// feel: the feel of space (internal #669). Names quiet in a flight outside a trip: from the Earth, where the satellites'
// names are up, to the Moon; every name but the selection's must drop while the camera moves (<html data-sr-moving>,
// site/css/ui.css) and come back when it stops. The sky's black is pictured at four distances (it measured (0,0,0) to
// (3,3,3) on 3 December, darker than the palette's own #0b0e14, which the sky sphere covers).
look.probe = 'feel';
const out = {};
await go('earth', '1-earth', 9000, 'the Earth, close: the black of space');
rig.flyTo({ distance: rig.state.distance * 30, ms: 0 }); await shot('2-earth-far', 'thirty times as far', 5000);
await go('earth', null, 9000);
const html = document.documentElement;
const others = () => [...document.querySelectorAll('#labels .label:not([data-kind="selection"])')].filter((l) => l.offsetParent !== null);
const loudest = () => { const ls = others(); return ls.length ? Math.max(...ls.map((l) => Number(getComputedStyle(l).opacity))) : null; };
out.before = { names: others().length, loudest: loudest() };
const moon = sr.recordById('moon');
sr.select(moon, { fly: true, undo: false });
// a software renderer draws a frame in about a third of a second: wait for the mark, then for the fade itself
out.marked = await until(() => html.hasAttribute('data-sr-moving'), 8000, 50);
const slow = getComputedStyle(html).getPropertyValue('--sr-slow').trim();
out.fadeMs = slow.endsWith('ms') ? parseFloat(slow) : slow.endsWith('s') ? parseFloat(slow) * 1000 : 400;
await sleep(out.fadeMs + 400);
out.flight = { flying: !!rig.state.flying, moving: html.hasAttribute('data-sr-moving'), names: others().length, loudest: loudest(),
  each: others().map((l) => ({ text: l.textContent.trim().slice(0, 30), kind: l.dataset.kind || null, cls: l.className, op: getComputedStyle(l).opacity, inline: l.style.opacity || null })) };
await shot('3-in-flight', 'flying to the Moon: the other names at a whisper');
await until(() => !rig.state.flying, 30000); await sleep(1500);
out.arrived = { moving: html.hasAttribute('data-sr-moving'), names: others().length, loudest: loudest() };
await shot('4-arrived', 'at the Moon: the names back');
await go('jupiter', '5-jupiter', 9000, 'Jupiter');
rig.flyTo({ distance: rig.state.distance * 40, ms: 0 }); await shot('6-outer', 'forty times as far from Jupiter', 5000);
const bad = [];
if (!out.flight.flying) look.missing.push('the flight had ended before it was measured');
else {
  if (!out.flight.moving) bad.push('a flight did not mark <html data-sr-moving>');
  if (out.flight.names === 0) look.missing.push('no other name was on screen in the flight');
  else if (out.flight.loudest > 0.3) bad.push(`in flight a name stayed at ${out.flight.loudest}`);
}
if (out.arrived.moving) bad.push('data-sr-moving stayed after the flight');
if (bad.length) out.fail = bad.join('; ');
return finish(out);
