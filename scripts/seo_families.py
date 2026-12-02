"""The big satellite families, as pages: /o/<family>-satellites.html (forge internal #110).

    from seo_families import families, pages

OneWeb, Amazon Kuiper, Iridium, Globalstar, Qianfan, GPS, Galileo, GLONASS and BeiDou: the families people search for
that had no page (Starlink has /starlink/). Each page says two kinds of thing and tells them apart:

  COUNTED from the app's own saved data, with the day: how many of the family CelesTrak's catalogue lists, by the map's
  own rule (the network chip's, ui/networks.js, or Find's operator, data/owners.js), their typical height and tilt
  and the launch day of the longest-serving working one. registry/seo-facts.yaml `family_counts`, written by
  scripts/seo_counts.py --write from the harvester's saved copies (scripts/seo_family_counts.mjs); never typed.
  SAID by the operator or its agency: registry/satellite-families.yaml `facts`, each sentence with the page it was
  read on and the day. A family with no readable official page with numbers (Qianfan) says so and states only the
  counted part.

Every page opens the map on the family (`#constellation=<id>` or `#operator=<id>`, Find's own links) and links the
other families, the satellite map and Starlink. The sentences are the same on every page but for the family's name
and numbers, so scripts/seo_i18n.py translates them once ({name}, {n1}, {d1}); only the official sentences are each
page's own.
"""

from __future__ import annotations

import datetime as dt
import functools
import re
from pathlib import Path

import yaml

from seo_common import Page, esc, grouped, url_of, webpage
from seo_share import Spec

ROOT = Path(__file__).resolve().parent.parent
MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
KIND_WORDS = {"internet": "Internet satellites", "navigation": "Navigation satellites", "phone": "Phone and data satellites"}
COLOUR = "#9ec3ff"
SUFFIX = " | Space Radar"


def date_words(d) -> str:
    d = dt.date.fromisoformat(str(d)[:10])
    return f"{d.day} {MONTHS[d.month - 1]} {d.year}"


def tidy(text: str) -> str:
    """'3 000' and '20 200' as one number each: the thin space every page groups digits with (seo_common.grouped)."""
    return re.sub(r"(?<=\d) (?=\d{3}\b)", " ", text)


@functools.lru_cache(maxsize=1)
def _doc() -> dict:
    return yaml.safe_load((ROOT / "registry" / "satellite-families.yaml").read_text(encoding="utf-8")) or {}


@functools.lru_cache(maxsize=1)
def _counts() -> dict:
    return (yaml.safe_load((ROOT / "registry" / "seo-facts.yaml").read_text(encoding="utf-8")) or {}).get("family_counts") or {}


def families() -> list[dict]:
    """Every family of the registry joined to its counts; SystemExit when a family has none (a page never guesses)."""
    counts = _counts()
    rows = counts.get("families") or {}
    out = []
    for f in _doc()["families"]:
        c = rows.get(f["id"])
        if not c or not c.get("satellites"):
            raise SystemExit(f"seo_families: registry/seo-facts.yaml family_counts has no count for {f['id']}; "
                             "run python3 scripts/seo_counts.py --write with --active and --satcat")
        out.append({**f, "count": c, "as_of": str(counts["as_of"])})
    return out


def map_href(f: dict) -> str:
    return f"../?from=family-{f['id']}#{f['map']}"


def sources_of(f: dict) -> list[dict]:
    """The distinct pages the family's sentences were read on, in order."""
    seen, out = set(), []
    for fact in f.get("facts") or []:
        for s in fact["sources"]:
            if s["url"] not in seen:
                seen.add(s["url"])
                out.append(s)
    return out


