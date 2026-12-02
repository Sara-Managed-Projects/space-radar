"""Where the site's deploy script is, for the tests that check what it uploads.

The deploy script left this repository in December 2026 (forge #345): it is infra/site/deploy.sh in the
internal repo, and it deploys a checkout of this one (`--public PATH`). The checks of what it uploads stay
beside the code they are about, here, and run when SR_DEPLOY_SH names that script; the internal repo's CI
sets it (infra/site/tests/run.sh). Without it they say SKIP and the rest of each test runs as before.
"""
import os
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
DEPLOY = Path(os.environ["SR_DEPLOY_SH"]).resolve() if os.environ.get("SR_DEPLOY_SH") else None
if DEPLOY is not None:
    # The script deploys the public checkout it is given; these tests run it on this one.
    os.environ.setdefault("SPACE_RADAR_REPO", str(ROOT))


def deploy_text() -> str:
    return DEPLOY.read_text(encoding="utf-8") if DEPLOY is not None else ""


def skip(what: str) -> None:
    print(f"SKIP: {what} (the deploy script is in the internal repo; SR_DEPLOY_SH=<infra/site/deploy.sh> runs this)")
