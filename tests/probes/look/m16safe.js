// m16safe: the Eagle Nebula (dso-m16) with the commercial-safe view off, on, then off again, each after the scene has
// settled, to see whether the grey band across the Pillars of Creation loop comes from the safe view or the map itself.
look.probe = 'm16safe';
const out = { scenes: [] };
const api = () => window.srMap && window.srMap.safe;
await until(() => api(), 60000);
if (!api()) return finish({ fail: 'window.srMap.safe never appeared' });
await api().set(false);
if (await go('dso-m16', '1-m16-off', 40000, 'dso-m16, the view off, settled')) {
  await api().set(true);
  await shot('2-m16-on', 'dso-m16, the commercial-safe view on', 15000);
  await api().set(false);
  await shot('3-m16-off-again', 'dso-m16, the view off again', 15000);
  out.scenes.push({ id: 'dso-m16', offAtEnd: api().get() === false });
}
return finish(out);
