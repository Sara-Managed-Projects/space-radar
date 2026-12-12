// hera: ESA's Hera at the Didymos pair (public #1674, 2026-12-12). Hera is drawn relative to the Didymos system
// (`didymos-inertial`), and Didymos on its own orbit (propagate/frames.js DIDYMOS_ELEMENTS). It photographs, at the clock of
// 13 December 2026 12:00 UTC: Hera's card (the lines that say JPL's file is a prediction and the dot a stand-in; the card's text
// is written in the summary too), the dot as the app frames it, closer, then Didymos's own record framed, and pulled back to the
// inner solar system (Didymos on its orbit round the Sun), with the distance of Hera from Didymos in the scene written down.
//   gh workflow run look.yml -f probe=hera -f ref=<branch> [-f width=390 -f height=844 -f mobile=true]
look.probe = 'hera';
const out = { views: [], problems: [] };
const T = Date.UTC(2026, 11, 13, 12, 0, 0);
try { sr.clock.goTo(T); sr.clock.setPaused(true); } catch (e) { out.problems.push('clock: ' + e); }
try { if (!sr.isLayerOn('deep-space')) sr.setLayerOn('deep-space', true); } catch (e) { out.problems.push('deep-space: ' + e); }
try { if (!sr.isLayerOn('asteroids')) sr.setLayerOn('asteroids', true); } catch (e) { out.problems.push('asteroids: ' + e); }
await until(() => sr.recordById('deep-hera') && sr.recordById('asteroid-65803'), 120000, 500);
const hera = sr.recordById('deep-hera');
const didy = sr.recordById('asteroid-65803');
if (!hera || !didy) return finish({ fail: 'no record: hera ' + !!hera + ', didymos ' + !!didy, ...out });
out.heraRecord = { propagator: hera.propagator, frame: hera.frame, cls: hera.cls, samples: (hera.samples || []).length, holdAfter: hera.holdAfter === true };
const view = (name) => { try { out.views.push({ name, distance: rig.state.distance, stage: sr.stage && sr.stage.id }); } catch { /* none */ } };
// 1. Hera selected: the card.
await go('deep-hera', 'hera-1-card', 9000, 'Hera selected: its card');
const card = document.querySelector('.sr-card');
out.cardText = card ? card.innerText.slice(0, 4000) : null;
out.cardMentions = card ? { prediction: /prediction/.test(card.innerText), standIn: /stand-in/.test(card.innerText) } : null;
view('framed');
// the card may be scrolled: the lines are further down, so a second picture with the card's honesty block in view
try { const why = [...document.querySelectorAll('.sr-card *')].find((n) => n.children.length === 0 && /stand-in/.test(n.textContent)); if (why) { why.scrollIntoView({ block: 'center' }); await shot('hera-2-card-honesty', 'the lines that say prediction and stand-in', 1500); } } catch (e) { out.problems.push('scroll: ' + e); }
// 2. The dot as the app frames it, then closer.
try { rig.flyTo({ distance: rig.state.distance * 0.2, ms: 0 }); } catch (e) { out.problems.push('closer: ' + e); }
await shot('hera-3-dot-close', 'Hera, closer', 3000); view('closer');
// 3. Didymos's own record, as the app frames it, and pulled back to show it on its orbit round the Sun.
await go('asteroid-65803', 'hera-4-didymos', 9000, 'Didymos selected'); view('didymos framed');
try { rig.flyTo({ distance: 1.2e2, ms: 0 }); } catch (e) { out.problems.push('wide: ' + e); }
await shot('hera-5-wide', 'Didymos on its orbit, the inner solar system', 5000); view('wide');
return finish(out);
