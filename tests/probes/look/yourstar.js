// yourstar: the star-of-your-year panel in the language the workflow adds (&lang=<subject>, ru by default), opened from a
// born= link as a shared one opens. One picture of the panel, then its text, and the informal ты / ти words if any remain.
look.probe = 'yourstar';
const out = { htmlLang: document.documentElement.lang };
location.hash = 'born=1990-05-12';
window.dispatchEvent(new HashChangeEvent('hashchange'));
await until(() => document.documentElement.classList.contains('sr-yourstar-open'), 30000);
await sleep(4000);
out.open = document.documentElement.classList.contains('sr-yourstar-open');
const panel = document.querySelector('.sr-yourstar, [class*="yourstar"]');
out.text = panel ? panel.innerText.slice(0, 1500) : null;
const informal = /(^|[^А-Яа-яЁёІіЇїЄєҐґ])(ты|тебе|твой|твоего|твоей|твоих|твоим|ти|тобі|твій|твого|твоєї|твоїх|твоїм|родился|народився)(?![А-Яа-яЁёІіЇїЄєҐґ])/i;
out.informal = out.text ? (out.text.match(informal) || [null])[0] : null;
await shot('yourstar-' + out.htmlLang, 'the star of your year, ' + out.htmlLang);
return finish(out);
