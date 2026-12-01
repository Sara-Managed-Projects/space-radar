#!/usr/bin/env python3
"""/star-map/index.html: the Sun's neighbours in three dimensions, on stalks from the plane of the Milky Way (internal #668).

Built by scripts/seo_pages.py. The stars are the named or numbered rows of site/data/stars3d.names.json within RADIUS light-years (HYG v4.4,
CC BY-SA 4.0, credited in the page's foot); nothing is fetched. The table is the page; site/js/pages/starmap.js draws it, reading the table,
so the script holds no words. The rows are ecliptic light-years; galactic() turns them with the J2000 obliquity and the pole the map uses.
The idea of stalks from the galactic plane was seen in Perigee (MIT); the code and the drawing are ours.
"""
from __future__ import annotations

import json
import math

from seo_common import ROOT, Page, esc, webpage
from seo_share import Spec

RADIUS = 14.0
E = math.radians(23.4392911)
# Equatorial J2000 to galactic: the rows of site/js/scene/deep/localdust.js and magellanic.js.
M = ((-0.0548755604162154, -0.8734370902348850, -0.4838350155487132),
     (0.4941094278755837, -0.4448296299600112, 0.7469822444972189),
     (-0.8676661490190047, -0.1980763734312015, 0.4559837761750669))


def galactic(x: float, y: float, z: float) -> tuple[float, float, float]:
    """Ecliptic light-years to galactic light-years: x to the centre, z above the plane."""
    q = (x, y * math.cos(E) - z * math.sin(E), y * math.sin(E) + z * math.cos(E))
    return tuple(sum(a * b for a, b in zip(row, q)) for row in M)  # type: ignore[return-value]


def stars() -> list[dict]:
    doc = json.loads((ROOT / "site/data/stars3d.names.json").read_text(encoding="utf-8"))
    out = []
    for r in doc["rows"]:
        if not 0 < r[6] <= RADIUS:
            continue
        g = galactic(*r[9:12])
        out.append({"name": r[1] or r[2] or r[3], "type": r[5], "ly": r[6], "g": g})
    return sorted(out, key=lambda s: (s["ly"], s["name"]))


def pages(host: str) -> list[Page]:
    rows = stars()
    sun = '<tr data-x="0" data-y="0" data-z="0"><td>The Sun</td><td translate="no">0</td><td translate="no">0</td><td translate="no">G2V</td></tr>'
    body_rows = sun + "".join(
        f'<tr data-x="{s["g"][0]:.3f}" data-y="{s["g"][1]:.3f}" data-z="{s["g"][2]:.3f}"><td translate="no">{esc(s["name"])}</td>'
        f'<td translate="no">{s["ly"]:.2f}</td><td translate="no">{s["g"][2]:+.2f}</td><td translate="no">{esc(s["type"])}</td></tr>' for s in rows)
    title = "A 3D map of the nearest stars"
    desc = "The Sun's nearest neighbours in three dimensions, each on a stalk from the plane of the Milky Way, with its distance and height."
    body = (
        '<p class="eyebrow">Stars</p>\n<h1>The nearest stars in three dimensions</h1>\n'
        '<p class="lead">On a sky chart the stars look equally far. Here each one stands at its real distance, on a stalk from the flat plane of the Milky Way.</p>\n'
        '<div class="cta"><a class="btn btn--map" href="../#stage=stellar">Fly there on the map</a><p>Free, with no account and no advertising.</p></div>\n'
        '<div class="wide near" data-near>\n<canvas id="starmap" class="near__sky" role="img" aria-label="The stars of the table below on stalks above and below the plane of the Milky Way, with the Sun in the middle"></canvas>\n'
        '<div class="near__card" aria-live="polite"><p class="near__name" id="near-name" translate="no"></p><dl id="near-facts" translate="no"></dl>\n'
        '<div class="near__step"><button type="button" class="ui-btn ui-btn--secondary" id="near-prev">Nearer</button><button type="button" class="ui-btn ui-btn--secondary" id="near-next">Farther</button></div></div>\n'
        '<div class="near__ctl"><label>Turn the map <input class="ui-range" id="starmap-turn" type="range" min="0" max="360" step="1" value="30"></label>\n'
        '<label>Look from above or from the side <input class="ui-range" id="starmap-tilt" type="range" min="0" max="90" step="1" value="22"></label>\n'
        '<label>Come closer <input class="ui-range" id="starmap-zoom" type="range" min="0" max="100" step="1" value="0"></label></div>\n</div>\n'
        '<p>Drag the map to turn it, or press a star. A stalk going up is a star above the plane, a stalk going down is one below it. The rings are 5 and 10 light-years from the Sun, and the glow on the far rim is the direction of the centre of the Milky Way. The faint sky behind them is drawn, not measured.</p>\n'
        '<h2>The stars on the map</h2>\n<div class="tbl__s"><table id="starmap-table"><thead><tr><th>Star</th><th>Distance (light-years)</th>'
        f'<th>Height above the plane (light-years)</th><th>Type</th></tr></thead><tbody>{body_rows}</tbody></table></div>\n'
        '<div class="callout callout--note"><p><strong>Measured.</strong> Distances and directions are the catalogue\'s, and some are older than the best '
        'ones known today. The list is not complete: brown dwarfs and several faint neighbours are not in it. Star sizes on the drawing are not to scale, and the plane is drawn through the Sun.</p></div>\n')
    page = Page(path="star-map/index.html", title=title, description=desc, body=body, og_title=title,
                foot='<p>Star data: HYG Stellar Database v4.4 by David Nash, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>, '
                     '<a href="https://codeberg.org/astronexus/hyg">source</a>. The table on this page is offered under the same licence.</p>\n',
                extra_script='<link rel="stylesheet" href="../css/controls.css">\n<link rel="stylesheet" href="../css/near.css">\n<script type="module" src="../js/pages/starmap.js"></script>\n')
    page.jsonld = [webpage(host, page, [(title, "")])]
    page.share = Spec(key="star-map/index", name="The nearest stars", number="in three dimensions", caption="Star map", kind="plain",
                      colour="#ffd166", alt="Rings and a dot, captioned The nearest stars.")
    return [page]
