// tests/test_timechip_fit.mjs -- the phone's time line under the search fits at 390 px, in every language.
//
// 2026-12-15: at 390 x 844 the line read "15 DEC 22:04 UTC · in less than a minut", cut at the right edge. The words
// were the pill's ("in less than a minute"), and German ("in weniger als einer Minute"), Spanish ("dentro de menos de
// un minuto") and a date a year on ("20 NOV 2027 22:04 UTC · in 11 months") were longer still. Up to 480 px the line
// now says how far from now in the pill's short units (COPY.timePill.short, ui/timepill.js pillShortText): "+6 h",
// "−3 d", "<1 min". The full words stay in the line for a screen reader.
//
// HOW A WIDTH IS HELD WITHOUT A BROWSER (as tests/test_chrome_copy.mjs does). At 390 px with a finger (pointer:
// coarse) the line's face is JetBrains Mono at 14 px with 0.04 em between letters: 0.64 em, 8.96 px a character.
// Its room: 390 less the top bar's 16 px a side, the glass's 12 px a side, the 7 px dot and the 8 px gap: 319 px.
// A script the mono face lacks falls back to the system face: Chinese at a full em, the rest (Devanagari, Hebrew,
// Arabic) counted at the mono width, which is wider than theirs; a mark that takes no room of its own (Mn) and the
// direction isolates count nothing. Each state is filled with the longest values it really takes: a date a year
// on (the year is written), thirty years back, and the slowest of each unit ("59 min", "23 h", "89 d", "11 mo").
// The probe tests/probes/look/timechip.js measures the same line in Chrome, and its numbers are in the PR.
//
//   node tests/test_timechip_fit.mjs
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const href = (p) => pathToFileURL(join(ROOT, 'site/js', p)).href;
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };

const PX = 14; // --sr-fs-sm under pointer: coarse
const MONO = 0.6 + 0.04; // JetBrains Mono's advance and the line's letter-spacing, in em
const WIDE = 1 + 0.04; // a Chinese character
const ROOM = 390 - 2 * 16 - 2 * 12 - 7 - 8; // 319 px of words
const LANGS = ['en', 'es', 'fr', 'de', 'pt', 'ru', 'uk', 'zh', 'hi', 'he', 'ar'];

/** Drawn width in px, by the rule above. */
export function widthPx(text) {
  let em = 0;
  for (const ch of String(text)) {
    if (/[⁦-⁩‎‏]/u.test(ch) || /\p{Mn}/u.test(ch)) continue;
    em += /[\p{Script=Han}　-ヿ＀-￯]/u.test(ch) ? WIDE : MONO;
  }
  return em * PX;
}

// The anchor is the moment of the report; the states are the line's longest of each kind.
const A = Date.UTC(2026, 11, 15, 22, 4);
const D = 86400e3;
const STATES = {
  live: { tMs: A, live: true, rate: 1, anchorMs: A },
  'half a minute on': { tMs: A + 30e3, live: false, rate: 1, anchorMs: A },
  'half a minute back': { tMs: A - 30e3, live: false, rate: 1, anchorMs: A },
  '59 minutes on': { tMs: A + 59 * 60e3, live: false, rate: 1, anchorMs: A },
  '23 hours back': { tMs: A - 23 * 3600e3, live: false, rate: 1, anchorMs: A },
  '89 days on': { tMs: A + 89 * D, live: false, rate: 1, anchorMs: A },
  '11 months on': { tMs: A + 340 * D, live: false, rate: 1, anchorMs: A },
  'held a year on': { tMs: A + 340 * D, live: false, rate: 0, anchorMs: A },
  '30 years back': { tMs: A - 30 * 365.25 * D, live: false, rate: 1, anchorMs: A },
};

