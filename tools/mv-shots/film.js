// MarsVale listing shots (11 Dec 2026, never merged): Play's tiers as the game's own film mode (?render=1) draws them,
// with its scripted player and mock tier, and {clean:true}: no name tags, no overlays. Read-only; nothing is signed in.
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const t0 = Date.now();
while (!(window.__mv && document.body.dataset.ready === '1') && Date.now() - t0 < 180000) await wait(1000);
if (!window.__mv) return { failed: 'no __mv' };
const deepButtons = (root = document) => { const out = [...root.querySelectorAll('button')]; for (const el of root.querySelectorAll('*')) if (el.shadowRoot) out.push(...deepButtons(el.shadowRoot)); return out; };
for (let i = 0; i < 8; i++) { const b = deepButtons().find((b) => /^only essentials?/i.test((b.textContent || '').trim()) && b.getClientRects().length); if (b) { b.click(); break; } await wait(1000); }
const out = { w: innerWidth, h: innerHeight, shots: [] };
const at = { laser: [2.4, 3.2], orbital: [2.4, 3.2, 4, 5.2, 6.4] };
const STEP = 4; // every 4th frame: the session steps 0.13 s at a time, fast enough on a software renderer
for (const kind of ['orbital', 'laser']) {
  const fps = 30, dur = Math.max(...at[kind]) + 0.5;
  try {
    const info = await window.__mv.load({ fps, duration: dur, beats: [{ shot: 'play-' + kind, start: 0, end: dur }] });
    out[kind] = info.world;
    const want = new Set(at[kind].map((s) => Math.round(s * fps)));
    const last = Math.max(...want);
    for (let i = 0; i <= last; i += STEP) {
      await window.__mv.frame(i, { clean: true });
      if (want.has(i)) { await window.cdpShot(`${kind}-${(i / fps).toFixed(1)}s`); out.shots.push(`${kind}@${i / fps}`); }
    }
  } catch (e) { out[kind + 'Error'] = String(e); }
  out[kind + 'Ms'] = Date.now() - t0;
}
return out;
