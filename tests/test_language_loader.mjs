// tests/test_language_loader.mjs -- the page can speak a language file, and English costs nothing (public #524, spec 0077 W1-e).
//
// What is held, and why:
//   1. WHICH language: ?lang= first, then the browser's own list but only for a language marked `offered` (the review rule in
//      docs/TRANSLATING.md), else English; an unknown code is English. `pickLanguage` is pure, so each rule is broken on purpose here.
//   2. THE WORDS GO IN PLACE: index.html's module prepares the language, then with ?lang=es the objects every module holds (COPY, GLOSSARY) carry Spanish, including the sections
//      copy/en.later.js and en.facts.js add when they load, and the formatting helpers (comparisons, compass, time words, the "un/una"
//      rule) speak it. A key a language file lacks stays English. Each run is its own process, because the choice is made when
//      copy/lang.js is first evaluated.
//   3. ENGLISH IS FREE: no module in the boot graph imports copy/index.js or a language file (the boot diet holds the same), copy/lang.js
//      is small, and a page with no language asked for fetches nothing more.
//   4. THE SPANISH is sound, and honest about itself: its slots intact and nearly every string present (the checker lists the rest), `META.review` says machine-drafted,
//      the page does not offer it from the browser's language, and the progress table in docs/TRANSLATING.md is current.
//   node tests/test_language_loader.mjs
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const JS = join(ROOT, 'site/js');
const href = (f) => pathToFileURL(join(JS, f)).href;
const { pickLanguage, LANGUAGES } = await import(href('copy/lang.js'));
const { overlay } = await import(href('copy/index.js'));

// --- 1. which language ----------------------------------------------------------------------------------
const table = { en: { offered: true }, es: { offered: false }, fr: { offered: true }, 'pt-BR': { offered: true } };
assert.equal(pickLanguage('', [], table), 'en', 'nothing asked, nothing offered: English');
assert.equal(pickLanguage('?lang=es', [], table), 'es', '?lang= picks a language, offered or not');
assert.equal(pickLanguage('?sw=0&lang=es&x=1', [], table), 'es', 'among other keys');
assert.equal(pickLanguage('?lang=es-MX', [], table), 'es', 'a regional form is read by its first part');
assert.equal(pickLanguage('?lang=ES', [], table), 'es', 'in any case');
assert.equal(pickLanguage('?lang=en', ['fr'], table), 'en', '?lang=en forces English over the browser');
assert.equal(pickLanguage('?lang=xx', ['fr'], table), 'en', 'a code nobody has written is English, and the browser is not asked');
assert.equal(pickLanguage('?lang=constructor', [], table), 'en', 'a code that is a property of Object is not a language');
assert.equal(pickLanguage('', ['fr-CA', 'en'], table), 'fr', 'the browser: the first language that is written and offered');
// The app shell under /<code>/ (scripts/seo_i18n.py): the address says the language, before the browser does; ?lang= still wins.
const { pathLanguage } = await import(href('copy/lang.js'));
assert.equal(pickLanguage('', ['fr-CA'], table, '/es/'), 'es', '/es/ speaks Spanish, offered or not, whatever the browser prefers');
assert.equal(pickLanguage('', [], table, '/site/es/index.html'), 'es', 'under a prefix too, and as index.html');
assert.equal(pickLanguage('?lang=fr', [], table, '/es/'), 'fr', '?lang= is asked first');
assert.equal(pickLanguage('?lang=en', [], table, '/es/'), 'en', 'and ?lang=en forces English there');
assert.equal(pickLanguage('', [], table, '/xx/'), 'en', 'a folder that is no language is not one');
assert.equal(pathLanguage('/es/o/jupiter.html', table), '', 'a page inside the folder is not the app shell');
assert.equal(pathLanguage('/en/', table), '', 'English is the root, never /en/');
assert.equal(pickLanguage('', ['es-ES', 'fr'], table), 'fr', 'the browser skips a language that is not offered');
assert.equal(pickLanguage('', ['es'], table), 'en', 'and a browser that only offers a language that is not offered gets English');
assert.equal(pickLanguage('?lang=%E0%A4%A', [], table), 'en', 'garbage in the query does not throw');
assert.equal(pickLanguage('?lang=', ['fr'], table), 'en', 'an empty ?lang= is an unknown code, not "no choice"');

