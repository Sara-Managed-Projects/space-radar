// page-stats: every journal post with a facts row (.stats), each in a same-origin frame the size of the window: a picture of
// the row, how many lines each value takes, and whether a row of tiles leaves an empty cell (owner, 13 Dec 2026).
look.probe = 'page-stats';
const SLUGS = ["curiosity-landing-seven-minutes-of-terror", "eclipse-2027-will-i-see-it-checker", "every-orbital-launch-since-1957", "first-falcon-9-landing-landing-zone-1", "free-planetarium-software-offline-classroom", "gaia-dr4-release-day", "geminids-2026-how-to-watch", "how-accurate-is-satellite-tracking", "how-many-objects-in-orbit-state-of-space", "how-many-satellites-in-orbit", "iss-pass-tonight-sky-from-your-street", "live-satellite-map-open-source", "m87-and-sagittarius-a-black-hole-images-compared", "marsvale-mars-colony-game-and-space-games", "new-horizons-pluto-flyby-closest-approach", "pulsar-clock-in-the-sky-signal-atlas-episode-1", "solar-eclipse-2027-six-minutes", "space-radar-3-0-whats-new", "star-of-your-birth-year-light-years", "what-do-satellites-do", "what-is-in-the-sky-tonight", "where-is-the-iss-right-now", "where-is-voyager-1-now", "why-do-stars-twinkle-pip-episode-1", "why-things-float-orbit-crew-episode-2"];
const out = { posts: [] };
const fr = document.createElement('iframe');
fr.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;border:0;z-index:2147483647;background:#0b0e14';
document.body.appendChild(fr);
for (const slug of SLUGS) {
  const row = { slug };
  await new Promise((res) => { fr.onload = res; fr.src = '/' + slug + '/'; setTimeout(res, 15000); });
  const d = fr.contentDocument;
  try { await d.fonts.ready; } catch { /* none */ }
  await sleep(500);
  const ul = d && d.querySelector('ul.stats');
  if (!ul) { row.missing = true; out.posts.push(row); look.missing.push(slug); continue; }
  d.querySelectorAll('*').forEach((e) => { e.style.animation = 'none'; });
  ul.scrollIntoView({ block: 'center' });
  await sleep(400);
  const U = ul.getBoundingClientRect();
  const lis = [...ul.children];
  row.values = lis.map((li) => { const b = li.querySelector('b'); const r = b.getBoundingClientRect(); const lh = parseFloat(fr.contentWindow.getComputedStyle(b).lineHeight) || r.height; return { v: b.textContent.trim(), lines: Math.round(r.height / lh), w: Math.round(r.width) }; });
  row.maxLines = Math.max(...row.values.map((x) => x.lines));
  row.fontPx = parseFloat(fr.contentWindow.getComputedStyle(lis[0].querySelector('b')).fontSize);
  const rows = new Map();
  for (const li of lis) { const r = li.getBoundingClientRect(); const k = Math.round(r.top); rows.set(k, (rows.get(k) || 0) + r.width); }
  row.gaps = [...rows.values()].map((w) => Math.round(U.width - w - 1 * (lis.length))).filter((g) => g > 40);
  row.emptyCell = row.gaps.length > 0;
  out.posts.push(row);
  await shot('stats-' + slug, 'the facts row of ' + slug);
}
out.worst = out.posts.filter((p) => p.values).map((p) => [p.slug, p.maxLines, p.emptyCell]).sort((a, b) => b[1] - a[1]).slice(0, 5);
const bad = out.posts.filter((p) => p.emptyCell || p.maxLines > 2);
if (bad.length) out.fail = bad.length + ' rows with an empty cell or a value over two lines: ' + bad.map((p) => p.slug).join(', ');
return finish(out);
