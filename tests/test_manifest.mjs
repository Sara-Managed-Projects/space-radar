// tests/test_manifest.mjs -- the web manifest, its icons, and how the page and the deploy carry them (issue #290).
//
//   node tests/test_manifest.mjs
//
// Installable means: a manifest the page links to, with a name, a start address, standalone
// display and icons that are really the sizes they claim (192, 512, and a maskable 512). Every
// address in it is relative, so a copy in a subfolder installs as itself. And the deploy must
// carry the manifest and the stamped worker with no-cache, or a release cannot be replaced.
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { DEPLOY, deployText, skip } from './helpers/deploy_script.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = join(ROOT, 'site');
const problems = [];
const check = (ok, what) => { if (!ok) problems.push(what); };

const manifest = JSON.parse(readFileSync(join(SITE, 'manifest.webmanifest'), 'utf8'));
const html = readFileSync(join(SITE, 'index.html'), 'utf8');

check(manifest.name === 'Space Radar' && typeof manifest.short_name === 'string' && manifest.short_name.length <= 12,
  'name must be Space Radar, with a short_name of at most 12 characters (a home screen cuts longer ones)');
check(manifest.display === 'standalone', 'display must be standalone');
for (const key of ['start_url', 'scope', 'id']) check(manifest[key] === './', `${key} must be "./": the folder the manifest is in, wherever that is`);
const theme = (html.match(/<meta name="theme-color" content="([^"]+)"/) || [])[1];
check(manifest.theme_color === theme && manifest.background_color === theme,
  `theme_color and background_color must be the page's theme colour (${theme}), or the launch screen flashes another`);
check(typeof manifest.description === 'string' && manifest.description.length >= 40, 'a description of at least 40 characters');