// --- a language file that lacks keys falls back to English, key by key -----------------------------------
const english = { a: 'Hello', b: { c: 'Close', d: 'Open {n}', e: ['one', 'two'] }, f: 'Fixed' };
const held = english.b; // a module's `const T = COPY.b` taken before the language arrived
assert.equal(overlay(english, { a: 'Hola', b: { c: 'Cerrar', e: ['uno'], z: 'extra' }, f: '', g: 'unknown', h: { i: 1 } }), 3, 'three strings replaced');
assert.deepEqual(english, { a: 'Hola', b: { c: 'Cerrar', d: 'Open {n}', e: ['uno', 'two'] }, f: 'Fixed' }, 'a missing key, an empty string and an unknown key leave English alone');
assert.equal(held.c, 'Cerrar', 'the object a module already holds sees the translation: it goes over the English in place');
assert.equal(overlay({ a: 'x', b: { c: 'y' } }, { a: { z: 1 }, b: 'text' }), 0, 'a group where English has text, or text where it has a group, is ignored');

// --- 2. the words go in place -----------------------------------------------------------------------------
function run(globals, body) {
  const code = `${Object.entries(globals).map(([k, v]) => `Object.defineProperty(globalThis, ${JSON.stringify(k)}, { value: ${JSON.stringify(v)}, configurable: true, writable: true });`).join('\n')}
    if (globalThis.document) globalThis.document = { documentElement: {} };
    // what index.html's own module does before it imports main.js (and so copy/en.js)
    const { LANG } = await import(${JSON.stringify(href('copy/lang.js'))});
    if (LANG !== 'en') await (await import(${JSON.stringify(href('copy/index.js'))})).prepare();
    const m = await import(${JSON.stringify(href('copy/en.js'))});
    await import(${JSON.stringify(href('copy/en.later.js'))});
    const out = (v) => console.log(JSON.stringify(v));
    ${body}`;
  return JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', code], { encoding: 'utf8' }).trim().split('\n').pop());
}
const probe = `out({
  lang: globalThis.document ? globalThis.document.documentElement.lang || '' : null,
  dir: globalThis.document ? globalThis.document.documentElement.dir || '' : null,
  tonight: m.COPY.tabs.tonight, later: m.COPY.templates.storm.lead, facts: m.COPY.klass.station, glossary: m.GLOSSARY.orbit.slice(0, 20),
  size: m.compare('sizeM', 3), driving: m.compare('distanceKm', 500), speed: m.compare('speedKmh', 5000),
  compass: m.compassWords(45), fists: m.fistsWords(25), ago: m.ageInWords(3 * 3600e3), inx: m.inWords(2 * 3600e3),
  num: m.fmt.int(1234567), one: m.COPY.numberWords[1],
  articles: [m.article('galaxia'), m.article('cúmulo estelar'), m.article('depresión tropical'), m.article('nave espacial'), m.article('planeta'), m.article('azul')],
});`;
const en = run({}, probe);
assert.equal(en.tonight, 'Tonight', 'no language asked: English');
assert.equal(en.lang, null, 'and no document to touch (copy/lang.js writes <html lang> only for another language)');
assert.equal(en.size, 'about the size of a car');
assert.equal(en.compass, 'north-east');
assert.equal(en.ago, '3 hours ago');
assert.deepEqual(en.articles, ['a', 'a', 'a', 'a', 'a', 'an'], 'the English article rule is untouched');

const es = run({ location: { search: '?lang=es' }, document: {} }, probe);
assert.equal(es.lang, 'es', '<html lang> follows the language');
assert.equal(es.dir, '', 'and Spanish is left to right');
assert.equal(es.tonight, 'Esta noche', 'copy/en.js sections are Spanish');
assert.match(es.later, /^\{name\} es \{a\} \{status\} cuyo centro/, 'the sections copy/en.later.js adds are Spanish too, with their slots');
assert.equal(es.facts, 'Estación', 'and the ones copy/en.facts.js adds');
assert.match(es.glossary, /^Un camino alrededor/, 'the glossary');
assert.equal(es.size, 'más o menos del tamaño de un coche', 'the comparisons are COPY.compareText, not English in code');
assert.match(es.driving, /^a 500 km de altura, unas 5 horas de coche/, 'including the one with a plural in it');
assert.match(es.speed, /^5\u202f000 km\/h, unos 83 km cada minuto$/);
assert.equal(es.compass, 'noreste');
assert.equal(es.fists, 'a unos tres puños sobre el horizonte');
assert.equal(es.ago, 'hace 3 horas');
assert.equal(es.inx, 'dentro de 2 horas');
assert.equal(es.num, '1 234 567', 'numbers keep the app\'s own grouping');
assert.equal(es.one, 'un');
assert.deepEqual(es.articles, ['una', 'un', 'una', 'una', 'un', 'una'], 'RULES.article: the gender of a type word');

