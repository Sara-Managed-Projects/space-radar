// tests/test_pill_date_locales.mjs -- the time pill's date reads right in Chinese, Hebrew and Arabic (#1731).
//
// 2026-12-15, found in #1730's pictures. Chinese: pillUtc set "{day} {month}" from Intl's parts, and a Chinese month
// part is the number alone ("12"; the 月 and 日 are literals), so the pill read "15 12 22:04 UTC". Hebrew and Arabic:
// the date sits in a left-to-right isolate (the `when` template, U+2066 ... U+2069), but the month word is
// right to left, so it took the year and the time after it into its own run and the bidi algorithm drew them
// reversed. copy/en.js pillDate now gives Chinese Intl's own whole date ("12月15日") and puts a right-to-left month
// in a first-strong isolate (U+2068 ... U+2069).
//
// HOW ORDER IS HELD WITHOUT A BROWSER. In the Unicode bidi algorithm an isolate counts as one neutral to the text
// around it. At the top level of the pill's left-to-right isolate, then, there must be no right-to-left letter:
// what is left is digits, Latin, spaces and punctuation, and digits after the isolate's start (or after a Latin
// letter) resolve left to right (rule W7), so the day, the month, the year, the time and "UTC" are drawn in the
// order they are written. The old string fails this rule, which is checked too.
//
// The other eight languages are pinned to the forms they had: nothing in them changed.
//
//   node tests/test_pill_date_locales.mjs
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const href = (p) => pathToFileURL(join(ROOT, 'site/js', p)).href;
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };

const A = Date.UTC(2026, 11, 15, 22, 4); // the report's moment
const JAN = Date.UTC(2027, 0, 5, 3, 4); // a one-digit month and day
const FAR = A + 340 * 86400e3; // the year is written

/** The pill's words for one language, loaded as the page loads it (copy/lang.js, then copy/index.js over English). */
function texts(code) {
  const globals = code === 'en' ? '' : `
    Object.defineProperty(globalThis, 'location', { value: { search: '?lang=${code}' }, configurable: true, writable: true });
    Object.defineProperty(globalThis, 'document', { value: { documentElement: {} }, configurable: true, writable: true });`;
  const body = `${globals}
    const { LANG } = await import(${JSON.stringify(href('copy/lang.js'))});
    if (LANG !== 'en') await (await import(${JSON.stringify(href('copy/index.js'))})).prepare();
    const { timeText } = await import(${JSON.stringify(href('copy/en.js'))});
    const tp = await import(${JSON.stringify(href('ui/timepill.js'))});
    console.log(JSON.stringify({
      lang: LANG,
      near: timeText.pillUtc(${A}, ${A}),
      jan: timeText.pillUtc(${JAN}, ${A}),
      far: timeText.pillUtc(${FAR}, ${A}),
      day: timeText.utcDay(${A}),
      live: tp.pillText({ tMs: ${A}, live: true, rate: 1, anchorMs: ${A} }),
      away: tp.pillShortText({ tMs: ${FAR}, live: false, rate: 1, anchorMs: ${A} }),
    }));`;
  return JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', body], { encoding: 'utf8' }).trim().split('\n').pop());
}

const RTL = /[֐-ࣿיִ-﷿ﹰ-﻿]/u;
const LRI = '⁦';
const PDI = '⁩';

/** The text at the top level of the first left-to-right isolate, nested isolates taken out; null if there is none. */
function ltrTopLevel(text) {
  const s = String(text);
  const start = s.indexOf(LRI);
  if (start < 0) return null;
  let depth = 0;
  let out = '';
  for (const ch of s.slice(start + 1)) {
    if (/[⁦-⁨]/u.test(ch)) { depth += 1; continue; }
    if (ch === PDI) { if (depth === 0) return out; depth -= 1; continue; }
    if (depth === 0) out += ch;
  }
  return null; // never closed
}
const readsInOrder = (text) => {
  const top = ltrTopLevel(text);
  return top !== null && !RTL.test(top);
};

