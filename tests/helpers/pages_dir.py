"""Where the search pages' builder is, for the tests that check the app's half of something a page also prints.

The search pages left this repository in December 2026 (forge #345): their builder is pages/ in the internal repo
(pages/scripts: build_seo.py, check_seo.py and the seo_* modules; pages/templates; pages/registry/seo-i18n, the
translated catalogs; pages/registry/articles, the long reads), and it reads a checkout of this one. The checks that
hold the app and a page to one value stay here, beside the app, and run when SR_PAGES names that pages/ folder; the
internal repo's CI sets it. Without it they say SKIP and the rest of each test runs as before.
"""
import os
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
PAGES = Path(os.environ["SR_PAGES"]).resolve() if os.environ.get("SR_PAGES") else None
if PAGES is not None:
    # The builder reads the public checkout it is given; these tests run it on this one.
    os.environ.setdefault("SPACE_RADAR_REPO", str(ROOT))


def use_scripts() -> None:
    """Put the internal pages/scripts first on sys.path, so `import seo_pages` finds it."""
    if PAGES is not None and str(PAGES / "scripts") not in sys.path:
        sys.path.insert(0, str(PAGES / "scripts"))


def skip(what: str) -> None:
    print(f"SKIP: {what} (the search pages are in the internal repo; SR_PAGES=<pages dir> runs this)")
