// look/mtnote only: the prelude for a plain kit page (the tree, the journal), not the map. No wait for the map's layers, no
// renderer: sleep, until, shot and finish. Used by the probes named page-*; the subject is the path (__ for /, BUILD for ?build=1).
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const look = { probe: '', errors: [], warns: [], shots: [], missing: [] };
{
  const text = (a) => a.map((x) => (x && x.stack ? String(x.stack) : String(x))).join(' ');
  const ce = console.error.bind(console); console.error = (...a) => { look.errors.push('console.error: ' + text(a).slice(0, 800)); ce(...a); };
  const cw = console.warn.bind(console); console.warn = (...a) => { look.warns.push(text(a).slice(0, 300)); cw(...a); };
  window.addEventListener('error', (e) => look.errors.push('uncaught: ' + String(e.message).slice(0, 600)));
}
const until = async (fn, capMs, stepMs = 250) => { const t = Date.now(); while (Date.now() - t < capMs) { try { if (fn()) return true; } catch { /* not yet */ } await sleep(stepMs); } return false; };
await until(() => document.readyState === 'complete', 30000);
try { await document.fonts.ready; } catch { /* no fonts API */ }
const shot = async (name, note = '', settleMs = 0) => { if (settleMs) await sleep(settleMs); await window.cdpShot(name); look.shots.push({ name, note }); };
const box = (e) => { const r = e.getBoundingClientRect(); return { l: Math.round(r.left), t: Math.round(r.top), r: Math.round(r.right), b: Math.round(r.bottom) }; };
const finish = (extra = {}) => ({ probe: look.probe, userAgent: navigator.userAgent, viewport: [innerWidth, innerHeight, devicePixelRatio], errors: look.errors, warns: look.warns, missing: look.missing, shots: look.shots, ...extra });
