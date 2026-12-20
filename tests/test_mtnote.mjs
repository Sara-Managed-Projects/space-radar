// tests/test_mtnote.mjs -- a machine translation says so (accuracy review, 12 Dec 2026).
//
// copy/lang.js used one field, `reviewed`, both for "the browser's language may pick it" and for "it has been reviewed",
// and every machine-translated language said `reviewed: true`. Now two fields say the two things (docs/TRANSLATING.md,
// "Review"), and a 'machine' language tells its visitor once (ui/mtnote.js, in the scene's note) with a link to the
// English original. This holds:
//   1. every language has `offered` and `review`, English is the 'source', the others 'machine' or 'native', and no
//      entry still says `reviewed`;
//   2. the browser's language picks a language by `offered`, and `isMachine` reads `review`;
//   3. the line and its link have words in English and in every registered language;
//   4. ui/mtnote.js: due once per browser and only for a 'machine' language, the English link keeps the view, and
//      main.js reads the same storage key, so a returning visitor fetches nothing;
//   5. the scene note carries an action link and takes it down with the line.
//
//   node tests/test_mtnote.mjs
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const JS = join(ROOT, 'site/js');
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };

const L = await import(join(JS, 'copy/lang.js'));
const codes = Object.keys(L.LANGUAGES);

// 1. the two fields
for (const code of codes) {
  const e = L.LANGUAGES[code];
  check(typeof e.offered === 'boolean', `${code}: lang.js has \`offered\` (true or false)`);
  check(!('reviewed' in e), `${code}: lang.js no longer says \`reviewed\` (it meant two things)`);
  check(code === 'en' ? e.review === 'source' : ['machine', 'native'].includes(e.review), `${code}: review is ${code === 'en' ? "'source'" : "'machine' or 'native'"} (it is ${JSON.stringify(e.review)})`);
}

// 2. the browser's language picks by `offered`; isMachine reads `review`
check(L.pickLanguage('', ['es-ES'], L.LANGUAGES, '/', '') === 'es', 'an offered language is picked from the browser');
const notOffered = { ...L.LANGUAGES, es: { ...L.LANGUAGES.es, offered: false } };
check(L.pickLanguage('', ['es-ES'], notOffered, '/', '') === 'en', 'a language that is not offered is not picked from the browser');
check(L.pickLanguage('?lang=es', [], notOffered, '/', '') === 'es', 'but ?lang= still reaches it');
check(L.isMachine('es') === (L.LANGUAGES.es.review === 'machine') && !L.isMachine('en') && !L.isMachine('xx'), 'isMachine reads review, and English and an unknown code are not machine');
check(L.isMachine('ru', { ru: { review: 'native' } }) === false, 'a native-reviewed language is not machine: its line goes');

// 3. the words, in every language
const { COPY } = await import(join(JS, 'copy/en.js'));
await import(join(JS, 'copy/en.later.js'));
const T = COPY.language;
check(/machine/i.test(T.machineNote) && /English/.test(T.machineNote) && T.machineEnglish && T.machineEnglishTitle, 'English has the line, the link and its title');
check(T.machineNote.length <= 60 && T.machineEnglish.length <= 30, 'the line is one line of chrome (60 characters) and the link is short');
for (const code of codes.filter((c) => c !== 'en')) {
  const src = readFileSync(join(JS, 'copy', `${code}.js`), 'utf8');
  const block = src.match(/\n {2}"?language"?: \{\n([\s\S]*?)\n {2}\},/);
  const body = block ? block[1] : '';
  for (const k of ['machineNote', 'machineEnglish', 'machineEnglishTitle']) {
    const m = body.match(new RegExp(`"?${k}"?: "([^"]+)"`));
    check(m && m[1] !== T[k], `${code}.js translates language.${k}`);
  }
}

