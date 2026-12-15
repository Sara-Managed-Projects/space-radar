// tests/test_scenenote.mjs -- the scene says so when no satellite could be read at all.
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const JS = join(dirname(fileURLToPath(import.meta.url)), '..', 'site/js');
const { refusedEverywhere } = await import(join(JS, 'ui/scenenote.js'));
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };

const refused = ['stations', 'active', 'starlink', 'visual', 'last30'].map((f) => ({ id: `celestrak-${f}`, state: 'could-not-look' }));
const none = new Map([['stations', 0], ['visual', 0]]);
check(refusedEverywhere([...refused, { id: 'swpc-kp', state: 'ok' }], none), 'every CelesTrak file refused and no satellites: the note shows');
check(!refusedEverywhere(refused.map((s, i) => (i === 0 ? { ...s, state: 'ok' } : s)), none), 'one CelesTrak file read: no note');
check(!refusedEverywhere(refused, new Map([['stations', 6], ['visual', 0]])), 'satellites on the map (a cached copy): no note');
check(!refusedEverywhere([{ id: 'swpc-kp', state: 'could-not-look' }], none), 'no CelesTrak rows at all is not "refused"');
check(!refusedEverywhere(null, none), 'nothing known, no note');

// b200-s1-fixes: on a phone the note sits under the scale rail (it covered the rung and Back), and waits while a card is up
{
  const { readFileSync } = await import('node:fs');
  const css = readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', 'site/css/finishers.css'), 'utf8');
  check(/html\.sr-phone:has\(\.sr-scalerail:not\(\[hidden\]\)\) \.sr-scenenote \{\s*top: calc\(var\(--sr-top-y\) \+ var\(--sr-top-bar\) \+ var\(--sp-2\) \+ 44px \+ var\(--sp-2\)\);/.test(css), 'on a phone the note starts below the rail (64 px + 44 px + 8 px)');
  check(/html\.sr-phone\.sr-card-open \.sr-scenenote \{\s*visibility: hidden;/.test(css), 'and waits while a card is up, off the selection\'s tag');
  const ui = readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', 'site/css/ui.css'), 'utf8');
  check(/html\.sr-phone\.sr-launchday \.sr-scenenote \{ top: calc\(var\(--sr-top-y\) \+ var\(--sr-top-bar\) \+ 2 \* var\(--sp-2\) \+ 44px\); \}/.test(ui), 'on a launch day it starts below the countdown chip');
}
// A second action beside the first (a close approach placed from CelesTrak's elements credits them beside SOCRATES, 15 Dec)
{
  const { readFileSync } = await import('node:fs');
  const src = readFileSync(join(JS, 'ui/scenenote.js'), 'utf8');
  check(/saidAction2 = saidAction && opts\.action2 && opts\.action2\.href/.test(src), 'action2 only beside a first action, only with an address');
  check(/act2\.hidden = !saidAction \|\| !saidAction2;/.test(src) && /act2\.hidden = true;/.test(src), 'and hidden with it');
}
if (problems.length) { console.error('scene note FAILED:\n  ' + problems.join('\n  ')); process.exit(1); }
console.log('scene note ok: shown only when every CelesTrak file was refused and no satellite is on the map');