/** Width and height from a PNG's IHDR. */
function pngSize(file) {
  const b = readFileSync(file);
  if (b.readUInt32BE(0) !== 0x89504e47 || b.toString('ascii', 12, 16) !== 'IHDR') return null;
  return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
}
const icons = Array.isArray(manifest.icons) ? manifest.icons : [];
const has = (size, purpose) => icons.some((i) => i.sizes === `${size}x${size}` && String(i.purpose || 'any').split(' ').includes(purpose));
check(has(192, 'any') && has(512, 'any'), 'icons: a 192 and a 512 with purpose any (what Chrome asks for before it offers to install)');
check(has(512, 'maskable'), 'icons: a maskable 512 (Android crops the plain one to a circle)');
for (const icon of icons) {
  check(!/^([a-z]+:)?\//i.test(icon.src), `icon ${icon.src}: the address must be relative`);
  const file = join(SITE, icon.src);
  if (!existsSync(file)) { problems.push(`icon ${icon.src} is not in site/`); continue; }
  const size = pngSize(file);
  check(icon.type === 'image/png' && size && `${size.w}x${size.h}` === icon.sizes, `icon ${icon.src}: says ${icon.sizes}, is ${size ? `${size.w}x${size.h}` : 'not a PNG'}`);
}

check(/<link rel="manifest" href="manifest\.webmanifest">/.test(html), 'index.html must link the manifest, by a relative address');
const touch = (html.match(/<link rel="apple-touch-icon" href="([^"]+)">/) || [])[1];
check(touch && !touch.startsWith('/') && existsSync(join(SITE, touch)), 'index.html must name an apple-touch-icon that is in site/');
if (touch && existsSync(join(SITE, touch))) {
  const size = pngSize(join(SITE, touch));
  check(size && size.w === 180 && size.h === 180, 'the apple-touch-icon is 180 x 180');
}

// The deploy and the release carry them.
const deploy = deployText();
const dcheck = DEPLOY ? check : (_ok, what) => skip(what);
dcheck(/stamp_sw\.py" --site "\$SITE" [^\n]*--out "\$BUILT\/sw\.js"/.test(deploy), 'deploy.sh must stamp a COPY of sw.js (never the tree)');
// ...with the hashes of the files it uploads: js/ and css/ go up without their comments (internal #405).
dcheck(/OVERLAY=\(--overlay "\$BUILT\/min"\)/.test(deploy) && /stamp_sw\.py" --site "\$SITE" \$\{OVERLAY\[@\]\+"\$\{OVERLAY\[@\]\}"\} --out/.test(deploy), 'deploy.sh must stamp the worker with the hashes of the stripped js/ and css/ it uploads');
dcheck(/"\$BUILT\/sw\.js:text\/javascript; charset=utf-8"/.test(deploy), 'deploy.sh must upload the stamped sw.js as JavaScript');
dcheck(/"\$SITE\/manifest\.webmanifest:application\/manifest\+json; charset=utf-8"/.test(deploy), 'deploy.sh must upload the manifest with its own type');
// index.html is the build's copy since the pages in other languages (scripts/seo_i18n.py gives it its hreflang).
// The root files: an inline list after `for f in` (until internal #976), or, since a deploy builds everything before it
// uploads (internal #976, 12 Dec 2026), listed once in the build as ROOTFILES=( ... ), each checked there, and uploaded by
// `for f in "${ROOTFILES[@]}"`. Either way the list ends with what the worker names, sw.js last.
const listAt = deploy.indexOf('ROOTFILES=(') >= 0 ? deploy.indexOf('ROOTFILES=(') : deploy.indexOf('for f in "$BUILT/index.html');
const rootList = deploy.slice(listAt, deploy.indexOf('\n', deploy.indexOf('sw.js', listAt)));
const uploadAt = deploy.indexOf('for f in "${ROOTFILES[@]}"; do\n') >= 0 ? deploy.indexOf('for f in "${ROOTFILES[@]}"; do\n') : listAt;
const rootLoop = deploy.slice(uploadAt, deploy.indexOf('\n  done', uploadAt));
dcheck(/--cache-control "\$REVALIDATE" --content-type "\$type"/.test(rootLoop)
  && /REVALIDATE="public, max-age=0, must-revalidate, s-maxage=\d+"/.test(deploy) && /\|\| REVALIDATE="no-cache"/.test(deploy),
  'the root files, sw.js among them, are uploaded so that a browser revalidates them on every load (max-age=0, must-revalidate; infra/site/tests in the internal repo): a worker a browser cannot re-read cannot be replaced');
dcheck(rootList.indexOf('sw.js') > rootList.indexOf('index.html') && rootList.indexOf('sw.js') > rootList.indexOf('build.json') && deploy.indexOf('"$SITE/js"') < deploy.indexOf('stamp_sw.py'),
  'sw.js is uploaded after the files it names');
dcheck(/"\/sw\.js"/.test(deploy) && /"\/manifest\.webmanifest"/.test(deploy), 'deploy.sh must invalidate /sw.js and /manifest.webmanifest');
// /favicon.ico (live check 2026-11-25): a page with no icon link of its own (the Lab's simulators) made the browser ask for
// it and log a 404. An ICO holding the 192 px app icon, uploaded with the root files as image/x-icon and invalidated.
{
  const ico = readFileSync(join(SITE, 'favicon.ico'));
  const png = ico.subarray(ico.readUInt32LE(18));
  check(ico.readUInt16LE(0) === 0 && ico.readUInt16LE(2) === 1 && ico.readUInt16LE(4) === 1 && ico.readUInt32LE(14) === png.length
    && png.subarray(1, 4).toString() === 'PNG', 'site/favicon.ico is an icon file holding one PNG');
  dcheck(/"\$SITE\/favicon\.ico:image\/x-icon"/.test(rootList) && /"\/favicon\.ico"/.test(deploy), 'deploy.sh uploads /favicon.ico as image/x-icon and invalidates it');
}
const release = readFileSync(join(ROOT, '.github/workflows/release.yml'), 'utf8');
// The zip is built by scripts/build_release.py since public #471 (tests/test_release_zip.py unpacks
// one and reads the stamp); the workflow must call it, and it must stamp the copy, never site/.
const buildRelease = readFileSync(join(ROOT, 'scripts/build_release.py'), 'utf8');
check(/python3 scripts\/build_release\.py --version "\$VERSION" --out dist/.test(release) && /"stamp_sw\.py"\), "--site", str\(top \/ "site"\)/.test(buildRelease), 'release.yml must stamp the worker in the zip');

if (problems.length) {
  for (const p of problems) console.error('FAIL ' + p);
  console.error(`\n${problems.length} problem(s) with the manifest`);
  process.exit(1);
}
console.log(`manifest ok: installable, ${icons.length} icons of the sizes they claim, every address relative, and the deploy carries it and the stamped worker no-cache`);