def family_page(f: dict, every: list[dict], host: str) -> Page:
    name, c = f["name"], f["count"]
    n = c["satellites"]
    day = date_words(f["as_of"])
    path = f"o/{f['slug']}.html"
    url = url_of(host, path)
    short = f"{name} satellites: live 3D map and count"
    title = short + SUFFIX if len(short + SUFFIX) <= 60 else short
    desc = (f"Where the {name} satellites are right now, on a free live 3D map: how many are in orbit, how high they fly "
            "and what their operators say, with sources.")
    lead = (f"Space Radar draws every {name} satellite on its live 3D map, each where its orbit says it is at this second, "
            "from the orbital elements CelesTrak publishes and this site saves.")
    if c["counted_by"] == "operator":
        count = (f'<p><strong>{grouped(n)} working {esc(name)} satellites</strong> are in CelesTrak\'s satellite catalogue as this site saved it '
                 f"on {esc(day)}, counted by their owner, the way the map's list of operators counts them.</p>\n")
    else:
        count = (f'<p><strong>{grouped(n)} {esc(name)} satellites</strong> are in CelesTrak\'s catalogue of active satellites as this site saved it '
                 f"on {esc(day)}, counted by their names with the same rule as the map's {esc(name)} button.</p>\n")
    # Short, and the same on every page: a button does not wrap, and "Light the Amazon Kuiper satellites on the map" ran
    # 27 px past a 390 px phone (look run of 2 Dec 2026).
    button = "See them on the map"
    rows = []
    if c.get("height_km"):
        rows.append(("Typical height", f"{grouped(c['height_km'])} km"))
    if c.get("inclination_deg") is not None:
        rows.append(("Typical tilt of the orbit to the equator", f"{c['inclination_deg']:g}°"))
    # A date alone in a cell is not translated (scripts/seo_i18n.py keeps a segment with no words as it is), so the launch
    # day is a sentence of its own.
    oldest = (f"<p>The longest-serving working one was launched on {esc(date_words(c['oldest_working_launch']))}.</p>\n"
              if c.get("oldest_working_launch") else "")
    dl = "".join(f"<div><dt>{esc(a)}</dt><dd>{esc(b)}</dd></div>" for a, b in rows)
    facts = f.get("facts") or []
    said = ("<ul>" + "".join(f"<li>{esc(tidy(x['text']))}</li>" for x in facts) + "</ul>\n" if facts else
            f"<p>No official page with numbers about {esc(name)} could be read when this page was written, so it states only what "
            "the saved catalogue shows.</p>\n")
    others = "".join(f'<li><a href="{esc(o["slug"])}.html">{esc(o["name"])} satellites</a></li>' for o in every if o["id"] != f["id"])
    body = (
        f'<p class="eyebrow"><span class="dot" style="background:{COLOUR}"></span>{esc(KIND_WORDS[f["kind"]])}</p>\n'
        f"<h1>Where are the {esc(name)} satellites right now?</h1>\n"
        f'<p class="lead">{esc(lead)}</p>\n'
        f'<div class="cta"><a class="btn btn--map" href="{esc(map_href(f))}">{esc(button)}</a>'
        "<p>The map sets every other satellite aside and shows these alone, with a button that brings the rest back.</p></div>\n"
        + count
        + "<h2>Their orbits, from the saved catalogue</h2>\n"
        f"<dl>{dl}</dl>\n"
        + oldest
        +         f'<p class="dim">Medians over the working {esc(name)} satellites in CelesTrak\'s catalogue of {esc(day)}: half fly higher, half lower. '
        "Computed from the catalogue, not stated by the operator.</p>\n"
        "<h2>From official sources</h2>\n"
        + said
        + '<div class="callout callout--note"><p><strong>Measured or computed?</strong> The count is of catalogue entries on the day given, '
        "not of the satellites you can see tonight. The heights and tilts are computed from orbits measured by tracking. "
        "The sentences under From official sources are the operators' and agencies' own, read on the day the sources below give.</p></div>\n"
        '<h2>Other satellite families</h2>\n<ul class="tagcloud">' + others
        + '<li><a href="../starlink/index.html">Starlink tonight</a></li><li><a href="../satellites/index.html">Live satellite map</a></li>'
        '<li><a href="international-space-station.html">Where is the ISS?</a></li></ul>\n')
    cites = "; ".join(f'<a href="{esc(s["url"])}" rel="nofollow" translate="no">{esc(s["words"])}</a>, read {esc(date_words(s["read"]))}'
                      for s in sources_of(f))
    foot = (f"<p>Counts, heights and tilts: CelesTrak's catalogue of active satellites and its satellite catalogue (SATCAT), "
            f"as this site's harvester saved them on {esc(day)}. They are rebuilt with every deploy and are not live.</p>\n"
            + (f"<p>Official sources: {cites}.</p>\n" if cites else ""))
    page = Page(path=path, title=title, description=desc, body=body, foot=foot, og_title=f"Where are the {name} satellites right now?",
                og_type="article", kind="system")
    page.jsonld = [webpage(host, page, [("Satellite families", ""), (f"{name} satellites", "")], extra={"about": {"@id": f"{url}#thing"}}),
                   {"@type": "Thing", "@id": f"{url}#thing", "name": name, "description": lead, "url": url}]
    page.share = Spec(key=f"o/{f['slug']}", name=f"{name} satellites", number=f"{grouped(n)} in the catalogue, {f['as_of']}",
                      caption=KIND_WORDS[f["kind"]], kind="plain", colour=COLOUR,
                      alt=f"Rings and a dot, captioned {name} satellites.")
    return page


def pages(host: str) -> list[Page]:
    every = families()
    slugs = [f["slug"] for f in every]
    if len(set(slugs)) != len(slugs):
        raise SystemExit("seo_families: two families want the same address")
    return [family_page(f, every, host) for f in every]
