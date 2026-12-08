// tests/test_stage_key.mjs -- the key a rung of the ladder shows when it first opens (ui/stagekey.js, forge internal #285).
//
//   node tests/test_stage_key.mjs
//
// 1. WHAT IT SAYS is what the rung draws: each row's mark and colour is the one its layer or scene module draws with
//    (scene/glyphatlas.js CLASS_COLOURS, scene/deep/catalogue.js), a row whose layers are all off is left out, and
//    nothing is keyed off the ladder.
// 2. WHEN: once per rung a visit, never in a trip or under "Colour by" (whyNot).
// 3. THE WORDS: English and the ten translations, every key, 60 characters a line at most.
// 4. THE WIRING: fetched with import() on a rung, never at boot; the shared control set; reduced motion; the phone.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const JS = join(ROOT, 'site/js');
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };

const K = await import(join(JS, 'ui/stagekey.js'));
const { CLASS_COLOURS } = await import(join(JS, 'scene/glyphatlas.js'));
const CAT = await import(join(JS, 'scene/deep/catalogue.js'));
const LV = await import(join(JS, 'scene/deep/localvolume.js'));
const { LAYERS } = await import(join(JS, 'data/layers.js'));
const { GALAXY_DETAIL_LAYERS } = await import(join(JS, 'scene/stage.js'));

// ---------------------------------------------------------------- 1. what it says
check(Object.keys(K.STAGE_KEYS).sort().join() === 'galaxy,local-group,stellar', `the three rungs past the Solar System are keyed: ${Object.keys(K.STAGE_KEYS)}`);
for (const id of ['earth', 'sun', 'moon', 'mars', 'system-trappist-1', null]) check(K.keyRows(id).length === 0, `nothing is keyed on ${id}`);
const layerIds = new Set(LAYERS.map((l) => l.id));
for (const [stage, rows] of Object.entries(K.STAGE_KEYS)) {
  check(rows.length >= 3 && rows.length <= 4, `${stage}: three or four rows, a key and not a legend (${rows.length})`);
  for (const [, , , layers] of rows) for (const id of layers) check(layerIds.has(id), `${stage}: ${id} is a layer of data/layers.js`);
}
// The stellar rung keys the four marks the review saw: the green swarm, the pink, the lilac and the grey rings of dots.
const stellar = K.keyRows('stellar').map((r) => `${r.mark}/${r.tone}`);
check(stellar.join() === 'exoplanet/exoplanet,exotic/exotic,dso-cloud/dso,rosette/cluster', `Nearby stars: ${stellar}`);
const tones = { exoplanet: 'exoplanet', exotic: 'exotic', dso: 'dso' };
for (const [tone, klass] of Object.entries(tones)) {
  const layer = LAYERS.find((l) => l.klass === klass && l.glyph === klass);
  check(layer && layer.colour.toLowerCase() === CLASS_COLOURS[klass].toLowerCase(), `${klass}: the layer and the atlas agree on its colour`);
}
// The Milky Way keys what its first view draws: the green, pink and lilac of the Sun's part of the disc (scene/stage.js
// hides the green and pink only from views more than 65 000 ly off).
const galaxy = K.keyRows('galaxy').map((r) => r.words);
check(galaxy.join() === 'planets,extremes,named', `the Milky Way: ${galaxy}`);
check(['exoplanets', 'exotics'].every((id) => GALAXY_DETAIL_LAYERS.has(id)), 'its green and pink are the galaxy\'s detail layers');
check(K.keyRows('local-group').map((r) => r.words).join() === 'galaxies,typed,inferred', 'the Local Group: named galaxies, the rest by type, and the inferred');
// A row with all its layers off is left out; a row with one of them on stays.
const off = new Set(['exoplanets']);
check(!K.keyRows('stellar', (id) => !off.has(id)).some((r) => r.words === 'planets'), 'planets off: no planet row');
check(K.keyRows('stellar', (id) => id !== 'exotics').some((r) => r.words === 'extremes'), 'one of the extremes\' two layers on keeps the row');
check(K.keyRows('stellar', () => { throw new Error('x'); }).length === 4, 'a layer state that cannot be read keeps the rows');

// The tokens the shader-drawn marks are keyed in are the shaders' own colours.
const ui = read('site/css/ui.css');
const token = (name) => { const m = ui.match(new RegExp(`${name}:\\s*(#[0-9a-fA-F]{6})`)); return m ? m[1].toLowerCase() : null; };
const hex = (rgb) => `#${rgb.map((c) => Math.round(c * 255).toString(16).padStart(2, '0')).join('')}`;
check(token('--sr-deep-cluster') === hex(CAT.CLASS_COLOURS[2]), `--sr-deep-cluster is the open cluster's ${hex(CAT.CLASS_COLOURS[2])}`);
check(CAT.GLYPHS[2] === 'dots' && CAT.GLYPHS[11] === 'dots', 'the ring of dots is the open cluster\'s and the association\'s mark');
check(token('--sr-deep-warm') === hex(CAT.GALAXY_COLOURS[0]) && token('--sr-deep-white') === hex(CAT.GALAXY_COLOURS[1]) && token('--sr-deep-blue') === hex(CAT.GALAXY_COLOURS[2]), 'warm, white and blue are the galaxies\' colours by type');
check(token('--sr-deep-inferred') === hex(LV.INFERRED_COLOUR) && hex(LV.INFERRED_COLOUR) === hex(CAT.INFERRED_COLOUR), 'the inferred grey-blue is the local volume\'s and the catalogue\'s');

