// the viewer framed on a light page (bg=none): wait for the model inside the frame, picture it, zoom in so the model runs under the controls
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const w = document.getElementById('f').contentWindow; const t0 = Date.now();
while (Date.now() - t0 < 90000) { try { if (w.document.getElementById('msg').hidden) break; } catch (e) {} await wait(300); }
await wait(2500);
await window.cdpShot('host');
const zin = w.document.getElementById('zoomin');
if (zin) { zin.click(); zin.click(); zin.click(); } else { for (let i = 0; i < 6; i++) w.document.getElementById('c').dispatchEvent(new w.KeyboardEvent('keydown', { key: '+', bubbles: true })); }
await wait(1500);
await window.cdpShot('zoomed');
return { loaded: !!w.document.getElementById('msg').hidden };
