// First visit for the repeat-load measure: wait until the service worker is active and has precached the shell.
await new Promise((r) => (document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true })));
const t0 = Date.now();
let reg = null;
while (Date.now() - t0 < 150000) { try { reg = await navigator.serviceWorker.getRegistration(); } catch { } if (reg && reg.active) break; await new Promise((r) => setTimeout(r, 1000)); }
await new Promise((r) => setTimeout(r, 15000));
const keys = await caches.keys().catch(() => []);
let n = 0; for (const k of keys) { try { n += (await (await caches.open(k)).keys()).length; } catch { } }
return { active: !!(reg && reg.active), waitedMs: Date.now() - t0, caches: keys, cachedEntries: n };
