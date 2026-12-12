// momentlang: a Moment in another language (&lang=<subject>, uk by default): Apollo 13 at the bang (55:54:53 into the
// flight, 201 293 s), as a link opens it, paused; a picture, the caption, the foot line, and whether the caption reads as English.
look.probe = 'momentlang';
const out = { htmlLang: document.documentElement.lang };
const text = (sel) => { const n = document.querySelector(sel); return n ? n.textContent : null; };
const T = 201293;
try {
  location.hash = `#moment=apollo-13&t=${T}`;
  const up = await until(() => sr.replay && sr.replay.state().id === 'apollo-13' && sr.replay.state().status === 'ready', 150000);
  out.up = up;
  if (up) {
    sr.replay.pause(); sr.replay.seek(T); await sleep(6000);
    out.caption = text('.sr-moment__caption'); out.foot = text('.sr-moment__truth'); out.met = text('.sr-moment__met');
    out.englishWords = ((out.caption || '').match(/\b(the|and|with|from|its|has|have|of)\b/g) || []).length;
    await shot('apollo13-' + out.htmlLang, 'Apollo 13 at the bang, ' + out.htmlLang);
    if (out.englishWords >= 3) look.errors.push(`the caption reads as English: ${out.caption}`);
  } else look.errors.push('apollo-13 never came up');
} catch (err) { look.errors.push('probe: ' + (err && err.stack || err)); }
return finish(out);
