// tests/test_eventcompare.mjs -- "Compare dates" in the Earth events pane (ui/eventcompare.js; forge #563).
//
//   node tests/test_eventcompare.mjs
//
// WHAT IS HELD.
//   1. THE DAYS (data/gibs.js compareDays): the day before NASA's first report and the newest whole day, both inside the
//      layer's range, the first always before the second; an event older than the layer opens on the layer's first day
//      and says so; a typed day is held inside the range.
//   2. THE ADDRESS (data/gibs.js placeBox, placeUrl): the box round the place, kept inside the map near a pole or the date
//      line, and the exact WMS GetMap URL with the day as TIME.
//   3. THE PANEL: two date fields with the range, the map's one slider (ui/swipe.js, the deep-sky card's too) with a name and
//      a value in words, the second day laid over the first by the slider's share, each side dated and credited, the black
//      blank said in words, a changed day asked again, closing revokes the pictures; nothing kept, no address key.
//   4. THE LOADING: the pane fetches it with import() on the first press; nothing of it is in the boot graph.
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const JS = join(ROOT, 'site/js');
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };
const eq = (got, want, what) => check(Object.is(got, want) || JSON.stringify(got) === JSON.stringify(want), `${what}: got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`);

const G = await import(join(JS, 'data/gibs.js'));
const NOW = Date.parse('2026-12-03T10:00:00Z');

// --- 1. the days ------------------------------------------------------------------------------------------------------
eq(G.latestDay(NOW), '2026-12-02', 'the newest whole day is yesterday, UTC');
eq(G.latestDay(Date.parse('2026-12-03T00:00:00Z')), '2026-12-02', 'at midnight UTC too');
eq(G.compareDays(Date.parse('2026-11-20T14:00:00Z'), NOW), { before: '2026-11-19', after: '2026-12-02', min: '2018-01-05', max: '2026-12-02', early: false }, 'a fire first reported on 20 November: the 19th against yesterday');
eq(G.compareDays(Date.parse('2026-11-20T00:00:00Z'), NOW).before, '2026-11-19', 'a report at midnight is still that day');
eq(G.compareDays(Date.parse('2026-12-02T14:00:00Z'), NOW).before, '2026-12-01', 'first reported yesterday: the day before it');
eq(G.compareDays(Date.parse('2026-12-03T01:00:00Z'), NOW), { before: '2026-12-01', after: '2026-12-02', min: '2018-01-05', max: '2026-12-02', early: false }, 'first reported today: the first day is still before the second');
eq(G.compareDays(Date.parse('2010-08-01T00:00:00Z'), NOW), { before: '2018-01-05', after: '2026-12-02', min: '2018-01-05', max: '2026-12-02', early: true }, 'older than the layer: its first day, and the panel is told');
eq(G.compareDays(NaN, NOW).before, '2026-12-01', 'no first report: the day before the newest');
eq(G.clampDay('2017-05-01', '2018-01-05', '2026-12-02'), '2018-01-05', 'a typed day before the layer is its first');
eq(G.clampDay('2030-01-01', '2018-01-05', '2026-12-02'), '2026-12-02', 'a day after the newest is the newest');
eq(G.clampDay('', '2018-01-05', '2026-12-02', '2026-11-19'), '2026-11-19', 'an emptied field keeps the day it had');
eq(G.clampDay('2024-02-29', '2018-01-05', '2026-12-02'), '2024-02-29', 'a day inside is kept');
eq(G.TRUE_COLOUR.layer, 'VIIRS_NOAA20_CorrectedReflectance_TrueColor', 'the layer is VIIRS on NOAA-20, true colour');