// ---------------------------------------------------------------- 2. when
check(K.whyNot({ stageId: 'stellar', rows: 4 }) === null, 'a rung not keyed yet is keyed');
check(K.whyNot({ stageId: 'stellar', rows: 4, seen: true }) === 'seen', 'once a visit');
check(K.whyNot({ stageId: 'stellar', rows: 4, blocked: true }) === 'blocked', 'never in a trip, a clear screen or the share sheet');
check(K.whyNot({ stageId: 'stellar', rows: 4, keyed: true }) === 'coloured-by', 'not while Colour by gives the colours another meaning');
check(K.whyNot({ stageId: 'stellar', rows: 0 }) === 'nothing-on', 'not with every keyed layer off');
check(K.whyNot({ stageId: 'earth', rows: 4 }) === 'not-a-rung', 'not on the Earth');
check(K.HOLD_MS >= 8000 && K.HOLD_MS <= 20000, `it stays long enough to read and then goes (${K.HOLD_MS} ms)`);

// ---------------------------------------------------------------- 3. the words
const { COPY } = await import(join(JS, 'copy/en.js'));
await import(join(JS, 'copy/en.stagekey.js'));
const S = COPY.stageKey;
const used = [...new Set(Object.values(K.STAGE_KEYS).flat().map(([w]) => w))];
const flat = (s) => ({ title: s && s.title, close: s && s.close, note: s && s.note, ...Object.fromEntries(used.map((w) => [`marks.${w}`, s && s.marks && s.marks[w]])) });
for (const [k, v] of Object.entries(flat(S))) {
  check(typeof v === 'string' && v.length > 0, `English stageKey.${k}`);
  if (typeof v === 'string') check(v.length <= 60 && !/!/.test(v) && v[0] === v[0].toUpperCase(), `stageKey.${k}: a line of chrome, 60 characters, sentence case, no "!" (${v})`);
}
check(Object.keys(S.marks).sort().join() === used.sort().join(), `every mark's words are used and every used mark has words: ${Object.keys(S.marks)}`);
for (const lang of ['es', 'fr', 'de', 'pt', 'ru', 'uk', 'zh', 'hi', 'ar', 'he']) {
  const L = await import(join(JS, `copy/${lang}.js`));
  const tr = L.COPY && L.COPY.stageKey;
  check(!!tr, `${lang}: COPY.stageKey`);
  if (!tr) continue;
  for (const [k, v] of Object.entries(flat(tr))) {
    check(typeof v === 'string' && v.length > 0 && v.length <= 60, `${lang}: stageKey.${k}, 60 characters at most`);
    check(v !== flat(S)[k], `${lang}: stageKey.${k} is translated, not the English`);
  }
}

// ---------------------------------------------------------------- 4. the wiring
const main = read('site/js/main.js');
check(/import\('\.\/ui\/stagekey\.js'\)/.test(main) && !/from '\.\/ui\/stagekey\.js'/.test(main), 'main.js fetches ui/stagekey.js with import(), never at boot');
check(/isLadderStage\(stage\.worldId\)\) return;\n\s*stageKey = import/.test(main), 'and only on a rung of the ladder');
const src = read('site/js/ui/stagekey.js');
check(/'ui-close'/.test(src) && /icon\('x'\)/.test(src) && /ui-pop__head/.test(src) && /ui-pop__title/.test(src), 'the shared control set: .ui-pop\'s head and title, .ui-close with the icon set\'s x');
check(/aria-label', C\.close/.test(src) && /close\.title = C\.close/.test(src), 'the close is named and titled');
check(/prefers-reduced-motion/.test(src), 'no fade under reduced motion (the script cuts)');
check(/loadCss\('finishers'/.test(src) && !/sr-stagekey/.test(ui), 'its rules come with it in css/finishers.css, not in the first visit\'s sheet');
const fin = read('site/css/finishers.css');
const block = fin.slice(fin.indexOf('THE RUNG\'S KEY'));
check(/@media \(prefers-reduced-motion: reduce\)\s*\{\s*\.sr-stagekey \{ transition: none; \}/.test(block), 'css: no transition under reduced motion');
check(/html\.sr-phone \.sr-stagekey \{/.test(block) && /html\.sr-phone\.sr-card-open \.sr-stagekey/.test(block) && /html\.sr-phone\[data-sheet='full'\] \.sr-stagekey/.test(block), 'css: the phone has its own place, and none under a card or the full sheet');
check(/bottom: calc\(var\(--sp-5\) \+ var\(--sr-time-h\)/.test(block), 'css: on a desktop it stands over the time bar\'s line');
check(/right: calc\(var\(--sr-inset\) \+ 48px/.test(block), 'css: and clear of the rail, away from the breadcrumb, the feeds note and the chip at the top');
check(/z-index: var\(--sr-z-status\)/.test(block), 'css: under the controls and the popovers');

if (problems.length) {
  console.error(`test_stage_key: ${problems.length} problem(s)\n  - ${problems.join('\n  - ')}`);
  process.exit(1);
}
console.log('test_stage_key: ok');
