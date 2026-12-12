// tests/test_copy_polite.mjs -- Russian and Ukrainian speak to the visitor one way: вы / ви.
//
// The site addresses the visitor with the polite plural, as the rest of the two catalogues do ("Нажмите",
// "Виберіть"). On 12 Dec 2026 the accuracy review found the "star of your year" panel, the launches and eclipse
// pages and the exoplanet charts saying ты / ти ("Выбери день", "Спробуй пізніше") beside it: 37 Russian strings and
// 38 Ukrainian ones were moved to вы / ви. This holds them there: no informal pronoun and none of the informal
// imperatives that were found, in any string of site/js/copy/ru.js or uk.js.
//
// One key is allowed the informal form: `yourStarWords`, the words the search matches. A visitor may type
// "звезда твоего года", so it keeps that phrase beside the polite one.
//
//   node tests/test_copy_polite.mjs
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const ALLOWED_KEYS = new Set(['yourStarWords']);

const RU_LETTER = 'А-Яа-яЁё';
const UK_LETTER = "А-Яа-яІіЇїЄєҐґ'’";
const word = (letters, words) => new RegExp(`(?<![${letters}])(${words.join('|')})(?![${letters}])`, 'i');

const RULES = {
  ru: word(RU_LETTER, [
    'ты', 'тебя', 'тебе', 'тобой', 'твой', 'твоя', 'твоё', 'твое', 'твои', 'твоего', 'твоей', 'твоих', 'твоим', 'твоему', 'твою',
    'выбери', 'нажми', 'введи', 'попробуй', 'наведи', 'пользуйся', 'двигай', 'смотри', 'снимай', 'поставь', 'скачай',
    'подлетаешь', 'видишь', 'вводишь', 'поделишься',
  ]),
  uk: word(UK_LETTER, [
    'ти', 'тебе', 'тобі', 'тобою', 'твій', 'твоя', 'твоє', 'твої', 'твого', 'твоєї', 'твоїх', 'твоїм', 'твоєму', 'твою',
    'обери', 'вибери', 'натисни', 'введи', 'спробуй', 'наведи', 'користуйся', 'пересувай', 'дивися', 'знімай', 'постав',
    'завантаж', 'торкнися', 'знайди', 'підлітаєш', 'бачиш', 'вводиш', 'поділишся',
  ]),
};

const problems = [];
for (const [lang, rule] of Object.entries(RULES)) {
  const lines = readFileSync(join(ROOT, 'site/js/copy', `${lang}.js`), 'utf8').split('\n');
  lines.forEach((line, i) => {
    const code = line.trimStart();
    if (code.startsWith('//')) return;
    const key = code.match(/^"?([A-Za-z0-9_.]+)"?\s*[:=]/)?.[1]?.split('.').pop();
    if (key && ALLOWED_KEYS.has(key)) return;
    // only the words inside string literals, not code
    for (const m of line.matchAll(/"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'/g)) {
      const text = m[1] ?? m[2] ?? '';
      const hit = text.match(rule);
      if (hit) problems.push(`${lang}.js:${i + 1}: "${hit[0]}" in ${text.slice(0, 90)}`);
    }
  });
}

if (problems.length) {
  console.error(`FAIL: the informal form in the Russian or Ukrainian copy (${problems.length}); the site says вы / ви:`);
  for (const p of problems) console.error('  ' + p);
  process.exit(1);
}
console.log('ok: site/js/copy/ru.js and uk.js address the visitor as вы / ви throughout');
