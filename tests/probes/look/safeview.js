// safeview: the commercial-safe view (site/js/data/safe.js) off and on, scene by scene, so a reviewer sees what it leaves
// out and that nothing else changes. Each scene is photographed twice: `-off` as a visitor sees it, `-on` with the view
// on (srMap.safe.set(true), as the Share panel's checkbox does). Legal review 11 Dec 2026.
//   The Orion Nebula: the local dust (Gaia DR3) goes, the photograph and the nebula stay.
//   The Milky Way from outside: the Gaia-only open clusters and the cluster members go, the galaxy and the catalogue's
//   other marks stay.
//   The Large Magellanic Cloud: its disc light (Gaia star counts) goes.
//   The Sun close: SDO's picture of the day goes, the drawn Sun stays.
look.probe = 'safeview';
const out = { scenes: [] };
const api = () => window.srMap && window.srMap.safe;
await until(() => api(), 60000);
if (!api()) return finish({ fail: 'window.srMap.safe never appeared (ui/mapapi.js)' });
const pair = async (id, name, waitMs = 9000) => {
  await api().set(false);
  if (!(await go(id, `${name}-off`, waitMs, `${id}, the view off`))) return;
  await api().set(true);
  await shot(`${name}-on`, `${id}, the commercial-safe view on`, 5000);
  out.scenes.push({ id, safe: api().get() });
  await api().set(false);
};
await pair('dso-m42', '1-orion');
await pair('dso-milky-way', '2-milky-way', 12000);
await pair('dso-lmc', '3-lmc', 12000);
await pair('sun', '4-sun', 9000);
out.offAtEnd = api().get() === false;
return finish(out);
