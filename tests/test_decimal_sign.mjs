// tests/test_decimal_sign.mjs -- a number the map writes for a reader uses the language's decimal sign.
//
// The Russian "star of your year" panel said "0.2 световых лет" (accuracy review, 12 Dec 2026): Russian writes 0,2. The
// languages say their sign in RULES.decimal (fr, de, pt, ru, uk: a comma) and copy/en.js fmt.num / fmt.tidy write it; the
// panel, the card's colour line, the headset's frame time, the sky view's field width, the magnitudes of Tonight's best
// and an exoplanet face's figures wrote `toFixed` straight into the text, which is always a point. This holds:
//   1. each language's RULES.decimal is the decimal sign of its own locale (Intl, copy/lang.js `locale`), with one named
//      exception: Spanish keeps the point by choice (es.js header: one Spanish for everyone; the RAE's Ortografía of 2010
//      recommends the point);
//   2. fmt.num and fmt.tidy write the language's sign, with the real minus;
//   3. no line of the app hands `toFixed(...)` to `t(...)`, the function that fills a sentence, and the six places that
//      did now ask fmt.
//
//   node tests/test_decimal_sign.mjs
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, relative } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const JS = join(ROOT, 'site/js');
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };

// 1. each language's sign is its locale's
const { LANGUAGES } = await import(join(JS, 'copy/lang.js'));
const KEEPS_POINT = { es: "one Spanish for everyone, the point the RAE's Ortografía (2010) recommends: es.js header" };
for (const [code, entry] of Object.entries(LANGUAGES)) {
  if (code === 'en') continue;
  const src = readFileSync(join(JS, 'copy', `${code}.js`), 'utf8');
  const rules = src.match(/export const RULES = \{([\s\S]*?)\n\};/);
  const said = rules && rules[1].match(/\n\s*decimal: '([^']*)'/);
  const sign = said ? said[1] : '.';
  const locale = new Intl.NumberFormat(entry.locale).formatToParts(1.5).find((p) => p.type === 'decimal').value;
  if (KEEPS_POINT[code]) check(sign === '.', `${code} keeps the point (${KEEPS_POINT[code]})`);
  else check(sign === locale, `${code}: RULES.decimal is ${JSON.stringify(sign)} but ${entry.locale} writes ${JSON.stringify(locale)}`);
}

// 2. fmt writes it
const { fmt, RULES } = await import(join(JS, 'copy/en.js'));
check(fmt.num(0.2, 1) === '0.2' && fmt.tidy(0.92, 2) === '0.92', 'English writes a point');
RULES.decimal = ',';
check(fmt.num(0.2, 1) === '0,2', `with a comma language's rules, 0.2 is 0,2 (${fmt.num(0.2, 1)})`);
check(fmt.num(-3.14, 1) === '−3,1', `a magnitude keeps the real minus (${fmt.num(-3.14, 1)})`);
check(fmt.tidy(0.92, 2) === '0,92' && fmt.tidy(0.9, 2) === '0,9', `tidy drops a trailing zero and writes the comma (${fmt.tidy(0.9, 2)})`);
delete RULES.decimal;

// 3. no toFixed into a sentence
const files = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) { if (name !== 'vendor') walk(p); } else if (name.endsWith('.js')) files.push(p);
  }
};
walk(JS);
for (const p of files) {
  readFileSync(p, 'utf8').split('\n').forEach((line, i) => {
    if (/^\s*(\/\/|\*)/.test(line)) return;
    if (/\bt\([^;]*\.toFixed\(/.test(line)) check(false, `${relative(ROOT, p)}:${i + 1} fills a sentence with toFixed (always a point): use fmt.num`);
  });
}
const has = (file, needle) => readFileSync(join(JS, file), 'utf8').includes(needle);
check(has('ui/yourstar.js', 'fmt.num(v, 1)'), 'the star of your year writes its light years with fmt');
check(has('ui/cards.js', 'bv: fmt.num(L.bv, 2), vr: fmt.num(L.vr, 2), albedo: fmt.tidy(L.albedo, 3)'), "a card's colour line writes its indices with fmt");
check(has('sky/tonightbest.js', 'return fmt.num(v, 1);'), "Tonight's best writes magnitudes with fmt");
check(has('scene/exoface.js', 'return fmt.tidy(x, 2);'), "an exoplanet face's figures use fmt");

if (problems.length) {
  console.error(`FAIL test_decimal_sign (${problems.length}):\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log(`ok: every language's decimal sign is its locale's (Spanish keeps the point by choice), fmt writes it, and no sentence is filled with toFixed (${files.length} files read)`);
