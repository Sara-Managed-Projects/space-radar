// tests/test_binary_names.mjs -- a binary's two stars are found and titled by their own names (the lead's review of
// public #1715): search "Kepler-16 B" finds the star, "Kepler-16 b" the planet; the host's card on its stage is
// "Kepler-16 A", as its label is.
//   1. ui/searchrows.js companionEntries (fetched with the search rows, never in a return visit's first minute, #1723):
//      one entry per binary, named as the companion record is.
//   2. ui/search.js findMatches: between two exact names the one that matches the query letter for letter comes first,
//      both ways; a query in another case changes nothing else.
//   3. ui/search.js swaps the entry for the real record when it is chosen; ui/cards.js titles the card from nameOnStage.
//
//   node tests/test_binary_names.mjs
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const imp = (p) => import(pathToFileURL(join(ROOT, p)).href);
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };

const S = await imp('site/js/scene/systems.js');
await S.loadIndex(); // Kepler-16 and Kepler-1647 arrive with the index, as on the page
const { buildIndex, findMatches } = await imp('site/js/ui/search.js');
const R0 = await imp('site/js/ui/searchrows.js');

// 1. The entries.
const comps = R0.companionEntries();
const k16 = comps.find((r) => r.id === 'companion-kepler-16');
check(k16 && k16.name === 'Kepler-16 B' && k16.meta.searchOnly, `Kepler-16's companion is searchable as "Kepler-16 B" (${k16 ? k16.name : 'none'})`);
check(comps.every((r) => /^companion-/.test(r.id) && / B$/.test(r.name)), 'every entry is a companion named "<system> B"');

// 2. The ranking.
const planet = { id: 'exo-kepler-16-b', name: 'Kepler-16 b', klass: 'exoplanet', layer: 'exoplanets', propagator: 'static', cls: 'measured', meta: {} };
const host = { id: 'star-kepler-16', name: 'Kepler-16', klass: 'star', layer: 'systems', propagator: 'static', cls: 'measured', meta: {} };
for (const order of [[planet, host, ...comps], [...comps, host, planet]]) {
  const index = buildIndex(order, []);
  const star = findMatches(index, 'Kepler-16 B');
  const pl = findMatches(index, 'Kepler-16 b');
  check(star.hits.length && star.hits[0].record && star.hits[0].record.id === 'companion-kepler-16', `"Kepler-16 B" finds the star first: ${star.hits.map((h) => h.record && h.record.id).join(', ')}`);
  check(pl.hits.length && pl.hits[0].record && pl.hits[0].record.id === 'exo-kepler-16-b', `"Kepler-16 b" finds the planet first: ${pl.hits.map((h) => h.record && h.record.id).join(', ')}`);
  check(star.hits.some((h) => h.record && h.record.id === 'exo-kepler-16-b') && pl.hits.some((h) => h.record && h.record.id === 'companion-kepler-16'), 'and each still lists the other');
}

// 2b. THE PAGE'S OWN PATH (the probe's first run found it): ui/search.js run() normalises the query before it asks, through
// ui/searchrows.js answer(), and the rows are merged by title. The typed text rides along (`typed`), and a merge keeps two
// titles a capital apart.
{
  const R = await imp('site/js/ui/searchrows.js');
  const norm = (x) => String(x).trim().toLowerCase().replace(/\s+/g, ' ');
  const index = buildIndex([planet, host, ...comps], []);
  for (const [typed, want] of [['Kepler-16 B', 'companion-kepler-16'], ['Kepler-16 b', 'exo-kepler-16-b']]) {
    const res = R.answer(index, norm(typed), null, { find: findMatches, typed, limit: 8 });
    const first = res.hits[0] && res.hits[0].record ? res.hits[0].record.id : null;
    check(first === want, `through answer() with "${typed}" lower-cased: ${first} first (want ${want})`);
    const rows = R.mergeSame(res.hits.map((h) => ({ ...h, row: { title: h.record.name } })));
    check(rows.some((h) => h.record.id === 'companion-kepler-16') && rows.some((h) => h.record.id === 'exo-kepler-16-b'), `the merge keeps both "Kepler-16 B" and "Kepler-16 b" for "${typed}": ${rows.map((h) => h.record.name).join(', ')}`);
  }
}

// 2c. A PICK STILL WAITING ON ITS SYSTEM'S ROWS (review of this change): a later pick or selection wins, and rows that
// could not be read say so in the foot. Read from the source: pick() is inside createSearch.
{
  const src = readFileSync(new URL('../site/js/ui/search.js', import.meta.url), 'utf8');
  const rsrc = readFileSync(new URL('../site/js/ui/searchrows.js', import.meta.url), 'utf8');
  check(/const seq = \+\+state\.pickSeq;[\s\S]{0,200}if \(seq !== state\.pickSeq \|\| state\.selectedSince\) return;/.test(rsrc), 'a waiting companion pick gives way to a later pick or selection');
  check(/state\.pickSeq\+\+;\s*\n\s*state\.pickedId = record\.id;/.test(src), 'every real pick counts up, so a waiting one knows it was overtaken');
  check(/const onSelect = \(event\) => \{\s*\n\s*state\.selectedSince = true;/.test(src), 'any selection marks a waiting companion pick as overtaken');
  check(/state\.note = t\(COPY\.search\.couldNotRead/.test(src), 'rows that could not be read say so in the foot');
}

// 3. Choosing it, and the card's title.
const ssrc = readFileSync(join(ROOT, 'site/js/ui/search.js'), 'utf8');
check(/if \(record\.meta && record\.meta\.searchOnly\) \{\s*\n\s*state\.more\.pickStandIn\(ctx, record, state, pick,/.test(ssrc), 'a chosen entry is handed to the rows\' pickStandIn');
check(/realRecord\(ctx, record\)\.then\(\(real\) => \{[\s\S]{0,120}if \(real\) pick\(real\);/.test(readFileSync(join(ROOT, 'site/js/ui/searchrows.js'), 'utf8')), 'which swaps it for its real record');
check(/more\.companionEntries\(\)/.test(ssrc) && /buildIndex\(recordsOf\(ctx, state\.more\)/.test(ssrc), 'the index takes the companion entries once the rows have landed');
const csrc = readFileSync(join(ROOT, 'site/js/ui/cards.js'), 'utf8');
check(/const name = onStage \|\| displayName\(record\);/.test(csrc) && /ctx\.systems\.nameOnStage\(record\.id\)/.test(csrc), 'the card is titled as the label: nameOnStage first');
const sys = readFileSync(join(ROOT, 'site/js/scene/systems.js'), 'utf8');
check(/if \(id === current\.system\.hostId\) return `\$\{current\.system\.display\} A`;/.test(sys), 'which names the host "<system> A" on a binary\'s stage');

if (problems.length) { console.error(problems.map((p) => `FAIL ${p}`).join('\n')); process.exit(1); }
console.log('binary names ok: "Kepler-16 B" finds the star and "Kepler-16 b" the planet, either order; the host card on its stage is "Kepler-16 A"');
