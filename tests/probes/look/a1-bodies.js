// a1-bodies: ASTEROIDS AND MINOR MOONS WITH NO SHAPE OF THEIR OWN, AS ONE OF SIX KINDS OF SMALL BODY (collection A1; data/smallbodies.js,
// tools/blender/small_bodies.py). Real records, selected as a tap selects, the clock held at 2026-10-15 12:00 UTC:
//   - three minor moons (Himalia, Sycorax, Carme) and Janus (its own Cassini shape, the control);
//   - asteroids passing by: the first records of each size class whose route is a small body, and Bennu (its own shape) if listed.
// On main the minor moons show their mark only and the asteroids the old 320-triangle lump: the before.
//   gh workflow run look.yml -f probe=a1-bodies -f ref=<branch> [-f mobile=true]
look.probe = 'a1-bodies';
const out = { bodies: [], problems: [] };
const urlOf = (path) => new URL(path, document.baseURI).href;
const RM = await import(urlOf('./js/scene/realmodels.js'));
sr.clock.goTo(Date.UTC(2026, 9, 15, 12, 0, 0));
sr.clock.setPaused(true);
for (const id of ['moons', 'asteroids']) { try { if (!sr.isLayerOn(id)) sr.setLayerOn(id, true); } catch (e) { look.warns.push(`probe: ${id}: ${e}`); } }
await until(() => (sr.recordsFor('moons') || []).length > 100 && (sr.recordsFor('asteroids') || []).length > 5, 90000, 500);

const photograph = async (rec, tag) => {
  let upgraded = false;
  const onUp = (e) => { if (e.detail && e.detail.id === rec.id) upgraded = true; };
  window.addEventListener('sr:model-upgraded', onUp);
  const route = RM.realModelFor(rec) || {};
  sr.select(rec, { fly: true, undo: false });
  await sleep(10000);
  await until(() => (!route.file || upgraded), 30000, 500);
  window.removeEventListener('sr:model-upgraded', onUp);
  await sleep(1500);
  let hero = null;
  sr.scene.traverse((o) => { if (!hero && o.userData && o.userData.recordId === rec.id && o.visible && o.parent) hero = o; });
  const row = { id: rec.id, name: rec.name, klass: rec.klass, diameterKm: rec.meta && rec.meta.diameterKm, route: { file: route.file || null, name: route.name || null, tint: route.tint || null }, upgraded, drawn: hero ? hero.name : null };
  out.bodies.push(row);
  if (hero && /model:(satellite|moon)/.test(hero.name) && !hero.userData.realModel) out.problems.push(`${rec.name}: drawn as ${hero.name}`);
  await shot(`a1-${tag}`, `${rec.name} (${rec.id}): ${route.name || (hero ? hero.name : 'its mark only')}`, 300);
};

const moons = sr.recordsFor('moons') || [];
for (const name of ['Himalia', 'Sycorax', 'Carme', 'Janus']) {
  const rec = moons.find((r) => String(r.name || '').toLowerCase() === name.toLowerCase());
  if (!rec) { out.problems.push(`${name}: not on the moons layer`); continue; }
  await photograph(rec, `moon-${name.toLowerCase()}`);
}
const asts = sr.recordsFor('asteroids') || [];
const bennu = asts.find((r) => /bennu/i.test(r.name || ''));
const small = asts.filter((r) => !/bennu|eros|itokawa|ryugu|didymos/i.test(r.name || ''));
const pick = [
  small.find((r) => Number(r.meta && r.meta.diameterKm) < 0.3),
  small.find((r) => Number(r.meta && r.meta.diameterKm) >= 0.3 && Number(r.meta.diameterKm) < 1),
  small.find((r) => Number(r.meta && r.meta.diameterKm) >= 1),
  small.find((r) => !Number.isFinite(Number(r.meta && r.meta.diameterKm))),
].filter(Boolean);
for (const [k, rec] of pick.entries()) await photograph(rec, `asteroid-${k + 1}`);
if (bennu) await photograph(bennu, 'asteroid-bennu');
try { sr.select(null); } catch { /* fine */ }
if (out.problems.length) out.fail = out.problems.join('; ');
return finish(out);
