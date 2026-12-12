// tests/test_moments_translated.mjs -- no Moment speaks English in another language.
//
// The Moments (the narrated replays: Apollo 11 and 13, Sputnik 1, Hubble's deployment, a Falcon 9 launch and landing,
// Voskhod 2, STS-1...) live in site/js/copy/en.moments.*.js and are localised over the English by each language's file.
// On 12 Dec 2026 the accuracy review found whole stories still in English in Ukrainian (111 strings), Chinese (168),
// Hebrew (169) and Arabic (162): a translation pass the 1.7.2 and later stories never had in those four. This holds every
// registered language to it: no string under momentStories or momentShelf equal to its English, titles and chapter names
// included, unless Spanish (complete since 1.7.2, read against the English) keeps that same string too: what stays English
// in Spanish (a recorded line, "{m} min") may stay in any language.
//
//   node tests/test_moments_translated.mjs
import { readdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const COPY_DIR = join(ROOT, 'site/js/copy');
const en = await import(pathToFileURL(join(COPY_DIR, 'en.js')).href);
for (const f of readdirSync(COPY_DIR).filter((f) => /^en\.moments.*\.js$/.test(f))) await import(pathToFileURL(join(COPY_DIR, f)).href);
const EN = JSON.parse(JSON.stringify(en.COPY));
const { LANGUAGES } = await import(pathToFileURL(join(COPY_DIR, 'lang.js')).href);

const leaves = (o, p = '', out = {}) => {
  for (const k of Object.keys(o || {})) {
    const v = o[k];
    const q = p ? `${p}.${k}` : k;
    if (typeof v === 'string') out[q] = v;
    else if (v && typeof v === 'object') leaves(v, q, out);
  }
  return out;
};
const E = Object.fromEntries(Object.entries(leaves({ momentStories: EN.momentStories, momentShelf: EN.momentShelf })));
const words = (s) => (s.match(/\b[a-z]{2,}\b/g) || []).length >= 1;
// Recorded words, kept as said in every language that keeps them (with only the clock beside them).
const SAID = new Set(['momentStories.apollo-11.landed']);
const stories = Object.keys(EN.momentStories || {}).length;
const es = await import(pathToFileURL(join(COPY_DIR, 'es.js')).href);
const S = leaves({ momentStories: es.COPY.momentStories, momentShelf: es.COPY.momentShelf });

const problems = [];
for (const code of Object.keys(LANGUAGES).filter((c) => c !== 'en')) {
  const tr = await import(pathToFileURL(join(COPY_DIR, `${code}.js`)).href);
  const T = leaves({ momentStories: tr.COPY.momentStories, momentShelf: tr.COPY.momentShelf });
  const english = Object.keys(T).filter((k) => E[k] !== undefined && T[k] === E[k] && words(T[k]) && S[k] !== E[k] && !SAID.has(k));
  if (english.length) problems.push(`${code}.js: ${english.length} Moment strings are still the English (${english.slice(0, 3).join(', ')}...)`);
}

if (stories < 10) problems.push(`the English Moments did not load (${stories} stories)`);
if (problems.length) {
  console.error(`FAIL test_moments_translated:\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log(`ok: ${stories} Moment stories, and no registered language shows one of them in English`);
