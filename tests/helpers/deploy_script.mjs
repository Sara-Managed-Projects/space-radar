// Where the site's deploy script is, for the tests that check what it uploads.
//
// The deploy script left this repository in December 2026 (forge #345): it is infra/site/deploy.sh in the
// internal repo, and it deploys a checkout of this one (`--public PATH`). The checks of what it uploads stay
// beside the code they are about, here, and run when SR_DEPLOY_SH names that script; the internal repo's CI
// sets it (infra/site/tests/run.sh). Without it they say SKIP and the rest of each test runs as before.
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const DEPLOY = process.env.SR_DEPLOY_SH ? resolve(process.env.SR_DEPLOY_SH) : null;
// The script deploys the public checkout it is given; these tests run it on this one.
if (DEPLOY && !process.env.SPACE_RADAR_REPO) process.env.SPACE_RADAR_REPO = ROOT;

export const deployText = () => (DEPLOY ? readFileSync(DEPLOY, 'utf8') : '');

export function skip(what) {
  console.log(`SKIP: ${what} (the deploy script is in the internal repo; SR_DEPLOY_SH=<infra/site/deploy.sh> runs this)`);
}
