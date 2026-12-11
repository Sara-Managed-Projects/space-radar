// MarsVale listing shots (11 Dec 2026, never merged): Play's tiers as the game's own film mode (?render=1) draws them,
// with its scripted player and mock tier, and {clean:true}: no name tags, no overlays. Read-only; nothing is signed in.
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const t0 = Date.now();
while (!(window.__mv && document.body.dataset.ready === '1') && Date.now() - t0 < 180000) await wait(1000);
if (!window.__mv) return { failed: 'no __mv' };
const out = { w: innerWidth, h: innerHeight, shots: [] };
const at = { walk: [2, 5], rover: [3, 6], laser: [2, 3, 4, 5, 7], orbital: [2, 3, 4, 5, 6, 8] };
for (const kind of ['laser', 'orbital', 'rover', 'walk']) {
  const fps = 30, dur = Math.max(...at[kind]) + 0.5;
  try {
    const info = await window.__mv.load({ fps, duration: dur, beats: [{ shot: 'play-' + kind, start: 0, end: dur }] });
    out[kind] = info.world;
    const want = new Set(at[kind].map((s) => s * fps));
    const last = Math.max(...want);
    for (let i = 0; i <= last; i++) {
      await window.__mv.frame(i, { clean: true });
      if (want.has(i)) { await window.cdpShot(`${kind}-${String(i / fps).padStart(2, '0')}s`); out.shots.push(`${kind}@${i / fps}`); }
    }
  } catch (e) { out[kind + 'Error'] = String(e); }
  out[kind + 'Ms'] = Date.now() - t0;
}
return out;
