// feel: the feel of space (internal #669). Four distances, each pictured with today's black (#0b0e14) and the deeper one
// asked for with ?space=deep (#05070a, the palette's --sr-space-edge), set in place so the two pictures differ in
// nothing else. Then a flight outside a trip: the names other than the selection's must drop while the camera moves and
// come back when it stops (data-sr-moving on <html>, site/css/ui.css).
look.probe = 'feel';
const out = { shots: [] };
const R = sr.renderer && typeof sr.renderer.setClearColor === 'function' ? sr.renderer : (sr.rendererApi && sr.rendererApi.renderer) || null;
const black = async (hex) => { if (sr.scene && sr.scene.background && sr.scene.background.setHex) sr.scene.background.setHex(hex); if (R) R.setClearColor(hex, 1); if (sr.requestRender) sr.requestRender(); await sleep(1500); };
const pair = async (name, note) => {
  await black(0x0b0e14); await shot(name + '-a-today', note + ', today’s black #0b0e14');
  await black(0x05070a); await shot(name + '-b-deep', note + ', the deeper black #05070a');
  await black(0x0b0e14);
};
out.canSetBlack = !!R && !!(sr.scene && sr.scene.background);
await go('earth', null, 9000);
await pair('1-earth', 'the Earth, close');
rig.flyTo({ distance: rig.state.distance * 30, ms: 0 }); await sleep(5000);
await pair('2-earth-far', 'the Earth from thirty times as far');
await go('jupiter', null, 9000);
await pair('3-jupiter', 'Jupiter');
rig.flyTo({ distance: rig.state.distance * 40, ms: 0 }); await sleep(5000);
await pair('4-outer', 'pulled back forty times from Jupiter');
// names in a flight, outside a trip
const html = document.documentElement;
const quietNow = () => { const ls = [...document.querySelectorAll('#labels .label:not([data-kind="selection"])')].filter((l) => l.offsetParent !== null); return ls.length ? Math.max(...ls.map((l) => Number(getComputedStyle(l).opacity))) : null; };
await go('saturn', null, 0);
await sleep(1200);
out.flight = { moving: html.hasAttribute('data-sr-moving'), flying: !!rig.state.flying, loudestOther: quietNow() };
await shot('5-in-flight', 'flying to Saturn: the other names at a whisper');
await until(() => !rig.state.flying, 30000); await sleep(1500);
out.arrived = { moving: html.hasAttribute('data-sr-moving'), loudestOther: quietNow() };
await shot('6-arrived', 'arrived: the names back');
const bad = [];
if (!out.canSetBlack) bad.push('the probe could not set the black');
if (out.flight.flying && !out.flight.moving) bad.push('a flight did not mark <html data-sr-moving>');
if (out.flight.flying && out.flight.loudestOther !== null && out.flight.loudestOther > 0.3) bad.push(`in flight a name stayed at ${out.flight.loudestOther}`);
if (out.arrived.moving) bad.push('data-sr-moving stayed after the flight');
if (!out.flight.flying) look.missing.push('the flight to Saturn had ended before it was measured');
if (bad.length) out.fail = bad.join('; ');
return finish(out);
