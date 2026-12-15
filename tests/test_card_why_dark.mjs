// tests/test_card_why_dark.mjs -- a dark scene says why at the top of its card (ui/cards.js `why`, filled by
// ui/cardnight.js and ui/cardshadow.js).
//
// A landing site on the Moon at night and a moon in its planet's shadow are drawn near-black. Their cards said why, in
// a note further down: on a phone, below the fold. Held here:
//   1. THE SLOT: one short line, hidden, right under the card's three numbers, passed to both blocks.
//   2. NIGHT: Apollo 11 at night on 12 Dec 2026 21:12 UTC: the line says it is night there and when the Sun rises; a
//      site in daylight leaves it hidden.
//   3. SHADOW: Io in Jupiter's shadow on 10 Jan 2027 02:45 UTC: the line names Jupiter and the time it ends; it goes
//      when Io is out, and comes back when the clock is taken back into the shadow.
//   4. THE WORDS: short and shortUnknown, short and shortLong, in English and the ten languages, with their fields.
//
//   node tests/test_card_why_dark.mjs
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const imp = (p) => import(pathToFileURL(join(ROOT, p)).href);
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };
const make = () => ({ hidden: true, isConnected: true, kids: [], textContent: '', appendChild(n) { this.kids.push(n); } });
const el = (tag, cls, text) => ({ tag, className: cls, textContent: text, setAttribute() {}, addEventListener() {} });

// 1. The slot.
const C = readFileSync(join(ROOT, 'site/js/ui/cards.js'), 'utf8');
const hero = C.indexOf('if (heroes.length && !pathBegins) body.appendChild(heroBlock(heroes));');
const slot = C.indexOf("const why = el('p', 'sr-card__sentence sr-card__dark');");
check(hero > 0 && slot > hero && slot - hero < 800, 'the line sits right under the three numbers');
check(/why\.hidden = true;\s*\n\s*body\.appendChild\(why\);/.test(C), 'hidden until a block has something to say');
check(/nightBlock\(record, ctx, why\)/.test(C) && /moonShadowBlock\(record, ctx, why\)/.test(C), 'passed to the night and the shadow blocks');
check(/fillNight\(box, \{ world: 'moon', latDeg: lat, lonDeg: lon \}, ctx, tNow, el, why\)/.test(C) && /fillShadow\(box, record, ctx, el, why\)/.test(C), 'and on to their fills');

// 2. Night.
await imp('site/js/copy/en.night.js');
await imp('site/js/copy/en.shadow.js');
const { COPY } = await imp('site/js/copy/en.js');
const CN = await imp('site/js/ui/cardnight.js');
const T0 = Date.parse('2026-12-12T21:12:44Z');
{
  const box = make(), why = make();
  const s = await CN.fillNight(box, { world: 'moon', latDeg: 0.67416, lonDeg: 23.47314 }, {}, T0, el, why);
  check(s && !why.hidden && /^Night at this site: the Sun rises in /.test(why.textContent), `Apollo 11 at night: "${why.textContent}"`);
  const day = make(), why2 = make();
  await CN.fillNight(day, { world: 'moon', latDeg: -45.4561, lonDeg: 177.5885 }, {}, T0, el, why2);
  check(why2.hidden && !why2.textContent, "Chang'e 4 in daylight: no line");
  const box3 = make();
  check((await CN.fillNight(box3, { world: 'moon', latDeg: 0.67416, lonDeg: 23.47314 }, {}, T0, el)) !== null, 'and the block still fills with no line to fill');
}

// 3. Shadow.
const S = await imp('site/js/ui/cardshadow.js');
{
  const T = Date.UTC(2027, 0, 10, 2, 45);
  let now = T;
  const ctx = { clock: { now: () => now } };
  const box = make(), why = make();
  const f = S.fillShadow(box, { id: 'io', name: 'Io' }, ctx, el, why);
  f.stop();
  check(!why.hidden && /^Dark: in Jupiter’s shadow until \d{1,2}:\d{2}/.test(why.textContent), `Io in the shadow: "${why.textContent}"`);
  const io = S.shadowAt('io', T);
  now = io.untilMs + 60e3; f.paint(now);
  check(why.hidden && box.hidden, 'Io out of the shadow: the line goes with the note');
  now = T; f.paint(now);
  check(!why.hidden, 'the clock taken back into the shadow: the line is back');
  const box2 = make(), why2 = make();
  now = Date.UTC(2027, 0, 10, 1, 0);
  S.fillShadow(box2, { id: 'io', name: 'Io' }, ctx, el, why2).stop();
  check(why2.hidden, 'before the eclipse, no line');
}

// 4. The words.
check(/\{when\}/.test(COPY.night.short) && COPY.night.shortUnknown && !/\{/.test(COPY.night.shortUnknown), 'English night: short with {when}, and one without');
check(/\{planet\}/.test(COPY.inShadow.short) && /\{time\}/.test(COPY.inShadow.short) && /\{planet\}/.test(COPY.inShadow.shortLong), 'English shadow: short with {planet} and {time}, shortLong with {planet}');
for (const k of ['short', 'shortUnknown']) check(COPY.night[k].length <= 60, `night.${k} is a short line (${COPY.night[k].length} characters)`);
for (const k of ['short', 'shortLong']) check(COPY.inShadow[k].length <= 60, `inShadow.${k} is a short line (${COPY.inShadow[k].length} characters)`);
for (const lang of ['ru', 'uk', 'de', 'fr', 'es', 'pt', 'zh', 'hi', 'he', 'ar']) {
  const src = readFileSync(join(ROOT, `site/js/copy/${lang}.js`), 'utf8');
  const block = (name) => { const at = src.search(new RegExp(`\\n {2}"?${name}"?: \\{`)); return at > 0 ? src.slice(at, src.indexOf('\n  }', at)) : ''; };
  const night = block('night'), shade = block('inShadow');
  const val = (b, k) => (b.match(new RegExp(`\\n {4}"?${k}"?: "([^"]*)"`)) || [])[1];
  check(/\{when\}/.test(val(night, 'short') || ''), `${lang}: night.short with {when}`);
  check(val(night, 'shortUnknown') && !/\{/.test(val(night, 'shortUnknown')), `${lang}: night.shortUnknown`);
  check(/\{planet\}/.test(val(shade, 'short') || '') && /\{time\}/.test(val(shade, 'short') || ''), `${lang}: inShadow.short with {planet} and {time}`);
  check(/\{planet\}/.test(val(shade, 'shortLong') || ''), `${lang}: inShadow.shortLong with {planet}`);
}

if (problems.length) { console.error(problems.map((p) => `FAIL ${p}`).join('\n')); process.exit(1); }
console.log('card why dark ok: a site at night and a moon in shadow say why in one line under the card\'s numbers, in eleven languages');
