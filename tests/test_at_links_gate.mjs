// tests/test_at_links_gate.mjs -- the half of the deep-sky link check that node can hold.
//
//   node tests/test_at_links_gate.mjs
//
// scripts/check-at-links.mjs opens `#at=` links to records of the layers that load after the first visit (M82, El Gordo,
// the Radcliffe Wave), each in a fresh page, in a real browser (the `ui` job of .github/workflows/screens.yml). Seen live
// on 2 Dec 2026: a fresh `/#at=dso-m82` opened nothing. This holds what a browser is not needed for:
//   1. EACH RULE FAILS ON A BROKEN MEASUREMENT: nothing opened, no card, `at=` gone from the address, a camera left far
//      from where "Fly to it" stands, an unknown id that selected something or said nothing. A good run is none.
//   2. THE CHECK CANNOT GO QUIET: it names a deep-sky object, a cluster from the extra catalogues and an id that is on no
//      layer, and says "did not look" when it opened nothing.
//   3. screens.yml RUNS IT in the `ui` job, and re-runs it when the script changes.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => readFileSync(join(ROOT, rel), 'utf8');
const G = await import(pathToFileURL(join(ROOT, 'scripts', 'check-at-links.mjs')).href);

// --- 1 --- a good run: the measured numbers of the look of 2 Dec 2026 (M82 met 43 829 light-years out, both ways)
const good = () => ({ link: '#at=dso-m82&stage=stellar', want: 'dso-m82', selected: 'dso-m82', card: true, hash: '#at=dso-m82&stage=stellar', note: '', linkDist: 43829.06, flyDist: 43829.06 });
assert.deepEqual(G.linkFindings(good()), [], 'a good run has no finding');
assert.equal(G.linkFindings({ ...good(), selected: null }).length, 1, 'nothing opened is a finding');
assert.match(G.linkFindings({ ...good(), selected: 'dso-m81' })[0], /did not open dso-m82/, 'the wrong record is a finding');
assert.match(G.linkFindings({ ...good(), card: false })[0], /no card/, 'no card is a finding');
assert.match(G.linkFindings({ ...good(), hash: '#stage=stellar' })[0], /at= left the address/, 'a lost at= is a finding');
assert.match(G.linkFindings({ ...good(), linkDist: 43829.06 * 1000 })[0], /Fly to it/, 'a camera a thousand times farther than Fly to it is a finding');
assert.deepEqual(G.linkFindings({ ...good(), linkDist: 43829.06 * 1.1 }), [], 'within a quarter is not');
assert.match(G.linkFindings({ ...good(), linkDist: NaN })[0], /could not be measured/, 'an unmeasured distance is a finding, not a pass');
const none = { link: '#at=dso-no-such-object', want: null, selected: null, card: false, hash: '', note: 'That object is not on this map; showing the default view.', linkDist: NaN, flyDist: NaN };
assert.deepEqual(G.linkFindings(none), [], 'an unknown id that says so and selects nothing is clean');
assert.equal(G.linkFindings({ ...none, note: '' }).length, 1, 'an unknown id that says nothing is a finding');
assert.equal(G.linkFindings({ ...none, selected: 'earth' }).length, 1, 'an unknown id that selects something is a finding');

// --- 2 ---
const ids = G.LINKS.map(([, id]) => id);
assert.ok(ids.includes('dso-m82') && ids.includes('exotic-cl-el-gordo') && ids.includes(null), 'M82, El Gordo and an unknown id are checked');
assert.ok(G.LINKS.some(([l]) => /stage=stellar/.test(l)), 'and the very link the map writes for M82 (`at=dso-m82&stage=stellar`)');
assert.ok(G.ARRIVAL_SLACK > 0 && G.ARRIVAL_SLACK <= 0.25, 'a quarter at most');
const script = read('scripts/check-at-links.mjs');
assert.match(script, /no link opened its record: the check did not look/, 'a run that opened nothing fails');
assert.match(script, /browser\.newContext\(/, 'each link in a page of its own (a fresh load)');

// --- 3 ---
const screens = read('.github/workflows/screens.yml');
assert.match(screens, /node scripts\/check-at-links\.mjs --base=http:\/\/127\.0\.0\.1:8177/, 'the ui job runs it');
assert.match(screens, /- "scripts\/check-at-links\.mjs"/, 'and a change to the script runs the job');

console.log(`at links gate ok: ${G.LINKS.length} links; each rule fails on a broken measurement; the check cannot pass having opened nothing; screens.yml runs it`);
