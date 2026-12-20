// tests/test_pill_date_locales.mjs -- the time pill's date reads right in Chinese, Hebrew and Arabic (#1731).
//
// 2026-12-15, found in #1730's pictures. Chinese: pillUtc set "{day} {month}" from Intl's parts, and a Chinese month
// part is the number alone ("12"; the 月 and 日 are literals), so the pill read "15 12 22:04 UTC". Hebrew and Arabic:
// the date sat in a left-to-right isolate (the `when` template, U+2066 ... U+2069), the right-to-left month took the year
// and the time after it into its own run, and they were drawn reversed ("21 12:12 2027 נוב׳"). Put in order left to
// right, it was still wrong for its reader, who goes right to left and met the year before the day.
//
// NOW. Chinese takes Intl's own whole date (copy/en.js pillDate): "12月15日". In he and ar the date ("21 נוב׳ 2027",
// "21 نوفمبر 2027") is a right-to-left isolate (U+2067), and the `when` template is
// a right-to-left isolate with the time a left-to-right one inside it: drawn, the day is at the right edge, then the
// month, then the year, then "22:04 UTC", each number left to right inside itself.
//
// HOW. This test holds the strings and their isolates: every right-to-left letter's innermost isolate is right to left,
// and the time's is left to right. Where the glyphs are drawn is measured in Chrome by the probe
// tests/probes/look/timechip.js (Range.getClientRects: the day to the right of the month, the month to the right of
// the year, the year to the right of the time), at 390 and 1440; its numbers are in the PR.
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
      on: tp.shortOff(${FAR - A}),
      back: tp.shortOff(${-3 * 86400e3}),
    }));`;
  return JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', body], { encoding: 'utf8' }).trim().split('\n').pop());
}

const RTL = /[֐-ࣿיִ-﷿ﹰ-﻿]/u;
const LRI = '⁦';
const RLI = '⁧';
const PDI = '⁩';

/** Each character with the direction of its innermost isolate ('ltr', 'rtl', or '' outside any); null if unbalanced. */
function isolated(text) {
  const stack = [];
  const out = [];
  for (const ch of String(text)) {
    if (ch === LRI) stack.push('ltr');
    else if (ch === RLI) stack.push('rtl');
    else if (ch === '⁨') stack.push('fsi');
    else if (ch === PDI) { if (!stack.length) return null; stack.pop(); }
    else out.push([ch, stack.length ? stack[stack.length - 1] : '']);
  }
  return stack.length ? null : out;
}
/** A right-to-left letter only inside a right-to-left isolate; the time inside a left-to-right one; the whole a right-to-left isolate. */
function rtlReadout(text) {
  const s = String(text);
  const chars = isolated(s);
  if (!chars || !s.startsWith(RLI)) return false;
  if (chars.some(([ch, dir]) => RTL.test(ch) && dir !== 'rtl')) return false;
  const m = /\d{2}:\d{2}/.exec(chars.map(([ch]) => ch).join(''));
  if (!m) return false;
  return chars.slice(m.index, m.index + 5).every(([, dir]) => dir === 'ltr');
}

// The rule can fail: the pill's Hebrew date before #1731, and the left-to-right fix first proposed for it.
check(!rtlReadout(LRI + '15 דצמ׳ 22:04 UTC' + PDI), 'the rule passes the reversed Hebrew date of #1731: it measures nothing');
check(!rtlReadout(LRI + '15 ⁨דצמ׳' + PDI + ' 22:04 UTC' + PDI), 'the rule passes the date laid left to right');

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
const RTL_FORMS = {
  he: { near: `${RLI}${RLI}15 דצמ׳${PDI} ${LRI}22:04 UTC${PDI}${PDI}`, far: `${RLI}${RLI}20 נוב׳ 2027${PDI} ${LRI}22:04 UTC${PDI}${PDI}`, day: `${RLI}15 דצמ׳${PDI}` },
  ar: { near: `${RLI}${RLI}15 ديسمبر${PDI} ${LRI}22:04 UTC${PDI}${PDI}`, far: `${RLI}${RLI}20 نوفمبر 2027${PDI} ${LRI}22:04 UTC${PDI}${PDI}`, day: `${RLI}15 ديسمبر${PDI}` },
};
for (const [code, want] of Object.entries(RTL_FORMS)) {
  const r = texts(code);
  check(r.lang === code, `${code}: the page did not take the language (${r.lang})`);
  for (const k of ['near', 'far', 'day']) check(r[k] === want[k], `${code}, ${k}: ${JSON.stringify(r[k])}, not ${JSON.stringify(want[k])}`);
  check(/^\D*05 \S+ 03:04/.test(r.jan.replace(/[\u2066-\u2069]/gu, '')), `${code}: a one-digit day is two digits, as in the other languages ("${r.jan}")`);
  for (const k of ['near', 'jan', 'far']) check(rtlReadout(r[k]), `${code}, ${k}: not a right-to-left date with the time left to right: ${JSON.stringify(r[k])}`);
  // The readout's words put the rest of the line after it, to its left: the date first for the reader.
  check(r.live.includes(r.near) && r.away.startsWith(r.far), `${code}: the live pill and the short line carry the readout whole`);
}

// The short line's signed distance in he and ar (left open in #1732): "+11 חוד׳" was drawn "11+ חוד׳", the sign at the
// number's right, because a leading sign in a right-to-left run takes the run's direction. The signed number is now a
// left-to-right isolate, the unit after it outside: drawn, the sign is left of the digits and the unit left of the
// number, read after it. The minus is U+2212, as in the other languages. tests/probes/look/timechip.js measures it.
/** The sign and the digits together in a left-to-right isolate, and the unit's letters outside it. */
function signedLtr(text) {
  const chars = isolated(text);
  if (!chars) return false;
  const s = chars.map(([ch]) => ch).join('');
  const m = /^([+\u2212])(\d+) /u.exec(s);
  return !!m && chars.slice(0, m[0].length - 1).every(([, dir]) => dir === 'ltr') && chars.slice(m[0].length).every(([ch, dir]) => !RTL.test(ch) || dir === '');
}
check(!signedLtr('+11 חוד׳') && !signedLtr('−3 ימ׳'), 'the rule passes the short forms of #1730: it measures nothing');
check(!signedLtr(`${LRI}+11 חוד׳${PDI}`), 'the rule passes the unit inside the left-to-right isolate (drawn "+11" with the unit on its right)');
const SIGNED = {
  he: { on: `${LRI}+11${PDI} חוד׳`, back: `${LRI}\u22123${PDI} ימ׳` },
  ar: { on: `${LRI}+11${PDI} شهر`, back: `${LRI}\u22123${PDI} يوم` },
};
for (const [code, want] of Object.entries(SIGNED)) {
  const r = texts(code);
  for (const k of ['on', 'back']) {
    check(r[k] === want[k], `${code}, ${k}: the short distance is ${JSON.stringify(want[k])}, not ${JSON.stringify(r[k])}`);
    check(signedLtr(r[k]), `${code}, ${k}: the sign and the number are not one left-to-right isolate: ${JSON.stringify(r[k])}`);
  }
  check(r.away === `${r.far} · ${want.on}`, `${code}: the phone's line a year on is the readout, then the signed distance: ${JSON.stringify(r.away)}`);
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
// And their short distances, a year on and three days back, as #1730 made them (zh above).
const SAME_SHORT = {
  en: ['+11 mo', '\u22123 d'], es: ['+11 meses', '\u22123 d'], fr: ['+11 mois', '\u22123 j'], de: ['+11 Mon.', '\u22123 Tg.'],
  pt: ['+11 meses', '\u22123 d'], ru: ['+11 мес.', '\u22123 дн.'], uk: ['+11 міс.', '\u22123 дн.'], hi: ['+11 महीने', '\u22123 दिन'],
  zh: ['+11个月', '\u22123天'],
};
for (const [code, [near, far, day]] of Object.entries(SAME)) {
  const r = texts(code);
  check(r.near === near && r.far === far && r.day === day, `${code}: changed: ${JSON.stringify([r.near, r.far, r.day])}, was ${JSON.stringify([near, far, day])}`);
  check(r.on === SAME_SHORT[code][0] && r.back === SAME_SHORT[code][1], `${code}: the short distance changed: ${JSON.stringify([r.on, r.back])}, was ${JSON.stringify(SAME_SHORT[code])}`);
}
check(zh.on === SAME_SHORT.zh[0] && zh.back === SAME_SHORT.zh[1], `zh: the short distance changed: ${JSON.stringify([zh.on, zh.back])}`);

if (problems.length) {
  console.error(problems.map((p) => '  - ' + p).join('\n'));
  console.error(`test_pill_date_locales: ${problems.length} problem(s)`);
  process.exit(1);
}
console.log('test_pill_date_locales: zh writes 12月15日, he and ar read right to left with the time and the signed distance left to right, the other eight are unchanged');
