// tests/test_moon_in_shadow.mjs -- a moon inside its planet's shadow says so on its card (ui/cardshadow.js, after public
// #1701, which draws Io in Jupiter's shadow dark).
//
//   1. WHEN: Io on 10 January 2027 at 02:45 UT is in Jupiter's shadow (tests/test_moon_shadows.mjs found the eclipse
//      01:35 to 03:55 on its gate); the card's "until" is the first moment its centre sees under half the Sun covered,
//      within that span, and three hours later it is in sunlight. Europa's and Ganymede's eclipses come and go too.
//   2. WHO: only a moon of another planet: not the Moon (the lunar eclipse is scene/earth.js's), not a planet, not the Sun.
//   3. THE CARD: ui/cards.js builds a hidden block for a moon and fills it from ui/cardshadow.js; the words are in English
//      and the ten other languages; none of it is in the first visit.
//
//   node tests/test_moon_in_shadow.mjs
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const imp = (p) => import(pathToFileURL(join(ROOT, p)).href);
const S = await imp('site/js/ui/cardshadow.js');
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };

const T = Date.UTC(2027, 0, 10, 2, 45);
const io = S.shadowAt('io', T);
check(io && io.parent === 'jupiter', 'Io at 02:45 UT on 10 January 2027: in Jupiter\'s shadow');
check(io && io.untilMs > Date.UTC(2027, 0, 10, 3, 20) && io.untilMs < Date.UTC(2027, 0, 10, 4, 0),
  `and out of it about 03:50 (${io && io.untilMs ? new Date(io.untilMs).toISOString().slice(11, 19) : '?'} UT)`);
check(io && S.coverAt('io', io.untilMs + 60e3) < S.IN_SHADOW && S.coverAt('io', io.untilMs - 60e3) >= S.IN_SHADOW, 'the end found to the minute');
check(S.shadowAt('io', Date.UTC(2027, 0, 10, 6, 0)) === null, 'three hours later, in sunlight');
check(S.coverAt('io', T) > 0.999, 'deep in the shadow, the whole Sun hidden');
let euro = 0;
for (let t = Date.UTC(2027, 0, 10); t < Date.UTC(2027, 0, 14); t += 20 * 60e3) if (S.shadowAt('europa', t)) { euro += 1; t += 4 * 3600e3; }
check(euro >= 1, `Europa goes into Jupiter's shadow within four days (${euro})`);
check(S.shadowAt('moon', T) === null && S.coverAt('moon', T) === null, 'the Moon: not this line\'s');
check(S.shadowAt('jupiter', T) === null && S.shadowAt('sun', T) === null && S.shadowAt('nothing', T) === null, 'a planet, the Sun, nothing: none');

// The card's line follows the clock (review of the first draft): shown in the shadow, its "in ..." rewritten as time
// runs, gone once Io is out, back when the clock goes back into the shadow; a moon that enters the shadow gets it.
{
  globalThis.document = globalThis.document || undefined;
  const make = () => ({ hidden: true, isConnected: true, kids: [], appendChild(n) { this.kids.push(n); } });
  const el = (tag, cls, text) => ({ tag, className: cls, textContent: text });
  let now = T;
  const ctx = { clock: { now: () => now } };
  const box = make();
  const f = S.fillShadow(box, { id: 'io', name: 'Io' }, ctx, el);
  f.stop();
  const line = box.kids[0];
  check(!box.hidden && /Jupiter/.test(line.textContent) && /Io/.test(line.textContent), `in the shadow, the line shows: "${line.textContent}"`);
  const first = line.textContent;
  now = T + 30 * 60e3; f.paint(now);
  check(!box.hidden && line.textContent !== first, 'half an hour on, its "in ..." is rewritten');
  now = io.untilMs + 60e3; f.paint(now);
  check(box.hidden, 'past the end, hidden');
  now = T; f.paint(now);
  check(!box.hidden, 'the clock taken back into the shadow: shown again');
  const box2 = make();
  now = Date.UTC(2027, 0, 10, 1, 0); // before Io went in (01:35 on the gate)
  const g = S.fillShadow(box2, { id: 'io', name: 'Io' }, ctx, el);
  g.stop();
  check(box2.hidden, 'before the eclipse, nothing');
  now = T; g.paint(now);
  check(!box2.hidden, 'and once the clock runs into it, the line comes');
}

const C = readFileSync(join(ROOT, 'site/js/ui/cards.js'), 'utf8');
check(/const shade = moonShadowBlock\(record, ctx, why\);/.test(C) && /import\('\.\/cardshadow\.js'\)/.test(C), 'the card builds the block and fetches ui/cardshadow.js for it');
check(/parent === 'sun' \|\| parent === 'earth'\) return null;/.test(C), 'only for a moon of another planet');
check(/time: timeText\.hhmm\(s\.untilMs\)/.test(readFileSync(join(ROOT, 'site/js/ui/cardshadow.js'), 'utf8')), 'the time as hours and minutes (a card is not a stopwatch)');
const en = await imp('site/js/copy/en.shadow.js'); void en;
const { COPY } = await imp('site/js/copy/en.js');
check(COPY.inShadow && /\{planet\}/.test(COPY.inShadow.line) && /\{time\}/.test(COPY.inShadow.line) && /\{name\}/.test(COPY.inShadow.lineLong), 'English has both lines');
for (const lang of ['ru', 'uk', 'de', 'fr', 'es', 'pt', 'zh', 'hi', 'he', 'ar']) {
  const src = readFileSync(join(ROOT, `site/js/copy/${lang}.js`), 'utf8');
  const at = src.search(/\n {2}"?inShadow"?: \{/);
  check(at > 0, `${lang}: has the line`);
  const block = src.slice(at, src.indexOf('\n  }', at));
  for (const k of ['line', 'lineLong']) check(new RegExp(`"?${k}"?: "[^"]*\\{planet\\}[^"]*"`).test(block), `${lang}: inShadow.${k} names the planet`);
  check(/\{time\}/.test(block) && /\{when\}/.test(block), `${lang}: the time and how long`);
}

if (problems.length) { console.error(problems.map((p) => `FAIL ${p}`).join('\n')); process.exit(1); }
console.log(`moon in shadow ok: Io in Jupiter's shadow on 10 January 2027 until ${new Date(io.untilMs).toISOString().slice(11, 16)} UT, said on its card in eleven languages; the Moon, planets and the Sun left alone`);
