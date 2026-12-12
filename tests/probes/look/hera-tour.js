// hera-tour: the trip "asteroids-that-come-close", from a FRESH visit, to its Hera stop (public #1674). The stop's target is
// `deep-hera`, a row of data/deepcraft.later.js that only the deep-space layer's prepare() loads (data/layers.js), so the question
// is whether a visitor who never opened that layer gets the stop: ui/trip.js resolveTour waits for the trip's `requires` and the
// stop's `needs_layer` (deep-space), which main.js loads at boot. NO layer is switched on here. The probe FAILS if the stop was
// dropped, if `deep-hera` does not exist when the stop is shown, or if the trip did not stand on it.
//   gh workflow run look.yml -f probe=hera-tour -f ref=<branch> [-f width=390 -f height=844 -f mobile=true]
look.probe = 'hera-tour';
const out = { problems: [] };
out.layerOnBefore = { 'deep-space': sr.isLayerOn('deep-space'), asteroids: sr.isLayerOn('asteroids') };
out.heraBefore = !!sr.recordById('deep-hera');
const tour = sr.trip.tours().find((t) => t.id === 'asteroids-that-come-close');
if (!tour) return finish({ fail: 'no such trip', ...out });
const planned = await sr.trip.start('asteroids-that-come-close');
out.planned = planned && { count: planned.count, dropped: planned.dropped };
out.stopsInFile = tour.stops.length;
const hera = !!sr.recordById('deep-hera');
out.heraAtStart = hera;
if (!planned || (planned.dropped || []).some((d) => d.id === 'hera')) return finish({ fail: 'the Hera stop was DROPPED: ' + JSON.stringify(planned), ...out });
if (!hera) return finish({ fail: 'deep-hera does not exist after the trip resolved', ...out });
const idx = tour.stops.findIndex((s) => s.id === 'hera') - (planned.dropped || []).filter((d) => tour.stops.findIndex((s) => s.id === d.id) < tour.stops.findIndex((s) => s.id === 'hera')).length;
out.index = idx;
await until(() => sr.trip.state.phase === 'intro', 60000, 500);
out.phaseBefore = sr.trip.state.phase;
sr.trip.jumpTo(idx); sr.trip.play();
await until(() => sr.trip.state.index === idx && ['dwell', 'settle'].includes(sr.trip.state.phase), 120000, 500);
out.state = { phase: sr.trip.state.phase, index: sr.trip.state.index };
out.currentRecord = sr.trip.currentRecordId();
out.layerOnAfter = { 'deep-space': sr.isLayerOn('deep-space') }; // the stop's needs_layer switches it on, as the trip does for every stop
await shot('hera-tour-1-stop', 'the Hera stop of the trip, reached from a fresh visit', 6000);
const card = document.querySelector('.sr-card, #sr-trip');
out.cardText = card ? card.innerText.slice(0, 1500) : null;
if (out.currentRecord !== 'deep-hera') out.fail = 'the trip is not standing on deep-hera: ' + out.currentRecord;
return finish(out);
