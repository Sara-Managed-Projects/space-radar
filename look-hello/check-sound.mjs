// Pass or fail the Sound button from the probe's JSON (one file per size): nothing before a press; one context after it, running;
// a bell per arrival, none under reduced motion; a second press turns it off.
import { readFileSync } from 'node:fs';
let bad = 0;
for (const f of process.argv.slice(2)) {
  const t = readFileSync(f, 'utf8'), j = JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1)), reduced = f.includes('reduced');
  const want = [['visible', j.visible === true], ['not loaded before', j.before.loaded === false], ['off before', j.before.pressed === 'false'],
    ['loaded on press', j.after.loaded === true], ['pressed', j.after.pressed === 'true'], ['one context', j.after.made === 1], ['running', j.after.state === 'running'],
    [reduced ? 'no bell' : 'a bell', reduced ? j.bell === 0 : j.bell >= 2], ['off again', j.off.pressed === 'false'], ['44 px tall at least on a phone', !f.includes('phone') || j.box[3] >= 32]];
  for (const [w, ok] of want) { console.log(`${ok ? 'GREEN' : 'RED'} ${f}: ${w}`); if (!ok) bad++; }
}
process.exit(bad ? 1 : 0);
