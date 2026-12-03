// search-unloaded: a search never says "nothing" while the answer may be in a layer not loaded yet (live 2026-12-02: on a
// fresh visit "STARLINK-31529" answered 'Nothing called "STARLINK-31529" here.' with Starlink's catalogue not loaded).
// Types the name into the search box on a fresh visit, checks the line says Starlink is not loaded with ONE button to
// light it, presses it, and checks the satellite is then among the results. Run at width=960 height=800 (the desktop
// layout starts at 900 px, ui/shell.js DESKTOP_QUERY) and mobile=true, with -f subject=STARLINK-31529 so the runner
// saves the active catalogue's column twin (look.yml; CelesTrak itself is blocked there).
look.probe = 'search-unloaded';
const out = {};
const NAME = 'STARLINK-31529';
const visible = (n) => !!(n && !n.hidden && n.getClientRects().length && n.getBoundingClientRect().width > 0);
const input = [...document.querySelectorAll('.sr-search__input')].find(visible);
if (!input) return finish({ fail: 'no search box on the page' });
const loadedBefore = (sr.recordsFor ? sr.recordsFor('active') : []).length;
out.activeBefore = loadedBefore;
input.focus();
input.value = NAME;
input.dispatchEvent(new Event('input', { bubbles: true }));
const wrap = input.closest('.sr-search');
const waitLine = () => wrap.querySelector('.sr-search__wait:not([hidden]) .sr-search__waitline');
const emptyLine = () => wrap.querySelector('.sr-search__empty:not([hidden]) .sr-search__emptyline');
// The miss line, or the waiting one (ui/searchwait.js comes with the search rows on the first focus).
await until(() => (waitLine() && waitLine().textContent) || (emptyLine() && visible(emptyLine()) && emptyLine().textContent), 20000);
await sleep(1500);
const said = waitLine() ? waitLine().textContent.trim() : '';
const nothing = emptyLine() && visible(emptyLine()) ? emptyLine().textContent.trim() : '';
out.said = said;
out.nothingLine = nothing;
const btns = [...wrap.querySelectorAll('.sr-search__wait:not([hidden]) button')].filter(visible);
out.buttons = btns.map((b) => b.textContent.trim());
await shot('search-unloaded-1-miss', `typed ${NAME} on a fresh visit: "${said || nothing}"`);
if (loadedBefore > 0) return finish({ ...out, fail: `the active catalogue was already loaded (${loadedBefore} records): not a fresh visit` });
if (/Nothing called/.test(nothing)) return finish({ ...out, fail: `the search said "${nothing}" while Starlink was not loaded` });
if (!/Starlink/.test(said)) return finish({ ...out, fail: `the line does not say Starlink is not loaded: "${said}"` });
if (btns.length !== 1 || !/Starlink/.test(btns[0].textContent)) return finish({ ...out, fail: `not one button that lights Starlink: ${JSON.stringify(out.buttons)}` });
const btn = btns[0];
out.buttonClass = btn.className;
if (!/\bui-btn\b/.test(btn.className)) out.fail = 'the button is not of the shared control set (.ui-btn)';
btn.click();
const row = () => [...wrap.querySelectorAll('.sr-search__option')].find((li) => li.textContent.includes('31529'));
const found = await until(() => row() && visible(row()), 240000, 500);
out.activeAfter = (sr.recordsFor ? sr.recordsFor('active') : []).length;
out.found = found ? row().textContent.replace(/\s+/g, ' ').trim().slice(0, 120) : '';
out.pill = (document.querySelector('.sr-findpill:not([hidden])') || {}).textContent || '';
await sleep(2000);
await shot('search-unloaded-2-found', found ? `after "Light Starlink": ${out.found}` : 'after "Light Starlink": not found');
if (!found && !out.fail) out.fail = `${NAME} was not among the results within 240 s of lighting Starlink (${out.activeAfter} active records loaded)`;
return finish(out);
