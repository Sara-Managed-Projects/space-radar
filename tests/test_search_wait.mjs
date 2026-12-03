// tests/test_search_wait.mjs -- a search that found nothing never says "nothing" while the answer may be in a layer not
// loaded yet (ui/searchwait.js; live fault of 2026-12-02: 'Nothing called "STARLINK-31529" here.' on a fresh visit,
// with Starlink's catalogue not loaded).
//
//   node tests/test_search_wait.mjs
//
// What it holds:
//   1. THE DECISION (missKind): query x what is loaded -> the kind of miss and the layer. A name the constellation rules
//      know (data/clouds.js CONSTELLATIONS, no second list) with their layer unloaded is `network`; else a layer waiting
//      to be switched on is `deferred`, one on its way `loading`, one that failed `unread`; only with all loaded `none`.
//   2. THE RULES ARE THE CONSTELLATIONS': every constellation's own example name is a `network` miss of its id.
//   3. THE WORDS: in en.searchwait.js and in all ten translations, with the same slots.
//   4. THE WIRING: ui/search.js asks this module, lazily, and only says "Nothing called" when it says `none`.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const JS = join(ROOT, 'site/js');
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };

const W = await import(join(JS, 'ui/searchwait.js'));
const { CONSTELLATIONS } = await import(join(JS, 'data/clouds.js'));
const { COPY } = await import(join(JS, 'copy/en.js'));

// A fresh visit, as main.js leaves the layers: the active catalogue on demand, a later layer still on its way, the aurora
// (no records ever), a layer the registry switched off.
const layers = () => [
  { id: 'stations' },
  { id: 'worlds' },
  { id: 'active', deferred: true, load: 'on-demand' },
  { id: 'debris-field', deferred: true, load: 'on-demand' },
  { id: 'deep-sky' },
  { id: 'aurora', draw: 'aurora' },
  { id: 'gone', enabled: false },
];
const loaded = (...ids) => new Map(ids.map((id) => [id, 10]));
const kind = (q, ls, counts, reported = new Set(counts.keys())) => W.missKind(q, ls, counts, reported);

// ---------------------------------------------------------------- 1. the decision
const fresh = loaded('stations', 'worlds', 'deep-sky');
let d = kind('STARLINK-31529', layers(), fresh);
check(d.kind === 'network' && d.network === 'starlink' && d.layers[0] === W.NETWORK_LAYER && W.NETWORK_LAYER === 'active', `STARLINK-31529 on a fresh visit: network starlink in the active layer (${JSON.stringify(d)})`);
check(kind('starlink-31529', layers(), fresh).network === 'starlink', 'lower case as typed');
check(kind('  oneweb-0012 ', layers(), fresh).network === 'oneweb', 'OneWeb, spaces trimmed');
check(kind('KUIPER-00008', layers(), fresh).network === 'kuiper', 'Kuiper');
check(kind('navstar 43', layers(), fresh).network === 'gps', 'GPS by the name its satellites carry (NAVSTAR)');

d = kind('zzqx', layers(), fresh);
check(d.kind === 'deferred' && d.layers.includes('active') && d.layers.includes('debris-field') && !d.layers.includes('gone') && !d.layers.includes('aurora'),
  `a name no rule knows, with layers waiting to be switched on: deferred, those layers only (${JSON.stringify(d)})`);

const all = loaded('stations', 'worlds', 'deep-sky', 'active', 'debris-field');
d = kind('STARLINK-31529', layers(), all);
check(d.kind === 'none', `Starlink loaded and still not found: a plain miss (${JSON.stringify(d)})`);
check(kind('zzqx', layers(), all).kind === 'none', 'everything loaded: a plain miss, the aurora (never any records) and a switched-off layer not counted');

