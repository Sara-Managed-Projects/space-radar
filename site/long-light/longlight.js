// site/long-light: what scrolls, ticks and sounds. The text is complete without this file; the pictures are scenes.js.
// It draws while the reader moves and rests when they rest. Reduced motion: nine still frames, changed with the scene, no easing.
// Pure (tests/test_long_light.mjs): clockText, sceneAt(y, anchors), horizon(raDeg, decDeg, latDeg, lstDeg), lst(ms, lonDeg), project(alt, az).
export function clockText(s) {
  if (s < 1e-3) return 'first instants';
  if (s < 60) return `${Math.round(s)} second${Math.round(s) === 1 ? '' : 's'}`;
  if (s < 3600) return `${Math.round(s / 60)} minutes`;
  if (s < 3.156e7) return `${Math.round(s / 86400)} days`;
  const y = s / 3.156e7;
  return y < 1000 ? `${Math.round(y)} year${Math.round(y) === 1 ? '' : 's'}` : y < 1e6 ? `${Math.round(y / 1000)} 000 years` : y < 1e9 ? `${Math.round(y / 1e6)} million years` : `${(y / 1e9).toFixed(1)} billion years`;
}
export function sceneAt(y, a) { if (y <= a[0]) return 0; for (let i = 1; i < a.length; i++) if (y < a[i]) return i - 1 + (y - a[i - 1]) / (a[i] - a[i - 1]); return a.length - 1; }
const D = Math.PI / 180;
export const lst = (ms, lon) => (((280.46061837 + 360.98564736629 * (ms / 864e5 + 2440587.5 - 2451545) + lon) % 360) + 360) % 360;
export function horizon(ra, dec, lat, st) { const H = (st - ra) * D, d = dec * D, f = lat * D; const alt = Math.asin(Math.sin(f) * Math.sin(d) + Math.cos(f) * Math.cos(d) * Math.cos(H)); const az = Math.atan2(-Math.cos(d) * Math.sin(H), Math.sin(d) * Math.cos(f) - Math.cos(d) * Math.cos(H) * Math.sin(f)); return [alt, (az + 2 * Math.PI) % (2 * Math.PI)]; }
/** The path for a frame cost in ms at full size: {low, scale}. The worst moment (between two scenes) must fit in BUDGET; the light shader is taken as 0.6 of the full one. */
export const BUDGET = 11;
export function pathFor(ms, phone) { const low = phone || ms > BUDGET, want = low && !phone ? ms * 0.6 : ms; return { low, scale: Math.max(phone ? 0.35 : 0.5, Math.min(phone ? 0.75 : 1, Math.sqrt(BUDGET / Math.max(want, 0.1)))) }; }
/** Stereographic, looking at azimuth az0 and 28 degrees up; null behind the viewer. Units: the half angle's tangent. */
export function project(alt, az, az0) { const c = 28 * D, l = az - az0, k = 1 + Math.sin(c) * Math.sin(alt) + Math.cos(c) * Math.cos(alt) * Math.cos(l); if (k < 0.3) return null; return [2 * Math.cos(alt) * Math.sin(l) / k, 2 * (Math.cos(c) * Math.sin(alt) - Math.sin(c) * Math.cos(alt) * Math.cos(l)) / k]; }

