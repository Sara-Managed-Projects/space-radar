// The controls the phone-targets PR touches: their heights, and a picture of each part of the page.
await new Promise((r) => (document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true })));
await new Promise((r) => setTimeout(r, 2500));
for (const b of document.querySelectorAll('button')) { if (/^(reject|decline|only necessary|essential only|only essentials)/i.test((b.textContent || '').trim())) { b.click(); break; } }
const host = document.getElementById('sr-platform'); const k = host && host.shadowRoot; if (k) for (const b of k.querySelectorAll('button')) if (/essential|reject|only/i.test(b.textContent || '')) { b.click(); break; }
await new Promise((r) => setTimeout(r, 600));
const SEL = ['.crumbs a', '.toc a', '.toc summary', '.tx__g h3 a', '.ac-legal a'];
const out = { url: location.href };
for (const s of SEL) { const els = [...document.querySelectorAll(s)].filter((e) => e.getBoundingClientRect().height > 0); if (els.length) out[s] = { n: els.length, minH: Math.round(Math.min(...els.map((e) => e.getBoundingClientRect().height))), under44: els.filter((e) => e.getBoundingClientRect().height < 44).length }; }
const parts = ['.crumbs', '.toc', '.tx__g', '.ac-legal'];
let i = 0;
for (const s of parts) { const el = document.querySelector(s); if (!el || !el.getBoundingClientRect().height) continue; if (s === '.tx__g') { const d = el.closest('details'); if (d) d.open = true; } el.scrollIntoView({ block: 'center' }); await new Promise((r) => setTimeout(r, 500)); await cdpShot('part-' + (i++) + '-' + s.slice(1)); }
return out;