/** Each language in its own process, as the page loads it: copy/lang.js decides, copy/index.js puts the words over. */
function texts(code) {
  const globals = code === 'en' ? '' : `
    Object.defineProperty(globalThis, 'location', { value: { search: '?lang=${code}' }, configurable: true, writable: true });
    Object.defineProperty(globalThis, 'document', { value: { documentElement: {} }, configurable: true, writable: true });`;
  const body = `${globals}
    const { LANG } = await import(${JSON.stringify(href('copy/lang.js'))});
    if (LANG !== 'en') await (await import(${JSON.stringify(href('copy/index.js'))})).prepare();
    await import(${JSON.stringify(href('copy/en.js'))});
    const tp = await import(${JSON.stringify(href('ui/timepill.js'))});
    const states = ${JSON.stringify(STATES)};
    const out = { lang: LANG, short: {}, long: {} };
    for (const [k, s] of Object.entries(states)) { out.short[k] = tp.pillShortText(s); out.long[k] = tp.pillText(s); }
    console.log(JSON.stringify(out));`;
  return JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', body], { encoding: 'utf8' }).trim().split('\n').pop());
}

let longCut = 0;
for (const code of LANGS) {
  const r = texts(code);
  check(r.lang === code, `${code}: the page did not take the language (${r.lang})`);
  for (const [k, text] of Object.entries(r.short)) {
    const w = widthPx(text);
    check(w <= ROOM, `${code}, ${k}: "${text}" is ${Math.round(w)} px; the line has ${ROOM} at 390`);
    check(!/\{\w+\}|undefined|NaN/.test(text), `${code}, ${k}: a hole in "${text}"`);
    check(k === 'live' || k.startsWith('held') || text !== r.long[k], `${code}, ${k}: the short form is the long one ("${text}")`);
  }
  for (const text of Object.values(r.long)) if (widthPx(text) > ROOM) longCut += 1;
  if (code === 'en') {
    // The forms themselves, in English.
    check(r.short['half a minute on'] === '15 DEC 22:04 UTC · <1 min', `under a minute has no sign: "${r.short['half a minute on']}"`);
    check(r.short['23 hours back'] === '14 DEC 23:04 UTC · −23 h', `back is a minus: "${r.short['23 hours back']}"`);
    check(r.short['11 months on'] === '20 NOV 2027 22:04 UTC · +11 mo', `a year on writes the year: "${r.short['11 months on']}"`);
    check(r.short.live === r.long.live, 'live, the short line is the long one');
    check(r.long['half a minute on'] === '15 DEC 22:04 UTC · in less than a minute', 'the pill keeps its words');
  }
}
// A check that cannot fail is not a check: the long words, the ones that were cut, do not fit by this rule.
check(longCut > 0, 'the width rule passes the long words that were cut on 15 December: it measures nothing');

// The CSS: the short form only on a phone up to 480 px, the long words kept for a screen reader, and a line that would
// still not fit wraps inside its glass rather than running off the screen.
const css = readFileSync(join(ROOT, 'site/css/ui.css'), 'utf8');
const narrow = css.match(/@media \(max-width: 480px\) \{\s*\/\* timechip[\s\S]*?\n\}/);
check(!!narrow, 'ui.css has the time line\'s narrow block (@media (max-width: 480px) { /* timechip ...');
if (narrow) {
  const b = narrow[0];
  check(/html\.sr-phone \.sr-liveline \{[^}]*max-width: 100%[^}]*white-space: normal/.test(b), 'narrow: the line stays inside the bar and may wrap');
  check(/html\.sr-phone \.sr-liveline__short \{[^}]*display: inline/.test(b), 'narrow: the short form is shown');
  check(/html\.sr-phone \.sr-liveline__words \{[^}]*clip-path: inset\(50%\)/.test(b) && !/\.sr-liveline__words \{[^}]*display: none/.test(b), 'narrow: the long words are clipped for the eye, not display: none, so a reader still says them');
  check(!/transition|animation/.test(b), 'narrow: nothing moves');
}
check(/\.sr-liveline__short \{\s*display: none;\s*\}/.test(css), 'wider than 480 px the short form is not drawn');
const js = readFileSync(join(ROOT, 'site/js/ui/timepill.js'), 'utf8');
check(/lineShort\.setAttribute\('aria-hidden', 'true'\)/.test(js), 'the short form is hidden from a screen reader, which reads the words');

if (problems.length) {
  console.error(problems.map((p) => '  - ' + p).join('\n'));
  console.error(`test_timechip_fit: ${problems.length} problem(s)`);
  process.exit(1);
}
console.log(`test_timechip_fit: the time line fits at 390 px in ${LANGS.length} languages (${Object.keys(STATES).length} states each; ${longCut} long forms would not)`);
