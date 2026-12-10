// Where the search pages' builder is, for the tests that check the app's half of something a page also prints.
//
// The search pages left this repository in December 2026 (forge #345): their builder is pages/ in the internal repo
// (pages/scripts: build_seo.py, check_seo.py and the seo_* modules; pages/templates; pages/registry/seo-i18n, the
// translated catalogs; pages/registry/articles, the long reads), and it reads a checkout of this one. The checks that
// hold the app and a page to one value stay here, beside the app, and run when SR_PAGES names that pages/ folder; the
// internal repo's CI sets it. Without it they say SKIP and the rest of each test runs as before. The one-model viewer
// (/model/) and its catalog script followed in step 2: pages/model and pages/scripts/models_catalog.py.
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const PAGES = process.env.SR_PAGES ? resolve(process.env.SR_PAGES) : null;
// The builder reads the public checkout it is given; these tests run it on this one.
if (PAGES && !process.env.SPACE_RADAR_REPO) process.env.SPACE_RADAR_REPO = ROOT;

export function skip(what) {
  console.log(`SKIP: ${what} (the search pages are in the internal repo; SR_PAGES=<pages dir> runs this)`);
}
