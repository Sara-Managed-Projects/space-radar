// node routeof.mjs <root> <in.json [[norad,name,year],...]> : prints JSON {norad: file|build|null} WITHOUT the sourced tables (what a row would replace)
import { readFileSync } from 'node:fs';
const root = process.argv[2];
const { realModelFor } = await import(root + '/site/js/scene/realmodels.js');
const rows = JSON.parse(readFileSync(process.argv[3], 'utf8'));
const out = {};
for (const [id, name, yr] of rows) {
  const e = realModelFor({ id: 'x' + id, name, klass: 'satellite', layer: 'active', meta: { noradId: id, launchYear: yr } });
  out[id] = e ? (e.file || e.build || null) : null;
}
console.log(JSON.stringify(out));