// 4. ui/mtnote.js
const M = await import(join(JS, 'ui/mtnote.js'));
const store = (v) => ({ v: { ...v }, getItem(k) { return k in this.v ? this.v[k] : null; }, setItem(k, x) { this.v[k] = String(x); } });
const machineCode = codes.find((c) => L.isMachine(c));
check(M.due(machineCode, store({})) === true, `due on a first visit in a machine language (${machineCode})`);
check(M.due(machineCode, store({ [M.SEEN_KEY]: '1' })) === false, 'not due once it has been said in this browser');
check(M.due('en', store({})) === false, 'never due in English');
check(M.due(machineCode, { getItem() { throw new Error('blocked'); } }) === false, 'storage that throws: not said (it could not be kept from saying it every time)');
check(M.englishHref('https://www.spaceradar.ai/es/#cam=0,40,22300') === 'https://www.spaceradar.ai/?lang=en#cam=0,40,22300', `the Spanish folder's English link is the bare map in English, view kept (${M.englishHref('https://www.spaceradar.ai/es/#cam=0,40,22300')})`);
check(M.englishHref('https://www.spaceradar.ai/?lang=ru&t=2026-12-14T14:00:00Z') === 'https://www.spaceradar.ai/?lang=en&t=2026-12-14T14%3A00%3A00Z', 'a ?lang= address keeps its other keys and says en');
const main = readFileSync(join(JS, 'main.js'), 'utf8');
check(main.includes(`const MTNOTE_KEY = '${M.SEEN_KEY}'`), 'main.js reads the same storage key as ui/mtnote.js, so a returning visitor does not fetch it');
check(/isMachine\(LANG\) && !embed/.test(main), 'main.js asks for the note only in a machine language and never in an embed');
// In node the page speaks English, so the line is not said, and nothing is written.
const s = store({});
const said = [];
check(M.showMachineNote({ sceneNote: { say: (l, o) => said.push([l, o]), busy: () => false } }, { localStorage: s, location: { href: 'https://www.spaceradar.ai/' } }) === false && !said.length && !(M.SEEN_KEY in s.v), 'in English nothing is said and nothing kept');

// A busy note (a link's line, the satellites' line) is asked again, a few times, and the line then comes (the 1440 look
// of 12 Dec 2026 found the satellites' line up when the note was due, and the line never came that visit).
{
  const timers = [];
  const win = { localStorage: store({}), location: { href: 'https://www.spaceradar.ai/es/' }, setTimeout: (fn) => { timers.push(fn); return timers.length; }, clearTimeout() {} };
  let busy = true;
  const said2 = [];
  const ctx = { sceneNote: { say: (l) => said2.push(l), busy: () => busy } };
  M.showMachineNoteWhenFree(ctx, win, 6, 1);
  // In node the page is English, so it is not due and does not wait: the retry is held by reading the module instead.
  check(timers.length === 0 && !said2.length, 'in English it neither says nor waits');
  const src = readFileSync(join(JS, 'ui/mtnote.js'), 'utf8');
  check(/if \(showMachineNote\(ctx, win\) \|\| --left <= 0\) return;/.test(src) && /timer = win\.setTimeout\(attempt, every\)/.test(src) && main.includes('m.showMachineNoteWhenFree(ctx)'),
    'a busy note is asked again every RETRY_MS, TRIES times, and main.js asks that way');
  busy = false;
}

check(readFileSync(join(JS, 'ui/mtnote.js'), 'utf8').includes("import '../copy/en.later.js';"), 'ui/mtnote.js loads the later words it reads (COPY.language), not trusting another module to have');

// 5. the scene note's action (read by text: it builds DOM)
const sn = readFileSync(join(JS, 'ui/scenenote.js'), 'utf8');
check(/act\.className = 'ui-btn ui-btn--sm ui-btn--secondary'/.test(sn), "the action is the shared set's small secondary button, not a one-off");
check(/act\.hidden = !saidAction/.test(sn) && /saidAction = null;(?: saidAction2 = null;)? if \(said\) said = null/.test(sn), 'the action shows with its line and goes with it');
check(/busy: \(\) => !root\.hidden/.test(sn), 'the note says when it is busy, so the translation line never covers a link line');

if (problems.length) {
  console.error(`FAIL test_mtnote (${problems.length}):\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log(`ok: lang.js says offered and review apart (${codes.filter((c) => L.isMachine(c)).length} machine languages), each says so once on a first visit with a link to the English, in its own words`);