assert.equal(run({ location: { search: '?lang=xx' }, document: {} }, probe).tonight, 'Tonight', 'an unknown ?lang= is English');
const fromBrowser = run({ location: { search: '' }, navigator: { languages: ['es-MX', 'es'], language: 'es-MX' }, document: {} }, probe);
// 2026-11-13 (the maintainer's decision): an agent-reviewed language is offered from the browser's language; Spanish is the first.
assert.equal(fromBrowser.tonight, 'Esta noche', 'a Spanish browser is given the agent-reviewed Spanish by itself');
// 2026-11-14: the nine other languages are agent-reviewed too (seo-languages-2), so every one is offered from the browser's language.
for (const [code, nav, word] of [['fr', 'fr-FR', 'Ce soir'], ['de', 'de-AT', 'Heute Nacht'], ['pt', 'pt-BR', null], ['ru', 'ru-RU', null], ['uk', 'uk-UA', null], ['zh', 'zh-CN', null], ['hi', 'hi-IN', null], ['he', 'he-IL', null], ['ar', 'ar-EG', null]]) {
  const b = run({ location: { search: '' }, navigator: { languages: [nav], language: nav }, document: {} }, probe);
  assert.equal(b.lang, code === 'zh' ? 'zh-Hans' : code, `a ${nav} browser is given the agent-reviewed ${code} by itself`);
  assert.notEqual(b.tonight, 'Tonight', `${code}: the section is not English`);
  if (word) assert.equal(b.tonight, word, `${code}: ${word}`);
  assert.equal(b.dir, ['he', 'ar'].includes(code) ? 'rtl' : '', `${code}: dir`);
}
// A language nobody has written (Swahili) is still English.
assert.equal(run({ location: { search: '' }, navigator: { languages: ['sw-KE'], language: 'sw-KE' }, document: {} }, probe).tonight, 'Tonight', 'sw has no file: English');
// Arabic has no article: {a} is empty, and the sentence must not keep a double space where it stood.
const arStorm = run({ location: { search: '?lang=ar' }, document: {} }, `out({ lead: m.t(m.COPY.templates.storm.lead, { name: 'X', a: m.article('y'), status: 'S', ago: 'A' }), plain: m.t('a {x} b', { x: '' }), keep: m.t('a  b {x}', { x: 'c' }) });`);
assert.ok(!/ {2}/.test(arStorm.lead), `Arabic storm.lead has a double space: ${JSON.stringify(arStorm.lead)}`);
assert.equal(arStorm.plain, 'a b', 'an empty slot between two spaces leaves one');
assert.equal(arStorm.keep, 'a  b c', 'and a filled slot leaves the template as written');
assert.equal(run({ location: { search: '?lang=es&from=ig' } , document: {} }, probe).tonight, 'Esta noche', 'other query keys do not matter');