// --- 2. the box and the address -----------------------------------------------------------------------------------------
const box = G.placeBox(34, -120);
eq([box.south, box.north], [32, 36], 'two degrees of latitude either side');
check(Math.abs((box.east - box.west) * Math.cos(34 * Math.PI / 180) - 4) < 1e-3, 'and as wide on the ground as it is tall');
eq([box.x, box.y], [0.5, 0.5], 'the place in the middle');
eq(G.placeUrl(box, '2026-12-02'), 'https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=VIIRS_NOAA20_CorrectedReflectance_TrueColor&STYLES=&CRS=EPSG:4326&BBOX=32,-122.4124,36,-117.5876&WIDTH=512&HEIGHT=512&FORMAT=image/jpeg&TIME=2026-12-02', 'the GetMap URL: lat,lon box order of WMS 1.3.0, a square JPEG, the day as TIME');
const pole = G.placeBox(89.5, 179.5);
check(pole.north <= 90 && pole.east <= 180 && pole.west >= -180 && pole.south >= -90, 'near a pole and the date line the box stays on the map');
check(pole.x > 0.5 && pole.x <= 1 && pole.y >= 0 && pole.y < 0.5, 'and the place is off its middle, where it really is');
const wide = G.placeBox(-80, 10);
check(wide.east - wide.west <= 60, 'near a pole the box is at most 60 degrees wide');
eq(G.placeKm(), 445, 'about 445 km across');
check(G.PLACE_BLANK_BYTES > 1820 && G.PLACE_BLANK_BYTES < 13859, 'the blank threshold sits between the measured blank and the smallest real picture');

