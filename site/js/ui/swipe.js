// ui/swipe.js -- the one compare slider of the map: a 0..100 range field over a drawn track, its two ends named under it.
// Taken out of ui/photocompare.js (a deep-sky card's "Compare with the photograph") so the Earth events pane's "Compare
// dates" (ui/eventcompare.js, forge #563) is the same control and not a second one. Its rules are css/compare.css
// (.sr-photocmp__*), which the module that builds it loads (ui/latercss.js); never at boot.
//
// Contract: swipe({ label, ends: [left, right], value, valueText(v), onInput(v) }) -> { el, field, ends, set(v), setEnds(a, b), value() }
//   `el` holds the track and the ends; the field is the shared .ui-range with a 44 px target on every pointer, a name
//   (`label`) and a value in words (`valueText`), so the arrows, Home and End move it and a screen reader says where it is.
//   Nothing moves by itself: the value changes only when the visitor moves it or the caller sets it.

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null && text !== '') node.textContent = String(text);
  return node;
}

export const clampShare = (v) => Math.max(0, Math.min(100, Math.round(Number(v) || 0)));

export function swipe({ label, ends = ['', ''], value = 0, valueText = (v) => String(v), onInput } = {}) {
  const box = el('div', 'sr-photocmp__swipe');
  const track = el('div', 'sr-photocmp__track');
  const fill = el('span', 'sr-photocmp__fill');
  const field = document.createElement('input');
  field.className = 'ui-range sr-photocmp__field';
  field.setAttribute('type', 'range');
  field.setAttribute('min', '0');
  field.setAttribute('max', '100');
  field.setAttribute('step', '1');
  if (label) field.setAttribute('aria-label', label);
  track.append(fill, field);
  const endsEl = el('div', 'sr-photocmp__ends');
  const left = el('span', '', ends[0]);
  const right = el('span', '', ends[1]);
  endsEl.append(left, right);
  box.append(track, endsEl);
  let now = 0;
  const set = (v) => {
    now = clampShare(v);
    field.value = String(now);
    fill.style.width = `${now}%`;
    field.setAttribute('aria-valuetext', valueText(now));
  };
  set(value);
  field.addEventListener('input', () => {
    set(field.value);
    if (typeof onInput === 'function') onInput(now);
  });
  return {
    el: box,
    field,
    ends: endsEl,
    set,
    value: () => now,
    setEnds(a, b) { left.textContent = a || ''; right.textContent = b || ''; field.setAttribute('aria-valuetext', valueText(now)); },
  };
}
