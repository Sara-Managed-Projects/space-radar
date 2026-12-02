// tests/test_edge_cache.mjs -- the app files are kept by the edge between deploys and still
// revalidated by every browser (internal #513).
//
//   node tests/test_edge_cache.mjs
//
// WHAT COULD VISIBLY CHANGE: a deploy that nobody sees. If a browser kept the page, or the edge
// kept the last build with nothing to tell it otherwise, visitors would run old code for up to a
// year. So this holds, from scripts/deploy.sh itself:
//   1. THE HEADER. Read as a browser reads it: fresh for zero seconds and bound to revalidate, on
//      every app file, HTML and sw.js included. Read as a shared cache reads it: fresh for a year.
//   2. EVERY path uploaded with that header is named in the invalidation the same script sends.
//   3. The app is never deployed with that header and no invalidation: without --distribution the
//      script stops before it asks AWS anything.
//   4. After the invalidation the script waits for it and compares the edge's ETag for index.html
//      and js/main.js with the files it uploaded; a mismatch is a failed deploy, not a "done".
//   5. --no-edge-cache is the deploy of before: plain no-cache.
import { spawnSync } from 'node:child_process';
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const deploy = readFileSync(join(ROOT, 'scripts/deploy.sh'), 'utf8');
const code = deploy.split('\n').filter((l) => !/^\s*#/.test(l)).join('\n');
let failed = 0;
const check = (ok, what) => { if (!ok) { failed++; console.error(`FAIL: ${what}`); } };

// --- 1. the header, as each kind of cache reads it ------------------------------------------------
/** Seconds a response stays fresh, and whether it must be revalidated once stale (RFC 9111). */
function freshness(header, shared) {
  const d = Object.fromEntries(header.toLowerCase().split(',').map((p) => p.trim().split('=')).map(([k, v]) => [k, v === undefined ? true : v]));
  if (d['no-store']) return { seconds: 0, revalidates: true, stores: false };
  if (d['no-cache']) return { seconds: 0, revalidates: true, stores: true };
  if (shared && d.private) return { seconds: 0, revalidates: true, stores: false };
  const seconds = shared && d['s-maxage'] !== undefined ? Number(d['s-maxage']) : Number(d['max-age'] ?? NaN);
  return { seconds, revalidates: !!d['must-revalidate'] || (shared && (!!d['proxy-revalidate'] || d['s-maxage'] !== undefined)), stores: true };
}
const value = (/^REVALIDATE="([^"]+)"$/m.exec(code) || [])[1] || '';
const browser = freshness(value, false);
const edge = freshness(value, true);
check(browser.seconds === 0 && browser.revalidates && browser.stores, `a browser must revalidate an app file on every load ("${value}" reads as ${JSON.stringify(browser)})`);
check(edge.seconds === 31536000 && edge.stores, `the edge keeps it for a year, until the invalidation ("${value}" reads as ${JSON.stringify(edge)})`);
check(!/no-cache|no-store|private|immutable/.test(value), `nothing in "${value}" that CloudFront documents as "cache for the minimum TTL", and never immutable`);
const old = freshness('no-cache', true);
check(old.seconds === 0, 'and plain no-cache, the header of before, gave the edge nothing to keep');

