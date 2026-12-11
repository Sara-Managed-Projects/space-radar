// MarsVale listing shots (11 Dec 2026, never merged): the live page as a visitor sees it, read-only. No sign-in.
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
await new Promise((r) => (document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true })));
const t0 = Date.now();
const ready = () => { const l = document.getElementById('loading'); return !l || l.hidden || getComputedStyle(l).display === 'none' || getComputedStyle(l).opacity === '0'; };
while (!ready() && Date.now() - t0 < 150000) await wait(1000);
await wait(12000);
// the consent banner comes a little after load: refuse it the privacy-preserving way ("Only essentials")
const deepButtons = (root = document) => { const out = [...root.querySelectorAll('button')]; for (const el of root.querySelectorAll('*')) if (el.shadowRoot) out.push(...deepButtons(el.shadowRoot)); return out; };
const refuse = () => { for (const b of deepButtons()) { if (/^(only essentials?|essentials only|reject|decline|only necessary|necessary only|essential only)/i.test((b.textContent || '').trim()) && b.getClientRects().length) { b.click(); return true; } } return false; };
for (let i = 0; i < 20 && !refuse(); i++) await wait(1000);
await wait(800);
// close a live incident card (it names colonists) so the shot shows the colony and its panels
for (const x of document.querySelectorAll('.card-float .card-x, #inc-x, .incident .card-x')) { if (x.offsetParent) x.click(); }
await wait(600);
const outPre = 0;
const out = { url: location.href, w: innerWidth, h: innerHeight, loadMs: Date.now() - t0, title: document.title };
out.era = document.getElementById('era-name')?.textContent;
out.eyebrow = document.getElementById('era-eyebrow')?.textContent;
out.text = (document.body.innerText || '').slice(0, 3000);
await window.cdpShot('live');
const play = document.getElementById('play-open');
out.playVisible = !!play && !play.hidden;
if (out.playVisible) {
  play.click();
  await wait(1200);
  const g = document.getElementById('play-gate');
  out.gate = g && !g.hidden ? g.innerText : null;
  await window.cdpShot('gate');
  document.getElementById('gate-x')?.click();
  await wait(400);
}
const cine = document.getElementById('cine-toggle');
if (cine) { cine.click(); await wait(2500); await window.cdpShot('cinematic'); }
return out;