// The rule can fail: the pill's Hebrew date before #1731.
check(!readsInOrder('⁦' + '15 דצמ׳ 22:04 UTC' + PDI), 'the order rule passes the reversed Hebrew date of #1731: it measures nothing');

// Chinese.
const zh = texts('zh');
check(zh.lang === 'zh', `zh: the page did not take the language (${zh.lang})`);
check(zh.near === '12月15日 22:04 UTC', `zh: the pill's date is "12月15日 22:04 UTC", not "${zh.near}"`);
check(zh.jan === '1月5日 03:04 UTC', `zh: a one-digit month and day, "1月5日 03:04 UTC", not "${zh.jan}"`);
check(zh.far === '2027年11月20日 22:04 UTC', `zh: a year on writes the year, "2027年11月20日 22:04 UTC", not "${zh.far}"`);
check(zh.day === '12月15日', `zh: the tape's and the cards' day is "12月15日", not "${zh.day}"`);
check(zh.live.includes('12月15日 22:04 UTC'), `zh: the live pill carries the date ("${zh.live}")`);
// At 390 on a launch day the line shares its row with the launch chip (206 px). "+11 个月" with a space wrapped to a third
// line there and the glass grew over the card's back button; Chinese sets a number against its unit with no space.
check(zh.away === '2027年11月20日 22:04 UTC · +11个月', `zh: the phone's short line a year on is "2027年11月20日 22:04 UTC · +11个月", not "${zh.away}"`);

// Hebrew and Arabic.
for (const code of ['he', 'ar']) {
  const r = texts(code);
  check(r.lang === code, `${code}: the page did not take the language (${r.lang})`);
  for (const k of ['near', 'jan', 'far', 'live', 'away']) {
    check(readsInOrder(r[k]), `${code}, ${k}: a right-to-left letter sits in the pill's left-to-right run and reorders it: "${r[k]}"`);
    const top = ltrTopLevel(r[k]) || '';
    check(/^\d{2} +\d{2}:\d{2} UTC$/.test(top.replace(/ \d{4}(?= )/, '')), `${code}, ${k}: the run is day, month, [year,] time, UTC: "${top}"`);
  }
  check(/ 2027 22:04 UTC/.test(r.far), `${code}: a year on writes the year after the month: "${r.far}"`);
  check(RTL.test(r.day) && /^\d{2} ⁨[^⁩]+⁩$/u.test(r.day), `${code}: the tape's day isolates its month: "${r.day}"`);
}

// The eight others are as they were.
const SAME = {
  en: ['15 DEC 22:04 UTC', '20 NOV 2027 22:04 UTC', '15 Dec'],
  es: ['15 DIC 22:04 UTC', '20 NOV 2027 22:04 UTC', '15 dic'],
  fr: ['15 DÉC 22:04 UTC', '20 NOV 2027 22:04 UTC', '15 déc.'],
  de: ['15 DEZ 22:04 UTC', '20 NOV 2027 22:04 UTC', '15 Dez.'],
  pt: ['15 DEZ 22:04 UTC', '20 NOV 2027 22:04 UTC', '15 dez.'],
  ru: ['15 ДЕК 22:04 UTC', '20 НОЯБ 2027 22:04 UTC', '15 дек.'],
  uk: ['15 ГРУД 22:04 UTC', '20 ЛИСТ 2027 22:04 UTC', '15 груд.'],
  hi: ['15 दिस॰ 22:04 UTC', '20 नव॰ 2027 22:04 UTC', '15 दिस॰'],
};
for (const [code, [near, far, day]] of Object.entries(SAME)) {
  const r = texts(code);
  check(r.near === near && r.far === far && r.day === day, `${code}: changed: ${JSON.stringify([r.near, r.far, r.day])}, was ${JSON.stringify([near, far, day])}`);
}

if (problems.length) {
  console.error(problems.map((p) => '  - ' + p).join('\n'));
  console.error(`test_pill_date_locales: ${problems.length} problem(s)`);
  process.exit(1);
}
console.log('test_pill_date_locales: zh writes 12月15日, he and ar keep the date in order, the other eight are unchanged');