// --- 2. what carries it is what is invalidated ----------------------------------------------------
const uses = [...code.matchAll(/"s3:\/\/\$BUCKET\/([\w/-]+)"[^\n]*(?:\\\n[^\n]*)*?--cache-control "\$(\w+)"/g)].map((m) => [m[1], m[2]]);
const revalidated = [...new Set(uses.filter(([, v]) => v === 'REVALIDATE').map(([p]) => p))].sort();
// long-light/ since 2026-12-01 (internal #662): its page, style and script, three uploads, twenty-nine to thirty-two.
// welcome/ since 2026-12-01 (internal #663): its page, style and script, three uploads, thirty-two to thirty-five.
// welcome/sky/ since 2026-12-02 (internal #663): the second page, its own three uploads, thirty-five to thirty-eight.
// Both landing pages moved to hello.spaceradar.ai on 2026-12-02 (internal hello/): their six uploads went, thirty-eight to thirty-two.
// print/ since 2.0.0 (forge #161, b200-f6-learn): the paper models' page and its PDFs, synced by a block of its own.
// audio/ since 2.0.1: only its indexes (*.json); the clips stay long-lived (LONG), and the indexes are invalidated by name.
check(JSON.stringify(revalidated) === JSON.stringify(['_gz/css', '_gz/js', 'audio', 'css', 'embed', 'events', 'js', 'lab', 'long-light', 'model', 'o', 'press', 'print', 'share', 't', 'vendor']), `the folders stored for revalidation are the app's and the pages' (${revalidated})`);
// The growth pages (scripts/seo_pages.py) are synced by a loop over pages-dirs.txt, share/ among them: the same list is invalidated.
check(/"s3:\/\/\$BUCKET\/\$dir" --cache-control "\$REVALIDATE"/.test(code) && /PATHS\+=\("\/\$dir\/\*"\)/.test(code), 'every directory in pages-dirs.txt carries it and is invalidated by the same list');
// Seventeen until 2.0.0, then twenty-two: print/'s page and PDFs (b200-f6-learn), and assets/ and creators/ as HTML,
// JSON and pictures (b200-f9-reach, one loop of three uploads); twenty-three in 2.0.1 with the sounds' indexes;
// twenty-six with the one-model viewer (model/: its page, script and index, models.spaceradar.ai).
// Twenty-seven with the pages in other languages (scripts/seo_i18n.py): one sync per language folder, in a loop over the ten
// codes, each folder and each language sitemap invalidated by the loop beside PATHS (checked just below).
// Twenty-eight with the sky events' calendar files (events/*.ics as text/calendar, internal #105).
// A new upload changes the count here on purpose.
check(!/--cache-control "no-cache"/.test(code) && (code.match(/--cache-control "\$REVALIDATE"/g) || []).length === 32, 'no upload still says a literal no-cache: all thirty-two read $REVALIDATE');
const langLoops = [...code.matchAll(/for code in ([a-z ]+); do/g)].map((m) => m[1].trim());
check(langLoops.length === 3 && langLoops.every((l) => l === 'es fr de pt ru uk zh hi he ar'), `the language folders are synced, their sitemaps uploaded and both invalidated, for the same ten codes (${langLoops})`);
check(/"s3:\/\/\$BUCKET\/\$code" --cache-control "\$REVALIDATE"/.test(code) && /PATHS\+=\("\/\$code\/\*" "\/sitemap-pages-\$code\.xml"\)/.test(code), 'each language folder is stored for revalidation and invalidated with its sitemap');
check(/aws s3 cp "\$path" "s3:\/\/\$BUCKET\/\$name" --region "\$REGION" \\\n\s+--cache-control "\$REVALIDATE"/.test(code), 'the root files (index.html, sw.js, the manifest, the sitemap) carry it too');
const paths = (/PATHS=\(([^)]*)\)/.exec(code) || [])[1] || '';
const invalidated = [...paths.matchAll(/"([^"]+)"/g)].map((m) => m[1]);
// A page directory that the pages-dirs.txt loop hands to a block of its own (`[ "$dir" = "print" ] && continue`, because it
// holds PDFs beside its page) is still in pages-dirs.txt, so the loop below the list adds it: /print/* is invalidated
// by that line, not by the fixed list, and naming it twice would spend a second of CloudFront's fifteen wildcards.
const pageDirs = new Set([...code.matchAll(/\[ "\$dir" = "([\w-]+)" \] && continue/g)].map((m) => m[1]));
const byPagesDirs = /while IFS= read -r dir; do \[ -n "\$dir" \] && PATHS\+=\("\/\$dir\/\*"\); done < "\$BUILT\/pages-dirs\.txt"/.test(code);
// audio/: the sounds' indexes, and only they, are revalidated, and each is invalidated by name (2.0.1: they were never uploaded).
const audioSyncs = [...code.matchAll(/"s3:\/\/\$BUCKET\/audio"[^\n]*(?:\\\n[^\n]*)*?--content-type "([^"]+)"/g)].map((m) => m[0]);
check(audioSyncs.some((l) => /--cache-control "\$REVALIDATE"/.test(l) && /--include "\*\.json" --content-type "application\/json; charset=utf-8"/.test(l))
  && audioSyncs.every((l) => /--cache-control "\$REVALIDATE"/.test(l) === /--include "\*\.json"/.test(l)), 'audio/: the indexes (*.json) as JSON with $REVALIDATE, the clips and captions long-lived');
