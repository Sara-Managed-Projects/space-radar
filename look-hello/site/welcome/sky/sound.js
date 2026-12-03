// welcome/sky/sound.js -- the landing page's own sound (internal #675): synthesised in the browser, no files, off until
// the visitor presses Sound. Loaded only on that press, so nothing here runs, and no AudioContext exists, before it.
// A low bed (a root and its fifth, slowly breathing) and one soft bell as each object arrives, rising from the Earth to
// the Cartwheel. With reduced motion the sound is reduced too: the bed only, quieter and still, no bells.

/** The bed's root, in Hz (A1), and the bells' root, three octaves up. */
export const ROOT = 55;
export const BELL = ROOT * 8;
/** Just intervals over the bells' root, one per object, rising outward: unison, third, fifth, seventh, octave. */
export const STEPS = [1, 5 / 4, 3 / 2, 15 / 8, 2];
/** The bed's partials, as ratios of the root, and their levels. */
export const BED = [[1, 1], [3 / 2, 0.55], [2, 0.3]];
/** Levels: the bed sits low; the bell a little above it. */
export const level = (reduced) => ({ bed: reduced ? 0.02 : 0.035, bell: reduced ? 0 : 0.05 });
/** The bell's pitch for object k, or null for no object. */
export const bellAt = (k) => (k >= 0 && k < STEPS.length ? BELL * STEPS[k] : null);

/** Make the sound on `ctx` (an AudioContext): returns { on, off, bell(k) }. Nothing sounds until on(). */
export function make(ctx, reduced) {
  const L = level(reduced), out = ctx.createGain(), bed = ctx.createGain(), lp = ctx.createBiquadFilter();
  out.gain.value = 0; out.connect(ctx.destination);
  lp.type = 'lowpass'; lp.frequency.value = 420; lp.Q.value = 0.4; lp.connect(out); bed.gain.value = L.bed; bed.connect(lp);
  const oscs = BED.map(([r, g], i) => { const o = ctx.createOscillator(), v = ctx.createGain(); o.type = 'sine'; o.frequency.value = ROOT * r; o.detune.value = (i - 1) * 3; v.gain.value = g; o.connect(v).connect(bed); o.start(); return o; });
  if (!reduced) { const lfo = ctx.createOscillator(), d = ctx.createGain(); lfo.frequency.value = 0.07; d.gain.value = 140; lfo.connect(d).connect(lp.frequency); lfo.start(); oscs.push(lfo); }
  const ramp = (to, s) => { const t = ctx.currentTime; out.gain.cancelScheduledValues(t); out.gain.setValueAtTime(out.gain.value, t); out.gain.linearRampToValueAtTime(to, t + s); };
  return {
    on() { ramp(1, 1.5); },
    off() { ramp(0, 0.4); },
    bell(k) {
      const f = bellAt(k); if (!f || !L.bell) return false;
      const t = ctx.currentTime, o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine'; o.frequency.value = f; o2.type = 'sine'; o2.frequency.value = f * 2.76;
      const g2 = ctx.createGain(); g2.gain.value = 0.18; o2.connect(g2).connect(g); o.connect(g).connect(out);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(L.bell, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 2.6);
      for (const x of [o, o2]) { x.start(t); x.stop(t + 2.7); }
      return true;
    },
  };
}

/** Wire the Sound button: called on its first press with the AudioContext class; later presses toggle. */
export function wire(btn, AC, reduced, doc = document) {
  const ctx = new AC(), s = make(ctx, reduced); let on = false, k = -1;
  const set = (v) => { on = v; btn.setAttribute('aria-pressed', String(v)); if (v) { ctx.resume(); s.on(); } else { s.off(); setTimeout(() => { if (!on) ctx.suspend(); }, 500); } };
  btn.addEventListener('click', () => set(!on));
  doc.addEventListener('sky:leg', (e) => { if (e.detail !== k) { k = e.detail; if (on) s.bell(k); } });
  doc.addEventListener('visibilitychange', () => { if (!on) return; if (doc.hidden) ctx.suspend(); else ctx.resume(); });
  set(true);
  return { ctx, sound: s, isOn: () => on };
}