// Still arriving: one layer has not answered yet.
d = kind('zzqx', layers(), loaded('stations', 'worlds', 'active', 'debris-field'), new Set(['stations', 'worlds', 'active', 'debris-field']));
check(d.kind === 'loading' && d.layers.join() === 'deep-sky', `a layer not answered yet: loading (${JSON.stringify(d)})`);
// Answered with nothing: could not be read.
d = kind('zzqx', layers(), loaded('stations', 'worlds', 'active', 'debris-field'), new Set(['stations', 'worlds', 'active', 'debris-field', 'deep-sky']));
check(d.kind === 'unread' && d.layers.join() === 'deep-sky', `a layer that answered with nothing: unread (${JSON.stringify(d)})`);

// The active layer switched off by the registry: no network miss, nothing to light.
const noActive = layers().map((l) => (l.id === 'active' ? { ...l, enabled: false } : l));
check(kind('STARLINK-31529', noActive, fresh).kind === 'deferred', 'no active layer to light: not a network miss');
check(kind('', layers(), fresh).kind === 'deferred', 'an empty query is never a network');

// ---------------------------------------------------------------- 2. the rules are the constellations'
// data/clouds.js's own comment names each operator's naming; one per rule.
const named = { starlink: 'STARLINK-1008', oneweb: 'ONEWEB-0012', kuiper: 'KUIPER-00008', qianfan: 'QIANFAN-1', gps: 'NAVSTAR 43 (USA 132)', glonass: 'COSMOS 2433 [GLONASS-M]', galileo: 'GSAT0101 (GALILEO-PFM)', beidou: 'BEIDOU-3 M1', iridium: 'IRIDIUM 106' };
for (const c of CONSTELLATIONS) {
  const ex = named[c.id];
  check(!!ex, `an example name for ${c.id} (a new constellation rule: add its example here)`);
  if (ex) check(kind(ex, layers(), fresh).network === c.id, `${ex}: network ${c.id}`);
}
const src = readFileSync(join(JS, 'ui/searchwait.js'), 'utf8');
check(!/STARLINK|ONEWEB|KUIPER/.test(src.replace(/^\s*\/\/.*$/gm, '')), 'searchwait.js keeps no list of names of its own: the rules are data/clouds.js');

// ---------------------------------------------------------------- 3. the words
await import(join(JS, 'copy/en.searchwait.js'));
const S = COPY.searchWait;
const KEYS = ['network', 'light', 'lightTitle', 'lighting', 'deferred', 'loadRest', 'loadRestTitle', 'loadingRest', 'loading', 'unread'];
check(S && KEYS.every((k) => typeof S[k] === 'string' && S[k].length), 'the English words, every key');
check(!/Nothing called/.test(Object.values(S || {}).join(' ')), 'none of them says "Nothing called"');
check(/\{name\}/.test(S.network) && !/\{n\}/.test(S.network), 'the network line names the network and invents no count');
const slots = (s) => [...String(s).matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join();
for (const lang of ['es', 'fr', 'de', 'pt', 'ru', 'uk', 'zh', 'hi', 'ar', 'he']) {
  const L = await import(join(JS, `copy/${lang}.js`));
  const tr = L.COPY && L.COPY.searchWait;
  check(!!tr, `${lang}: COPY.searchWait`);
  if (!tr) continue;
  for (const k of KEYS) check(typeof tr[k] === 'string' && slots(tr[k]) === slots(S[k]), `${lang}: searchWait.${k} with the slots {${slots(S[k])}}`);
}

// ---------------------------------------------------------------- 4. the wiring
const search = readFileSync(join(JS, 'ui/search.js'), 'utf8');
check(/import\('\.\/searchwait\.js'\)/.test(search), 'ui/search.js fetches ui/searchwait.js with import(), never at boot');
check(!/from '\.\/searchwait\.js'/.test(search), 'and never imports it statically');
check(/waiter\.decide\(state\.missed\)/.test(search) && /waiter\.paint\(/.test(search), 'ui/search.js asks the decision on every miss and paints it');
check(/ui-btn/.test(src) && !/innerHTML/.test(src), 'the button is the shared control set, and no innerHTML');

if (problems.length) {
  console.error(`test_search_wait: ${problems.length} problem(s)`);
  for (const p of problems) console.error('  - ' + p);
  process.exit(1);
}
console.log('test_search_wait: ok');