// --- 3. English is free, and nothing here needs more than es2020 ---------------------------------------------
const walk = (dir) => readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : f.endsWith('.js') ? [join(dir, f)] : []));
const STATIC = /^\s*(?:import|export)\b[^'"\n]*?(?:from\s*)?['"]([^'"]+)['"]/gm;
for (const file of walk(JS)) {
  const code = readFileSync(file, 'utf8');
  for (const [, target] of code.matchAll(STATIC)) {
    if (/(^|\/)(index|es|fr|de|pt|pt-BR|ru|uk|zh|zh-Hant|he|ar|hi)\.js$/.test(target) && /copy\//.test(target + file)) { // 0077 W2-f: pt added
      assert.fail(`${file} imports ${target} statically: a language file or copy/index.js would be part of every first visit`);
    }
  }
}
for (const file of ['copy/en.js', 'copy/en.later.js', 'copy/en.facts.js']) {
  const code = readFileSync(join(JS, file), 'utf8');
  assert.ok(/if \(HOOK\.localise\) HOOK\.localise\(/.test(code), `${file} ends by asking the hook to localise, and does nothing when no language was prepared`);
  assert.ok(!/\bimport\s*\(/.test(code.replace(/\/\/.*$/gm, '')), `${file} has no dynamic import: the language is prepared by index.html, before the app`);
}
const page = readFileSync(join(ROOT, 'site/index.html'), 'utf8');
assert.ok(/if \(LANG !== 'en'\) await \(await import\('\.\/js\/copy\/index\.js'\)\)\.prepare\(\);/.test(page), 'index.html prepares a language that is not English');
assert.ok(page.indexOf('prepare();') < page.indexOf("import('./js/main.js')") && page.indexOf('prepare();') < page.indexOf("import('./js/embedlite.js')"), 'and does it before it imports the app, or the light embed');
// No top-level await anywhere in the app: the deploy compiles for es2020 (scripts/minify_site.py --target=es2020), which has none.
for (const file of walk(JS)) {
  const code = readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
  assert.ok(!/^(?:await\b|(?:const|let|var)\s+[^=\n]+=\s*await\b)/m.test(code), `${file} has a top-level await: the deploy's es2020 target refuses it`);
}
const langBytes = statSync(join(JS, 'copy/lang.js')).size;
assert.ok(langBytes < 6600, `copy/lang.js is in the boot graph and must stay small (${langBytes} B as written, comments included)`); // 0077 W2-f: 3200 to 3500, three rows for fr, de, pt; 1.6.3: 3500 to 5200, six rows and the zh-Hant reading (its comments are the most of it: the served tree strips them); seo-languages: 5200 to 5800, the /<code>/ address rule (pathLanguage, 5674 B written) 2026-11-16: 5800 to 6600, the visitor's own choice kept by the language menu (LANG_KEY, internal #310), most of it comment
assert.ok(!/import\s*\(/.test(readFileSync(join(JS, 'copy/lang.js'), 'utf8').replace(/\/\/.*$/gm, '')), 'copy/lang.js only decides: it fetches nothing');

// --- 4. the Spanish --------------------------------------------------------------------------------------
const { check, status, docWithTable } = await import(pathToFileURL(join(ROOT, 'scripts/check-translation.mjs')).href);
const { out } = await check(join(JS, 'copy/es.js'));
// A string another stage adds to copy/en.js is English in Spanish until a top-up (the checker lists it, the page shows English);
// since 1.6.3 the Spanish has every key, so a stage that adds one must add its Spanish (or this fails). A slot lost or invented, or text where English has a group, is: it prints a hole on the screen.
assert.deepEqual([out.missing, out.placeholder, out.kind, out.extra], [[], [], [], []], `copy/es.js loses or invents a {slot}, or has the wrong kind of value:\n${JSON.stringify(out, null, 1).slice(0, 600)}`);
const es_ = await import(href('copy/es.js'));
assert.equal(es_.META.review.status, 'agent-reviewed', 'the Spanish says what it is: machine-translated, read against the English by an agent, not by a native speaker');
assert.equal(LANGUAGES.es.offered, true, 'and so the browser\'s language brings it in'); assert.equal(LANGUAGES.es.review, 'machine', 'and the page says it is machine-translated (12 Dec 2026: offered and review apart)');
for (const code of ['fr', 'de', 'pt', 'ru', 'uk', 'zh', 'hi', 'he', 'ar']) { assert.equal(LANGUAGES[code].offered, true, `${code} is agent-reviewed, so the browser's language brings it in`); assert.equal(LANGUAGES[code].review, 'machine', `${code}: and its page says it is machine-translated`); assert.equal((await import(href(`copy/${code}.js`))).META.review.status, 'agent-reviewed', `${code} says what it is`); assert.match((await import(href(`copy/${code}.js`))).META.review.note, /achine-translated.*agent-reviewed.*not native-reviewed/i, `${code}: the note is honest`); }
assert.ok(LANGUAGES.es.locale === 'es-ES', 'its dates are written in Spanish');
const st = await status();
assert.deepEqual(st.problems, [], `the translation table has problems:\n${st.problems.join('\n')}`);
const row = st.rows.find((r) => r.code === 'es');
assert.ok(row && row.present / row.total > 0.9, `at least nine in ten strings of the English have a Spanish (${row && row.present} of ${row && row.total}); node scripts/check-translation.mjs site/js/copy/es.js lists the rest`);
assert.ok(row.changed / row.total > 0.9, `at least nine in ten strings differ from the English (${row.changed} of ${row.total})`);
const doc = await docWithTable();
assert.equal(doc.stale, false, 'the table in docs/TRANSLATING.md is current: node scripts/check-translation.mjs --write-doc');
// A language that breaks the review rule is named (the rule is held, not only written down).
const bad = await (async () => {
  const fake = { rows: [{ code: 'zz', name: 'Zed', english: 'Zed', total: 10, present: 10, changed: 10, slotProblems: 0, extra: 0, review: 'machine-drafted', by: [], registered: true, offered: true }] };
  const { table: render } = await import(pathToFileURL(join(ROOT, 'scripts/check-translation.mjs')).href);
  return render({ total: 10, rows: fake.rows }, true);
})();
assert.match(bad, /\| Zed \(Zed\) \| `zz\.js` \|/, 'the table prints a row for each language');
// 0077 W2-f: begin
// --- 5. French, German, Brazilian Portuguese (public #526, #527, #528) ------------------------------------------
const probe2 = `out({
  lang: globalThis.document.documentElement.lang || '', tonight: m.COPY.tabs.tonight, later: m.COPY.templates.storm.lead, facts: m.COPY.klass.station,
  glossary: m.GLOSSARY.orbit.slice(0, 24), ago: m.ageInWords(3 * 3600e3), num: m.fmt.num(1234.5, 1), int: m.fmt.int(1234567),
  plural: [m.fmt.plural(0, 'one', 'many'), m.fmt.plural(1, 'one', 'many'), m.fmt.plural(1.5, 'one', 'many'), m.fmt.plural(2, 'one', 'many')],
  article: [m.article('galaxy'), m.article('nebula')], compass: m.compassWords(45),
});`;
const WANT = {
  fr: { lang: 'fr', tonight: 'Ce soir', ago: 'il y a 3 heures', num: '1 234,5', plural: ['one', 'one', 'one', 'many'] },
  de: { lang: 'de', tonight: 'Heute Nacht', ago: 'vor 3 Stunden', num: '1 234,5', plural: ['many', 'one', 'many', 'many'] },
  pt: { lang: 'pt', tonight: 'Esta noite', ago: 'há 3 horas', num: '1 234,5', plural: ['one', 'one', 'one', 'many'] },
};
for (const [code, want] of Object.entries(WANT)) {
  const got = run({ location: { search: `?lang=${code}` }, document: {} }, probe2);
  assert.equal(got.lang, want.lang, `${code}: <html lang> follows the language`);
  assert.equal(got.tonight, want.tonight, `${code}: copy/en.js sections are in the language`);
  assert.match(got.later, /\{name\}/, `${code}: the sections copy/en.later.js adds are translated, with their slots`);
  assert.notEqual(got.facts, 'Space station', `${code}: and the ones copy/en.facts.js adds`);
  assert.notEqual(got.glossary, 'A path around a world or a star'.slice(0, 24), `${code}: the glossary`);
  assert.equal(got.ago, want.ago, `${code}: the time words`);
  assert.equal(got.num, want.num, `${code}: the decimal is a comma, the groups are narrow no-break spaces (RULES.decimal)`);
  assert.deepEqual(got.plural, want.plural, `${code}: RULES.plural`);
  assert.deepEqual(got.article.map((a) => typeof a), ['string', 'string'], `${code}: RULES.article answers`);
  const mod = await import(href(`copy/${code}.js`));
  assert.equal(mod.META.review.status, 'agent-reviewed', `${code}: it says what it is until native speakers have read it`);
  assert.equal(LANGUAGES[code].offered, true, `${code}: agent-reviewed, so the browser's language brings it in`); assert.equal(LANGUAGES[code].review, 'machine', `${code}: and its page says it is machine-translated`);
  const { out: o2 } = await check(join(JS, `copy/${code}.js`));
  // 1.6.3 (internal #995): the allowed-gaps lists are empty. Every key English has, the four drafted languages have too.
  assert.deepEqual([o2.missing, o2.placeholder, o2.kind, o2.extra], [[], [], [], []], `copy/${code}.js lacks a key, loses or invents a {slot}, or has a key English does not:\n${JSON.stringify(o2, null, 1).slice(0, 600)}`);
}
assert.equal(pickLanguage('?lang=pt-BR', [], LANGUAGES), 'pt', '?lang=pt-BR is read as pt: the file is copy/pt.js');
assert.equal(run({ location: { search: '?lang=pt-BR' }, document: {} }, probe2).tonight, 'Esta noite');
assert.equal(run({ location: { search: '' }, navigator: { languages: ['fr-FR', 'de', 'pt-BR'], language: 'fr-FR' }, document: {} }, probe2).tonight, 'Ce soir', 'an agent-reviewed language is taken from the browser, the first of its list');
// 0077 W2-f: end

// 1.6.3: begin
// --- 6. Russian, Ukrainian, Chinese, Hindi, Hebrew, Arabic (public #529 to #534), and the four drafted ones complete ---------
// Machine-drafted, hidden behind ?lang= until a native reader signs off, no language picker lists them (there is none), loaded lazily.
const probe3 = `out({
  lang: globalThis.document.documentElement.lang || '', dir: globalThis.document.documentElement.dir || '', tonight: m.COPY.tabs.tonight,
  later: m.COPY.templates.storm.lead, facts: m.COPY.klass.station, glossary: m.GLOSSARY.orbit.slice(0, 24), ago: m.ageInWords(3 * 3600e3),
  num: m.fmt.num(1234.5, 1), int: m.fmt.int(1234567), plural: [0, 1, 2, 5, 21, 1.5].map((n) => m.fmt.plural(n, 'one', 'a|b|c|d')),
  article: m.article('galaxy'), compass: m.compassWords(45), compare: m.COPY.compare.row, kinds: m.COPY.passportKinds && Object.values(m.COPY.passportKinds)[0],
});`;
const NEW = {
  ru: { name: 'Русский', locale: 'ru-RU', tag: 'ru', dir: '', num: '1\u202f234,5' },
  uk: { name: 'Українська', locale: 'uk-UA', tag: 'uk', dir: '', num: '1\u202f234,5' },
  zh: { name: '简体中文', locale: 'zh-CN', tag: 'zh-Hans', dir: '', num: null },
  hi: { name: 'हिन्दी', locale: 'hi-IN', tag: 'hi', dir: '', num: null },
  he: { name: 'עברית', locale: 'he-IL', tag: 'he', dir: 'rtl', num: null },
  ar: { name: 'العربية', locale: 'ar-u-nu-latn', tag: 'ar', dir: 'rtl', num: null },
};
for (const [code, want] of Object.entries(NEW)) {
  const mod = await import(href(`copy/${code}.js`));
  assert.equal(mod.META.review.status, 'agent-reviewed', `${code}: it says what it is until a native reader has read it`);
  assert.equal(mod.META.name, want.name, `${code}: the language's own name`);
  assert.equal(LANGUAGES[code].offered, true, `${code}: agent-reviewed: the browser's language brings it in`); assert.equal(LANGUAGES[code].review, 'machine', `${code}: and its page says it is machine-translated`);
  assert.equal(LANGUAGES[code].locale, want.locale, `${code}: dates are written in its locale`);
  assert.equal(pickLanguage('', [code, `${code}-XX`], LANGUAGES), code, `${code}: a browser that asks for it gets it`);
  assert.equal(pickLanguage(`?lang=${code}`, [], LANGUAGES), code, `${code}: ?lang= reaches it`);
  const { out: o3 } = await check(join(JS, `copy/${code}.js`));
  assert.deepEqual([o3.missing, o3.placeholder, o3.kind, o3.extra], [[], [], [], []], `copy/${code}.js lacks a key, loses or invents a {slot}:\n${JSON.stringify(o3, null, 1).slice(0, 600)}`);
  const got = run({ location: { search: `?lang=${code}` }, document: {} }, probe3);
  assert.equal(got.lang, want.tag, `${code}: <html lang> follows the language`);
  assert.equal(got.dir, want.dir, `${code}: and <html dir> is ${want.dir || 'not set'}`);
  assert.notEqual(got.tonight, 'Tonight', `${code}: the tabs are in the language`);
  assert.match(got.later, /\{name\}/, `${code}: the sections copy/en.later.js adds are in the language, with their slots`);
  assert.notEqual(got.facts, 'Space station', `${code}: and the ones copy/en.facts.js adds`);
  assert.notEqual(got.ago, '3 hours ago', `${code}: the time words`);
  assert.notEqual(got.compare, 'Compare', `${code}: the sections added after the first localise call of en.later.js (Compare, wave 2) are in the language too`);
  assert.equal(typeof got.article, 'string', `${code}: RULES.article answers`);
  assert.ok(got.plural.every((p) => ['one', 'a', 'b', 'c', 'd'].includes(p.split('|')[0]) || typeof p === 'string'), `${code}: RULES.plural answers`);
  if (want.num) assert.equal(got.num, want.num, `${code}: the decimal is a comma, the groups are narrow no-break spaces`);
  else assert.equal(got.num, '1\u202f234.5', `${code}: the decimal is a point, the groups are narrow no-break spaces`);
  assert.equal(got.int, '1\u202f234\u202f567', `${code}: numbers keep the app's own grouping, in Latin digits`);
}
// The right-to-left pair turn the document round and fetch the mirror stylesheet; nobody else does.
const indexSrc = readFileSync(join(JS, 'copy/index.js'), 'utf8');
assert.ok(/css\/rtl\.css/.test(indexSrc) && /dir !== 'rtl'/.test(indexSrc), 'copy/index.js links css/rtl.css, and only for a right-to-left language');
assert.ok(!/rtl\.css/.test(page), 'index.html does not link it: a first visit in any left-to-right language fetches none of it');
const langSrc = readFileSync(join(JS, 'copy/lang.js'), 'utf8');
assert.ok(/const RTL = \['he', 'ar'\]/.test(langSrc), 'Hebrew and Arabic are the right-to-left languages');
// 2.0.0 look finding 7: Arabic is joined writing. In the mono styles it fell to Courier New's one-letter cells and to the
// labels' letter-spacing, and came apart ("م ب ا ش ر"). css/rtl.css draws its letters in the sans stack and spaces none.
const rtlCss = readFileSync(join(ROOT, 'site/css/rtl.css'), 'utf8');
assert.ok(NEW.ar.tag === 'ar', '<html lang> is "ar" for Arabic, which the rules below select on');
assert.match(rtlCss, /html\[lang='ar'\] \{\s*--sr-font-mono: 'JetBrains Mono', var\(--sr-font\);\s*\}/, 'in Arabic a letter JetBrains Mono lacks is drawn by the sans stack, never Courier New');
assert.match(rtlCss, /html\[lang='ar'\] \* \{\s*letter-spacing: 0 !important;\s*\}/, 'and no Arabic text is letter-spaced');
// Chinese: Simplified now, Traditional readable later without touching the loader.
const tw = { en: { reviewed: true }, zh: { reviewed: false }, 'zh-Hant': { reviewed: false } };
assert.equal(pickLanguage('?lang=zh-TW', [], tw), 'zh-Hant', 'zh-TW is the traditional file once one is registered');
assert.equal(pickLanguage('?lang=zh-Hant-HK', [], tw), 'zh-Hant', 'and so are zh-Hant and zh-HK');
assert.equal(pickLanguage('?lang=zh-CN', [], tw), 'zh', 'zh-CN stays Simplified');
assert.equal(pickLanguage('?lang=zh-Hans', [], tw), 'zh', 'and zh-Hans');
assert.equal(pickLanguage('?lang=zh-TW', [], { en: { reviewed: true }, zh: { reviewed: false } }), 'zh', 'until then zh-TW is read as zh, the one Chinese there is');
assert.equal(LANGUAGES.zh.tag, 'zh-Hans', '<html lang> says which script the Chinese is in');
assert.ok(/zh-Hant/.test(langSrc), 'lang.js says how to add the Traditional file');
// The real-page check of the fallback runs in CI (screens.yml), because it needs a browser.
const screens = readFileSync(join(ROOT, '.github/workflows/screens.yml'), 'utf8');
assert.ok(/scripts\/check-language-fallback\.mjs --base=http:\/\/127\.0\.0\.1:8177/.test(screens), 'screens.yml runs the language fallback check on a real page (public #1265)');
const fallback = readFileSync(join(ROOT, 'scripts/check-language-fallback.mjs'), 'utf8');
for (const word of ['rejected', 'broken', 'omitted']) assert.ok(fallback.includes(`'${word}'`), `the fallback check walks the "${word}" case`);
// 1.6.3: end

console.log(`language loader ok: ?lang= and the browser's list, English for a missing key, ${row.present} strings of Spanish in place (${langBytes} B of boot code), the table current`);