// --- 3. the panel --------------------------------------------------------------------------------------------------------
const { install, fire, walk } = await import('./helpers/fakedom.mjs');
const document = install();
const { COPY, timeText } = await import(join(JS, 'copy/en.js'));
await import(join(JS, 'copy/en.ops.js'));
const C = COPY.ops.events.compare;
const EC = await import(join(JS, 'ui/eventcompare.js'));
const asked = [];
const revoked = [];
const realRevoke = URL.revokeObjectURL;
URL.revokeObjectURL = (u) => { revoked.push(u); };
const fetchImpl = (url, init) => {
  asked.push({ url, init });
  const day = /TIME=(\d{4}-\d{2}-\d{2})/.exec(url)[1];
  const bytes = day === '2026-11-01' ? 1820 : 70000; // 1 November: GIBS's black blank
  return Promise.resolve({ ok: true, blob: () => Promise.resolve(new Blob([new Uint8Array(bytes)], { type: 'image/jpeg' })) });
};
const record = { id: 'event-eonet-1', name: 'Rush Fire, California', meta: { kind: 'wildfire', latDeg: 34, lonDeg: -120, firstMs: Date.parse('2026-11-20T14:00:00Z') } };
const host = document.createElement('div');
let closed = 0;
const m = EC.mountEventCompare(host, record, { nowMs: NOW, fetchImpl, onClose: () => { closed += 1; } });
await m.ready;
const words = (day) => timeText.utcDate(Date.parse(`${day}T00:00:00Z`));
const inputs = host.querySelectorAll('input');
const dates = inputs.filter((i) => i.attrs.type === 'date');
eq(dates.length, 2, 'two date fields');
eq(dates.map((d) => d.value), ['2026-11-19', '2026-12-02'], 'opened on the day before the first report and the newest whole day');
check(dates.every((d) => d.attrs.min === '2018-01-05' && d.attrs.max === '2026-12-02'), 'each held to the layer\'s range');
check(dates.every((d) => d.parentNode.classList.contains('ui-field')), 'in the shared field');
const range = inputs.find((i) => i.attrs.type === 'range');
check(!!range && range.classList.contains('ui-range') && range.classList.contains('sr-photocmp__field'), 'the slider is the map\'s one compare slider (ui/swipe.js)');
eq(range.attrs['aria-label'], C.swipe, 'it has a name');
eq(range.value, '50', 'it opens halfway');
eq(range.attrs['aria-valuetext'], `${words('2026-11-19')} over 50% of the picture`, 'and says in words where it stands');
eq(host.querySelector('.sr-photocmp__ends').textContent, `${words('2026-11-19')}${words('2026-12-02')}`, 'its two ends are the two days');
eq(asked.length, 2, 'two pictures asked for');
check(asked.every((a) => a.url.startsWith(G.WMS_BASE) && a.init.credentials === 'omit'), 'of GIBS, with no cookies');
eq(asked.map((a) => /TIME=([^&]+)/.exec(a.url)[1]).sort(), ['2026-11-19', '2026-12-02'], 'one for each day');
const first = host.querySelector('.sr-evcmp__side--first');
eq(first.style.clipPath, 'inset(0 50% 0 0)', 'the FIRST day is the left half, as the fields read (lead review of #1529)');
const pic = host.querySelector('.sr-evcmp__pic');
check(pic.children.indexOf(first) > pic.children.indexOf(host.querySelector('.sr-evcmp__side--second')), 'laid over the second');
range.value = '80'; fire(range, 'input');
eq(first.style.clipPath, 'inset(0 20% 0 0)', 'and reaches to the slider\'s thumb');
eq(host.querySelector('.sr-evcmp__line').style.left, '80%', 'with the line where the days meet');
range.value = '0'; fire(range, 'input');
eq(range.attrs['aria-valuetext'], `Only ${words('2026-12-02')}`, 'thumb at the left: the line is at the left edge, only the second day');
range.value = '100'; fire(range, 'input');
eq(range.attrs['aria-valuetext'], `Only ${words('2026-11-19')}`, 'thumb at the right: only the first');
const caps = host.querySelectorAll('.sr-evcmp__cap').map((c) => c.textContent);
eq(caps, [`Left of the line: ${words('2026-11-19')}, ${C.credit}`, `Right of the line: ${words('2026-12-02')}, ${C.credit}`], 'each side dated and credited in words, the first day left');
eq(host.querySelector('.sr-evcmp__tag--left').textContent, words('2026-11-19'), 'and dated on the picture, the first day at the left');
eq(host.querySelector('.sr-evcmp__tag--right').textContent, words('2026-12-02'), 'the second at the right');
check(C.credit.includes('NASA GIBS') && C.credit.includes('VIIRS'), 'the credit names GIBS and the instrument');
check(host.textContent.includes(C.honest) && /clouds are real/.test(C.honest), 'the honest line: the clouds are real');
check(host.textContent.includes(C.defaults) && !host.textContent.includes(C.early), 'it says which days it opened on');
check(host.querySelectorAll('img').every((i) => i.hidden === false && /^blob:/.test(i.src)), 'both pictures drawn');
const ring = host.querySelector('.sr-evcmp__ring');
eq([ring.style.left, ring.style.top], ['50.00%', '50.00%'], 'the ring on the place');
// a day changed: asked again, the blank said in words, never drawn
dates[0].value = '2026-11-01'; fire(dates[0], 'change');
await new Promise((r) => setTimeout(r, 0)); await new Promise((r) => setTimeout(r, 0));
eq(asked.length, 4, 'a changed day asks again');
eq(m.days(), { first: '2026-11-01', second: '2026-12-02' }, 'the panel holds the new day');
const imgA = host.querySelector('.sr-evcmp__side--first').querySelector('img');
check(imgA.hidden === true, 'the blank is not drawn');
eq(host.querySelector('.sr-evcmp__side--first').querySelector('.sr-evcmp__said').textContent, `NASA has no photograph of this place on ${words('2026-11-01')}.`, 'it is said in words');
dates[1].value = '2031-01-01'; fire(dates[1], 'change');
eq(dates[1].value, '2026-12-02', 'a day past the newest is put back');
eq(asked.length, 4, 'and nothing is asked again for the same day');
// a failed answer
const host2 = document.createElement('div');
const m2 = EC.mountEventCompare(host2, record, { nowMs: NOW, fetchImpl: () => Promise.reject(new Error('offline')) });
await m2.ready;
check(host2.querySelectorAll('.sr-evcmp__said').every((s) => /did not answer/.test(s.textContent)), 'a failed fetch is said, per day');
// an event older than the layer
const host3 = document.createElement('div');
await EC.mountEventCompare(host3, { ...record, meta: { ...record.meta, firstMs: Date.parse('2012-01-01') } }, { nowMs: NOW, fetchImpl }).ready;
check(host3.textContent.includes(C.early), 'an event older than the photographs says why its first day is the layer\'s');
// closing
const close = host.querySelector('.ui-close');
check(!!close && close.attrs['aria-label'] === C.close && close.title === C.close, 'the close is the shared one, named');
fire(close, 'click');
eq(host.children.length, 0, 'closing takes the panel away');
eq(closed, 1, 'and tells the pane');
check(revoked.length >= 2 && revoked.every((u) => /^blob:/.test(u)), 'and lets the pictures go');
URL.revokeObjectURL = realRevoke;

