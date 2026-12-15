// tests/test_plans_link.mjs -- a visitor who is not signed in can find the plans (funnel QA, 12 Dec 2026).
//
// The map linked account.spaceradar.ai/plan/ nowhere for a visitor who is not signed in: not in the rail, the footer or the
// menus. Now, as navigation and not marketing:
//   1. the footer partial (templates/sitelinks.html) lists "Plans" beside Sources, and the static pages' footer puts it in
//      the Explore column (scripts/seo_footer.py), not at the end;
//   2. the phone's More menu has a plain "What Pro adds" row, hidden until the platform says the visitor is signed out
//      (ui/platform-bridge.js onPlatform), and never focused by the arrow keys while hidden;
//   3. its words and its address in all eleven languages, each to that language's plans page.
//
//   node tests/test_plans_link.mjs
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };

const partial = readFileSync(join(ROOT, 'templates/sitelinks.html'), 'utf8');
check(/<li><a href="\{\{root\}\}sources\/index\.html">Sources<\/a><\/li>\n<li><a href="https:\/\/account\.spaceradar\.ai\/plan\/">Plans<\/a><\/li>/.test(partial), 'the footer partial lists Plans right after Sources');
const cols = execFileSync('python3', ['-c', 'import sys; sys.path.insert(0, "scripts"); import seo_footer; print(seo_footer.footer_columns("../"))'], { cwd: ROOT, encoding: 'utf8' });
const explore = cols.split('</div>')[0];
check(explore.includes('account.spaceradar.ai/plan/') && /Explore/.test(explore), "the static pages' footer puts Plans in the Explore column");
check(/<li><a (?:tabindex="-1" )?href="https:\/\/account\.spaceradar\.ai\/plan\/">Plans<\/a><\/li>/.test(readFileSync(join(ROOT, 'site/index.html'), 'utf8')), "the map's own footer (index.html, gen_home_seo.py) carries it");

const rail = readFileSync(join(ROOT, 'site/js/ui/rail.js'), 'utf8');
check(/menuRow\('a', icon\(STAR_PATH\), COPY\.rail\.plans/.test(rail) && /row\.href = COPY\.rail\.plansHref;/.test(rail), 'the More menu has the plans row, a plain link like its neighbours');
check(/row\.hidden = true;/.test(rail) && /onPlatform\(\(who\) => \{ row\.hidden = !!\(who && who\.signedIn\); \}\);/.test(rail), 'hidden until the platform says the visitor is signed out');
check(/querySelectorAll\('\.sr-more__item'\)\]\.filter\(\(r\) => !r\.hidden\)/.test(rail), 'the arrow keys skip a hidden row');

const { COPY } = await import(join(ROOT, 'site/js/copy/en.js'));
check(COPY.rail.plans === 'What Pro adds' && COPY.rail.plansHref === 'https://account.spaceradar.ai/plan/', 'English words and address');
for (const l of ['es', 'fr', 'de', 'pt', 'ru', 'uk', 'zh', 'hi', 'he', 'ar']) {
  const src = readFileSync(join(ROOT, 'site/js/copy', `${l}.js`), 'utf8');
  const w = src.match(/"?plans"?: "([^"]+)"/);
  check(w && w[1] !== COPY.rail.plans && /Pro/.test(w[1]), `${l}: the row's words, translated, naming Pro`);
  check(src.includes(`"https://account.spaceradar.ai/${l}/plan/"`), `${l}: the row goes to the ${l} plans page`);
}

if (problems.length) {
  console.error(`FAIL test_plans_link (${problems.length}):\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log('ok: Plans in the footer (Explore), "What Pro adds" in the signed-out More menu, eleven languages, each to its plans page');