async function boot() {
  const $ = (id) => document.getElementById(id), cv = $('sky'), st = $('stars'), lis = [...document.querySelectorAll('#stops>li')], says = lis.map((l) => l.querySelector('.ll-say')), T = lis.map((l) => Number(l.dataset.t)), rail = [...document.querySelectorAll('.ll-rail a')];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, phone = Math.min(innerWidth, innerHeight) < 700;
  let low = phone;
  let g = null; try { const { createScenes } = await import('./scenes.js'); g = createScenes(cv, { low }); } catch (e) { console.warn('the long light: no picture', e.message); }
  if (!g) document.body.classList.add('ll-flat');
  let scale = low ? 0.75 : 1; if (g) try { const k = Math.min(low ? 1 : 1.25, devicePixelRatio || 1); cv.width = Math.round(innerWidth * k * 0.4); cv.height = Math.round(innerHeight * k * 0.4); const p = pathFor(g.cost(5.5, 6) / 0.16, phone); scale = p.scale; if (p.low !== low) { low = p.low; g = (await import('./scenes.js')).createScenes(cv, { low }); } } catch (e) { console.warn('the long light: not timed', e.message); }
  let pos = -1, raf = 0, last = 0, slow = 0, anchors = [], sky = null, sound = null;
  const measure = () => { anchors = says.map((e) => e.getBoundingClientRect().top + scrollY + e.offsetHeight - innerHeight * 0.5); };
  const size = () => { const k = Math.min(low ? 1 : 1.25, devicePixelRatio || 1) * scale; cv.width = Math.max(2, Math.round(innerWidth * k)); cv.height = Math.max(2, Math.round(innerHeight * k)); measure(); if (g && pos >= 0) g.draw(pos); kick(); };
  const want = () => { const s = sceneAt(scrollY + innerHeight * 0.5, anchors); return still ? Math.round(s) : s; };
  function frame(ms) {
    raf = 0; const w = want(), d = pos < 0 || still ? w : pos + (w - pos) * Math.min(1, 0.16); const moving = Math.abs(d - w) > 0.002; pos = moving ? d : w;
    if (g) g.draw(pos);
    const i = Math.floor(pos), f = pos - i, t = Math.exp(Math.log(T[i]) * (1 - f) + Math.log(T[Math.min(i + 1, 8)]) * f); $('clock').textContent = clockText(t);
    const cur = Math.round(pos); rail.forEach((a, j) => (j === cur ? a.setAttribute('aria-current', 'step') : a.removeAttribute('aria-current')));
    if (pos > 6.6 && !sky) sky = loadSky(kick); drawSky(pos); if (sound) sound.at(pos);
    if (last && moving && ms - last > 22) { if (++slow > 14 && scale > 0.35) { scale *= 0.75; slow = 0; size(); } } else slow = Math.max(0, slow - 1);
    last = moving ? ms : 0; if (moving && document.visibilityState === 'visible') raf = requestAnimationFrame(frame);
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
  function loadSky(done) { const o = { stars: null }; (async () => { try { const [b, gp, en] = await Promise.all([fetch('../data/stars.bin').then((r) => r.arrayBuffer()), import('../js/sky/guessplace.js'), import('../js/copy/en.js')]);
    const place = gp.guessObserver(en.CITIES); if (!place) return; const t = new Date(); t.setHours(21, 0, 0, 0); const ls = lst(t.getTime(), place.lonDeg), a = new Float32Array(b), az0 = place.latDeg >= 0 ? Math.PI : 0; o.stars = [];
    for (let i = 0; i < a.length; i += 4) { const [alt, az] = horizon(a[i], a[i + 1], place.latDeg, ls); if (alt < 0) continue; const p = project(alt, az, az0); if (p) o.stars.push([p[0], p[1], a[i + 2], a[i + 3]]); } done(); } catch (e) { console.warn('the long light: no stars', e.message); } })(); return o; }
  const ridge = (x) => 0.018 * Math.sin(x * 3.1 + 1) + 0.011 * Math.sin(x * 7.7) + 0.006 * Math.sin(x * 17.3 + 2);
  function drawSky(s) { const al = Math.max(0, Math.min(1, (s - 7.35) / 0.5)); st.style.opacity = al; if (!al || !sky || !sky.stars) return; const k = Math.min(2, devicePixelRatio || 1), W = innerWidth, H = innerHeight; if (st._w === `${W}x${H}`) return; st._w = `${W}x${H}`; st.width = W * k; st.height = H * k; const x = st.getContext('2d'); x.scale(k, k);
    const S = Math.max(H * 0.72, W * 0.42), cy = H * 0.5, hy = cy + S * 2 * Math.tan(14 * D) ; x.globalCompositeOperation = 'lighter';
    for (const [px, py, m, bv] of sky.stars) { const X = W / 2 + px * S, Y = cy - py * S; if (X < 0 || X > W || Y < 0) continue; const r = Math.max(0.7, 4.6 - 0.66 * m), hue = bv < 0.2 ? 214 : bv < 0.7 ? 44 : 28; x.fillStyle = `hsla(${hue} ${bv < 0.7 ? 45 : 70}% 86% / ${Math.max(0.25, Math.min(1, 1.35 - m * 0.14))})`; x.beginPath(); x.arc(X, Y, r, 0, 7); x.fill(); if (m < 3.2) { const q = x.createRadialGradient(X, Y, 0, X, Y, r * 7); q.addColorStop(0, `hsla(${hue} 70% 80% / .42)`); q.addColorStop(1, 'transparent'); x.fillStyle = q; x.fillRect(X - r * 7, Y - r * 7, r * 14, r * 14); } }
    x.globalCompositeOperation = 'source-over'; x.fillStyle = '#020306'; x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W; i += 4) x.lineTo(i, hy - ridge(i / 260) * H); x.lineTo(W, H); x.fill(); }
  addEventListener('resize', size); addEventListener('scroll', kick, { passive: true }); document.addEventListener('visibilitychange', kick); if (g) g.onmap = kick;
  addEventListener('keydown', (e) => { if (e.altKey || e.ctrlKey || e.metaKey || !['ArrowRight', 'ArrowLeft'].includes(e.key) || /INPUT|BUTTON/.test(e.target.tagName)) return; const n = Math.max(0, Math.min(8, Math.round(want()) + (e.key === 'ArrowRight' ? 1 : -1))); scrollTo({ top: anchors[n] - innerHeight * 0.5, behavior: still ? 'auto' : 'smooth' }); lis[n].querySelector('h2').focus({ preventScroll: true }); e.preventDefault(); });
  const b = $('sound'), AC = window.AudioContext || window.webkitAudioContext;
  if (AC) { b.hidden = false; b.addEventListener('click', () => { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); b.querySelector('[data-off]').hidden = on; b.querySelector('[data-on]').hidden = !on; if (on && !sound) sound = makeSound(new AC()); if (sound) { sound.on(on); sound.at(Math.max(0, pos)); } }); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(size); size();
  window.srLongLight = { go: (s) => { measure(); const i = Math.floor(s), f = s - i; scrollTo({ top: (anchors[i] * (1 - f) + anchors[Math.min(8, i + 1)] * f) - innerHeight * 0.5, behavior: 'instant' }); pos = s; if (g) g.draw(s); kick(); }, ready: () => !g || g.mapReady, sky: () => !!(sky && sky.stars), at: () => pos, path: () => ({ low, scale: +scale.toFixed(2) }) };
}
/** The sound, made here and silent until the button: a breath of noise that thins out when the fog clears, and an open chord that comes in with the stars. */
function makeSound(ac) {
  const out = ac.createGain(); out.gain.value = 0; out.connect(ac.destination);
  const buf = ac.createBuffer(1, ac.sampleRate * 4, ac.sampleRate), ch = buf.getChannelData(0); let v = 0; for (let i = 0; i < ch.length; i++) { v = v * 0.985 + (Math.random() * 2 - 1) * 0.06; ch[i] = v * Math.min(1, i / 4000, (ch.length - i) / 4000); }
  const n = ac.createBufferSource(); n.buffer = buf; n.loop = true; const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; const ng = ac.createGain(); n.connect(lp); lp.connect(ng); ng.connect(out); n.start();
  const voices = [65.41, 98, 146.83, 220, 329.63].map((f) => { const o = ac.createOscillator(), q = ac.createGain(); o.frequency.value = f; q.gain.value = 0; o.connect(q); q.connect(out); o.start(); return q.gain; });
  const to = (p, x) => p.setTargetAtTime(x, ac.currentTime, 0.6);
  return { on(x) { ac.resume(); to(out.gain, x ? 0.5 : 0); }, at(s) { to(lp.frequency, s < 3 ? 900 - 160 * s : 160); to(ng.gain, s < 2.5 ? 0.5 : Math.max(0.04, 0.5 - (s - 2.5) * 0.45)); voices.forEach((g, i) => to(g, Math.max(0, Math.min(0.05, (s - 3.4 - i * 0.75) * 0.05)))); } };
}
if (typeof document !== 'undefined') boot();
