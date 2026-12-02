// scripts/seo_family_counts.mjs -- how many of each big satellite family the saved catalogues hold, by the MAP'S OWN RULES.
//
//   node scripts/seo_family_counts.mjs --active FILE --satcat FILE     prints JSON on stdout
//
// The /o/<family>-satellites.html pages (scripts/seo_families.py) state a count, a typical height and tilt and the launch day
// of the longest-serving working one. Nothing is matched here by a new rule: the count of a constellation is the network
// chip's own (ui/networks.js networkCounts over CelesTrak's active catalogue, the records the chip counts in a visit), and
// the count of an operator that has no constellation rule (Globalstar) is the working payloads Find's "By operator" rule
// gives it (data/owners.js operatorOf, by the catalogue's owner code) in the saved SATCAT. The orbit figures are read from the same SATCAT
// rows (data/satcat.js parseSatcat): the median of each working satellite's mean height ((apogee + perigee) / 2) and
// inclination, and the earliest launch day among them.
//
// FILE is a saved copy as the harvester publishes it under data/v1/: celestrak-active.cols.json (data/columnar.js) or
// celestrak-active.json (an envelope with `body`, or a plain array), and celestrak-satcat.json (an envelope whose `body`
// is CelesTrak's CSV). scripts/seo_counts.py --write runs this and writes the result into registry/seo-facts.yaml.

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const JS = join(dirname(fileURLToPath(import.meta.url)), '..', 'site', 'js');
const { decodeColumns } = await import(join(JS, 'data/columnar.js'));
const { networkCounts } = await import(join(JS, 'ui/networks.js'));
const { CONSTELLATIONS, recordInConstellation } = await import(join(JS, 'data/clouds.js'));
const { parseSatcat } = await import(join(JS, 'data/satcat.js'));
const { operatorOf } = await import(join(JS, 'data/owners.js'));

/** The families with a page, and how each is matched: a constellation of data/clouds.js, or an operator of data/owners.js. */
export const FAMILIES = [
  ...CONSTELLATIONS.filter((c) => c.id !== 'starlink').map((c) => ({ id: c.id, by: 'constellation' })),
  { id: 'globalstar', by: 'operator' },
];

function activeRows(file) {
  const doc = JSON.parse(readFileSync(file, 'utf8'));
  if (doc && doc.format === 'columns-1') return { rows: decodeColumns(doc), fetchedAt: doc.fetched_at };
  if (Array.isArray(doc)) return { rows: doc, fetchedAt: null };
  const body = typeof doc.body === 'string' ? JSON.parse(doc.body) : doc.body;
  return { rows: body, fetchedAt: doc.fetched_at };
}

function satcatRows(file) {
  const doc = JSON.parse(readFileSync(file, 'utf8'));
  return { rows: parseSatcat(typeof doc === 'string' ? doc : doc.body), fetchedAt: doc.fetched_at || null };
}

const median = (xs) => {
  const a = xs.filter(Number.isFinite).sort((x, y) => x - y);
  if (!a.length) return null;
  return a.length % 2 ? a[(a.length - 1) / 2] : (a[a.length / 2 - 1] + a[a.length / 2]) / 2;
};

export function familyCounts(active, satcat) {
  const records = active.map((r) => ({ name: r.OBJECT_NAME, meta: { noradId: r.NORAD_CAT_ID } }));
  const chips = networkCounts((id) => (id === 'active' ? records : []));
  const out = {};
  for (const f of FAMILIES) {
    const c = CONSTELLATIONS.find((x) => x.id === f.id);
    const mine = satcat.filter((r) => r.kind === 'working' && (f.by === 'constellation' ? recordInConstellation({ name: r.name }, c) : operatorOf(r) === f.id));
    const satellites = f.by === 'constellation' ? chips[f.id] : mine.length;
    const first = mine.reduce((m, r) => (Number.isFinite(r.launchMs) && (m === null || r.launchMs < m) ? r.launchMs : m), null);
    out[f.id] = {
      satellites,
      counted_by: f.by,
      height_km: mine.length ? Math.round(median(mine.map((r) => (r.apogeeKm + r.perigeeKm) / 2))) : null,
      inclination_deg: mine.length ? Math.round(median(mine.map((r) => r.incDeg)) * 10) / 10 : null,
      oldest_working_launch: first === null ? null : new Date(first).toISOString().slice(0, 10),
    };
  }
  return out;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
  const a = arg('--active');
  const s = arg('--satcat');
  if (!a || !s) {
    process.stderr.write('usage: node scripts/seo_family_counts.mjs --active FILE --satcat FILE\n');
    process.exit(2);
  }
  const act = activeRows(a);
  const sat = satcatRows(s);
  if (!act.rows.length || !sat.rows.length) {
    process.stderr.write('seo_family_counts: a catalogue is empty\n');
    process.exit(1);
  }
  const days = [act.fetchedAt, sat.fetchedAt].filter(Boolean).map((d) => String(d).slice(0, 10)).sort();
  process.stdout.write(JSON.stringify({ as_of: days[0] || null, families: familyCounts(act.rows, sat.rows) }, null, 1) + '\n');
}
