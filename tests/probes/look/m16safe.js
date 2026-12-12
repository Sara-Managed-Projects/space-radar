// m16safe: the Eagle Nebula (dso-m16) with the commercial-safe view off and on, at a wallpaper's tier (2), to see
// whether the grey band across the Pillars of Creation loop comes from the safe view or from the map itself.
look.probe = 'm16safe';
const out = { scenes: [] };
const api = () => window.srMap && window.srMap.safe;
await until(() => api(), 60000);
if (!api()) return finish({ fail: 'window.srMap.safe never appeared' });
await api().set(false);
if (await go('dso-m16', '1-m16-off', 12000, 'dso-m16, the view off')) {
  await api().set(true);
  await shot('1-m16-on', 'dso-m16, the commercial-safe view on', 6000);
  out.scenes.push({ id: 'dso-m16', safe: api().get() });
}
await api().set(false);
return finish(out);
