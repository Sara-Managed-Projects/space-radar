// ui/eventcompare.js -- "Compare dates" in the Earth events pane (ui/opsevents.js; forge #563, the swipe the issue still owed).
//
// Contract: mountEventCompare(host, record, { nowMs, fetchImpl, onClose }) -> { destroy(), days() }
//   `record` is a row of the pane (data/opsdata.js eventRows): its `meta.latDeg`, `meta.lonDeg` (the last reported place)
//   and `meta.firstMs` (NASA's first report). Fetched by ui/opsevents.js with import() on the first press: never at boot
//   (tests/test_boot_diet.mjs), and not with the pane either.
//
// WHAT IT SHOWS. The event's place, a box about 445 km across (data/gibs.js placeBox), in NASA GIBS's daily true-colour
// photograph (VIIRS on NOAA-20) on two days: opened on the day before NASA's first report and the newest whole day
// (data/gibs.js compareDays), each changeable within the layer's range with a date field. Between them the map's one
// compare slider (ui/swipe.js, the deep-sky card's "Compare with the photograph" too): the first day is at the LEFT of
// the line and the second at the right, as the two fields read, and the line stands where the slider's thumb is. Each side carries its date over the picture and a line under it with
// its date and credit; the honest lines say the photographs are real, clouds and gaps included, and a day with no picture
// of the place (GIBS's black blank) is said in words, never drawn as a black square.
//
// WHAT IT IS NOT. Nothing is remembered or put in the address; nothing moves by itself (no transition, no animation: the
// picture follows the slider and nothing else, so reduced motion has nothing to turn off). The two pictures are asked of
// NASA's GIBS directly (CORS `*`, measured in data/gibs.js), as scene/earthoverlay.js asks it for the overlays.

import { COPY, t, timeText } from '../copy/en.js';
import '../copy/en.ops.js';
import { compareDays, placeBox, placeKm, placeUrl, dayStartMs, clampDay, PLACE_BLANK_BYTES } from '../data/gibs.js';
import { el, button } from './opskit.js';
import { icon } from './icons.js';
import { swipe } from './swipe.js';
import { loadCss } from './latercss.js';

let panels = 0;
const dateWords = (day) => timeText.utcDate(dayStartMs(day));

/** What a screen reader hears for the slider: the line is at `v` %, the first day left of it. Pure. */
export function swipeText(v, first, second) {
  const C = COPY.ops.events.compare;
  if (v <= 0) return t(C.only, { date: dateWords(second) });
  if (v >= 100) return t(C.only, { date: dateWords(first) });
  return t(C.split, { date: dateWords(first), n: v });
}

/**
 * Scroll the panel so it starts at the top of what can be read, its heading whole: into view, then down past whatever sticky
 * thing of the scroller still covers its top edge (the view's title and tabs, a sheet's crumb, a card's close), measured at
 * the left, the middle and the right of that edge. No smooth scroll: nothing moves by itself.
 */
export function reveal(wrap) {
  try {
    if (typeof wrap.scrollIntoView !== 'function' || typeof document.elementFromPoint !== 'function') return;
    // First: what is sticky before it in its scroller (the view's title and tabs, a card's head) is its scroll margin.
    let above = 0;
    for (let a = wrap.parentElement; a && a !== document.body; a = a.parentElement) {
      for (const c of a.children) {
        if (c === wrap || c.contains(wrap)) break;
        const cs = getComputedStyle(c);
        if (cs.position === 'sticky') above = Math.max(above, (parseFloat(cs.top) || 0) + c.getBoundingClientRect().height);
      }
    }
    wrap.style.scrollMarginTop = `${Math.ceil(above) + 8}px`;
    wrap.scrollIntoView({ block: 'start', inline: 'nearest' });
    // Then anything else still over its top edge, measured.
    // The scroller is the nearest ancestor that really scrolls (a phone's sheet nests boxes that only say they could).
    let sc = wrap.parentElement;
    while (sc && sc !== document.body && !(/(auto|scroll)/.test(getComputedStyle(sc).overflowY) && sc.scrollHeight > sc.clientHeight + 1 && sc.scrollTop > 0)) sc = sc.parentElement;
    if (sc === document.body) sc = document.scrollingElement || null;
    for (let i = 0; i < 3 && sc; i++) {
      const r = wrap.getBoundingClientRect();
      let cover = 0;
      for (const x of [r.left + 4, (r.left + r.right) / 2, r.right - 4]) {
        const hit = document.elementFromPoint(x, r.top + 1);
        if (hit && !wrap.contains(hit) && !hit.contains(wrap)) cover = Math.max(cover, hit.getBoundingClientRect().bottom - r.top);
      }
      if (!(cover > 0)) return;
      sc.scrollTop -= Math.ceil(cover) + 8;
    }
  } catch { /* a panel left where it was is still a panel */ }
}

