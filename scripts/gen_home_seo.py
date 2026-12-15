#!/usr/bin/env python3
"""Write the home page's search and preview tags into site/index.html (spec 0061 task 9).

WHAT IS IN THE BLOCK. The title and description a search result shows, the canonical URL, the Open
Graph and Twitter Card tags a chat or a feed shows for a shared link to the root, `theme-color`,
and a JSON-LD graph: the `WebSite` that the trip and object pages name as the site they are part of,
the `Organization` (its `sameAs` is the project's own four accounts and nothing else) and the
`WebApplication` (a free educational web application under the MIT licence). No `aggregateRating`
or `review`: there are none, and a rating that is not a user's is not ours to write.

A THIRD BLOCK, the Buy Me a Coffee link (COFFEE:BEGIN ... COFFEE:END, just before the footer): the shared piece every
Space Radar site carries (templates/partials/coffee.html, css/coffee.css), copied as it is. A child of <body>, so the
clear screen, the HUD-only view, filming, the opening shot and the embed hide it with the panels; css/ui.css places it
(a floating cup bottom-right on a desktop) and hides it in a trip, a Moment, on the ground and the rest; on a phone
ui/rail.js offers it as a row of the More menu instead.

A SECOND BLOCK, the footer (FOOTER:BEGIN ... FOOTER:END, after the map's roots): the same partial
every built page carries (templates/sitelinks.html, scripts/seo_footer.py). It is clipped out of
sight on the map and tabindex -1, because the map is a full-screen scene with no room for a page
footer; ui/status.js moves it into the Sources sheet's footer, where a person reads it. Crawlers
and screen-reader users have it in the markup.

NO Dataset (asked for in the brief, left out on purpose). It lists every upstream in
registry/sources.yaml and costs about 650 bytes on the home page's first visit, and
`first_visit_bytes` had about 500 bytes of headroom on 2026-10-01: the screens job failed by 608 B
with it in. It belongs on a page of its own, generated beside the object pages, if it is wanted.

NO SearchAction. A sitelinks search box needs a URL that runs a search, and the app has none:
ui/urlstate.js KEYS has no `q`, and `#at=` resolves a name to one object rather than listing
results. Pointing a SearchAction at `#at=` would promise a search the page does not do.

THE BYTES. This block is on the home page's first visit, so it is kept to the tags a crawler or an
unfurler reads, one line each.

    python3 scripts/gen_home_seo.py           # rewrite the block
    python3 scripts/gen_home_seo.py --check   # exit 1 if it is stale
"""

from __future__ import annotations

import html
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from seo_footer import sitelinks  # noqa: E402
import count_facts  # noqa: E402


ROOT = Path(__file__).resolve().parent.parent
HTML = ROOT / "site" / "index.html"
BEGIN = "<!-- SEO:BEGIN scripts/gen_home_seo.py -->"
END = "<!-- SEO:END -->"
FOOT_BEGIN = "<!-- FOOTER:BEGIN scripts/gen_home_seo.py from templates/sitelinks.html -->"
FOOT_END = "<!-- FOOTER:END -->"
CUP_BEGIN = "<!-- COFFEE:BEGIN scripts/gen_home_seo.py from templates/partials/coffee.html -->"
CUP_END = "<!-- COFFEE:END -->"
CUP = ROOT / "templates" / "partials" / "coffee.html"

HOST = "https://www.spaceradar.ai"
NAME = "Space Radar"
TITLE = "Space Radar: live 3D map of satellites, planets and stars"
# The numbers are scripts/count_facts.py headline()'s (README, press kit and llms.txt say the same ones); nothing here is typed.
_STARS = count_facts.star_counts()
DESCRIPTION = (f"Free live 3D map of space: every active satellite and tracked piece of debris, "
               f"{count_facts.trajectory_counts()['paths']} full trajectories and {count_facts.millions(_STARS['hyg'] + _STARS['athyg'])} "
               f"stars in 3D, each number with its source.")
# Search results show about 160 characters; scripts/check_seo.py refuses a built home page outside 70-160 (a
# 194-character version stopped the www deploy on 13 Dec 2026), so the generator refuses it first.
assert 70 <= len(DESCRIPTION) <= 160, f"home description is {len(DESCRIPTION)} characters, outside 70-160: {DESCRIPTION}"
# What a shared link to the root says (spec 0033), unchanged.
OG_DESCRIPTION = "Everything in motion around Earth, where it really is, right now."
OG_IMAGE_ALT = "The Earth from space with its satellites as points of light, captioned Space Radar."
# The project's own accounts and the code: Organization.sameAs, and nothing else (no Facebook).
SAME_AS = [
    "https://github.com/Sara-Managed-Projects/space-radar",
    "https://www.instagram.com/spaceradar.ai/",
    "https://www.linkedin.com/company/spaceradar-ai",
    "https://www.youtube.com/@SpaceRadar_ai",
]
LICENSE_URL = "https://github.com/Sara-Managed-Projects/space-radar/blob/main/LICENSE"


