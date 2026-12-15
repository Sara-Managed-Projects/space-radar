// gaiahold: what the Gaia hold (13 Dec 2026, data/safe.js GAIA_HOLD) leaves out. Run once with ref=main (before) and
// once with the hold's branch (after). Each place is photographed as a visitor sees it, the commercial-safe view off.
//   The Large and Small Magellanic Clouds: their disc light (Gaia DR3 star counts).
//   The Pleiades: their member stars (the 'clusters' layer, Gaia DR3).
//   The Milky Way from outside: the Gaia-only open clusters (catalogue-oc) and the cluster members.
look.probe = 'gaiahold';
const out = { places: [] };
await until(() => window.srMap, 60000);
for (const [id, name, ms] of [['dso-lmc', '1-lmc', 14000], ['dso-smc', '2-smc', 14000], ['dso-m45', '3-pleiades', 12000], ['dso-milky-way', '4-milky-way', 14000]]) {
  if (await go(id, name, ms, `${id}, as a visitor sees it`)) out.places.push(id);
}
return finish(out);