check(code.indexOf('--include "*.json" --content-type "application/json; charset=utf-8" --delete') > code.indexOf('echo "==> the app"'), "and in the app's block, so an --assets-only deploy still stores nothing with s-maxage");
check(/find "\$SITE\/audio" -name "\*\.json"/.test(code) && /PATHS\+=\("\/audio\/\$\{f#"\$SITE\/audio\/"\}"\)/.test(code), 'every audio index is invalidated by its own name');
for (const f of ['cards/en/index.json', 'moments/fengyun-1c/index.json']) check(existsSync(join(ROOT, 'site/audio', f)), `site/audio/${f} exists (wikicard.js and the Fengyun-1C Moment read it)`);
// CloudFront's /a/* reaches every file below /a/, so a listed folder covers the folders in it (lab/ covers lab/<sim>/), and nothing else does.
const covered = (p, list = invalidated) => p.split('/').some((_, i, parts) => list.includes(`/${parts.slice(0, i + 1).join('/')}/*`));
check(covered('a/b', ['/a/*']) && covered('a', ['/a/*']) && !covered('a/b', ['/b/*', '/a/b']) && !covered('ab', ['/a/*']) && !covered('a', ['/a/b/*']), 'a folder is covered by itself or a folder above it, and by nothing else');
for (const p of revalidated.filter((x) => !x.startsWith('_gz/') && x !== 'share' && x !== 'audio' && x !== 'events')) check(covered(p) || (pageDirs.has(p) && byPagesDirs), `/${p}/* is invalidated on every deploy`);
// events/ is an ordinary page directory (its HTML is in the loop over pages-dirs.txt, invalidated with the rest); its calendar files have a sync of their own.
check(byPagesDirs && /--include "\*\.ics" --content-type "text\/calendar; charset=utf-8"/.test(code) && /path="events\/index\.html"/.test(readFileSync(join(ROOT, 'scripts/seo_pages.py'), 'utf8')), 'events/ is invalidated with pages-dirs.txt, and its .ics files are sent as text/calendar');
check(pageDirs.has('print') && /path="print\/index\.html"/.test(readFileSync(join(ROOT, 'scripts/seo_print.py'), 'utf8')), 'print/ is a page of pages-dirs.txt (scripts/seo_print.py), which is why it is invalidated with them');
check(/PATHS\+=\("\/_gz\/\*"\)/.test(code), '/_gz/* is invalidated with it');
const rootFiles = [...(/for f in ([\s\S]*?); do/.exec(code) || [, ''])[1].matchAll(/\/([\w.-]+):/g)].map((m) => m[1]);
check(/PATHS\+=\("\/\$KEYFILE"\)/.test(code), 'the IndexNow key file is invalidated by name');
// Nine since build.json (public #291, scripts/build_info.py): the edge would otherwise say last deploy's commit for a year.
// Eleven since llms.txt and llms-full.txt (2026-11-10, scripts/seo_llms.py): what a language model reads, rebuilt every deploy.
// Twelve since sitemap-pages.xml (2026-11-12, scripts/seo_sitemaps.py): sitemap.xml became the index of every site's sitemaps.
// Thirteen since favicon.ico (live check 2026-11-25: a page with no icon link of its own, the Lab's, asked for it and got a 404).
check(rootFiles.length === 13 && rootFiles.includes('favicon.ico') && rootFiles.includes('sitemap-pages.xml') && rootFiles.includes('llms.txt') && rootFiles.includes('llms-full.txt') && rootFiles.includes('build.json') && rootFiles.every((f) => invalidated.includes(`/${f}`)) && invalidated.includes('/'), `every root file is invalidated by name, and "/" itself (${rootFiles})`);
// vendor/ is the one folder with the long browser lifetime; the maps beside it revalidate.
check(uses.some(([p, v]) => p === 'vendor' && v === 'LONG') && /LONG="public, max-age=2592000"/.test(code) && /DATA="public, max-age=3600"/.test(code), 'vendor/, the textures and the data keep the lifetimes they had');