def graph() -> dict:
    org = {"@id": f"{HOST}/#organization"}
    return {"@context": "https://schema.org", "@graph": [
        {"@type": "WebSite", "@id": f"{HOST}/#website", "url": f"{HOST}/", "name": NAME, "inLanguage": "en",
         "publisher": org},
        {"@type": "Organization", **org, "name": NAME, "url": f"{HOST}/",
         "logo": {"@type": "ImageObject", "url": f"{HOST}/images/icons/icon-512.png", "width": 512, "height": 512},
         "sameAs": SAME_AS},
        {"@type": "WebApplication", "@id": f"{HOST}/#app", "name": NAME, "url": f"{HOST}/",
         "description": DESCRIPTION, "applicationCategory": "EducationalApplication", "operatingSystem": "Any",
         "browserRequirements": "Requires JavaScript and WebGL", "isAccessibleForFree": True,
         "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"},
         "license": LICENSE_URL, "inLanguage": "en", "screenshot": f"{HOST}/og/default.png", "publisher": org},
    ]}


def block() -> str:
    ld = graph()
    e = lambda s: html.escape(s, quote=True)  # noqa: E731
    lines = [
        BEGIN,
        f"<title>{e(TITLE)}</title>",
        f'<meta name="description" content="{e(DESCRIPTION)}">',
        f'<link rel="canonical" href="{HOST}/">',
        '<meta name="theme-color" content="#0b0e14">',
        '<meta property="og:type" content="website">',
        f'<meta property="og:site_name" content="{NAME}">',
        f'<meta property="og:title" content="{NAME}">',
        f'<meta property="og:description" content="{e(OG_DESCRIPTION)}">',
        f'<meta property="og:image" content="{HOST}/og/default.png">',
        '<meta property="og:image:width" content="1200">',
        '<meta property="og:image:height" content="630">',
        f'<meta property="og:image:alt" content="{e(OG_IMAGE_ALT)}">',
        f'<meta property="og:url" content="{HOST}/">',
        '<meta name="twitter:card" content="summary_large_image">',
        '<script type="application/ld+json">'
        + json.dumps(ld, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/") + "</script>",
        END,
    ]
    return "\n".join(lines)


def footer() -> str:
    """The partial with every link taken out of the tab order: the markup is for the crawler and the
    screen reader's link list; a keyboard reaches the same links in the Sources sheet (ui/status.js)."""
    links = sitelinks("").replace("<a href=", '<a tabindex="-1" href=')
    return "\n".join([FOOT_BEGIN, '<footer id="sr-sitefoot" class="sr-sitefoot">', links, "</footer>", FOOT_END])


def coffee() -> str:
    """The shared Buy Me a Coffee link, as every site carries it (templates/partials/coffee.html)."""
    return "\n".join([CUP_BEGIN, CUP.read_text(encoding="utf-8").strip(), CUP_END])


def rewrite(text: str) -> str:
    pattern = re.compile(re.escape(BEGIN) + r".*?" + re.escape(END), re.S)
    if not pattern.search(text):
        raise SystemExit(f"gen_home_seo: {HTML.relative_to(ROOT)} has no {BEGIN!r} block")
    text = pattern.sub(lambda _: block(), text, count=1)
    foot = re.compile(re.escape(FOOT_BEGIN) + r".*?" + re.escape(FOOT_END), re.S)
    if not foot.search(text):
        raise SystemExit(f"gen_home_seo: {HTML.relative_to(ROOT)} has no {FOOT_BEGIN!r} block")
    text = foot.sub(lambda _: footer(), text, count=1)
    cup = re.compile(re.escape(CUP_BEGIN) + r".*?" + re.escape(CUP_END), re.S)
    if not cup.search(text):
        raise SystemExit(f"gen_home_seo: {HTML.relative_to(ROOT)} has no {CUP_BEGIN!r} block")
    return cup.sub(lambda _: coffee(), text, count=1)


USAGE = """usage: python3 scripts/gen_home_seo.py [--check]
  Writes the search and preview tags of site/index.html if they are stale.
  --check  write nothing; exit 1 if they are stale"""


def main(argv: list[str]) -> int:
    if "--help" in argv or "-h" in argv:
        print(USAGE)
        return 0
    unknown = [a for a in argv if a != "--check"]
    if unknown:
        print(f"unknown option: {unknown[0]}\n{USAGE}", file=sys.stderr)
        return 2
    check = "--check" in argv
    current = HTML.read_text(encoding="utf-8")
    want = rewrite(current)
    if check:
        if want == current:
            print("the home page's search and preview tags are current")
            return 0
        print(f"{HTML.relative_to(ROOT)}: the SEO block is STALE (registry/sources.yaml or the words changed).\n"
              f"  Run: python3 scripts/{Path(sys.argv[0]).name}")
        return 1
    if want != current:
        HTML.write_text(want, encoding="utf-8")
        print(f"wrote the SEO block in {HTML.relative_to(ROOT)}")
    else:
        print("the SEO block is already current")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
