// The tree builder at a narrow width, signed out and (simulated) signed in: the bar, the name's fit, and (signed in)
// the sound switch in My trees. Runs on treeproxy with the branch's app bundle; injects the branch's narrow CSS block
// (the live sheet lacks it) and .tb__soundrow{display:none}. Signed in is SIMULATED: the platform's own sr:platform
// event with signedIn, and a 44 px stand-in in the account slot where platform.js puts the account icon.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const vis = (el) => { if (!el) return false; const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
const t0 = performance.now();
while (!document.querySelector('.tb__name') && performance.now() - t0 < 90000) await sleep(100);
const st = document.createElement('style'); st.textContent = '.tb__soundrow{display:none} @media (max-width: 430px){.tb__top{padding-inline:8px;gap:4px}.tb__acts{gap:0}.tb__redo{display:none}.tb[data-mode=build] .tb__acts>.ui-btn--primary{width:44px;min-width:44px;padding-inline:0;justify-content:center}.tb[data-signed=in] .tb__sound{display:none}.tb[data-signed=in] .tb__soundrow{display:block}}'; document.head.append(st);
const signedIn = location.hash === '#in';
if (signedIn) {
  document.dispatchEvent(new CustomEvent('sr:platform', { detail: { signedIn: true, nickname: '', ent: [] } }));
  const slot = document.querySelector('.tb__acct'); const fake = document.createElement('span'); fake.style.cssText = 'display:inline-block;width:44px;height:44px;border-radius:50%;background:#2a3346;outline:1px dashed #9AA4B2'; fake.title = 'simulated account icon'; slot.append(fake);
}
await sleep(2500);
const f = document.querySelector('.tb__name'); const cs = getComputedStyle(f);
const c = document.createElement('canvas').getContext('2d'); c.font = cs.font;
const text = f.value || f.placeholder; const need = Math.ceil(c.measureText(text).width);
const out = { signedIn, dataSigned: document.querySelector('.tb').dataset.signed, text, need, box: Math.round(f.clientWidth), fits: need <= f.clientWidth, soundInBar: vis(document.querySelector('.tb__sound')), bar: [...document.querySelectorAll('.tb__acts > *')].filter(vis).map((e) => Math.round(e.getBoundingClientRect().width)) };
await cdpShot(signedIn ? '1-signed-in' : '1-signed-out');
if (signedIn) {
  document.querySelector('.tb__acts .ui-btn--icon[aria-label]:not(.tb__sound):not(.tb__redo)') ;
  const menu = [...document.querySelectorAll('.tb__acts button')].find((b) => vis(b) && b.querySelector('svg') && !b.classList.contains('tb__sound') && !b.classList.contains('ui-btn--primary') && b.getAttribute('aria-label') !== null && /menu|trees|Bäume|Meine/i.test((b.getAttribute('aria-label') || '') + (b.title || '')));
  out.menuButton = menu ? menu.getAttribute('aria-label') : null;
  if (menu) menu.click();
  await sleep(2500);
  const sw = document.querySelector('.tb__soundsw');
  out.switch = sw ? { visible: vis(sw), role: sw.getAttribute('role'), checked: sw.checked, label: (sw.closest('label') || {}).textContent } : null;
  if (sw && vis(sw)) { sw.click(); await sleep(300); out.switchAfterTap = sw.checked; out.barButtonPressed = document.querySelector('.tb__sound').getAttribute('aria-pressed'); sw.click(); await sleep(200); }
  await cdpShot('2-my-trees');
}
return out;