// the words: every key in English, chrome short, no exclamation marks
for (const [k, v] of Object.entries(C)) check(typeof v === 'string' && v && !/!/.test(v), `compare.${k} is words without an exclamation mark`);
for (const k of ['open', 'title', 'first', 'second', 'left', 'right', 'swipe', 'close']) check(C[k].length <= 60, `compare.${k} is a line of chrome of 60 characters or fewer`);
// in all eleven languages, with the same placeholders
for (const lang of ['es', 'fr', 'de', 'pt', 'ru', 'uk', 'zh', 'hi', 'he', 'ar']) {
  const L = (await import(join(JS, `copy/${lang}.js`))).COPY.ops.events.compare || {};
  for (const [k, v] of Object.entries(C)) {
    const want = (v.match(/\{\w+\}/g) || []).sort().join();
    check(typeof L[k] === 'string' && L[k] && L[k] !== '', `${lang}: compare.${k} is translated`);
    check(typeof L[k] === 'string' && (L[k].match(/\{\w+\}/g) || []).sort().join() === want, `${lang}: compare.${k} keeps ${want || 'no placeholders'}`);
  }
}

// nothing kept, no address key, no motion
const src = readFileSync(join(JS, 'ui/eventcompare.js'), 'utf8').replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');
check(!/localStorage|sessionStorage|location|history\.|sendBeacon|writeLink|track\(/.test(src), 'it keeps nothing, has no address key and sends no event');
check(!/requestAnimationFrame|setInterval|animate\(|transition/.test(src), 'nothing moves by itself');
check(!/['"`]https?:/.test(src), 'it builds no address itself: data/gibs.js does');
const css = readFileSync(join(ROOT, 'site/css/compare.css'), 'utf8');
function evcssOf() { return css.slice(css.indexOf('.sr-evcmp {'), css.indexOf('/* Reduced motion')); }
const evcss = css.slice(css.indexOf('.sr-evcmp {'), css.indexOf('/* Reduced motion'));
check(evcss.length > 0 && !/transition|animation/.test(evcss), 'its rules have no transition or animation');

// the two panels (pane and card) can be open at once: their headings have their own ids
{
  const h4 = document.createElement('div');
  const a = EC.mountEventCompare(h4, record, { nowMs: NOW, fetchImpl });
  const b = EC.mountEventCompare(h4, record, { nowMs: NOW, fetchImpl });
  await a.ready; await b.ready;
  const ids = h4.querySelectorAll('h3').map((x) => x.id);
  check(ids.length === 2 && ids[0] !== ids[1] && a.el.attrs['aria-labelledby'] === ids[0], 'each panel is named by its own heading');
  check(/min-height:\s*320px/.test(evcssOf()), 'the picture is never under 320 px tall (a phone)');
}

// --- 4. the loading --------------------------------------------------------------------------------------------------------
const pane = readFileSync(join(JS, 'ui/opsevents.js'), 'utf8');
check(/import\('\.\/eventcompare\.js'\)/.test(pane) && !/from '\.\/eventcompare\.js'/.test(pane), 'the pane fetches it by dynamic import only, on the press');
const photo = readFileSync(join(JS, 'ui/photocompare.js'), 'utf8');
check(/from '\.\/swipe\.js'/.test(photo) && /from '\.\/swipe\.js'/.test(readFileSync(join(JS, 'ui/eventcompare.js'), 'utf8')), 'one slider: the deep-sky card and the events pane both build ui/swipe.js');
const STATIC = /(?:\bimport|\bexport)\s*(?:[^'";()]*?\bfrom\s*)?['"](\.{1,2}\/[^'"]+)['"]/g;
const seen = new Set();
const todo = [join(JS, 'main.js')];
while (todo.length) {
  const p = todo.pop();
  if (seen.has(p)) continue;
  let text; try { text = readFileSync(p, 'utf8'); } catch { continue; }
  seen.add(p);
  for (const mm of text.matchAll(STATIC)) todo.push(join(dirname(p), mm[1]));
}
for (const f of ['ui/eventcompare.js', 'ui/swipe.js', 'ui/opsevents.js']) check(!seen.has(join(JS, f)), `${f} is not in the boot graph`);

// --- 5. the card's entry (lead review of #1529): a tile of the Earth event card's quiet row, the module fetched on the press only
const cards = readFileSync(join(JS, 'ui/cards.js'), 'utf8');
check(/import\('\.\/eventcompare\.js'\)/.test(cards) && !/from '\.\/eventcompare\.js'/.test(cards), 'the card fetches it by dynamic import only');
const tile = cards.slice(cards.indexOf('function eventCompareTile'), cards.indexOf('const TEMPLATES = {'));
check(/go\.addEventListener\('click', \(\) => \{[\s\S]*import\('\.\/eventcompare\.js'\)/.test(tile) && (tile.match(/import\(/g) || []).length === 1, 'and only inside the press');
check(/klassOf\(record\) !== 'earthevent'/.test(tile) && /aria-expanded/.test(tile) && /aria-controls/.test(tile), 'on an Earth event card only, with its state as an attribute');
check(/const evBox = eventCompareTile\(record, lead\);/.test(cards) && /if \(evBox\) body\.appendChild\(evBox\);/.test(cards), 'the tile in the quiet row, the panel under it');
const later = (await import(join(JS, 'copy/en.later.js')), COPY.eventCompareCard);
check(later && later.open === 'Compare dates' && later.openTitle, 'its words are copy/en.later.js\'s (the card\'s, not the boot\'s)');
const facts = readFileSync(join(JS, 'copy/en.js'), 'utf8') + readFileSync(join(JS, 'copy/en.facts.js'), 'utf8');
check(!/eventCompareCard/.test(facts), 'and not a boot file\'s');
for (const lang of ['es', 'fr', 'de', 'pt', 'ru', 'uk', 'zh', 'hi', 'he', 'ar']) {
  const L = (await import(join(JS, `copy/${lang}.js`))).COPY.eventCompareCard || {};
  check(L.open && L.openTitle && L.open !== later.open, `${lang}: the card's Compare dates is translated`);
}
// the card tile, built: a fake Earth event card's lead row
{
  const src = tile.replace(/^function eventCompareTile/, 'return function eventCompareTile');
  const imports = [];
  const make = new Function('klassOf', 'COPY', 'el', 'document', 'importer', `let evCmp = null; function closeEvCmp() { if (evCmp && evCmp.panel) evCmp.panel.destroy(); evCmp = null; }\n${src.replace(/let evCmp = null;[^\n]*\n/, '').replace(/function closeEvCmp\(\)[^\n]*\n/, '').replace("import('./eventcompare.js')", 'importer()')}`);
  const elx = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
  document.querySelectorAll = () => []; document.querySelector = () => null; document.getElementById = () => null;
  const fn = make((r) => r.klass, COPY, elx, document, () => { imports.push(1); return Promise.resolve({ mountEventCompare: (h) => ({ el: h, destroy() {} }) }); });
  const lead = [];
  const box = fn({ id: 'event-eonet-1', klass: 'earthevent', meta: { latDeg: 34, lonDeg: -120 } }, lead);
  check(!!box && lead.length === 1 && lead[0].textContent === 'Compare dates' && lead[0].classList.contains('ui-btn') && !lead[0].classList.contains('ui-btn--primary'), 'an Earth event card gets one quiet tile, not a second ember');
  eq(imports.length, 0, 'painting the card fetches nothing');
  fire(lead[0], 'click');
  await Promise.resolve(); await Promise.resolve();
  eq(imports.length, 1, 'the press fetches the module');
  eq(lead[0].attrs['aria-expanded'], 'true', 'and the tile says it is open');
  const lead2 = [];
  eq(fn({ id: 'sat-25544', klass: 'satellite', meta: {} }, lead2), null, 'another kind of card gets no tile');
}

if (problems.length) {
  console.error(`event compare FAILED:\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log('event compare ok: the day before the first report against the newest whole day, held to VIIRS NOAA-20\'s range; the GetMap URL; the one slider with words; each side dated and credited; the blank said, not drawn; eleven languages; never at boot');
