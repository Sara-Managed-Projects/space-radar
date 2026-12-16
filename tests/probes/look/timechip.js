// timechip: the time line under the phone's search, whole (live 2026-12-15: at 390 px it read
// "15 DEC 22:04 UTC · in less than a minut", cut at the right edge). Opens the Moon's card (the line shows only while a
// card is up on a phone), moves the clock half a minute on, a year on, then three days back, and checks each time that the line's words lie
// wholly inside the window and inside the line's own glass. At a desktop the line is not drawn: the pill's readout is
// pictured and measured instead. Run at 1440 x 900 and at 390 x 844 with --mobile; `?lang=` for another language.
look.probe = 'timechip';
const out = { lang: document.documentElement.lang || 'en', dir: document.documentElement.dir || 'ltr', steps: {} };
const phone = document.documentElement.classList.contains('sr-phone');
await go('moon', '', 7000);
const measure = (label) => {
  const line = document.querySelector('.sr-liveline');
  const words = phone ? line : document.querySelector('.sr-time__words');
  if (!words) return (out.steps[label] = { fail: 'no time words on screen' });
  const r = words.getBoundingClientRect();
  const kids = [...words.querySelectorAll('span')].filter((s) => s.getBoundingClientRect().width > 1 && getComputedStyle(s).position !== 'absolute');
  const right = Math.max(r.right, ...kids.map((s) => s.getBoundingClientRect().right));
  const left = Math.min(r.left, ...kids.map((s) => s.getBoundingClientRect().left));
  const step = {
    text: (kids.map((s) => s.textContent).join(' ').trim() || words.textContent).replace(/[⁦-⁩]/g, ''),
    box: [Math.round(r.left), Math.round(r.right)],
    drawn: [Math.round(left), Math.round(right)],
    inner: innerWidth,
    lines: Math.round(r.height),
    overflow: words.scrollWidth - words.clientWidth,
  };
  // #1731: in Hebrew and Arabic the date reads right to left as its reader meets it: the day's number at the right,
  // then the month word, then the year when it is written, then the time. Measured where the glyphs are drawn.
  if (out.dir === 'rtl') {
    const order = rtlOrder(phone ? (line.querySelector('.sr-liveline__short:not([hidden])') || line) : words);
    step.rtlOrder = order;
    if (order.fail) step.fail = order.fail;
    // Left open in #1732: on the phone the short line's signed number ("+11", "−3") keeps its sign on its left, as a number is
    // written in he and ar too, and the unit word sits left of the number, read after it.
    if (phone && !order.fail) {
      const sign = signOrder(line.querySelector('.sr-liveline__short'));
      step.signOrder = sign;
      if (sign && sign.fail) step.fail = sign.fail;
    }
  }
  if (step.fail) { /* the order failed */ } else if (right > innerWidth + 0.5 || left < -0.5) step.fail = `drawn outside the window: ${step.drawn} of ${innerWidth}`;
  else if (right > r.right + 0.5 || left < r.left - 0.5) step.fail = `drawn outside its glass: ${step.drawn} outside ${step.box}`;
  else if (!phone && step.overflow > 1) step.fail = `the readout is cut by ${step.overflow} px`;
  out.steps[label] = step;
  return step;
};
/** Where the day, the month word, the year and the time are drawn, from left to right, by Range.getClientRects. */
function rtlOrder(host) {
  const walk = document.createTreeWalker(host, NodeFilter.SHOW_TEXT);
  const re = /(\d{1,2})[\s\u2066-\u2069]+([^\s\d\u2066-\u2069]*[\u0590-\u08FF][^\s\u2066-\u2069]*)(?:[\s\u2066-\u2069]+(\d{4}))?[\s\u2066-\u2069]+(\d{2}:\d{2})/u;
  for (let n = walk.nextNode(); n; n = walk.nextNode()) {
    if (!n.parentElement || !n.parentElement.getClientRects().length) continue;
    const m = re.exec(n.data);
    if (!m) continue;
    const at = {};
    const top = {};
    let from = m.index;
    for (const [k, v] of [['day', m[1]], ['month', m[2]], ['year', m[3]], ['time', m[4]]]) {
      if (!v) continue;
      const i = n.data.indexOf(v, from);
      from = i + v.length;
      const r = document.createRange();
      r.setStart(n, i);
      r.setEnd(n, i + v.length);
      const box = r.getClientRects()[0];
      at[k] = box ? Math.round((box.left + box.right) / 2) : NaN;
      top[k] = box ? Math.round(box.top) : NaN;
    }
    // On one line each part lies to the left of the one before; a part on a later line (a wrap) comes after it.
    const seq = ['day', 'month', 'year', 'time'].filter((k) => k in at);
    for (let i = 1; i < seq.length; i++) {
      const [a, b] = [seq[i - 1], seq[i]];
      const later = top[b] > top[a] + 4;
      if (!later && !(at[a] > at[b])) return { at, top, fail: `${a} is not to the right of ${b}: ${JSON.stringify(at)}` };
      if (top[b] < top[a] - 4) return { at, top, fail: `${b} is on a line above ${a}: ${JSON.stringify(top)}` };
    }
    return { at, top };
  }
  return { fail: 'no date found to measure' };
}

/** Where the sign, the number and the unit of the short line's distance are drawn (x centres), by Range.getClientRects. */
function signOrder(host) {
  const node = host && [...host.childNodes].find((n) => n.nodeType === 3);
  if (!node || !host.getClientRects().length) return null;
  const m = /([+\u2212])[\u2066-\u2069]*(\d+)[\s\u2066-\u2069]*([^\s\d\u2066-\u2069]+)[\u2066-\u2069]*$/u.exec(node.data);
  if (!m) return null; // under a minute: no sign
  const at = {};
  let from = m.index;
  for (const [k, v] of [['sign', m[1]], ['number', m[2]], ['unit', m[3]]]) {
    const i = node.data.indexOf(v, from);
    from = i + v.length;
    const r = document.createRange();
    r.setStart(node, i);
    r.setEnd(node, i + v.length);
    const box = r.getClientRects()[0];
    at[k] = box ? Math.round((box.left + box.right) / 2) : NaN;
  }
  if (!(at.sign < at.number)) return { at, fail: `the sign is drawn right of its number ("${m[2]}${m[1]}"): ${JSON.stringify(at)}` };
  if (!(at.unit < at.number)) return { at, fail: `the unit is drawn right of its number: ${JSON.stringify(at)}` };
  return { at };
}

const clock = sr.clock;
clock.goTo(clock.now() + 30e3);
await sleep(1500);
measure('half a minute on');
await shot('timechip-soon', JSON.stringify(out.steps['half a minute on']));
clock.goTo(clock.now() + 340 * 86400e3);
await sleep(1500);
measure('eleven months on');
await shot('timechip-far', JSON.stringify(out.steps['eleven months on']));
clock.goTo(clock.now() - 343 * 86400e3);
await sleep(1500);
measure('three days back');
await shot('timechip-back', JSON.stringify(out.steps['three days back']));
const fails = Object.entries(out.steps).filter(([, s]) => s.fail).map(([k, s]) => `${k}: ${s.fail}`);
if (fails.length) out.fail = fails.join('; ');
return finish(out);