export function mountEventCompare(host, record, opts = {}) {
  const C = COPY.ops.events.compare;
  const meta = (record && record.meta) || {};
  const nowMs = Number.isFinite(opts.nowMs) ? opts.nowMs : Date.now();
  const fetchImpl = opts.fetchImpl || (typeof fetch === 'function' ? fetch.bind(globalThis) : null);
  Promise.resolve().then(() => loadCss('compare')).catch(() => {}); // css/compare.css: the slider's and this panel's rules

  const start = compareDays(meta.firstMs, nowMs);
  const box = placeBox(meta.latDeg, meta.lonDeg);
  const days = { first: start.before, second: start.after };

  const wrap = el('section', 'sr-evcmp');
  const titleId = `sr-evcmp-title-${++panels}`; // the pane's and the card's can both be open
  wrap.setAttribute('aria-labelledby', titleId);
  const head = el('div', 'sr-evcmp__head');
  const title = el('h3', 'sr-evcmp__title', C.title);
  title.id = titleId;
  const close = button('ui-close', '', C.close);
  close.setAttribute('aria-label', C.close);
  close.appendChild(icon('x'));
  head.append(title, close);
  wrap.appendChild(head);
  wrap.appendChild(el('p', 'sr-evcmp__lead', t(C.lead, { name: record && record.name ? record.name : '', km: placeKm() })));

  // The two days: the shared field (css/controls.css .ui-field) with a date in it, held inside GIBS's range.
  const fields = el('div', 'sr-evcmp__days');
  const dayField = (label, value) => {
    const lab = el('label', 'sr-evcmp__day');
    lab.appendChild(el('span', 'sr-micro', label));
    const capsule = el('span', 'ui-field');
    const input = el('input', 'ui-field__in');
    input.type = 'date';
    input.setAttribute('min', start.min);
    input.setAttribute('max', start.max);
    input.value = value;
    capsule.appendChild(input);
    lab.appendChild(capsule);
    fields.appendChild(lab);
    return input;
  };
  const firstIn = dayField(C.first, days.first);
  const secondIn = dayField(C.second, days.second);
  wrap.appendChild(fields);
  wrap.appendChild(el('p', 'sr-evcmp__note', t(C.range, { min: dateWords(start.min), max: dateWords(start.max) })));

  // The picture: the second day whole, the first over it from the left edge to the line (the slider's thumb). Left to right in
  // every language, as the slider under it is (a right-to-left page would otherwise turn the slider and not the picture).
  const stage = el('div', 'sr-evcmp__stage');
  stage.setAttribute('dir', 'ltr');
  const pic = el('div', 'sr-evcmp__pic');
  const sideA = el('div', 'sr-evcmp__side sr-evcmp__side--first');
  const sideB = el('div', 'sr-evcmp__side sr-evcmp__side--second');
  const imgA = el('img', 'sr-evcmp__img');
  const imgB = el('img', 'sr-evcmp__img');
  for (const img of [imgA, imgB]) { img.setAttribute('alt', ''); img.setAttribute('decoding', 'async'); }
  const sayA = el('p', 'sr-evcmp__said');
  const sayB = el('p', 'sr-evcmp__said');
  sideA.append(imgA, sayA);
  sideB.append(imgB, sayB);
  const tagA = el('span', 'sr-evcmp__tag sr-evcmp__tag--left');
  const tagB = el('span', 'sr-evcmp__tag sr-evcmp__tag--right');
  tagA.setAttribute('aria-hidden', 'true');
  tagB.setAttribute('aria-hidden', 'true');
  const line = el('span', 'sr-evcmp__line');
  line.setAttribute('aria-hidden', 'true');
  const ring = el('span', 'sr-evcmp__ring');
  ring.setAttribute('aria-hidden', 'true');
  ring.style.left = `${(box.x * 100).toFixed(2)}%`;
  ring.style.top = `${(box.y * 100).toFixed(2)}%`;
  pic.append(sideB, sideA, line, ring, tagA, tagB);
  stage.appendChild(pic);

  const show = (v) => {
    sideA.style.clipPath = `inset(0 ${100 - v}% 0 0)`;
    line.style.left = `${v}%`;
  };
  const cmp = swipe({ label: C.swipe, ends: ['', ''], value: 50, valueText: (v) => swipeText(v, days.first, days.second), onInput: show });
  stage.appendChild(cmp.el);
  wrap.appendChild(stage);
  show(cmp.value());

  // Under the picture: each side's date and credit, in words; then the honest lines.
  const capA = el('p', 'sr-evcmp__cap');
  const capB = el('p', 'sr-evcmp__cap');
  const status = el('p', 'sr-evcmp__note');
  status.setAttribute('role', 'status');
  wrap.append(capA, capB, status);
  wrap.appendChild(el('p', 'sr-evcmp__note', start.early ? `${C.defaults} ${C.early}` : C.defaults));
  wrap.appendChild(el('p', 'sr-evcmp__note', C.mark));
  wrap.appendChild(el('p', 'sr-card__note sr-evcmp__honest', C.honest));
  host.appendChild(wrap);

  // The pictures: asked for as bytes, so the black blank (data/gibs.js PLACE_BLANK_BYTES) is told from a picture.
  const urls = [];
  let gen = 0;
  let aborter = null;
  const load = (img, said, day, myGen, signal) => {
    img.removeAttribute('src');
    img.hidden = true;
    said.textContent = '';
    if (!fetchImpl) { said.textContent = t(C.failed, { date: dateWords(day) }); return Promise.resolve(false); }
    return fetchImpl(placeUrl(box, day), { signal, mode: 'cors', credentials: 'omit' })
      .then((r) => (r && r.ok ? r.blob() : null))
      .then((blob) => {
        if (myGen !== gen) return false;
        if (!blob) { said.textContent = t(C.failed, { date: dateWords(day) }); return false; }
        if (blob.size < PLACE_BLANK_BYTES) { said.textContent = t(C.blank, { date: dateWords(day) }); return false; }
        const url = URL.createObjectURL(blob);
        urls.push(url);
        img.src = url;
        img.hidden = false;
        return true;
      })
      .catch(() => { if (myGen === gen) said.textContent = t(C.failed, { date: dateWords(day) }); return false; });
  };
  const paint = () => {
    gen += 1;
    const myGen = gen;
    if (aborter) aborter.abort();
    aborter = typeof AbortController === 'function' ? new AbortController() : null;
    const signal = aborter ? aborter.signal : undefined;
    const a = dateWords(days.first);
    const b = dateWords(days.second);
    tagA.textContent = a;
    tagB.textContent = b;
    capA.textContent = t(C.side, { side: C.left, date: a, credit: C.credit });
    capB.textContent = t(C.side, { side: C.right, date: b, credit: C.credit });
    cmp.setEnds(a, b);
    status.textContent = C.loading;
    wrap.setAttribute('aria-busy', 'true');
    return Promise.all([load(imgA, sayA, days.first, myGen, signal), load(imgB, sayB, days.second, myGen, signal)]).then(() => {
      if (myGen !== gen) return;
      status.textContent = '';
      wrap.removeAttribute('aria-busy');
    });
  };
  const onDay = (input, which) => () => {
    const v = clampDay(input.value, start.min, start.max, days[which]);
    input.value = v;
    if (v === days[which]) return;
    days[which] = v;
    paint();
  };
  firstIn.addEventListener('change', onDay(firstIn, 'first'));
  secondIn.addEventListener('change', onDay(secondIn, 'second'));

  let gone = false;
  const destroy = () => {
    if (gone) return;
    gone = true;
    gen += 1;
    if (aborter) aborter.abort();
    for (const u of urls.splice(0)) { try { URL.revokeObjectURL(u); } catch { /* already gone */ } }
    wrap.remove();
  };
  close.addEventListener('click', () => { destroy(); if (typeof opts.onClose === 'function') opts.onClose(); });

  const ready = paint();
  if (opts.reveal !== false) reveal(wrap);
  return { destroy, days: () => ({ ...days }), ready, el: wrap };
}
