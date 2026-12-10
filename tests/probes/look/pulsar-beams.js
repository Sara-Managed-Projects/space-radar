// pulsar-beams: a pulsar's lighthouse beams (scene/pulsars.js, the stars-next package). The Crab and the Vela pulsars selected
// (their spin axes measured), each in three pictures a third of a shown turn apart; then the pulsars together from the galaxy rung.
// On a ref without the beams the same places show the blink alone (the before).
look.probe = 'pulsar-beams';
const out = { scenes: [], problems: [] };
const guard = async (name, fn) => { try { await fn(); } catch (e) { out.problems.push(`${name}: ${String((e && e.stack) || e).slice(0, 400)}`); } };
const snap = async (name, note, ms = 3000) => { await sleep(ms); out.scenes.push({ name, note, state: sr.pulsars && sr.pulsars.state ? sr.pulsars.state() : null }); await shot(name, note, 300); };
sr.setStage('stellar');
await stage('stellar', 9000);
try { sr.setLayerOn('exotics', true); } catch { /* not on this build */ }
for (const [id, label] of [['exotic-crab-pulsar', 'the Crab pulsar'], ['exotic-vela-pulsar', 'the Vela pulsar']]) {
  await guard(id, async () => {
    const r = sr.recordById(id);
    if (!r) { out.problems.push(`${id}: no record`); return; }
    sr.select(r, { fly: true, undo: false });
    await sleep(25000);
    await until(() => !!sr.pulsars, 20000, 500);
    const shown = sr.pulsars && sr.pulsars.state ? (sr.pulsars.state().rows.find((x) => x.id === id) || {}).shownS : null;
    out[id] = { shownS: shown };
    const step = shown ? shown / 3 : 1;
    for (let k = 0; k < 3; k += 1) await snap(`${id}-${k}`, `${label} selected, ${k} third(s) of a shown turn later`, k ? step * 1000 : 3000);
  });
}
await guard('galaxy', async () => {
  sr.select(null);
  await stage('galactic-centre', 9000);
  await snap('pulsars-galaxy', 'the pulsars together from the galaxy rung', 4000);
});
if (out.problems.length) out.fail = out.problems.join('; ');
return finish(out);
