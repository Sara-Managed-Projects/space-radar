#!/usr/bin/env python3
"""/cameras/index.html: observatory cameras whose own page allows embedding (internal #670). Built by scripts/seo_pages.py.

registry/cameras.yaml is the list: check() refuses a row without its rights page, the words there and the day they were read, and a picture that is not on
the publisher's own host. Nothing third-party is asked for until the visitor presses Show (site/js/pages/cameras.js); we keep and relay nothing.
"""
from __future__ import annotations

import re
from urllib.parse import urlparse

import yaml

from seo_common import ROOT, Page, esc, webpage
from seo_share import Spec

WORDS = {"armazones": ("The mountain of the Extremely Large Telescope", "A panorama of Cerro Armazones in Chile, where the telescope is being built."),
         "armazones-south": ("The same mountain from the south", "The second panorama camera on Cerro Armazones."),
         "alma": ("The ALMA observatory", "ESO's panorama camera at ALMA, in the Chilean desert.")}


def load() -> dict:
    return yaml.safe_load((ROOT / "registry/cameras.yaml").read_text(encoding="utf-8"))


def check(doc: dict) -> list[str]:
    bad = []
    for c in doc["cameras"]:
        if not str(c.get("rights_url", "")).startswith("https://") or not c.get("rights_words") or not re.fullmatch(r"\d{4}-\d\d-\d\d", str(c.get("read", ""))):
            bad.append(f"{c['id']}: no rights record")
        u = urlparse(c["image"])
        if u.scheme != "https" or u.hostname != c.get("host"):
            bad.append(f"{c['id']}: not the publisher's own host")
        if c["id"] not in WORDS:
            bad.append(f"{c['id']}: no words")
    return bad


def pages(host: str) -> list[Page]:
    doc = load()
    bad = check(doc)
    if bad:
        raise SystemExit("seo_cameras: " + "; ".join(bad))
    if not doc["enabled"]:
        return []
    cards = "".join(
        f'<section class="wide cam" data-lat="{c["lat"]}" data-lon="{c["lon"]}" data-zone="{esc(c["zone"])}">\n'
        f'<div class="cam__view" data-cam="{esc(c["image"])}"><div class="cam__sky" aria-hidden="true"></div>'
        '<button type="button" class="ui-btn ui-btn--secondary cam__show" data-show hidden>Show the latest picture</button><p class="cam__failed" data-failed hidden>This camera did not answer.</p></div>\n'
        f'<div class="cam__place"><div><h2>{esc(WORDS[c["id"]][0])}</h2>\n<p>{esc(WORDS[c["id"]][1])}</p>\n'
        f'<p class="cam__credit">Credit: <a href="{esc(c["rights_url"])}" rel="noopener"><span translate="no">{esc(c["credit"])}</span></a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></p></div>\n'
        '<div class="cam__now" data-now hidden><p class="cam__k">Local time there</p><p class="cam__time" data-time translate="no"></p>'
        '<p class="cam__state"><span data-day>Daylight there</span><span data-dusk hidden>Twilight there</span><span data-night hidden>Night there, and the telescopes can work if the sky is clear</span></p>'
        '<p class="cam__k">The Sun through the day there</p><canvas class="cam__arc" data-arc role="img" aria-label="The height of the Sun through the day there, with a mark at this moment"></canvas></div></div></section>\n'
        for c in doc["cameras"])
    title = "Live cameras at observatories"
    desc = "See what the mountains of great telescopes look like now: cameras of the European Southern Observatory, loaded only when you ask."
    body = ('<p class="eyebrow">Cameras</p>\n<h1>What the mountain sees now</h1>\n<p class="lead">Cameras at observatories in Chile. A picture comes straight from the observatory, and only when you ask for it.</p>\n'
            '<div class="cta"><a class="btn btn--map" href="../#at=sat-25544">Cameras on the Space Station</a><p>Free, with no account and no advertising.</p></div>\n'
            + cards + '<div class="callout callout--note"><p>When you press the button, your browser asks the observatory for the picture, so it sees your internet address. '
            'A picture can be minutes or days old. Space Radar is not connected with the observatory.</p></div>\n'
            '<noscript><p>The pictures need JavaScript. Each credit line links to the observatory\'s own page.</p></noscript>\n')
    page = Page(path="cameras/index.html", title=title, description=desc, body=body, og_title=title,
                extra_script='<link rel="stylesheet" href="../css/controls.css">\n<link rel="stylesheet" href="../css/cams.css">\n<script type="module" src="../js/pages/cameras.js"></script>\n')
    page.jsonld = [webpage(host, page, [(title, "")])]
    page.share = Spec(key="cameras/index", name="Observatory cameras", number="what the mountain sees", caption="Cameras", kind="plain",
                      colour="#ffd166", alt="Rings and a dot, captioned Observatory cameras.")
    return [page]
