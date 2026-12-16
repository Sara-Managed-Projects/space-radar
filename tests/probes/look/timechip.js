// timechip: the time line under the phone's search, whole (live 2026-12-15: at 390 px it read
// "15 DEC 22:04 UTC · in less than a minut", cut at the right edge). Opens the Moon's card (the line shows only while a
// card is up on a phone), moves the clock half a minute on, then a year on, and checks each time that the line's words lie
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
  if (right > innerWidth + 0.5 || left < -0.5) step.fail = `drawn outside the window: ${step.drawn} of ${innerWidth}`;
  else if (right > r.right + 0.5 || left < r.left - 0.5) step.fail = `drawn outside its glass: ${step.drawn} outside ${step.box}`;
  else if (!phone && step.overflow > 1) step.fail = `the readout is cut by ${step.overflow} px`;
  out.steps[label] = step;
  return step;
};
const clock = sr.clock;
clock.goTo(clock.now() + 30e3);
await sleep(1500);
measure('half a minute on');
await shot('timechip-soon', JSON.stringify(out.steps['half a minute on']));
clock.goTo(clock.now() + 340 * 86400e3);
await sleep(1500);
measure('eleven months on');
await shot('timechip-far', JSON.stringify(out.steps['eleven months on']));
const fails = Object.entries(out.steps).filter(([, s]) => s.fail).map(([k, s]) => `${k}: ${s.fail}`);
if (fails.length) out.fail = fails.join('; ');
return finish(out);