// --- 3. and 5. never the header without the invalidation -----------------------------------------
const tmp = mkdtempSync(join(tmpdir(), 'sr-edge-'));
mkdirSync(join(tmp, 'bin'));
const log = join(tmp, 'aws.log');
writeFileSync(join(tmp, 'bin/aws'), `#!/bin/sh\necho "$*" >> "${log}"\nexit 0\n`);
chmodSync(join(tmp, 'bin/aws'), 0o755);
writeFileSync(log, '');
const env = { ...process.env, PATH: `${join(tmp, 'bin')}:${process.env.PATH}` };
let r = spawnSync('bash', [join(ROOT, 'scripts/deploy.sh'), '--bucket', 'example-bucket', '--app-only'], { env, encoding: 'utf8' });
check(r.status === 1 && /pass --distribution ID, or --no-edge-cache/.test(r.stderr) && readFileSync(log, 'utf8') === '', `the app is not deployed with s-maxage and no invalidation, and AWS is not asked anything first (${r.status}: ${r.stderr.trim().slice(0, 200)})`);
r = spawnSync('bash', [join(ROOT, 'scripts/deploy.sh'), '--bucket', 'example-bucket'], { env, encoding: 'utf8' });
check(r.status === 1 && readFileSync(log, 'utf8') === '', 'nor is a full deploy');
// An assets-only deploy stores nothing with s-maxage, so it may still run without a distribution.
writeFileSync(log, '');
r = spawnSync('bash', [join(ROOT, 'scripts/deploy.sh'), '--bucket', 'example-bucket', '--assets-only', '--dry-run'], { env, encoding: 'utf8' });
const assets = readFileSync(log, 'utf8');
check(r.status === 0 && assets.includes('s3 sync') && !assets.includes('s-maxage'), `an assets-only deploy stores nothing with s-maxage (${r.stderr.trim().slice(-200)})`);
check(/\[ "\$EDGE_CACHE" = "1" \] \|\| REVALIDATE="no-cache"/.test(code) && /--no-edge-cache\) EDGE_CACHE=0/.test(code), '--no-edge-cache stores the app as plain no-cache, and then no distribution is demanded');
check(/\[ "\$EDGE_CACHE" = "1" \] && \[ "\$WHAT" != "assets" \] && \[ "\$DRY_RUN" != "1" \] && \[ -z "\$DISTRIBUTION" \]/.test(code), 'the refusal is for exactly that case: the app, for real, with the edge cache, and no distribution');

// --- 4. the invalidation is waited for, then checked ----------------------------------------------
// index.html is the BUILD's copy since the pages in other languages: build_seo.py gives it its hreflang, and that is what is uploaded.
const at = (needle) => code.indexOf(needle);
check(at('create-invalidation --distribution-id "$DISTRIBUTION"') > 0 && at('aws cloudfront wait invalidation-completed --distribution-id "$DISTRIBUTION" --id "$INVALIDATION"') > at('create-invalidation --distribution-id "$DISTRIBUTION"'), 'the script waits for its own invalidation');
check(at('edge_check index.html "$BUILT/index.html"') > at('wait invalidation-completed') && at('edge_check js/main.js "$APP/js/main.js"') > at('wait invalidation-completed'), 'and then asks the edge for the page and the entry module');
check(/\[ "\$want" = "\$got" \] \|\| die "the edge answers \$path with ETag/.test(code), 'a different ETag at the edge fails the deploy');
check(/sed -e 's\/\^W\\\/\/\/' -e 's\/"\/\/g'/.test(code), "a weak ETag (CloudFront compressed the body) is compared by its hash");
// The ETag the script expects is the MD5 of the file it uploaded: what S3 reports for a single-part upload.
check(/hashlib\.md5\(open\(sys\.argv\[1\],"rb"\)\.read\(\)\)\.hexdigest\(\)/.test(code), 'the expected ETag is the MD5 of the uploaded file');

rmSync(tmp, { recursive: true, force: true });
if (failed) { console.error(`\nedge cache: ${failed} check(s) FAILED`); process.exit(1); }
console.log(`edge cache ok: "${value}" is zero seconds and must-revalidate to a browser and a year to the edge; ${revalidated.length} folders and ${rootFiles.length} root files carry it and every one is invalidated; no app deploy without the invalidation, which is waited for and checked by ETag`);
